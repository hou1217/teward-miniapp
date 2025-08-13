<template>
  <!-- 安全区域适配 -->
  <cover-view class="custom-navbar" :style="navbarStyle">
    <!-- 状态栏占位 -->
    <cover-view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></cover-view>

    <!-- 导航内容区域 -->
    <cover-view class="nav-content" :style="{ height: capsuleInfo.height || 44 + 'px' }">
      <!-- 左侧操作 -->
      <cover-view class="nav-left" :class="firstPage ? 'isHome' : ''" @click="handleNavigation">
        <cover-image
          v-show="showBack"
          class="nav-icon"
          :class="!firstPage ? 'back' : ''"
          :src="
            firstPage
              ? 'https://fscdn.zto.com/fs21/M03/D0/F0/CgRRhGKUXrqAUVFEAAAJmDu12aY031.png'
              : 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:e5c5ac4668094410b47a3541262a5f80.png'
          "
          mode="aspectFit"
        />
      </cover-view>

      <!-- 标题区域 -->
      <cover-view class="nav-title" :style="titleStyle">
        {{ title }}
      </cover-view>

      <!-- 右侧操作 -->
      <cover-view class="nav-right">
        <text v-if="showShare" class="share-btn" @click="handleShare">分享</text>
      </cover-view>
    </cover-view>
  </cover-view>

  <!-- 占位块 -->
</template>

<script>
const SYSTEM_INFO = uni.getSystemInfoSync()

export default {
  props: {
    title: String,
    showBack: {
      type: Boolean,
      default: true
    },
    showShare: {
      type: Boolean,
      default: false
    },
    clickBackCallFn: {
      type: Function,
      default: () => {}
    }
  },
  data() {
    return {
      statusBarHeight: SYSTEM_INFO.statusBarHeight,
      menuButtonInfo: null,
      firstPage: false,
      navBarHeight: 128
    }
  },
  computed: {
    // 图标主题适配
    iconTheme() {
      return SYSTEM_INFO.theme === 'dark' ? 'white' : 'black'
    },

    // 导航栏总高度
    totalNavHeight() {
      return this.statusBarHeight + this.navBarHeight
    },

    // 动态样式计算
    navbarStyle() {
      return {
        paddingTop: `${SYSTEM_INFO.statusBarHeight}px`,
        height: `${this.navBarHeight}px`,
        backgroundColor: 'transparent'
      }
    }
  },
  mounted() {
    const pages = getCurrentPages()
    this.firstPage = pages.length <= 1
    this.getCapsuleInfo()
  },
  methods: {
    // 获取胶囊信息
    async getCapsuleInfo() {
      try {
        // 获取系统信息
        const systemInfo = uni.getSystemInfoSync()
        this.statusBarHeight = systemInfo.statusBarHeight

        // 获取胶囊按钮位置
        const menuButtonInfo = await wx.getMenuButtonBoundingClientRect()

        this.capsuleInfo = {
          width: menuButtonInfo.width,
          height: menuButtonInfo.height,
          left: menuButtonInfo.left,
          right: menuButtonInfo.right,
          top: menuButtonInfo.top,
          bottom: menuButtonInfo.bottom
        }

        // 计算导航栏总高度（公式）
        this.navBarHeight = (menuButtonInfo.top - this.statusBarHeight) * 2 + menuButtonInfo.height
      } catch (e) {
        console.error('获取失败，使用默认值', e)
        // 开发工具默认值
        this.capsuleInfo = {
          width: 87,
          height: 32,
          left: 290,
          top: 24
        }
        this.navBarHeight = 44
      }
    },
    goBack() {
      const pages = getCurrentPages()

      if (pages.length > 1) {
        uni.navigateBack({
          delta: 1
        })
      } else {
        uni.switchTab({
          url: '/pages/index/index'
        })
      }
    },
    // 导航操作
    handleNavigation() {
      this.$emit('clickBackCallFn', res => {
        if (res) {
          this.goBack()
        }
      })
    },

    // 多平台分享处理
    handleShare() {
      // #ifdef MP-WEIXIN
      wx.shareAppMessage({ title: this.title })
      // #endif
      // #ifdef APP-PLUS
      plus.share.sendWithSystem({ content: this.title })
      // #endif
    }
  }
}
</script>

<style lang="scss">
/* 核心样式 */
.custom-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  background: linear-gradient(180deg, #000000 0%, rgba(0, 0, 0, 0) 100%);
}

.nav-content {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 16rpx;
}

.nav-icon {
  width: 40rpx;
  height: 40rpx;
  &.back {
    width: 12rpx;
    height: 25rpx;
    margin-left: 21rpx;
  }
}
.isHome {
  width: 60rpx;
  height: 60rpx;
  border-radius: 30rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #afacac;
  .nav-icon {
    width: 35rpx;
    height: 35rpx;
  }
}

.nav-title {
  position: absolute;
  transform: translateX(-50%);
  font-size: 34rpx;
  white-space: nowrap;
  max-width: 60vw;
  overflow: hidden;
  text-overflow: ellipsis;
  left: 50%;
  color: #ffffff;
}

/* 安全区域适配 */
@supports (bottom: constant(safe-area-inset-bottom)) {
  .custom-navbar {
    padding-left: constant(safe-area-inset-left);
    padding-right: constant(safe-area-inset-right);
  }
}

@supports (bottom: env(safe-area-inset-bottom)) {
  .custom-navbar {
    padding-left: env(safe-area-inset-left);
    padding-right: env(safe-area-inset-right);
  }
}
</style>
