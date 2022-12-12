<template>
    <view class="read-name-auth-wrap">
        <view class="tip">请上传实名信息，用于电子面单相关服务开通</view>
        <view class="content-wrap">
            <view class="group-wrap" v-for="(group, gIndex) in configs.groups" :key="gIndex">
                <view class="group-title" :class="group.titleClasses" v-if="group.title">{{ group.title }}</view>
                <view class="item-wrap" :class="cell.wrapClasses" v-for="(cell, cIndex) in group.cells" :key="cIndex">
					<view class="item-inner-wrap" :class="cell.innerWrapClasses">
						<view :class="['item__label', cell.labelClasses, cell.required ? 'is-required' : '']">
							{{ cell.label }}
							<view class="item__label--desc" v-if="cell.desc">{{ cell.desc }}</view>
						</view>
						<view class="item__content" :class="cell.contentClasses">
							<template v-if="cell.type === 'tabs'">
								<view v-for="(tab, tIndex) in cell.options" :key="tIndex" @click="onCellClick(cell, tab)"
									  :class="{ 'cer_type': true, 'is-selected': formModel.cerType === tab.value }">
									{{ tab.label }}
								</view>
							</template>
							<input v-else-if="cell.type === 'input'" class="uni-input" :placeholder="`请输入${cell.label}`"/>
							<input v-else-if="cell.type === 'select'" class="uni-input" disabled placeholder="请选择省市区"/>
							<view v-else-if="cell.type === 'address'">
								<input class="uni-input" disabled placeholder="请选择省市区"/>
							</view>
							<template v-else-if="cell.type === `${CRE_TYPES.PERSONAL.key}-files`">
								<view class="cer_img_content">
									<view class="cer_img">
										<image class="cer_img__bg" src="/pagesPackage/static/image/sfz_tx.png"></image>
										<image class="cer_img__fg" src="/pagesPackage/static/image/zxj.png"></image>
									</view>
									<view class="tips">身份证
										<text class="tips-name">人面像</text>
									</view>
								</view>
								<view class="cer_img_content">
									<view class="cer_img">
										<image class="cer_img__bg" src="/pagesPackage/static/image/sfz_gh.png"></image>
										<image class="cer_img__fg" src="/pagesPackage/static/image/zxj.png"></image>
									</view>
									<view class="tips">身份证
										<text class="tips-name">国徽面</text>
									</view>
								</view>
							</template>
							<template v-else-if="cell.type === `${CRE_TYPES.INDIVIDUAL.key}-files`">
								<view class="cer_img_content">
									<view class="business_license_img_content">
										<view class="business_license_img">
											<image class="business_license_img__bg"
												   src="/pagesPackage/static/image/yyzz.png"></image>
											<image class="business_license_img__fg"
												   src="/pagesPackage/static/image/zxj.png"></image>
										</view>
									</view>
								</view>
							</template>
						</view>
					</view>
					<view v-if="cell.type === 'address'">
						<input class="uni-input" placeholder="请输入详细地址"/>
					</view>
					<view v-if="cell.tips" class="item__tips">{{ cell.tips }}</view>
                </view>
            </view>
            <view class="submit-btn">提 交</view>
			<view class=""></view>
        </view>
    </view>
</template>

<script>
    const CRE_TYPES = {
        // 个人
        PERSONAL: {
            key: 'personal',
            title: '个人'
        },
        // 个体工商户
        INDIVIDUAL: {
            key: 'individual',
            title: '个体工商户'
        },
        // 企业/公司
        ENTERPRISE: {
            key: 'enterprise',
            title: '企业/公司'
        }
    }
    export default {
        data() {
            return {
                CRE_TYPES,
                formModel: {
                    cerType: CRE_TYPES.PERSONAL.key,
                    cerImages: []
                }
            }
        },
        computed: {
            configs() {
            	const [ typeGroup, personalGroup, individualGroup, enterpriseGroup, shopGroup, baseGroup] = [
					{
						title: '',
						cells: [
							{
								prop: 'cerType',
								labelClasses: 'mb-28',
								contentClasses: 'cer_type_wrap',
								label: '资质类型',
								required: true,
								type: 'tabs',
								options: [
									{
										label: CRE_TYPES.PERSONAL.title,
										value: CRE_TYPES.PERSONAL.key
									},
									{
										label: CRE_TYPES.INDIVIDUAL.title,
										value: CRE_TYPES.INDIVIDUAL.key
									},
									{
										label: CRE_TYPES.ENTERPRISE.title,
										value: CRE_TYPES.ENTERPRISE.key
									}
								]
							}
						]
					},
					{
						title: '资质信息',
						titleClasses: 'mb-36',
						cells: [
							{
								prop: 'cerImages',
								labelClasses: 'mb-28',
								contentClasses: 'cer_img_wrap',
								label: '身份证图片',
								desc: '请确保图片清晰，四角完整',
								required: true,
								type: `${CRE_TYPES.PERSONAL.key}-files`
							},
							{
								prop: 'name',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '姓名',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '身份证号',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '身份证有效期',
								required: true,
								type: 'input'
							}
						]
					},
					{
						title: '资质信息',
						titleClasses: 'mb-36',
						cells: [
							{
								prop: 'cerImages',
								labelClasses: 'mb-28',
								wrapClasses: 'mb-28',
								contentClasses: 'business_license_img_wrap',
								label: '营业执照',
								required: true,
								type: `${CRE_TYPES.INDIVIDUAL.key}-files`
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '社会统一信用代码',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '名称',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '经营者',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '身份证号',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '住所',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '营业期限',
								required: true,
								type: 'input'
							}
						]
					},
					{
						title: '资质信息',
						titleClasses: 'mb-36',
						cells: [
							{
								prop: 'cerImages',
								labelClasses: 'mb-28',
								wrapClasses: 'mb-28',
								contentClasses: 'business_license_img_wrap',
								label: '营业执照',
								required: true,
								type: `${CRE_TYPES.INDIVIDUAL.key}-files`
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '社会统一信用代码',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '企业全称',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '法人',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '法人身份证',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '住所',
								required: true,
								type: 'input'
							},
							{
								prop: 'cerNo',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '营业期限',
								required: true,
								type: 'input'
							}
						]
					},
					{
						title: '店铺信息',
						cells: [
							{
								prop: '店铺名称',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '姓名',
								required: true,
								type: 'input'
							},
							{
								prop: 'name',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '请输入店铺连接',
								required: true,
								type: 'input'
							},
							{
								prop: 'name',
								wrapClasses: 'select cell goods-type-wrap',
								innerWrapClasses: 'flex',
								label: '商品类型',
								required: true,
								type: 'select',
								tips: '部分商品类型享有更优惠的报价政策，填写商品类型便于网点为您提供更贴心服务'
							},
							{
								prop: 'name',
								wrapClasses: 'select cell sender-address-wrap',
								innerWrapClasses: 'flex',
								label: '发货地址',
								required: true,
								type: 'address'
							}

						]
					},
					{
						title: '基础信息',
						cells: [
							{
								prop: 'name',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '姓名',
								required: true,
								type: 'input'
							},
							{
								prop: 'name',
								wrapClasses: 'cell',
								innerWrapClasses: 'flex',
								label: '手机号',
								required: true,
								type: 'input'
							}
						]
					}
				]
				const groups = [typeGroup]
				if (this.formModel.cerType === CRE_TYPES.PERSONAL.key) {
					baseGroup.cells.splice(0, 1)
					groups.push(personalGroup, shopGroup, baseGroup)
				} else if (this.formModel.cerType === CRE_TYPES.INDIVIDUAL.key) {
					groups.push(individualGroup, shopGroup, baseGroup)
				} else if (this.formModel.cerType === CRE_TYPES.ENTERPRISE.key) {
					groups.push(enterpriseGroup, shopGroup, baseGroup)
				}
                return { groups }
            }
        },
        methods: {
            onCellClick(cell, params) {
                // 资质信息
                if (cell.prop === 'cerType') {
                    this.formModel.cerType = params.value || ''

                }
            }
        }
    }
</script>

<style lang="scss" scoped>
    .mb-28 {
        margin-bottom: 28rpx;
    }

    .read-name-auth-wrap {
        .tip {
            display: flex;
            align-items: center;
            padding: 14rpx 30rpx;
            box-sizing: border-box;
            height: 60rpx;
            font-size: 24rpx;
            color: #FAAD14;
            background-color: rgba(250, 173, 20, 0.1);
        }

        .content-wrap {
            width: 100%;
            padding: 20rpx;
            box-sizing: border-box;

            .group-wrap {
                background-color: #fff;
                border-radius: 24rpx;
                padding: 28rpx;
                box-sizing: border-box;

                & + .group-wrap {
                    margin-top: 20rpx;
                }

                .group-title {
                    color: #333333;
                    line-height: 40rpx;
                    height: 40rpx;

                    &.mb-36 {
                        margin-bottom: 36rpx;
                    }
                }

                .item-wrap {

                    .flex,
                    &.flex {
                        display: flex;
                        align-items: center;

                        .item__label {
                            width: 200rpx;
                        }

                        .item__content {
                            margin-left: 20rpx;
                        }
                    }
					.item-inner-wrap {
						min-height: 112rpx;
					}

					.item__tips {
						color: #999999;
						font-size: 22rpx;
					}
                    &.cell {
                        position: relative;

                        &:not(:last-child):before {
                            content: ' ';
                            position: absolute;
                            bottom: 0;
                            left: -28rpx;
                            right: -28rpx;
                            background-color: #E6E6E6;
                            height: 2rpx;
                        }

                        &.select:after {
                            content: ' ';
                            width: 20rpx;
                            height: 20rpx;
                            border-top: 2rpx solid #999999;
                            border-right: 2rpx solid #999999;
                            transform: rotate(45deg);
                            position: absolute;
                            right: 0;
                        }
                    }

                    &.sender-address-wrap,
                    &.goods-type-wrap {
                        padding-top: 16rpx;

                        &.select:after {
							top: 62rpx
                        }

                        .flex {
                            height: 68rpx;
                        }
                    }

                    &.goods-type-wrap {
                        padding-bottom: 20rpx;
                    }

                    .item__label {
                        display: flex;
                        align-items: center;
                        color: #333333;
                        line-height: 40rpx;
                        font-weight: 500;
                        position: relative;

                        &.is-required:before {
                            content: '*';
                            color: #F5242D;
                            font-size: 28rpx;
                            position: absolute;
                            left: -16rpx;
                        }

                        .item__label--desc {
                            flex-grow: 1;
                            text-align: right;
                            font-size: 24rpx;
                            color: #999999;
                        }
                    }

                    .item__content {
                        &.cer_type_wrap {
                            display: flex;
                            align-items: center;
                            justify-content: space-between;

                            .cer_type {
                                width: calc((100% - 54rpx) / 3);
                                background-color: #F7F7F7;
                                color: #333333;
                                height: 64rpx;
                                line-height: 64rpx;
                                border-radius: 34rpx;
                                font-size: 28rpx;
                                text-align: center;

                                &.is-selected {
                                    background-color: #EAF4FF;
                                    color: #0659EE;
                                }
                            }
                        }

                        &.cer_img_wrap {
                            display: flex;
                            justify-content: space-between;

                            .cer_img_content {
                                background-color: #fff;
                                width: calc((100% - 22rpx) / 2);
                                display: flex;
                                flex-direction: column;

                                .tips {
                                    margin-top: 20rpx;
                                    font-size: 24rpx;
                                    color: #666666;
                                    line-height: 33rpx;
                                    text-align: center;

                                    .tips-name {
                                        margin-left: 10rpx;
                                        color: #404040;
                                    }
                                }

                                .cer_img {
                                    position: relative;
                                    overflow: hidden;
                                    height: 200rpx;
                                    width: 100%;
                                    box-shadow: 0px 0px 32rpx 0px rgba(54, 78, 88, 0.08);
                                    border-radius: 16rpx;


                                    .cer_img__fg {
                                        width: 80rpx;
                                        height: 80rpx;
                                        position: absolute;
                                        z-index: 2;
                                        top: 50%;
                                        left: 50%;
                                        margin-top: -40rpx;
                                        margin-left: -40rpx;
                                    }

                                    .cer_img__bg {
                                        position: absolute;
                                        width: 100%;
                                        height: 200rpx;
                                        left: 0;
                                        top: 0
                                    }
                                }
                            }
                        }

                        &.business_license_img_wrap {
                            display: flex;
                            justify-content: center;

                            .business_license_img_content {
                                background-color: #fff;
                                width: 496rpx;
                                display: flex;
                                flex-direction: column;

                                .business_license_img {
                                    position: relative;
                                    overflow: hidden;
                                    height: 325rpx;
                                    width: 100%;
                                    box-shadow: 0px 0px 32rpx 0px rgba(54, 78, 88, 0.08);
                                    border-radius: 16rpx;


                                    .business_license_img__fg {
                                        width: 80rpx;
                                        height: 80rpx;
                                        position: absolute;
                                        z-index: 2;
                                        top: 50%;
                                        left: 50%;
                                        margin-top: -40rpx;
                                        margin-left: -40rpx;
                                    }

                                    .business_license_img__bg {
                                        position: absolute;
                                        width: 100%;
                                        height: 325rpx;
                                        left: 0;
                                        top: 0
                                    }
                                }
                            }
                        }

                        input {
                            font-size: 28rpx;
                            color: #333333;
                        }
                    }
                }
            }

            .submit-btn {
                margin-top: 30rpx;
                background-color: #729FEE;
                color: #fff;
                height: 88rpx;
                line-height: 88rpx;
                border-radius: 41rpx;
                text-align: center;
                width: calc(100% - 150rpx);
                margin-left: 75rpx;
            }
        }
    }
</style>
