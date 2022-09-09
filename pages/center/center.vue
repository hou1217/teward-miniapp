<template>
    <block>
        <view :class="tipsShow ? 'headerBottom header' : 'header'">
            <!-- 头部背景 -->
            <image class="my-bg" src="/static/pages/images/icon_center_bg@3x.png" />
            <view class="user-info" @tap.stop.prevent="toUserInfo">
                <!-- 头像 -->
				<image mode="scaleToFill" class="avatar" :src="wxUser.avatarUrl"></image>
                <!-- <open-data class="avatar" type="userAvatarUrl" default-avatar="/pagesPackage/pages/images/icon_center_avatar@3x.png"></open-data> -->
                <view class="name-phone">
                    <!-- 昵称 -->
                    <view class="name">
						<text>{{wxUser.nickName}}</text>
<!--                        <open-data type="userNickName" :default-text="$store.getters.userInfo.nickName"></open-data> -->
                        <text :class="isRealName ? 'realName hasRealName' : 'realName needRealName'" v-if="!needLogin" @tap.stop.prevent="toRealName">
                            {{ isRealName ? '已实名' : '未实名' }}
                        </text>
                    </view>
                    <!-- 未登录 -->
                    <view class="phone" v-if="needLogin">
                        <text>请登录</text>
                    </view>
                    <!-- 已登陆&&没有手机号 === 需要完善信息 -->
                    <view class="phone" v-if="!hasMobile && !needLogin">
                        <image class="edit" src="/static/pages/images/edit1.png" />
                        <text>完善个人信息</text>
                    </view>
                    <!-- 已登陆&&有手机号 -->
                    <text class="phone" v-if="!needLogin && hasMobile">{{ f.encryptMobile(hasMobile) }}</text>
                </view>
            </view>

            <!-- 完善信息 -->
            <view class="consummateMes" v-if="tipsShow">
                <view @tap="closeConsum" style="width: 64rpx; height: 96rpx; background: #ffdfdf; display: flex; align-items: center; justify-content: center">
                    <image style="width: 20rpx; height: 20rpx" src="/static/pages/images/icon_center_close@3x.png"></image>
                </view>
                <text style="font-size: 24rpx; color: #4a4a4a; font-weight: 400; margin: 0 24rpx">完善个人信息，中通快递管家知道您的身份，可以更好的为您服务</text>
                <button class="consumBtn" @tap="immediateConsum">立即完善</button>
            </view>

        </view>
			<view class="qrcode-tips" v-if="focusVisiable">
				<view class="qrcode-tips-text">关注管家公众号，获取微信通知，重要消息不错过 <text class="focus" @tap="goFocus">去关注</text></view>
				<image style="width: 26rpx; height: 26rpx" src="/static/pages/images/delet@2x.png" @tap="closeFocus"></image>
			</view>
        <!-- 工具栏 -->
        <view class="advancedTools" v-for="(outerItem, outerIndex) in menuList" :key="outerItem.outerIndex">
            <!-- 工具栏标题：常用工具&更多服务 -->

            <view class="title">{{ outerItem.title }}</view>

            <!-- 菜单 -->

            <view class="sub-menu">
                <view
                    class="sub-menu-item"
                    :data-url="innerItem.url"
                    :data-eventid="innerItem.eventId"
                    @tap.stop.prevent="onNavigate"
                    v-for="(innerItem, innerIndex) in outerItem.subMenu"
                    :key="innerItem.innerIndex"
                >
                    <image :src="innerItem.image" />

                    <view>{{ innerItem.name }}</view>
					<image v-if="innerItem.name === '面单充值'" class="new-image" src="/static/images/tip@2x.png"></image>
                </view>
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
		<!-- 二维码弹窗 -->
		<van-popup :show="qrcodeVisible" custom-class="popup" position="center" @touchmove.native.stop.prevent="touchmove" @close="closeQrcodeAuthPopup" @click-overlay="closeQrcodeAuthPopup">
		    <view class="qrcodePop">
		        <view class="qrcodeClosePopup" @tap="closeQrcodeAuthPopup">
					<image style="width: 46rpx; height: 46rpx" src="/static/pages/images/shanchu@2x.png"></image>
				</view>
				<view class="qrcode-area">
					<view class="qrcodeText">长按识别并关注<br>中通快递管家公众号</view>
					<image :show-menu-by-longpress="true" class="qrcode-image" src="https://fscdn.zto.com/fs8/M01/B0/FF/CgRfYWMbFpaABYzFAAK9ZfTI3mE696.png"></image>
				</view>
		    </view>
		</van-popup>
    </block>
</template>
<script module="f" lang="wxs" src="../../utils/filter.wxs"></script>
<script>
import vanPopup from '../../components/popup/index';
import { getCustomerUserInfo, wxGetUserInfo, setBuriedPoint, miniappLogin, login, wxLogin, cancelUserBind } from '../../utils/service';
import { menuList } from './data/data.js';
const app = getApp();

export default {
    components: {
        vanPopup
    },
    data() {
        return {
			focusVisiable: true,
			qrcodeVisible: false,
            menuList: [],

            //菜单列表数据模型
            isRealName: false,

            //是否实名
            hasMobile: false,

            //是否有登陆手机号
            needLogin: false,

            //是否需要登陆
            authVisible: false,

            //是否授权
            // 完善信息tip 是否显示
            tipsShow: false,

            state: {
                userInfo: {
                    nickName: ''
                }
            },

            outerItem: {
                outerIndex: '',
                title: '',
                subMenu: []
            },

            innerItem: {
                url: '',
                eventId: '',
                innerIndex: '',
                image: '',
                name: ''
            },
			wxUser: {
				avatarUrl: '/static/pages/images/icon_center_avatar@3x.png',
				nickName: '微信用户'
			},
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
        this.setData({
            needLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true
        });
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
		const list = [...menuList]
		const list1 = list[0].subMenu.filter(item => item.name === '面单充值')
		const index = list[0].subMenu.findIndex(item => item.name === '面单充值')
		console.log(list1)
		console.log(index)
		if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.miniRechargeIcon) {
			if (list1.length === 0) {
				list[0].subMenu.push({
				    image: '/static/pages/images/icon_chongzhi@2x.png',
				    url: '/pagesPackage/center/page/buySheet/buySheet',
				    name: '面单充值',
				    eventId: 'center_chongzhi'
				})
			}
		} else {
			if (index !== -1) {
				list[0].subMenu.splice(index, 1)
			}
		}
		this.menuList = list
		this.wxUser = uni.getStorageSync('shareUserInfo')
        this.onShowClone3389();
    },
    methods: {
		closeFocus() {
			this.focusVisiable = false	
		},
		closeQrcodeAuthPopup() {
			this.qrcodeVisible = false
		},
		goFocus() {
			this.qrcodeVisible = true
		},
        /**
         * 生命周期函数--监听页面显示
         */
        onShowClone3389: function () {
            this.setData({
                needLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true
            });

            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                return;
            }

            getCustomerUserInfo()
                .then((res) => {
                    if (res.status) {
                        const isRealName = res.result.realName;
                        const shopName = res.result.shopName; //身份标签是否存在&&是否实名

                        const tags = res.result.tags && isRealName;
                        this.setData({
                            hasMobile: app.globalData.store.getters.mobile,
                            isRealName: isRealName,
                            tipsShow: !tags
                        });
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    console.warn('查询用户基础资料失败', err);
                });

            if (app.globalData.tabbarIndex != 3) {
                app.mtj.trackEvent('tabbar_mine');
            }

            app.globalData.tabbarIndex = 3;
        },

        /**
         * 退出登录
         */
        cancelUserBind: function () {
            if (!app.globalData.store.getters.mobile) {
                uni.showToast({
                    title: '您还没有登录',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            cancelUserBind({}).then((res) => {
                if (res.status) {
                    uni.showToast({
                        title: '退出成功',
                        icon: 'none',
                        mask: true
                    });
					app.globalData.store.dispatch('clearState');
					let history = uni.getStorageSync('historyList')
					let region = uni.getStorageSync('region')
					uni.clearStorageSync()
					uni.setStorageSync('historyList', history)
					uni.setStorageSync('region', region)
					console.log(uni.getStorageSync('historyList'))
                    // app.globalData.store.dispatch('setState', { ...app.globalData.store.getters, mobile: '' });
                    setTimeout(() => {
                        uni.switchTab({
                            url: '/pages/index/index'
                        });
                    }, 500);
                    this.setData({
                        needLogin: true,
                        tipsShow: false,
                        hasMobile: false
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
         * 页面跳转
         */
        onNavigate: function (e) {
            //百度统计埋点
            let eventId = e.currentTarget.dataset.eventid;
            app.mtj.trackEvent(eventId);
            const url = e.currentTarget.dataset.url;

            if (url === 'logout') {
                //退出登录
                this.cancelUserBind();
                return;
            }
			if (!url || !this.handleUserAuth()) {
			    return;
			}
			if (!uni.getStorageSync('shareUserInfo')) {
				uni.getUserProfile({
					desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
					success: (res) => {
						console.log(res)
						this.setData({
							wxUser: res.userInfo
						});
						uni.setStorageSync('shareUserInfo', res.userInfo)
						uni.navigateTo({
						    url: url
						});
					},
					fail: (res) => {
						console.log(res)
					}
				})
			} else {
				uni.navigateTo({
					url: url
				});
			}

        },

        /**
         * 跳转到个人信息
         */
        toUserInfo: function () {
            if (!this.handleUserAuth()) {
                return;
            }
			if (!uni.getStorageSync('shareUserInfo')) {
				uni.getUserProfile({
					desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
					success: (res) => {
						console.log(res)
						this.setData({
							wxUser: res.userInfo
						});
						uni.setStorageSync('shareUserInfo', res.userInfo)
						uni.navigateTo({
						    url: '../userInfo/userInfo'
						});
					},
					fail: (res) => {
						console.log(res)
					}
				})
			} else {
				uni.navigateTo({
				    url: '../userInfo/userInfo'
				});
			}
        },

        /**
         * 判断登录授权
         */
        handleUserAuth: function () {
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                wxGetUserInfo().then((res) => {
                    if (!res) {
                        this.setData({
                            authVisible: true
                        });
                        return false;
                    } else {
                        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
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
                                    } else {
                                        this.setData({
                                            needLogin: true
                                        });
                                        return true;
                                    }
                                });
                        } else {
                            return true;
                        }
                    }
                });
                return false;
            }

            return true;
        },

        /**
         * 获取用户信息
         */
        getUserInfo: function (e) {
            if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
                uni.hideLoading();
                this.closeAuthPopup();
                console.log('用户拒绝授权');
                return;
            } //登录

            login().then(() => {
                this.onShowClone3389({});
                wxGetUserInfo().then(() => {
                    this.onShowClone3389({});
                });
                this.setData({
                    needLogin: true
                });
                this.closeAuthPopup(); // 数据埋点

                let params = {
                    eventId: '00002'
                };
                setBuriedPoint(params);
            });
        },

        /**
         * 关闭授权弹窗
         */
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        /**
         * 跳转到实名认证页面
         */
        toRealName: function () {
            uni.navigateTo({
                url: '../realName/realName'
            });
        },

        /**
         * 完善 身份信息
         */
        immediateConsum() {
            //百度统计埋点
            app.mtj.trackEvent('done_personal_data');
            uni.navigateTo({
                url: '/pages/userInfo/userInfo'
            });
        },

        /**
         * 关闭完善 身份信息
         */
        closeConsum() {
            this.setData({
                tipsShow: false
            });
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style lang="scss">
	.qrcodePop {
		position: relative;
		padding-top: 60rpx;
		padding-left: 30rpx;
		padding-right: 30rpx;
		border-radius: 20rpx;
		text-align: center;
		.qrcode-area {
			padding: 50rpx 134rpx;
			background: linear-gradient(180deg, #FFFFFF 0%, #D2F0FE 100%);
			border-radius: 16rpx;
		}
		.qrcodeText {
			font-size: 32rpx;
			padding-bottom: 24rpx;
			font-weight: 500;
		}
		.qrcodeClosePopup {
			position: absolute;
			right: 30rpx;
			top: -10rpx;
			font-size: 50rpx;
			color: #ccc;
		}
		.qrcode-image {
			width: 400rpx;
			height: 400rpx;
		}
	}
	.qrcode-tips {
		padding: 0 20rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		.qrcode-tips-text {
			font-size: 26rpx;
			.focus {
				padding-left: 5rpx;
				color: #397DFF;
				text-decoration: underline;
			}
		}
	}
	
/* pages/center/sheetTemplate.wxss */
.new-image {
	position: absolute;
	width: 52rpx !important;
	height: 24rpx !important;
	top: 10rpx;
	right: 20rpx;
}
.avatar {
	width: 70rpx;
	height: 70rpx;
}
.header {
    margin-bottom: 20rpx;
    position: relative;
    display: flex;
    align-items: center;
    height: 212rpx;
}

.headerBottom {
    margin-bottom: 68rpx;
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
    color: #333;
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

.my-bg {
    top: 0;
    left: 0;
    position: absolute;
    width: 100%;
    height: 212rpx;
}

.user-info {
    position: absolute;
    display: flex;
    align-items: center;
    color: #fff;
    top: 40rpx;
}

.avatar {
    width: 110rpx;
    height: 110rpx;
    overflow: hidden;
    border-radius: 50%;
    margin: 0 20rpx;
    background: #fff;
}

.name-phone {
    color: #4a4a4a;
}

.name {
    font-size: 32rpx;
    font-weight: bold;
    display: flex;
    align-items: center;
}

.phone {
    margin-top: 10rpx;
    font-size: 28rpx;
    display: flex;
    align-items: center;
    color: #9b9b9b;
}

.edit {
    width: 25rpx;
    height: 25rpx;
    margin-right: 11rpx;
}

.realName {
    display: inline-block;
    text-align: center;
    font-size: 22rpx;
    color: white;
    margin-left: 24rpx;
    width: 84rpx;
    height: 32rpx;
    border-radius: 4rpx;
}

.hasRealName {
    background: linear-gradient(90deg, #3c7eff 0%, #2f75ff 100%);
}

.needRealName {
    background: linear-gradient(90deg, #ff6d6d 0%, #ff9595 100%);
}

.consummateMes {
    box-sizing: border-box;
    position: absolute;
    bottom: -48rpx;
    left: 20rpx;
    right: 20rpx;
    height: 96rpx;
    background-color: #fff;
    border-radius: 8rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-right: 24rpx;
    box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.08);
}

.consumBtn {
    flex: 0 0 auto;
    width: 128rpx;
    height: 44rpx;
    line-height: 44rpx;
    background: linear-gradient(146deg, rgba(60, 126, 255, 1) 0%, rgba(47, 117, 255, 1) 100%);
    border-radius: 22rpx;
    text-align: center;
    font-size: 22rpx;
    color: #fff;
    padding: 0;
    border: none;
}

.advancedTools {
    background: #fff;
    margin: 20rpx;
    padding-bottom: 16rpx;
    box-shadow: 0rpx 0rpx 24rpx 0rpx rgba(0, 0, 0, 0.08);
    border-radius: 8rpx;
}

.title {
    display: flex;
    align-items: center;
    padding: 24rpx 0 24rpx 24rpx;
    color: #4a4a4a;
    font-size: 32rpx;
    font-weight: bold;
}

.sub-menu {
    background: #fff;
    color: #4a4a4a;
    font-size: 24rpx;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex-wrap: wrap;
}

.sub-menu-item {
	position: relative;
    text-align: center;
    width: 25%;
    padding: 12rpx 0 16rpx;
}

.sub-menu-item image {
    width: 68rpx;
    height: 68rpx;
    margin-bottom: 16rpx;
}
</style>
