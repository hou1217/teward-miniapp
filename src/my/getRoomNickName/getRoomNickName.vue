<template>
  <form class="nick-and-photo" @submit="save">
    <view class="header-tips">若需查看，请先授权昵称</view>
    <view class="nickInput">
      <view class="nick-text">设置昵称</view>
      <input class="nick" placeholder="请输入昵称" type="nickname" name="nickName" />
    </view>
    <view class="tips">
      <image class="tips-image" src="https://fscdn.zto.com/fs8/M04/2A/9A/CgRUnWZT6s2AIJhNAAAGgHX5hn4514.png"></image>
      <view class="tips-text">使用微信昵称，用于跟进微信群的工单</view>
    </view>
    <button class="save-btn" :disabled="false" form-type="submit">保存</button>
    <privacy-pop></privacy-pop>
  </form>
</template>

<script>
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import { getWxRoomBoundUserInfoApi, updateWxRoomUserNickNameApi } from '@/api/quickRefund/quickRefund'
import { validateClaimsPermissionApi } from '@/utils/afterSaleApi'
import { showTip } from '@/utils/util'

export default {
  components: { PrivacyPop },
  data() {
    return {
      nickName: '',
      options: '',
      canTap: true
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.options = options
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  methods: {
    getNick(e) {
      this.nickName = e.detail.value
    },
    goAfterSalesList(date) {
      getWxRoomBoundUserInfoApi({
        wxRoomId: this.options.wxRoomId,
        wxRoomName: this.options.wxRoomName
      }).then(res => {
        // this.canTap = false
        if (res.status) {
          if (res.result && res.result.nickName) {
            const range = [date, date]
            uni.redirectTo({
              url: `/my/afterSalesList/index?from=workList&type=${type || ''}&range=${range}&groupId=${this.options
                .groupId || ''}`
            })
          } else {
            uni.redirectTo({
              url: `/my/getRoomNickName/getRoomNickName?action=${this.options.action}&wxRoomId=${
                this.options.wxRoomId
              }&wxRoomName=${this.options.wxRoomName}&type=${type || ''}&date=${date}&groupId=${this.options.groupId ||
                ''}`
            })
          }
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    },
    async goSkanWeightDetail(row) {
      try {
        const { status, message, result } = await validateClaimsPermissionApi({ billCode: row.billCode })
        if (status) {
          if (result) {
            if (result.hasPermission) {
              uni.redirectTo({
                url: `${this.$urls.SALESDETAILS}?action=${this.options.action}&wxRoomId=${this.options.groupId ||
                  ''}&billCode=${this.options.billCode}&workCode=${this.options.workCode || ''}&scene=${this.options
                  .scene || ''}`
              })
            } else if (result.needAuthNickname) {
              uni.redirectTo({
                url: `/my/getRoomNickName/getRoomNickName?action=${this.options.action}&wxRoomId=${this.options
                  .groupId || ''}&billCode=${this.options.billCode}&workCode=${this.options.workCode || ''}&scene=${this
                  .options.scene || ''}`
              })
            } else {
              // 暂无权限
              showTip('您暂无权限查看此工单', '', 2000)
            }
          } else {
            showTip(message || '网络异常，请稍后重试', '', 2000)
          }
        } else {
          showTip(message || '网络异常，请稍后重试', '', 2000)
        }
      } catch (error) {
        showTip(error.message || '网络异常，请稍后重试', '', 2000)
      }
    },
    save(e) {
      this.canTap = true
      this.nickName = e.detail.value.nickName
      getApp().globalData.zcatTrack('上报昵称', this.nickName)
      if (!this.nickName) {
        this.canTap = false
        uni.showToast({
          title: '请输入昵称',
          icon: 'none',
          mask: true
        })
        return
      }
      uni.showModal({
        title: '',
        content: '请尽量保持与微信昵称一致，确认是否使用微信昵称',
        cancelText: '取消',
        confirmText: '确认',
        cancelColor: '#999DA3',
        confirmColor: '#006AFF',
        success: res => {
          if (res.confirm) {
            uni.showLoading()
            const params = {
              nickName: this.nickName,
              wxRoomId: this.options.wxRoomId
            }
            if (this.options.workCode) {
              params.workCode = this.options.workCode
            }
            updateWxRoomUserNickNameApi(params).then(res => {
              uni.hideLoading()
              if (res.status) {
                if (this.options.action === 'openWorkOrderList') {
                  this.goAfterSalesList(this.options.date)
                  return
                }
                if (this.options.scene === 'checkGoodsWight') {
                  this.goSkanWeightDetail(this.options)
                  return
                }
                uni.navigateBack({
                  delta: 1
                })
                this.canTap = false
                if (this.options.fromPage === 'uploadCerity') {
                  return
                }
                const lastPage = getCurrentPages()[getCurrentPages().length - 2]
                if (lastPage) {
                  lastPage.onLoad({ ...this.options })
                }
              } else {
                this.canTap = false
                uni.showToast({
                  title: res.message,
                  icon: 'none'
                })
              }
            })
          }
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.nick-and-photo {
  width: 100%;
  height: 100vh;
  background-color: #fff;
  .header-tips {
    padding: 32rpx 24rpx;
    font-size: 32rpx;
    color: #2373ff;
    font-weight: 600;
    text-align: center;
  }
  .tips {
    padding: 32rpx 24rpx;
    font-size: 28rpx;
    color: #ff9900;
    display: flex;
    align-items: center;
    .tips-image {
      width: 28rpx;
      height: 28rpx;
    }
    .tips-text {
      padding-left: 12rpx;
    }
  }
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
button[disabled]:not([type]) {
  background: #0659ee;
  color: #fff;
  opacity: 0.5;
}
.nickInput {
  margin: 0 24rpx;
  padding: 36rpx 0;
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
