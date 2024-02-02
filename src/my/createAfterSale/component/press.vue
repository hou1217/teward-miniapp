<template>
  <view class="checkwrap">
    <view class="typewraps">
      <view class="checkform">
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
        <view class="checkitem">
          <view class="checklabel">发起人电话</view>
          <view class="checkinput">
            <input
              v-model="subForm.linkManPhone"
              type="text"
              placeholder="请输入发起人电话"
              maxlength="20"
              placeholder-class="placeHolderclass"
              @input="linkManPhoneChange"
            />
          </view>
        </view>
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
</template>

<script>
export default {
  name: 'Press',
  props: {
    commonData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      subForm: {
        billCode: undefined,
        linkManPhone: undefined,
        description: undefined
      }
    }
  },
  watch: {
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
    onChangeBill() {
      if (!this.subForm?.billCode) {
        return
      }
      const { billCode, linkManPhone } = this.subForm
      this.$emit('billCodeChange', { billCode, linkManPhone })
      this.billCodeChange(billCode)
    },
    init() {
      this.subForm = {
        billCode: undefined,
        linkManPhone: this.commonData.linkManPhone,
        description: undefined
      }
    },
    billCodeChange(billCode) {
      this.$emit('upDateCommonData', { billCode })
    },
    linkManPhoneChange(e) {
      this.$emit('upDateCommonData', { linkManPhone: e.detail.value })
    },
    descriptionChange(e) {
      this.$emit('upDateCommonData', { description: e.detail.value })
    }
  }
}
</script>

<style lang="scss" scoped>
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
