<template>
  <van-popup :show="visible" custom-class="popup" position="center" @close="hideModal" @click-overlay="hideModal">
    <view class="return-order-pop">
      <view class="return-order-area">
        <image
          :show-menu-by-longpress="true"
          class="return-order-image"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:5145977dce8a4c159b8f4ce497a38b90.png"
        ></image>
      </view>
      <view class="go-order-btn" @tap="goOrder">已了解，去下单</view>
    </view>
  </van-popup>
</template>
<script>
import vanPopup from '@/components/popup/index.vue'

export default {
  name: 'returnOrderPop',
  components: { vanPopup },
  data() {
    return {
      visible: false
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.visible = true
    })
  },
  methods: {
    hideModal() {
      this.visible = false
      this.$emit('close')
    },
    goOrder() {
      uni.setStorageSync('hasKnowReturnOrder', true)
      console.log(uni.getStorageSync('hasKnowReturnOrder'))
      uni.navigateTo({
        url: '/pagesPackage/newOrder/returnAndRetrievalOrder'
      })
      this.hideModal()
    }
  }
}
</script>

<style scoped lang="scss">
.return-order-pop {
  padding-top: 300rpx;
}
.return-order-image {
  width: 700rpx;
  height: 800rpx;
}
.go-order-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  text-align: center;
  font-size: 28rpx;
  color: #fff;
  background: #006aff;
  border-radius: 44rpx;
  margin: 0 auto;
  margin-top: 30rpx;
}
</style>
