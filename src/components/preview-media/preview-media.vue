<!--
 * @Author: Jason
 * @Date: 2021-09-16 09:39:22
 * @version: V1.0.0
 * @LastEditors: Jason
 * @LastEditTime: 2021-09-17 14:22:13
-->
<template>
  <view v-if="value" class="preview-media--container" @tap="closePreview">
    <view class="preview-media_indicator" :style="{ top: statusBarHeight }">
      {{ curIndex + 1 }}/{{ sourcesList.length }}
    </view>
    <image
      v-if="closeable"
      class="preview-media_close"
      src="https://fscdn.zto.com/fs21/M03/0C/16/CgRRhGFC5YOALxGSAAAhB0AxhLU764.png"
      @tap.stop="closePreviewByBtn"
    />
    <swiper
      class="preview-media_swiper"
      :touchable="false"
      :current="curIndex"
      :circular="loop"
      :duration="duration"
      @change="swipeChangeHandle"
      @animationfinish="resetScaleOfSources"
    >
      <swiper-item v-for="(item, idx) of sourcesList" :key="item.url" class="preview-media_swiper-item">
        <movable-area scale-area>
          <movable-view
            direction="all"
            :scale-value="item.scaleVal"
            :scale="scaleable"
            :scale-min="1"
            :scale-max="scaleMax"
            @scale="e => scaleHandle(e, idx)"
          >
            <view class="preview-media_swiper-item--wrapper">
              <template v-if="item.type === 'video'">
                <video
                  :id="'video_' + idx"
                  class="preview-media_swiper-item--image"
                  :src="item.url"
                  :poster="item.poster"
                  :enable-progress-gesture="false"
                  objectFit="fill"
                  :style="{ height: safeAreaHeight }"
                  @tap.stop=""
                ></video>
              </template>
              <template v-else>
                <image
                  class="preview-media_swiper-item--image"
                  :src="item.url"
                  :lazy-load="true"
                  mode="scaleToFill"
                  :style="{ height: safeAreaHeight }"
                  @tap.stop=""
                ></image>
              </template>
              <view class="preview-media_swiper-item--description">{{ item.description }}</view>
            </view>
          </movable-view>
        </movable-area>
      </swiper-item>
    </swiper>
    <view
      v-if="showIndicator && sourcesList.length > 1"
      class="preview-media_swiper--operate--icon prev"
      :class="{ hidden: !loop && curIndex === 0 }"
      @tap.stop="slideTo('prev')"
    >
      <slot name="prev">
        <image
          class="image"
          src="https://fscdn.zto.com/fs21/M02/F7/A3/CgRRhGFCsl2AZYjDAAAXVuiB_ic354.png"
          mode="aspectFit"
        />
      </slot>
    </view>
    <view
      v-if="showIndicator && sourcesList.length > 1"
      class="preview-media_swiper--operate--icon next"
      :class="{ hidden: !loop && curIndex === sourcesList.length - 1 }"
      @tap.stop="slideTo('next')"
    >
      <slot name="next">
        <image
          class="image"
          src="https://fscdn.zto.com/fs21/M03/F7/A3/CgRRhWFCsl2AaIVSAAAX44dT3Kc660.png"
          mode="aspectFit"
        />
      </slot>
    </view>
  </view>
</template>

<script>
/**
 * @title PreviewMedia 预览图片视频组件
 * @description 特殊说明：
 * 							1、该组件目前图片视频可展示区域大小宽高比取设计图宽高比（4/3），加载该组件时首先获取设备的宽度，然后根据宽高比动态计算展示区高度
 *							2、目前该组件暂不支持手势放大缩小预览
 * @property {Boolean} vModel (value) 是否显示预览组件
 * @property {Array} sources 需要预览的资源列表 ，格式 [{url:'',type:'',poster:'',description:""}]
 * @value {String} url  				必填 	  图片或视频的地址
 * @value {String} type  				非必填 	资源的类型，默认为图片,只有 image/video 两种类型
 * @value {String} poster  			非必填 	视频的封面图片
 * @value {String} description  非必填 	资源描述文言
 * @property {Number} current 当前显示的资源序号 ，从0开始
 * @property {Boolean} showIndicator 是否展示左右指示器
 * @property {Boolean} loop 是否采用衔接滑动，即播放到末尾后重新回到开头
 * @property {Boolean} closeable 是否展示关闭按钮
 * @property {Boolean} closeOnClickOverlay 点击蒙层是否关闭
 * @property {Boolean} scaleable 是否可以手指缩放
 * @property {Number} scaleMax 定义缩放倍数最大值 默认5
 * @event {Function} change  切换预览项时触发change事件，携带参数为{ current: xxx } current:Number类型，当前预览索引
 * @event {Function} scale  缩放过程中触发的事件，携带参数为{ x: xxx,y:xxx,scale:xxx }
 * @value {Number} x  				X轴方向偏移
 * @value {Number} y  				Y轴方向偏移
 * @value {Number} scale  		触发事件时的缩放倍数
 */
// 根据设计图 可查看区域的宽高比为4/3
const ASPECT_RATIO = 4 / 3 // 宽高比
export default {
  props: {
    // 是否展示组件
    value: {
      type: Boolean,
      default: false
    },
    // 需要预览的资源列表
    sources: {
      type: Array,
      required: true,
      default: () => []
    },
    // 当前显示的资源序号
    current: {
      type: Number,
      default: 0
    },
    // 是否展示左右指示器
    showIndicator: {
      type: Boolean,
      default: false
    },
    loop: {
      type: Boolean,
      default: true
    },
    closeable: {
      type: Boolean,
      default: false
    },
    closeOnClickOverlay: {
      type: Boolean,
      default: true
    },
    scaleable: {
      type: Boolean,
      default: true
    },
    scaleMax: {
      type: Number,
      default: 5
    }
  },
  data() {
    return {
      curIndex: 0,
      oldIndex: 0,
      duration: 0,
      sourcesList: [],
      timeId: null,
      statusBarHeight: 20,
      safeAreaHeight: `${Math.floor(375 / ASPECT_RATIO)}px`
    }
  },
  watch: {
    value(val) {
      // 当组件展示时，执行当前展示重置操作
      if (val) {
        console.log('展示', this.current)
        if (this.current > this.sources.length - 1) {
          this.curIndex = this.sources.length - 1
        } else {
          this.curIndex = this.current
        }
        this.oldIndex = this.curIndex
        this.duration = 500
      } else {
        this.duration = 0
      }
    },
    sources: {
      handler(val) {
        this.sourcesList = (val || []).map((i, idx) => {
          return { ...i, scaleVal: 1 }
        })
      },
      immediate: true,
      deep: true
    }
  },
  onReady() {
    const { windowWidth } = uni.getSystemInfoSync()
    this.safeAreaHeight = `${Math.floor(windowWidth / ASPECT_RATIO)}px`
    this.statusBarHeight = `${uni.getSystemInfoSync().statusBarHeight + 44}px`
  },
  methods: {
    closePreview() {
      if (!this.closeOnClickOverlay) return
      this.$emit('input', !this.value)
    },
    closePreviewByBtn() {
      this.$emit('input', !this.value)
    },
    swipeChangeHandle(e) {
      const { current } = e.detail
      // 轮播切换到当前页 有可能是左滑或者右滑，所以前后都需要判断
      let pre
      let next
      if (current === 0) {
        pre = this.sources.length
        next = current + 1
      } else if (current === this.sources.length) {
        pre = current - 1
        next = 0
      } else {
        pre = current - 1
        next = current + 1
      }
      this.stopPlaying(pre)
      this.stopPlaying(next)
      this.curIndex = current
      this.$emit('change', { current })
    },
    resetScaleOfSources(e) {
      const { current } = e.detail
      if (current !== this.oldIndex) {
        this.oldIndex = current
        this.$nextTick(() => {
          this.sourcesList = this.sourcesList.map(i => {
            if (i.old?.scale) {
              i.scaleVal = i.old.scale
              this.$nextTick(() => {
                i.scaleVal = 1
              })
            }
            return i
          })
        })
      }
    },
    /**
     * @description: 轮播切换时暂停视频播放
     * @param {Number} idx 索引
     */
    stopPlaying(idx) {
      const { type } = this.sources[idx] || {}
      if (type === 'video') {
        const videoContext = uni.createVideoContext(`video_${idx}`, this)
        videoContext.pause()
      }
    },
    slideTo(type = 'next') {
      if (type === 'prev') {
        if (this.curIndex === 0) {
          if (this.loop) {
            this.curIndex = this.sources?.length ? this.sources.length - 1 : 0
          }
        } else {
          this.curIndex -= 1
        }
      } else if (this.curIndex === this.sources.length - 1) {
        if (this.loop) {
          this.curIndex = 0
        }
      } else {
        this.curIndex += 1
      }
    },
    scaleHandle(e, idx) {
      if (this.timeId) {
        clearTimeout(this.timeId)
      }
      this.timeId = setTimeout(() => {
        const { scale, x, y } = e.detail
        console.log('缩放数据', e.detail, idx)
        this.sourcesList = this.sourcesList.map((i, index) => {
          if (idx === index) {
            i.old = {
              scale,
              x,
              y
            }
          }
          return i
        })
        this.$emit('scale', { scale, x, y })
      }, 100)
    }
  }
}
</script>

<style scoped lang="scss">
.preview-media--container {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 1);
  z-index: 999999;
  overflow: hidden;
  .preview-media_indicator {
    width: 100%;
    text-align: center;
    color: #ffffff;
    font-size: 32rpx;
    position: absolute;
    top: 10rpx;
    left: 0;
    z-index: 10;
  }
  .preview-media_close {
    width: 50rpx;
    height: 50rpx;
    position: absolute;
    top: 50rpx;
    right: 30rpx;
    z-index: 1;
  }

  .preview-media_swiper {
    width: 100%;
    height: 100%;

    &-item {
      movable-area,
      movable-view {
        width: 100%;
        height: 100%;
        box-sizing: border-box;
      }
      movable-view {
        display: flex;
        justify-content: center;
        align-items: center;
      }
      &--wrapper {
        width: 100%;
        box-sizing: border-box;
      }

      &--image {
        width: 100%;
        // 性能优化
        will-change: transform;
      }
      &--description {
        width: 100%;
        min-height: 50rpx;
        text-align: center;
        box-sizing: border-box;
        margin-top: 20rpx;
        font-size: 28rpx;
        color: #ffffff;
      }
    }
  }
  .preview-media_swiper--operate--icon {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    box-sizing: border-box;
    opacity: 1;
    transition: opacity 0.3s;
    // background-color: #ff4400;
    &.prev {
      left: 10rpx;
    }
    &.next {
      right: 10rpx;
    }
    &.hidden {
      opacity: 0.5;
    }
    .image {
      width: 80rpx;
      height: 80rpx;
    }
  }
}
</style>
