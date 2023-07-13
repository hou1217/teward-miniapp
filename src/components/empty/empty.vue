<template>
    <view class="container" v-if="!isEmpty">
        <image class="img" src="https://fscdn.zto.com/fs1/M02/F8/85/wKhBFl3TgvSABIiTAAB9MrlGVJw975.png"></image>
        <view class="text">{{ textTop }}</view>
        <view class="text">{{ textBottom }}</view>
    </view>
</template>

<script>
export default {
    data() {
        return {};
    },
    props: {
        textTop: {
            type: String,
            default: '亲，您的订单记录为空'
        },
        textBottom: {
            type: String,
            default: '换个条件重新查询试试'
        },
        isEmpty: {
            type: Boolean,
            default: true
        }
    }
};
</script>
<style>
.img {
    display: block;
    width: 392rpx;
    height: 368rpx;
    margin: 160rpx auto 30rpx;
}

.text {
    margin: 0 auto;
    text-align: center;
    font-size: 32rpx;
    color: #666;
}
</style>
