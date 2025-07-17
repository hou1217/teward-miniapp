<template>
  <view class="container">
    <view class="top">
      <button class="item open_type" @tap.stop.prevent="onMyGoods">
        <image class="img1" src="/static/pages/images/commodity.png"></image>
        <view class="top-title">我的商品</view>
      </button>
      <button class="item open_type" @tap.stop.prevent="onShareOrder">
        <image class="img1" src="https://fscdn.zto.com/fs41/M06/18/3E/CgRRbWTvEZyARQ56AAAD7V71Ne0432.png"></image>
        <view class="top-title">分享下单</view>
      </button>
    </view>
    <view class="shopping">
      <button
        id="0"
        :class="'shopping-title open_type ' + (currentTab === 0 ? 'tab-title-curr' : '')"
        @tap.stop.prevent="titleFunc"
      >
        <image class="img2" src="https://fscdn.zto.com/fs41/M07/83/3B/CgRReWTtQR6AQkRcAAAHMeeUFmc091.png"></image>
        待处理订单
      </button>
      <button
        id="1"
        :class="'shopping-title open_type ' + (currentTab === 1 ? 'tab-title-curr' : '')"
        @tap.stop.prevent="titleFunc"
      >
        <image class="img2" src="https://fscdn.zto.com/fs41/M05/14/A1/CgRRbWTtQUCAWCM9AAAHLjswags383.png"></image>
        已处理订单
      </button>
    </view>
    <view v-if="currentTab === 0" class="bottom" :style="list[0].length <= 0 ? 'padding-bottom: 0;' : ''">
      <view class="info">温馨提示：如自己打印面单，无需下单到中通</view>
      <view v-for="(item, index) in list[0]" :key="index" class="temp" @tap.stop.prevent="getWidthHeight">
        <view :id="index" class="time" @tap.stop.prevent="selectFunc">
          <icon v-if="checked[index]" type="circle" size="15"></icon>
          <icon v-if="checked[index]" type="success" size="15" color="#0f92f4"></icon>
          <text style="margin: 0 0 2rpx 10rpx">下单：{{ item.createDate }}</text>
        </view>

        <view class="temp-top">
          <view class="temp-box">
            <view v-for="(temp, _index) in item.orderLineList" :key="temp._index" class="temp-item">
              <view :class="'temp-text ' + (temp.status === 2 ? 'self-name' : '')">
                <view class="temp-name">
                  {{ temp.productDescription }}
                  <text v-if="temp.status === 2" class="self">自填</text>
                </view>
              </view>

              <view class="number">× {{ temp.quantity }}</view>
            </view>
          </view>
        </view>

        <view class="bottom-info">
          <view class="flex-align-center">
            <text class="name">{{ item.newBuyerName }}</text>
            <text :id="index" class="mobile" @tap.stop.prevent="makeMobileFunc">{{
              item.buyerMobile ? item.buyerMobile : item.buyerPhone
            }}</text>
          </view>
          <view class="flex-align-center">
            <button :id="index" class="btn1" type="__default" data-type="0" @tap.stop.prevent="determineOrCancel">
              取消订单
            </button>
            <button :id="index" class="btn2" type="primary" data-type="2" @tap.stop.prevent="determineOrCancel">
              下单到中通
            </button>
          </view>
        </view>
      </view>
      <block v-if="list[currentTab].length > 0">
        <view v-if="loadOver" class="loadOver">数据已加载完全</view>
        <view v-if="!loadOver" class="loadOver">上拉加载更多...</view>
      </block>
      <view class="btn-bottom">
        <view class="selectOrder" @tap="selectAllFunc">
          <view class="icon-box2">
            <icon v-if="!orderToZto" class="icon" type="circle" size="15"></icon>
            <icon v-if="orderToZto" class="icon" type="success" size="15" color="#0f92f4"></icon>
          </view>
          <view :class="'noAll ' + (orderToZto ? 'isAll' : '')">
            选择
            <text v-if="orderToZto">({{ orderToZto }})</text>
          </view>
        </view>
        <button v-if="!orderToZto" class="btn240" type="default">下单到中通</button>
        <button v-if="orderToZto" class="btn240" type="primary" @tap="onOrderToZto">下单到中通</button>
      </view>
    </view>
    <view v-else class="bottom1" :style="list[1].length <= 0 ? 'padding-bottom: 0;' : ''">
      <view class="info">温馨提示：取消订单后将无法进行任何操作，请谨慎处理</view>
      <view v-for="(item, index) in list[1]" :key="item._index" class="temp">
        <view class="time">下单：{{ item.createDate }}</view>

        <view class="temp-top">
          <view class="temp-box">
            <view v-for="(temp, _index) in item.orderLineList" :key="temp._index" class="temp-item">
              <view :class="'temp-text ' + (temp.status === 2 ? 'self-name' : '')">
                <view class="temp-name">
                  {{ temp.productDescription }}
                  <text v-if="temp.status === 2" class="self">自填</text>
                </view>
              </view>

              <view class="number">x {{ temp.quantity }}</view>
            </view>
          </view>
        </view>

        <view class="bottom-info">
          <view class="flex-align-center">
            <view>
              <view class="bottom-info-cont">
                <text class="name">{{ item.newBuyerName }}</text>
                <text :id="index" class="mobile" @tap.stop.prevent="makeMobileFunc">{{
                  item.buyerMobile ? item.buyerMobile : item.buyerPhone
                }}</text>
              </view>
              <view v-if="item.expressName" class="bottom-info-cont" style="margin-top: 10rpx">
                <text class="name">{{ item.expressName }}</text>
                <text :id="index" class="mobile">{{ item.billCode }}</text>
              </view>
            </view>
          </view>
          <view class="flex-align-center">
            <button v-if="item.orderStatus === 3" :id="index" class="btn3" type="default">已发货</button>
            <button v-if="item.orderStatus !== 3 && item.status === 3" :id="index" class="btn4" type="default">
              已取消
            </button>
            <button
              v-if="item.orderStatus !== 3 && item.status === 2"
              :id="index"
              class="btn4"
              type="__primary"
              @tap.stop.prevent="onCancelOrder"
            >
              取消订单
            </button>
          </view>
        </view>
      </view>
      <block v-if="list[currentTab].length > 0">
        <view v-if="loadOver" class="loadOver">数据已加载完全</view>
        <view v-if="!loadOver" class="loadOver">上拉加载更多...</view>
      </block>
    </view>
    <!-- 数据为空时 -->
    <empty :is-empty="isEmpty" :text-top="textTop" :text-bottom="textBottom"></empty>

    <!-- 说明信息 -->
    <block v-if="isShow">
      <view class="mask"></view>
      <view class="info-container">
        <view class="info-content">
          <view class="info-title">启禀小主</view>
          <view class="info-text"
            >客户下单后，需要您的确认，订单才能生效。确认后的订单请到“首页-待发货”中进行查询打印！</view
          >
          <button class="info-button" @tap.stop.prevent="openCloseFunc">知道了，跪安吧</button>
        </view>
      </view>
    </block>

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
  </view>
</template>

<script>
import empty from '@/components/empty/empty'
import vanPopup from '@/components/popup/index'
import {
  searchOrders,
  bbk_updateOrder,
  batchOrderToZto,
  batchCancelOrder,
  wxGetUserInfo,
  login
} from '@/utils/service.js'

const utils = require('@/utils/util.js')

const app = getApp()
export default {
  components: {
    empty,
    vanPopup
  },
  data() {
    return {
      circle: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/5f49cc4e199d4b9aa305731f49e7624e.png',
      currentTab: 0,

      //  当前tab
      status: 1,

      // 订单状态  1：未确定  ，2：已确定
      list: [[], []],

      current: [1, 1],
      currentTotal: [0, 0],
      total: [1, 1],
      isEmpty: false,

      // 列表数据为空时显示提示信息
      textTop: '亲，您的订单为空',

      textBottom: '',
      loadOver: [false, false],

      // 数据是否加载完全
      orderToZto: 0,

      // 选择下单到中通的订单数目
      checked: [],

      // 存储被选中的项true:选中，false:没选中
      isSelect: false,

      //  防止快速点击“全选”
      cannotCancel: false,

      // true: 已打印不能取消, false: 未打印可取消
      id: 0,

      // 下单或取消对应的索引值
      // 被选择的订单ID
      orderIds: [],

      authVisible: false,
      All: '',

      temp: {
        _index: '',
        status: 0,
        quantity: ''
      },

      isShow: false
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    uni.setNavigationBarTitle({
      title: '我的小店'
    })
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.onShowClone3389()
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    uni.stopPullDownRefresh()
    this.initListParam()
    this.searchOrders()
  },
  /**
   * 页面上拉触底事件的处理函数
   */
  async onReachBottom() {
    const currentTab = this.currentTab
    this.current[currentTab] = this.current[currentTab] + 1

    const loginRes = await this.$handleUserLogin()
    if (!loginRes) return

    this.searchOrders()
  },
  methods: {
    /**
     * 生命周期函数--监听页面显示
     */
    onShowClone3389() {
      this.initListParam()
      const that = this
      uni.getStorage({
        key: 'salemenSender',

        success(_res) {
          if (that.orderIds.length > 0) {
            that.onOrderToZto()
          } else {
            that.updateOrder(that.id, 2)
          }

          uni.removeStorage({
            key: 'salemenSender',

            success(res) {
              console.log('salemenSender移出了')
            }
          })
        }
      })

      if (!app.globalData.store.getters || !app.globalData.store.getters.mobile) {
        return
      }

      this.searchOrders()
    },

    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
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

    async onMyGoods(e) {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      uni.navigateTo({
        url: 'pages/myGoods/myGoods'
      })
    },

    onShareOrder(e) {
      // if (!this.handleUserAuth()) return
      uni.navigateTo({
        url: 'pages/shareOrder/shareOrder'
      })
    },

    /**
     * 待处理订单列表查询
     */
    async searchOrders() {
      const currentTab = this.currentTab

      if (this.currentTotal[currentTab] >= this.total[currentTab]) {
        return
      }

      const param = {
        status: this.status,
        pageRequest: JSON.stringify({
          current: this.current[currentTab],
          pageSize: 10
        })
      }

      try {
        const res = await searchOrders(param)

        if (res.status) {
          var list = res.list

          for (var i = 0; i < list.length; i++) {
            list[i].newBuyerName = list[i].buyerName
            list[i].createDate = utils.formatTime(new Date(list[i].createDate))

            if (list[i].orderLineList.length > 1) {
              list[i].isMore = true
            } else {
              list[i].isMore = false
            }
          }

          this.currentTotal[currentTab] = this.currentTotal[currentTab] + list.length
          this.total[currentTab] = res.total
          this.list[currentTab] = this.list[currentTab].concat(list)
          this.loadOver[currentTab] = this.currentTotal[currentTab] >= this.list[currentTab].length
          this.setData({
            isEmpty: this.total[currentTab] !== 0
          })
          return
        }

        utils.showToast('加载失败', this.circle)
        uni.stopPullDownRefresh()
      } catch (e) {
        console.log('待确认订单列表查询catch：', e)
      }
    },

    /**
     * 切换tab标题
     */
    async titleFunc(e) {
      const index = parseInt(e.currentTarget.id)

      if (index === this.currentTab) {
        return
      }

      this.setData({
        currentTab: index,
        status: index + 1
      })

      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      this.initListParam()
      this.searchOrders()
    },

    /**
     * 取消、下单到中通
     */
    async determineOrCancel(e) {
      const that = this
      const id = parseInt(e.currentTarget.id)

      const _type = parseInt(e.target.dataset.type)

      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      if (_type === 0) {
        uni.showModal({
          title: '提示',
          content: '确定删除该订单吗？',
          cancelColor: '#333333',
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
              that.updateOrder(id, _type)
            } else if (res.cancel) {
              console.log('用户点击取消')
            }
          }
        })
        return
      }

      if (that.current) {
        that.setData({
          id
        })
        that.updateOrder(id, _type)
      }
    },

    // 批量下单到中通
    async onOrderToZto(e) {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      const param = {
        orderIds: JSON.stringify(this.orderIds)
      }
      console.log(this.orderIds)
      const res = await batchOrderToZto(param)

      try {
        if (res.status) {
          // 批量下单成功
          this.orderSuccess() // 初始化变量

          this.initListParam() // 刷新列表

          this.searchOrders()
          this.setData({
            checked: [],
            orderToZto: 0
          })
          return
        } // 没有默认寄件人

        if (res.statusCode === 5004) {
          this.defaultSender()
          return
        }

        utils.showToast('下单失败', this.circle)
      } catch (e) {
        console.log('批量下单失败', e)
      }
    },

    // 选择一项
    selectFunc(e) {
      const index = parseInt(e.currentTarget.id)
      const checked = this.checked[index]
      const orderIds = this.orderIds
      const orderId = this.list[this.currentTab][index].id
      const count = checked ? this.orderToZto - 1 : this.orderToZto + 1

      if (!checked) {
        orderIds.push(orderId)
      } else {
        const id = orderIds.indexOf(orderId)
        orderIds.splice(id, 1)
      }

      this.checked[index] = !checked

      this.setData({
        orderToZto: count,
        All: count !== 0,
        orderIds: this.orderIds
      })
    },

    // 全选
    selectAllFunc() {
      const that = this
      const currentTab = that.currentTab

      if (that.isSelect) {
        return
      }

      const array = that.list[currentTab]
      const length = array.length
      const orderToZto = that.orderToZto
      const orderIds = that.orderIds
      let bool = 0
      that.checked.forEach((item, i) => {
        if (item) {
          ++bool
        }
      })
      array.forEach((item, i) => {
        orderIds.push(item.id)
        that.checked[i] = !!(bool < length || !orderToZto)
        that.setData({
          isSelect: true
        })
      })
      that.setData({
        isSelect: false,
        orderToZto: bool < length || !orderToZto ? length : 0,
        orderIds: bool < length || !orderToZto ? orderIds : []
      })
    },

    // 已处理 取消订单
    async onCancelOrder(e) {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      uni.showModal({
        title: '提示',
        content: '确认是否取消该订单',
        cancelColor: '#333333',
        confirmColor: '#0659EE',
        success: async _res => {
          if (_res.confirm) {
            const index = parseInt(e.currentTarget.id)
            const param = {
              orderIds: this.list[1][index].id
            }
            const res = await batchCancelOrder(param)

            try {
              if (res.status) {
                utils.showToast('取消订单成功') // 初始化变量

                this.initListParam() // 刷新列表

                this.searchOrders()
              } else {
                utils.showToast(res.result, this.circle)
              }
            } catch (e) {
              console.log('取消订单失败', e)
            }
          } else if (res.cancel) {
            console.log('用户点击取消')
          }
        }
      })
    },

    /**
     * bbk_updateOrder接口
     */
    async updateOrder(id, _type) {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      const currentTab = this.currentTab
      const param = {
        orderId: this.list[currentTab][id].id,
        status: _type
      }
      const res = await bbk_updateOrder(param)

      try {
        if (res.status) {
          if (_type === 2) {
            // 下单成功
            this.orderSuccess()
          } // 初始化变量

          this.initListParam() // 刷新列表

          this.searchOrders()
          return
        } // 没有默认寄件人

        if (res.statusCode === 5004) {
          this.defaultSender()
        }
      } catch (e) {
        console.log(e)
      }
    },

    /**
     * 拨打电话
     */
    makeMobileFunc(e) {
      const currentTab = this.currentTab
      const id = parseInt(e.currentTarget.id)
      const array = this.list[currentTab][id]
      const mobile = array.buyerMobile ? array.buyerMobile : array.buyerPhone
      uni.makePhoneCall({
        phoneNumber: mobile
      })
    },

    getWidthHeight(e) {
      uni.getSystemInfo({
        success(res) {
          console.log(res)
        }
      })
    },

    isMoreFunc(e) {
      const currentTab = this.currentTab
      const index = parseInt(e.currentTarget.id)
      const list = this.list[currentTab]

      if (list[index].orderLineList.length > 1) {
        this.list[currentTab] = !list[currentTab][index].isMore
      }
    },

    // 初始化current、currentTotal、total、list参数
    initListParam() {
      const currentTab = this.currentTab
      this.list[currentTab] = []
      this.total[currentTab] = 1
      this.currentTotal[currentTab] = 0
      this.current[currentTab] = 1
      this.setData({
        orderToZto: 0,
        checked: []
      })
    },

    // 没有默认寄件人
    defaultSender() {
      uni.showModal({
        title: '提醒',
        content: '你还没有默认寄件人,请设置默认寄件人',
        showCancel: false,
        confirmText: '确定',
        cancelColor: '#333333',
        confirmColor: '#0659EE',
        success(_res) {
          if (_res.confirm) {
            setTimeout(() => {
              uni.navigateTo({
                url: '/pagesActivity/sendAddressBook/sendAddressBook'
              })
            }, 400)
          }
        }
      })
    },

    // 下单成功
    orderSuccess() {
      uni.showModal({
        title: '下单成功',
        content: '中通快递小哥将在1小时内与您联系，请保持手机畅通',
        showCancel: false,
        confirmText: '确定',
        cancelColor: '#333333',
        confirmColor: '#0659EE'
      })
    },

    openCloseFunc() {
      console.log('占位：函数 openCloseFunc 未声明')
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    }
  }
}
</script>
<style>
.top {
  width: 100%;
  padding: 20rpx;
  font-size: 0;
  box-sizing: border-box;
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

.item {
  display: inline-block;
  width: calc((100% - 20rpx) / 2);
  height: 200rpx;
  border-radius: 8rpx;
  background-color: #fff;
}

.item:nth-child(2) {
  margin-left: 20rpx;
}

.img1 {
  display: block;
  width: 80rpx;
  height: 80rpx;
  margin: 40rpx auto 10rpx;
}

.top-title {
  font-size: 32rpx;
  text-align: center;
}

.shopping {
  position: relative;
  width: 100%;
  font-size: 0;
  background-color: #fff;
}

.shopping-title.open_type {
  display: inline-block;
  width: 50%;
  height: 78rpx;
  line-height: 78rpx;
  text-align: center;
  font-size: 28rpx;
  box-sizing: border-box;
  border-bottom: 1px solid #d9d9d9;
}

.tab-title-curr.open_type {
  color: #0659ee;
  border-bottom: 4rpx solid #0659ee;
}

.img2 {
  display: inline-block;
  width: 34rpx;
  height: 34rpx;
  vertical-align: middle;
  margin-right: 12rpx;
}

.shopping-icon {
  position: absolute;
  right: 0;
  top: 0;
  height: 100%;
  width: 90rpx;
}

.icon {
  position: absolute;
  top: 18rpx;
  left: 35rpx;
  width: 36rpx;
  height: 36rpx;
}

.bottom,
.bottom1 {
  width: 100%;
  padding-bottom: 110rpx;
}

.bottom1 {
  width: 100%;
}

.info {
  position: relative;
  color: #969696;
  font-size: 24rpx;
  margin: 20rpx 0 0 20rpx;
}

.temp {
  margin-top: 20rpx;
  font-size: 24rpx;
  box-sizing: border-box;
  background-color: #fff;
}

.temp-top {
  background-color: #fafafa;
  box-sizing: border-box;
}

.temp-item {
  padding: 10rpx 30rpx;
  box-sizing: border-box;
}

.temp-box {
  display: inline-block;
  width: 100%;
}

.temp-text {
  color: #333;
  position: relative;
  display: inline-block;
  width: calc(100% - 120rpx);
  line-height: 30rpx;
  box-sizing: border-box;
}

.self-name {
  padding-right: 65rpx;
}

.temp-name {
  display: inline-block;
  position: relative;
}

.self {
  position: absolute;
  top: 0;
  right: -65rpx;
  width: 60rpx;
  height: 30rpx;
  line-height: 30rpx;
  text-align: center;
  border-radius: 10rpx;
  font-size: 20rpx;
  color: #fff;
  background-color: #ff9515;
}

.arrowb {
  width: 30rpx;
  height: 16rpx;
}

.btn-bottom {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 3;
  height: 100rpx;
  background-color: #fff;
  display: flex;
  align-items: center;
  box-shadow: 0 0 8rpx 0 #e6e6e6;
}

.selectOrder {
  flex: 1;
  padding-left: 71rpx;
  font-size: 28rpx;
  vertical-align: middle;
  box-sizing: border-box;
}

.icon-box1 {
  position: absolute;
  left: -20rpx;
  top: 50%;
  margin-top: -27rpx;
  width: 54rpx;
  height: 54rpx;
}

.icon-box2 {
  position: absolute;
  top: 0;
  left: 0;
  right: 30rpx;
  width: 150rpx;
  height: 100rpx;
}

.icon {
  position: absolute;
  left: 20rpx;
  top: 50%;
  margin-top: -15rpx;
}

.btn240 {
  margin: 0 30rpx;
  width: 200rpx;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 32rpx;
  border-radius: 10rpx;
  padding: 0;
}

.btn240::after {
  border: none;
  border-radius: 0;
}

.noAll {
  height: 100rpx;
  line-height: 93rpx;
}

.isAll {
  color: #0f92f4;
}

.number {
  color: #999;
  float: right;
}

.time {
  display: flex;
  align-items: center;
  padding: 0 30rpx;
  height: 80rpx;
  color: #666;
  box-sizing: border-box;
}

.bottom-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14rpx 30rpx;
  box-sizing: border-box;
  font-size: 26rpx;
}

.flex-align-center {
  display: flex;
  align-items: center;
}

.name {
  margin-right: 16rpx;
  color: #666;
}

.mobile {
  color: #0659ee;
}

.btn1,
.btn2,
.btn3,
.btn4 {
  display: inline-block;
  padding: 0;
  width: 180rpx;
  height: 52rpx;
  line-height: 52rpx;
  text-align: center;
  margin-left: 10rpx;
  font-size: 28rpx;
  border: none;
}

/* info  */

.info-container {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 20;
  width: 100%;
  height: 100%;
  padding: 0 95rpx;
  box-sizing: border-box;
}

.info-content {
  margin: 45% auto;
  padding: 50rpx 50rpx 30rpx;
  border-radius: 10rpx;
  background-color: #fff;
  opacity: 1;
}

.info-title {
  font-size: 36rpx;
  text-align: center;
  color: #333;
}

.info-text {
  font-size: 28rpx;
  margin: 38rpx 0 40rpx;
}

.info-button {
  height: 64rpx;
  line-height: 64rpx;
  font-size: 32rpx;
  color: #fff;
  background-color: #1c8cfc;
}
</style>
