<template>
  <view class="form-item">
    <view class="item-wrap item-wrap-sp">
      <view class="info">{{ isSender ? '寄件人信息:' : '收件人信息:' }} </view>
      <view class="info-book" @tap="getWxAddress">
        <image
          class="info-book-img"
          src="https://fscdn.zto.com/fs41/M02/4A/08/CgRReWTKCduAPw-HAAADhWgPpq4747.png"
          mode=""
        />
        <view class="book-txt">地址簿</view>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'itemTop',
  components: {},
  props: {
    isSender: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {}
  },
  mounted() {},

  methods: {
    getWxAddress() {
      this.$emit('getWxAddress')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.form-item {
  box-sizing: border-box;
  min-height: 111rpx;
  border-bottom: 1rpx solid $--color-line-light;

  .item-wrap {
    display: flex;
    align-items: flex-start;
    position: relative;
    &.item-wrap-sp {
      height: 111rpx;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-right: 28rpx;
      .info {
        color: $--color-button-weak;
        font-weight: $--font-weight-500;
        font-size: 28rpx;
      }

      .info-book {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        .info-book-img {
          width: 24rpx;
          height: 24rpx;
        }
        .book-txt {
          font-size: 26rpx;
          color: $--color-text-secondarys;
          margin-left: 4rpx;
        }
      }
    }
  }
}
</style>
