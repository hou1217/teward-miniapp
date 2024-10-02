<template>
  <view v-if="orderDetail" class="record-item">
    <view class="topView">
      <view class="sender-info">
        <view class="sender-info-header">
          <image
            class="sender-info-icon"
            src="https://fscdn.zto.com/fs41/M03/3C/31/CgRReWZdj5mAO7p8AAACjcIuNFI713.png"
          ></image>
          <view class="sender-info-name"
            >{{ orderDetail.sendName }} {{ orderDetail.sendMobile || orderDetail.sendPhone }}</view
          >
          <view v-if="!orderDetail.isRealName" class="sender-info-no-real" @tap.stop="goRealName">
            <image
              class="no-real-icon"
              src="https://fscdn.zto.com/fs41/M06/3C/31/CgRReWZdj5mAVyQQAAACxtSEFuA574.png"
            ></image>
            <view class="no-real-text">未实名</view>
          </view>
          <view v-else class="sender-info-real" @tap.stop="goRealName">
            <image
              class="real-icon"
              src="https://fscdn.zto.com/fs41/M06/17/C3/CgRRbWZ-YgKAejL5AAACsdnVER0871.png"
            ></image>
            <view class="real-text">已实名</view>
          </view>
        </view>
        <view class="sender-info-address"
          >{{ orderDetail.sendProv }}{{ orderDetail.sendCity }}{{ orderDetail.sendCounty
          }}{{ orderDetail.sendAddress }}</view
        >
      </view>
      <view class="receiver-info">
        <view class="receiver-info-header">
          <image
            class="receiver-info-icon"
            src="https://fscdn.zto.com/fs41/M0B/CD/CB/CgRRbWZdj5mAUTFiAAACwdn17xY257.png"
          ></image>
          <view class="receiver-info-name"
            >{{ orderDetail.receivName }} {{ orderDetail.receivMobile || orderDetail.receivPhone }}</view
          >
          <!--          <view class="receiver-info-real">-->
          <!--            <image-->
          <!--              class="real-icon"-->
          <!--              src="https://fscdn.zto.com/fs8/M00/9F/0B/CgRUnWZdj5mAasjbAAACRtOP39w468.png"-->
          <!--            ></image>-->
          <!--            <view class="real-text">已实名</view>-->
          <!--          </view>-->
        </view>
        <view class="receiver-info-address"
          >{{ orderDetail.receivProv }}{{ orderDetail.receivCity }}{{ orderDetail.receivCounty
          }}{{ orderDetail.receivAddress }}</view
        >
      </view>
    </view>
    <view class="input-area">
      <view class="input-area-detail">
        <view class="column weight">
          <view class="column-left">物品重量</view>
          <view class="column-right">
            <view class="count">
              <zto-weight-input
                ref="weight"
                v-model="currentWeight"
                :min="1"
                :max="50"
                @input="handleInput"
              ></zto-weight-input>
              <view class="unit">kg</view>
            </view>
          </view>
        </view>
        <view v-if="isShowSheet" class="column" @tap="goSelectSheet">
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
          <view class="column-right has-content">
            <p class="right-text">{{ electronicCount }}</p>
            <image
              class="right-icon"
              mode="aspectFit"
              src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
            ></image>
          </view>
        </view>
      </view>
    </view>
    <view class="bottom-btn">
      <view class="sure-btn" @tap.stop="submitOrder">确认</view>
    </view>
    <select-sheet-pop
      v-if="selectSheetPopVisible"
      ref="selectSheetPop"
      :platformId="platformId"
      @change="changeSheet"
      @close="closeSheetPop"
    ></select-sheet-pop>
  </view>
</template>
<script>
import selectSheetPop from '@/components/print-pop/select-sheet-pop.vue'
import { queryLatestEleNoForPrintApi } from '@/api/print/print'
import { queryOrderDetailApi, weightOrderApi } from '@/api/storeShopOrder'
import { kdgjUploadMixin } from '@/utils/mixins/kdgjUploadMixin'

const app = getApp()
export default {
  name: 'recordingOrder',
  components: { selectSheetPop },
  mixins: [kdgjUploadMixin],
  data() {
    return {
      selectSheetPopVisible: false,
      selectSheet: null,
      currentWeight: 1,
      sendList: [],
      orderCode: '',
      platformId: 'SendToStoreApp',
      imageUrl: '',
      isLoading: false,
      orderDetail: null
    }
  },
  computed: {
    electronicCount() {
      if (!this.selectSheet) return
      const segmentInfo = this.selectSheet.segmentInfos?.find(i => i.sheetType === 'NORMAL')
      if (!this.selectSheet) return ''
      if (this.selectSheet.shareFrom === 2) return '无限额'
      if (
        this.selectSheet.shareFrom !== 2 &&
        (this.selectSheet.platformType === 2 || this.selectSheet.platformType === 5)
      )
        return segmentInfo?.sheetAmount ? `余${segmentInfo?.sheetAmount}` : '-'
      if (this.selectSheet.shareFrom !== 2 && this.selectSheet.platformType === 1)
        return segmentInfo?.sheetAmount ? `余${segmentInfo?.sheetAmount}` : '-'
      if (this.selectSheet.shareFrom !== 2 && this.selectSheet.platformType === 4) {
        if (this.selectSheet.dayLimitCount === -1) {
          return '无限额'
        }
        return this.selectSheet.dayAvailableCount ? `余${this.selectSheet.dayAvailableCount}` : 0
      }
      return ''
    },
    isShowSheet() {
      const { orderDetail } = this
      const isFlag = !!(
        app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.sendDirectSalesToStore
      )
      if (isFlag) {
        return false
      }
      if (orderDetail && orderDetail.billCode && !isFlag) return false
      return true
    }
  },
  onLoad(options) {
    this.orderCode = options.orderCode
    // this.queryOrderDetail()
    this.getDefaultEle()
    // this.$nextTick(() => {
    //   console.log(this.$refs)
    //   this.$refs.num1.focus()
    // })
  },
  onShow() {
    this.queryOrderDetail()
  },
  methods: {
    goRealName() {
      uni.navigateTo({
        url: `/my/realName/storeShopOrderRealName?mobileNumber=${this.orderDetail.sendMobile}&name=${this.orderDetail.sendName}`
      })
      console.log('goRealName')
    },
    queryOrderDetail() {
      uni.showLoading()
      queryOrderDetailApi({
        orderCode: this.orderCode
      }).then(res => {
        uni.hideLoading()
        if (res.status) {
          if (res.result.printStatus === 3 || res.result.orderStatus === 3 || res.result.orderStatus === 4) {
            uni.redirectTo({
              url: `/my/goShopSendDetail/index?orderCode=${this.orderCode}`
            })
            return
          }
          console.log(res)
          this.orderDetail = res.result
        } else {
          uni.showToast({
            title: res.message,
            mask: true,
            icon: 'none'
          })
        }
      })
    },
    getDefaultEle() {
      queryLatestEleNoForPrintApi({ platformId: 'SendToStoreApp' }).then(lastRes => {
        if (lastRes.status) {
          if (lastRes.result) {
            this.selectSheet = lastRes.result
            this.selectSheet.electronicAccountType = lastRes.result.platformType
            this.selectSheet.electronicAccountId = lastRes.result.electronicAccount
            this.selectSheet.sheetType = 'NORMAL'
          } else {
            this.selectSheet = null
          }
        }
      })
    },
    submitOrder() {
      const that = this
      const isFlag = !!(
        app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.sendDirectSalesToStore
      )
      if (!this.selectSheet && !(this.orderDetail.billCode || isFlag)) {
        uni.showToast({
          title: '请选择电子面单',
          icon: 'none',
          mask: true
        })
        return
      }
      if (!this.orderDetail.isRealName) {
        uni.showModal({
          title: '',
          content: `根据国家规定，寄件必须实名认证`,
          showCancel: false,
          confirmText: '我知道了',
          confirmColor: '#006aff',
          success(res) {
            if (res.confirm) {
              uni.navigateTo({
                url: `/my/realName/storeShopOrderRealName?mobileNumber=${that.orderDetail.sendMobile}&name=${that.orderDetail.sendName}`
              })
            }
          }
        })
        return
      }
      uni.showLoading({
        title: '录单中...',
        mask: true
      })
      weightOrderApi({
        weight: this.currentWeight,
        electronicAccount: this.orderDetail.billCode || isFlag ? null : this.selectSheet,
        platformId: 'SendToStoreApp',
        orderCode: this.orderCode,
        proof: this.imageUrl
      }).then(res => {
        uni.hideLoading()
        if (res.status) {
          uni.showModal({
            title: '',
            content: `录单成功，请及时提醒客户在平台上完成支付`,
            showCancel: false,
            confirmText: '我知道了',
            confirmColor: '#006aff',
            success(res) {
              if (res.confirm) {
                uni.redirectTo({
                  url: '/my/goShopSendList/index'
                })
              }
            }
          })
        } else if (res.statusCode === '704' || res.statusCode === 704) {
          this.queryOrderDetail()
          uni.showModal({
            title: '',
            content: `该物品已超出淘天平台的重量范围，请重新调整重量或者拍照举证`,
            cancelText: '取消',
            confirmText: '拍照举证',
            cancelColor: '#333',
            confirmColor: '#006aff',
            success(res) {
              if (res.confirm) {
                // 打开拍照
                // 调用uni.chooseImage API
                uni.chooseImage({
                  count: 1, // 默认9，设置图片的数量
                  sourceType: ['camera'], // 可选择的源类型，这里设置为相机
                  success: async res => {
                    // 成功选择图片后的回调
                    // const tempFilePaths = res.tempFilePaths
                    console.log(res)
                    const tokenRes = await that.getUploadToken()
                    if (tokenRes && tokenRes.status) {
                      try {
                        const resp = await that.uploadPrivateFile(tokenRes.result, res.tempFilePaths[0])
                        console.log('resp====', resp)
                        if (resp.fileName) {
                          that.imageUrl = resp.fileName
                          // console.log('resp====', resp)
                          that.submitOrder()
                        } else {
                          // showTip('上传失败，请重新上传')
                          uni.showToast({
                            title: resp.message,
                            mask: true,
                            icon: 'none'
                          })
                        }
                      } catch (e) {
                        uni.showToast({
                          title: '上传失败，请重新上传',
                          mask: true,
                          icon: 'none'
                        })
                      }
                    }

                    // 可以在这里处理图片，例如上传到服务器
                  },
                  fail: err => {
                    // 选择图片失败的回调
                    console.log('Error while choosing image:', err)
                  }
                })
              }
            }
          })
        } else {
          this.queryOrderDetail()
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    handleInput(e) {
      this.currentWeight = e
    },
    closeSheetPop() {
      this.selectSheetPopVisible = false
    },
    changeSheet(sheet) {
      this.selectSheet = sheet
    },
    goSelectSheet() {
      this.selectSheetPopVisible = true
    }
  }
}
</script>
<style lang="scss" scoped>
.space-between {
  justify-content: space-between;
}
.record-item {
  min-height: 100vh;
  width: 100%;
  // height: 277rpx;
  box-sizing: border-box;
  background: #ffffff;
  .bottom-btn {
    padding: 64rpx 32rpx;
    .sure-btn {
      padding: 25rpx 0;
      text-align: center;
      border-radius: 44rpx;
      background: #006aff;
      font-size: 32rpx;
      font-weight: 500;
      color: #ffffff;
    }
  }
  .input-area {
    .input-area-detail {
      padding-top: 30rpx;
      .column {
        padding: 38rpx 31rpx 38rpx 31rpx;
        display: flex;
        align-items: center;
        border-bottom: 1rpx solid #ebeced;
        &.weight {
          padding: 25rpx 31rpx 25rpx 31rpx;
          justify-content: space-between;
        }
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
          width: 184rpx;
          color: #5c626c;
          font-size: 28rpx;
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
          &.has-select {
            color: #1f2835;
          }
        }
        .column-right {
          min-width: 44rpx;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          .count {
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            .unit {
              padding-left: 12rpx;
            }
          }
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
    }
  }
  .topView {
    width: 100%;
    box-sizing: border-box;
    padding: 32rpx;
    position: relative;
    .sender-info {
      .sender-info-address {
        font-size: 24rpx;
        padding-left: 32rpx;
        padding-top: 10rpx;
        color: #999da3;
      }
      .sender-info-header {
        display: flex;
        align-items: center;
        .sender-info-icon {
          width: 24rpx;
          height: 24rpx;
        }
        .sender-info-name {
          padding-left: 11rpx;
          font-size: 28rpx;
          font-weight: bold;
          color: #1f2835;
        }
        .sender-info-real {
          margin-left: 8rpx;
          padding: 0 12rpx;
          display: flex;
          align-items: center;
          background-color: #e6f0ff;
          border-radius: 4rpx;
          .real-icon {
            width: 24rpx;
            height: 18rpx;
          }
          .real-text {
            padding-left: 8rpx;
            font-size: 20rpx;
            color: #006aff;
            padding-bottom: 4rpx;
            padding-top: 2rpx;
          }
        }
        .sender-info-no-real {
          margin-left: 8rpx;
          padding: 0 12rpx;
          display: flex;
          align-items: center;
          background-color: #fdeaeb;
          border-radius: 4rpx;
          .no-real-icon {
            width: 24rpx;
            height: 18rpx;
          }
          .no-real-text {
            padding-left: 8rpx;
            font-size: 20rpx;
            color: #eb2a33;
            padding-bottom: 4rpx;
          }
        }
      }
    }
    .receiver-info {
      padding-top: 24rpx;
      .receiver-info-address {
        font-size: 24rpx;
        padding-left: 32rpx;
        padding-top: 10rpx;
        color: #999da3;
      }
      .receiver-info-header {
        display: flex;
        align-items: center;
        .receiver-info-icon {
          width: 24rpx;
          height: 24rpx;
        }
        .receiver-info-name {
          padding-left: 11rpx;
          font-size: 28rpx;
          font-weight: bold;
          color: #1f2835;
        }
        .receiver-info-real {
          margin-left: 8rpx;
          padding: 0 12rpx;
          display: flex;
          align-items: center;
          background-color: #e6f0ff;
          border-radius: 4rpx;
          .real-icon {
            width: 24rpx;
            height: 18rpx;
          }
          .real-text {
            padding-left: 8rpx;
            font-size: 20rpx;
            color: #006aff;
            padding-bottom: 4rpx;
          }
        }
      }
    }
  }
}
</style>
