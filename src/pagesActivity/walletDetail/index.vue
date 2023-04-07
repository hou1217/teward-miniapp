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
              <view class="record-item-name">{{ item.flowTypeDesc }}</view>
              <view class="record-item-money"
                ><text v-if="!item.inexType">+ ¥</text><text v-if="item.inexType === 1">- ¥</text>{{ item.money }}</view
              >
            </view>
            <view class="record-item-code">
              <text>{{ item.time }}</text>
            </view>
          </view>
        </view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无明细"></zto-list-empty>
      </view>
    </mescroll-uni>
  </view>
</template>

<script>
import { walletDetailQueryApi } from '@/utils/service'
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
        page: { num: 0, size: 5 }, // 默认值
        noMoreSize: 3, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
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
      pageSize: 5,
      isBottom: 0
    }
  },
  onLoad(options) {},
  onShow() {
    setTimeout(() => {
      this.mescroll && this.mescroll.scrollTo(0)
      this.mescroll && this.mescroll.triggerDownScroll()
    }, 200)
  },
  methods: {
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
            if (item.latestRefundTime) {
              item.latestRefundTime = dayjs(item.latestRefundTime).format('YYYY-MM-DD HH:mm:ss')
            }
            // let money = item.money
            // if (!money) {
            //   money = 0
            // }
            // const numType = money < 0 ? -1 : money === 0 ? 0 : 1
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
@import './style.scss';
</style>
