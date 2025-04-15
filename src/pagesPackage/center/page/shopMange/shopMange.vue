<template>
  <block>
    <view class="container">
      <view class="info">
        <view>对接电商平台后，可在【待打印】中查看到平台订单。注：小程序上，电商订单打印后会自动设置为发货状态。</view>
      </view>

      <view
        v-for="(item, index) in list"
        :key="index"
        class="center2-content"
        :data-item="item"
        @tap="handleShop(item)"
      >
        <view class="shopInfo">
          <image class="shopLogo" :src="shopLogo[item.paltformId]"></image>
          <view class="shopDetail">
            <view class="shopName">{{ item.shopName }}</view>
            <view
              class="overDate"
              :class="item.authorizationExpireFlag || item.subscriptionExpireFlag ? 'yellowColor' : ''"
            >
              {{ getOverDate(item) }}</view
            >
            <!-- <view :class="'status ' + (item.isEffective === '过期' ? 'yellowColor' : '') + ' ' + (item.isEffective === '已停用' ? 'grayColor' : '')">
						    {{ item.isEffective }}
						</view> -->
          </view>
        </view>

        <view class="shopInfoRight">
          <view v-if="isShowModal(item)" class="status">电脑端查看</view>
          <view v-else class="status">查看订单</view>
          <image class="arrow" src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"> </image>
        </view>
      </view>

      <view class="instructions" @tap="linkToImportOrder">
        <view class="ico">?</view>
        <view>电商平台导入订单说明</view>
      </view>

      <view v-if="state.bindShopSwitch" class="addShop">
        <button class="addBtn" type="primary" @tap="addShop">添加电商平台店铺</button>
      </view>

      <van-popup
        :show="shopAuth"
        custom-class="popup"
        position="bottom"
        @touchmove.native.stop.prevent="touchmove"
        @close="closeShopAuth"
        @click-overlay="closeShopAuth"
      >
        <view class="PrinterTotol">
          <text @tap.stop.prevent="againAuth">再次授权</text>
        </view>
        <view class="PrinterTotol">
          <text @tap.stop.prevent="closeShopAuth">取消</text>
        </view>
      </van-popup>
    </view>

    <!-- 授权弹窗 -->
    <!-- #ifdef MP-WEIXIN -->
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
    <privacy-pop></privacy-pop>
    <!-- #endif -->
  </block>
</template>

<script>
// #ifdef H5
import { ZNotify } from '@zto/zmini-sdk'
// #endif
import vanPopup from '@/components/popup/index'
import {
  getShopsBaseInfoApi
} from '@/api/print/print'
import { profileGetMiniAppShops, wxGetUserInfo, login } from '@/utils/service'
import { showToast } from '@/utils/util'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

const app = getApp()
const helpUrl =
  'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247484001&idx=1&sn=86e5b07af6d27f14492bc38cd9b1299f&chksm=ebe5dadddc9253cb06e181d8bcf4e719b597aff3ede5a69c8b151145851be7759a98eafb94df&token=607191495&lang=zh_CN#rd'
export default {
  components: {
    vanPopup,
    PrivacyPop
  },
  data() {
    return {
      normal: '请输入店铺名称',

      // 搜索框placeholder的值
      list: [],

      shopName: '',
      current: 1,
      total: 1,
      currentTotal: 0,
      shopAuth: false,

      shopLogo: {
        LocalOffline: 'https://fscdn.zto.com/fs21/M03/A4/9F/CgRRhGOJWxaAMZVrAAAOpe0JM74458.png',
        // Jd: 'https://fscdn.zto.com/fs21/M01/0E/20/CgRRhWMr0DGAU_BxAAAKsPaHXgM403.png',
        // TaoBao: 'https://fscdn.zto.com/fs8/M01/A2/70/CgRUnWOGx0aAbk4rAAAVRG6OXTk053.png',
        // Tmall: 'https://fscdn.zto.com/fs8/M01/A2/70/CgRUnWOGx0aAbk4rAAAVRG6OXTk053.png',
        // Vdian: 'https://fscdn.zto.com/fs8/M01/1F/3C/CgRfYWOGx0aAYVCkAAAUK-8hw2c757.png',
        // Pdd: 'https://fscdn.zto.com/fs8/M03/DC/43/CgRfYWMr0DGAMW0lAAATNhYyHTY978.png',
        // YouZan: 'https://fscdn.zto.com/fs8/M02/1F/3C/CgRfYWOGx0aAE3NmAAAR5PGqkKE207.png',
        // Gome: 'https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0aAV0WzAAAvhjMF1wo303.png',
        // Yhd: 'https://fscdn.zto.com/fs41/M07/83/4F/CgRReWTtSpaAP9UsAAAHRFDRDiI428.png',
        // JuanPi: 'https://fscdn.zto.com/fs8/M04/1F/3C/CgRfYWOGx0WAOQ15AAAszEFt-6I059.png',
        // MoGuJie: 'https://fscdn.zto.com/fs41/M01/14/AD/CgRRbWTtRsSAM7TqAAAI8UKMJuM960.png',
        // MeiLiShuo: '/static/pages/images/meilishuo-shop.png',
        // YouLiang: 'https://fscdn.zto.com/fs41/M01/14/B6/CgRRbWTtSryAJoN8AAAJwjXGEp0418.png',
        // Zhe800: 'https://fscdn.zto.com/fs41/M09/83/50/CgRReWTtSvuAXqryAAAJ85jGbAY654.png',
        // BeiBei: 'https://fscdn.zto.com/fs21/M00/AC/8C/CgRRhWOGx0WASNEgAAA0VtrR5Z8381.png',
        // DangDang: 'https://fscdn.zto.com/fs41/M05/14/A3/CgRRbWTtQfmAI9rpAAAHekg1zhs957.png',
        OpenKDGJ: 'https://fscdn.zto.com/fs41/M0A/14/A8/CgRRbWTtRCiAcLLoAAAJ7paixo0047.png'
        // selfAdd: 'https://fscdn.zto.com/fs41/M0A/14/A8/CgRRbWTtRCiAcLLoAAAJ7paixo0047.png',
        // LuBan: 'https://fscdn.zto.com/fs21/M00/0E/20/CgRRhWMr0DGAduieAAANt8VlYo8109.png',
        // KuaiShou: 'https://fscdn.zto.com/fs8/M05/46/AB/CgRRcWMr0DCASbstAAAM5ny-e7M204.png'
      },
      shopList: [],
      authVisible: false,
      shopItem: '',

      state: {
        bindShopSwitch: ''
      }
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    uni.setNavigationBarTitle({
      title: '电商店铺'
    })
   this.getShopList()
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.state.bindShopSwitch = app.globalData.store.getters.bindShopSwitch
    this.onShowClone3389()
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    this.searchDataMerge()
  },
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    this.setData({
      current: this.current + 1
    })
    this.searchData()
  },
  methods: {
    isShowModal(item) {
      const shop = this.shopList.filter(i => i.paltformId === item.paltformId) || []
      if (shop.length === 0) return false
      if (shop[0].jumpPageDesc) return true
      return false
    },
    getShopList() {
      getShopsBaseInfoApi({}).then(res => {
        if (res.status) {
          const result = res.result || []
          result.forEach(item => {
            this.shopLogo[item.paltformId] = item.shopLogoForApp
          })
          console.log(this.shopLogo)
          this.shopList = result
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            duration: 2000
          })
        }
      })
    },
    getOverDate(item) {
      console.log('item.overDateFlag', item.overDateFlag, item.tokenOverDateFlag)
      if (item.subscriptionExpireFlag) {
        return '订购过期，请及时订购'
      }
      if (item.authorizationExpireFlag) {
        return '授权过期'
      }
      return `有效期至：${item.overDate}`
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShowClone3389() {
      this.searchDataMerge()
    },

    // 判断授权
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

    /**
     * 搜索店铺列表
     */
    async searchData() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      if (this.currentTotal >= this.total) {
        return
      }

      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      const param = {
        shopName: this.shopName,
        pageSize: 10,
        pageNumber: this.current,
        isEffective: 1
      }
     const res = await profileGetMiniAppShops(param)
      try {
        if (res.status) {
          const list = res.list || []
          list.forEach((item, index) => {
            const nowDate = Date.parse(new Date())
            const overDate = Date.parse(item.overDate ? new Date(item.overDate.replace(/-/g, '/')) : null)
            const tokenOverDate = Date.parse(
              item.tokenOverDate ? new Date(item.tokenOverDate.replace(/-/g, '/')) : null
            )
            if (nowDate > overDate) {
              // item.isEffective = '过期';
              item.isOverFlag = true
            } else {
              item.isOverFlag = false
            }
            if (nowDate > tokenOverDate) {
              item.tokenOverDateFlag = true
            } else {
              item.tokenOverDateFlag = false
            }
          })
          this.setData({
            list: this.list.concat(list),
            current: res.current,
            total: res.total,
            currentTotal: this.currentTotal + list.length
          })
          uni.hideLoading()
          uni.stopPullDownRefresh()
          return
        }

        uni.hideLoading()
        showToast(res.message, '/static/pages/images/info_circle.png')
      } catch (e) {
        console.log('搜索店铺失败：', e)
      }
    },

    /**
     * 根据条件查询店铺
     */
    searchEvent(e) {
      this.setData({
        shopName: e.detail
      })
      this.searchDataMerge()
    },

    /**
     * 加载列表数据代码重构
     */
    searchDataMerge() {
      this.setData({
        current: 1,
        list: [],
        currentTotal: 0
      })
      this.searchData()
    },

    // 添加店铺
    async addShop() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      uni.navigateTo({
        url: '/pagesPackage/center/page/addShop/addShop'
      })
    },
    // #ifdef H5
    itemOperationAction(item) {
      // 查看订单
      let message = `APP不支持${item.paltformName}电商平台订单操作，请通过电脑端访问中通快递管家网页版进行订单获取与操作（https://vip.zto.com）`
      if (item.operate === 1) {
        // 订购过期
        if (item.subscriptionExpireFlag) {
          message = `您的店铺【${item.shopName}】订购已过期，为了不影响订单同步等正常操作，请及时在${item.paltformName}服务市场续订（复制链接，在浏览器打开）`
          uni.showModal({
              title: '温馨提示',
              content: message,
              showCancel: true,
              cancelColor: '#333333',
              cancelText: '我知道了',
              confirmColor: '#0659EE',
              confirmText: '复制链接',
              success: res => {
                if (res.confirm) {
                  uni.setClipboardData({
                    data: item.authorizationUrl
                  })
                } else if (res.cancel) {
                  // console.log('用户点击取消')
                }
              }
            })
          return
        }
        // 授权过期
        if (item.authorizationExpireFlag) {
          message = `您的店铺【${item.shopName}】授权已过期，为了不影响订单同步等正常操作，请及时授权（复制链接，在浏览器打开）`
          uni.showModal({
              title: '温馨提示',
              content: message,
              showCancel: true,
              cancelColor: '#333333',
              cancelText: '我知道了',
              confirmColor: '#0659EE',
              confirmText: '复制链接',
              success: res => {
                if (res.confirm) {
                  uni.setClipboardData({
                    data: item.authorizationUrl
                  })
                } else if (res.cancel) {
                  // console.log('用户点击取消')
                }
              }
            })
          return
        }
        // 查看订单
        if (ZNotify) {
          ZNotify.post("gotoPrintOrder", item);
        }
        return
      }
    },
   // #endif
    // 操作店铺
    handleShop(item) {
      // #ifdef H5
      this.itemOperationAction(item)
      // #endif
      // #ifdef  MP-WEIXIN   
      const shop = this.shopList.filter(i => i.paltformId === item.paltformId)
      if (this.isShowModal(item)) {
        uni.showModal({
          title: '温馨提示',
          content: shop[0].jumpPageDesc,
          showCancel: true,
          cancelColor: '#333333',
          cancelText: '复制',
          confirmColor: '#0659EE',
          confirmText: '确定',
          success: res => {
            if (res.confirm) {
            } else if (res.cancel) {
              uni.setClipboardData({
                data: item.authorizationUrl
              })
              // console.log('用户点击取消')
            }
          }
        })
      } else if (item.paltformId == 'TaoBao' || item.paltformId == 'Tmall') {
        if (item.subscriptionExpireFlag) {
          uni.showModal({
            title: '温馨提示',
            content: `您的店铺【${item.shopName}】订购已过期，为了不影响订单同步等正常操作，请及时在淘宝服务市场续订（复制链接，在浏览器打开）`,
            showCancel: true,
            cancelColor: '#333333',
            cancelText: '我知道了',
            confirmColor: '#0659EE',
            confirmText: '复制链接',
            success: res => {
              if (res.confirm) {
                uni.setClipboardData({
                  data: item.subscriptionUrl
                })
              } else if (res.cancel) {
                // console.log('用户点击取消')
              }
            }
          })
        } else if (item.accessTokenExpired) {
          uni.showModal({
            title: '温馨提示',
            content: `您的店铺【${item.shopName}】授权已过期，为了不影响订单同步等正常操作，请及时授权（复制链接，在浏览器打开）`,
            showCancel: true,
            cancelColor: '#333333',
            cancelText: '我知道了',
            confirmColor: '#0659EE',
            confirmText: '复制链接',
            success: res => {
              if (res.confirm) {
                uni.setClipboardData({
                  data: item.authorizationUrl
                })
              } else if (res.cancel) {
                // console.log('用户点击取消')
              }
            }
          })
        } else {
          uni.setStorageSync('paltformId', item.paltformId)
          uni.setStorageSync('shopId', item.shopId)
          uni.switchTab({
            url: '/pages/printing/printing'
          })
          console.log('paltformId:', uni.getStorageSync('paltformId'))
        }
      } else {
        uni.setStorageSync('shopId', item.shopId)
        uni.switchTab({
          url: '/pages/printing/printing'
        })    
      }
       // #endif
    },

    // 关闭商铺授权
    openShopAuth() {
      this.setData({
        shopAuth: true
      })
    },

    // 关闭商铺授权
    closeShopAuth() {
      this.setData({
        shopAuth: false
      })
    },

    // 再次授权
    againAuth() {
      this.closeShopAuth()
      uni.navigateTo({
        url: `/pagesPackage/center/page/shopInstruction/shopInstruction?paltformId=${this.shopItem.paltformId}&shopName=${this.shopItem.paltformName}`
      })
    },

    // 导入订单说明跳转
    linkToImportOrder() {
      uni.navigateTo({
        url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
      })
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    }
  }
}
</script>
<style>
.container {
  padding-bottom: 100rpx;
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

.normal-container {
  padding-bottom: 138rpx;
}

.center2-content {
  padding: 18rpx 30rpx;
  margin: 0 20rpx 20rpx 20rpx;
  border-radius: 24rpx;
  background-color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.shopLogo {
  width: 52rpx;
  height: 52rpx;
  border-radius: 50%;
}

.shopInfo {
  display: flex;
  align-items: center;
}

.shopInfoRight {
  display: flex;
  align-items: center;
}

.shopDetail {
  padding-left: 18rpx;
}

.shopName {
  width: 300rpx;
  font-weight: 500;
  line-height: 38rpx;
  font-size: 28rpx;
  color: #333;
}

.overDate {
  padding-top: 10rpx;
  font-size: 28rpx;
  font-weight: 400;
  color: #999999;
}

.status {
  font-size: 28rpx;
  color: #333333;
  display: inline-block;
}

.arrow {
  width: 36rpx;
  height: 36rpx;
}

.instructions {
  font-size: 30rpx;
  color: #ff9515;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 50rpx 0 110rpx;
}

.instructions .ico {
  width: 26rpx;
  height: 26rpx;
  margin-right: 10rpx;
  font-size: 24rpx;
  line-height: 26rpx;
  text-align: center;
  border: 1rpx solid #ff9515;
  border-radius: 50%;
}

.yellowColor {
  color: #faad14;
}

.grayColor {
  color: #cccccc;
}

.addShop {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: #fff;
}

.addBtn {
  margin: 30rpx 75rpx 50rpx 75rpx;
  background: #0659ee;
  border-radius: 41rpx;
}

.info {
  padding: 20rpx;
  color: #666;
  font-size: 26rpx;
  line-height: 33rpx;
  background-color: #f2f4f7;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

.PrinterTotol {
  width: 90%;
  margin: 10px auto;
  background-color: #fff;
  border-radius: 10px;
}

.PrinterTotol > text {
  display: block;
  border-bottom: 1px solid #d9d9d9;
  padding: 15px 0;
  text-align: center;
  font-size: 15px;
}

.PrinterTotol > text:active {
  opacity: 0.7;
}

.PrinterTotol > text:last-child {
  border-bottom: 0px;
}
</style>
