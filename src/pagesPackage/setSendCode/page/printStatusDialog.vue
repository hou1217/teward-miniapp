<template>
  <send-popup
    ref="popup"
    class="print-pop"
    :title="'打印设置'"
    :isSafeArea="false"
    :showClose="true"
    :isMh="true"
    :zIndex="1110"
    :hasTitleLine="true"
    @close="close"
  >
    <view slot="content" class="info">
      <view class="column" @tap="goSelectSheet">
        <view class="column-left">电子面单</view>
        <view class="column-text" :class="{ 'has-select': selectSheet }">
          {{
            selectSheet
              ? `${selectSheet.expressName}${selectSheet.siteName || selectSheet.shopName ? '-' : ''}${
                  selectSheet.siteName || selectSheet.shopName ? selectSheet.siteName || selectSheet.shopName : ''
                }-${selectSheet.electronicAccount || selectSheet.vendorCode}`
              : '请选择电子面单'
          }}
        </view>
        <view class="column-right">
          <template>
            <image
              class="right-icon"
              mode="aspectFit"
              src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
            ></image>
          </template>
        </view>
      </view>
      <view v-if="isOnline" class="column" @tap="goSelectAddress">
        <view class="column-left">发件地址</view>
        <view class="column-text" :class="{ 'has-select': selectAddress }">
          {{
            selectAddress
              ? `${selectAddress.senderProvince || ''}${selectAddress.senderCity || ''}${selectAddress.senderCountry ||
                  ''}${selectAddress.senderAddr || ''}`
              : '请选择发件地址'
          }}
        </view>
        <view v-if="sendList.length > 0" class="column-right">
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="column" @tap="printSelect">
        <view class="column-left">打印机</view>
        <view class="column-text" :class="{ 'has-select': state.userLastPrinter }">
          {{
            state.userLastPrinter
              ? (state.userLastPrinter.flag === 0 ? '蓝' : '云') + ' ' + state.userLastPrinter.deviceLabel
              : '请选择打印机'
          }}
        </view>
        <view class="column-right has-content">
          <view class="right-text" :class="{ 'dis-connect': !state.connectedPrinter }">
            <view class="point" :class="{ 'dis-connect-point': !state.connectedPrinter }"></view
            >{{ state.connectedPrinter ? '已连接' : '去连接' }}
          </view>
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="column" @tap="goTemplate">
        <view class="column-left">打印模板</view>
        <view class="column-text has-select">
          {{ state.printTemplate ? state.printTemplate.sheetModeChinese : '76*130 一联单' }}
        </view>
        <view class="column-right">
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="openbtn" @click="onOpen">开通</view>
      <select-address-pop
        v-if="selectAddressPopVisible"
        ref="selectAddressPop"
        :send-list="sendList"
        :select-index="selectAddressIndex"
        @change="changeAddress"
        @close="closeAddressPop"
      ></select-address-pop>
      <select-sheet-pop
        v-if="selectSheetPopVisible"
        ref="selectSheetPop"
        :platform-id="platformId"
        :isCourier="false"
        @change="changeSheet"
        @close="closeSheetPop"
      ></select-sheet-pop>
    </view>
  </send-popup>
</template>

<script>
import { BleUtil } from '@/service/blePrinter'
import selectSheetPop from '@/components/print-pop/select-sheet-pop.vue'
import selectAddressPop from '@/components/print-pop/select-address-pop.vue'
import { E_ORDER_TYPE } from '@/constants/constants'
import {
  queryShopElectronicAccountSendAddressApi,
  getSenderAddressApi,
  queryUserPrintPreferenceApi
} from '@/api/print/print'

const bleUtil = new BleUtil()
const app = getApp()

export default {
  name: 'PrintStatusDialog',
  components: { selectAddressPop, selectSheetPop },
  data() {
    return {
      sendList: [],
      selectAddress: null,
      selectAddressPopVisible: false,
      selectAddressIndex: 0,
      selectSheet: null,
      selectSheetPopVisible: false,
      platformId: 'LocalStoreApp',
      userPrintPreferenceObj: {} // 打印偏好
    }
  },
  computed: {
    isOnline() {
      if (!this.selectSheet) return false
      if (!this.selectSheet.platformType) return false
      return ![E_ORDER_TYPE.PROTOCAL, E_ORDER_TYPE.NORMAL].includes(this.selectSheet.platformType)
    },
    state() {
      return app.globalData.store.getters || {}
    }
  },
  mounted() {
    this.open()
  },
  methods: {
    goSelectAddress() {
      if (this.sendList.length > 0) this.selectAddressPopVisible = true
    },
    closeAddressPop() {
      this.selectAddressPopVisible = false
    },
    changeAddress(index) {
      this.selectAddressIndex = index
      this.selectAddress = this.sendList[index]
      app.globalData.store.dispatch('setState', { selectAddress: this.selectAddress })
      uni.setStorageSync('selectAddress', this.selectAddress)
    },
    onOpen() {
      if (!this.selectSheet) {
        uni.showToast({
          title: '请选择电子面单',
          icon: 'none',
          mask: true
        })
        return
      }
      if (!app.globalData.store.getters.userLastPrinter || !app.globalData.store.getters.connectedPrinter) {
        uni.showModal({
          title: '提示',
          content: '请连接打印机',
          showCancel: false
        })
        return false
      }
      // if (!this.state.printTemplate) {
      //   uni.showToast({
      //     title: '请选择打印模版',
      //     icon: 'none',
      //     mask: true
      //   })
      //   return
      // }
      this.$emit('printOption', {
        senderType: this.selectAddress && this.selectAddress.id ? 'SENDER_ADDRESS_BOOK' : 'ORDER_SENDER',
        senderId: this.selectAddress && this.selectAddress.id ? this.selectAddress.id : null,
        printTemplate: this.state.printTemplate,
        selectSheet: this.selectSheet,
        userLastPrinter: this.state.userLastPrinter,
        platformId: this.platformId
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('closePrintSet')
      })
    },
    async open() {
      this.$nextTick(() => {
        this.$refs.popup.open()
      })
      // 查询打印偏好
      await this.queryUserPrintPreference()
    },
    queryUserPrintPreference() {
      return new Promise(resolve => {
        queryUserPrintPreferenceApi({
          orderPlatformId: this.platformId === 'SendToStoreApp' ? 'SendToStore' : this.platformId
        })
          .then(res => {
            if (res.status && res.result) {
              // res.result = res.result.sendId || null
              this.userPrintPreferenceObj = res.result
              resolve(res.result)
              return
            }
            this.userPrintPreferenceObj = {}
            resolve(false)
          })
          .catch(err => {
            this.userPrintPreferenceObj = {}
            resolve(false)
          })
      })
    },
    /**
     * 打印机选择
     */
    printSelect() {
      // 进入打印机管理页面
      uni.navigateTo({
        url: `/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder`
      })
    },
    goTemplate() {
      // 进入模板管理页面
      uni.navigateTo({
        url: '/pagesPackage/sheetTemplate/sheetTemplate?from=print'
      })
    },
    goSelectSheet() {
      this.selectSheetPopVisible = true
      console.log('this.selectSheetPopVisible', this.selectSheetPopVisible)
    },
    async changeSheet(sheet) {
      this.selectSheet = sheet
      // 查询打印偏好
      await this.queryUserPrintPreference()
      if (this.isOnline) {
        this.loadSenders()
      }
    },
    async loadSenders() {
      if (!this.selectSheet) return
      if (![E_ORDER_TYPE.PROTOCAL, E_ORDER_TYPE.NORMAL].includes(this.selectSheet.platformType)) {
        const params = {
          // electronicAccount: this.selectSheet.electronicAccount,
          // vendorCode: this.selectSheet.vendorCode,
          // expressNo: this.selectSheet.expressNo,
          // shopId: this.selectSheet.shopId,
          // siteCode: this.selectSheet.siteCode,
          // userId: this.selectSheet.userId
          current: 1,
          pageSize: 500,
          isDefault: 1,
          cpCode: this.selectSheet.expressNo
        }
        console.log('------selectAddress0:', this.selectAddress)
        try {
          const res = await getSenderAddressApi(params)
          if (!res.status) {
            uni.showModal({
              title: '提示',
              content: res.message,
              showCancel: false,
              cancelColor: '#333333',
              confirmColor: '#0659EE'
            })
            this.sendList = [
              {
                id: null,
                senderName: null,
                senderMobilePhone: null,
                senderProvince: null,
                senderCity: null,
                senderCountry: null,
                senderAddr: '使用订单原发货地址'
              }
            ]
            this.selectAddressIndex = 0
            this.selectAddress = this.sendList[0]
            return
          }
          const list = res.result && res.result.length > 0 ? res.result : []
          list.unshift({
            id: null,
            senderProvince: null,
            senderCity: null,
            senderCountry: null,
            senderAddr: '使用订单原发货地址'
          })
          this.sendList = list.map(item => {
            return {
              id: item.id,
              // isDefault: 0,
              senderName: item.senderName,
              senderMobilePhone: item.senderMobilePhone || item.senderPhone,
              senderProvince: item.senderProvince,
              senderCity: item.senderCity,
              senderCountry: item.senderCountry,
              senderAddr: item.senderAddr
            }
          })

          let defalutItem = this.sendList.find(el => el.id === this.selectAddress?.id)
          let defalutIndex = this.sendList.findIndex(el => el.id === this.selectAddress?.id)

          if (!defalutItem) {
            console.log('-----this.sendList:', this.sendList)
            defalutItem = this.sendList.find(el => el.id === this.userPrintPreferenceObj.sendId)
            defalutIndex = this.sendList.findIndex(el => el.id === this.userPrintPreferenceObj.sendId)
          }
          if (!defalutItem) {
            defalutItem = this.sendList[0]
            defalutIndex = 0
          }
          console.log('-----this.userPrintPreferenceObj1:', this.userPrintPreferenceObj)
          console.log('-----this.defalutItem:', this.defalutItem)
          console.log('-----this.sendList1:', this.sendList)
          this.selectAddressIndex = defalutIndex || 0
          this.selectAddress = defalutItem
        } catch (e) {
          console.log('queryShopElectronicAccountSendAddressApi catch====', e)
        }
      } else {
        this.sendList = []
        this.selectAddressIndex = 0
        this.selectAddress = null
        app.globalData.store.dispatch('setState', { selectAddress: null })
        uni.setStorageSync('selectAddress', null)
      }
    },
    closeSheetPop() {
      this.selectSheetPopVisible = false
    }
  }
}
</script>

<style scoped lang="scss">
.info {
  color: #1f2835;
  text-align: center;
  min-height: 900rpx;
  .info-title {
    font-size: 36rpx;
    font-weight: 500;
  }
  .column {
    padding: 38rpx 30rpx;
    display: flex;
    align-items: center;
    border-bottom: 1rpx solid #ebeced;
    box-sizing: border-box;
    &.wrap {
      display: block;
      .column-select-list {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        justify-content: space-between;
        .gou {
          width: 36rpx;
          height: 24rpx;
          background: #006aff;
          border-radius: 351rpx 0 351rpx 0;
          position: absolute;
          bottom: 0;
          right: 0;
          &::before {
            position: absolute;
            content: ' ';
            width: 7rpx;
            height: 13rpx;
            transform: rotate(45deg);
            border-right: 2rpx solid #fff;
            border-bottom: 2rpx solid #fff;
            top: 4rpx;
            left: 16rpx;
          }
        }
        .select-col {
          width: 335rpx;
          border-radius: 351rpx;
          background: #f2f3f5;
          color: #1f2835;
          font-size: 28rpx;
          text-align: center;
          margin-top: 20rpx;
          padding: 16rpx 0;
          position: relative;
          &.select {
            background: #e6f0ff;
            color: #006aff;
          }
        }
      }
    }
    .column-left {
      width: 185rpx;
      color: #5c626c;
      font-size: 28rpx;
      text-align: left;
    }
    .column-text {
      flex: 1;
      //超出隐藏
      overflow-x: hidden;
      //溢出显示
      text-overflow: ellipsis;
      //文本一行不换行直到遇到换行符
      white-space: nowrap;
      color: #999da3;
      font-size: 28rpx;
      text-align: left;
      &.has-select {
        color: #1f2835;
      }
    }
    .column-right {
      min-width: 44rpx;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      &.has-content {
        min-width: 150rpx;
      }
      .right-text {
        font-size: 28rpx;
        color: #999da3;
        display: flex;
        align-items: center;
        &.dis-connect {
          color: #eb2a33;
        }
        .point {
          margin-right: 8rpx;
          width: 16rpx;
          height: 16rpx;
          background: #37c21b;
          border-radius: 50%;
          &.dis-connect-point {
            background: #eb2a33;
          }
        }
      }
      .right-icon {
        width: 44rpx;
        height: 44rpx;
      }
    }
  }
  .openbtn {
    position: absolute;
    bottom: 50rpx;
    left: 50%;
    margin-left: -343rpx;
    width: 686rpx;
    height: 88rpx;
    line-height: 88rpx;
    text-align: center;
    border-radius: 44rpx;
    font-size: 32rpx;
    color: #ffffff;
    background: #006aff;
    &:active {
      opacity: 0.7;
    }
  }
}
</style>
