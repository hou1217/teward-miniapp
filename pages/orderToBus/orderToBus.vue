<template>
    <block>
        <view class="container">
            <view class="orderToBusTitle">
                <!-- <view class="grayCircle"></view> -->
                <image :src="avatarUrl" class="grayCircle" />
                <text class="title">{{ inviter }} 邀请您填写订单信息</text>
            </view>
            <view class="sendAddress addressBox" v-if="!sendCodeAddress">
                <view class="circleText" style="background: #3b95fa">寄</view>
                <view class="addressMes noMes" v-if="!sendAddress.sendAddress" @tap="addSendAddress">填写寄件地址</view>
                <view class="addressMes hasMes" v-else @tap="editSendAddress">
                    <view class="name ellipsis-1">{{ sendAddress.sendName + ' ' + sendAddress.sendMobile }}</view>
                    <view class="ellipsis-2" style="margin-top: 14rpx">{{ sendAddress.sendProv + '-' + sendAddress.sendCity + '-' + sendAddress.sendCountry }}</view>
                    <view class="ellipsis-2">{{ sendAddress.sendAddress }}</view>
                </view>
                <view class="y-line"></view>
                <text class="opt" @tap="toSendAddressBook">地址簿</text>
            </view>

            <view class="receiveAddress addressBox">
                <view class="orderRow">
                    <view class="circleText" style="background: #ff8a00">收</view>
                    <view class="addressMes" @tap="addReceiveAddress" v-if="!hasReceiveAddress">填写收件地址</view>
                    <view class="addressMes hasMes" v-else @tap="editReceiveAddress">
                        <view class="name ellipsis-1">{{ receiveAddress.receiveName + ' ' + receiveAddress.receiveMobile }}</view>
                        <view class="ellipsis-2" style="margin-top: 14rpx">
                            {{ receiveAddress.receiveProv + '-' + receiveAddress.receiveProv + '-' + receiveAddress.receiveCountry }}
                        </view>
                        <view class="ellipsis-2">{{ receiveAddress.receiveAddress }}</view>
                    </view>
                    <view class="y-line"></view>
                    <text class="opt" @tap="toReceviceAddressBook">地址簿</text>
                </view>
                <view class="rowLine"></view>
                <view class="leaveMess">
                    <text style="height: 44rpx; line-height: 44rpx; color: #666666; font-size: 28rpx; margin-left: 30rpx">备注</text>
                    <input class="weui-input" type="text" placeholder-style="color: #d9d9d9" @input="bindKeyInput" placeholder="留言给对方" />
                </view>
            </view>

            <view class="bottonView">
                <button class="imediateOrder" @tap="addSendingCodeOrder">立即下单</button>
            </view>
        </view>

        <!-- 授权弹窗 -->
        <van-popup :show="authVisible" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeAuthPopup" @click-overlay="closeAuthPopup">
            <view class="authPrinterTotol">
                <view class="closePopup" @tap="closeAuthPopup">x</view>
                <view class="authText">欢迎使用中通快递管家</view>
                <button class="authWxLogin" open-type="getUserInfo" @getuserinfo="getUserInfo" lang="zh_CN">
                    <image src="/static/images/wxIco.png" class="wxIco"></image>
                    <view>微信授权</view>
                </button>
            </view>
        </van-popup>
    </block>
</template>

<script>
import vanPopup from '../../components/popup/index';
import { addSendingCodeOrder, getSendingCodeInfo, wxGetUserInfo, login, miniappLogin, wxLogin, setBuriedPoint } from '../../utils/service';
const app = getApp();
export default {
    components: {
        vanPopup
    },
    data() {
        return {
            inviter: '',
            avatarUrl: '',
            sendCodeAddress: false,
            hasSendAddress: false,
            sendAddress: {
                sendProv: '',
                sendCity: '',
                sendCountry: '',
                sendAddress: '',
                sendName: '',
                sendMobile: ''
            },
            hasReceiveAddress: false,
            receiveAddress: {
                receiveProv: '',
                receiveCity: '',
                receiveCountry: '',
                receiveAddress: '',
                receiveName: '',
                receiveMobile: ''
            },
            remark: '',
            sendingCodeId: '',
            authVisible: false
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        const { sendingCodeId } = { ...options };
        console.log(options);

        if (sendingCodeId) {
            this.getSendingCodeInfo(sendingCodeId);
        }
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {
        // 判断用户授权
        getUserInfo: function (e) {
            let that = this;

            if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
                console.log('用户拒绝授权');
                return;
            }

            login().then(() => {
                let params = {
                    eventId: '00002'
                };
                setBuriedPoint(params);
            });
            this.closeAuthPopup();
        },

        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        handleUserAuth: function () {
            if (!app.globalData.store.getters || !app.globalData.store.getters.userInfo) {
                wxGetUserInfo().then((res) => {
                    if (!res) {
                        this.setData({
                            authVisible: true
                        });
                        return false;
                    } else {
                        wxLogin()
                            .then((res) => miniappLogin(res))
                            .then((res) => {
                                if (!res) {
                                    uni.showModal({
                                        title: '温馨提示',
                                        content: '登录后才可进行更多操作，请登录',
                                        cancelText: '暂不登录',
                                        confirmText: '立即登录',
                                        cancelColor: '#333333',
                                        confirmColor: '#3B95FA',
                                        success: function (res) {
                                            uni.hideLoading();

                                            if (res.confirm) {
                                                uni.navigateTo({
                                                    url: '/pages/authorization/authorization'
                                                });
                                            } else if (res.cancel) {
                                                //
                                            }
                                        }
                                    });
                                    return false;
                                }

                                return true;
                            });
                    }
                });
                return false;
            }

            return true;
        },

        /**
         * 跳转到寄件地址薄
         */
        toSendAddressBook() {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: '/pages/sendAddressBook/sendAddressBook?mode=8'
            });
        },

        /**
         * 跳转到收件地址薄
         */
        toReceviceAddressBook() {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: '/pages/receiveAddressBook/receiveAddressBook?mode=8'
            });
        },

        /**
         * input 事件监听
         * @param e
         */
        bindKeyInput(e) {
            this.setData({
                remark: e.detail.value
            });
        },

        /**
         * 寄件码寄件 下单
         */
        addSendingCodeOrder() {
            if (!this.handleUserAuth()) {
                return;
            }

            const params = this.hasAddressMes();

            if (!params) {
                uni.showToast({
                    title: '请输入完整的收寄信息',
                    icon: 'none',
                    mask: true
                });
            } else {
                const { avatarUrl, nickName } = { ...app.globalData.store.getters.userInfo };
                params.headAddress = avatarUrl;
                params.nickName = nickName;
                addSendingCodeOrder({
                    request: JSON.stringify(params)
                })
                    .then((res) => {
                        console.log(res);

                        if (res.status) {
                            uni.showToast({
                                title: '订单创建成功',
                                icon: 'none',
                                duration: 1500
                            });
                            setTimeout(() => {
                                uni.navigateTo({
                                    url: `/pages/orderToBus/page/submitSuccess/submitSuccess?orderMes=${encodeURIComponent(JSON.stringify(res.result))}&inviter=${
                                        this.inviter
                                    }&avatarUrl=${encodeURIComponent(this.avatarUrl)}&sendCodeAddress=${this.sendCodeAddress ? 1 : 0}`
                                });
                            }, 1500);
                        } else {
                            uni.showToast({
                                title: res.message,
                                icon: 'none'
                            });
                        }
                    })
                    .catch((err) => {
                        console.error(err);
                    });
            }
        },

        hasAddressMes() {
            const { receiveProv, receiveCity, receiveCountry, receiveAddress, receiveName, receiveMobile } = { ...this.receiveAddress };
            const { sendProv, sendCity, sendCountry, sendAddress, sendName, sendMobile } = { ...this.sendAddress };
            const { sendingCodeId, remark } = { ...this };

            if (
                !receiveProv ||
                !receiveCity ||
                !receiveCountry ||
                !receiveAddress ||
                !receiveName ||
                !receiveMobile ||
                !sendProv ||
                !sendCity ||
                !sendCountry ||
                !sendAddress ||
                !sendName ||
                !sendMobile
            ) {
                return false;
            }

            const params = {
                sendingCodeId,
                receiveProv,
                receiveCity,
                receiveCountry,
                receiveAddress,
                receiveName,
                receiveMobile,
                sendProv,
                sendCity,
                sendCountry,
                sendAddress,
                sendName,
                sendMobile,
                remark
            };
            return params;
        },

        /**
         * 根据 寄件码id获取寄件信息
         * @param sendingCodeId
         */
        getSendingCodeInfo(sendingCodeId) {
            const self = this;
            getSendingCodeInfo({
                request: JSON.stringify({
                    encryptId: `${sendingCodeId}`
                })
            })
                .then((res) => {
                    console.log('136行', res);

                    if (res.status) {
                        const { sendProv, sendCity, sendCountry, sendAddress, sendName, sendMobile, creatorNickName, creatorHeadAddress } = { ...res.result };
                        console.log(creatorNickName);
                        console.log(creatorHeadAddress);

                        if (sendProv) {
                            self.setData({
                                sendingCodeId,
                                sendAddress: {
                                    sendProv,
                                    sendCity,
                                    sendCountry,
                                    sendAddress,
                                    sendName,
                                    sendMobile
                                },
                                inviter: creatorNickName,
                                avatarUrl: creatorHeadAddress,
                                hasSendAddress: true,
                                sendCodeAddress: true
                            });
                        } else {
                            self.setData({
                                sendingCodeId,
                                inviter: creatorNickName,
                                avatarUrl: creatorHeadAddress
                            });
                        }
                    }
                })
                .catch((err) => {
                    console.error(err);
                });
        },

        /**
         * 添加寄件地址
         */
        addSendAddress() {
            uni.navigateTo({
                url: '/pages/newAddress/newAddress?mode=1&addressType=1'
            });
        },

        /**
         * 编辑寄件地址
         */
        editSendAddress() {
            const { sendProv, sendCity, sendCountry, sendAddress, sendName, sendMobile } = { ...this.sendAddress };
            const address = {
                province: sendProv,
                city: sendCity,
                district: sendCountry,
                address: sendAddress,
                name: sendName,
                phone: sendMobile
            };
            uni.navigateTo({
                url: `/pages/newAddress/newAddress?mode=6&addressType=2&address=${encodeURIComponent(JSON.stringify(address))}`
            });
        },

        /**
         * 添加收件地址
         */
        addReceiveAddress() {
            uni.navigateTo({
                url: '/pages/newAddress/newAddress?mode=3&addressType=3'
            });
        },

        /**
         * 编辑收件地址
         */
        editReceiveAddress() {
            const { receiveProv, receiveCity, receiveCountry, receiveAddress, receiveName, receiveMobile } = { ...this.receiveAddress };
            const address = {
                province: receiveProv,
                city: receiveCity,
                district: receiveCountry,
                address: receiveAddress,
                name: receiveName,
                phone: receiveMobile
            };
            uni.navigateTo({
                url: `/pages/newAddress/newAddress?mode=2&addressType=4&address=${encodeURIComponent(JSON.stringify(address))}`
            });
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
/*.container{*/
/*  display: flex;*/
/*  justify-content: center;*/
/*  align-items: center;*/
/*}*/
.orderToBusTitle {
    box-sizing: border-box;
    width: 750rpx;
    margin: 30rpx 0 28rpx;
    padding: 0 30rpx;
    display: flex;
    justify-content: flex-start;
    align-items: center;
}

.popup {
    background: rgba(0, 0, 0, 0) !important;
}

.authPrinterTotol {
    width: 100%;
    /* margin: 0 auto 10px; */
    background-color: #fff;
    position: relative;
    padding-top: 80rpx;
    text-align: center;
    overflow: hidden;
}

.closePopup {
    position: absolute;
    right: 20rpx;
    top: 20rpx;
    font-size: 60rpx;
    padding: 0 25rpx;
    color: #ccc;
}

.authText {
    font-size: 36rpx;
    color: #333333;
    margin: 30rpx 0;
}

.authWxLogin {
    width: 630rpx;
    height: 88rpx;
    line-height: 88rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 32rpx;
    background: #00bd64;
    color: #fff;
    margin: 50rpx auto 80rpx;
}

.wxIco {
    width: 45rpx;
    height: 45rpx;
    margin-right: 20rpx;
}

.orderToBusTitle .grayCircle {
    width: 72rpx;
    height: 72rpx;
    border-radius: 50%;
    background-color: #cccccc;
    margin-right: 19rpx;
}

.orderToBusTitle .title {
    font-size: 32rpx;
    color: #333333;
}

.addressBox {
    width: 710rpx;
    min-height: 200rpx;
    border-radius: 10rpx;
    background-color: #fff;
    border: 1rpx solid #e6e6e6;
    margin: 0 auto;
    margin-bottom: 20rpx;
}

.sendAddress {
    display: flex;
    justify-content: flex-start;
    align-items: center;
}

.orderRow {
    width: 710rpx;
    min-height: 200rpx;
    display: flex;
    justify-content: flex-start;
    align-items: center;
}

.circleText {
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    color: #ffffff;
    font-size: 24rpx;
    text-align: center;
    margin-left: 30rpx;
}
.addressMes {
    width: 510rpx;
    margin-left: 30rpx;
    font-size: 30rpx;
    color: #999999;
}
.y-line {
    width: 1px;
    height: 90rpx;
    background-color: #d9d9d9;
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
.nameAndPhone {
    color: #333333;
    font-size: 28rpx;
}
.ellipsis-1 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
}
.name {
    color: #333;
    font-size: 28rpx;
}
.ellipsis-2 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
    word-break: break-all;
    font-size: 24rpx;
}

.receiveAddress {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
}

.leaveMess {
    width: 710rpx;
    height: 93rpx;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
}

.rowLine {
    width: 650rpx;
    border-bottom: 1px solid #d9d9d9;
}

.weui-input {
    color: #b3b3b3;
    font-size: 28rpx;
    margin-left: 30rpx;
    height: 48rpx;
    line-height: 48rpx;
    border: none;
    outline: none;
}
.weui-input::-webkit-input-placeholder {
    color: #d9d9d9;
}

.bottonView {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 750rpx;
    background-color: #fff;
}

.imediateOrder {
    width: 690rpx;
    height: 80rpx;
    line-height: 80rpx;
    color: #ffffff;
    margin: 10rpx auto;
    background-color: #3b95fa;
}
</style>
