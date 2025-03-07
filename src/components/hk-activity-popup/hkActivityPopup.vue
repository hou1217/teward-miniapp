<!-- components/activity-popup.vue -->
<template>
  <uni-popup ref="popup" type="center" :is-mask-click="false">
    <view class="popup-container">
      <image
        src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:6c2910cf932143a583235b2d6d7d3afc.png"
        class="close-icon"
        @click="closePopup"
      />
      <view class="activity-time">活动截止时间： <text style="color: #FCA836">8</text> 天</view>
      <!-- 关闭图标 -->
      <image
        class="popup-btn"
        src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:1e3c92afbe23412eba57fa4adfe9bb3c.png"
        @click="handleSignUp"
      />
    </view>
  </uni-popup>
</template>

<script>
export default {
  props: {
    // 从父组件传入的活动时间
    activityTime: {
      type: String,
      default: '2023-12-31 23:59:59'
    }
  },
  data() {
    return {
      isSignedUp: false, // 报名状态
      info: null
    }
  },

  methods: {
    // 打开弹窗
    openPopup(info) {
      this.$refs.popup.open()
    },
    // 关闭弹窗
    closePopup() {
      this.$refs.popup.close()
    },
    // 处理报名
    handleSignUp() {
      uni.showToast({
        title: '报名成功！',
        icon: 'success'
      })
      this.isSignedUp = true
      this.$emit('signup-success')
      setTimeout(this.closePopup, 1500)
    }
  }
}
</script>

<style scoped>
.popup-container {
  width: 644rpx;
  height: 629rpx;
  position: relative;
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:be33f1af00db4332bc9baaaa4e8dab46.png');
  background-size: 100% 100%;
  display: flex;
  justify-content: center;
}

.popup-btn {
  width: 315rpx;
  height: 80rpx;
  z-index: 100;
  position: absolute;
  bottom: -40rpx;
}

.close-icon {
  width: 32rpx;
  height: 32rpx;
  position: absolute;
  top: 20rpx;
  right: 55rpx;
}
.activity-time {
  font-size: 32rpx;
  color: #333333;
  position: absolute;
  bottom: 50rpx;
}
</style>
