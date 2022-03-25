<template>
    <block>
        <view class="content">
            <view class="address">
                <view class="logo" :style="'background-color: ' + (logoText === '寄' ? '#3b95fa' : '#ff8a00') + ';'">{{ logoText }}</view>
                <view class="info" @tap.stop.prevent="onClickAddress">
                    <view class="name ellipsis-1">
                        <view v-if="address.name">{{ address.name + ' ' + address.phone }}</view>
                        <view v-else class="tip1">{{ logoText == '寄' ? '填写寄件地址' : '填写收件地址' }}</view>
                    </view>
                    <view class="province ellipsis-2">
                        <view class="ellipsis-2" v-if="address.province">{{ address.province + '-' + address.city + '-' + address.district }}</view>
                        <view class="ellipsis-2" v-if="address.province">{{ address.address }}</view>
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
                    <text class="service name ellipsis-1">
                        {{ address.packageCount + '单' }} {{ address.weight + 'kg' }} {{ address.goodsType }} {{ address.cod ? '代收' + address.cod + '元' : '' }}
                    </text>
                    <i-icon type="enter" :size="40" color="#999" style="display: flex" />
                </view>
                <view class="x-line"></view>
                <view class="info">
                    <text class="label">备注</text>
                    <input
                        class="remark"
                        placeholder="留言给买家"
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

        <i-popup :show="goodsVisible" position="bottom" @touchmove.native.stop.prevent="onTouchMove" @close="closeGoods">
            <view class="goods-popup">
                <view class="title">
                    <text>物品信息及增值服务</text>
                    <i-icon type="close" color="#999" :size="46" @tap.native.stop.prevent="closeGoods" />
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
                    <view class="x-line"></view>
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
                </view>
                <view class="input cod">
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
                    <view class="confirm" @tap.stop.prevent="onConfirm">确认</view>
                </view>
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
            typelook: ''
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
                    packageCount,
                    weight,
                    cod,
                    goodsType: goodsType === 0 ? otherGoodsType : this.goodsTypeList[goodsType].value
                }
            });
        },

        showGoods() {
			console.log(this.address)
			console.log(this.currentPackageCount)
			console.log(this.currentWeight)
			console.log(this.currentCod)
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
                currentGoodsType: currentGoodsType,
                otherGoodsType: currentGoodsType === 0 ? this.address.goodsType : '',
                goodsVisible: true
            });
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
        },
		refreshData(data) {
			this.setData({
			    address: data,
			    currentPackageCount: data.packageCount || 1,
			    currentWeight: data.weight || 1,
			    currentCod: data.cod || null
			});
			console.log(this.address)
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
                    otherGoodsType: currentGoodsType === 0 ? newVal.goodsType : ''
                });
				console.log(this.address)
            },

            immediate: true,
            deep: true
        }
    }
};
</script>
<style>
view {
    box-sizing: border-box;
}

.content {
    width: 710rpx;
    border-radius: 10rpx;
    background: #fff;
    /* box-shadow: 0 2rpx 10px rgba(0, 0, 0, 0.1); */
    border: 1rpx solid rgba(0, 0, 0, 0.1);
}

.address {
    height: 150rpx;
    display: flex;
    align-items: center;
}

.logo {
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    margin: 0 30rpx;
    color: #fff;
    font-size: 22rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.address .info {
    flex: 1;
    padding: 30rpx 0;
}

.x-line {
    width: 650rpx;
    height: 1px;
    background-color: #d9d9d9;
}

.y-line {
    width: 1px;
    height: 90rpx;
    background-color: #d9d9d9;
}

.tip1 {
    color: #999;
    font-size: 28rpx;
}

.tip2 {
    color: #ccc;
    font-size: 24rpx;
}

.name {
    color: #333;
    font-size: 28rpx;
}

.province {
    color: #999;
    font-size: 24rpx;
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
    -webkit-line-clamp: 1;
    overflow: hidden;
    word-break: break-all;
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

.goods {
    padding: 0 30rpx;
}

.goods .info {
    height: 88rpx;
    display: flex;
    align-items: center;
}

.label {
    color: #666;
    font-size: 28rpx;
}

.service {
    flex: 1;
    margin: 0 30rpx;
    text-align: right;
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
    margin-left: 30rpx;
    flex: 1;
}

.remark-placeholder {
    color: #ccc;
    font-size: 28rpx;
}

.goods-popup {
    background-color: #f2f2f2;
}

.title {
    color: #333;
    font-size: 34rpx;
    font-weight: bold;
    display: flex;
    justify-content: space-between;
    padding: 30rpx 30rpx 60rpx 30rpx;
}

.input {
    height: 88rpx;
    padding: 0 30rpx;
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
    border: 2rpx solid #ccc;
    border-radius: 10rpx;
    margin: 0 auto;
    display: inline-block;
    margin-right: 10rpx;
    vertical-align: middle;
}

.stepper text {
    width: 48rpx;
    line-height: 52rpx;
    text-align: center;
    float: left;
    color: #3b95fa;
    font-size: 35rpx;
}

.stepper input {
    width: 120rpx;
    height: 52rpx;
    float: left;
    margin: 0 auto;
    text-align: center;
    font-size: 24rpx;
    border-left: 2rpx solid #ccc;
    border-right: 2rpx solid #ccc;
}

.stepper .normal {
    color: #3b95fa;
}

.stepper .disabled {
    color: #ccc;
}

.goods-popup .x-line {
    width: 720rpx;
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
    padding: 30rpx;
    background-color: #fff;
}

.goods-type-list {
    padding: 40rpx 0 22rpx 0;
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
}

.goods-type-item {
    width: 210rpx;
    height: 66rpx;
    line-height: 66rpx;
    text-align: center;
    border: 2rpx solid #999;
    border-radius: 10rpx;
    color: #999;
    font-size: 28rpx;
    margin-bottom: 28rpx;
    margin-right: 16rpx;
}

.goods-type-item-selected {
    width: 210rpx;
    height: 66rpx;
    line-height: 66rpx;
    text-align: center;
    border: 2rpx solid #3b95fa;
    background-color: #d8eafe;
    border-radius: 10rpx;
    color: #3b95fa;
    font-size: 28rpx;
    margin-bottom: 28rpx;
    margin-right: 16rpx;
}

.goods-type-input {
    padding-bottom: 30rpx;
    border-bottom: 2rpx solid #d9d9d9;
    color: #333;
    font-size: 28rpx;
    margin-bottom: 46rpx;
}

.confirm {
    width: 690rpx;
    height: 80rpx;
    line-height: 80rpx;
    background-color: #3b95fa;
    border-radius: 10rpx;
    color: #fff;
    font-size: 32rpx;
    text-align: center;
}

.confirm:active {
    opacity: 0.7;
}
</style>
