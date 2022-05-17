<template>
    <block>
        <view class="tab-header" @tap="handleActive">
            <view :class="activeTab == 0 ? 'active' : ''" data-id="0">问题信息</view>
            <view :class="activeTab == 1 ? 'active' : ''" data-id="1">订单信息</view>
            <!-- <view class="{{activeTab == 2 ? 'active' : ''}}" data-id="2">物流信息</view> -->
        </view>

        <block v-if="activeTab == 0">
            <view class="weui-cell-third">
                <block v-for="(item, index) in axis" :key="index">
                    <view class="weui-cell-list">
                        <view class="weui-cell-time">
                            {{ filter.formatTime(item.problemResultVo.registerDate, 'MM-dd') }}
                            <text>{{ filter.formatTime(item.problemResultVo.registerDate, 'HH:mm') }}</text>
                        </view>
                        <view class="weui-cell-line">
                            <view class="weui-cell-circle"></view>
                            <view class="weui-cell-name">
                                登记问题
                                <image @tap="reply" class="reply_message" :data-item="item.problemResultVo" src="/static/pages/images/icon_reply_message.png" />
                            </view>
                            <view class="weui-cell-event">
                                <view class="title">{{ item.problemResultVo.typeName }}</view>
                                <view class="contain">{{ item.problemResultVo.reason }}</view>
                                <block v-for="(item, index1) in item.problemReplyResultVoList" :key="index1">
                                    <view class="response">
                                        {{ item.replyContent }}
                                    </view>

                                    <view class="responseTime">
                                        {{ filter.formatTime(item.replyDate, 'MM-dd HH:mm:ss') }}
                                    </view>
                                </block>
                            </view>
                        </view>
                    </view>
                </block>
            </view>
        </block>

        <view v-if="activeTab != 0">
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
        </view>

        <!-- <block wx:if="{{activeTab == 2}}">
  物流信息
  <web-view src='https://mp.weixin.qq.com/s/JrijUHJU6jdYpZfY6qKUkg'></web-view>
</block> -->

        <van-popup :show="showPopup" position="bottom" @close="closePopup">
            <view class="header">
                回复：{{ currentOrder && currentOrder.typeName }}
                <text class="content-count">{{ textareaValue.length }}/500</text>
            </view>
            <textarea
                maxlength="500"
                class="reply-input"
                :value="textareaValue"
                placeholder="请输入内容"
                cursor-spacing="260rpx"
                :focus="showPopup"
                @input="input"
                @confirm="complete"
            ></textarea>
        </van-popup>
    </block>
</template>
<script module="filter" lang="wxs" src="../../utils/filter.wxs"></script>
<script>
import printDetail from '../../pages/components/printDetail/printDetail';
import vanPopup from '../../components/popup/index';
import regeneratorRuntime from '../../libs/regenerator';
import { selectOrderInfo, queryProblemByBillCode, deleteOrder, replyProblem } from '../../utils/service';
import wxbarcode from '../../components/barcode/index';
const utils = require('../../utils/util');
export default {
    components: {
        printDetail,
        vanPopup
    },
    data() {
        return {
            activeTab: 0,
            orderId: null,
            axis: [],
            list: [],
            from: '',

            orderInfo: {
                billCode: '',
                bigpen: '',
                bagPackage: '',
                modifyDate: ''
            },

            width: 424,
            height: 70,
            goodsInfo: [],
            print: false,
            buttonShow: false,
            showPopup: false,
            currentOrder: null,
            textareaValue: '',
            tid: '',
            shopId: '',
            billCode: '',
            id: '',
            subList: {}
        };
    },
    onLoad(options) {
        // if (options.list) {
        //   this.setData({
        //     list: [],
        //     from: options.from || '',
        //     tid: list[0].tid,
        //     shopId: list[0].shopId
        //   })
        //   this._get_page_data()
        // }
        this.setData({
            list: [],
            tid: options.tid,
            shopId: options.shopId,
            billCode: options.billCode,
            id: options.id
        });

        this._get_page_data();

        this.queryProblemByBillCode();
        this.setData({
            activeTab: options.type || 0,
            orderId: options.order
        });
    },
    methods: {
        // 获取页面数据
        _get_page_data: async function () {
            try {
                const res = await selectOrderInfo({
                    tid: this.tid,
                    shopId: this.shopId
                });

                if (res.status) {
                    let orderInfo = res.result.orderInfo;
                    orderInfo.shopName = res.result.shopName;
                    this.setData(
                        {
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

        queryProblemByBillCode() {
            var params = {
                billCode: this.billCode,
                id: this.id
            };
            queryProblemByBillCode({
                problemDto: JSON.stringify(params)
            }).then((data) => {
                if (data.status) {
                    this.setData({
                        axis: data.result
                    });
                } else {
                    uni.showToast({
                        title: data.message,
                        icon: 'none',
                        mask: true
                    });
                }
            });
        },

        handleActive(event) {
            // console.log(event);
            const activeTab = event.target.dataset.id;
            this.setData({
                activeTab
            });
        },

        reply(event) {
            console.log(event);
            this.setData({
                showPopup: true,
                currentOrder: event.target.dataset.item,
                textareaValue: ''
            });
        },

        closePopup() {
            this.setData({
                showPopup: false
            });
        },

        replyProblem(value) {
            uni.showLoading({
                mask: true
            });
            const { typeCode, id, replySite, replySiteCode, replySiteId } = this.currentOrder;
            const params = {
                proTypeCode: typeCode,
                // 问题件类型编号
                problemId: id,
                // 问题件id
                replyContent: value,
                // 回复内容
                replySite,
                // 回复网点名称
                replySiteCode,
                // 回复网点编号
                replySiteId // 回复网点编号ID
            };
            replyProblem({
                problemSvReplyDto: JSON.stringify(params)
            })
                .then((res) => {
                    let message = '';

                    if (res.status && res.success) {
                        this.queryProblemByBillCode();
                        message = '回复成功！';
                    } else {
                        message = res.message;
                    }

                    uni.hideLoading({
                        complete: (complete) => {
                            if (complete.errMsg == 'hideLoading:ok') {
                                uni.showToast({
                                    title: message,
                                    icon: 'none',
                                    mask: true
                                });
                            }
                        }
                    });
                })
                .catch(() => {
                    uni.hideLoading();
                });
        },

        complete(event) {
            const value = event.detail.value;
            console.log(value);
            this.closePopup();

            if (!value || value.length == 0) {
                uni.showToast({
                    title: '请输入回复内容',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            this.replyProblem(value);
        },

        input(event) {
            this.setData({
                textareaValue: event.detail.value
            });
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
.tab-header {
    display: flex;
    background-color: #fff;
}
.tab-header view {
    flex: 1;
    text-align: center;
    height: 88rpx;
    line-height: 88rpx;
    font-size: 28rpx;
    color: #999999;
    border-bottom: 1px solid #e6e6e6;
    box-sizing: border-box;
}

.tab-header .active {
    color: #3b95fa;
    border-bottom: 2px solid #3b95fa;
}

.weui-cell-third {
    background: #fff;
    padding: 40rpx 30rpx;
}
.weui-cell-list {
    background: #fff;
    /* margin: 0 50px; */
    display: flex;
}
.weui-cell-line {
    margin-left: 20rpx;
    border-left: 1px solid #3b95fa;
    /* height: 100px;  */
    background: #fff;
    position: relative;
    padding-top: 30rpx;
    padding-bottom: 60rpx;
    width: 100%;
}
.weui-cell-list:last-child .weui-cell-line {
    border: none;
}
.weui-cell-circle {
    border-radius: 100%;
    width: 20rpx;
    height: 20rpx;
    background-color: #3b95fa;
    /* margin-left: -5px; */
    position: absolute;
    top: 0;
    left: -6px;
}
.weui-cell-time {
    font-size: 30rpx;
    color: #333333;
    margin-top: -5px;
    width: 110rpx;
    text-align: right;
}

.weui-cell-time text {
    font-size: 24rpx;
    color: #999999;
    text-align: right;
}

.weui-cell-event {
    margin-left: 20rpx;
    margin-top: 10rpx;
}
.weui-cell-event .title {
    font-size: 28rpx;
}

.reply_message {
    width: 35rpx;
    height: 30rpx;
    margin-left: 10rpx;
    padding: 5rpx;
}

.weui-cell-event .contain {
    font-size: 28rpx;
    margin: 10rpx 0;
}
.weui-cell-event .response {
    font-size: 28rpx;
    background: #f2f2f2;
    padding: 22rpx;
    border-radius: 8rpx;
}

.weui-cell-event .responseTime {
    text-align: right;
    font-size: 24rpx;
    color: #999999;
    margin: 16rpx 0;
}

.weui-cell-name {
    display: flex;
    font-size: 30rpx;
    line-height: 40rpx;
    margin-left: 20rpx;
    color: #999999;
    position: absolute;
    top: -5px;
    align-content: center;
}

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

.header {
    height: 96rpx;
    line-height: 96rpx;
    background-color: #f2f2f2;
    color: #333333;
    font-size: 34rpx;
    font-weight: 600;
    padding-left: 30rpx;
}

.reply-input {
    height: 260rpx;
    padding: 10px;
    font-size: 30rpx;
    width: 100%;
    box-sizing: border-box;
}

.content-count {
    position: absolute;
    right: 29rpx;
    top: 280rpx;
    font-size: 24rpx;
    height: 22rpx;
    color: #cccccc;
}
</style>
