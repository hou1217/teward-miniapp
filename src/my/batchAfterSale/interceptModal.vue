<template>
  <block>
    <!-- 授权弹窗 -->
    <van-popup
      :show="visible"
      custom-class="popup"
      position="center"
      @close="onCloseAuthPopup"
      @click-overlay="onCloseAuthPopup"
    >
      <view class="PrinterTotol">
        <view class="authText"
          >当前订单拦截费预冻结金额为￥{{
            price
          }}，确认发起拦截后会冻结此部分金额，拦截成功后，会解冻此金额并真实扣款</view
        >
        <view class="footer">
          <view class="btn" @click="onClose">取消</view>
          <view class="btn confirm" @click="onConfirm">确定发起拦截</view>
        </view>
      </view>
    </van-popup>
  </block>
</template>

<script>
import vanPopup from '@/components/popup/index'

export default {
  components: {
    vanPopup
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    price: {
      type: Number,
      default: 0
    }
  },
  methods: {
    onClose() {
      this.$emit('onClose')
    },
    onConfirm(e) {
      this.$emit('onConfirm')
    }
  }
}
</script>
<style lang="scss" scoped>
.popup {
  background: rgba(0, 0, 0, 0) !important;
}
.footer {
  display: flex;
  flex-direction: row;
  align-items: center;

  border-top: 1px solid #eee;
  margin-top: 30rpx;
  .btn {
    width: 50%;
    height: 80rpx;
    line-height: 80rpx;
  }
  .confirm {
    border-left: 1rpx solid #eee;
    color: #2989ff;
  }
}
.PrinterTotol {
  width: 600rpx;
  background-color: #fff;
  position: relative;
  padding-top: 40rpx;
  text-align: center;
  overflow: hidden;
  border-radius: 10rpx;
}
.closePopup {
  position: absolute;
  right: 20rpx;
  top: 20rpx;
  font-size: 60rpx;
  padding: 0 25rpx;
  color: #ccc;
}
.authText {
  font-size: 32rpx;
  color: #333333;
  margin: 0rpx 20rpx;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  background: #00bd64;
  color: #fff;
  margin: 50rpx auto;
}
.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}
</style>
