<template>
  <view class="quickformwrap">
    <zto-name-input
      v-model.trim="refundObj.refundMoney"
      :required="true"
      lableWidth="200rpx"
      :isFocusName="focusObj.isFocusRefundMoney"
      title="期望理赔金额"
      :placeholdStr="'请填写期望理赔金额'"
      :errName="errMsgObj.errRefundMoney"
      @tapInputName="tapInputFoucs('isFocusRefundMoney')"
      @clearName="clearInput('refundMoney')"
      @blur="onBlurreFundMoney"
    ></zto-name-input>
    <zto-name-input
      v-model.trim="refundObj.goodsInfo"
      :required="true"
      :isFocusName="focusObj.isFocusGoodsInfo"
      title="快件内物品"
      :placeholdStr="'请输入件内物品'"
      :errName="errMsgObj.errGoodsInfo"
      @tapInputName="tapInputFoucs('isFocusGoodsInfo')"
      @clearName="clearInput('goodsInfo')"
      @blur="onBlurGoods"
    ></zto-name-input>
    <zto-name-input
      v-model.trim="refundObj.phone"
      :required="true"
      :isFocusName="focusObj.isFocusPhone"
      title="联系人电话"
      :placeholdStr="'请输入联系人电话'"
      :errName="errMsgObj.errPhone"
      @tapInputName="tapInputFoucs('isFocusPhone')"
      @clearName="clearInput('phone')"
      @blur="onBlurPhone"
    ></zto-name-input>
    <view class="checkitemtext">
      <view class="checktitler">详细描述<text>（非必填）</text></view>
      <view class="checkinput">
        <textarea
          v-model="refundObj.description"
          type="text"
          placeholder="请输入详细描述"
          placeholder-class="placeHolderclass"
          maxlength="500"
        />
      </view>
    </view>
  </view>
</template>

<script>
import { isMobileOrTelS } from '@/utils/util'

export default {
  data() {
    return {
      refundObj: {
        refundMoney: '',
        goodsInfo: '',
        phone: '',
        description: ''
      },
      focusObj: {
        isFocusRefundMoney: false,
        isFocusGoodsInfo: false,
        isFocusPhone: false
      },
      errMsgObj: {
        errRefundMoney: null,
        errGoodsInfo: null,
        errPhone: null
      }
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {},
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  onUnload() {},
  methods: {
    onBlurreFundMoney() {
      this.validaterefundMoney()
    },
    onBlurGoods() {
      this.validateGoodsInfo()
    },
    onBlurPhone() {
      this.validatePhone()
    },
    tapInputFoucs(key) {
      this.$set(this.focusObj, key, true)
    },
    clearInput(key) {
      this.$set(this.refundObj, key, null)
    },
    validateGoodsInfo() {
      const { goodsInfo } = this.refundObj
      if (!goodsInfo) {
        this.$set(this.errMsgObj, 'errGoodsInfo', '请输入件内物品')
      }
    },
    validaterefundMoney() {
      const { refundMoney } = this.refundObj
      if (!refundMoney) {
        this.$set(this.errMsgObj, 'errRefundMoney', '请填写期望理赔金额')
      }
    },
    validatePhone() {
      const { phone } = this.refundObj
      let errTel
      if (!phone) {
        errTel = '请输入手机号'
        this.$set(this.errMsgObj, 'errPhone', errTel)
        return
      }
      if (!isMobileOrTelS(phone)) {
        errTel = '手机号格式有误'
        this.$set(this.errMsgObj, 'errPhone', errTel)
        return
      }
      this.$set(this.errMsgObj, 'errPhone', null)
    }
  }
}
</script>
<style lang="scss">
.quickformwrap {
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
.quickformwrap {
  width: 100%;
  .checkitemtext {
    padding-top: 32rpx;
    .checktitler {
      width: 100%;
      font-size: 28rpx;
      line-height: 38rpx;
      color: #232b3a;
      margin-bottom: 16rpx;
      text {
        color: #8b93a4;
      }
    }
    .checkinput {
      width: 100%;
      textarea {
        width: 100%;
        height: 160rpx;
        padding: 0;
        font-size: 28rpx;
      }
    }
  }
}
</style>
