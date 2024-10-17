<template>
  <view class="apply-face-sheet">
    <view class="classprocess">
      <view class="processline">
        <view class="step stepone activer">
          <view class="blueline allwidth"></view>
          <view class="stepimgInner">
            <image class="stepimg" src="https://fscdn.zto.com/fs41/M08/AE/34/CgRRbWPt04KAR2bDAAAJ5dexwfo411.png" />
          </view>
          <view class="steptext">提交信息</view>
        </view>
        <view class="step stepscond" :class="applyFaceDetail.customerCheckFlag === 2 ? 'activer' : ''">
          <view class="blueline" :class="applyFaceDetail.customerCheckFlag === 2 ? 'allwidth' : ''"></view>
          <view class="stepimgInner">
            <image
              v-if="applyFaceDetail.customerCheckFlag === 2"
              class="stepimg"
              src="https://fscdn.zto.com/fs41/M08/AE/34/CgRRbWPt04KAR2bDAAAJ5dexwfo411.png"
            />
            <image
              v-else
              class="stepimg"
              src="https://fscdn.zto.com/fs41/M05/01/7A/CgRReWPt04-AZuDvAAAIXCZtskQ384.png"
            />
          </view>
          <view class="steptext">网点审核</view>
        </view>
        <view class="step stepThird" :class="applyFaceDetail.customerCheckFlag === 2 ? 'activer' : ''">
          <view v-if="applyFaceDetail.customerCheckFlag === 2" class="stepimgInner">
            <image class="stepimg" src="https://fscdn.zto.com/fs41/M08/AE/34/CgRRbWPt04KAR2bDAAAJ5dexwfo411.png" />
          </view>
          <view v-else class="stepnum">3</view>
          <view class="steptext">审核通过</view>
        </view>
      </view>
    </view>

    <view class="applystate">
      <view class="stateimg">
        <image
          v-if="applyFaceDetail.customerCheckFlag === 1"
          src="https://fscdn.zto.com/fs41/M06/F6/60/CgRRbWPvJimADjRnAAAYDSY0v2c715.png"
        />
        <image
          v-else-if="applyFaceDetail.customerCheckFlag === 2"
          src="https://fscdn.zto.com/fs41/M06/4B/49/CgRReWPvJimAesbQAAAXiBRM-fc009.png"
        />
        <image v-else src="https://fscdn.zto.com/fs41/M0A/4B/49/CgRReWPvJimAd7J3AAAUdXrj-q8099.png" />
      </view>
      <view v-if="applyFaceDetail.customerCheckFlag === 2" class="statecontent">
        <view class="statetext">审核通过</view>
        <view class="statedec">已将面单自动绑定到当前账号</view>
      </view>
      <view v-else-if="applyFaceDetail.customerCheckFlag === 1" class="statecontent">
        <view class="statetext">审核失败</view>
        <view class="statedec">{{ applyFaceDetail.customerCheckReason }}</view>
      </view>
      <view v-else class="statecontent">
        <view class="statetext">信息已提交，网点审核中…</view>
        <view class="statedec"
          >网点审核预计24h，超出24h若未审核完,可拨打{{ applyFaceDetail.siteName }}网点电话{{
            applyFaceDetail.sitePhone || ''
          }}进行咨询</view
        >
      </view>
    </view>

    <view class="baseInfos">
      <view class="infotitle">基础信息</view>
      <view class="infoone">
        <view class="labels">组织类型：</view>
        <view class="contents">{{ applyFaceDetail.qualType === 10 ? '个人' : '企业/个体' }}</view>
      </view>
      <view class="infoone">
        <view class="labels">发件地址：</view>
        <view class="contents">{{ applyFaceDetail.linkAddress }}</view>
      </view>
      <view class="infoone">
        <view class="labels">合作网点：</view>
        <view class="contents">{{ applyFaceDetail.siteName }}</view>
      </view>
      <view class="infoone">
        <view class="labels">网点电话：</view>
        <view class="contents">{{ applyFaceDetail.sitePhone || '无' }}</view>
      </view>
      <view class="infoone autowidth">
        <view class="labels">联系人姓名：</view>
        <view class="contents">{{ applyFaceDetail.linkName || '无' }}</view>
      </view>
      <view class="infoone autowidth">
        <view class="labels">手机号：</view>
        <view class="contents">{{ applyFaceDetail.linkPhone || '无' }}</view>
      </view>
      <view class="infoone">
        <view class="labels">商品类型：</view>
        <view class="contents">{{ goodsTypeStr }}</view>
      </view>
    </view>

    <view class="baseInfos">
      <view v-if="applyFaceDetail.qualType === 20">
        <view class="infotitle">营业执照</view>
        <view class="cernuminfo">
          <view class="imgtitle">营业执照信息</view>
          <image class="cerimage" :src="detailInfos.businessLicense" mode="widthFix" />
        </view>
        <view class="infoone autowidth">
          <view class="labels">社会使用统一代码：</view>
          <view class="contents">{{ applyFaceDetail.creditCode }}</view>
        </view>
      </view>
      <view v-else>
        <view class="cernuminfo">
          <view class="imgtitle">身份证信息</view>
          <view class="idcardimg">
            <image :src="detailInfos.front" mode="widthFix" />
            <image :src="detailInfos.back" mode="widthFix" />
          </view>
        </view>
        <view class="infoone autowidth">
          <view class="labels">身份证姓名：</view>
          <view class="contents">{{ applyFaceDetail.certName }}</view>
        </view>
        <view class="infoone autowidth">
          <view class="labels">身份证号码：</view>
          <view class="contents">{{ applyFaceDetail.linkIdCardNumber }}</view>
        </view>
      </view>
    </view>

    <!-- 关注公众号插件 -->
    <view v-if="isUnFollowAccount" class="official-account-wrap">
      <official-account @goOfficial="goFocus" @closeTip="isShowAccount = false"></official-account>
    </view>
    <!-- 二维码弹窗 -->
    <van-popup
      :show="qrcodeVisible"
      custom-class="popup"
      position="center"
      @touchmove.prevent="touchmove"
      @close="closeQrcodeAuthPopup"
      @click-overlay="closeQrcodeAuthPopup"
    >
      <view class="qrcodePop">
        <view class="qrcodeClosePopup" @tap="closeQrcodeAuthPopup">
          <image
            style="width: 46rpx; height: 46rpx"
            src="https://fscdn.zto.com/fs41/M08/14/B0/CgRRbWTtSAqAKbu2AAAON9gJNGw082.png"
          ></image>
        </view>
        <view class="qrcode-area">
          <view class="qrcodeText">长按识别并关注<br />中通快递管家公众号</view>
          <image
            :show-menu-by-longpress="true"
            class="qrcode-image"
            src="https://fscdn.zto.com/fs8/M01/B0/FF/CgRfYWMbFpaABYzFAAK9ZfTI3mE696.png"
          ></image>
        </view>
      </view>
    </van-popup>
  </view>
</template>

<script>
import officialAccount from '../../components/official-accountsgray/official-accountsgray'
import vanPopup from '@/components/popup/index'
import { queryApplyFaceDetail } from '@/api/applyFaceSheet/applyFaceSheet.api.js'

const app = getApp()
export default {
  components: { officialAccount, vanPopup },
  data() {
    return {
      isShowAccount: true,
      qrcodeVisible: false,
      applyFaceDetail: undefined,
      goodsTypeStr: undefined,
      sheetId: undefined,
      detailInfos: undefined
    }
  },
  computed: {
    // 是否已关注公众号
    isUnFollowAccount() {
      let show = false
      // #ifdef MP-WEIXIN
      show = true && this.isShowAccount
      // #endif
      return show
    }
  },
  onLoad(options) {
    this.sheetId = options.sheetId
    this.queryApplyFaceDetailByid()
  },
  onShow() {},
  methods: {
    /**
     * 拦截页面滑动
     */
    touchmove() {},
    goFocus() {
      this.qrcodeVisible = true
    },
    closeQrcodeAuthPopup() {
      this.qrcodeVisible = false
    },
    async queryApplyFaceDetailByid() {
      const { status, result, message } = await queryApplyFaceDetail({ sheetId: this.sheetId })
      if (status) {
        this.detailInfos = result
        this.applyFaceDetail = result.offlineSheet
        this.goodsTypeStr = result.goodsType?.length > 0 ? result.goodsType.join(',') : '-'
      } else {
        uni.showToast({
          icon: 'none',
          title: message
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.apply-face-sheet {
  padding: 0 20rpx 110rpx;
  .classprocess {
    width: 100%;
    padding: 46rpx 16rpx 80rpx;
    box-sizing: border-box;
    overflow: hidden;
    .processline {
      position: relative;
      width: 626rpx;
      height: 4rpx;
      background: #dedede;
      margin: 0 auto;
      .step {
        position: absolute;
        top: -14rpx;
        background: #f3f3f3;
        width: 32rpx;
        height: 32rpx;
        &.activer {
          width: 40rpx;
          height: 40rpx;
          top: -18rpx;
          .steptext {
            color: #333333;
          }
        }
        .blueline {
          position: absolute;
          left: 40rpx;
          top: 18rpx;
          width: 132rpx;
          background: #0659ee;
          height: 4rpx;
          &.allwidth {
            width: 262rpx;
          }
        }
        .stepnum {
          width: 32rpx;
          height: 32rpx;
          font-size: 24rpx;
          color: #999999;
          line-height: 32rpx;
          text-align: center;
          background: #dedede;
          font-weight: lighter;
          border-radius: 16rpx;
        }
        .steptext {
          position: absolute;
          top: 42rpx;
          left: 50%;
          width: 160rpx;
          margin-left: -80rpx;
          color: #999999;
          font-size: 24rpx;
          text-align: center;
        }
        .stepimgInner {
          width: 40rpx;
          height: 40rpx;
          .stepimg {
            width: 40rpx;
            height: 40rpx;
          }
        }
      }
      .stepone {
        left: 0;
      }
      .stepscond {
        left: 50%;
        width: 40rpx;
        height: 40rpx;
        top: -18rpx;
        margin-left: -20rpx;
        .steptext {
          color: #333333;
        }
      }
      .stepThird {
        right: 0;
      }
    }
  }
  .applystate {
    width: 100%;
    display: flex;
    justify-content: flex-start;
    align-content: center;
    padding: 24rpx;
    background: #ffffff;
    border-radius: 24rpx;
    box-sizing: border-box;
    .stateimg {
      width: 52rpx;
      height: 68rpx;
      image {
        display: block;
        width: 100%;
        height: 100%;
      }
    }
    .statecontent {
      width: calc(100% - 72rpx);
      padding-left: 20rpx;
      box-sizing: border-box;
      .statetext {
        line-height: 36rpx;
        font-size: 30rpx;
        color: #333333;
        font-weight: bold;
      }
      .statedec {
        width: 100%;
        font-size: 24rpx;
        line-height: 33rpx;
        color: #999999;
        margin-top: 4rpx;
      }
    }
  }
  .baseInfos {
    width: 100%;
    background: #ffffff;
    border-radius: 24rpx;
    padding: 24rpx;
    box-sizing: border-box;
    margin-block: 20rpx;
    .infotitle {
      font-weight: bold;
      color: #333333;
      line-height: 42rpx;
      font-size: 30rpx;
    }
    .infoone {
      display: flex;
      justify-content: flex-start;
      align-items: flex-start;
      width: 100%;
      font-size: 28rpx;
      color: #666666;
      .labels {
        display: inline-block;
        width: 150rpx;
        line-height: 52rpx;
      }
      .contents {
        width: 550rpx;
        line-height: 52rpx;
      }
      &.autowidth {
        .labels,
        .contents {
          display: inline-block;
          width: auto;
        }
      }
    }
    .cernuminfo {
      margin-bottom: 20rpx;
      .imgtitle {
        width: 100%;
        margin: 16rpx 0;
        font-size: 28rpx;
        color: #666666;
        line-height: 52rpx;
      }
      .cerimage {
        display: block;
        width: 496rpx;
        height: 350rpx;
        margin-top: 3rpx;
      }
      .idcardimg {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        image {
          display: block;
          width: 316rpx;
          height: 200rpx;
        }
      }
    }
  }
  .qrcodePop {
    position: relative;
    padding-top: 60rpx;
    padding-left: 30rpx;
    padding-right: 30rpx;
    border-radius: 20rpx;
    text-align: center;

    .qrcode-area {
      padding: 50rpx 134rpx;
      background: linear-gradient(180deg, #ffffff 0%, #d2f0fe 100%);
      border-radius: 16rpx;
    }

    .qrcodeText {
      font-size: 32rpx;
      padding-bottom: 24rpx;
      font-weight: 500;
    }

    .qrcodeClosePopup {
      position: absolute;
      right: 30rpx;
      top: -5rpx;
      font-size: 50rpx;
      color: #ccc;
    }

    .qrcode-image {
      width: 400rpx;
      height: 400rpx;
    }
  }
}
.official-account-wrap {
  position: fixed;
  bottom: 36rpx;
  left: 0;
  width: 100%;
  z-index: 99;
}
</style>
