<template>
  <view>
    <view class="video">
      <video
        id="myVideo"
        class="myVideo"
        :src="src"
        enable-danmu
        danmu-btn
        controls
        @error="videoErrorCallback"
      ></video>
    </view>
  </view>
</template>
<script>
// 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/wap2appvsnative.mp4',
//         'https://bjetxgzv.cdn.bspapp.com/VKCEYUGU-hello-uniapp/2cc220e0-c27a-11ea-9dfb-6da8e309e0d8.mp3'
export default {
  components: {},
  data() {
    return {
      src: ''
    }
  },
  onLoad(options) {
    this.src = decodeURIComponent(options.src) || ''
    console.log('-----media:', this.src)
    this.play()
  },

  onReady(res) {},

  onShow() {},
  methods: {
    videoErrorCallback(e) {
      // console.log('视频错误信息:')
      // console.log(e.target.errMsg)
    },
    play() {
      this.videoContext = uni.createVideoContext('myVideo')
      this.videoContext.autoplay = true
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
