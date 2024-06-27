<template>
  <send-popup
    ref="guide"
    class="guide-pop"
    title="获取接收资格"
    :showClose="true"
    :isMh="true"
    :zIndex="110"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <view class="guide-list">
          <view class="guide-col" :class="hasShop ? 'select' : ''">
            <view class="guide-col-left">
              <image
                class="col-point"
                :src="
                  hasShop
                    ? 'https://fscdn.zto.com/fs41/M02/FA/22/CgRRbWZqj52AOKm-AAAEfrskEds465.png'
                    : 'https://fscdn.zto.com/fs41/M03/68/88/CgRReWZqj52AAdgTAAACynJNqMU946.png'
                "
              ></image>
              <view class="dashed"></view>
            </view>
            <view class="guide-col-right">
              <view class="col-title">第一步: 绑定兔喜门店</view>
              <view class="col-sub-title">当前管家账号需绑定兔喜门店（仅支持兔喜门店） </view>
              <view class="col-sub-button" @tap="goBindShop">去绑定</view>
            </view>
          </view>
          <view class="guide-col" :class="hasSite ? 'select' : ''">
            <view class="guide-col-left PT0">
              <image
                class="col-point"
                :src="
                  hasSite
                    ? 'https://fscdn.zto.com/fs41/M02/FA/22/CgRRbWZqj52AOKm-AAAEfrskEds465.png'
                    : 'https://fscdn.zto.com/fs41/M03/68/88/CgRReWZqj52AAdgTAAACynJNqMU946.png'
                "
              ></image>
              <view class="dashed"></view>
            </view>
            <view class="guide-col-right">
              <view class="col-title">第二步: 指定交件网点</view>
              <view class="col-sub-title">当前管家账号需指定交件网点</view>
              <view class="col-sub-button" @tap="goBindSite">去绑定</view>
            </view>
          </view>
          <view class="guide-col" :class="hasSignUp ? 'select' : ''">
            <view class="guide-col-left">
              <image
                class="col-point"
                :src="
                  hasSignUp
                    ? 'https://fscdn.zto.com/fs41/M02/FA/22/CgRRbWZqj52AOKm-AAAEfrskEds465.png'
                    : 'https://fscdn.zto.com/fs41/M03/68/88/CgRReWZqj52AAdgTAAACynJNqMU946.png'
                "
              ></image>
              <view class="dashed no-border"></view>
            </view>
            <view class="guide-col-right">
              <view class="col-title">第三步: 在兔喜APP报名“到店寄”业务</view>
              <view class="col-sub-title">报名路径：兔喜生活APP-运营管理-运营活动。已报名成功请刷新页面</view>
              <button
                v-if="!hasSignUp"
                size="mini"
                hover-class="col-sub-button-hover"
                class="col-sub-button-default"
                @tap="refresh"
              >
                刷新
              </button>
            </view>
          </view>
        </view>
      </view>
    </template>
  </send-popup>
</template>
<script>
const app = getApp()
export default {
  props: {
    hasShop: {
      type: Boolean,
      default: false
    },
    hasSite: {
      type: Boolean,
      default: false
    },
    hasSignUp: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      guide: ''
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    goBindSite() {
      if (this.hasSite) return
      this.close()
      uni.navigateTo({
        url: '/my/assignSite/index'
      })
    },
    goBindShop() {
      if (this.hasShop) return
      this.close()
      uni.navigateTo({
        url: '/my/shopVersion/index'
      })
    },
    open() {
      this.$nextTick(() => {
        this.$refs.guide.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    },
    refresh() {
      this.$emit('refresh')
      // this.close()
    }
  }
}
</script>

<style scoped lang="scss">
.PT0 {
  padding-top: 0 !important;
}
.content {
  .guide-list {
    padding: 54rpx 0;
    .guide-col {
      position: relative;
      display: flex;
      .guide-col-left {
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 12rpx 34rpx 0 34rpx;
        align-items: center;
        .col-point {
          width: 25rpx;
          height: 25rpx;
          position: absolute;
          top: 10rpx;
          left: 23rpx;
        }
        .dashed {
          &.no-border {
            border-left: none;
          }
          flex: 1;
          width: 1rpx;
          border-left: 1rpx dashed #cdcdcd;
        }
      }
      .guide-col-right {
        padding-bottom: 34rpx;
        padding-right: 34rpx;
      }
      &.select {
        .col-title {
          color: #999da3;
        }
        .col-sub-button {
          background: #cce1ff;
        }
      }
      .col-sub-button-default {
        border-radius: 44px;
        width: 224rpx;
        padding: 6rpx 0;
        text-align: center;
        border: 2rpx solid #e0e1e3;
        font-size: 28rpx;
        color: #1f2835;
        background-color: #ffffff;
        &::after {
          border: none;
        }
      }
      .col-sub-button-hover {
        background-color: #f8f8f8;
      }
      .col-sub-button {
        border-radius: 44px;
        width: 194rpx;
        padding: 18rpx 0;
        text-align: center;
        background: #006aff;
        font-size: 32rpx;
        color: #ffffff;
      }
      .col-title {
        font-size: 32rpx;
        font-weight: 600;
        color: #1f2835;
      }
      .col-sub-title {
        font-size: 28rpx;
        color: #999da3;
        padding-top: 16rpx;
        padding-bottom: 24rpx;
      }
    }
  }
}
</style>
