<template>
    <block>
        <!-- pages/phoneSearch/index.wxml -->
        <view class="phoneSearch">
            <view class="pagePrompt flexBetween" v-if="isShowPrompt">
                <view>以快递发货时间，查询当前登录手机号寄出或者收到的快递</view>
                <image src="/static/pages/images/close1.png" class="closeIcon" @tap="closePrompt"></image>
            </view>

            <view class="nav flexBetween">
                <view :class="'navItem ' + (navSelected === item.type && 'navItemSelected')" :data-type="item.type" @tap="handleNav" v-for="(item, index) in navData" :key="index">
                    {{ item.name }}
                </view>
            </view>

            <view class="searchBox flexBetween">
                <view class="billCodeBox flexBetween" v-if="isSearch">
                    <image class="searchIco" src="/static/pages/images/search.png"></image>
                    <input
                        type="text"
                        class="billCodeInput"
                        confirm-type="search"
                        placeholder="请输入运单号快速查找"
                        @blur="billCodeBlur"
                        @input="bindBillCodeValue"
                        :value="billCode"
                    />
                </view>
                <view class="searchType" v-if="!isSearch">
                    <text :class="queryDateType === 2 && 'selectedDateType'" @tap="handleDateType" :data-type="2">按月</text>
                    <text :class="queryDateType === 1 && 'selectedDateType'" @tap="handleDateType" :data-type="1">按天</text>
                </view>
                <view class="searchDate flexBetween" v-if="!isSearch">
                    <image
                        :src="
                            isSelectedDate === 'left'
                                ? 'https://fscdn.zto.com/fs8/M02/B4/EE/wKhBEF4WiGqAKGsIAAAGwYHfw0M742.png'
                                : 'https://fscdn.zto.com/fs8/M04/D0/E6/wKhBEF4XGoWAUtEjAAAGOgnqB-w157.png'
                        "
                        data-type="left"
                        @tap="handleDateBtn"
                    ></image>
                    <picker mode="date" :value="date" :fields="queryDateType === 2 ? 'month' : 'day'" @change="bindDateChange">
                        <view class="picker">{{ date }}</view>
                    </picker>
                    <image
                        :src="
                            isSelectedDate === 'right'
                                ? 'https://fscdn.zto.com/fs8/M03/D0/E4/wKhBD14XGmSAaQL8AAAG6cJluxs015.png'
                                : 'https://fscdn.zto.com/fs8/M02/B4/FB/wKhBD14WiLWAWvYwAAAGZAWaEfw260.png'
                        "
                        data-type="right"
                        @tap="handleDateBtn"
                    ></image>
                </view>
                <view class="searchQuery" @tap="handleSearchBtn">{{ isSearch ? '取消' : '搜索' }}</view>
            </view>

            <view class="orderItem" v-for="(item, index) in orderList" :key="index">
                <view class="orderTitle flexBetween">
                    <view>发货：{{ item.sendDate }}</view>
                    <view class="fromText ellipsis" v-if="item.createUsername">来自：{{ item.createUsername }}</view>
                </view>

                <view class="orderCon flexBetween">
                    <view class="orderSendType">
                        <view class="send" v-if="navSelected === 1">寄</view>
                        <view class="receipt" v-if="navSelected === 2">收</view>
                    </view>
                    <view class="orderDetail">
                        <view class="billCode flexBetween" :data-value="item.billCode" @tap.stop.prevent="copyValue(item.billCode)">
                            <image class="ztoLogo" v-if="item.expressNo === 'ZTO'" src="https://fscdn.zto.com/fs8/M01/E6/81/wKhBEF4YJu2Ad32XAAAEgL6FXCc794.png"></image>
                            <text v-if="item.expressNo != 'ZTO'" style="width: 150rpx">{{ item.expressName }}</text>
                            <text style="margin-left: 20rpx">{{ item.billCode }}</text>
                            <image class="copy" src="/static/images/express/copy.png"></image>
                        </view>
                        <view class="userInfo ellipsis">
                            <text class="name">{{ navSelected === 1 ? item.sendMan : item.recMan }}</text>
                            <text class="phone">{{ navSelected === 1 ? item.sendMobile || item.sendPhone : item.recMobile || item.recPhone }}</text>
                        </view>
                        <view class="address">
                            {{ navSelected === 1 ? item.sendProvince + '-' + item.sendCity + '-' + item.sendCounty : item.recProvince + '-' + item.recCity + '-' + item.recCounty }}
                        </view>
                        <view class="addressDetail ellipsis">{{ navSelected === 1 ? item.sendAddress : item.recAddress }}</view>
                    </view>
                    <view class="orderState">
                        <view class="state" v-if="item.status === 1">待揽收</view>
                        <view class="state" v-if="item.status === 2">运输中</view>
                        <view class="state" v-if="item.status === 3">已签收</view>
                        <view class="operationBtn">
                            <view class="seeLogistics" @tap="onExpress" :data-item="item">查看物流</view>
                        </view>
                    </view>
                </view>
            </view>

            <view class="noData" v-if="total === 0 && !isLogin">
                <image src="https://fscdn.zto.com/fs8/M05/D1/96/wKhBD14XJ-CAeIVSAABcZLkltVk690.png"></image>
                <view>亲，您查询的结果为空</view>
                <view>换个条件试试</view>
            </view>

            <view v-if="total !== 0">
                <view class="loadOver" v-if="loadOver">数据已加载完全</view>
                <view class="loadOver" v-if="!loadOver">上拉加载更多...</view>
            </view>

            <view class="noLoginBox" v-if="isLogin">
                <image src="/static/images/login_bck_ico.png" class="loginBckIco"></image>
                <view class="loginText">请登录后查看订单详情</view>
                <button class="btn240" type="primary" @tap="handleUserAuth">登录</button>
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
    </block>
</template>

<script>
import vanPopup from '../../components/popup/index';
// pages/phoneSearch/index.js
import { pageOrdersWithMobile, login, wxGetUserInfo, setBuriedPoint, wxLogin, miniappLogin } from '../../utils/service';
import { formatDate, mGetDate } from '../../utils/util';
const utils = require('../../utils/util');
const app = getApp();
export default {
    components: {
        vanPopup
    },
    data() {
        return {
            isShowPrompt: true,
            // 是否显示提示语
            navData: [
                {
                    name: '我寄出的',
                    type: 2
                },
                {
                    name: '我收到的',
                    type: 1
                }
            ],
            // 导航栏
            isSelectedDate: '',
            // 是否点击日期左右按钮
            navSelected: 2,
            // 导航栏默认选中
            date: '2020-22-22',
            // 日期
            billCode: '',
            // 运单号
            queryDateType: 2,
            // 查询日期类型 1：按天；2：按月
            isSearch: false,
            // 是否搜索
            orderList: [],
            // 订单列表
            current: 1,
            // 当前页数
            total: 0,
            // 数据总条数
            isLogin: true,
            // 是否登录 true: 没有登录， false 登录
            authVisible: false,
            // 授权弹窗
            loadOver: false // 数据是否全部加载
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        let isShowPrompt = uni.getStorageSync('isShowPrompt');
        this.setData({
			isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true,
            date: formatDate(new Date(), '-', 'month'),
            isShowPrompt: isShowPrompt ? false : true
        });
        this.searchOrderList();
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        this.setData({
			isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true
        });
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        this.setData({
            isSelectedDate: '',
            // 是否点击日期左右按钮
            billCode: '',
            // 运单号
            isSearch: false,
            // 是否搜索
            orderList: [],
            // 订单列表
            current: 1,
            // 当前页数
            total: 0,
            // 数据总条数
            loadOver: false
        });
        this.searchOrderList();
        uni.stopPullDownRefresh();
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        let current = this.current;
        let total = this.total;
        current += 1;

        if (current > Math.ceil(total / 10)) {
            current -= 1;
            this.setData({
                loadOver: true
            });
        } else {
            this.setData({
                current
            });
            this.searchOrderList();
        }
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
        // 关闭页面提示信息
        closePrompt() {
            uni.setStorageSync('isShowPrompt', 'close');
            this.setData({
                isShowPrompt: false
            });
        },

        // 查看物流
        onExpress: function (e) {
            const list = e.currentTarget.dataset.item;
            const info = {
                tid: list.tid,
                shopId: list.shopId,
                billCode: list.billCode,
                expressNo: list.expressNo,
                expressName: list.expressName
            };

            if (info.billCode) {
                uni.navigateTo({
                    url: '/pages/orderWay/index?billCode=' + info.billCode
                });
            }
        },

        // 运单号查询失去焦点
        billCodeBlur() {
            this.setData({
                current: 1,
                orderList: [],
                loadOver: false
            });
            this.searchOrderList();
        },

        // 日期选择
        bindDateChange(e) {
            this.setData({
                current: 1,
                date: e.detail.value,
                isSelectedDate: '',
                orderList: [],
                loadOver: false
            });
            this.searchOrderList();
        },

        // 点击日期选择按钮
        handleDateBtn(e) {
            let type = e.currentTarget.dataset.type;
            let obj = {
                left: () => {
                    let date = new Date(this.date).getTime() - 1000 * 60 * 60 * 24;

                    if (this.queryDateType === 2) {
                        return formatDate(new Date(date), '-', 'month');
                    } else {
                        return formatDate(new Date(date), '-', 'date');
                    }
                },
                right: () => {
                    let date = new Date(this.date);

                    if (this.queryDateType === 2) {
                        date = date.getTime() + 1000 * 60 * 60 * 24 * mGetDate(date);
                        return formatDate(new Date(date), '-', 'month');
                    } else {
                        date = date.getTime() + 1000 * 60 * 60 * 24;
                        return formatDate(new Date(date), '-', 'date');
                    }
                }
            };
            this.setData({
                current: 1,
                isSelectedDate: type,
                date: obj[type](),
                orderList: [],
                loadOver: false
            });
            this.searchOrderList();
        },

        // 是否搜索
        handleSearchBtn() {
            this.setData({
                isSearch: !this.isSearch,
                billCode: ''
            });
        },

        // 查询日期类型
        handleDateType(e) {
            let obj = {
                1: () => {
                    let date = this.date;
                    return formatDate(new Date(), '-', 'date');
                },
                2: () => {
                    let date = this.date;
                    return formatDate(new Date(date), '-', 'month');
                }
            };
            this.setData({
                current: 1,
                queryDateType: e.currentTarget.dataset.type,
                date: obj[e.currentTarget.dataset.type](),
                orderList: [],
                loadOver: false
            });
            this.searchOrderList();
        },

        // 查询订单
        searchOrderList() {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.showLoading();
            let params = {
                queryDateType: this.queryDateType,
                current: this.current,
                pageSize: 10,
                type: this.navSelected,
                billCode: this.billCode,
                queryDate: this.date
            };
            pageOrdersWithMobile(params).then((res) => {
                if (res.status) {
                    const arr = [...this.orderList, ...res.list];
                    this.setData({
                        orderList: arr,
                        total: res.total,
                        loadOver: arr.length === res.total
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none'
                    });
                }

                uni.hideLoading();
            });
        },

        // 运单号查询
        bindBillCodeValue(e) {
            this.setData({
                billCode: e.detail.value
            });
        },

        // 导航栏改变
        handleNav(e) {
            this.setData({
                navSelected: e.currentTarget.dataset.type
            });
            this.initData();
            this.searchOrderList();
        },

        // 初始化数据
        initData() {
            this.setData({
                isSelectedDate: '',
                // 是否点击日期左右按钮
                date: formatDate(new Date(), '-', 'month'),
                // 日期
                billCode: '',
                // 运单号
                queryDateType: 2,
                // 查询日期类型 1：按天；2：按月
                isSearch: false,
                // 是否搜索
                orderList: [],
                // 订单列表
                current: 1,
                // 当前页数
                total: 0,
                // 数据总条数
                loadOver: false
            });
        },

        // 关闭授权弹窗
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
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
                        if (!app.globalData.store.getters.mobile) {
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
                                            isLogin: true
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

        getUserInfo: function (e) {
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

        copyValue(value) {
			utils.copyValue(value)
            console.log('占位：函数 copyValue 未声明');
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
/* pages/phoneSearch/index.wxss */

.flexBetween {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.ellipsis {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.pagePrompt {
    background: #fef9e8;
    padding: 20rpx;
    font-size: 24rpx;
}

.closeIcon {
    width: 24rpx;
    height: 24rpx;
}

.nav {
    background: #fff;
    font-size: 32rpx;
    border-bottom: 2rpx solid #cccccc;
}

.navItem {
    width: 50%;
    text-align: center;
    line-height: 50rpx;
    padding: 16rpx 0;
    border-bottom: 4rpx solid #fff;
}

.navItemSelected {
    color: #3b95fa;
    border-bottom: 4rpx solid #3b95fa;
}

.searchBox {
    padding: 20rpx;
    font-size: 28rpx;
    background: #fff;
}

.billCodeBox {
    width: 80%;
    padding: 8rpx 20rpx;
    border: 2rpx solid #ececec;
    border-radius: 16rpx;
    justify-content: flex-start;
}

.searchIco {
    width: 28.5rpx;
    height: 33rpx;
}

.billCodeInput {
    margin-left: 20rpx;
}

.searchType {
    color: #999999;
    background: #fff;
    border: 2rpx solid #999;
    border-radius: 10rpx;
}

.searchType text {
    display: inline-block;
    padding: 10rpx 20rpx;
}

.selectedDateType {
    color: #fff;
    background: #3b95fa;
}

.searchType text:first-child {
    border-right: 2rpx solid #999;
}

.searchDate image {
    display: inline-block;
    width: 42rpx;
    height: 42rpx;
}

.searchDate .picker {
    width: 200rpx;
    height: 42rpx;
    margin: 0 20rpx;
    text-align: center;
}

.searchQuery {
    color: #0080ff;
    padding: 10rpx 0 10rpx 20rpx;
    border-left: 2rpx solid #e6e6e6;
}

.orderItem {
    background: #fff;
    padding: 20rpx 0;
    margin-top: 20rpx;
}

.orderTitle {
    font-size: 26rpx;
    color: #666;
    padding: 0 20rpx 20rpx;
    border-bottom: 2rpx solid #e6e6e6;
}

.ztoLogo {
    width: 50rpx;
    height: 18rpx;
}

.fromText {
    width: 250rpx;
}

.orderCon {
    padding: 20rpx 20rpx 0;
}

.orderSendType view {
    width: 42rpx;
    height: 42rpx;
    line-height: 42rpx;
    font-size: 24rpx;
    text-align: center;
    border-radius: 50%;
    color: #fff;
}

.orderSendType .receipt {
    background: #ff8a00;
}

.orderSendType .send {
    background: #3b95fa;
}

.orderDetail {
    width: 400rpx;
    font-size: 26rpx;
}

.billCode {
    margin-bottom: 20rpx;
    color: #333333;
    justify-content: flex-start;
}

.billCode .copy {
    width: 30rpx;
    height: 30rpx;
    margin-left: 20rpx;
}

.userInfo {
    color: #333333;
    font-weight: 600;
    margin-bottom: 10rpx;
}

.userInfo .name {
    margin-right: 10rpx;
}

.address,
.addressDetail {
    color: #666666;
    line-height: 40rpx;
}

.orderState {
    width: 200rpx;
}

.orderState .state {
    font-size: 30rpx;
    color: #333333;
    text-align: right;
    margin-bottom: 50rpx;
}

.seeLogistics {
    padding: 10rpx 20rpx;
    border-radius: 16rpx;
    color: #666666;
    border: 2rpx solid #999;
    font-size: 28rpx;
    text-align: center;
    width: 200rpx;
    box-sizing: border-box;
}

.noData {
    text-align: center;
    font-size: 28rpx;
    color: #999999;
    margin-top: 200rpx;
}

.noData image {
    width: 281rpx;
    height: 281rpx;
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

.noLoginBox {
    width: 100%;
    height: 100%;
    padding: 250rpx 30rpx 50rpx;
    text-align: center;
    box-sizing: border-box;
}

.loginText {
    color: #999999;
    font-size: 30rpx;
    margin-bottom: 70rpx;
}

.loginBckIco {
    width: 350rpx;
    height: 350rpx;
}

.btn240 {
    display: inline-block;
    min-width: 240rpx;
    height: 80rpx;
    line-height: 80rpx;
    font-size: 32rpx;
    margin-right: 16rpx;
    vertical-align: middle;
}

.btn240::after {
    border: none;
    border-radius: 0;
}

.loadOver {
    width: 100%;
    height: 70rpx;
    line-height: 70rpx;
    text-align: center;
    color: #999;
    font-size: 24rpx;
    background-color: #f2f4f7;
}
</style>
