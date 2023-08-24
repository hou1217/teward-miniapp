<template>
  <view>
    <e-face-account-new v-if="isNew" :from="from" :source="source"></e-face-account-new>
    <e-face-account-old v-else :from="from" :source="source"></e-face-account-old>
  </view>
</template>

<script>
import eFaceAccountOld from './eFaceAccountOld'
import eFaceAccountNew from './eFaceAccountNew'
import { wxGetUserInfo, miniappLogin, login, wxLogin } from '@/utils/service.js'

const app = getApp()
export default {
  components: {
    eFaceAccountOld,
    eFaceAccountNew
  },
  data() {
    return {
      isNew: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.eFaceAccountNew,
      from: '',
      source: ''
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    uni.setNavigationBarTitle({
      title: '电子面单账号管理'
    })

    if (options.from) {
      this.setData({
        from: options.from
      })
    }
    this.source = options.source || ''
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.onShowClone3389()
  },
  methods: {
    /**
     * 生命周期函数--监听页面显示
     */
    onShowClone3389() {
      // this.searchData(app.globalData.eFaceTamp);
      if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
        this.handleUserAuth()
      }
    },

    // 判断登录授权
    handleUserAuth() {
      if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
        wxGetUserInfo().then(res => {
          if (!res) {
            this.setData({
              authVisible: true
            })
            return false
          }
          wxLogin()
            .then(res => miniappLogin(res))
            .then(res => {
              if (!res) {
                uni.showModal({
                  title: '温馨提示',
                  content: '登录后才可进行更多操作，请登录',
                  cancelText: '暂不登录',
                  confirmText: '立即登录',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    uni.hideLoading()

                    if (res.confirm) {
                      uni.navigateTo({
                        url: '/pages/authorization/authorization'
                      })
                    } else if (res.cancel) {
                      //
                    }
                  }
                })
                return false
              }

              return true
            })
        })
        return false
      }

      return true
    },

    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        // console.log('用户拒绝授权');
        return
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.onShowClone3389({})
        })
        this.closeAuthPopup()
      })
    },

    // 关闭授权弹窗
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.borderNone {
  border: none !important;
}

.container {
  position: relative;
  padding-bottom: 140rpx;
}

.no-face-account {
  color: #999999;
  font-size: 30rpx;
  line-height: 300rpx;
  text-align: center;
}

.how-add-face-account {
  color: #999;
  font-size: 30rpx;
  padding: 0 30rpx;
}

.how-add-face-account .title {
  color: #333333;
  font-size: 34rpx;
  margin-bottom: 40rpx;
}

.btnBox {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: #fff;
  padding: 24rpx 0 50rpx;

  .btn-list {
    padding: 0 30rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .courier-btn {
      width: 335rpx;
      height: 80rpx;
      font-size: 34rpx;
      font-weight: 400;
      color: #0659ee;
      padding: 0;
      margin: 0;
      line-height: 74rpx;
      border-radius: 8rpx;
      border: 1rpx solid #0659ee;
    }

    .eface-btn {
      width: 335rpx;
      font-size: 34rpx;
      height: 80rpx;
      font-weight: 400;
      color: #ffffff;
      padding: 0;
      margin: 0;
      line-height: 74rpx;
      border-radius: 8rpx;
    }
  }
}

.btn {
  width: 650rpx;
  border: none;
  margin: 0 auto;
  font-size: 32rpx;
}

.space-right-10 {
  margin-right: 15px;
}

.branch-account-list .deleteImage,
.agreement-courier-list .deleteImage {
  position: absolute;
  right: 40rpx;
  top: 30rpx;
  width: 40rpx;
  height: 44rpx;
  z-index: 1;
}

.agreement-courier-list .title,
.branch-account-list .title {
  color: #333333;
  font-size: 28rpx;
  padding: 20rpx 30rpx;
  overflow: hidden;
}
.applyhiswrap {
  overflow: hidden;
  color: #333333;
  font-size: 28rpx;
  padding: 20rpx 30rpx;
}
.applyhistory {
  float: right;
}

.listBox {
  margin-bottom: 30rpx;
  position: relative;
  padding: 0 20rpx;

  .list {
    border-radius: 16rpx;
    position: relative;
    background: #fff;

    .account-bottom {
      display: flex;
      align-items: center;
      padding: 20rpx 30rpx;
      justify-content: space-between;

      .account-bottom-left {
        font-size: 26rpx;
        font-weight: 400;
        color: #333333;
      }

      .account-bottom-right {
        display: flex;
        align-items: center;
        justify-content: flex-end;

        .account-btn {
          min-width: 160rpx;
          font-size: 24rpx;
          font-weight: 400;
          color: #333333;
          margin-left: 20rpx;
          border-radius: 30rpx;
          border: 1rpx solid #e5e5e5;
        }
      }
    }

    .account-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20rpx 30rpx;
      border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);

      .account-header-left {
        display: flex;
        align-items: center;
      }

      .account-header-right {
        .auth-type-icon {
          width: 52rpx;
          height: 30rpx;
          display: block;
        }
      }

      .account-header-box {
        display: flex;
        align-items: center;
      }

      .account-type-icon {
        width: 34rpx;
        height: 34rpx;
      }

      .account-type-text {
        font-size: 26rpx;
        font-weight: 400;
        color: #333333;
        padding-left: 8rpx;
      }
    }

    .account-content-info {
      display: flex;
      align-items: center;
      padding: 20rpx 30rpx;
      border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
      &.pb {
        position: relative;
        padding-bottom: 70rpx;
      }
      .account-icon {
        width: 60rpx;
        height: 60rpx;
      }
      .btn-box-right {
        width: 100%;
        padding: 0 20rpx;
        box-sizing: border-box;
        text-align: right;
        padding-top: 10rpx;
        position: absolute;
        left: 0;
        bottom: 0;
        .account-btn {
          display: inline-block !important;
          width: 100rpx !important;
          font-size: 24rpx !important;
          line-height: 50rpx !important;
          padding: 0 20rpx !important;
          font-weight: 400;
          color: #333333;
          border-radius: 30rpx !important;
          border: 1rpx solid #e5e5e5 !important;
        }
      }
      .account-content {
        padding-left: 20rpx;
        width: calc(100% - 80rpx);

        .account-company {
          font-size: 28rpx;
          font-weight: 500;
          color: #333333;
        }
        .account-companyId {
          font-size: 26rpx;
          font-weight: 400;
          color: #999999;
        }

        .account-count {
          font-size: 26rpx;
          font-weight: 400;
          color: #333333;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .account-box {
          display: flex;
          align-items: center;
        }
        .account-detail {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
      }
    }
  }
}

.shareAccountListBox {
  margin-bottom: 30rpx;
  position: relative;
}

.operationBtn {
  padding: 20rpx 0;
  font-size: 32rpx;
  margin-top: 20rpx;
  border-top: 1rpx solid #e6e6e6;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.operationBtn view {
  display: flex;
  align-items: center;
}

.operationBtn image {
  width: 21rpx;
  height: 36rpx;
  margin-left: 20rpx;
}

.operationBtn text {
  color: #333;
}

.companyName text {
  color: #333;
}

.companyName image {
  width: 50rpx;
  height: 18rpx;
  margin-right: 20rpx;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

.PrinterTotol {
  width: 90%;
  margin: 10px auto;
  background-color: #fff;
  border-radius: 10px;
}

.PrinterTotol > text {
  display: block;
  border-bottom: 1px solid #d9d9d9;
  padding: 15px 0;
  text-align: center;
  font-size: 15px;
}

.PrinterTotol > text:active {
  opacity: 0.7;
}

.PrinterTotol > text:last-child {
  border-bottom: 0px;
}

.authPrinterTotol {
  width: 100%;
  /* margin: 0 auto 10px; */
  background-color: #fff;
  position: relative;
  padding-top: 80rpx;
  text-align: center;
  overflow: hidden;
}

.closePopup {
  position: absolute;
  right: 20rpx;
  top: 20rpx;
  font-size: 60rpx;
  padding: 0 25rpx;
  color: #ccc;
}

.authText {
  font-size: 36rpx;
  color: #333333;
  margin: 30rpx 0;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  background: #00bd64;
  color: #fff;
  margin: 50rpx auto 80rpx;
}

.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}

.cooperation {
  margin-left: 5rpx;
  font-size: 20rpx;

  .teamwork {
    background-color: rgba(82, 196, 26, 0.1);
    padding: 5rpx;
    border-radius: 14rpx 0 14rpx 0;
    color: #52c41a;
  }

  .forbidden {
    background-color: rgba(245, 36, 45, 0.1);
    padding: 5rpx;
    border-radius: 14rpx 0 14rpx 0;
    color: #f5242d;
  }
}
</style>
