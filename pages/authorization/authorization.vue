<template>
    <block>
        <view class="container">
            <view class="authIcoBox">
                <image src="/static/images/auth_ico.png" class="authIcoImg"></image>
                <view>欢迎使用</view>
                <view>中通快递管家</view>
            </view>
            <!-- <swiper class="authSwiper" circular="true" previous-margin="40rpx" next-margin="80rpx"  autoplay="true" interval="2000" indicator-dots="true" duration="500">
    <block wx:for="{{slideImg}}" wx:key="{{index}}">
      <swiper-item class="swiperItem">
        <image src="{{item.img}}" class="slide-image" />
      </swiper-item>
    </block>
  </swiper> -->
            <!-- <button class='auth click' open-type='getUserInfo' bindgetuserinfo='getUserInfo' lang='zh_CN'>获取授权</button> -->
            <button class="authWxLogin" open-type="getPhoneNumber" @getphonenumber="getWxPhoneNumber" @tap.stop.prevent="onBlurMobileDelay">
                <image src="/static/images/wxIco.png" class="wxIco"></image>
                <view>微信账户快速登录</view>
            </button>
            <view class="phoneLogin" @tap="bindPhonePage">手机号登录</view>
        </view>

        <view class="bottomPrompt">
            <view>登录即代表同意</view>
            <view class="blueColor" @tap="openAgreement">《隐私政策协议》</view>
        </view>
    </block>
</template>

<script>
import { login, setBuriedPoint, wechatAuthBind, wxGetUserInfo } from '../../utils/service';
import { urlBuilder } from '../../utils/util';
import { tryGoToNewBill } from '.././../utils/newBill';
const app = getApp();
export default {
    data() {
        return {
            options: null,
            // flag: false,
            slideImg: [
                {
                    img: 'https://zpa.zto.com/template/auth_banner_1.png'
                },
                {
                    img: 'https://zpa.zto.com/template/auth_banner_2.png'
                },
                {
                    img: 'https://zpa.zto.com/template/auth_banner_3.png'
                }
            ]
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        this.onLoadClone3389(options);
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
        uni.reportAnalytics('visit_uv_new_source', {
            scene: app.globalData.scene
        });
        let params = {
            eventId: '00001'
        };
        setBuriedPoint(params);
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    onUnload() {
        // if (!this.flag) {
        //   wx.navigateTo({
        //     url: `/pages/authorization/authorization`
        //   })
        // }
    },
    methods: {
		/**
		 * 打开协议
		 */
		openAgreement: function () {
		    uni.navigateTo({
		        url: '/pagesPackage/privacyPolicy/privacyPolicy'
		    });
		},
        /**
         * 生命周期函数--监听页面加载
         */
        onLoadClone3389: function (options) {
            this.options = options;
        },

        /**
         * 微信授权
         */
        getUserInfo: function (e) {
            // wx.showLoading({
            //   title: '处理中...',
            //   mask: true
            // })
            if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
                uni.hideLoading();
                console.log('用户拒绝授权');
                return;
            }

            let params = {
                eventId: '00002'
            };
            setBuriedPoint(params);
            this.flag = true;
            uni.reLaunch({
                url: '/pages/index/index'
            }); // login().then(() => {
            //   wx.hideLoading()
            // })
        },

        // 微信授权登录
        getWxPhoneNumber: function (e) {
            uni.showLoading({
                title: '处理中...',
                mask: true
            });

            if (e.detail.errMsg === 'getPhoneNumber:ok') {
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
                            login().then(() => {
                                console.log('lastPage---------23');
                                wxGetUserInfo();
                                uni.hideLoading();
                                uni.navigateBack({
                                    delta: -1,
                                    success: function () {
                                        // 授权成功，并登录成功后，尝试跳转年度账单活动页（间隔2s）
                                        setTimeout(() => {
                                            tryGoToNewBill();
                                        }, 2000);
                                    }
                                });
                                const lastPage = getCurrentPages()[getCurrentPages().length - 2];
                                lastPage.onLoad({});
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
                        console.warn('获取微信手机号出错');
                        uni.hideLoading();
                    });
            } else {
                uni.hideLoading();
                console.log('用户拒绝授权');
                return;
            }
        },

        bindPhonePage: function () {
            uni.navigateTo({
                url: '/pages/bindPhone/bindPhone'
            });
        },

        onBlurMobileDelay() {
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
        }
    }
};
</script>
<style>
/* pages/authorization/authorization.wxss */

.container {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.authSwiper {
    width: 100%;
    height: 900rpx;
    margin-top: 40rpx;
}

.slide-image {
    width: 100%;
    height: 100%;
}

.swiperItem {
    max-width: 660rpx;
    padding: 0 10rpx !important;
}

.auth {
    width: 360rpx;
    height: 88rpx;
    line-height: 88rpx;
    margin-top: 88rpx;
    padding: 0;
    background: #0f92f4;
    border-radius: 8rpx;
    color: #fff;
    font-size: 32rpx;
}

.auth::after {
    border: none;
}

.click:active {
    background-color: rgba(0, 0, 0, 0.1);
    opacity: 0.7;
}

.authIcoBox {
    text-align: center;
    font-size: 36rpx;
    color: #333333;
    padding-top: 180rpx;
    line-height: 60rpx;
}

.authIcoImg {
    width: 160rpx;
    height: 160rpx;
    margin-bottom: 10rpx;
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
    margin-top: 80rpx;
}

.wxIco {
    width: 45rpx;
    height: 45rpx;
    margin-right: 20rpx;
}

.phoneLogin {
    font-size: 32rpx;
    text-align: center;
    color: #3b95fa;
    margin-top: 50rpx;
}

.bottomPrompt {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    bottom: 50rpx;
    width: 100%;
    font-size: 24rpx;
}

.blueColor {
    color: #3b95fa;
}
</style>
