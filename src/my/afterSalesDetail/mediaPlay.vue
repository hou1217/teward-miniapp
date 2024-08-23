<template>
  <view class="con">
    <!--    <video id="myVideo" class="myVideo" :src="src" controls @error="videoErrorCallback">-->
    <!--      <cover-view class="close" @tap="close">-->
    <!--        <cover-image-->
    <!--          class="close-img"-->
    <!--          src="https://fscdn.zto.com/fs41/M04/91/76/CgRRbWSeoMmAW5KQAAAF6zuJUbA667.png"-->
    <!--        ></cover-image>-->
    <!--      </cover-view>-->
    <!--    </video>-->
  </view>
</template>
<script>
// 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/wap2appvsnative.mp4',
//         'https://bjetxgzv.cdn.bspapp.com/VKCEYUGU-hello-uniapp/2cc220e0-c27a-11ea-9dfb-6da8e309e0d8.mp3'
export default {
  components: {},
  data() {
    return {
      src: '',
      videoContext: null
    }
  },
  onLoad(options) {
    this.src = decodeURIComponent(options.src) || ''
    console.log('-----media:', this.src)
  },

  onReady(res) {
    this.play()
  },

  onShow() {
    this.videoContext.requestFullScreen()
  },
  beforeDestroy() {
    this.videoContext.stop()
    this.videoContext = null
  },
  methods: {
    close() {
      uni.navigateBack({
        delta: 1
      })
    },
    videoErrorCallback(e) {
      // console.log('视频错误信息:')
      // console.log(e.target.errMsg)
    },

    fullscreenchange(e) {
      if (!e.detail.fullScreen) {
        this.videoContext.stop()
      }
    },
    play() {
      this.videoContext = uni.createVideoContext('myVideo', this)
      this.videoContext.play()
    }
  }
}
</script>
<style lang="scss" scoped>
.con {
  position: relative;
  width: 100vw;
  height: 100vh;
  box-sizing: border-box;
}
video {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  .myVideo {
    margin: 0 auto;
  }
}
.close {
  position: fixed;
  width: 58rpx;
  height: 58rpx;
  left: 20rpx;
  top: 40rpx;
  z-index: 100;
  .close-img {
    width: 100%;
    height: 100%;
  }
}
</style>
