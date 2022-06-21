<template>
    <block>
        <view class="top">
            <searchTime id="searchTimeRef" ref="searchTimeRef" :normal="normal" :search="true" :time="true" :circle="circle" :normal="normal" @timeRange="timeRangeEvent" @searchValue="searchEvent"></searchTime>
            <view class="tab">
                <block v-for="(item, index) in tabList" :key="index">
                    <view :class="'tab-title ' + (current === index ? 'tab-title-curr' : '')" :id="index" @tap.stop.prevent="titleFunc">
                        {{ item.name }}
                        <text v-if="item.count">({{ item.count }})</text>
                    </view>
                </block>
            </view>
        </view>

        <view class="container">
            <!-- 超时未发货 -->
            <block v-if="tabList[0].count !== 0 && current === 0">
                <order id="order" :list="list[0]" :load-over="loadOver[0]" :isAllowSelect="true" bottonValue="发货" @bottonEvent="onDeliver"></order>
            </block>
            <!-- 超时未揽收 -->
            <block v-if="tabList[1].count !== 0 && current === 1">
                <order id="order" :list="list[1]" :load-over="loadOver[1]"></order>
            </block>
            <!-- 超时未签收 -->
            <block v-if="tabList[2].count !== 0 && current === 2">
                <order id="order" :list="list[2]" :load-over="loadOver[2]" :isShowTrack="true"></order>
            </block>

            <!-- 数据为空时 -->
            <empty :is-empty="isEmpty"></empty>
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
import searchTime from '../../pages/components/searchTime/searchTime';
import order from '../../pages/components/orderList/orderList';
import empty from '../../pages/components/empty/empty';
import vanPopup from '../../components/popup/index';
import { findWithParamsMini, sendOrders, setBuriedPoint, wxGetUserInfo, login, miniappLogin, wxLogin } from '../../utils/service';
import regeneratorRuntime from '../../libs/regenerator';
import utils from '../../utils/util';
import { dto } from '../../utils/userDto';
const app = getApp();
export default {
    components: {
        searchTime,
        order,
        empty,
        vanPopup
    },
    data() {
        return {
            total: 0,
            time: '/static/pages/images/time.png',
            arrow: '/static/pages/images/arrow-b.png',
            print: '/static/pages/images/print.png',
            circle: '/static/pages/images/info_circle.png',
            normal: '请输入单号',
            isTime: false,
            isPrint: false,
            current: 1,

            tabList: [
                {
                    name: '超时未揽收',
                    count: 0
                },
                {
                    name: '超时未签收',
                    count: 0
                },
                {
                    name: '拒收(退件)',
                    count: 0
                }
            ],

            isEmpty: true,

            //列表数据为空时显示提示信息
            list: [[], [], []],

            // index=0,1,2,3时，分别对应待揽收、运输中、派送中和已签收
            searchValue: '',

            //查询条件
            currentPage: [1, 1, 1],

            //当前页
            currentTotal: [-1, -1, -1],

            //已展示信息数
            pageSize: 10,

            //每页显示信息数
            beforeDate: '',

            //查询起始时间
            afterDate: '',

            //查询结束时间
            shopName: [],

            //选择查询的店铺
            shopId: [],

            //选择查询的店铺ID
            loadOver: [false, false, false],

            //判断数据是否加载完全
            checked: [],

            // 存储被选中的项true:选中，false:没选中
            selectedRows: [],

            //选中行数据
            selectedRowIds: [],

            //选中行订单idlist
            isSelect: false,

            //  点击“选择”时，只有本次执行完才能进行下次点击操作
            searchTimePara: null,

            authVisible: false,
            length: 0,
            printAll: 0
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '异常快递'
        });
        this.setData({
            current: options.current ? parseInt(options.current) : 0
        });
        const searchTime = uni.getStorageSync('searchTime');

        if (searchTime) {
            this.setData({
                searchTimePara: searchTime
            });
        }
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
        //获得searchTime组件
        // this.searchTime = this.$refs.searchTimeRef;
        if (this.searchTimePara) {
            this.$refs.searchTimeRef.searchBlock(this.searchTimePara);
        } else {
            this.searchDataMerge(this.current);
        }
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        this.onShowClone3389();
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        const index = parseInt(this.current); //当前tabList项

        this.searchDataMerge(index);
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        const index = parseInt(this.current); //当前tabList项

        if (this.currentTotal[index] >= this.tabList[index].count) {
            return;
        }

        this.currentPage[index] = this.currentPage[index] + 1;
        this.mergeQueryFunc();
    },
    methods: {
        /**
         * 生命周期函数--监听页面显示
         */
        onShowClone3389: function () {},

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
        },

        //获取订单列表
        selectBillList: async function (param) {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            const index = parseInt(this.current);

            // if (param.deployType == 0) {
            //     param.deployType = 4;
            // }

            try {
                const res = await findWithParamsMini(param);

                if (res.status) {
                    // const total = res.result.deployTypeEntity
                    let array = res.list;
                    this.currentTotal[index] = this.currentTotal[index] === -1 ? 0 : this.currentTotal[index];
                    // this.list[index] = this.list[index].concat(res.list);
                    this.currentTotal[index] = this.currentTotal[index] + res.list.length;
                    this.currentPage[index] = res.current;
					this.tabList[index].count = res.total
                    // this.setData({
                    //     'tabList[0].count': total.notCollect,
                    //     'tabList[1].count': total.notSignin,
                    //     'tabList[2].count': total.notDeliveryCount
                    // });
                    this.loadOver[index] = this.currentTotal[index] >= this.tabList[index].count ? true : false;
                    this.setData({
                        isEmpty: this.tabList[index].count === 0 ? false : true
                    });
					this.$set(this.list, index, [...this.list[index], ...res.list])
					// this.list[index] = [...this.list[index], ...res.result.billMiniDtoList];
					console.log(this.list[index])
                    uni.hideLoading();
                    uni.stopPullDownRefresh();
                } else {
                    uni.hideLoading();
                    uni.showToast({
                        title: res.message,
                        mask: true,
                        image: this.circle,
                        duration: 1000
                    });
                }
            } catch (e) {
                console.warn('获取异常订单：', e);
            }
        },

        // 时间范围的选择
        timeRangeEvent: function () {
            const index = parseInt(this.current); //当前tabList项

            const param = uni.getStorageSync('searchTime');
            const temp = this.$refs.searchTimeRef.$data;
            this.setData({
                beforeDate: param ? param.before : temp.date.before,
                afterDate: param ? param.after : temp.date.after,
                shopId: param ? param.shopId : temp.shopId
            });
            this.searchDataMerge(index);

            if (param) {
                uni.removeStorageSync('searchTime');
            }
        },

        // 根据条件查询
        searchEvent: function (e) {
            const index = parseInt(this.current); //当前tabList项

            this.setData({
                searchValue: e.detail
            });
            this.searchDataMerge(index);
        },

        // 打印组件回调打印
        // 打印一条订单
        printEvent: function (e) {
            this.setData({
                isPrint: e.detail
            });
        },

        // 选择展示顶部tab
        titleFunc: function (e) {
            const index = parseInt(e.currentTarget.id);

            if (index === this.current) {
                return;
            }

            this.setData({
                current: index
            });
            app.globalData.order_id = index;
            this.searchDataMerge(this.current);
        },

        // 非初次加载查询代码合并
        mergeQueryFunc: function () {
            var index = parseInt(this.current); //当前tabList项

            let currentPage_ = this.currentPage[index];
            let deployIndex = index + 1;
            let param = {
                userId: 1,
                // queryParam: this.searchValue,
                // startTime: this.beforeDate,
                // endTime: this.afterDate,
                pageNumber: currentPage_,
                pageSize: 10,
                deployType: deployIndex,
                createDateFromString: this.beforeDate,
                createDateToString: this.afterDate,
                billCodeAndManAndMobile: this.searchValue,
                shopIds: JSON.stringify(this.shopId)
            };
            this.selectBillList(param);
        },

        /**
         * 获取数据列表代码合并
         */
        searchDataMerge: function (index) {
            this.tabList[index].count = 0;
            this.list[index] = [];
            this.currentPage[index] = 1;
            this.currentTotal[index] = -1;
            this.mergeQueryFunc();
        },

        selectFunc: function (e) {
            const index = parseInt(e.currentTarget.id);
            const count = this.checked[index] ? this.total - 1 : this.total + 1;
            this.checked[index] = this.checked[index] ? false : true;
            this.setData({
                total: count
            });
        },

        onAllselect: function () {
            const that = this;

            if (that.isSelect) {
                return;
            }

            const currentTab = that.current;
            const array = that.list[currentTab];
            const length = currentTab === 0 ? array.length : that.length;
            const total = that.total;
            let bool = 0;
            that.checked.forEach((item, i) => {
                if (item) {
                    ++bool;
                }
            });
            array.forEach((item, i) => {
                if ((item.billStatus === 1 && item.orderStatus !== 3) || currentTab === 0) {
                    that.checked[i] = bool < length || !total ? true : false;
                    that.setData({
                        isSelect: true
                    });
                }
            });
            that.setData({
                total: bool < length || !total ? length : 0,
                isSelect: false
            });
        },

        onDeliver: function (e) {
            this.sendCheckedOrders(e.detail);
        },

        /**
         * 订单发货
         */
        sendCheckedOrders: async function (data) {
            const that = this;
            const orderIds = data;
            let res = await sendOrders({
                orderIds: JSON.stringify(orderIds)
            });
            uni.showLoading({
                title: '发货处理中',
                mask: true
            });

            try {
                if (res.status) {
                    uni.hideLoading();
                    const result = res.result;
                    var msg = '发货成功';

                    if (result != undefined && result.length > 0) {
                        msg = msg + (orderIds.length - result.length) + '条，失败' + result.length + '条';

                        if (orderIds.length - result.length > 0) {
                            that.dataInitialization(0);
                            that.mergeQueryFunc();
                        }

                        utils.showModal(msg);
                        return;
                    }

                    if (msg === '发货成功') {
                        that.dataInitialization(0);
                        that.mergeQueryFunc();
                        utils.showToast(msg, '');
                        return;
                    }
                }

                uni.hideLoading();
                utils.showModal(res.result ? res.result : res.message);
            } catch (e) {
                console.log('订单发货失败：', e);
            }
        },

        //打印时给提示
        selectRowChange() {
            const that = this;
            var array = that.list[this.current];
            var checked = that.checked; //选中行、取消选中行处理

            that.setData({
                selectedRows: [],
                selectedRowIds: []
            });
            var newSelectedRows = new Array();
            var newSelectedIds = new Array();
            checked.forEach((item, i) => {
                if (item) {
                    newSelectedRows.push(array[i]);
                    newSelectedIds.push(array[i].orderId);
                }
            });
            this.setData({
                selectedRows: newSelectedRows,
                selectedRowIds: newSelectedIds
            });
        },

        //数据初始化
        dataInitialization: function (index) {
            this.currentTotal[index] = -1;
            this.tabList[index].count = 0;
            this.currentPage[index] = 1;
            this.list[index] = [];
            this.setData({
                length: 0,
                checked: [],
                printAll: 0,
                total: 0
            });
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style scoped lang="scss">
.top {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2;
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

.container {
    padding-top: 280rpx;
}

.tab {
    position: relative;
    width: 100%;
    height: 88rpx;
    background-color: #fff;
}

.tab-title {
    display: inline-block;
    width: calc(100% / 3);
    line-height: 88rpx;
    color: #999;
    font-size: 30rpx;
    text-align: center;
    box-sizing: border-box;
}

.tab-title-curr {
    color: #3b95fa;
    border-bottom: 4rpx solid #3b95fa;
}

.loadOver {
    width: 100%;
    height: 70rpx;
    line-height: 70rpx;
    text-align: center;
    color: #999;
    font-size: 24rpx;
    padding-bottom: 120rpx;
    background-color: #f2f4f7;
}

.item {
    padding: 30rpx 0 30rpx 30rpx;
    margin-top: 20rpx;
    background-color: #fff;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
}

.title {
    color: #666;
    font-size: 24rpx;
    padding-bottom: 30rpx;
    display: flex;
    align-items: center;
}

.x-line {
    height: 2rpx;
    background-color: #e6e6e6;
}

.rec {
    padding-top: 20rpx;
    display: flex;
    align-items: center;
}

.logo {
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    background: #ff8a00;
    margin-right: 30rpx;
    color: #fff;
    font-size: 22rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.rec-info {
    display: flex;
    flex-direction: column;
    color: #333;
    font-size: 26rpx;
    flex: 1;
}

.name {
    margin-top: 10rpx;
    font-weight: bold;
    font-size: 28rpx;
}

.express {
    margin: 0 30rpx;
    width: 180rpx;
    height: 52rpx;
    line-height: 52rpx;
    text-align: center;
    border-radius: 8rpx;
    border: 1px solid #999;
    font-size: 28rpx;
    color: #333;
}

._tamp,
.tamp {
    position: relative;
    padding: 20rpx 0 15rpx 50rpx;
    box-sizing: border-box;
    font-size: 28rpx;
    color: #333;
    line-height: 40rpx;
}

._time,
.time {
    position: relative;
    padding: 10rpx 0 10rpx 50rpx;
    box-sizing: border-box;
    border-top: 1px solid #e6e6e6;
}

._tamp,
._time {
    padding-left: 0;
}

.look {
    position: absolute;
    right: 30rpx;
    top: 50%;
    margin-top: -27rpx;
    width: 180rpx;
    height: 54rpx;
    line-height: 52rpx;
    text-align: center;
    font-size: 28rpx;
    color: #333;
    border-radius: 27rpx;
    border: 1px solid #e6e6e6;
    box-sizing: border-box;
}

.tamp_icon {
    position: absolute;
    left: -30rpx;
    top: 50%;
    margin-top: -60rpx;
    width: 80rpx;
    height: 120rpx;
}

.temp {
    font-size: 22rpx;
    color: #999;
    line-height: 30rpx;
}

.express {
    display: inline-block;
    vertical-align: top;
    margin-right: 14rpx;
}

.name {
    display: inline-block;
    margin-right: 14rpx;
}

.bottom {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 3;
    height: 100rpx;
    background-color: #fff;
    display: flex;
    align-items: center;
    box-shadow: 1rpx 1rpx 1rpx 1rpx #e6e6e6 inset;
}

.bottom_left {
    flex: 1;
}

.bottom_icon {
    display: flex;
    align-items: center;
    max-width: 50%;
    padding-left: 30rpx;
}

.icon {
    margin-right: 20rpx;
}

.noAll {
    font-size: 30rpx;
    line-height: 100rpx;
}

.isAll {
    color: #0f92f4;
}

.btn240 {
    width: 200rpx;
    line-height: 80rpx;
    height: 80rpx;
    font-size: 32rpx;
    border-radius: 10rpx;
    margin-right: 30rpx;
}

.btn240::after {
    border: none;
    border-radius: 0;
}
</style>
