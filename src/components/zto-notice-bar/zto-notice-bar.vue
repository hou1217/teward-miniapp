<template>
  <view class="container" :class="type" :style="style">
    <view class="notice-icon" v-if="noticeIcon" @tap="$emit('click')">
      <view :class="noticeIcon"></view>
    </view>
    <view class="notice-icon-txt" v-if="noticeIconTxt">
      {{ noticeIconTxt }}
    </view>
    <view class="content-wrap" id="contentWrap">
      <view
        v-if="noticeText"
        class="content"
        id="content"
        :style="{ left: noticeText.length > 23 ? `${left}px` : 0, color: `${textColor}` }"
        @tap="$emit('click')"
        >{{ noticeText }}</view
      >
      <view v-if="$slots.content">
        <slot name="content"></slot>
      </view>
    </view>
    <view class="close-btn" v-if="closeBtn" @tap="$emit('close')">
      <image
        class="close-btn-img"
        src="https://fscdn.zto.com/fs41/M00/5C/4A/CgRReWbi7TGAT7FdAAACiDuedOI953.png"
        mode="aspectFit"
      />
    </view>
  </view>
</template>

<script>
export default {
  name: 'noticeBar',
  props: {
    // 类型: primary, danger, warning, info
    type: {
      type: String,
      default: 'warning'
    },
    noticeText: {
      type: String,
      default: ''
    },
    // 图标
    noticeIcon: {
      type: String,
      default: ''
    },
    // 提示
    noticeIconTxt: {
      type: String,
      default: '提示:'
    },
    // 是否支持 关闭按钮
    closeBtn: {
      type: Boolean,
      default: true
    },
    // 自定义样式
    style: {
      type: String,
      default: ''
    },
    // 是否支持滚动动画
    animate: {
      type: Boolean,
      default: false
    },
    // 字体颜色
    textColor: {
      type: String,
      default: ''
    }
  },
  watch: {
    noticeText() {
      this.init()
    }
  },
  mounted() {
    this.init()
  },
  unmounted() {
    clearInterval(this.timer)
  },
  data() {
    return {
      left: 0,
      initLeft: 0,
      initRight: 0,
      endLeft: 0,
      timer: null
    }
  },
  methods: {
    init() {
      if (!this.animate) {
        return
      }
      let count = 0
      const that = this
      uni
        .createSelectorQuery()
        .in(this)
        .select('#contentWrap')
        .boundingClientRect(rect => {
          count++
          this.initLeft = 0
          this.initRight = 0
          tryAnimate()
        })
        .exec()

      uni
        .createSelectorQuery()
        .in(this)
        .select('#content')
        .boundingClientRect(rect => {
          count++
          this.endLeft = -rect.width
          tryAnimate()
        })
        .exec()
      function tryAnimate() {
        if (count === 2) {
          that.animateEle()
        }
      }
    },
    animateEle() {
      clearInterval(this.timer)
      this.left = this.initLeft
      this.timer = setInterval(() => {
        if (this.left <= this.endLeft) {
          this.left = this.initLeft
        } else {
          this.left -= 1
        }
      }, 30)
    }
  }
}
</script>

<style scoped lang="scss">
@import './index';
</style>
