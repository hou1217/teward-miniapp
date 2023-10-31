<template>
  <view class="query">
    <search-tabs
      ref="searchTabs"
      v-model="objModel"
      @toBuySheetHistory="toBuySheetHistory"
      @input="changeModel"
    ></search-tabs>
    <scroll-view
      :scroll-y="true"
      :scroll-top="scrollTop"
      class="query-result"
      @scroll="scroll"
      @scrolltolower="searchSheetNext"
    >
      <sheet-list
        ref="sheetList"
        :dataType="dataType"
        :sheetList="sheetList"
        :firstLoad="firstLoad"
        :notMore="notMore"
        @checkSheetOther="checkSheetOther"
      ></sheet-list>
    </scroll-view>
    <!-- 手机号验证 -->
    <mobile-verification
      ref="mobilePopup"
      :type="verifyType"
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

    <zto-action-sheet
      ref="actionSheet"
      :show="showActionSheet"
      :tips="tips"
      :item-list="itemList"
      :mask-closable="maskClosable"
      :color="color"
      :borderRadius="borderRadius"
      :size="size"
      :is-cancel="isCancel"
      @click="itemClick"
      @cancel="closeActionSheet"
    ></zto-action-sheet>
    <!-- 登录提示 -->
    <login-hint :pro="pageName" :loginStauts="loginStauts"></login-hint>
  </view>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import { PAY_TYPE } from '@/constants/constants'
import { debounce, showTip } from '@/utils/util'
import mobileVerification from './components/mobileVerification'
import hintDialog from './components/hintDialog'
import searchTabs from './components/searchTabs'
import sheetList from './components/sheetList'
import loginHint from './components/loginHint'

import priceHint from '@/utils/mixins/priceHint.js'
import { filterSpace } from '@/utils/regExps'
import { getPayPrice } from '@/utils/service'
import { queryRechargeElectronicAccountListApi } from '@/api/sheetRecharge/index'

export default {
  components: { searchTabs, mobileVerification, hintDialog, sheetList, loginHint },
  mixins: [priceHint],
  data() {
    return {
      pageName: 'buySheet',
      dataType: 'user', // 数据源：用户绑定的面单 or 关键字搜索的面单
      objModel: {
        keyword: '', // 输入的关键字
        currentIndex: 0 // tab 存在值
      },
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
      checkSheetSwitch: true, // 面单选择防抖开关
      timeId: null,
      verifyType: 'sheet',
      loginStauts: true, // 是否登录
      isFirstLoad: true
    }
  },
  computed: {
    ...mapState({
      sheetCheckedAccount: state => state.buySheet.sheetCheckedAccount // 选中的合作网点
    })
  },
  async onLoad(options) {
    this.siteCode = options.siteCode || ''
    const loginRes = await this.$handleUserLogin(false)
    if (loginRes) {
      this.getUserBindList('start')
    }
    this.loginStauts = loginRes
  },
  onShow() {
    if (!this.loginStauts && !this.isFirstLoad) {
      this.$handleUserLogin(false)
    }
    this.isFirstLoad = false
  },
  beforeDestroy() {
    clearTimeout(this.timeId)
  },
  methods: {
    ...mapMutations(['SET_SITE_CHECKED_ACCOUNT', 'SET_SHEET_CHECKED_ACCOUNT', 'SET_PAY_PRICE_SITE']),
    checkSheetOther: debounce(function(item) {
      const that = this
      if (that.checkSheetSwitch) {
        // 触发获取报价
        that.getPrice(item)
      }
    }, 200),

    // 获取报价
    async getPrice(sheet) {
      const that = this
      const params = {
        electronicAccount: sheet.eleNo,
        siteCode: sheet.siteCode
      }
      uni.showLoading()
      const res = await getPayPrice(params)
      if (res.status) {
        if (
          res &&
          res.result &&
          ((res.result.settlementMode === PAY_TYPE.OFFLINEMONTHLY &&
            (res.result.unitPrice || res.result.unitPrice === 0)) ||
            (res.result.settlementMode === PAY_TYPE.SPOT && res.result.unitPrice))
        ) {
          // 储存选中面单
          this.SET_SHEET_CHECKED_ACCOUNT(sheet)
          // 储存报价数据
          this.SET_PAY_PRICE_SITE(res.result)
          this.checkSheetSwitch = true
          uni.navigateTo({
            url: `${this.$urls.CREATEORDER}?from=${this.pageName}`,
            success(res) {
              const keywords = this.objModel.keyword
              uni.setStorageSync('buySheetSearchWord', keywords)
            }
          })
        }
        this.checkSheetSwitch = true
        uni.hideLoading()
      } else {
        if (res.statusCode === 116) {
          this.verifyType = 'sheet'
          this.sheetItem = sheet
        }
        // 处理错误code弹窗（方法在mixins:priceHint）
        that.openDialog(res.statusCode, sheet, true)
        uni.hideLoading()
        that.checkSheetSwitch = true
      }
    },
    changeModel(data) {
      const objModel = {
        ...this.objModel,
        ...data
      }
      this.objModel = JSON.parse(JSON.stringify(objModel))
      if (!this.loginStauts) return
      if (this.objModel.currentIndex === 0) {
        this.handlerValue(this.objModel.keyword)
      }
    },
    // 获取用户最近充值过的、已绑定电子面单
    async getUserBindList(type) {
      const that = this
      that.firstLoad = true
      if (type === 'start') {
        uni.showLoading()
        this.clearData()
      }
      const params = {
        current: this.pageIndex,
        pageSize: this.pageSize
      }
      const res = await queryRechargeElectronicAccountListApi(params)
      that.firstLoad = false
      uni.hideLoading()
      if (res.status) {
        let list = res.list && res.list.length ? res.list : []
        if (list && list.length) {
          list = list.map(element => {
            const platformLogo = that.getPlatformLogo(element.eleSheetType)
            element.shopAndSiteName = `${element.shopName || ''}-${element.siteName || ''}`
            return { ...element, platformLogo }
          })
          // console.log('----list0:', list)
          if (type === 'add') {
            that.sheetList = that.sheetList.concat(list)
          } else {
            that.sheetList = list
          }
          that.pageTotal = Math.ceil(res.total / that.pageSize)
          if (that.pageIndex >= that.pageTotal) {
            that.notMore = true
          }
        } else {
          if (type === 'add') {
            that.sheetList = that.sheetList.concat([])
          } else {
            that.sheetList = []
          }
          that.pageTotal = 0
          that.notMore = true
        }
      } else {
        showTip(res.message || '网络异常，请稍后重试', '', 2000)
      }
    },
    handlerValue(value) {
      const that = this
      let isEmpty = false
      if (value && (value[0] === ' ' || value[value.length - 1] === ' ')) {
        isEmpty = true
      }
      this.$nextTick(() => {
        // 表情空格过滤
        this.objModel.keyword = filterSpace(value)
        clearTimeout(that.timeId)
        if (isEmpty) {
          return
        }
        that.timeId = setTimeout(() => {
          if (that.objModel.keyword && that.objModel.keyword.length > 0) {
            that.seachSheet('start')
          } else {
            that.dataType = 'user'
            that.sheetList = []
            that.clearData()
            that.getUserBindList('start')
          }
        }, 10)
      })
    },
    // 通过搜索关键字查面单
    async seachSheet(type) {
      const that = this
      if (type === 'start') {
        this.clearData()
      }
      this.dataType = 'query'
      const params = {
        keyword: this.objModel.keyword,
        current: this.pageIndex,
        pageSize: this.pageSize
      }
      const res = await queryRechargeElectronicAccountListApi(params)
      if (res.status) {
        let list = res.list && res.list.length ? res.list : []
        if (list && list.length) {
          list = list.map(element => {
            const platformLogo = this.getPlatformLogo(element.eleSheetType)
            element.shopAndSiteName = `${element.shopName || ''}-${element.siteName || ''}`
            return { ...element, platformLogo }
          })
          // console.log('----list1:', list)
          if (type === 'add') {
            that.sheetList = that.sheetList.concat(list)
          } else {
            this.sheetList = list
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
        if (res.statusCode === 116) {
          this.sheetItem = {
            mobilePhone: this.objModel.keyword
          }
          this.verifyType = 'mobile'
          this.$refs.mobilePopup.open()
        }
        showTip(res.message || '网络异常，请稍后重试', '', 2000)
      }
    },
    // 面单手机号验证成功
    sheetCheckSuccess() {
      if (this.verifyType === 'sheet') {
        this.checkSheetOther(this.sheetItem)
      } else if (this.verifyType === 'mobile') {
        this.seachSheet('start')
      }
    },
    // 模糊查询合作网点 - 触底加载
    searchSheetNext() {
      if (!this.notMore) {
        this.pageIndex += 1
        if (this.pageIndex <= this.pageTotal) {
          if (this.dataType === 'query') {
            this.seachSheet('add')
          } else if (this.dataType === 'user') {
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
    },
    titleClick(index) {
      if (this.currentIndex === index) return
      this.currentIndex = index
    },
    // 跳转充值记录
    toBuySheetHistory() {
      uni.navigateTo({
        url: this.$urls.CHARGERECORDS
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './buySheet.scss';
</style>
