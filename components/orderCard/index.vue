<template>
    <view class="order-card">
        <view class="header" @tap.stop.prevent="onCheck">
            <block v-if="showCheck" class="icon">
                <icon v-if="!check" class="icon" type="circle" size="15" />
                <icon v-if="check" class="icon" type="success" size="15" color="#0699EE" />
            </block>
            <text class="header-left ellipsis">{{ mode ? '下单：' + (order.orderdate || '') : '打印：' + (order.printDate || '') + '(' + (item.printCount || '') + ' 次)' }}</text>
            <text class="header-right ellipsis">寄：{{ order.sendMan || '' }}</text>
        </view>

        <view class="container">
            <view class="container-left">
                <view class="logo">收</view>
            </view>
            <view class="container-right ellipsis">
                <view v-if="order.billCode" class="billcode ellipsis">{{ order.expressName || '' }}：{{ order.billCode || '' }}</view>
                <view class="name ellipsis">{{ order.recMan || '' }} {{ order.recMobile || order.recPhone || '' }}</view>
                <view class="ellipsis">{{ order.recProvince }}-{{ order.receivCity }}-{{ order.receivCounty }}</view>
                <view class="ellipsis">{{ order.receivAddress }}</view>
                <view class="footer">
                    <view class="more-opt" @tap.stop.prevent="onMore">更多操作</view>
                    <view>已提交给快递员打印</view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {};
    },
    options: {
        multipleSlots: true
    },
    /**
     * 组件的属性列表
     */
    props: {
        showCheck: {
            type: Boolean,
            default: true
        },
        check: {
            type: Boolean,
            default: false
        },
        mode: {
            type: Boolean,
            default: true
        },
        order: {
            type: Object,
            default: null
        }
    },
    /**
     * 组件的方法列表
     */
    methods: {
        onCheck() {
            if (!this.showCheck) {
                return;
            }

            this.$emit('check');
        },

        onMore() {
            this.$emit('more');
        }
    },
    watch: {
        showCheck: {
            handler: function (newVal) {
                this.setData({
                    showCheck: newVal
                });
            },

            immediate: true
        },

        check: {
            handler: function (newVal) {
                this.setData({
                    check: newVal
                });
            },

            immediate: true
        },

        mode: {
            handler: function (newVal) {
                this.setData({
                    mode: newVal
                });
            },

            immediate: true
        },

        order: {
            handler: function (newVal) {
                this.setData({
                    order: newVal
                });
            },

            immediate: true,
            deep: true
        }
    }
};
</script>
<style>
.order-card {
    background-color: #fff;
    font-size: 24rpx;
    color: #666;
    width: 100%;
    padding-left: 30rpx;
}

.header {
    border-bottom: 2rpx solid #e6e6e6;
    display: flex;
    align-items: center;
    padding: 28rpx 30rpx 28rpx 0;
    margin-right: 30rpx;
}

.header-left {
    flex: 7;
}

.icon {
    width: 55rpx;
    padding-top: 4rpx;
}

.header-right {
    flex: 3;
    color: #333;
    text-align: right;
}

.ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.container {
    display: flex;
    padding: 18rpx 30rpx 18rpx 0;
    margin-right: 30rpx;
    align-items: center;
}

.container-left {
    width: 55rpx;
}

.container-right {
    flex: 1;
    font-size: 26rpx;
    line-height: 1.7;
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

.billcode {
    color: #333;
}

.name {
    color: #333;
    font-size: 28rpx;
    font-weight: bold;
}

.footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 20rpx;
}

.more-opt {
    font-size: 24rpx;
}
</style>
