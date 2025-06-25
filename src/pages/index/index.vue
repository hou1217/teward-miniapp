<template>
  <view class="send-home" :class="skinFlag === 'gray' ? 'fliter-gray' : ''">
    <zto-custom-top
      :pageName="pageName"
      :titleBarInfo="titleBarInfo"
      :titleIcon="titleIcon"
      backgroundColor="transparent"
      :backgroundUrl="homeBgUrl"
    ></zto-custom-top>
    <view
      class="home-wrap"
      :style="{ height: `calc(100vh - ${titleBarInfo.totalBarHeight}rpx)`, top: `${titleBarInfo.totalBarHeight}rpx` }"
    >
      <view
        class="home-bg"
        :class="{ animation: homeBgUrl }"
        :style="[
          { backgroundImage: `url(${homeBgUrl})` },
          { backgroundPosition: 'left -' + `${titleBarInfo.totalBarHeight}rpx` }
        ]"
        @tap="handleActivityClick"
      ></view>
      <view class="home-head">
        <!-- 快递单号查询 + 扫描 -->
        <view class="queryOrderNum">
          <view class="radiusContainer rowBetweenAlignCenter">
            <view class="rowStartAlignCenter expressCodeSearchInput" @tap="onCodeSearch">
              <image
                class="searchImage"
                src="https://fscdn.zto.com/fs8/M02/7D/98/CgRRcWOIFPCAfHSVAAAGAaq5UI8496.png"
              ></image>
              <text class="tipText">请输入运单号，支持多家快递公司查件</text>
            </view>
            <view class="flexCenter">
              <image
                mode="widthFix"
                class="scanImage"
                src="https://fscdn.zto.com/fs21/M02/C6/24/CgRRhWOIFOuAVYJNAAAGwGbWk44107.png"
                @tap="onCodeScan"
              ></image>
            </view>
          </view>
        </view>
        <!-- 蓝牙信息 -->
        <view class="rowBetweenAlignCenter bluetoothContainer leftRightRaidus-16">
          <view class="rowStartAlignCenter bluetoothInfoContainer">
            <image
              v-if="state.connectedPrinter"
              class="lanya"
              src="https://fscdn.zto.com/fs21/M02/8C/08/CgRRhGOIHKGAbs0uAAAFnCvv6ts429.png"
            ></image>
            <view v-if="state.connectedPrinter" class="lianJieed" @tap="onConnectDevice">
              <text>已连接</text>
            </view>
            <!-- 设备信息 -->
            <view class="bluetoothInfoName" @tap="bindPrinter">
              <!-- 无连接设备记录 -->
              <text v-if="!state.userLastPrinter">请设置您的打印机</text>
              <!-- 有连接设备记录 -->
              <text v-else
                >{{ state.userLastPrinter.flag === 0 ? '蓝' : '云' }}{{ ' ' }}{{ state.userLastPrinter.deviceLabel
                }}{{ printerMac }}</text
              >
            </view>
            <image
              class="arrowIcon"
              src="https://fscdn.zto.com/fs8/M00/3D/4D/CgRfYWOIHKGALMZzAAACeGi-dyI440.png"
            ></image>
            <view v-if="state.userLastPrinter && !state.connectedPrinter" class="unLianJie" @tap="onConnectDevice">
              <text>连接</text>
            </view>
          </view>
          <!-- 打印模板管理 + 右箭头 -->
          <view class="rowEndAlignCenter deviceManager" @tap="bindTemplate">
            <text>{{ state.printTemplate ? state.printTemplate.sheetModeChinese : '76*130 一联单' }}</text>
            <image
              class="arrowIcon"
              src="https://fscdn.zto.com/fs8/M00/3D/4D/CgRfYWOIHKGALMZzAAACeGi-dyI440.png"
            ></image>
          </view>
        </view>
        <!-- 菜单 -->
        <banner-list :list="list" @jump="jump"></banner-list>
      </view>
      <!-- 滚动广告位 -->
      <view v-if="swiper.length > 0" class="funcItemsContainer">
        <swiper class="swiper" :autoplay="autoplay" circular @change="bannerChanged">
          <swiper-item v-for="(item, index) in swiper" :key="index">
            <view :data-item="item" @tap="jumpToAdDetail">
              <image class="bannerImage" :src="item.adInfo[0].imageUrl" mode="scaleToFill" />
            </view>
          </swiper-item>
        </swiper>

        <!--重置小圆点的样式  -->
        <view v-if="swiper.length > 1" class="dots">
          <block v-for="(item, index) in swiper" :key="index">
            <view class="dot" :class="{ 'dot-active': index === curBanner }"></view>
          </block>
        </view>
        <!--重置小圆点的样式 end -->
      </view>
      <excusive-new
        :excusiveList="excusiveList"
        :excusivesdList="excusivesdList"
        title="专属售后"
        @excusiveJump="onAdvanceItemTap"
      ></excusive-new>
      <excusive :excusiveList="normalList" title="常用工具" @excusiveJump="onOtherFuncItemTap"></excusive>
      <view class="empty"></view>
    </view>
    <!--#ifdef MP-WEIXIN-->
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
    <!--#endif-->
    <!--#ifdef MP-WEIXIN -->
    <!-- 引导：加入“我的小程序” -->
    <zto-doubble
      :from="pageName"
      :titleBarInfo="titleBarInfo"
      :isWitch="isWitch"
      @close="joinMyHintClose"
    ></zto-doubble>

    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.prevent="touchmove"
      @close="onCloseAuthPopup"
      @click-overlay="onCloseAuthPopup"
    >
      <view class="PrinterTotol">
        <view class="closePopup" @tap="onCloseAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button v-if="canIUseGetUserProfile" class="authWxLogin" lang="zh_CN" @tap="getUserProfile">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
        <button v-else class="authWxLogin" open-type="getUserInfo" lang="zh_CN" @getuserinfo="getUserInfo">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>
    <!-- #endif -->
    <zto-advertising ref="ztoAdvertising" :pro="pageName" @showElectBind="showElectBind"> </zto-advertising>

    <zto-elect-bind
      ref="ztoElectBind"
      closeOnClickModal="true"
      imgWidth="573"
      imgHeight="311"
      :bgImgUrl="bgImgUrl"
      :btnImgList="btnImgList"
      @cancel="cancelElectBind"
      @confirm="confirmElectBind"
    ></zto-elect-bind>
    <!-- 活动弹窗 -->
    <van-popup
      :show="activityVisible && mfaGrayV3"
      borderStyle="top: 55%;"
      custom-class="popup"
      position="center"
      @touchmove.prevent="touchmove"
      @close="closeActivityPopup"
      @click-overlay="closeActivityPopup"
    >
      <view class="activityPop">
        <view class="activity-area" @tap="goActivity">
          <image
            mode="scaleToFill"
            class="activity-image"
            src="https://fscdn.zto.com/fs41/M03/79/81/CgRReWd1-rOAZsmXAAdINKIp31E931.png"
          ></image>
        </view>
        <view class="activityClosePopup" @tap.stop="closeActivityPopup">
          <image
            style="width:100%;height:100%"
            src="https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/3beb64cb260d47c08965d16107e25278.png"
          ></image>
        </view>
      </view>
    </van-popup>
    <!-- 新手引导 -->
    <view v-if="guidanceMask" class="guideVisible">
      <view
        v-if="stepSend"
        class="step-box"
        :style="[{ position: 'absolute', top: titleBarInfo.totalBarHeight + 201 + 'rpx', right: 30 + 'rpx' }]"
      >
        <view class="step-img">
          <image src="https://fscdn.zto.com/fs21/M03/A6/02/CgRRhGOupgSAYbWfAANJkGev690473.png"></image>
        </view>
        <view class="step-img-info">
          <image src="https://fscdn.zto.com/fs41/M06/17/AA/CgRReWSrvRiAdgIiAABV1GERKZ4364.png"></image>
          <view class="step-text">(1/3）去寄件、查件，分享更便捷</view>
        </view>
        <view class="next-step" @tap="closeSend">下一步</view>
      </view>
      <view
        v-if="afterSale"
        class="after-box"
        :style="[{ position: 'absolute', top: titleBarInfo.totalBarHeight + 608 + 'rpx', left: 20 + 'rpx' }]"
      >
        <view class="after-img">
          <image src="https://fscdn.zto.com/fs41/M04/A8/CF/CgRRbWSryAWAcXVCAABu_1FQTZ4013.png"></image>
        </view>
        <view class="after-img-info">
          <image src="https://fscdn.zto.com/fs41/M08/17/AB/CgRReWSrvW-AA9XaAABqaNIvQPE578.png"></image>
          <view class="after-text">(2/3）专属售后模块，解决您的售后难题</view>
        </view>
        <view class="next-step" @tap="closeAfter">{{ isFromBusinessCard ? '我知道了' : '下一步' }}</view>
      </view>
      <view
        v-if="commonTool"
        class="tool-box"
        :style="[{ position: 'absolute', top: titleBarInfo.totalBarHeight + 790 + 'rpx', left: 20 + 'rpx' }]"
      >
        <view class="tool-img-info">
          <image src="https://fscdn.zto.com/fs41/M09/A8/AD/CgRRbWSrvW-AWoCnAABNZ0VJsoA203.png"></image>
          <view class="tool-text">
            <view class="tool-text-one">（3/3）面单充值等常用工具</view>
            <view class="tool-text-two">快去使用吧</view>
          </view>
        </view>
        <view class="tool-img">
          <image src="https://fscdn.zto.com/fs41/M07/A8/A1/CgRRbWSruSqAPm8ZAABr5L9JaoQ535.png"></image>
        </view>

        <view class="next-step" @tap="closeGuidanceMask">我知道了</view>
      </view>
    </view>
    <zto-handler-dialog ref="handlerDialog" title="您还没有可使用的电子面单账号， 请先绑定" :btnInfo="btnInfo">
    </zto-handler-dialog>
    <zto-protocol-confirm ref="ztoProtocolConfirm" :pre="pageName"></zto-protocol-confirm>
    <hk-activity-popup ref="haoKuaiPopRef" />
  </view>
</template>

<script>
import { mapState } from 'vuex'
import dayjs from 'dayjs'
import vanPopup from '@/components/popup/index'
import excusive from '../../components/excusive/excusive'
import excusiveNew from './components/excusiveNew/excusiveNew'
import bannerList from './components/bannerList/bannerList'
import ztoCustomTop from '../../components/zto-custom-top/zto-custom-top'
import ztoAdvertising from '../../components/zto-advertising/zto-advertising'
import ztoDoubble from '../../components/zto-doubble/zto-doubble'
import ztoElectBind from '../../components/zto-elect-bind/zto-elect-bind'
import officialAccount from '../../components/official-accounts/official-accounts'
import hkActivityPopup from '../../components/hk-activity-popup/hkActivityPopup.vue'
import { getClientTitleBarInfo } from '@/config/defaultSkin'
import { commonMixin } from '@/utils/mixins/commonMixin'
import { isNumber, getQueryVariable } from '../../utils/util'
import { normal, menu, quickList } from './common/common'
import {
  queryProtocolInfo,
  getStaffInfoByCode,
  addShareAccount,
  getSheetShareInfoApi,
  shareElectronicAccountApi,
  miniVerifyAgentIsExist,
  searchShevlesNew,
  cloudPrintScan,
  queryListAdInfo,
  reportAdEvent,
  getWeChatUserInfo
} from '@/utils/service'
import { getPropertiesFromApollo, getCustomerUserInfo } from '@/api/userInfo'
import { queryNoticeUnreadApi, guideSaveMiniApi, guideListMiniApi, getWxKfLinkApi } from '@/utils/afterSaleApi'
import { getActivityBaseApi } from '@/api/sheetRecharge'
import { getWxRoomBoundUserInfoApi } from '@/api/quickRefund/quickRefund'
import { eaccountBindGuideApi } from '@/api/optimize/optimize'
import { BleUtil } from '@/service/blePrinter'
import { queryHaoKuaiActApi } from '@/api/activity'
import { tryGoToNewBill } from '@/utils/newBill'
import { getDiscountBillActivityApi } from '@/api/billActivity/activityApi'

const querystring = require('querystring')

const app = getApp()
const bleUtil = new BleUtil()
export default {
  components: {
    ztoCustomTop,
    ztoAdvertising,
    ztoDoubble,
    ztoElectBind,
    vanPopup,
    officialAccount,
    excusive,
    bannerList,
    excusiveNew,
    hkActivityPopup
  },
  mixins: [commonMixin],
  data() {
    return {
      hasOpenKeFu: false,
      activityVisible: false,
      pageName: 'home',
      // guideStopVisible: false,
      printer: {
        flag: '',
        mac: '',
        linked: false
      },
      // 打印机信息
      printerMac: String,
      // 打印机Mac地址
      swiper: [],
      // 其他功能
      noticeMes: [],
      // 是否显示公告信息（与noticeMes同时决定是否渲染，控制用户点击关闭）
      // 是否显示微信授权弹框
      autoplay: true,
      // banner 是否自动切换
      newBillDate: {
        startDate: '2021-12-10',
        // 活动开始时间，需要前一天
        endDate: '2021-12-21' // 活动结束时间，需要后一天
      },
      options: '',
      state: {
        userLastPrinter: {
          flag: 0,
          deviceLabel: ''
        },
        connectedPrinter: false
      },
      wxUser: null,
      // titleBarInfo: {},
      homeBgUrl: 'https://fscdn.zto.com/fs21/M01/C3/1F/CgRRhWOH_QiANSEAAALI0d4l_SM092.png',
      titleIcon: 'https://fscdn.zto.com/fs8/M04/BE/85/CgRUnWOICvmAd1RDAAAWbmpArtU349.png',
      isShowAccount: true, // 展示关注公共号
      focusVisiable: true,
      qrcodeVisible: false,
      skinFlag: '',
      isWitch: true,
      curBanner: 0,
      list: [quickList.quickSend, quickList.inviteOrders, quickList.sendCode, quickList.queryOde],

      guidanceMask: false, // 引导封面
      stepSend: true, // 寄件引导
      afterSale: false, // 售后引导
      commonTool: false, // 常用工具
      isSendCodeClick: false,
      guideObj: {},
      isFirstYearActivity: true,
      mfaGrayV3: false,
      isFirstQueryLogin: true,
      showTips: false, // 是否关注公众号了
      btnInfo: {},
      inDiscountBillActivity: false
    }
  },
  computed: {
    ...mapState({
      set_skin_data: state => state.basicInfo.set_skin_data
    }),
    normalList() {
      const list = [
        normal.buySheet,
        normal.kuaidiyuan,
        normal.genzong,
        normal.zhangdan,
        normal.chakuaidi,
        normal.moban,
        normal.tifa,
        normal.tuihuosaomiao
      ]
      if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.sendOrderGray) {
        list.push(normal.daodianji)
      }
      if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.batchShareElectronicAccount) {
        list.push(normal.miandangongxiang)
      }
      return list
    },
    excusiveList() {
      return [menu.serviceWorker, menu.myAfterSales, menu.mutilAfterSales, menu.wentijian]
    },
    excusivesdList() {
      return [menu.tuihui, menu.changeAddress, menu.cuijian, menu.chaWeight]
    },
    // 是否已关注公众号
    isUnFollowAccount() {
      let show = false
      // #ifdef MP-WEIXIN
      show = this.showTips && this.isShowAccount
      // #endif
      return show
    },
    isFromBusinessCard() {
      const { options } = this
      if (options && options.from === 'businessCard') {
        return true
      }
      return false
    },
    titleBarInfo() {
      const { set_skin_data } = this
      if (!set_skin_data) {
        return {}
      }
      return this.set_skin_data.titleBarInfo || {}
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('----options:', options, queryHaoKuaiActApi)

    this.wxUser = uni.getStorageSync('shareUserInfo')
    this.onLoadScanLogin(options)
    this.onLoadClone3389(options)
  },
  /**
   * 生命周期函数--监听页面显示
   */
  async onShow() {
    this.wxUser = uni.getStorageSync('shareUserInfo')
    this.onShowClone3389()
    this.getProperties()
    // if (!this.hasOpenKeFu && this.options.action === 'openKeFu') {
    //   const loginResult = await this.$handleUserLogin(false)
    //   if (loginResult) {
    //     this.openKefu()
    //   }
    // }
    // 如果没有手机号或者用户信息，需要获取用户微信信息以及登录
    if (!this.isFirstQueryLogin) {
      const loginRes = await this.$handleUserLogin(false)
      if (loginRes) {
        this.mfaGrayV3 =
          app.globalData &&
          app.globalData.store &&
          app.globalData.store.getters &&
          app.globalData.store.getters.grayMap &&
          app.globalData.store.getters.grayMap.mfaGrayV3
      }
    }
    this.isFirstQueryLogin = false
    // #ifdef MP-WEIXIN
    this.queryHkActivity()
    // #endif
    // this.getOpenService()
  },
  onShareAppMessage() {
    const title = ''
    const path = ''
    const imageUrl = ''
    // title = info.title
    // path = info.path
    // imageUrl = info.imageUrl
    return {
      title,
      path,
      imageUrl
    }
  },
  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {
    this.setData({
      autoplay: false
    })
  },
  methods: {
    // 关闭下单引导
    closeSend() {
      this.stepSend = false
      this.afterSale = true
      this.commonTool = false
    },
    // 关闭售后说明
    closeAfter() {
      this.stepSend = false
      if (this.isFromBusinessCard) {
        app.globalData.zcatTrack('小程序首页', '引导蒙层', '专属售后我知道了')
        this.afterSale = false
        this.commonTool = false
        this.closeGuidanceMask()
      } else {
        this.afterSale = false
        this.commonTool = true
      }
    },
    hasDailyPopupBeenShown(hkShowPopList) {
      const app = getApp()
      const { mobile } = app.globalData.store.getters

      // 3. 检查是否已展示过今日弹窗
      const hasShowToday = hkShowPopList.some(
        item => item.mobile === mobile && item.date === dayjs().format('YYYYMMDD')
      )
      if (hasShowToday) {
        return true
      }
      return false
    },
    queryHkActivity() {
      if (getApp().globalData.store.getters.mobile) {
        queryHaoKuaiActApi({})
          .then(res => {
            console.log('好快活动接口===>', res)
            if (res && res.status && res.result) {
              const _res = res.result

              // 当前账号是否弹窗过 -----start----
              let hkShowPopList = uni.getStorageSync('hkActivityPop') || []
              if (this.hasDailyPopupBeenShown(hkShowPopList)) return
              // 当前账号是否弹窗过 -----end----

              // 已经报名15天免费活动的
              if (_res.participatingStatus === 1) return

              // 全部开通过
              if (_res.allopened) return

              // 申请过活动
              if (_res.applyStatus === 1) return

              // 动态解析活动时间（假设 res.result.activityStartTime 是毫秒级时间戳） 1742140800000
              const activityStartTime = _res.activityStartTime ? dayjs(_res.activityStartTime) : null

              // 动态解析活动结束时间（假设 res.result.activityEndTime 是毫秒级时间戳）
              const activityEndTime = _res.activityEndTime ? dayjs(_res.activityEndTime) : null

              // 当前时间 mock=======
              const now = dayjs()

              // 调试日志（格式化输出）
              console.log(
                `活动开始时间: ${activityStartTime ? activityStartTime.format('YYYY-MM-DD HH:mm:ss') : '未定义'}`,
                `活动结束时间: ${activityEndTime ? activityEndTime.format('YYYY-MM-DD HH:mm:ss') : '未定义'}`,
                '活动时间'
              )
              // 异常处理
              if (activityEndTime.isBefore(activityStartTime)) return

              // 空值检查 + 时间段判断
              if (
                activityStartTime &&
                activityEndTime &&
                now.isAfter(activityStartTime) &&
                now.isBefore(activityEndTime)
              ) {
                this.$refs.haoKuaiPopRef.openPopup({
                  activityDeadlineDays: res.result.activityDeadlineDays,
                  activityStartTime: dayjs(_res.activityStartTime).format('YYYY年MM月DD日'),
                  activityEndTime: dayjs(_res.activityEndTime).format('YYYY年MM月DD日')
                })
                const CURRENT_DATE = dayjs().format('YYYYMMDD')
                hkShowPopList = hkShowPopList.filter(item => {
                  return item.date === CURRENT_DATE
                })
                const userMobile = getApp().globalData.store.getters.mobile
                uni.setStorageSync('hkActivityPop', [
                  ...hkShowPopList,
                  {
                    mobile: userMobile,
                    date: CURRENT_DATE,
                    timestamp: new Date().getTime()
                  }
                ])
              } else {
                console.log('当前时间不在活动时间段内')
              }
            }
          })
          .catch(err => {})
      }
    },
    // 关闭遮罩
    closeTool() {
      this.stepSend = false
      this.afterSale = false
      this.commonTool = false
      this.guidanceMask = false
    },
    closeGuidanceMask() {
      this.closeTool()
      guideSaveMiniApi({ guideType: Object.keys(this.guideObj)[0] || 'aftersale' })
        .then(res => {})
        .catch(err => {})
    },
    async goActivity() {
      app.globalData.zcatTrack('弹窗-商家节活动-点击')
      const res = await this.$handleUserLogin()
      if (res) {
        this.activityVisible = false
        uni.navigateTo({
          url: `${this.$urls.YEARACTIVITY}?source=2`
        })
      }
    },
    wxGroupCardJumpYearActivity() {
      app.globalData.zcatTrack('弹窗-商家节活动-微信群聊卡片')
      uni.navigateTo({
        url: `${this.$urls.YEARACTIVITY}?source=2`
      })
    },
    closeActivityPopup() {
      this.activityVisible = false
      this.judgeMask()
    },
    async jump(e) {
      const that = this
      const { mustLogin, url, eventId, title } = e
      if (mustLogin) {
        const res = await that.$handleUserLogin()
        if (res) {
          app.globalData.zcatTrack(title)
          // this.$zcat.trackEvent('点击', '首页', '快速寄件')
          // #ifdef MP-WEIXIN
          if (uni.canIUse('reportEvent') && eventId === 'quickSend') {
            console.log('index_go_send')
            uni.reportEvent('index_go_send', {})
          }
          // #endif
          if (e.key === 'sendCode') {
            if (that.isSendCodeClick) return
            this.isSendCodeClick = true
            if (!uni.getStorageSync('shareUserInfo')) {
              uni.setStorageSync('shareUserInfo', {
                avatarUrl: 'https://fscdn.zto.com/fs21/M02/49/68/CgRRhGOYLPOAcnGPAAAN75Th1oo411.png',
                nickName: '微信用户'
              })
            }
            console.log('url====>', url)
            let loadUrl = url
            // C端的二维码页面
            if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForCMiniOrder) {
              loadUrl = '/pagesPackage/setSendCode/setSendCodeCport'
            }
            that.handleSXCode(loadUrl)
          } else {
            uni.navigateTo({
              url
            })
          }
        }
      } else {
        that.handleSXCode(url)
      }
    },
    handleSXCode(url) {
      this.handleSendCode(url)
    },
    async handleSendCode(url) {
      const that = this
      const loadUrl = url
      uni.navigateTo({
        url: loadUrl,
        complete() {
          that.isSendCodeClick = false
        }
      })
    },
    closeQrcodeAuthPopup() {
      this.qrcodeVisible = false
    },
    goFocus() {
      this.qrcodeVisible = true
    },
    async bindTemplate() {
      const res = await this.$handleUserLogin()
      if (res) {
        uni.navigateTo({
          url: '/pagesPackage/sheetTemplate/sheetTemplate?from=print'
        })
      }
    },
    judgeActivityValidity() {
      if (getApp().globalData.store.getters.mobile) {
        this.isFirstYearActivity = false
        getActivityBaseApi({
          activityId: 6
        })
          .then(res => {
            if (res.status) {
              if (res.result && res.result.isActivating) {
                app.globalData.zcatTrack('弹窗-商家节活动-弹窗次数')
                this.activityVisible = true
              } else {
                this.activityVisible = false
                this.judgeMask()
              }
            } else {
              this.judgeMask()
            }
          })
          .catch(() => {
            this.judgeMask()
          })
      }
    },
    // 处理开放平台扫码结果
    onLoadScanLogin(options) {
      if (options.scanLogin) {
        uni.showToast({
          title: options.scanLogin,
          icon: 'none',
          mask: true
        })
      }
    },
    /**
     * 生命周期函数--监听页面加载
     */
    async onLoadClone3389(options) {
      // 状态共享。 加载上次使用的打印机信息
      const userLastPrinter = uni.getStorageSync('userLastPrinter')
      console.log('userLastPrinter: ', userLastPrinter)

      if (app.globalData.store) {
        app.globalData.store.dispatch('setState', {
          userLastPrinter: uni.getStorageSync('userLastPrinter')
        })
      }
      this.state = {
        userLastPrinter,
        connectedPrinter: app.globalData.store.getters.connectedPrinter || false
      }
      // 从其它页面传递来的参数
      if (JSON.stringify(options) !== '{}') {
        this.setData({
          options
        })
      }
      // 如果没有手机号或者用户信息，需要获取用户微信信息以及登录
      const loginRes = await this.$handleUserLogin(false)
      console.log('loginRes====', loginRes)
      console.log('options====', options)
      if (loginRes) {
        this.mfaGrayV3 =
          app.globalData &&
          app.globalData.store &&
          app.globalData.store.getters &&
          app.globalData.store.getters.grayMap &&
          app.globalData.store.getters.grayMap.mfaGrayV3
        this.init(options)
        this.getWeChatUserInfo()
        if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForSearchingCode) {
          this.list = [quickList.quickSend, quickList.inviteOrders, quickList.sendCode, quickList.queryOdeNew]
        }
      } else if (options.action === 'openKeFu') {
        uni.navigateTo({
          url: '/pages/authorization/authorization?action=openKeFu'
        })
      } else if (options.action === 'openUploadClaim') {
        uni.navigateTo({
          url: `/pages/authorization/authorization?action=${options.action}&wxRoomId=${options.wxRoomId}&billCode=${options.billCode}&workCode=${options.workCode}`
        })
      } else if (options.action === 'openAfterSale') {
        uni.navigateTo({
          url: `/pages/authorization/authorization?action=openAfterSale&wxRoomId=${options.wxRoomId}`
        })
      } else if (options.scene === 'checkGoodsWight' && options.selectType === 'check_goods_weight') {
        console.log('----goAfterSaleTwo2:', options)
        getApp().globalData.zcatTrack('首页', '查重引流', '未登录')
        uni.navigateTo({
          url: `/pages/authorization/authorization?groupId=${options.groupId}&workCode=${options.workCode}&billCode=${options.billCode}&token=${options.token}&selectType=${options.selectType}&scene=${options.scene}`
        })
      } else if (options.action === 'openProblemList') {
        uni.navigateTo({
          url: `/pages/authorization/authorization?action=openProblemList&wxRoomId=${options.wxRoomId}&wxRoomName=${options.wxRoomName}`
        })
      } else if (options.action === 'openWorkOrderList') {
        uni.navigateTo({
          url: `/pages/authorization/authorization?action=openWorkOrderList&wxRoomId=${options.wxRoomId}&wxRoomName=${options.wxRoomName}`
        })
      } else if (options.action === 'openYearActivity') {
        uni.navigateTo({
          url: `/pages/authorization/authorization?action=openYearActivity`
        })
      } else if (options.action === 'openAfterDetail') {
        uni.navigateTo({
          url: `/pages/authorization/authorization?action=openAfterDetail&wxRoomId=${options.wxRoomId}&billCode=${options.billCode}&workCode=${options.workCode}`
        })
      } else if (options.shevlesCode) {
        uni.navigateTo({
          url: `/pages/authorization/authorization?shevlesCode=${options.shevlesCode}`
        })
      } else if (options.scene && !options.from) {
        uni.navigateTo({
          url: `/pages/authorization/authorization?scene=${options.scene}`
        })
      }
      // 获取banner图
      this.queryBanners()
      this.getOpenPrivacyService()
    },
    // 判断弹框是否符合弹出条件
    async judgeMask() {
      const res = await this.guideList()
      if (res.status && res.result && res.result[Object.keys(res.result)[0]]) {
        this.openGuid(res.result)
      } else {
        this.closeTool()
      }
    },
    guideList() {
      return new Promise((resolve, reject) => {
        // 已登录
        guideListMiniApi({})
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            resolve(false)
          })
      })
    },
    openGuid(result) {
      this.guideObj = result
      this.$nextTick(() => {
        this.guidanceMask = true
        if (this.isFromBusinessCard) {
          this.stepSend = false
          this.afterSale = true
        } else {
          this.stepSend = true // 寄件引导
          this.afterSale = false // 售后引导
        }
        this.commonTool = false // 常用工具
      })
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShowClone3389() {
      this.state = {
        printTemplate: app.globalData.store.getters.printTemplate,
        userLastPrinter: app.globalData.store.getters.userLastPrinter,
        connectedPrinter: app.globalData.store.getters.connectedPrinter || false
      }
      console.log('----printTemplate:', this.state.printTemplate)
      this.setData({
        autoplay: true,
        printerMac: app.globalData.store.getters.userLastPrinter
          ? app.globalData.store.getters.userLastPrinter.flag == 0
            ? `(${app.globalData.store.getters.userLastPrinter.deviceId.replace(/:/g, '').substr(-4)})`
            : ''
          : ''
      })
      // 获取banner图
      this.queryBanners()
      if (this.isFirstYearActivity) {
        this.judgeActivityValidity()
      }
      app.globalData.tabbarIndex = 0
    },

    /**
     * 快递单号查询假搜索框被点击
     */
    async onCodeSearch() {
      // const res = await this.$handleUserLogin()
      // if (res) {
      uni.navigateTo({
        url: '/pagesPackage/queryOrderNum/queryOrderNum'
      })
      // }
    },
    getProperties() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.skinFlag'
      }).then(res => {
        if (res.status) {
          this.skinFlag = res.result
        }
      })
    },
    getOpenService() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.openServiceFlag'
      }).then(res => {
        if (res.status) {
          // this.openServiceFlag = res.result
        }
      })
    },
    /**
     * 扫一扫
     */
    async onCodeScan() {
      // const resp = await this.$handleUserLogin()
      // if (resp) {
      uni.scanCode({
        fail: err => {
          console.log('err: ', err)
        },
        success: res => {
          if (res.errMsg != 'scanCode:ok') {
            return
          }
          console.log('res: ', res)
          const url = res.path || res.result
          const scene = getQueryVariable(decodeURIComponent(url), 'scene')
          if (url.indexOf('staffCode') != -1) {
            getApp().globalData.isScan = true
            this.jumpByStaffCode(getQueryVariable(url, 'staffCode'))
          } else if (url.indexOf('expressmanCode') != -1) {
            // 扫描协议快递员
            getApp().globalData.isScan = true // 通过快递员账号获取该快递员的账号状态

            this.jumpByStaffCode(getQueryVariable(url, 'expressmanCode'))
          } else if (scene) {
            // 扫（寄件码）的二维码
            // 扫描共享面单账号和协议快递员的二维码
            this.handleOptionsScene(scene)
          } else if (this.validateCloudPrinterUrl(url)) {
            // 扫描云打印机的二维码
            this.addCloudPrint(res)
          } else if (url && isNumber(url)) {
            // 扫描运单条形码，跳转到物流详情页面
            uni.navigateTo({
              url: `/pagesPackage/queryOrderNum/queryOrderNum?billCode=${url}`
            })
          } else if (url.indexOf('toMiniApp') != -1) {
            // 扫普通二维码进来识别->跳转中间页做校验
            uni.navigateTo({
              url: `/my/scanCode/scanCode?q=${encodeURIComponent(res.result)}`
            })
          } else {
            uni.showModal({
              title: '提示',
              content: `无法识别扫描内容`,
              cancelText: '取消',
              confirmText: '查看介绍',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                if (res.confirm) {
                  uni.navigateTo({
                    url: '/pages/index/page/scanPrompt/scanPrompt'
                  })
                }
              }
            })
          }
        }
      })
      // }
    },

    // 判断二维码是否是云打印机
    validateCloudPrinterUrl(url) {
      if (url.indexOf('tag') == -1) {
        return false
      }

      if (url.indexOf('ID') == -1) {
        if (url.indexOf('pid') == -1 || url.indexOf('qrcode') == -1) {
          return false
        }
      }

      return true
    },

    /**
     * 添加云打印机
     *
     * @param {String} res
     * 扫描到的云打印机信息字符串
     * eg: 'http://eprint.test.zto.cn/qrcode.html?ID=BD861438042192138&tag=vivo'
     */
    addCloudPrint(res) {
      const qrcodeId = getQueryVariable(res.result, 'qrcode') || null
      const deviceLabel = getQueryVariable(res.result, 'tag')
      const flag = qrcodeId ? 2 : 1
      const deviceId = qrcodeId ? getQueryVariable(res.result, 'pid') : getQueryVariable(res.result, 'ID')
      const that = this // 添加打印设备
      // 获取云打印机唯一标识符、别称等信息
      cloudPrintScan({
        deviceLabel,
        deviceId,
        pFlag: flag,
        qrcodeId
      })
        .then(res => {
          if (res.status) {
            uni.showToast({
              title: '云打印机添加成功',
              icon: 'none',
              mask: true
            })
            that.bindPrinter()
          } else {
            uni.showToast({
              title: '云打印机添加失败',
              icon: 'error'
            })
          }
        })
        .catch(err => {
          console.warn('扫描添加云打印机失败', err)
        })
    },

    /**
     * 打印机管理被点击
     */
    async bindPrinter() {
      const res = await this.$handleUserLogin()
      if (res) {
        uni.navigateTo({
          url: '/pagesPackage/center/page/printerManagement/printerManagement'
        })
      }
    },

    /**
     * 蓝牙打印机设备连接
     */
    async onConnectDevice() {
      const res = await this.$handleUserLogin()
      if (res) {
        // 待连接设备
        const printer = app.globalData.store.getters.userLastPrinter // 没有待连接设备

        if (!printer) {
          return
        } // 如果是云打印机，只是进行当前连接打印机与上次使用打印机进行同步，这样打印机状态就变成已连接的云打印机了

        if (printer.flag !== 0) {
          app.globalData.store.dispatch('setState', {
            userLastPrinter: printer,
            connectedPrinter: printer
          })
          this.state = {
            userLastPrinter: app.globalData.store.getters.userLastPrinter,
            connectedPrinter: app.globalData.store.getters.connectedPrinter
          }
          uni.setStorageSync('userLastPrinter', printer)
          return
        } // 当前连接设备

        const currentPrinter = app.globalData.store.getters.connectedPrinter // 已连接，不需要连接

        if (printer && currentPrinter && printer.deviceId == currentPrinter.deviceId) {
          return
        } // 生成连接蓝牙需要的参数

        printer.characteristic = {
          indicate: null,
          notify: null,
          read: null,
          write: null
        }
        printer.serviceId = null
        bleUtil
          .checkBluetoothAdapterAvailable()
          .then(res => bleUtil.createBLEConnection(printer))
          .then(res => {
            // 发送连接上的打印机信息到服务端
            this.saveDeviceDeploy(printer) // 取消对蓝牙连接状态的监听

            uni.offBLEConnectionStateChange() // 监听蓝牙连接状态

            uni.onBLEConnectionStateChange(res => {
              console.log('蓝牙连接状态变化', res)

              if (!res.connected) {
                app.globalData.store.dispatch('setState', {
                  connectedPrinter: null
                })
              }
            })
          })
          .catch(err => {
            const errMsg = (err && err.errMsg) || ''
            const errCode = (err && err.errCode) || ''

            if (errCode === 10001 || (errMsg && errMsg.indexOf('10001') >= 0)) {
              uni.showModal({
                showCancel: false,
                title: '连接失败',
                content: '手机蓝牙未开启,请前往开启',
                confirmColor: '#0659EE'
              })
            } else {
              uni.showModal({
                showCancel: false,
                title: '连接失败',
                content: '请检查蓝牙打印设备 ‘是否开启’ 或 ‘是否在通信范围内’ 或 ‘是否有可用的服务’...',
                cancelColor: '#333333',
                confirmColor: '#0659EE'
              })
            }

            console.warn('连接蓝牙失败')
          })
      }
    },

    /** 保存打印机信息
     *
     * @param {Object} printer 待保存的打印机信息
     */
    saveDeviceDeploy(printer) {
      const params = {
        deviceId: printer.deviceId,
        deviceLabel: printer.deviceLabel || printer.name,
        pFlag: 0
      }
      cloudPrintScan(params)
        .then(res => {
          console.log(res)

          if (res.status) {
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(e => {
          console.warn(e)
        })
    },

    /**
     * Banner图改变
     */
    bannerChanged(e) {
      this.curBanner = e.target.current // 获取当前轮播图片的下标, 可以给当前指示点加样式
      const item = this.swiper[e.detail.current]
      this.reportAdEvent(item, 'exposure')
    },

    /**
     * Banner图被点击
     */
    async jumpToAdDetail(e) {
      console.log(e)
      const item = e.currentTarget.dataset.item

      if (item.actionType === 1) {
        // 跳转网页
        const url = item.adInfo[0].url
        uni.navigateTo({
          url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(url)}`
        })
      } else if (item.actionType === 2) {
        // 跳转小程序
        uni.navigateToMiniProgram({
          appId: item.adInfo[0].appId || '',
          path: item.adInfo[0].url || '',
          extraData: item.adInfo[0].extraData || null,

          success(res) {
            // 打开成功
          }
        })
      } else if (item.adInfo[0].title === '快递管家年度账单') {
        // 如果未登录，提示登录
        const loginRes = await this.handleUserAuth()
        if (!loginRes) return
        tryGoToNewBill(true)
      } else if (item.adInfo[0].title === '商家节运营活动') {
        // 如果未登录，提示登录
        const loginRes = await this.handleUserAuth()
        if (!loginRes) return

        app.globalData.zcatTrack('banner-商家节活动')
        uni.navigateTo({
          url: `${this.$urls.YEARACTIVITY}?source=2`
        })
      } else if (item.adInfo[0].title === '中通优惠寄') {
        // 如果未登录，提示登录
        const loginRes = await this.handleUserAuth()
        if (!loginRes) return

        app.globalData.zcatTrack('banner-中通优惠寄')
        uni.navigateTo({
          url: `/pagesActivity/discountActivity/index?source=2`
        })
      }

      this.reportAdEvent(item, 'click')
    },
    // 进阶工具 == 功能按钮被点击
    async onAdvanceItemTap(e) {
      app.globalData.zcatTrack('首页-专属售后', e.eventId)
      const { mustLogin, url, guideUrl, oldKey, eventId } = e
      if (mustLogin) {
        const res = await this.$handleUserLogin()
        if (res) {
          if (!url) {
            // 打开客服窗口
            if (eventId === menu.serviceWorker.eventId) {
              this.openKefu()
            }
            return
          }
          // 如果没有显示过功能指引需要先显示功能指引
          const olduser = uni.getStorageSync(oldKey)

          if (olduser) {
            uni.navigateTo({
              url
            })
          } else {
            uni.navigateTo({
              url: guideUrl
            })
          }
        } else {
          // 没有登录清除原来的客服链接
          uni.removeStorageSync('servicePath')
        }
      }
    },

    /** 其它功能 == 功能按钮被点击
     *
     * @param {int} index 功能按钮所在顺序
     */
    async onOtherFuncItemTap(e) {
      const { mustLogin, url } = e
      if (mustLogin) {
        const res = await this.$handleUserLogin()
        if (res) {
          uni.navigateTo({
            url
          })
        }
      }
    },
    async openKefu() {
      app.globalData.zcatTrack('客服-点击客服-打开客服窗口')
      let servicePath = uni.getStorageSync('servicePath')
      try {
        const { status, message, result } = await getWxKfLinkApi({})
        if (status && result) {
          servicePath = result
          uni.setStorageSync('servicePath', result)
          uni.openCustomerServiceChat({
            // 客服信息
            extInfo: {
              url: servicePath // 客服链接 https://work.weixin.qq.com/xxxxxxxx
            },
            corpId: 'wwa73698b4cab77c40', // 企业ID wwed1ca4d3597eXXXX
            showMessageCard: false, // 是否发送小程序气泡消息
            sendMessageTitle: '查快递', // 气泡消息标题
            sendMessagePath: 'pages/index/index.html', // 气泡消息小程序路径（一定要在小程序路径后面加上“.html”，如：pages/index/index.html）
            sendMessageImg: '', // 气泡消息图片
            success(res) {
              console.log('success', JSON.stringify(res))
            },
            fail(err) {
              console.log('-----err', JSON.stringify(err))
              uni.showToast({
                title: err.errMsg,
                icon: 'none'
              })
            }
          })
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (error) {}
    },
    goUploadClaim(options) {
      app.globalData.zcatTrack('售后-上传理赔证明-卡片跳转上传理赔证明', options.wxRoomId || '')
      console.log('goUploadClaim options============', options)
      if (app.globalData.store.getters.grayMap.wxNickNameNoNeedBoundGray) {
        uni.reLaunch({
          url: `/my/uploadClaimCertificate/index?action=${options.action}&billCode=${options.billCode || ''}&workCode=${
            options.workCode
          }&wxRoomId=${options.wxRoomId}`
        })
      } else {
        getWxRoomBoundUserInfoApi({
          wxRoomId: options.wxRoomId
        }).then(res => {
          if (res.status) {
            console.log('goUploadClaim res============', res)
            if (res.result && res.result.nickName) {
              console.log('navigateTo goUploadClaim============', options)
              uni.reLaunch({
                url: `/my/uploadClaimCertificate/index?action=${options.action}&billCode=${options.billCode ||
                  ''}&workCode=${options.workCode}&wxRoomId=${options.wxRoomId}`
              })
            } else {
              setTimeout(() => {
                uni.navigateTo({
                  url: `/my/getRoomNickName/getRoomNickName?action=${options.action}&wxRoomId=${
                    options.wxRoomId
                  }&billCode=${options.billCode || ''}&workCode=${options.workCode}`
                })
              }, 500)
            }
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none'
            })
          }
        })
      }
    },
    goAfterSaleDetail(options) {
      app.globalData.zcatTrack('售后-订单详情-卡片跳转订单详情', options.wxRoomId)
      console.log('goAfterSaleDetail options============', options)
      getWxRoomBoundUserInfoApi({
        wxRoomId: options.wxRoomId
      }).then(res => {
        if (res.status) {
          console.log('goAfterSaleDetail res============', res)
          if (res.result && res.result.nickName) {
            console.log('navigateTo afterSalesDetail============', options)
            console.log(
              'navigateTo url============',
              `/my/afterSalesDetail/index?action=${options.action}&billCode=${options.billCode}&workCode=${options.workCode}`
            )
            uni.reLaunch({
              url: `/my/afterSalesDetail/index?action=${options.action}&billCode=${options.billCode}&workCode=${options.workCode}`
            })
          } else {
            setTimeout(() => {
              uni.navigateTo({
                url: `/my/getRoomNickName/getRoomNickName?action=${options.action}&wxRoomId=${options.wxRoomId}&billCode=${options.billCode}&workCode=${options.workCode}`
              })
            }, 500)
          }
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    },
    goProblemList(options) {
      app.globalData.zcatTrack('售后-我的问题件-卡片跳转我的问题件', options.wxRoomId)
      getWxRoomBoundUserInfoApi({
        wxRoomId: options.wxRoomId,
        wxRoomName: options.wxRoomName
      }).then(res => {
        if (res.status) {
          if (res.result && res.result.nickName) {
            uni.reLaunch({
              url: `/my/abNormalList/index?from=card&action=${options.action}&wxRoomId=${options.wxRoomId}&wxRoomName=${res.result.wxRoomName}`
            })
          } else {
            setTimeout(() => {
              uni.navigateTo({
                url: `/my/getRoomNickName/getRoomNickName?action=${options.action}&wxRoomId=${
                  options.wxRoomId
                }&wxRoomName=${options.wxRoomName || ''}`
              })
            }, 500)
          }
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    },
    goWorkOrderList(options) {
      app.globalData.zcatTrack('工单列表-卡片跳转工单列表', options.wxRoomId)
      uni.reLaunch({
        url: `/my/workOrderList/index?action=${options.action}&wxRoomId=${options.wxRoomId}&wxRoomName=${options.wxRoomName}`
      })
    },
    // 微信群短链进售后列表
    goAfterSaleTwo(options) {
      console.log('----goAfterSaleTwo1:', options)
      getApp().globalData.zcatTrack('首页', '查重引流', '已登录')
      uni.reLaunch({
        url: `/my/afterSalesList/index?groupId=${options.groupId}&workCode=${options.workCode}&billCode=${options.billCode}&token=${options.token}&selectType=${options.selectType}&scene=${options.scene}`
      })
    },
    goAfterSale(options) {
      app.globalData.zcatTrack('售后-售后列表-卡片跳转售后列表', options.wxRoomId)
      getWxRoomBoundUserInfoApi({
        wxRoomId: options.wxRoomId
      }).then(res => {
        if (res.status) {
          if (res.result && res.result.nickName) {
            uni.reLaunch({
              url: `/my/afterSalesList/index?from=afterSales&type=${options.type || ''}&action=${
                options.action
              }&wxRoomId=${options.wxRoomId}&wxRoomName=${res.result.wxRoomName}`
            })
          } else {
            setTimeout(() => {
              uni.navigateTo({
                url: `/my/getRoomNickName/getRoomNickName?action=${options.action}&type=${options.type ||
                  ''}&wxRoomId=${options.wxRoomId}`
              })
            }, 500)
          }
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    },
    /**
     * 初始化数据
     */
    async init(options) {
      if (JSON.stringify(options) === '{}' && this.options) {
        options = this.options
      }
      this.judgeActivityValidity()
      // #ifdef MP-WEIXIN
      this.queryHkActivity()
      // #endif
      this.queryEaccountBindGuide()
      getApp().globalData.isScan = false
      // 初始化页面，尝试唤起年度账单
      console.log('init options:', options)
      // console.log('options.q:', options.q)
      // console.log('app.globalData.query.q:', app.globalData.query.q)
      if (options.action === 'openKeFu') {
        this.openKefu()
        this.hasOpenKeFu = true
      } else if (options.action === 'openWorkOrderList') {
        await this.goWorkOrderList(options)
      } else if (options.action === 'openYearActivity') {
        await this.wxGroupCardJumpYearActivity(options)
      } else if (options.action === 'openProblemList') {
        await this.goProblemList(options)
      } else if (options.action === 'openAfterSale') {
        await this.goAfterSale(options)
      } else if (options.scene === 'checkGoodsWight' && options.selectType === 'check_goods_weight') {
        console.log('----goAfterSaleTwo0:', options)
        this.goAfterSaleTwo(options)
      } else if (options.action === 'openAfterDetail') {
        await this.goAfterSaleDetail(options)
      } else if (options.action === 'openUploadClaim') {
        await this.goUploadClaim(options)
      } else if (options.q || app.globalData.query.q) {
        const url = options.q || app.globalData.query.q
        // 解析普通二维码  const staffCode = getQueryVariable(url, 'staffCode')
        console.log('decodeURIComponent(url)', decodeURIComponent(url))
        const queryStr = decodeURIComponent(url).split('?')[1]
        console.log('queryStr', queryStr)
        if (!queryStr) {
          return
        }
        let scene = ''
        if (queryStr.split('scene=').length > 1) scene = queryStr.split('scene=')[1].split('&')[0]
        console.log('----扫码scene:', scene)
        const queryObj = querystring.decode(queryStr)
        console.log('----扫码obj:', queryObj)
        if (scene) {
          this.handleOptionsScene(scene)
        } else if (queryObj && queryObj.staffCode) {
          this.jumpByStaffCode(queryObj.staffCode)
        } else if (queryObj && queryObj.serviceWorker) {
          this.jumpServiceWorker(queryObj.channel)
        } else if (queryObj && queryObj.scene) {
          this.handleOptionsScene(queryObj.scene)
        }
      } else if (options.staffCode || app.globalData.query.staffCode) {
        // 中通助手跳转
        this.jumpByStaffCode(options.staffCode || app.globalData.query.staffCode)
      } else if (options.shevlesCode || options.scene) {
        // 分享下单跳转
        if (options.scene) {
          const scene = decodeURIComponent(options.scene)
          this.handleOptionsScene(scene)
        } else {
          this.jumpByShevlesCode(options.shevlesCode)
        }
      } else if (options.auditingDetail || app.globalData.query.auditingDetail) {
        // 协议审核跳转（模板消息跳转）
        uni.navigateTo({
          url: `/pages/auditingDetail/auditingDetail?staffCode=${encodeURIComponent(
            options.auditingDetail || app.globalData.query.auditingDetail
          )}`
        })
      } else if (options.billCode) {
        // 分享的运单跳转
        uni.navigateTo({
          url: `/pages/queryOrderNum/queryOrderNum?billCode=${options.billCode}`
        })
      } else if (options.serviceWorker || app.globalData.query.serviceWorker) {
        const channel = options.channel ? options.channel : app.globalData.query.channel
        // 点击外链接跳智能售后
        this.jumpServiceWorker(channel)
      }
      tryGoToNewBill()
    },
    getDiscountBillActivity() {
      getDiscountBillActivityApi({}).then(res => {
        console.log('getDiscountBillActivityApi ===>', res)
        if (res.status) {
          this.inDiscountBillActivity = !!res.result
        } else {
          this.inDiscountBillActivity = false
        }
      })
    },
    // 获取新用户绑单引导
    async queryEaccountBindGuide() {
      try {
        await this.getDiscountBillActivity()
        if (this.inDiscountBillActivity) return
        const { status, result } = await eaccountBindGuideApi({ loginGuideFlag: true })
        if (status && result) {
          this.btnInfo = result
          if (!result.hasGuide && !result.hasElectronicAccountFlag) {
            this.$refs.handlerDialog.open()
          }
        }
      } catch {}
    },
    // /**
    //  * 判断用户授权
    //  */
    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      if (loginRes) {
        tryGoToNewBill()
      }
      return loginRes
    },
    async jumpServiceWorker(channel) {
      app.globalData.zcatTrack('小程序-智能售后', channel)
      const res = await this.guideList()
      if (res.status && res.result && res.result[Object.keys(res.result)[0]] && channel !== 'scanSaleAfterLogin') {
        this.openGuid(res.result)
      } else if (channel === 'scanSaleAfterLogin') {
        // 扫码跳智能售后
        this.onAdvanceItemTap({
          mustLogin: true,
          eventId: 'service_worker'
        })
      } else {
        this.closeTool()
        // 扫码跳智能售后
        await this.showGuideModal('去发起售后吧')
      }
    },
    jumpByStaffCode(staffCode) {
      queryProtocolInfo({
        staffCode
      }).then(res => {
        if (!res.status) {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        } else if (res.result) {
          // 协议已存在，判断协议的状态，然后跳转页面
          // 0-等待通过（申请中），1-申请成功（已合作），2-终止合作，3-申请失败
          if (res.result.status == 1) {
            app.globalData.query = {}
            uni.navigateTo({
              url: '/pagesPackage/newOrder/newOrder'
            })
          } else {
            app.globalData.query = {}
            uni.navigateTo({
              url: '/pagesPackage/staffList/staffList'
            })
          }
        } else {
          // 预处理任务
          app.globalData.putPreloadData(
            'apply',
            Promise.all([
              getStaffInfoByCode({
                request: JSON.stringify({
                  staffCode
                })
              }),
              getCustomerUserInfo()
            ])
          )
          app.globalData.query = {} // 跳转到“申请协议关系”页面

          uni.navigateTo({
            url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${staffCode}`
          })
        }
      })
    },

    // 处理options数据中的scene
    handleOptionsScene(scene) {
      const newScene = decodeURIComponent(scene).split(';')
      const obj = {}
      const that = this
      const handleType = {
        // 扫（寄件码）的二维码
        sendcode: () => {
          // 跳转到下单页面 扫描到的url中的id对应的值作为参数
          uni.reLaunch({
            url: `/pagesPackage/orderToBus/orderToBus?sendingCodeId=${obj.id}&businessUserId=${obj.creator}`
          })
        },
        // 扫（为他人查件）的二维码
        search: () => {
          // 跳转到下单页面 扫描到的url中的id对应的值作为参数
          uni.reLaunch({
            url: `/pagesActivity/owenSearch/index?encryptId=${obj.id}`
          })
        },
        // 扫共享面单账号处理
        sheetsharecode: async () => {
          const loginRes = await this.handleUserAuth()
          if (!loginRes) return
          // 添加共享电子面单账号
          if (!this.wxUser) {
            uni.setStorageSync('shareUserInfo', {
              avatarUrl: 'https://fscdn.zto.com/fs21/M02/49/68/CgRRhGOYLPOAcnGPAAAN75Th1oo411.png',
              nickName: '微信用户'
            })
            that.wxUser = {
              avatarUrl: 'https://fscdn.zto.com/fs21/M02/49/68/CgRRhGOYLPOAcnGPAAAN75Th1oo411.png',
              nickName: '微信用户'
            }
          }
          // 查询信息
          getSheetShareInfoApi({
            encryptId: obj.id
          }).then(res => {
            if (res.status) {
              const result = res.result
              const params = {
                shareType: result.shareType || 2,
                shareAmount: result.shareType === 1 ? result.shareAmount : null,
                useNickName: that.wxUser.nickName,
                usePhotoUrl: that.wxUser.avatarUrl,
                shareAccount: result.shareAccount,
                electronicAccount: result.sheetCode,
                vendorCode: result.vendorCode,
                expressNo: result.expressNo,
                shopId: result.shopId,
                siteCode: result.siteCode,
                siteName: result.siteName,
                eorderType: result.sheetType === 0 ? 4 : result.sheetType,
                encryptId: obj.id
              }
              shareElectronicAccountApi(params).then(res2 => {
                if (res2.status) {
                  uni.showToast({
                    title: '分享面单绑定成功！',
                    icon: 'none',
                    mask: true
                  })
                } else {
                  uni.showToast({
                    title: res2.message,
                    icon: 'none',
                    mask: true
                  })
                }
              })
            } else {
              uni.showToast({
                title: res.message,
                icon: 'none',
                mask: true
              })
            }
          })
        },
        // 代理管理分享处理
        2: async () => {
          const loginRes = await this.handleUserAuth()
          if (!loginRes) return
          miniVerifyAgentIsExist({
            agentRequest: JSON.stringify({
              code: obj.code,
              type: 2
            })
          }).then(res => {
            if (res.status) {
              // res.result.status 0: 终止合作， 1: 合作中
              if (res.result.status === 2) {
                const QRInfo = JSON.stringify({
                  code: obj.code,
                  type: 2,
                  supplierInfoVo: res.result.supplierInfoVo
                })
                uni.navigateTo({
                  url: `/pagesPackage/agentModel/invitationAgent/invitationAgent?QRInfo=${QRInfo}`
                })
              } else {
                const supplierItem = JSON.stringify(res.result)
                uni.navigateTo({
                  url: `/pagesPackage/agentModel/supplierDetail/supplierDetail?supplierItem=${supplierItem}`
                })
              }
            } else {
              uni.showToast({
                title: res.message,
                icon: 'none',
                mask: true
              })
            }
          })
        }
      }
      if (newScene.length === 1) {
        console.log('jumpByShevlesCode newScene.length === 1===>', shevlesCode)
        this.jumpByShevlesCode(scene)
        return
      } // ":"格式的字符串数组处理，“:”左边作为key、右边作为value，赋值给obj

      for (let i = 0; i < newScene.length; i++) {
        const arr = newScene[i].split(':')
        obj[arr[0]] = arr[1]
      }
      console.log('obj', obj)
      const cusType = obj?.type || ''
      if (!cusType) return
      if (handleType[cusType]) {
        handleType[cusType]()
      }
    },

    /** 通过邀请下单页面分享进入该页面处理
     *
     * @param {String} shevlesCode 邀请人唯一标识符
     */
    jumpByShevlesCode(shevlesCode) {
      console.log('jumpByShevlesCode===>', shevlesCode)
      searchShevlesNew({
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
        const result = res.result || {}
        const downOrderType = result?.orderType
        const schedulePickUpTimeRangeType = result?.schedulePickUpTimeRangeType
        app.globalData.putPreloadData('share', Promise.resolve(res))
        app.globalData.query = {}
        uni.navigateTo({
          url: `/pagesPackage/wechatSalesmen/pages/viewShare/viewShare?shevlesCode=${shevlesCode}&businessUserId=${
            result.createUserId
          }${
            downOrderType
              ? `&downOrderType=${downOrderType}&schedulePickUpTimeRangeType=${schedulePickUpTimeRangeType}`
              : ''
          }`
        })
      })
    },
    // 获取公告信息
    getNotice() {
      return new Promise((resolve, reject) => {
        queryNoticeUnreadApi({
          isValid: 1,
          isEffective: 1,
          type: 2
        })
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            resolve(false)
          })
      })
    },

    getMobile() {
      if (app.globalData.store) {
        return app.globalData.store.getters.mobile || ''
      }

      return ''
    },

    /**
     * 广告批量获取接口
     */
    queryBanners() {
      console.log('getApp()----', getApp(), app)
      queryListAdInfo({
        adInfoKeyList: [
          {
            mediaCode: 'zto_kdgjmini',
            adSpaceCode: 'kdgjmini_index_banner_1'
          },
          {
            mediaCode: 'zto_kdgjmini',
            adSpaceCode: 'kdgjmini_index_banner_2'
          },
          {
            mediaCode: 'zto_kdgjmini',
            adSpaceCode: 'kdgjmini_index_banner_3'
          }
        ],
        context: {
          mobile: this.getMobile()
        }
      })
        .then(res => {
          this.swiper = res.result

          if (res.result && res.result.length > 0) {
            const item = res.result[0]
            this.reportAdEvent(item, 'exposure')
          }
        })
        .catch(err => {
          console.log('广告banner列表', err)
        })
    },

    // 广告行为事件上报
    reportAdEvent(item, eventType) {
      reportAdEvent({
        mediaCode: item.mediaCode || '',
        adSpaceCode: item.adSpaceCode || '',
        adId: item.adId || '',
        eventType: eventType || '',
        context: {
          mobile: getApp().globalData.store.getters.mobile || ''
        }
      })
        .then(res => {})
        .catch(err => {})
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    },
    handleActivityClick() {
      // 跳活动/广告
    },
    joinMyHintClose() {
      this.isWitch = false
    },
    showGuideModal(content, cancelText, sureTitle) {
      return new Promise(resolve => {
        uni.showModal({
          title: '提示',
          content,
          cancelText: cancelText || '取消',
          confirmText: sureTitle || '确定',
          confirmColor: '#0659EE',
          cancelColor: '#999',
          success: res => {
            if (res.confirm) {
              // 扫码跳智能售后
              this.onAdvanceItemTap({
                mustLogin: true,
                eventId: 'service_worker'
              })
              resolve(true)
              return
            }
            resolve(false)
          },
          fail: () => {
            resolve(false)
          }
        })
      })
    },

    // 获取关注公众号状态
    async getWeChatUserInfo() {
      try {
        const { status, result } = await getWeChatUserInfo({})
        if (status && result) {
          this.showTips = false
        } else {
          this.showTips = true
        }
      } catch (error) {
        this.showTips = true
      }
    },
    getOpenPrivacyService() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.privacy.policy.version'
      }).then(res => {
        console.log('-----getOpenPrivacyService:', res)
        if (res.status && res.result) {
          uni.setStorageSync('serverProtocolVersion', res.result)
          this.$refs.ztoProtocolConfirm.initData()
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './index.scss';
</style>
