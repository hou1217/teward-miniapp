<template>
  <block>
    <!-- 更多操作 -->
    <view v-if="!cancel_show" class="cancel_box">
      <view class="mask" @tap="onClose"></view>
      <!-- 没有提交给快递员 -->
      <view :class="'cancel_content ' + (animation_cancel ? 'cancel_content_active' : '')">
        <view class="cancel_cont">
          <view
            v-if="
              !list.billCode &&
                list.agentStatus !== 10 &&
                list.agentStatus !== 1 &&
                list.agentStatus !== 3 &&
                (list.platformId === 'LocalOffline' || list.platformId === 'LocalStore')
            "
            class="cont"
            @tap.stop.prevent="handleEditExpress"
            >编辑快递</view
          >
          <view
            v-if="
              !get_face &&
                !canShowFaceBtn &&
                list.agentStatus !== 1 &&
                list.agentStatus !== 3 &&
                list.agentStatus !== 10
            "
            class="cont"
            @tap.stop.prevent="onGetBillCode"
          >
            获取面单
          </view>
          <view
            v-if="
              !get_face &&
                canShowFaceBtn &&
                list.platStatus !== '0' &&
                list.platStatus != '1' &&
                list.downOrderType !== 1 &&
                list.agentStatus !== 1 &&
                list.agentStatus !== 3 &&
                list.agentStatus !== 10 &&
                list.downOrderType !== 1
            "
            class="cont"
            @tap.stop.prevent="onSubmitToExpressor"
          >
            <view style="line-height: 80rpx">提交给快递员</view>
            <view class="courier-tips">此功能仅适用于“协议快递员”面单</view>
          </view>
          <view
            v-if="
              list.agentStatus !== 1 &&
                list.agentStatus !== 3 &&
                list.platformId !== 'Vdian' &&
                list.platformId !== 'YouZan'
            "
            class="cont"
            @tap="onDelete"
            >取消并回收</view
          >
          <view
            v-if="
              (list.agentStatus === 0 || list.agentStatus === 2) &&
                !get_face &&
                list.platformId !== 'LocalStore' &&
                list.downOrderType !== 1
            "
            class="cont"
            @tap="submitSupplier"
            >提交给供货商</view
          >
          <view
            v-if="list.printStatus != 3 && (list.agentStatus === 1 || list.agentStatus === 3)"
            class="cont"
            @tap="cancelProxyOrder"
            >撤回订单</view
          >

          <!-- 已打印 更多操作 -->
          <!-- <button data-id="{{list.billCode}}" open-type="share" hidden='{{!repeat_print}}' class='cont'>分享物流</button> -->
          <!-- <view hidden='{{!repeat_print}}' class='cont' catchtap='onShare'>分享物流</view> -->
          <view v-if="repeat_print" class="cont" @tap.stop.prevent="onResend">再寄一单</view>
          <view v-if="repeat_print" class="cont" @tap.stop.prevent="onRepeat">原单重打</view>
        </view>
        <view class="white" @tap="onClose">取消</view>
      </view>
    </view>

    <!-- 提交给供货商 -->
    <van-popup
      :show="supplierVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeSupplierPopup"
      @click-overlay="closeSupplierPopup"
    >
      <view class="printConfig">
        <view class="title">
          <text>供货商设置</text>
          <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeSupplierPopup" />
        </view>
        <view class="configlist" @tap="selectSupplier">
          <text>供货商</text>
          <view class="printValue">
            <text :class="supplierItem.userName || supplierItem.wxNickname ? 'courierColor' : ''">
              {{
                !supplierItem
                  ? '请选择供货商'
                  : (supplierItem.userName || supplierItem.wxNickname || '') + ' ' + supplierItem.companyName
              }}
            </text>
            <i-icon type="enter" :size="40" color="#999" style="display: flex" />
          </view>
        </view>
        <view class="submit-btn" data-str="courier" @tap="submitSupplierConfig">确定</view>
      </view>
    </van-popup>
  </block>
</template>

<script>
import iIcon from '@/components/icon/index'
import vanPopup from '@/components/popup/index'
import yayunAlert from '@/components/yayunAlert/yayunAlert'

import { sumbitProxyOrder, cancelProxyOrder } from '@/utils/service'

// import { storeOrderDeleteApi } from '@/api/shortVersion'
import { safeStateMixin } from '@/utils/mixins/safeStateMixin'
import { deleteOrderAndRecycleBillCodeApi, recycleBillCode } from '@/api/print/print'
import { list } from '../../service/data'

const app = getApp()
export default {
  components: {
    iIcon,
    vanPopup,
    yayunAlert
  },
  mixins: [safeStateMixin],
  props: {
    supplierItem: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      circle: '/static/pages/images/info_circle.png',
      current_id: -1,

      list: {
        billCode: '',
        agentStatus: 0,
        printStatus: 0
      },

      staff: [],
      face: [],
      cancel_show: true,
      animation_cancel: false,
      animation_submit: false,
      animation_printer: false,
      animation_get: false,
      repeat_print: false,
      express_print: false,
      submit_express: false,
      get_face: true,
      canShow: true,
      print_select_eface: false,

      // 打印时选择电子面单账户
      courierVisible: false,

      // 供货商弹窗状态控制
      supplierVisible: false,

      print: '',
      template: '',
      efaceList: [],
      courierList: [],
      efaceShow: false,
      nowPrintShow: false,
      privateList: [
        {
          label: '寄件人电话加密',
          value: 1,
          checked: false
        },
        {
          label: '收件人电话加密',
          value: 2,
          checked: false
        },
        {
          label: '寄件人姓名加密',
          value: 3,
          checked: false
        },
        {
          label: '收件人姓名加密',
          value: 4,
          checked: false
        }
      ],
      selectCourier: '',
      selectEface: '',
      incrementList: {
        0: '中通标快',
        1: '优鲜送',
        2: '星联',
        3: '当日达',
        4: '星联同城',
        5: '星联文件',
        7: '冷链尊享',
        8: '冷链优鲜送',
        9: 'VIP尊享',
        10: '中通好快',
        11: '中通飞快',
        12: '代收',
        13: '到付',
        14: '保价'
      },
      getEface: false,
      isPlateForm: false,
      incrementVisible: false,
      incrementPlaceholder: '',
      money: '',
      type: '',
      daishouMoney: '',
      baojiaMoney: '',
      daofuMoney: '',
      state: {},
      efaceTipsVisible: false,
      canShowFaceBtn: true,
      noClick: true
    }
  },
  /* 就是👇这句 记得加上 ❗️❗️ */
  options: { styleIsolation: 'shared' },
  watch: {
    supplierItem: {
      handler(newValue, oldValue) {
        this.setData({
          supplierItem: newValue
        })
      },

      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.state = app.globalData.store.getters
  },
  methods: {
    // 确认提交给供货商
    submitSupplierConfig() {
      if (!this.supplierItem) {
        uni.showToast({
          title: '请选择供货商',
          icon: 'none',
          mask: true
        })
        return
      }
      uni.showLoading()
      sumbitProxyOrder({
        submitOrderRequest: JSON.stringify({
          id: this.list.kdgjOrderId,
          relationId: this.supplierItem.id
        })
      }).then(res => {
        uni.hideLoading()
        if (res.status) {
          this.closeSupplierPopup()
          this.$emit('refresh', {
            detail: ''
          })
          uni.navigateTo({
            url: `/my/submitResult/index?navigationTitle=提交给供货商&title=订单已提交到供货商&successNum=1&failNum=0`
          })
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },

    // 提交给供货商
    submitSupplier() {
      if (this.list.downOrderType === 1) {
        uni.showToast({
          title: '"中通优惠寄"订单，暂不支持此功能。',
          icon: 'none',
          mask: true
        })
        return
      }
      this.setData({
        cancel_show: true,
        supplierVisible: true
      })
    },

    // 选择供货商
    selectSupplier() {
      this.$emit('setRefreshFlag', {
        detail: true
      })
      uni.navigateTo({
        url: `/pagesPackage/agentModel/mySupplier/mySupplier`
      })
    },

    // 关闭供货商弹窗
    closeSupplierPopup() {
      this.$emit('setRefreshFlag', {
        detail: false
      })
      this.setData({
        supplierVisible: false
      })
    },

    // 更多
    onMore(e) {
      // console.log(e);
      this.setData({
        cancel_show: false,
        list: e.list,
        current_id: e.ind,
        submit_express: e.submit,
        get_face: e.eface,
        repeat_print: e.repeat,
        canShowFaceBtn: e.canShowFaceBtn
      })
      setTimeout(() => {
        this.setData({
          animation_cancel: true
        })
      }, 100)
    },

    // 取消
    onClose() {
      this.setData({
        animation_cancel: false,
        animation_submit: false,
        animation_get: false,
        animation_printer: false
      })
      setTimeout(() => {
        this.setData({
          cancel_show: true
        })
      }, 300)
    },
    refreshCb() {
      setTimeout(() => {
        this.$emit('refresh', {
          detail: ''
        })
      }, 300)
    },
    // 取消订单
    onDelete() {
      const that = this
      const ids = [this.list.kdgjOrderId]
      uni.showModal({
        title: '提示',
        content: '是否确认取消并回收该订单?',
        async success(res) {
          if (res.confirm) {
            try {
              const res = await deleteOrderAndRecycleBillCodeApi({
                kdgjOrderIdList: ids,
                platformId: 'LocalStore'
              })

              if (res.status) {
                if (res.result.failCount === 0) {
                  uni.showToast({
                    title: '回收成功'
                  })
                  that.onClose()
                  that.refreshCb()
                  return
                }

                const errMsg = res.result.failedBillCodes.map(item => `[${item.billCode}]${item.reason}`).join(';')
                uni.showModal({
                  title: '回收失败',
                  content: `失败原因：${errMsg}`,
                  confirmText: '我知道了',
                  showCancel: false,
                  confirmColor: '#0659EE',
                  success(res) {
                    that.onClose()
                    that.refreshCb()
                  }
                })
              } else {
                uni.showToast({
                  title: res.message,
                  icon: 'none',
                  mask: true
                })
              }
            } catch (e) {
              console.warn('删除异常：', e)
            }
          }
        }
      })
    },

    // 撤回订单
    cancelProxyOrder() {
      const that = this
      uni.showModal({
        title: '提示',
        content: `确定要撤回吗？订单撤回后供
货商将不可以再打印`,
        cancelText: '取消',
        confirmText: '撤回订单',
        cancelColor: '#333333',
        confirmColor: '#0659EE',
        success(res) {
          if (res.confirm) {
            cancelProxyOrder({
              // orderNo: that.list.id
              cancelOrderRequest: JSON.stringify({
                id: that.list.kdgjOrderId,
                reason: '买家取消订单了'
              })
            }).then(res => {
              if (res.status) {
                that.setData({
                  cancel_show: true
                })
                uni.showToast({
                  title: '撤回代理订单成功!',
                  icon: 'none',
                  mask: true
                })
                setTimeout(() => {
                  that.$emit('refresh', {
                    detail: ''
                  })
                }, 300)
              } else {
                uni.showToast({
                  title: res.message,
                  icon: 'none',
                  mask: true
                })
              }
            })
          } else if (res.cancel) {
          }
        }
      })
    },

    // 提交给快递员
    onSubmitToExpressor(e) {
      this.onClose()
      if (this.list.downOrderType === 1) {
        uni.showToast({
          title: '"中通优惠寄"订单，暂不支持此功能。',
          icon: 'none',
          mask: true
        })
        return
      }
      this.$emit('print', {
        data: [this.list],
        isRepeat: false,
        isGetMail: false,
        isBatchPrint: false,
        isCourier: true
      })
    },

    onGetBillCode() {
      this.onClose()
      this.$emit('print', {
        data: [this.list],
        isRepeat: false,
        isGetMail: true,
        isCourier: false,
        isBatchPrint: false
      })
    },
    // 取消并回收
    onCancel(e) {
      const that = this
      recycleBillCode({
        billCodes: [this.list.billCode],
        platformId: this.list.platformId
      }).then(res => {
        if (res.status) {
          uni.toast({
            title: '单号回收成功',
            icon: 'none'
          })
          that.onClose()
          that.$emit('refresh', {
            detail: ''
          })
        } else {
        }
      })
    },
    // 再寄一单
    onResend(e) {
      uni.navigateTo({
        url: `/pagesPackage/newOrder/newOrder?info=${JSON.stringify({ id: this.list.kdgjOrderId, ...this.list })}`
      })
      this.setData({
        animation_cancel: false,
        cancel_show: true
      })
    },
    // 原单重打
    onRepeat(e) {
      console.log('onRepeat==========', this.list)
      this.onClose()
      this.$emit('print', {
        data: [this.list],
        isRepeat: true,
        isGetMail: false,
        isBatchPrint: false
      })
    },

    // 编辑快递
    handleEditExpress() {
      uni.navigateTo({
        url: `/pagesPackage/editExpress/editExpress?list=${JSON.stringify(this.list)}`
      })
      this.onClose()
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    }
  }
}
</script>
<style lang="scss" scoped>
.account-count-wen {
  ::v-deep .zb-tooltip {
    .zb_tooltip__popper {
      width: auto !important;
      font-size: 12px !important;
      width: 170px !important;
      white-space: normal !important;
    }
  }
}
.account-count-img {
  width: 28rpx;
  height: 28rpx;
  margin-left: 8rpx;
  margin-bottom: -2px;
}
.arrow {
  background: #0659ee;
  height: 28rpx;
  line-height: 28rpx;
}
.scroll-class {
  height: 700rpx;
}
@media only screen and (min-width: 700px) {
  .scroll-class {
    height: 400px;
  }
}
@media only screen and (min-width: 700px) {
  .scroll-class {
    height: 550px;
  }
}
.trangle {
  width: 0px;
  height: 0px;
  border-bottom: 24rpx solid #f7fbff;
  border-left: 22rpx solid transparent;
  border-right: 22rpx solid transparent;
  position: absolute;
  bottom: 0;
  left: 56rpx;
}
.eface-tips {
  .title {
    padding: 37rpx;
    text-align: center;
    position: relative;
    font-size: 32rpx;
    font-weight: 500;
    color: #333333;
    .close {
      position: absolute;
      top: 37rpx;
      left: 37rpx;
    }
  }
  .eface-content {
    padding: 30rpx;
    height: 800rpx;
    overflow-y: auto;
    .eface-scroll {
      height: 800rpx;
    }
    .eface-content-text {
      font-size: 28rpx;
      font-weight: 400;
      color: #333333;
      padding-bottom: 20rpx;
    }
  }
}
.increment-money-pop {
  background: #ffffff;
  border-radius: 16rpx;
  width: 640rpx;
  position: relative;
  .close-btn {
    position: absolute;
    right: 20rpx;
    top: 37rpx;
    width: 34rpx;
    height: 34rpx;
  }
  .increment-money-header {
    padding-top: 30rpx;
    font-size: 34rpx;
    text-align: center;
    font-weight: 500;
    color: #333333;
  }
  .increment-money-input-volumn {
    padding: 60rpx 48rpx;
    border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
    .increment-tips {
      font-size: 26rpx;
      font-weight: 400;
      color: #b3b3b3;
      padding-top: 10rpx;
    }
    .increment-money-box {
      position: relative;
      .increment-money-input {
        font-size: 34rpx;
        font-weight: bold;
        height: 80rpx;
        border-radius: 0;
        border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
        text-align: left;
      }
      .increment-money-unit {
        position: absolute;
        top: 20rpx;
        right: 0;
        font-size: 34rpx;
        font-weight: 400;
        color: #333333;
      }
    }
  }

  .bottom-btn {
    display: flex;
    width: 100%;
    .cancel-btn {
      width: calc(50% - 2rpx);
      font-size: 34rpx;
      font-weight: 500;
      color: #999999;
      text-align: center;
      padding: 30rpx 0;
      border-right: 2rpx solid rgba(0, 0, 0, 0.1);
    }
    .confirm-btn {
      width: 50%;
      font-size: 34rpx;
      font-weight: 500;
      color: #0659ee;
      text-align: center;
      padding: 30rpx 0;
    }
  }
}
.increment-info {
  margin-bottom: 20rpx;
  .label {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    background-color: #ffffff;
    padding: 30rpx;
  }
  .increment-list {
    background: #f7fbff;
    .increment-column {
      padding: 30rpx;
      border-bottom: 1rpx solid #e6e6e6;
      .increment-column-info {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .increment-column-left {
          font-size: 28rpx;
          font-weight: 400;
          color: #333333;
        }
        .increment-column-right {
          font-size: 28rpx;
          font-weight: 400;
          .placeholder {
            color: #b3b3b3;
          }
        }
      }
      .increment-column-tips {
        font-size: 24rpx;
        font-weight: 400;
        color: #f5242d;
      }
    }
  }
}
::v-deep .placeholder32 {
  font-size: 28rpx !important;
  font-weight: normal !important;
  color: #999999 !important;
}
.courierConfig {
  background: #f3f3f3;
  position: relative;
  .bottom-print-btn-box {
    padding: 24rpx 30rpx 50rpx;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    .print-pre-button {
      height: 80rpx;
      width: 330rpx;
      font-size: 34rpx;
      border-radius: 8rpx;
      color: #0659ee;
      border: 1rpx solid #0659ee;
    }
    .print-button {
      height: 80rpx;
      width: 330rpx;
      border-radius: 8rpx;
      font-size: 34rpx;
    }
  }
  .print-box {
    padding-bottom: 20rpx;

    .private-info {
      .private-info-column {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background-color: #f7fbff;
        padding: 20rpx 10rpx 20rpx 30rpx;
        border-bottom: 1rpx solid #e6e6e6;
        .private-info-column-left {
          font-size: 28rpx;
          font-weight: 400;
          color: #333333;
        }
      }
      .private-info-title {
        padding: 30rpx 30rpx 30rpx 30rpx;
        background-color: #ffffff;
        font-size: 28rpx;
        font-weight: 500;
        color: #333333;
        position: relative;
      }
    }
    .print-column {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20rpx 30rpx;
      background-color: #ffffff;
      border-bottom: 1rpx solid #e6e6e6;
      min-height: 60rpx;
      .print-column-left {
        display: flex;
        align-items: center;
        .print-image {
          width: 70rpx;
          height: 70rpx;
          padding-right: 20rpx;
        }
        .print-name {
          font-size: 28rpx;
          color: #333333;
        }
      }
      .print-column-right {
        display: flex;
        align-items: center;
        font-size: 28rpx;
        font-weight: 500;
        color: #333333;
      }
    }
  }
  .bottom-btn-box {
    padding: 24rpx 30rpx 50rpx 30rpx;
    background-color: #ffffff;
    .next-button {
      height: 80rpx;
      line-height: 75rpx;
    }
    .bottom-button {
      border-radius: 8rpx;
      height: 80rpx;
      font-size: 34rpx;
    }
  }
  .courier-box {
    padding-bottom: 20rpx;
    .courier-list {
      .increment-info {
        .increment-info-column {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: #f7fbff;
          padding: 20rpx 30rpx;
          border-bottom: 1rpx solid #e6e6e6;
          height: 70rpx;
          .increment-info-column-left {
            font-size: 28rpx;
            font-weight: 400;
            color: #333333;
          }
        }
        .increment-info-title {
          padding: 10rpx 30rpx 30rpx 30rpx;
          background-color: #ffffff;
          font-size: 28rpx;
          font-weight: 500;
          color: #333333;
          position: relative;
        }
      }
      .courier-column {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20rpx 30rpx;
        background-color: #ffffff;
        .courier-column-left {
          display: flex;
          align-items: center;
          .courier-iamge {
            width: 64rpx;
            height: 64rpx;
          }
          .courier-info {
            padding-left: 20rpx;
            .courier-name {
              display: flex;
              align-items: center;
              font-size: 28rpx;
              font-weight: 500;
              color: #333333;
              .share-image {
                width: 30rpx;
                height: 30rpx;
              }
            }
            .courier-id {
              font-size: 26rpx;
              padding-top: 8rpx;
              font-weight: 400;
              color: #999999;
            }
            .eface-money {
              font-size: 26rpx;
              font-weight: 400;
              color: #999999;
            }
          }
        }
      }
    }
  }
  .courier-text {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    padding: 0 30rpx 10rpx 30rpx;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    .help-image {
      width: 28rpx;
      height: 28rpx;
      padding-left: 10rpx;
    }
  }
  .title {
    font-size: 32rpx;
    color: #333;
    padding: 37rpx 30rpx;
    text-align: center;
    position: relative;
    background-color: #ffffff;
    .close {
      position: absolute;
      top: 30rpx;
      left: 30rpx;
    }
  }
}
/* 取消订单 */
.cancel_box {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
  z-index: 30;
}
.cancel_content {
  background-color: #f3f3f3;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 35;
  box-sizing: border-box;
  transition: all 0.4s;
  transform: translateY(100%);
}
.cancel_content_active {
  transform: translateY(0);
}

.cancel_cont {
  width: 100%;
  margin-bottom: 20rpx;
  background-color: #fff;
  overflow: hidden;
}
.cont_box {
  max-height: 350rpx;
}
.white,
.cont {
  width: 100%;
  height: 110rpx;
  line-height: 110rpx;
  color: #000;
  font-size: 32rpx;
  text-align: center;
}
.cont {
  border-bottom: 1rpx solid #e6e6e6;
}
.courier-tips {
  font-size: 24rpx;
  color: #999;
  line-height: 10rpx;
}
.cont_title {
  color: #999;
}
.white {
  background-color: #fff;
}
.mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 25;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}

// .PrinterTotol {
// 	width: 90%;
// 	margin: 10px auto;
// 	background-color: #fff;
// 	border-radius: 10px;
// }

// .PrinterTotol text {
// 	display: block;
// 	border-bottom: 1px solid #d9d9d9;
// 	padding: 15px 0;
// 	text-align: center;
// 	font-size: 15px;
// }

// .PrinterTotol text:active {
// 	opacity: 0.7;
// }

// .PrinterTotol text:last-child {
// 	border-bottom: 0px;
// }

.printConfig {
  padding: 10rpx 20rpx;
  background: #fff;
}

.printConfig .title {
  display: flex;
  justify-content: space-between;
  font-size: 32rpx;
  color: #333;
  border-bottom: 2rpx solid #d9d9d9;
  padding: 30rpx 0;
}

.printConfig .configlist {
  display: flex;
  justify-content: space-between;
  font-size: 28rpx;
  color: #333;
  border-bottom: 2rpx solid #d9d9d9;
  padding: 30rpx 0;
  margin-bottom: 100rpx;
}

.printConfig .configlist .printValue {
  display: flex;
  justify-content: space-between;
  color: #b2b2b2;
}

.printConfig .submit-btn {
  margin-top: 30rpx;
}

.printConfig .configlist .printValue .courierColor {
  color: #0659ee;
}

.printConfig .submit-btn {
  min-width: 200rpx;
  height: 80rpx;
  background: #0659ee;
  border-radius: 10rpx;
  color: #fff;
  font-size: 32rpx;
  line-height: 36rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10rpx 30rpx;
}
</style>
