<template>
  <view class="ticket-container">
    <mescroll-uni
      ref="mescrollRef"
      :page="pageName"
      :up="upOptions"
      :down="downOptions"
      :top="0"
      :safearea="true"
      :showEmpty="false"
      :bottom="isBottom"
      @init="initData"
      @up="upCallback"
      @down="downCallback"
      @emptyclick="emptyclick"
    >
      <view v-if="Number(listData.length)" class="tab_list">
        <!-- 内容布局 -->
        <view class="items_card">
          <view v-for="(item, index) in listData" :key="index" class="record-item">
            <view class="record-item-top">
              <view class="record-item-name">
                <view class="record-item-name-header">
                  <view class="flex-c">{{ item.flowTypeDesc }} </view>
                </view>
                <view class="adresswrap">
                  寄件地址：上海市青浦区华新镇华南路555号B栋
                </view>
                <view class="labelwrap">
                  <text>4kg</text>
                  <text>水果</text>
                  <text>保价（￥200）</text>
                </view>
                <view class="btnwrap">
                  <label class="radio"
                    ><radio color="#0659EE" style="transform:scale(0.75);" value="r1" checked="true" />默认模版</label
                  >
                  <view class="btnlist">
                    <view class="btns">
                      <text @click="onMore(item)">更多</text>
                      <view v-if="item.showMore" class="morebtns">
                        <view class="sanjiao"></view>
                        <view class="ebtn" @click="onEdit(item)">编辑</view>
                        <view class="ebtn" @click="onDelete(item)">删除</view>
                      </view>
                    </view>
                    <view class="btns">分享</view>
                    <view class="btns">打印</view>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </mescroll-uni>
    <view class="btnwraps">
      <view class="btntext" @click="onSubmit">添加模版</view>
    </view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import { walletDetailQueryApi } from '@/api/buySheet/buySheet'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { showTip } from '@/utils/util.js'

export default {
  components: {
    MescrollUni
  },
  data() {
    return {
      name: 'walletDetail',
      pageName: 'walletDetail',
      //  上拉加载配置
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 10 }, // 默认值
        noMoreSize: 9, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
        // 列表第一页无任何数据时,显示的空布局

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
        auto: false
      },
      // 我邀请的  邀请我的
      listData: [],
      pageNum: 1,
      pageSize: 10,
      isBottom: 0,
      isLogin: false,
      isFistLoading: true
    }
  },
  onLoad(options) {},
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (res && this.isFistLoading) {
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
        this.isFistLoading = false
      }, 200)
    }
  },
  methods: {
    onMore(item) {
      this.$set(item, 'showMore', true)
    },
    onDelete(item) {
      console.log(item)
      this.$set(item, 'showMore', false)
    },
    onEdit(item) {
      console.log(item)
      this.$set(item, 'showMore', false)
    },
    lookDetail(item) {
      console.log('item====', item)
      uni.navigateTo({
        url: `/my/bigCustomerSubsidyDetail/bigCustomerSubsidyDetail?payOrderNo=${item.orderId}`
      })
    },
    // 初始方法
    initData(mescroll) {
      this.mescroll = mescroll
    },
    // 上拉加载回调
    upCallback(page) {
      this.pageNum = page.num
      this.pageSize = page.size
      this.listMyReceiveOrder()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    // 刷新搜索条件
    handleSearch() {
      this.mescroll.scrollTo(0)
      this.mescroll.triggerDownScroll()
    },
    //
    listMyReceiveOrder() {
      const params = {
        pageNum: this.pageNum,
        pageSize: this.pageSize
      }
      walletDetailQueryApi(params)
        .then(res => {
          if (!res.status) {
            showTip(res.message || '网络错误，请刷新重试', '', 2000)
            return
          }
          let content = this.listData
          if (this.pageNum === 1) {
            content = []
          }

          let list = res.list && Array.isArray(res.list) ? res.list : []
          list = list.map(item => {
            item.isOpen = false
            if (item.latestRefundTime) {
              item.latestRefundTime = dayjs(item.latestRefundTime).format('YYYY-MM-DD HH:mm:ss')
            }
            return { ...item }
          })

          setTimeout(() => {
            this.listData = content.concat(list)
            this.mescroll.endByPage(res && res.list && Array.isArray(res.list) ? res.list.length : 0, res.total)
          }, 500)
        })
        .catch(err => {
          this.mescroll.endByPage(0, 0)
        })
    },
    // switchBtn(item) { },
    // 无数据时 展现 点击 跳转返回
    emptyclick() {
      uni.navigateBack({
        delta: 1
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './modelManage.scss';
</style>
<style lang="scss">
.ticket-container {
  .mescroll-uni {
    padding-bottom: 150rpx !important;
  }
}
</style>
