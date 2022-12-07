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
            <view class="top_item">{{ orderInfo.bagPackage || '' }}</view>
            <view class="top_item1">{{ orderInfo.modifyDate ? formatDateChange(orderInfo.modifyDate) : '' }}</view>
        </view>
        <printDetail
            id="printDetail"
			ref="printDetail"
            :print="print"
            :list="list"
			:billInfo="billInfo"
            :order-info="orderInfo"
            :goods-info="goodsInfo"
            :print-date-time="printDateTime"
            :sub-list="subList"
            :from="from"
            @submit="submitEvent"
            @more="moreEvent"
            @express="expressEvent"
            @openEface="openEfaceEvent"
            @printer="printerEvent"
            @resend="onResend"
			@rePrinter="rePrinterEvent"
        ></printDetail>
        <!-- 更多操作 -->
        <moreOperations ref="moreOperationsRef"  @print="detailRepeatEvent"></moreOperations>
    </view>
</template>

<script>
import moreOperations from '../components/moreOperations/moreOperations';
import printDetail from '../components/printDetail/printDetail';
import regeneratorRuntime from '../../libs/regenerator';
import { selectOrderInfoV2, deleteOrder } from '../../utils/service';
import wxbarcode from '../../components/barcode/index';
const utils = require('../../utils/util');
export default {
    components: {
        moreOperations,
        printDetail
    },
    data() {
        return {
			repeat: true,
            width: 424,
            height: 70,
            list: [],
            print: false,
            orderInfo: {
                billCode: '',
                bigpen: '',
                bagPackage: '',
                modifyDate: ''
            },
            goodsInfo: [],
            printDateTime: [],
            subList: {
                shopName: '',
                staffName: '',
                printDateTime: []
            },
            from: '',
			billInfo: {},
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
				    value: 'LuBan',
				    label: '抖音'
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
				    value: 'OpenKDGJ',
				    label: '自主对接'
				}
            ]
        };
    },
    onReady: function () {
        
    },
	/**
	 * 用户点击右上角分享
	 */
	onShareAppMessage: function (ops) {
	    let url = '';
		url = '/pagesPackage/orderWay/index?billCode=' + this.orderInfo.billCode + '&expressNo=' + this.orderInfo.expressNo + '&phone=' + (this.orderInfo.sendMobile || this.orderInfo.recMobile)
	    // url = '/pagesPackage/orderWay/index?billCode=' + this.orderInfo.billCode;
	    return {
	        title: `运单号：${this.orderInfo.billCode}的物流信息`,
	        path: url,
	        imageUrl: '/static/images/icon_shareWaybill.png',
	        success: function (res) {
	            console.log('res', res);
	        }
	    };
	},
    onLoad: async function (options) {
        console.log(JSON.parse(decodeURIComponent(options.list)));
		//获得moreOperations组件
        // this.moreOperations = this.$refs.moreOperations;
        if (options.list) {
            const list = JSON.parse(decodeURIComponent(options.list));
            this.setData({
                list: [list],
                from: options.from || ''
            });

            this._get_page_data();
        }
    },
    methods: {
		formatDateChange(date) {
			return utils.formatTime(new Date(date))
		},
        // 获取页面数据
        _get_page_data: async function () {
            const list = this.list;

            try {
                const res = await selectOrderInfoV2({
                    id: list[0].id,
                    shopId: list[0].shopId
                });
                console.log(res, 123456);

                if (res.status) {
                    let orderInfo = res.result.orderInfo;
                    orderInfo.platformId = this.formatOrder(orderInfo.platformId);
                    orderInfo.shopName = res.result.shopName;
                    this.setData(
                        {
							billInfo: res.result.billInfo,
                            orderInfo: orderInfo,
                            goodsInfo: res.result.goodsInfo,
                            subList: {
                                shopName: res.result.shopName,
                                staffName: res.result.staffName,
                                printDateTime: res.result.printDateTime
                            }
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
            this.$refs.moreOperationsRef.onMore({
                ind: '',
                submit: true,
                eface: this.orderInfo.billCode ? true : false,
                repeat: true,
                list: this.list,
				canShowFaceBtn: false
            });
        },

        // 查看物流
        expressEvent: function (e) {
            var billCode = this.list[0] && this.list[0].billCode; //运单号为空不可跳

            if (billCode) {
                uni.navigateTo({
                    url: '/pagesPackage/orderWay/index?billCode=' + billCode + '&expressNo=' + this.list[0].expressNo + '&phone=' + (this.list[0].sendMobile || this.list[0].recMobile)
                });
            } // wx.navigateTo({
            //   url: '../common/tracks/track?info=' + JSON.stringify(this.list[0]),
            // })
        },

        // 提交给快递员
        submitEvent: function () {
            this.$refs.moreOperationsRef.onSubmitToExpressor();
        },
		// 原单重打
		rePrinterEvent: function () {
            this.$refs.moreOperationsRef.onRepeat({
				repeat: !this.print
			});
        },
		// 原单重打
		detailRepeatEvent: function (e) {
            this.$refs.printDetail.handleSureReprint(e);
        },
        // 弹出电子面单账户
        openEfaceEvent: function () {
            this.$refs.moreOperationsRef.onGetFaceList({
                print_select_eface: true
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

        // 弹出打印机列表
        printerEvent: function (e) {
			this.$refs.moreOperationsRef.onGetFaceList({
				print_select_eface: true
			});
            // if (e.detail.devices.length > 1) {
            //     this.$refs.moreOperationsRef.onPrinter(e);
            // } else {
            //     this.$refs.moreOperationsRef.onPrinterLink(e);
            // }
        },

        // 再寄一单
        onResend: function () {
            const info = this.list[0]; // 获取订单的唯一标识符和订单所在的店铺的唯一标识符

            const param = {
                id: info.id,
                shopId: info.shopId
            }; // 进入“寄快递”页面，并把订单信息传参

            uni.navigateTo({
                url: `/pagesPackage/newOrder/newOrder?info=${JSON.stringify(param)}`
            });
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

.top_item1 {
    border-left: 1px solid #e6e6e6;
}

.barcode {
    width: 424rpx;
    height: 70rpx;
    margin: 0 auto;
}
</style>
