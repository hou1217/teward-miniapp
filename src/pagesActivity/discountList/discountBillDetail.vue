<template>
  <view class="discountBillDetail">
    <view class="page-status" :class="billData.settlementStatus === 1 ? 'success' : 'fail'">
      <view class="flexRow">
        <img
          v-if="billData.settlementStatus === 1 || billData.settlementStatus === 2"
          :src="
            billData.settlementStatus === 1
              ? 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:f17712e38c264dae84a07693624db1ec.png'
              : 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:3f963c6dc5de469d9fad86027f7fa7c5.png'
          "
          class="icon"
        /><span class="status">{{ billData.settlementStatus | settlementStatusFilter }}</span>
        <view class="diot left"></view>
        <view class="diot right"></view>
      </view>
      <view v-if="billData.settlementStatus === 2" class="fail-reson">{{ billData.settlementFailReason || '' }}</view>
    </view>
    <view class="page-bill-info">
      <view class="boldTxt item-view">运单信息</view>
      <view class="item-view">
        <view class="label">运单号：</view>
        <span calss="value">{{ billData.billCode }}</span>
      </view>
      <view class="item-view">
        <view class="label">发件人信息：</view>
        <span class="value">{{ billData.sendMan }} {{ billData.sendMobile }}</span>
      </view>
      <view class="item-view">
        <view class="label">发件人地址：</view>
        <span class="value"
          >{{ billData.sendProvince || '' }} {{ billData.sendCity || '' }} {{ billData.sendCounty || '' }}
          {{ billData.sendAddress || '' }}</span
        >
      </view>
      <view class="item-view">
        <view class="label">下单时间：</view>
        <span class="value">{{ billData.orderDate || '' }}</span>
      </view>
      <view class="item-view">
        <view class="label">揽收时间：</view>
        <span class="value">{{ billData.collectionDate || '' }}</span>
      </view>
      <view class="item-view">
        <view class="label" style="color: red">{{ billData.interceptStatus ? '预冻结拦截费：' : '预冻结运费：' }}</view>
        <span class="value redTxt" @tap="showDetail"
          >¥{{ billData.frozenAmount }}
          <img
            src="https://fscdn.zto.com/fs41/M0B/D9/A4/CgRRbWbX_G-ANtqQAAADvfDZrgM053.png"
            style="width: 30rpx; height: 30rpx;margin-left: 10rpx"
        /></span>
        <view v-if="billData.cancelStatus === 2" class="frozen-tag">{{
          billData.frozenStatus === 2 ? '已解冻' : '未解冻'
        }}</view>
      </view>
    </view>
    <view class="page-bill-info">
      <view class="boldTxt item-view">结算信息</view>
      <view class="item-view">
        <view class="label">结算重量：</view>
        <span calss="value">{{ billData.settlementWeight != null ? billData.settlementWeight : '--' }}KG</span>
      </view>
      <view class="item-view">
        <view class="label">结算报价：</view>
        <span class="value"
          >首重{{ billData.firstSettlementQuote || '--' }}元/kg, 续重{{ billData.nextSettlementQuote || '--' }}元<span
            v-if="billData.nextContinuedUnit"
            >/{{ billData.nextContinuedUnit }}kg</span
          ></span
        >
        <image
          src="https://fscdn.zto.com/fs41/M0B/D9/A4/CgRRbWbX_G-ANtqQAAADvfDZrgM053.png"
          style="width: 30rpx; height: 30rpx;margin-left: 10rpx"
          @tap="showTips"
        />
        <!-- <view class="jie-suan">
          <view class="value">
            首重{{ billData.firstSettlementQuote || '--' }}元/kg, 续重{{ billData.nextSettlementQuote || '--' }}元/kg
          </view>
          <view class="value">（2-5票）</view>
        </view> -->
      </view>
      <view class="item-view">
        <view class="label">结算时间：</view>
        <span class="value">{{ billData.settlementDate || '' }}</span>
      </view>
      <view class="item-view">
        <view class="label">结算金额：</view>
        <span class="value redTxt">¥{{ billData.settlementAmount }}</span>
      </view>
    </view>
    <custom-toast ref="customRef"></custom-toast>
  </view>
</template>

<script>
// 逻辑代码
import { pageQueryStraightChainReconciliationApi } from '@/api/discountApi'
import { settlementStatusArray } from './emnu'
import { customToast } from './components/customToast.vue'

const app = getApp()
export default {
  components: {
    customToast
  },
  filters: {
    settlementStatusFilter(val) {
      const settlementStatus = settlementStatusArray.find(ele => ele.channel === val)
      if (settlementStatus) return settlementStatus.name
      return '-'
    }
  },
  data() {
    return {
      billData: {}
    }
  },
  onUnload() {},
  onLoad(optios) {
    console.log('详情', optios)
    let bill = uni.getStorageSync('billData')
    if (bill) {
      bill = JSON.parse(bill)
      this.billData = bill
      console.log(bill, '=======')
    }
  },
  methods: {
    showDetail() {
      this.$refs.customRef.show(this.getTips())
      // uni.showToast({
      //   title: '根据发1单对应报价进行预冻结，实际运费以最终结算为准，多退少补',
      //   icon: 'none',
      //   mask: true
      // })
    },
    getTips() {
      return this.billData.interceptStatus
        ? '预冻结拦截费：根据节点进行预冻结，拦截完结后解冻金额，并真实扣款'
        : '预冻结运费：根据发1单对应报价进行预冻结，实际运费以最终结算为准，多退少补'
    },
    showTips() {
      uni.showModal({
        title: '',
        content: `下单时间在2025年7月23日前的订单“续重报价”单位为“元/KG”\n下单时间在2025年7月23日及以后的订单“续重报价”单位为“元/0.5KG”`,
        showCancel: false,
        confirmText: '我知道了',
        confirmColor: '#006aff'
      })
    }
  }
}
</script>

<style scoped lang="scss">
.frozen-tag {
  border-radius: 4rpx;
  background: #f1ebff;
  color: #7433ff;
  padding: 4rpx 10rpx;
  margin-left: 6rpx;
  font-size: 24rpx;
}
.discountBillDetail {
  padding: 31rpx 24rpx;
  background-color: #f5f8fc;
  padding-bottom: 80rpx;

  .page-status {
    height: 120rpx;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 20rpx;
    position: relative;

    .diot {
      width: 30rpx;
      height: 30rpx;
      border-radius: 15rpx;
      background: #f5f8fc;
      position: absolute;
      z-index: 2;
      &.left {
        left: -15rpx;
        bottom: -15rpx;
      }
      &.right {
        right: -15rpx;
        bottom: -15rpx;
      }
    }

    .icon {
      width: 36rpx;
      height: 36rpx;
    }

    &.success {
      border-radius: 20rpx;
      background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:63ae0231c83e43969e2719112b2a258e.png');
      background-size: cover;

      .status {
        color: #37c21b;
        font-size: 36rpx;
        font-weight: 600;
      }
    }
    &.fail {
      border-radius: 20rpx;
      background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:827ff02b1c8941708a57f9c139175f48.png');
      background-size: cover;

      .status {
        color: #eb2a33;
        font-size: 36rpx;
        font-weight: 600;
      }
    }
    .flexRow {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .fail-reson {
      color: #5c626c;
      font-size: 24rpx;
    }
  }
  .page-bill-info {
    background-color: #ffffff;
    border-radius: 20rpx;
    padding: 0 30rpx;
    margin-bottom: 20rpx;
  }
  .boldTxt {
    color: #00162e;
    font-size: 28rpx;
    font-weight: 500;
  }
  .item-view {
    padding: 28rpx 0;
    display: flex;
    flex-direction: row;
    align-items: center;
  }
  .label {
    width: 186rpx;
    font-size: 28rpx;
    color: #5c626c;
    white-space: nowrap;
  }
  .jie-suan {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
  }
  .value {
    color: #1f2835;
    font-size: 28rpx;
  }
  .redTxt {
    color: #eb2a33;
  }
}
</style>
