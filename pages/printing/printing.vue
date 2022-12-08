<template>
    <view>
        <searchTime id="searchTime" ref="searchTime" :searchJump="false" :search="true" :time="true" @timeRange="timeRangeEvent" @cancelSearch="searchEvent" @searchValue="searchEvent"></searchTime>
        <print
		ref="printing"
            id="printing"
            :supplierItem="supplierItem"
            :print="printFlag"
            :hobbyMaskShow="hobbyMaskShow"
            :showSubmitCourier="showSubmitCourier"
            @more="moreEvent"
            @empty="emptyEvent"
            @printer="printerEvent"
			@hasBillPrint="hasBillPrintEvent"
            @refreshLogin="onShowLoad"
            :isLogin="isLogin"
            @detail="detailEvent"
			@refresh="refreshEvent"
            @face="faceEvent"
            @openEface="openEfaceEvent"
        ></print>
        <!-- 更多操作 -->
        <moreOperations ref="moreOperations" id="moreOperations" @refresh="refreshEvent" @setRefreshFlag="setRefreshFlag" @print="sendPrint" :supplierItem="supplierItem"></moreOperations>
        <!-- 数据为空时 -->
        <empty v-if="!isLogin" :is-empty="isEmpty"></empty>
    </view>

    <!-- 
布局说明：
1、searchTime：搜索组件
2、订单列表组件。
3、更多操作组件。（订单中的"..."被点击时显示）
 -->
</template>

<script>
import searchTime from '../components/searchTime/searchTime';
import empty from '../components/empty/empty';
import print from '../components/print/print';
import moreOperations from '../components/moreOperations/moreOperations';
import { getUserHobby, getToken, getEorderSetting } from '../../utils/service';
import { event } from '../../utils/util';
const app = getApp();
export default {
    components: {
        searchTime,
        empty,
        print,
        moreOperations
    },
    // 生命周期函数--监听页面加载
    data() {
        return {
            isEmpty: true,

            //列表数据为空时显示提示信息
            printFlag: true,

            timeRange: {},
            showSubmitCourier: '1',

            // 0：提交给快递员，1：直接打印，2：提交给供货商
            refreshFlag: true,

            isLogin: false,

            // 选择的供货商信息
            supplierItem: null,

            hobbyMaskShow: '',
            value: ''
        };
    },
    onLoad: function (options) {
        event.on('REFRESH-PRINTING', this.setRefreshFlag); // 获得组件

        console.log('printing-onLoad-------'); // 获取组件。组件间的通信是： 源组件event -> js -> 目标组件（函数）

        this.moreOperations = this.$refs.moreOperations;
        this.printing = this.$refs.printing;
        this.searchTime = this.$refs.searchTime;
        console.log(app.globalData.store.getters.userInfo);
        this.setData({
			isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true,
            hobbyMaskShow: uni.getStorageSync('hobby')
        });

        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
            return;
        }
    },
    onShow: function () {
		let pages = getCurrentPages();
		let currPage = pages[pages.length-1];
		if(currPage.data.supplierItem == undefined || currPage.data.supplierItem == ''){	
		}else{
			this.supplierItem = currPage.data.supplierItem
		}
		if(currPage.data.refreshFlag == undefined || currPage.data.refreshFlag == ''){
		}else{
			this.refreshFlag = currPage.data.refreshFlag
		}
        this.onShowLoad()
    },
    onReady: function () {
        this.refreshFlag = false;
        this.searchTime.searchBlock({
            curr: 3
        });
        this.setData({
			isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true
        });
        uni.removeStorageSync('newOrder');
    },
    onUnload: function () {
        app.globalData.isPrintOk = false;
    },
    onHide: function () {
        app.globalData.isPrintOk = false;
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
            return;
        }

        this.printing.onPullDownRefreshEvent();
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        this.printing.onReachBottomEvent();
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function (ops) {
        let url = '';

        if (ops.from === 'button') {
            let billCode = ops.target.dataset.text; // 来自页面内转发按钮

            console.log('ops.target', ops.target);
            url = '/pages/index/index?billCode=' + billCode;
        }

        return {
            title: `运单号：${billCode}的物流信息`,
            path: url,
            imageUrl: '/static/images/icon_shareWaybill.png',
            success: function (res) {
                console.log('res', res);
            }
        };
    },
    methods: {
		hasBillPrintEvent() {
			this.moreOperations.onRepeat({
				repeat: true
			})
		},
		sendPrint(e) {
			this.printing.handleSurePrintOrder(e)
		},
        // 进入页面刷新控制
        setRefreshFlag: function (e) {
            let refreshFlag = e && e.detail ? e.detail : false;
            this.setData({
                refreshFlag: refreshFlag
            });
        },

        // 订单详情
        detailEvent: function (e) {
            app.mtj.trackEvent('printing_details');
            console.log(e);
            this.setData({
                refreshFlag: true
            });
            uni.navigateTo({
                // “？”后面是拼接的参数，用于页面间数据传递
                url: '../printingDetail/printingDetail?list=' + encodeURIComponent(JSON.stringify(e.detail.list))
            });
        },

        // 更多操作
        moreEvent: function (e) {
            this.moreOperations.onMore({
                ind: e.detail.ind,
                submit: e.detail.submit,
                eface: e.detail.eface,
                repeat: false,
                list: e.detail.list,
				canShowFaceBtn: e.detail.canShowFaceBtn
            });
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
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                return;
            } // wx.navigateTo({
            //   url: '../searchPrinting/searchPrinting'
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

        // 弹出电子面单账户
        openEfaceEvent: function (e) {
            this.moreOperations.onGetFaceList({
                print_select_eface: true,
				data: e
            });
        },

        // 弹出打印机列表
        printerEvent: function (e) {
            if (e.detail.devices.length > 1) {
                this.moreOperations.onPrinter(e);
            } else {
                this.moreOperations.onPrinterLink(e);
            }
        },

        onShowLoad() {
			const isLogin = !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true;
			
			if (this.isLogin != isLogin) {
			    this.refreshEvent();
			    this.setData({
			        isLogin: isLogin
			    });
			}
			if (!this.refreshFlag) {
			    //每次点击进行数据刷新
			    if (uni.getStorageSync('newOrder')) {
			        this.searchTime.searchBlock({
			            curr: 3
			        });
			        uni.removeStorageSync('newOrder');
			        return;
			    }
			
			    if (uni.getStorageSync('shopId')) {
			        this.searchTime.searchBlock({
			            curr: 3
			        });
			    } else {
			        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
			            return;
			        }
			        
			        this.printing.onPullDownRefreshEvent();
			    }
			}
			
			getUserHobby({
			    mode: '0'
			}).then((res) => {
			    if (res.status) {
			        this.setData({
			            // preferenceValue  1：提交给快递员，0：直接打印，3：提交给供货商
			            showSubmitCourier: res.result.preferenceValue
			        });
			    }
			});
			this.setData({
				isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true,
			    refreshFlag: false
			});
			
			if (app.globalData.tabbarIndex != 1) {
			    app.mtj.trackEvent('tabbar_printing');
			}
			
			app.globalData.tabbarIndex = 1;
        },

        faceEvent() {
            console.log('占位：函数 faceEvent 未声明');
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
    z-index: 99;
}
</style>
