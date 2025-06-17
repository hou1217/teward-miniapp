<template>
  <block>
    <!--        <view class="header">
            <image class="bg" src="/static/pages/images/staff-bg.png" />
            <view class="info">
				<image mode="scaleToFill" class="avatar" :src="wxUser.avatarUrl"></image>
				<text class="name">{{wxUser.nickName}}</text>
			</view>
        </view> -->
    <view class="content">
      <view class="user-info-cell">
        <view class="cell-left">
          昵称
        </view>
        <view class="right-info" @tap="goNickAndPhoto">
          <text :class="wxUser.nickName ? 'black-sub' : 'gray'">{{
            wxUser.nickName ? wxUser.nickName : '去设置'
          }}</text>
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
        <!-- <view v-else class="right-info" @tap="goNickAndPhoto">
					<text class="gray">去设置</text>
					<image class="right-icon" mode="aspectFit" src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"></image>
				</view> -->
      </view>
      <view class="user-info-cell" @click="goLink('/my/switchMobile/switchMobile')">
        <view class="cell-left">
          手机号
        </view>
        <view class="right-info">
          <text class="black-sub">{{ f.encryptMobile($state.mobile) }}</text>
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="user-info-cell" @click="goLink('/my/realName/realName')">
        <view class="cell-left">
          实名认证
        </view>
        <view class="right-info">
          <text :class="isRealName ? 'black-sub' : 'gray'">{{ isRealName ? '已实名' : '未实名' }}</text>
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="user-info-cell" @click="showShopName">
        <view class="cell-left">
          店铺/公司名称
        </view>
        <view class="right-info">
          <text :class="'shopName ' + (shopName ? 'black-sub' : 'gray')">{{ shopName ? shopName : '未设置' }}</text>
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="user-info-cell" @click="goLink('/pagesPackage/center/page/identity/identity')">
        <view class="cell-left">
          我的身份
        </view>
        <view class="right-info">
          <text :class="'identify ' + (identify ? 'black-sub' : 'gray')">{{ identify ? identify : '未设置' }}</text>
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="user-info-cell" @click="getShopVersionInfo">
        <view class="cell-left">
          绑定门店
        </view>
        <view class="right-info">
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="user-info-cell" @click="getSiteInfo">
        <view class="cell-left">
          指定交件网点（仅到店寄业务）
        </view>
        <view class="right-info">
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="user-info-cell" @click="openAgreement">
        <view class="cell-left">
          隐私政策概要
        </view>
        <view class="right-info">
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="user-info-cell" @click="openPersonInfoCollection">
        <view class="cell-left">
          个人信息收集清单
        </view>
        <view class="right-info">
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
    </view>
    <view class="bottom-btn change-account" @tap="switchAccount">
      切换账号
    </view>
    <view class="bottom-btn login-out" @tap="cancelUserBindHandle">
      退出登录
    </view>

    <view class="protocol" @tap.stop="handleClickPolicy">
      <view class="link">《中通快递用户注册服务协议》</view>
      和
      <view class="link">《中通快递隐私政策》</view>
    </view>

    <i-popup
      :show="shopNameVisible"
      :custom-class="
        'shop-popup shop-pop-radius' + (inputShopName && inputShopName.length >= 16 ? 'shop-popup-prompt' : '')
      "
      @close="closeShopName"
    >
      <view class="shop-popup-content">
        <text class="title black-main">设置店铺/公司名称</text>
        <view v-if="inputShopName && inputShopName.length >= 16" class="inputPrompt">
          <text class="promptText">最多输入16个字</text>
        </view>
        <view class="input">
          <input
            maxlength="16"
            :focus="shopNameFocus"
            :value="inputShopName"
            placeholder="请输入店铺/公司名称"
            placeholder-class="placeholder28"
            :adjust-position="false"
            @input="listenShopName"
          />
          <icon v-if="inputShopName" type="clear" size="15" style="padding: 10rpx" @tap.stop.prevent="clearInput" />
        </view>
        <view class="opt">
          <view class="cancel black-main click" @tap.stop.prevent="closeShopName">取消</view>
          <view class="y-line"></view>
          <view class="confirm blue click" @tap.stop.prevent="confirmShopName">确认</view>
        </view>
      </view>
    </i-popup>
  </block>
</template>
<script module="f" lang="wxs" src="../../utils/filter.wxs"></script>
<script>
import iPopup from '@/components/popup/index'
import iIcon from '@/components/icon/index'
import { mapActions, mapMutations } from 'vuex'
import { cancelUserBind } from '../../utils/service'
import { updateCustomerShopInfo, getCustomerUserInfoV2 } from '@/api/userInfo'
import { isBlank, event } from '@/utils/util'
import { ENV_CONFIG } from '@/config/system'
import { listDeliverSiteApi } from '@/api/storeShopOrder'
const app = getApp()
export default {
  components: {
    iPopup,
    iIcon
  },
  data() {
    return {
      shopNameVisible: false,
      shopNameFocus: false,
      isRealName: false,
      shopName: null,
      inputShopName: null,
      identify: null,

      $state: {
        userInfo: {
          nickName: ''
        }
      },
      wxUser: {
        avatarUrl: 'https://fscdn.zto.com/fs41/M00/71/52/CgRRbWSRNeKATzYgAAAQnTyF8y0855.png',
        nickName: '微信用户'
      }
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {},
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function() {
    this.wxUser = uni.getStorageSync('shareUserInfo')
    this.$state = app.globalData.store.getters
    if (!app.globalData.store.getters.mobile) {
      return
    }

    getCustomerUserInfoV2()
      .then(res => {
        if (res.status) {
          const isRealName = res.result.realName
          const shopName = res.result.shopName
          const inputShopName = res.result.shopName
          const identify = res.result.tags
          this.setData({
            isRealName: isRealName,
            shopName: shopName,
            inputShopName: inputShopName,
            identify
          })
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
  },
  methods: {
    ...mapMutations(['SET_IS_SHOP_VERSION_USER', 'SET_BOUND_STORES']),
    ...mapActions(['GETBOUNDSTORE']),
    goNickAndPhoto() {
      uni.navigateTo({
        url: '/pagesPackage/center/page/nickAndPhoto/index'
      })
    },
    switchAccount() {
      uni.navigateTo({
        url: '/my/switchAccount/switchAccount'
      })
    },
    /**
     * 退出登录
     */
    cancelUserBindHandle: function() {
      if (!app.globalData.store.getters.mobile) {
        uni.showToast({
          title: '您还没有登录',
          icon: 'none',
          mask: true
        })
        return
      }

      cancelUserBind({}).then(res => {
        if (res.status) {
          uni.showToast({
            title: '退出成功',
            icon: 'none',
            mask: true
          })
          app.globalData.store.dispatch('clearState')
          let history = uni.getStorageSync('historyList')
          let region = uni.getStorageSync('region')
          let hkActivityPop = uni.getStorageSync('hkActivityPop')
          const agreeProtocolVersion = uni.getStorageSync('agreeProtocolVersion')
          let tempfileMap = uni.getStorageSync('tempfileMap')
          uni.clearStorageSync()
          uni.setStorageSync('historyList', history)
          uni.setStorageSync('region', region)
          uni.setStorageSync('hkActivityPop', hkActivityPop)
          uni.setStorageSync('agreeProtocolVersion', agreeProtocolVersion)
          tempfileMap && uni.setStorageSync('tempfileMap', tempfileMap)
          console.log(uni.getStorageSync('historyList'))
          event.trigger('RESETFILTER')
          // app.globalData.store.dispatch('setState', { ...app.globalData.store.getters, mobile: '' });
          setTimeout(() => {
            uni.switchTab({
              url: '/pages/index/index'
            })
          }, 500)
          this.setData({
            needLogin: true,
            tipsShow: false,
            hasMobile: false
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

    goLink(url) {
      uni.navigateTo({
        url: url
      })
    },
    /**
     * 展示修改店铺名称弹框
     */
    showShopName: function() {
      this.setData({
        shopNameVisible: true,
        shopNameFocus: true,
        inputShopName: this.shopName
      })
    },

    /**
     * 关闭修改店铺名称弹框
     */
    closeShopName: function() {
      this.setData({
        shopNameVisible: false,
        shopNameFocus: false
      })
    },

    /**
     * 清空输入
     */
    clearInput: function() {
      this.setData({
        inputShopName: ''
      })
    },

    /**
     * 监听店铺名称输入
     */
    listenShopName: function(e) {
      this.setData({
        inputShopName: e.detail.value
      })
    },

    /**
     * 更新店铺名称
     */
    confirmShopName: function() {
      if (isBlank(this.inputShopName)) {
        return
      }

      updateCustomerShopInfo({
        request: JSON.stringify({
          shopName: this.inputShopName
        })
      })
        .then(res => {
          if (res.status) {
            this.setData({
              shopName: this.inputShopName,
              shopNameVisible: false,
              shopNameFocus: false
            })
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          console.warn('更新店铺名称失败', err)
        })
    },

    /**
     * 重新设置身份
     */
    showIdentify() {
      uni.navigateTo({
        url: '/pagesPackage/center/page/identity/identity'
      })
    },
    // 获取指定交件网点信息
    getSiteInfo() {
      listDeliverSiteApi({})
        .then(des => {
          if (des.status) {
            const result = des.result || []
            const siteCode = result[0] && result[0].siteCode ? result[0].siteCode : undefined
            if (siteCode) {
              uni.navigateTo({
                url: '/my/assignSite/assignSiteDetail'
              })
            } else {
              uni.navigateTo({
                url: '/my/assignSite/index'
              })
            }
          }
        })
        .catch(err => {})
    },
    // 获取门店版信息
    getShopVersionInfo() {
      this.GETBOUNDSTORE({})
        .then(des => {
          if (des.status) {
            const result = des.result || {}
            const stores = result.hasBoundStore ? result.boundStoreList : undefined
            this.SET_BOUND_STORES(stores)
            if (stores && stores.length > 0) {
              uni.navigateTo({
                url: '/my/shopVersion/shopVersionList'
              })
            } else {
              uni.navigateTo({
                url: '/my/shopVersion/index'
              })
            }
          }
        })
        .catch(err => {})
    },
    openAgreement() {
      uni.navigateTo({
        url: `${this.$urls.H5_VIEW}?url=${encodeURIComponent(`${ENV_CONFIG.exstendH5}/privacy-policy-summary.html`)}`
      })
    },
    openPersonInfoCollection() {
      uni.navigateTo({
        url: `${this.$urls.H5_VIEW}?url=${encodeURIComponent(`${ENV_CONFIG.exstendH5}/user-info-collection-list.html`)}`
      })
    },
    handleClickPolicy() {
      uni.redirectTo({
        url: '/my/privacyDisagree/privacyDisagree',
        success(res) {
          console.log('----handleClickPolicy-succ:', res)
        },
        fail(err) {
          console.log('----handleClickPolicy-err:', err)
        }
      })
    }
  }
}
</script>
<style lang="scss">
.bottom-btn {
  margin: 20rpx 20rpx 0 20rpx;
  border-radius: 24rpx;
  background-color: #ffffff;
  font-size: 28rpx;
  font-weight: 500;
  color: #333333;
  padding: 36rpx 0;
  text-align: center;
  &.login-out {
    color: #f5242d;
  }
}
.header {
  height: 276rpx;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}
.right-info {
  display: flex;
  align-items: center;
  font-weight: normal;
  .right-icon {
    width: 44rpx;
    height: 44rpx;
  }
}
.bg {
  top: 0;
  left: 0;
  width: 750rpx;
  height: 276rpx;
  position: absolute;
}

.info {
  position: absolute;
  top: 30rpx;
  left: 0;
  right: 0;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar {
  width: 140rpx;
  height: 140rpx;
  border-radius: 50%;
  overflow: hidden;
  background: #fff;
}

.name {
  font-size: 34rpx;
  color: #fff;
  margin-top: 30rpx;
}

.content {
  font-size: 30rpx;
  color: #333;
  padding: 20rpx;
  font-weight: 500;
  border-radius: 24rpx;
}
.user-info-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #ffffff;
  padding: 28rpx 36rpx;
  border-bottom: 1rpx solid #e6e6e6;
  &:first-child {
    border-radius: 24rpx 24rpx 0 0;
  }
  &:last-child {
    border: none;
    border-radius: 0 0 24rpx 24rpx;
  }
  .cell-left {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
  }
}
.black-main {
  color: #333;
  font-weight: normal;
}

.black-sub {
  color: #666;
  font-weight: normal;
}

.gray {
  color: #999;
  font-weight: normal;
}

.click:active {
  background-color: rgba(0, 0, 0, 0.1);
  opacity: 0.7;
}

.x-line {
  width: 720rpx;
  height: 1px;
  background: #d9d9d9;
  margin-left: 30rpx;
}

.shop-popup {
  width: 560rpx;
  height: 335rpx;
  border-radius: 16rpx;
  top: calc(50% - 200rpx) !important;
}
.shop-popup-prompt {
  height: 385rpx;
}

.shop-popup-content {
  width: 100%;
  height: 100%;
  font-size: 32rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  border-radius: 24rpx;
}

.title {
  margin: 40rpx 0 30rpx 0;
}

.input {
  width: 460rpx;
  border-bottom: 1px solid #d9d9d9;
  display: flex;
  align-items: center;
  padding: 0 10rpx 20rpx 10rpx;
}

.input input {
  flex: 1;
}

.enter {
  margin-left: 20rpx;
}

.opt {
  position: absolute;
  bottom: 0;
  display: flex;
  width: 100%;
  border-top: 1px solid #d2d3d5;
}

.cancel,
.confirm {
  flex: 1;
  height: 100rpx;
  line-height: 100rpx;
  text-align: center;
  font-size: 32rpx;
}

.blue {
  color: #0659ee;
}

.y-line {
  width: 1px;
  height: 100rpx;
  background: #d2d3d5;
}

.inputPrompt {
  width: 100%;
  margin-bottom: 20rpx;
}

.promptText {
  font-size: 30rpx;
  color: #ff9514;
  margin-left: 50rpx;
}

.shopName {
  max-width: 330rpx;
  display: inline-block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.protocol {
  margin-top: 16rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24rpx;
  line-height: 37rpx;
  color: #333;

  .link {
    color: #006aff;
  }
}
</style>
