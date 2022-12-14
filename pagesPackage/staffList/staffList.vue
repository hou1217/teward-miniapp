<template>
    <view class="container">
        <view class="empty" v-if="empty">
            <image class="staff-empty" src="https://fscdn.zto.com/fs1/M03/F8/85/wKhBFl3TgvWAXG6FAAA8Ej02f7Q381.png" />
            <text class="tip1">暂无绑定的快递员</text>
            <text class="tip2">如何与快递员建立协议用户关系？ 1. 扫描快递员的二维码，选择协议用户 2. 填写申请信息，提交并等待业务员审核。</text>
        </view>

        <!-- 快递员列表 -->
        <view
            class="staff click"
            v-if="from === 'newOrder' ? (item.status === 1 ? true : false) : true"
            :data-index="index"
            @tap.stop.prevent="toAuditingDetail"
            v-for="(item, index) in staffList"
            :key="index"
        >
            <view class="info">
                <image class="avatar" src="/static/pages/images/staff.png" />
                <view class="base-info">
                    <text class="name">{{ item.staffName + '(' + item.staffCode + ')' }}</text>
                    <text class="name">{{ '快递公司：' + item.companyName }}</text>
                    <text class="time" v-if="item.status != 4">{{ item.applyDate }}</text>
                </view>
            </view>

            <!-- 状态 -->

            <view class="status">
                <text v-if="item.status === 0" class="name blue">申请中</text>
                <text v-else-if="item.status === 1" class="name">已合作</text>
                <text v-else-if="item.status === 2" class="name gray">终止合作</text>
                <text v-else-if="item.status === 3" class="name red">申请失败</text>
                <text v-else-if="item.status === 4" class="name orange">未申请</text>
                <image class="arrow" src="/static/pages/images/right-arrow.png" />
            </view>
        </view>

        <view class="btnBox">
            <button class="btn" type="primary" @tap="addAgreementCourier">新增协议快递员</button>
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
import {
    queryProtocolInfoList,
    queryProtocolInfo,
    getStaffInfoByCode,
    getCustomerUserInfo,
    wxGetUserInfo,
    miniappLogin,
    login,
    setBuriedPoint,
    wxLogin
} from '../../utils/service';
import { getQueryVariable } from '../../utils/util.js';
const app = getApp();
export default {
    components: {
        vanPopup
    },
    data() {
        return {
            staffList: [],
            empty: true,
            from: '',
            authVisible: false,
            courierItem: {}
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        this.onLoadClone3389(options);
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        uni.stopPullDownRefresh();

        if (!this.handleUserAuth()) {
            return;
        }

        this.queryProtocolInfoList();
    },
    methods: {
        /**
         * 生命周期函数--监听页面加载
         */
        onLoadClone3389: function (options) {
            if (options.from) {
                this.setData({
                    from: options.from
                });
            }

            if (!this.handleUserAuth()) {
                return;
            }

            this.queryProtocolInfoList();
        },

        // 判断登录授权
        handleUserAuth: function () {
            if (!app.globalData.store.getters || !app.globalData.store.getters.mobile) {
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
                wxGetUserInfo().then(() => this.onLoadClone3389({}));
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
        },

        /**
         * 查询协议列表
         */
        queryProtocolInfoList: function () {
            uni.showLoading({
                title: '加载中',
                mask: true
            });
            queryProtocolInfoList({
                isSimplified: false,
                isBill: false
            })
                .then((res) => {
                    if (res.status) {
                        this.setData(
                            {
                                empty: !res.result || res.result.length == 0,
                                staffList: res.result
                            },
                            () => {
                                uni.hideLoading();
                            }
                        );
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    console.warn('查询协议快递员列表出错', err);
                });
        },

        addAgreementCourier: function () {
            app.mtj.trackEvent('add_courier');
			
            if (!this.handleUserAuth()) {
				console.log('handleUserAuth')
                return;
            }

            uni.showModal({
                title: '温馨提示',
                content: '请扫描中通快递员的专属二维码，提交合作申请',
                confirmText: '去扫描',
                cancelColor: '#333333',
                confirmColor: '#0659EE',
                success: (res) => {
                    if (res.confirm) {
                        uni.scanCode({
                            success: (res) => {
                                if (res.errMsg == 'scanCode:ok') {
                                    if (res.result.indexOf('staffCode') != -1) {
                                        getApp().globalData.isScan = true;
                                        this.jumpByStaffCode(getQueryVariable(res.result, 'staffCode'));
                                    } else if (res.result.indexOf('expressmanCode') != -1) {
                                        getApp().globalData.isScan = true;
                                        this.jumpByStaffCode(getQueryVariable(res.result, 'expressmanCode'));
                                    } else {
                                        uni.showToast({
                                            title: '目前仅支持扫描中通快递员的专属二维码！',
                                            icon: 'none'
                                        });
                                    }
                                }
                            }
                        });
                    } else if (res.cancel) {
                        console.log('用户点击取消');
                    }
                }
            });
        },

        jumpByStaffCode(staffCode) {
            console.log(staffCode);
            queryProtocolInfo({
                staffCode: staffCode
            }).then((res) => {
                if (!res.status) {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                } else if (res.result) {
                    // 协议已存在，判断协议的状态，然后跳转页面
                    // 0-等待通过（申请中），1-申请成功（已合作），2-终止合作，3-申请失败
                    if (res.result.status == 1) {
                        console.log('11111111');
                        app.globalData.query = {};
                        uni.navigateTo({
                            url: '/pagesPackage/newOrder/newOrder'
                        });
                    } else {
                        console.log(22222222);
                        app.globalData.query = {};
                        uni.navigateTo({
                            url: '/pagesPackage/staffList/staffList'
                        });
                    }
                } else {
                    console.log(3333333);
                    app.globalData.putPreloadData(
                        'apply',
                        Promise.all([
                            getStaffInfoByCode({
                                request: JSON.stringify({
                                    staffCode: staffCode
                                })
                            }),
                            getCustomerUserInfo()
                        ])
                    );
                    app.globalData.query = {};
                    uni.navigateTo({
                        url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${staffCode}`
                    });
                }
            });
        },

        /**
         * 跳转到审核详情页面
         */
        toAuditingDetail: function (e) {
            const index = e.currentTarget.dataset.index;

            if (this.from === 'newOrder') {
                let lastPage = getCurrentPages()[getCurrentPages().length - 2];
                lastPage.setData({
                    courierItem: { ...this.staffList[index], payType: this.staffList[index].payWay.toString() }
                });
				uni.setStorageSync('selectedCourier', { ...this.staffList[index], payType: this.staffList[index].payWay.toString() })
                uni.navigateBack({
                    delta: 1
                });
                return;
            }

            if (this.staffList[index].status == 4) {
                uni.navigateTo({
                    url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${this.staffList[index].staffCode}`
                });
            } else {
                uni.navigateTo({
                    url: `/pagesPackage/auditingDetail/auditingDetail?staffCode=${encodeURIComponent(this.staffList[index].staffCode)}&status=${this.staffList[index].status}`
                });
            }
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
/* views/staffList/staffList.wxss */

.empty {
    display: flex;
    flex-direction: column;
    align-items: center;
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

.staff-empty {
    width: 371rpx;
    height: 395rpx;
    margin: 126rpx 0 27rpx 0;
}

.tip1 {
    color: #666;
    font-size: 34rpx;
}

.tip2 {
    color: #666;
    font-size: 28rpx;
    line-height: 2;
    margin-top: 87rpx;
}

.staff {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
    margin-top: 10rpx;
    box-shadow: 0 0 7rpx 1prx #e6e6e6 inset;
    padding: 20rpx 30rpx;
}

.info {
    display: flex;
    align-items: center;
}

.avatar {
    width: 72rpx;
    height: 72rpx;
    margin-right: 30rpx;
}

.base-info {
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.name {
    color: #333;
    font-size: 30rpx;
}

.time {
    color: #666;
    font-size: 26rpx;
    margin-top: 10rpx;
}

.arrow {
    width: 13.4rpx;
    height: 22.6rpx;
    margin-left: 18rpx;
}

.blue {
    color: #0659EE;
}

.red {
    color: #f01d1d;
}

.orange {
    color: #ff8a00;
}

.gray {
    color: #999;
}

.click:active {
    background-color: rgba(0, 0, 0, 0.1);
    opacity: 0.7;
}

.btnBox {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    background: #fff;
    padding: 10rpx 0;
}

.btn {
    width: 650rpx;
    border: none;
    margin: 0 auto;
    font-size: 32rpx;
}
</style>
