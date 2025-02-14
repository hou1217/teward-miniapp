<template>
  <view class="shareFaceAccount">
    <view class="accountQRCodeBox">
      <image :src="qRCodeImageBase64" class="accountQRImage"></image>
      <view class="qrCodePrompt">他人扫码即可加入共享账号</view>
      <view class="qrCodePrompt">二维码有效时间（{{ expireDate }}前）</view>
    </view>
    <view class="footer">
      <view class="bottom-list">
        <view class="bottom-default-btn" @tap.stop.prevent="sharePicture">
          分享图片
        </view>
        <!-- #ifdef H5 -->
        <button class="bottom-primary-btn mini" @tap.stop.prevent="shareUrl">
          分享链接
        </button>
        <!-- #endif -->
        <!-- #ifdef MP-WEIXIN -->
        <button class="bottom-primary-btn mini" open-type="share">
          分享链接
        </button>
        <!-- #endif -->
      </view>
    </view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import { base64src } from '@/utils/service.js'

const app = getApp()
export default {
  components: {},
  data() {
    return {
      url: '',
      isShowQRCode: false,
      qRCodeImageBase64: '',
      // 是否显示二维码
      qRCodeImage: '',
      // 二维码图片
      expireDate: '',
      // 过期时间
      count: 0 // 分享人数
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log(options)
    this.url = decodeURIComponent(options.url)
    console.log(Number(options.expireDate))
    this.expireDate = dayjs(Number(options.expireDate)).format('YYYY-MM-DD HH:mm:ss')
    try {
      const wechatCode = uni.getStorageSync('SHARE_QRCODE_BASE64_KEY')
      this.qRCodeImageBase64 = `data:image/png;base64,${wechatCode}`
    } catch (e) {}
    // #ifdef MP-WEIXIN
    const base64Data = this.qRCodeImageBase64.replace(/[\r\n]/g, '')
    base64src(base64Data, data => {
      console.log(data, 111111)
      this.qRCodeImage = data
    })
    // #endif
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  onShareAppMessage() {
    const title = '面单分享'
    const path = this.url
    const imageUrl = 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/share-bind-sheet-icon.png'
    // title = info.title
    // path = info.path
    // imageUrl = info.imageUrl
    return {
      title,
      path,
      imageUrl
    }
  },
  methods: {
    sharePicture() {
      console.log(this.qRCodeImage)
      const fileEx = this.qRCodeImage.split('.').pop()
      const fileName = `${new Date().getTime()}.${fileEx}`
      let filePath = ''
      // #ifndef H5
      filePath = this.qRCodeImage
      // #endif
      this.$GShare
        .shareImage({
          // #ifdef MP-WEIXIN
          filePath,
          // #endif
          fileName,
          fileBase64: this.qRCodeImageBase64
        })
        .then(res => {})
        .catch(err => {})
    },
    shareUrl() {
      this.$GShare.shareUMin({
        title: '面单分享',
        desc: '面单分享',
        thumbImageUrl: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/share-bind-sheet-icon.png',
        uniPath: this.url
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.accountQRCodeBox {
  text-align: center;
  padding-top: 200rpx;
}

.qrCodePrompt {
  margin-top: 20rpx;
  font-size: 30rpx;
  color: #666666;
}

.accountQRImage {
  width: 600rpx;
  height: 600rpx;
}

.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  padding-bottom: env(safe-area-inset-bottom);
  background-color: #ffffff;
  .bottom-list {
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 20rpx 32rpx;
    .bottom-default-btn {
      text-align: center;
      border-radius: 44rpx;
      border: 2rpx solid #e0e1e3;
      width: 320rpx;
      padding: 20rpx 0;
      font-size: 32rpx;
      color: #1f2835;
    }
    .bottom-primary-btn {
      text-align: center;
      border-radius: 44rpx;
      background-color: #006aff;
      width: 320rpx;
      font-size: 32rpx;
      padding: 20rpx 0;
      color: #ffffff;
      &.disabled {
        opacity: 0.3;
      }
      &.mini {
        padding: 0;
        margin: 0;
      }
    }
  }
}
</style>
