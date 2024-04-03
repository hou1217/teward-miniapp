<template>
  <view class="checkwrapcontent">
    <view v-if="returnTypeList.length > 0" class="typewraps">
      <view class="typetitle">
        <view class="typeinline"></view>
        <text>退回类型</text>
      </view>
      <view class="typelist">
        <text
          v-for="item in returnTypeList"
          :key="item.id"
          :class="curReturnType === item.enumKey ? 'typeactive' : ''"
          @click="onChangeReturnType(item)"
          >{{ item.enumValue }}</text
        >
      </view>
    </view>
    <view class="checkwrap">
      <view class="typewraps">
        <view class="checkform">
          <view class="checkitem">
            <view class="checklabel">运单号</view>
            <view class="checkinput">
              <input
                v-model="subForm.billCode"
                type="text"
                placeholder="请输入运单号(仅支持单个运单号）"
                placeholder-class="placeHolderclass"
                :focus="isDamagedAndLostFocus"
                maxlength="25"
                @focus="damagedAndLostFocus"
                @blur="onChangeBill"
              />
            </view>
          </view>
          <view class="checkitem jusbetten">
            <view class="checklabelqiwang">期望理赔金额</view>
            <view class="checkinput">
              <input
                v-model="subForm.claimAmount"
                type="text"
                placeholder="请输入金额"
                maxlength="20"
                placeholder-class="placeHolderclass"
                @input="claimAmountChange"
              />
              <text>元</text>
            </view>
          </view>
          <!--          <view class="checkitem">-->
          <!--            <view class="checklabel">发起人电话</view>-->
          <!--            <view class="checkinput">-->
          <!--              <input-->
          <!--                v-model="subForm.linkManPhone"-->
          <!--                type="text"-->
          <!--                placeholder="请输入发起人电话"-->
          <!--                maxlength="20"-->
          <!--                placeholder-class="placeHolderclass"-->
          <!--                @input="linkManPhoneChange"-->
          <!--              />-->
          <!--            </view>-->
          <!--          </view>-->
          <view class="checkitemtext">
            <view class="checktitler">问题描述<text>（非必填）</text></view>
            <view class="checkinput">
              <textarea
                v-model="subForm.description"
                type="text"
                placeholder="请输入问题描述"
                placeholder-class="placeHolderclass"
                maxlength="500"
                @input="descriptionChange"
              />
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { claimChildren } from '../orderTypeMap'
import { fetchGoodsNameAndMoneyApi } from '@/utils/afterSaleApi'

export default {
  name: 'damagedAndLost',
  props: {
    curType: {
      type: String,
      default: ''
    },
    returnTypeList: {
      type: Array,
      default: () => []
    },
    commonData: {
      type: Object,
      default: () => {}
    },
    isDamagedAndLostFocus: {
      type: Boolean,
      default: false
    },
    grayForFastClaimValid: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      claimChildren,
      subForm: {
        billCode: undefined,
        claimAmount: '',
        description: undefined
      },
      curReturnType: undefined
    }
  },
  watch: {
    curType: {
      handler(val) {
        this.curReturnType = val
      },
      immediate: true
    },
    commonData: {
      handler(val) {
        if (val) {
          for (const key in val) {
            this.subForm[key] = val[key]
          }
        }
      },
      immediate: true
    }
  },
  methods: {
    // 选择售后回退类型
    onChangeReturnType(item) {
      const { enumKey } = item
      this.curReturnType = enumKey
      if (this.grayForFastClaimValid) {
        this.onChangeBill()
      }
    },
    onChangeBill() {
      if (!this.subForm?.billCode) {
        return
      }
      const { billCode } = this.subForm
      this.$emit('billCodeChange', { billCode })
      // this.claimChange()
      this.billCodeChange(billCode)
    },
    damagedAndLostFocus() {
      this.$emit('damagedAndLostFocus')
    },
    init() {
      this.subForm = {
        billCode: undefined,
        claimAmount: '',
        description: undefined
      }
    },
    async claimChange() {
      const { status, result, message } = await fetchGoodsNameAndMoneyApi({
        billCode: this.subForm.billCode
      })
      if (status) {
        this.subForm.claimAmount = result?.paymentMoney
      } else {
        uni.showToast({
          title: message,
          icon: 'none'
        })
      }
    },
    billCodeChange(billCode) {
      this.$emit('upDateCommonData', { billCode })
    },
    descriptionChange(e) {
      this.$emit('upDateCommonData', { description: e.detail.value })
    },
    claimAmountChange(e) {
      const claimAmount = e.detail.value
      // 数字校验
      const isNum = /^\d+(\.\d+)?$/
      if (!isNum.test(claimAmount)) {
        uni.showToast({
          title: '请输入数字',
          icon: 'none'
        })
        return
      }
      if (Number(claimAmount) > 500000 || Number(claimAmount) <= 0) {
        uni.showToast({
          title: '期望理赔金额必须0~500000元范围内',
          icon: 'none'
        })
        return
      }
      // 小数数值支持小数点后2位
      const reg = /^\d+\.\d{0,2}$/
      if (claimAmount.indexOf('.') !== -1) {
        if (!reg.test(claimAmount)) {
          uni.showToast({
            title: '支持小数点后2位',
            icon: 'none'
          })
          return
        }
      }
      this.$emit('upDateCommonData', { claimAmount: e.detail.value })
    }
  }
}
</script>

<style lang="scss" scoped>
.checkwrapcontent {
  .typetitle {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    .typeinline {
      width: 8rpx;
      height: 32rpx;
      background: #006aff;
      margin-right: 20rpx;
    }
    text {
      font-size: 28rpx;
      line-height: 40rpx;
      color: #232b3a;
      font-weight: bold;
    }
  }
  .typelist {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    margin-top: 24rpx;
    text {
      display: inline-block;
      width: auto;
      min-width: 180rpx;
      padding: 0 20rpx;
      line-height: 64rpx;
      height: 64rpx;
      border-radius: 32rpx;
      text-align: center;
      background: #f2f3f5;
      font-size: 26rpx;
      color: #232b3a;
      margin-bottom: 28rpx;
      margin-left: 28rpx;
      box-sizing: border-box;
      &:nth-child(3n) {
        margin-right: 0;
      }
      &:nth-last-child(1) {
        margin-bottom: 0;
      }
      &:nth-last-child(2) {
        margin-bottom: 0;
      }
      &:nth-last-child(3) {
        margin-bottom: 0;
      }
    }
    .typeactive {
      background: #e6f0ff;
      color: #006aff;
    }
  }
}
.checkwrap {
  width: 100%;
  .typewraps {
    width: 100%;
    border-radius: 24rpx;
    background: #ffffff;
    padding: 0 28rpx 24rpx;
    margin-bottom: 20rpx;
    box-sizing: border-box;

    .checkadress {
      width: 100%;
      height: 238rpx;
      background: #f2f3f5;
      border-radius: 20rpx;
      padding: 24rpx;
      box-sizing: border-box;
      textarea {
        width: 100%;
        height: 126rpx;
        padding: 0;
      }
      .adressplaceholder {
        font-size: 28rpx;
        font-weight: normal;
        line-height: 42rpx;
        color: #8b93a4;
      }
      .checkbtn {
        width: 100%;
        text-align: right;
        margin-top: 2rpx;
        text {
          display: inline-block;
          width: 140rpx;
          height: 54rpx;
          line-height: 54rpx;
          border-radius: 27rpx;
          background: #006aff;
          color: #ffffff;
          font-size: 28rpx;
          text-align: center;
        }
      }
    }
    .checkform {
      width: 100%;
      .checkitem {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        height: 112rpx;
        border-bottom: 1rpx solid #e6e6e6;
        .checklabel {
          width: 192rpx;
          font-size: 28rpx;
          line-height: 48rpx;
          color: #232b3a;
        }
        .checklabelqiwang {
          width: 192rpx;
          font-size: 28rpx;
          text {
            color: #8b93a4;
          }
        }
        .checkinput {
          width: auto;
          height: 48rpx;
          flex: 1 auto;
          input {
            display: inline-block;
            width: 100%;
            height: 48rpx;
            font-size: 28rpx;
            color: #232b3a;
            border: 0;
            outline: 0;
            padding: 0;
          }
          .moneyplacehonlder {
            text-align: right;
          }
        }
      }
      .jusbetten {
        // display: flex;
        // justify-content: space-between;
        // align-items: center;
        .checkinput {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          input {
            width: 160rpx;
            margin-right: 12rpx;
            padding-right: 20rpx;
          }
          text {
            font-size: 28rpx;
          }
        }
      }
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
          }
        }
      }
    }
  }
}
</style>
