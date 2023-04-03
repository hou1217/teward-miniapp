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
          @blur="seachSheet('start')"
        />
      </view>
    </view>
    <scroll-view
      :scroll-y="true"
      :scroll-top="scrollTop"
      class="query-result"
      @scrolltolower="searchSheetNext"
      @scroll="scroll"
    >
      <view v-if="Number(sheetList.length)" class="result-list">
        <view v-for="(item, index) in sheetList" :key="index" class="result-item" @tap="checkSheet(item)">{{
          `${item.shopName || ''}-${item.desc || ''}-${item.eleNo || ''}`
        }}</view>
        <view v-if="notMore && !firstLoad" class="not-more">{{
          sheetList.length ? '没有更多数据了' : '暂无匹配的面单账号'
        }}</view>
      </view>
      <view v-else class="result-list">
        <zto-list-empty :bgColor="'#f3f3f3'" emptyText="暂无匹配的面单账号"></zto-list-empty>
      </view>
    </scroll-view>
    <!-- 手机号验证 -->
    <mobile-verification
      ref="mobilePopup"
      type="sheet"
      :item="sheetItem"
      @success="sheetCheckSuccess"
    ></mobile-verification>
    <!-- 提示类弹窗 -->
    <hint-dialog
      ref="hintDialog"
      :dialogSwitch="dialogSwitch"
      :title="title"
      :contentType="contentType"
      :content="content"
      :telPhoneContent="telPhoneContent"
      :btnList="btnList"
      :imgUrl="imgUrl"
      :imgWidth="imgWidth"
      :imgHeight="imgHeight"
      @toRealName="toRealName"
      @reminderSite="reminderSite"
      @contactSite="contactSite"
      @cancel="cancel"
    ></hint-dialog>
  </view>
</template>

<script>
import { mapMutations } from 'vuex'
import { debounce } from '../../../utils/util'
import mobileVerification from '../components/mobileVerification'
import hintDialog from '../components/hintDialog'
import priceHint from '../mixins/priceHint.js'
import {
  queryCurrentUserBindedSheet,
  querySheetByAccountOrShopName,
  electronicAccountAuth,
  getPayPrice
} from '../../../utils/service'

export default {
  components: { mobileVerification, hintDialog },
  mixins: [priceHint],
  data() {
    return {
      dataType: 'user', // 数据源：用户绑定的面单 or 关键字搜索的面单
      keyword: '', // 输入的关键字
      siteCode: '', // 网点编号
      sheetList: [],
      sheetItem: {}, // 需要验证的面单信息
      oldScrollTop: 0,
      scrollTop: 0, // 滚动条位置
      pageTotal: 0, // 总页数
      pageIndex: 1, // 当前页码
      pageSize: 50, // 每页数据量
      notMore: false, // 没有更多数据
      firstLoad: true, // 页面首次加载（首次加载不展示 - 没有更多数据）
      checkSheetSwitch: true // 面单选择防抖开关
    }
  },
  onLoad(options) {
    this.siteCode = options.siteCode || ''
    this.getUserBindList('start')
  },
  methods: {
    ...mapMutations(['SET_SHEET_CHECKED_ACCOUNT', 'SET_PAY_PRICE_SITE']),
    checkSheet: debounce(async function(item) {
      if (this.checkSheetSwitch) {
        this.checkSheetSwitch = false
        const params = {
          mobile: item.mobilePhone,
          siteCode: item.siteCode,
          sheetAccount: item.eleNo
        }
        uni.showLoading()
        // 电子面单权限认证
        const res = await electronicAccountAuth(params)
        if (!res.status) {
          uni.hideLoading()
          this.sheetItem = item
          this.$refs.mobilePopup.open()
          this.checkSheetSwitch = true
        } else {
          // 触发获取报价
          this.getPrice(item)
        }
      }
    }, 200),
    // 获取报价
    async getPrice(sheet) {
      const params = {
        electronicAccount: sheet.eleNo,
        siteCode: sheet.siteCode
      }
      const res = await getPayPrice(params)
      if (res.status) {
        if (res && res.result && res.result.unitPrice) {
          // 储存选中面单
          this.SET_SHEET_CHECKED_ACCOUNT(sheet)
          // 储存报价数据
          this.SET_PAY_PRICE_SITE(res.result)
          const pages = getCurrentPages()
          const prevPage = pages[pages.length - 2]
          prevPage.$vm.clearNumAndPrice()
          this.checkSheetSwitch = true
          uni.navigateBack()
        }
        uni.hideLoading()
      } else {
        // 处理错误code弹窗（方法在mixins:priceHint）
        this.openDialog(res.statusCode, sheet)
        uni.hideLoading()
        this.checkSheetSwitch = true
      }
    },
    // 获取用户已绑定电子面单
    async getUserBindList(type) {
      const params = {
        siteCode: this.siteCode,
        pageIndex: this.pageIndex,
        pageSize: this.pageSize
      }
      const res = await queryCurrentUserBindedSheet(params)
      if (res.status) {
        if (res.list && res.list.length) {
          if (type === 'add') {
            const that = this
            that.sheetList = that.sheetList.concat(res.list)
          } else {
            this.sheetList = res.list
          }
          this.pageTotal = Math.ceil(res.total / this.pageSize)
          if (this.pageIndex === this.pageTotal) {
            this.notMore = true
          }
        } else {
          if (type === 'add') {
            const that = this
            that.sheetList = that.sheetList.concat([])
          } else {
            this.sheetList = []
          }
          this.pageTotal = 0
          this.notMore = true
        }
        console.log(this.notMore, 'notMore')
      }
    },
    // 通过网点查面单
    async seachSheet(type) {
      if (!this.keyword || !this.siteCode) {
        return
      }
      if (type === 'start') {
        this.clearData()
      }
      this.dataType = 'query'
      const params = {
        keyword: this.keyword,
        siteCode: this.siteCode,
        pageIndex: this.pageIndex,
        pageSize: this.pageSize
      }
      const res = await querySheetByAccountOrShopName(params)
      if (res.status) {
        this.firstLoad = false
        if (res.list && res.list.length) {
          if (type === 'add') {
            const that = this
            that.sheetList = that.sheetList.concat(res.list)
          } else {
            this.sheetList = res.list
          }
          this.pageTotal = Math.ceil(res.total / this.pageSize)
          if (this.pageIndex === this.pageTotal) {
            this.notMore = true
          }
        } else {
          if (type === 'add') {
            const that = this
            that.sheetList = that.sheetList.concat([])
          } else {
            this.sheetList = []
          }
          this.pageTotal = 0
          this.notMore = true
        }
      } else {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
      }
    },
    // 面单手机号验证成功
    sheetCheckSuccess() {
      this.checkSheet(this.sheetItem)
    },
    // 模糊查询合作网点 - 触底加载
    searchSheetNext() {
      if (!this.notMore) {
        this.pageIndex += 1
        if (this.pageIndex <= this.pageTotal) {
          if (this.dataType === 'query') {
            this.seachSite('add')
          } else {
            this.getUserBindList('add')
          }
        }
      }
    },
    // 数据重置
    clearData() {
      this.pageIndex = 1
      this.pageTotal = 0
      this.notMore = false
      this.goTop()
    },
    scroll(e) {
      this.oldScrollTop = e.detail.scrollTop
    },
    goTop() {
      // 解决view层不同步的问题
      this.scrollTop = this.oldScrollTop
      this.$nextTick(function() {
        this.scrollTop = 0
      })
    }
  }
}
</script>
<style lang="scss">
@import '../querySite/query.scss';
</style>
