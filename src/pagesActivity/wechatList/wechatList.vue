<template>
  <view class="wechatWrap">
    <can-alpply :applyList="applyList" @checkboxChange="checkboxChange"></can-alpply>
    <has-apply :hasApplyList="hasApplyList"></has-apply>
    <view v-if="applyList.length > 0" class="opt">
      <label class="allradio" @click="onChangeAll">
        <checkbox :checked="allChecked" style="transform:scale(0.7)" />
        <text>全选</text>
      </label>
      <button v-if="disabledApply" class="disablebtn" type="default" :disabled="disabledApply">立即申请</button>
      <button v-else type="default" :disabled="disabledApply" @tap.stop.prevent="onConfirm">立即申请</button>
    </view>
  </view>
</template>

<script>
import { getElectronicList, wxGetUserInfo, wxLogin, miniappLogin, applyGroupManual } from '@/utils/service'
import HasApply from './hasApply'
import CanAlpply from './canApply'

const app = getApp()
export default {
  components: {
    HasApply,
    CanAlpply
  },
  data() {
    return {
      applyList: [], // 可申请列表
      selectList: [], // 已经选择得列表
      hasApplyList: [], // 已经申请过的
      allChecked: false,
      options: {}
    }
  },
  computed: {
    disabledApply() {
      return this.selectList?.length <= 0
    }
  },
  onLoad(options) {
    if (options) this.options = options
  },
  async onShow() {
    await this.needLoginWechat()
    this.getElectronicList()
  },
  methods: {
    onBindSheet() {
      uni.navigateTo({
        url: '/pagesPackage/center/page/eFace/eFace'
      })
    },
    async getElectronicList() {
      uni.showLoading()
      try {
        const { status, result, message } = await getElectronicList({})
        if (status) {
          const { notApplyPartnerDTOList, partnerInfoDTOList } = result
          if (notApplyPartnerDTOList?.length > 0) {
            this.applyList = notApplyPartnerDTOList.map(ele => {
              // 如果代入的有面单，自动选中
              if (options?.companyId === ele.partnerId) {
                return {
                  ...ele,
                  checked: true
                }
              }
              return {
                ...ele,
                checked: false
              }
            })
          } else {
            this.applyList = []
          }
          this.hasApplyList = partnerInfoDTOList || []
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
        uni.hideLoading()
      } catch (error) {
        uni.showToast({
          title: '网络异常，请重试',
          icon: 'none'
        })
        uni.hideLoading()
      }
    },
    async onConfirm() {
      const list = this.applyList.filter(ele => this.selectList.includes(ele.partnerId))
      if (list?.length > 0) {
        const partnerInfoDTOList = list.map(ele => {
          const { partnerId, orderType, siteCode, siteName, customerManagerPhone } = ele
          return {
            partnerId,
            orderType,
            siteCode,
            siteName,
            customerManagerPhone
          }
        })
        try {
          const { status, message } = await applyGroupManual({ partnerInfoDTOList })
          if (status) {
            uni.showToast({
              title: message,
              icon: 'none',
              duration: 2000,
              mask: true
            })
            setTimeout(() => {
              this.getElectronicList()
            }, 2000)
          } else {
            uni.showToast({
              title: message,
              icon: 'none'
            })
          }
        } catch (error) {}
      }
    },
    checkboxChange(item) {
      this.selectList = item
      const isall = this.applyList?.length === this.selectList?.length
      this.allChecked = isall
    },
    onChangeAll() {
      this.allChecked = !this.allChecked
      if (this.allChecked) {
        this.applyList = this.applyList.map(ele => {
          return {
            ...ele,
            checked: true
          }
        })
        this.selectList = this.applyList.map(ele => ele.partnerId)
      } else {
        this.applyList = this.applyList.map(ele => {
          return {
            ...ele,
            checked: false
          }
        })
        this.selectList = []
      }
    },
    // 微信 - 登录判断方法
    needLoginWechat() {
      return new Promise(resolve => {
        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
          wxGetUserInfo().then(res => {
            if (!res) {
              this.setData({
                authVisible: true
              })
              return false
            }
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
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
                        }
                      }
                    })
                    resolve(false)
                  }
                  resolve(true)
                })
            } else {
              resolve(true)
            }
          })
        } else {
          resolve(true)
        }
      })
    }
  }
}
</script>

<style lang="scss">
.wechatWrap {
  padding: 20rpx;
  padding-bottom: 200rpx;
  box-sizing: border-box;
  .opt {
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 20rpx 48rpx 70rpx;
    background: #ffffff;
    box-sizing: border-box;
    z-index: 999;
    .disablebtn {
      background: #99c3ff;
    }
  }

  .opt button {
    width: 360rpx;
    height: 88rpx;
    line-height: 88rpx;
    background-color: #0659ee;
    border-radius: 44rpx;
    padding: 0;
    color: #ffffff;
    font-size: 32rpx;
    margin: 0;
  }
  .opt button::after {
    border: none;
  }
  .allradio text {
    color: #232b3a;
    font-size: 28rpx;
  }
  checkbox .wx-checkbox-input {
    border-radius: 50%; /* 圆角 */
    width: 46rpx; /* 背景的宽 */
    height: 46rpx; /* 背景的高 */
  }
  /* 选中后的 背景样式*/
  checkbox .wx-checkbox-input.wx-checkbox-input-checked {
    border: 1rpx solid #0659ee;
    background: #0659ee;
  }

  checkbox .wx-checkbox-input.wx-checkbox-input-checked::before {
    border-radius: 50%; /* 圆角 */
    width: 40rpx; /* 选中后对勾大小，不要超过背景的尺寸 */
    height: 40rpx; /* 选中后对勾大小，不要超过背景的尺寸 */
    line-height: 40rpx;
    text-align: center;
    font-size: 30rpx; /* 对勾大小 30rpx */
    color: #fff; /* 对勾颜色 白色 */
    background: transparent;
    transform: translate(-50%, -50%) scale(1);
    -webkit-transform: translate(-50%, -50%) scale(1);
  }
}
</style>
