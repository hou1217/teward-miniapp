<template>
    <block>
        <view class="header-title">客户发货地：{{ protocolProv }}</view>

        <view class="price-list" v-for="(item, index) in proCustomerPriceRes" :key="index">
            <view class="name">
                <text v-for="(item, index1) in item.destinationNames" :key="index1">{{ item }}</text>
            </view>

            <view class="weight-price">
                <view class="first-weight">
                    首重：
                    <text class="price-num">{{ item.firstWeightPrice }} 元</text>
                </view>
                <view class="continue-weight">
                    续重：
                    <text class="price-num">{{ item.additionalWeightPrice }} 元</text>
                </view>
            </view>
        </view>
    </block>
</template>

<script>
// pages/agreement-price/index.js
import { getPriceSetting } from '../../utils/service';
export default {
    data() {
        return {
            protocolProv: '',
            proCustomerPriceRes: [],
            staffCode: ''
        };
    },
    onLoad(options) {
        this.setData({
            staffCode: options.staffCode
        });
        this.initPage();
    },
    methods: {
        initPage() {
            var params = {
                staffCode: this.staffCode
            };
            getPriceSetting({
                request: JSON.stringify(params)
            }).then((res) => {
                if (res.status) {
                    this.setData({
                        protocolProv: res.result.protocolProv,
                        proCustomerPriceRes: res.result.proCustomerPriceRes
                    });
                }
            });
        }
    }
};
</script>
<style>
.header-title {
    height: 96rpx;
    background-color: #fff;
    line-height: 96rpx;
    padding-left: 30rpx;
    font-size: 32rpx;
}

.price-list {
    background-color: #fff;
    margin-top: 30rpx;
    padding: 30rpx;
}

.price-list .name {
    font-size: 30rpx;
}
.price-list .name text {
    display: inline-block;
    margin-right: 6rpx;
}

.weight-price {
    display: flex;
    align-items: center;
    margin-top: 20rpx;
    font-size: 30rpx;
}

.first-weight {
    margin-right: 40rpx;
}

.price-num {
    font-weight: 600;
}
</style>
