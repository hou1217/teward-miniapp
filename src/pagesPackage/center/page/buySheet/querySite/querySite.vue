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
          @blur="seachSite('start')"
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
      <view v-if="!siteList.length" class="result-history">
        <view class="result-list">
          <view v-for="(item, index) in userSiteList" :key="index" class="result-item" @tap="checkSite(item)">{{
            item.siteName
          }}</view>
        </view>
      </view>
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
import { mapMutations } from 'vuex'
import { queryCurrentUserBindedSheet, querySitesByName } from '../../../../../utils/service'

export default {
  components: {},
  data() {
    return {
      oldScrollTop: 0,
      scrollTop: 0, // 滚动条位置
      pageTotal: 0, // 总页数
      pageIndex: 1, // 当前页码
      pageSize: 10, // 每页数据量
      siteName: '', // 关键字
      siteList: [],
      userSiteList: [], // 用户已绑定网点
      notMore: false // 没有更多数据
    }
  },
  onLoad() {
    this.getUserBindList()
  },
  onShow() {},
  methods: {
    ...mapMutations(['SET_SITE_CHECKED_ACCOUNT']),
    // 选中网点
    checkSite(item) {
      console.log(item, 'siteItem')
      this.SET_SITE_CHECKED_ACCOUNT(item)
      uni.navigateBack()
    },
    // 获取用户已绑定网点
    async getUserBindList() {
      const res = await queryCurrentUserBindedSheet({})
      if (res && res.result) {
        this.userSiteList = res.result
      }
    },
    // 模糊查询合作网点
    async seachSite(type) {
      if (!this.siteName) {
        return
      }
      if (type === 'start') {
        this.clearData()
      }
      const params = {
        siteName: this.siteName,
        pageIndex: this.pageIndex,
        pageSize: this.pageSize
      }
      const res = await querySitesByName(params)
      if (res && res.result && res.result.list) {
        if (type === 'add') {
          const that = this
          that.siteList = that.siteList.concat(res.result.list)
        } else {
          this.siteList = res.result.list
        }
        this.pageTotal = Math.ceil(res.result.total / this.pageSize)
        if (this.pageIndex === this.pageTotal - 1) {
          this.notMore = true
        }
      }
    },
    // 模糊查询合作网点 - 触底加载
    searchSiteNext() {
      if (!this.notMore) {
        this.pageIndex += 1
        if (this.pageIndex < this.pageTotal) {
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
      console.log(e)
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
