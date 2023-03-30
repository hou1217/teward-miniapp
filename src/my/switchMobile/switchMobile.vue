<template>
    <block>
        <i-account confirmText="保存更改" @getphonenumber="getPhoneNumber" @confirm="onConfirm" />
    </block>
</template>

<script>
import iAccount from '../components/account/index'
import { wechatSwitchMobile, switchMobile, login } from '../../utils/service';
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
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {
        getPhoneNumber(e) {
            console.log(e);

            if (e.detail.errMsg.indexOf('ok') === -1) {
                console.log('用户拒绝授权');
                return;
            }

            uni.showLoading({
                title: '处理中...',
                mask: true
            });
            wechatSwitchMobile({
                request: JSON.stringify({
                    sessionKey: '',
                    encryptedData: e.detail.encryptedData,
                    iv: e.detail.iv
                })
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
                        uni.hideLoading();
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    console.warn('切换手机号出错', err);
                });
        },

        onConfirm(e) {
            const mobile = e.detail.mobile;
            const captcha = e.detail.captcha;
            uni.showLoading({
                title: '处理中...',
                mask: true
            });
            switchMobile({
                request: JSON.stringify({
                    phoneNumber: mobile,
                    smsCode: captcha
                })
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
                        uni.hideLoading();
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    console.warn('切换手机号出错', err);
                });
        }
    }
};
</script>
<style></style>
