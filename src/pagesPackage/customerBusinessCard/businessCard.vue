<template>
  <view class="business-card-wrap">
    <view class="top-wrap">
      <view v-if="customerInfo.crmCustomerName || customerInfo.crmCustomerCode" class="top-left">
        <view class="name">
          <view class="white">{{ customerInfo.crmCustomerName || '-' }}</view
          >的客户编码
        </view>
        <view class="code">
          <text class="white">{{ customerInfo.crmCustomerCode || '-' }}</text>
          <i class="iconfont icon-copy copy-icon" @click="() => copyValue(customerInfo.crmCustomerCode)"></i>
        </view>
        <view class="site">
          <view class="white">{{ customerInfo.siteName ? `${customerInfo.siteName}网点` : '-' }}</view>
        </view>
      </view>
      <view
        v-if="customerInfo.crmCustomerName || customerInfo.crmCustomerCode"
        class="top-right"
        @click="onQueryCrmCustomerSecret"
      >
        <i class="iconfont icon-key"></i>
        <text>查看密钥</text>
      </view>
    </view>
    <view class="middle-wrap">
      <view class="total-tips"> 已开通{{ sheetInfo.total }}个电子面单 </view>
      <view class="content">
        <view v-for="(item, index) in sheetInfo.list" :key="index" class="cell">
          <view class="cell-left">
            <view v-if="item.enable === '0'" class="nouse">禁用</view>
            <view class="cell-left-top">
              <image class="platform-icon" :src="item.platformIcon"></image>
              <text>{{ item.companyId }}</text>
              <i class="iconfont icon-copy copy-icon" @click="() => copyValue(item.companyId)"></i>
            </view>
            <view class="cell-left-bottom"> 绑定店铺：{{ item.shopName }} </view>
          </view>
          <view
            v-if="item.eOrderType === 1 || item.eOrderType === '1'"
            class="cell-right"
            @click="onQueryOfflineSheetSecretApi(item.companyId)"
          >
            <i class="iconfont icon-key"></i>
            <text>查看密钥</text>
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
      <view v-if="sheetInfo.total !== sheetInfo.list.length" class="load-more-wrap" @click="() => loadMore()">
        加载更多 >
      </view>
    </view>
    <view class="bottom-wrap">
      <view class="tips-wrap">
        中通官方商家服务解决方案
      </view>
      <view class="link-wrap">
        <view class="cell" @click="() => toLeaflet()">
          <view class="mark">商家免费</view>
          <view class="title">中通快递管家</view>
          <view class="desc">为商家提供打单、售后、对账等一站式物流综合服务</view>
          <view class="btn">立即使用 ></view>
        </view>
        <view class="cell" @click="() => toOpenPlatform()">
          <view class="mark">软件对接</view>
          <view class="title">中通开放平台</view>
          <view class="desc">供开发者/服务商系统用户与中通进行业务对接</view>
          <view class="btn">立即使用 ></view>
        </view>
      </view>
      <view v-if="!!bannerInfo.image" class="ad-wrap">
        <image :src="bannerInfo.image" @click="() => toAd(bannerInfo.linkUrl)"></image>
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
  </view>
</template>

<script>
import { copyValue } from '../../utils/util'
import {
  queryCrmCustomerCardApi,
  queryCrmCustomerSecretApi,
  queryOfflineSheetSecretApi
} from '@/api/customerBusinessCard/index.js'

const app = getApp()

export default {
  name: 'businessCard',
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
      }
    }
  },
  onLoad(options = {}) {
    app.globalData.zcatTrack('客户名片信息', '浏览')
    this.shortLinkCode = decodeURIComponent(options.shortLinkCode || '')
    this.queryCrmCustomerCard()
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
            this.sheetInfo.list = result.sheetCoList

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
    }
  }
}
</script>

<style scoped lang="scss">
.business-card-wrap {
  width: 100%;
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
    margin-top: -202rpx;
    margin-left: 20rpx;
    border-radius: 24rpx;
    background: #ffffff;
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
      padding: 0 32rpx;
      box-sizing: border-box;
      .cell {
        height: 152rpx;
        border-bottom: 1rpx solid #e6e6e6;
        padding: 32rpx 0;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        .cell-left {
          flex-grow: 1;
          width: calc(100% - 188rpx);
          position: relative;
          .nouse {
            position: absolute;
            top: -32rpx;
            left: 0;
            line-height: 28rpx;
            color: #dc454b;
            font-size: 20rpx;
            padding: 0 8rpx;
            border-radius: 0 0 8rpx 8rpx;
            background: rgba(250, 229, 230, 1);
          }
          .cell-left-top {
            display: flex;
            align-items: center;
            height: 40rpx;
            .platform-icon {
              width: 40rpx;
              height: 40rpx;
              margin-right: 16rpx;
            }
            text {
              max-width: calc(100% - 100rpx);
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
            .copy-icon {
              width: 28rpx;
              height: 28rpx;
              margin-left: 16rpx;
              margin-top: -8rpx;
              color: #666666;
            }
          }
          .cell-left-bottom {
            margin-top: 8rpx;
            font-size: 24rpx;
            height: 40rpx;
            line-height: 40rpx;
            color: #666666;
            width: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
        .cell-right {
          flex-shrink: 0;
          width: 168rpx;
          height: 50rpx;
          line-height: 50rpx;
          border-radius: 25rpx;
          margin-left: 20rpx;
          background: rgba(10, 89, 237, 0.1);
          font-size: 24rpx;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #0a59ee;
          i {
            margin-right: 8rpx;
          }
        }
      }
    }
    .load-more-wrap {
      width: 100%;
      text-align: center;
      height: 82rpx;
      line-height: 82rpx;
      font-size: 24rpx;
      font-weight: 500;
      color: #0659ee;
    }
  }
  .bottom-wrap {
    margin-top: 40rpx;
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
      margin-bottom: 20rpx;
      padding: 0 20rpx;
      box-sizing: border-box;
      display: flex;
      justify-content: space-between;
      .cell {
        width: calc((100% - 22rpx) / 2);
        height: 250rpx;
        border-radius: 24rpx;
        position: relative;
        padding: 32rpx 22rpx 32rpx 32rpx;
        box-sizing: border-box;
        background: url('https://fscdn.zto.com/fs41/M01/0C/90/CgRRbWPWNi6AXKPSAAARBs24Vmo908.png')
          rgba(249, 250, 255, 0.8);
        .mark {
          position: absolute;
          width: 124rpx;
          height: 56rpx;
          right: 0;
          top: 0;
          border-bottom-left-radius: 24rpx;
          border-top-right-radius: 24rpx;
          background: linear-gradient(317deg, #ff9a40 0%, #ffb96d 100%);
          font-size: 24rpx;
          line-height: 56rpx;
          text-align: center;
          color: #fff;
        }
        &:last-child {
          .mark {
            background: linear-gradient(317deg, #0a78ee 0%, #58bfff 98%);
          }
        }
        .title {
          margin-bottom: 16rpx;
          font-size: 28rpx;
          line-height: 40rpx;
          font-weight: bold;
          color: #333333;
        }
        .desc {
          margin-bottom: 16rpx;
          font-size: 24rpx;
          line-height: 40rpx;
          color: #666666;
        }
        .btn {
          font-size: 24rpx;
          line-height: 34rpx;
          font-weight: 500;
          color: #1966ff;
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
</style>
