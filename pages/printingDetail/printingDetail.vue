<template>
    <view class="container">
        <view class="top" v-if="orderInfo.billCode !== null">
            <block v-if="orderInfo.billCode">
                <canvas canvas-id="barcode" class="barcode" />
            </block>
            <view class="num" :data-value="orderInfo.billCode" @tap.stop.prevent="copyValue(orderInfo.billCode)">
                {{ orderInfo.billCode }}
                <view class="copy-img"></view>
                <text style="font-size: 22rpx; color: #999">复制</text>
            </view>
            <view class="num1">{{ orderInfo.bigpen === null ? '密文数据不影响打印' : orderInfo.bigpen }}</view>
            <view class="top_item">{{ orderInfo.bagPackage }}</view>
            <view class="top_item1">{{ orderInfo.modifyDate ? formatDateChange(orderInfo.modifyDate) : '' }}</view>
        </view>

        <printDetail
			ref="printDetail"
            id="printDetail"
            :print="print"
            :list="list"
			:orderIncrementList = "orderIncrementList"
			:billInfo="billInfo"
            :order-info="orderInfo"
            :from="from"
            @edit="editOrder"
            :goods-info="goodsInfo"
            :sub-list="subList"
            @submit="submitEvent"
            @more="moreEvent"
            @openEface="openEfaceEvent"
            @printer="printerEvent"
			@hasBillPrint="hasBillPrintEvent"
            @cancelProxyOrder="cancelProxyOrder"
        ></printDetail>
        <!-- 更多操作 -->
        <moreOperations ref="moreOperationsRef" @refresh="refreshEvent" @print="printDetail" :supplierItem="supplierItem"></moreOperations>
    </view>
</template>

<script>
import moreOperations from '../components/moreOperations/moreOperations';
import printDetail from '../components/printDetail/printDetail';
import regeneratorRuntime from '../../libs/regenerator';
import { selectOrderInfoV2, cancelProxyOrder } from '../../utils/service';
import wxbarcode from '../../components/barcode/index';
import { event } from '../../utils/util';
const utils = require('../../utils/util');
export default {
    components: {
        moreOperations,
        printDetail
    },
    data() {
        return {
			orderIncrementList: [],
            width: 424,
            height: 70,
            list: [],
            print: true,
            orderInfo: {
                billCode: '',
                bigpen: '',
                bagPackage: '',
                modifyDate: ''
            },
            goodsInfo: [],
            subList: {
                shopName: '',
                staffName: '',
                printDateTime: []
            },
			billInfo: {},
            from: '',
            supplierItem: null,
            // 选择的供货商信息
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
                },
				{
				    value: 'LuBan',
				    label: '抖音'
				},
				{
				    value: 'OpenKDGJ',
				    label: '自主对接'
				}
            ]
        };
    },
	/**
	 * 用户点击右上角分享
	 */
	onShareAppMessage: function (ops) {
	    let url = '';
		url = '/pagesPackage/orderWay/index?billCode=' + this.orderInfo.billCode + '&expressNo=' + this.orderInfo.expressNo + '&phone=' + (this.orderInfo.sendMobile || this.orderInfo.recMobile)
	    // url = '/pages/index/index?billCode=' + this.orderInfo.billCode;
	    return {
	        title: `运单号：${this.orderInfo.billCode}`,
	        path: url,
	        imageUrl: 'https://fscdn.zto.com/fs21/M00/8D/21/CgRRhWOYR36ANdBgAALfPM5H5Xc441.png',
	        success: function (res) {
	            console.log('res', res);
	        }
	    };
	},
    onReady: function () {

    },
    onLoad: function (options) {
        // 获取页面传递的订单数据
        console.log('订单信息', JSON.parse(decodeURIComponent(options.list)));
		//获得moreOperations组件
        // this.moreOperations = this.$refs.moreOperations;
        if (options.list) {
            this.setData({
                list: [JSON.parse(decodeURIComponent(options.list))],
                from: options.from || ''
            });
        }

        this.get_page_data();
    },
    onShow: function () {
        this.get_page_data();
    },
    methods: {
		formatDateChange(date) {
			return utils.formatTime(new Date(date))
		},
		hasBillPrintEvent() {
			this.$refs.moreOperationsRef.onRepeat({
				repeat: true
			})
		},
		printDetail(e) {
			this.$refs.printDetail.handleSurePrint(e)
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
                confirmColor: '#0659EE',
                success: function (res) {
                    if (res.confirm) {
                        cancelProxyOrder({
                            cancelOrderRequest: JSON.stringify({
                                id: that.orderInfo.id,
                                reason: '买家取消订单了'
                            })
                        }).then((res) => {
                            if (res.status) {
                                uni.showToast({
                                    title: '撤回代理订单成功!',
                                    icon: 'none',
                                    mask: true
                                });
                                event.trigger('REFRESH-PRINTING');
                                uni.navigateBack({
                                    delta: 1
                                });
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

        // 编辑快递
        editOrder: function () {
            getApp().mtj.trackEvent('detail_edit');
            uni.navigateTo({
                url: '../components/editExpress/editExpress?list=' + JSON.stringify(this.orderInfo)
            });
        },

        // 加载页面
        get_page_data: async function (submitted) {
            //提交给协议快递员成功后隐藏提交按钮
            if (submitted) {
                this.setData({
                    ['list[0].platStatus']: '1'
                });
            }

            const list = this.list[0];
			console.log('list数据：', this.list[0])
            try {
                const res = await selectOrderInfoV2({
                    id: list.id || list.id,
                    shopId: list.shopId,
					plateFormID: list.plateFormID,
                });

                if (res.status) {
                    let orderInfo = res.result.orderInfo;
                    orderInfo.platformId = this.formatOrder(orderInfo.platformId);
                    orderInfo.shopName = res.result.shopName;
                    this.setData(
                        {
							billInfo: res.result.billInfo || {},
                            orderInfo: orderInfo,
                            goodsInfo: res.result.goodsInfo,
							orderIncrementList: res.result.orderIncrementList || [],
                            subList: {
                                shopName: res.result.shopName,
                                staffName: res.result.staffName,
                                printDateTime: res.result.printDateTime ? res.result.printDateTime.join(',').split('\n') : null
                            },
                            'list[0].billCode': orderInfo.billCode,
                            'list[0].isDetail': true
                        },
                        () => {
                            if (this.orderInfo.billCode) {
                                wxbarcode.barcode('barcode', this.orderInfo.billCode, this.width, this.height);
                            }
                        }
                    );
                }
            } catch (err) {
                console.warn('订单详情', err);
            }
        },

        // 更多
        moreEvent: function () {
            const list = this.list[0];
            this.$refs.moreOperationsRef.onMore({
                ind: '',
                submit: true,
                eface: this.orderInfo.billCode ? true : false,
                repeat: false,
                list: list,
				canShowFaceBtn: false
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

        // 取消订单
        refreshEvent: function (e) {
            if (e.detail.refresh_current_page) {
                this.get_page_data(e.detail.submitted);
                event.trigger('REFRESH-PRINTING');
                return;
            }

            event.trigger('REFRESH-PRINTING');
            uni.navigateBack({
                delta: 1
            });
        },

        // 提交给快递员
        submitEvent: function () {
            getApp().mtj.trackEvent('detail_submitcourier');
            this.$refs.moreOperationsRef.onSubmitToExpressor({
                list: this.list[0]
            });
        },

        // 弹出电子面单账户
        openEfaceEvent: function (list) {
            this.$refs.moreOperationsRef.onGetFaceList({
                print_select_eface: true,
				data: list
            });
        },

        // 弹出打印机列表
        printerEvent: function (e) {
            getApp().mtj.trackEvent('detail_print');

            if (e.detail.devices.length > 1) {
                this.$refs.moreOperationsRef.onPrinter(e);
            } else {
                this.$refs.moreOperationsRef.onPrinterLink(e);
            }
        },

        copyValue(value) {
			utils.copyValue(value)
            console.log('占位：函数 copyValue 未声明');
        },
    }
};
</script>
<style>
.container {
    width: 100%;
    background-color: #fff;
}

.top {
    text-align: center;
    padding-top: 30rpx;
}

.num,
.num1 {
    color: #333;
    font-weight: bold;
    line-height: 70rpx;
    border-bottom: 1px solid #e6e6e6;
}

.num {
    font-size: 32rpx;
}

.top_item1,
.top_item,
.num1 {
    font-size: 28rpx;
}

.top_item1,
.top_item {
    display: inline-block;
    width: 50%;
    line-height: 70rpx;
    vertical-align: top;
    box-sizing: border-box;
}

.top_item {
    border-right: 1px solid #e6e6e6;
}

.barcode {
    width: 424rpx;
    height: 70rpx;
    margin: 0 auto;
}
</style>
