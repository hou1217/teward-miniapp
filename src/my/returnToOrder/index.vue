<template>
  <view class="return-to-order">
    <scroll-view scroll-y="true" class="return-wrap">
      <view class="return-area">
        <view class="return-header">
          <image class="photo-image" src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/photo.png" />
          <view class="return-header-text">【商家】邀请您填写退货信息</view>
        </view>
        <view class="input-wrap">
          <view class="input-area">
            <view class="order-number" :class="id ? '' : 'placeholder'">{{
              id ? id : '扫描原包裹号带入地址信息'
            }}</view>
            <image
              v-if="id"
              class="clear-icon"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:bd27a20c0e1149999bd2112b73c7e4da.png"
              @tap="clearSearch"
            />
            <!--            <input v-model="id" class="id-input" placeholder="填写原购物订单号或运单号，可快速识别退货" />-->
            <view class="search-btn" @tap="onCodeScan">
              <image
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/blue-scan.png"
                class="scan-icon"
              />
              <view>扫描原包裹号</view></view
            >
          </view>
        </view>
        <view class="send-wrap">
          <view class="send-area">
            <image src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send.png" class="send-icon" />
            <view v-if="!send" class="no-send-text" @tap="goEditAddress"
              >请填写上门取件地址<text class="important">*</text></view
            >
            <view v-else class="has-send" @tap="goEditAddress">
              <view class="send-info">
                <view class="send-name">{{ send.name }}</view>
                <view class="send-mobile">{{ send.phone }}</view>
              </view>
              <view class="send-address">{{ send.province + send.city + send.district + send.address }}</view>
            </view>
            <image
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/rectangle.png"
              class="rectangle-icon"
            />
            <view class="address-book-btn" @tap="goSendBook">地址簿</view>
          </view>
        </view>
        <view class="receive-wrap">
          <view class="receive-area">
            <image
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/recieve.png"
              class="receive-icon"
            />
            <view class="has-receive">
              <view class="receive-info">
                <view class="receive-name">{{ recieve.name || '' }}</view>
                <view class="receive-mobile">{{ recieve.phone || '' }}</view>
              </view>
              <view class="receive-address"
                >{{ recieve.province || '' }}{{ recieve.city || '' }}{{ recieve.district || ''
                }}{{ recieve.address || '' }}</view
              >
            </view>
          </view>
        </view>
        <view class="goods-wrap">
          <view class="left-text">商品信息</view>
          <view class="right-info" @tap="goObjectInfo">
            <view class="goods-text"> {{ getObjectInfo(goods) }}</view>
            <image
              v-if="!isSearch"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-icon.png"
              class="right-icon"
          /></view>
        </view>
        <view class="remark-wrap">
          <view class="remark-title">备注信息</view>
          <view class="remark-area">
            <textarea
              v-model="remark"
              class="text-area-input"
              maxlength="50"
              placeholder-style="color:#B3BAC1"
              placeholder="留言给对方"
            ></textarea>
            <view class="input-number">{{ remark.length }}/50</view>
          </view>
        </view>
      </view>
    </scroll-view>
    <view class="bottom">
      <view class="submit-box">
        <view class="primary-btn" @tap="confirmOrder(true)">提交给商家</view>
      </view>
    </view>
  </view>
</template>
<script>
import {
  getProxyCustomerOrderQRCodeInfoApi,
  returnShipmentCreateOrderApi,
  queryRecInfoByBillCodeOrOrderIdApi,
  getAddressDetailApi
} from '@/api/returnOrder/returnOrder'
import { env } from '@/config/env'
import { isVirtualTelS, isMobileOrTel } from '@/utils/util'

export default {
  name: 'index',
  data() {
    return {
      id: '',
      send: null,
      goods: {
        goodsType: '生活用品',
        // 物品类型
        packageCount: 1,
        // 数量
        weight: 1,
        detail: '',
        picUrl: '',
        daishouMoney: '',
        baojiaMoney: '',
        daofuMoney: ''
      },
      recieve: {},
      remark: '',
      options: '',
      forwardPlatformId: '',
      forwardWeight: '',
      forwardShopId: '',
      forwardBillCode: '',
      forwardPlatformOrderId: '',
      company: '',
      autoPassAudit: false,
      isSearch: false,
      sellerMessage: ''
    }
  },
  onLoad(options) {
    this.options = options
    console.log('this.options====>', options)
    this.$nextTick(() => {
      this.getCodeDetail()
    })
  },
  onShow() {},
  methods: {
    clearSearch() {
      this.isSearch = false
      this.id = ''
      this.send = null
      this.goods = {
        goodsType: '生活用品',
        // 物品类型
        packageCount: 1,
        // 数量
        weight: 1,
        detail: '',
        picUrl: '',
        daishouMoney: '',
        baojiaMoney: '',
        daofuMoney: ''
      }
      this.remark = ''
      this.sellerMessage = ''
    },
    goEditAddress() {
      uni.navigateTo({
        url: this.send
          ? `/pagesActivity/newAddress/newAddress?mode=12&action=c_port&address=${encodeURIComponent(
              JSON.stringify(this.send)
            )}`
          : `/pagesActivity/newAddress/newAddress?mode=12&action=c_port`
      })
    },
    /**
     * 扫一扫
     */
    onCodeScan() {
      // const resp = await this.$handleUserLogin()
      // if (resp) {
      uni.scanCode({
        fail: err => {
          console.log('err: ', err)
        },
        success: res => {
          if (res.errMsg !== 'scanCode:ok') {
            return
          }
          console.log('res: ', res)
          this.id = res.path || res.result
          this.getOrderDetail()
        }
      })
      // }
    },
    composeReceiverInfoForSaveOrder() {
      return [
        {
          receiver: this.recieve,
          buyerMessage: this.remark,
          remark: this.sellerMessage,
          weight: this.goods.weight,
          goodsList: [
            {
              name: this.goods.goodsType,
              detail: this.goods.detail,
              num: this.goods.packageCount,
              picUrl: this.goods.picUrl
            }
          ],
          count: 1,
          increment: null
        }
      ]
    },
    confirmOrder(validateForwardInfo) {
      if (!this.send) {
        uni.showToast({
          title: '请填入寄件地址',
          icon: 'none',
          mask: true
        })
        return
      }
      console.log(this.send.phone)
      let errTel
      if (!this.send.phone) {
        errTel = '请填写手机号'
      } else if (!isVirtualTelS(this.send.phone) && !isMobileOrTel(this.send.phone)) {
        errTel = '手机号格式有误'
        getApp().globalData.zcatTrack('手机号格式有误', this.send.phone)
      }
      if (errTel) {
        uni.showToast({
          title: errTel,
          icon: 'none',
          mask: true
        })
        return
      }
      if (!this.recieve.name || !this.recieve.phone) {
        uni.showToast({
          title: '请填入收件地址',
          icon: 'none',
          mask: true
        })
        return
      }
      uni.showLoading()
      returnShipmentCreateOrderApi({
        receiveList: this.composeReceiverInfoForSaveOrder(),
        sender: this.send,
        validateForwardInfo,
        orderChannel: '11',
        // 测试用
        // shelvesCode: '153',
        shelvesCode: this.options.id,
        forwardPlatformId: this.forwardPlatformId,
        forwardWeight: this.forwardWeight || null,
        forwardShopId: this.forwardShopId,
        forwardBillCode: this.forwardBillCode,
        forwardPlatformOrderId: this.forwardPlatformOrderId
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })

        console.log('-------returnShipmentCreateOrderApi0:', res)
        console.log('-------returnShipmentCreateOrderApi1:', res.result)
        console.log('-------returnShipmentCreateOrderApi2:', res.result.tipLowerGradeFlag)
        console.log('-------returnShipmentCreateOrderApi3:', res.result.tipLowerGradeFlagMsg)
        if (res.status) {
          let msg = ''
          if (res.result && res.result.tipLowerGradeFlag) {
            console.log('-------returnShipmentCreateOrderApi4:')
            msg = res.result.tipLowerGradeFlagMsg
          } else {
            console.log('-------returnShipmentCreateOrderApi5:')
            msg = '下单成功'
          }
          uni.showToast({
            title: msg,
            icon: 'none',
            mask: true
          })
          if (this.autoPassAudit) {
            uni.openEmbeddedMiniProgram({
              appId: env.env !== 'pro' && env.env !== 'pre' ? 'wx2c0544a2707d8550' : 'wx7ddec43d9d27276a',
              path: 'pages/check/check',
              envVersion: env.env !== 'pro' && env.env !== 'pre' ? 'trial' : 'release',
              extraData: {
                from: 'kdgj'
              }
            })
          } else {
            uni.navigateTo({
              url: '/my/returnToOrderResult/index'
            })
          }
        } else {
          if (res.statusCode === 802 || res.statusCode === '802') {
            uni.showModal({
              title: '“管家钱包-预充运费”余额不足',
              content: '当前参与的“中通优惠寄”活动，需钱包“预充运费”余额充足才可打单发货，现在去充值？',
              cancelText: '取消',
              confirmText: '立即充值',
              cancelColor: '#999DA3',
              confirmColor: '#006AFF',
              success: res => {
                if (res.confirm) {
                  // 跳转充值
                  uni.navigateTo({
                    url: '/pagesActivity/freightRecharge/index'
                  })
                } else if (res.cancel) {
                }
              }
            })
            return
          }

          if (res.statusCode === 901 || res.statusCode === '901') {
            uni.showModal({
              title: '提示',
              content: '检测到有重复订单，是否继续下单?',
              cancelText: '取消',
              confirmText: '确定',
              cancelColor: '#999DA3',
              confirmColor: '#006AFF',
              success: res => {
                if (res.confirm) {
                  this.confirmOrder(false)
                } else if (res.cancel) {
                }
              }
            })
            return
          }
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    getOrderDetail() {
      if (!this.id) {
        uni.showToast({
          title: '未识别到正确信息',
          icon: 'none',
          mask: true
        })
        return
      }
      queryRecInfoByBillCodeOrOrderIdApi({
        keyword: this.id
      }).then(res => {
        if (res.status) {
          const { recMan, recPhone, recAddress, recMobile } = res.result
          const phone = recPhone || recMobile
          if (
            (recMan && recMan.includes('*')) ||
            (phone && phone.includes('*')) ||
            (recAddress && recAddress.includes('*'))
          ) {
            uni.showModal({
              title: '',
              content: '已为您带入原订单地址及商品信息，部分信息因平台加密限制，请核对是否正确并调整',
              showCancel: false,
              cancelColor: '#333333',
              confirmColor: '#0659EE'
            })
          } else {
            uni.showToast({
              title: '已为您对调带入原订单的收寄件人及商品信息，请核对是否正确',
              icon: 'none',
              mask: true
            })
          }
          this.isSearch = true
          this.send = {
            name: recMan,
            phone,
            province: res.result.recProvince,
            city: res.result.recCity,
            district: res.result.recCounty,
            address: res.result.recAddress
          }
          if (res.result.goodInfos && res.result.goodInfos.length > 0) {
            this.goods.goodsType = res.result.goodInfos[0].title
            this.goods.packageCount = res.result.goodInfos[0].num
            this.goods.weight = res.result.goodInfos[0].weight
            this.goods.detail = res.result.goodInfos[0].skuPropertiesName
            this.goods.picUrl = res.result.goodInfos[0].picPath
          }
          this.sellerMessage = res.result.remark
          this.forwardPlatformId = res.result.platformId
          this.forwardWeight = res.result.weight
          this.forwardShopId = res.result.shopId
          this.forwardBillCode = res.result.billCode
          this.forwardPlatformOrderId = res.result.platformOrderId
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    getCodeDetail() {
      uni.showLoading()
      getProxyCustomerOrderQRCodeInfoApi({
        latestFlag: false,
        // 测试用
        // encryptId: '153'
        encryptId: this.options.id
      }).then(res => {
        console.log('getCodeDetail====>', res)
        uni.hideLoading({
          noConflict: true
        })
        if (!res.status) {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
          this.recieve = {}
          return
        }
        this.autoPassAudit = res.result?.autoPassAudit || false
        getAddressDetailApi({
          type: 1,
          addressId: res.result?.sendAddressId,
          encryptId: this.options.id
        }).then(resAddress => {
          console.log('getAddressDetailApi===>', resAddress)
          if (resAddress.status) {
            this.recieve = resAddress.result
          }
        })
      })
    },
    getSenderInfo(item) {
      console.log('getSenderInfo===>', item)
      this.$nextTick(() => {
        this.send = item
      })
    },
    goSendBook() {
      console.log('goSendBook')
      uni.navigateTo({
        url: '/pagesActivity/cReceiveAddressBook/receiveAddressBook?mode=2&addressType=1'
      })
    },
    getObjectInfo(obj) {
      console.log('getObjectInfo====>', obj)
      const { packageCount, weight, goodsType, daishouMoney, baojiaMoney, daofuMoney } = obj
      const str1 = `${packageCount}单 ${weight}kg ${goodsType}`
      const str2 = daishouMoney ? `代收${daishouMoney}元` : ''
      const str3 = baojiaMoney ? `保价${baojiaMoney}元` : ''
      const str4 = daofuMoney ? `到付${daofuMoney}元` : ''
      return `${str1} ${str2} ${str3} ${str4}`
    },
    /**
     * 选择物品信息
     */
    chooseGoodsInfo(e) {
      const address = { ...this.goods }
      address.title = e.goodsType
      address.weight = e.weight
      address.goodsType = e.goodsType
      address.packageCount = e.packageCount
      this.$nextTick(() => {
        this.goods = { ...this.goods, ...address }
        console.log('this.goods===>', this.goods)
        this.$forceUpdate()
      })
    },
    goObjectInfo(e) {
      // 进入物品信息
      if (this.isSearch) return
      uni.navigateTo({
        url: `/pagesPackage/objectInfo/objectInfo?from=returnOrder&address=${encodeURIComponent(
          JSON.stringify(this.goods)
        )}`
      })
    }
  }
}
</script>

<style scoped lang="scss">
.bottom {
  padding-bottom: env(safe-area-inset-bottom);
  background-color: #ffffff;
  .submit-box {
    margin: 0 auto;
    padding-top: 20rpx;
    width: 100%;
    .primary-btn {
      width: 685rpx;
      height: 88rpx;
      line-height: 88rpx;
      background: #006aff;
      border-radius: 44rpx;
      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: bold;
      text-align: center;
      color: #ffffff;
      margin: 0 auto;
      &.disabled {
        opacity: 0.5;
      }
    }
  }
}
.return-to-order {
  background: #f3f6f9;
  height: 100vh;
  display: flex;
  flex-direction: column;
  .return-wrap {
    flex: 1;
    .return-area {
      padding: 0 24rpx;
    }
    .remark-wrap {
      margin-top: 24rpx;
      padding: 32rpx;
      border-radius: 24rpx;
      background-color: #ffffff;
      .remark-title {
        font-size: 28rpx;
        font-weight: 600;
        color: #00162e;
        padding-bottom: 16rpx;
      }
      .remark-area {
        position: relative;
        .text-area-input {
          border-radius: 24rpx;
          background: #f6f8f9;
          padding: 24rpx 32rpx;
          height: 214rpx;
          font-size: 28rpx;
          width: calc(100% - 64rpx);
        }
        .input-number {
          position: absolute;
          bottom: 16rpx;
          right: 24rpx;
        }
      }
    }
    .goods-wrap {
      margin-top: 24rpx;
      padding: 0 32rpx;
      border-radius: 24rpx;
      background-color: #ffffff;
      display: flex;
      align-items: center;
      height: 112rpx;
      .left-text {
        font-size: 28rpx;
        font-weight: 600;
        color: #00162e;
      }
      .right-info {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        .goods-text {
          font-size: 28rpx;
          color: #1f2835;
          padding-right: 10rpx;
        }
        .right-icon {
          width: 36rpx;
          height: 36rpx;
        }
      }
    }
    .receive-wrap {
      margin-top: 24rpx;
      border-radius: 24rpx;
      background-color: #ffffff;
      height: 152rpx;
      display: flex;
      align-items: center;
      .receive-area {
        padding: 0 32rpx;
        display: flex;
        align-items: center;
        width: 100%;
        .receive-icon {
          width: 44rpx;
          height: 44rpx;
        }
        .has-receive {
          padding-left: 24rpx;
          flex: 1;
          .receive-address {
            font-size: 24rpx;
            padding-top: 6rpx;
            color: #808080;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            max-width: 450rpx;
          }
          .receive-info {
            display: flex;
            align-items: center;
            .receive-name {
              font-size: 34rpx;
              font-weight: 600;
              color: #00162e;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              max-width: 300rpx;
            }
            .receive-mobile {
              font-size: 24rpx;
              padding-left: 10rpx;
              color: #808080;
            }
          }
        }
      }
    }
    .send-wrap {
      margin-top: 24rpx;
      border-radius: 24rpx;
      background: linear-gradient(180deg, #f6fcff 0%, #ffffff 39%, #ffffff 100%);
      box-sizing: border-box;
      border: 3rpx solid;
      border-image: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
      height: 152rpx;
      display: flex;
      align-items: center;
      .send-area {
        padding: 0 32rpx;
        display: flex;
        align-items: center;
        width: 100%;
        .send-icon {
          width: 44rpx;
          height: 44rpx;
        }
        .has-send {
          padding-left: 24rpx;
          flex: 1;
          .send-address {
            font-size: 24rpx;
            padding-top: 6rpx;
            color: #808080;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            max-width: 450rpx;
          }
          .send-info {
            display: flex;
            align-items: center;
            .send-name {
              font-size: 34rpx;
              font-weight: 600;
              color: #00162e;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              max-width: 300rpx;
            }
            .send-mobile {
              font-size: 24rpx;
              padding-left: 10rpx;
              color: #808080;
            }
          }
        }
        .no-send-text {
          font-size: 34rpx;
          font-weight: 600;
          color: #00162e;
          padding-left: 24rpx;
          flex: 1;
          .important {
            color: #fa5549;
          }
        }
        .rectangle-icon {
          width: 2rpx;
          height: 25rpx;
        }
        .address-book-btn {
          font-size: 26rpx;
          font-weight: 600;
          padding-left: 24rpx;
          color: #00162e;
          padding-top: 20rpx;
          padding-bottom: 20rpx;
        }
      }
    }
    .input-wrap {
      border-radius: 24rpx;
      background: #ffffff;

      .input-area {
        padding: 32rpx 37rpx;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .order-number {
          font-size: 32rpx;
          font-weight: 600;
          color: #00162e;
          flex: 1;
          &.placeholder {
            font-size: 28rpx;
            font-weight: normal;
            color: #b3bac1;
          }
        }
        .id-input {
          flex: 1;
          font-size: 24rpx;
        }
        .clear-icon {
          width: 32rpx;
          height: 32rpx;
        }
        .search-btn {
          font-size: 28rpx;
          color: #2989ff;
          padding-left: 12rpx;
          display: flex;
          align-items: center;
          .scan-icon {
            width: 44rpx;
            height: 44rpx;
            padding-right: 12rpx;
          }
        }
      }
    }
    .return-header {
      display: flex;
      align-items: center;
      padding: 24rpx 0;
      .photo-image {
        width: 46rpx;
        height: 46rpx;
      }
      .return-header-text {
        font-size: 28rpx;
        color: #00162e;
      }
    }
  }
}
</style>
