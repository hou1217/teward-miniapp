<template>
  <view class="container">
    <view v-if="imageList.length" class="list-audio">
      <view class="title">图片</view>
      <view v-for="(item, index) in imageList" :key="index" class="item" @tap.stop="prevImge(index)">
        <image class="play-img" src="https://fscdn.zto.com/fs41/M07/DF/D2/CgRReWSREaiAatNqAAAG_ivNGRA744.png" mode="" />
        {{ getTxtThree(item, index) }}
      </view>
    </view>
    <view v-if="audioList.length" class="list-audio">
      <view class="title">音频</view>
      <view v-for="(item, index) in audioList" :key="index" class="item" @tap.stop="play(item)">
        <image class="play-img" src="https://fscdn.zto.com/fs41/M07/DF/D2/CgRReWSREaiAatNqAAAG_ivNGRA744.png" mode="" />
        {{ getTxt(item, index) }}
      </view>
    </view>
    <view v-if="videoList.length" class="list-video">
      <view class="title">视频</view>
      <view v-for="(item, index) in videoList" :key="index" class="item" @tap.stop="play(item)">
        <image class="play-img" src="https://fscdn.zto.com/fs41/M07/DF/D2/CgRReWSREaiAatNqAAAG_ivNGRA744.png" mode="" />
        {{ getTxtTwo(item, index) }}</view
      >
    </view>
  </view>
</template>
<script>
import { copyInfo } from '@/utils/util'
import { imageRecognitionMixin } from '@/utils/mixins/imageRecognitionMixin'

export default {
  components: {},
  mixins: [imageRecognitionMixin],
  data() {
    return {
      src: '',
      item: {}
    }
  },
  computed: {
    imageList() {
      const { item } = this
      return item.imageShowList || []
    },
    audioList() {
      const { item } = this
      return item.audioShowList || []
    },
    videoList() {
      const { item } = this
      return item.videoShowList || []
    }
  },
  onLoad(options) {
    this.item = JSON.parse(options.mediaObj)
    this.handleMediaQuery()
  },

  onReady(res) {},

  onShow() {},
  methods: {
    async handleMediaQuery() {
      const that = this
      const item = this.item
      const imageFiles = item.pictureList.filter(el => !!el)
      const audioFiles = item.audioList.filter(el => !!el)
      const videoFiles = item.videoList.filter(el => !!el)
      // 根据临时路径名字请求图片https
      const imagePromises = imageFiles.map(async els => {
        const desp = await that.getPrivateFile({ file_name: els })
        return desp.result ? desp.result : ''
      })
      const imageResp = await Promise.all(imagePromises)
      const imageShowList = (imageResp || []).filter(el => !!el)

      // 根据临时路径名字请求音频https
      const autoPromises = audioFiles.map(async els => {
        const desp = await that.getPrivateFile({ file_name: els })
        return desp.result ? desp.result : ''
      })
      const audioResp = await Promise.all(autoPromises)

      const audioShowList = (audioResp || []).filter(el => !!el)
      // 根据临时路径名字请求视频https
      const videoPromises = videoFiles.map(async els => {
        const desp = await that.getPrivateFile({ file_name: els })
        return desp.result ? desp.result : ''
      })
      const videoResp = await Promise.all(videoPromises)

      const videoShowList = (videoResp || []).filter(el => !!el)

      item.audioShowList = audioShowList
      item.videoShowList = videoShowList
      item.imageShowList = imageShowList
      that.item = {
        ...that.item,
        ...item
      }
      console.log('-------item:', item)
    },
    getTxtThree(item, index) {
      // const ext = item.split('.')[1].toLowerCase()
      const txt = `文件${index + 1}.png`
      return txt
    },
    getTxt(item, index) {
      // const ext = item.split('.')[1].toLowerCase()
      const txt = `文件${index + 1}.mp3`
      return txt
    },
    getTxtTwo(item, index) {
      // const ext = item.split('.')[1].toLowerCase()
      const txt = `文件${index + 1}.mp4`
      return txt
    },
    videoErrorCallback(e) {
      // console.log('视频错误信息:')
      // console.log(e.target.errMsg)
    },
    play(item) {
      if (!item) return
      copyInfo(item, '复制链接成功，请去浏览器打开视频').then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
      // uni.navigateTo({
      //   url: `${this.$urls.MEDIA_PLAY}?src=${encodeURIComponent(item)}`
      // })
    },
    prevImge(index) {
      const imgArr = this.imageList
      uni.previewImage({
        current: index,
        urls: imgArr,
        loop: false
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.container {
  position: relative;
  width: 100vw;
  height: 100vh;
  background: #fff;
}
.list-audio,
.list-video {
  overflow: hidden;
  padding: 0 20rpx;
  .title {
    font-size: 28rpx;
    margin-top: 10rpx;
  }
  .item {
    height: 110rpx;
    line-height: 110rpx;
    // background: #ddd;
    margin-top: 20rpx;
    border-bottom: 1rpx solid #ededed;
    font-size: 26rpx;
    display: flex;
    align-items: center;
    .play-img {
      width: 42rpx;
      height: 53rpx;
      margin-right: 10rpx;
    }
  }
}
</style>
