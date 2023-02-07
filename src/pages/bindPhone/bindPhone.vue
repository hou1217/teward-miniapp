<template>
    <block>
        <i-account confirmText="绑定" @getphonenumber="getPhoneNumber" @confirm="bindPhone" />
    </block>
</template>

<script>
import iAccount from '@/components/account/index';
import { saveUserMiniApp, wechatAuthBind, login, setBuriedPoint } from '../../utils/service';
const app = getApp();
export default {
    components: {
        iAccount
    },
    data() {
        return {
          options: null
            // flag: false
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
      this.options = options
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
        // let params = { "eventId": "00003" }
        // setBuriedPoint(params)
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    onUnload() {
        // if (!this.flag) {
        //   wx.navigateTo({
        //     url: `/pages/bindPhone/bindPhone`
        //   })
        // }
    },
    methods: {
        /**
         * 获取微信绑定的手机号
         */
        getPhoneNumber: function (e) {
            uni.showLoading({
                title: '处理中...',
                mask: true
            });
            console.log(e);

            if (e.detail.errMsg.indexOf('ok') === -1) {
                uni.hideLoading();
                console.log('用户拒绝授权');
                return;
            }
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
            wechatAuthBind({
                sessionKey: '',
                encryptedData: e.detail.encryptedData,
                iv: e.detail.iv
            })
                .then((res) => {
                    if (res.status) {
                        uni.reportAnalytics('register_uv_new_source', {
                            scene: app.globalData.scene
                        });
                        uni.hideLoading();
                        this.flag = true;
                        let params = {
                            eventId: '00004'
                        };
                        setBuriedPoint(params);
                        if (this.options.from === 'scan' || this.options.from === 'ztoopen') {
						  uni.navigateBack({
							delta: -2,
						  })
						  const lastPage = getCurrentPages()[getCurrentPages().length - 3]
						  lastPage.onLoad(this.options.from === 'scan' || this.options.from === 'ztoopen' ? { scene: this.options.scene }: {})
                        } else {
                          uni.reLaunch({
                              url: '/pages/index/index'
                          });
                        }
                    } else {
                        uni.showToast({
                            title: res.message,
                            mask: true,
                            icon: 'none'
                        });
                    }
                })
                .catch(() => {
                    console.warn('获取微信手机号出错');
                    uni.hideLoading();
                });
        },

        /**
         * 绑定手机号
         */
        bindPhone: function (e) {
            const mobile = e.detail.mobile;
            const captcha = e.detail.captcha;
			uni.getUserProfile({
				desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
				success: (res) => {
					console.log(res)
					uni.setStorageSync('shareUserInfo', res.userInfo)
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
					            uni.reportAnalytics('register_uv_new_source', {
					                scene: app.globalData.scene
					            });
					            uni.hideLoading();
					            this.flag = true;
					            let params = {
					                eventId: '00004'
					            };
					            setBuriedPoint(params);
								if (this.options.from === 'scan' || this.options.from === 'ztoopen') {
								  uni.navigateBack({
								    delta: -2,
								  })
								  const lastPage = getCurrentPages()[getCurrentPages().length - 3]
								  lastPage.onLoad(this.options.from === 'scan' || this.options.from === 'ztoopen' ? { scene: this.options.scene }: {})
								} else {
								  uni.reLaunch({
								      url: '/pages/index/index'
								  });
								}
					            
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
				},
				fail: (res) => {
					console.log(res)
				}
			})
            
        }
    }
};
</script>
<style></style>
