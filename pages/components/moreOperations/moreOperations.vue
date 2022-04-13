<template>
    <block>
        <!-- 更多操作 -->
        <view class="cancel_box" v-if="!cancel_show">
            <view class="mask" @tap="onClose"></view>
            <!-- 没有提交给快递员 -->
            <view :class="'cancel_content ' + (animation_cancel ? 'cancel_content_active' : '')">
                <view class="cancel_cont">
                    <view v-if="!list.billCode && list.agentStatus !== 10" class="cont" @tap.stop.prevent="handleEditExpress">编辑快递</view>
                    <view v-if="!get_face && list.agentStatus !== 1 && list.agentStatus !== 3 && list.agentStatus !== 10" class="cont" @tap.stop.prevent="onGetBillCode">
                        获取面单
                    </view>
                    <view v-if="!repeat_print && list.agentStatus !== 1 && list.agentStatus !== 3" class="cont" @tap="onDelete">删除订单</view>
                    <view v-if="(list.agentStatus === 0 || list.agentStatus === 2) && !get_face" class="cont" @tap="submitSupplier">提交给供货商</view>
                    <view v-if="list.printStatus != 3 && (list.agentStatus === 1 || list.agentStatus === 3)" class="cont" @tap="cancelProxyOrder">撤回订单</view>

                    <!-- 已打印 更多操作 -->
                    <!-- <button data-id="{{list.billCode}}" open-type="share" hidden='{{!repeat_print}}' class='cont'>分享物流</button> -->
                    <!-- <view hidden='{{!repeat_print}}' class='cont' catchtap='onShare'>分享物流</view> -->
                    <view v-if="repeat_print" class="cont" @tap.stop.prevent="onResend">再寄一单</view>
                    <view v-if="repeat_print" class="cont" @tap.stop.prevent="onRepeat">原单重打</view>
                </view>
                <view class="white" @tap="onClose">取消</view>
            </view>

            <!-- 提交给快递员 -->
            <view :class="'cancel_content ' + (animation_submit ? 'cancel_content_active' : '')" @touchmove.stop.prevent="catchtouchmove">
                <view class="cancel_cont">
                    <view class="cont cont_title">请选择协议快递员</view>
                    <scroll-view scroll-y class="cont_box">
                        <view class="cont" :data-item="item" @tap.stop.prevent="onSelected" v-for="(item, index) in staff" :key="index">{{ item.staffName }}</view>
                    </scroll-view>
                </view>
                <view class="white" @tap="onClose">取消</view>
            </view>

            <!-- 获取面单 -->
            <view :class="'cancel_content ' + (animation_get ? 'cancel_content_active' : '')">
                <view class="cancel_cont">
                    <view class="cont cont_title">请选择电子面单账户</view>
                    <scroll-view scroll-y class="cont_box">
                        <view
                            class="cont"
                            v-if="item.electronicType == 0 || (item.electronicType == 1 && item.expressCode === 'ZTO') || item.id"
                            :data-item="item"
                            @tap.stop.prevent="onGetFace"
                            v-for="(item, index) in face"
                            :key="index"
                        >
                            {{ item.electronicName }} - {{ item.electronicAccount || item.shareSheetAccount }}{{ item.id ? '(共享)' : '' }}
                        </view>
                    </scroll-view>
                </view>
                <view class="white" @tap="onClose">取消</view>
            </view>

            <!-- 打印机列表 -->
            <view :class="'cancel_content ' + (animation_printer ? 'cancel_content_active' : '')" @touchmove.stop.prevent="catchtouchmove">
                <view class="cancel_cont">
                    <view class="cont cont_title">请选择打印机</view>
                    <scroll-view scroll-y class="cont_box">
                        <view class="cont" :data-item="item" @tap.stop.prevent="onPrinterLink" v-for="(item, index) in print" :key="index">
                            {{ item.flag == 0 ? '蓝' : '云' }} {{ item.deviceLabel }}{{ item.flag == 0 ? ' (' + item.deviceMac + ')' : '' }}
                        </view>
                    </scroll-view>
                </view>
                <view class="white" @tap="onClose">取消</view>
            </view>
        </view>

        <!-- 快递员弹窗 -->
        <van-popup :show="courierVisible" customClass="popup" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeCourier" @click-overlay="closeCourier">
            <view class="PrinterTotol">
                <text :data-item="item" @tap.stop.prevent="onSelectedCourierlist" v-for="(item, index) in staff" :key="index">{{ item.staffName }}</text>
            </view>
            <view class="PrinterTotol">
                <text @tap.stop.prevent="closeCourier">取消</text>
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
    </block>
</template>

<script>
import iIcon from '@/components/icon/index';
import vanPopup from '../../../components/popup/index';
const utils = require('../../../utils/util');

import {
    deleteOrder,
    GetProtocolDetailsByUser,
    getProtocolSatffElectronicInfo,
    getProtocolSatffElectronicInfoNew,
    ZZTOrderNumber,
    getMailNo,
    getStaffInfoByCode,
    sumbitProxyOrder,
    queryShareAccount,
    cancelProxyOrder,
    getCustomerUserInfo
} from '../../../utils/service';
import regeneratorRuntime from '../../../libs/regenerator';
import { BleUtil } from '../../../service/blePrinter';
import { checkStarTemplateAndUnNormalElectornic } from '../../../utils/template_util';
const app = getApp();
export default {
    components: {
        iIcon,
        vanPopup
    },
    data() {
        return {
            circle: '/static/pages/images/info_circle.png',
            current_id: -1,

            list: {
                billCode: '',
                agentStatus: 0,
                printStatus: 0
            },

            staff: [],
            face: [],
            cancel_show: true,
            animation_cancel: false,
            animation_submit: false,
            animation_printer: false,
            animation_get: false,
            repeat_print: false,
            express_print: false,
            submit_express: false,
            get_face: true,
            canShow: true,
            print_select_eface: false,

            // 打印时选择电子面单账户
            courierVisible: false,

            // 供货商弹窗状态控制
            supplierVisible: false,

            print: ''
        };
    },
    props: {
        supplierItem: {
            type: Object,
            default: null
        }
    },
    //分享物流
    undefined: function (options) {
        var that = this; // 设置转发内容

        var shareObj = {
            title: '转发的标题',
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
            var dataid = options.target.dataset; //上方data-id=shareBtn设置的值
            // 此处可以修改 shareObj 中的内容

            console.log('shareObj.path', shareObj.path);
            shareObj.path = '/pages/orderWay/index?billCode=' + this.list.billCode + '&id=' + dataid.id;
        } // 返回shareObj

        return shareObj;
    },
    methods: {
        // 确认提交给供货商
        submitSupplierConfig: function () {
            if (!this.supplierItem) {
                uni.showToast({
                    title: '请选择供货商',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            sumbitProxyOrder({
                submitOrderRequest: JSON.stringify({
                    id: this.list.id,
                    relationId: this.supplierItem.id
                })
            }).then((res) => {
                if (res.status) {
                    this.closeSupplierPopup();
                    this.$emit('refresh', {
                        detail: ''
                    });
                    uni.navigateTo({
                        url: `/pages/submitResult/index?navigationTitle=提交给供货商&title=订单已提交到供货商&successNum=1&failNum=0`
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

        // 提交给供货商
        submitSupplier: function () {
            this.setData({
                cancel_show: true,
                supplierVisible: true
            });
        },

        // 选择供货商
        selectSupplier: function () {
            this.$emit('setRefreshFlag', {
                detail: true
            });
            uni.navigateTo({
                url: `/pagesPackage/agentModel/mySupplier/mySupplier`
            });
        },

        // 关闭供货商弹窗
        closeSupplierPopup: function () {
            this.$emit('setRefreshFlag', {
                detail: false
            });
            this.setData({
                supplierVisible: false
            });
        },

        // 更多
        onMore: function (e) {
            console.log(e);
            this.setData({
                cancel_show: false,
                list: e.list,
                current_id: e.ind,
                submit_express: e.submit,
                get_face: e.eface,
                repeat_print: e.repeat
            });
            setTimeout(() => {
                this.setData({
                    animation_cancel: true
                });
            }, 100);
        },

        // 取消
        onClose: function () {
            this.setData({
                animation_cancel: false,
                animation_submit: false,
                animation_get: false,
                animation_printer: false
            });
            setTimeout(() => {
                this.setData({
                    cancel_show: true
                });
            }, 300);
        },

        // 取消订单
        onDelete: function () {
            const that = this;
            let ids = [this.list.id];
            uni.showModal({
                title: '提示',
                content: '是否确认删除该订单?',
                success: async function (res) {
                    if (res.confirm) {
                        try {
                            let res = await deleteOrder({
                                orderIds: JSON.stringify(ids)
                            });

                            if (res.status) {
                                uni.showToast({
                                    title: '删除成功'
                                });
                                that.onClose();
                                setTimeout(() => {
                                    that.$emit('refresh', {
                                        detail: ''
                                    });
                                }, 300);
                                return;
                            }

                            uni.showToast({
                                title: res.message,
                                icon: 'none',
                                mask: true
                            });
                        } catch (e) {
                            console.warn('删除异常：', e);
                        }
                    }
                }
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
                cancel_show: true,
                courierVisible: false
            });
        },

        // 撤回订单
        cancelProxyOrder: function () {
            let that = this;
            uni.showModal({
                title: '提示',
                content: `确定要撤回吗？订单撤回后供
货商将不可以再打印`,
                cancelText: '取消',
                confirmText: '撤回订单',
                cancelColor: '#333333',
                confirmColor: '#3B95FA',
                success: function (res) {
                    if (res.confirm) {
                        cancelProxyOrder({
                            cancelOrderRequest: JSON.stringify({
                                id: that.list.id,
                                reason: '买家取消订单了'
                            })
                        }).then((res) => {
                            if (res.status) {
                                that.setData({
                                    cancel_show: true
                                });
                                uni.showToast({
                                    title: '撤回代理订单成功!',
                                    icon: 'none',
                                    mask: true
                                });
                                setTimeout(() => {
                                    that.$emit('refresh', {
                                        detail: ''
                                    });
                                }, 300);
                            } else {
                                uni.showToast({
                                    title: res.message,
                                    icon: 'none',
                                    mask: true
                                });
                            }
                        });
                    } else if (res.cancel) {
                    }
                }
            });
        },

        // 选择快递员并提交
        onSelectedCourierlist: async function (e) {
            this.closeCourier();

            try {
                const list = this.list;
                const courierConfig = e.currentTarget.dataset.item;

                if (courierConfig.platStatus !== '0' && courierConfig.platStatus !== '1') {
                    let res = await ZZTOrderNumber({
                        orderNumber: list.tid,
                        payType: courierConfig.payWay,
                        empCode: courierConfig.staffCode,
                        staffName: courierConfig.staffName,
                        status: 0
                    });

                    if (res.status) {
                        this.onClose(); // 刷新页面

                        this.$emit('refresh', {
                            detail: {
                                refresh_current_page: true,
                                submitted: true
                            }
                        }); //提交成功落地页

                        uni.navigateTo({
                            url: `/pages/submitResult/index?navigationTitle=提交结果&title=订单已提交到快递员&successNum=1&failNum=0`
                        });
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
                                                        staffCode: courierConfig.staffCode
                                                    })
                                                }),
                                                getCustomerUserInfo()
                                            ])
                                        );
                                        app.globalData.query = {};
                                        uni.navigateTo({
                                            url: `/pages/applyAgreement/applyAgreement?staffCode=${courierConfig.staffCode}&from=realName`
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
                            cancelText: '拨打电话',
                            cancelColor: '#333333',
                            confirmColor: '#3B95FA',
                            success: (modalRes) => {
                                if (modalRes.confirm) {
                                    //
                                } else if (modalRes.cancel) {
                                    uni.makePhoneCall({
                                        phoneNumber: res.result
                                    });
                                }
                            }
                        });
                    }
                } else {
                    uni.showModal({
                        title: '提示',
                        content: '选择的订单已经提交给业务员',
                        showCancel: false
                    });
                }

                this.onClose();
            } catch (e) {
                console.warn('提交给快递员', e);
            }
        },

        // 提交给快递员
        onSubmitToExpressor: async function (e) {
            if (e.list) {
                this.setData({
                    list: e.list
                });
            }

            var that = this;

            try {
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
                            confirmColor: '#3B95FA',

                            success(res) {
                                if (res.confirm) {
                                    that.onClose();
                                    uni.navigateTo({
                                        url: '../index/page/banner/banner'
                                    });
                                } else if (res.cancel) {
                                    that.onClose();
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
                                confirmColor: '#3B95FA',

                                success(res) {
                                    if (res.confirm) {
                                        that.onClose();
                                        uni.navigateTo({
                                            url: '../staffList/staffList'
                                        });
                                    } else if (res.cancel) {
                                        that.onClose();
                                    }
                                }
                            });
                            return false;
                        } else if (res.result[0].status === 2 || res.result[0].status === 3) {
                            uni.showModal({
                                title: '提示',
                                content: '你发起与快递员协议申请审核未通过/已终止合作，无法进行【提交给快递员】设置。是否去去查看申请详情？',
                                confirmText: '去查看',
                                confirmColor: '#3B95FA',

                                success(res) {
                                    if (res.confirm) {
                                        that.onClose();
                                        uni.navigateTo({
                                            url: '../staffList/staffList'
                                        });
                                    } else if (res.cancel) {
                                        that.onClose();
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
                            staff: courierlist
                        });

                        if (courierlist.length === 1) {
                            this.onSelectedCourierlist({
                                currentTarget: {
                                    dataset: {
                                        item: courierlist[0]
                                    }
                                }
                            });
                        } else {
                            this.setData({
                                cancel_show: false,
                                animation_cancel: false,
                                courierVisible: true
                            });
                        }

                        return true;
                    }
                }
            } catch (e) {
                console.warn('获取快递员列表', e);
            }
        },

        onGetBillCode: function () {
            this.onGetFaceList({
                print_select_eface: false
            });
        },

        // 获取电子面单
        onGetFaceList: async function (e) {
            console.log('执行获取面单逻辑', e);

            try {
                let res = {};
                console.log(app.globalData.store.getters.grayMap);

                if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.miniElectronic) {
                    res = await getProtocolSatffElectronicInfoNew({
                        onlyOffline: false
                    });
                } else {
                    res = await getProtocolSatffElectronicInfo({
                        onlyOffline: false
                    });
                }

                const shareAccount = await queryShareAccount({
                    shareSheetUseDto: JSON.stringify({
                        useUserId: app.globalData.store.getters.userId
                    })
                });
                let faceList = [];

                if (shareAccount.status) {
                    faceList = shareAccount.result || [];
                }

                if (res.status) {
                    if (res.result) {
                        faceList = faceList.concat(res.result);
                    } //没有设置电子面单账号，直接走云打印默认单号获取接口

                    if (faceList.length === 0) {
                        if (e.print_select_eface && app.globalData.store.getters.connectedPrinter.flag != 0) {
                            this.triggerPrint();
                        } else {
                            uni.showModal({
                                title: '提示',
                                content: '您还没有添加电子面单',
                                confirmText: '去添加',
                                success: (res) => {
                                    if (res.confirm) {
                                        uni.navigateTo({
                                            url: '/pagesPackage/center/page/eFaceAccount/eFaceAccount'
                                        });
                                    }
                                }
                            });
                        }

                        return;
                    }

                    console.log('电子面单总的数量: ', faceList);
                    this.setData({
                        face: faceList,
                        print_select_eface: e.print_select_eface
                    });

                    if (faceList.length == 1) {
                        console.log('只有一个面单');
                        const item = faceList[0]; // 如果只有一个电子面单，需要判断星联模版&&普通电子面单

                        if (this.templateNotMatchElectorinc(item)) {
                            return;
                        }

                        if (!e.print_select_eface) {
                            console.log('执行仅获取单号逻辑');
                            this.getBillCode(item);
                            this.onClose();
                            return;
                        } // 存储用户选中的电子面单

                        this.storageAccount(item);
                        this.triggerPrint();
                        this.onClose();
                        return;
                    }

                    if (faceList.length > 1) {
                        console.log('弹出电子面单账号选择框');
                        this.setData({
                            cancel_show: false,
                            animation_cancel: false,
                            print_select_eface: e.print_select_eface ? e.print_select_eface : false
                        });
                        setTimeout(() => {
                            this.setData({
                                animation_get: true
                            });
                        }, 300);
                    }
                } else {
                    uni.showToast({
                        title: res.message || '获取电子面单失败',
                        icon: 'none',
                        mask: true
                    });
                }
            } catch (e) {
                console.warn('获取面单', e);
            }
        },

        // 判断用户选中的模版是不是星联模版并且该电子面单是非普通电子面单
        templateNotMatchElectorinc: function (elecOrder) {
            let notMatch = checkStarTemplateAndUnNormalElectornic(elecOrder);

            if (notMatch) {
                uni.showToast({
                    title: '非普通电子面无法使用星联模板，请更换打印模板',
                    icon: 'none',
                    duration: 4000
                }); //
            }

            console.log(notMatch);
            return notMatch;
        },

        // 再寄一单
        onResend: function (e) {
            uni.navigateTo({
                url: '/pagesPackage/newOrder/newOrder?info=' + JSON.stringify(this.list)
            });
            this.setData({
                animation_cancel: false,
                cancel_show: true
            });
        },

        // 原单重打
        onRepeat: function (e) {
            this.$emit('repeat', {
                detail: {
                    currentId: this.current_id
                }
            });
            this.setData({
                animation_cancel: false,
                cancel_show: true
            });
        },

        // 电子面单列表选择
        onGetFace: function (e) {
            // 电子面单数据对象
            const item = e.currentTarget.dataset.item;
            console.log('用户选中的电子面单： ', item); // 关闭弹窗

            this.onClose();

            if (this.print_select_eface) {
                console.log(item);
                this.storageAccount(item);
                this.triggerPrint();
            } else {
                // 根据电子面单号获取关联的运单号
                this.getBillCode(item);
            }
        },

        triggerPrint: function () {
            console.log('执行触发打印事件逻辑'); // 如果打印机已经连接，标识有正在打印的单。

            if (app.globalData.store.getters.connectedPrinter) {
                console.log('触发打印');
                app.globalData.startPrinting = true;
            }
        },

        // 获取运单号
        getBillCode: async function (item) {
            try {
                const list = this.list;
                const request = JSON.stringify({
                    orderCode: list.tid,
                    electronicAccount: item.electronicAccount || item.shareSheetAccount,
                    electronicType: item.electronicType + '' || item.sheetType + '',
                    expressCode: item.expressCode,
                    exressName: item.electronicName,
                    shareId: item.id || null,
                    version: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.miniElectronic ? '3' : '2'
                });
                const res = await getMailNo({
                    request: request
                });

                if (res.status) {
                    this.$emit('refresh', {
                        detail: ''
                    });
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
                                                    staffCode: item.expressCode
                                                })
                                            }),
                                            getCustomerUserInfo()
                                        ])
                                    );
                                    app.globalData.query = {};
                                    uni.navigateTo({
                                        url: `/pages/applyAgreement/applyAgreement?staffCode=${item.expressCode}&from=realName`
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
                        showCancel: false
                    });
                }
            } catch (e) {
                console.warn('选择电子面单账号', e);
            }
        },

        // 存储用户选择的电子面单
        storageAccount: function (account) {
            uni.setStorageSync('express', {
                expressNo: account.expressCode,
                expressName: account.electronicName,
                shareId: account.id || null,
                offLineSheetId: account.electronicAccount || account.shareSheetAccount,
                channel: account.electronicType === 0 ? 4 : account.electronicType
            });
        },

        // 选择要提交给的快递员
        onSelected: async function (e) {
            try {
                const list = this.list;
                const item = e.currentTarget.dataset.item;
                const res = await ZZTOrderNumber({
                    orderNumber: list.tid,
                    payType: item.payWay,
                    empCode: item.staffCode,
                    staffName: item.staffName,
                    status: 0
                });

                if (res.status) {
                    // 刷新页面
                    this.$emit('refresh', {
                        detail: ''
                    });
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
                                                    staffCode: item.staffCode
                                                })
                                            }),
                                            getCustomerUserInfo()
                                        ])
                                    );
                                    app.globalData.query = {};
                                    uni.navigateTo({
                                        url: `/pages/applyAgreement/applyAgreement?staffCode=${item.staffCode}&from=realName`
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
                        showCancel: false
                    });
                }
            } catch (e) {
                console.warn('提交给快递员', e);
            }

            this.setData({
                cancel_show: true
            });
            setTimeout(() => {
                this.setData({
                    animation_submit: false
                });
            }, 300);
        },

        // 打印机列表
        onPrinter: function (e) {
            console.log('@@@@@@', e);
            this.setData({
                print: e.detail.devices,
                canShow: e.detail.canShow,
                cancel_show: false
            });
            setTimeout(() => {
                this.setData({
                    animation_printer: true
                });
            }, 300);
        },

        // 选择打印机连接
        onPrinterLink: async function (e) {
            const ds = e.currentTarget.dataset.item ? e.currentTarget.dataset.item : e.detail.devices[0];
            const deviceId = ds.deviceId;
            console.log(ds, deviceId, 123213123);

            if (ds.flag == 1 || ds.flag == 2) {
                // 云打印机
                app.globalData.store.dispatch('setState', {
                    userLastPrinter: ds,
                    connectedPrinter: ds
                });
                uni.setStorageSync('userLastPrinter', ds);
                this.showEfaceList();
            } else {
                console.log('点击选择蓝牙打印事件');
                ds['characteristic'] = {
                    indicate: null,
                    notify: null,
                    read: null,
                    write: null
                };
                ds['serviceId'] = null;
                ds['name'] = ds.deviceLabel; // 连接蓝牙

                uni.openBluetoothAdapter({
                    success: async () => {
                        const bleUtil = new BleUtil();
                        await bleUtil.closeBL();
                        bleUtil
                            .createBLEConnection(ds)
                            .then((res) => {
                                // 监听蓝牙连接状态
                                uni.onBLEConnectionStateChange((res) => {
                                    console.log('蓝牙连接状态变化', res);

                                    if (!res.connected) {
                                        app.globalData.store.dispatch('setState', {
                                            connectedPrinter: null
                                        });
                                    }
                                });
                                this.showEfaceList();
                            })
                            .catch((err) => {
                                uni.showModal({
                                    showCancel: false,
                                    title: '连接失败',
                                    content: '请检查蓝牙打印设备 ‘是否开启’ 或 ‘是否在通信范围内’ 或 ‘是否有可用的服务’...'
                                });
                                console.warn('连接蓝牙失败');
                            });
                    },
                    fail: () => {
                        uni.showToast({
                            title: '请确保蓝牙打开，重新开始搜索',
                            icon: 'none',
                            mask: true
                        });
                    }
                });
            }
        },

        // 显示电子面单列表
        showEfaceList: async function () {
            if (!this.canShow) {
                app.globalData.startPrinting = true;
                this.onClose();
                return;
            }

            this.setData({
                cancel_show: true
            });
            this.setData({
                animation_printer: false
            });
            this.onGetFaceList({
                print_select_eface: true
            });
        },

        // 编辑快递
        handleEditExpress: function () {
            uni.navigateTo({
                url: '../components/editExpress/editExpress?list=' + JSON.stringify(this.list)
            });
            this.onClose();
        },

        catchtouchmove() {
            console.log('占位：函数 catchtouchmove 未声明');
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    },
    watch: {
        supplierItem: {
            handler: function (newValue, oldValue) {
                this.setData({
                    supplierItem: newValue
                });
            },

            immediate: true,
            deep: true
        }
    }
};
</script>
<style>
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
</style>
