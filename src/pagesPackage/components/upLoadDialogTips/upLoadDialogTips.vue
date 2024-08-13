<template>
  <send-popup ref="popup" :bgColor="bgColor" title="示例类型">
    <template slot="content">
      <view class="content">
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
          <view class="realtipsT">
            <view class="tipone">需真实拍摄，文字清晰边框完整无反光，不支持复印件，注意许可证需与营业执照匹配</view>
          </view>
          <image
            class="realicons"
            style="width: 496rpx;margin-bottom:20rpx;"
            src="https://fscdn.zto.com/fs8/M02/B6/9A/CgRfYWOjzT6AFTmMAA5R91z73BA936.png"
            mode="widthFix"
          ></image>
        </view>
        <view class="content-space"></view>
        <view class="content-btn-list">
          <view v-for="(item, index) in btnList" :key="index" class="btn" @tap="triggerEvent(item)">
            <text class="btn-txt">{{ item.name }}</text>
          </view>
        </view>
      </view>
    </template>
  </send-popup>
</template>

<script>
export default {
  props: {
    btnList: {
      type: Array,
      default: () => []
    },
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
  computed: {},
  watch: {
    showUp(val) {
      console.log('val', val)
      this.isShowUp = val
    }
  },
  onLoad() {},
  methods: {
    open() {
      this.$nextTick(() => {
        this.$refs.popup.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$refs.popup.close()
      })
    },
    triggerEvent(item) {
      this.close()
      if (item && item.event) {
        this.$emit(item.event)
      }
    }
  }
}
</script>

<style lang="scss">
.content {
  width: 100%;
  height: auto;
  position: relative;
  overflow: hidden;
  .idcardwrap {
    width: 100%;
    box-sizing: border-box;
    .realicons {
      display: block;
      width: 529rpx;
      height: 334rpx;
      margin: 27rpx auto 0;
    }
    .realtips {
      // width: 100%;
      margin-top: 24rpx;
      padding-left: calc((100% - 509rpx) / 2);
    }
    .tipone {
      font-size: 24rpx;
      font-weight: 400;
      color: #333333;
      line-height: 42rpx;
    }

    .realtipsT {
      width: 580rpx;
      margin: 20rpx auto 0;
    }
  }
  .content-space {
    height: 130rpx;
  }
  .content-btn-list {
    position: absolute;
    height: 130rpx;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: row;
    background: #ffffff;
    .btn {
      display: flex;
      align-items: center;
      justify-content: center;
      // position: relative;

      width: 300rpx;
      height: 88rpx;
      box-sizing: border-box;
      background: #ffffff;
      border-radius: 44rpx;
      border: 1px solid #0659ee;

      .btn-txt {
        color: #0659ee;
        font-size: 32rpx;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
      }
      // &:nth-child(1)::after {
      //   position: absolute;
      //   content: '';
      //   width: 2rpx;
      //   height: 34rpx;
      //   background: #e6e6e6;
      //   // z-index: 51;
      //   top: 50%;
      //   right: 0;
      //   transform: translateY(-50%);
      // }
    }
    .btn:not(:first-child) {
      margin-left: 34rpx;
      background: #0659ee;
      display: flex;
      align-items: center;
      justify-content: center;
      .btn-txt {
        color: #fff;
        font-size: 32rpx;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
      }
    }
  }
}
</style>
