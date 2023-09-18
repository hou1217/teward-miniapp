<template>
  <block>
    <!-- pages/deployFunctions/queryOrderNum.wxml -->
    <view class="container">
      <image
        src="https://fscdn.zto.com/fs21/M02/04/34/CgRRhWOcJDSAIMpZAA9saLaDwic055.png"
        class="dimensionCode"
        mode="widthFix"
      ></image>
      <view class="useHelp" @tap="toUseHelp">
        <text class="helpText">查件码使用帮助</text>
        <text class="ico"></text>
      </view>
      <view class="btnBox" :class="isHightScreen ? 'fixbtoom' : ''">
        <button class="btn saveImage" @tap="saveImage">保存图片</button>
        <button class="btn shareDimensionCode" open-type="share">分享查件码</button>
      </view>
    </view>

    <canvasdrawer :painting="painting" @getImage="eventGetImage" />
    <privacy-pop></privacy-pop>
  </block>
</template>

<script>
import canvasdrawer from '../components/canvasdrawer/canvasdrawer'
import { getSendingCodeByUser, generateSendingCode, base64src, getSendingCodeInfo } from '../../utils/service'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

const app = getApp()
const helpUrl = 'https://mp.weixin.qq.com/s/7GVz3Aes_GGkGiw8-HE8-g'
const timeCompute = 0
export default {
  components: {
    PrivacyPop,
    canvasdrawer
  },
  data() {
    return {
      codeImg: 'https://fscdn.zto.com/fs21/M00/AD/9A/CgRRhWOZcxaAfEkiAAypzcCbUqQ430.png',
      painting: '',
      cardImageUrl: '',
      detailAddress: '',
      sendAddressMes: {
        province: '',
        city: '',
        district: '',
        address: '',
        name: '',
        phone: ''
      },
      wxUser: null,
      isHightScreen: false
    }
  },
  onShareAppMessage() {
    return {
      title: `${this.wxUser.nickName} 邀请您查快递`,
      imageUrl: 'https://fscdn.zto.com/fs8/M02/4E/46/CgRRcWOZb2eAZF2FAARAViNOQgo536.png',
      path: `/pagesPackage/phoneSearch/index?navSelected=2`
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    uni.getSystemInfo({
      success: res => {
        if (res.windowHeight > 650) {
          this.isHightScreen = true
        }
      }
    })
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.wxUser = uni.getStorageSync('shareUserInfo')
  },
  methods: {
    /**
     * custom--保存二维码图片到本地
     */
    saveImage() {
      uni.showLoading()
      const obj = {
        width: 750,
        height: 1000,
        views: [
          {
            type: 'image',
            url: 'https://fscdn.zto.com/fs21/M02/B1/54/CgRRhGObO2KAK7dPAAXJjB13S5g054.png',
            top: 0,
            left: 0,
            width: 750,
            height: 1000
          },
          {
            type: 'text',
            content: '扫描二维码登录快递管家，即可查询快递的物流信息',
            fontSize: 26,
            color: '#333333',
            textAlign: 'left',
            top: 908,
            left: 70
          }
        ]
      }
      this.setData({
        painting: obj
      })
    },

    /**
     * custom--跳转到寄件码使用帮助
     */
    toUseHelp() {
      uni.navigateTo({
        url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
      })
    },

    // 获取画板绘画的图片路径
    eventGetImage(url) {
      console.log('执行了')
      const cardImageUrl = url.detail.tempFilePath
      const that = this
      if (cardImageUrl) {
        uni.saveImageToPhotosAlbum({
          filePath: cardImageUrl,

          success(res) {
            uni.hideLoading()
            that.setData({
              cardImageUrl,
              painting: {}
            })
            uni.showToast({
              title: '成功',
              icon: 'success',
              duration: 2000
            })
          },
          fail(res) {
            uni.hideLoading()
          }
        })
      }
    }
  }
}
</script>
<style>
/* pages/deployFunctions/queryOrderNum.wxss */

/*@import "../../style/guide.css";*/
page {
  width: 100%;
  background: linear-gradient(#0d72fd, #0aaafd) no-repeat;
  background-size: 100% 100%;
  background-attachment: fixed;
}
.container {
  color: black;
  width: 100%;
  padding: 52rpx 30rpx 30rpx;
  box-sizing: border-box;
}
.imgBox {
  width: 100%;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  background-color: #ffffff;
  border-radius: 20rpx;
  margin-top: 40rpx;
  padding-bottom: 40rpx;
}
.codeTitle {
  width: 406rpx;
  text-align: center;
  font-size: 24rpx;
  margin: 84rpx 0px 30rpx;
  color: #999999;
}
.dimensionCode {
  width: 100%;
}
.setPersionMes {
  width: 630rpx;
  height: 29rpx;
  line-height: 29rpx;
  font-size: 30rpx;
  color: #0659ee;
  margin: 70rpx 0px 69rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-sizing: border-box;
  padding: 0 20rpx;
  text-align: center;
}
.fixbtoom {
  position: fixed;
  bottom: 80rpx;
  left: 0;
  z-index: 99;
}
.btnBox {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 60rpx;
}
.btn {
  width: 330rpx;
  height: 88rpx;
  line-height: 88rpx;
  font-size: 32rpx;
  border-radius: 44rpx;
  color: #ffffff;
  font-weight: bold;
}
.btn::after {
  height: 0;
  border: 0;
}
.saveImage {
  background: none;
  border: 2rpx solid #ffffff;
  box-sizing: border-box;
}
.shareDimensionCode {
  background-color: #ffffff;
  color: #0659ee;
}
.useHelp {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-top: 32rpx;
}
.helpText {
  font-size: 32rpx;
  color: #ffffff;
}
.useHelp .ico {
  display: inline-block;
  width: 36rpx;
  height: 36rpx;
  margin-right: 10rpx;
  background: url('https://fscdn.zto.com/fs8/M05/B5/79/CgRUnWOHQZCAEXaZAAAA7fRG1iI476.png') no-repeat;
  background-size: 100% 100%;
}

.canvas-code {
  position: absolute;
  top: -10000rpx;
}
</style>
