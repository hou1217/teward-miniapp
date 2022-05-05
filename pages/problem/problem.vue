<template>
    <block>
        <view class="container">
            <block v-for="(item, index) in list" :key="index">
                <view class="item">
                    <view class="order" :data-index="index" @tap.stop.prevent="orderCopy">
                        <label class="label">中通：</label>
                        <text>{{ item.billCode }}</text>
                        <text class="copy-img"></text>
                        <text class="font-copy">复制</text>
                        <!-- <view class="company">
          <label class="recLabel">寄</label>
          <text class='sendName'>{{item.sendMan}}</text>
        </view> -->
                    </view>
                    <view class="content" @tap="detailFunc(item)">
                        <view class="info">
                            <label class="recLabel">收</label>
                            <text class="text">{{ item.recMan }}</text>
                            <text>{{ item.recPhone ? item.recPhone : item.recMobile }}</text>
                            <view class="address">{{ item.recProvince + item.recCity + item.recCounty }}</view>
                            <view class="address">{{ item.recAddress }}</view>
                        </view>
                        <view class="type">
                            <label class="label">问题件描述：</label>
                            <text>{{ !item.probRemark ? '' : item.probRemark }}</text>
                        </view>
                        <!-- <image class="arrow" src="{{imgUrl}}"></image> -->
                    </view>
                </view>
            </block>
            <block v-if="!list.length">
                <view class="empty"></view>
                <empty :is-empty="isEmpty" :text-top="textTop" :text-bottom="textBottom"></empty>
            </block>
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
import empty from '../components/empty/empty';
import { selectBillList, wxGetUserInfo, login, miniappLogin, setBuriedPoint, wxLogin } from '../../utils/service.js';
import regeneratorRuntime from '../../libs/regenerator';
export default {
    components: {
        vanPopup,
        empty
    },
    data() {
        return {
            imgUrl: '/static/pages/images/left-arrow.png',
            isEmpty: false,

            //  问题件列表是否为空
            textTop: '您的订单状态良好',

            textBottom: '',
            currentPage: 1,

            // 当前页
            currentTotal: 0,

            // 当前已加载数量
            total: 1,

            //  总数
            pageSize: 10,

            // 当前页显示数量
            beforeDate: '',

            afterDate: '',
            shopvalue: '',
            list: [],
            isEmpty: true,
            authVisible: false
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '问题件'
        });

        if (options.param) {
            var param = JSON.parse(options.param);
            this.setData({
                beforeDate: param.before,
                afterDate: param.after,
                shopvalue: param.shopId
            });
        }

        this.searchData();
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        this.setData({
            currentPage: 1,
            list: [],
            total: 1,
            currentTotal: 0 // 当前已加载数量
        });
        this.searchData();
        uni.stopPullDownRefresh();
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        this.setData({
            currentPage: this.currentPage + 1
        });
        this.searchData();
    },
    methods: {
        handleUserAuth: function () {
            if (!app.globalData.store.getters || !app.globalData.store.getters.userInfo) {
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
                wxGetUserInfo();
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

        //查询数据
        searchData: async function () {
            if (!this.handleUserAuth()) {
                return;
            }

            if (this.currentTotal >= this.total) {
                return;
            }

            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            let param = {
                blProb: '1',
                userId: 1,
                pageNumber: this.currentPage,
                pageSize: this.pageSize,
                startTime: this.beforeDate,
                endTime: this.afterDate,
                shopvalue: this.shopvalue
            };
            const res = await selectBillList(param);

            try {
                if (res.status) {
                    console.log(res.result.billMiniDtoList);
                    const result = [res.result.billMiniDtoList, res.result.miniTotal.blProbTotal];
                    this.setData({
                        list: this.list.concat(result[0]),
                        total: result[1],
                        currentTotal: this.currentTotal + result[0].length,
                        isEmpty: result[1] === 0 ? true : false
                    });
                    uni.hideLoading();
                    this.setData({
                        isEmpty: this.total === 0 ? false : true
                    });
                    return;
                }

                uni.hideLoading();
                uni.showToast({
                    title: res.message,
                    mask: true,
                    image: '/static/pages/images/info_circle.png',
                    duration: 1000
                });
            } catch (e) {
                console.warn('查询问题件数据失败', e);
            }
        },

        detailFunc: function (item) {
            // const index = parseInt(e.currentTarget.id);
            // const list = this.list[index];
            // var info = {
            //     tid: list.orderCode || list.tid,
            //     shopId: list.shopId,
            //     billCode: list.billCode,
            //     expressNo: list.expressNo,
            //     expressName: list.expressName
            // };
            // info = JSON.stringify(info); // wx.navigateTo({
            //   url: '../common/tracks/track?info=' + info,
            // })
            // wx.navigateTo({
            //   url: '../common/orderDetail/orderDetail?problemList=' + info
            // })
            //问题件到订单详情

            uni.navigateTo({
                url: '/pagesPackage/orderWay/index?billCode=' + item.billCode + '&expressNo=' + item.expressNo + '&phone=' + (item.sendMobile || item.recMobile)
            });
        },

        // 单号复制
        orderCopy: function (e) {
            const index = parseInt(e.currentTarget.dataset.index);
            uni.setClipboardData({
                data: this.list[index].billCode,

                success(res) {}
            });
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
.item {
    padding-left: 30rpx;
    margin-bottom: 20rpx;
    background-color: #ffffff;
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

.order {
    position: relative;
    padding: 22rpx 0 12rpx;
    color: #333333;
    font-size: 30rpx;
    border-bottom: 1px solid #d9d9d9;
}
.company {
    position: absolute;
    right: 30rpx;
    top: 18rpx;
    font-size: 28rpx;
    display: flex;
    align-items: center;
}
.content {
    position: relative;
    padding: 12rpx 0 22rpx;
    color: #666666;
    font-size: 28rpx;
}
.type {
    padding-right: 80rpx;
    margin-top: 10rpx;
    color: #ff9515;
    box-sizing: border-box;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
}
.address {
    padding-left: 70rpx;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    color: #999;
}
.sendName {
    max-width: 180rpx;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
}
.promble-label {
    margin-right: 16rpx;
}
.text {
    max-width: 310rpx;
    margin-right: 31rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    vertical-align: top;
    display: inline-block;
}
.arrow {
    position: absolute;
    right: 30rpx;
    top: 50%;
    margin-top: -15rpx;
    width: 24rpx;
    height: 30rpx;
}
.empty {
    width: 100%;
    height: 188rpx;
}
.recLabel {
    border: 1px solid #ff9515;
    border-radius: 50%;
    width: 40rpx;
    height: 40rpx;
    display: inline-block;
    text-align: center;
    margin-right: 30rpx;
    color: #fff;
    background: #ff9515;
}
.info {
    margin: 20rpx 0;
}

.copy-img {
    display: inline-block;
    position: relative;
    box-sizing: border-box;
    width: 24rpx;
    height: 24rpx;
    margin-left: 20rpx;
    margin-right: 10rpx;
}

.copy-img::before {
    position: absolute;
    content: '';
    top: 0;
    left: 0;
    width: 17rpx;
    height: 17rpx;
    border-top: 2rpx solid #ccc;
    border-left: 2rpx solid #ccc;
}

.copy-img::after {
    position: absolute;
    content: '';
    top: 6rpx;
    left: 6rpx;
    width: 16rpx;
    height: 16rpx;
    border: 2rpx solid #ccc;
}

.font-copy {
    color: #999;
}
</style>
