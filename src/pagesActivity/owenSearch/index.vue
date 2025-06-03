<template>
  <block>
    <view class="phoneSearch">
      <view class="search-area">
        <view v-if="showTips" class="tipswrap">
          <text>提示：仅支持查询您在该商家下打单发货的订单</text>
          <image src="https://fscdn.zto.com/fs41/M02/E6/45/CgRRbWdRCdqACijdAAAClKb44X0690.png" @click="onClosedTips" />
        </view>
        <view class="search-zone">
          <view class="search-inner">
            <image
              class="searchImage"
              src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/eda51f4b59a54865a19ccf25c16f9d48.png"
            ></image>
            <input
              v-model.trim="inputValue"
              type="text"
              class="searchInput"
              :focus="focusInput"
              placeholder="请输入收寄件人手机号查询"
            />
            <view v-if="inputValue" class="clearImage" @tap.stop="clearInput">
              <image src="https://fscdn.zto.com/fs41/M04/73/11/CgRReWOpSWeAE-hPAAAFszMVGsw806.png"></image>
            </view>
          </view>
          <view v-if="inputValue" class="search-Btn" @tap.stop="handleSearch">搜索</view>
        </view>
      </view>
      <view class="content-list" :style="{ paddingTop: showTips ? '100rpx' : '20rpx' }">
        <scroll-view class="scroll-view" :scroll-y="true">
          <view v-for="(item, index) in orderList" :key="index" class="orderItem">
            <view class="orderCon">
              <view class="orderDetail">
                <view class="flexBetween">
                  <view class="billCode flexBetween" @tap.stop.prevent="copyValue(item.billCode)">
                    <image class="ztoLogo" :src="getExpressImage(item.expressNo)"></image>
                    <text class="billCode-num">{{ item.billCode || '' }}</text>
                    <image
                      v-if="item.billCode"
                      class="copy"
                      src="https://fscdn.zto.com/fs41/M03/0E/53/CgRRbWZrrWOABpK1AAABht5MBKQ458.png"
                    ></image>
                  </view>
                  <view v-if="item.statusName" class="state">{{ item.statusName }}</view>
                </view>
                <view class="userInfo">
                  <view class="name ellipsis">{{ item.sendAddress.name }}</view>
                  <view class="phone ellipsis">{{ item.sendAddress.mobile }}</view>
                </view>
                <view class="address">
                  {{ item.sendAddress.prov }}{{ item.sendAddress.city }}{{ item.sendAddress.area
                  }}{{ item.sendAddress.address }}
                </view>
              </view>
              <view v-if="item.billCode" class="orderState">
                <view class="operationBtn">
                  <button class="share-btn" open-type="share" :data-item="item">分享</button>
                  <view class="seeLogistics" @tap="onExpress(item)">查看物流</view>
                </view>
              </view>
            </view>
          </view>
          <view v-if="orderList.length === 0 && !isLogin" class="noData">
            <image src="https://fscdn.zto.com/fs21/M00/35/6A/CgRRhGFNaWKADJcoAACmLfaOt1w378.png"></image>
            <view v-if="inputValue">未查询到快递数据，请核对该手机号是否正确</view>
            <view v-else>请输入收寄件人手机号查询</view>
          </view>
        </scroll-view>
        <view v-if="orderList.length !== 0">
          <view v-if="loadOver" class="loadOver">数据已加载完全</view>
          <view v-if="!loadOver" class="loadOver">上拉加载更多...</view>
        </view>

        <view v-if="isLogin" class="noLoginBox">
          <image
            src="https://fscdn.zto.com/fs41/M05/80/F9/CgRReWTr_jKAJHb6AAAQuqV2jTM034.png"
            class="loginBckIco"
          ></image>
          <view class="loginText">请登录后查看订单详情</view>
          <button class="btn240" type="primary" @tap="handleToLogin">登录</button>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
import vanPopup from '@/components/popup/index'
import timePicker from '../../components/time-picker/index'
import { querySearchingCodeOrderListApi } from '@/api/abnormal/abnormalApi'

const utils = require('../../utils/util')

const app = getApp()
export default {
  components: {
    timePicker,
    vanPopup
  },
  mixins: [],
  data() {
    return {
      expressList: {
        ZTO: 'https://fscdn.zto.com/fs41/M0B/79/4D/CgRReWZrnG2AFowzAAAjx1W65n0687.png',
        YD: 'https://fscdn.zto.com/fs41/M05/0A/91/CgRRbWZrmdmADIfRAAAgZVcmS3I130.png',
        ST: 'https://fscdn.zto.com/fs41/M07/79/56/CgRReWZrnLCAXA4XAAAXyVWuEqc960.png',
        SF: 'https://fscdn.zto.com/fs41/M05/0B/05/CgRRbWZrnUqAA4lBAAAYzF-Gljw406.png',
        ZJS: 'https://fscdn.zto.com/fs41/M03/79/3A/CgRReWZrm92AOogcAAAjlA-vcKI230.png',
        BEST: 'https://fscdn.zto.com/fs41/M00/7B/4A/CgRReWZrpqyAWTv9AAAbcOQK618614.png',
        EMS: 'https://fscdn.zto.com/fs41/M03/7A/8B/CgRReWZrpB2AadfhAAAaIty66a0225.png',
        YT: 'https://fscdn.zto.com/fs41/M01/0A/C0/CgRRbWZrm1KAAdbhAAAbuawV_rw321.png',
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
      isShowPrompt: true,
      // 导航栏
      isSelectedDate: '',
      // 日期
      billCode: '',
      // 运单号
      isSearch: false,
      // 是否搜索
      orderList: [],
      // 订单列表
      current: 1,
      // 当前页数
      total: 0,
      // 数据总条数
      isLogin: true,
      inputValue: '',
      // 授权弹窗
      loadOver: false, // 数据是否全部加载
      encryptId: '',
      showTips: true
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    if (options.encryptId) {
      this.encryptId = options.encryptId
    }
    if (options.searchKey) {
      this.inputValue = searchKey
    }
  },
  /**
   * 生命周期函数--监听页面显示
   */
  async onShow() {
    this.focusInput = true
    const loginRes = await this.$handleUserLogin()
    this.isLogin = !loginRes
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    this.setData({
      // 订单列表
      current: 1,
      // 当前页数
      total: 0,
      // 数据总条数
      loadOver: false
    })
    this.searchOrderList()
    uni.stopPullDownRefresh()
  },
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    if (this.loadOver) return false
    this.current++
    this.searchOrderList()
  },
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage(e) {
    if (e.from === 'button') {
      const item = e.target.dataset.item
      return {
        title: `运单号：${item.billCode}`,
        path: `/pagesPackage/orderWay/index?billCode=${item.billCode}&expressNo=${item.expressNo}&phone=${item.sendAddress.mobile}`,
        imageUrl: 'https://fscdn.zto.com/fs21/M00/8D/21/CgRRhWOYR36ANdBgAALfPM5H5Xc441.png',
        success(res) {
          console.log('res', res)
        }
      }
    }
  },
  methods: {
    onClosedTips() {
      this.showTips = false
    },
    handleSearch() {
      this.firstPageOrderList()
    },
    clearInput() {
      this.$nextTick(() => {
        this.inputValue = ''
      })
    },
    getExpressImage(expressNo) {
      return this.expressList[expressNo]
    },
    async handleToLogin() {
      const loginRes = await this.$handleUserLogin()
      if (loginRes) {
        this.isLogin = !app.globalData.store.getters.mobile
        this.firstPageOrderList()
      }
    },
    // 关闭页面提示信息
    closePrompt() {
      uni.setStorageSync('isShowPrompt', 'close')
      this.setData({
        isShowPrompt: false
      })
    },

    // 查看物流
    onExpress(item) {
      if (item.billCode) {
        uni.navigateTo({
          url: `/pagesPackage/orderWay/index?billCode=${item.billCode}&expressNo=${item.expressNo}&phone=${item.sendAddress.mobile}`
        })
      }
    },

    // 运单号查询失去焦点
    billCodeBlur() {
      this.firstPageOrderList()
    },
    firstPageOrderList() {
      this.current = 1
      this.loadOver = false
      this.searchOrderList()
    },
    // 查询订单
    async searchOrderList() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return
      uni.showLoading()
      const params = {
        mobile: this.inputValue,
        current: this.current,
        pageSize: 10,
        encryptId: this.encryptId
      }
      try {
        querySearchingCodeOrderListApi(params).then(res => {
          if (res.status) {
            if (res.list) {
              uni.hideLoading()
              if (this.current === 1) {
                this.orderList = res.list
              } else {
                this.orderList = [...this.orderList, ...res.list]
              }
              this.total = res.total
              this.loadOver = this.total <= this.orderList.length
              uni.hideLoading()
            }
          } else {
            uni.hideLoading()
            uni.showToast({
              title: res.message,
              icon: 'none'
            })
            this.orderList = []
          }
        })
      } catch (error) {
        uni.hideLoading()
        this.orderList = []
      }
    },

    copyValue(value) {
      utils.copyValue(value)
      console.log('占位：函数 copyValue 未声明')
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    }
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
