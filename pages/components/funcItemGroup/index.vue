<template>
    <view class="titleContainer">
        <view class="toolsTitle">
            <view class="tools">{{ title }}</view>
        </view>
        <view class="vContainer">
            <view class="vItemContainer" :data-index="index" @tap.stop.prevent="onTapItem" v-for="(item, index) in items" :key="index">
                <image class="funcImage" :src="item.image" />

                <text>{{ item.title }}</text>
            </view>
        </view>
    </view>
</template>

<script>
// pages/components/funcItemGroup/index.js
export default {
    data() {
        return {};
    },
    /**
     * 组件的属性列表
     */
    props: {
        /** 图片、标题对象数组
   * @example
   * [{
    image: '/pagesPackage/pages/images/custom/myProblem.png',
    title: '我的问题件',
  }]
   */
        items: {
            type: Array,
            default: () => []
        },
        // 标题
        title: {
            type: String,
            default: ''
        }
    },
    /**
     * 组件的方法列表
     */
    methods: {
        onTapItem: function (event) {
            let index = event.currentTarget.dataset;
            this.$emit('onTapItem', {
                detail: index
            });
        }
    }
};
</script>
<style>
.titleContainer {
    background: #fff;
    margin: 20rpx 0;
    border-radius: 8rpx;
}

.toolsTitle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx;
}

.tools {
    font-weight: bold;
    color: #4a4a4a;
    font-size: 30rpx;
}

.vContainer {
    
    background: #fff;
    color: #4a4a4a;
    font-size: 24rpx;
    display: flex;
	flex-wrap: wrap;
}

.vItemContainer {
    height: 172rpx;
    width: 25%;
    display: flex;
    flex-direction: column;
    /* justify-content: center; */
    align-items: center;
}

.funcImage {
    width: 88rpx;
    height: 88rpx;
    margin-bottom: 14rpx;
    margin-top: 12rpx;
}
</style>
