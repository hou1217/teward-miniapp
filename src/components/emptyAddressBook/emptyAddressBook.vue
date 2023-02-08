<template>
    <view class="container">
        <image class="img" src="https://fscdn.zto.com/fs1/M03/F8/85/wKhBFl3TgvWAXG6FAAA8Ej02f7Q381.png" />
        <view class="text">{{ text }}</view>
    </view>
</template>

<script>
export default {
    data() {
        return {};
    },
    props: {
        text: {
            type: String,
            default: '空空如也，新建一条吧'
        }
    }
};
</script>
<style>
.container {
    margin: 235rpx auto 0;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.img {
    width: 400rpx;
    height: 400rpx;
}

.text {
    margin-top: 32rpx;
    font-size: 34rpx;
    color: #666;
}
</style>
