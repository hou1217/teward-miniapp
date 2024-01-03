<template>
  <view class="query">
    <search-tabs
      ref="searchTabs"
      v-model="objModel"
      @toBuySheetHistory="toBuySheetHistory"
      @focusInput="focusInput"
      @input="changeModel"
    ></search-tabs>

    <mescroll-uni
      ref="mescrollRef"
      :page="pageName"
      :up="upOptions"
      :down="downOptions"
      :top="220"
      :safearea="false"
      :showEmpty="false"
      :bottom="isBottom"
      @init="initData"
      @up="upCallback"
      @down="downCallback"
      @emptyclick="emptyclick"
    >
      <zto-year-activity-banner
        :pro="pageName"
        :isVisible="isActivityWitch"
        @closed="closedBanner"
        @goLottery="goLottery"
      ></zto-year-activity-banner>
      <sheet-list
        ref="sheetList"
        :dataType="dataType"
        :sheetList="sheetList"
        :firstLoad="firstLoad"
        :notMore="notMore"
        @checkSheetOther="checkSheetOther"
      ></sheet-list>
    </mescroll-uni>
    <view v-if="firstLoad === false && dataType === 'user' && Number(sheetList.length) === 0" class="result-empty">
      <guide-con-other ref="guideConOther"></guide-con-other>
    </view>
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
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { PAY_TYPE } from '@/constants/constants'
import { showTip } from '@/utils/util'
import mobileVerification from './components/mobileVerification'
import hintDialog from './components/hintDialog'
import searchTabs from './components/searchTabs'
import sheetList from './components/sheetList'
import loginHint from './components/loginHint'
import guideConOther from './components/guideConOther'
import priceHint from '@/utils/mixins/priceHint.js'
import { filterSpace } from '@/utils/regExps'
import { getPayPrice } from '@/utils/service'
import { yearActivitySwitch } from '@/utils/mixins/yearActivitySwitch'
import { queryRechargeElectronicAccountListApi } from '@/api/sheetRecharge/index'

export default {
  components: { searchTabs, MescrollUni, mobileVerification, hintDialog, sheetList, loginHint, guideConOther },
  mixins: [priceHint, yearActivitySwitch],
  data() {
    return {
      pageName: 'buySheet',
      dataType: 'user', // 数据源：用户绑定的面单 or 关键字搜索的面单
      objModel: {
        isFocus: false,
        keyword: '', // 输入的关键字
        currentIndex: 0 // tab 存在值
      },
      sheetList: [],
      sheetItem: {}, // 需要验证的面单信息
      oldScrollTop: 0,
      scrollTop: 0, // 滚动条位置
      pageTotal: 0, // 总页数
      pageIndex: 1, // 当前页码
      pageSize: 12, // 每页数据量
      notMore: false, // 没有更多数据
      firstLoad: true, // 页面首次加载（首次加载不展示 - 没有更多数据）
      checkSheetSwitch: true, // 面单选择防抖开关
      timeId: null,
      verifyType: 'sheet',
      loginStauts: true, // 是否登录
      isFirstLoad: true,

      //  上拉加载配置
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '', // 没有更多数据的提示文本
        page: { num: 0, size: 12 }, // 默认值
        noMoreSize: 8, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
        // 列表第一页无任何数据时,显示的空布局
        bgColor: '#fff',
        toTop: {
          // 回到顶部按钮,需配置src才显示
          bottom: 200, // 到底部的距离
          safearea: false
        },
        empty: {
          use: false // 是否启用
        }
      },
      downOptions: {
        auto: false,
        bgColor: '#fff'
      },
      isBottom: 0,
      isActivityWitch: true
    }
  },
  computed: {
    ...mapState({
      sheetCheckedAccount: state => state.buySheet.sheetCheckedAccount // 选中的合作网点
    })
  },
  onLoad(options) {
    console.log('options0:', options)
    this.options = options
    // clearTimeout(this.timeId)
    // this.timeId = setTimeout(() => {
    //   const objModel = {
    //     ...this.objModel,
    //     isFocus: true
    //   }
    //   this.objModel = JSON.parse(JSON.stringify(objModel))
    // }, 1000)
  },
  async onShow() {
    const loginRes = await this.$handleUserLogin(false)
    if (loginRes && this.isFirstLoad) {
      await this.getActivityBase()
      uni.showLoading()
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 200)
    }
    this.loginStauts = loginRes
    this.isFirstLoad = false
  },
  beforeDestroy() {
    clearTimeout(this.timeId)
  },
  methods: {
    ...mapMutations(['SET_SITE_CHECKED_ACCOUNT', 'SET_SHEET_CHECKED_ACCOUNT', 'SET_PAY_PRICE_SITE']),
    // 初始方法
    initData(mescroll) {
      this.mescroll = mescroll
    },
    // 上拉加载回调
    upCallback(page) {
      // console.log('-----page-num:', page.num)
      this.pageIndex = page.num
      this.pageSize = page.size
      this.getUserBindList()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    checkSheetOther(item) {
      const that = this
      console.log('----sheet-1:', item)
      if (!that.checkSheetSwitch) {
        return
      }
      that.checkSheetSwitch = false
      // 触发获取报价
      that.getPrice(item)
    },

    // 获取报价
    async getPrice(sheet) {
      console.log('----sheet0:', sheet)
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
            url: `${this.$urls.CREATEORDER}?from=${this.pageName}`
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
    focusInput(data) {
      this.updateModel(data)
    },
    updateModel(data) {
      const objModel = {
        ...this.objModel,
        ...data
      }
      this.$nextTick(() => {
        this.objModel = JSON.parse(JSON.stringify(objModel))
      })
    },
    changeModel(data) {
      this.updateModel(data)
      if (!this.loginStauts) return
      if (this.objModel.currentIndex === 0) {
        this.handlerValue(this.objModel.keyword)
      }
    },
    // 获取用户最近充值过的、已绑定电子面单
    async getUserBindList() {
      const that = this

      if (this.pageIndex === 1) {
        // uni.showLoading()
        that.firstLoad = true
        this.notMore = false
      }
      const params = {
        keyword: this.objModel.keyword || '',
        current: this.pageIndex,
        pageSize: this.pageSize
      }

      const res = await queryRechargeElectronicAccountListApi(params)

      if (res.status) {
        let list = res.list && res.list.length ? res.list : []
        let content = this.sheetList
        if (this.pageIndex === 1) {
          content = []
        }
        list = list.map(element => {
          const platformLogo = that.getPlatformLogo(element.eleSheetType)
          element.shopAndSiteName = `${element.shopName || ''}-${element.siteName || ''}`
          return { ...element, platformLogo }
        })
        const totalPage = Math.ceil(res.total / that.pageSize)
        setTimeout(() => {
          uni.hideLoading()
          that.firstLoad = false
          if (totalPage <= this.pageIndex) {
            that.notMore = true
          }
          that.sheetList = content.concat(list)
          this.mescroll.endByPage(this.pageSize, totalPage)
        }, 200)
      } else {
        uni.hideLoading()
        that.firstLoad = false
        this.mescroll.endByPage(0, 0)
        if (res.statusCode === 116) {
          this.sheetItem = {
            mobilePhone: this.objModel.keyword
          }
          this.verifyType = 'mobile'
          const objModel = {
            ...this.objModel,
            isFocus: false
          }
          uni.hideKeyboard()
          this.$nextTick(() => {
            this.objModel = JSON.parse(JSON.stringify(objModel))
            this.$refs.mobilePopup.open()
          })
          return
        }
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

        if (isEmpty) {
          return
        }

        clearTimeout(that.timeId)
        that.timeId = setTimeout(() => {
          that.switchQuery()
        }, 0)
      })
    },
    switchQuery() {
      const that = this
      that.pageIndex = 1
      that.sheetList = []
      if (that.objModel.keyword && that.objModel.keyword.length > 0) {
        that.dataType = 'query'
      } else {
        that.dataType = 'user'
      }
      this.mescroll.resetUpScroll()
    },

    // 面单手机号验证成功
    sheetCheckSuccess() {
      if (this.verifyType === 'sheet') {
        this.checkSheetOther(this.sheetItem)
      } else if (this.verifyType === 'mobile') {
        this.switchQuery()
      }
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
    },
    closedBanner() {
      this.$nextTick(() => {
        this.isActivityWitch = !this.isActivityWitch
      })
    },
    goLottery() {
      if (!this.loginStauts) return
      uni.navigateTo({
        url: `${this.$urls.YEARACTIVITY}?source=2`
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './buySheet.scss';
</style>
<style lang="scss"></style>
