<template>
    <block>
        <view class="container">
            <view class="prompt">提示：多个地址中间请用";"隔开，否则无法进行批量识别！</view>
            <cover-view class="tip" v-if="before.length > 10">粘贴地址超过10条，请删减后解析</cover-view>
            <view class="addr-textarea">
                <textarea
                    class="textarea"
                    maxlength="-1"
                    :adjust-position="false"
                    auto-focus
                    @input="onInput"
                    :value="textareaValue"
                    placeholder="请粘贴地址信息，如：张三，15312345688，湖北省武汉市汉江区新区123号多个地址（请用；隔开）"
                    placeholder-class="textarea-place-holder"
                    @focus="onFocus"
                    @blur="onBlur"
                    :style="'height: ' + height"
                ></textarea>
            </view>
            <view class="addr">
                <view :class="'default ' + (isSave ? '_default' : '')" @tap="onSave">
                    <icon type="success" size="15" color="#0659EE" v-if="isSave"></icon>
                    <icon type="circle" size="15" v-else></icon>
                    <view class="default-text">
                        <!-- <view class="default-text-prompt">
          <view class="jiao"></view>
          <text>勾选可保存常用地址</text>
        </view> -->
                        <text>保存到地址簿</text>
                    </view>
                </view>
                <view class="opt">
                    <!-- <text class="{{before.length <= 10 ? 'select_num' : 'select_num_over'}}" wx:if="{{before.length > 0}}">{{before.length}} 条</text> -->
                    <text class="addr-empty" v-if="textareaValue" @tap="onEmpty">清空</text>
                    <view class="btn intell_btn" @tap="intellAnalysis" v-if="before.length > 0 && before.length <= 10">
                        <text>解析</text>
                        <text v-if="before.length > 0">{{ before.length }} 条</text>
                    </view>
                    <view class="btn disable" v-else>解析</view>
                </view>
            </view>
            <view :style="'height: ' + keyboardHeight + 'px;'"></view>
        </view>

        <!-- 授权弹窗 -->
        <van-popup :show="authVisible" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeAuthPopup" @click-overlay="closeAuthPopup">
            <view class="PrinterTotol">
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
import { parseAddress, wxGetUserInfo, miniappLogin, setBuriedPoint, login, wxLogin } from '../../utils/service';
import { isBlank, validateAddress } from '../../utils/util';
const app = getApp();
export default {
    components: {
        vanPopup
    },
    data() {
        return {
            textareaValue: '',
            before: [],
            after: [],
            isSave: false,
            height: '500rpx',
            keyboardHeight: 0,
            authVisible: false
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {},
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
        uni.getClipboardData({
            success: (res) => {
                this.setData(
                    {
                        textareaValue: res.data
                    },
                    () => {
                        this.split();
                    }
                );
            }
        });
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {
        // 关闭授权弹窗
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        /**
         * 监听地址输入
         */
        onInput: function (e) {
            const textareaValue = e.detail.value;
            this.setData(
                {
                    textareaValue: textareaValue
                },
                () => {
                    this.split();
                }
            );
        },

        /**
         * 分割输入的地址
         */
        split: function () {
            const reg = /[\;\；]/g;
            let before = this.textareaValue.split(reg);

            for (let i = 0; i < before.length; i++) {
                if (isBlank(before[i])) {
                    before.splice(i--, 1);
                }
            }

            this.setData({
                before: before
            });
        },

        /**
         * 清空智能填写内容
         */
        onEmpty: function () {
            this.setData({
                textareaValue: '',
                before: []
            });
        },

        handleUserAuth: function () {
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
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
                                        confirmColor: '#0659EE',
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

        getUserInfo: function (e) {
            if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
                uni.hideLoading();
                console.log('用户拒绝授权');
                return;
            }

            login().then(() => {
                wxGetUserInfo();
                let params = {
                    eventId: '00002'
                };
                setBuriedPoint(params);
            });
            this.closeAuthPopup();
        },

        // 关闭授权弹窗
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        /**
         * 智能解析
         */
        intellAnalysis: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.showLoading({
                title: '处理中...',
                mask: true
            });
            const param = {
                address: this.before.join(';')
            };
            parseAddress(param)
                .then((res) => {
                    if (res.status) {
                        const array = res.result;
                        let after = [];
                        array.forEach((item) => {
                            let temp = {
                                name: item.name,
                                phone: item.phone,
                                province: item.address.province,
                                city: item.address.city,
                                district: item.address.county,
                                address: item.address.detail,
                                isDefault: this.isSave
                            };

                            if (validateAddress(item.address.province, item.address.city, item.address.county) !== '') {
                                temp.province = '';
                                temp.city = '';
                                temp.district = '';
                            }

                            after.push(temp);
                        });
                        this.setData({
                            after: after
                        });
                        uni.hideLoading();

                        if (this.before.length === 1) {
                            uni.redirectTo({
                                url: `/pagesPackage/newAddress/newAddress?mode=3&address=${encodeURIComponent(JSON.stringify(this.after[0]))}&intellAddress=${encodeURIComponent(
                                    JSON.stringify(this.before[0])
                                )}`
                            });
                        } else {
                            uni.navigateTo({
                                url: `../analysisCheck/analysisCheck?before=${encodeURIComponent(JSON.stringify(this.before))}&after=${encodeURIComponent(
                                    JSON.stringify(this.after)
                                )}`
                            });
                        }

                        return;
                    }

                    uni.showToast({
                        title: '智能解析失败，请重试',
                        icon: 'none',
                        mask: true
                    });
                })
                .catch((e) => {
                    console.warn('智能解析失败：', e);
                });
        },

        /**
         * 点击保存到地址簿
         */
        onSave: function () {
            this.setData({
                isSave: !this.isSave
            });
        },

        onFocus: function (e) {
            this.setData({
                keyboardHeight: e.detail.height
            });
            uni.createSelectorQuery()
                .select('.addr-textarea')
                .boundingClientRect()
                .exec((res) => {
                    this.setData({
                        height: 'calc(' + res[0].height + 'px - 60rpx)'
                    });
                });
        },

        onBlur: function () {
            this.setData({
                keyboardHeight: 0
            });
            uni.createSelectorQuery()
                .select('.addr-textarea')
                .boundingClientRect()
                .exec((res) => {
                    this.setData({
                        height: 'calc(' + res[0].height + 'px - 60rpx)'
                    });
                });
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
/* views/addressAnalysis/addressAnalysis.wxss */

page {
    height: 100%;
    background: #fff;
}

.popup {
    background: rgba(0, 0, 0, 0) !important;
}

.PrinterTotol {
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

.tip {
    width: 100%;
    height: 80rpx;
    line-height: 80rpx;
    text-align: center;
    background: #ff8a00;
    opacity: 0.8;
    color: #fff;
    font-size: 30rpx;
}

.container {
    height: 100%;
    display: flex;
    flex-direction: column;
}

.addr-textarea {
    display: flex;
    padding: 30rpx;
    flex: 1;
}

.textarea {
    font-size: 28rpx;
    color: #333;
    text-align: justify;
    line-height: 40rpx;
    width: 100%;
}

.textarea-place-holder {
    font-size: 28rpx;
    color: #ccc;
    line-height: 40rpx;
    text-align: justify;
}

.addr {
    font-size: 26rpx;
    padding: 30rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.default {
    display: flex;
    align-items: center;
}

._default {
    color: #0659EE;
}

.default-text {
    margin-left: 10rpx;
    position: relative;
}

.default-text-prompt {
    position: absolute;
    top: -90rpx;
    background: #333333;
    width: 240rpx;
    left: -30rpx;
    padding: 10rpx 20rpx;
    border-radius: 8rpx;
    color: #fff;
}

.default-text-prompt .jiao {
    width: 30rpx;
    height: 30rpx;
    transform: rotate(45deg);
    background: #333333;
    position: absolute;
    bottom: -12rpx;
    border-radius: 8rpx;
    z-index: -1;
    left: 30rpx;
}

.opt {
    display: flex;
    align-items: center;
}

.addr-empty {
    font-size: 26rpx;
    color: #0659EE;
    padding: 20rpx;
}

.select_num {
    margin-right: 50rpx;
    color: #333;
}

.select_num_over {
    margin-right: 30rpx;
    color: #ff8a00;
}

.btn {
    width: 120rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    color: #fff;
    border-radius: 10rpx;
    margin-left: 40rpx;
}

.intell_btn {
    background: #0659EE;
}

.disable {
    background: #ccc;
}

.prompt {
    font-size: 26rpx;
    background: #fcf2e5;
    color: #df814d;
    padding: 20rpx;
}
</style>
