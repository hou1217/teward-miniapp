<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2024-03-14 12:57:28
-->
<template>
  <view class="container">
    <view class="box-c list-box">
      <div v-for="(item, index) in storeList" :key="index" class="shop-item">
        <image
          class="top-img"
          src="https://fscdn.zto.com/fs41/M00/E2/5F/CgRReWX38g6AUasAAAAH-lbq2wM270.png"
          mode="aspectFit"
        />
        <div class="shop-item-eco">{{ item.storeName }} {{ item.storeUniqueCode }}</div>
        <div class="shop-item-phone">{{ item.storeOwnerMobile }}</div>
      </div>
      <view class="tips1">门店相关订单可到电脑端“快递管家极速版”中查看</view>
      <view class="tips2" @tap.stop="copyCode('https://vip.zto.com/customPrint/v4/shop-version/print?tab=add')"
        >点击复制 vip.zto.com</view
      >
      <div class="bing-shop">
        <div
          class="bing-shop-left"
          :class="storeList.length > 0 ? 'bing-shop-left-active' : ''"
          @tap.stop="unbindStore"
        >
          <span>解绑</span>
        </div>
        <div class="bing-shop-right" @tap.stop="switchOtherShop">
          <span>换绑其他门店</span>
        </div>
      </div>
    </view>
  </view>
</template>

<script>
import { mapActions } from 'vuex'
import { copyInfo, showTip } from '@/utils/util'
import { unbindStoreApi } from '@/api/shopVersion/index'

export default {
  components: {},
  mixins: [],
  props: {},
  data() {
    return {
      pageName: 'shopVersion',
      isLogin: false,
      isFistLoading: true,
      storeList: []
    }
  },
  watch: {},
  onLoad(options) {
    console.log('options', options)
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin(false)
    this.isLogin = !!res
    if (this.isLogin && this.isFistLoading) {
      this.initData()
    }
  },
  onUnload() {},
  methods: {
    ...mapActions(['GETBOUNDSTORE']),
    initData() {
      this.getShopVersionInfo()
    },
    // 获取门店版信息
    getShopVersionInfo() {
      this.GETBOUNDSTORE({})
        .then(des => {
          if (des.status) {
            const result = des.result || {}
            const stores = result.hasBoundStore ? result.boundStoreList : undefined
            if (result.hasBoundStore) {
              this.storeList = stores
            } else {
              this.storeList = []
            }
            this.SET_BOUND_STORES(stores)
          } else {
            showTip(res.message || '网络异常，请稍后重试', '', 2000)
          }
        })
        .catch(err => {})
    },
    async switchOtherShop() {
      const res = await this.$handleUserLogin()
      if (res) {
        uni.navigateTo({
          url: `${this.$urls.SHOP_BIND}?isReBinding=true`
        })
      }
    },
    // 复制单号
    copyCode(waybill) {
      if (!waybill) return
      copyInfo(waybill, '复制成功，请到电脑端粘贴打开').then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
    },
    unbindStore() {
      let storeUniqueCode = ''
      if (this.storeList && this.storeList.length > 0) {
        storeUniqueCode = this.storeList[0].storeUniqueCode
      }
      if (!storeUniqueCode) return
      uni.showModal({
        title: '提示',
        content: `您确定要解绑该门店吗?`,
        cancelText: '取消',
        confirmText: '解绑',
        cancelColor: '#333',
        confirmColor: '#006aff',
        success(res) {
          if (res.confirm) {
            unbindStoreApi({ storeUniqueCode }).then(res => {
              if (res.status) {
                showTip('解绑成功', '', 2000)
                setTimeout(() => {
                  uni.navigateBack({
                    delta: 1
                  })
                }, 600)
              } else {
                showTip(res.message || '网络异常，请稍后重试', '', 2000)
              }
            })
          }
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
