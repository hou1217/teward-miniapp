<template>
    <block>
        <i-account showList confirmText="登录" @getphonenumber="getPhoneNumber" @confirm="bindMobile" />
    </block>
</template>

<script>
import iAccount from '../components/account/index.vue'
import { saveUserMiniApp, wechatAuthBind, login } from '../../utils/service';
import { isMobile } from '../../utils/util';
const app = getApp();
export default {
    components: {
        iAccount
    },
    data() {
        return {};
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {},
    methods: {
        /**
         * 获取微信绑定的手机号
         */
        getPhoneNumber: function (e) {
            if (e.detail.errMsg.indexOf('ok') === -1) {
                uni.hideLoading();
                console.log('用户拒绝授权');
                return;
            }

            uni.showLoading({
                title: '处理中...',
                mask: true
            });
            wechatAuthBind({
                sessionKey: '',
                encryptedData: e.detail.encryptedData,
                iv: e.detail.iv
            })
                .then((res) => {
                    if (res.status) {
                        login().then(() => {
                            uni.hideLoading();
                            uni.navigateBack({
                                delta: 1
                            });
                        });
                    } else {
                        uni.showToast({
                            title: res.message,
                            mask: true,
                            icon: 'none'
                        });
                    }
                })
                .catch(() => {
                    console.info('获取微信手机号出错');
                    uni.hideLoading();
                });
        },

        /**
         * 登录按钮触发事件
         */
        bindMobile: function (e) {
            const mobile = e.detail.mobile;
            const captcha = e.detail.captcha;

            if (!isMobile(mobile)) {
                uni.showToast({
                    title: '手机号格式有误',
                    icon: 'none',
                    mask: true
                });
            }

            uni.showLoading({
                title: '处理中...',
                mask: true
            });
            saveUserMiniApp({
                mobile: mobile,
                veriCode: captcha
            })
                .then((res) => {
                    if (res.status) {
                        login().then(() => {
                            uni.hideLoading();
                            uni.navigateBack({
                                delta: 1
                            });
                        });
                    } else {
                        uni.showToast({
                            title: '手机号或者验证码不正确',
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    console.warn('绑定手机号出错', err);
                });
        }
    }
};
</script>
<style></style>
