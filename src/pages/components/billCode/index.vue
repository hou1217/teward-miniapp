<template>
    <!-- pages/components/orderBill/index.wxml -->
    <view class="orderBillComponent">
        <view>运单号</view>
        <input class="billCodeInput" @blur="handleCahangeInputValue" @confirm="handleCahangeInputValue" :value="inputValue" placeholder="请输入或扫描运单号" />
        <image class="orderBillScanImg" src="/static/pages/images/center7.png" @tap="handleScanBillCode"></image>
    </view>
</template>

<script>
// pages/components/orderBill/index.js
export default {
    data() {
        return {};
    },
    /**
     * 组件的属性列表
     */
    props: {
        inputValue: {
            type: String,
            default: ''
        } // 运单号
    },
    /**
     * 组件的方法列表
     */
    methods: {
        // 输入运单号
        handleCahangeInputValue(e) {
            this.$emit('handleScanBillCode', {
                detail: e.detail.value
            });
        },

        // 扫描运单号
        handleScanBillCode() {
            let self = this;
            uni.scanCode({
                success(res) {
                    console.log(res);

                    if (res.result) {
                        self.$emit('handleScanBillCode', {
                            detail: res.result
                        });
                    } else {
                        uni.showToast({
                            title: '未识别到运单号',
                            icon: 'none'
                        });
                    }
                }
            });
        }
    }
};
</script>
<style>
/* pages/components/orderBill/index.wxss */
.orderBillComponent {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
    padding: 20rpx 30rpx;
    font-size: 30rpx;
    color: #333;
}

.billCodeInput {
    width: 70%;
}

.orderBillScanImg {
    width: 40rpx;
    height: 41rpx;
}
</style>
