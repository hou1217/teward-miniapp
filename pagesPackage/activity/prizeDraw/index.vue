<template>
    <view class="prize-draw">
		<image class="prize-bkg" mode="scaleToFill" src="https://fscdn.zto.com/fs8/M02/C9/64/CgRUnWObzk2Ad_RoAEiIirdWGkM570.png"></image>
		<view class="activity-info">
			<view class="join-method">
				<view class="photoList">
					<image mode="scaleToFill" src="https://fscdn.zto.com/fs21/M00/B6/08/CgRRhGObzkqAGG_5AAARs-oGTnY629.png" class="photo"></image>
					<image mode="scaleToFill" src="https://fscdn.zto.com/fs21/M00/B6/08/CgRRhGObzkqAGG_5AAARs-oGTnY629.png" class="photo"></image>
					<image mode="scaleToFill" src="https://fscdn.zto.com/fs21/M00/B6/08/CgRRhGObzkqAGG_5AAARs-oGTnY629.png" class="photo"></image>
				</view>
				<view class="operation">
					<image mode="scaleToFill" src="https://fscdn.zto.com/fs21/M02/F1/4E/CgRRhWObzkqAJPrZAABfSkZfR6U020.png" class="operationBtn"></image>
				</view>
			</view>
			<view class="myPrize">
				<image mode="scaleToFill" src="https://fscdn.zto.com/fs21/M00/F1/4E/CgRRhWObzkmAPsL2AABkZjMQ-kE128.png" class="myPrizeBtn"></image>
			</view>
		</view>
		
	</view>
</template>

<script>
import vanPopup from '../../../components/popup/index';
import { findWithParamsMini, sendOrders, setBuriedPoint, wxGetUserInfo, login, miniappLogin, wxLogin } from '../../../utils/service';

const app = getApp();
export default {
    components: {
        vanPopup
    },
    data() {
        return {
            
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
        
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        
    },
    methods: {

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
                this.closeAuthPopup();
                console.log('用户拒绝授权');
                return;
            }

            login().then(() => {
                wxGetUserInfo().then(() => {
                    this.onShowClone3389({});
                });
                this.closeAuthPopup();
                let params = {
                    eventId: '00002'
                };
                setBuriedPoint(params);
            });
        },

        // 关闭授权弹窗
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        }
    }
};
</script>
<style scoped lang="scss">
	.prize-draw {
		.prize-bkg {
			width: 100%;
			height: 2600rpx;
		}
		.activity-info {
			position: absolute;
			top: 1320rpx;
			left: 105rpx;
			.myPrize {
				position: absolute;
				top: -24rpx;
				left: -40rpx;
				.myPrizeBtn {
					width: 129rpx;
					height: 49rpx;
				}
			}
			.join-method {
				background: url(https://fscdn.zto.com/fs21/M00/F1/4E/CgRRhWObzkqAVydUAAEo5bXr3E8652.png) center center no-repeat;
				background-size: 540rpx 220rpx;
				width: 540rpx;
				height: 220rpx;
				position: relative;
				.photoList {
					position: absolute;
					padding: 14rpx 34rpx;
					bottom: 0;
					left: 0;
					display: flex;
					align-items: center;
					.photo {
						padding: 0 16rpx;
						width: 68rpx;
						height: 68rpx;
					}
				}
				.operation {
					position: absolute;
					right: 0;
					bottom: 0;
					padding: 10rpx 20rpx;
					.operationBtn {
						width: 134rpx;
						height: 55rpx;
					}
				}
			}
		}
		
	}
</style>
