<template>
  <view class="excusive">
    <view v-if="title" class="excusive-title">{{ title }}</view>
    <view class="excusive-list">
      <view v-for="(item, index) in excusiveList" :key="index" class="item" @click.stop="excusiveJump(item)">
        <image mode="widthFix" class="item-img" :src="item.icon"></image>
        <text class="item-title">{{ item.title }}</text>
        <image
          v-if="item.right && item.key === 'mutilAfterSales'"
          mode="widthFix"
          class="list-item-dot"
          :src="item.rightTips"
        ></image>
        <image
          v-if="item.right && item.key === 'serviceWorker'"
          mode="widthFix"
          class="list-item-dot-two"
          :src="item.rightTips"
        ></image>
        <image
          v-if="item.showNewIcon"
          mode="widthFix"
          class="list-item-dot-new"
          :class="item.key === 'tuihuoquhui' ? 'list-item-dot-yuohui' : ''"
          :src="item.rightTips"
        ></image>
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
    excusiveList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {}
  },
  computed: {},

  created() {
    // 曝光大数据统计
  },
  methods: {
    excusiveJump(e) {
      this.$emit('excusiveJump', e)
    },
    closeTip() {
      this.$emit('closeTip')
    }
  }
}
</script>

<style lang="scss" scoped>
.excusive {
  width: 710rpx;
  height: auto;
  padding: 28rpx 0;
  margin: 0 auto;
  margin-top: 20rpx;
  background: #ffffff;
  border-radius: 24rpx;
  .excusive-title {
    padding-left: 28rpx;
    height: 34rpx;
    font-size: 30rpx;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-weight: 600;
    color: #01112e;
    line-height: 34rpx;
  }
  .excusive-list {
    height: auto;
    margin: 0 28rpx;
    margin-top: 4rpx;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    .item {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-top: 20rpx;
      width: 146rpx;
      height: 110rpx;
      position: relative;
      &:not(:nth-child(4n + 1)) {
        margin-left: 22rpx;
      }

      .item-img {
        width: 64rpx;
        height: 64rpx;
      }
      .item-title {
        margin-top: 12rpx;
        height: 33rpx;
        font-size: 24rpx;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #333333;
        line-height: 33rpx;
      }

      .list-item-dot {
        position: absolute;
        width: 38rpx;
        height: 36rpx;
        z-index: 20;
        top: -15rpx;
        right: 5rpx;
      }
      .list-item-dot-new {
        position: absolute;
        width: 38rpx;
        height: 36rpx;
        z-index: 20;
        top: -15rpx;
        right: 25rpx;
        &.list-item-dot-yuohui {
          width: 56rpx;
          right: 0;
        }
      }
      .list-item-dot-two {
        position: absolute;
        width: 48rpx;
        height: 36rpx;
        z-index: 20;
        top: -15rpx;
        right: -4rpx;
      }
    }
  }
}
</style>
