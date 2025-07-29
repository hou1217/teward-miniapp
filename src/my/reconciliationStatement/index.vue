<template>
  <view class="reconciliation-statement">
    <view class="header">
      <view class="header-col">
        <view class="header-col-text">{{ timeText }}</view>
        <image
          class="down-icon"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-down-arrow.png"
        />
      </view>
      <view class="header-col">
        <view class="header-col-text">{{ sheetText }}</view>
        <image
          class="down-icon"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-down-arrow.png"
        />
      </view>
      <view class="header-col">
        <view class="header-col-text">{{ customerText }}</view>
        <image
          class="down-icon"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-down-arrow.png"
        />
      </view>
    </view>
    <view class="number-wrap">
      <view class="number-info">
        <view v-if="!sheetInfo && !customerInfo" class="customer-info">
          <image
            class="customer-icon"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/customer.png"
          />
          <view class="customer-text">全部客户</view>
        </view>
        <view v-if="sheetInfo && !customerInfo" class="customer-info">
          <view class="platform-logo platform-logo-2"></view>
          <view class="customer-text">
            <view class="sheet-name">一江春水名称-松江二部网点</view>
            <view class="sheet-account">ZTO-8201691458630004 </view>
          </view>
        </view>
        <view v-if="customerInfo" class="customer-info">
          <image
            class="customer-icon"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/customer.png"
          />
          <view class="customer-text">
            <view class="customer-detail">
              <view class="customer-name">刘媛媛</view>
              <view class="customer-mobile">188****6378</view>
            </view>
            <view class="address">市花桥镇绿地大道花溪公园1234号 </view>
          </view>
        </view>
        <view class="number-total-wrap">
          <view class="number-total-col">
            <view class="number-total-number">10,000</view>
            <view class="number-total-text">发货量</view>
          </view>
          <view v-if="!(!sheetInfo && customerInfo)" class="line"></view>
          <view v-if="!(!sheetInfo && customerInfo)" class="number-total-col">
            <view class="number-total-number">100</view>
            <view class="number-total-text">客户数量</view>
          </view>
        </view>
      </view>
    </view>
    <view class="list">
      <view v-if="dataList.length > 0" class="data-list">
        <view class="table-header">
          <view class="table-header-col">日期</view>
          <view class="table-header-col">发货量</view>
        </view>
        <scroll-view class="scroll-wrap" scroll-y="true">
          <view
            v-for="(item, index) in dataList"
            :key="index"
            class="table-data-list"
            :class="index % 2 === 0 ? 'line' : ''"
          >
            <view class="table-data-col">2025-07-15</view>
            <view class="table-data-col">1000</view>
          </view>
        </scroll-view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </view>
    <view v-if="dataList.length > 0" class="footer">
      <view v-if="!customerInfo" class="can-download-btn">导出账单</view>
      <view v-else class="can-not-download-btn">
        <view class="main-text">导出账单</view>
        <view class="sub-text">客户维度账单暂不支持导出明细</view>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'reconciliationStatement',
  data() {
    return {
      timeText: '本月',
      timeType: 1,
      sheetText: '全部面单',
      sheetInfo: null,
      customerText: '全部客户',
      customerInfo: 1,
      dataList: []
    }
  }
}
</script>

<style scoped lang="scss">
.reconciliation-statement {
  background-color: #f5f8fc;
  .footer {
    position: fixed;
    width: 100%;
    box-sizing: border-box;
    bottom: 0;
    left: 0;
    border-top: 1rpx solid #ebeced;
    padding: 19rpx 32rpx calc(19rpx + env(safe-area-inset-bottom));
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fff;
    .can-download-btn {
      border-radius: 44rpx;
      background: #006aff;
      padding: 25rpx 0;
      text-align: center;
      font-size: 32rpx;
      font-weight: 500;
      color: #ffffff;
      width: 100%;
    }
    .can-not-download-btn {
      border-radius: 44rpx;
      background: #f2f3f5;
      width: 100%;
      .main-text {
        font-size: 32rpx;
        font-weight: 500;
        padding-top: 12rpx;
        color: #c2c4c8;
        text-align: center;
      }
      .sub-text {
        font-size: 22rpx;
        padding-top: 2rpx;
        padding-bottom: 5rpx;
        color: #c2c4c8;
        text-align: center;
      }
    }
  }
  .list {
    padding: 17rpx 20rpx;
    .data-list {
      border-radius: 20rpx;
      background: #ffffff;
      .scroll-wrap {
        height: calc(100vh - 720rpx);
      }
      .table-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 29rpx 48rpx;
        .table-header-col {
          font-size: 28rpx;
          color: rgba(0, 0, 0, 0.4);
        }
      }
      .table-data-list {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 38rpx 48rpx;
        &.line {
          background: #f8f9fa;
        }
        .table-data-col {
          font-size: 28rpx;
          color: #1f2835;
        }
      }
    }
  }
  .number-wrap {
    padding: 14rpx 24rpx;
    .number-info {
      border-radius: 24rpx;
      background: #e7f3ff;
      border: 2rpx solid #ffffff;
      padding: 30rpx 24rpx;
      .number-total-wrap {
        border-radius: 20rpx;
        background: linear-gradient(180deg, #f6fcff 0%, #ffffff 39%, #ffffff 100%);
        border: 3rpx solid;
        border-image: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
        padding: 24rpx 0;
        display: flex;
        align-items: center;
        .line {
          width: 1rpx;
          height: 80rpx;
          background-color: #d6d8da;
        }
        .number-total-col {
          text-align: center;
          flex: 1;
          .number-total-number {
            font-size: 36rpx;
            font-weight: 500;
            color: #1f2835;
          }
          .number-total-text {
            font-size: 24rpx;
            padding-top: 8rpx;
            color: #5c626c;
          }
        }
      }
      .customer-info {
        display: flex;
        align-items: center;
        padding-bottom: 28rpx;
        .platform-logo {
          width: 46rpx;
          height: 46rpx;
          background-size: 42rpx 42rpx;
        }
        .customer-icon {
          width: 46rpx;
          height: 46rpx;
        }
        .customer-text {
          padding-left: 16rpx;
          font-size: 32rpx;
          font-weight: 500;
          color: #1f2835;
          .customer-detail {
            display: flex;
            align-items: center;
            .customer-name {
              font-size: 32rpx;
              font-weight: 500;
              color: #1f2835;
            }
            .customer-mobile {
              font-size: 28rpx;
              padding-left: 16rpx;
              color: #999da3;
            }
          }
          .address {
            font-size: 24rpx;
            padding-top: 8rpx;
            color: #999da3;
          }
          .sheet-name {
            font-size: 32rpx;
            font-weight: 500;
            color: #1f2835;
          }
          .sheet-account {
            font-size: 24rpx;
            color: #999da3;
          }
        }
      }
    }
  }
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16rpx 20rpx;
    background-color: #fff;
    .header-col {
      padding: 8rpx 20rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: 44rpx;
      background: #f2f3f5;
      width: 183rpx;
      height: 46rpx;
      .header-col-text {
        max-width: 150rpx;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 24rpx;
        color: #5c626c;
      }
      .down-icon {
        width: 28rpx;
        height: 28rpx;
      }
    }
  }
}
</style>
