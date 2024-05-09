<template>
  <view class="business-card-wrap">
    <view class="tiptext">{{
      customerCard
        ? '您还可将网点发放的二维码分享给您的客服同事，验证通过后您的客服将无需依赖网点，可自助处理快递售后问题'
        : '推荐使用【客户密钥】一键绑定面单账号（仅快递管家）'
    }}</view>
    <view class="customcard">
      <image
        class="cardicon"
        src="https://fscdn.zto.com/fs41/M08/DD/D0/CgRReWP297-AQ0m0AAArLOuSeZY694.png"
        mode="widthFix"
      />
      <view class="cardinfo">
        <view class="customnamewrap">
          <text class="cusname">{{ customerInfo.crmCustomerName }}</text>
          <text>{{ customerInfo.crmCustomerCode }}</text>
          <image
            src="https://fscdn.zto.com/fs41/M01/DD/D0/CgRReWP297-AC1USAAAEC0a16nY612.png"
            mode="widthFix"
            @click="() => copyValue(customerInfo.crmCustomerCode)"
          />
        </view>
        <view class="hasopen">
          <text>已开通电子面单：{{ sheetInfo.total }} 个</text>
          <image
            src="https://fscdn.zto.com/fs41/M00/85/A9/CgRRbWP297-AApXnAABqmDJCj3Q099.png"
            mode="widthFix"
            @click="onQueryCrmCustomerSecret"
          />
        </view>
      </view>
    </view>
    <view class="middle-wrap">
      <view class="content">
        <view v-for="(item, index) in sheetInfo.list" :key="index" class="cell">
          <view class="cell-left">
            <view v-if="item.enable === '0'" class="nouse">禁用</view>
            <view class="cell-left-top">
              <image class="platform-icon" :src="item.platformIcon"></image>
              <view class="platinfoswrap">
                <view class="platinfos">
                  <text>{{ item.companyId }}</text>
                  <i class="iconfont icon-copy copy-icon" @click="() => copyValue(item.companyId)"></i>
                </view>
                <view class="cell-left-bottom">{{ item.shopName }} </view>
              </view>
            </view>
          </view>
          <view
            v-if="item.eOrderType === 1 || item.eOrderType === '1'"
            class="cell-right"
            @click="onQueryOfflineSheetSecretApi(item.companyId)"
          >
            <text>面单密钥</text>
          </view>
          <view
            v-if="item.eOrderType !== 1 && item.eOrderType !== '1' && item.eOrderType !== 4 && item.eOrderType !== '1'"
            class="cell-right"
            @click="() => toLeaflet()"
          >
            <text>绑定快递管家</text>
          </view>
        </view>
      </view>
      <view v-if="isShowMore" class="load-more-wrap" @click="() => loadMore()">
        <text>加载更多</text>
        <image src="https://fscdn.zto.com/fs41/M03/E7/EF/CgRReWP3EFuAC9UzAAADTML1O74462.png" mode="widthFix" />
      </view>
    </view>
    <view class="bottom-wrap">
      <view class="link-wrap">
        <!-- <view class="cell" @click="() => toUse()">
          <view class="title">
            <view class="titleleft">
              <text class="titletext">快递管家（vip.zto.com）</text>
              <image
                class="titleicon"
                src="https://fscdn.zto.com/fs41/M01/76/A4/CgRRbWP2zFOAVK8hAAAxRhRDaOQ591.png"
                mode="widthFix"
              />
            </view>
            <view v-if="customerCard" class="go-scale">
              <text>去售后</text>
              <image
                style="width:11rpx;height:19rpx;margin-left:12rpx;"
                src="https://fscdn.zto.com/fs41/M0B/6A/72/CgRReWTd7rmAdYSbAAAA5qwQyvQ320.png"
              />
            </view>
            <view v-else class="titleright">
              <text>绑单去使用</text>
              <image src="https://fscdn.zto.com/fs41/M0A/76/A6/CgRRbWP2zFqAVLgkAAABsPPbRQI374.png" mode="widthFix" />
            </view>
          </view>
          <view class="decttext">中通商家一站式服务平台</view>
          <view class="tablist">
            <view class="tabone">
              <image src="https://fscdn.zto.com/fs41/M01/D0/33/CgRReWP20FKAeEFoAAAdLkfw0eY711.png" mode="widthFix" />
              <view class="tabtext">自助售后</view>
            </view>
            <view class="tabone">
              <image src="https://fscdn.zto.com/fs41/M03/B4/B0/CgRRbWP4CZqAAbOOAAAYqEk-fp0176.png" mode="widthFix" />
              <view class="tabtext">打单发货</view>
            </view>
            <view class="tabone">
              <image src="https://fscdn.zto.com/fs41/M01/0C/D6/CgRReWP4CZqAYZyhAAAaGz6ZEbQ178.png" mode="widthFix" />
              <view class="tabtext">面单充值</view>
            </view>
            <view class="tabone">
              <image src="https://fscdn.zto.com/fs41/M0A/B4/B0/CgRRbWP4CZuAZYehAAAamiyuXOs602.png" mode="widthFix" />
              <view class="tabtext">财务对账</view>
            </view>
          </view>
        </view> -->
        <view class="cell" @click="() => toOpenPlatform()">
          <view class="title">
            <view class="titleleft">
              <text class="titletext">集成主流ERP 开通自助售后</text>
            </view>
            <view class="titleright">
              <text>查看更多</text>
              <image src="https://fscdn.zto.com/fs41/M0A/76/A6/CgRRbWP2zFqAVLgkAAABsPPbRQI374.png" mode="widthFix" />
            </view>
          </view>
          <view class="labels">
            <text>拦截退改</text>
            <text>催件</text>
            <text>签收未到</text>
            <text>在线理赔</text>
          </view>
          <view class="tablist">
            <view class="tabone">
              <image src="https://fscdn.zto.com/fs41/M09/0C/D6/CgRReWP4CZqAPZEBAABByTQ8q-8136.png" mode="widthFix" />
              <view class="tabtext">旺店通</view>
            </view>
            <view class="tabone">
              <image src="https://fscdn.zto.com/fs41/M06/0C/D6/CgRReWP4CZqAaYNMAAAar9GzfZo990.png" mode="widthFix" />
              <view class="tabtext">聚水潭</view>
            </view>
            <view class="tabone">
              <image src="https://fscdn.zto.com/fs41/M05/0C/D6/CgRReWP4CZqAe4LfAAAqUYb6eRA024.png" mode="widthFix" />
              <view class="tabtext">吉客云</view>
            </view>
            <view class="tabone">
              <image src="https://fscdn.zto.com/fs41/M00/B4/B0/CgRRbWP4CZuAXC_XAAAS0RjQbBY820.png" mode="widthFix" />
              <view class="tabtext">更多</view>
            </view>
          </view>
        </view>
        <view class="cell">
          <view class="title">
            <view class="titleleft">
              <text class="titletext">快递管家</text>
            </view>
            <view class="titleright" @tap.stop="jumpShou('liji')">
              <text>立即体验小程序</text>
              <image src="https://fscdn.zto.com/fs41/M0A/76/A6/CgRRbWP2zFqAVLgkAAABsPPbRQI374.png" mode="widthFix" />
            </view>
          </view>
          <view class="decttext">中通商家一站式服务平台</view>
          <view class="tablist">
            <view class="tabone tabone-one" @tap.stop="jumpShou('zhi')">
              <image src="https://fscdn.zto.com/fs41/M08/31/06/CgRRbWY8fFiAdbi1AAB2U2PF5KU174.png" mode="widthFix" />
              <view class="tabtext">智能售后</view>
            </view>
            <view class="tabone tabone-two" @tap.stop="jumpShou('xia')">
              <image src="https://fscdn.zto.com/fs41/M0B/F0/99/CgRRbWY5xrKAR90GAAAKXAApl98374.png" mode="widthFix" />
              <view class="tabtext">下单寄件</view>
            </view>
            <view class="tabone tabone-three" @tap.stop="jumpShou('da')">
              <image src="https://fscdn.zto.com/fs41/M04/F0/99/CgRRbWY5xrKAYl9AAAAQrHXNs6M904.png" mode="widthFix" />
              <view class="tabtext">打单发货</view>
            </view>
            <view class="tabone tabone-four" @tap.stop="jumpShou('shi')">
              <image src="https://fscdn.zto.com/fs41/M06/F0/99/CgRRbWY5xrKAcRH0AAAR_AMdSBE082.png" mode="widthFix" />
              <view class="tabtext">实时物流查询</view>
            </view>
          </view>
          <view class="tablist marTop">
            <view class="tabone tabone-one" @tap.stop="jumpShou('mian')">
              <image src="https://fscdn.zto.com/fs41/M0B/5E/FF/CgRReWY5xrKAIuTXAAANoh9MN_s896.png" mode="widthFix" />
              <view class="tabtext">面单充值</view>
            </view>
            <view class="tabone tabone-two" @tap.stop="jumpShou('cai')">
              <image src="https://fscdn.zto.com/fs41/M02/F0/99/CgRRbWY5xrGASqagAAANShmHssU382.png" mode="widthFix" />
              <view class="tabtext">财务对账</view>
            </view>
            <view class="tabone tabone-three" @tap.stop="jumpShou('kuai')">
              <image src="https://fscdn.zto.com/fs41/M0B/F0/99/CgRRbWY5xrKADUq9AAALCXc23oQ470.png" mode="widthFix" />
              <view class="tabtext">快递异常预警</view>
            </view>
            <view class="tabone tabone-four" @tap.stop="jumpShou('ting')">
              <image src="https://fscdn.zto.com/fs41/M02/F0/99/CgRRbWY5xrKAQVJTAAATLbivA0c793.png" mode="widthFix" />
              <view class="tabtext">停发查询</view>
            </view>
          </view>
        </view>
      </view>
      <!-- <view v-if="!!bannerInfo.image" class="ad-wrap">
        <image :src="bannerInfo.image" @click="() => toAd(bannerInfo.linkUrl)"></image>
      </view> -->

      <view class="ad-wrap">
        <image src="https://fscdn.zto.com/fs41/M06/82/84/CgRReWY7PJGAQ1UVAALDsURD354443.png"></image>
      </view>
      <view class="bottom-bg">
        <view class="bottom-left">
          <view class="one">pc端网址：</view>
          <view class="one two">vip.zto.com</view>
          <view class="one three">提供多版本服务，供您选择</view>
        </view>
        <view class="scan-app">
          <view class="one app-one">扫码下载app</view>
          <view class="wxcode-right">
            <image
              :show-menu-by-longpress="true"
              class="qrcode-image"
              src="https://fscdn.zto.com/fs41/M0A/5F/FC/CgRReWY5zqGAQH43AACzqVQMJsE393.png"
            ></image>
          </view>
          <view class="one app-one">便捷打单，在线售后</view>
        </view>
        <view class="miniapp">
          <view class="one app-one">关注公众号</view>
          <view class="wxcode-right">
            <image
              :show-menu-by-longpress="true"
              class="qrcode-image"
              src="https://fscdn.zto.com/fs41/M0B/5F/FC/CgRReWY5zqGATNkjAACOeD-EOjo371.png"
            ></image>
          </view>
          <view class="one app-one">手机上也能跟踪物流了</view>
        </view>
      </view>
    </view>
    <uni-popup ref="popup">
      <view class="popup-conter-wrap">
        <i class="iconfont icon-guanbi" @click="onClose"></i>
        <view class="code">
          {{ popupInfo.type === 1 ? '客户编码' : '电子面单账号' }}
          <text>{{ popupInfo.code }}</text>
          <i class="iconfont icon-copy copy-icon" @click="() => copyValue(popupInfo.code)"></i>
        </view>
        <view class="secret"
          >密钥: <text>{{ popupInfo.secret }}</text></view
        >
        <view class="btns" @click="() => copyValue(popupInfo.secret)">复制密钥</view>
      </view>
    </uni-popup>
    <zto-dialog
      ref="dialog"
      :maskClick="true"
      :isShowTitle="false"
      :btnList="btnList"
      @cancel="handleCancel"
      @confirm="handleConfirm"
    >
      <view slot="content" class="info">
        <view class="title-one">
          本次分享的所有面单账号已成功绑定至 快递管家账号：
        </view>
        <view class="title-two"> {{ getPhoneListStr }}上，快去体验自助售后吧。 </view>
      </view>
    </zto-dialog>
    <!-- 授权弹窗 -->
    <zto-wx-auth
      :authVisible="authVisible"
      :canIUseGetUserProfile="canIUseGetUserProfile"
      @onCloseAuthPopup="onCloseAuthPopup"
      @getUserProfile="getUserProfile"
      @getUserInfo="getUserInfo"
    ></zto-wx-auth>
  </view>
</template>

<script>
import { copyValue } from '../../utils/util'
import {
  queryCrmCustomerCardApi,
  queryCrmCustomerSecretApi,
  queryOfflineSheetSecretApi,
  bindElectronicAccountByCustomerCodeApi,
  autoBindElectronicAccountByCustomerCodeApi,
  getCustomerCardMobileApi
} from '@/api/customerBusinessCard/index.js'

const app = getApp()
export default {
  name: 'businessCard',
  // mixins: [commonMixin],
  data() {
    return {
      // 短链code, 依赖外部传入
      shortLinkCode: '',
      // 客户信息
      customerInfo: {
        crmCustomerName: '',
        crmCustomerCode: '',
        crmGrantMobile: '',
        siteName: '',
        siteCode: ''
      },
      // 面单
      sheetInfo: {
        pageNo: 1,
        total: 0,
        list: []
      },
      // 广告位
      bannerInfo: {
        linkUrl: '',
        image: ''
      },
      // 开发平台地址
      openPlatformUrl: '',
      // 弹框
      popupInfo: {
        type: 1,
        code: '',
        secret: ''
      },
      firstPages: [],
      num: 3,
      btnList: [
        { text: '取消', event: 'cancel' },
        { text: '去售后', event: 'confirm' }
      ],
      getPhoneListStr: '',
      customerCard: false,
      isFirstAutoBindErr: false,
      loginStauts: false // 是否登录
    }
  },
  computed: {
    isShowMore() {
      const ishow =
        this.sheetInfo.total !== this.sheetInfo.list.length ||
        (this.firstPages.length > this.sheetInfo.list.length && this.sheetInfo.pageNo === 1)
      return ishow
    }
  },
  onLoad(options = {}) {
    app.globalData.zcatTrack('客户名片信息', '浏览')
    this.shortLinkCode = decodeURIComponent(options.shortLinkCode || '')
    this.queryCrmCustomerCard()
  },
  async onShow() {
    app.globalData.zcatTrack('客户名片信息', '显示')
    const loginRes = await this.$handleUserLogin()
    this.loginStauts = loginRes
    if (loginRes) {
      this.getNewAutoBindElectronic()
    }
  },
  onShareAppMessage(ops) {
    const url = `/pagesPackage/customerBusinessCard/checkLinkCode?shortLinkCode=${encodeURIComponent(
      this.shortLinkCode
    )}`
    return {
      title: `客户名片`,
      path: url
    }
  },
  methods: {
    copyValue(content) {
      copyValue(content)
    },
    open(type, code, secret) {
      this.popupInfo.type = type
      this.popupInfo.code = code
      this.popupInfo.secret = secret
      this.$refs.popup.open('message')
    },
    onClose() {
      this.$refs.popup.close()
    },
    onQueryCrmCustomerSecret() {
      app.globalData.zcatTrack('客户名片信息', '点击-客户编码-查看密钥')
      queryCrmCustomerSecretApi(this.shortLinkCode).then(res => {
        if (res.status) {
          const result = res.result
          this.open(1, this.customerInfo.crmCustomerCode, result)
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    onQueryOfflineSheetSecretApi(companyId) {
      app.globalData.zcatTrack('客户名片信息', '点击-面单-查看密钥')
      queryOfflineSheetSecretApi({ shortLinkCode: this.shortLinkCode, companyId }).then(res => {
        if (res.status) {
          const result = res.result
          if (!result) {
            uni.showToast({
              title: '未查询到密钥，请联系网点获取',
              icon: 'none',
              mask: true
            })
            return
          }
          this.open(2, companyId, result)
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    toLeaflet() {
      app.globalData.zcatTrack('客户名片信息', '点击-快递管家入口')
      uni.navigateTo({
        url: `./leaflet?shortLinkCode=${encodeURIComponent(this.shortLinkCode)}&crmCustomerCode=${
          this.customerInfo.crmCustomerCode
        }`
      })
    },
    jumpShou(type) {
      switch (type) {
        case 'ting':
          uni.navigateTo({
            url: '/pagesPackage/stopAddress/stopAddress'
          })
          break
        case 'zhi':
          this.handleConfirm()
          break
        case 'xia':
          uni.navigateTo({
            url: '/pagesPackage/newOrder/newOrder'
          })
          break
        case 'da':
          uni.reLaunch({
            url: '/pages/printing/printing'
          })
          break
        case 'shi':
          uni.navigateTo({
            url: '/pagesPackage/phoneSearch/index'
          })
          break
        case 'mian':
          uni.navigateTo({
            url: '/pages/buySheet/buySheet'
          })
          break
        case 'cai':
          uni.navigateTo({
            url: '/my/guide/bill-management/index'
          })
          break
        case 'kuai':
          uni.navigateTo({
            url: '/pagesPackage/shopOrder/shopOrder'
          })
          break
        case 'liji':
          uni.reLaunch({
            url: '/pages/index/index'
          })
          break
        default:
          break
      }
    },
    toUse() {
      app.globalData.zcatTrack('客户名片信息', '点击-快递管家入口')
      if (this.getCustomerCard()) {
        if (this.isFirstAutoBindErr) {
          this.getNewAutoBindElectronic()
        } else {
          this.handleConfirm()
        }
        return
      }
      this.handleConfirm()
      this.bindElectronicAccountByCustomerCode()
    },
    toOpenPlatform() {
      if (!this.openPlatformUrl) return
      app.globalData.zcatTrack('客户名片信息', '点击-开放平台入口')
      queryCrmCustomerSecretApi(this.shortLinkCode).then(res => {
        if (res.status) {
          const result = res.result
          const url = `${this.openPlatformUrl}?customerCode=${this.customerInfo.crmCustomerCode}&customerMobile=${this.customerInfo.crmGrantMobile}&wxMobile=${app.globalData.store.getters.mobile}&customerSecret=${result}`
          console.log('open url: ', url)
          uni.navigateTo({
            url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(url)}`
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
    toAd(url) {
      app.globalData.zcatTrack('客户名片信息', '点击-运营位')
      if (!url) return
      uni.navigateTo({
        url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(url)}`
      })
    },
    loadMore() {
      if (this.sheetInfo.pageNo === 1 && this.firstPages.length > this.sheetInfo.list.length) {
        this.sheetInfo.list = this.firstPages
        return
      }
      this.queryCrmCustomerCard(++this.sheetInfo.pageNo)
    },
    queryCrmCustomerCard(pageNo = 1) {
      queryCrmCustomerCardApi({ shortLinkCode: this.shortLinkCode, pageNo }).then(res => {
        if (res.status) {
          const result = res.result
          if (pageNo !== 1) {
            this.sheetInfo.list = this.sheetInfo.list.concat(result.sheetCoList)
          } else {
            this.customerInfo.crmCustomerName = result.crmCustomerName
            this.customerInfo.crmCustomerCode = result.crmCustomerCode
            this.customerInfo.crmGrantMobile = result.crmGrantMobile
            this.customerInfo.siteCode = (result.siteInfoCO || {}).siteCode || ''
            this.customerInfo.siteName = (result.siteInfoCO || {}).siteName || ''

            this.sheetInfo.total = result.sheetTotal
            if (result.sheetCoList?.length > this.num) {
              this.sheetInfo.list = result.sheetCoList.slice(0, this.num)
            } else {
              this.sheetInfo.list = result.sheetCoList
            }
            this.firstPages = result.sheetCoList

            this.openPlatformUrl = result.openPlatformUrl || ''
            this.bannerInfo.linkUrl = (result.bannerCo || {}).linkUrl || ''
            this.bannerInfo.image = (result.bannerCo || {}).image || ''
          }
        } else if (res.statusCode === 202) {
          uni.redirectTo({
            url: `/pagesPackage/customerBusinessCard/checkLinkCode?shortLinkCode=${encodeURIComponent(
              this.shortLinkCode
            )}`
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
    // 自动绑定用户名下所有面单
    async bindElectronicAccountByCustomerCode() {
      const { status, message } = await bindElectronicAccountByCustomerCodeApi({
        shortLinkCode: this.shortLinkCode,
        customerCode: this.customerInfo.crmCustomerCode
      })
      if (status) {
        console.log('全部绑定了')
      } else {
        uni.showToast({
          title: message,
          icon: 'none',
          mask: true
        })
      }
    },
    async getNewAutoBindElectronic() {
      const customcard = this.getCustomerCard()
      if (customcard) {
        await this.getCustomerCardMobile()
        const flag = await this.autoBindElectronicAccountByCustomerCode()
        if (flag) {
          this.$refs.dialog.open()
        }
      }
    },
    autoBindElectronicAccountByCustomerCode() {
      // const that = this
      return new Promise((resolve, reject) => {
        autoBindElectronicAccountByCustomerCodeApi({
          shortLinkCode: this.shortLinkCode
        })
          .then(res => {
            if (res.status) {
              this.isFirstAutoBindErr = false
              resolve(true)
              return
            }
            this.isFirstAutoBindErr = true
            uni.showToast({
              title: res.message || '网络异常，请稍后重试',
              icon: 'none',
              mask: true
            })
            resolve(false)
          })
          .catch(err => {
            this.isFirstAutoBindErr = true
            resolve(false)
          })
      })
    },
    getCustomerCardMobile() {
      const that = this
      return new Promise((resolve, reject) => {
        getCustomerCardMobileApi({
          shortLinkCode: this.shortLinkCode
        })
          .then(res => {
            if (res.status) {
              const result = res.result && Array.isArray(res.result) ? res.result : []
              if (result.length === 0) {
                resolve(true)
                return
              }
              let getPhoneListStr = ''
              result.forEach(element => {
                getPhoneListStr += `【${element}】`
              })
              that.getPhoneListStr = getPhoneListStr
            }
            resolve(true)
          })
          .catch(err => {
            resolve(true)
          })
      })
    },
    getCustomerCard() {
      const grayMap = app.globalData.store.getters.grayMap
      console.log('-----grayMap:', grayMap)
      const flag = grayMap && grayMap.customerCard ? grayMap.customerCard : false
      this.customerCard = flag
      return flag
    },
    close() {
      this.$refs.dialog.close()
    },
    handleCancel() {
      app.globalData.zcatTrack('客户名片信息', '自动绑定弹窗', '取消')
      this.$refs.dialog.close()
      // this.$emit('dealConfirm', {})
    },
    handleConfirm() {
      app.globalData.zcatTrack('客户名片信息', '自动绑定弹窗', '去售后')
      this.$refs.dialog.close()
      uni.reLaunch({
        url: '/pages/index/index?serviceWorker=businessCard&channel=businessCard'
      })
    }
  }
}
</script>

<style scoped lang="scss">
@import '@/scss/themeVar.scss';
.business-card-wrap {
  width: 100%;
  // padding-bottom: 34rpx;
  .tiptext {
    width: 100%;
    padding: 14rpx 20rpx 22rpx;
    line-height: 29rpx;
    background: #e5eeff;
    color: #0659ee;
    font-size: 24rpx;
    box-sizing: border-box;
  }
  .customcard {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: calc(100% - 40rpx);
    height: 134rpx;
    background: url(https://fscdn.zto.com/fs41/M06/86/E4/CgRRbWP2-wSAccpnAAEAb1tQMRU477.png) 0 50% no-repeat;
    background-size: 100% 100%;
    padding: 20rpx 26rpx;
    margin: 20rpx auto 0;
    box-sizing: border-box;
    .cardicon {
      width: 48rpx;
      height: 48rpx;
      margin-right: 16rpx;
    }
    .cardinfo {
      width: 630rpx;
      .customnamewrap {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        font-size: 30rpx;
        color: #ffffff;
        font-weight: bold;
        .cusname {
          position: relative;
          width: auto;
          line-height: 42rpx;
          max-width: 6em;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          padding-right: 16rpx;
          margin-right: 16rpx;
          font-size: 30rpx;
          &::after {
            content: '';
            position: absolute;
            right: 0;
            top: 6rpx;
            width: 2rpx;
            height: 30rpx;
            background: #ffffff;
          }
        }
        image {
          width: 28rpx;
          height: 28rpx;
          margin-left: 8rpx;
        }
      }
      .hasopen {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 10rpx;
        width: 100%;
        text {
          font-size: 24rpx;
          color: #ffffff;
        }
        image {
          width: 166rpx;
          height: 48rpx;
        }
      }
    }
  }
  .icon-key {
    font-size: 28rpx;
  }
  .top-wrap {
    width: 100%;
    height: 364rpx;
    border-bottom-right-radius: 45% 15%;
    border-bottom-left-radius: 45% 15%;
    background-color: #1966ff;
    padding: 0 52rpx 202rpx;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    .top-left {
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      width: calc(100% - 188px);

      .name,
      .code,
      .site {
        display: flex;
        width: 100%;
        color: rgba(255, 255, 255, 0.7);
        .white {
          color: #fff;
          margin-right: 10rpx;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
      .name {
        font-size: 28rpx;
        .white {
          max-width: calc(100% - 220rpx);
        }
      }
      .code {
        font-size: 32rpx;
        margin-top: 8rpx;
        display: flex;
        align-items: center;
        .white {
          max-width: calc(100% - 46rpx);
        }

        .copy-icon {
          width: 32rpx;
          height: 32rpx;
          margin-left: 8rpx;
          margin-top: -8rpx;
          color: #fff;
        }
      }
      .site {
        margin-top: 8rpx;
        .white {
          max-width: 100%;
          font-size: 24rpx;
        }
      }
    }
    .top-right {
      flex-shrink: 0;
      width: 168rpx;
      height: 50rpx;
      border-radius: 25rpx;
      margin-left: 20rpx;
      background: rgba(255, 255, 255, 0.2);
      font-size: 24rpx;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #fff;
      i {
        margin-right: 8rpx;
      }
    }
  }
  .middle-wrap {
    width: calc(100% - 40rpx);
    margin: 20rpx auto;
    background: #ffffff;
    border-radius: 24rpx;
    overflow: hidden;
    .total-tips {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #f7f7f7 100%);
      height: 80rpx;
      font-size: 24rpx;
      line-height: 80rpx;
      color: #999999;
      padding: 0 32rpx;
      box-sizing: border-box;
    }
    .content {
      .cell {
        position: relative;
        border-bottom: 1rpx solid #e6e6e6;
        padding: 28rpx 30rpx;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        &:nth-last-child(1) {
          border: 0;
        }
        .cell-left {
          flex-grow: 1;
          width: calc(100% - 188rpx);
          .nouse {
            position: absolute;
            top: -2rpx;
            left: 0;
            width: 72rpx;
            line-height: 34rpx;
            color: #ed4014;
            font-size: 22rpx;
            border-radius: 0 0 8rpx 8rpx;
            background: #fdefec;
            text-align: center;
          }
          .cell-left-top {
            display: flex;
            align-items: center;
            .platform-icon {
              width: 40rpx;
              height: 40rpx;
              margin-right: 18rpx;
            }
            .platinfoswrap {
              width: auto;
              max-width: 420rpx;
              .platinfos {
                display: flex;
                justify-content: flex-start;
                align-items: center;
                width: 100%;
                text {
                  display: inline-block;
                  font-size: 28rpx;
                  line-height: 28rpx;
                  max-width: calc(100% - 30rpx);
                  font-weight: bold;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
              }
              .cell-left-bottom {
                margin-top: 10rpx;
                font-size: 24rpx;
                height: 24rpx;
                line-height: 24rpx;
                color: #999999;
                width: 100%;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
              }
            }

            .copy-icon {
              width: 28rpx;
              height: 28rpx;
              margin-left: 16rpx;
              margin-top: -8rpx;
              color: #666666;
            }
          }
        }
        .cell-right {
          display: inline-block;
          flex-shrink: 0;
          width: auto;
          height: 48rpx;
          line-height: 48rpx;
          border-radius: 24rpx;
          background: rgba(255, 244, 227, 1);
          font-size: 26rpx;
          text-align: center;
          color: #6f3700;
          padding: 0 30rpx;
        }
      }
    }
    .load-more-wrap {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      text-align: center;
      height: 56rpx;
      padding: 2rpx 0 30rpx;
      font-size: 24rpx;
      color: #999999;
      box-sizing: border-box;
      image {
        width: 24rpx;
        height: 24rpx;
        margin-left: 4rpx;
      }
    }
  }
  .bottom-wrap {
    .tips-wrap {
      text-align: center;
      margin: 0 auto 40rpx;
      width: 300rpx;
      height: 34rpx;
      font-size: 24rpx;
      color: #666666;
      position: relative;
      &:before,
      &:after {
        position: absolute;
        content: ' ';
        width: 50rpx;
        height: 2rpx;
        top: 50%;
      }
      &:before {
        background: linear-gradient(270deg, #d1d1d1 0%, rgba(216, 216, 216, 0) 100%);
        left: -66rpx;
      }
      &:after {
        background: linear-gradient(270deg, rgba(216, 216, 216, 0) 0%, #d1d1d1 100%);
        right: -66rpx;
      }
    }
    .link-wrap {
      padding: 0 20rpx;
      margin-bottom: 20rpx;
      box-sizing: border-box;
      .cell {
        width: 100%;
        border-radius: 24rpx;
        position: relative;
        padding: 24rpx 30rpx 30rpx 30rpx;
        box-sizing: border-box;
        background: #ffffff;
        margin-top: 20rpx;
        .title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          .titleleft {
            display: flex;
            justify-content: flex-start;
            align-items: center;
            max-width: 520rpx;
            .titletext {
              font-size: 28rpx;
              font-weight: bold;
              line-height: 45rpx;
              color: #333333;
            }
            .titleicon {
              width: 110rpx;
              height: 36rpx;
            }
          }
          .titleright {
            display: flex;
            justify-content: flex-end;
            align-items: center;
            text {
              color: #333333;
              line-height: 32rpx;
              font-size: 26rpx;
            }
            image {
              width: 24rpx;
              height: 24rpx;
              margin-left: 4rpx;
            }
          }
        }
        .decttext {
          color: #999999;
          line-height: 33rpx;
          font-size: 24rpx;
          margin: 8rpx 0 22rpx;
        }
        .labels {
          width: 100%;
          display: flex;
          justify-content: flex-start;
          align-items: center;
          margin: 8rpx 0 22rpx;
          text {
            display: inline-block;
            padding: 0 10rpx;
            line-height: 34rpx;
            color: #0659ee;
            font-size: 22rpx;
            margin-right: 12rpx;
            background: #f3f8ff;
            border-radius: 4rpx;
          }
        }
        .marTop {
          margin-top: 28rpx;
        }
        .tablist {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          .tabone {
            width: 100rpx;
            &.tabone-one {
              width: 100rpx;
              image {
                display: block;
                width: 73rpx;
                height: 65rpx;
                margin: 0 auto;
              }
            }
            &.tabone-two {
              width: 100rpx;
            }
            &.tabone-three {
              width: 160rpx;
            }
            &.tabone-four {
              width: 160rpx;
            }
            image {
              display: block;
              width: 79rpx;
              height: 78rpx;
              margin: 0 auto;
            }
            .tabtext {
              width: 100%;
              color: #333333;
              line-height: 32rpx;
              font-size: 24rpx;
              text-align: center;
              margin-top: 6rpx;
            }
          }
        }
      }
    }
    .ad-wrap {
      width: 100%;
      height: 178rpx;
      padding: 0 20rpx;
      box-sizing: border-box;
      image {
        display: block;
        width: 100%;
        height: 100%;
        border-radius: 24rpx;
      }
    }
  }
  .popup-conter-wrap {
    margin-top: -200rpx;
    background-color: #fff;
    border-radius: 24rpx;
    width: calc(100vw - 60rpx);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30rpx 44rpx;
    box-sizing: border-box;
    position: relative;
    i.icon-guanbi {
      top: 28rpx;
      right: 28rpx;
      position: absolute;
    }
    .code {
      margin-top: 18rpx;
      color: #666666;
      font-size: 28rpx;
      line-height: 40rpx;
      display: flex;
      text {
        margin-left: 12rpx;
      }

      .copy-icon {
        width: 28rpx;
        height: 28rpx;
        margin-left: 14rpx;
        color: #666666;
      }
    }
    .secret {
      margin: 32rpx 0;
      font-size: 40rpx;
      line-height: 40rpx;
      font-weight: bold;
      color: #3d3d3d;
      text {
        margin-left: 12rpx;
      }
    }
    .btns {
      height: 88rpx;
      width: 100%;
      border-radius: 44rpx;
      background-color: #0a59ee;
      color: #fff;
      font-size: 32rpx;
      font-weight: 500;
      line-height: 88rpx;
      text-align: center;
    }
  }
}

.go-scale {
  width: 148rpx;
  height: 50.38rpx;
  border-radius: 1024rpx;
  opacity: 1;
  background: #0279ff;
  font-size: 28rpx;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  &.go-scale-two {
    width: 214rpx;
  }
}
.info {
  .title-one,
  .title-two {
    font-size: 30rpx;
    color: $--color-text-primarys;
    line-height: 40rpx;
    text-align: center;
  }
  .title-one {
    margin-top: 30rpx;
  }
  .title-two {
    margin-bottom: 40rpx;
  }
}

.bottom-bg {
  width: 750rpx;
  height: 197rpx;
  box-sizing: border-box;
  background: #323043;
  padding: 21rpx 13rpx 18rpx 32rpx;
  display: flex;
  margin-top: 20rpx;
  overflow: hidden;
  .app-one {
    font-family: PingFang SC;
    font-size: 18rpx;
    font-weight: normal;
    line-height: 28rpx;
    text-align: center;
    letter-spacing: 0px;
    font-variation-settings: 'opsz' auto;
    color: #ffffff;
    opacity: 0.8;
  }
  .bottom-left {
    flex: 1;
    position: relative;
    margin-right: 40rpx;
    &::after {
      position: absolute;
      content: '';
      right: 0;
      top: 38rpx;
      bottom: 41rpx;
      width: 1rpx;
      z-index: 1;
      border-right: 1rpx solid #d8d8d8;
    }
    .one {
      font-family: PingFang SC;
      font-size: 18rpx;
      font-weight: normal;
      line-height: 28rpx;
      letter-spacing: 0px;
      font-variation-settings: 'opsz' auto;
      color: #ffffff;
      opacity: 0.8;
    }
    .two {
      width: 145rpx;
      height: 30rpx;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.1);
      line-height: 30rpx;
      text-align: center;
      opacity: 1;
      color: rgba(255, 255, 255, 0.8);
      margin-top: 13rpx;
    }
    .three {
      font-family: PingFang SC;
      font-size: 14rpx;
      font-weight: normal;
      line-height: 28rpx;
      letter-spacing: 0px;
      font-variation-settings: 'opsz' auto;
      opacity: 1;
      color: rgba(255, 255, 255, 0.8);
      margin-top: 59rpx;
    }
  }

  .wxcode-right {
    width: 95rpx;
    height: 95rpx;
    margin: 4rpx 0;
    .qrcode-image {
      width: 100%;
      height: 100%;
    }
  }
  .scan-app {
    width: 205rpx;
    height: 159rpx;
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
  }
  .miniapp {
    width: 205rpx;
    height: 159rpx;
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    margin-left: 30rpx;
  }
}
</style>
