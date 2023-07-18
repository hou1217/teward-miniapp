<template>
  <view v-show="url" class="image-cutter">
    <view class="body">
      <image
        v-if="url"
        class="image"
        :style="{
          left: image.left + 'px',
          top: image.top + 'px',
          width: image.width + 'px',
          height: image.height + 'px'
        }"
        :src="url"
        @load="imageLoad"
      ></image>
      <view v-if="mask.show" class="mask"></view>
      <view
        class="plank"
        @touchstart="touchStart($event, 'plank')"
        @touchmove="touchMove"
        @touchend="touchEnd"
        @touchcancel="touchCancel"
      >
        <view
          v-if="url"
          class="frame"
          :style="{
            left: frame.left + 'px',
            top: frame.top + 'px',
            width: frame.width + 'px',
            height: frame.height + 'px'
          }"
          @touchstart.stop="touchStart($event, 'frame')"
          @touchmove="touchMove"
          @touchend="touchEnd"
          @touchcancel="touchCancel"
          @touchstart.stop.prevent="touchHandle"
        >
          <!-- #ifdef MP-WEIXIN || MP-BAIDU || MP-TOUTIAO -->
          <canvas
            v-if="mask.show"
            class="canvas"
            :style="{ width: frame.width + 'px', height: frame.height + 'px' }"
            canvas-id="canvasCutter"
          ></canvas>
          <!-- #endif -->
          <!-- #ifdef MP-ALIPAY -->
          <canvas
            v-if="mask.show"
            id="canvasCutter"
            class="canvas"
            :style="{ width: frame.width + 'px', height: frame.height + 'px' }"
          ></canvas>
          <!-- #endif -->
          <view v-if="showTouchLine">
            <view class="rect"></view>
            <!-- <view class="line-one"></view>
						<view class="line-two"></view>
						<view class="line-three"></view>
						<view class="line-four"></view> -->
            <!-- <view @touchstart="touchStart($event, 'left')" @touchstart.stop.prevent="touchHandle" class="frame-left"></view>
						<view @touchstart="touchStart($event, 'right')" @touchstart.stop.prevent="touchHandle" class="frame-right"></view>
						<view @touchstart="touchStart($event, 'top')" @touchstart.stop.prevent="touchHandle" class="frame-top"></view>
						<view @touchstart="touchStart($event, 'bottom')" @touchstart.stop.prevent="touchHandle" class="frame-bottom"></view>
						<view @touchstart="touchStart($event, 'top-center')" @touchstart.stop.prevent="touchHandle" class="frame-top-center"></view> -->
            <view
              class="frame-left-top"
              @touchstart="touchStart($event, 'left-top')"
              @touchstart.stop.prevent="touchHandle"
            ></view>
            <!-- <view @touchstart="touchStart($event, 'left-center')" @touchstart.stop.prevent="touchHandle" class="frame-left-center"></view> -->
            <view
              class="frame-left-bottom"
              @touchstart="touchStart($event, 'left-bottom')"
              @touchstart.stop.prevent="touchHandle"
            ></view>
            <view
              class="frame-right-top"
              @touchstart="touchStart($event, 'right-top')"
              @touchstart.stop.prevent="touchHandle"
            ></view>
            <!-- <view @touchstart="touchStart($event, 'right-center')" @touchstart.stop.prevent="touchHandle" class="frame-right-center"></view> -->
            <view
              class="frame-right-bottom"
              @touchstart="touchStart($event, 'right-bottom')"
              @touchstart.stop.prevent="touchHandle"
            ></view>
            <!-- <view @touchstart="touchStart($event, 'bottom-center')" @touchstart.stop.prevent="touchHandle" class="frame-bottom-center"></view> -->
          </view>
        </view>
      </view>
    </view>
    <view class="toolbar">
      <button class="btn-cancel" @tap.stop="cancle">取消</button>
      <button class="btn-submit" @tap.stop="submit">确定</button>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    url: {
      type: String,
      default: ''
    },
    fixed: {
      type: Boolean,
      default: false
    },
    width: {
      type: Number,
      default: 0
    },
    height: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      mask: {
        show: false
      },
      frame: {
        left: 50,
        top: 50,
        width: this.width,
        height: this.height
      },
      image: {
        left: 20,
        top: 20,
        width: 300,
        height: 400
      },
      real: {
        width: 100,
        height: 100
      },
      touches: [],
      type: '',
      start: {
        frame: {
          left: 0,
          top: 0,
          width: 0,
          height: 0
        },
        image: {
          left: 0,
          top: 0,
          width: 0,
          height: 0
        }
      },
      timeoutId: -1,
      context: null,
      showTouchLine: false
    }
  },
  mounted() {
    this.context = uni.createCanvasContext('canvasCutter', this)
  },
  methods: {
    imageLoad(ev) {
      this.mask.show = true
      this.real.width = ev.detail.width
      this.real.height = ev.detail.height
      this.image.width = ev.detail.width
      this.image.height = ev.detail.height
      this.frame.width = this.width
      this.frame.height = this.height
      if (!this.fixed) {
        this.frame.width = this.image.width
        this.frame.height = this.image.height
      }
      const query = uni.createSelectorQuery().in(this)
      query
        .select('.body')
        .boundingClientRect(data => {
          const bw = data.width
          const bh = data.height
          const fw = this.frame.width
          const fh = this.frame.height
          let tw = bw * 0.8
          let th = bh * 0.8
          const sx = tw / fw
          const sy = th / fh
          let scale = sx
          if (sx > sy) {
            scale = sy
          }
          tw = fw * scale
          th = fh * scale
          const tx = (bw - tw) / 2
          const ty = (bh - th) / 2
          // const ax = tx - this.frame.left + (this.frame.left - this.image.left) * (1 - scale)
          // const ay = ty - this.frame.top + (this.frame.top - this.image.top) * (1 - scale)
          this.frame.width = tw
          this.frame.height = th
          this.frame.left = tx
          this.frame.top = ty
          this.image.width = tw
          this.image.height = th
          this.image.left = tx
          this.image.top = ty
          setTimeout(() => {
            this.showTouchLine = true
            this.trimImage()
          }, 100)
        })
        .exec()
    },
    touchHandle() {},
    touchStart(ev, type) {
      this.stopTime()
      this.mask.show = false
      if (this.touches.length == 0) {
        this.type = type
        this.start.frame.left = this.frame.left
        this.start.frame.top = this.frame.top
        this.start.frame.width = this.frame.width
        this.start.frame.height = this.frame.height
        this.start.image.left = this.image.left
        this.start.image.top = this.image.top
        this.start.image.width = this.image.width
        this.start.image.height = this.image.height
      }
      const touches = ev.changedTouches
      for (let i = 0; i < touches.length; i++) {
        const touch = touches[i]
        // this.touches[touch.identifier] = touch;
        this.touches.push(touch)
      }
    },
    touchMove(ev) {
      this.stopTime()
      ev.preventDefault()
      const touches = ev.touches
      if (this.touches.length == 1) {
        if (this.type == 'plank' || this.type == 'frame' || this.fixed) {
          this.moveImage(this.touches[0], touches[0])
        } else {
          this.scaleFrame(this.touches[0], touches[0], this.type)
        }
      } else if (this.touches.length == 2 && touches.length == 2) {
        const ta = this.touches[0]
        const tb = this.touches[1]
        let tc = touches[0]
        let td = touches[1]
        if (ta.identifier != tc.identifier) {
          const temp = tc
          tc = td
          td = temp
        }
        this.scaleImage(ta, tb, tc, td)
      }
    },
    touchEnd(ev) {
      this.type = ''
      this.touches = []
      this.startTime()
    },
    touchCancel(ev) {
      this.type = ''
      this.touches = []
      this.startTime()
    },
    startTime() {
      this.stopTime()
      this.timeoutId = setTimeout(() => {
        this.trimImage()
      }, 400)
    },
    stopTime() {
      if (this.timeoutId >= 0) {
        clearTimeout(this.timeoutId)
        this.timeoutId = -1
      }
    },
    trimImage() {
      this.mask.show = true
      const query = uni.createSelectorQuery().in(this)
      query
        .select('.body')
        .boundingClientRect(data => {
          // 裁剪完成后缩放图片大小
          // let bw = data.width;
          // let bh = data.height;
          // let fw = this.frame.width < 110 ? 110 : this.frame.width;
          // let fh = this.frame.height < 55 ? 55 : this.frame.height;
          // let tw = bw * 0.8;
          // let th = bh * 0.8;
          // let sx = tw / fw;
          // let sy = th / fh;
          // let scale = sx;
          // if (sx > sy) {
          // 	scale = sy;
          // }
          // tw = fw * scale;
          // th = fh * scale;
          // let tx = (bw - tw) / 2;
          // let ty = (bh - th) / 2;
          // let ax = tx - this.frame.left + (this.frame.left - this.image.left) * (1 - scale);
          // let ay = ty - this.frame.top + (this.frame.top - this.image.top) * (1 - scale);
          // this.frame.width = tw;
          // this.frame.height = th;
          // this.frame.left = tx;
          // this.frame.top = ty;
          // this.image.width *= scale;
          // this.image.height *= scale;
          // this.image.left += ax;
          // this.image.top += ay;
        })
        .exec()
      setTimeout(() => {
        const scale = this.image.width / this.real.width
        const x = (this.frame.left - this.image.left) / scale
        const y = (this.frame.top - this.image.top) / scale
        const width = this.frame.width / scale
        const height = this.frame.height / scale
        // #ifdef MP-WEIXIN || MP-ALIPAY || MP-TOUTIAO
        this.context.drawImage(this.url, x, y, width, height, 0, 0, this.frame.width, this.frame.height)
        // #endif
        // #ifdef MP-BAIDU
        this.context.drawImage(this.url, 0, 0, this.frame.width, this.frame.height, x, y, width, height)
        // #endif
        this.context.draw(false)
      }, 100)
    },
    moveImage(ta, tb) {
      const ax = tb.clientX - ta.clientX
      const ay = tb.clientY - ta.clientY
      this.image.left = this.start.image.left + ax
      this.image.top = this.start.image.top + ay
      if (this.image.left > this.frame.left) {
        this.image.left = this.frame.left
      }
      if (this.image.top > this.frame.top) {
        this.image.top = this.frame.top
      }
      if (this.image.left + this.image.width < this.frame.left + this.frame.width) {
        this.image.left = this.frame.left + this.frame.width - this.image.width
      }
      if (this.image.top + this.image.height < this.frame.top + this.frame.height) {
        this.image.top = this.frame.top + this.frame.height - this.image.height
      }
    },
    scaleImage(ta, tb, tc, td) {
      const x1 = ta.clientX
      const y1 = ta.clientY
      const x2 = tb.clientX
      const y2 = tb.clientY
      const x3 = tc.clientX
      const y3 = tc.clientY
      const x4 = td.clientX
      const y4 = td.clientY
      const ol = Math.sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2))
      const el = Math.sqrt((x3 - x4) * (x3 - x4) + (y3 - y4) * (y3 - y4))
      const ocx = (x1 + x2) / 2
      const ocy = (y1 + y2) / 2
      const ecx = (x3 + x4) / 2
      const ecy = (y3 + y4) / 2
      const ax = ecx - ocx
      const ay = ecy - ocy
      let scale = el / ol
      if (this.start.image.width * scale < this.frame.width) {
        scale = this.frame.width / this.start.image.width
      }
      if (this.start.image.height * scale < this.frame.height) {
        scale = this.frame.height / this.start.image.height
      }
      if (this.start.image.width * scale < this.frame.width) {
        scale = this.frame.width / this.start.image.width
      }
      this.image.left = this.start.image.left + ax - (ocx - this.start.image.left) * (scale - 1)
      this.image.top = this.start.image.top + ay - (ocy - this.start.image.top) * (scale - 1)
      this.image.width = this.start.image.width * scale
      this.image.height = this.start.image.height * scale
      if (this.image.left > this.frame.left) {
        this.image.left = this.frame.left
      }
      if (this.image.top > this.frame.top) {
        this.image.top = this.frame.top
      }
      if (this.image.left + this.image.width < this.frame.left + this.frame.width) {
        this.image.left = this.frame.left + this.frame.width - this.image.width
      }
      if (this.image.top + this.image.height < this.frame.top + this.frame.height) {
        this.image.top = this.frame.top + this.frame.height - this.image.height
      }
    },
    scaleFrame(ta, tb, type) {
      const ax = tb.clientX - ta.clientX
      const ay = tb.clientY - ta.clientY
      let x1 = this.start.frame.left
      let y1 = this.start.frame.top
      let x2 = this.start.frame.left + this.start.frame.width
      let y2 = this.start.frame.top + this.start.frame.height
      if (type == 'left') {
        x1 += ax
      } else if (type == 'right') {
        x2 += ax
      } else if (type == 'top') {
        y1 += ay
      } else if (type == 'bottom') {
        y2 += ay
      } else if (type == 'left-top') {
        x1 += ax
        y1 += ay
      } else if (type == 'left-bottom') {
        x1 += ax
        y2 += ay
      } else if (type == 'right-top') {
        x2 += ax
        y1 += ay
      } else if (type == 'right-bottom') {
        x2 += ax
        y2 += ay
      }
      if (x1 < this.image.left) {
        x1 = this.image.left
      }
      if (y1 < this.image.top) {
        y1 = this.image.top
      }
      if (x2 > this.image.left + this.image.width) {
        x2 = this.image.left + this.image.width
      }
      if (y2 > this.image.top + this.image.height) {
        y2 = this.image.top + this.image.height
      }
      this.frame.left = x1
      this.frame.top = y1
      this.frame.width = x2 - x1 < 110 ? 110 : x2 - x1
      this.frame.height = y2 - y1 < 55 ? 55 : y2 - y1
    },
    submit() {
      uni.showLoading({
        title: '正在裁剪...'
      })
      setTimeout(() => {
        const scale = this.image.width / this.real.width
        const x = (this.frame.left - this.image.left) / scale
        const y = (this.frame.top - this.image.top) / scale
        const width = this.frame.width / scale
        const height = this.frame.height / scale
        // #ifndef MP-BAIDU
        this.context.drawImage(this.url, x, y, width, height, 0, 0, this.frame.width, this.frame.height)
        // #endif
        // #ifdef MP-BAIDU
        this.context.drawImage(this.url, 0, 0, this.frame.width, this.frame.height, x, y, width, height)
        // #endif
        this.context.draw(false, () => {
          let filePath = ''
          // #ifdef MP-WEIXIN || MP-BAIDU || MP-TOUTIAO
          uni.canvasToTempFilePath(
            {
              canvasId: 'canvasCutter',
              success: res => {
                filePath = res.tempFilePath
                if (filePath) {
                  this.$emit('submit', {
                    path: filePath,
                    width: this.frame.width,
                    height: this.frame.height
                  })
                }
              },
              fail: ev => {
                console.log('裁剪失败')
              },
              complete: () => {
                uni.hideLoading()
              }
            },
            this
          )
          // #endif
          // #ifdef MP-ALIPAY
          this.context.toTempFilePath(
            {
              success: res => {
                filePath = res.apFilePath || ''
                if (filePath) {
                  // console.log('submit info', {filePath, width: this.frame.width, height: this.frame.height})
                  this.$emit('submit', {
                    path: filePath,
                    width: this.frame.width,
                    height: this.frame.height
                  })
                }
              },
              fail: ev => {
                console.log('裁剪失败')
              },
              complete: () => {
                uni.hideLoading()
              }
            },
            500
          )
          // #endif
        })
      }, 100)
    },
    cancle() {
      uni.navigateBack({})
    }
  }
}
</script>

<style lang="scss" scoped>
@import './imgCutter.scss';
</style>
