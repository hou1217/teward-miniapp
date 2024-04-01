<template>
  <view class="quickwrap">
    <view class="quickhead">
      <uni-notice-bar
        show-icon
        scrollable
        color="#006AFF"
        backgroundColor="#E6F0FF"
        text="极速理赔优势：48h反馈处理结果，结果包含：极速理赔..."
      />
    </view>
    <view class="quickbody">
      <view class="quickaction">
        <view class="quicktitle">使用场景</view>
        <view class="quickcontent">
          <view class="quickone">
            <view class="quickonename">丢失</view>
            <view class="quickonetext">理赔类型</view>
          </view>
          <view class="quickone">
            <view class="quickonename">≤{{ maxRefund }}</view>
            <view class="quickonetext">理赔金额</view>
          </view>
          <view class="quickone">
            <view class="quickonename">线上授权</view>
            <view class="quickonetext">快递管家店铺授权</view>
          </view>
          <view class="quickone moreaction">
            <view class="quickonename">更多场景</view>
            <view class="quickonetext">接入中</view>
          </view>
        </view>
      </view>
      <view class="formwrap">
        <zto-name-input
          ref="ztoNameInput"
          v-model.trim="refundObj.billCode"
          :isFocusName="focusObj.isFocusBillCode"
          :title="'运单号'"
          :maxlength="100"
          :placeholdStr="'请输运单号'"
          :errName="errMsgObj.errBillCode"
          @tapInputName="tapInputFoucs('isFocusBillCode')"
          @clearName="clearInput('billCode')"
          @blur="onBlurBillCode"
        ></zto-name-input>
        <quick-form
          v-if="true"
          ref="quickForm"
          :refundObj="refundObj"
          :errMsgObj="errMsgObj"
          :collectionAccount="collectionAccount"
        ></quick-form>
        <normal-form v-else ref="normalForm" :refundObj="refundObj" :errMsgObj.sync="errMsgObj"></normal-form>
      </view>
      <view class="noOptions">网点未做支付宝打款配置，可能无法赔付到该账户，请催促网点配置 <text>联系网点</text></view>
    </view>
    <view class="submit">
      <zto-submit-btn :disabled="false" btnText="提交" @submitBtn="onSubmitQuickRefund"></zto-submit-btn>
      <zto-submit-btn :disabled="false" btnText="发起普通理赔" @submitBtn="onSubmitNorRefund"></zto-submit-btn>
    </view>
  </view>
</template>

<script>
import UniNoticeBar from '@/uni_modules/uni-notice-bar/components/uni-notice-bar/uni-notice-bar.vue'
import QuickForm from './quickForm.vue'
import NormalForm from './normalForm.vue'
import { checkMerchantBillCodeWithBillInfoApi } from '@/utils/afterSaleApi'
import {
  createOnlineClaimsApi,
  createWorkOrderApi,
  fetchGoodsNameAndMoneyApi,
  getFastClaimQuotaApi,
  checkCollectionAccountApi
} from '@/api/quickRefund/quickRefund'
import { showTip, isMobileOrVirtual, isMobile, debounce, copyInfo } from '@/utils/util'

export default {
  components: { UniNoticeBar, QuickForm, NormalForm },
  data() {
    return {
      refundObj: {
        billCode: '',
        goodsInfo: ''
      },
      errMsgObj: {
        errBillCode: null,
        errGoodsInfo: null,
        errPhone: null,
        errRefundMoney: null
      },
      focusObj: {
        isFocusBillCode: false,
        isFocusGoodsInfo: false
      },
      billInfos: {},
      maxRefund: 200,
      collectionAccount: {}
    }
  },
  onLoad() {
    this.queryFastClaimQuota()
    this.queryCollectionAccount()
  },
  onReady() {},
  onShow() {},
  onUnload() {},
  methods: {
    async onBlurBillCode() {
      this.checkBillCode()
      this.queryGoodsInfo()
    },
    // 校验运单号
    async checkBillCode() {
      const params = {
        billCode: this.refundObj.billCode,
        orderType: 'claim_loss'
      }
      uni.showLoading()
      try {
        const { status, result, message } = await checkMerchantBillCodeWithBillInfoApi(params)
        if (status) {
          this.billInfos = result
        } else {
          this.$set(this.errMsgObj, 'errBillCode', message)
        }
      } catch (error) {
        console.log('error', error)
        this.showError(error)
      }
      uni.hideLoading()
      this.$set(this.focusObj, 'isFocusBillCode', false)
    },
    showError(error) {
      if (error.statusCode === 502) {
        uni.showModal({
          title: '当前运单对应的电子面单号暂未绑定，请绑定后重试',
          cancelText: '取消',
          confirmText: '去绑单',
          success: res => {
            if (res.confirm) {
              uni.navigateTo({
                url: `/pagesPackage/center/page/eFace/eFace?companyId=${error.result?.elecId}`
              })
            } else {
              console.log('用户取消了绑单')
            }
          }
        })
      } else {
        this.$set(this.errMsgObj, 'errBillCode', error.message)
      }
    },
    tapInputFoucs(key) {
      this.$set(this.focusObj, key, true)
    },
    clearInput(key) {
      this.$set(this.refundObj, key, null)
    },
    // 极速理赔创建工单
    async onSubmitQuickRefund() {
      const { claimMode } = this.billInfos
      if (claimMode !== 2) {
        this.alertForFastClaim()
        return
      }
      const quickRefund = this.refundObj
      try {
        const { status, message } = await createOnlineClaimsApi({
          billCode: quickRefund.billCode,
          claimsType: 'claim_loss',
          claimsDescription: quickRefund.goodsInfo
        })
        if (status) {
          uni.showToast({
            title: '发起成功',
            icon: 'none'
          })
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (error) {}
    },
    // 普通理赔创建工单
    async onSubmitNorRefund() {
      const norForm = this.$refs.normalForm
      const norFormParam = norForm.refundObj
      console.log('norFormParam', norFormParam)
      const validateRes = norForm.validate()
      console.log('校验', validateRes)
      if (validateRes) {
        try {
          const { status, message } = await createWorkOrderApi({
            ...norFormParam,
            billCode: this.refundObj.billCode,
            orderType: 'claim_loss'
          })
          if (status) {
            uni.showToast({
              title: '发起成功',
              icon: 'none'
            })
            setTimeout(() => {
              uni.navigateTo({
                url: `/my/afterSalesList/index`
              })
            }, 300)
          }
        } catch (error) {}
      }
    },
    alertForFastClaim() {
      const { claimMode, fastClaimMessage } = this.billInfos
      const { messageCode, messageDesc } = fastClaimMessage
      if (messageCode === 'online_shop_authorization' || messageCode === 'urgent_work_order') {
        // 线上店铺授权和催处理
        uni.showModal({
          content: messageDesc,
          confirmText: '催处理',
          cancelText: '取消',
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
            } else if (res.cancel) {
            }
          }
        })
        return
      }
      if (messageCode === 'show_work_order') {
        // 查看工单详情
        uni.showModal({
          content: messageDesc,
          confirmText: '查看详情',
          cancelText: '取消',
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
            } else if (res.cancel) {
            }
          }
        })
        return
      }
      if (messageCode === 'show_signed_record') {
        // 查看签收依据
        uni.showModal({
          content: messageDesc,
          confirmText: '查看签收依据',
          cancelText: '我知道了',
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
            } else if (res.cancel) {
            }
          }
        })
        return
      }
      if (messageCode === 'show_problem_info' || messageCode === 'show_advice_note') {
        // 查看问题件详情
        uni.showModal({
          content: messageDesc,
          confirmText: '我知道了',
          showCancel: false,
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
            } else if (res.cancel) {
            }
          }
        })
        return
      }
      // 支持普通理赔
      if (claimMode === 0) {
        if (!workCode) {
          uni.showModal({
            content: messageDesc,
            confirmText: '发起普通理赔',
            cancelTetx: '取消',
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
              } else if (res.cancel) {
              }
            }
          })
        } else {
          uni.showModal({
            content: messageDesc,
            confirmText: '查看详情',
            cancelTetx: '取消',
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
              } else if (res.cancel) {
              }
            }
          })
        }
        return
      }
      // 不支持理赔
      if (claimMode === 2) {
        // ZToast.show(messageDesc)
      }
    },
    // 物品信息查询
    async queryGoodsInfo() {
      const { status, result } = await fetchGoodsNameAndMoneyApi({
        billCode: this.refundObj.billCode
      })
      if ((status, result)) {
        this.refundObj.goodsInfo = `实收金额${result?.paymentMoney}元、内物品名“${result?.name}”`
      }
    },
    // 极速理赔上线金额
    async queryFastClaimQuota() {
      try {
        const { status, result } = await getFastClaimQuotaApi({})
        if ((status, result)) {
          this.maxRefund = result || '200'
        }
      } catch (err) {}
    },
    // 极速理赔收款账户
    async queryCollectionAccount() {
      try {
        const { status, result } = await checkCollectionAccountApi({})
        if (status && result) {
          this.collectionAccount = result
        }
      } catch (error) {}
    }
  }
}
</script>
<style lang="scss">
.quickwrap {
  padding-bottom: 196rpx;
  .name-box {
    width: auto !important;
    flex: 1;
    .ibox-cont {
      width: 100% !important;
    }
  }
}
</style>
<style lang="scss" scoped>
.quickwrap {
  width: 100%;
  .quickhead {
    width: 100%;
  }
  .quickbody {
    width: 100%;
    padding: 0 24rpx;
    margin-top: 20rpx;
    box-sizing: border-box;
  }
  .quickaction {
    width: 100%;
    background: #ffffff;
    border-radius: 9rpx;
    padding: 32rpx 24rpx;
    box-sizing: border-box;
    .quicktitle {
      width: 100%;
      text-align: center;
      font-size: 28rpx;
      line-height: 42rpx;
      color: #5c626c;
    }
    .quickcontent {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      margin-top: 24rpx;
      .quickone {
        position: relative;
        width: 23%;
        text-align: center;
        &.moreaction {
          .quickonename,
          .quickonetext {
            color: #c2c4c8;
          }
        }
        &::after {
          content: '';
          position: absolute;
          right: 0;
          top: 50%;
          margin-top: -15rpx;
          width: 3rpx;
          height: 30rpx;
          background: #ebeced;
        }
        &:nth-child(3) {
          width: 30%;
        }
        &:nth-last-child(1) {
          &::after {
            height: 0;
          }
        }
        .quickonename {
          width: 100%;
          font-size: 28rpx;
          font-weight: bold;
          line-height: 32px;
          color: #1f2835;
        }
        .quickonetext {
          font-size: 20rpx;
          line-height: 32rpx;
          margin-top: 12rpx;
          color: #1f2835;
        }
      }
    }
  }
  .formwrap {
    width: 100%;
    background: #ffffff;
    margin-top: 20rpx;
    padding: 0 24rpx;
    border-radius: 9rpx;
    box-sizing: border-box;
    .account {
      display: flex;
      align-items: flex-start;
      position: relative;
      .accountname {
        padding: 34rpx 0;
        height: 42rpx;
        line-height: 42rpx;
        width: 176rpx;
        font-size: 28rpx;
        color: #5c626c;
        margin-right: 10rpx;
      }
      .accounttext {
        width: auto;
        flex: 1;
        padding: 34rpx 0;
        max-height: 198rpx;
        font-size: 28rpx;
        line-height: 42rpx;
        font-weight: normal;
        color: #1f2835;
        box-sizing: border-box;
        .accountUser {
          width: 100%;
          .accountinner {
            width: 100%;
            display: flex;
            align-items: center;
            image {
              width: 38rpx;
              height: 38rpx;
              margin-right: 10rpx;
            }
            text {
              font-size: 28rpx;
              color: #1f2835;
            }
          }
          .accontalert {
            width: 100%;
            font-size: 24rpx;
            line-height: 32rpx;
            color: #c2c4c8;
            margin-top: 5rpx;
          }
        }
        .noAccount {
          width: 100%;
          font-size: 28rpx;
          color: #c2c4c8;
        }
      }
    }
  }
  .noOptions {
    width: 100%;
    font-size: 24rpx;
    line-height: 32rpx;
    color: #ff9900;
    margin-top: 20rpx;
    text {
      color: #006aff;
      margin-left: 4rpx;
    }
  }
}
</style>
