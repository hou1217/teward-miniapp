<template>
  <block>
    <view class="send-footer-submit"
          catchtouchmove="true">
      <view class="submit-box">
        <view class="left-container"
              @click.stop="scanCodeToAddCloudPrinter">
          <text>扫码添加云打印机</text>
        </view>
        <view class="right-container"
              data-cloud-Print="1"
              v-if="!isSearch"
              @click.stop="startScan">
          <text>搜索蓝牙打印机</text>
        </view>
        <view class="right-container"
              v-else
              @click.stop="stopBluetoothDevicesDiscovery">
          <text>停止搜索</text>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
export default {
  name: 'bottomPrinter',
  props: {
    isSearch: {
      type: Boolean,
      default: false
    },
  },
  data() {
    return {

    }
  },
  methods: {
    scanCodeToAddCloudPrinter() {
      this.$emit('scanCodeToAddCloudPrinter')
    },
    startScan() {
      this.$emit('startScan')
    },
    stopBluetoothDevicesDiscovery() {
      this.$emit('stopBluetoothDevicesDiscovery')
    }
  }
}
</script>

<style lang="scss" scoped>
@import "@/scss/themeVar.scss";
.send-footer-submit {
  width: 100%;
  height: $--send-footer-height;
  z-index: 50;
  background: #fff;
  position: fixed;
  bottom: 0;
  padding-bottom: env(safe-area-inset-bottom);
  display: flex;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: -1rpx;
    right: 0;
    height: 1rpx;
    background: #e7e7e7;
  }
  .submit-box {
    margin: 0;
    padding: 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    .left-container {
      width: 336rpx;
      height: 80rpx;
      box-sizing: border-box;
      background: #ffffff;
      border: 2rpx solid #0659ee;

      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #0659ee;
      margin-right: 30rpx;
      display: flex;
      align-items: center;
      justify-content: center;

      border-radius: 10rpx;
    }
    .right-container {
      width: 336rpx;
      height: 80rpx;
      background: #0659ee;

      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #ffffff;

      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 10rpx;
    }

    .btn_bottom_fixed > button {
      width: 336rpx;
      height: 80rpx;
      line-height: 80rpx;
      border: 0;
      background-color: none;
      border-radius: 10rpx;
      font-size: 32rpx;
    }
  }
}
</style>
