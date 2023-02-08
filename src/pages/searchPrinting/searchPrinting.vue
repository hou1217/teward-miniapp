<template>
    <view>
        <view class="box">
            <view class="icon_box" @tap.stop.prevent="onSearch">
                <icon class="icon" type="search" size="18"></icon>
            </view>
            <view class="image_box" @tap.stop.prevent="onScan">
                <image class="image" src="/static/pages/images/center7.png"></image>
            </view>
            <input
                class="input"
                :value="value"
                placeholder-class="placeholder"
                placeholder="输入运单号/订单号/收件人/手机号查询"
                confirm-type="搜索"
                @input="onInput"
                @confirm="onSearch"
            />
        </view>

        <print
            id="printing"
            :search-value="value"
            :print="print"
            @more="moreEvent"
            @empty="emptyEvent"
            @printer="printerEvent"
            @detail="detailEvent"
            @face="faceEvent"
            @openEface="openEfaceEvent"
        ></print>

        <!-- 更多操作 -->
        <moreOperations id="moreOperations" @refresh="refreshEvent"></moreOperations>

        <!-- 数据为空时 -->
        <empty :is-empty="isEmpty"></empty>
    </view>
</template>

<script>
import empty from '../components/empty/empty';
import print from '../components/print/print';
import moreOperations from '../components/moreOperations/moreOperations';
export default {
    components: {
        empty,
        print,
        moreOperations
    },
    data() {
        return {
            value: '',
            print: true,
            isEmpty: false
        };
    },
    onReady: function () {
        //获得printing组件
        this.printing = this.$mp.page.selectComponent('#printing');
        this.moreOperations = this.$mp.page.selectComponent('#moreOperations');
    },
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '待打印'
        });
    },
    onPullDownRefresh: function () {
        this.printing.onPullDownRefreshEvent();
    },
    onReachBottom: function () {
        this.printing.onReachBottomEvent();
    },
    methods: {
        onInput: function (e) {
            this.setData({
                value: e.detail.value
            });
        },

        // 搜索
        onSearch: function () {
            this.printing.dataInitialization();
            this.printing.selectNoPrintOrderList();
        },

        onScan: function (e) {
            uni.scanCode({
                success: (res) => {
                    this.setData({
                        value: res.result
                    });
                    this.printing.dataInitialization();
                    this.printing.selectNoPrintOrderList();
                }
            });
        },

        // 订单详情
        detailEvent: function (e) {
            uni.navigateTo({
                url: '../printingDetail/printingDetail?list=' + JSON.stringify(e.detail.list)
            });
        },

        // 更多操作
        moreEvent: function (e) {
            this.moreOperations.onMore({
                ind: e.detail.ind,
                submit: e.detail.submit,
                eface: e.detail.eface,
                repeat: false,
                list: e.detail.list
            });
        },

        // 取消订单
        refreshEvent: function () {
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
        openEfaceEvent: function () {
            this.moreOperations.onGetFaceList({
                print_select_eface: true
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

        faceEvent() {
            console.log('占位：函数 faceEvent 未声明');
        }
    }
};
</script>
<style>
.box {
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    z-index: 1;
    width: 100%;
    padding: 20rpx 30rpx;
    box-sizing: border-box;
    background-color: #f5f5f5;
}
.icon_box,
.image_box {
    position: absolute;
    top: 20rpx;
    width: 70rpx;
    height: 70rpx;
}
.icon_box {
    left: 30rpx;
}
.image_box {
    right: 30rpx;
}
.icon,
.image {
    position: absolute;
    top: 50%;
    left: 50%;
}
.icon {
    margin-left: -18rpx;
    margin-top: -18rpx;
}
.image {
    margin-left: -17rpx;
    margin-top: -19rpx;
    width: 34rpx;
    height: 38rpx;
}
.input {
    width: 100%;
    height: 70rpx;
    line-height: 70rpx;
    padding: 0 70rpx;
    box-sizing: border-box;
    background-color: #fff;
    color: #333;
    font-size: 30rpx;
    border-radius: 8rpx;
}
.placeholder {
    color: #666;
    font-size: 30rpx;
}
</style>
