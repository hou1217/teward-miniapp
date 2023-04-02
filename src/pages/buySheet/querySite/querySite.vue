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
          @input="changeSiteName('input')"
          @change="changeSiteName"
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
      <view class="result-list">
        <view v-for="(item, index) in siteList" :key="index" class="result-item" @tap="checkSite(item)">{{
          item.siteName
        }}</view>
        <view v-if="notMore" class="not-more">没有更多数据了</view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import { querySitesByName } from '../../../utils/service'
import { debounce } from '../../../utils/util'

export default {
  components: {},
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
      timeoutId: null
    }
  },
  computed: {
    ...mapState({
      siteCheckedAccount: state => state.buySheet.siteCheckedAccount // 选中的合作网点
    })
  },
  onLoad() {
    this.seachSite()
  },
  onShow() {},
  methods: {
    ...mapMutations(['SET_SITE_CHECKED_ACCOUNT', 'SET_SHEET_CHECKED_ACCOUNT', 'SET_PAY_PRICE_SITE']),
    // 选中网点
    checkSite: debounce(function(item) {
      if (item.siteCode !== this.siteCheckedAccount.siteCode) {
        const pages = getCurrentPages()
        const prevPage = pages[pages.length - 2]
        this.SET_SITE_CHECKED_ACCOUNT(item)
        this.SET_SHEET_CHECKED_ACCOUNT({})
        this.SET_PAY_PRICE_SITE({})
        prevPage.$vm.clearNumAndPrice()
        uni.navigateBack()
      } else {
        uni.navigateBack()
      }
    }, 200),
    changeSiteName: debounce(function(type) {
      if (type === 'input') {
        if (this.siteName.length > 1) {
          clearTimeout(this.timeoutId)
          this.timeoutId = setTimeout(() => {
            this.seachSite('start')
          }, 0)
        }
      } else {
        clearTimeout(this.timeoutId)
        this.timeoutId = setTimeout(() => {
          this.seachSite('start')
        }, 0)
      }
    }, 300),
    // 模糊查询合作网点
    async seachSite(type) {
      if (type === 'start') {
        this.clearData()
      }
      const params = {
        siteName: this.siteName,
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
