<template>
  <view>
    <video id="myVideo" class="myVideo" :src="src" controls @error="videoErrorCallback"></video>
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

  onShow() {},
  beforeDestroy() {
    this.videoContext.stop()
    this.videoContext = null
  },
  methods: {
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
      this.videoContext.requestFullScreen()
      this.videoContext.hideStatusBar()
      this.videoContext.play()
    }
  }
}
</script>
<style lang="scss" scoped>
.video {
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  .myVideo {
    margin: 0 auto;
  }
}
</style>
