<template>
  <block>
    <view class="wrapper">
      <view class="shop-info">
        <view class="shop-cell">
          <view class="shop-cell-left">
            <image
              class="shop-icon"
              src="https://fscdn.zto.com/fs8/M04/8F/54/CgRUnWOFpMSAFipuAAAbnU429IM874.png"
            ></image>
            <text class="shop-text">店铺信息</text>
          </view>
          <view class="shop-cell-right" @tap="selectShop">
            <text class="shop-name" :class="shopInfo.shopName ? 'hasShop' : ''">{{
              shopInfo.shopName ? shopInfo.shopName : '选择店铺'
            }}</text>
            <image
              class="right-icon"
              mode="aspectFit"
              src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
            ></image>
            <!-- <i-icon type="enter"
                    :size="30"
                    color="#999"
                    class="enter" /> -->
          </view>
        </view>
      </view>
      <!-- 寄件信息编辑 -->
      <i-address-card class="send" :address="send" @info="toEditSendInfo" @book="toSendAddressBook"> </i-address-card>

      <view class="shopList">
        <view class="shopListTitle">
          <view class="shopPromptText">商品信息</view>
          <view class="addShopBtn" @tap="addMyShop">添加我的商品</view>
        </view>

        <!-- 商品列表 -->
        <view v-for="(item, index) in shopList" :key="index" class="shopBox">
          <view class="shopConBox">
            <image
              :src="item.image ? item.image : 'https://fscdn.zto.com/fs21/M01/6F/D4/CgRRhWOX1_KAIo3SAAAj7Stq35g783.png'"
              class="shopImage"
            >
            </image>
            <view class="shopName">
              <view class="shopNameText">{{ item.description }}</view>
              <view class="operation">
                <!-- 删除按钮 -->
                <view class="shopPrice">￥{{ item.price }}</view>
                <image
                  src="https://fscdn.zto.com/fs21/M03/35/35/CgRRhGOX2zqAAFHlAAAG3440C_c430.png"
                  class="deleteBtn"
                  @tap="handleDeleteShop(index)"
                ></image>
              </view>
            </view>
          </view>
        </view>

        <view class="shopNameBox">
          <!-- <image src="/static/images/shop_name.png"
                 class="shopNameIco"></image> -->
          <input
            placeholder="商品名称，不超过20个字"
            :value="shopName"
            maxlength="20"
            class="shopNameInput"
            @input="inputFunc"
          />
          <image
            :src="shopName ? 'https://fscdn.zto.com/fs21/M02/6F/8D/CgRRhWOX1nuAYshoAAAG3uH-wv0076.png' : ''"
            class="shopNameIco"
            @tap="handleDeleteInput"
          ></image>
        </view>
      </view>

      <view class="shopList pickupType-view">
        <view class="shopListTitle" :class="downOrderType === 2 && 'noBorder'">
          <view class="shopPromptText">合作模式</view>
          <view class="cooperat-type">
            <view class="cooperat-type-index" :class="downOrderType === 1 && 'active'" @click="onSelectType(1)"
              >中通优惠寄</view
            >
            <view class="cooperat-type-index" :class="downOrderType === 2 && 'active'" @click="onSelectType(2)"
              >网点线下</view
            >
          </view>
        </view>

        <view v-if="downOrderType === 1" class="">
          <view class="item-type-title">取件类型</view>
          <view
            v-for="(item, index) in pickupList"
            :key="index"
            class="item-type"
            :class="item.value === schedulePickUpTimeRangeType && 'checked'"
            @click="onSelectPickUpType(item)"
          >
            <text class="item-type-left">{{ item.title }}</text>
            <text class="item-type-info">{{ item.info }}</text>
            <img
              v-if="schedulePickUpTimeRangeType === item.value"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:701f95ea8ecf45d3923f013def45d2aa.png"
              class="checked-icon"
            />
          </view>
        </view>
      </view>
      <view v-if="grayForCMiniOrder && downOrderType === 1" class="shopList">
        <view class="auto-pass">
          <view class="auto-pass-col">
            <view class="auto-pass-left">自动通过审核 </view>
            <view class="auto-pass-right">
              <switch
                :checked="autoAuditPass"
                color="#006aff"
                style="transform:scale(0.9)"
                @change="switchChange"/></view
          ></view>
          <view v-if="autoAuditPass" class="auto-pass-tips">客户扫码下单后，系统自动审核通过并下单成功</view>
          <view v-else class="auto-pass-tips">客户扫码下单后，需您确认审核通过，才会下单成功</view>
        </view>
      </view>

      <!-- 底部‘邀请客户填写地址’项 -->
      <view class="page-footer">
        <button
          class="authWxLogin invitationBtn"
          :disabled="!shopInfo.shopName || !send.phone"
          @tap="handleInvitationUser"
        >
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>邀请客户填写地址</view>
        </button>
      </view>
    </view>

    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="closeAuthPopup"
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

    <!-- 海报弹窗 -->
    <van-popup
      :show="posterVisible"
      custom-class="popup"
      @touchmove.native.stop.prevent="touchmove"
      @close="cancelPoster"
      @click-overlay="cancelPoster"
    >
      <view class="posterPrinterTotol">
        <view class="posterImageBox">
          <image :src="cardImageUrl" class="posterImage"></image>
        </view>
        <view class="buttonBox">
          <view class="buttonBoxList">
            <view class="cancelPoster" @tap="cancelPoster">取消</view>
            <view class="savePoster" @tap="savePoster">保存</view>
          </view>
        </view>
      </view>
    </van-popup>

    <canvasdrawer :painting="painting" @getImage="eventGetImage"></canvasdrawer>

    <canvas class="canvas-code" canvas-id="myQrcode" style="background: #fff; width: 200px; height: 200px" />
    <single-picker
      ref="singlePicker"
      :list="shopNameList"
      :selectDefault="selectDefault"
      @confirm="selectShopHandle"
    ></single-picker>
    <!-- 分享弹窗 -->
    <van-popup
      :show="invitationVisible"
      custom-class="invitePopup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeInvitationPopup"
      @click-overlay="closeInvitationPopup"
    >
      <view class="invitationPrinterTotol">
        <view class="invitationPrinterTotolTitle">选择邀请方式</view>
        <view class="grayBackground">
          <view class="invatationBox">
            <button class="shareBtn" @tap="sharePoster">
              <image
                src="https://fscdn.zto.com/fs41/M04/81/18/CgRReWTsC4WAE-eRAAAGP-eaq7c231.png"
                class="poster"
              ></image>
              <view class="invitationTotolText">分享海报邀请</view>
            </button>

            <button open-type="share" class="shareBtn">
              <image
                src="https://fscdn.zto.com/fs41/M04/12/5E/CgRRbWTr_YeAYZ1UAAAFyWlShbY163.png"
                class="poster"
              ></image>
              <view class="invitationTotolText">分享链接邀请</view>
            </button>
          </view>
        </view>

        <view class="cancelPop" @tap="closeInvitationPopup">取消</view>
      </view>
    </van-popup>
    <privacy-pop></privacy-pop>
  </block>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import iIcon from '@/components/icon/index'
import iAddressCard from '../components/addressCard/index'
import vanPopup from '@/components/popup/index'
import canvasdrawer from '../components/canvasdrawer/canvasdrawer'
import singlePicker from '../components/single-picker/index'
// pages/invitationPlaceOrder/index.js
import {
  getDefaultSendAddress,
  wxGetUserInfo,
  login,
  generateShevlesNo,
  addShevles,
  base64src,
  bbkAddOrUpdateProduct
} from '../../utils/service'
import { canSupportTwoHourOrderApi } from '@/api/billActivity/activityApi'
import { getDefaultShopInfo } from '@/api/userInfo'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import { showTip } from '@/utils/util'

const app = getApp()
const utils = require('../../utils/util')

const TYPE_ENUMS = {
  DAILY: 1, // 当日取
  REGULAR: 2 // 定时取
}

export default {
  components: {
    PrivacyPop,
    iAddressCard,
    vanPopup,
    canvasdrawer,
    iIcon,
    singlePicker
  },
  data() {
    return {
      autoAuditPass: true,
      pickupOptionDateType: '',
      downOrderType: 2,
      schedulePickUpTimeRangeType: 1,
      pickupList: [
        {
          title: '当日取',
          info: '下单后业务员联系您预约取件时间',
          value: TYPE_ENUMS.DAILY
        },
        {
          title: '定时取',
          info: '客户下单后最近2小时取件',
          value: TYPE_ENUMS.REGULAR
        }
      ],
      shopInfo: {},
      shopInfoList: [],
      shopNameList: [],
      send: {},
      authVisible: false,

      // 授权弹窗
      invitationVisible: false,

      // 分享弹窗
      shopList: [],

      // 商品列表
      shopName: '',

      // 商品名称
      shevlesCode: '',

      // 商品货架编号
      cardImageUrl: '',

      // 海报路径
      painting: {},

      // 画图
      posterVisible: false,

      receive: '',
      isSave: false,
      userInfo: null,
      selectDefault: 0,
      grayForCMiniOrder: false,
      statusCode: 200,
      timeRangeList: []
    }
  },
  computed: {
    ...mapGetters(['inDiscountBillActivity'])
  },
  watch: {
    send: {
      handler(val) {
        this.canSupportTwoHourOrder()
      },
      immediate: true,
      deep: true
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    if (!app.globalData.store.getters || !app.globalData.store.getters.mobile) {
      return
    }

    const sendAddress = uni.getStorageSync('invitationOrderSend')
    this.getDefaultShopList()
    if (sendAddress) {
      this.setData({
        send: sendAddress
      })
    } else {
      // 获取默认寄件人
      this.getDefaultSendAddress()
    }
    this.initDiscountBillActivityInfo()
    this.canSupportTwoHourOrder()
    setTimeout(() => {
      this.downOrderType = this.inDiscountBillActivity ? 1 : 2
      this.grayForCMiniOrder =
        (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForCMiniOrder) || false
    })
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    // 加载未打单的订单数据（‘寄快递’页面的数据）
    const orderData = uni.getStorageSync('orderData')

    if (orderData.send) {
      this.setData({
        send: orderData.send,
        receive: orderData.receive
      })
    }
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.onShowClone3389()
    const pages = getCurrentPages()
    const currPage = pages[pages.length - 1]
    if (currPage.data.shopList == undefined || currPage.data.shopList == '') {
    } else {
      this.shopList = currPage.data.shopList
      console.log(this.shopList)
    }
    const sendAddress = uni.getStorageSync('invitationOrderSend')
    // this.shopList = uni.getStorageSync('invitationOrderSendGoods');
    if (sendAddress) {
      this.setData({
        send: sendAddress
      })
    } else {
      // 获取默认寄件人
      this.getDefaultSendAddress()
    }
  },
  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {},
  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {},
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {},
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {},
  /**
   * 分享 --- 用户点击右上角触发或者open-type="share"的button被点击触发
   */
  onShareAppMessage(e) {
    console.log(e)
    const idList = []
    const shopList = this.shopList
    const value = this.shopName
    const that = this
    for (let i = 0; i < shopList.length; i++) {
      idList.push(shopList[i].id)
    }
    if (value) {
      bbkAddOrUpdateProduct({
        price: '0.00',
        image: '',
        description: value,
        name: value.length >= 6 ? value.substring(0, 6) : value
      }).then(res => {
        if (res.status) {
          idList.push(res.result)
          addShevles({
            shopId: that.shopInfo.shopId,
            shevlesCode: that.shevlesCode,
            productIds: `[${idList}]`,
            wechatSellerPhoto: that.userInfo.avatarUrl,
            wechatSellerNick: that.userInfo.nickName,
            senderName: that.send.name,
            senderMobile: that.send.phone,
            senderProv: that.send.province,
            senderCity: that.send.city,
            senderCountry: that.send.district,
            senderAddress: that.send.address,
            downOrderType: this.downOrderType,
            pickupOptionDateType: this.downOrderType == 2 ? '' : 1,
            schedulePickUpTimeRangeType: this.downOrderType == 1 ? this.schedulePickUpTimeRangeType : '',
            autoAuditPass: that.autoAuditPass
          })
        }
      })
    } else {
      addShevles({
        shopId: that.shopInfo.shopId,
        shevlesCode: that.shevlesCode,
        productIds: `[${idList}]`,
        wechatSellerPhoto: that.userInfo.avatarUrl,
        wechatSellerNick: that.userInfo.nickName,
        senderName: that.send.name,
        senderMobile: that.send.phone,
        senderProv: that.send.province,
        senderCity: that.send.city,
        senderCountry: that.send.district,
        senderAddress: that.send.address,
        downOrderType: this.downOrderType,
        pickupOptionDateType: this.downOrderType == 2 ? '' : 1,
        schedulePickUpTimeRangeType: this.downOrderType == 1 ? this.schedulePickUpTimeRangeType : '',
        autoAuditPass: that.autoAuditPass
      })
    }
    console.log('---path:', `/pages/index/index?shevlesCode=${this.shevlesCode}`)
    console.log('this.grayForCMiniOrder===>', app.globalData.store.getters.grayMap)
    const path =
      app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForCMiniOrder
        ? `/my/openZtoMiniProgram/index?shevlesCode=${this.shevlesCode}`
        : `/pages/index/index?shevlesCode=${this.shevlesCode}`
    this.setData({
      invitationVisible: false
    })
    return {
      title: `${this.userInfo.nickName} 邀请您下单`,
      imageUrl: 'https://fscdn.zto.com/fs21/M02/73/11/CgRRhWOX5qiAfoomABJjCoYhLys099.png',
      path
    }
  },
  methods: {
    ...mapActions(['initDiscountBillActivityInfo']),
    switchChange(e) {
      this.autoAuditPass = e.detail.value
    },
    getSenderInfo(address) {
      console.log(address)
      this.$nextTick(() => {
        this.send = address
      })
    },
    onSelectType(index) {
      if (!this.inDiscountBillActivity) {
        uni.navigateTo({
          url: '/pagesActivity/discountActivity/index'
        })
        return
      }
      this.downOrderType = index
      if (index === 2) {
        this.schedulePickUpTimeRangeType = ''
        this.pickupOptionDateType = ''
      } else {
        // this.autoAuditPass = true
        this.schedulePickUpTimeRangeType = 1
      }
    },
    onSelectPickUpType(item) {
      const { address, province, city, district } = this.send
      if (!address || !province || !city || !district) {
        showTip('请先输入寄件地址', '', 2000)
        return
      }
      if (
        item.value === TYPE_ENUMS.REGULAR &&
        this.timeRangeList.length <= 0 &&
        ['902', 902].includes(this.statusCode)
      ) {
        showTip('当前地址暂不支持定时取服务，请选用当日取服务', '', 2000)
        return
      }
      if (item.value === TYPE_ENUMS.REGULAR && this.timeRangeList.length <= 0) {
        showTip('当前地址暂不支持定时取业务', '', 2000)
        return
      }

      this.schedulePickUpTimeRangeType = item.value
    },
    selectShopHandle(e) {
      console.log(e)
      this.shopInfo = this.shopInfoList[e]
      uni.setStorageSync('inviteShopInfo', e)
      this.selectDefault = e
    },
    // 获取店铺
    getDefaultShopList() {
      getDefaultShopInfo({}).then(res => {
        if (res.status) {
          this.shopInfoList = res.result
          this.shopNameList = res.result.map(item => item.shopName)
          this.selectDefault = uni.getStorageSync('inviteShopInfo') || 0
          this.shopInfo = this.shopInfoList[this.selectDefault]
          console.log('this.shopNameList', this.shopNameList)
        } else {
        }
      })
    },
    // 选择店铺
    selectShop() {
      this.$refs.singlePicker.open()
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShowClone3389() {
      this.getShareCode()
      console.log('shareUserInfo', uni.getStorageSync('shareUserInfo'))
      if (!uni.getStorageSync('shareUserInfo')) {
        uni.setStorageSync('shareUserInfo', {
          avatarUrl:
            'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
          nickName: '微信用户'
        })
      }
      this.userInfo = uni.getStorageSync('shareUserInfo')
      console.log(this.userInfo)
    },

    // 分享海报邀请
    async sharePoster() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      const idList = []
      const shopList = this.shopList
      const that = this
      const value = this.shopName // 商品id列表
      for (let i = 0; i < shopList.length; i++) {
        idList.push(shopList[i].id)
      }

      uni.showLoading({
        title: '海报正在生成中...',
        mask: true
      }) // 商品名称

      if (value) {
        const shopData = await bbkAddOrUpdateProduct({
          price: '0.00',
          image: '',
          description: value,
          name: value.length >= 6 ? value.substring(0, 6) : value
        })

        if (shopData.status) {
          idList.push(shopData.result)
        }
      } // 发送用户创建分享记录
      console.log('userInfo', that.userInfo)
      addShevles({
        shopId: that.shopInfo.shopId,
        shevlesCode: that.shevlesCode,
        productIds: `[${idList}]`,
        wechatSellerPhoto: that.userInfo.avatarUrl,
        wechatSellerNick: that.userInfo.nickName,
        senderName: that.send.name,
        senderMobile: that.send.phone,
        senderProv: that.send.province,
        senderCity: that.send.city,
        senderCountry: that.send.district,
        senderAddress: that.send.address,
        downOrderType: this.downOrderType,
        pickupOptionDateType: this.downOrderType == 2 ? '' : 1,
        schedulePickUpTimeRangeType: this.downOrderType == 1 ? this.schedulePickUpTimeRangeType : '',
        autoAuditPass: this.autoAuditPass
      })
        .then(shevlesRes => {
          if (shevlesRes.status) {
            const base64Data = `data:image/png;base64,${shevlesRes.result}`
            base64src(base64Data, filePath => {
              console.log(shopList)
              const obj = {
                width: 345,
                height: 570,
                views: [
                  {
                    type: 'image',
                    url: 'https://fscdn.zto.com/fs8/M05/08/14/CgRfYWOZPruARYfHAAQluLy3FLM629.png',
                    top: 0,
                    left: 0,
                    width: 345,
                    height: 570
                  },
                  {
                    type: 'image',
                    url: that.userInfo.avatarUrl,
                    borderRadius: '50%',
                    top: 34,
                    left: 30,
                    width: 32,
                    height: 32
                  },

                  {
                    type: 'text',
                    content: `${that.userInfo.nickName}邀请您下单`,
                    fontSize: 14,
                    color: '#2F5EB0',
                    textAlign: 'left',
                    top: 42,
                    left: 75
                  },
                  {
                    type: 'image',
                    url: 'https://fscdn.zto.com/fs8/M05/BD/30/CgRfYWOOoKCAO2dbAAjCyEyuoio487.png',
                    top: 80,
                    left: 30,
                    width: 288,
                    height: 305
                  },
                  {
                    type: 'image',
                    url:
                      shopList.length > 0
                        ? shopList[0].image
                          ? shopList[0].image
                          : 'https://fscdn.zto.com/fs21/M01/6F/D4/CgRRhWOX1_KAIo3SAAAj7Stq35g783.png'
                        : 'https://fscdn.zto.com/fs21/M01/6F/D4/CgRRhWOX1_KAIo3SAAAj7Stq35g783.png',
                    top: 420,
                    left: 30,
                    width: 50,
                    height: 50
                  },
                  {
                    type: 'image',
                    url: filePath,
                    top: 110,
                    left: 50,
                    width: 245,
                    height: 245
                  },
                  {
                    type: 'text',
                    content:
                      shopList.length > 0
                        ? shopList[0].name
                        : value
                        ? value.length >= 6
                          ? value.substring(0, 6)
                          : value
                        : '暂无商品名称',
                    fontSize: 14,
                    color: '#333',
                    textAlign: 'left',
                    top: 430,
                    left: 90
                  },
                  {
                    type: 'text',
                    content: shopList.length > 0 || value ? 'X1' : '',
                    fontSize: 14,
                    color: '#333',
                    textAlign: 'left',
                    top: 450,
                    left: 90
                  }
                ]
              }
              that.setData({
                painting: obj
              })
            })
          }
          that.getShareCode()
        })
        .catch(err => {
          console.log('err: ', err)
        })
        .then(() => {
          uni.hideLoading()
        })
    },

    // 获取画板绘画的图片路径
    eventGetImage(url) {
      const cardImageUrl = url.detail.tempFilePath

      if (cardImageUrl) {
        this.setData({
          cardImageUrl,
          painting: {},
          posterVisible: true,
          invitationVisible: false
        })
        uni.hideLoading()
      }
    },

    // 取消海报分享
    cancelPoster() {
      this.setData({
        posterVisible: false
      })
    },

    // 保存海报分享
    savePoster() {
      const that = this
      uni.saveImageToPhotosAlbum({
        filePath: that.cardImageUrl,

        success(res) {
          uni.showToast({
            title: '海报保存成功',
            icon: 'none'
          })
          that.cancelPoster()
        }
      })
    },

    // 清除输入框
    handleDeleteInput() {
      if (this.shopName) {
        this.setData({
          shopName: ''
        })
      }
    },

    // 邀请客户填写地址被点击
    async handleInvitationUser() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return
      if (!this.send.name) {
        uni.showToast({
          title: '请填写寄件地址',
          icon: 'none'
        })
        return
      }
      if (this.send.name.length > 16) {
        uni.showToast({
          title: '姓名最多16个字',
          icon: 'none'
        })
        return
      }
      if (this.send.phone.length > 16) {
        uni.showToast({
          title: '电话最多16个字',
          icon: 'none'
        })
        return
      }
      if (this.send.address.length > 128) {
        uni.showToast({
          title: '详细地址最多128个字',
          icon: 'none'
        })
        return
      }
      if (!this.userInfo) {
        // uni.navigateTo({
        // 	url: '/pagesPackage/center/page/nickAndPhoto/index'
        // });
        // return
        uni.getUserProfile({
          desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
          success: res => {
            console.log(res)
            this.setData({
              userInfo: res.userInfo,
              invitationVisible: true
            })
            uni.setStorageSync('shareUserInfo', res.userInfo)
          },
          fail: res => {
            console.log(res)
          }
        })
      } else {
        this.setData({
          invitationVisible: true
        })
      }
    },

    // 商品名修改
    inputFunc(e) {
      const value = e.detail.value
      this.setData({
        shopName: value
      })
    },

    // 添加我的商品
    async addMyShop() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      uni.navigateTo({
        url: '/pagesPackage/wechatSalesmen/pages/myGoods/myGoods?whereFrom=invitation'
      })
    },

    // 删除商品
    handleDeleteShop(index) {
      const shopList = [...this.shopList]
      shopList.splice(index, 1)
      this.setData({
        shopList
      })
      // uni.setStorageSync('invitationOrderSendGoods', this.shopList)
    },

    /**
     * 获取默认寄件人地址
     */
    async getDefaultSendAddress() {
      const res = await getDefaultSendAddress({})

      if (res.status) {
        this.setData({
          send: {
            id: res.result.id,
            name: res.result.senderName,
            phone: res.result.senderPhone || res.result.senderMobilePhone,
            province: res.result.senderProvince,
            city: res.result.senderCity,
            district: res.result.senderCountry,
            address: res.result.senderAddr,
            isDefault: res.result.isDefault === '1'
          }
        })
      }
    },

    /**
     * 跳转到编辑寄件人信息页面
     */
    async toEditSendInfo() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=1&address=${encodeURIComponent(JSON.stringify(this.send))}`
      })
    },

    /**
     * 跳转到寄件人地址簿页面
     */
    async toSendAddressBook() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      uni.navigateTo({
        url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=1&address=${encodeURIComponent(
          JSON.stringify(this.send)
        )}`
      })
    },

    // 关闭分享弹窗
    closeInvitationPopup() {
      this.setData({
        invitationVisible: false
      })
    },

    // 登录判断
    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
    },

    /**
     * 微信用户信息授权处理
     */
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
        this.getDefaultSendAddress()
        this.closeAuthPopup()
      })
    },

    // 关闭授权弹窗
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },

    /**
     * 获取分享编号
     */
    async getShareCode() {
      const res = await generateShevlesNo({})

      if (res.status) {
        this.setData({
          shevlesCode: res.result
        })
      }
    },

    /**
     * 我的商品-新增/编辑保存
     */
    async saveFunc() {
      if (this.isSave) {
        return
      }

      const array = this.list // if (!array.name) {
      //   utils.showModal('商品简称必填，不超过6个字')
      //   return
      // }

      if (!array.description) {
        utils.showModal('商品名称必填，不超过20个字')
        return
      }

      if (!array.price) {
        array.price = '0.00'
      }

      this.setData({
        isSave: true
      })
      const param = array
      const res = await bbkAddOrUpdateProduct(param)
      const that = this

      try {
        if (res.status) {
          uni.showToast({
            title: !param.id ? '添加商品成功' : '编辑商品成功',
            duration: 1000
          })
          setTimeout(function() {
            uni.navigateBack({
              delta: 1
            })
          }, 1000)
        } else {
        }
      } catch (e) {
        console.log('编辑或添加商品catch：', e)
      }
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    },
    canSupportTwoHourOrder() {
      console.log('---canSupportTwoHourOrder:', this.send)
      if (!this.send.province || !this.send.city || !this.send.district || !this.send.address) return
      const send = {
        name: this.send.name || '',
        phone: this.send.phone || '',
        address: this.send.address || '',
        province: this.send.province || '',
        city: this.send.city || '',
        district: this.send.district || ''
      }
      canSupportTwoHourOrderApi({
        receiveList: [],
        sender: send
      }).then(res => {
        this.statusCode = res.statusCode || 200
        if (res.status) {
          const result = res.result || {}
          this.timeRangeList = result.twoHourRangeList || []
          if (this.schedulePickUpTimeRangeType === 2 && this.timeRangeList.length <= 0) {
            this.schedulePickUpTimeRangeType = 1
          }
        } else {
          this.timeRangeList = []
          this.schedulePickUpTimeRangeType = 1
          if (res && !['902', 902].includes(res.statusCode)) {
            showTip(res.message || '网络异常，请稍后重试！', '', 2000)
          }
        }
      })
    }
  }
}
</script>
<style lang="scss">
.shop-info {
  width: 100%;

  .shop-cell {
    background-color: #ffffff;
    border-radius: 24rpx;
    padding: 36rpx 28rpx;
    margin: 20rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .shop-cell-left {
      display: flex;
      align-items: center;

      .shop-icon {
        width: 46rpx;
        height: 46rpx;
      }

      .shop-text {
        font-size: 28rpx;
        font-weight: 500;
        color: #333333;
        padding-left: 24rpx;
      }
    }

    .shop-cell-right {
      display: flex;
      align-items: center;
      font-size: 28rpx;
      font-weight: 400;
      color: #999999;
      .right-icon {
        width: 44rpx;
        height: 44rpx;
      }
      .hasShop {
        color: #333333;
      }
    }
  }
}

.wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 250rpx;

  .cooperat-type {
    display: flex;
    flex-direction: row;

    .cooperat-type-index {
      width: 160rpx;
      height: 52rpx;
      border-radius: 350rpx;
      background-color: #f2f3f5;
      color: #1f2835;
      font-size: 24rpx;
      text-align: center;
      line-height: 52rpx;
      margin-left: 20rpx;

      &.active {
        background: #e6f0ff;
        color: #006aff;
        font-weight: 500;
      }
    }
  }
  .pickupType-view {
    padding: 0 28rpx;
    box-sizing: border-box;
    .item-type {
      height: 88rpx;
      display: flex;
      flex-direction: row;
      align-items: center;
      position: relative;
      border: 1rpx solid #d8e0e7;
      border-radius: 20rpx;
      margin-bottom: 18rpx;

      &.checked {
        border: 2rpx solid #006aff;
        background-color: #f4faff;

        .item-type-left,
        .item-type-info {
          color: #006aff;
        }
      }

      .item-type-left {
        color: #1f2835;
        font-size: 28rpx;
        font-weight: 600;
        margin-right: 40rpx;
        margin-left: 32rpx;
      }

      .item-type-info {
        color: #7f8a96;
        font-size: 28rpx;
      }

      .checked-icon {
        width: 50rpx;
        height: 42rpx;
        position: absolute;
        top: 0;
        right: -1rpx;
      }
    }
    .item-type-title {
      color: #5c626c;
      font-size: 28rpx;
      margin-bottom: 19rpx;
      margin-top: 30rpx;
    }
    .noBorder {
      border: none;
    }
  }
}

.invitePopup {
  border-radius: 24rpx 24rpx 0 0;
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

.posterPrinterTotol {
  width: 345px;
  height: 550px;
  border-radius: 20rpx;
  overflow: hidden;
  margin-top: 100rpx;
}

.posterImageBox {
}

.posterImage {
  width: 345px;
  height: 550px;
}

.buttonBox {
  position: absolute;
  bottom: 10rpx;
  left: 0;
  width: 100%;
  .buttonBoxList {
    padding: 20rpx 30rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}

.cancelPoster {
  border-radius: 44rpx;
  text-align: center;
  padding: 20rpx 100rpx;
  text-align: center;
  font-weight: 500;
  font-size: 32rpx;
  color: #0659ee;
  border: 2rpx solid #ffffff;
  background-color: rgba(255, 255, 255, 0.5);
}

.savePoster {
  border-radius: 44rpx;
  text-align: center;
  padding: 20rpx 100rpx;
  text-align: center;
  font-weight: 500;
  font-size: 32rpx;
  color: #0659ee;
  background-color: #ffffff;
}

.canvas-code {
  position: absolute;
  top: -10000rpx;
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
  opacity: 1;
  margin: 50rpx auto 80rpx;
  border-radius: 41rpx;
}
button[disabled]:not([type]) {
  background: #00bd64;
  opacity: 0.5;

  color: #fff;
}
.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}

.invitationPrinterTotol {
  /*    width: 100%; */
  /* margin: 0 auto 10px; */
  background-color: #fff;
  position: relative;
  text-align: center;
  overflow: hidden;
}

.invitationPrinterTotolTitle {
  font-size: 32rpx;
  color: #333333;
  font-weight: 500;
  padding: 30rpx;
  border-bottom: 1rpx solid #e1e1e1;
}

.invitationTotolText {
  font-size: 28rpx;
  color: #666666;
}

.shareBtn {
  background: transparent;
  border: none;
  margin: 0;
  padding: 0;
}

.shareBtn::after {
  border: none;
}
.grayBackground {
  background-color: #f3f3f3;
  padding-bottom: 20rpx;
}
.invatationBox {
  padding: 32rpx 0 22rpx 0;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
}
.cancelPop {
  padding: 34rpx;
  text-align: center;
  font-size: 32rpx;
  font-weight: 400;
  color: #666666;
}
.poster,
.invatationLink {
  width: 112rpx;
  height: 112rpx;
  display: block;
  margin: 0 auto;
}

.shopList {
  width: 710rpx;
  background: #fff;
  border-radius: 24rpx;
  margin-top: 20rpx;
}
.auto-pass {
  padding: 24rpx 28rpx;
  .auto-pass-tips {
    padding-top: 4rpx;
    color: #7f8a96;
    font-size: 20rpx;
  }
  .auto-pass-col {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
.shopListTitle {
  display: flex;
  padding: 20rpx 28rpx;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1rpx solid #e6e6e6;
}

.shopPromptText {
  font-size: 28rpx;
  color: #333333;
}

.addShopBtn {
  font-size: 28rpx;
  color: #0659ee;
}

.shopNameBox {
  padding: 20rpx 28rpx 20rpx 18rpx;
  height: 100rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.shopBox {
  padding: 20rpx 28rpx;
  border-bottom: 1rpx solid #e1e1e1;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.shopConBox {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
}

.shopImage {
  width: 132rpx;
  height: 132rpx;
  margin-right: 24rpx;
}
.operation {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.shopNameText {
  font-size: 32rpx;
  font-weight: 500;
  color: #333333;
}
.shopPrice {
  font-size: 32rpx;
  color: #666666;
}
.shopNameText {
  margin-bottom: 24rpx;
}

.deleteBtn {
  width: 32rpx;
  height: 32rpx;
}
.shopName {
  flex: 1;
}
.shopNameIco {
  width: 32rpx;
  height: 32rpx;
}

.shopNameInput {
  width: 500rpx;
  font-size: 30rpx;
  margin-left: 10rpx;
  height: 80rpx;
}
.page-footer {
  width: 100%;
  position: fixed;
  bottom: 0;
  height: 180rpx;
  background-color: #ffffff;
  .invitationBtn {
    margin-top: 10rpx;
  }
}
</style>
