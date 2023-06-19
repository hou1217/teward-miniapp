<template>
  <view>
    <view v-if="audioList.length" class="list-audio">
      <view class="title">音频</view>
      <view v-for="(item, index) in audioList" :key="index" class="item" @tap.stop="play(item)">
        {{ getTxt(item, index) }}</view
      >
    </view>
    <view v-if="videoList.length" class="list-video">
      <view class="title">视频</view>
      <view v-for="(item, index) in videoList" :key="index" class="item" @tap.stop="play(item)">{{
        getTxtTwo(item, index)
      }}</view>
    </view>
  </view>
</template>
<script>
// 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/wap2appvsnative.mp4',
//         'https://bjetxgzv.cdn.bspapp.com/VKCEYUGU-hello-uniapp/2cc220e0-c27a-11ea-9dfb-6da8e309e0d8.mp3'
import { mapState } from 'vuex'

export default {
  components: {},
  data() {
    return {
      src: ''
    }
  },
  computed: {
    ...mapState({
      processingItem: state => state.afterSales.processingItem
    }),
    audioList() {
      const { processingItem } = this
      return processingItem.audioShowList || []
    },
    videoList() {
      const { processingItem } = this
      return processingItem.videoShowList || []
    }
  },
  onLoad(options) {},

  onReady(res) {},

  onShow() {},
  methods: {
    getTxt(item, index) {
      const ext = item.split('.')[1].toLowerCase()
      const txt = `文件${index}.${ext || 'mp3'}`
      return txt
    },
    getTxtTwo(item, index) {
      const ext = item.split('.')[1].toLowerCase()
      const txt = `文件${index}.${ext || 'mp4'}`
      return txt
    },
    videoErrorCallback(e) {
      // console.log('视频错误信息:')
      // console.log(e.target.errMsg)
    },
    play(item) {
      uni.navigateTo({
        url: `${this.$urls.MEDIA_PLAY}?src=${encodeURIComponent(item)}`
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.list-audio,
.list-video {
  padding: 0 20rpx;
  .title {
    font-size: 26rpx;
    margin-top: 10rpx;
  }
  .item {
    height: 40rpx;
    // background: #ddd;
    margin-top: 20rpx;
    border-bottom: 1rpx solid #ededed;
    font-size: 26rpx;
  }
}
</style>
