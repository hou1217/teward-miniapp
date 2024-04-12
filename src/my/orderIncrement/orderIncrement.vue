<template>
  <view>
    <view v-if="isBatch" class="tips">批量打印会以勾选的增值为准，若不勾选则以下单的增值为准</view>
    <view class="container" :class="isBatch ? 'isBatch' : ''">
      <view class="valueAdd">
        <!--      <view v-if="isShowMonth" class="item">-->
        <!--        <view class="item-wrap">-->
        <!--          <view class="item-title">月结（未勾选时默认其它支付方式，可直接打单）</view>-->
        <!--          <view class="item-value">-->
        <!--            <zto-switch :checked="selectType" @change="selectTypeChange($event)"></zto-switch>-->
        <!--          </view>-->
        <!--        </view>-->
        <!--      </view>-->
        <template v-for="item in incrementList">
          <view class="item">
            <view class="item-wrap">
              <view class="item-title">{{ item.serviceName }}</view>
              <view v-if="!calExclusionService.includes(item.serviceType)" class="item-value">
                <zto-switch
                  :checked="item.isChecked"
                  :is-disabled="calExclusionService.includes(item.serviceType)"
                  @change="changeSwitch($event, item.serviceType, item)"
                ></zto-switch>
              </view>
              <view v-else class="item-value-txt">
                {{ showDisabledTips(item) }}
              </view>
            </view>
            <block v-if="item.parmInfos && item.parmInfos.length > 0 && item.isChecked">
              <view v-for="service in item.parmInfos">
                <zto-number-input
                  v-if="service.parmType === 'number'"
                  v-model="item.inputMoney"
                  :types="serviceInfo[item.serviceType].types"
                  :tips="serviceInfo[item.serviceType].tips"
                  :errorTips="item.errorTips"
                  :placeholdStr="serviceInfo[item.serviceType].placeholdStr"
                  :max="serviceInfo[item.serviceType].max"
                  @input="getInput($event, item)"
                ></zto-number-input>
              </view>
            </block>
          </view>
          <!--          <view v-else-if="isShowDaiItem(item)" class="item">-->
          <!--            <view class="item-wrap">-->
          <!--              <view class="item-title">代收货款</view>-->
          <!--              <view v-if="isShowDaiSwitch" class="item-value">-->
          <!--                <zto-switch-->
          <!--                  :checked="isDaiShou"-->
          <!--                  :is-disabled="calExclusionService.includes(item.serviceType)"-->
          <!--                  @change="changeSwitch($event, item.serviceType, item)"-->
          <!--                ></zto-switch>-->
          <!--              </view>-->
          <!--              <view v-else class="item-value-txt">-->
          <!--                代收货款不可与到付同时使用-->
          <!--              </view>-->
          <!--            </view>-->
          <!--            <block v-if="isShowDaiSwitch && isDaiShou">-->
          <!--              <zto-number-input-->
          <!--                v-model="daishouMoney"-->
          <!--                :types="'daishou'"-->
          <!--                :tips="'代收金额最多支持一万元'"-->
          <!--                :errorTips="errorDaiTips"-->
          <!--                :placeholdStr="'1<代收金额(￥)≤10000，小数点后2位'"-->
          <!--                @input="getInput($event, item.serviceType)"-->
          <!--              ></zto-number-input>-->
          <!--            </block>-->
          <!--          </view>-->

          <!--          <view v-else-if="isShowBaoItem(item)" class="item">-->
          <!--            <view class="item-wrap">-->
          <!--              <view class="item-title">保价</view>-->
          <!--              <view v-if="isShowBaoSwitch" class="item-value">-->
          <!--                <zto-switch-->
          <!--                  :checked="isBaojia"-->
          <!--                  :is-disabled="calExclusionService.includes(item.serviceType)"-->
          <!--                  @change="changeSwitch($event, item.serviceType, item)"-->
          <!--                ></zto-switch>-->
          <!--              </view>-->
          <!--              <view v-else class="item-value-txt">-->
          <!--                保价不可与到付同时使用-->
          <!--              </view>-->
          <!--            </view>-->
          <!--            <block v-if="isShowBaoSwitch && isBaojia">-->
          <!--              <zto-number-input-->
          <!--                v-model="baojiaMoney"-->
          <!--                :types="'baojia'"-->
          <!--                :tips="'保价金额最多支持三万元'"-->
          <!--                :errorTips="errorBaoTips"-->
          <!--                :placeholdStr="'1<保价金额(￥)≤30000，仅支持整数'"-->
          <!--                :max="30000"-->
          <!--                @input="getInput($event, item.serviceType)"-->
          <!--              ></zto-number-input>-->
          <!--            </block>-->
          <!--          </view>-->
          <!--          <view v-else class="item">-->
          <!--            <view class="item-wrap">-->
          <!--              <view class="item-title">{{ item.serviceName }}</view>-->
          <!--              <view v-if="!calExclusionService.includes(item.serviceType)" class="item-value">-->
          <!--                <zto-switch-->
          <!--                  :checked="item.isChecked"-->
          <!--                  :is-disabled="calExclusionService.includes(item.serviceType)"-->
          <!--                  @change="changeSwitch($event, item.serviceType, item)"-->
          <!--                ></zto-switch>-->
          <!--              </view>-->
          <!--              <view v-else class="disabled-text">{{ showDisabledTips(item) }}</view>-->
          <!--            </view>-->
          <!--          </view>-->
        </template>
      </view>
      <view class="bottom-btn">
        <view class="sure-btn" @tap="sureSelect">确认</view>
      </view>
    </view>
  </view>
</template>
<script>
import { SERVICE_TYPE } from '@/constants/constants'
import { queryServiceForPrintApi } from '@/api/print/print'
import { showTip } from '@/utils/util'

const app = getApp()
export default {
  data() {
    return {
      isBatch: false,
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
      errorBaoTips: '',
      serviceInfo: {
        [SERVICE_TYPE.BAO_JIA]: {
          types: 'baojia',
          tips: '保价金额最多支持三万元',
          placeholdStr: '1<保价金额(￥)≤30000，仅支持整数',
          max: 30000
        },
        [SERVICE_TYPE.DAI_SHOU]: {
          types: 'daishou',
          tips: '代收金额最多支持一万元',
          placeholdStr: '1<代收金额(￥)≤10000，小数点后2位',
          max: 10000
        },
        [SERVICE_TYPE.T1_COLLECTION]: {
          types: 'daishou',
          tips: '代收金额最多支持一万元',
          placeholdStr: '1<代收金额(￥)≤10000，小数点后2位',
          max: 10000
        },
        [SERVICE_TYPE.T3_COLLECTION]: {
          types: 'daishou',
          tips: '代收金额最多支持一万元',
          placeholdStr: '1<代收金额(￥)≤10000，小数点后2位',
          max: 10000
        },
        [SERVICE_TYPE.DAO_FU]: {
          types: 'daofu',
          tips: '到付金额最多支持200元',
          placeholdStr: '1<到付金额(￥)≤200，小数点后2位',
          max: 200
        }
      }
    }
  },
  computed: {
    // 选中的增值
    calSelectService() {
      return this.incrementList?.filter(i => i.isChecked).map(j => j.serviceType) || []
    },
    // 互斥的增值
    calExclusionService() {
      // 当前选中的增值
      const selectedService = this.incrementList?.filter(i => i.isChecked).map(j => j.serviceType) || []
      const service = this.incrementList?.filter(item => selectedService.includes(item.serviceType))
      // 当前选中增值的所有互斥
      return service.map(item => item.exclusiveServiceType || []).flat()
    },
    isOnlineOrder() {
      console.log('isOnlineOrder=====', this.platformIds)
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
      return !this.isDaiShou && !this.isBaojia && !this.calSelectService.includes(SERVICE_TYPE.QIAN_DAN_FAN_HUAN)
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
  onUnload() {
    const lastPage = getCurrentPages()[getCurrentPages().length - 2]
    lastPage.setData({
      refreshFlag: true
    })
  },
  onLoad(options) {
    this.platformIds = JSON.parse(options?.platId) || []
    this.isBatch = JSON.parse(options?.isBatch) || false
    this.selectIncrements = JSON.parse(options.increment)
    this.selectSheet = JSON.parse(options.selectSheet)
    console.log('selectSheet=====', this.selectSheet)
    this.queryServiceForPrint()
    console.log('selectIncrements=====', this.selectIncrements)
  },
  methods: {
    showDisabledTips(item) {
      let msg = ''
      if ([SERVICE_TYPE.BIAO_KUAI, SERVICE_TYPE.TE_KUAI, SERVICE_TYPE.ZUN_XIANG].includes(item.serviceType)) {
        msg = '中通好快/标快 /飞快不可同时使用'
      } else if (
        [SERVICE_TYPE.DAI_SHOU, SERVICE_TYPE.T1_COLLECTION, SERVICE_TYPE.T3_COLLECTION].includes(item.serviceType)
      ) {
        msg = '代收货款不可与到付同时使用'
      } else if ([SERVICE_TYPE.DAO_FU].includes(item.serviceType)) {
        msg = '到付不可与代收货款、保价、签单返还同时使用'
      } else if ([SERVICE_TYPE.BAO_JIA].includes(item.serviceType)) {
        msg = '保价不可与到付同时使用'
      } else if ([SERVICE_TYPE.QIAN_DAN_FAN_HUAN].includes(item.serviceType)) {
        msg = '签单返还不可与到付同时使用'
      }
      return msg
    },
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
            // if (this.isBatch) {
            //   this.incrementList = (res.result || []).filter(
            //     i =>
            //       i.serviceType !== SERVICE_TYPE.DAI_SHOU &&
            //       i.serviceType !== SERVICE_TYPE.DAO_FU &&
            //       i.serviceType !== SERVICE_TYPE.BAO_JIA
            //   )
            // } else {
            //   this.incrementList = res.result || []
            // }
            this.incrementList = res.result || []
            // if (['SF', 'ZJS', 'EMS'].includes(this.selectSheet.expressNo)) {
            //   this.incrementList.push({
            //     serviceCode: 'month',
            //     serviceName: '月结（未勾选时默认其它支付方式，可直接打单）',
            //     serviceType: 999
            //   })
            // }
            this.setDefault()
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

      const daiShouService = this.incrementList?.findIndex(i => i.isChecked && i.serviceType === SERVICE_TYPE.DAI_SHOU)
      if (daiShouService > -1 && !this.incrementList[daiShouService].inputMoney) {
        this.$set(this.incrementList[daiShouService], 'errorTips', '请填写代收金额')
        // this.incrementList[daiShouService].errorTips = '请填写代收金额'
        return
      }
      if (
        daiShouService > -1 &&
        this.incrementList[daiShouService].inputMoney &&
        (this.incrementList[daiShouService].inputMoney <= 1 || this.incrementList[daiShouService].inputMoney > 10000)
      ) {
        showTip('1<代收金额(￥)≤10000，小数点后2位', '', 2000)
        return
      }
      const daiShouT1Service = this.incrementList?.findIndex(
        i => i.isChecked && i.serviceType === SERVICE_TYPE.T1_COLLECTION
      )
      if (daiShouT1Service > -1 && !this.incrementList[daiShouT1Service].inputMoney) {
        this.$set(this.incrementList[daiShouT1Service], 'errorTips', '请填写代收T1金额')
        // this.incrementList[daiShouService].errorTips = '请填写代收金额'
        return
      }
      if (
        daiShouT1Service > -1 &&
        this.incrementList[daiShouT1Service].inputMoney &&
        (this.incrementList[daiShouT1Service].inputMoney <= 1 ||
          this.incrementList[daiShouT1Service].inputMoney > 10000)
      ) {
        showTip('1<代收金额(￥)≤10000，小数点后2位', '', 2000)
        return
      }
      const daiShouT3Service = this.incrementList?.findIndex(
        i => i.isChecked && i.serviceType === SERVICE_TYPE.T3_COLLECTION
      )
      if (daiShouT3Service > -1 && !this.incrementList[daiShouT3Service].inputMoney) {
        this.$set(this.incrementList[daiShouT3Service], 'errorTips', '请填写代收T1金额')
        // this.incrementList[daiShouService].errorTips = '请填写代收金额'
        return
      }
      if (
        daiShouT3Service > -1 &&
        this.incrementList[daiShouT3Service].inputMoney &&
        (this.incrementList[daiShouT3Service].inputMoney <= 1 ||
          this.incrementList[daiShouT3Service].inputMoney > 10000)
      ) {
        showTip('1<代收金额(￥)≤10000，小数点后2位', '', 2000)
        return
      }
      const baojiaService = this.incrementList?.findIndex(i => i.isChecked && i.serviceType === SERVICE_TYPE.BAO_JIA)
      if (baojiaService > -1 && !this.incrementList[baojiaService].inputMoney) {
        this.$set(this.incrementList[baojiaService], 'errorTips', '请填写保价金额')
        // this.incrementList[baojiaService].errorTips = '请填写保价金额'
        return
      }
      if (
        baojiaService > -1 &&
        this.incrementList[baojiaService].inputMoney &&
        (this.incrementList[baojiaService].inputMoney <= 1 || this.incrementList[baojiaService].inputMoney > 30000)
      ) {
        showTip('1<保价金额(￥)≤30000，仅支持整数', '', 2000)
        return
      }
      const daofuService = this.incrementList?.findIndex(i => i.isChecked && i.serviceType === SERVICE_TYPE.DAO_FU)
      if (daofuService > -1 && !this.incrementList[daofuService].inputMoney) {
        this.$set(this.incrementList[daofuService], 'errorTips', '请填写到付金额')
        // this.incrementList[daofuService].errorTips = '请填写到付金额'
        return
      }
      if (
        daofuService > -1 &&
        this.incrementList[daofuService].inputMoney &&
        (this.incrementList[daofuService].inputMoney <= 1 || this.incrementList[daofuService].inputMoney > 200)
      ) {
        showTip('1<到付金额(￥)≤200，小数点后2位', '', 2000)
        return
      }
      // this.incrementList.forEach(item => {
      //   if (item.serviceType === SERVICE_TYPE.DAI_SHOU) {
      //     item.inputMoney = this.daishouMoney || ''
      //   } else if (item.serviceType === SERVICE_TYPE.DAO_FU) {
      //     item.inputMoney = this.daofuMoney || ''
      //   } else if (item.serviceType === SERVICE_TYPE.BAO_JIA) {
      //     item.inputMoney = this.baojiaMoney || ''
      //   }
      // })
      console.log('this.incrementList=====', this.incrementList)
      uni.setStorageSync('selectIncrement', this.incrementList)
      app.globalData.store.dispatch('setState', { selectIncrement: this.incrementList })
      console.log(app.globalData.store.getters.selectIncrement)
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      lastPage.setData({
        refreshFlag: true
      })
      uni.navigateBack({
        delta: 1
      })
    },
    setDefault() {
      console.log('selectIncrements=====', this.selectIncrements)
      this.$nextTick(() => {
        this.incrementList.forEach(item => {
          this.selectIncrements.forEach(i => {
            if (i.serviceType === item.serviceType && i.isChecked) {
              // if (item.serviceType === SERVICE_TYPE.DAI_SHOU) {
              //   this.daishouMoney = i.inputMoney || ''
              //   this.isDaiShou = true
              // } else if (item.serviceType === SERVICE_TYPE.DAO_FU && i.isChecked) {
              //   this.daofuMoney = i.inputMoney || ''
              //   this.isDaoFu = true
              // } else if (item.serviceType === SERVICE_TYPE.BAO_JIA && i.isChecked) {
              //   this.baojiaMoney = i.inputMoney || ''
              //   this.isBaojia = true
              // }
              this.$set(item, 'inputMoney', i.inputMoney || '')
              this.$set(item, 'isChecked', i.isChecked || false)
            }
          })
        })
        console.log('this.incrementList=====', this.incrementList)
      })
    },
    isShowDaoItem(item) {
      return item.serviceType === SERVICE_TYPE.DAO_FU
    },
    isShowBaoItem(item) {
      return item.serviceType === SERVICE_TYPE.BAO_JIA
    },
    isShowDaiItem(item) {
      return item.serviceType === SERVICE_TYPE.DAI_SHOU
    },
    changeSwitch(checked, type, data) {
      // if (type === SERVICE_TYPE.DAI_SHOU) {
      //   this.isDaiShou = checked
      //   if (!checked) {
      //     this.daishouMoney = ''
      //     this.errorDaiTips = ''
      //   }
      // } else if (type === SERVICE_TYPE.DAO_FU) {
      //   this.isDaoFu = checked
      //   if (!checked) {
      //     this.daofuMoney = ''
      //     this.errorDaoTips = ''
      //   }
      // } else if (type === SERVICE_TYPE.BAO_JIA) {
      //   this.isBaojia = checked
      //   if (!checked) {
      //     this.baojiaMoney = ''
      //     this.errorBaoTips = ''
      //   }
      // }
      // this.$set(data, 'isChecked', checked)
      this.$nextTick(() => {
        this.$set(data, 'isChecked', checked)
      })
    },
    getInput(e, item) {
      item.inputMoney = e
      if (e) {
        item.errorTips = ''
      }
      // if (type === SERVICE_TYPE.DAI_SHOU) {
      //   this.daishouMoney = e
      //   if (e) {
      //     this.errorDaiTips = ''
      //   }
      // } else if (type === SERVICE_TYPE.DAO_FU) {
      //   this.daofuMoney = e
      //   if (e) {
      //     this.errorDaoTips = ''
      //   }
      // } else if (type === SERVICE_TYPE.BAO_JIA) {
      //   this.baojiaMoney = e
      //   if (e) {
      //     this.errorBaoTips = ''
      //   }
      // }
    }
  }
}
</script>

<style scoped lang="scss">
@import '@/scss/themeVar.scss';
.tips {
  font-size: 24rpx;
  color: #faad14;
  padding: 20rpx;
  box-sizing: border-box;
  line-height: 32rpx;
  background-color: rgba(250, 173, 20, 0.1);
}
.container {
  width: 100%;
  height: 100vh;
  background-color: $--color-white;
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  &.isBatch {
    height: calc(100vh - 72rpx);
  }
  .bottom-btn {
    padding: 20rpx 30rpx 20rpx 30rpx;
    border-top: 1rpx solid #ebeced;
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
        font-size: 24rpx;
        box-sizing: border-box;
        padding: 0 32rpx;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .disabled-text {
          color: #c2c4c8;
        }
      }
    }

    .firstItem {
      margin-top: 20rpx;
    }
    .item-value-txt {
      height: 36rpx;
      opacity: 1;
      font-family: PingFang SC;
      font-size: 24rpx;
      font-weight: normal;
      line-height: 36rpx;
      text-align: right;
      letter-spacing: 0px;
      color: $--color-text-disabled;
    }
  }
}
</style>
