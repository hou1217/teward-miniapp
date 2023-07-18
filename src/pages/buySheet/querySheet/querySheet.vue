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
          @input="seachSheetChange"
          @confirm="handleSearch"
        />
      </view>
    </view>
    <scroll-view
      :scroll-y="true"
      :scroll-top="scrollTop"
      class="query-result"
      @scroll="scroll"
      @scrolltolower="searchSheetNext"
    >
      <view v-if="Number(sheetList.length)" class="result-list">
        <view v-for="(item, index) in sheetList" :key="index" class="result-item" @tap="checkSheet(item)">{{
          `${item.shopName || ''}-${item.desc || ''}-${item.eleNo || ''}`
        }}</view>
        <view v-if="notMore" class="not-more">{{
          sheetList.length ? '搜索要充值的店铺/面单账号' : '暂无匹配的面单账号'
        }}</view>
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
import { PAY_TYPE } from '@/constants/constants'
import { debounce } from '@/utils/util'
import mobileVerification from '../components/mobileVerification'
import hintDialog from '../components/hintDialog'
import priceHint from '../mixins/priceHint.js'
import { filterSpace } from '@/utils/regExps'
import {
  querySheetByAccountOrShopName,
  querySiteRechargedScene,
  electronicAccountAuth,
  getPayPrice,
  querySheetRechargeScene
} from '@/utils/service'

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
      checkSheetSwitch: true, // 面单选择防抖开关
      timeId: null
    }
  },
  computed: {
    ...mapState({
      siteCheckedAccount: state => state.buySheet.siteCheckedAccount, // 选中的合作网点
      sheetCheckedAccount: state => state.buySheet.sheetCheckedAccount // 选中的合作网点
    })
  },
  onLoad(options) {
    this.siteCode = options.siteCode || ''
    this.getUserBindList()
  },
  beforeDestroy() {
    clearTimeout(this.timeId)
  },
  methods: {
    ...mapMutations(['SET_SITE_CHECKED_ACCOUNT', 'SET_SHEET_CHECKED_ACCOUNT', 'SET_PAY_PRICE_SITE']),
    checkSheet: debounce(async function(item) {
      const that = this
      // console.log('----checkSheet-item:', item)
      if (that.checkSheetSwitch) {
        that.checkSheetSwitch = false
        if (that.siteCheckedAccount.siteCode) {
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
            if (item.mobilePhone) {
              that.sheetItem = item
              that.$refs.mobilePopup.open()
              that.checkSheetSwitch = true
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
                    that.checkSheetSwitch = true
                  }
                }
              })
            }
          } else if (res.status && item.siteCode && item.eleNo) {
            // 触发获取报价
            that.getPrice(item)
          } else {
            that.setEleNo(item)
          }
        } else {
          const siteObj = await that.querySiteCount(item)
          // console.log('----siteObj:', siteObj)
          if (siteObj) {
            that.SET_SITE_CHECKED_ACCOUNT(siteObj)
            setTimeout(() => {
              that.checkSheetSwitch = true
              that.checkSheet(item)
            }, 20)
          } else {
            that.setEleNo(item)
          }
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
          const pages = getCurrentPages()
          const prevPage = pages[pages.length - 2]
          prevPage.$vm.clearNumAndPrice()
          this.checkSheetSwitch = true
          uni.navigateBack()
        }
        this.checkSheetSwitch = true
        uni.hideLoading()
      } else {
        // 处理错误code弹窗（方法在mixins:priceHint）
        this.openDialog(res.statusCode, sheet)
        uni.hideLoading()
        this.checkSheetSwitch = true
      }
    },
    querySiteCount(item) {
      return new Promise((resolve, reject) => {
        const params = {
          sheetAccount: item.eleNo,
          pageIndex: 1,
          pageSize: 2
        }
        querySiteRechargedScene(params)
          .then(res => {
            if (res && res.status && res.list && Array.isArray(res.list) && res.list.length === 1) {
              resolve(JSON.parse(JSON.stringify(res.list[0])))
            }
            resolve(false)
          })
          .catch(err => {
            resolve(false)
          })
      })
    },
    setEleNo(item) {
      uni.hideLoading()
      const pages = getCurrentPages()
      const prevPage = pages[pages.length - 2]
      this.SET_SITE_CHECKED_ACCOUNT({})
      this.SET_SHEET_CHECKED_ACCOUNT(item)
      this.SET_PAY_PRICE_SITE({})
      prevPage.$vm.clearNumAndPrice()
      this.checkSheetSwitch = true
      uni.navigateBack()
    },
    // 获取用户已绑定电子面单
    async getUserBindList() {
      const params = {
        siteCode: this.siteCode,
        pageIndex: 1,
        pageSize: 50
      }
      const res = await querySheetRechargeScene(params)
      if (res.status) {
        if (res.list && res.list.length) {
          this.sheetList = res.list
          this.notMore = true
        } else {
          this.sheetList = []
          this.pageTotal = 0
          this.notMore = true
        }
      }
    },
    seachSheetChange(e) {
      // console.log('-----handlerValue:', e)
      const value = e.target.value
      this.handlerValue(value)
    },
    handlerValue(value) {
      const that = this
      let isEmpty = false
      if (value && (value[0] === ' ' || value[value.length - 1] === ' ')) {
        isEmpty = true
      }
      this.$nextTick(() => {
        // 表情空格过滤
        this.keyword = filterSpace(value)
        clearTimeout(that.timeId)
        if (isEmpty) {
          return
        }
        that.timeId = setTimeout(() => {
          if (that.keyword && that.keyword.length > 0) {
            that.seachSheet('start')
          } else {
            that.sheetList = []
            that.clearData()
            that.getUserBindList()
          }
        }, 10)
      })
    },
    handleSearch() {
      this.handlerValue(this.keyword)
    },
    // 通过网点查面单
    async seachSheet(type) {
      // if (!this.keyword || !this.siteCode) {
      //   return
      // }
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
            this.seachSheet('add')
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
