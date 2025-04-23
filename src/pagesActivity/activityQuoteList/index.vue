<template>
  <view class="activityQuoteList">
    <view class="warnTip"
      >根据您每日同一地址+取件类型产生的寄件数量（以当天业务员实际揽收的包裹数量为准），匹配对应单量梯队价格</view
    >
    <view :class="['page-container', showBtn && 'paddingBottom']">
      <view class="city-select"><view class="select-text">江苏省 苏州市 </view><span :class="'triangle'"></span></view>
      <view class="page-tab-view">
        <view class="page-tab left">
          <img
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/1656491531393-数字体验@2x@3x.png"
            class="icon"
          />
          <view>
            <view class="page-tab_title blue">当日取报价</view>
            <view class="tab-discrib">下单当天完成上门取件</view>
          </view>
        </view>
        <view class="page-tab right">
          <img src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/image@3x.png" class="icon" />
          <view>
            <view class="page-tab_title">定时取报价</view>
            <view class="tab-discrib">按预约时间上门取件 </view>
          </view>
        </view>
      </view>
      <scroll-view scroll-x="true" class="table-container">
        <view class="1">
          <view class="table-header">
            <view class="table-header-left">目的省份</view>
            <view class="table-header-right">
              <view style="text-align: center;">首重报价（每天票数阶梯报价如下，单位元）</view>
              <view class="table-header-row">
                <view class="table-header-col">1票</view>
                <view class="table-header-col">2-5票</view>
                <view class="table-header-col">6-10票</view>
                <view class="table-header-col">11-20票</view>
                <view class="table-header-col">21-50票</view>
                <view class="table-header-col">≥ 50票</view>
              </view>
            </view>
            <view class="table-header-right">
              <view class="table-header-col">续重<br />报价</view>
            </view>
          </view>
          <view class="table-content">
            <view v-for="(item, index) in list" :key="index" class="table-row">
              <view class="table-col ">{{ item.addr }}</view>
              <view class="table-col">{{ item.a }}</view>
              <view class="table-col">{{ item.b }}</view>
              <view class="table-col">{{ item.c }}</view>
              <view class="table-col">{{ item.d }}</view>
              <view class="table-col">{{ item.e }}</view>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
    <view v-if="showBtn" class="page-footer">
      <view class="signbtn">立即参与</view>
    </view>
  </view>
</template>

<script>
// 逻辑代码
export default {
  name: 'activityQuoteList',
  components: {},
  data() {
    return {
      showBtn: true,
      list: [
        {
          addr: '安徽.合肥',
          a: '5.1',
          b: 5.1,
          c: 5.1,
          d: 5.1,
          e: 5.1
        },
        {
          addr: '安徽.合肥',
          a: '5.1',
          b: 5.1,
          c: 5.1,
          d: 5.1,
          e: 5.1
        },
        {
          addr: '安徽.合肥',
          a: '5.1',
          b: 5.1,
          c: 5.1,
          d: 5.1,
          e: 5.1
        }
      ]
    }
  },
  methods: {}
}
</script>

<style scoped lang="scss">
.activityQuoteList {
  background-color: #ffffff;
  overflow-x: hidden;
  .warnTip {
    font-size: 24rpx;
    color: #faad14;
    padding: 20rpx;
    box-sizing: border-box;
    background: #ffffff;
    line-height: 32rpx;
    background-color: rgba(250, 173, 20, 0.1);
  }
  .city-select {
    display: flex;
    align-items: center;
    flex-grow: 1;
    margin: 24rpx 0rpx 0rpx 24rpx;
  }
  .select-text {
    width: 200rpx;
    font-size: 28rpx;
    color: #333333;
  }
  .triangle {
    width: 0;
    height: 0;
    border-left: 10rpx solid transparent;
    border-right: 10rpx solid transparent;
    border-top: 12rpx solid #333333;
    border-bottom: 0;
  }

  .triangle-down {
    width: 0;
    height: 0;
    border-left: 10rpx solid transparent;
    border-right: 10rpx solid transparent;
    border-top: 12rpx solid #333333;
  }

  .page-tab-view {
    margin: 32rpx 24rpx;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }

  .page-tab {
    width: 335rpx;
    height: 106rpx;
    padding: 15rpx 28rpx;
    border-radius: 20rpx;
    box-sizing: border-box;
    display: flex;
    align-items: center;
  }

  .left {
    background-color: #e6f0ff;
  }
  .right {
    background-color: #f8f9fa;
  }
  .icon {
    width: 46rpx;
    height: 46rpx;
    margin-right: 10rpx;
  }
  .page-tab_title {
    font-size: 28rpx;
    font-weight: 500;
    color: #1f2835;

    &.blue {
      color: #006aff;
    }
  }
  .tab-discrib {
    font-size: 22rpx;
    color: #999da3;
  }
  .table-container {
  }
  .table-header {
    height: 128rpx;
    background-color: #f9fafb;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    color: #4b5563;
    font-size: 24rpx;
  }
  .table-header-left {
    width: 165rpx;
    border-right: 1rpx solid #f5f5f6;
    text-align: center;
    flex-shrink: 0;
  }
  .table-header-right {
    background-color: #f9fafb;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
  }
  .table-header-col {
    width: 117rpx;
    text-align: center;
  }
  .table-header-row {
    display: flex;
    flex-direction: row;
  }
  .table-row {
    display: flex;
    flex-direction: row;
    height: 94rpx;
    > .table-col:first-child {
      width: 165rpx;
    }

    .table-col {
      width: 117rpx;
      height: 94rpx;
      display: flex;
      justify-content: center;
      border-right: 1rpx solid #f5f5f6;
      color: #000000;
      font-size: 23rpx;
      align-items: center;
      flex-shrink: 0;
    }
  }
  .table-content > .table-row:nth-child(2n) {
    background-color: #f9fafb;
  }

  .page-footer {
    width: 100%;
    height: 158rpx;
    position: fixed;
    bottom: 0;
    background-color: #ffffff;
    display: flex;
    justify-content: center;
  }
  .paddingbottom {
    padding-bottom: 158rpx;
  }
  .signbtn {
    width: 686rpx;
    height: 88rpx;
    border-radius: 453rpx;
    background: linear-gradient(92deg, #ff912a 3%, #f7ac38 57%, #ff8b20 99%);
    box-sizing: border-box;
    border: 1rpx solid;
    border-image: linear-gradient(175deg, rgba(255, 255, 255, 0) 44%, #ffda60 79%);
    box-shadow: 0px 4rpx 10rpx 0rpx rgba(223, 73, 10, 0.48), inset 2rpx 2rpx 2rpx 0rpx rgba(255, 255, 255, 0.45);
    color: #ffffff;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 88rpx;
    text-align: center;
    margin-top: 19rpx;
  }
}
</style>
