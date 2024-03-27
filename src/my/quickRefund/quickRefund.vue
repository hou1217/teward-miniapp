<template>
  <view class="quickwrap">
    <view class="quickhead">
      <uni-notice-bar
        show-icon
        scrollable
        color="#006AFF"
        backgroundColor="#E6F0FF"
        text="uni-app 版正式发布，开发一次，同时发布iOS、Android、H5、微信小程序、支付宝小程序、百度小程序、头条小程序等7大平台。"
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
            <view class="quickonename">≤200</view>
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
        <zto-name-input
          ref="ztoNameInput"
          v-model.trim="refundObj.goodsInfo"
          :isFocusName="focusObj.isFocusGoodsInfo"
          :title="'商品信息'"
          :placeholdStr="'填写运单号根据店铺授权自动带出'"
          :errName="errMsgObj.errGoodsInfo"
        ></zto-name-input>
        <view class="account">
          <view class="accountname">收款账户</view>
          <view class="accounttext">
            <view v-if="false" class="accountUser">
              <view class="accountinner">
                <image
                  src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
                  class="help-image"
                />
                <text>吕晓路（支付宝）</text>
              </view>
              <view class="accontalert">若需要修改，请到快递管家电脑端调整</view>
            </view>
            <view v-else class="noAccount">暂未配置，请到快递管家电脑端设置</view>
          </view>
        </view>
      </view>
      <view class="noOptions">网点未做支付宝打款配置，可能无法赔付到该账户，请催促网点配置 <text>联系网点</text></view>
    </view>
  </view>
</template>

<script>
export default {
  components: {},
  data() {
    return {
      refundObj: {
        billCode: '',
        goodsInfo: ''
      },
      errMsgObj: {
        errBillCode: '',
        errGoodsInfo: ''
      },
      focusObj: {
        isFocusBillCode: false,
        isFocusGoodsInfo: false
      }
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.options = options
  },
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
    onBlurBillCode() {},
    tapInputFoucs(key) {
      this.$set(this.focusObj, key, true)
    },
    clearInput(key) {
      this.$set(this.refundObj, key, null)
    }
  }
}
</script>
<style lang="scss">
.quickwrap {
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
