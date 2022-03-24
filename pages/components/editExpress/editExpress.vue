<template>
    <block>
        <view class="edit-express">
            <!-- 寄件人模块 -->
            <view class="send">
                <view class="send-header">
                    <view>
                        <text class="send-ico">寄</text>
                        <text>寄件人信息</text>
                    </view>
                    <view @tap="toEditSend">填写</view>
                </view>

                <view class="send-con">
                    <!-- 寄件人姓名手机号 -->
                    <view class="rec_name">
                        <text class="text">{{ address.sendMan }}</text>
                        <text>{{ address.sendMobile || address.sendPhone }}</text>
                    </view>
                    <!-- 寄件人地址 -->
                    <view class="rec_addr" @tap="toAddressBook">
                        <view>{{ address.sendProvince + ' ' + address.sendCity + ' ' + address.sendCounty }}</view>
                        <view class="sendAddress">{{ address.sendAddress }}</view>
                    </view>
                    <view class="arrow-ico">></view>
                </view>
            </view>

            <!-- 收件人模块 -->
            <view class="receive">
                <view class="receive-header">
                    <view>
                        <text class="receive-ico">收</text>
                        <text>收件人信息</text>
                    </view>
                </view>

                <view class="receive-con">
                    <view class="name-phone">
                        <!-- 收件人姓名 -->
                        <view class="name">
                            <text v-if="nameErrorTip" class="error-label">{{ nameErrorTip }}</text>
                            <text v-else-if="address.recMan || nameLabel" class="float-label">收件人姓名</text>
                            <input
                                :value="address.recMan"
                                placeholder="收件人姓名"
                                maxlength="16"
                                placeholder-class="input-place-holder"
                                @input="listenName"
                                type="text"
                                confirm-type="done"
                            />
                        </view>
                        <!-- 收件人姓名 -->
                        <view class="vertical-line"></view>
                        <!-- 电话 -->
                        <view class="phone">
                            <text v-if="phoneErrorTip" class="error-label">{{ phoneErrorTip }}</text>
                            <text v-else-if="address.recMobile || address.recPhone" class="float-label">手机或者0开头的固话</text>
                            <input
                                type="text"
                                placeholder="手机或者0开头的固话"
                                :value="address.recMobile === null ? address.recPhone : address.recMobile"
                                placeholder-class="input-place-holder"
                                @input="listenPhone"
                                @blur="onBlurPhone"
                                confirm-type="done"
                            />
                        </view>
                        <!-- 电话 -->
                    </view>
                </view>
                <!-- 寄件人姓名和电话 -->

                <!-- 水平居右分割线 -->
                <view class="horizontal-line"></view>
                <!-- 水平居右分割线 -->

                <!-- 省市区选择 -->
                <view class="location">
                    <view class="address" @tap="getRegionData">
                        <text v-if="regionErrorTip" class="error-label">{{ regionErrorTip }}</text>
                        <text v-else class="float-label">省-市-区</text>
                        <text :class="regionErrorTip ? 'input-place-holder' : ''">{{ region }}</text>
                    </view>
                    <view class="gps" @tap="locationAddress">
                        <image src="/static/pages/images/position.png" />
                    </view>
                </view>
                <!-- 省市区选择 -->

                <!-- 水平居右分割线 -->
                <view class="horizontal-line"></view>
                <!-- 水平居右分割线 -->

                <!-- 详细地址 -->
                <view class="full-address">
                    <view>
                        <text v-if="address.recAddress || addressLabel" class="float-label">详细地址</text>
                        <input
                            placeholder="详细地址"
                            :value="address.recAddress"
                            maxlength="50"
                            placeholder-class="input-place-holder"
                            @input="listenAddress"
                            type="text"
                            confirm-type="done"
                        />
                    </view>
                </view>
                <!-- 详细地址 -->
            </view>

            <!-- 物品信息及备注 -->
            <view class="remark-box">
                <view class="info" @tap.stop.prevent="showGoods">
                    <text class="label">物品信息及增值服务</text>
                    <text class="service name ellipsis-1">
                        {{ '1件' }} {{ address.weight / 1000 + 'kg' }} {{ address.title }} {{ address.collectionMoney ? '代收' + address.collectionMoney + '元' : '' }}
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
                        :value="address.buyerMessage"
                        @input="onInputRemark"
                        type="text"
                        confirm-type="done"
                    />
                </view>
            </view>

            <!-- 底部固定确认栏 -->
            <view class="submit-bar">
                <view class="submit-btn" @tap="submitOrder">确认</view>
            </view>
        </view>

        <!-- 省市区选择 -->
        <region id="region" ref="regionRef" :region-txt="region" @confirmDate="confirmRegion" @cancel="cancelRegion"></region>
        <!-- 省市区选择 -->

        <i-popup :show="goodsVisible" position="bottom" @touchmove.native.stop.prevent="onTouchMove" @close="closeGoods">
            <view class="goods-popup">
                <view class="title">
                    <text>物品信息及增值服务</text>
                    <i-icon type="close" color="#999" :size="46" @tap.native.stop.prevent="closeGoods" />
                </view>
                <view style="background-color: #fff">
                    <view class="input">
                        <text class="label">包裹件数</text>
                        <view>
                            <text style="width: 30rpx">1件</text>
                        </view>
                    </view>
                    <view class="x-line"></view>
                    <view class="input">
                        <text class="label">重量</text>
                        <view class="value">
                            <view class="stepper" v-if="!typelook">
                                <text :class="minWeightStatus" @tap="bindMinus" data-type="weight">-</text>
                                <input placeholder="请输入" placeholder-class="remark-placeholder" type="digit" maxlength="6" :value="address.weight / 1000" @blur="onBlurWeight" />
                                <text :class="maxWeightStatus" @tap="bindPlus" data-type="weight">+</text>
                            </view>
                            <text style="width: 30rpx">kg</text>
                        </view>
                    </view>
                </view>
                <view class="input cod">
                    <text class="label">代收金额</text>
                    <view class="value">
                        <input
                            placeholder="请输入"
                            placeholder-class="remark-placeholder"
                            type="digit"
                            maxlength="7"
                            :value="address.collectionMoney || ''"
                            @blur="onBlurCod"
                            @input="onInputCod"
                        />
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
                    <view class="label">物品类型</view>
                    <view class="goods-type-list">
                        <view
                            :class="currentGoodsType === index ? 'goods-type-item-selected' : 'goods-type-item'"
                            :data-index="index"
                            @tap.stop.prevent="onChangeGoodsType"
                            v-for="(item, index) in goodsTypeList"
                            :key="index"
                        >
                            {{ item }}
                        </view>
                    </view>
                    <input
                        v-if="currentGoodsType === 5"
                        class="goods-type-input"
                        maxlength="25"
                        placeholder="请输入物品类型"
                        placeholder-class="tip1"
                        :focus="otherGoodsTypeFocus"
                        :value="address.title"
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
import region from '@/components/region/region';
import regeneratorRuntime from '../../../libs/regenerator';
import { isBlank, isMobileOrTel, validateAddress } from '../../../utils/util';
import { selectOrderInfo, editOrder, parseAddress } from '../../../utils/service';
const app = getApp();
export default {
    components: {
        iIcon,
        iPopup,
        region
    },
    data() {
        return {
            goodsTypeList: ['文件', '数码产品', '生活用品', '服饰', '食品', '其他'],
            currentGoodsType: 2,
            otherGoodsType: '',
            otherGoodsTypeFocus: false,
            goodsVisible: false,
            regionErrorTip: false,

            /**
             * 传递过来的地址信息
             */
            address: {
                weight: '',
                recProvince: '',
                recCity: '',
                recCounty: '',
                recAddress: '',
                recMan: '',
                recMobile: '',
                collectionMoney: '',
                title: '',
                buyerMessage: '',
                sendMan: '',
                sendMobile: '',
                sendPhone: '',
                sendProvince: '',
                sendCity: '',
                sendCounty: '',
                sendAddress: '',
                recPhone: ''
            },

            /**
              /**
               * 省市区选择器的值
               */
            region: '请选择省-市-区',

            /**
             * 省市区选择是否可见
             */
            regionVisible: false,

            /**
             * 是否可以确认
             */
            canConfirm: false,

            /**
             * 是否打开物品信息弹窗
             * **/
            goodsVisible: false,

            /**
             * 是否展示文案‘请确保已在网点开通此服务’
             * **/
            showCodHelpTips: false,

            nameErrorTip: '',
            phoneErrorTip: '',
            minWeightStatus: '',
            maxWeightStatus: '',
            nameLabel: '',
            addressLabel: '',
            typelook: ''
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        const address = JSON.parse(options.list); // 获取 region 组件

        // this.region = this.$mp.page.selectComponent('#region');
        this.getOrderDetail(address);
    },
    methods: {
        // 获取订单详情
        getOrderDetail: async function (list) {
            try {
                const res = await selectOrderInfo({
                    tid: list.tid,
                    shopId: list.shopId
                });

                if (res.status) {
                    const address = res.result.orderInfo;
                    this.setData({
                        address: { ...res.result.goodsInfo[0], ...res.result.orderInfo },
                        region: address.recProvince && address.recCity && address.recCounty ? `${address.recProvince}-${address.recCity}-${address.recCounty}` : '请选择省-市-区'
                    });
                    this.setData({
                        'address.weight': this.address.weight > 0 ? this.address.weight : 1000
                    });
                }
            } catch (err) {
                console.warn('订单详情', err);
            }
        },

        /**
         * 选择省市区
         */
        getRegionData: function () {
            this.$refs.regionRef.showRegion();
            this.setData({
                regionVisible: true
            });
        },

        /**
         * 取消省市区选择
         */
        cancelRegion: function () {
            setTimeout(() => {
                this.setData({
                    regionVisible: false
                });
            }, 100);
        },

        /**
         * 确定省市区选择
         */
        confirmRegion: function () {
            const region = this.$refs.regionRef.$data;
            const province = region.provinceList[region.regionIndex[0]]['text'];
            const city = region.cityList[region.regionIndex[1]]['text'];
            const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';
            this.setData(
                {
                    region: `${province}-${city}-${district}`,
                    ['address.recProvince']: province,
                    ['address.recCity']: city,
                    ['address.recCounty']: district,
                    regionErrorTip: null
                },
                () => {
                    this.$refs.regionRef.hideRegion();
                    this.validateCanConfirm();
                }
            );
        },

        /**
         * 定位
         */
        locationAddress: function () {
            uni.chooseLocation({
                success: (res) => {
                    parseAddress({
                        address: res.address
                    })
                        .then((res) => {
                            const address = res.result[0].address;
                            let regionErrorTip;
                            this.setData(
                                {
                                    regionErrorTip: (regionErrorTip = validateAddress(address.province, address.city, address.county)) ? `请选择正确的${regionErrorTip}信息` : null,
                                    region: address.province && address.city && address.county ? `${address.province}-${address.city}-${address.county}` : '请选择省-市-区',
                                    ['address.recProvince']: address.province,
                                    ['address.recCity']: address.city,
                                    ['address.recCounty']: address.county,
                                    ['address.recAddress']: address.detail
                                },
                                () => {
                                    this.validateCanConfirm();
                                }
                            );
                        })
                        .catch((err) => {
                            uni.showToast({
                                title: '定位失败，请重试',
                                icon: 'none',
                                mask: true
                            });
                            console.warn('智能解析失败', err);
                        });
                }
            });
        },

        /**
         * 校验是否可以确认
         */
        validateCanConfirm: function () {
            if (this.validateAddress(this.address)) {
                this.setData({
                    canConfirm: true
                });
            } else {
                this.setData({
                    canConfirm: false
                });
            }
        },

        /**
         * 输入时动态校验
         */
        validateAddress: function (address) {
            if (isBlank(address.recMan)) {
                return false;
            }

            if (isBlank(address.recMobile)) {
                return false;
            }

            if (isBlank(address.recProvince) || isBlank(address.recCity) || isBlank(address.recCounty)) {
                return false;
            }

            if (isBlank(address.recAddress)) {
                return false;
            }

            return true;
        },

        /**
         * 监听详细地址输入
         */
        listenAddress: function (e) {
            this.setData(
                {
                    ['address.recAddress']: e.detail.value
                },
                () => {
                    this.validateCanConfirm();
                }
            );
        },

        /**
         * 监听姓名输入
         */
        listenName: function (e) {
            this.setData(
                {
                    ['address.recMan']: e.detail.value,
                    nameErrorTip: !isBlank(e.detail.value) ? null : '请输入姓名'
                },
                () => {
                    this.validateCanConfirm();
                }
            );
        },

        /**
         * 监听电话输入
         */
        listenPhone: function (e) {
            var tmp = e.detail.value.replace(/[^0-9-\*]/g, '');
            this.setData(
                {
                    ['address.recMobile']: tmp,
                    phoneErrorTip: !isBlank(tmp) ? null : '请输入手机号'
                },
                () => {
                    this.validateCanConfirm();
                }
            );
        },

        onBlurPhone: function (e) {
            var phone = e.detail.value.replace(/\D/g, '');
            var tmp = /^[1][3-9]\d{9}$/;
            var reg = new RegExp(tmp, 'g');

            if (reg.exec(phone)) {
                this.setData({
                    ['address.recMobile']: phone,
                    phoneErrorTip: null
                });
            }
        },

        // 打开物品信息弹窗
        showGoods() {
            console.log(this.address);
            let currentGoodsType = this.goodsTypeList.indexOf(this.address.title);

            if (currentGoodsType === -1) {
                currentGoodsType = 5;
            }

            this.setData({
                currentGoodsType: currentGoodsType,
                goodsVisible: true
            });
        },

        // 关闭物品信息弹窗
        closeGoods() {
            this.setData({
                goodsVisible: false
            });
        },

        // 包裹件数，重量减
        bindMinus(e) {
            var type = e.currentTarget.dataset.type;
            var nums = this.address.weight / 1000;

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
            var nums = this.address.weight / 1000;

            if (nums < 100) {
                nums++;
            } else {
                return;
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
                    ['address.weight']: nums * 1000,
                    minWeightStatus: minStatus,
                    maxWeightStatus: maxStatus
                });
            }
        },

        onBlurWeight(e) {
            console.log(e);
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
                ['address.weight']: weight * 1000 || 1000
            });
        },

        codHelp(e) {
            uni.showToast({
                title: '此服务需先由网点为您开通，具体请咨询对应网点',
                icon: 'none',
                mask: true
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
                ['address.collectionMoney']: cod || null
            });
        },

        onBlurOtherGoodsType(e) {
            this.setData({
                ['address.title']: e.detail.value
            });
        },

        onChangeGoodsType(e) {
            const index = e.currentTarget.dataset.index;
            this.setData({
                currentGoodsType: index,
                ['address.title']: index === 5 ? '' : this.goodsTypeList[index],
                otherGoodsTypeFocus: true
            });
        },

        // 物品信息提交
        onConfirm() {
            const weight = this.address.weight / 1000;
            const cod = this.address.collectionMoney;
            const goodsType = this.currentGoodsType;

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

            if (goodsType === 5 && isBlank(this.address.title)) {
                uni.showToast({
                    title: '物品类型不能为空',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            this.closeGoods();
        },

        // 填写寄件人
        toEditSend: function () {
            const send = {
                address: this.address.sendAddress,
                city: this.address.sendCity,
                district: this.address.sendCounty,
                isDefault: false,
                name: this.address.sendMan,
                phone: this.address.sendMobile || this.address.sendPhone,
                province: this.address.sendProvince
            };
            uni.navigateTo({
                url: `/pages/newAddress/newAddress?mode=9&address=${encodeURIComponent(JSON.stringify(send))}`
            });
        },

        // 跳转到寄件人地址簿
        toAddressBook: function () {
            uni.navigateTo({
                url: `/pages/sendAddressBook/sendAddressBook?mode=4`
            });
        },

        /**
         * 绑定用户输入的备注
         */
        onInputRemark: function (e) {
            this.setData({
                ['address.buyerMessage']: e.detail.value
            });
        },

        // 编辑订单提交
        submitOrder: function () {
            const address = this.address;
            console.log(address);

            if (this.nameErrorTip) {
                uni.showToast({
                    title: '请核对收件人姓名',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (this.phoneErrorTip || !isMobileOrTel(address.recMobile || address.recPhone)) {
                uni.showToast({
                    title: '请核对收件人手机号',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (!address.recAddress) {
                uni.showToast({
                    title: '请输入收件人的详细地址',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (address.recAddress.length < 4) {
                uni.showToast({
                    title: '详细地址必须在4-50个汉字之间',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            editOrder({
                request: JSON.stringify({
                    id: address.id,
                    sendMan: address.sendMan,
                    sendPhone: address.sendMobile || address.sendPhone,
                    sendProvince: address.sendProvince,
                    sendCity: address.sendCity,
                    sendCounty: address.sendCounty,
                    sendAddress: address.sendAddress,
                    recMan: address.recMan,
                    recPhone: address.recMobile || address.recPhone,
                    recProvince: address.recProvince,
                    recCity: address.recCity,
                    recCounty: address.recCounty,
                    recAddress: address.recAddress,
                    goodsType: address.title,
                    remark: address.buyerMessage,
                    weight: address.weight,
                    collectionMoney: address.collectionMoney
                })
            }).then((res) => {
                if (res.status) {
                    uni.navigateBack({
                        delta: 1
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }
            });
        },

        onTouchMove() {
            return;
        }
    }
};
</script>
<style>
/* pages/components/editExpress/editExpress.wxss */

.send {
    margin-bottom: 20rpx;
}

.send-header,
.receive-header {
    height: 76rpx;
    border-bottom: 1rpx solid #e6e6e6;
    padding: 0 30rpx;
    display: flex;
    justify-content: space-between;
    line-height: 76rpx;
    font-size: 28rpx;
    background: #fff;
    align-items: center;
}

.send-ico {
    display: inline-block;
    width: 42rpx;
    height: 42rpx;
    border-radius: 50%;
    text-align: center;
    margin-right: 20rpx;
    background: #3b95fa;
    color: #fff;
    line-height: 42rpx;
}

.send-con {
    height: 162rpx;
    padding: 20rpx 30rpx 0;
    background: #fff;
    position: relative;
}

.rec_name {
    color: #333;
    font-size: 28rpx;
    font-weight: bold;
    line-height: 44rpx;
    display: flex;
    align-items: center;
}

.text {
    margin-right: 20rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 310rpx;
    display: inline-block;
}

.rec_addr {
    color: #444;
    font-size: 26rpx;
    line-height: 44rpx;
}

.arrow-ico {
    position: absolute;
    top: 50rpx;
    right: 32rpx;
    font-size: 40rpx;
    color: #999999;
}

.receive {
    margin-bottom: 20rpx;
}

.receive-ico {
    display: inline-block;
    width: 42rpx;
    height: 42rpx;
    border-radius: 50%;
    text-align: center;
    margin-right: 20rpx;
    background: #ff8a00;
    color: #fff;
    line-height: 42rpx;
}

.sendAddress {
    width: 500rpx;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
    word-break: break-all;
}

.name-phone {
    width: 100%;
    height: 110rpx;
    background: #fff;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: center;
}

.name-phone .name {
    width: 45%;
    margin-left: 30rpx;
}

.name-phone .vertical-line {
    width: 1px;
    height: 70rpx;
    background: #e6e6e6;
}

.name-phone .phone {
    width: 45%;
    margin-left: 30rpx;
    font-size: 28rpx;
}

.error-label {
    font-size: 22rpx;
    color: #ff8a00;
}

.float-label {
    font-size: 22rpx;
    color: #ccc;
}

.input-place-holder {
    font-size: 28rpx;
    color: #ccc;
    line-height: 40rpx;
}

.horizontal-line {
    width: 720rpx;
    height: 1px;
    background: #e6e6e6;
    align-self: flex-end;
}

.location {
    width: 100%;
    height: 110rpx;
    background: #fff;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
}

.location .address {
    height: 100%;
    width: 85%;
    margin-left: 30rpx;
    display: flex;
    flex-direction: column;
    justify-content: center;
    font-size: 28rpx;
}

.location .gps {
    width: 15%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.location .gps image {
    width: 28rpx;
    height: 36rpx;
}

.full-address {
    width: 100%;
    height: 110rpx;
    background: #fff;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: center;
    font-size: 28rpx;
}

.full-address view {
    margin-left: 30rpx;
    width: 100%;
}

.remark-box {
    background: #fff;
}

.info {
    height: 88rpx;
    display: flex;
    align-items: center;
    padding: 0 30rpx;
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

.name {
    color: #333;
    font-size: 28rpx;
}

.ellipsis-1 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
}

.x-line {
    width: 100%;
    height: 1px;
    background-color: #d9d9d9;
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
    height: 1px;
    background-color: #d9d9d9;
    margin-left: 30rpx;
}

.cod {
    margin-top: 50rpx;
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
    justify-content: space-between;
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

.submit-bar {
    width: 750rpx;
    height: 100rpx;
    background: #fff;
    position: fixed;
    left: 0;
    bottom: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 1px 1px 7rpx #e6e6e6 inset;
}

.submit-bar .submit-btn {
    width: 690rpx;
    height: 80rpx;
    background: #3b95fa;
    border-radius: 10rpx;
    color: #fff;
    font-size: 32rpx;
    line-height: 36rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>
