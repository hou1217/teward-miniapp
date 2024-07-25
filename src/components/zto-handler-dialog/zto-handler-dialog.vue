<template>
  <uni-popup ref="dialog" type="center" :maskClick="maskClick" @change="handleChange">
    <view class="zto-dialog">
      <view class="advertising-close" @tap="close">
        <view class="line x"></view>
        <view class="line y"></view>
      </view>
      <view class="title">
        <view class="text">{{ title }}</view>
      </view>
      <view v-if="calBtnList && calBtnList.length > 0" class="footer">
        <view class="one-btn-line">
          <view v-for="(item, i) in calBtnList" :key="i" class="btnwrap" @tap="triggerEvent(item)">
            <view class="btnname" :class="{ active: item.active }">{{ item.name }}</view>
            <view v-if="item.desc" class="btndesc">{{ item.desc }}</view>
          </view>
        </view>
      </view>
    </view>
  </uni-popup>
</template>

<script>
import uniPopup from '@/components/uni-popup/uni-popup'
import { getQueryVariable } from '@/utils/util.js'
import { queryProtocolInfo, getStaffInfoByCode } from '@/utils/service.js'
import { getCustomerUserInfo } from '@/api/userInfo'

const app = getApp()

export default {
  components: {
    uniPopup
  },
  props: {
    title: {
      type: String,
      default: ''
    },
    btnInfo: {
      type: Object,
      default: () => {}
    },
    maskClick: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      btnList: [
        { name: '有电子面单，去绑定', desc: null, event: 'goBindSheet', active: true },
        { name: '没有电子面单，去申请', desc: null, event: 'goApplySheet' },
        {
          name: '绑定协议快递员面单',
          desc: '请扫描中通快递员的专属二维码，提交合作申请',
          event: 'scanCode'
        }
      ]
    }
  },
  computed: {
    calBtnList() {
      const { hasExclusiveStaffFlag } = this.btnInfo
      if (hasExclusiveStaffFlag) {
        const btnList = [
          {
            name: '绑定协议快递员面单',
            desc: '检测到您有合作的快递员，可升级为协议快递员，使用该业务员面单进行打单',
            event: 'goBindSheetOfCombine',
            active: true
          },
          { name: '没有电子面单，去申请', desc: null, event: 'goApplySheet' },
          { name: '有电子面单，去绑定', desc: null, event: 'goBindSheet' }
        ]
        return btnList
      }
      return this.btnList
    }
  },
  methods: {
    open() {
      this.$refs.dialog.open()
    },
    close() {
      this.$refs.dialog.close()
    },
    handleChange(isVisible) {
      if (!isVisible) {
        this.$emit('close')
      }
    },
    triggerEvent(item) {
      this.close()
      if (item.event === 'goBindSheet') {
        uni.navigateTo({
          url: '/pagesPackage/center/page/eFace/eFace'
        })
      } else if (item.event === 'goApplySheet') {
        uni.navigateTo({
          url: '/pagesPackage/applyFaceSheet/applyFaceSheet'
        })
      } else if (item.event === 'scanCode') {
        this.bindingAgreementCourier()
      } else if (item.event === 'goBindSheetOfCombine') {
        const { staffCode, staffName, staffMobille, siteName } = this.btnInfo?.staffInfo
        uni.navigateTo({
          url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${staffCode}&staffName=${staffName}&staffMobille=${staffMobille}&siteName=${siteName}&from=alertdialog`
        })
      }
    },
    // 绑定协议快递员
    async bindingAgreementCourier() {
      uni.showModal({
        title: '温馨提示',
        content: '请扫描中通快递员的专属二维码，提交合作申请',
        confirmText: '去扫描',
        cancelColor: '#333333',
        confirmColor: '#0659EE',
        success: res => {
          if (res.confirm) {
            uni.scanCode({
              success: res => {
                if (res.errMsg == 'scanCode:ok') {
                  if (res.result.indexOf('staffCode') != -1) {
                    getApp().globalData.isScan = true
                    this.jumpByStaffCode(getQueryVariable(res.result, 'staffCode'))
                  } else if (res.result.indexOf('expressmanCode') != -1) {
                    getApp().globalData.isScan = true
                    this.jumpByStaffCode(getQueryVariable(res.result, 'expressmanCode'))
                  } else {
                    uni.showToast({
                      title: '目前仅支持扫描中通快递员的专属二维码！',
                      icon: 'none'
                    })
                  }
                }
              }
            })
          } else if (res.cancel) {
            // console.log('用户点击取消');
          }
        }
      })
    },
    jumpByStaffCode(staffCode) {
      queryProtocolInfo({
        staffCode
      }).then(res => {
        if (!res.status) {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        } else if (res.result) {
          // 协议已存在，判断协议的状态，然后跳转页面
          // 0-等待通过（申请中），1-申请成功（已合作），2-终止合作，3-申请失败
          if (res.result.status == 1) {
            app.globalData.query = {}
            uni.navigateTo({
              url: '/pagesPackage/newOrder/newOrder'
            })
          } else {
            app.globalData.query = {}
            uni.navigateTo({
              url: '/pagesPackage/staffList/staffList'
            })
          }
        } else {
          app.globalData.putPreloadData(
            'apply',
            Promise.all([
              getStaffInfoByCode({
                request: JSON.stringify({
                  staffCode
                })
              }),
              getCustomerUserInfo()
            ])
          )
          app.globalData.query = {}
          uni.navigateTo({
            url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${staffCode}&source=${this.source}`
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';

.zto-dialog {
  position: relative;
  background: #fff;
  border-radius: $--border-radius-md;
  width: 630rpx;
  padding-top: 10rpx;

  .title {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    color: $--color-text-primarys;
    font-weight: 500;
    padding: 30rpx 80rpx;
    box-sizing: border-box;
    .icon {
      width: 46rpx;
      height: 46rpx;
      background-repeat: no-repeat;
      margin-right: 20rpx;
      view {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
    .text {
      font-size: 30rpx;
      font-weight: 500;
      text-align: center;
      line-height: 40rpx;
    }
  }

  .iconm {
    width: 80rpx;
    height: 80rpx;
    margin: 0 auto;
    margin-top: 30rpx;
  }
  .footer {
    .blue-light {
      background: #e8f3ff;
      color: $--color-primary !important;
      border-color: #e8f3ff !important;
    }

    .one-btn-line {
      .btnwrap {
        display: block;
        width: 100%;
        padding: 24rpx 48rpx;
        border-top: 1rpx solid #ebeced;
        box-sizing: border-box;
        .btnname {
          width: 100%;
          font-size: 36rpx;
          text-align: center;
          color: #999da3;
          &.active {
            color: $--color-primary;
          }
        }
        .btndesc {
          width: 100%;
          font-size: 24rpx;
          font-weight: normal;
          line-height: 38rpx;
          color: #999da3;
          margin-top: 12rpx;
        }
      }
    }
  }
  .advertising-close {
    width: 52rpx;
    height: 52rpx;
    position: absolute;
    top: 8rpx;
    right: 8rpx;
    .line {
      width: 32rpx;
      height: 3rpx;
      position: absolute;
      left: 13rpx;
      top: 25rpx;
      background: #999999;
      &.x {
        transform: rotate(45deg);
      }
      &.y {
        transform: rotate(-45deg);
      }
    }
  }
}
</style>
