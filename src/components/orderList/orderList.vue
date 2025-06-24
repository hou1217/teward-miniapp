<template>
  <view class="orderList">
    <scroll-view class="scroll-view" :scroll-y="true">
      <view v-for="(item, index) in list" :key="index" class="info-box">
        <view class="info" :data-index="index">
          <view v-if="isAllowSelect" class="title" :data-index="index" @tap.stop.prevent="selectFunc">
            <icon v-if="!checkedList[index]" class="icon" type="circle" size="15"></icon>
            <icon v-else class="icon" type="success" size="15" color="#0f92f4"></icon>
            <text class="header-left">下单时间：{{ item.orderDate }}</text>
            <!-- 					<text class="header-right">{{ item.sendMan ? '寄：' + item.sendMan : '' }}</text> -->
          </view>
          <view v-else class="title">
            <text class="header-left">下单时间：{{ item.orderDate }}</text>
            <!-- 					<text class="header-right">{{ item.sendMan ? '寄：' + item.sendMan : '' }}</text> -->
          </view>
          <view class="x-line"></view>
          <view class="rec">
            <!-- <view class="orderItem" v-for="(item, index) in orderList" :key="index">
									<view class="orderTitle flexBetween">
										<view>打印时间：{{ item.orderDate }}</view>
									</view>

									<view class="orderCon">
										<view class="orderDetail">
											<view class="flexBetween">
												<view class="billCode flexBetween" @tap.stop.prevent="copyValue(item.billCode)">
													<image class="ztoLogo" :src="getExpressImage(item.expressNo)"></image>
													<text class="billCode-num">{{ item.billCode }}</text>
													<image class="copy" src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/c989ce1215da45f392a05e8f358c1f78.png"></image>
												</view>
												<view class="state">{{ item.statusName }}</view>
											</view>

											<view class="userInfo ellipsis">
												<text class="name">{{ item.address.linkman }}</text>
												<text class="phone">{{ item.address.telnumber }}</text>
											</view>
											<view class="address">{{ item.address.prov }}{{ item.address.city }}{{ item.address.area }}{{ item.address.address }}</view>
										</view>
										<view class="orderState">
											<view class="operationBtn">
												<button class="share-btn" open-type="share" :data-item="item">分享</button>
												<view class="seeLogistics" @tap="onExpress(item)">查看物流</view>
											</view>
										</view>
									</view>
								</view> -->
            <!-- 					<view class="logo">收</view> -->
            <view class="rec-info">
              <view class="bill-info" :data-index="index" @tap.stop.prevent="orderCopy">
                <image class="ztoLogo" :src="getExpressImage(item.expressNo)"></image>
                <view class="bill-code">运单号：{{ item.billCode ? item.billCode : '' }}</view>
                <view class="copy-img"></view>
              </view>
              <view class="status-box">
                {{ item.status === 1 ? '待揽收' : item.status === 2 ? '运输中' : item.status === 1 ? '已签收' : '' }}
              </view>
            </view>
          </view>
          <view class="shopName">店铺名称：{{ item.shopName }}</view>
          <view class="plateFrom">订单来源：{{ item.ordersource === 1 ? '线上订单' : '线下订单' }}</view>
          <view class="x-line"></view>
          <view class="orderState">
            <view class="operationBtn">
              <view class="share-btn" @tap="onDetail(item)">查看订单</view>
              <!-- 						<button class="share-btn" open-type="share" :data-item="item">分享</button> -->
              <view class="share-btn" @tap="onTrack(item)">查看物流</view>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>

    <view v-if="isAllowSelect" class="bottom">
      <view class="bottom_left">
        <view class="bottom_icon">
          <icon v-if="!isSelectedAll" class="icon" type="circle" size="15" @tap="onAllselect"></icon>
          <icon v-else class="icon" type="success" size="15" color="#0f92f4" @tap="onAllselect"></icon>
          <view v-if="!isSelectedAll" class="noAll" @tap="onAllselect">全选 合计：{{ cntSelected }}条</view>
          <view v-else class="isAll" @tap="onAllselect">全选 合计：{{ cntSelected }}条</view>
        </view>
      </view>
      <button v-if="!cntSelected" class="btn240" type="default">{{ bottonValue }}</button>
      <button v-else class="btn240" type="primary" @tap="onDeliver">{{ bottonValue }}</button>
    </view>
    <block v-if="list.length >= 0">
      <view v-if="!loadOver" class="loadOver">上拉加载更多...</view>
      <view v-if="loadOver" class="loadOver">数据已加载完全</view>
    </block>
  </view>
</template>

<script>
export default {
  props: {
    list: {
      type: Array,
      default: () => []
    },
    goods: {
      type: Array,
      default: () => []
    },
    loadOver: {
      type: Boolean,
      default: false
    },
    isShowDetail: {
      type: Boolean,
      default: true
    },
    isShowTrack: {
      type: Boolean,
      default: false
    },
    isAllowSelect: {
      type: Boolean,
      default: false
    },
    isSelectAllPriority: {
      type: Boolean,
      default: true
    },
    bottonValue: {
      type: String,
      default: '按钮'
    }
  },
  data() {
    return {
      orderFromOptions: [
        {
          value: 'TaoBao',
          label: '淘宝'
        },
        {
          value: 'Jd',
          label: '京东'
        },
        {
          value: 'Pdd',
          label: '拼多多'
        },
        {
          value: 'Vdian',
          label: '微店'
        },
        {
          value: 'YouZan',
          label: '有赞'
        },
        {
          value: 'JuanPi',
          label: '卷皮'
        },
        {
          value: 'BeiBei',
          label: '贝贝网'
        },
        {
          value: 'MoGuJie',
          label: '蘑菇街'
        },
        {
          value: 'MeiLiShuo',
          label: '美丽说'
        },
        {
          value: 'Zhe800',
          label: '折800'
        },
        {
          value: 'YouLiang',
          label: '有量'
        },
        {
          value: 'Yhd',
          label: '一号店'
        },
        {
          value: 'Gome',
          label: '国美在线'
        },
        {
          value: 'KuaiShou',
          label: '快手'
        },
        {
          value: 'DangDang',
          label: '当当网'
        },
        {
          value: 'LocalOffline',
          label: '线下'
        }
      ],
      expressList: {
        ZTO: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/7202f4d7445b4a7795f8cc57a681255c.png',
        YD: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/65f7e9e43b5e4a01ad67ea30c7bd5a93.png',
        ST: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/9569770825504f45bae7548839155786.png',
        SF: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/5eae728ee0df4a1d88d2b863512ef7fd.png',
        ZJS: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/6fb66ec075814cc7b722a6b9af862840.png',
        BEST: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/faa186c98afd450691370b25e13693ec.png',
        EMS: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/c2a24197533c43deb55911daedccd4d8.png',
        YT: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/ba3a81db1c2643e7b87a6c320d3125af.png',
        JD: 'https://fscdn.zto.com/fs21/M00/FF/5C/CgRRhWO-bPqAM8lIAAA4iD78zQM133.png',
        JT: 'https://fscdn.zto.com/fs21/M02/FF/5C/CgRRhWO-bPKAZ6F7AAAXIqFXmCI936.png',
        TT: 'https://fscdn.zto.com/fs21/M01/C4/10/CgRRhGO-bRaAbnHVAAAgxfKqVlE810.png',
        DBWL: 'https://fscdn.zto.com/fs21/M00/C4/17/CgRRhGO-bpuAQjxeAAAfgT7jrw8553.png',
        DNWL: 'https://fscdn.zto.com/fs21/M01/FF/5B/CgRRhWO-bL-AD1DKAAAgvRNSlWs150.png',
        FWSY: 'https://fscdn.zto.com/fs21/M02/C4/18/CgRRhGO-bumAG9O9AAAo1cDZT6w722.png',
        KYSY: 'https://fscdn.zto.com/fs21/M00/C4/10/CgRRhGO-bQCAAqhbAAAz-48-E6w987.png',
        SNWL: 'https://fscdn.zto.com/fs41/M06/2C/71/CgRReWO-bQ6AerChAAAqwCsYM2c266.png',
        SURE: 'https://fscdn.zto.com/fs41/M0A/2C/67/CgRReWO-bQSAG0IKAAAooaN9ib8531.png',
        XFWL: 'https://fscdn.zto.com/fs21/M02/C4/10/CgRRhGO-bR6AasP6AAAiXduF6Sw366.png',
        YCKY: 'https://fscdn.zto.com/fs41/M05/2C/84/CgRReWO-bSKAJcLWAAAidan5Rgg932.png',
        YSKD: 'https://fscdn.zto.com/fs41/M0A/2C/7C/CgRReWO-bRqAMzLQAAAoyonZTZA004.png',
        ZYKD: 'https://fscdn.zto.com/fs21/M00/FF/5D/CgRRhWO-bTeAZztNAAAwEEpP180600.png',
        ZTOLL: 'https://fscdn.zto.com/fs21/M00/FF/81/CgRRhWO-dbCASRGWAAAqE_uOEOA446.png',
        YZKDBG: 'https://fscdn.zto.com/fs41/M0B/2C/90/CgRReWO-bS6Aa2KCAAAjn84qbPs964.png'
      },
      checkedList: [],
      cntSelected: 0,
      isSelectedAll: false,
      isSelecting: false,
      selectedIds: [] // 选中行订单idlist
    }
  },
  // 生命周期函数，可以为函数，或一个在methods段中定义的方法名
  beforeMount() {},
  moved() {},
  destroyed() {},
  methods: {
    // 订单来源
    formatOrder(e) {
      let orderFrom = ''
      if (!e) {
        return ''
      }
      this.orderFromOptions.forEach(item => {
        if (item.value === e) {
          orderFrom = `${item.label}订单`
        }
      })
      return orderFrom
    },
    getExpressImage(expressNo) {
      return this.expressList[expressNo]
    },
    // 订单详情
    onDetail(e) {
      if (e.platformId === 'TaoBao') {
        uni.showToast({
          title: '因平台信息安全要求，请前往电脑端查看',
          mask: true,
          icon: 'none',
          duration: 2000
        })
      } else {
        const info = this.createInfo(e)
        uni.navigateTo({
          url: `/my/common/orderDetail/orderDetail?isOrder=true&info=${info}`
        })
      }
    },
    // 查看物流
    onTrack(item) {
      // let info = this.createInfo(e);

      // if (typeof info !== 'object') {
      //     info = JSON.parse(info);
      // } //运单号为空不可跳

      if (item.billCode) {
        uni.navigateTo({
          url: `/pagesPackage/orderWay/index?billCode=${item.billCode}&expressNo=${
            item.expressNo
          }&phone=${item.sendcMobile || item.recMobile}`
        })
      }
    },
    // 订单信息做成
    createInfo(list) {
      // const index = parseInt(e.currentTarget.dataset.index);
      // const list = this.list[index];
      const info = {
        id: list.orderId,
        shopId: list.shopId,
        billCode: list.billCode,
        expressNo: list.expressNo,
        expressName: list.expressName
      }
      return JSON.stringify(info)
    },
    // 订单选择
    selectFunc(e) {
      if (this.isSelecting) {
        return
      }

      this.setData({
        isSelecting: true
      })
      const index = parseInt(e.currentTarget.dataset.index)
      const count = this.checkedList[index] ? this.cntSelected - 1 : this.cntSelected + 1
      this.checkedList[index] = !this.checkedList[index]
      this.setData({
        cntSelected: count,
        isSelectedAll: count == this.list.length,
        isSelecting: false
      })
    },
    // 单号复制
    orderCopy(e) {
      const index = parseInt(e.currentTarget.dataset.index)
      uni.setClipboardData({
        data: this.list[index].billCode,

        success(res) {}
      })
    },
    onAllselect() {
      if (this.isSelecting) {
        return
      }

      this.setData({
        isSelecting: true
      })
      const array = this.list
      const flg = this.isSelectAllPriority
      const length = array.length
      const total = this.cntSelected
      var list = this.checkedList
      var cntNew = 0
      array.forEach((item, i) => {
        if (flg || (item.billStatus === 1 && item.orderStatus !== 3)) {
          if (total < length || !total) {
            list[i] = true
            ++cntNew
          } else {
            list[i] = false
          }
        }
      })
      this.setData({
        isSelectedAll: !(cntNew < length),
        checkedList: list,
        isSelecting: false,
        cntSelected: cntNew
      })
    },
    onDeliver() {
      this.selectRowChange()
      var myEventOption = {}
      this.$emit(
        'bottonEvent',
        {
          detail: this.selectedIds
        },
        myEventOption
      )
    },

    // 打印时给提示
    selectRowChange() {
      const that = this
      var array = that.list
      var checkedList = that.checkedList || [] // 选中行、取消选中行处理

      that.setData({
        selectedIds: []
      })
      var newSelectedIds = []
      checkedList.forEach((item, i) => {
        if (item) {
          newSelectedIds.push(array[i].orderId)
        }
      })
      this.setData({
        selectedIds: newSelectedIds
      })
    }
  }
}
</script>
<style scoped lang="scss">
.ztoLogo {
  width: 32rpx;
  height: 32rpx;
}
.orderState {
  padding: 20rpx 30rpx;
  .operationBtn {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    .share-btn {
      height: 64rpx;
      line-height: 64rpx;
      border-radius: 30rpx;
      color: #666666;
      border: 1rpx solid #e5e5e5;
      font-size: 24rpx;
      text-align: center;
      width: 150rpx;
      background-color: #ffffff;
      box-sizing: border-box;
      margin-left: 20rpx;
      margin-right: 0;
      &::after {
        border: none;
      }
    }
  }
}

.loadOver {
  width: 100%;
  height: 70rpx;
  line-height: 70rpx;
  text-align: center;
  color: #999;
  font-size: 24rpx;
  background-color: #f2f4f7;
}

.info-box {
  margin: 20rpx 20rpx 0 20rpx;
  border-radius: 16rpx;
  background-color: #fff;
}

// .info-box:last-child {
// 	margin: 20rpx 0 120rpx 0;
// }

.info {
  display: flex;
  flex-direction: column;
}

.title {
  font-size: 24rpx;
  padding: 20rpx 30rpx;
}

.header-left {
  flex: 3;
  color: #999999;
}

.header-right {
  flex: 3;
  color: #333;
  float: right;
  padding-right: 30rpx;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
  max-width: 200rpx;
}

.x-line {
  height: 1rpx;
  background-color: rgba(0, 0, 0, 0.1);
}
.shopName {
  padding: 0 30rpx;
  font-size: 26rpx;
  color: #333333;
}
.plateFrom {
  font-size: 26rpx;
  color: #333333;
  padding: 10rpx 30rpx 20rpx 30rpx;
}
.rec {
  padding: 20rpx 30rpx;
}

.logo {
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #ff8a00;
  margin-right: 30rpx;
  color: #fff;
  font-size: 22rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.rec-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #ebf4ff;
  border-radius: 8rpx;
  color: #333;
  font-size: 26rpx;
  padding: 20rpx;
  .status-box {
    font-size: 26rpx;
    font-weight: 600;
    color: #333333;
  }
  .bill-info {
    display: flex;
    align-items: center;
    .bill-code {
      padding-left: 12rpx;
      font-size: 26rpx;
      color: #333333;
    }
  }
}

.name {
  margin: 10rpx 0 10rpx 0;
  display: flex;
  align-items: center;
}

.recName {
  overflow: hidden;
  max-width: 310rpx;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: inline-block;
  margin-right: 10rpx;
}

.name text {
  padding-top: 10rpx;
  font-weight: bold;
  font-size: 28rpx;
}

.express {
  margin: 0 30rpx;
  width: 180rpx;
  height: 52rpx;
  line-height: 52rpx;
  text-align: center;
  border-radius: 8rpx;
  border: 1px solid #999;
  font-size: 28rpx;
  color: #333;
  align-self: flex-end;
}

.btn120 {
  position: absolute;
  right: 30rpx;
  top: 50%;
  margin-top: -22rpx;
  width: 120rpx;
  height: 44rpx;
  line-height: 44rpx;
  text-align: center;
  font-size: 24rpx;
  padding: 0;
}

icon {
  vertical-align: middle;
  margin-right: 30rpx;
}

.font-copy {
  color: #999;
}

.copy-img {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 24rpx;
  height: 24rpx;
  margin-left: 20rpx;
  margin-right: 10rpx;
}

.copy-img::before {
  position: absolute;
  content: '';
  top: 0;
  left: 0;
  width: 17rpx;
  height: 17rpx;
  border-top: 2rpx solid #ccc;
  border-left: 2rpx solid #ccc;
}

.copy-img::after {
  position: absolute;
  content: '';
  top: 6rpx;
  left: 6rpx;
  width: 16rpx;
  height: 16rpx;
  border: 2rpx solid #ccc;
}

.bottom {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 3;
  height: 100rpx;
  background-color: #fff;
  display: flex;
  align-items: center;
  box-shadow: 1rpx 1rpx 1rpx 1rpx #e6e6e6 inset;
  border-top: 1px solid #d9d9d9;
}

.bottom_left {
  flex: 1;
}

.bottom_icon {
  display: flex;
  align-items: center;
  padding-left: 30rpx;
}

.btn240 {
  width: 200rpx;
  line-height: 80rpx;
  height: 80rpx;
  font-size: 32rpx;
  border-radius: 10rpx;
  margin-right: 30rpx;
}

.btn240::after {
  border: none;
  border-radius: 0;
}

.noAll {
  font-size: 30rpx;
  line-height: 100rpx;
}

.isAll {
  font-size: 30rpx;
  color: #0f92f4;
}

.flex {
  display: flex;
}
</style>
