<template>
  <view v-if="showPropcess" class="processwraps">
    <view class="processinner">
      <view class="progress_box">
        <canvas class="progress_bg" canvas-id="canvasProgressbg"> </canvas>
        <canvas class="progress_canvas" canvas-id="canvasProgress"> </canvas>
        <view class="progress_text">
          <text class="progress_info"> {{ progress_txt }}</text>
        </view>
      </view>
      <view class="protext">正在疯狂提交中</view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'processwrap',
  props: {
    showPropcess: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      progress_txt: '0/0',
      count: 0, // 设置 计数器 初始为0
      countTimer: null // 设置 定时器 初始为null
    }
  },
  computed: {},
  methods: {
    onProcess(cur, total) {
      this.drawProgressbg()
      this.drawCircle((cur / total) * 2)
      this.progress_txt = `${cur} / ${total}`
    },
    drawProgressbg() {
      // 使用 wx.createContext 获取绘图上下文 context
      var ctx = wx.createCanvasContext('canvasProgressbg', this)
      ctx.setLineWidth(4) // 设置圆环的宽度
      ctx.setStrokeStyle('#DCDFE6') // 设置圆环的颜色
      ctx.setLineCap('round') // 设置圆环端点的形状
      ctx.beginPath() // 开始一个新的路径
      ctx.arc(50, 50, 40, 0, 2 * Math.PI, false)
      // 设置一个原点(110,110)，半径为100的圆的路径到当前路径
      ctx.stroke() // 对当前路径进行描边
      ctx.draw()
    },
    drawCircle(step) {
      // 使用 wx.createContext 获取绘图上下文 context
      var ctx = wx.createCanvasContext('canvasProgress', this)
      // 设置渐变
      var gradient = ctx.createLinearGradient(200, 100, 100, 200)
      gradient.addColorStop('0', '#006AFF')
      gradient.addColorStop('0.5', '#006AFF')
      gradient.addColorStop('1.0', '#006AFF')

      ctx.setLineWidth(4) // 设置圆环的宽度
      ctx.setStrokeStyle(gradient) // 设置圆环的颜色
      ctx.setLineCap('round') // 设置圆环端点的形状
      ctx.beginPath() // 开始一个新的路径
      // 参数step 为绘制的圆环周长，从0到2为一周 。 -Math.PI / 2 将起始角设在12点钟位置 ，结束角 通过改变 step 的值确定
      ctx.arc(50, 50, 40, -Math.PI / 2, step * Math.PI - Math.PI / 2, false)
      ctx.stroke() // 对当前路径进行描边
      ctx.draw()
    }
  }
}
</script>

<style lang="scss" scoped>
.processwraps {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 100;
  .processinner {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 640rpx;
    height: 416rpx;
    padding-top: 16rpx;
    border-radius: 16rpx;
    background: #ffffff;
    box-sizing: border-box;
    .protext {
      width: 100%;
      font-size: 30rpx;
      line-height: 44rpx;
      text-align: center;
      color: #232b3a;
      margin-top: 40rpx;
    }
  }
}
.progress_box {
  width: 100px;
  height: 100px;
  /*
 * 这里的宽高是必须大于等于canvas圆环的直径 否则绘制到盒子外面就看不见了
 * 一开始设置 width:440rpx; height:440rpx; 发现 在360X640分辨率的设备，下绘制的圆环跑盒子外去了
 * 小程序使用rpx单位适配 ，但是canvas绘制的是px单位的。所以只能用px单位绘制的圆环在盒子内显示 */
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 65rpx 0 0;
  margin: 0 auto;
}

.progress_bg {
  position: absolute;
  width: 100px;
  height: 100px;
}

.progress_canvas {
  width: 100px;
  height: 100px;
}

.progress_text {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
}

.progress_info {
  font-size: 30rpx;
  padding-left: 16rpx;
  letter-spacing: 2rpx;
  color: #333333;
}
</style>
