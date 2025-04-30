<template>
  <view class="applysucesswrap">
    <view class="applystate">
        <image src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/5632959d8f054711a93d36e62e78456e.png" mode="widthFix" lazy-load="false"></image>
        <text>报名成功</text>
    </view>
    <view class="alertwrap">仅用于“中通优惠寄”的预充运费，可用于运费扣除提现 预充运费后即可享受优惠寄服务</view>
  </view>
</template>

<script>
export default {
    name: 'applySucess',
    methods: {}
}
</script>

<style lang="scss" scoped>
.applysucesswrap {
    width: 100%;
    background: #F5F8FC;
    padding: 40rpx 80rpx 6rpx;
    box-sizing: border-box;
    .applystate {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        font-size: 32rpx;
        color: #00162E;
        image{
            width: 50rpx;
            height: 50rpx;
            margin-right: 8px;
        }
    }
    .alertwrap {
        font-size: 24rpx;
				line-height: 34rpx;
        text-align: center;
        color: #999DA3;
				margin-top: 16rpx;
    }
}
</style>