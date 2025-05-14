<template>
  <view class="scan-guide-container">
    <!-- 标题区域 -->
    <view class="header">
      <text class="title">扫描退货登记二维码</text>
    </view>

    <!-- 电脑端操作指引 -->
    <view class="computer-steps">
      <img
        src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:6eb76739c0274bfbb49fd8992c68d7bf.png"
        class="title-img"
      />
      <view class="text" style="margin-bottom: 32rpx;"
        >退货单扫描功能可帮助您快速登记退货快递信息，自动关联识别对应售后单，提升退货处理效率</view
      >
      <img
        src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:754444c36463432c9fe698b3149d4965.png"
        class="title-img"
        @click="previewImage"
      />
      <view class="text"
        >1、电脑端登录快递管家，找到并打开手机端扫描登记页面路径：电商版(新版)-店铺评分管理-退货包裹</view
      >

      <image
        src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:c647a87d328d46c3b65a5773db42ffa6.png"
        mode="widthFix"
        class="step-image"
        @click="previewImage"
      />
      <view class="text">2、使用手机微信扫描电脑端展示的登记二维码</view>

      <!-- 示例图片区域 -->
    </view>

    <!-- 扫码绑定按钮 -->
    <view class="footer-btn">
      <button class="scan-btn" :style="{ backgroundColor: btnColor }" :disabled="scanning" @click="handleScan">
        {{ scanning ? '扫描中...' : '扫码绑定' }}
        <uni-icons v-if="!scanning" type="scan" size="18" color="#fff" />
      </button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      btnColor: '#1890FF',
      scanning: false
    }
  },
  methods: {
    // 扫码绑定处理
    handleScan() {
      this.scanning = true

      uni.scanCode({
        scanType: ['qrCode'],
        success: res => {
          console.log('扫码结果:', res)
          this.$emit('scan-success', res.result)
        },
        fail: err => {
          console.error('扫码失败:', err)
          uni.showToast({ title: '扫码失败，请重试', icon: 'none' })
        },
        complete: () => {
          this.scanning = false
        }
      })
    },

    // 预览示例图片
    previewImage() {
      uni.previewImage({
        urls: [
          'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:c647a87d328d46c3b65a5773db42ffa6.png'
        ],
        current: 0
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.scan-guide-container {
  padding: 24rpx;
  background: #fff;
  min-height: 100vh;
  border-top-left-radius: 24rpx;
  border-top-right-radius: 24rpx;

  .header {
    .title {
      display: block;
      font-size: 36rpx;
      font-weight: 500;
      color: #333;
      margin-bottom: 16rpx;
      text-align: center;
    }
    .sub-title {
      font-size: 26rpx;
      color: #666;
    }
  }

  .computer-steps {
    padding: 32rpx;
    .title-img {
      width: 110rpx;
      height: 28rpx;
    }
    .text {
      color: #1f2835;
      font-size: 28rpx;
      margin-top: 10rpx;
    }
  }

  .footer-btn {
    position: fixed;
    bottom: 64rpx;
    left: 24rpx;
    right: 24rpx;

    .scan-btn {
      height: 88rpx;
      line-height: 88rpx;
      border-radius: 44rpx;
      color: #fff;
      font-size: 32rpx;
      display: flex;
      justify-content: center;
      align-items: center;

      &[disabled] {
        background-color: #ccc !important;
      }

      ::v-deep .uni-icons {
        margin-left: 12rpx;
      }
    }
  }
  .step-image {
    width: 100%;
    height: 458rpx;
    margin-top: 10rpx;
  }
}
</style>
