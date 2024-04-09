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
          <view v-if="returnChildren.return_to_sender.enumKey === curReturnType && subForm.sendMan" class="checkitem">
            <view class="checklabel">寄件人</view>
            <view class="checkinput">
              <view class="placeHolderclass">{{ subForm.sendMan }}</view>
            </view>
          </view>
          <view
            v-if="returnChildren.return_to_net_code.enumKey === curReturnType && subForm.siteName"
            class="checkitem"
          >
            <view class="checklabel">寄件网点</view>
            <view class="checkinput">
              <view class="placeHolderclass">{{ subForm.siteName }}</view>
            </view>
          </view>
          <view class="checkitem">
            <view class="checklabel">运单号</view>
            <view class="checkinput">
              <input
                v-model="subForm.billCode"
                type="text"
                maxlength="25"
                placeholder="请输入运单号(仅支持单个运单号）"
                placeholder-class="placeHolderclass"
                @blur="onChangeBill"
              />
            </view>
          </view>
          <!--          <view class="checkitem">-->
          <!--            <view class="checklabel">发起人电话</view>-->
          <!--            <view class="checkinput">-->
          <!--              <input-->
          <!--                v-model="subForm.linkManPhone"-->
          <!--                type="text"-->
          <!--                maxlength="20"-->
          <!--                placeholder="请输入发起人电话"-->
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
                maxlength="500"
                placeholder="请输入问题描述（500字以内）"
                placeholder-class="placeHolderclass"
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
import { getSiteInfoByBillCodesApi } from '@/utils/afterSaleApi'
import { returnChildren } from '../orderTypeMap'

export default {
  name: 'reback',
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
    }
  },
  data() {
    return {
      returnChildren,
      subForm: {
        billCode: undefined,
        siteName: undefined,
        sendMan: undefined,
        // linkManPhone: undefined,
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
      handler(val, older) {
        for (const key in val) {
          this.subForm[key] = val[key]
        }
        if (val?.billCode !== older?.billCode) {
          this.subForm.billCode = val.billCode
          this.onChangeBill()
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
      this.onChangeBill()
    },
    async onChangeBill() {
      if (!this.subForm?.billCode) {
        return
      }
      const { billCode } = this.subForm
      this.$emit('billCodeChange', { billCode })
      this.billCodeChange(billCode)
      try {
        const billCodes = this.subForm.billCode
        const orderType = this.curReturnType
        const { status, message, result } = await getSiteInfoByBillCodesApi({ billCodes, orderType })
        if (status) {
          console.log('result', result)
          if (result?.length > 0 && orderType === returnChildren.return_to_net_code.enumKey) {
            this.subForm.sendMan = undefined
            this.subForm.siteName = result[0].returnMessage
          } else if (result?.length > 0 && orderType === returnChildren.return_to_sender.enumKey) {
            this.subForm.siteName = undefined
            this.subForm.sendMan = result[0].returnMessage
          }
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (error) {}
    },
    init() {
      this.subForm = {
        billCode: undefined,
        siteName: undefined,
        sendMan: undefined,
        // linkManPhone: this.commonData.linkManPhone,
        description: undefined
      }
    },
    // linkManPhoneChange(e) {
    //   this.$emit('upDateCommonData', { linkManPhone: e.detail.value })
    // },
    descriptionChange(e) {
      this.$emit('upDateCommonData', { description: e.detail.value })
    },
    billCodeChange(billCode) {
      this.$emit('upDateCommonData', { billCode })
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
          width: 172rpx;
          font-size: 28rpx;
          line-height: 48rpx;
          color: #232b3a;
        }
        .checklabelqiwang {
          width: 332rpx;
          font-size: 28rpx;
          text {
            color: #8b93a4;
          }
        }
        .checkinput {
          width: auto;
          max-width: 482rpx;
          height: 38rpx;
          flex: 1 auto;
          input {
            display: inline-block;
            width: 100%;
            height: 48rpx;
            line-height: 48rpx;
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
        display: flex;
        justify-content: space-between;
        align-items: center;
        .checkinput {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          input {
            width: 160rpx;
            margin-right: 12rpx;
            text-align: right;
            padding-right: 20rpx;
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
          padding: 0;
          margin: 0;
          textarea {
            width: 100%;
            height: 160rpx;
            padding: 0;
            margin: 0;
          }
        }
      }
    }
  }
}
</style>
