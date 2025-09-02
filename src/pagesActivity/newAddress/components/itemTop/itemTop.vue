<template>
  <view class="form-item">
    <view class="item-wrap item-wrap-sp">
      <view class="info">{{ mode === 13 || isSender ? '寄件人信息' : '收件人信息' }} </view>
      <view v-if="isShowBook" class="info-book" @tap="getWxAddress">
        <image
          class="info-book-img"
          src="https://fscdn.zto.com/fs41/M06/67/D6/CgRReWTcfZGAJpIAAAAIj_q8Byg794.png"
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
    },
    mode: {
      type: [Number, String],
      default: ''
    },
    isShowBook: {
      type: Boolean,
      default: true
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
  position: relative;
  &::after {
    position: absolute;
    content: '';
    left: -28rpx;
    right: 0;
    bottom: 0;
    height: 1rpx;
    background: $--color-line-light;
    z-index: 10;
  }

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
          width: 28rpx;
          height: 28rpx;
        }
        .book-txt {
          font-size: 28rpx;
          color: $--color-text-secondarys;
          margin-left: 4rpx;
        }
      }
    }
  }
}
</style>
