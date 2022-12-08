<template>
    <block>
        <view class="content">
            <view class="address" :style="logoText === '收' ? '	background-color: #FEFAF3;' : ''">
                <view class="logo">
					<image class="logo-image" :src="logoText === '寄' ? 'https://fscdn.zto.com/fs21/M03/A8/99/CgRRhGL58Y-AeyZ9AAAH96hsSzQ333.png' : '/pagesPackage/static/image/newOrder/shou@2x.png'"></image>
				</view>
                <view class="info" @tap.stop.prevent="onClickAddress">
                    <view class="name ellipsis-1">
                        <view v-if="address.name">{{ address.name + ' ' + address.phone }}</view>
                        <view v-else class="tip1">{{ logoText == '寄' ? '填写寄件地址' : '填写收件地址' }}</view>
                    </view>
                    <view class="province ellipsis-2">
                        <view class="ellipsis-2" v-if="address.province">{{ address.province + address.city + address.district + address.address }}</view>
<!--                        <view class="ellipsis-2" v-if="address.province">{{ address.address }}</view> -->
                        <view v-else class="tip2">{{ logoText == '寄' ? '点击输入您的寄件地址' : '点击输入/粘贴至智能填写，自动识别' }}</view>
                    </view>
                </view>
                <view class="y-line"></view>
                <text v-if="logoText === '寄' || logoText === '收'" class="opt" @tap.stop.prevent="onClickAddressBook">地址簿</text>
                <i-icon type="trash" :size="46" color="#999" v-else class="opt" @tap.native.stop.prevent="onClickDelete" />
            </view>

            <view class="goods" v-if="logoText !== '寄'">
                <view class="x-line" v-if="from !== 'viewShare'"></view>
                <view class="info" @tap.stop.prevent="showGoods" v-if="from !== 'viewShare'">
                    <text class="label">物品信息及增值服务</text>
                    <text class="service serviceAndIncrement ellipsis-1">
                        {{ address.packageCount + '单' }} {{ address.weight + 'kg' }} {{ address.goodsType }} {{ address.daishouMoney ? '代收' + address.daishouMoney + '元' : '' }} {{ address.baojiaMoney ? '保价' + address.baojiaMoney + '元' : '' }} {{ address.daofuMoney ? '到付' + address.daofuMoney + '元' : '' }}
                    </text>
                    <i-icon type="enter" :size="40" color="#999" style="display: flex" />
                </view>
                <view class="x-line"></view>
                <view class="info">
                    <text class="label">备注</text>
                    <input
                        class="remark"
                        placeholder="请输入卖家备注"
                        placeholder-class="remark-placeholder"
                        maxlength="200"
                        :value="address.remark"
                        @input="onInputRemark"
                        type="text"
                        confirm-type="done"
                    />
                </view>
            </view>
        </view>
		<i-popup :show="incrementVisible" borderClass="pop-border-radius" customClass="pop-important" position="center" @touchmove.native.stop.prevent="onTouchMove" @close="closeIncrementPop">
			<view class="increment-money-pop">
				<view class="increment-money-header">{{type==='daishou' ? '代收' : type==='baojia' ? '保价' : type==='daofu' ? '到付' : ''}}</view>
<!-- 				<image class="close-btn" @tap.stop="onClosePhone" src="/pagesPackage/static/image/shanchu@2x.png"></image> -->
				<view class="increment-money-input-volumn">
					<view class="increment-money-box">
						<input class="increment-money-input" placeholder-class="placeholder32" type="digit" v-model.trim="money" :placeholder="incrementPlaceholder" />
						<view class="increment-money-unit">元</view>
					</view>
					<view class="increment-tips">{{type==='daishou' ? '代收金额最多支持一万元': type==='baojia' ? '保价金额最多支持三万元' : type==='daofu' ? '到付金额最多支持200元' : ''}}</view>
				</view>
				
				<view class="bottom-btn">
					<view class="cancel-btn" v-if="(type==='daishou' && daishouMoney) || (type==='baojia' && baojiaMoney) || (type==='daofu' && daofuMoney)" @tap="clearIncrementPop">{{type==='daishou' ? '取消代收' : type==='baojia' ? '取消保价' : type==='daofu' ? '取消到付' : ''}}</view>
					<view class="cancel-btn" v-else @tap="closeIncrementPop">取消</view>
					<view class="confirm-btn" @tap="sureIncrementPop">确认</view>
				</view>
			</view>
		</i-popup>
        <i-popup borderStyle='border-radius: 16rpx 16rpx 0 0' :show="goodsVisible" position="bottom" @touchmove.native.stop.prevent="onTouchMove" @close="closeGoods">
            <view class="goods-popup">
				<scroll-view scroll-y="true" style="max-height: 100vh;">
					<view class="title">
					                    <text>物品信息及增值服务</text>
					                    <i-icon class="close-btn" type="close" color="#333" :size="40" @tap.native.stop.prevent="closeGoods" />
					                </view>
									<view class="goods-type">
									    <view class="label">物品信息</view>
									    <view class="goods-type-list">
									        <view
									            :class="currentGoodsType === index ? 'goods-type-item-selected' : 'goods-type-item'"
									            :data-index="index"
									            @tap.stop.prevent="onChangeGoodsType"
									            v-for="(item, index) in goodsTypeList"
									            :key="index"
									        >
									            {{ item.value }}
									        </view>
									    </view>
									    <input
									        v-if="currentGoodsType === 0"
									        class="goods-type-input"
									        maxlength="25"
									        placeholder="请填写物品信息"
									        placeholder-class="tip1"
									        :focus="otherGoodsTypeFocus"
									        :value="otherGoodsType"
									        @blur="onBlurOtherGoodsType"
									        type="text"
									        confirm-type="done"
									    />
									   
									</view>
					                <view style="background-color: #fff">
					                    <view class="input">
					                        <text class="label">包裹（订单数量）</text>
					                        <view class="value">
					                            <view class="stepper" v-if="!typelook">
					                                <text :class="minCountStatus" @tap="bindMinus" data-type="count">-</text>
					                                <input placeholder-class="remark-placeholder" type="number" maxlength="2" :value="currentPackageCount" @blur="onBlurPackageCount" />
					                                <!-- <input type="number" bindchange="bindManual" value="{{nums}}"/> -->
					                                <text :class="maxCountStatus" @tap="bindPlus" data-type="count">+</text>
					                            </view>
					                            <text style="width: 30rpx">单</text>
					                        </view>
					                    </view>
					                    
					                    <view class="input">
					                        <text class="label">重量</text>
					                        <view class="value">
					                            <view class="stepper" v-if="!typelook">
					                                <text :class="minWeightStatus" @tap="bindMinus" data-type="weight">-</text>
					                                <input placeholder="请输入" placeholder-class="remark-placeholder" type="digit" maxlength="6" :value="currentWeight" @blur="onBlurWeight" />
					                                <!-- <input type="number" bindchange="bindManual" value="{{nums}}"/> -->
					                                <text :class="maxWeightStatus" @tap="bindPlus" data-type="weight">+</text>
					                            </view>
					                            <text style="width: 30rpx">kg</text>
					                        </view>
					                    </view>
										<view class="x-line"></view>
					                </view>
									<view class="increment-info">
										<view class="label">增值服务<view class="trangle"></view></view>
										<view class="increment-list">
											<view class="increment-column" @tap.stop="showPop('daishou')">
												<view class="increment-column-info">
													<view class="increment-column-left">代收货款</view>
													<view class="increment-column-right">
														<text :class="daofuMoney ? 'placeholder' : daishouMoney ? '' : 'placeholder'">{{daofuMoney ? '不可选' : daishouMoney ? daishouMoney : '代收货款金额'}}</text>
														<uni-icons type="right" color="#999999" size="15"></uni-icons>
													</view>
												</view>
												<view class="increment-column-tips" v-if="daofuMoney">代收货款与到付不能同时存在</view>
											</view>
											<view class="increment-column" @tap.stop="showPop('daofu')">
												<view class="increment-column-info">
													<view class="increment-column-left">到付</view>
													<view class="increment-column-right">
														<text :class="(daishouMoney || baojiaMoney) ? 'placeholder' : daofuMoney ? '' : 'placeholder'">{{(daishouMoney || baojiaMoney) ? '不可选' : daofuMoney ? daofuMoney : '到付金额'}}</text>
														<!-- <text>{{daofuMoney ? daofuMoney : '到付金额'}}</text> -->
														<uni-icons type="right" color="#999999" size="15"></uni-icons>
													</view>
												</view>
												<view class="increment-column-tips" v-if="daishouMoney || baojiaMoney">到付与代收货款、保价不能同时存在</view>
											</view>
											<view class="increment-column" @tap.stop="showPop('baojia')">
												<view class="increment-column-info">
													<view class="increment-column-left">保价</view>
													<view class="increment-column-right">
														<text :class="daofuMoney ? 'placeholder' : baojiaMoney ? '' : 'placeholder'">{{daofuMoney ? '不可选' : baojiaMoney ? baojiaMoney : '保价金额'}}</text>
														<!-- <text>保价金额</text> -->
														<uni-icons type="right" color="#999999" size="15"></uni-icons>
													</view>
												</view>
												<view class="increment-column-tips" v-if="daofuMoney">保价与到付不能同时存在</view>
											</view>
										</view>
									</view>
					<!--                <view class="input cod">
					                    <text class="label">代收金额</text>
					                    <view class="value">
					                        <input placeholder="请输入" placeholder-class="remark-placeholder" type="digit" maxlength="7" :value="currentCod" @blur="onBlurCod" @input="onInputCod" />
					                        <text style="width: 30rpx">元</text>
					                    </view>
					                </view>
					                <view class="cod-tip">
					                    <view class="tip-message">代收货款服务（最高支持1万）</view>
					                    <view class="tip-message" v-if="showCodHelpTips" style="color: #3b95fa">
					                        <image class="icon" src="/static/images/cod_question.png" @tap.stop.prevent="codHelp" />
					                        请确保已在网点开通此服务
					                    </view>
					                </view> -->
									<view class="confirm-btn">
										<view class="confirm" @tap.stop.prevent="onConfirm">确认</view>
									</view>
				</scroll-view>
            </view>
        </i-popup>
    </block>
</template>

<script>
import iIcon from '@/components/icon/index';
import iPopup from '@/components/popup/index';
import { isBlank } from '../../utils/util';
import { getFavoriteGood } from '../../utils/service';
export default {
    components: {
        iIcon,
        iPopup
    },
    data() {
        return {
            // goodsTypeList: ['文件', '数码产品', '生活用品', '服饰', '食品', '其他'],
            goodsTypeList: [
                {
                    value: '其他'
                }
            ],

            currentPackageCount: 1,
            currentWeight: 1,
            currentCod: null,
            currentGoodsType: '',
            otherGoodsType: '',
            otherGoodsTypeFocus: false,
            goodsVisible: false,
            minCountStatus: 'disabled',
            maxCountStatus: 'normal',
            minWeightStatus: 'disabled',
            maxWeightStatus: 'normal',
            showCodHelpTips: false,
            typelook: '',
			incrementVisible: false,
			incrementPlaceholder: '',
			money: '',
			type: '',
			daishouMoney: '',
			baojiaMoney: '',
			daofuMoney: ''
        };
    },
    /**
     * 组件的属性列表
     */
    props: {
		dataIndex: {
            type: Number,
            default: 0
        },
        logoText: {
            type: String,
            default: '寄'
        },
        address: {
            type: Object,
            default: null
        },
        from: {
            type: String,
            default: ''
        }
    },
    mounted() {
        getFavoriteGood({}).then((res) => {
            if (res.status) {
                this.setData({
                    goodsTypeList: [...this.goodsTypeList, ...res.result]
                });
            }
        });
    },
    /**
     * 组件的方法列表
     */
    methods: {
		clearIncrementPop() {
			if (this.type === 'daishou') {
				this.daishouMoney = ''
			} else if (this.type === 'daofu') {
				this.daofuMoney = ''
			} else if (this.type === 'baojia') {
				this.baojiaMoney = ''
			}
			this.closeIncrementPop()
		},
		sureIncrementPop() {
			if (this.type === 'daishou') {
				if (parseFloat(this.money) < 1 || parseFloat(this.money) > 10000) {
					uni.showToast({
					    title: '代收金额需为1~10000元',
					    icon: 'none',
					    mask: true
					});
					return
				}
				this.daishouMoney = this.money
			} else if (this.type === 'daofu') {
				if (parseFloat(this.money) < 1 || parseFloat(this.money) > 200) {
					uni.showToast({
					    title: '到付金额需为1~200元',
					    icon: 'none',
					    mask: true
					});
					return
				}
				this.daofuMoney = this.money
			} else if (this.type === 'baojia') {
				if (parseFloat(this.money) < 1 || parseFloat(this.money) > 30000) {
					uni.showToast({
					    title: '保价金额需为1~30000元',
					    icon: 'none',
					    mask: true
					});
					return
				}
				this.baojiaMoney = this.money
			}
			this.closeIncrementPop()
		},
		showPop(type) {
			this.type = type
			if (((type === 'daishou' || type === 'baojia') && this.daofuMoney) || (type === 'daofu') && (this.daishouMoney || this.baojiaMoney)) {
				return
			}
			this.incrementVisible = true
			if (type === 'daishou') {
				this.money = this.daishouMoney
				this.incrementPlaceholder = '请输入1-10000（仅保留2位小数）'
			} else if (type === 'daofu') {
				this.money = this.daofuMoney
				this.incrementPlaceholder = '请输入1-200（仅保留2位小数）'
			} else if (type === 'baojia') {
				this.money = this.baojiaMoney
				this.incrementPlaceholder = '请输入1-30000之间的整数'
			}
		},
		closeIncrementPop() {
			this.money = ''
			this.incrementVisible = false
		},
        onClickAddress() {
            this.$emit('info', {
				index: this.dataIndex
            });
        },

        onClickAddressBook() {
            this.$emit('book');
        },

        onClickDelete() {
            this.$emit('delete', {
				index: this.dataIndex
            });
        },

        onInputRemark(e) {
            this.$emit('remark', {
				index: this.dataIndex,
                detail: e.detail
            });
        },

        // 包裹件数，重量减
        bindMinus(e) {
            var type = e.currentTarget.dataset.type;

            if (type === 'count') {
                var nums = this.currentPackageCount;
            } else {
                var nums = this.currentWeight;
            }

            if (nums > 1) {
                nums--;
            } else {
                return;
            }

            this.setNumsData(nums, type);
        },

        // 包裹件数,重量加
        bindPlus(e) {
            var type = e.currentTarget.dataset.type;

            if (type === 'count') {
                var nums = this.currentPackageCount;

                if (nums < 10) {
                    nums++;
                } else {
                    return;
                }
            } else {
                var nums = this.currentWeight;

                if (nums < 100) {
                    nums++;
                } else {
                    return;
                }
            }

            this.setNumsData(nums, type);
        },

        //数量改变设置
        setNumsData: function (nums, text) {
            var minStatus = 'normal';
            var maxStatus = 'normal';

            if (nums <= 1) {
                nums = 1;
                minStatus = 'disabled';
            }

            if (text === 'weight') {
                if (nums >= 100) {
                    nums = 100;
                    maxStatus = 'disabled';
                }

                this.setData({
                    currentWeight: nums,
                    minWeightStatus: minStatus,
                    maxWeightStatus: maxStatus
                });
            } else {
                if (nums >= 10) {
                    nums = 10;
                    maxStatus = 'disabled';
                }

                this.setData({
                    currentPackageCount: nums,
                    minCountStatus: minStatus,
                    maxCountStatus: maxStatus
                });
            }
        },

        codHelp(e) {
            uni.showToast({
                title: '此服务需先由网点为您开通，具体请咨询对应网点',
                icon: 'none',
                mask: true
            });
        },

        onBlurPackageCount(e) {
            let packageCount = parseInt(e.detail.value);

            if (packageCount == null || packageCount < 1 || packageCount > 10) {
                uni.showToast({
                    title: '包裹件数需为1~10件',
                    icon: 'none',
                    mask: true
                });
            }

            this.setData({
                currentPackageCount: packageCount || 1
            });
        },

        onBlurWeight(e) {
            let weight;

            if (/^[0-9]{0,}(.[0-9]{1})$/g.test(e.detail.value)) {
                weight = +parseFloat(e.detail.value).toFixed(1);
            } else if (/^[0-9]{0,}(.[0-9]{2,})$/g.test(e.detail.value)) {
                weight = +parseFloat(e.detail.value).toFixed(2);
            } else {
                weight = parseInt(e.detail.value);
            }

            if (weight == null || weight <= 0 || weight > 100) {
                uni.showToast({
                    title: '重量需为1~100kg',
                    icon: 'none',
                    mask: true
                });
            }

            this.setData({
                currentWeight: weight || 1
            });
        },

        onBlurCod(e) {
            let cod;

            if (/^[0-9]{0,}(.[0-9]{1,})$/g.test(e.detail.value)) {
                cod = +parseFloat(e.detail.value).toFixed(1);
            } else {
                cod = parseInt(e.detail.value);
            }

            if (cod != null && (cod <= 0 || cod > 10000)) {
                uni.showToast({
                    title: '代收金额需为1~10000元',
                    icon: 'none',
                    mask: true
                });
            }

            this.setData({
                currentCod: cod || null
            });
        },

        // 代收金额输入时触发,如果有值就展示代收货款提示文案
        onInputCod(e) {
            let showCodHelpTips = e.detail.value.length > 0;

            if (showCodHelpTips != this.showCodHelpTips) {
                this.setData({
                    showCodHelpTips: showCodHelpTips
                });
            }
        },

        onBlurOtherGoodsType(e) {
            this.setData({
                otherGoodsType: e.detail.value
            });
        },

        onChangeGoodsType(e) {
            const index = e.currentTarget.dataset.index;
            this.setData({
                currentGoodsType: index,
                otherGoodsType: '',
                otherGoodsTypeFocus: true
            });
        },

        onConfirm() {
            const packageCount = this.currentPackageCount;
            const weight = this.currentWeight;
            const cod = this.currentCod;
            const goodsType = this.currentGoodsType;
            const otherGoodsType = this.otherGoodsType;

            if (packageCount == null || packageCount < 1 || packageCount > 10) {
                uni.showToast({
                    title: '包裹件数需为1~10件',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (weight == null || weight <= 0 || weight > 100) {
                uni.showToast({
                    title: '重量需为1~100kg',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (cod != null && (cod <= 0 || cod > 10000)) {
                uni.showToast({
                    title: '代收金额需为1~10000元',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (goodsType === 0 && isBlank(otherGoodsType)) {
                uni.showToast({
                    title: '请填写物品信息',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            this.closeGoods();
            this.$emit('confirm', {
				index: this.dataIndex,
                detail: {
					daishouMoney: this.daishouMoney,
					baojiaMoney: this.baojiaMoney,
					daofuMoney: this.daofuMoney,
                    packageCount,
                    weight,
                    cod,
                    goodsType: goodsType === 0 ? otherGoodsType : this.goodsTypeList[goodsType].value
                }
            });
        },

        showGoods() {
            let currentGoodsType = '';
            this.goodsTypeList.map((item, index) => {
                if (this.address.goodsType === item.value) {
                    currentGoodsType = index;
                }
            });
			console.log(currentGoodsType)
            if (!currentGoodsType) {
                currentGoodsType = 0;
            }

            this.setData({
				daofuMoney: this.address.daofuMoney || '',
				baojiaMoney: this.address.baojiaMoney || '',
				daishouMoney: this.address.daishouMoney || '',
                currentGoodsType: currentGoodsType,
                otherGoodsType: currentGoodsType === 0 ? this.address.goodsType : '',
                goodsVisible: true
            });
			console.log(this.daofuMoney)
			console.log(this.baojiaMoney)
			console.log(this.daishouMoney)
        },

        closeGoods() {
            this.setData({
                currentPackageCount: this.address.packageCount,
                currentWeight: this.address.weight,
                currentCod: this.address.cod || null,
                goodsVisible: false
            });
        },

        onTouchMove() {
            return;
        }
    },
    watch: {
        logoText: {
            handler: function (newVal) {
                this.setData({
                    logoText: newVal || '寄'
                });
            },

            immediate: true
        },

        address: {
            handler: function (newVal) {
                let currentGoodsType = '';
                this.goodsTypeList.map((item, index) => {
                    if (this.address.goodsType === item.value) {
                        currentGoodsType = index;
                    }
                });
                this.setData({
                    address: newVal,
                    currentPackageCount: newVal.packageCount || 1,
                    currentWeight: newVal.weight || 1,
                    currentCod: newVal.cod || null,
                    currentGoodsType: currentGoodsType || '',
                    otherGoodsType: currentGoodsType === 0 ? newVal.goodsType : '',
					daofuMoney: newVal.daofuMoney || '',
					baojiaMoney: newVal.baojiaMoney || '',
					daishouMoney: newVal.daishouMoney || '',
                });
				console.log(this.address)
            },

            immediate: true,
            deep: true
        }
    }
};
</script>
<style lang="scss" scoped>
.trangle{
	width: 0px;
	height: 0px;
    border-bottom: 24rpx solid #F7FBFF;
    border-left: 22rpx solid transparent;
    border-right: 22rpx solid transparent;
    position: absolute;
    bottom: 0;
    left: 56rpx;
}
view {
    box-sizing: border-box;
}
/deep/.placeholder32 {
	font-size: 28rpx !important;
	font-weight: normal !important;
	color: #999999 !important;
}
.increment-money-pop {
	background: #ffffff;
	border-radius: 16rpx;
	width: 640rpx;
	position: relative;
	.close-btn {
		position: absolute;
		right: 20rpx;
		top: 37rpx;
		width: 34rpx;
		height: 34rpx;
	}
	.increment-money-header {
		padding-top: 30rpx;
		font-size: 34rpx;
		text-align: center;
		font-weight: 500;
		color: #333333;
	}
	.increment-money-input-volumn {
		padding: 60rpx 48rpx;
		border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
		.increment-tips {
			font-size: 26rpx;
			font-weight: 400;
			color: #B3B3B3;
			padding-top: 10rpx;
		}
		.increment-money-box {
			position: relative;
			.increment-money-input {
				font-size: 34rpx;
				font-weight: bold;
				height: 80rpx;
				border-radius: 0;
				border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
				text-align: left;
			}
			.increment-money-unit {
				position: absolute;
				top: 20rpx;
				right: 0;
				font-size: 34rpx;
				font-weight: 400;
				color: #333333;
			}
		}
		
	}
	
	.bottom-btn {
		display: flex;
		width: 100%;
		.cancel-btn {
			width: calc(50% - 2rpx);
			font-size: 34rpx;
			font-weight: 500;
			color: #999999;
			text-align: center;
			padding: 30rpx 0;
			border-right: 2rpx solid rgba(0, 0, 0, 0.1);
		}
		.confirm-btn {
			width: 50%;
			font-size: 34rpx;
			font-weight: 500;
			color: #3b95fa;
			text-align: center;
			padding: 30rpx 0;
		}
	}
}
.increment-info {
	margin-bottom: 20rpx;
	.label {
		font-size: 28rpx;
		font-weight: 500;
		color: #333333;
		background-color: #ffffff;
		padding: 30rpx;
		position: relative;
	}
	.increment-list {
		background: #F7FBFF;
		.increment-column {
			padding: 36rpx 30rpx;
			border-bottom: 1rpx solid #E6E6E6;
			.increment-column-info {
				display: flex;
				align-items: center;
				justify-content: space-between;
				
				.increment-column-left {
					font-size: 28rpx;
					font-weight: 400;
					color: #333333;
				}
				.increment-column-right {
					font-size: 28rpx;
					font-weight: 400;
					.placeholder {
						color: #B3B3B3;
					}
				}
			}
			.increment-column-tips {
				font-size: 24rpx;
				font-weight: 400;
				color: #F5242D;
			}
		}
	}
}
.content {
    width: 710rpx;
    border-radius: 16rpx;
    background: #fff;
    /* box-shadow: 0 2rpx 10px rgba(0, 0, 0, 0.1); */
    border: 1rpx solid rgba(0, 0, 0, 0.1);
}

.address {
    height: 150rpx;
	border-radius: 16rpx 16rpx 0 0;
    display: flex;
    align-items: center;
}

.logo {
    border-radius: 50%;
    margin: 0 30rpx;
    color: #fff;
    font-size: 22rpx;
    display: flex;
    justify-content: center;
    align-items: center;
	.logo-image {
		width: 46rpx;
		height: 46rpx;
	}
}

.address .info {
    flex: 1;
    padding: 30rpx 0;
}

.x-line {
    width: 710rpx;
    height: 1rpx;
    background-color: #e6e6e6;
}

.y-line {
    width: 1rpx;
    height: 45rpx;
    background-color: #e6e6e6;
}

.tip1 {
    color: #999;
    font-size: 30rpx;
}

.tip2 {
    color: #ccc;
    font-size: 26rpx;
}

.name {
    color: #333;
	font-weight: 500;
    font-size: 32rpx;
}

.province {
    color: #999;
    font-size: 26rpx;
    margin-top: 14rpx;
}

.ellipsis-1 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
}

.ellipsis-2 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    word-break: break-all;
	font-size: 26rpx;
}

.opt {
    color: #3b95fa;
    font-size: 24rpx;
    width: 130rpx;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.goods .info {
	padding: 0 30rpx;
    height: 88rpx;
    display: flex;
    align-items: center;
}

.label {
    color: #333;
	font-weight: 500;
    font-size: 28rpx;
}

.service {
    flex: 1;
    text-align: right;
	&.serviceAndIncrement {
		font-size: 28rpx;
		font-weight: 500;
		color: #333333;
	}
}

.enter {
    display: inline-block;
    content: '';
    height: 16rpx;
    width: 16rpx;
    border-width: 1px 1px 0 0;
    border-color: #999;
    border-style: solid;
    transform: rotate(45deg);
}

.remark {
    color: #333;
    font-size: 28rpx;
    text-align: right;
    flex: 1;
	height: 80rpx;
}

.remark-placeholder {
    color: #ccc;
    font-size: 28rpx;
}

.goods-popup {
    background-color: #F3F3F3;
	border-radius: 16rpx 16rpx 0px 0px;
}

.title {
    color: #333;
    font-size: 32rpx;
    font-weight: 500;
	text-align: center;
    padding: 37rpx 0;
	background-color: #fff;
	position: relative;
	border-radius: 16rpx 16rpx 0px 0px;
	.close-btn {
		position: absolute;
		top: 30rpx;
		left: 30rpx;
	}
}

.input {
    height: 112rpx;
    padding: 10rpx 30rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #333;
    font-size: 28rpx;
    background-color: #fff;
}

.value {
    display: flex;
    align-items: center;
}

.stepper {
    margin: 0 auto;
    display: inline-block;
    margin-right: 10rpx;
    vertical-align: middle;
}

.stepper text {
    width: 46rpx;
	height: 46rpx;
    line-height: 43rpx;
    text-align: center;
    float: left;
    color: #333333;
    font-size: 40rpx;
	background-color: #F6F6F6;
	border-radius: 8rpx;
}

.stepper input {
    width: 120rpx;
    height: 52rpx;
    float: left;
	font-weight: 600;
    margin: 0 auto;
    text-align: center;
    font-size: 28rpx;
}

.stepper .normal {
    color: #333333;
}

.stepper .disabled {
    color: #B3B3B3;
}

.goods-popup .x-line {
    width: 690rpx;
    height: 2rpx;
    background-color: #d9d9d9;
    margin-left: 30rpx;
}

.cod {
    margin-top: 30rpx;
}

.cod-tip {
    padding: 12rpx 30rpx 32rpx 30rpx;
    color: #666;
    font-size: 24rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.tip-message {
    height: 38rpx;
    display: flex;
    align-items: center;
    line-height: 1;
}

.icon {
    width: 22rpx;
    height: 22rpx;
    padding: 8rpx;
    vertical-align: middle;
}

.goods-type {
    padding: 0 30rpx 0 30rpx;
    background-color: #fff;
}

.goods-type-list {
    padding: 24rpx 0 22rpx 0;
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
	border-bottom: 2rpx solid #E6E6E6;
}

.goods-type-item {
    width: 210rpx;
    height: 66rpx;
    line-height: 66rpx;
    text-align: center;
    border: 2rpx solid #F6F6F6;
    border-radius: 32rpx;
	background-color: #F6F6F6;
    color: #333;
    font-size: 26rpx;
    margin-bottom: 20rpx;
    margin-right: 20rpx;
}

.goods-type-item-selected {
    width: 210rpx;
    height: 66rpx;
    line-height: 66rpx;
    text-align: center;
    border: 2rpx solid #3B95FA;
    background-color: #EEF6FF;
    border-radius: 32rpx;
    color: #3B95FA;
    font-size: 26rpx;
    margin-bottom: 20rpx;
    margin-right: 20rpx;
}

.goods-type-input {
    height: 80rpx;
    border-bottom: 2rpx solid #d9d9d9;
    color: #333;
    font-size: 28rpx;
}
.confirm-btn {
	width: 100%;
	padding: 24rpx 30rpx 50rpx;
	background-color: #ffffff;
}
.confirm {
    height: 80rpx;
    line-height: 80rpx;
    background-color: #3b95fa;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    text-align: center;
}

.confirm:active {
    opacity: 0.7;
}
</style>
