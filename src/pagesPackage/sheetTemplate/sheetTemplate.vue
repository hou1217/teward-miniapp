<template>
    <view class="container">
        <view class="title">选择默认尺寸</view>
		<view class="tips">根据选择的尺寸，打印不同快递公司模板。如果快递公司没有该尺寸的模板，则选择其他尺寸模板</view>
		<view class="tab-list">
			<view class="tab-column" :class="active===index ? 'active' : ''" v-for="(item, index) in templateArray" :key="item.sheetMode" @tap.stop="choiceTab(item, index)">
				<view class="tab-text">{{item.sheetModeChinese}}</view>
			</view>
		</view>
		<view class="title">快递模版</view>
		<view class="templateBox">
			<view class="template-list">
				<view class="template-list-column" v-for="(item2,index2) in templateList" :key="item2.templateId">
					<view class="template-list-column-left" @tap.stop="previewImage(item2.urlImage)">
						<image class="template-image" :src="item2.templateType === 3 ? '/pagesPackage/static/image/cainiao.png' : expressList[item2.expressCd]"></image>
						<view class="template-content">
							<view class="template-name">{{item2.templateName}}</view>
							<view class="template-num">尺寸（宽*高）：{{item2.width}}*{{item2.length}}</view>
							<view class="template-company">物流公司：{{item2.expressName}}</view>
						</view>
					</view>
					<view class="template-list-column-right" @tap.stop="goEdit(item2)">
						<image class="template-image" src="/pagesPackage/static/image/bianji.png"></image>
					</view>
				</view>
				<!-- <view class="template-list-column">
					<view class="template-list-column-left">
						<image class="template-image" src="/pagesPackage/static/image/cainiao.png"></image>
						<view class="template-content">
							<view class="template-name">中通100*180两联（菜鸟）</view>
							<view class="template-num">尺寸（宽*高）：100*180</view>
							<view class="template-company">物流公司：中通快递</view>
						</view>
					</view>
					<view class="template-list-column-right">
						<image class="template-image" src="/pagesPackage/static/image/bianji.png"></image>
					</view>
				</view> -->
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
    </view>
</template>

<script>
import vanPopup from '../../components/popup/index';
import { queryMiniTemplatesNew, getCustomerUserInfo, wxGetUserInfo, setBuriedPoint, miniappLogin, login, wxLogin } from '../../utils/service';
const app = getApp();
export default {
	components: {
		vanPopup
	},
    data() {
        return {
			authVisible: false,
            templateArray: [{
				sheetModeChinese: '76*130 一联单',
				list: []
			}, {
				sheetModeChinese: '100*180 二联单',
				list: []
			}, {
				sheetModeChinese: '76*180 三联单',
				list: []
			}, {
				sheetModeChinese: '100*180三联单',
				list: []
			}],
            index: 0,
			active: 0,
			templateList: [],
			imageList: [],
			from: '',
			show: true,
			expressList:{
				ZTO: '/pagesPackage/static/image/zto@2x.png',
				YD: '/pagesPackage/static/image/yd@2x.png',
				YUNDA: '/pagesPackage/static/image/yd@2x.png',
				ST: '/pagesPackage/static/image/st@2x.png',
				STO: '/pagesPackage/static/image/st@2x.png',
				SF: '/pagesPackage/static/image/sf@2x.png',
				ZJS: '/pagesPackage/static/image/zjs@2x.png',
				BEST: '/pagesPackage/static/image/bs.png',
				HTKY: '/pagesPackage/static/image/bs.png',
				EMS: '/pagesPackage/static/image/ems.png',
				YT: '/pagesPackage/static/image/yt@2x.png',
				YTO: '/pagesPackage/static/image/yt@2x.png',
        JD:'https://fscdn.zto.com/fs21/M00/FF/5C/CgRRhWO-bPqAM8lIAAA4iD78zQM133.png',
        JT:'https://fscdn.zto.com/fs21/M02/FF/5C/CgRRhWO-bPKAZ6F7AAAXIqFXmCI936.png',
        TT:'https://fscdn.zto.com/fs21/M01/C4/10/CgRRhGO-bRaAbnHVAAAgxfKqVlE810.png',
        DBWL:'https://fscdn.zto.com/fs21/M00/C4/17/CgRRhGO-bpuAQjxeAAAfgT7jrw8553.png',
        DNWL:'https://fscdn.zto.com/fs21/M01/FF/5B/CgRRhWO-bL-AD1DKAAAgvRNSlWs150.png',
        FWSY:'https://fscdn.zto.com/fs21/M02/C4/18/CgRRhGO-bumAG9O9AAAo1cDZT6w722.png',
        KYSY:'https://fscdn.zto.com/fs21/M00/C4/10/CgRRhGO-bQCAAqhbAAAz-48-E6w987.png',
        SNWL:'https://fscdn.zto.com/fs41/M06/2C/71/CgRReWO-bQ6AerChAAAqwCsYM2c266.png',
        SURE:'https://fscdn.zto.com/fs41/M0A/2C/67/CgRReWO-bQSAG0IKAAAooaN9ib8531.png',
        XFWL:'https://fscdn.zto.com/fs21/M02/C4/10/CgRRhGO-bR6AasP6AAAiXduF6Sw366.png',
        YCKY:'https://fscdn.zto.com/fs41/M05/2C/84/CgRReWO-bSKAJcLWAAAidan5Rgg932.png',
        YSKD:'https://fscdn.zto.com/fs41/M0A/2C/7C/CgRReWO-bRqAMzLQAAAoyonZTZA004.png',
        ZYKD:'https://fscdn.zto.com/fs21/M00/FF/5D/CgRRhWO-bTeAZztNAAAwEEpP180600.png',
        ZTOLL:'https://fscdn.zto.com/fs21/M00/FF/81/CgRRhWO-dbCASRGWAAAqE_uOEOA446.png',
        YZKDBG:'https://fscdn.zto.com/fs41/M0B/2C/90/CgRReWO-bS6Aa2KCAAAjn84qbPs964.png'
			},
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        // this.getTemplate();
		this.from = options.from
        let params = {
            eventId: '45001'
        };
        setBuriedPoint(params);
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
		console.log(this.show)
		if (this.show) {
			this.getTemplate()
		} else {
			this.show = true
		}

	},
    methods: {
		// 判断登录授权
		handleUserAuth: function() {
			if (!app.globalData.store.getters || !app.globalData.store.getters.mobile) {
				wxGetUserInfo().then(res => {
					if (!res) {
						this.setData({
							authVisible: true
						});
						return false;
					} else {
						if (!app.globalData.store.getters.mobile) {
							wxLogin()
								.then(res => miniappLogin(res))
								.then(res => {
									if (!res) {
										uni.showModal({
											title: '温馨提示',
											content: '登录后才可进行更多操作，请登录',
											cancelText: '暂不登录',
											confirmText: '立即登录',
											cancelColor: '#333333',
											confirmColor: '#0659EE',
											success: function(res) {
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

		getUserInfo: function(e) {
			if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
				uni.hideLoading();
				this.closeAuthPopup();
				console.log('用户拒绝授权');
				return;
			}

			login().then(() => {
				wxGetUserInfo().then(() => {
					this.searchOrderList();
					this.setData({
						isLogin: false
					});
				});
				this.closeAuthPopup();
				let params = {
					eventId: '00002'
				};
				setBuriedPoint(params);
			});
		},
		// 关闭授权弹窗
		closeAuthPopup: function() {
			this.setData({
				authVisible: false
			});
		},
		touchmove() {
			console.log('占位：函数 touchmove 未声明');
		},
		goEdit(item) {
			if (!this.handleUserAuth()) return false
			uni.navigateTo({
				url: '/pagesPackage/editTemplate/editTemplate?templateId='+ item.templateId + '&platformId=MiniApp'
			});
		},
		previewImage(image) {
			let that = this
			uni.previewImage({
				current: image,
				indicator: 'default',
				urls: this.imageList,
				success: function(data) {
					that.show = false
				},
				fail: function(err) {
					console.log(err.errMsg);
				},
				complete: function(e) {
					console.log(e);
				}
			})
		},
		choiceTab(item, index) {
			app.globalData.store.dispatch('setState', {
			    printTemplate: {
					sheetMode: this.templateArray[index].sheetMode,
					sheetModeChinese: this.templateArray[index].sheetModeChinese,
				}
			});
			if (this.from === 'print') {
				let lastPage = getCurrentPages()[getCurrentPages().length - 2];
				lastPage.setData({
				    refreshFlag: true
				});
				uni.navigateBack({
				    delta: 1
				});
			} else {
				this.active = index
				this.templateList = this.templateArray[index].miniAppTemplateResponseList
				this.imageList = this.templateArray[index].miniAppTemplateResponseList ? this.templateArray[index].miniAppTemplateResponseList.map(i => i.urlImage) : []
			}
		},
		getImageList(data) {
			const list = data.map(item => item.urlImage)
			return list
		},
        /**
         * 跳转到个人信息
         */
        toUserInfo: function () {},

        /**
         * picker选择器
         * @param e
         */
        bindPickerChange(e) {
            let printTemplate = this.templateArray[e.detail.value];

            if (printTemplate.templateName.indexOf('一联单') !== -1) {
                let params = {
                    eventId: '45002'
                };
                setBuriedPoint(params);
            }

            uni.setStorageSync('printTemplate', printTemplate);
            this.setData({
                index: e.detail.value
            });
        },

        getTemplate() {
            queryMiniTemplatesNew({
				callChannel: 'miniApp'
			})
                .then((res) => {
                    if (res.status) {
                        this.setData({
                            templateArray: res.result
                        });
                        const printTemplate = app.globalData.store.getters.printTemplate;
						if (!printTemplate) {
							this.active = 0
							this.templateList = res.result[0].miniAppTemplateResponseList
							this.imageList = res.result[0].miniAppTemplateResponseList ? res.result[0].miniAppTemplateResponseList.map(i => i.urlImage) : []
						}
                        for (let i = 0; i < res.result.length; i++) {
                            if ((printTemplate && res.result[i].sheetMode === printTemplate.sheetMode)) {
								this.active = i
								this.templateList = res.result[i].miniAppTemplateResponseList
								this.imageList = res.result[i].miniAppTemplateResponseList ? res.result[i].miniAppTemplateResponseList.map(i => i.urlImage) : []
                            }
                        }
                    } else {
                        uni.showToast({
                            title: res.message,
							icon: 'none',
                            duration: 1500
                        });
                    }

                    console.log(res);
                })
                .catch((err) => {
                    console.log(err);
                });
        }
    }
};
</script>
<style lang="scss" scoped>
	.templateBox {
		padding: 20rpx;
		.template-list {
			.template-list-column {
				background-color: #FFFFFF;
				border-radius: 16rpx;
				margin-bottom: 20rpx;
				padding: 20rpx 40rpx 20rpx 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				.template-list-column-right {
					.template-image {
						width: 28rpx;
						height: 28rpx;
					}
				}
				.template-list-column-left {
					display: flex;
					align-items: center;
					.template-image {
						width: 64rpx;
						height: 64rpx;
					}
					.template-content {
						padding-left: 20rpx;
						.template-name {
							font-size: 28rpx;
							font-weight: 500;
							color: #333333;
						}
						.template-num {
							font-size: 26rpx;
							font-weight: 400;
							color: #999999;
							padding-top: 14rpx;
						}
						.template-company {
							font-size: 26rpx;
							font-weight: 400;
							color: #999999;
							padding-top: 14rpx;
						}
					}
				}
			}
		}
	}
.title {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    padding: 20rpx 20rpx 0 20rpx;
}
.tips {
	padding: 0 20rpx 14rpx 20rpx;
	font-size: 26rpx;
	font-weight: 400;
	color: #999999;
}
.tab-list {
	margin: 20rpx;
	background-color: #FFFFFF;
	border-radius: 16rpx;
	padding: 12rpx 30rpx;
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	.tab-column {
		width: 310rpx;
		margin: 12rpx 0;
		background: #F6F6F6;
		border-radius: 32rpx;
		border: 2rpx solid #F6F6F6;
		&.active {
			background-color: #EEF6FF;
			border: 2rpx solid #0659EE;
			.tab-text {
				color: #0659EE;
			}
		}
		.tab-text {
			padding: 14rpx 0;
			text-align: center;
			font-size: 26rpx;
			font-weight: 400;
			color: #333333;
		}
	}
}
.picker {
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 30rpx;
    font-weight: 400;
    box-sizing: border-box;
    padding: 0 33rpx;
    height: 96rpx;
}

.valueContainer {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.arrowImg {
    width: 46rpx;
    height: 46rpx;
}

.templateImg {
    display: block;
    width: 537rpx;
    margin: 20rpx auto;
}
.template-notice {
    color: #ff9515;
    font-size: 24rpx;
    margin: 20rpx 33rpx;
}
</style>
