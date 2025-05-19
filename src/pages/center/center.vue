<template>
  <block>
    <view class="header">
      <!-- 头部背景 -->
      <view class="user-info">
        <view class="name-phone-setting" @tap.stop.prevent="goNickAndPhoto">
          <!-- 头像 -->
          <!-- <button open-type="chooseAvatar" @bindchooseavatar="bindchooseavatar"><image mode="scaleToFill" class="avatar" :src="wxUser.avatarUrl"></image></button> -->
          <view class="avatar-area">
            <image
              mode="scaleToFill"
              :class="wxUser.avatarUrl ? 'avatar' : 'avatar-null'"
              :src="
                wxUser.avatarUrl
                  ? wxUser.avatarUrl
                  : 'https://fscdn.zto.com/fs21/M02/49/68/CgRRhGOYLPOAcnGPAAAN75Th1oo411.png'
              "
            ></image>
          </view>

          <view class="name-phone">
            <!-- 昵称 -->
            <view v-if="!needLogin" class="name">
              <text>{{ wxUser.nickName }}</text>
              <image
                mode="scaleToFill"
                class="is-real"
                :src="
                  isRealName
                    ? 'https://fscdn.zto.com/fs21/M01/81/E3/CgRRhWOEYsiAIzG3AAAY27OrRBM862.png'
                    : 'https://fscdn.zto.com/fs21/M00/7D/CA/CgRRhWOESoaAZ0ubAAAYfA6i0QA310.png'
                "
                @tap.stop.prevent="toRealName"
              ></image>
            </view>
            <!-- 未登录 -->
            <view v-if="needLogin" class="needLogin">
              <text>请登录</text>
            </view>
            <text v-if="!needLogin && hasMobile" class="phone">{{ f.encryptMobile(hasMobile) }}</text>
          </view>
        </view>
        <view class="setting" @tap.stop.prevent="toUserInfo">
          <image
            mode="scaleToFill"
            class="setting-image"
            src="https://fscdn.zto.com/fs8/M05/2C/D3/CgRRcWOESoaALN-sAAAQmP3mT5w112.png"
          ></image>
        </view>
      </view>
      <view v-if="tipsShow" class="go-real-name">
        <view class="go-real-name-bkg">
          <image
            style="width: 32rpx; height: 32rpx"
            src="https://fscdn.zto.com/fs21/M00/83/51/CgRRhWOEameAH2t7AAACxwLBJ6A567.png"
            @tap="closeConsum"
          >
          </image>
          <text class="go-real-name-text">{{
            !isRealName ? '因国家邮政局要求，寄件需要您进行实名认证' : '请完善个人信息,可为您提供更好的服务'
          }}</text>
          <view class="real-btn" @tap="immediateConsum">{{ !isRealName ? '立即实名' : '立即完善' }}</view>
        </view>
      </view>
    </view>
    <view class="tools-view" :class="tipsShow ? '' : 'noReal'">
      <view v-if="isShowPrePayMent" class="walletwrap">
        <view v-if="isShowWallet" class="wallet" @tap.stop="walletDetail">
          <view class="yue">
            <text>管家钱包余额</text>
          </view>
          <view class="wallet-mount">
            <view class="mount-left"
              ><text>{{ walletObj.totalAndFreezeMoney }}</text></view
            >
            <view class="mount-right"></view>
          </view>
        </view>
        <view class="wallet" @tap.stop="onGoPrevPayment">
          <view class="yue"
            ><text>预付款钱包（个）</text
            ><image
              class="account-count-img"
              src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
              mode="aspectFit"
              @tap.stop="onShowTips"
            ></image>
          </view>
          <view class="wallet-mount">
            <view class="mount-left"
              ><text>{{ preWalletNum }}</text></view
            >
            <view class="mount-right"></view>
          </view>
        </view>
      </view>
      <view v-if="isShowWallet && !isShowPrePayMent" class="wallet" @tap.stop="walletDetail">
        <view class="yue"
          ><text>管家钱包余额</text>
          <!-- <view class="yue-box" @tap.stop="yueAlert"
            ><image
              class="yue-wen"
              src="https://fscdn.zto.com/fs41/M05/69/D1/CgRRbWQvhYqANIqxAAAJVp_3jrk577.png"
              mode="aspectFit"
            />
            <view v-if="isShowYueAlert" class="yue-doubble">
              <view class="yue-doubble-box">余额与元（人民币）等值使用，使用余额可购买电子面单</view>
              <view class="yue-doubble-arrow"></view>
            </view>
          </view> -->
        </view>
        <!-- <text v-if="walletObj.totalMoney" class="renmin">¥</text> -->
        <view class="wallet-mount">
          <view class="mount-left"
            ><text>{{ walletObj.totalAndFreezeMoney }}</text></view
          >
          <view class="mount-right"
            >查看明细<image
              class="arrow-skan"
              src="https://fscdn.zto.com/fs41/M05/66/24/CgRRbWQuHcGAX5iMAAACcsI3X54709.png"
            ></image
          ></view>
        </view>
      </view>
      <view v-for="(outerItem, outerIndex) in menuFunList" :key="outerIndex" class="advancedTools">
        <!-- 工具栏标题：常用工具&更多服务 -->

        <view class="title">{{ outerItem.title }}</view>
        <!-- 菜单 -->
        <view class="sub-menu">
          <view
            v-for="(innerItem, innerIndex) in outerItem.subMenu"
            :key="innerIndex"
            class="sub-menu-item"
            @tap.stop.prevent="onNavigate(innerItem)"
          >
            <image
              v-if="innerItem.showNewIcon"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/new.png"
              class="new-icon"
            />
            <image :src="innerItem.image" />

            <view>{{ innerItem.name }}</view>
          </view>
        </view>
      </view>
      <view class="version"> 版本号 : {{ VERSION }} </view>
      <view @tap="agreeRefundHandle">同意退款</view>
      <view @tap="remarkInfoHandle">入库信息</view>
      <view @tap="rejectRefundHandle">拒绝退款</view>
    </view>

    <!-- 二维码弹窗 -->
    <van-popup
      :show="qrcodeVisible"
      custom-class="popup"
      position="center"
      @touchmove.native.stop.prevent="touchmove"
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
    <!-- <view v-if="true">
      <input v-model="shareCode" style="width: 100%;border:1px solid #cccccc" type="text" />
      <button @click="goKefu">客户编码</button>
    </view> -->
    <view v-if="isTestTag" class="tagValue">
      <input
        v-model="tagValue"
        class="tagValue-box"
        type="text"
        placeholder="请输入tag值"
        placeholder-style="text-align:left;color:#999;fontSize:26rpx"
      />
      <view class="tagValue-btn" @click="changeTagValue">修改多动态环境tag</view>
    </view>
    <privacy-pop></privacy-pop>
    <zto-dialog
      ref="prewalte"
      :isShowTitle="false"
      :maskClick="true"
      :btnList="btnList"
      @confirms="valideTypeBtnConcels"
    >
      <view slot="content" class="info">
        <view class="info-title">什么是预付款钱包</view>
        <view class="title-one">
          <text>什么是预付款钱包：</text
          >预付款钱包是网点为了方便与客户结算、而为客户开通的虚拟账户，在网点授权后，客户可以充值预付款，并用预付款购买面单、结算运费和杂费等。
        </view>
        <view class="title-one">
          <text>预付款钱包如何绑定到快递管家：</text>预付款钱包通过客户编码与快递管家账号实现绑定。
        </view>
      </view>
    </zto-dialog>
    <zto-protocol-confirm ref="ztoProtocolConfirm" :pre="pageName"></zto-protocol-confirm>
    <agree-refund v-if="agreeRefundVisible" @closed="closeAgreeRefund" @success="refreshAgreeRefundList"></agree-refund>
    <remark-info v-if="remarkInfoVisible" @closed="closeRemarkInfo" @confirm="refreshRemarkInfo" />
    <reject-refund v-if="rejectRefundVisible" @closed="closeRejectRefund" @success="refreshRefundList" />
  </block>
</template>
<script module="f" lang="wxs" src="../../utils/filter.wxs"></script>
<script>
import { mapState, mapActions, mapMutations } from 'vuex'
import vanPopup from '@/components/popup/index'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import AgreeRefund from '@/components/returnScan/agree-refund.vue'
import RemarkInfo from '@/components/returnScan/remark-info.vue'
import RejectRefund from '@/components/returnScan/reject-refund.vue'

import { wxGetUserInfo, login } from '@/utils/service'
import { getPropertiesFromApollo, getCustomerUserInfo } from '@/api/userInfo'
import { walletRegisterQueryApi } from '@/api/buySheet/buySheet'

import { menuList, menu } from './data/data.js'
import { env } from '@/config/env'
import { VERSION } from '@/config/system'
import { prePayWalletQueryList } from '@/api/prepayment/prepayment'
import { showTip } from '@/utils/util'

const app = getApp()

export default {
  components: {
    RejectRefund,
    RemarkInfo,
    AgreeRefund,
    vanPopup,
    PrivacyPop
  },
  data() {
    return {
      pageName: 'center',
      VERSION,
      closed: false,
      focusVisiable: true,
      qrcodeVisible: false,
      menuList: [],

      //菜单列表数据模型
      isRealName: false,

      //是否实名
      hasMobile: false,

      //是否有登陆手机号
      needLogin: false,

      //是否授权
      // 完善信息tip 是否显示
      tipsShow: false,

      state: {
        userInfo: {
          nickName: ''
        }
      },

      outerItem: {
        outerIndex: '',
        title: '',
        subMenu: []
      },

      innerItem: {
        url: '',
        eventId: '',
        innerIndex: '',
        image: '',
        name: ''
      },
      wxUser: {
        avatarUrl: 'https://fscdn.zto.com/fs21/M02/49/68/CgRRhGOYLPOAcnGPAAAN75Th1oo411.png',
        nickName: '微信用户'
      },
      isLoading: false,
      shortLinkCode: undefined,
      showWallet: false,
      walletObj: {},
      shareCode: '',
      openServiceFlag: false,
      tagValue: '',
      walletList: [],
      btnList: [{ text: '我知道了', event: 'confirms' }],
      agreeRefundVisible: false,
      remarkInfoVisible: false,
      rejectRefundVisible: false
    }
  },
  computed: {
    ...mapState({
      isShopeVersionUser: state => state.shopVersion.isShopeVersionUser,
      boundStores: state => state.shopVersion.boundStores
    }),
    isShowWallet() {
      const { showWallet, needLogin } = this
      return !!(!needLogin && showWallet)
    },
    menuFunList() {
      const temList = [
        {
          title: '常用服务',
          subMenu: [
            menu.tools_face_sheet,
            menu.send_address,
            menu.receive_address,
            menu.home_template,
            menu.tools_printer
          ]
        },
        {
          title: '更多服务',
          subMenu: [
            menu.center_chongzhi,
            menu.discount_order,
            menu.discount_invoice,
            menu.shop_mange,
            menu.tools_my_goods,
            menu.tool_my_agent,
            menu.reminder_settings,
            menu.services_feedback,
            menu.online_services
            // menu.shopVersion
          ]
        }
      ]
      if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForOtom) {
        temList[1].subMenu.push(menu.oneToOne)
      }
      return temList
    },
    isTestTag() {
      const isFlag = !!(env.env !== 'pro' && env.env !== 'pre')
      if (isFlag) {
        this.tagValue = uni.getStorageSync('TAGValue') || ''
      }
      return isFlag
    },
    isShowPrePayMent() {
      return app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPrePayWallet
    },
    preWalletNum() {
      if (this.walletList) return this.walletList.length
      return 0
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log(app.globalData.store.getters)
    this.getOpenService()
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    this.setData({
      needLogin: !app.globalData.store.getters.mobile ? true : app.globalData.store.getters.mobile ? false : true
    })
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    const list = [...menuList]
    this.menuList = list
    this.wxUser = uni.getStorageSync('shareUserInfo')
    console.log('this.wxUser', this.wxUser)
    this.onShowClone3389()
  },
  methods: {
    ...mapMutations(['SET_IS_SHOP_VERSION_USER', 'SET_BOUND_STORES']),
    ...mapActions(['GETBOUNDSTORE']),
    refreshRemarkInfo(data) {
      console.log('success ====>', data)
      this.remarkInfoVisible = false
    },
    refreshAgreeRefundList(data) {
      console.log('success ====>', data)
      this.agreeRefundVisible = false
    },
    refreshRefundList(data) {
      console.log('success ====>', data)
      this.rejectRefundVisible = false
    },
    agreeRefundHandle() {
      this.agreeRefundVisible = true
      console.log('agreeRefundHandle ===>', this.agreeRefundVisible)
    },
    rejectRefundHandle() {
      this.rejectRefundVisible = true
      console.log('agreeRefundHandle ===>', this.rejectRefundVisible)
    },
    remarkInfoHandle() {
      this.remarkInfoVisible = true
    },
    closeRemarkInfo() {
      this.remarkInfoVisible = false
    },
    closeRejectRefund() {
      this.rejectRefundVisible = false
      console.log('closeAgreeRefund ===>', this.rejectRefundVisible)
    },
    closeAgreeRefund() {
      this.agreeRefundVisible = false
      console.log('closeAgreeRefund ===>', this.agreeRefundVisible)
    },
    goKefu() {
      uni.navigateTo({
        url: `/pagesPackage/customerBusinessCard/checkLinkCode/checkLinkCode?shareCode=${this.shareCode}`
      })
    },
    onDown() {
      uni.navigateTo({
        url: `/pagesActivity/wechatList/wechatList`
      })
    },
    onDown2() {
      uni.navigateTo({
        url: `/pagesPackage/center/page/eFaceAccount/eFaceAccount`
      })
    },
    async goNickAndPhoto() {
      console.log('this.isLoading()', this.isLoading)
      if (this.isLoading) {
        return
      }
      this.isLoading = true
      const res = await this.$handleUserLogin()
      if (!res) {
        setTimeout(() => {
          this.isLoading = false
        }, 1500)

        return
      }
      this.isLoading = false
      uni.navigateTo({
        url: '/pagesPackage/center/page/nickAndPhoto/index'
      })
    },
    bindchooseavatar(e) {
      console.log(e)
    },
    closeFocus() {
      this.focusVisiable = false
    },
    closeQrcodeAuthPopup() {
      this.qrcodeVisible = false
    },
    goFocus() {
      this.qrcodeVisible = true
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShowClone3389() {
      this.getOpenPrivacyService()
      this.setData({
        needLogin: !app.globalData.store.getters.mobile ? true : app.globalData.store.getters.mobile ? false : true
      })
      if (!app.globalData.store.getters.mobile) {
        this.tipsShow = false
        this.closed = false
        return
      }
      this.getCustomerUserInfoQuery()
      this.walletRegisterQuery()
      if (app.globalData.tabbarIndex != 3) {
        app.mtj.trackEvent('tabbar_mine')
      }
      app.globalData.tabbarIndex = 3
      this.queryWalletList()
    },
    getCustomerUserInfoQuery() {
      getCustomerUserInfo()
        .then(res => {
          if (res.status) {
            const isRealName = res.result.realName
            const mobile = res.result.mobile
            const shopName = res.result.shopName //身份标签是否存在&&是否实名

            const tags = res.result.tags
            this.$nextTick(() => {
              this.hasMobile = mobile || app.globalData.store.getters.mobile
              this.isRealName = isRealName
              this.tipsShow = this.closed ? false : !isRealName || !tags
            })
            this.SET_IS_SHOP_VERSION_USER(!!(tags === 9 || tags === '9') && isRealName)
            console.log(this.isShopeVersionUser)
            console.log(this.tipsShow)
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          console.warn('查询用户基础资料失败', err)
        })

      app.globalData.tabbarIndex = 3
    },
    // 钱包开通查询
    walletRegisterQuery() {
      walletRegisterQueryApi({})
        .then(res => {
          if (res && res.status) {
            const result = res.result && Array.isArray(res.result) ? res.result : []
            if (result.length === 0) {
              result.push({
                totalAndFreezeMoney: 0,
                walletNo: null
              })
            }
            const walletObj = result[0]
            if (!walletObj.totalAndFreezeMoney) {
              walletObj.totalAndFreezeMoney = 0
            }
            this.walletObj = walletObj
            this.showWallet = true
          } else {
            this.walletObj = {}
            this.showWallet = false
            // showTip(res.message || '网络异常，请稍后重试', '', 2000)
          }
        })
        .catch(err => {
          this.walletObj = {}
          this.showWallet = false
        })
    },
    getOpenService() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.feedBackFlag'
      }).then(res => {
        if (res.status) {
          this.openServiceFlag = res.result
        }
      })
    },
    /**
     * 页面跳转
     */
    async onNavigate(e) {
      if (this.isLoading) {
        return
      }
      this.isLoading = true
      const url = e.url
      const eventId = e.eventId
      const res = await this.$handleUserLogin()
      if (!url || !res) {
        setTimeout(() => {
          this.isLoading = false
        }, 1500)
        return
      }
      this.isLoading = false
      if (!uni.getStorageSync('shareUserInfo')) {
        uni.setStorageSync('shareUserInfo', {
          avatarUrl:
            'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
          nickName: '微信用户'
        })
      }
      if (eventId === 'shopVersion') {
        this.getShopVersionInfo(e)
      } else if (eventId === 'discount_invoice') {
        uni.showModal({
          title: '',
          content: '功能开发中，开票请到电脑端vip.zto.com“快递管家-开票管理”开票',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        // showTip()
      } else {
        this.jumpRouterUrl(url, eventId)
      }
    },
    jumpRouterUrl(url, eventId) {
      if (eventId === 'online_services') {
        const h5Url = 'https://online.zto.com?configId=147be62c421f418abc96112dcdd04dae&pcType=clientDialog'
        uni.navigateTo({
          url: `${url}?url=${encodeURIComponent(h5Url)}`
        })
      } else {
        uni.navigateTo({
          url: url
        })
      }
    },
    // 获取门店版信息
    getShopVersionInfo(e) {
      this.GETBOUNDSTORE({})
        .then(des => {
          console.log('----shopsInfo:', des)
          if (des.status) {
            const result = des.result || {}
            const stores = result.hasBoundStore ? result.boundStoreList : undefined
            // console.log('----shopsInfo11:', stores)
            this.SET_BOUND_STORES(stores)
            const url = e.url
            const twoUrl = e.twoUrl
            if (stores && stores.length > 0) {
              uni.navigateTo({
                url: twoUrl
              })
            } else {
              uni.navigateTo({
                url: url
              })
            }
          }
        })
        .catch(err => {
          console.log('----shopsInfo-err:', err)
        })
    },
    /**
     * 跳转到个人信息
     */
    async toUserInfo() {
      console.log('跳转个人信息')
      if (this.isLoading) {
        return
      }
      this.isLoading = true
      const res = await this.$handleUserLogin()
      if (!res) {
        setTimeout(() => {
          this.isLoading = false
        }, 1500)

        return
      }
      this.isLoading = false
      uni.navigateTo({
        url: '/my/userInfo/userInfo'
      })
    },

    /**
     * 获取用户信息
     */
    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        console.log('用户拒绝授权')
        return
      } //登录

      login().then(() => {
        this.onShowClone3389({})
        wxGetUserInfo().then(() => {
          this.onShowClone3389({})
        })
        this.setData({
          needLogin: true
        })
        this.closeAuthPopup() // 数据埋点
      })
    },

    /**
     * 跳转到实名认证页面
     */
    toRealName() {
      uni.navigateTo({
        url: '/my/realName/realName'
      })
    },

    /**
     * 完善 身份信息
     */
    immediateConsum() {
      if (this.isRealName) {
        uni.navigateTo({
          url: '/my/userInfo/userInfo'
        })
      } else {
        this.toRealName()
      }
    },

    /**
     * 关闭完善 身份信息
     */
    closeConsum() {
      this.setData({
        tipsShow: false
      })
      this.closed = true
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    },
    walletDetail() {
      app.globalData.zcatTrack('点击次数', '管家钱包')
      const that = this
      const url = that.$urls.WALLETDEATIL
      uni.navigateTo({
        url
      })
    },
    onGoPrevPayment() {
      app.globalData.zcatTrack('点击次数', '预付款钱包')
      uni.navigateTo({
        url: `/my/prepayment/prepayList`
      })
    },
    changeTagValue() {
      uni.setStorageSync('TAGValue', this.tagValue)
      showTip('已保存请重新启动小程序', '', 2000)
    },
    // 查询预付钱包数量
    async queryWalletList() {
      try {
        const { status, result } = await prePayWalletQueryList({})
        if (status) {
          this.walletList = result || []
        }
      } catch (error) {}
    },
    onShowTips() {
      this.$refs.prewalte.open()
    },
    valideTypeBtnConcels() {
      this.$refs.prewalte.close()
    },
    getOpenPrivacyService() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.privacy.policy.version'
      }).then(res => {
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
.version {
  padding-top: 20rpx;
  text-align: center;
  color: #999999;
  font-size: 28rpx;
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
    top: -10rpx;
    font-size: 50rpx;
    color: #ccc;
  }

  .qrcode-image {
    width: 400rpx;
    height: 400rpx;
  }
}

.qrcode-tips {
  padding: 0 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;

  .qrcode-tips-text {
    font-size: 26rpx;

    .focus {
      padding-left: 5rpx;
      color: #397dff;
      text-decoration: underline;
    }
  }
}

/* pages/center/sheetTemplate.wxss */
.new-image {
  position: absolute;
  width: 52rpx !important;
  height: 24rpx !important;
  top: 10rpx;
  right: 20rpx;
}

.avatar {
  width: 110rpx;
  height: 110rpx;
  border-radius: 50%;
}
.tools-view {
  position: relative;
  top: -145rpx;
  &.noReal {
    top: -240rpx;
  }
}
.header {
  height: 551rpx;
  width: 100%;
  background: url('https://fscdn.zto.com/fs8/M01/EB/A9/CgRfYWOESoiAHfGyAArKlOPoV8o033.png') no-repeat center center;
  background-size: 100% 551rpx;
  .go-real-name {
    padding: 0 20rpx;
    position: relative;
    top: 326rpx;
    .go-real-name-bkg {
      height: 82rpx;
      background: url('https://fscdn.zto.com/fs8/M01/73/30/CgRUnWOEZLKAPnJQAACMNCV_iOk881.png') no-repeat center center;
      background-size: 100% 82rpx;
      padding: 0 16rpx;
      display: flex;
      align-items: center;
      justify-content: space-evenly;
      .go-real-name-text {
        font-size: 26rpx;
        color: #ffffff;
      }
      .real-btn {
        padding: 6rpx 12rpx;
        background-color: #ffffff;
        font-size: 22rpx;
        font-weight: 400;
        color: #0279ff;
        border-radius: 24rpx;
      }
    }
  }
}

.headerBottom {
  margin-bottom: 68rpx;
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
  color: #333;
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

.my-bg {
  width: 100%;
  height: 552rpx;
}

.user-info {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #fff;
  top: 180rpx;
  width: 100%;
  .name-phone-setting {
    display: flex;
    align-items: center;
    padding-left: 30rpx;
    .is-real {
      padding-left: 20rpx;
      width: 116rpx;
      height: 46rpx;
    }
  }

  .setting-image {
    width: 48rpx;
    height: 48rpx;
    padding-right: 38rpx;
    padding-top: 10rpx;
  }
}
.avatar-area {
  width: 110rpx;
  height: 110rpx;
  border-radius: 50%;
  margin: 0 30rpx 0 0;
  background-color: #e6f1fe;
  border: 4rpx solid #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}
.avatar-null {
  width: 58rpx;
  height: 68rpx;
}
.avatar {
  width: 110rpx;
  height: 110rpx;
  overflow: hidden;
  border-radius: 50%;
}

.name-phone {
}

.name {
  font-size: 42rpx;
  font-weight: bold;
  display: flex;
  align-items: center;
  color: #01112e;
}
.needLogin {
  margin-top: 10rpx;
  font-size: 42rpx;
  display: flex;
  align-items: center;
  font-weight: bold;
  color: #01112e;
}
.phone {
  margin-top: 10rpx;
  font-size: 28rpx;
  display: flex;
  align-items: center;
  color: #666666;
}

.edit {
  width: 25rpx;
  height: 25rpx;
  margin-right: 11rpx;
}

.realName {
  display: inline-block;
  text-align: center;
  font-size: 22rpx;
  color: white;
  margin-left: 24rpx;
  width: 84rpx;
  height: 32rpx;
  border-radius: 4rpx;
}

.hasRealName {
  background: linear-gradient(90deg, #3c7eff 0%, #2f75ff 100%);
}

.needRealName {
  background: linear-gradient(90deg, #ff6d6d 0%, #ff9595 100%);
}

.consummateMes {
  box-sizing: border-box;
  position: absolute;
  bottom: -48rpx;
  left: 20rpx;
  right: 20rpx;
  height: 96rpx;
  background-color: #fff;
  border-radius: 8rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-right: 24rpx;
  box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.08);
}

.consumBtn {
  flex: 0 0 auto;
  width: 128rpx;
  height: 44rpx;
  line-height: 44rpx;
  background: linear-gradient(146deg, rgba(60, 126, 255, 1) 0%, rgba(47, 117, 255, 1) 100%);
  border-radius: 22rpx;
  text-align: center;
  font-size: 22rpx;
  color: #fff;
  padding: 0;
  border: none;
}

.advancedTools {
  background: #fff;
  margin: 20rpx;
  padding-bottom: 8rpx;
  border-radius: 24rpx;
}
.wallet {
  width: 710rpx;
  height: 170rpx;
  box-sizing: border-box;
  margin: 0 auto;
  margin-top: 20rpx;
  padding: 28rpx;
  background: #ffffff;
  border-radius: 24rpx;
  .yue {
    width: 350rpx;
    height: 34rpx;
    font-size: 28rpx;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #666666;
    line-height: 34rpx;
    display: flex;
    align-items: center;
    .yue-box {
      width: 32rpx;
      height: 32rpx;
      margin-left: 12rpx;
    }
    .yue-wen {
      width: 100%;
      height: 100%;
    }
    .yue-doubble {
      width: 403rpx;
      height: 111rpx;
      box-sizing: border-box;
      position: absolute;
      left: 50px;
      top: -80rpx;
      z-index: 10;
      .yue-doubble-box {
        width: 403rpx;
        height: 93rpx;
        box-sizing: border-box;
        padding: 10rpx 0 0 10rpx;
        background: rgba(0, 0, 0, 0.7);
        border-radius: 16rpx;

        font-size: 26rpx;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #ffffff;
        line-height: 37rpx;
      }
      .yue-doubble-arrow {
        margin-left: 70rpx;

        width: 0;
        height: 0;
        border: 18rpx solid transparent;
        border-bottom: 0 solid transparent;
        border-top-color: rgba(0, 0, 0, 0.75);
      }
    }
  }
  .wallet-mount {
    height: 65rpx;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    margin-top: 16rpx;
    color: #333333;
    line-height: 65rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .mount-left {
      display: flex;
      align-items: flex-end;
      height: 65rpx;
      font-size: 46rpx;
      .renmin {
        font-size: 40rpx;
        margin-right: 5rpx;
      }
    }
    .mount-right {
      height: 40rpx;
      font-size: 28rpx;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #0659ee;
      line-height: 40rpx;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      .arrow-skan {
        width: 36rpx;
        height: 36rpx;
      }
    }
  }
}
.walletwrap {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 710rpx;
  background: #ffffff;
  border-radius: 24rpx;
  margin: 0 auto;
  margin-top: 30rpx;
  .wallet {
    width: 50%;
    height: 170rpx;
    box-sizing: border-box;
    margin: 0 auto;
    padding: 28rpx;
    .yue {
      width: 350rpx;
      height: 34rpx;
      font-size: 24rpx;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #999da3;
      line-height: 34rpx;
      display: flex;
      align-items: center;
      .account-count-img {
        width: 28rpx;
        height: 28rpx;
        margin-left: 8rpx;
      }
      .yue-box {
        width: 32rpx;
        height: 32rpx;
        margin-left: 12rpx;
      }
      .yue-wen {
        width: 100%;
        height: 100%;
      }
      .yue-doubble {
        width: 403rpx;
        height: 111rpx;
        box-sizing: border-box;
        position: absolute;
        left: 50px;
        top: -80rpx;
        z-index: 10;
        .yue-doubble-box {
          width: 403rpx;
          height: 93rpx;
          box-sizing: border-box;
          padding: 10rpx 0 0 10rpx;
          background: rgba(0, 0, 0, 0.7);
          border-radius: 16rpx;

          font-size: 26rpx;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #ffffff;
          line-height: 37rpx;
        }
        .yue-doubble-arrow {
          margin-left: 70rpx;

          width: 0;
          height: 0;
          border: 18rpx solid transparent;
          border-bottom: 0 solid transparent;
          border-top-color: rgba(0, 0, 0, 0.75);
        }
      }
    }
    .wallet-mount {
      height: 48rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: bold;
      margin-top: 16rpx;
      color: #1f2835;
      line-height: 48rpx;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      .mount-left {
        display: flex;
        align-items: flex-end;
        height: 48rpx;
        font-size: 40rpx;
        .renmin {
          font-size: 40rpx;
          margin-right: 5rpx;
        }
      }
      .mount-right {
        width: 12rpx;
        height: 12rpx;
        border-top: 2rpx solid #1f2835;
        border-right: 2rpx solid #1f2835;
        transform: rotate(45deg);
        margin-left: 15rpx;
      }
    }
  }
}

.title {
  display: flex;
  align-items: center;
  padding: 28rpx 30rpx 30rpx 30rpx;
  color: #01112e;
  font-size: 32rpx;
  font-weight: 600;
}

.sub-menu {
  background: #fff;
  color: #333333;
  font-size: 24rpx;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
  border-radius: 24rpx;
}

.sub-menu-item {
  position: relative;
  text-align: center;
  width: 25%;
  padding-bottom: 20rpx;
  .new-icon {
    position: absolute;
    top: -20rpx;
    right: 26rpx;
    width: 38rpx;
    height: 36rpx;
  }
}

.sub-menu-item image {
  width: 64rpx;
  height: 64rpx;
  display: block;
  margin: 0 auto;
  padding-bottom: 12rpx;
}
.tagValue {
  display: flex;
  padding-left: 20rpx;
  margin-bottom: 200rpx;
  .tagValue-box {
    width: 710rpx;
    height: 50rpx;
    line-height: 50rpx;
    border: 1rpx solid #ddd;
    border-radius: 8rpx;
    padding-left: 20rpx;
  }
  .tag-placeholder {
    font-size: 26rpx;
    color: #999;
  }
  .tagValue-btn {
    width: 400rpx;
    height: 50rpx;
    line-height: 50rpx;
    text-align: center;
    font-size: 28rpx;
    color: #fff;
    background: #006aff;
  }
}
.info {
  color: #1f2835;
  .info-title {
    font-size: 36rpx;
    font-weight: 500;
  }
  .title-one {
    font-size: 30rpx;
    font-weight: 400;
    margin-top: 30rpx;
    text {
      font-weight: bold;
    }
  }
  .title-two {
    font-size: 30rpx;
    font-weight: 400;
    color: #006aff;
  }
}
</style>
