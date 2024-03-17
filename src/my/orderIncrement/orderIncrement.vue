<template>
  <view class="container">
    <view class="valueAdd">
      <template v-for="item in incrementList">
        <view v-if="isShowDaoItem(item)" class="item">
          <view class="item-wrap">
            <view class="item-title">到付</view>
            <view v-if="isShowDaoSwitch" class="item-value">
              <zto-switch :checked="isDaoFu" @change="changeSwitch($event, item.serviceType, item)"></zto-switch>
            </view>
            <view v-else class="item-value-txt">
              到付不可与代收货款、保价同时使用
            </view>
          </view>
          <block v-if="isShowDaoSwitch && isDaoFu">
            <zto-number-input
              v-model="daofuMoney"
              :types="'daofu'"
              :title="'到付金额'"
              :tips="'到付金额最多支持200元'"
              :errorTips="errorDaoTips"
              :placeholdStr="'请输入1-200（仅保留2位小数）'"
              :max="200"
              @input="getInput($event, item.serviceCode)"
            ></zto-number-input>
          </block>
        </view>
        <view v-else-if="isShowDaiItem(item)" class="item">
          <view class="item-wrap">
            <view class="item-title">代收货款</view>
            <view v-if="isShowDaiSwitch" class="item-value">
              <zto-switch :checked="isDaiShou" @change="changeSwitch($event, item.serviceType, item)"></zto-switch>
            </view>
            <view v-else class="item-value-txt">
              代收货款不可与到付同时使用
            </view>
          </view>
          <block v-if="isShowDaiSwitch && isDaiShou">
            <zto-number-input
              v-model="daishouMoney"
              :types="'daishou'"
              :title="'代收金额'"
              :tips="'代收金额最多支持一万元'"
              :errorTips="errorDaiTips"
              :placeholdStr="'请输入1-10000（仅保留2位小数）'"
              @input="getInput($event, item.serviceCode)"
            ></zto-number-input>
          </block>
        </view>

        <view v-else-if="isShowBaoItem" class="item">
          <view class="item-wrap">
            <view class="item-title">保价</view>
            <view v-if="isShowBaoSwitch" class="item-value">
              <zto-switch :checked="isBaojia" @change="changeSwitch($event, item.serviceType, item)"></zto-switch>
            </view>
            <view v-else class="item-value-txt">
              保价不可与到付同时使用
            </view>
          </view>
          <block v-if="isShowBaoSwitch && isBaojia">
            <zto-number-input
              v-model="baojiaMoney"
              :types="'baojia'"
              :title="'保价金额'"
              :tips="'保价金额最多支持三万元'"
              :errorTips="errorBaoTips"
              :placeholdStr="'请输入1-30000的整数'"
              :max="30000"
              @input="getInput($event, item.serviceCode)"
            ></zto-number-input>
          </block>
        </view>
        <view v-else class="item">
          <view class="item-wrap">
            <view class="item-title">{{ item.serviceName }}</view>
            <view class="item-value">
              <zto-switch :checked="item.isChecked" @change="changeSwitch($event, item.serviceType, item)"></zto-switch>
            </view>
          </view>
        </view>
      </template>
    </view>
    <view class="bottom-btn">
      <view class="sure-btn" @tap="sureSelect">确认</view>
    </view>
  </view>
</template>
<script>
import { SERVICE_TYPE } from '@/constants/constants'
import { queryServiceForPrintApi } from '@/api/print/print'

const app = getApp()
export default {
  data() {
    return {
      selectIncrements: null,
      selectSheet: null,
      platformIds: [],
      incrementList: [],
      isDaiShou: false,
      isDaoFu: false,
      isBaojia: false,
      isSubmit: true,
      daishouMoney: '',
      daofuMoney: '',
      baojiaMoney: '',
      errorDaiTips: '',
      errorDaoTips: '',
      errorBaoTips: ''
    }
  },
  computed: {
    isOnlineOrder() {
      if (this.platformIds.length === 1) {
        return !['LocalOffline', 'LocalStore'].includes(this.platformIds)
      }
      const platformIds = this.platformIds.filter(item => item !== 'LocalOffline' && item !== 'LocalStore')
      console.log('platformIds=====', platformIds)
      return platformIds.length > 0
    },
    // 能选择代收
    isShowDaiSwitch() {
      return !this.isDaoFu
    },
    // 能选择到付
    isShowDaoSwitch() {
      return !this.isDaiShou && !this.isBaojia
    },
    // 能选择保价
    isShowBaoSwitch() {
      return !this.isDaoFu
    }
    // isShowDaiItem() {
    //   return true
    // },
    // isShowDaoItem() {
    //   return true
    // },
    // isShowBaoItem() {
    //   return true
    // }
  },
  onShow() {},
  onLoad(options) {
    this.platformIds = options?.platId || []
    // this.selectIncrements = JSON.parse(options.increment)
    this.selectSheet = JSON.parse(options.selectSheet)
    console.log('selectSheet=====', this.selectSheet)
    this.queryServiceForPrint()
    console.log('selectIncrements=====', this.selectIncrements)
    // const incrementLists = this.selectSheet?.segmentInfo?.serviceInfos?.filter(item => item.power) || []
    // this.incrementList = JSON.parse(JSON.stringify(incrementLists))
    // this.setDefault(this.selectIncrements)
  },
  methods: {
    queryServiceForPrint() {
      if (!this.selectSheet) return []
      uni.showLoading()
      queryServiceForPrintApi({
        shareFrom: this.selectSheet.shareFrom,
        vendorCode: this.selectSheet.vendorCode,
        shopId: this.selectSheet.shopId,
        platformType: this.selectSheet.platformType,
        expressNo: this.selectSheet.expressNo,
        siteCode: this.selectSheet.siteCode,
        electronicAccount: this.selectSheet.electronicAccount,
        platformId: 'LocalStore'
      })
        .then(res => {
          if (res.status) {
            this.incrementList = res.result || []
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .finally(() => {
          uni.hideLoading()
        })
    },
    sureSelect() {
      const selectedService = this.incrementList?.filter(i => i.isChecked).map(j => j.serviceType) || []
      console.log('selectedService=====', selectedService)
      if (
        (selectedService.includes(10) && selectedService.includes(11)) ||
        (selectedService.includes(0) && selectedService.includes(11)) ||
        (selectedService.includes(10) && selectedService.includes(0))
      ) {
        uni.showModal({
          title: '提示',
          content: '中通标快，中通好快和中通飞快互斥，只能选择一种增值进行打印',
          confirmText: '我知道了',
          showCancel: false,
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
            } else if (res.cancel) {
            }
          }
        })
        return false
      }
      this.incrementList.forEach(item => {
        if (item.serviceCode === 'collectionService') {
          item.inputMoney = this.daishouMoney || ''
        } else if (item.serviceCode === 'codService') {
          item.inputMoney = this.daofuMoney || ''
        } else if (item.serviceCode === 'insurancePriceService') {
          item.inputMoney = this.baojiaMoney || ''
        }
      })
      console.log('this.incrementList=====', this.incrementList)
      uni.setStorageSync('selectIncrement', this.incrementList)
      app.globalData.store.dispatch('setState', { selectIncrement: this.incrementList })
      console.log(app.globalData.store.getters.selectIncrement)
      uni.navigateBack({
        delta: 1
      })
    },
    setDefault(selectIncrements) {
      console.log('selectIncrements=====', selectIncrements)
      this.$nextTick(() => {
        this.incrementList.forEach(item => {
          selectIncrements.forEach(i => {
            if (i.serviceCode === item.serviceCode) {
              if (item.serviceCode === 'collectionService') {
                this.daishouMoney = i.inputMoney || ''
              } else if (item.serviceCode === 'codService') {
                this.daofuMoney = i.inputMoney || ''
              } else if (item.serviceCode === 'insurancePriceService') {
                this.baojiaMoney = i.inputMoney || ''
              }
              this.$set(item, 'isChecked', i.isChecked)
            }
          })
        })
        console.log('this.incrementList=====', this.incrementList)
      })
    },
    isShowDaoItem(item) {
      return item.serviceType === SERVICE_TYPE.DAO_FU && this.isOnlineOrder
    },
    isShowBaoItem(item) {
      return item.serviceType === SERVICE_TYPE.BAO_JIA && this.isOnlineOrder
    },
    isShowDaiItem(item) {
      return item.serviceType === SERVICE_TYPE.DAI_SHOU && this.isOnlineOrder
    },
    changeSwitch(checked, type, data) {
      if (type === SERVICE_TYPE.DAI_SHOU) {
        this.isDaiShou = checked
        if (!checked) {
          this.daishouMoney = ''
          this.errorDaiTips = ''
        }
      } else if (type === SERVICE_TYPE.DAO_FU) {
        this.isDaoFu = checked
        if (!checked) {
          this.daofuMoney = ''
          this.errorDaoTips = ''
        }
      } else if (type === SERVICE_TYPE.BAO_JIA) {
        this.isBaojia = checked
        if (!checked) {
          this.baojiaMoney = ''
          this.errorBaoTips = ''
        }
      }
      this.$set(data, 'isChecked', checked)
      // this.$nextTick(() => {
      //   this.$set(data, 'isChecked', checked)
      //   console.log(app.globalData.store.getters)
      // })
    },
    getInput(e, type) {
      if (type === SERVICE_TYPE.DAI_SHOU) {
        this.daishouMoney = e
        if (e) {
          this.errorDaiTips = ''
        }
      } else if (type === SERVICE_TYPE.DAO_FU) {
        this.daofuMoney = e
        if (e) {
          this.errorDaoTips = ''
        }
      } else if (type === SERVICE_TYPE.BAO_JIA) {
        this.baojiaMoney = e
        if (e) {
          this.errorBaoTips = ''
        }
      }
    }
  }
}
</script>

<style scoped lang="scss">
@import '@/scss/themeVar.scss';
.container {
  width: 100%;
  height: 100vh;
  background-color: $--color-white;
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  .bottom-btn {
    padding: 20rpx 30rpx 20rpx 30rpx;
    border-top: 1rpx solid #e4e7ed;
    padding-bottom: env(safe-area-inset-bottom);
    .sure-btn {
      margin-bottom: 20rpx;
      background: #006aff;
      height: 88rpx;
      border-radius: 44rpx;
      font-size: 32rpx;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  .valueAdd {
    width: 100%;
    overflow: hidden;
    background: $--color-white;
    .valueAdd-title {
      height: 40rpx;
      padding-left: 32rpx;
      font-size: 32rpx;
      font-weight: 600;
      line-height: 40rpx;
      display: flex;
      align-items: center;
      letter-spacing: 0px;
      color: $--color-text-primarys;
    }
    .item {
      width: 100%;
      min-height: 112rpx;
      border-bottom: 1rpx solid $--color-line-light;
      overflow: hidden;
      .item-title {
        font-size: 28rpx;
        color: $--color-text-secondarys;
      }
      .item-wrap {
        width: 100%;
        height: 112rpx;
        font-size: 28rpx;
        box-sizing: border-box;
        padding: 0 32rpx;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
    }

    .firstItem {
      margin-top: 20rpx;
    }
    .item-value-txt {
      height: 36rpx;
      opacity: 1;
      font-family: PingFang SC;
      font-size: 28rpx;
      font-weight: normal;
      line-height: 36rpx;
      text-align: right;
      letter-spacing: 0px;
      color: $--color-text-disabled;
    }
  }
}
</style>
