<template>
    <view class="charge-history">
        <view class="search-area">
            <view class="search-zone">
                <view class="search-inner">
                    <input placeholder="请输入面单账号/店铺名称查询" @confirm="onQuery" confirm-type="search" @input="searchInput" />
                    <icon class="icon" type="search" size="18"></icon>
                </view>
            </view>
            <view class="date-zone">
                <view @tap="onDateChange(1)" :class="dateType === 1 ? 'active' : ''">今天</view>
                <view @tap="onDateChange(2)" :class="dateType === 2 ? 'active' : ''">近7天</view>
                <view @tap="onDateChange(3)" :class="dateType === 3 ? 'active' : ''">近一个月</view>
                <view @tap="onDateChange(4)" :class="dateType === 4 ? 'active' : ''">自定义</view>
            </view>
        </view>

        <view class="list-zone">
            <scroll-view class="scroll-view" :scroll-y="true">
                <view class="list-item" v-for="(item, index) in listData" :key="item.orderNo">
                    <view class="item-info">
                        <text class="status-text">{{ item.statusName }}</text>
                        <view class="history-info">
                            <view class="info-text">
                                <text class="bill-code" @tap="copyBill(item)">
                                    面单账号：{{ item.companyId }}
                                    <text class="copy-img"></text>
                                </text>
                                <text class="money">¥{{ item.totalFee }}</text>
                            </view>
                            <view class="info-text">
                                <text class="bill-code">店铺/客户名称：{{ item.shopName }}</text>
                                <text class="bill-code">订单金额</text>
                            </view>
                        </view>
                    </view>

                    <view class="item-btn-zone">
                        <view class="orderDate">{{ item.status === 1 || item.status === 6 || item.status === 7 ? item.orderDate : item.payTime }}</view>
                        <view class="btn-zone" v-if="item.status === 1">
                            <text class="opt-btn" :data-orderno="item.orderNo" @tap="onCancel(item.orderNo)">取消</text>
                            <text class="opt-btn" :data-orderno="item.orderNo" @tap="onCharge(item.orderNo)">去支付</text>
                        </view>
                    </view>
                </view>
            </scroll-view>
            <view v-if="listData.length !== 0">
                <view class="loadOver" v-if="loadOver">数据已加载完全</view>
                <view class="loadOver" v-if="!loadOver">上拉加载更多...</view>
            </view>
        </view>
		<van-popup :show="showDatePicker" custom-class="datePicker" position="top" @touchmove.native.stop.prevent="touchmove" @close="closeDatePicker" @click-overlay="closeDatePicker">
		    <view>
				<time-picker checkType='dateRange' :maxDate="maxDate" v-model="timeRange" @search='searchTimePicker' @clear="clearDateRange"></time-picker>
			</view>
		</van-popup>
    </view>
</template>

<script>
// pages/buySheet/buySheet.js
import { debounce, formatDate, copyValue } from '../../../../utils/util';
import { chargeHistoryApi, cancelOrderApi, toPayApi } from '../../../../utils/service';
import timePicker from '../../../../components/time-picker/index'
import vanPopup from '../../../../components/popup/index';
const app = getApp()
export default {
	components: {
	    timePicker,
		vanPopup
	},
    data() {
        return {
			maxDate: formatDate(new Date(), '-', 'date'),
			timeRange: [formatDate(new Date(), '-', 'date'), formatDate(new Date(), '-', 'date')],
			showDatePicker: false,
            dateType: 1,
            // 日期类型 1：今天  2.近7天  3.近一个月 4.自定义
            formData: {
                timeType: 1,
                dateFrom: formatDate(new Date(), '-', 'date') + ' 00:00:00',
                dateTo: formatDate(new Date(), '-', 'date') + ' 23:59:59',
                orderNo: '',
                pageSize: 20,
                current: 1
            },
            loadOver: true,
            listData: []
        };
    }
    /**
     * Lifecycle function--Called when page load
     */,
    onLoad: async function (options) {
        // 获取充值记录
        this.getChargeHistory({ ...this.formData });
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
            return;
        }

        this.onQuery();
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        if (this.loadOver) {
            return;
        }

        this.setData({
            'formData.current': this.formData.current + 1
        });
        console.log(this.formData);
        this.queryHandler();
    },
    /**
     * Lifecycle function--Called when page is initially rendered
     */
    onReady: function () {
        console.log('bugSheetHistory-onReady');
    },
    /**
     * Lifecycle function--Called when page show
     */
    onShow: function () {
        console.log('bugSheetHistory-onShow');
    },
    /**
     * Lifecycle function--Called when page hide
     */
    onHide: function () {},
    /**
     * Lifecycle function--Called when page unload
     */
    onUnload: function () {},
    /**
     * Called when user click on the top right corner to share
     */
    onShareAppMessage: function () {},
    methods: {
		copyBill(data) {
			copyValue(data.companyId)
		},
		closeDatePicker() {
			this.showDatePicker = false
		},
		clearDateRange(start,end) {
			this.timeRange = [formatDate(new Date(), '-', 'date'), formatDate(new Date(), '-', 'date')]
			this.formData.dateFrom = formatDate(new Date(), '-', 'date') + ' 00:00:00'
            this.formData.dateTo = formatDate(new Date(), '-', 'date') + ' 23:59:59'
		},
        async getChargeHistory(params) {
            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            const res = await chargeHistoryApi(params);
            uni.stopPullDownRefresh();
            console.log(res);
            uni.hideLoading();

            if (res.status) {
                this.setData({
                    listData: res.list && res.list.length > 0 ? this.listData.concat(res.list) : this.listData,
                    loadOver: res.total < res.pageSize ? true : res.list && res.list.length > 0 ? false : true
                });
            } else {
                uni.showToast({
                    title: res.message,
                    icon: 'none',
                    mask: true
                });
            }
        },

        // 根据类型生成时间区间
        getDateSection(type) {
            if (type === 1) {
                return {
                    dateFrom: formatDate(new Date(), '-', 'date') + ' 00:00:00',
                    dateTo: formatDate(new Date(), '-', 'date') + ' 23:59:59'
                };
            } else if (type === 2) {
                let time = new Date().getTime() - 24 * 60 * 60 * 1000 * 6;
                return {
                    dateFrom: formatDate(new Date(time), '-', 'date') + ' 00:00:00',
                    dateTo: formatDate(new Date(), '-', 'date') + ' 23:59:59'
                };
            } else if (type === 3) {
                let time = new Date().getTime() - 24 * 60 * 60 * 1000 * 30;
                return {
                    dateFrom: formatDate(new Date(time), '-', 'date') + ' 00:00:00',
                    dateTo: formatDate(new Date(), '-', 'date') + ' 23:59:59'
                };
            }
        },

        // 日期选择事件
        onDateChange(type) {

            this.setData({
                dateType: type,
                listData: [],
                'formData.current': 1
            }); // 生成时间区间

            if (type === 1 || type === 2 || type === 3) {
                const dateSection = this.getDateSection(type); // 时间赋值
				this.showDatePicker = false
                this.setData({
                    'formData.dateFrom': dateSection.dateFrom,
                    'formData.dateTo': dateSection.dateTo
                }); // 查询

                this.onQuery();
            } else {
                // 自定义时间逻辑
				this.showDatePicker = true
            }
        },

        // 充值
        async onCharge(orderNo) {
            console.log('充值', orderNo);
			let that = this
            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            const payRes = await toPayApi({
                orderNo: orderNo
            });
            uni.hideLoading();

            try {
                if (payRes.status) {
                    uni.requestPayment({
                        timeStamp: payRes.result.timeStamp,
                        nonceStr: payRes.result.nonceStr,
                        package: payRes.result.prepayId,
                        signType: payRes.result.signType,
                        paySign: payRes.result.paySign,

                        success(res) {
							uni.showToast({
							    title: `充值成功`,
							    icon: 'none',
							    mask: true
							});
                            that.onQuery();
                        },

                        fail(res) {
                            console.log(res);
                        }
                    });
                } else {
					uni.showModal({
					    title: '',
					    content: payRes.message,
					    showCancel: false,
					    cancelColor: '#333333',
					    confirmColor: '#3B95FA'
					});
				}
            } catch (e) {
                console.log('唤起支付失败：', e);
            }
        },

        // 取消
        async onCancel(orderNo) {
            const res = await cancelOrderApi({
                orderNo
            });

            if (res.status) {
                // 获取充值记录
                this.onQuery();
            } else {
                uni.showToast({
                    title: res.message,
                    icon: 'none',
                    mask: true
                });
            }
        },

        searchInput(e) {
            const value = e.detail.value;
            this.setData({
                'formData.orderNo': value
            });
        },

        queryHandler() {
            // 获取充值记录
            this.getChargeHistory({ ...this.formData });
        },
		searchTimePicker(date) {
			this.showDatePicker = false
			this.timeRange = date
			this.formData.dateFrom = date[0] + ' 00:00:00'
			this.formData.dateTo = date[1] + ' 23:59:59'
			this.onQuery()
		},
        onQuery: function (e) {
            this.setData({
                listData: [],
                'formData.current': 1
            });
            this.queryHandler();
        }
    }
};
</script>
<style>
page {
    height: 100%;
}
.picker {
	position: absolute;
	top: 200rpx;
	left: 0;
	z-index: 200;
	background-color: #FFFFFF;
}
.charge-history {
    font-size: 28rpx;
    color: #333333;
}
.search-area {
    position: fixed;
    width: 100%;
    top: 0;
    left: 0;
    z-index: 100;
}
.search-zone {
    padding: 20rpx 22rpx;
    background: #3995f9;
}
.search-inner {
    height: 68rpx;
    position: relative;
}
.search-inner input {
    background: #f7f7f7;
    height: 68rpx;
    line-height: 68rpx;
    border-radius: 68rpx;
    padding: 0 20rpx 0 80rpx;
}
.search-inner .icon {
    position: absolute;
    top: 50%;
    left: 30rpx;
    transform: translateY(-50%);
}
.date-zone {
    display: flex;
    justify-content: space-between;
    padding: 20rpx 22rpx;
    background: #fff;
}
.date-zone view {
    background-color: #f4f5f6;
    width: 160rpx;
    height: 60rpx;
    line-height: 60rpx;
    border-radius: 40rpx;
    text-align: center;
}
.date-zone .active {
    background: #3995f9;
    color: #fff;
}
.list-zone {
    flex: 1;
    position: relative;
    top: 210rpx;
    overflow: hidden;
    padding: 20rpx;
}
.scroll-view {
    height: 100%;
}
.list-item {
    background: #fff;
    border-radius: 10rpx;
    margin-bottom: 20rpx;
}
.item-info {
    padding: 20rpx 30rpx;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}
.btn-zone button {
    width: 160rpx;
    height: 80rpx;
    border-radius: 80rpx;
    border: 0;
    background: #fff;
}
.btn-zone .btn {
    display: inline-block;
    width: 160rpx;
    height: 80rpx;
    line-height: 80rpx;
    text-align: center;
    border-radius: 80rpx;
    border: 0;
    background: #fff;
}
.item-btn-zone {
    display: flex;
    justify-content: space-between;
    padding: 20rpx 30rpx;
    align-items: center;
}
.item-btn-zone .opt-btn {
    margin-left: 20rpx;
}
.status-text {
    display: inline-block;
    font-size: 32rpx;
    font-weight: 500;
    color: #333333;
    margin-bottom: 8rpx;
}
.bill-code {
    font-size: 24rpx;
}
.info-text {
    display: flex;
    justify-content: space-between;
    margin-bottom: 6rpx;
    color: #999999;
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

.money {
    font-size: 32rpx;
    font-weight: 500;
    color: #3995f9;
}
.orderDate {
    font-size: 24rpx;
    font-weight: 400;
    color: #999999;
}
</style>
