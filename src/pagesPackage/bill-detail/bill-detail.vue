<template>
    <!-- pages/bill-detail/bill-detail.wxml -->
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
            <view class="num1">{{ orderInfo.bigpen }}</view>
            <view class="top_item">{{ orderInfo.bagPackage || '' }}</view>
            <view class="top_item1">{{ orderInfo.modifyDate }}</view>
        </view>
        <printDetail
            id="printDetail"
            :print="print"
            :list="list"
            :order-info="orderInfo"
			:billInfo="billInfo"
            :from="from"
            :buttonShow="buttonShow"
            @edit="editOrder"
            :goods-info="goodsInfo"
            :sub-list="subList"
            @submit="submitEvent"
            @more="moreEvent"
            @openEface="openEfaceEvent"
            @printer="printerEvent"
            @cancelProxyOrder="cancelProxyOrder"
        ></printDetail>
        <!-- <order-detail></order-detail> -->
    </view>
</template>

<script>
import printDetail from '../../pages/components/printDetail/printDetail';
// pages/bill-detail/bill-detail.js
import regeneratorRuntime from '../../libs/regenerator';
import wxbarcode from '../../components/barcode/index';
import { selectOrderInfoV2 } from '../../utils/service';
const utils = require('../../utils/util');
export default {
    components: {
        printDetail
    },
    data() {
        return {
			billInfo: {},
            id: '',
            shopId: '',
            billCode: '',
            print: false,
            list: [],

            orderInfo: {
                billCode: '',
                bigpen: '',
                bagPackage: '',
                modifyDate: ''
            },

            from: '',
            goodsInfo: [],
            buttonShow: false,
            showPopup: false,
            currentOrder: null,
            textareaValue: '',
            width: 424,
            height: 70,
            subList: {},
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
			]
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        this.setData({
            id: options.id,
            shopId: options.shopId,
            billCode: options.billCode
        });

        this._get_page_data();
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {},
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {},
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {},
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {},
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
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
        // 获取页面数据
        _get_page_data: async function () {
            try {
                const res = await selectOrderInfoV2({
                    id: this.id,
                    shopId: this.shopId
                });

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

        copyValue(value) {
			utils.copyValue(value)
            console.log('占位：函数 copyValue 未声明');
        },

        editOrder() {
            console.log('占位：函数 editOrder 未声明');
        },

        submitEvent() {
            console.log('占位：函数 submitEvent 未声明');
        },

        moreEvent() {
            console.log('占位：函数 moreEvent 未声明');
        },

        openEfaceEvent() {
            console.log('占位：函数 openEfaceEvent 未声明');
        },

        printerEvent() {
            console.log('占位：函数 printerEvent 未声明');
        },

        cancelProxyOrder() {
            console.log('占位：函数 cancelProxyOrder 未声明');
        }
    }
};
</script>
<style>
/* pages/bill-detail/bill-detail.wxss */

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
