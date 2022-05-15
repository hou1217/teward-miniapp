<template>
    <view>
        <searchTime ref="searchTime" id="searchTime" :searchJump="false" :search="true" :time="true" @timeRange="timeRangeEvent" @searchValue="searchEvent"></searchTime>
        <print
		ref="printing"
            id="printing"
            :print="printFlag"
            :list="list"
            :repeat="repeat"
            :before-date="beforeDate"
            :after-date="afterDate"
            :shop-name="shopName"
            :shop-id="shopId"
            :isLogin="isLogin"
            @more="moreEvent"
            @refreshLogin="onShow"
            @empty="emptyEvent"
            @detail="detailEvent"
            @printer="printerEvent"
            @express="expressEvent"
        ></print>
        <!-- 更多操作 -->
        <moreOperations ref="moreOperations" id="moreOperations" @refresh="refreshEvent" @print="repeatEvent"></moreOperations>
        <!-- 数据为空时 -->
        <empty v-if="!isLogin" :is-empty="isEmpty"></empty>
    </view>
</template>

<script>
import searchTime from '../components/searchTime/searchTime';
import empty from '../components/empty/empty';
import print from '../components/print/print';
import moreOperations from '../components/moreOperations/moreOperations';
const utils = require('../../utils/util');

import {
    selectPayOrderList,
    sendOrders,
    printOrders,
    deleteOrder,
    getMiniAppUserDeploy,
    cloudPrintScan,
    queryUserLastPrinter,
    saveUserLastPrinter,
    doPrint,
    reprintOrder,
    getToken
} from '../../utils/service';
import { BleUtil } from '../../service/blePrinter';
import regeneratorRuntime from '../../libs/regenerator';
const app = getApp();
export default {
    components: {
        searchTime,
        empty,
        print,
        moreOperations
    },
    data() {
        return {
            isEmpty: true,

            //列表数据为空时显示提示信息
            printFlag: false,

            repeat: true,
            list: [],
            isLogin: false,
            value: '',
            beforeDate: '',
            afterDate: '',
            shopName: '',
            shopId: ''
        };
    },
    onReady: function () {
        //获得组件
        this.moreOperations = this.$refs.moreOperations;
        this.printing = this.$refs.printing;
		this.searchTime = this.$refs.searchTime
        const searchTime = uni.getStorageSync('searchTime');

        if (searchTime) {
            this.searchTime.searchBlock(searchTime.curr);
        }

        this.setData({
			isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true,
        });
    },
    // 生命周期函数--监听页面加载
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '已打印'
        });
        this.setData({
			isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true,
        });
    },
    onShow: function () {
        //每次点击进行数据刷新
        const isLogin = !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true;

        if (this.isLogin != isLogin) {
            this.refreshList();
            this.setData({
                isLogin: isLogin
            });
        }

        if (app.globalData.tabbarIndex != 2) {
            app.mtj.trackEvent('tabbar_printed');
            this.refreshList();
        }

        app.globalData.tabbarIndex = 2;
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        this.printing.onPullDownRefreshEvent();
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        this.printing.onReachBottomEvent();
    },
    //分享物流
    onShareAppMessage: function (options) {
        console.log('当前id', options);
        var that = this; // 设置转发内容

        var shareObj = {
            title: '订单轨迹',
            path: '路径',
            // 默认是当前页面，必须是以‘/’开头的完整路径
            imgUrl: '',
            //转发时显示的图片路径，支持网络和本地，不传则使用当前页默认截图。
            success: function (res) {
                // 转发成功之后的回调
                if (res.errMsg == 'shareAppMessage:ok') {
                }
            },
            fail: function () {
                // 转发失败之后的回调
                if (res.errMsg == 'shareAppMessage:fail cancel') {
                    // 用户取消转发
                } else if (res.errMsg == 'shareAppMessage:fail') {
                    // 转发失败，其中 detail message 为详细失败信息
                }
            },
            complete: function () {
                // 转发结束之后的回调（转发成不成功都会执行）
            }
        }; // 来自页面内的按钮的转发

        if (options.from == 'button') {
            var data = options.target.dataset.text; //上方data-id=shareBtn设置的值
            // 此处可以修改 shareObj 中的内容

            shareObj.path = '/pagesPackage/orderWay/index?billCode=' + data.billCode + '&expressNo=' + data.expressNo + '&phone=' + (data.sendMobile || data.recMobile);
        } else {
			shareObj.path = '/pages/printed/printed'
		}

        console.log('shareObj.path', shareObj.path); // 返回shareObj

        return shareObj;
    },
    // /**
    //  * 用户点击右上角分享
    //  */
    // onShareAppMessage: function (ops) {
    //     let url = '';

    //     if (ops.from === 'button') {
    //         let billCode = ops.target.dataset.text; // 来自页面内转发按钮

    //         console.log('ops.target', ops.target);
    //         url = '/pages/index/index?billCode=' + billCode;
    //     }

    //     return {
    //         title: '您好，您有一个新快递～',
    //         path: url,
    //         imageUrl: '/static/images/icon_shareWaybill.png',
    //         success: function (res) {
    //             console.log('res', res);
    //         }
    //     };
    // },
    methods: {
        //刷新列表
        refreshList: function () {
            this.printing = this.$refs.printing;
            this.printing.dataInitialization();
            this.printing.selectNoPrintOrderList();
        },

        // 订单详情
        detailEvent: function (e) {
            app.mtj.trackEvent('printed_details');
            uni.navigateTo({
                url: '../printedDetail/printedDetail?list=' + encodeURIComponent(JSON.stringify(e.detail.list))
            });
        },

        // 查看物流
        expressEvent: function (e) {
            var expressInfo = e.detail.info; //运单号为空不可跳

            if (expressInfo.billCode) {
                uni.navigateTo({
                    url: '/pagesPackage/orderWay/index?billCode=' + expressInfo.billCode + '&expressNo=' + expressInfo.expressNo + '&phone=' + (expressInfo.sendMobile || expressInfo.recMobile)
                });
            }
        },

        // 更多操作
        moreEvent: function (e) {
            this.setData({
                list: [e.detail.list]
            });
            this.moreOperations.onMore({
                ind: e.detail.ind,
                submit: true,
                eface: true,
                repeat: true,
                list: e.detail.list
            });
        },

        // 原单重打
        repeatEvent: function (e) {
            console.log('当前id', e.detail);
            this.printing.handleSureReprintOrder(e);
        },

        // 取消订单
        refreshEvent: function () {
            this.printing.dataInitialization();
            this.printing.selectNoPrintOrderList();
        },

        // 时间范围查询
        timeRangeEvent: function (e) {
            this.printing.timeRangeEvent(e);
        },

        // 搜索框查询
        searchEvent: function (e) {
            // wx.navigateTo({
            //   url: '../searchPrinted/searchPrinted'
            // })
            if (e.detail != undefined) {
                this.printing.setData({
                    value: e.detail
                });
            }

            this.printing.dataInitialization();
            this.printing.selectNoPrintOrderList();
        },

        // 判断列表是否为空
        emptyEvent: function (e) {
            this.setData({
                isEmpty: e.detail
            });
        },

        // 弹出打印机列表
        printerEvent: function (e) {
            if (e.detail.devices.length > 1) {
                this.moreOperations.onPrinter(e);
            } else {
                this.moreOperations.onPrinterLink(e);
            }
        }
    }
};
</script>
<style>
#searchTime {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2;
}
</style>
