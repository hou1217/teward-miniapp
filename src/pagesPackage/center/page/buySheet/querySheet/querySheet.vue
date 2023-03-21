<template>
  <view class="query">
    <view class="query-header">
      <view class="query-box">
        <view class="query-icon"></view>
        <input
          v-model="keyword"
          type="text"
          class="query-input"
          placeholder="请输入要充值的店铺名称或面单账号"
          @blur="seachSheet"
        />
      </view>
    </view>
    <view class="query-result">
      <view v-if="!sheetList.length" class="result-history">
        <view class="result-list">
          <view v-for="(item, index) in sheetHistoryList" :key="index" class="result-item" @tap="checkSheet(item)">{{
            item.platformId
          }}</view>
        </view>
      </view>
      <view class="result-list">
        <view v-for="(item, index) in sheetList" :key="index" class="result-item" @tap="checkSheet(item)">{{
          item.platformId
        }}</view>
      </view>
    </view>
    <!-- 手机号验证 -->
    <mobile-verification ref="mobilePopup" :item="sheetItem" @success="sheetCheckSuccess"></mobile-verification>
  </view>
</template>

<script>
import { mapMutations, mapActions } from 'vuex'
import mobileVerification from '../components/mobileVerification'
import {
  queryCurrentUserBindedSheet,
  querySheetByAccountOrShopName,
  electronicAccountAuth
} from '../../../../../utils/service'

export default {
  components: { mobileVerification },
  data() {
    return {
      keyword: '', // 输入的关键字
      siteCode: '', // 网点编号
      sheetList: [],
      sheetHistoryList: [],
      sheetItem: {} // 需要验证的面单信息
    }
  },
  onLoad(options) {
    this.siteCode = options.siteCode || ''
    this.getUserBindList()
  },
  methods: {
    ...mapMutations(['SET_SHEET_CHECKED_ACCOUNT']),
    ...mapActions(['GET_PAY_PRICE']),
    async checkSheet(item) {
      console.log(item, 'sheetItem')
      const params = {
        mobile: item.mobilePhone,
        siteCode: item.siteCode,
        sheetAccount: item.eleNo
      }
      // 电子面单权限认证
      const res = await electronicAccountAuth(params)
      console.log(res, '认证结果')
      if (!res.status) {
        this.sheetItem = item
        this.$refs.mobilePopup.open()
      } else {
        // 储存选中面单
        this.SET_SHEET_CHECKED_ACCOUNT(item)
        // 触发获取报价
        this.GET_PAY_PRICE(item)
        uni.navigateBack()
      }
    },
    // 获取用户已绑定电子面单
    async getUserBindList() {
      let sheetHistoryList = []
      const res = await queryCurrentUserBindedSheet({ siteCode: this.siteCode })
      if (res && res.result) {
        for (const item of res.result) {
          console.log(item, 'item')
          if (item.list) {
            sheetHistoryList = sheetHistoryList.concat(item.list)
          }
        }
        console.log(sheetHistoryList, 'sheetHistoryList')
        this.sheetHistoryList = sheetHistoryList
      }
    },
    // 通过网点查面单
    async seachSheet() {
      if (!this.keyword || !this.siteCode) {
        return
      }
      const params = {
        keyword: this.keyword,
        siteCode: this.siteCode
      }
      const res = await querySheetByAccountOrShopName(params)
      if (res && res.result && res.result.list.length) {
        this.sheetList = res.result.list
      }
    },
    // 面单手机号验证成功
    sheetCheckSuccess() {
      this.checkSheet(this.sheetItem)
    }
  }
}
</script>
<style lang="scss">
@import '../querySite/query.scss';
</style>
