<template>
    <block>
        <view class="shareFaceAccount">
            <view class="accountQRCodeBox" v-if="isShowQRCode">
                <image :src="qRCodeImage" class="accountQRImage"></image>
                <view class="qrCodePrompt">他人扫码即可加入共享账号</view>
                <view class="qrCodePrompt">二维码有效时间（{{ expireDate }}前）</view>
            </view>
            <view v-if="!isShowQRCode" style="padding-bottom: 60px">
                <view class="shareFaceAccountTitle">已共享账号（{{ shareAccountList.length }}）</view>
                <view class="faceAccountItem" v-for="(item, index) in shareAccountList" :key="index">
                    <view class="itemLeft">
                        <image :src="item.usePhotoUrl?item.usePhotoUrl:'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132'"></image>
                        <view>
                            <view class="nickNameRemarks">{{ item.useRemark || item.useNickName }}</view>
                            <view class="nickName" v-if="item.useRemark">昵称：{{ item.useNickName }}</view>
                        </view>
                    </view>

                    <view class="itemRight">
                        <image src="https://fscdn.zto.com/fs41/M06/D6/BE/CgRReWO44kWAEZQVAAACD8hm9w0534.png" @tap="closemoreOptions(item)"></image>
                    </view>
                </view>
            </view>

            <view class="btnBox" v-if="!isShowQRCode">
                <button class="btn" type="primary" v-if="accountItem.expressCode==='ZTO'" @tap="handleShareAccountPopup">共享面单账号</button>
            </view>
        </view>

        <van-popup :show="shareAccountVisible" @close="handleShareAccountVisible" @touchmove.native.stop.prevent="handleShareAccountVisible" custom-class="sync-popup">
            <view class="sync-popup-content">
                <view class="title">扫描共享</view>
                <image :src="qRCodeImage"></image>
                <view class="qrPrompt">二维码有效时间（{{ expireDate }}前）</view>
                <view class="qrPrompt">重新打开将更新</view>
            </view>
        </van-popup>

        <van-popup :show="useRemarkVisible" @close="handleUseRemarVisible" @touchmove.native.stop.prevent="handleUseRemarVisible" custom-class="sync-popup">
            <view class="user-remark-content">
                <view class="title">设置备注</view>
                <input type="text" placeholder="请输入备注信息" maxlength="20" :value="useRemark" @input="handleUseRemarkInput" />
                <view class="handleBtnBox">
                    <view class="cancelSubmit" @tap="handleUseRemarVisible">取消</view>
                    <view @tap="handleSubmitUseRemark">确定</view>
                </view>
            </view>
        </van-popup>

        <!-- 更多操作 -->
        <van-popup
            :show="moreOptionsState"
            custom-class="popup"
            position="bottom"
            @touchmove.native.stop.prevent="touchmove"
            @close="closeShopAuth"
            @click-overlay="closemoreOptions"
        >
            <view class="PrinterTotol">
                <text @tap="toUseList">面单使用记录</text>
                <text @tap="handleUseRemarVisible">设置备注名</text>
                <text class="delete" @tap="deleteShareAccount">删除共享关系</text>
            </view>
            <view class="PrinterTotol">
                <text @tap.stop.prevent="closemoreOptions">取消</text>
            </view>
        </van-popup>
    </block>
</template>

<script>
import iPopup from '@/components/popup/index';
import vanPopup from '../../../../components/popup/index';
// pages/center/page/shareFaceAccount/shareFaceAccount.js
import { generateSheetshareCode, queryShareAccount, base64src, deleteShareAccount, updateShareUseUserRemark, setBuriedPoint, deleteFaceShare, updateRemark } from '../../../../utils/service.js';
const app = getApp()
export default {
    components: {
        iPopup,
        vanPopup
    },
    data() {
        return {
            isShowQRCode: false,
            // 是否显示二维码
            qRCodeImage: '',
            // 二维码图片
            moreOptionsState: false,
            // 更多操作弹窗状态控制
            shareAccountList: [],
            // 分享列表
            shareAccountVisible: false,
            // 分享二维码弹窗状态控制
            accountItem: null,
            // 分享面单的数据
            listItem: null,
            // 更多操作的操作对象
            useRemark: '',
            // 备注信息
            useRemarkVisible: false,
            // 备注弹窗状态控制
            expireDate: '',
			wxUser: null,
            // 过期时间
            count: 0 // 分享人数
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        console.log(options);
		this.wxUser = uni.getStorageSync('shareUserInfo')
        let accountItem = JSON.parse(options.accountItem);
		console.log('accountItem', accountItem)
        let count = accountItem.shareUserCount;
        let params = {
            eventId: '45008'
        };
        if (!count && accountItem.expressCode==='ZTO') {
            this.generateSheetshareCode(accountItem);
            this.setData({
                isShowQRCode: true,
                accountItem,
                count
            });
        } else {
            this.setData({
                accountItem,
                count
            });
            this.queryShareAccount();
        }

        setBuriedPoint(params);
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        if (!this.count) {
            this.generateSheetshareCode(this.accountItem);
            this.setData({
                isShowQRCode: true
            });
        } else {
            this.queryShareAccount();
        }

        uni.stopPullDownRefresh();
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
		this.wxUser = uni.getStorageSync('shareUserInfo')
	},
    methods: {
        // 查询分享面单信息列表
        queryShareAccount: function () {
			let params = {
				shareUserId: app.globalData.store.getters.userId,
				sheetCode: this.accountItem.electronicAccount,
				sheetType: this.accountItem.electronicType === 4 ? 0 : this.accountItem.electronicType,
				sheetId: this.accountItem.electronicId,
			}
			// if (this.accountItem.electronicType === 0 || this.accountItem.electronicType === 4) {
			// 	params = {
			// 	    shareUserId: app.globalData.store.getters.userId,
			// 	    sheetCode: this.accountItem.electronicAccount,
			// 		sheetType: this.accountItem.electronicType
			// 	}
			// } else {
			// 	params = {
			// 	    shareUserId: app.globalData.store.getters.userId,
			// 	    sheetId: this.accountItem.sheetId,
			// 		sheetType: this.accountItem.electronicType
			// 	}
			// }
            queryShareAccount({
                shareSheetUseDto: JSON.stringify(params)
            }).then((res) => {
                if (res.status) {
                    this.setData({
                        shareAccountList: res.result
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

        // 控制修改备注弹窗
        handleUseRemarVisible: function () {
            this.setData({
                moreOptionsState: false,
                useRemarkVisible: !this.useRemarkVisible,
                useRemark: ''
            });
        },

        // 备注input框值的监控
        handleUseRemarkInput: function (e) {
            this.setData({
                useRemark: e.detail.value
            });
        },

        // 提交备注
        handleSubmitUseRemark: function () {
            if (!this.useRemark) {
                uni.showToast({
                    title: '备注不能为空',
                    icon: 'none',
                    mask: true
                });
                return;
            }
			if (this.listItem.shareFrom === 2) {
				updateShareUseUserRemark({
				    shareSheetUseDto: JSON.stringify({
				        id: this.listItem.id,
				        useRemark: this.useRemark
				    })
				}).then((res) => {
				    if (res.status) {
				        uni.showToast({
				            title: '修改备注成功',
				            icon: 'none',
				            mask: true
				        });
				        this.handleUseRemarVisible();
				        this.queryShareAccount();
				    } else {
				        uni.showToast({
				            title: res.message,
				            icon: 'none',
				            mask: true
				        });
				    }
				});
			} else {
				updateRemark({
				    id: this.listItem.id,
				    remark: this.useRemark
				}).then((res) => {
				    if (res.status) {
				        uni.showToast({
				            title: '修改备注成功',
				            icon: 'none',
				            mask: true
				        });
				        this.handleUseRemarVisible();
				        this.queryShareAccount();
				    } else {
				        uni.showToast({
				            title: res.message,
				            icon: 'none',
				            mask: true
				        });
				    }
				});
			}
            
        },

        // 移除共享账号
        deleteShareAccount: function () {
            let that = this;
            uni.showModal({
                title: '温馨提示',
                content: '确认停止共享账号信息吗？',
                confirmText: '删除',
                cancelColor: '#333333',
                confirmColor: '#0659EE',

                success(res) {
                    if (res.confirm) {
						if (that.listItem.shareFrom === 2) {
							deleteShareAccount({
							    shareSheetUseDto: JSON.stringify({
							        id: that.listItem.id.toString()
							    })
							}).then((res) => {
							    if (res.status) {
							        uni.showToast({
							            title: '停止共享成功！',
							            icon: 'none',
							            mask: true
							        });
							        that.closemoreOptions();
							    } else {
							        uni.showToast({
							            title: res.message,
							            icon: 'none',
							            mask: true
							        });
							    }
							
							    that.queryShareAccount();
							});
						} else {
							deleteFaceShare({
							    id: that.listItem.id
							}).then((res) => {
							    if (res.status) {
							        uni.showToast({
							            title: '停止共享成功！',
							            icon: 'none',
							            mask: true
							        });
							        that.closemoreOptions();
							    } else {
							        uni.showToast({
							            title: res.message,
							            icon: 'none',
							            mask: true
							        });
							    }
							
							    that.queryShareAccount();
							});
						}
                        
                    } else if (res.cancel) {
                        // console.log('用户点击取消')
                    }
                }
            });
        },

        // 共享面单账号
        handleShareAccountPopup: function () {
            this.generateSheetshareCode(this.accountItem);
            this.handleShareAccountVisible();
        },

        // 分享二维码弹窗状态控制
        handleShareAccountVisible: function () {
            this.setData({
                shareAccountVisible: !this.shareAccountVisible
            });
        },

        // 跳转面单使用记录页面
        toUseList: function () {
            this.setData({
                moreOptionsState: false
            });
            uni.navigateTo({
                url: `/pagesPackage/center/page/eFaceUseList/eFaceUseList?shareUserItem=` + JSON.stringify(this.listItem)
            });
        },

        // 关闭更多操作弹窗
        closemoreOptions: function (item) {
            if (!this.moreOptionsState) {
                // let item = e.currentTarget.dataset.item;
                this.setData({
                    listItem: item
                });
            } else {
                this.setData({
                    listItem: null
                });
            }

            this.setData({
                moreOptionsState: !this.moreOptionsState
            });
        },

        // 生成分享面单小程序码
        generateSheetshareCode: function (accountItem) {
            let that = this;
            generateSheetshareCode({
                request: JSON.stringify({
                    shareUserID: app.globalData.store.getters.userId.toString(),
                    shareNickName: this.wxUser.nickName,
                    sharePhotoUrl: this.wxUser.avatarUrl,
                    sheetType: accountItem.electronicType=== 4 ? '0' : accountItem.electronicType.toString(),
                    sheetCode: accountItem.electronicAccount,
					sheetId: accountItem.electronicId,
					siteCode: accountItem.siteCode
                })
            }).then((res) => {
                if (res.status) {
                    let base64Data = 'data:image/png;base64,' + res.result.wechatCode;
                    base64Data = base64Data.replace(/[\r\n]/g, '');
                    base64src(base64Data, (data) => {
                        console.log(data, 111111);
                        that.setData({
                            qRCodeImage: data,
                            expireDate: res.result.expireDate
                        });
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }

                console.log(res);
            });
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        },

        closeShopAuth() {
            console.log('占位：函数 closeShopAuth 未声明');
        }
    }
};
</script>
<style>
/* pagesPackage/center/page/shareFaceAccount/shareFaceAccount.wxss */

.shareFaceAccountTitle {
    font-size: 28rpx;
    color: #666666;
    padding: 20rpx 30rpx;
}

.faceAccountItem {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
    padding: 30rpx;
}

.faceAccountItem .itemLeft {
    display: flex;
    align-items: center;
}

.itemLeft image {
    width: 90rpx;
    height: 90rpx;
    border-radius: 50%;
    margin-right: 20rpx;
}

.itemLeft .nickNameRemarks {
    width: 300rpx;
    font-size: 32rpx;
    color: #333333;
    margin-bottom: 10rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.itemLeft .nickName {
    width: 400rpx;
    font-size: 28rpx;
    color: #999999;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.itemRight image {
    width: 48rpx;
    height: 12rpx;
}

.popup {
    background: rgba(0, 0, 0, 0) !important;
}

.PrinterTotol {
    width: 90%;
    margin: 10px auto;
    background-color: #fff;
    border-radius: 10px;
}

.PrinterTotol > text {
    display: block;
    border-bottom: 1px solid #d9d9d9;
    padding: 30rpx 0;
    text-align: center;
    font-size: 30rpx;
}

.PrinterTotol > text:active {
    opacity: 0.7;
}

.PrinterTotol > text:last-child {
    border-bottom: 0px;
}

.accountQRCodeBox {
    text-align: center;
    padding-top: 200rpx;
}

.qrCodePrompt {
    margin-top: 20rpx;
    font-size: 30rpx;
    color: #666666;
}

.accountQRImage {
    width: 600rpx;
    height: 600rpx;
}

.btnBox {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    background: #fff;
    padding: 26rpx 0 26rpx;
}

.btn {
    width: 650rpx;
    border: none;
    margin: 0 auto;
    font-size: 32rpx;
}

.sync-popup {
    width: 560rpx;
    border-radius: 8px;
    top: calc(50% - 100rpx) !important;
}

.sync-popup-content {
    width: 100%;
    height: 100%;
    font-size: 32rpx;
    color: #333;
    display: flex;
    flex-direction: column;
    padding: 40rpx;
    text-align: center;
    box-sizing: border-box;
}

.sync-popup-content .title {
    font-size: 36rpx;
    color: #333;
}

.sync-popup-content image {
    width: 400rpx;
    height: 380rpx;
    margin: 30rpx auto;
}

.user-remark-content {
    width: 100%;
    height: 100%;
    font-size: 32rpx;
    color: #333;
    display: flex;
    flex-direction: column;
    text-align: center;
    box-sizing: border-box;
}

.user-remark-content .title {
    font-size: 36rpx;
    color: #333;
    padding: 40rpx;
}

.user-remark-content input {
    background: #f5f5f5;
    text-align: left;
    padding: 10rpx 20rpx;
    margin: 0 40rpx;
}

.cancelSubmit {
    border-right: 2rpx solid #d2d3d5;
}

.handleBtnBox {
    display: flex;
    align-items: center;
    margin-top: 40rpx;
    border-top: 2rpx solid #d2d3d5;
}

.handleBtnBox view {
    width: 50%;
    padding: 30rpx;
    font-size: 32rpx;
    color: #333;
}

.qrPrompt {
    color: #999999;
    font-size: 28rpx;
    text-align: center;
    margin-bottom: 10rpx;
}
</style>
