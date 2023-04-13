<template>
    <block>
        <button class="cell" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber">
            <text class="left fc-333 fs-30">使用微信绑定手机号</text>
            <view class="right fs-30 fc-blue">
                <text style="margin-right: 20rpx">去授权</text>
                <i-icon type="enter" :size="30" color="#999" />
            </view>
        </button>

        <view class="content">
            <view class="cell">
                <view class="left fc-333 fs-30">
                    <image class="img" src="/static/pages/images/mobile.png" />
                    <input
                        placeholder="请输入手机号"
                        placeholder-class="fc-999 fs-30"
                        :value="mobile"
                        :focus="mobileFocus"
                        type="number"
                        @blur="onBlurMobile"
                        @focus="onFocusMobile"
                        @input="onInputMobile"
                    />
                    <i-icon
                        :style="!(mobile && mobileFocus) ? 'display: none;' : 'padding: 10rpx 0 10rpx 10rpx;'"
                        type="delete_fill"
                        :size="40"
                        color="#999"
                        @tap.native.stop.prevent="onClearMobile"
                    />
                    <picker @change="onChangeMobile" :value="index" :range="accountList" @tap.stop.prevent="onBlurMobileDelay">
                        <i-icon
                            v-if="showList && accountList.length > 0"
                            :style="mobile && mobileFocus ? 'display: none;' : 'padding: 10rpx 0 10rpx 10rpx;'"
                            type="unfold"
                            :size="40"
                            color="#999"
                        />
                    </picker>
                </view>
            </view>

            <view class="x-line"></view>
            <view class="cell">
                <view class="left fc-333 fs-30">
                    <image class="img" src="/static/pages/images/captcha.png" />
                    <input maxlength="4" placeholder="请输入图片验证码" placeholder-class="fc-999 fs-30" :value="captchaCode" @input="onCaptchaCodeInput" />
                </view>
                <image :src="codeImage" class="codeImage" @tap="changeCodeImage"></image>
            </view>

            <view class="x-line"></view>
            <view class="cell">
                <view class="left fc-333 fs-30">
                    <image class="img" src="/static/pages/images/captcha.png" />
                    <input type="number" maxlength="6" placeholder="请输入验证码" placeholder-class="fc-999 fs-30" :value="captcha" @input="onInputCaptcha" />
                </view>
                <view class="btn-sm fs-28 fc-blue" v-if="canGetCaptcha" @tap.stop.prevent="getCaptcha">获取验证码</view>
                <text class="btn-sm fs-28 fc-blue" v-else>{{ clock }}s</text>
            </view>
        </view>

        <!-- 同意协议 -->
        <view class="agreement" @tap.stop.prevent="onAgree" v-if="!isAuditing">
            <icon v-if="!agree" type="circle" size="15" />
            <icon v-if="agree" type="success" size="15" color="#0659EE" />
            <text>我已经阅读并同意</text>
            <text style="color: #006aff" @tap.stop.prevent="registerProtocol">《用户注册协议》</text
        ><text style="color: #006aff" @tap.stop.prevent="openAgreement">、《隐私政策协议》</text>
        </view>
        <!-- 同意协议 -->

        <view class="btn-big fc-white fs-32" @tap.stop.prevent="onConfirm">{{ confirmText }}</view>
    </block>
</template>

<script>
import iIcon from '@/components/icon/index';
import { isBlank, isMobile } from '@/utils/util';
import { sendvericode, generateGraphicVerificationCode, pcHost } from '@/utils/service';
const app = getApp();
export default {
    components: {
        iIcon
    },
    data() {
        return {
            mobile: '',
            captcha: '',
            mobileFocus: true,
            canGetCaptcha: true,
            clock: 59,
            accountListVisible: false,
            index: 0,
            accountList: [],
            agree: false,
            captchaCode: '',
            codeImage: '',
            captchaCodeId: '',
            isAuditing: '',
        };
    },
    /**
     * 组件的属性列表
     */
    props: {
        showList: {
            type: Boolean,
            default: false
        },
        confirmText: {
            type: String,
            default: '绑定'
        }
    },
    mounted() {
        const accountList = uni.getStorageSync('accountList');

        if (accountList) {
            this.setData({
                accountList: accountList
            });
        }

        this.changeCodeImage();
    },
    /**
     * 组件的方法列表
     */
    methods: {
		getUser() {
			setTimeout(() => {
			    this.setData({
			        mobileFocus: false
			    });
			}, 500);
			uni.getUserProfile({
				desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
				success: (res) => {
					console.log(res)
					uni.setStorageSync('shareUserInfo', res.userInfo)
				},
				fail: (res) => {
					uni.setStorageSync('shareUserInfo', null)
					console.log(res)
				}
			})
		},
        getPhoneNumber(e) {
            this.$emit('getphonenumber', {
                detail: e.detail
            });
        },

        onBlurMobileDelay() {
            setTimeout(() => {
                this.setData({
                    mobileFocus: false
                });
            }, 500);
        },

        onFocusMobile() {
            this.setData({
                mobileFocus: true
            });
        },

        // 点击更换图片验证码图片
        changeCodeImage: function () {
            generateGraphicVerificationCode({}).then((res) => {
                if (res.status) {
                    this.setData({
                        codeImage: res.result.image,
                        captchaCodeId: res.result.id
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

        /**
         * 监听图片验证码的输入
         */
        onCaptchaCodeInput: function (e) {
            this.setData({
                captchaCode: e.detail.value
            });
        },

        onBlurMobile() {
            this.setData({
                mobileFocus: false
            });
        },

        onInputMobile(e) {
            var tmp = e.detail.value.replace(/\D/g, '');
            this.setData({
                mobile: tmp
            });
        },

        onClearMobile() {
            this.setData({
                mobileFocus: true,
                mobile: ''
            });
        },

        onInputCaptcha(e) {
            this.setData({
                captcha: e.detail.value
            });
        },

        onChangeMobile(e) {
            this.setData({
                mobile: this.accountList[e.detail.value],
                index: e.detail.value
            });
        },

        /**
         * 获取验证码
         */
        async getCaptcha() {
            const mobile = this.mobile;
            const captchaCode = this.captchaCode;
            const captchaCodeId = this.captchaCodeId;
            if (isBlank(mobile)) {
                uni.showToast({
                    title: '请输入手机号',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (!isMobile(mobile)) {
                uni.showToast({
                    title: '手机号格式有误',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (!this.captchaCode) {
                uni.showToast({
                    title: '请输入图片验证码',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            uni.showLoading({
                title: '发送中...',
                mask: true
            });
            const res = await sendvericode({
                mobile: mobile,
                verificationCode: captchaCode,
                verificationId: captchaCodeId
            });

            if (res.status) {
                let time = 59;
                this.setData({
                    canGetCaptcha: false,
                    clock: time,
                    captcha: ''
                });
                uni.hideLoading();
                var interval = setInterval(() => {
                    this.setData({
                        clock: --time
                    });

                    if (this.clock === 0) {
                        clearInterval(interval);
                        this.setData({
                            canGetCaptcha: true
                        });
                    }
                }, 1000);
            } else {
                uni.showToast({
                    title: res.message,
                    icon: 'none',
                    mask: true
                });
                this.changeCodeImage();
            }
        },

        /**
         * 同意用户协议
         */
        onAgree: function () {
            this.setData({
                agree: !this.agree
            });
        },

        /**
         * 打开协议
         */
        openAgreement: function () {
            uni.navigateTo({
                url: '/pagesPackage/privacyPolicy/privacyPolicy'
            });
        },
        registerProtocol() {
              const url = `${pcHost}/static/registerProtocol.html`
              uni.navigateTo({
                url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(url)}`
              })
            },
        onConfirm() {
            const mobile = this.mobile;
            const captcha = this.captcha;

            if (isBlank(mobile)) {
                uni.showToast({
                    title: '请输入手机号',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (!isMobile(mobile)) {
                uni.showToast({
                    title: '手机号格式有误',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (isBlank(captcha)) {
                uni.showToast({
                    title: '请输入验证码',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (!this.agree) {
                uni.showToast({
                    title: '请同意《隐私政策协议》',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            this.$emit('confirm', {
                detail: {
                    mobile: mobile,
                    captcha: captcha
                }
            });
        }
    },
    watch: {
        showList: {
            handler: function (newVal) {
                this.setData({
                    showList: newVal
                });
            },

            immediate: true
        },

        confirmText: {
            handler: function (newVal) {
                this.setData({
                    confirmText: newVal
                });
            },

            immediate: true
        }
    }
};
</script>
<style>
.flex {
    display: flex;
}

.cell {
    height: 94rpx;
    background: #fff;
    padding: 0 30rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.cell::after {
    border: none;
}

.cell .codeImage {
    width: 180rpx;
    height: 60rpx;
    margin: 0;
}

.left {
    display: flex;
    align-items: center;
    flex: 1;
}

.left input {
    flex: 1;
}

.right {
    display: flex;
    align-items: center;
    font-size: 30rpx;
}

.content {
    background-color: #fff;
    margin: 40rpx 0 40rpx 0;
}

.img {
    width: 36rpx;
    height: 36rpx;
    margin-right: 30rpx;
}

.fc-999 {
    color: #999;
}

.fc-333 {
    color: #333;
}

.fc-blue {
    color: #0659EE;
}

.fc-white {
    color: #fff;
}

.fs-28 {
    font-size: 28rpx;
}

.fs-30 {
    font-size: 30rpx;
}

.fs-32 {
    font-size: 32rpx;
}

.x-line {
    width: 720rpx;
    height: 1px;
    margin-left: 30rpx;
    background: #d9d9d9;
}

.btn-sm {
    width: 180rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    border: 2rpx solid #0659EE;
    border-radius: 10rpx;
}

.btn-sm:active {
    background-color: rgba(0, 0, 0, 0.1);
    opacity: 0.7;
}

.btn-big {
    width: 690rpx;
    height: 88rpx;
    line-height: 88rpx;
    text-align: center;
    margin: 0 auto;
    background: #0659EE;
    border-radius: 8rpx;
}

.btn-big:active {
    background-color: rgba(0, 0, 0, 0.1);
    opacity: 0.7;
}

.agreement {
    margin: 0 0 40rpx 30rpx;
    padding: 20rpx 0;
    display: flex;
    align-items: center;
}

.agreement text {
    font-size: 24rpx;
    color: #999;
    margin-left: 12rpx;
}
</style>
