<template>
  <view class="takephonewrap">
    <camera class="cameras" device-position="back" flash="off" :style="{ height: cameraHeight }" @error="error">
      <cover-view class="controls">
        <cover-image
          v-if="imageKey === 'frontUrl'"
          class="img"
          src="https://fscdn.zto.com/fs8/M04/B6/F2/CgRfYWOkFFaAYORDAAFsLQQ9Tio962.png"
          mode="widthFix"
        />
        <cover-image
          v-if="imageKey === 'reverseUrl'"
          class="img"
          src="https://fscdn.zto.com/fs8/M03/B6/FB/CgRfYWOkHEOAckYbAAE5vIdtatA535.png"
          mode="widthFix"
        />
        <cover-image
          v-if="imageKey === 'certUrl'"
          class="img"
          src="https://fscdn.zto.com/fs41/M04/F1/3A/CgRRbWP0NRqAcCDsAADpXC56yg4899.png"
          mode="widthFix"
        />
      </cover-view>
      <cover-view class="prevImg">
        <cover-image v-if="phoneSrc" class="img" :src="phoneSrc" mode="widthFix" />
      </cover-view>
    </camera>
    <view v-if="phoneSrc" class="btnwraps">
      <text @click="takePhotoAagin">重拍</text>
      <text @tap="onUsePoto">使用照片</text>
    </view>
    <view v-else class="takePhotobtnwraps">
      <text @click="takePhoto">拍照</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      phoneSrc: '',
      cameraHeight: '350px',
      imageKey: 'frontUrl'
    }
  },
  onLoad(options) {
    const that = this
    this.imageKey = options.imageKey
    uni.getSystemInfo({
      success: res => {
        that.cameraHeight = `${res.windowHeight - 150}px`
      }
    })
  },
  methods: {
    takePhoto() {
      const ctx = uni.createCameraContext()
      ctx.takePhoto({
        quality: 'high',
        success: res => {
          this.phoneSrc = res.tempImagePath
        }
      })
    },
    takePhotoAagin() {
      this.phoneSrc = ''
    },
    onUsePoto() {
      const pages = getCurrentPages()
      const prevPage = pages[pages.length - 2]
      prevPage.$vm.upLoadImage(this.imageKey, this.phoneSrc)
      uni.navigateBack()
    },
    error() {}
  }
}
</script>

<style lang="scss">
.takephonewrap {
  position: relative;
  width: 100%;
  height: 100%;
  background: #000000;
  .cameras {
    width: 100%;
  }
  .controls {
    width: 584rpx;
    height: 368rpx;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 10;
  }
  .prevImg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 8;
    .img {
      width: 100%;
    }
  }
  .btnwraps {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    width: 100%;
    height: 150px;
    color: #ffffff;
    padding: 76rpx 30rpx 0;
    box-sizing: border-box;
  }
  .takePhotobtnwraps {
    width: 100%;
    height: 150px;
    color: #ffffff;
    font-size: 32rpx;
    font-weight: 500;
    padding: 76rpx 30rpx 0;
    box-sizing: border-box;
    text-align: center;
  }
}
</style>
