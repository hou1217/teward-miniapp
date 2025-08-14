<template>
  <view class="batchwrap">
    <view class="batchinner">
      <view class="batchtitle" @click="onExplain">
        <text>如何高效批量发起售后，快来看一看</text>
        <image src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"></image>
      </view>
      <view class="batchtext">
        <textarea
          v-model="analysisText"
          placeholder="多个运单用“，”或换行隔开，最多支持发起20个运单的售后诉求"
          placeholder-class="placeholderClass"
          maxlength="5000"
        ></textarea>
      </view>
    </view>
    <view class="submitbtnwrap">
      <view v-if="analysisText" class="submitbtn" @click="robotRecognizeMessage">提交</view>
      <view v-else class="submitbtn cannotSubmit">提交</view>
    </view>
    <process ref="process" :showPropcess="showPropcess"></process>
    <intercept-modal
      :visible="interceptModalVisible"
      :price="totalPrice"
      @onClose="onInterCeptClose"
      @onConfirm="onInterModalConfirm"
    ></intercept-modal>
    <uni-popup ref="centerPopup" type="center">
      <view class="modal-content">
        <view class="modal-title">"优惠寄运费"余额不足</view>
        <view class="modal-message"
          >发起售后的运单包含“中通优惠寄”运单，需钱包“优惠寄运费"余 额充足才可发起售后，<br />当前余额<span
            style="color: red"
            >￥{{ freightMoney }}</span
          ></view
        >
        <view class="modal-buttons">
          <view class="modal-button cancel" @click="handleCancel">
            取消
          </view>
          <view class="modal-button confirm" @click="handleConfirm">
            立即充值
          </view>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script>
import { robotRecognizeMessageApi, createWorkOrderApi, queryHeadquarterInterceptPriceApi } from '@/utils/afterSaleApi'
import { debounce } from '../../utils/util'
import { filterSpaceAll } from '@/utils/regExps'
import Process from './process'
import { accAdd } from '@/utils/math'
import { interceptModal } from './interceptModal.vue'
import uniPopup from '@/components/uni-popup/uni-popup'

const app = getApp()
export default {
  name: 'batchAfterSale',
  components: {
    Process,
    interceptModal,
    uniPopup
  },
  data() {
    return {
      interceptModalVisible: false,
      analysisText: undefined,
      orderNoList: [],
      successList: [],
      faildList: [],
      createNum: 0,
      totalPrice: 0,
      showPropcess: false,
      freightMoney: 0,
      priceList: [],
      firstPrice: 0,
      isInterceptGray: false
    }
  },
  onShow() {
    this.needLoginWechat()
  },
  mounted() {
    this.isInterceptGray = !!(
      app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForHeadquarterIntercept
    )
  },
  methods: {
    onExplain() {
      uni.navigateTo({
        url: '/my/batchAfterSale/saleExplain'
      })
    },
    onProcess(cur, total) {
      this.$refs.process.onProcess(cur, total)
    },
    onInterCeptClose() {
      this.interceptModalVisible = false
      this.totalPrice = 0
      this.freightMoney = 0
      this.priceList = []
      this.firstPrice = 0
    },
    needIntercept(orderNoList) {
      // 使用 map 方法遍历 orderNoList，为每个运单号创建一个请求 Promise
      const billCodeList = orderNoList.map(item => item.billCode)
      let res = null
      try {
        // 调用接口获取拦截价格信息
        res = queryHeadquarterInterceptPriceApi({ billCodeList })
      } catch (error) {
        // 处理请求过程中的错误
        console.error('拦截价格查询请求出错:', error)
        return error
      }
      return res
    },
    handleCancel() {
      this.$refs.centerPopup.close()
    },
    handleConfirm() {
      this.$refs.centerPopup.close()
      uni.navigateTo({
        url: '/pagesActivity/freightRecharge/index'
      })
    },
    onChange(e) {
      const tel = e.detail.value
      const analysisText = filterSpaceAll(tel)
      this.$set(this, 'analysisText', analysisText)
    },
    onInterModalConfirm() {
      this.interceptModalVisible = false
      if (this.freightMoney == 0 || this.firstPrice > this.freightMoney) {
        this.$refs.centerPopup.open()
        return
      }
      this.createon()
    },
    // 解析运单号
    robotRecognizeMessage: debounce(async function() {
      const that = this
      const analysisText = filterSpaceAll(this.analysisText)
      if (!analysisText) {
        uni.showToast({
          title: '请输入内容',
          icon: 'none'
        })
        return
      }
      try {
        const { status, message, result } = await robotRecognizeMessageApi({ message: this.analysisText })
        this.orderNoList = []
        this.successList = []
        this.faildList = []
        if (status) {
          if (result?.length > 0) {
            if (result?.length > 20) {
              uni.showToast({
                title: '单次最多识别20个运单',
                icon: 'none'
              })
              return
            }
            this.orderNoList = result
            this.createNum = 0
            const isIntercept = result.filter(
              item => item.orderTypeCode === 'return_to_net_code' || item.orderTypeCode === 'return_to_sender'
            )
            // 上线记得带上灰度
            if (isIntercept && isIntercept.length && this.isInterceptGray) {
              uni.showLoading({
                title: '加载中...',
                mask: true
              })
              try {
                const interceptRes = await this.needIntercept(isIntercept)
                uni.hideLoading()
                if (interceptRes.status && interceptRes.result) {
                  that.freightMoney = interceptRes.result.freightMoney ? Number(interceptRes.result.freightMoney) : 0
                  that.priceList = interceptRes.result.priceList || []
                  that.totalPrice = 0
                  that.firstPrice =
                    interceptRes.result.priceList &&
                    interceptRes.result.priceList[0] &&
                    interceptRes.result.priceList[0].price
                      ? Number(interceptRes.result.priceList[0]?.price)
                      : 0
                  that.priceList.forEach((item, index) => {
                    if (item.price || item.price === 0 || item.price === '0.00' || !that.priceList.length) {
                      that.interceptModalVisible = true
                      that.totalPrice = accAdd(that.totalPrice, item.price)
                    }
                  })
                  console.log(
                    '密密麻麻密密麻麻密密麻麻吗====>',

                    that.totalPrice,
                    that.priceList,
                    that.firstPrice
                  )
                  if (that.interceptModalVisible) return
                  that.createon()
                } else {
                  uni.showToast({
                    title: interceptRes.message,
                    icon: 'none'
                  })
                }
              } catch (err) {
                console.log('error', err)
              }
              return
            }
            that.createon()
          } else {
            uni.showToast({
              title: '没有识别到有效运单号',
              icon: 'none'
            })
          }
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (error) {}
    }, 500),
    createon() {
      const orderNoList = this.orderNoList
      const { billCode, orderTypeCode, orderTypeName, analysisAddressCO } = orderNoList[this.createNum]

      this.showPropcess = true
      this.onProcess(this.createNum, this.orderNoList.length)
      const params = {
        billCode,
        orderType: orderTypeCode,
        orderTypeName
      }
      if (analysisAddressCO) {
        const { phone, name, address, province, city, district } = analysisAddressCO
        params.newReceiverPhone = phone
        params.newReceiverName = name
        params.newReceiverProvince = province
        params.newReceiverCity = city
        params.newReceiverCounty = district
        params.newReceiverAddress = address
      }
      this.createWorkOrder(params)
    },
    // 发起售后
    async createWorkOrder(params) {
      console.log('params====>', params)
      const that = this
      try {
        const { message, success, result, statusCode } = await createWorkOrderApi(params)
        if (success) {
          this.successList.push({ success, message, ...params })
        } else {
          this.faildList.push({ success, message, result, statusCode, ...params })
        }
        this.createNum++
        this.showPropcess = true
        this.onProcess(this.createNum, this.orderNoList.length)
        if (this.createNum >= this.orderNoList.length && this.createNum > 0) {
          setTimeout(() => {
            this.showPropcess = false
            if (this.faildList.length > 0) {
              that.analysisText = ''
              this.faildList.forEach(ele => {
                that.analysisText = `${that.analysisText}${ele.billCode}${ele.orderTypeName || ''}\n`
              })
              const successListStr = JSON.stringify(this.successList)
              const faildListStr = JSON.stringify(this.faildList)
              uni.navigateTo({
                url: `/my/batchAfterSale/batchAfterSaleResult?successListStr=${successListStr}&faildListStr=${faildListStr}`
              })
            } else {
              that.analysisText = ''
              uni.showModal({
                title: '发起成功',
                cancelText: '取消',
                confirmText: '去查看',
                content: `已成功发起${that.successList.length}条,可在售后列表查看`,
                success(res) {
                  if (res.confirm) {
                    uni.navigateTo({
                      url: `/my/afterSalesList/index`
                    })
                  } else if (res.cancel) {
                    console.log('用户点击取消')
                  }
                }
              })
            }
          }, 500)
        } else {
          this.createon()
        }
      } catch (error) {
        console.log('Error', error)
      }
    },
    // 微信 - 登录判断方法
    async needLoginWechat() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return false
    }
  }
}
</script>

<style lang="scss">
page {
  width: 100%;
  height: 100%;
}
.batchwrap {
  width: 100%;
  height: 100%;
  padding: 20rpx;
  padding-bottom: 200rpx;
  box-sizing: border-box;
  .batchinner {
    position: relative;
    width: 100%;
    height: 100%;
    padding-top: 80rpx;
    box-sizing: border-box;
    .batchtitle {
      position: absolute;
      top: 0;
      left: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      height: 130rpx;
      background: #e6f0ff;
      padding: 0 38rpx 50rpx 28rpx;
      box-sizing: border-box;
      border-radius: 24rpx 24rpx 0 0;
      text {
        font-size: 28rpx;
        font-weight: normal;
        line-height: 36rpx;
        color: #576176;
      }
      image {
        width: 36rpx;
        height: 36rpx;
      }
    }
    .batchtext {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: 24rpx;
      background: #ffffff;
      padding: 38rpx 28rpx;
      flex: 1 auto;
      box-sizing: border-box;
      z-index: 10;
      textarea {
        width: 100%;
        height: 100%;
        font-size: 28rpx;
        color: #232b3a;
        white-space: pre-wrap;
      }
      .placeholderClass {
        font-size: 28rpx;
        color: #8b93a4;
      }
    }
  }
  .submitbtnwrap {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 180rpx;
    padding-top: 20rpx;
    background: #ffffff;
    box-sizing: border-box;
    z-index: 10;
    .submitbtn {
      width: 600rpx;
      height: 88rpx;
      border-radius: 44rpx;
      line-height: 88rpx;
      text-align: center;
      margin: 0 auto;
      font-size: 32rpx;
      background: #006aff;
      color: #ffffff;
    }
    .cannotSubmit {
      background: #99c3ff;
    }
  }
  .modal-content {
    max-width: 300px;
    background-color: #fff;
    border-radius: 12px;
    overflow: hidden;
  }
  .modal-title {
    padding: 16px;
    font-size: 32rpx;
    font-weight: bold;
    text-align: center;
  }
  .modal-message {
    padding: 0 18rpx 40rpx 18rpx;
    font-size: 28rpx;
    color: #666;
    text-align: center;
  }
  .modal-buttons {
    display: flex;
    border-top: 1px solid #eee;
  }
  .modal-button {
    flex: 1;
    padding: 14px 0;
    text-align: center;
    font-size: 16px;
    cursor: pointer;
  }
  .cancel {
    color: #333;
    border-right: 1px solid #eee;
  }
  .confirm {
    color: #007aff;
  }
}
</style>
