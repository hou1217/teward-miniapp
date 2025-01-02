<template>
  <block>
    <view class="shareFaceAccount">
      <view v-if="isShowQRCode" class="accountQRCodeBox">
        <image :src="qRCodeImage" class="accountQRImage"></image>
        <view class="qrCodePrompt">他人扫码即可加入共享账号</view>
        <view class="qrCodePrompt">二维码有效时间（{{ expireDate }}前）</view>
      </view>
      <view class="footer">
        <view class="bottom-list">
          <view class="bottom-default-btn" @tap.stop.prevent="sharePicture">
            分享图片
          </view>
          <button class="bottom-primary-btn mini" open-type="share">
            分享链接
          </button>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
import { generateSheetshareCode, base64src } from '@/utils/service.js'

const app = getApp()
export default {
  components: {},
  data() {
    return {
      isShowQRCode: false,
      // 是否显示二维码
      qRCodeImage: '',
      // 二维码图片
      moreOptionsState: false,
      // 更多操作弹窗状态控制
      shareAccountList: [],
      // 分享列表
      shareAccountVisible: false,
      // 分享二维码弹窗状态控制
      accountItem: null,
      // 分享面单的数据
      listItem: {},
      // 更多操作的操作对象
      useRemark: '',
      // 备注信息
      useRemarkVisible: false,
      // 备注弹窗状态控制
      expireDate: '',
      wxUser: null,
      // 过期时间
      count: 0 // 分享人数
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.wxUser = uni.getStorageSync('shareUserInfo')
    const accountItem = JSON.parse(decodeURIComponent(options.accountItem))
    console.log('accountItem', accountItem)
    if (accountItem.expressCode === 'ZTO') {
      this.generateSheetshareCode(accountItem)
      this.setData({
        isShowQRCode: true,
        accountItem
      })
    }
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.wxUser = uni.getStorageSync('shareUserInfo')
  },
  onShareAppMessage() {
    console.log('share')
    const title = '面单分享'
    const path = '/my/afterSalesList/index'
    const imageUrl = this.qRCodeImage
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
      const fileName = `面单分享-${this.accountItem.electronicAccount}-${new Date().getTime()}.${fileEx}`
      uni.shareFileMessage({
        filePath: this.qRCodeImage,
        fileName,
        success() {},
        fail: console.error
      })
      // uni.downloadFile({
      //   filePath: uni.env.USER_DATA_PATH + '/' + fileName,
      //   url: res.result, // 下载url
      //   success(downloadRes) {
      //     console.log('downloadFile downloadRes', downloadRes)
      //     // 下载完成后转发
      //     uni.showModal({
      //       title: '文件分享',
      //       content: '下载完成后分享',
      //       confirmText: '分享',
      //       showCancel: true,
      //       confirmColor: '#0659EE',
      //       success(res) {
      //         if (res.confirm) {
      //         } else if (res.cancel) {
      //         }
      //       }
      //     })
      //   },
      //   fail: console.error
      // })
    },
    // 生成分享面单小程序码
    generateSheetshareCode(accountItem) {
      const that = this
      console.log('生成分享面单小程序码', accountItem)
      generateSheetshareCode({
        // shareUserID: app.globalData.store.getters.userId.toString(),
        shareUserID: '214750',
        shareNickName: this.wxUser.nickName,
        sharePhotoUrl: this.wxUser.avatarUrl,
        sheetType: accountItem.electronicType === 4 ? '0' : accountItem.electronicType.toString(),
        sheetCode: accountItem.electronicAccount,
        sheetId: accountItem.electronicId,
        siteCode: accountItem.siteCode,
        siteName: accountItem.siteName,
        expressNo: accountItem.expressCode,
        shopId: accountItem.shopId,
        electronicType: accountItem.electronicType
      }).then(res => {
        if (res.status) {
          let base64Data = `data:image/png;base64,${res.result.wechatCode}`
          base64Data = base64Data.replace(/[\r\n]/g, '')
          base64src(base64Data, data => {
            console.log(data, 111111)
            that.setData({
              qRCodeImage: data,
              expireDate: res.result.expireDate
            })
          })
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }

        console.log(res)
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
