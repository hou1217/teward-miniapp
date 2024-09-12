<template>
  <view class="query-header">
    <view class="title">
      <view class="title-sel" :class="0 == currentIndex ? 'title-sel-selected' : ''" @tap.stop="titleClick(0)">
        <text>普通充值</text>
        <view v-if="currentIndex == 0" class="line-style"></view>
      </view>
      <!-- #ifdef MP-ALIPAY -->
      <view
        v-if="isShowMul"
        class="title-sel second"
        :class="1 == currentIndex ? 'title-sel-selected' : ''"
        @tap.stop="titleClick(1)"
      >
        <text>批量充值</text>
        <view v-if="currentIndex == 1" class="line-style"></view>
      </view>
      <!-- #endif -->
      <!-- #ifdef MP-ALIPAY -->
      <view
        v-if="isShowProxyCustomer"
        class="title-sel third"
        :class="2 == currentIndex ? 'title-sel-selected' : ''"
        @tap.stop="titleClick(2)"
      >
        <text>代客充值</text>
        <view v-if="currentIndex == 2" class="line-style"></view>
      </view>
      <!-- #endif -->
      <view class="title-right" @tap="toBuySheetHistory">
        <image
          class="title-right-img"
          src="https://fscdn.zto.com/fs41/M06/A6/15/CgRRbWU3hleADX5mAAAC_xp1yig990.png"
          mode="scaleToFill"
        />
        <text>充值记录</text>
      </view>
    </view>
    <view v-if="currentIndex == 0 || currentIndex == 1" class="query-box">
      <input
        v-model="nameValue"
        type="text"
        class="query-input"
        placeholder="请输入店铺名称/电子面单账号/手机号"
        :focus="isFocus"
        :enableNative="false"
        placeholder-style="color:#999DA3;font-weight:400;font-size:28rpx;"
        @focus="focus"
        @blur="blur"
        @input="seachSheetChange"
        @confirm="handleSearch"
      />
      <view v-if="nameValue" class="cancel-wrap" @tap="clearWaybill">
        <image
          class="close-img"
          src="https://fscdn.zto.com/fs41/M08/A6/2F/CgRRbWU3jNyAQB8WAAADnSvfjI0877.png"
          mode="aspectFit"
        />
      </view>
    </view>
    <view v-if="(currentIndex == 0 || currentIndex == 1) && nameValue" class="site">
      <view class="site-item" :class="nameValue ? '' : 'site-txt-gray'" @tap.stop="openSite">
        {{ siteChecked.siteName || '筛选网点' }}
        <image
          class="site-item-img"
          src="https://fscdn.zto.com/fs41/M05/88/BC/CgRRbWUon3GAK4NHAAABQU5Ga_U136.png"
          mode="aspectFit"
        />
      </view>
    </view>
    <view v-if="currentIndex == 2" class="query-box">
      <input
        v-model="proxyNameValue"
        type="text"
        class="query-input"
        placeholder="请输入店铺名称/电子面单账号/手机号"
        :focus="isProxyFocus"
        :enableNative="false"
        placeholder-style="color:#999DA3;font-weight:400;font-size:28rpx;"
        @focus="proxyFocus"
        @blur="blur"
        @input="seachProxySheetChange"
        @confirm="handleSearch"
      />
      <view v-if="proxyNameValue" class="cancel-wrap" @tap="clearProxyWaybill">
        <image
          class="close-img"
          src="https://fscdn.zto.com/fs41/M08/A6/2F/CgRRbWU3jNyAQB8WAAADnSvfjI0877.png"
          mode="aspectFit"
        />
      </view>
    </view>
  </view>
</template>

<script>
import { LatOrLongToFixed } from '@/utils/util'
export default {
  name: 'searchTabs',
  components: {},
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    // eslint-disable-next-line
    value: {
      type: Object,
      default() {
        return {}
      }
    }
  },
  data() {
    return {
      isShowMul: false,
      isShowProxyCustomer: false,
      nameValue: '',
      proxyNameValue: '',
      currentIndex: 0,
      isFocus: false,
      isProxyFocus: false,
      siteChecked: {}
    }
  },
  options: {
    styleIsolation: 'shared',
    virtualHost: true
  },
  watch: {
    value: {
      handler(val) {
        this.$nextTick(() => {
          this.nameValue = val.keyword
          this.proxyNameValue = val.proxyKeyword
          this.currentIndex = val.currentIndex
          this.isFocus = val.isFocus
          this.isProxyFocus = val.isProxyFocus

          this.isShowMul = val.showMul
          this.isShowProxyCustomer = val.showProxyCustomer
          this.siteChecked = JSON.parse(JSON.stringify(val.siteChecked || {}))
        })
      },
      immediate: true,
      deep: true
    }
  },
  created() {},
  methods: {
    async openSite() {
      if (!this.nameValue) {
        return
      }
      const res = await this.initGetLocation()
      if (res && res.latitude && res.longitude) {
        LatOrLongToFixed(res, 6)
        this.$emit('openSite', {
          lat: res.latitude.toString(),
          lng: res.longitude.toString()
        })
      } else {
        this.$emit('openSite', {})
      }
    },
    initGetLocation() {
      const that = this
      return new Promise(resolve => {
        uni.getLocation({
          type: 'gcj02',
          success: res => {
            resolve(res)
          },
          fail(error) {
            resolve(null)
          }
        })
      })
    },
    titleClick(index) {
      if (this.currentIndex === index) return
      const objModel = {
        keyword: this.nameValue,
        proxyKeyword: this.proxyNameValue,
        currentIndex: index,
        showMul: this.isShowMul,
        showProxyCustomer: this.isShowProxyCustomer,
        isFocus: this.isFocus,
        isProxyFocus: this.isProxyFocus,
        siteChecked: this.siteChecked
      }
      this.$emit('input', objModel)
    },
    toBuySheetHistory() {
      this.$emit('toBuySheetHistory')
    },
    seachSheetChange(e) {
      const val = e.target.value
      // console.log('-----seachSheetChange:', val)
      const objModel = {
        keyword: val,
        proxyKeyword: this.proxyNameValue,

        showMul: this.showMul,
        showProxyCustomer: this.isShowProxyCustomer,

        isFocus: this.isFocus,
        isProxyFocus: this.isProxyFocus,

        siteChecked: this.siteChecked,
        currentIndex: this.currentIndex
      }
      this.$emit('input', objModel)
    },
    seachProxySheetChange(e) {
      const val = e.target.value
      // console.log('-----seachSheetChange:', val)
      const objModel = {
        keyword: this.nameValue,
        proxyKeyword: val,

        showMul: this.showMul,
        showProxyCustomer: this.isShowProxyCustomer,

        isFocus: this.isFocus,
        isProxyFocus: this.isProxyFocus,

        siteChecked: this.siteChecked,
        currentIndex: this.currentIndex
      }
      this.$emit('input', objModel)
    },
    focus() {
      this.$nextTick(() => {})
      this.isFocus = true
      const objModel = {
        keyword: this.nameValue,
        proxyKeyword: this.proxyNameValue,
        currentIndex: this.currentIndex,
        isFocus: this.isFocus,
        isProxyFocus: this.isProxyFocus,
        showMul: this.showMul,
        showProxyCustomer: this.isShowProxyCustomer,
        siteChecked: this.siteChecked
      }
      this.$emit('focusInput', this.isFocus)
    },
    proxyFocus() {
      this.$nextTick(() => {})
      this.isProxyFocus = true
      const objModel = {
        keyword: this.nameValue,
        proxyKeyword: this.proxyNameValue,
        currentIndex: this.currentIndex,
        isFocus: this.isFocus,
        isProxyFocus: this.isProxyFocus,
        showMul: this.showMul,
        showProxyCustomer: this.isShowProxyCustomer,
        siteChecked: this.siteChecked
      }
      this.$emit('focusProxyInput', this.isProxyFocus)
    },
    blur() {
      this.$nextTick(() => {
        this.isFocus = false
        this.isProxyFocus = false
      })

      const objModel = {
        keyword: this.nameValue,
        proxyKeyword: this.proxyNameValue,
        currentIndex: this.currentIndex,
        showMul: this.showMul,
        showProxyCustomer: this.isShowProxyCustomer,
        siteChecked: this.siteChecked,
        isFocus: this.isFocus,
        isProxyFocus: this.isProxyFocus
      }
      this.$emit('blurInput', objModel)
    },
    handleSearch() {
      const objModel = {
        keyword: this.nameValue,
        proxyKeyword: this.proxyNameValue,

        isFocus: this.isFocus,
        isProxyFocus: this.isProxyFocus,

        showMul: this.showMul,
        showProxyCustomer: this.isShowProxyCustomer,

        siteChecked: this.siteChecked,
        currentIndex: this.currentIndex
      }
      this.$emit('input', objModel)
    },
    clearWaybill() {
      const objModel = {
        keyword: '',
        proxyKeyword: this.proxyNameValue,

        showMul: this.showMul,
        showProxyCustomer: this.isShowProxyCustomer,

        isFocus: this.isFocus,
        isProxyFocus: this.isProxyFocus,

        currentIndex: this.currentIndex,
        siteChecked: this.siteChecked
      }
      this.$emit('input', objModel)
    },
    clearProxyWaybill() {
      const objModel = {
        keyword: this.nameValue,
        proxyKeyword: '',

        showMul: this.showMul,
        showProxyCustomer: this.isShowProxyCustomer,

        isFocus: this.isFocus,
        isProxyFocus: this.isProxyFocus,

        currentIndex: this.currentIndex,
        siteChecked: this.siteChecked
      }
      this.$emit('input', objModel)
    }
  }
}
</script>
<style lang="scss" scoped>
.customPlaceholder {
  color: #999da3;
  font-weight: 400;
  font-size: 28rpx;
}
.query-header {
  padding: 10rpx 32rpx;
  background: #fff;
  border-top: 1rpx solid #eee;
  position: fixed;
  z-index: 2;

  .title {
    width: 100%;
    height: 88rpx;
    line-height: 88rpx;
    background: #fff;
    display: flex;
    align-items: center;
    position: relative;
    // border-bottom: 1rpx solid #eee;
    // &::before {
    //   content: '';
    //   position: absolute;
    //   left: -32rpx;
    //   right: -32rpx;
    //   bottom: 0;
    //   height: 1rpx;
    //   background: #eee;
    // }
    .title-sel {
      color: #5c626c;
      font-size: 28rpx;
      font-weight: 500;
      flex-direction: column;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      // width: 130rpx;

      .line-style {
        background: white;
        height: 6rpx;
        width: 40rpx;
        position: relative;
        margin-top: 10rpx;
        border-radius: 6rpx 0 6rpx 0;
        overflow: hidden;
      }
      &.second {
        margin-left: 48rpx;
      }
      &.third {
        margin-left: 48rpx;
      }
    }
    .title-sel-selected {
      color: #006aff;
      font-size: 28rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      .line-style {
        background: #006aff;
        position: absolute;
        bottom: 11rpx;
        width: 54rpx;
        height: 6rpx;
      }
    }

    .title-right {
      position: absolute;
      right: 10rpx;
      top: 0;
      width: 200rpx;
      height: 80rpx;
      color: #5c626c;
      font-size: 28rpx;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      .title-right-img {
        width: 28rpx;
        height: 28rpx;
        margin-right: 10rpx;
      }
    }
  }

  .query-box {
    display: flex;
    align-items: center;
    width: 686rpx;
    height: 92rpx;
    line-height: 92rpx;
    background: #f3f3f3;
    padding: 0 0 0 28rpx;
    box-sizing: border-box;
    margin: 0 auto;
    margin-top: 19rpx;
    background: #f2f3f5;
    border-radius: 8rpx;
    .query-input {
      flex: 1;
      font-size: 28rpx;
      padding: 0;
      margin: 0;
      background: transparent;
      color: #1f2835;
    }

    .cancel-wrap {
      position: relative;
      width: 80rpx;
      height: 92rpx;

      .close-img {
        position: absolute;
        width: 32rpx;
        height: 32rpx;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
      }
    }
  }
  .site {
    height: 46rpx;
    box-sizing: border-box;
    width: fit-content;
    margin-top: 24rpx;
    margin-bottom: 13rpx;
    overflow: hidden;
    .site-item {
      font-size: 26rpx;
      color: #1f2835;
      border-radius: 23rpx;
      padding-left: 20rpx;
      padding-right: 20rpx;
      background: #f2f3f5;
      width: auto;
      height: 46rpx;
      display: flex;
      align-items: center;
      &.site-txt-gray {
        color: #999da3;
      }
    }
    .site-item-img {
      width: 28rpx;
      height: 28rpx;
      margin-left: 10rpx;
    }
  }
}
</style>
