<template>
  <view class="checkwrapper">
    <view class="checkheader">
      <image mode="widthFix" src="https://fscdn.zto.com/fs41/M02/6A/7B/CgRReWPWK_KACIjGAAKaO-_xHh8948.png" />
    </view>
    <view class="contents">
      <CheckMobile />
      <Uneffectiveness v-if="status === 10" />
    </view>
  </view>
</template>
<script>
import Uneffectiveness from './uneffectiveness'
import CheckMobile from './checkMobile'

export default {
  components: {
    Uneffectiveness,
    CheckMobile
  },
  data() {
    return {
      status: 20
    }
  }
}
</script>

<style lang="scss">
page {
  background: #ffffff;
}
.checkwrapper {
  width: 100%;
  padding-bottom: 120rpx;
  .checkheader {
    width: 100%;
    height: 336rpx;
    overflow: hidden;
    image {
      display: block;
      width: 100%;
      height: 375rpx;
    }
  }
  .contents {
    width: 100%;
    background: #ffffff;
    border-radius: 32rpx;
    margin-top: -32rpx;
  }
}
</style>
