<template>
  <view class="nick-and-photo">
    <!-- 头像 -->
    <view class="photo-info">
      <button class="avatar-btn" open-type="chooseAvatar" @chooseavatar="bindchooseavatar">
        <image
          mode="scaleToFill"
          :class="wxUser.avatarUrl ? 'avatar' : 'avatar-none'"
          :src="
            wxUser.avatarUrl
              ? wxUser.avatarUrl
              : 'https://fscdn.zto.com/fs21/M02/49/68/CgRRhGOYLPOAcnGPAAAN75Th1oo411.png'
          "
        ></image>
      </button>
    </view>

    <view class="nickInput">
      <view class="nick-text">昵称</view>
      <input
        v-model="wxUser.nickName"
        class="nick"
        placeholder="请输入昵称"
        type="nickname"
        @blur="getNick"
        @input="getNick"
      />
    </view>

    <view class="save-btn" @tap="onSave">保存</view>
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
// import { ENV_CONFIG } from '@/config/system'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import { updateCustomerAvatarGetUrlApi, updateCustomerNicknameApi } from '@/api/userInfo'

export default {
  components: { PrivacyPop },
  data() {
    return {
      wxUser: {
        avatarUrl: '',
        nickName: ''
      }
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    const wxUser = uni.getStorageSync('shareUserInfo')
    this.wxUser = {
      avatarUrl: wxUser.avatarUrl,
      nickName: wxUser.nickName
    }
  },
  methods: {
    getNick(e) {
      this.wxUser.nickName = e.detail.value
      console.log(e)
    },
    bindchooseavatar(e) {
      console.log(e)
      console.log(e.detail.avatarUrl)
      const that = this
      // that.wxUser.avatarUrl = e.detail.avatarUrl
      // 图片base64位
      wx.getFileSystemManager().readFile({
        filePath: e.detail.avatarUrl, // 选择图片返回的相对路径
        encoding: 'base64', // 编码格式
        success: res => {
          that.handlerUpImage(res.data)
        }
      })
      // uni.uploadFile({
      //     url: `${ENV_CONFIG.uploadUrl}/product/uploadFileNotAuth`,
      //     //仅为示例，非真实的接口地址  这里开发的时候 换成测试环境的地址 http://10.9.15.39:8082/product/uploadFileNotAuth
      //     filePath: e.detail.avatarUrl,
      //     name: 'file',
      //     formData: {
      //         appkey: 'yddProduct',
      //         time: new Date().getTime()
      //     },
      //     success: function (res) {
      // 		console.log('上传文件success status前', res, res.data);
      //         //{statusCode: 200, data: "{"statusCode":200,"message":"请求成功","result":"https…KhBFVp7sF6ACGoaAAAth2pm8cY409.png","status":true}", errMsg: "uploadFile:ok"}
      //         if (res.data.indexOf('status') < 0) {
      //             uni.showModal({
      //                 title: '上传失败',
      //                 content: '上传头像失败,请稍后重试',
      //                 showCancel: false,
      //                 confirmText: '确定',
      //                 cancelColor: '#333333',
      //                 confirmColor: '#0659EE'
      //             });
      //             return;
      //         }

      //         const data = JSON.parse(res.data);

      //         if (data.status) {
      //             console.log('上传文件success', res, res.data);

      //             if (res.data.indexOf('5242880') > 0) {
      //                 uni.showModal({
      //                     title: '提示',
      //                     content: '请上传不超过5M的图片',
      //                     showCancel: false,
      //                     confirmText: '确定',
      //                     cancelColor: '#333333',
      //                     confirmColor: '#0659EE'
      //                 });
      //                 return;
      //             } //获取当前上传的图片路径

      //             let url = JSON.parse(res.data).result.uploadedHost;
      //             console.log('上传文件的路径', url);
      //             that.wxUser.avatarUrl = url
      //         } else {
      // 			console.log('上传文件success status false', res)
      //             uni.showModal({
      //                 title: '上传失败',
      //                 content: '上传头像失败,请稍后重试',
      //                 showCancel: false,
      //                 confirmText: '确定',
      //                 cancelColor: '#333333',
      //                 confirmColor: '#0659EE'
      //             });
      //         }
      //     },
      //     fail: function (res) {
      //         console.log('上传文件fail', res);
      //         uni.showModal({
      //             title: '上传失败',
      //             content: '上传头像失败,请稍后重试',
      //             showCancel: false,
      //             confirmText: '确定',
      //             cancelColor: '#333333',
      //             confirmColor: '#0659EE'
      //         });
      //     },
      //     complete: function (res) {
      //         console.log('上传文件complete', res);
      //     }
      // });
    },
    async handlerUpImage(data) {
      const { status, result, message } = await updateCustomerAvatarGetUrlApi({
        avatarFileName: `${new Date().getTime()}.png`,
        avatarBase64: data
      })
      if (status) {
        this.wxUser.avatarUrl = result
        uni.setStorageSync('shareUserInfo', this.wxUser)
      } else {
        uni.showToast({
          title: message,
          icon: 'none',
          mask: true
        })
      }
    },
    async onSave() {
      if (!this.wxUser.avatarUrl) {
        uni.showToast({
          title: '请上传头像',
          icon: 'none',
          mask: true
        })
        return
      }
      if (!this.wxUser.nickName) {
        uni.showToast({
          title: '请输入昵称',
          icon: 'none',
          mask: true
        })
        return
      }
      console.log('wxUser', this.wxUser)
      const { status, message } = await updateCustomerNicknameApi({
        nickname: this.wxUser.nickName
      })
      if (status) {
        uni.setStorageSync('shareUserInfo', this.wxUser)
        uni.navigateBack({
          delta: 1
        })
      } else {
        uni.showToast({
          title: message,
          icon: 'none',
          mask: true
        })
      }
    }
  }
}
</script>

<style scoped lang="scss">
.nick-and-photo {
  width: 100%;
  height: 100vh;
  background-color: #fff;
}
.photo-info {
  padding-top: 76rpx;
  padding-bottom: 44rpx;
}
.avatar-btn {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  .avatar {
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
  }
  .avatar-none {
    width: 70rpx;
    height: 70rpx;
  }
  &::after {
    border: none;
  }
}
.save-btn {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  font-size: 32rpx;
  font-weight: 500;
  background: #0659ee;
  border-radius: 41rpx;
  color: #fff;
  text-align: center;
  margin: 120rpx auto;
}
.nickInput {
  margin: 0 20rpx;
  padding: 36rpx 28rpx;
  border-bottom: 1rpx solid #e6e6e6;
  display: flex;
  align-items: center;
  .nick-text {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    padding-right: 36rpx;
  }
}
</style>
