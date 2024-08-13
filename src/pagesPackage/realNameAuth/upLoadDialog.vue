<template>
  <view class="realnameDemowrap" v-if="isShowUp">
    <view class="realnameDemoinner">
      <view class="realclosed" @tap="onClosedDemo">×</view>
      <view class="realtitle">示例说明</view>
      <view v-if="imageKey === 'frontUrl'" class="idcardwrap">
        <image
          class="realicons"
          src="https://fscdn.zto.com/fs8/M03/F2/11/CgRRcWOjze2AdTnBAATBUGiyxEE201.png"
          mode="widthFix"
        ></image>
        <view class="realtips">
          <view class="tipone">1、请上传身份证人像面</view>
          <view class="tipone">2、证件信息清晰、完整、无遮挡</view>
          <view class="tipone">3、使用临时身份证的商家请选择从相册上传</view>
        </view>
      </view>
      <view v-else-if="imageKey === 'reverseUrl'" class="idcardwrap">
        <image
          class="realicons"
          src="https://fscdn.zto.com/fs8/M04/F2/11/CgRRcWOjzeCATOpkAATTdLEARqo899.png"
          mode="widthFix"
        ></image>
        <view class="realtips">
          <view class="tipone">1、请上传身份证国徽面</view>
          <view class="tipone">2、证件信息清晰、完整、无遮挡</view>
          <view class="tipone">3、使用临时身份证的商家请选择从相册上传</view>
        </view>
      </view>
      <view v-else class="idcardwrap">
        <view class="realtips" style="margin-top: 20rpx;">
          <view class="tipone">需真实拍摄，文字清晰边框完整无反光，不支持复印件，注意许可证需与营业执照匹配</view>
        </view>
        <image
          class="realicons"
          style="width: 496rpx;"
          src="https://fscdn.zto.com/fs8/M02/B6/9A/CgRfYWOjzT6AFTmMAA5R91z73BA936.png"
          mode="widthFix"
        ></image>
      </view>
      <view class="btnwraps">
        <view class="btnssaup" @tap="onUpLoad()">照片上传</view>
        <view class="btnssa" @tap="onPoto()">开始拍摄</view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    showUp: {
      type: Boolean,
      default: false
    },
    imageKey: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      isShowUp: this.showUp
    }
  },
  watch: {
    showUp(val) {
      console.log('val', val)
      this.isShowUp = val
    }
  },
  onLoad() {},
  methods: {
    onUpLoad(type) {
      this.$emit('onChooseImage', this.imageKey)
    },
    onPoto() {
      uni.navigateTo({
        url: `/pagesPackage/realNameAuth/openCamera?imageKey=${this.imageKey}`
      })
    },
    onClosedDemo() {
      this.isShowUp = false
      this.$emit('update:showUp', false)
    }
  }
}
</script>

<style lang="scss">
.realnameDemowrap {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  z-index: 999;
  .realnameDemoinner {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    background: #ffffff;
    border-radius: 24rpx 24rpx 0 0;
    overflow: hidden;
    padding: 0 56rpx 30rpx 70rpx;
    box-sizing: border-box;
    .realclosed {
      position: absolute;
      top: 20rpx;
      right: 20rpx;
      width: 56rpx;
      height: 56rpx;
      line-height: 56rpx;
      text-align: center;
      font-size: 48rpx;
      color: #999999;
      font-weight: lighter;
    }
    .realtitle {
      width: 100%;
      height: 90rpx;
      line-height: 90rpx;
      text-align: center;
      color: #333333;
    }
    .realicons {
      display: block;
      width: 529rpx;
      height: 334rpx;
      margin: 40rpx auto 0;
    }
    .realtips {
      width: 100%;
      margin-top: 32rpx;
      .tipone {
        font-size: 24rpx;
        font-weight: 400;
        color: #333333;
        line-height: 42rpx;
      }
    }
    .btnwraps {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      margin-top: 32rpx;
      .btnssa {
        width: 300rpx;
        height: 88rpx;
        line-height: 88rpx;
        background: #0659ee;
        border-radius: 44rpx;
        text-align: center;
        font-size: 32rpx;
        color: #ffffff;
        &:active {
          opacity: 0.7;
        }
      }
      .btnssaup {
        width: 300rpx;
        height: 88rpx;
        line-height: 84rpx;
        border-radius: 44rpx;
        border: 2rpx solid #0659ee;
        text-align: center;
        font-size: 32rpx;
        color: #0659ee;
        &:active {
          opacity: 0.7;
        }
      }
    }
  }
}
</style>
