<template>
  <block>
    <searchTime
      :search="true"
      :shopVisible="false"
      :time="true"
      :circle="circle"
      :normal="normal"
      @timeRange="timeRangeEvent"
      @searchValue="searchEvent"
    ></searchTime>
    <view class="container">
      <!-- <view class='prompt'>温馨提示：已发货订单可在“查件-我收的”中查看物流信息</view> -->
      <view v-if="isLogin" class="noLoginBox">
        <image
          src="https://fscdn.zto.com/fs41/M05/80/F9/CgRReWTr_jKAJHb6AAAQuqV2jTM034.png"
          class="loginBckIco"
        ></image>
        <view class="loginText">请登录后查看订单详情</view>
        <button class="btn240" type="primary" @tap="handleUserAuth">登录</button>
      </view>
      <view v-for="(item, index) in list" :key="index" class="item" :data-item="item" @tap="showOrderDetail">
        <view class="top">
          <view class="shop">{{ item.shopName }}</view>
          <view v-if="item.orderStatus === 3 && item.enabled === 0" class="status">已发货</view>
          <view v-else-if="item.orderStatus === 2 && item.enabled === 0" class="status">待发货</view>
          <view v-else-if="item.enabled === 1" class="status">已取消</view>
        </view>

        <view v-for="(tamp, _index) in item.commodityList" :key="tamp._index" :class="index === 0 ? 'tamp' : '_tamp'">
          <image
            class="img"
            mode="aspectFit"
            :src="
              tamp.image === 'null' || !tamp.image
                ? 'https://fscdn.zto.com/fs41/M04/14/AE/CgRRbWTtRy2AQ-Q3AAAOLGauxgM447.jpg'
                : tamp.image
            "
          ></image>

          <view class="info">{{ tamp.productName }}</view>

          <view class="unit_price">￥{{ tamp.price }}</view>

          <view class="num">x{{ tamp.quantity }}</view>
        </view>

        <view class="total_print">
          共{{ item.quantity }}件商品 合计:
          <text class="blod">￥{{ item.totalPrice }}</text>
        </view>

        <view v-if="item.billCode" class="bottom">
          {{ item.expressName }}：{{ item.billCode }}
          <view :id="index" class="express" @tap.stop.prevent="onTrack">查看物流</view>
        </view>
      </view>
      <block v-if="list.length > 0">
        <view v-if="loadOver" class="loadOver">数据已加载完全</view>
        <view v-if="!loadOver" class="loadOver">上拉加载更多...</view>
      </block>
      <empty :is-empty="isEmpty"></empty>
    </view>

    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeAuthPopup"
      @click-overlay="closeAuthPopup"
    >
      <view class="authPrinterTotol">
        <view class="closePopup" @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin" open-type="getUserInfo" lang="zh_CN" @getuserinfo="getUserInfo">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>
  </block>
</template>

<script>
import searchTime from '@/components/searchTime/searchTime'
import empty from '@/components/empty/empty'
import vanPopup from '@/components/popup/index'
import { myGoods, wxGetUserInfo, login, searchShevles } from '@/utils/service'
import { showToast } from '@/utils/util'

const app = getApp()
export default {
  components: {
    searchTime,
    empty,
    vanPopup
  },
  data() {
    return {
      total: 0,
      circle: '/static/pages/images/info_circle.png',
      normal: '输入运单号/订单号/收件人/手机号查询',
      isTime: false,
      isEmpty: false,

      // 列表数据为空时显示提示信息
      list: [],

      searchValue: '',

      // 查询条件
      currentPage: 1,

      // 当前页
      currentTotal: 0,

      // 已展示信息数
      pageSize: 10,

      // 每页显示信息数
      beforeDate: '',

      // 查询起始时间
      afterDate: '',

      // 查询结束时间
      shopName: '',

      // 选择查询的店铺
      shopId: '',

      // 选择查询的店铺ID
      loadOver: false,

      isEmpty: true,
      isLogin: false,
      authVisible: false,

      tamp: {
        _index: '',
        image: '',
        productName: '',
        price: '',
        quantity: ''
      }
    }
  },
  onLoad(options) {
    uni.setNavigationBarTitle({
      title: '我的购买'
    })
    this.setData({
      isLogin: !app.globalData.store.getters.userInfo ? true : !app.globalData.store.getters.mobile
    })
  },
  onShow() {
    this.onShowClone3389()
  },
  async onPullDownRefresh() {
    const loginRes = await this.$handleUserLogin()
    if (!loginRes) return

    this.searchDataMerge()
  },
  onReachBottom() {
    if (this.loadOver) {
      return
    }

    this.setData({
      currentPage: this.currentPage + 1
    })
    this.myGoods()
  },
  methods: {
    async onShowClone3389() {
      this.setData({
        isLogin: !app.globalData.store.getters.userInfo ? true : !app.globalData.store.getters.mobile
      })

      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      this.searchDataMerge()
    },

    // 判断登录授权
    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
    },

    // 查看订单详情
    showOrderDetail(e) {
      const item = e.currentTarget.dataset.item
      const shevlesCode = item.shevlesCode
      searchShevles({
        shevlesCode
      }).then(res => {
        if (!res.status) {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
          return
        }

        if (res.result.order) {
          if (item.printStatus === 1) {
            uni.redirectTo({
              url: `/pagesPackage/wechatSalesmen/pages/orderSuccess/orderSuccess?orderLines=${encodeURIComponent(
                JSON.stringify(res.result.orderLines)
              )}&order=${encodeURIComponent(JSON.stringify(res.result.order))}&shevles=${encodeURIComponent(
                JSON.stringify(res.result.shevles)
              )}&orderState=${item.enabled}`
            })
          }

          if (item.printStatus === 3) {
            uni.navigateTo({
              url: `/pagesPackage/printingDetail/printingDetail?from=myBuys&list=${encodeURIComponent(
                JSON.stringify(item)
              )}`
            })
          }
        }
      })
      console.log(item)

      if (item.printStatus === 1) {
      }
    },

    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        console.log('用户拒绝授权')
        return
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.onShowClone3389({})
        })
        this.closeAuthPopup()
      })
    },

    // 关闭授权弹窗
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },

    // 获取订单列表
    async myGoods() {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      const param = {
        openId: app.globalData.store.getters.openID,
        queryParam: this.searchValue,
        startTime: this.beforeDate,
        endTime: this.afterDate,
        pageNumber: this.currentPage,
        pageSize: 10,
        orderdateFrom: this.beforeDate,
        orderdateTo: this.afterDate,
        billCodeAndManAndMobile: this.searchValue,
        shopvalue: this.shopId
      }

      try {
        const res = await myGoods(param)

        if (res.status) {
          const total = res.result.deployTypeEntity
          const array = res.result
          this.setData({
            total: res.total,
            list: this.list.concat(array),
            currentTotal: this.currentTotal + array.length
          })
          this.setData({
            isEmpty: this.total !== 0,
            loadOver: this.currentTotal >= this.total
          })
          uni.hideLoading()
          uni.stopPullDownRefresh()
          return
        }

        uni.hideLoading()
        showToast(res.message, this.circle)
      } catch (e) {
        console.warn('我的购买列表：', e)
      }
    },

    // 订单详情
    onDetail(e) {
      const list = this.list
      let info = {
        tid: list.tid,
        shopId: list.shopId,
        billCode: list.billCode,
        expressNo: list.expressNo,
        expressName: list.expressName
      }
      info = JSON.stringify(info)
      val = `/my/common/tracks/track?info=${info}`
    },

    // 查看物流
    onTrack(e) {
      const index = parseInt(e.currentTarget.id)
      const list = this.list[index]
      let info = {
        tid: list.tId,
        shopId: list.shopId,
        billCode: list.billCode,
        expressNo: list.expressNo
      }
      console.log(info)
      info = JSON.stringify(info)
      uni.navigateTo({
        url: `/my/common/tracks/track?info=${info}`
      })
    },

    // 时间范围的选择
    async timeRangeEvent(e) {
      this.setData({
        beforeDate: e.detail.beforeDate,
        afterDate: e.detail.afterDate,
        shopId: e.detail.shopId
      })
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      this.searchDataMerge()
    },

    // 根据条件查询
    async searchEvent(e) {
      this.setData({
        searchValue: e.detail
      })

      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      this.searchDataMerge()
    },

    searchDataMerge() {
      this.setData({
        currentTotal: 0,
        currentPage: 1,
        list: [],
        total: 0
      })
      this.myGoods()
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    }
  }
}
</script>
<style>
searchTime {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

.authPrinterTotol {
  width: 100%;
  /* margin: 0 auto 10px; */
  background-color: #fff;
  position: relative;
  padding-top: 80rpx;
  text-align: center;
  overflow: hidden;
}

.closePopup {
  position: absolute;
  right: 20rpx;
  top: 20rpx;
  font-size: 60rpx;
  padding: 0 25rpx;
  color: #ccc;
}

.authText {
  font-size: 36rpx;
  color: #333333;
  margin: 30rpx 0;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  background: #00bd64;
  color: #fff;
  margin: 50rpx auto 80rpx;
}

.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}

.container {
  padding-top: 90rpx;
}

.prompt {
  height: 56rpx;
  line-height: 56rpx;
  padding-left: 30rpx;
  background-color: #f5f5f5;
  font-size: 22rpx;
  color: #8a8a8a;
}

.item {
  background-color: #fff;
  margin-bottom: 20rpx;
}

.shop,
.status {
  display: inline-block;
  height: 80rpx;
  line-height: 80rpx;
  vertical-align: top;
  box-sizing: border-box;
}

.shop {
  width: calc(100% - 136rpx);
  padding-left: 30rpx;
  font-size: 26rpx;
  color: #666;
}

.status {
  width: 136rpx;
  padding-right: 30rpx;
  font-size: 28rpx;
  color: #ff8a00;
  text-align: right;
}

.tamp,
._tamp {
  position: relative;
  padding: 10rpx 190rpx 10rpx 30rpx;
  background-color: #fafafa;
  box-sizing: border-box;
  font-size: 28rpx;
  color: #333;
}

.tamp {
  margin-top: 10rpx;
}

.img,
.info {
  display: inline-block;
  height: 120rpx;
  vertical-align: top;
  box-sizing: border-box;
}

.info {
  width: calc(100% - 120rpx);
  padding-left: 20rpx;
}

.img {
  width: 120rpx;
}

.unit_price,
.num {
  position: absolute;
  right: 30rpx;
}

.unit_price {
  top: 10rpx;
}

.num {
  bottom: 10rpx;
  font-size: 26rpx;
  color: #999;
}

.total_print {
  color: #333;
  height: 80rpx;
  line-height: 80rpx;
  padding-right: 30rpx;
  text-align: right;
  font-size: 28rpx;
}

.blod {
  font-weight: bold;
}

.orange {
  color: #ff8a00;
}

.blue {
  color: #0659ee;
}

.bottom {
  position: relative;
  height: 80rpx;
  line-height: 80rpx;
  padding-left: 30rpx;
  font-size: 26rpx;
  color: #666;
  border-top: 1px solid #d9d9d9;
}

.express {
  position: absolute;
  right: 30rpx;
  top: 50%;
  margin-top: -25rpx;
  height: 52rpx;
  line-height: 52rpx;
  width: 180rpx;
  border-radius: 8rpx;
  border: 1px solid #999;
  text-align: center;
  font-size: 28rpx;
  color: #333;
}

.loadOver {
  width: 100%;
  height: 60rpx;
  line-height: 46rpx;
  text-align: center;
  color: #999;
  font-size: 24rpx;
  background-color: #f2f4f7;
}

.noLoginBox {
  width: 100%;
  height: 100%;
  padding: 250rpx 30rpx 50rpx;
  text-align: center;
}

.loginText {
  color: #999999;
  font-size: 30rpx;
  margin-bottom: 70rpx;
}

.loginBckIco {
  width: 350rpx;
  height: 350rpx;
}

.btn240 {
  display: inline-block;
  min-width: 240rpx;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 32rpx;
  margin-right: 16rpx;
  vertical-align: middle;
}

.btn240::after {
  border: none;
  border-radius: 0;
}
</style>
