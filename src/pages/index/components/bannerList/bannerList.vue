<template>
  <view class="list">
    <image class="list-bg"
           src="https://fscdn.zto.com/fs8/M05/40/D2/CgRfYWOIPYGACA23AAA7HG2ygko916.png"></image>
    <view class="list-con">
      <view class="list-item"
            v-for="(item,index) in list"
            :key="index"
            @click.stop="goJump(item)">
        <image mode="widthFix"
               class="list-item-img"
               :src="item.imageUrl"></image>
        <text class="list-item-title">{{item.title}}</text>
        <image v-if="item.right"
               mode="widthFix"
               class="list-item-dot"
               :src="item.rightTips"></image>

      </view>
    </view>
  </view>
</template>

<script>

export default {
  name: 'excusive',
  props: {
    title: {
      type: String,
      default: ''
    },
    list: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {

    }
  },
  computed: {
  },

  created() {
    // 曝光大数据统计
  },
  methods: {
    goJump(e) {
      this.$emit('jump', e)
    },
    closeTip() {
      this.$emit('closeTip')
    }
  }
}
</script>

<style lang="scss" scoped>
.list {
  width: 750rpx;
  height: 228rpx;
  box-sizing: border-box;
  position: relative;
  border-radius: 24rpx;
  background: linear-gradient(
    90deg,
    rgb(243, 238, 222) 0%,
    rgb(247, 247, 247) 100%
  );
  .list-bg {
    position: relative;
    height: 100%;
    width: 100%;
    left: 0;
    top: 0;
    z-index: 0;
  }
  .list-con {
    position: absolute;
    height: 100%;
    width: 100%;
    left: 0;
    top: 0;
    z-index: 1;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    // align-items: center;
    padding-top: 34rpx;
  }
  .list-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    .list-item-img {
      width: 104rpx;
      height: 94rpx;
    }
    .list-item-title {
      height: 40rpx;
      font-size: 28rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #01112e;
      line-height: 40rpx;
      margin-top: 16rpx;
    }
    .list-item-dot {
      position: absolute;
      width: 70rpx;
      height: 37rpx;
      z-index: 20;
      top: -5rpx;
      right: -49rpx;
    }
  }
}
</style>
