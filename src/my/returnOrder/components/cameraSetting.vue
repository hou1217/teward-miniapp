<template>
  <!-- 自定义权限提示弹窗 -->
  <view v-if="showPermissionPopup" class="custom-modal-mask">
    <view class="custom-modal">
      <view class="modal-header">
        <text class="close-btn" @tap="closePopup">×</text>
      </view>
      <view class="modal-content">
        <text class="tip-text">相机权限被禁用，请到设置中开启</text>
        <text class="setting-btn" @tap="openAppSettings">设置</text>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'hintDialog',
  props: {},
  data() {
    return {
      dialogSwitch: false
    }
  },
  methods: {
    methods: {
      // 打开系统设置
      openAppSettings() {
        uni.openSetting({
          success: () => {
            this.closePopup()
          }
        })
      },

      // 关闭弹窗
      closePopup() {
        this.showPermissionPopup = false
      }
    }
  }
}
</script>
<style lang="scss">
.popup-container {
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  position: fixed;
  left: 0;
  top: 0;
  z-index: 110;
}
.popup-box {
  display: flex;
  flex-direction: column;
  width: 630rpx;
  min-height: 200rpx;
  background: #fff;
  border-radius: 24rpx;
  color: #333;
  box-sizing: border-box;
  position: absolute;
  left: 50%;
  top: 50%;
  margin-left: -315rpx;
  margin-top: -300rpx;
}

.popup-cont {
  padding: 30rpx 48rpx;
  box-sizing: border-box;
}

.img {
  display: block;
  margin: 0 auto;
  width: auto;
  height: auto;
}

.title {
  flex-grow: 1;
  line-height: 42rpx;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #333;
  font-size: 38rpx;
  font-weight: 600;
  padding-top: 26rpx;
}

.close-btn {
  position: absolute;
  top: 0;
  right: 0;
  padding: 31rpx 32rpx;
}

.content {
  flex: 1;
  padding: 30rpx 0;
  text-align: center;
  font-size: 32rpx;
  line-height: 52rpx;
  color: #333;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  box-sizing: border-box;
  .mobile {
    display: inline;
    margin: 0 10rpx;
    color: #0659ee;
  }
}

.popup-footer {
  height: 100rpx;
  display: flex;
  border-top: 1px solid #e5e5e5;
  box-sizing: border-box;
  justify-content: space-between;
  .btn {
    width: 50%;
    line-height: 100rpx;
    text-align: center;
    font-size: 36rpx;
    &.first {
      border-right: 1px solid #e5e5e5;
    }
    &.active {
      color: #0659ee;
    }
  }
}
</style>
