<template>
  <view class="container">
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
// 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/wap2appvsnative.mp4',
//         'https://bjetxgzv.cdn.bspapp.com/VKCEYUGU-hello-uniapp/2cc220e0-c27a-11ea-9dfb-6da8e309e0d8.mp3'
import { mapState } from 'vuex'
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
    ...mapState({
      processingItem: state => state.afterSales.processingItem
    }),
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
    this.item = JSON.parse(JSON.stringify(this.processingItem))
    this.handleMediaQuery()
  },

  onReady(res) {},

  onShow() {},
  methods: {
    async handleMediaQuery() {
      const that = this
      const item = this.item
      const audioFiles = item.audioList.filter(el => !!el)
      const videoFiles = item.videoList.filter(el => !!el)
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

      that.item = {
        ...that.item,
        ...item
      }
      console.log('-------item:', item)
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
