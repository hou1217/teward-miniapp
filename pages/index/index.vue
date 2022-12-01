<template>
    <block>
        <view class="wrapper" :class="skinFlag==='gray' ? 'fliter-gray' : ''">
            <!-- 快递单号查询 + 扫描 -->
            <view class="queryOrderNum">
                <view class="radiusContainer rowBetweenAlignCenter">
                    <view class="rowStartAlignCenter expressCodeSearchInput" @tap="onCodeSearch">
                        <image class="searchImage" src="/static/pages/images/searchImage@3x.png"></image>
                        <text class="tipText">快递单号查询</text>
                    </view>
                    <view class="flexCenter">
                        <image mode="widthFix" class="scanImage" src="/static/pages/images/boldScan.png" @tap="onCodeScan"></image>
                    </view>
                </view>
            </view>

            <!-- 蓝牙信息 -->
            <view class="rowBetweenAlignCenter bluetoothContainer leftRightRaidus-16">
                <view class="rowStartAlignCenter bluetoothInfoContainer">
                    <image
                        class="background"
                        :src="'/static/pages/images/' + (state.userLastPrinter.flag > 0 ? 'cloud' : 'BT') + (state.connectedPrinter ? '' : 'Un') + 'ConnectedBg.png'"
                        mode="scaleToFill"
                    ></image>
                    <view style="z-index: 1; width: 84rpx; margin-left: 69rpx; margin-right: 25rpx" @tap="onConnectDevice">
                        <text :class="!state.connectedPrinter ? 'statusUnConnected' : ''">{{ state.connectedPrinter ? '已连接' : '去连接' }}</text>
                    </view>
                    <!-- 设备信息 -->
                    <view class="bluetoothInfoName" @tap="bindPrinter">
                        <!-- 无连接设备记录 -->
                        <text v-if="!state.userLastPrinter">快去设置您的打印设备吧</text>
                        <!-- 有连接设备记录 -->
                        <text v-else>{{ state.userLastPrinter.flag == '0' ? '蓝' : '云' }}{{ ' ' }}{{ state.userLastPrinter.deviceLabel }}{{ printerMac }}</text>
                    </view>
                </view>
                <!-- 打印模板管理 + 右箭头 -->
                <view class="rowEndAlignCenter deviceManager" @tap="bindTemplate">
                    <text>{{state.printTemplate ? state.printTemplate.sheetModeChinese : '76*130 一联单'}}</text>
                    <image class="arrowIcon" src="/static/pages/images/custom/whiteLeftArrow.png"></image>
                </view>
            </view>

            <!-- 底部直接容器 -->
            <view class="bottomContainer">
                <!-- 快速寄件 && 邀请下单 -->
                <view class="funcItemsContainer rowStartAlignCenter">
                    <!-- 快速寄件 -->
                    <view class="radiusItem leftRadiusItem" @tap="onQuickSend">
                        <image class="background" src="/static/pages/images/blueBackground.png" mode="scaleToFill"></image>
                        <text class="radiusItemHead">快速寄件</text>
                        <text class="radiusItemDesc">一次可寄多个收件</text>
                    </view>
                    <!-- 邀请下单 -->
                    <view class="radiusItem rightRadiusItem" @tap="onInvitePlaceOrder">
                        <image class="background" src="/static/pages/images/yellowBackground.png" mode="scaleToFill"></image>
                        <text class="radiusItemHead">邀请下单</text>
                    </view>
                </view>

                <!-- 滚动广告位 -->
                <view class="funcItemsContainer" indicator-color="rgba(255, 255, 255, 0.4)" v-if="swiper.length > 0" indicator-active-color="#ffffff">
                    <swiper class="swiper" @change="bannerChanged" indicator-dots :autoplay="autoplay" circular>
                        <swiper-item v-for="(item, index) in swiper" :key="index">
                            <view :data-item="item" @tap="jumpToAdDetail">
                                <image class="bannerImage" :src="item.adInfo[0].imageUrl" mode="scaleToFill" />
                            </view>
                        </swiper-item>
                    </swiper>
                </view>

                <!-- 公告 -->
                <view class="funcItemsContainer rowStartAlignCenter noticeContainer" v-if="showNoticeMes">
                    <!-- 图标 + 公告信息 -->
                    <view class="rowStartAlignCenter" @tap="onCheckNotificeMessage">
                        <image class="noticeImage" src="/static/pages/images/publicNoticeIcon.png"></image>
                        <view class="noticeMessageContainer">
                            <text class="noticeMessage">{{ noticeMes[0].title }}</text>
                        </view>
                    </view>
                    <!-- 关闭图标 -->
                    <view class="closeItem" @tap="onCloseNoticeMessage" :data-item="noticeMes[0]">
                        <image class="closeImage" src="/static/pages/images/boldClose.png"></image>
                    </view>
                </view>

                <!-- 进阶工具 -->
                <view class="funcItemsContainer">
                    <func-item-group title="进阶工具" :items="advancedToolsList" @onTapItem="onAdvanceItemTap"></func-item-group>
                </view>

                <!-- 其他功能 -->
                <view class="funcItemsContainer">
                    <func-item-group title="其他功能" :items="otherToolsList" @onTapItem="onOtherFuncItemTap"></func-item-group>
                </view>
            </view>
        </view>

        <!-- 授权弹窗 -->
        <van-popup
            :show="authVisible"
            custom-class="popup"
            position="bottom"
            @touchmove.native.stop.prevent="touchmove"
            @close="onCloseAuthPopup"
            @click-overlay="onCloseAuthPopup"
        >
            <view class="PrinterTotol">
                <view class="closePopup" @tap="onCloseAuthPopup">x</view>
                <view class="authText">欢迎使用中通快递管家</view>
                <button class="authWxLogin" open-type="getUserInfo" @getuserinfo="getUserInfo" lang="zh_CN">
                    <image src="/static/images/wxIco.png" class="wxIco"></image>
                    <view>微信授权</view>
                </button>
            </view>
        </van-popup>

        <!-- 功能引导 -->
        <van-popup :show="guideVisible" custom-class="popup" position="center">
            <view class="guideVisible">
                <image src="/static/images/guide_index.png"></image>
                <view class="prompt">提供查询协议账单、导出账单功能</view>
                <view>
                    <button class="submitBtn" @tap="onHideGuide">我知道了</button>
                </view>
            </view>
        </van-popup>
		<van-popup :show="guideStopVisible" custom-class="popup" position="center">
		    <view class="guideVisible">
		        <image src="/static/images/stop-step.png" class="stop-image"></image>
		        <view class="prompt">停发查询功能全新上线</view>
		        <view>
		            <button class="submitBtn" @tap="onHideStopGuide">我知道了</button>
		        </view>
		    </view>
		</van-popup>
    </block>
</template>

<script>
import funcItemGroup from '../components/funcItemGroup/index';
import vanPopup from '../../components/popup/index';
import { isNumber, getQueryVariable } from '../../utils/util';
import {
    login,
    setBuriedPoint,
    wxGetUserInfo,
    miniappLogin,
    wxLogin,
    queryNotice,
    recordNotice,
    queryProtocolInfo,
    getStaffInfoByCode,
    getCustomerUserInfo,
    addShareAccount,
    miniVerifyAgentIsExist,
    searchShevles,
    queryBanners,
    cloudPrintScan,
    getToken,
    queryListAdInfo,
    reportAdEvent,
    grayApi,
	getPropertiesFromApollo
} from '../../utils/service';
import { BleUtil } from '../../service/blePrinter';
import { tryGoToNewBill } from '../../utils/newBill';
const app = getApp();
const bleUtil = new BleUtil();
export default {
    components: {
        funcItemGroup,
        vanPopup
    },
    data() {
        return {
			guideStopVisible: false,
            printer: {
                flag: '',
                mac: '',
                linked: false
            },

            // 打印机信息
            printerMac: String,

            // 打印机Mac地址
            swiper: [],

            // 广告信息容器
            advancedToolsList: [
                {
                    image: '/static/pages/images/custom/myProblem.png',
                    url: '/pagesPackage/my-problem/index',
                    guideUrl: '/pages/guide/my-promble/index',
                    title: '我的问题件',
                    oldKey: 'olduser-problem',
                    eventId: 'home_my_promble'
                },
                {
                    image: '/static/pages/images/custom/sendBack.png',
                    url: '/pagesPackage/sendBack/index',
                    guideUrl: '/pages/guide/express-return/index',
                    title: '一键退回',
                    oldKey: 'olduser-back',
                    eventId: 'home_express_return'
                },
                {
                    image: '/static/pages/images/custom/fixReceive.png',
                    url: '/pagesPackage/fixReceive/index',
                    guideUrl: '/pages/guide/change-info/index',
                    title: '改收件信息',
                    oldKey: 'olduser-info',
                    eventId: 'home_change_info'
                },
                {
                    image: '/static/pages/images/custom/billManagement.png',
                    url: '/pagesPackage/bill-management/bill-management',
                    guideUrl: '/pages/guide/bill-management/index',
                    title: '账单管理',
                    oldKey: 'olduser-bill',
                    eventId: 'home_bill_management'
                }
            ],

            // 进阶工具
            otherToolsList: [
                {
                    image: '/static/pages/images/protocolCourier_b.png',
                    url: '/pagesPackage/shopOrder/shopOrder',
                    title: '快件跟踪',
                    eventId: 'home_logistic_view'
                },
                {
                    image: '/static/pages/images/protocolStaff.png',
                    url: '/pagesPackage/staffList/staffList',
                    title: '协议快递员',
                    eventId: 'home_protocolcourier'
                },
                {
                    image: '/static/pages/images/custom/checkOrder.png',
                    url: '/pagesPackage/phoneSearch/index',
                    title: '查快递',
                    eventId: 'home_inquiry_express'
                },
                {
                    image: '/static/pages/images/custom/orderTemplate.png',
                    url: '/pagesPackage/sheetTemplate/sheetTemplate',
                    title: '面单模板',
                    eventId: 'home_template'
                },
				{
				    image: '/static/pages/images/custom/stopAddress.png',
				    url: '/pagesPackage/stopAddress/stopAddress',
				    title: '停发查询',
				    eventId: 'stop_Address'
				}
            ],

            // 其他功能
            noticeMes: [],

            // 公告信息
            showNoticeMes: false,

            // 是否显示公告信息（与noticeMes同时决定是否渲染，控制用户点击关闭）
            guideVisible: false,

            // 新功能指导页面是否显示
            authVisible: false,

            // 是否显示微信授权弹框
            autoplay: true,

            //banner 是否自动切换
            newBillDate: {
                startDate: '2021-12-10',
                // 活动开始时间，需要前一天
                endDate: '2021-12-21' // 活动结束时间，需要后一天
            },

            options: '',

            state: {
                userLastPrinter: {
                    flag: 0,
                    deviceLabel: ''
                },

                connectedPrinter: false
            },
			wxUser: null,
			skinFlag: ''
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
		this.wxUser = uni.getStorageSync('shareUserInfo')
        this.onLoadClone3389(options);
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
		this.wxUser = uni.getStorageSync('shareUserInfo')
        this.onShowClone3389();
		this.getProperties()
    },
	onShareAppMessage:function(){
		
	},
    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {
        this.setData({
            autoplay: false
        });
    },
    methods: {
		getProperties() {
			getPropertiesFromApollo({
				apolloKey: 'xcxgateway.skinFlag'
			}).then(res => {
				if (res.status) {
					this.skinFlag = res.result
				}
			})
		},
		bindTemplate() {
			uni.navigateTo({
			    url: '/pagesPackage/sheetTemplate/sheetTemplate?from=print'
			});
		},
        /**
         * 生命周期函数--监听页面加载
         */
        onLoadClone3389: function (options) {
            // 状态共享。 加载上次使用的打印机信息
            const userLastPrinter = uni.getStorageSync('userLastPrinter');
            console.log('userLastPrinter: ', userLastPrinter);

            if (app.globalData.store) {
                app.globalData.store.dispatch('setState', {
                    userLastPrinter: uni.getStorageSync('userLastPrinter')
                });
            }
			this.state = {
			    userLastPrinter: userLastPrinter,
			    connectedPrinter: app.globalData.store.getters.connectedPrinter || false
			}
            const hiddenGuideIndex = uni.getStorageSync('hiddenGuideIndex'); // 如果没值，说明是第一次弹出，需要显示
			const hiddenStopGuideIndex = uni.getStorageSync('hiddenStopGuideIndex'); // 如果没值，说明是第一次弹出，需要显示
            if (!hiddenGuideIndex || hiddenGuideIndex === false) {
                this.setData({
                    guideVisible: true
                });
            } else {
				if (!hiddenStopGuideIndex || hiddenStopGuideIndex === false) {
				    this.setData({
				        guideStopVisible: true
				    });
				}
			}
			// 从其它页面传递来的参数
            if (JSON.stringify(options) !== '{}') {
                this.setData({
                    options: options
                });
            } // 如果没有手机号或者用户信息，需要获取用户微信信息以及登录

            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                wxGetUserInfo();
                wxLogin()
                    .then((res) => miniappLogin(res))
                    .then((res) => {
                        this.init(options);
                    })
                    .catch((error) => {
                        uni.showModal({
                            title: '提示',
                            content: '登录失败，请重试',
                            showCancel: false,
                            cancelColor: '#333333',
                            confirmColor: '#3B95FA',
                            success: (res) => {}
                        });
                    });
            } else {
                this.init(options);
            } // 获取banner图

            this.queryBanners();
        },

        /**
         * 生命周期函数--监听页面显示
         */
        onShowClone3389: function () {
			this.state = {
				printTemplate: app.globalData.store.getters.printTemplate,
			    userLastPrinter: app.globalData.store.getters.userLastPrinter,
			    connectedPrinter: app.globalData.store.getters.connectedPrinter || false
			}
            this.setData({
                autoplay: true,
                printerMac: app.globalData.store.getters.userLastPrinter
                    ? app.globalData.store.getters.userLastPrinter.flag == 0
                        ? `(${app.globalData.store.getters.userLastPrinter.deviceId.replace(/:/g, '').substr(-4)})`
                        : ''
                    : ''
            }); // 获取公告消息

            if (app.globalData.store.getters.mobile || app.globalData.store.getters.userInfo) {
                this.getNotice();
            } // 获取banner图

            this.queryBanners();

            if (app.globalData.tabbarIndex != 0) {
                app.mtj.trackEvent('tabbar_home');
            }

            app.globalData.tabbarIndex = 0;
        },

        /**
         * 快递单号查询假搜索框被点击
         */
        onCodeSearch: function () {
            app.mtj.trackEvent('home_logistics_query'); // 进入快递单号查询页面

            uni.navigateTo({
                url: '/pagesPackage/queryOrderNum/queryOrderNum'
            });
        },

        /**
         * 扫一扫
         */
        onCodeScan: function () {
            app.mtj.trackEvent('home_scan');

            if (!this.handleUserAuth()) {
                return;
            }

            uni.scanCode({
                fail: (err) => {
                    console.log('err: ', err);
                },
                success: (res) => {
                    if (res.errMsg != 'scanCode:ok') {
                        return;
                    }

                    let url = res.path || res.result;
                    let scene = getQueryVariable(url, 'scene');
                    if (url.indexOf('staffCode') != -1) {
                        getApp().globalData.isScan = true;
                        this.jumpByStaffCode(getQueryVariable(url, 'staffCode'));
                    } else if (url.indexOf('expressmanCode') != -1) {
                        // 扫描协议快递员
                        getApp().globalData.isScan = true; // 通过快递员账号获取该快递员的账号状态

                        this.jumpByStaffCode(getQueryVariable(url, 'expressmanCode'));
                    } else if (scene) {
                        // 扫（寄件码）的二维码
                        // 扫描共享面单账号和协议快递员的二维码
                        this.handleOptionsScene(scene);
                    } else if (this.validateCloudPrinterUrl(url)) {
                        // 扫描云打印机的二维码
                        this.addCloudPrint(res);
                    } else if (url && isNumber(url)) {
                        // 扫描运单条形码，跳转到物流详情页面
                        uni.navigateTo({
                            url: '/pagesPackage/queryOrderNum/queryOrderNum?billCode=' + url
                        });
                    } else {
                        uni.showModal({
                            title: '提示',
                            content: `无法识别扫描内容`,
                            cancelText: '取消',
                            confirmText: '查看介绍',
                            cancelColor: '#333333',
                            confirmColor: '#3B95FA',
                            success: function (res) {
                                if (res.confirm) {
                                    uni.navigateTo({
                                        url: '/pages/index/page/scanPrompt/scanPrompt'
                                    });
                                } else if (res.cancel) {
                                }
                            }
                        });
                    }
                }
            });
        },

        // 判断二维码是否是云打印机
        validateCloudPrinterUrl(url) {
            if (url.indexOf('tag') == -1) {
                return false;
            }

            if (url.indexOf('ID') == -1) {
                if (url.indexOf('pid') == -1 || url.indexOf('qrcode') == -1) {
                    return false;
                }
            }

            return true;
        },

        /**
         * 添加云打印机
         *
         * @param {String} res
         * 扫描到的云打印机信息字符串
         * eg: 'http://eprint.test.zto.cn/qrcode.html?ID=BD861438042192138&tag=vivo'
         */
        addCloudPrint: function (res) {
            const qrcodeId = getQueryVariable(res.result, 'qrcode') || null;
            const deviceLabel = getQueryVariable(res.result, 'tag');
            const flag = qrcodeId ? 2 : 1;
            const deviceId = qrcodeId ? getQueryVariable(res.result, 'pid') : getQueryVariable(res.result, 'ID');
            const that = this; // 添加打印设备
            // 获取云打印机唯一标识符、别称等信息
            cloudPrintScan({
                deviceLabel: deviceLabel,
                deviceId: deviceId,
                pFlag: flag,
                qrcodeId: qrcodeId
            })
                .then((res) => {
                    if (res.status) {
                        uni.showToast({
                            title: '云打印机添加成功',
                            icon: 'none',
                            mask: true
                        });
                        that.bindPrinter();
                    } else {
                        uni.showToast({
                            title: '云打印机添加失败',
                            icon: 'error'
                        });
                    }
                })
                .catch((err) => {
                    console.warn('扫描添加云打印机失败', err);
                });
        },

        /**
         * 打印机管理被点击
         */
        bindPrinter: function () {
            app.mtj.trackEvent('printer_management'); // 进入打印机管理页面

            uni.navigateTo({
                url: '/pagesPackage/center/page/printerManagement/printerManagement'
            });
        },

        /**
         * 蓝牙打印机设备连接
         */
        onConnectDevice: function () {
            app.mtj.trackEvent('home_to_connect');

            if (!this.handleUserAuth()) {
                return;
            } // 待连接设备

            let printer = app.globalData.store.getters.userLastPrinter; // 没有待连接设备

            if (!printer) {
                return;
            } // 如果是云打印机，只是进行当前连接打印机与上次使用打印机进行同步，这样打印机状态就变成已连接的云打印机了

            if (printer.flag !== 0) {
                app.globalData.store.dispatch('setState', {
                    userLastPrinter: printer,
                    connectedPrinter: printer
                });
				this.state = {
				    userLastPrinter: app.globalData.store.getters.userLastPrinter,
				    connectedPrinter: app.globalData.store.getters.connectedPrinter
				}
                uni.setStorageSync('userLastPrinter', printer);
                return;
            } // 当前连接设备

            const currentPrinter = app.globalData.store.getters.connectedPrinter; // 已连接，不需要连接

            if (printer && currentPrinter && printer.deviceId == currentPrinter.deviceId) {
                return;
            } // 生成连接蓝牙需要的参数

            printer['characteristic'] = {
                indicate: null,
                notify: null,
                read: null,
                write: null
            };
            printer['serviceId'] = null;
            bleUtil
                .checkBluetoothAdapterAvailable()
                .then((res) => bleUtil.createBLEConnection(printer))
                .then((res) => {
                    // 发送连接上的打印机信息到服务端
                    this.saveDeviceDeploy(printer); // 取消对蓝牙连接状态的监听

                    uni.offBLEConnectionStateChange(); // 监听蓝牙连接状态

                    uni.onBLEConnectionStateChange((res) => {
                        console.log('蓝牙连接状态变化', res);

                        if (!res.connected) {
                            app.globalData.store.dispatch('setState', {
                                connectedPrinter: null
                            });
                        }
                    });
                })
                .catch((err) => {
                    let errMsg = (err && err.errMsg) || '';
                    let errCode = (err && err.errCode) || '';

                    if (errCode === 10001 || (errMsg && errMsg.indexOf('10001') >= 0)) {
                        uni.showModal({
                            showCancel: false,
                            title: '连接失败',
                            content: '手机蓝牙未开启,请前往开启',
                            confirmColor: '#3B95FA'
                        });
                    } else {
                        uni.showModal({
                            showCancel: false,
                            title: '连接失败',
                            content: '请检查蓝牙打印设备 ‘是否开启’ 或 ‘是否在通信范围内’ 或 ‘是否有可用的服务’...',
                            cancelColor: '#333333',
                            confirmColor: '#3B95FA'
                        });
                    }

                    console.warn('连接蓝牙失败');
                });
        },

        /** 保存打印机信息
         *
         * @param {Object} printer 待保存的打印机信息
         */
        saveDeviceDeploy: function (printer) {
            const params = {
                deviceId: printer.deviceId,
                deviceLabel: printer.deviceLabel || printer.name,
                pFlag: 0
            };
            cloudPrintScan(params)
                .then((res) => {
                    console.log(res);

                    if (res.status) {
                        this.getPrinterList();
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((e) => {
                    console.warn(e);
                });
        },

        /**
         * Banner图改变
         */
        bannerChanged: function (e) {
            let item = this.swiper[e.detail.current];
            this.reportAdEvent(item, 'exposure');
        },

        /**
         * Banner图被点击
         */
        jumpToAdDetail: function (e) {
            console.log(e);
            app.mtj.trackEvent('home_banner_click');
            let item = e.currentTarget.dataset.item;

            if (item.actionType === 1) {
                //跳转网页
                let url = item.adInfo[0].url;
                uni.navigateTo({
                    url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(url)}`
                });
            } else if (item.actionType === 2) {
                //跳转小程序
                uni.navigateToMiniProgram({
                    appId: item.adInfo[0].appId || '',
                    path: item.adInfo[0].url || '',
                    extraData: item.adInfo[0].extraData || null,

                    success(res) {
                        // 打开成功
                    }
                });
            } else if (item.adInfo[0].title === '快递管家年度账单') {
                // 如果未登录，提示登录
                if (!this.handleUserAuth()) {
                    return;
                }

                tryGoToNewBill(true);
            }

            this.reportAdEvent(item, 'click');
        },

        /**
         * 快速寄件
         */
        onQuickSend: function () {
            app.mtj.trackEvent('home_quick_send');
			app.globalData.zcatTrack('快速寄件')
			// this.$zcat.trackEvent('点击', '首页', '快速寄件')
			// #ifdef MP-WEIXIN
			if (uni.canIUse('reportEvent')) {
				console.log('index_go_send')
				wx.reportEvent("index_go_send", {
				
				})
			}
			// #endif
			
            uni.navigateTo({
                url: '/pagesPackage/newOrder/newOrder'
            });
        },

        /**
         * 邀请下单
         */
        onInvitePlaceOrder: function () {
			app.globalData.zcatTrack('邀请下单')
            app.mtj.trackEvent('home_invite_orders');
            uni.navigateTo({
                url: '/pagesPackage/invitationPlaceOrder/index'
            });
        },

        /**
         * 公告消息被点击
         */
        onCheckNotificeMessage: function () {
            let that = this; // 跳转到服务动态

            uni.navigateTo({
                url: '/pages/index/page/serverStatus/serverStatus',
                success: (e) => {}
            });
        },

        /**
         * 关闭公告信息
         */
        onCloseNoticeMessage: function (e) {
            this.setData({
                showNoticeMes: false
            });
            console.log(e.currentTarget.dataset.item);
            recordNotice({
                noticeId: e.currentTarget.dataset.item.id
            })
                .then((res) => {})
                .catch((err) => {});
        },

        /** 进阶工具 == 功能按钮被点击
         *
         * @param {int} index 功能按钮所在顺序
         */
        onAdvanceItemTap: function (e) {
            if (!this.handleUserAuth()) {
                return;
            }

            const index = e.detail.index;
            const todo = this.advancedToolsList[index];
            const { url, guideUrl, oldKey, eventId } = todo;
			app.mtj.trackEvent(eventId);
            if (!url) {
                return;
            } // 如果没有显示过功能指引需要先显示功能指引

            const olduser = uni.getStorageSync(oldKey);

            if (olduser) {
                uni.navigateTo({
                    url: url
                });
            } else {
                uni.navigateTo({
                    url: guideUrl
                });
            }
        },

        /** 其它功能 == 功能按钮被点击
         *
         * @param {int} index 功能按钮所在顺序
         */
        onOtherFuncItemTap: function (e) {
            const index = e.detail.index;
            const todo = this.otherToolsList[index];
            const { url, eventId } = todo;
            if (eventId !== "stop_Address") {
            	app.mtj.trackEvent(eventId);
            }
            uni.navigateTo({
                url: url
            });
        },
		onHideStopGuide() {
            uni.setStorageSync('hiddenStopGuideIndex', true);
            this.setData({
                guideStopVisible: false
            });
        },
        /**
         * 隐藏新功能指导弹层
         */
        onHideGuide() {
            uni.setStorageSync('hiddenGuideIndex', true);
            this.setData({
                guideVisible: false
            });
			const hiddenStopGuideIndex = uni.getStorageSync('hiddenStopGuideIndex'); // 如果没值，说明是第一次弹出，需要显示
			if (!hiddenStopGuideIndex || hiddenStopGuideIndex === false) {
				this.setData({
				    guideStopVisible: true
				});
			}
        },

        /**
         * 关闭授权弹窗
         */
        onCloseAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        /**
         * 初始化数据
         */
        init(options) {
            if (JSON.stringify(options) === '{}' && this.options) {
                options = this.options;
            }

            // if (!this.handleUserAuth()) {
            //     return;
            // } // 初始化页面，尝试唤起年度账单
			console.log('options:', options)
            tryGoToNewBill();
            getApp().globalData.isScan = false;
			console.log('options.q:', options.q)
			console.log('app.globalData.query.q:', app.globalData.query.q)
            if (options.q || app.globalData.query.q) {
                // 普通二维码
                const staffCode = getQueryVariable(decodeURIComponent(options.q || app.globalData.query.q), 'staffCode');
				console.log('staffCode:', staffCode)
				if (staffCode) {
					this.jumpByStaffCode(staffCode);
				}
            } else if (options.staffCode || app.globalData.query.staffCode) {
                // 中通助手跳转
                this.jumpByStaffCode(options.staffCode || app.globalData.query.staffCode);
            } else if (options.shevlesCode || app.globalData.query.shevlesCode || options.scene) {
                // 分享下单跳转
                if (options.scene) {
                    let scene = options.scene;
                    this.handleOptionsScene(scene);
                } else {
                    this.jumpByShevlesCode(options.shevlesCode || app.globalData.query.shevlesCode);
                }
            } else if (options.auditingDetail || app.globalData.query.auditingDetail) {
                // 协议审核跳转（模板消息跳转）
                uni.navigateTo({
                    url: `/pages/auditingDetail/auditingDetail?staffCode=${encodeURIComponent(options.auditingDetail || app.globalData.query.auditingDetail)}`
                });
            } else if (options.billCode) {
                // 分享的运单跳转
				uni.navigateTo({
				    url: '/pages/queryOrderNum/queryOrderNum?billCode=' + options.billCode
				});
                // uni.navigateTo({
                //     url: '/pages/orderWay/index?billCode=' + options.billCode + '&token=' + getToken()
                // });
            } // 获取公告消息

            this.getNotice();
        },

        /** 微信授权获取用户信息后的处理
         *
         * @param {Object} e
         */
        getUserInfo: function (e) {
            let that = this;

            if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
                console.log('用户拒绝授权');
                return;
            }

            login().then(() => {
                that.onShowClone3389({});
                that.onLoadClone3389({}, {}); // 事件埋点

                let params = {
                    eventId: '00002'
                };
                setBuriedPoint(params);
            });
            this.onCloseAuthPopup();
        },

        /**
         * 判断用户授权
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
                        wxLogin()
                            .then((res) => miniappLogin(res))
                            .then(async (res) => {
                                // debugger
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
                                            }
                                        }
                                    });
                                    return false;
                                } // debugger
                                // 初始化页面，尝试唤起年度账单

                                tryGoToNewBill();
                                return true;
                            });
                    }
                });
                console.log('fase-----');
                return false;
            }

            return true;
        },

        jumpByStaffCode(staffCode) {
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
                        app.globalData.query = {};
                        uni.navigateTo({
                            url: '/pagesPackage/newOrder/newOrder'
                        });
                    } else {
                        app.globalData.query = {};
                        uni.navigateTo({
                            url: '/pagesPackage/staffList/staffList'
                        });
                    }
                } else {
                    // 预处理任务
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
                    app.globalData.query = {}; // 跳转到“申请协议关系”页面

                    uni.navigateTo({
                        url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${staffCode}`
                    });
                }
            });
        },

        // 处理options数据中的scene
        handleOptionsScene: function (scene) {
            let newScene = decodeURIComponent(scene).split(';');
            let obj = {};
			let that = this
            let handleType = {
                // 扫（寄件码）的二维码
                sendcode: () => {
                    // 跳转到下单页面 扫描到的url中的id对应的值作为参数
                    uni.navigateTo({
                        url: `/pagesPackage/orderToBus/orderToBus?sendingCodeId=${obj.id}`
                    });
                },
                // 扫共享面单账号处理
                sheetsharecode: () => {
                    if (!this.handleUserAuth()) {
                        return;
                    } // 添加共享电子面单账号
					if (!this.wxUser) {
							uni.showModal({
							    title: '温馨提示',
							    content: `您还没有授权获取微信名称和头像`,
								showCancel: false,
							    confirmText: '去授权',
							    confirmColor: '#3B95FA',
							    success: (res) => {
							        if (res.confirm) {
							            uni.getUserProfile({
							            	desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
							            	success: (resUser) => {
							            		console.log(resUser)
							            		that.wxUser = resUser.userInfo
							            		uni.setStorageSync('shareUserInfo', resUser.userInfo)
												addShareAccount({
												    shareSheetUseDto: JSON.stringify({
												        sheetCode: obj.id,
												        useUserId: app.globalData.store.getters.userId.toString(),
												        useNickName: that.wxUser.nickName,
												        usePhotoUrl: that.wxUser.avatarUrl
												    })
												}).then((resStatus) => {
												    if (resStatus.status) {
												        uni.showToast({
												            title: '分享面单绑定成功！',
												            icon: 'none',
												            mask: true
												        });
												    } else {
												        uni.showToast({
												            title: resStatus.message,
												            icon: 'none',
												            mask: true
												        });
												    }
												});
							            	},
							            	fail: (resUser) => {
												uni.showToast({
												    title: '分享面单绑定失败！',
												    icon: 'none',
												    mask: true
												});
							            		console.log(resUser)
							            	}
							            })
							        }
							    }
							});
					} else {
						addShareAccount({
						    shareSheetUseDto: JSON.stringify({
						        qrCodeId: obj.id,
						        useUserId: app.globalData.store.getters.userId.toString(),
						        useNickName: that.wxUser.nickName,
						        usePhotoUrl: that.wxUser.avatarUrl
						    })
						}).then((res) => {
						    if (res.status) {
						        uni.showToast({
						            title: '分享面单绑定成功！',
						            icon: 'none',
						            mask: true
						        });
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
                // 代理管理分享处理
                2: () => {
                    if (!this.handleUserAuth()) {
                        return;
                    }

                    miniVerifyAgentIsExist({
                        agentRequest: JSON.stringify({
                            code: obj.code,
                            type: 2
                        })
                    }).then((res) => {
                        if (res.status) {
                            // res.result.status 0: 终止合作， 1: 合作中
                            if (res.result.status === 2) {
                                let QRInfo = JSON.stringify({
                                    code: obj.code,
                                    type: 2,
                                    supplierInfoVo: res.result.supplierInfoVo
                                });
                                uni.navigateTo({
                                    url: `/pagesPackage/agentModel/invitationAgent/invitationAgent?QRInfo=${QRInfo}`
                                });
                            } else {
                                const supplierItem = JSON.stringify(res.result);
                                uni.navigateTo({
                                    url: `/pagesPackage/agentModel/supplierDetail/supplierDetail?supplierItem=${supplierItem}`
                                });
                            }
                        } else {
                            uni.showToast({
                                title: res.message,
                                icon: 'none',
                                mask: true
                            });
                        }
                    });
                }
            };
            if (newScene.length === 1) {
                this.jumpByShevlesCode(scene);
                return;
            } // ":"格式的字符串数组处理，“:”左边作为key、右边作为value，赋值给obj

            for (let i = 0; i < newScene.length; i++) {
                let arr = newScene[i].split(':');
                obj[arr[0]] = arr[1];
            }

            handleType[obj.type]();
        },

        /** 通过邀请下单页面分享进入该页面处理
         *
         * @param {String} shevlesCode 邀请人唯一标识符
         */
        jumpByShevlesCode(shevlesCode) {
            searchShevles({
                shevlesCode: shevlesCode
            }).then((res) => {
                if (!res.status) {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                    return;
                }

                if (res.result.order) {
                    uni.navigateTo({
                        url: `/pagesPackage/wechatSalesmen/pages/orderSuccess/orderSuccess?orderLines=${encodeURIComponent(
                            JSON.stringify(res.result.orderLines)
                        )}&order=${encodeURIComponent(JSON.stringify(res.result.order))}&shevles=${encodeURIComponent(JSON.stringify(res.result.shevles))}`
                    });
                    return;
                }

                app.globalData.putPreloadData('share', Promise.resolve(res));
                app.globalData.query = {};
                uni.navigateTo({
                    url: `/pagesPackage/wechatSalesmen/pages/viewShare/viewShare?shevlesCode=${shevlesCode}`
                });
            });
        },

        /**
         * 获取公告信息
         */
        getNotice() {
            queryNotice({
                isValid: 1,
                isEffective: 1,
                type: 2
            })
                .then((res) => {
                    console.log('获取公告信息成功', res);

                    if (res.status) {
                        this.setData({
                            noticeMes: res.list,
                            showNoticeMes: res.list.length > 0 ? true : false
                        });
                    }
                })
                .catch((err) => {
                    console.error(err);
                });
        },

        getMobile() {
            if (app.globalData.store) {
                return app.globalData.store.getters.mobile || '';
            }

            return '';
        },

        /**
         * 广告批量获取接口
         */
        queryBanners() {
            console.log('getApp()----', getApp(), app);
            queryListAdInfo({
                adInfoKeyList: [
                    {
                        mediaCode: 'zto_kdgjmini',
                        adSpaceCode: 'kdgjmini_index_banner_1'
                    },
                    {
                        mediaCode: 'zto_kdgjmini',
                        adSpaceCode: 'kdgjmini_index_banner_2'
                    },
                    {
                        mediaCode: 'zto_kdgjmini',
                        adSpaceCode: 'kdgjmini_index_banner_3'
                    }
                ],
                context: {
                    mobile: this.getMobile()
                }
            })
                .then((res) => {
                    console.log('广告列表-------', res); // 模拟数据
                    // res = {
                    //   result: [
                    //     {
                    //         "actionType": 0,
                    //         "adType": 1,
                    //         "adId": "160276",
                    //         "adSpaceCode": "kdgj_index_banner_1",
                    //         "adSize": "433x123",
                    //         "adInfo": [
                    //             {
                    //                 "envVersion": null,
                    //                 "extraData": null,
                    //                 "imageUrl": "https://fscdn.zto.com/fs21/M02/63/B9/CgRRhWGe5lmAPYjPAAD4ALn7Uqc329.jpg",
                    //                 "appId": null,
                    //                 "title": "快递管家年度账单",
                    //                 "url": null
                    //             }
                    //         ],
                    //         "mediaCode": "zto_kdgj"
                    //     },
                    //     {
                    //         "actionType": 1,
                    //         "adType": 1,
                    //         "adId": "160275",
                    //         "adSpaceCode": "kdgj_index_banner_2",
                    //         "adSize": "433x123",
                    //         "adInfo": [
                    //             {
                    //                 "envVersion": null,
                    //                 "extraData": null,
                    //                 "imageUrl": "https://fscdn.zto.com/fs21/M00/63/A3/CgRRhWGe5hSAbx_rAADjKZNHqHQ834.jpg",
                    //                 "appId": null,
                    //                 "title": "商家开具发票",
                    //                 "url": "https://yundadan.zto.com/settings/invoiceManager"
                    //             }
                    //         ],
                    //         "mediaCode": "zto_kdgj"
                    //     },
                    //     {
                    //         "actionType": 1,
                    //         "adType": 1,
                    //         "adId": "160128",
                    //         "adSpaceCode": "kdgj_index_banner_3",
                    //         "adSize": "433x123",
                    //         "adInfo": [
                    //             {
                    //                 "envVersion": null,
                    //                 "extraData": null,
                    //                 "imageUrl": "https://fscdn.zto.com/fs8/M02/C2/40/wKhBEGDukwCAf6mDAAE8ILjhafQ748.jpg",
                    //                 "appId": null,
                    //                 "title": "商家免单充值",
                    //                 "url": "https://yundadan.zto.com/settings/sheet"
                    //             }
                    //         ],
                    //         "mediaCode": "zto_kdgj"
                    //     }
                    //   ]
                    // }

                    this.setData({
                        swiper: res.result
                    });

                    if (res.result && res.result.length > 0) {
                        let item = res.result[0];
                        this.reportAdEvent(item, 'exposure');
                    }
                })
                .catch((err) => {
                    console.log('广告banner列表', err);
                });
        },

        /**
         * 广告行为事件上报
         */
        reportAdEvent(item, eventType) {
            reportAdEvent({
                mediaCode: item.mediaCode || '',
                adSpaceCode: item.adSpaceCode || '',
                adId: item.adId || '',
                eventType: eventType || '',
                context: {
                    mobile: getApp().globalData.store.getters.mobile || ''
                }
            })
                .then((res) => {})
                .catch((err) => {});
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
.wrapper {
    width: 100%;
}
.fliter-gray {
filter: grayscale(100%);
filter: gray;
}
.flexCenter {
    display: flex;
    justify-content: center;
    align-items: center;
}

.rowStartAlignCenter {
    display: flex;
    justify-content: flex-start;
    align-items: center;
}
.rowStartAlignCenter text {
	font-size: 28rpx;
}
.rowBetweenAlignCenter {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.rowEndAlignCenter {
    display: flex;
    justify-content: flex-end;
    align-items: center;
}

.queryOrderNum {
    width: 100%;
    background-color: #fff;
    padding-top: 16rpx;
}

.expressCodeSearchInput {
    flex-grow: 1;
}

.radiusContainer {
    height: 64rpx;
    border-radius: 40rpx;
    flex-grow: 1;
    color: #abb2c2;
    background-color: #f3f4f9;
    margin: 0rpx 20rpx;
    padding: 0rpx 16rpx 0rpx 28rpx;
}

.tipText {
    font-size: 28rpx;
    margin-left: 20rpx;
}

.searchImage {
    width: 32rpx;
    height: 32rpx;
}

.scanImage {
    width: 64rpx;
    height: 64rpx;
}

.paddingAll20 {
    padding: 20rpx 20rpx;
}

.leftRightRaidus-16 {
    border-bottom-left-radius: 16rpx;
    border-bottom-right-radius: 16rpx;
}

.bluetoothContainer {
    background-color: #fff;
    color: #0169ff;
    font-size: 28rpx;
    padding: 34rpx 20rpx;
}

.bluetoothInfoContainer {
    position: relative;
    width: 490rpx;
    height: 56rpx;
}

.bluetoothInfoName {
    z-index: 1;
    width: 290rpx;
    overflow: hidden; /* 隐藏 */
    white-space: nowrap; /* 不换行 */
    text-overflow: ellipsis; /* 最后以...结尾 */
}

.statusUnConnected {
    color: white;
}

.bottomContainer {
    background-color: #f5f5f5;
}

.noticeContainer {
    background-color: #fff;
    color: #4a4a4a;
    font-size: 24rpx;
    padding: 16rpx 20rpx;
}

.deviceManager {
    padding: 11rpx 0rpx;
}

.deviceManager text {
    font-size: 28rpx;
    color: #4a4a4a;
}

.arrowIcon {
    margin-left: 8rpx;
    width: 12rpx;
    height: 24rpx;
}

.funcItemsContainer {
    margin-top: 20rpx;
    margin-left: 20rpx;
    margin-right: 20rpx;
    border-radius: 8rpx;
}

.radiusItem {
    color: #fff;
    box-sizing: border-box;
    height: 172rpx;

    padding-left: 20rpx;
    padding-top: 36rpx;

    display: flex;
    flex-direction: column;
    align-items: flex-start;

    position: relative;
}

.leftRadiusItem {
    flex-grow: 2;
    border-radius: 10rpx;
}

.background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.radiusItemHead,
.radiusItemDesc {
    z-index: 1;
}

.rightRadiusItem {
    flex-grow: 1;
    margin-left: 10rpx;
    border-radius: 8rpx;
}

.radiusItemHead {
    font-size: 32rpx;
    font-weight: bold;
}

.radiusItemDesc {
    font-size: 24rpx;
}

.swiper {
    height: 198rpx;
    width: 100%;
}

.bannerImage {
    height: 198rpx;
    width: 100%;
    border-radius: 8rpx;
}

.noticeImage {
    width: 32rpx;
    height: 32rpx;
}

.noticeMessageContainer {
    margin-left: 20rpx;

    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    width: 580rpx;

    color: #4a4a4a;
}

.closeItem {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20rpx 20rpx;
}

.closeImage {
    width: 20rpx;
    height: 20rpx;
}

.popup {
    background: rgba(0, 0, 0, 0) !important;
}

.guideVisible {
    width: 100%;
    position: relative;
    padding-top: 80rpx;
    text-align: center;
    overflow: hidden;
}
.stop-image {
	height: 400rpx !important;
}
.guideVisible image {
    width: 710rpx;
    height: 262rpx;
}

.guideVisible .prompt {
    font-size: 30rpx;
    color: #fff;
    width: 100%;
    text-align: center;
    margin: 24rpx 0;
}

.submitBtn {
    width: 220rpx;
    height: 66rpx;
    font-size: 30rpx;
    line-height: 66rpx;
    background: transparent;
    border-radius: 34rpx;
    border: 2rpx solid #fff;
    color: #fff;
}

.PrinterTotol {
    width: 100%;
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
    margin: 50rpx auto;
}

.wxIco {
    width: 45rpx;
    height: 45rpx;
    margin-right: 20rpx;
}
</style>
