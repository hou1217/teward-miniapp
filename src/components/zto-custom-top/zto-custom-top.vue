<template>
  <view>
    <view
      class="custom-top"
      :class="pageName"
      :style="[
        {
          height: titleBarInfo && titleBarInfo.totalBarHeight + 'rpx',
          position: isFixed ? 'fixed' : 'relative'
        },
        backgroundColor ? { backgroundColor: backgroundColor } : null,
        backgroundUrl ? { backgroundImage: `url(${backgroundUrl})` } : null
      ]"
    >
      <view class="status-bar" :style="{ height: titleBarInfo && titleBarInfo.statusBarHeight + 'rpx' }"></view>
      <view class="title-bar" :style="{ height: titleBarInfo && titleBarInfo.titleBarHeight + 'rpx' }">
        <view v-if="pageType === 'inside'" class="title-btn" @tap="pageBack">
          <!-- #ifdef MP-WEIXIN -->
          <view
            class="back"
            :class="
              firstPage
                ? skin === 'white'
                  ? 'icon-common-home-white home'
                  : 'icon-common-home-black home'
                : skin === 'white'
                ? 'icon-common-back-white'
                : 'icon-common-back-black'
            "
          ></view>
          <!-- #endif -->
        </view>
        <view
          v-if="title"
          class="title"
          :class="[{ 'title-left': titleLeft }, { 'ios-font': mobileType === 'ios' }]"
          :style="[color ? { color: color } : null]"
          >{{ title || '' }}</view
        >
        <view v-if="pageType === 'inside'" class="title-perch"></view>
        <!-- #ifndef MP-TOUTIAO -->
        <view v-if="titleIcon" class="title-logo">
          <view class="logo">
            <image class="logo-image" :src="titleIcon" alt="logo"></image>
          </view>
        </view>
        <!-- #endif -->
      </view>
    </view>
    <view v-if="isFixed" :style="{ height: titleBarInfo && titleBarInfo.totalBarHeight + 'rpx' }"></view>
  </view>
</template>

<script>
import { getPlatform } from '@/utils/compatible'
import { getMobileType } from '@/utils/util'

export default {
  props: {
    pageName: {
      type: String,
      default: ''
    },
    title: {
      type: String, // 导航栏title
      default: ''
    },
    titleIcon: {
      type: String,
      default: ''
    },
    color: {
      // 字体颜色
      type: String,
      default: '#000'
    },
    backgroundColor: {
      // 背景色
      type: String,
      default: '#FFFFFF'
    },
    backgroundUrl: {
      type: String,
      default: ''
    },
    pageType: {
      type: String,
      default: ''
    },
    isFixed: {
      type: Boolean,
      default: true
    },
    skin: {
      type: String,
      default: 'black'
    },
    titleBarInfo: {
      type: Object,
      default() {
        return {
          totalBarHeight: 128,
          statusBarHeight: 40,
          titleBarHeight: 88
        }
      }
    }
  },
  data() {
    return {
      titleLeft: false,
      firstPage: false,
      mobileType: ''
    }
  },
  mounted() {
    const pages = getCurrentPages()
    this.firstPage = pages.length <= 1
    this.titleLeft = getPlatform() === 'alipay'
    console.log('title', this.title)
    this.iosFont()
  },
  methods: {
    pageBack() {
      const pages = getCurrentPages()
      if (pages.length > 1) {
        uni.navigateBack({
          delta: 1
        })
      } else {
        uni.switchTab({
          url: 'pages/index/index'
        })
      }
    },
    // returnBackIcon() {
    //   let iconClass
    //   const pages = getCurrentPages()
    //   if (pages.length > 1) {
    //     iconClass = skin === 'white' ? 'icon-common-back-white' : 'icon-common-back-black'
    //   } else {
    //     iconClass = skin === 'white' ? 'icon-common-home-white' : 'icon-common-home-black'
    //   }
    //   return iconClass
    // },
    iosFont() {
      const mobile = getMobileType()
      this.mobileType = mobile.mobileType
    }
  }
}
</script>

<style lang="scss" scope>
.custom-top {
  width: 100vw;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 99999;
  display: flex;
  flex-direction: column;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: left top;

  &.check {
    background: linear-gradient(270deg, #009ceb 0%, #0078ff 100%);
  }

  .title-bar {
    width: 100vw;
    position: relative;
    display: flex;

    .title {
      text-align: center;
      flex: 1;
      width: 100%;
      height: 100%;
      font-size: 34rpx;
      color: #000;
      display: flex;
      align-items: center;
      justify-content: center;

      &-left {
        justify-content: flex-start;
        margin-left: 30rpx;
        font-weight: 500;
      }

      &.ios-font {
        font-size: 30rpx;
        font-weight: bold;
      }
    }

    .title-logo {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;

      .logo {
        width: 166rpx;
        height: 32rpx;
        margin-left: 30rpx;

        .logo-image {
          width: 100%;
          height: 100%;
        }
      }
    }

    .title-btn {
      width: 40rpx;
      position: relative;

      .back {
        width: 36rpx;
        height: 36rpx;
        position: absolute;
        left: 30rpx;
        top: 50%;
        margin-top: -18rpx;

        &.home {
          width: 58rpx;
          height: 58rpx;
          margin-top: -29rpx;
        }
      }
    }

    .title-perch {
      width: 100rpx;
    }
  }
}
</style>
