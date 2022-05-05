<template>
    <view class="orderList">
        <view class="info-box" v-for="(item, index) in list" :key="index">
            <view class="info" :data-index="index" @tap.stop.prevent="parseEventDynamicCode(isShowDetail ? 'onDetail' : '')">
                <view class="title" v-if="isAllowSelect" :data-index="index" @tap.stop.prevent="selectFunc">
                    <icon class="icon" type="circle" size="15" v-if="!checkedList[index]"></icon>
                    <icon class="icon" type="success" size="15" color="#0f92f4" v-else></icon>
                    <text class="header-left">打印：{{ item.printdate ? item.printdate : item.sendDate }}</text>
                    <text class="header-right">{{ item.sendMan ? '寄：' + item.sendMan : '' }}</text>
                </view>
                <view class="title" v-else>
                    <text class="header-left">打印：{{ item.printdate ? item.printdate : item.sendDate }}</text>
                    <text class="header-right">{{ item.sendMan ? '寄：' + item.sendMan : '' }}</text>
                </view>
                <view class="x-line"></view>
                <view class="rec">
                    <view class="logo">收</view>
                    <view class="rec-info">
                        <view :data-index="index" @tap.stop.prevent="orderCopy">
                            <text>{{ item.expressName ? item.expressName : '' }}：{{ item.billCode ? item.billCode : '' }}</text>
                            <text class="copy-img"></text>
                            <text class="font-copy">复制</text>
                        </view>
                        <view class="flex">
                            <view class="rec-info">
                                <view class="name">
                                    <text class="recName">{{ item.recMan }}</text>
                                    <text>{{ item.recMobile ? item.recMobile : item.recPhone }}</text>
                                </view>
                                <view>
                                    <text>{{ item.recProvince ? item.recProvince + '-' : '' }}{{ item.recCity ? item.recCity + '-' : '' }}{{ item.recCounty }}</text>
                                </view>
                                <view>
                                    <text>{{ item.recAddress }}</text>
                                </view>
                            </view>
                            <view class="express" v-if="isShowTrack" :data-index="index" @tap.stop.prevent="onTrack(item)">查看物流</view>
                        </view>
                    </view>
                </view>
            </view>
        </view>
        <view class="bottom" v-if="isAllowSelect">
            <view class="bottom_left">
                <view class="bottom_icon">
                    <icon class="icon" type="circle" size="15" v-if="!isSelectedAll" @tap="onAllselect"></icon>
                    <icon class="icon" type="success" size="15" color="#0f92f4" v-else @tap="onAllselect"></icon>
                    <view class="noAll" v-if="!isSelectedAll" @tap="onAllselect">全选 合计：{{ cntSelected }}条</view>
                    <view class="isAll" v-else @tap="onAllselect">全选 合计：{{ cntSelected }}条</view>
                </view>
            </view>
            <button class="btn240" type="default" v-if="!cntSelected">{{ bottonValue }}</button>
            <button class="btn240" type="primary" v-else @tap="onDeliver">{{ bottonValue }}</button>
        </view>
        <block v-if="list.length >= 0">
            <view class="loadOver" v-if="!loadOver">上拉加载更多...</view>
            <view class="loadOver" v-if="loadOver">数据已加载完全</view>
        </block>
    </view>
</template>

<script>
export default {
    data() {
        return {
            checkedList: [],
            cntSelected: 0,
            isSelectedAll: false,
            isSelecting: false,
            selectedIds: [] //选中行订单idlist
        };
    },
    props: {
        list: {
            type: Object,
            default: () => ({})
        },
        goods: {
            type: Array,
            default: () => []
        },
        loadOver: {
            type: Boolean,
            default: false
        },
        isShowDetail: {
            type: Boolean,
            default: true
        },
        isShowTrack: {
            type: Boolean,
            default: false
        },
        isAllowSelect: {
            type: Boolean,
            default: false
        },
        isSelectAllPriority: {
            type: Boolean,
            default: true
        },
        bottonValue: {
            type: String,
            default: '按钮'
        }
    },
    // 生命周期函数，可以为函数，或一个在methods段中定义的方法名
    beforeMount: function () {},
    moved: function () {},
    destroyed: function () {},
    methods: {
        // 订单详情
        onDetail: function (e) {
            const info = this.createInfo(e);
            uni.navigateTo({
                url: '../common/orderDetail/orderDetail?isOrder=true&info=' + info
            });
        },
        // 查看物流
        onTrack: function (item) {
            // let info = this.createInfo(e);

            // if (typeof info !== 'object') {
            //     info = JSON.parse(info);
            // } //运单号为空不可跳

            if (item.billCode) {
                uni.navigateTo({
                    url: '/pagesPackage/orderWay/index?billCode=' + item.billCode + '&expressNo=' + item.expressNo + '&phone=' + (item.sendcMobile || item.recMobile)
                });
            }
        },
        // 订单信息做成
        createInfo: function (e) {
            const index = parseInt(e.currentTarget.dataset.index);
            const list = this.list[index];
            let info = {
                tid: list.orderCode || list.tid,
                shopId: list.shopId,
                billCode: list.billCode,
                expressNo: list.expressNo,
                expressName: list.expressName
            };
            return JSON.stringify(info);
        },
        // 订单选择
        selectFunc: function (e) {
            if (this.isSelecting) {
                return;
            }

            this.setData({
                isSelecting: true
            });
            const index = parseInt(e.currentTarget.dataset.index);
            const count = this.checkedList[index] ? this.cntSelected - 1 : this.cntSelected + 1;
            this.checkedList[index] = this.checkedList[index] ? false : true;
            this.setData({
                cntSelected: count,
                isSelectedAll: count == this.list.length ? true : false,
                isSelecting: false
            });
        },
        // 单号复制
        orderCopy: function (e) {
            const index = parseInt(e.currentTarget.dataset.index);
            uni.setClipboardData({
                data: this.list[index].billCode,

                success(res) {}
            });
        },
        onAllselect: function () {
            if (this.isSelecting) {
                return;
            }

            this.setData({
                isSelecting: true
            });
            const array = this.list;
            const flg = this.isSelectAllPriority;
            const length = array.length;
            const total = this.cntSelected;
            var list = this.checkedList;
            var cntNew = 0;
            array.forEach((item, i) => {
                if (flg || (item.billStatus === 1 && item.orderStatus !== 3)) {
                    if (total < length || !total) {
                        list[i] = true;
                        ++cntNew;
                    } else {
                        list[i] = false;
                    }
                }
            });
            this.setData({
                isSelectedAll: cntNew < length ? false : true,
                checkedList: list,
                isSelecting: false,
                cntSelected: cntNew
            });
        },
        onDeliver: function () {
            this.selectRowChange();
            var myEventOption = {};
            this.$emit(
                'bottonEvent',
                {
                    detail: this.selectedIds
                },
                myEventOption
            );
        },

        //打印时给提示
        selectRowChange() {
            const that = this;
            var array = that.list;
            var checkedList = that.checkedList; //选中行、取消选中行处理

            that.setData({
                selectedIds: []
            });
            var newSelectedIds = new Array();
            checkedList.forEach((item, i) => {
                if (item) {
                    newSelectedIds.push(array[i].orderId);
                }
            });
            this.setData({
                selectedIds: newSelectedIds
            });
        }
    }
};
</script>
<style>
.loadOver {
    width: 100%;
    height: 70rpx;
    line-height: 70rpx;
    text-align: center;
    color: #999;
    font-size: 24rpx;
    background-color: #f2f4f7;
}

.info-box {
    margin-top: 20rpx;
    padding: 30rpx 0 30rpx 30rpx;
    background-color: #fff;
}

.info-box:last-child {
    margin: 20rpx 0 120rpx 0;
}

.info {
    display: flex;
    flex-direction: column;
}

.title {
    font-size: 24rpx;
    padding-bottom: 30rpx;
}

.header-left {
    flex: 3;
    color: #666;
}

.header-right {
    flex: 3;
    color: #333;
    float: right;
    padding-right: 30rpx;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
    max-width: 200rpx;
}

.x-line {
    height: 2rpx;
    background-color: #e6e6e6;
}

.rec {
    padding-top: 20rpx;
    display: flex;
    align-items: center;
}

.logo {
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    background: #ff8a00;
    margin-right: 30rpx;
    color: #fff;
    font-size: 22rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.rec-info {
    display: flex;
    flex-direction: column;
    color: #333;
    font-size: 26rpx;
    flex: 1;
}

.name {
    margin: 10rpx 0 10rpx 0;
    display: flex;
    align-items: center;
}

.recName {
    overflow: hidden;
    max-width: 310rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: inline-block;
    margin-right: 10rpx;
}

.name text {
    padding-top: 10rpx;
    font-weight: bold;
    font-size: 28rpx;
}

.express {
    margin: 0 30rpx;
    width: 180rpx;
    height: 52rpx;
    line-height: 52rpx;
    text-align: center;
    border-radius: 8rpx;
    border: 1px solid #999;
    font-size: 28rpx;
    color: #333;
    align-self: flex-end;
}

.btn120 {
    position: absolute;
    right: 30rpx;
    top: 50%;
    margin-top: -22rpx;
    width: 120rpx;
    height: 44rpx;
    line-height: 44rpx;
    text-align: center;
    font-size: 24rpx;
    padding: 0;
}

icon {
    vertical-align: middle;
    margin-right: 30rpx;
}

.font-copy {
    color: #999;
}

.copy-img {
    display: inline-block;
    position: relative;
    box-sizing: border-box;
    width: 24rpx;
    height: 24rpx;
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

.bottom {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 3;
    height: 100rpx;
    background-color: #fff;
    display: flex;
    align-items: center;
    box-shadow: 1rpx 1rpx 1rpx 1rpx #e6e6e6 inset;
    border-top: 1px solid #d9d9d9;
}

.bottom_left {
    flex: 1;
}

.bottom_icon {
    display: flex;
    align-items: center;
    padding-left: 30rpx;
}

.btn240 {
    width: 200rpx;
    line-height: 80rpx;
    height: 80rpx;
    font-size: 32rpx;
    border-radius: 10rpx;
    margin-right: 30rpx;
}

.btn240::after {
    border: none;
    border-radius: 0;
}

.noAll {
    font-size: 30rpx;
    line-height: 100rpx;
}

.isAll {
    font-size: 30rpx;
    color: #0f92f4;
}

.flex {
    display: flex;
}
</style>
