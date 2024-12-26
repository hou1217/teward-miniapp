<template>
  <send-popup
    ref="setShareNumber"
    class="set-share-number-pop"
    title="共享额度管理"
    :showClose="true"
    :isMh="true"
    :zIndex="1120"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <view class="form">
          <view class="column">
            <view class="column-left">共享方式</view>
            <view class="column-right">
              <view class="select-btn" :class="shareType === 1 ? 'active' : ''" @tap.stop.prevent="choose(1)"
                >无限额</view
              >
              <view class="select-btn" :class="shareType === 2 ? 'active' : ''" @tap.stop.prevent="choose(2)"
                >限定使用额度</view
              >
            </view>
          </view>
          <view v-if="shareType === 2" class="column">
            <view class="column-left">额度数量</view>
            <view class="column-right">
              <input v-model="number" class="number" type="number" placeholder="请输入额度数量" />
            </view>
          </view>
        </view>
      </view>
      <view class="footer">
        <view class="pop-footer-default-btn" @tap.stop.prevent="close">取消</view>
        <view class="pop-footer-primary-btn" @tap.stop.prevent="save">保存</view>
      </view>
    </template>
  </send-popup>
</template>
<script>
const app = getApp()
export default {
  props: {
    model: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      number: '',
      shareType: 1
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    choose(index) {
      this.shareType = index
    },
    save() {
      if (this.shareType === 2 && (this.number === '' || this.number === 0)) {
        uni.showToast({
          title: '请输入额度数量',
          mask: true,
          icon: 'none'
        })
        return
      }
      this.$emit('success')
      this.$emit('close')
    },
    open() {
      this.$nextTick(() => {
        this.$refs.setShareNumber.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    }
  }
}
</script>

<style scoped lang="scss">
.footer {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  padding: 20rpx 0;
  .pop-footer-default-btn {
    border-radius: 44rpx;
    width: 327rpx;
    border: 2rpx solid #e0e1e3;
    font-size: 32rpx;
    font-weight: 600;
    color: #1f2835;
    text-align: center;
    padding: 20rpx 0;
  }
  .pop-footer-primary-btn {
    border-radius: 44rpx;
    width: 327rpx;
    font-size: 32rpx;
    font-weight: 600;
    color: #ffffff;
    padding: 20rpx 0;
    background-color: #006aff;
    text-align: center;
  }
}
.content {
  padding: 28rpx 28rpx 93rpx 28rpx;
  border-bottom: 1rpx solid #ebeced;
  position: relative;
  .form {
    .column {
      display: flex;
      align-items: center;
      padding: 20rpx 0;
      .column-left {
        font-size: 28rpx;
        color: #5c626c;
        width: 170rpx;
      }
      .column-right {
        display: flex;
        align-items: center;
        flex: 1;
        .number {
          font-size: 28rpx;
        }
        .select-btn {
          font-size: 28rpx;
          color: #1f2835;
          border-radius: 351rpx;
          padding: 8rpx 32rpx;
          background: #f2f3f5;
          margin-right: 24rpx;
          &.active {
            background: #e6f0ff;
            color: #006aff;
          }
        }
      }
    }
  }
}
</style>
