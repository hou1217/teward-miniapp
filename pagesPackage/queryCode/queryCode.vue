<template>
  <block>
    <!-- pages/deployFunctions/queryOrderNum.wxml -->
    <view class="container">
      <image src="https://fscdn.zto.com/fs21/M00/AD/9A/CgRRhWOZcxaAfEkiAAypzcCbUqQ430.png" class="dimensionCode" mode="widthFix"></image>
      <view class="useHelp"
            @tap="toUseHelp">
        <view class="ico">?</view>
        <text class="helpText">查件码使用帮助</text>
      </view>
      <view class="btnBox">
        <button class="btn saveImage"
                @tap="saveImage">保存图片</button>
        <button class="btn shareDimensionCode"
                open-type="share">分享查件码</button>
      </view>
    </view>

    <canvasdrawer :painting="painting"
                  @getImage="eventGetImage" />
  </block>
</template>

<script>
import canvasdrawer from '@/components/canvasdrawer/canvasdrawer';
import { getSendingCodeByUser, generateSendingCode, base64src, getSendingCodeInfo, setBuriedPoint } from '../../utils/service';
const app = getApp();
const helpUrl =
  'https://mp.weixin.qq.com/s/7GVz3Aes_GGkGiw8-HE8-g';
let timeCompute = 0;
export default {
  components: {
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
      wxUser: null
    };
  },
  onShareAppMessage: function () {
    return {
      title: `${this.wxUser.nickName} 邀请您查快件`,
      imageUrl: 'https://fscdn.zto.com/fs8/M02/4E/46/CgRRcWOZb2eAZF2FAARAViNOQgo536.png',
      path: `/pagesPackage/phoneSearch/index?navSelected=2`
    };
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    let params = {
      eventId: '45004'
    };
    setBuriedPoint(params);
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    this.wxUser = uni.getStorageSync('shareUserInfo')
  },
  methods: {
    /**
     * custom--保存二维码图片到本地
     */
    saveImage() {
      uni.showLoading();
      let obj = {
        width: 750,
        height: 1000,
        views: [
          {
            type: 'image',
            url: 'https://fscdn.zto.com/fs21/M00/AD/9A/CgRRhWOZcxaAfEkiAAypzcCbUqQ430.png',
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
      };
      this.setData({
        painting: obj
      });
    },

    /**
     * custom--跳转到寄件码使用帮助
     */
    toUseHelp() {
      uni.navigateTo({
        url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
      });
    },

    // 获取画板绘画的图片路径
    eventGetImage: function (url) {
      console.log('执行了');
      let cardImageUrl = url.detail.tempFilePath;
      let that = this;
      if (cardImageUrl) {
        uni.saveImageToPhotosAlbum({
          filePath: cardImageUrl,

          success(res) {
            uni.hideLoading();
            that.setData({
              cardImageUrl,
              painting: {}
            });
            uni.showToast({
              title: '成功',
              icon: 'success',
              duration: 2000
            });
          },
          fail(res) {
            uni.hideLoading();
          }
        });
      }
    }
  }
};
</script>
<style>
/* pages/deployFunctions/queryOrderNum.wxss */

/*@import "../../style/guide.css";*/

.container {
  min-height: 100vh;
  color: black;
  width: 100%;
  background-color: #dcecff;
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
  height: 1050rpx;
}
.setPersionMes {
  width: 630rpx;
  height: 29rpx;
  line-height: 29rpx;
  font-size: 30rpx;
  color: #0659EE;
  margin: 70rpx 0px 69rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-sizing: border-box;
  padding: 0 20rpx;
  text-align: center;
}

.btnBox {
  width: 100%;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  padding-bottom: 30rpx;
}
.btn {
  width: 260rpx;
  border-radius: 12rpx;
  margin: 0;
  height: 80rpx;
  line-height: 80rpx;
}
.saveImage {
  border: 2rpx solid #0187f8;
  font-size: 36rpx;
  font-weight: 500;
  color: #0187f8;
  background-color: transparent;
}
.shareDimensionCode {
  background-color: #0187f8;
  color: #ffffff;
  font-size: 36rpx;
  font-weight: 500;
}

.useHelp {
  padding: 0 0 20rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}
.helpText {
  font-size: 24rpx;
  color: #999999;
}
.useHelp .ico {
  width: 24rpx;
  height: 24rpx;
  font-size: 22rpx;
  line-height: 26rpx;
  text-align: center;
  border: 1rpx solid #999999;
  border-radius: 50%;
  color: #999999;
  margin-right: 10rpx;
}

.canvas-code {
  position: absolute;
  top: -10000rpx;
}
</style>
