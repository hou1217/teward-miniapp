<template>
    <view class="hasTotal" :class="[lists.length > 0 ? 'hasTotal' : '', print && printAll >= 1 ? 'container' : '']">
        <view class="noLoginBox" v-if="isLogin">
            <image src="/static/images/login_bck_ico.png" class="loginBckIco"></image>
            <view class="loginText">请登录后查看订单详情</view>
            <button class="btn240" type="primary" @tap="handleUserAuth">登录</button>
        </view>
        <view class="listCount" v-if="total > 0">共{{ total }}单</view>
        <view class="info" v-for="(item, index) in lists" :key="index">
            <view :class="'send_box ' + (!print ? 'print_send_box' : '')">
                <view class="icon-box1" v-if="print" :data-ind="index" @tap.stop.prevent="onSelect(item, index)">
                    <icon class="icon" type="circle" size="18" v-if="!checked[index]"></icon>
                    <icon class="icon" type="success" size="18" color="#0f92f4" v-if="checked[index]"></icon>
                </view>

                <!-- 待打印 -->
                <view v-if="print" class="order_time">{{ item.orderdate }}</view>
                <!-- 已打印 -->
                <view v-else class="order_time">打印：{{ item.printDate }} ({{ item.printCount }} 次)</view>

                <view class="send_name" v-if="item.senderNickName">
                    <text>来自：</text>
                    <image :src="item.sendHeadPic" class="nickNamePic"></image>
                    <text>{{ item.senderNickName }}</text>
                </view>
                <view class="plateFormID">{{ item.plateFormID }}</view>
                <!-- <view class='send_name' wx:else>寄：{{item.sendMan}}</view> -->
            </view>

            <view class="content-box" :data-ind="index" @tap.stop.prevent="onDetail">
                <image class="rec_img" src="/static/pages/images/shou.png"></image>
                <view>
                    <view class="express_billcode" v-if="item.billCode" :data-value="item.billCode" @tap.stop.prevent="copyValue(item.billCode)">
                        <text class="text">{{ item.expressName }}</text>
                        <text>{{ item.billCode }}</text>
                        <text class="copy-img"></text>
                        <text class="cont_title" style="font-size: 22rpx">复制</text>
                    </view>
                    <view class="rec_name">
                        <text class="text">{{ !item.recMan ? '' : item.recMan }}</text>
                        <text>{{ !item.recMobile ? (!item.recPhone ? '' : item.recPhone) : item.recMobile }}</text>
                    </view>
                    <view class="rec_addr">
                        <view>{{ item.recProvince }}-{{ item.receivCity }}-{{ item.receivCounty }}</view>
                        <view>{{ item.receivAddress }}</view>
                    </view>
                </view>
                <!-- 已打印 -->
                <block v-if="!print">
                    <view class="status-box">
                        <view class="status" v-if="item.blProb === 1">问题件</view>
                        <view class="status1" v-if="item.billStatus === 1 && item.orderStatus === 2">待发货</view>
                        <view class="status2" v-if="item.billStatus === 1 && item.orderStatus === 3">待揽收</view>
                        <view class="status2" v-if="item.billStatus === 2">运输中</view>
                        <view class="status2" v-if="item.billStatus === 3">已签收</view>
                    </view>
                </block>
            </view>

            <view class="orderItemBottom">
                <view
                    v-if="print || (!print && !(item.plateFormID === 'miniapp' && item.platStatus === '0'))"
                    class="rec_more"
                    :data-ind="index"
                    :data-submit="item.platStatus === '0' || item.platStatus === '1' || item.platStatus === '88'"
                    @tap.stop.prevent="onMore"
                >
                    <image src="/static/images/more_point.png"></image>
                </view>
                <view class="orderItemOperation">
                    <button
                        class="orderOperationBtn"
                        v-if="print && item.platStatus !== '0' && item.platStatus != '1' && item.agentStatus !== 1 && item.agentStatus !== 3 && item.agentStatus !== 10"
                        :data-ind="index"
                        @tap="submitCourierPrint"
                    >
                        提交给快递员
                    </button>
                    <!-- 待打印 -->
                    <view v-if="print && item.platStatus === '0'" class="rec_expressor">已提交给快递员</view>
                    <view v-if="print && (item.agentStatus === 1 || item.agentStatus === 3)" class="rec_expressor">已提交给供货商</view>
                    <view v-if="print && item.agentStatus === 10" class="rec_expressor">{{ '已被:' + item.proxyName + '撤回' }}</view>
                    <button
                        v-if="print && item.platStatus !== '0' && item.agentStatus !== 1 && item.agentStatus !== 3 && item.agentStatus !== 10"
                        class="orderOperationBtn"
                        :data-ind="index"
                        @tap="handlePrintOrder"
                    >
                        直接打印
                    </button>
                    <button v-if="!print && item.billCode" class="shareButton" open-type="share" :data-text="item.billCode">分享</button>
                    <view class="look_express" v-if="!print" :data-ind="index" @tap.stop.prevent="onExpress">查看物流</view>
                </view>
            </view>
        </view>
        <view v-if="lists.length !== 0">
            <view class="loadOver" v-if="loadOver">数据已加载完全</view>
            <view class="loadOver" v-if="!loadOver">上拉加载更多...</view>
        </view>

        <view class="btn-bottom" v-if="print && printAll >= 1">
            <view class="all_box">
                <view class="all" @tap="onSelectAll">
                    <view class="icon-box2">
                        <icon class="icon_all" type="circle" size="18" v-if="lists.length == 0 || printAll != lists.length - status"></icon>
                        <icon class="icon_all" type="success" size="18" color="#0f92f4" v-else></icon>
                    </view>
                    <text>全选</text>
                </view>

                <view class="noAll">
                    <text class="isAll" v-if="printAll !== 0">({{ printAll }})</text>
                </view>
            </view>

            <view class="hobby">
                <view @tap="openHobby" class="hobbyBox">
                    <text>打印设置</text>
                    <image class="image" src="/static/pages/images/arrow-top.png"></image>
                </view>
                <!-- <view class="hobbyGuide hobbyBox" bindtap='openHobby' hidden="{{hobbyMaskShow}}">
        <text>打印设置</text>
        <image class='image' src='../../images/arrow-top.png'></image>
      </view> -->
                <!-- <view class="hobbyGuideCon" hidden="{{hobbyMaskShow}}">
        <image src="../../images/hobby-guide.png"></image>
        <text class="hobbyGuideConPrompt">如果你没有打印机，点击偏好设置，可以设置将订单提交给已建立协议关系的快递员打印哦~</text>
        <view class='iKnow' bindtap='closeHobbyGuide'>知道了</view>
        <view class="arrow"></view>
      </view> -->
            </view>

            <view v-if="showSubmitCourier === '1'">
                <button class="btn240" type="default" v-if="!printAll">提交给快递员</button>
                <button class="btn240" type="primary" v-if="printAll" @tap="submitCourierPrint">提交给快递员</button>
            </view>

            <view v-if="showSubmitCourier === '0'">
                <button class="btn240" type="default" v-if="!printAll">直接打印</button>
                <button class="btn240" type="primary" v-if="printAll" @tap="handlePrintOrder">直接打印</button>
            </view>

            <view v-if="showSubmitCourier === '3'">
                <button class="btn240" type="default" v-if="!printAll">提交给供货商</button>
                <button class="btn240" type="primary" v-if="printAll" @tap="handleSupplierPrintOrder">提交给供货商</button>
            </view>
            <!-- <view class="btnBottomMask" hidden="{{hobbyMaskShow}}"></view> -->
        </view>

        <!-- <view class="bodyMask" hidden="{{hobbyMaskShow}}" wx:if="{{print}}"></view> -->

        <!-- 快递员弹窗 -->
        <van-popup :show="courierVisible" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeCourier" @click-overlay="closeCourier">
            <view class="PrinterTotol">
                <text :data-item="item" @tap.stop.prevent="onSelectedCourierlist" v-for="(item, index) in courierlist" :key="index">{{ item.staffName }}</text>
            </view>
            <view class="PrinterTotol">
                <text @tap.stop.prevent="closeCourier">取消</text>
            </view>
        </van-popup>

        <!-- 偏好设置弹窗 -->
        <van-popup :show="hobbyVisible" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeHobby" @click-overlay="closeHobby">
            <view class="PrinterTotol">
                <text @tap="directPrint">直接打印</text>
                <text @tap="submitToCourier">提交给快递员</text>
                <text @tap="submitSupplierHobbySet">提交给供货商</text>
            </view>
            <view class="PrinterTotol">
                <text @tap.stop.prevent="closeHobby">取消</text>
            </view>
        </van-popup>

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

        <!-- 提交给供货商 -->
        <van-popup
            :show="supplierVisible"
            custom-class="popup"
            position="bottom"
            @touchmove.native.stop.prevent="touchmove"
            @close="closeSupplierPopup"
            @click-overlay="closeSupplierPopup"
        >
            <view class="printConfig">
                <view class="title">
                    <text>供货商设置</text>
                    <i-icon type="close" color="#999" :size="46" class="close" @tap.native.stop.prevent="closeSupplierPopup" />
                </view>
                <view class="configlist" @tap="selectSupplier">
                    <text>供货商</text>
                    <view class="printValue">
                        <text :class="supplierItem.userName || supplierItem.wxNickname ? 'courierColor' : ''">
                            {{ !supplierItem ? '请选择供货商' : (supplierItem.userName || supplierItem.wxNickname || '') + ' ' + supplierItem.companyName }}
                        </text>
                        <i-icon type="enter" :size="40" color="#999" style="display: flex" />
                    </view>
                </view>
                <view class="submit-btn" data-str="courier" @tap="submitSupplierConfig">确定</view>
            </view>
        </van-popup>
    </view>
</template>

<script>
import iIcon from '@/components/icon/index';
import vanPopup from '../../../components/popup/index';
const utils = require('../../../utils/util');

import {
    selectPayOrderList,
    GetProtocolDetailsByUser,
    zztOrderNumberBat,
    deleteOrder,
    setUserHobby,
    wxGetUserInfo,
    setBuriedPoint,
    miniappLogin,
    login,
    sumbitProxyOrder,
    getStaffInfoByCode,
    getCustomerUserInfo,
    wxLogin
} from '../../../utils/service';
import { BleUtil } from '../../../service/blePrinter';
import regeneratorRuntime from '../../../libs/regenerator';
import printOrder from '../../../service/print';
const helpUrl =
    'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247484000&idx=1&sn=4c72132a8c72c65d10f180b0ed4f74a0&chksm=ebe5dadcdc9253ca8a9ebe00901aceb95000bca051a1ceda2262f77c4af1eb5e6dd5c17e0bdf&token=607191495&lang=zh_CN#rd';
const app = getApp();
export default {
    components: {
        iIcon,
        vanPopup
    },
    data() {
        return {
            empty: 'https://fscdn.zto.com/fs1/M03/F8/64/wKhBFV3TgvWAfBTQAAA_DHcZ_gU690.png',
            printImg: '/static/pages/images/print.png',
            time: '/static/pages/images/time.png',
            circle: '/static/pages/components/images/info_circle.png',
            isTime: false,
            isPrint: false,
            lists: [],

            //  未打印列表与已打印待发货列表
            status: 0,

            value: '',
            currentPage: 1,

            //当前页
            currentTotal: -1,

            //已展示信息数
            total: 0,

            // 列表的总数
            pageSize: 10,

            //每页显示信息数
            beforeDate: '',

            //查询起始时间
            afterDate: '',

            //查询结束时间
            shopName: '',

            //选择查询的店铺
            shopId: 0,

            //选择查询的店铺ID
            shopList: [],

            shopIdList: [],
            orderIds: [],

            //选中的要打印订单id
            loadOver: false,

            //判断数据是否加载完全
            length: 0,

            // 已打印中待发货个数
            printAll: 0,

            checked: [],

            // 存储被选中的项true:选中，false:没选中
            isSelect: false,

            //  点击“选择”时，只有本次执行完才能进行下次点击操作
            cancel_show: true,

            current_id: -1,
            express_print: false,
            submit_express: false,
            loadOver: false,
            orderList: true,
            hobbyVisible: false,

            // 偏好设置弹窗开关
            courierlist: [],

            // 快递员列表
            courierVisible: false,

            // 快递员选择的弹窗开关
            authVisible: false,

            isDirectSubmitCourier: false,
            courierIndex: null,
            supplierVisible: false,

            // 供货商弹窗状态控制
            proxyStatus: '',

            // 关联信息
            orderFromOptions: [
                {
                    value: 'TaoBao',
                    label: '淘宝'
                },
                {
                    value: 'Jd',
                    label: '京东'
                },
                {
                    value: 'Pdd',
                    label: '拼多多'
                },
                {
                    value: 'Vdian',
                    label: '微店'
                },
                {
                    value: 'YouZan',
                    label: '有赞'
                },
                {
                    value: 'JuanPi',
                    label: '卷皮'
                },
                {
                    value: 'BeiBei',
                    label: '贝贝网'
                },
                {
                    value: 'MoGuJie',
                    label: '蘑菇街'
                },
                {
                    value: 'MeiLiShuo',
                    label: '美丽说'
                },
                {
                    value: 'Zhe800',
                    label: '折800'
                },
                {
                    value: 'YouLiang',
                    label: '有量'
                },
                {
                    value: 'Yhd',
                    label: '一号店'
                },
                {
                    value: 'Gome',
                    label: '国美在线'
                },
                {
                    value: 'KuaiShou',
                    label: '快手'
                },
                {
                    value: 'DangDang',
                    label: '当当网'
                },
                {
                    value: 'LocalOffline',
                    label: '线下'
                }
            ],

            id: ''
        };
    },
    mixins: [printOrder],
    props: {
        print: {
            type: Boolean,
            default: true //  true: 待打印；false: 已打印
        },
        hobbyMaskShow: {
            type: Boolean,
            default: false // 偏好设置遮罩层开关
        },
        showSubmitCourier: {
            type: String,
            default: '0'
        },
        list: {
            type: Array,
            default: () => []
        },
        repeat: {
            type: Boolean,
            default: false
        },
        isLogin: {
            type: Boolean,
            default: true
        },
        supplierItem: {
            type: Object,
            default: null
        },
        searchValue: {
            type: String,
            default: ''
        }
    },
    methods: {
        onItemMaskTap() {
            uni.showModal({
                title: '提示',
                content: '订单已被锁，在电脑端解锁后方可操作',
                showCancel: false,
                confirmColor: '#3B95FA'
            });
        },

        // 订单来源
        formatOrder: function (e) {
            let orderFrom = '';

            if (!e) {
                return '';
            }

            this.orderFromOptions.forEach((item) => {
                if (item.value === e) {
                    orderFrom = item.label + '订单';
                }
            });
            return orderFrom;
        },

        // 判断登录授权
        handleUserAuth: function () {
            if (!app.globalData.store.getters.userInfo || !app.globalData.store.getters.mobile) {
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
                    this.$emit('refreshLogin');
                });
                this.closeAuthPopup();
                let params = {
                    eventId: '00002'
                };
                setBuriedPoint(params);
            });
        },

        // 关闭供货商弹窗
        closeSupplierPopup: function () {
            this.setData({
                supplierVisible: false
            });
        },

        // 关闭授权弹窗
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        // 关闭偏好指引
        closeHobbyGuide: function () {
            this.setData({
                hobbyMaskShow: true
            });
            uni.setStorage({
                key: 'hobby',
                data: true
            });
        },

        // 打开快递员选择
        openCourier: function () {
            this.setData({
                courierVisible: true
            });
        },

        // 关闭快递员选择
        closeCourier: function () {
            this.setData({
                courierVisible: false
            });
        },

        //MEIYU
        // 确认提交给供货商
        submitSupplierConfig: async function () {
            if (!this.supplierItem) {
                uni.showToast({
                    title: '请选择供货商',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            this.closeSupplierPopup();
            let checkedOrder = [];
            let successCount = 0;
            let failCount = 0;
            let agentOrderCount = 0;
            let courierOrderCount = 0;
            let that = this;
            this.checked.map((item, index) => {
                if (item) {
                    if (this.lists[index].agentStatus === 1 || this.lists[index].agentStatus === 3) {
                        agentOrderCount++;
                    } else {
                        checkedOrder.push(this.lists[index]);
                    }

                    if (this.lists[index].platStatus === '0') {
                        courierOrderCount++;
                    }
                }
            });
            console.log(checkedOrder);

            if (courierOrderCount > 0) {
                //提交给快递员的订单不能提交给供货商
                uni.showModal({
                    title: '提示',
                    content: '选择的订单已提交给快递员，不可提交给供货商',
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
                return;
            }

            if (this.printAll === agentOrderCount) {
                //提交给供货商的订单不能提交给供货商
                uni.showModal({
                    title: '提示',
                    content: '您的订单已提交给供货商，不可再次提交',
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
                return;
            }

            const bb = checkedOrder.map(async (item, index) => {
                if (item) {
                    await sumbitProxyOrder({
                        submitOrderRequest: JSON.stringify({
                            id: item.id,
                            relationId: this.supplierItem.id
                        })
                    }).then((res) => {
                        if (res.status) {
                            console.log(res);
                            successCount += 1;
                        } else {
                            failCount += 1;
                        }
                    });
                }
            });
            await Promise.all(bb);
            this.closeSupplierPopup();
            this.dataInitialization();
            this.selectNoPrintOrderList(); //提交成功落地页

            const url = `/pages/submitResult/index?navigationTitle=提交给供货商&title=订单已提交到供货商&successNum=${successCount}&failNum=${failCount + agentOrderCount}`;
            uni.navigateTo({
                url: agentOrderCount > 0 ? url + '&errorMessage=已提交给供货商的订单不可再次提交给供货商' : url
            });
        },

        // 提交给供货商
        handleSupplierPrintOrder: function () {
            this.setData({
                supplierVisible: true
            });
        },

        // 选择供货商
        selectSupplier: function () {
            uni.navigateTo({
                url: `/pagesPackage/agentModel/mySupplier/mySupplier`
            });
        },

        // 提交给快递员打印
        submitCourierPrint: function (e) {
            app.mtj.trackEvent('submit_to_courier');
            const index = parseInt(e.currentTarget.dataset.ind);

            if (index || index === 0) {
                this.setData({
                    isDirectSubmitCourier: true,
                    courierIndex: index
                });
            }

            var that = this;
            this.protocolDetailsByUserValid().then(function (res) {
                if (res) {
                    if (that.courierlist.length === 1) {
                        that.onSelectedCourierlist({
                            currentTarget: {
                                dataset: {
                                    item: that.courierlist[0]
                                }
                            }
                        });
                    } else {
                        that.openCourier();
                    }
                }
            });
        },

        // item直接打印
        handlePrintOrder: function (e) {
            app.mtj.trackEvent('print_directly');
            const index = parseInt(e.currentTarget.dataset.ind);
            const item = this.lists[index];

            if (index || index === 0) {
                // 打印
                this.printOrder(true, index);
            } else {
                // 打印
                this.printOrder(false);
            }
        },

        // 打开偏好设置弹窗（打印设置事件）
        openHobby: function () {
            app.mtj.trackEvent('print_settings');
            console.log(this.checked);
            this.setData({
                hobbyVisible: true,
                hobbyMaskShow: true
            });
        },

        /**
         * 关闭偏好设置弹框
         */
        closeHobby: function () {
            this.setData({
                hobbyVisible: false
            });
        },

        // 直接打印
        directPrint: function () {
            app.mtj.trackEvent('set_print_directly');
            var that = this;
            let params = {
                mode: '0',
                preferenceValue: '0'
            };
            setUserHobby({
                request: JSON.stringify(params)
            }).then(function (res) {
                that.setData({
                    showSubmitCourier: '0'
                });
                that.closeHobby();
            });
        },

        // 偏好设置提交给供货商
        submitSupplierHobbySet: function () {
            app.mtj.trackEvent('set_submit_supplier');
            var that = this;
            let params = {
                mode: '0',
                preferenceValue: '3'
            };
            setUserHobby({
                request: JSON.stringify(params)
            }).then(function (res) {
                that.setData({
                    showSubmitCourier: '3'
                });
                that.closeHobby();
            });
        },

        // 批量提交给快递员
        onBatSubmit: async function (arr, agentOrderCount) {
            if (arr.length > 20) {
                uni.showModal({
                    title: '提示',
                    content: '一次最多可批量提交20单',
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
            }

            const res = await zztOrderNumberBat({
                orders: JSON.stringify({
                    orderNumbersVO: arr
                })
            });

            if (res.status) {
                let errMessage = '订单提交成功' + res.result.successCount + '条，失败' + res.result.failCount + '条';
                let params = {
                    title: '提示',
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                };

                if (Number(res.result.failCount) > 0) {
                    if (res.result.failList[0].message.indexOf('面单余额已用完') === -1) {
                        errMessage += '\n原因:' + res.result.failList[0].message;
                    } else {
                        errMessage = res.result.failList[0].message;
                        params.cancelText = '拨打电话';
                        params.cancelColor = '#333333';
                        params.showCancel = true;

                        params.success = (modalRes) => {
                            if (modalRes.confirm) {
                                //
                            } else if (modalRes.cancel) {
                                uni.makePhoneCall({
                                    phoneNumber: res.result.failList[0].staffMobile
                                });
                            }
                        };
                    }

                    params.content = errMessage;
                    uni.showModal(params);
                } else {
                    //提交成功落地页
                    const url = `/pages/submitResult/index?navigationTitle=提交结果&title=订单已提交到快递员&successNum=${res.result.successCount}&failNum=${
                        parseInt(res.result.failCount) + agentOrderCount
                    }`;
                    uni.navigateTo({
                        url: agentOrderCount > 0 ? url + '&errorMessage=已提交给供货商的订单不可提再交给快递员' : url
                    });
                }

                this.setData({
                    isDirectSubmitCourier: false,
                    courierIndex: null
                }); // 刷新页面
                // this.triggerEvent('refresh', '')

                this.onPullDownRefreshEvent();
            } else {
                if (res.message.indexOf('未实名') > -1) {
                    uni.showModal({
                        title: '温馨提示',
                        content: `您的实名信息已失效，请重新
填写实名信息`,
                        cancelText: '取消',
                        confirmText: '去实名',
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA',
                        success: function (res) {
                            if (res.confirm) {
                                app.globalData.putPreloadData(
                                    'apply',
                                    Promise.all([
                                        getStaffInfoByCode({
                                            request: JSON.stringify({
                                                staffCode: arr[0].empCode
                                            })
                                        }),
                                        getCustomerUserInfo()
                                    ])
                                );
                                app.globalData.query = {};
                                uni.navigateTo({
                                    url: `/pages/applyAgreement/applyAgreement?staffCode=${arr[0].empCode}&from=realName`
                                });
                            } else if (res.cancel) {
                            }
                        }
                    });
                    return;
                }

                uni.showModal({
                    title: '提示',
                    content: res.message,
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
            }
        },

        // 选择快递员
        onSelectedCourierlist: function (e) {
            this.closeCourier();

            try {
                const arr = [];
                var agentOrderCount = 0; // 已提交给供货商的订单数量

                const courierConfig = e.currentTarget.dataset.item;

                if (this.isDirectSubmitCourier) {
                    arr.push({
                        orderNumber: this.lists[this.courierIndex].tid,
                        payType: courierConfig.payWay.toString(),
                        empCode: courierConfig.staffCode,
                        staffName: courierConfig.staffName,
                        status: '0'
                    });
                } else {
                    this.checked.map((item, index) => {
                        if (item) {
                            if (this.lists[index].agentStatus === 1 || this.lists[index].agentStatus === 3) {
                                agentOrderCount++;
                            } else if (this.lists[index].platStatus !== '0' && this.lists[index].platStatus !== '1') {
                                arr.push({
                                    orderNumber: this.lists[index].tid,
                                    payType: courierConfig.payWay.toString(),
                                    empCode: courierConfig.staffCode,
                                    staffName: courierConfig.staffName,
                                    status: '0'
                                });
                            }
                        }
                    });
                }

                if (this.printAll === arr.length || this.isDirectSubmitCourier) {
                    this.onBatSubmit(arr, agentOrderCount);
                } else {
                    if (this.printAll === agentOrderCount) {
                        uni.showModal({
                            title: '提示',
                            content: '您的订单已提交给供货商，不可提交给快递员',
                            showCancel: false,
                            cancelColor: '#333333',
                            confirmColor: '#3B95FA'
                        });
                        return;
                    }

                    uni.showModal({
                        title: '提示',
                        content: arr.length == 0 ? '选择的订单已经提交给业务员' : '部分订单已提交给快递员，仅将未操作的订单提交给快递员',
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA',
                        success: async (resp) => {
                            if (resp.confirm && arr.length != 0) {
                                this.onBatSubmit(arr, agentOrderCount);
                            } else if (resp.cancel) {
                                // console.log('用户点击取消')
                            }
                        }
                    });
                }
            } catch (e) {
                console.warn('提交给快递员', e);
            }
        },

        // 协议快递员的状态判断
        protocolDetailsByUserValid: async function () {
            var that = this;
            const res = await GetProtocolDetailsByUser({
                isSimplified: false,
                isBill: false
            });

            if (res.status) {
                if (res.result.length === 0) {
                    uni.showModal({
                        title: '提示',
                        content: '你还没有与快递员建立协议关系，无法进行【提交给快递员】设置。如何与快递员建立协议关系？',
                        confirmText: '操作指南',
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA',

                        success(res) {
                            if (res.confirm) {
                                that.closeHobby();
                                uni.navigateTo({
                                    url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
                                });
                            } else if (res.cancel) {
                                that.closeHobby();
                            }
                        }
                    });
                    return false;
                }

                if (res.result.length >= 1) {
                    if (res.result[0].status === 0) {
                        uni.showModal({
                            title: '提示',
                            content: '你发起与快递员协议申请正处于审核状态，无法进行【提交给快递员】设置。是否去提醒快递员审核？',
                            confirmText: '去提醒',
                            cancelColor: '#333333',
                            confirmColor: '#3B95FA',

                            success(res) {
                                if (res.confirm) {
                                    that.closeHobby();
                                    uni.navigateTo({
                                        url: '../staffList/staffList'
                                    });
                                } else if (res.cancel) {
                                    that.closeHobby();
                                }
                            }
                        });
                        return false;
                    } else if (res.result[0].status === 2 || res.result[0].status === 3) {
                        uni.showModal({
                            title: '提示',
                            content: '你发起与快递员协议申请审核未通过/已终止合作，无法进行【提交给快递员】设置。是否去去查看申请详情？',
                            confirmText: '去查看',
                            cancelColor: '#333333',
                            confirmColor: '#3B95FA',

                            success(res) {
                                if (res.confirm) {
                                    that.closeHobby();
                                    uni.navigateTo({
                                        url: '../staffList/staffList'
                                    });
                                } else if (res.cancel) {
                                    that.closeHobby();
                                }
                            }
                        });
                        return false;
                    }

                    const courierlist = [];
                    res.result.map((item, index) => {
                        if (item.status === 1) {
                            courierlist.push(item);
                        }
                    });
                    this.setData({
                        courierlist: courierlist
                    });
                    return true;
                }
            }
        },

        // 提交给快递员
        submitToCourier: function () {
            app.mtj.trackEvent('set_submit_courier');
            var that = this;

            try {
                this.protocolDetailsByUserValid().then(function (data) {
                    if (data) {
                        let params = {
                            mode: '0',
                            preferenceValue: '1'
                        };
                        setUserHobby({
                            request: JSON.stringify(params)
                        }).then(function (res) {
                            that.setData({
                                showSubmitCourier: '1'
                            });
                            that.closeHobby();
                        });
                    }
                });
            } catch (e) {
                console.warn('获取快递员列表', e);
            }
        },

        // 更多
        onMore: function (e) {
            app.mtj.trackEvent('printing_more');
            console.log('更多操作', e);
            const val = e.currentTarget.dataset;
            const list = this.lists[val.ind];
            this.$emit('more', {
                detail: {
                    ind: val.ind,
                    submit: val.submit,
                    eface: list.billCode ? true : false,
                    repeat: this.repeat,
                    list: list
                }
            });
        },

        //获取打印发货订单列表
        selectNoPrintOrderList: async function () {
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                return;
            } // 判断数据是否加载完全

            if (this.currentTotal >= this.total) {
                return;
            }

            const that = this;
            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            const param = {
                userId: 1,
                shopId: this.shopId,
                queryParam: this.value,
                startTime: this.beforeDate,
                endTime: this.afterDate,
                pageNumber: this.currentPage,
                pageSize: 10,
                orderStatus: this.print ? 2 : null,
                printStatus: this.print ? 1 : 3,
                // 待打印 1；已打印 3
                agentType: this.proxyStatus
            };
            console.log('查询参数param：', param);
			console.log(this.print);
			console.log(this.printAll);
            try {
                const res = await selectPayOrderList(param);

                if (res.status) {
                    let array = res.result.billMiniDtoList;
                    const shopIds = this.shopIdList;
                    let len = this.length;
                    array.forEach((item, i) => {
                        array[i].plateFormID = that.formatOrder(array[i].plateFormID);
                        const j = shopIds.indexOf(item.shopId);
                        item.isTouchMove = false;

                        if (j >= 0) {
                            item.shopName = this.shopList[j];
                        }

                        if (item.billStatus === 1 && item.orderStatus !== 3) {
                            len = ++len;
                        } else {
                            len = len;
                        }
                    });
                    that.setData({
                        length: len,
                        currentTotal: this.currentTotal === -1 ? 0 : this.currentTotal
                    });
                    that.setData({
                        total: res.total,
                        lists: this.lists.concat(array),
                        currentTotal: this.currentTotal + array.length,
                        loadOver: this.currentTotal + array.length >= res.total ? true : false
                    });
                    this.$emit('empty', {
                        detail: res.total === 0 ? false : true
                    });
                    uni.hideLoading();
                    uni.stopPullDownRefresh();
                    return;
                }

                uni.hideLoading();
                uni.stopPullDownRefresh();
                uni.showModal({
                    title: '提示',
                    content: res.message,
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA',
                    success: (r) => {
                        if (res.message === '存在无发件人订单，请先设置默认寄件人！') {
                            if (r.confirm) {
                                uni.navigateTo({
                                    url: '../../pages/sendAddressBook/sendAddressBook'
                                });
                            }
                        }
                    }
                });
            } catch (e) {
                uni.hideLoading();
                uni.stopPullDownRefresh();
                console.warn('获取待发货订单列表失败：', e);
            }
        },

        // 时间范围查询
        timeRangeEvent: function (e) {
            const value = e.detail;
            console.log(value);
            this.setData({
                beforeDate: value.beforeDate,
                afterDate: value.afterDate,
                shopId: value.shopId,
                shopName: value.shopName,
                proxyStatus: value.proxyStatus
            });

            if (!value.search) {
                this.dataInitialization();
                this.selectNoPrintOrderList();
            }
        },

        // 取消订单
        deleteEvent: async function (ids) {
            const that = this;

            try {
                let res = await deleteOrder({
                    orderIds: JSON.stringify(ids)
                });

                if (res.status) {
                    uni.showToast({
                        title: '删除成功!',
                        icon: 'none',
                        mask: true
                    });
                    that.dataInitialization();
                    setTimeout(() => {
                        that.selectNoPrintOrderList();
                    }, 1100);
                    return;
                }

                uni.showToast({
                    title: res.message,
                    icon: 'none',
                    mask: true
                });
            } catch (e) {
                console.warn('删除失败：', e);
            }
        },

        //页面相关事件处理函数--监听用户下拉动作
        onPullDownRefreshEvent: function () {
            this.dataInitialization();
            this.selectNoPrintOrderList();
        },

        // 页面上拉触底事件的处理函数
        onReachBottomEvent: function () {
            this.setData({
                currentPage: this.currentPage + 1
            });
            this.selectNoPrintOrderList();
        },

        // 查看详情
        onDetail: function (e) {
            this.$emit('detail', {
                detail: {
                    list: this.lists[e.currentTarget.dataset.ind]
                }
            });
        },

        // 选择一项
        onSelect: function (item, index) {
            // const index = parseInt(e.currentTarget.dataset.ind);
            const _data = this;
            const count = _data.checked[index] ? _data.printAll - 1 : _data.printAll + 1;
			this.checked[index] = _data.checked[index] ? false : true;
            this.setData({
                printAll: count
            });
        },

        // 全选
        onSelectAll: function () {
            app.mtj.trackEvent('print_select_all');
            console.log('isSelect', this.isSelect);

            if (this.isSelect) {
                return;
            }

            this.setData({
                isSelect: true
            });
            const _data = this;
            const array = _data.lists;
            let bool = 0;

            _data.checked.some((item, i) => {
                if (item) {
                    bool++;
                }
            });

            let idList = [];
            let checkedList = [];
            let isCheck = bool === array.length ? false : true;
            array.map((item, i) => {
                if (!_data.checked[i]) {
                    idList[i] = item.id;
                } else {
                    idList[i] = '';
                }

                checkedList[i] = isCheck;
            });
            this.setData({
                isSelect: false,
                ['id']: idList,
                ['checked']: checkedList,
                printAll: bool === array.length ? 0 : array.length
            });
        },

        // 查看物流
        onExpress: function (e) {
            const index = parseInt(e.currentTarget.dataset.ind);
            const list = this.lists[index];
            const info = {
                tid: list.tid,
                shopId: list.shopId,
                billCode: list.billCode,
                expressNo: list.expressNo,
                expressName: list.expressName
            };
            this.$emit('express', {
                detail: {
                    info: info
                }
            });
        },

        //数据初始化
        dataInitialization: function () {
            this.setData({
                length: 0,
                lists: [],
                currentPage: 1,
                total: 0,
                currentTotal: -1,
                checked: [],
                printAll: 0
            });
        },

        // 阻止滑动
        catchtouchmove: function () {
            return;
        },

        copyValue(value) {
			utils.copyValue(value)
            console.log('占位：函数 copyValue 未声明');
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    },
    watch: {
        showSubmitCourier: {
            handler: function (newValue, oldValue) {
                this.setData({
                    showSubmitCourier: newValue
                });
            },

            immediate: true
        },

        list: {
            handler: function (newValue, oldValue) {
                this.setData({
                    list: newValue
                });
            },

            immediate: true,
            deep: true
        },

        repeat: {
            handler: function (newValue, oldValue) {
                this.setData({
                    repeat: newValue
                });
            },

            immediate: true
        },

        isLogin: {
            handler: function (newValue, oldValue) {
                this.setData({
                    isLogin: newValue
                });
            },

            immediate: true
        },

        supplierItem: {
            handler: function (newValue, oldValue) {
                this.setData({
                    supplierItem: newValue
                });
            },

            immediate: true,
            deep: true
        },

        searchValue: {
            handler: function (newValue, oldValue) {
                this.setData({
                    value: newValue
                });
            },

            immediate: true
        }
    }
};
</script>
<style scoped>
	.hasTotal {
		padding-top: 90rpx !important;
	}
.container {
    padding: 0rpx 0 100rpx 0;
}

.listCount {
    font-size: 28rpx;
    color: #333;
    padding: 10rpx 30rpx;
}

.info {
    position: relative;
    padding-left: 30rpx;
    background-color: #fff;
    box-sizing: border-box;
    margin-top: 10rpx;
    border-top: 1px solid #e6e6e6;
    border-bottom: 1px solid #e6e6e6;
}

.send_box,
.print_send_box {
    position: relative;
    width: 100%;
    height: 80rpx;
    line-height: 78rpx;
    padding: 0 30rpx 0 60rpx;
    box-sizing: border-box;
    border-bottom: 1px solid #e6e6e6;
}

.print_send_box {
    padding-left: 0;
}

.icon-box1 {
    position: absolute;
    left: -30rpx;
    top: 0;
    width: 90rpx;
    height: 78rpx;
}

.icon {
    position: absolute;
    left: 30rpx;
    top: 20%;
}

.order_time {
    display: inline-block;
    color: #666;
    font-size: 26rpx;
    vertical-align: top;
}
.plateFormID {
    float: right;
    color: #222;
    font-size: 28rpx;
    text-align: right;
}
.send_name {
    float: right;
    color: #222;
    font-size: 28rpx;
    text-align: right;
    max-width: 240rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: flex;
    align-items: center;
}

.send_name image {
    width: 44rpx;
    height: 44rpx;
    border-radius: 50%;
}

.nickNamePic {
    margin-right: 10rpx;
}

.rec_img {
    position: absolute;
    top: 30%;
    left: 0;
    border-radius: 50%;
    width: 36rpx;
    height: 36rpx;
}

.shareButton {
    width: 154rpx;
    height: 50rpx;
    background: #fff;
    border: 2rpx solid #999;
    border-radius: 12rpx;
    color: #999;
    font-size: 24rpx;
    line-height: 54rpx;
    display: inline-block;
    margin-right: 10rpx;
    line-height: 50rpx;
}

.shareButton::after {
    border: none;
}

.express_billcode {
    color: #333;
    font-size: 26rpx;
    line-height: 44rpx;
    display: flex;
    align-items: center;
}

.rec_name {
    color: #333;
    font-size: 28rpx;
    line-height: 44rpx;
    display: flex;
    align-items: center;
}

.text {
    margin-right: 20rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 310rpx;
    display: inline-block;
}

.rec_addr {
    color: #666;
    font-size: 26rpx;
    line-height: 44rpx;
}

.rec_more {
    color: #666;
    font-size: 24rpx;
    width: 100rpx;
    display: inline-block;
    padding: 20rpx 0 20rpx 60rpx;
}

.rec_more image {
    width: 44rpx;
    height: 44rpx;
}

.orderItemBottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 2rpx solid #e6e6e6;
    margin-top: 20rpx;
}

.orderItemOperation {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding-right: 20rpx;
}

.orderOperationBtn {
    height: 54rpx;
    background: #fff;
    border: 2rpx solid #999;
    color: #666666;
    font-size: 24rpx;
    line-height: 54rpx;
    display: inline-block;
    margin-right: 10rpx;
}

.orderOperationBtn::after {
    border: none;
}

.rec_expressor {
    float: right;
    color: #666;
    font-size: 24rpx;
    padding: 20rpx 30rpx 20rpx 0;
}

.tab {
    position: relative;
    width: 100%;
    height: 88rpx;
    background-color: #fff;
}

.tab-title {
    display: inline-block;
    width: 50%;
    line-height: 88rpx;
    color: #999;
    font-size: 30rpx;
    text-align: center;
    box-sizing: border-box;
}

.tab-title-curr {
    color: #3b95fa;
    border-bottom: 4rpx solid #3b95fa;
    font-size: 30rpx;
    text-align: center;
    box-sizing: border-box;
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

.info-box,
._info-box {
    width: 100%;
    margin-top: 20rpx;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
    overflow: hidden;
}

.content-box {
    position: relative;
    width: 100%;
    padding: 10rpx 0 0 60rpx;
    line-height: 22px;
    box-sizing: border-box;
}

.look_express {
    width: 154rpx;
    line-height: 46rpx;
    font-size: 24rpx;
    text-align: center;
    color: #999;
    border: 2rpx solid #999;
    border-radius: 12rpx;
}

.delete,
._delete {
    width: 200rpx;
    line-height: 210rpx;
    text-align: center;
    font-size: 32rpx;
    color: #fff;
    background-color: #f95252;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    -webkit-transform: translateX(200rpx);
    transform: translateX(200rpx);
    -webkit-transition: all 0.4s;
    transition: all 0.4s;
}

.touch-move-active .info,
.touch-move-active .delete,
.touch-move-active ._delete {
    -webkit-transform: translateX(0);
    transform: translateX(0);
}

.status-box {
    position: absolute;
    top: 8rpx;
    right: 30rpx;
}

.status,
.status1,
.status2 {
    display: inline-block;
    height: 50rpx;
    line-height: 50rpx;
    font-size: 28rpx;
    text-align: center;
}

.status {
    color: #fd5454;
}

.status1 {
    color: #5fb8fa;
}

.status2 {
    color: #bebebe;
}

.replay {
    border-radius: 50rpx;
    position: absolute;
    bottom: 20rpx;
    right: 30rpx;
    width: 140rpx;
    height: 50rpx;
    line-height: 50rpx;
    text-align: center;
    border: 1px solid #e6e6e6;
    color: #333;
    font-size: 28rpx;
}

._delete {
    height: 260rpx;
    line-height: 260rpx;
}

.info1,
.info2 {
    display: inline-block;
    font-size: 26rpx;
    box-sizing: border-box;
    vertical-align: middle;
}

.info1 {
    width: 100%;
    padding-left: 48rpx;
}

.info2 {
    width: calc(100% - 120rpx);
    padding-left: 52rpx;
}

.name {
    line-height: 46rpx;
    color: #333;
    font-size: 30rpx;
}

.tid {
    font-size: 28rpx;
}

.addr {
    line-height: 45rpx;
    color: #777;
}

.time {
    line-height: 45rpx;
    color: #777;
}

.icon,
.icon_all {
    position: absolute;
    left: 30rpx;
    top: 26%;
}

.icon_all {
    top: 21%;
}

.img-box1 {
    position: absolute;
    right: 0;
    top: 50%;
    margin-top: -65rpx;
    width: 100rpx;
    height: 130rpx;
}

.icon-box2 {
    position: absolute;
    top: 0;
    left: 0;
    right: 30rpx;
    width: 150rpx;
    height: 100rpx;
    line-height: 98rpx;
}

.img-box2 {
    position: absolute;
    right: 0;
    top: 0;
    width: 100rpx;
    height: 90rpx;
}

.btn120 {
    position: absolute;
    right: 30rpx;
    bottom: 30rpx;
    width: 120rpx;
    height: 44rpx;
    line-height: 44rpx;
    text-align: center;
    font-size: 24rpx;
    padding: 0;
}

.btn-bottom {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 20;
    height: 100rpx;
    background-color: #fff;
    border-top: 1px solid #d9d9d9;
    box-sizing: border-box;
    display: flex;
    justify-content: space-around;
    align-items: center;
}

.hobby {
    font-size: 28rpx;
    margin: 0 24rpx;
    color: #333333;
    padding: 10rpx 5rpx;
    position: relative;
    z-index: 20;
}

.hobbyGuide {
    width: 100%;
    height: 100%;
    background: #fff;
    position: absolute;
    bottom: 0;
    z-index: 999;
    text-align: center;
    border-radius: 6rpx;
    line-height: 60rpx;
}

.hobbyBox {
    display: flex;
    align-items: center;
}

.image {
    width: 66rpx;
    height: 66rpx;
}

.hobbyGuideCon {
    width: 450rpx;
    height: 250rpx;
    background: #fff;
    position: absolute;
    padding: 40rpx 50rpx 10rpx;
    bottom: 100rpx;
    left: -200rpx;
    z-index: 999;
    border-radius: 6rpx;
    line-height: 60rpx;
}

.hobbyGuideCon image {
    width: 238rpx;
    height: 142rpx;
    position: absolute;
    top: -110rpx;
    left: 20rpx;
    z-index: 9;
}

.hobbyGuideCon .arrow {
    width: 200rpx;
    height: 100rpx;
    background: #fff;
    position: absolute;
    transform: rotate(45deg);
    border-radius: 10rpx;
    bottom: 36rpx;
    z-index: -1;
    left: 120rpx;
}

.hobbyGuideConPrompt {
    color: #666666;
}

.iKnow {
    text-align: right;
}

.bodyMask,
.btnBottomMask {
    position: absolute;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 10;
    left: 0;
    top: 0;
}

.btnBottomMask {
    top: -1px;
}

.print-express {
    display: inline-block;
    width: 240rpx;
    height: 100rpx;
    line-height: 90rpx;
    padding: 0 20rpx;
    border-top: 1px solid #d9d9d9;
    border-left: 1px solid #d9d9d9;
    background-color: #fff;
    vertical-align: middle;
    box-sizing: border-box;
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
    padding: 15px 0;
    text-align: center;
    font-size: 15px;
}

.PrinterTotol > text:active {
    opacity: 0.7;
}

.PrinterTotol > text:last-child {
    border-bottom: 0px;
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

.selectExpress {
    position: relative;
    width: 134rpx;
    height: 72rpx;
    display: inline-block;
    vertical-align: middle;
    padding-left: 12rpx;
    border-left: 1px solid #d9d9d9;
    box-sizing: border-box;
}

.express {
    display: inline-block;
    font-size: 28rpx;
    line-height: 70rpx;
    vertical-align: top;
}

.print-img {
    display: inline-block;
    width: 50rpx;
    height: 50rpx;
    margin-right: 12rpx;
    vertical-align: middle;
}

.print-img1 {
    position: absolute;
    top: 50%;
    right: -8rpx;
    margin-top: -8rpx;
    width: 30rpx;
    height: 16rpx;
}

.all {
    display: inline-block;
    vertical-align: middle;
}

.all_box,
._all {
    display: inline-block;
    height: 100%;
    padding-left: 80rpx;
    font-size: 28rpx;
    background-color: #fff;
    vertical-align: middle;
    box-sizing: border-box;
}

._all {
    width: calc(100% - 480rpx);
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

.noAll {
    display: inline-block;
    vertical-align: middle;
    height: 98rpx;
    line-height: 98rpx;
    margin-left: 30rpx;
    color: #999;
}

.isAll {
    color: #0f92f4;
}

.isChecked {
    color: #fff;
    border-color: #3b95fa;
    background-color: #3b95fa;
}

.mask {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 25;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
}

.btn100 {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 30;
    width: 100%;
    height: 100rpx;
    line-height: 100rpx;
    color: #fff;
    border-radius: 0;
}

/* 取消订单 */

.cancel_box {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    top: 0;
    z-index: 30;
}

.cancel_content {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 35;
    padding: 0 20rpx;
    box-sizing: border-box;
    transition: all 0.4s;
    transform: translateY(100%);
}

.cancel_content_active {
    transform: translateY(0);
}

.cancel_cont {
    width: 100%;
    margin-bottom: 20rpx;
    border-radius: 8rpx;
    background-color: #fff;
    overflow: hidden;
}

.cont_box {
    max-height: 350rpx;
}

.white,
.cont {
    width: 100%;
    height: 80rpx;
    line-height: 78rpx;
    color: #000;
    font-size: 32rpx;
    text-align: center;
}

.cont {
    border-bottom: 1px solid #e6e6e6;
}

.cont_title {
    color: #999;
}

.white {
    margin-bottom: 20rpx;
    border-radius: 8rpx;
    background-color: #fff;
}

.copy-img {
    display: inline-block;
    position: relative;
    box-sizing: border-box;
    width: 22rpx;
    height: 22rpx;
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

.printConfig {
    padding: 10rpx 20rpx;
    background: #fff;
}

.printConfig .title {
    display: flex;
    justify-content: space-between;
    font-size: 32rpx;
    color: #333;
    border-bottom: 2rpx solid #d9d9d9;
    padding: 30rpx 0;
}

.printConfig .configlist {
    display: flex;
    justify-content: space-between;
    font-size: 28rpx;
    color: #333;
    border-bottom: 2rpx solid #d9d9d9;
    padding: 30rpx 0;
    margin-bottom: 100rpx;
}

.printConfig .configlist .printValue {
    display: flex;
    justify-content: space-between;
    color: #b2b2b2;
}

.printConfig .submit-btn {
    margin-top: 30rpx;
}

.printConfig .configlist .printValue .courierColor {
    color: #3b95fa;
}

.printConfig .submit-btn {
    min-width: 200rpx;
    height: 80rpx;
    background: #3b95fa;
    border-radius: 10rpx;
    color: #fff;
    font-size: 32rpx;
    line-height: 36rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10rpx 30rpx;
}
/* 列表子项的蒙层，用于阻止功能事件 */
.item-mask {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.5);
}
</style>
