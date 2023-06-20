<template>
  <view class="query">
    <view class="query-header">
      <view class="query-box">
        <view class="query-icon"></view>
        <input
          v-model="siteName"
          type="text"
          class="query-input"
          placeholder="请输入合作网点"
          @input="changeSiteName"
          @confirm="handleSearch"
        />
      </view>
    </view>
    <scroll-view
      :scroll-y="true"
      :scroll-top="scrollTop"
      class="query-result"
      @scrolltolower="searchSiteNext"
      @scroll="scroll"
    >
      <view v-if="Number(siteList.length)" class="result-list">
        <view v-for="(item, index) in siteList" :key="index" class="result-item" @tap="checkSite(item)">{{
          item.siteName
        }}</view>
        <view v-if="notMore" class="not-more">搜索查询更多网点</view>
      </view>
      <view v-else class="result-list">
        <zto-list-empty :bgColor="'#f3f3f3'" emptyText="暂未查询到数据"></zto-list-empty>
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
import { mapState, mapMutations } from 'vuex'
import { querySitesByName, querySiteRechargedScene, electronicAccountAuth, getPayPrice } from '../../../utils/service'
import { debounce } from '../../../utils/util'
import mobileVerification from '../components/mobileVerification'
import hintDialog from '../components/hintDialog'
import priceHint from '../mixins/priceHint.js'
import { filterSpace } from '@/utils/regExps'

export default {
  components: { mobileVerification, hintDialog },
  mixins: [priceHint],
  data() {
    return {
      oldScrollTop: 0,
      scrollTop: 0, // 滚动条位置
      pageTotal: 0, // 总页数
      pageIndex: 1, // 当前页码
      pageSize: 50, // 每页数据量
      siteName: '', // 关键字
      siteList: [],
      notMore: false, // 没有更多数据
      timeoutId: null,
      eleNo: '',
      sheetItem: {}, // 需要验证的面单信息
      checkSheetSwitch: true // 面单选择防抖开关
    }
  },
  computed: {
    ...mapState({
      siteCheckedAccount: state => state.buySheet.siteCheckedAccount, // 选中的合作网点
      sheetCheckedAccount: state => state.buySheet.sheetCheckedAccount // 选中的电子面单
    })
  },
  onLoad(options) {
    this.eleNo = options && options.eleNo ? options.eleNo : ''
    this.querySelectNoSite()
  },
  onShow() {},
  beforeDestroy() {
    clearTimeout(this.timeoutId)
  },
  methods: {
    ...mapMutations(['SET_SITE_CHECKED_ACCOUNT', 'SET_SHEET_CHECKED_ACCOUNT', 'SET_PAY_PRICE_SITE']),
    // 选中网点
    checkSite: debounce(async function(item) {
      if (this.checkSheetSwitch) {
        this.checkSheetSwitch = false
        const sheetCheckedAccount = this.sheetCheckedAccount
        if (sheetCheckedAccount.eleNo) {
          const params = {
            mobile: item.mobilePhone || '',
            siteCode: item.siteCode,
            sheetAccount: sheetCheckedAccount.eleNo
          }
          uni.showLoading()
          // 电子面单权限认证
          const res = await electronicAccountAuth(params)
          if (!res.status) {
            uni.hideLoading()
            if (item.mobilePhone) {
              this.sheetItem = item
              this.sheetItem.mobilePhone = item.mobilePhone
              this.sheetItem.eleNo = sheetCheckedAccount.eleNo
              this.$refs.mobilePopup.open()
            } else {
              uni.showModal({
                title:
                  '为保障您的信息安全，此处需要进行短信验证，请联系网点在【客户管理系统-客户面单管理】中补充联系人方式，以便验证',
                confirmColor: '#0659EE',
                confirmText: '我知道了',
                showCancel: false,
                success(res) {
                  if (res.confirm) {
                    console.log('点击了知道了')
                  }
                }
              })
            }
            this.checkSheetSwitch = true
          } else if (res.status && item.siteCode) {
            // 触发获取报价
            this.getPrice(item)
          } else {
            uni.hideLoading()
            const pages = getCurrentPages()
            const prevPage = pages[pages.length - 2]
            this.SET_SITE_CHECKED_ACCOUNT(item)
            this.SET_SHEET_CHECKED_ACCOUNT({})
            this.SET_PAY_PRICE_SITE({})
            prevPage.$vm.clearNumAndPrice()
            this.checkSheetSwitch = true
            uni.navigateBack()
          }
        } else {
          uni.hideLoading()
          const pages = getCurrentPages()
          const prevPage = pages[pages.length - 2]
          this.SET_SITE_CHECKED_ACCOUNT(item)
          this.SET_SHEET_CHECKED_ACCOUNT({})
          this.SET_PAY_PRICE_SITE({})
          prevPage.$vm.clearNumAndPrice()
          this.checkSheetSwitch = true
          uni.navigateBack()
        }
      }
    }, 200),
    // 获取报价
    async getPrice(item) {
      const params = {
        electronicAccount: this.sheetCheckedAccount.eleNo,
        siteCode: item.siteCode
      }
      const res = await getPayPrice(params)
      if (res.status) {
        if (res && res.result && res.result.unitPrice) {
          this.SET_SITE_CHECKED_ACCOUNT(item)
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
        const sheetCheckedAccount = this.sheetCheckedAccount
        const siteObj = {
          ...item,
          ...sheetCheckedAccount
        }
        // console.log('----siteObj:', siteObj)
        this.openDialog(res.statusCode, siteObj)
        uni.hideLoading()
        this.checkSheetSwitch = true
      }
    },
    // 面单手机号验证成功
    sheetCheckSuccess() {
      this.checkSheet(this.sheetItem)
    },
    changeSiteName(e) {
      const value = e.target.value
      this.handlerValue(value)
    },
    handlerValue(value) {
      const that = this
      this.$nextTick(() => {
        // 表情空格过滤
        that.siteName = filterSpace(value)
        clearTimeout(that.timeoutId)
        that.timeoutId = setTimeout(() => {
          if (that.siteName && that.siteName.length > 0) {
            that.seachSite('start')
          } else {
            that.siteList = []
            that.clearData()
            that.querySelectNoSite()
          }
        }, 10)
      })
    },
    handleSearch() {
      this.handlerValue(this.siteName)
    },
    // 模糊查询合作网点
    async querySelectNoSite() {
      const params = {
        sheetAccount: this.eleNo,
        pageIndex: 1,
        pageSize: 50
      }
      const res = await querySiteRechargedScene(params)
      if (res) {
        if (res.status && res.list) {
          this.siteList = res.list
          this.notMore = true
        } else {
          this.siteList = []
          this.pageTotal = 0
          this.notMore = true
        }
      }
    },
    // 模糊查询合作网点
    async seachSite(type) {
      if (type === 'start') {
        this.clearData()
      }
      const params = {
        siteName: this.siteName,
        sheetAccount: this.eleNo,
        pageIndex: this.pageIndex,
        pageSize: this.pageSize
      }
      const res = await querySitesByName(params)
      if (res) {
        if (res.status && res.list) {
          if (type === 'add') {
            const that = this
            that.siteList = that.siteList.concat(res.list)
          } else {
            this.siteList = res.list
          }
          this.pageTotal = Math.ceil(res.total / this.pageSize)
          if (this.pageIndex === this.pageTotal) {
            this.notMore = true
          }
        } else {
          if (type === 'add') {
            const that = this
            that.siteList = that.siteList.concat([])
          } else {
            this.siteList = []
          }
          this.pageTotal = 0
          this.notMore = true
        }
      }
    },
    // 模糊查询合作网点 - 触底加载
    searchSiteNext() {
      if (!this.notMore) {
        this.pageIndex += 1
        if (this.pageIndex <= this.pageTotal) {
          this.seachSite('add')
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
@import './query.scss';
</style>
