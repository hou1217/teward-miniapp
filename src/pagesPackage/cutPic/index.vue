<template>
  <view v-if="imageSrc" class="img-cutter-wrap">
    <view class="img-cutter-content">
      <img-cutter :url="imageSrc" @submit="handleUploadFile"> </img-cutter>
    </view>
  </view>
</template>
<script>
import imgCutter from '../components/imgCutter/imgCutter.vue'

export default {
  name: 'cut',
  components: {
    imgCutter
  },
  data() {
    return {
      imageSrc: '',
      imageKey: ''
    }
  },
  onLoad(options) {
    this.imageSrc = options.imageSrc ? options.imageSrc : ''
    this.imageKey = options.imageKey ? options.imageKey : ''
  },

  methods: {
    handleUploadFile(args) {
      const filePath = args.path
      console.log('----filePath:', filePath)
      const pages = getCurrentPages()
      const prevPage = pages[pages.length - 2]
      prevPage.$vm.upLoadImage(this.imageKey, this.filePath)
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
@import './index.scss';
</style>
