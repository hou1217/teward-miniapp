<template>
  <send-popup ref="popup" :bgColor="bgColor" :isMh="true" title="批量识别示例">
    <template slot="content">
      <view class="content">
        <view class="content-box">
          <view class="success-tips">
            <view class="tips-top">正确示例：使用“；”间隔多条地址</view>
            <view class="tips-m"
              >张三 18589809876 上海市青浦区华南路126号3楼201；张三 18589809876 上海市青浦区华南路126号3楼201；</view
            >
            <view class="tips-b">可识别 2 条完整地址</view>
          </view>
          <view class="err-tips">
            <view class="tips-top">错误示例：直接粘贴多条地址</view>
            <view class="tips-m"
              >张三 18589809876 上海市青浦区华南路126号3楼201张三18589809876上海市青浦区华南路126号3楼201</view
            >
            <view class="tips-b">可识别出 1 条地址</view>
          </view>
        </view>
        <view class="content-space"></view>
        <view class="content-btn-list">
          <view
            v-for="(item, index) in btnList"
            :key="index"
            class="btn"
            :class="btnList.length === 1 ? 'btn-single' : ''"
            @tap="triggerEvent(item)"
          >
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
    numChecked: {
      type: String,
      default: ''
    }
  },
  data() {
    return {}
  },
  computed: {},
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

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.content {
  width: 100%;
  height: auto;
  position: relative;
  overflow: hidden;
  .content-box {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #f0f4fa;
    .success-tips,
    .err-tips {
      width: 686rpx;
      height: 282rpx;
      box-sizing: border-box;
      border-radius: 16rpx;
      background: #ffffff;
      margin-top: 0 auto;
      margin-top: 20rpx;
      padding-bottom: 20rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-direction: column;
      .tips-top {
        width: 402rpx;
        height: 46rpx;
        line-height: 46rpx;
        text-align: center;
        background: rgba(55, 194, 27, 0.1);
        border-radius: 0 0 12rpx 12rpx;
        color: $--color-success;
        font-size: 24rpx;
        color: $--color-success;
      }
      .tips-m {
        width: 638rpx;
        height: 108rpx;
        font-size: 28rpx;
        line-height: 36rpx;
        color: $--color-text-secondarys;
      }
      .tips-b {
        color: $--color-text-primarys;
        font-size: 28rpx;
        height: 36rpx;
        line-height: 36rpx;
        font-weight: 500;
        text-align: center;
      }
    }
    .success-tips {
      margin-top: 30rpx;
    }
    .err-tips {
      margin-bottom: 30rpx;
      .tips-top {
        background: rgba(255, 153, 0, 0.1);
        color: #ff9900;
      }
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
      &.btn-single {
        width: 686rpx;
        height: 88rpx;
        background: #006aff;
        .btn-txt {
          color: #fff;
        }
      }
      .btn-txt {
        color: #0659ee;
        font-size: 32rpx;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
      }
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
