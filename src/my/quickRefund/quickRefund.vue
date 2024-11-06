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
            <view class="quickonename">
              <text v-if="maxRefund">≤{{ maxRefund }}元</text>
              <text v-else>-元</text>
            </view>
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
          :placeholdStr="'请输入运单号'"
          :errName="errMsgObj.errBillCode"
          :isShowClose="false"
          :disabled="!isFastRefund"
          @tapInputName="tapInputFoucs('isFocusBillCode')"
          @clearName="clearInput('billCode')"
          @blur="onBlurBillCode"
        ></zto-name-input>
        <quick-form
          v-if="isFastRefund"
          ref="quickForm"
          :refundObj="refundObj"
          :errMsgObj="errMsgObj"
          :showAccount="showAccount"
          :collectionAccount="collectionAccount"
        ></quick-form>
        <normal-form v-else ref="normalForm" :refundObj="refundObj" :errMsgObj.sync="errMsgObj"></normal-form>
      </view>
      <template v-if="isAlertSite">
        <view v-if="siteInfos && siteInfos.contactNumber" class="noOptions"
          >网点未做支付宝打款配置，可能无法赔付到该账户，请催促网点配置 <text @click="onCallPhone">联系网点</text></view
        >
        <view v-else class="noOptions">网点未配置打款支付宝，无法保证赔付到该账户</view>
      </template>
    </view>
    <view class="submit">
      <zto-submit-btn
        v-if="isFastRefund"
        :disabled="false"
        btnText="提交"
        @submitBtn="onSubmitQuickRefund"
      ></zto-submit-btn>
      <zto-submit-btn v-else :disabled="false" btnText="发起普通理赔" @submitBtn="onSubmitNorRefund"></zto-submit-btn>
    </view>
    <zto-dialog
      ref="threeBtn"
      :content="billInfos.fastClaimMessage.messageDesc"
      :btnList="btnList"
      :isShowTitle="false"
      @handleViewDetail="handleViewDetail"
      @handleDealWidth="handleDealWidth"
      @handleCancel="handleCancel"
    ></zto-dialog>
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
  checkCollectionAccountApi,
  urgentWorkOrderApi,
  siteSiteInfoApi
} from '@/api/quickRefund/quickRefund'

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
      maxRefund: null,
      collectionAccount: {},
      isFastRefund: true, // 是否是极速
      btnList: [
        { text: '催处理', event: 'handleDealWidth' },
        { text: '查看详情', event: 'handleViewDetail' },
        { text: '取消', event: 'handleCancel' }
      ],
      siteInfos: {},
      bindSheet: null
    }
  },
  computed: {
    isAlertSite() {
      if (this.billInfos?.fastClaimMessage) {
        const { messageCode } = this.billInfos?.fastClaimMessage
        if (messageCode && ['need_set_collection_account', 'crm_site_unauthorized'].includes(messageCode)) {
          return true
        }
      }
      return false
    },
    showAccount() {
      if (this.billInfos?.fastClaimMessage) {
        const { messageCode } = this.billInfos?.fastClaimMessage
        if (
          messageCode &&
          [
            'need_set_collection_account',
            'crm_site_unauthorized',
            'sign_set_collection_account',
            'sign_set_collection_account'
          ].includes(messageCode)
        ) {
          return true
        }
      }
      return false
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
    initForm() {
      this.refundObj = {
        billCode: '',
        goodsInfo: ''
      }
      this.errMsgObj = {
        errBillCode: null,
        errGoodsInfo: null,
        errPhone: null,
        errRefundMoney: null
      }
      this.billInfos = {}
      this.bindSheet = null
    },
    onBlurBillCode() {
      this.$set(this.errMsgObj, 'errBillCode', '')
      const validBillCode = this.validBillCode()
      if (validBillCode) {
        this.checkBillCode()
        this.queryGoodsInfo()
      }
    },
    // 校验运单号
    async checkBillCode() {
      const params = {
        billCode: this.refundObj.billCode,
        orderType: 'claim_loss',
        applyType: '1'
      }
      this.billInfos = {}
      this.siteInfos = {}
      this.bindSheet = null
      uni.showLoading()
      try {
        const { status, result, message, statusCode } = await checkMerchantBillCodeWithBillInfoApi(params)
        if (status) {
          this.billInfos = result

          const { messageCode } = result?.fastClaimMessage
          if (messageCode && ['need_set_collection_account', 'crm_site_unauthorized'].includes(messageCode)) {
            // 网点未做支付宝打款配置，可能无法赔付到该账户，请催促网点配置
            this.querySiteSiteInfo()
          }
        } else if (statusCode === 502) {
          this.showBindSheet({ statusCode, elecId: result.elecId, message })
          this.bindSheet = { statusCode, elecId: result.elecId, message }
        } else if (statusCode === 5022) {
          this.showBindSheet({ statusCode, elecId: result.elecId, message })
          this.bindSheet = { statusCode, elecId: result.elecId, message }
        } else {
          this.$set(this.errMsgObj, 'errBillCode', message)
        }
      } catch (error) {}
      uni.hideLoading()
      this.$set(this.focusObj, 'isFocusBillCode', false)
    },
    showBindSheet(error) {
      const that = this
      if (error.statusCode === 502) {
        uni.showModal({
          title: '当前运单对应的电子面单号暂未绑定，请绑定后重试',
          cancelText: '取消',
          confirmText: '去绑单',
          success: res => {
            if (res.confirm) {
              uni.navigateTo({
                url: `/pagesPackage/center/page/eFace/eFace?companyId=${error?.elecId}`
              })
            } else {
              console.log('用户取消了绑单')
            }
            that.initForm()
          }
        })
      } else if (error.statusCode === 5022) {
        uni.showModal({
          title: error.message,
          cancelText: '取消',
          confirmText: '去申请',
          success: res => {
            if (res.confirm) {
              uni.navigateTo({
                url: `/pagesPackage/staffList/staffList?fromPage=BATCH_SALE`
              })
            } else {
              console.log('用户取消了申请')
            }
            that.initForm()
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
    handleViewDetail() {
      this.goDetail()
    },
    handleCancel() {
      console.log('取消了')
    },
    handleDealWidth() {
      this.handleCallDealWith()
    },
    validBillCode() {
      if (!this.refundObj.billCode) {
        this.$set(this.errMsgObj, 'errBillCode', '请输入运单号')
        return false
      }
      return true
    },
    // 极速理赔创建工单
    async onSubmitQuickRefund() {
      if (this.bindSheet) {
        // 没有绑单提示
        this.showBindSheet(this.bindSheet)
        return
      }
      const validBillCode = this.validBillCode()
      if (!validBillCode) return
      const isClaim = this.alertForFastClaim()
      if (!isClaim) return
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
          this.initForm()
          setTimeout(() => {
            uni.navigateTo({
              url: `/my/afterSalesList/index`
            })
          }, 300)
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
      if (this.bindSheet) {
        // 没有绑单提示
        this.showBindSheet(this.bindSheet)
        return
      }
      const norForm = this.$refs.normalForm
      const norFormParam = norForm.refundObj
      console.log('norFormParam', norFormParam)
      const validBillCode = this.validBillCode()
      const validateRes = norForm.validate()
      console.log('校验', validateRes)
      let mediaResourceList = []
      if (norFormParam.imageArray && norFormParam.imageArray.length > 0) {
        mediaResourceList = norFormParam.imageArray.map(ele => ele.name)
      }
      const description = `此件发现【丢失】，实际损失${norFormParam.refundMoney}元，快件内物品${norFormParam.goodsInfo},麻烦尽快核实。${norFormParam.description}`
      if (validBillCode && validateRes) {
        try {
          const { status, message } = await createWorkOrderApi({
            mediaResourceList,
            itemName: norFormParam.goodsInfo,
            claimAmount: norFormParam.refundMoney,
            description,
            linkManPhone: norFormParam.phone,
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
          } else {
            uni.showToast({
              title: message,
              icon: 'none'
            })
          }
        } catch (error) {}
      }
    },
    alertForFastClaim() {
      this.isFastRefund = true
      if (Object.keys(this.billInfos).length <= 0) return false
      const { claimMode, fastClaimMessage } = this.billInfos
      if (!fastClaimMessage) return false
      const { messageCode, messageDesc, workCode } = fastClaimMessage
      if (!messageCode) return false
      const that = this
      if (messageCode === 'online_shop_authorization' || messageCode === 'has_reply_problem_can_see') {
        wx.showModal({
          content: messageDesc,
          confirmText: '普通理赔',
          cancelText: '取消',
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
              that.isFastRefund = false
            } else {
              that.initForm()
            }
          }
        })
        return false
      }

      if (['ing_has_crm_and_has_account', 'ing_not_crm_and_has_account', 'show_work_order'].includes(messageCode)) {
        // 设置收款账户
        uni.showModal({
          content: messageDesc,
          confirmText: '查看详情',
          cancelText: '我知道了',
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
              that.goDetail()
            }
            that.initForm()
          }
        })
        return false
      }

      if (messageCode === 'urgent_work_order') {
        // 线上店铺授权和催处理
        that.$refs.threeBtn.open()
        return false
      }
      if (
        messageCode === 'verify_with_site' ||
        messageCode === 'has_crm_and_has_account' ||
        messageCode === 'set_collection_account'
      ) {
        // 查看工单详情
        uni.showModal({
          content: messageDesc,
          confirmText: '查看详情',
          cancelText: '取消',
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
              that.goDetail()
            }
            that.initForm()
          }
        })
        return false
      }

      if (messageCode === 'show_signed_record') {
        // 查看签收依据
        uni.showModal({
          content: messageDesc,
          confirmText: '签收依据',
          cancelText: '我知道了',
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
              that.goSign()
            } else {
              that.$set(this.refundObj, 'billCode', '')
              that.$set(this.errMsgObj, 'errBillCode', null)
            }
          }
        })
        return false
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
              that.$set(this.refundObj, 'billCode', '')
              that.$set(this.errMsgObj, 'errBillCode', null)
            }
          }
        })
        return false
      }

      // 支持普通理赔
      if (Number(claimMode) === 0) {
        if (!workCode) {
          uni.showModal({
            title: '提示',
            content: messageDesc,
            confirmText: '普通理赔',
            cancelText: '取消',
            confirmColor: '#0659EE',
            success: res => {
              if (res.confirm) {
                that.isFastRefund = false
              } else {
                that.initForm()
              }
            }
          })
        } else {
          uni.showModal({
            content: messageDesc,
            confirmText: '查看详情',
            cancelText: '取消',
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
                that.goDetail()
              }
              that.initForm()
            }
          })
        }
        return false
      }
      // 不支持理赔
      if (Number(claimMode) === 2) {
        this.$set(this.errMsgObj, 'errBillCode', messageDesc)
        return false
      }
      return true
    },
    // 查看订单详情
    goDetail() {
      const { workCode, billCode } = this.billInfos.fastClaimMessage
      uni.navigateTo({
        url: `/my/afterSalesDetail/index?billCode=${billCode}&workCode=${workCode}`
      })
    },
    // 查看签收依据
    goSign() {
      const { pictureList, audioList, videoList } = this.billInfos.fastClaimMessage
      const mediaObj = JSON.stringify({ pictureList, audioList, videoList })
      uni.navigateTo({
        url: `/my/quickRefund/signSheet?mediaObj=${mediaObj}`
      })
    },
    // 催处理
    async handleCallDealWith() {
      try {
        const { workCode, billCode, incidentId } = this.billInfos.fastClaimMessage
        const { status, message } = await urgentWorkOrderApi({ workCode, billCode, incidentId })
        if (status) {
          uni.showToast({
            title: '催处理成功',
            icon: 'none'
          })
        } else {
          uni.showToast(message)
        }
        this.initForm()
      } catch (error) {}
    },
    // 物品信息查询
    async queryGoodsInfo() {
      const { status, result } = await fetchGoodsNameAndMoneyApi({
        billCode: this.refundObj.billCode
      })
      if ((status, result)) {
        if (result?.sellerRecAmount) {
          this.refundObj.goodsInfo = `实收金额${result?.sellerRecAmount}元、内物品名“${result?.name}”`
        } else if (result?.paymentMoney) {
          this.refundObj.goodsInfo = `实付金额${result?.paymentMoney}元、内物品名“${result?.name}”`
        }
      } else {
        this.refundObj.goodsInfo = ''
      }
    },
    // 极速理赔上线金额
    async queryFastClaimQuota() {
      try {
        const { status, result } = await getFastClaimQuotaApi({})
        if ((status, result)) {
          this.maxRefund = result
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
    },
    // 拨打电话
    onCallPhone() {
      if (this.siteInfos?.contactNumber) {
        uni.makePhoneCall({ phoneNumber: this.siteInfos.contactNumber })
      } else {
        uni.showToast({
          title: '暂无网点联系电话',
          icon: 'none'
        })
      }
    },
    async querySiteSiteInfo() {
      this.siteInfos = {}
      try {
        const { assignSiteCode } = this.billInfos
        const { status, result } = await siteSiteInfoApi({ siteCode: assignSiteCode })
        if (status) {
          this.siteInfos = result
        } else {
          this.siteInfos = {}
        }
      } catch (error) {
        this.siteInfos = {}
      }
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
      max-height: 500rpx !important;
    }
  }
  .err-message {
    width: 100%;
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
