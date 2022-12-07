<template>
  <view class="ticket-container">
    <!-- Tab布局 -->
    <view class="title">
      <view :class="0 == currentIndex ? 'title-sel-selected' : 'title-sel'"
            @tap.stop="titleClick(0)">
        <text>待发货</text>
        <view class="line-style"
              v-if="currentIndex == 0"></view>
      </view>
      <view :class="1 == currentIndex ? 'title-sel-selected' : 'title-sel'"
            @tap.stop="titleClick(1)">
        <text>已发货</text>
        <view class="line-style"
              v-if="currentIndex == 1"></view>
      </view>
    </view>
    <mescroll-uni ref="mescrollRef"
                  :page="pageName"
                  :up="upOptions"
                  :down="downOptions"
                  :top="88"
                  :safearea="true"
                  :showEmpty="false"
                  :bottom="isBottom"
                  @init="initData"
                  @up="upCallback"
                  @down="downCallback"
                  @emptyclick="emptyclick">
      <view class="tab_list"
            v-if="currentIndex === 0 ? Number(listData.myInviteList.length) : Number(listData.listInviteMy.length)">
        <!-- 内容布局 -->
        <view class="items_card">
          <block v-for="(item, index) in currentIndex === 0 ? listData.myInviteList : listData.listInviteMy"
                 :key="index">
            <invite-order-item ref="inviteOrderItem"
                               :index="currentIndex"
                               :item="item"
                               @orderDetail="orderDetail"></invite-order-item>
          </block>
        </view>
      </view>
      <view class="tab_list"
            v-else>
        <zto-list-empty emptyText="暂无记录"></zto-list-empty>
      </view>
    </mescroll-uni>
    <!-- <view class="page-empty-loading"
          v-if="isLoading">
      <zto-empty-image imgSrc="https://fscdn.zto.com/fs21/M02/40/E4/CgRRhGIcNj6APe6FAAMM2J3DqlE429.gif"
                       text="加载中"
                       notFixed=true>
      </zto-empty-image>
    </view> -->
  </view>
</template>

<script>
import dayjs from 'dayjs'
import inviteOrderItem from './components/inviteOrderItem/inviteOrderItem'
import { debounce } from '@/utils/util'
import { bbkOrderList, sendCodeOrderList } from '@/utils/service';
export default {
  components: {
    inviteOrderItem
  },
  data() {
    return {
      pageName: 'myOrderList',
      totalCount: 0, // 我邀请的总数
      currentIndex: 0, // tab 存在值
      receiveTotalCount: 0, // 邀请我的总数
      //  上拉加载配置
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 仅展示近一年数据 -', // 没有更多数据的提示文本
        page: { num: 0, size: 5 }, // 默认值
        noMoreSize: 3, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
        // 列表第一页无任何数据时,显示的空布局

        toTop: {
          // 回到顶部按钮,需配置src才显示
          bottom: 200, // 到底部的距离
          safearea: false
        },
        empty: {
          use: false, // 是否启用
        }
      },
      downOptions: {
        auto: false
      },
      // isBottom: 130,
      isBottom: 0,
      // 我邀请的  邀请我的
      listData: {
        myInviteList: [],
        listInviteMy: []
      },
      pageNum: 1,
      pageSize: 5,
      firstInitialData: {
        0: {
          firstLoading: true,
          firstData: true
        },
        1: {
          firstLoading: true,
          firstData: true
        }
      },
      options: null,
      deleteItemList: [{
        text: '取消',
        event: 'concel'
      },
      {
        text: '确认',
        event: 'confirm',
        active: true
      }],
      // 暂存需要删除的对象
      deleteItem: {},
      isLoading: true
    }
  },
  onLoad(options) {
    this.options = options
    if (options && Object.keys(options).indexOf('tabIndex') > -1) {
      this.currentIndex = Number(options.tabIndex)
    }
    uni.hideShareMenu()
  },
  async onShow() {
    this.titleClick(this.currentIndex)
  },
  computed: {
  },
  onShareAppMessage(e) { },
  methods: {
    // 初始方法
    initData(mescroll) {
      this.mescroll = mescroll
    },
    // 上拉加载回调
    upCallback(page) {
      this.pageNum = page.num
      this.pageSize = page.size
      this.getInterFace()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    /** 用户点击tab时调用
     * @param {Number} cIndex  tab 区别值
     */
    titleClick(cIndex) {
      if (this.firstInitialData[cIndex].firstLoading) {
        this.isLoading = true
      }
      this.firstInitialData[cIndex].firstLoading = false
      this.handleClick(cIndex)
    },
    // eslint-disable-next-line space-before-function-paren
    handleClick: debounce(function (cIndex) {
      this.$nextTick(() => {
        this.mescroll.scrollTo(0)
        this.currentIndex = cIndex
        this.mescroll.triggerDownScroll()
        // 这一块这么写原因是  首次进入页面的时候 在onshow里 我们调用  titleClick 方法
        // 首次我们是需要调用 俩个接口的 来渲染 tab 上的数值
        // 所以这里 这么写防止 进入邀请我的 调用两次同样接口
        if (this.firstInitialData[cIndex].firstData) {
          setTimeout(() => {
            if (cIndex === 0) {
              this.listMyReceiveOrder()
            } else if (cIndex === 1) {
              this.listMySendOrderInterFace()
            }
          }, 200)
          this.firstInitialData[cIndex].firstData = false
        }
      })
    }, 100),
    /**
     *  邀请接口
     */
    getInterFace() {
      if (this.currentIndex === 0) {
        this.listMySendOrderInterFace()
      } else {
        this.listMyReceiveOrder()
      }
    },
    // 待发货的接口
    listMySendOrderInterFace() {
      const params = { pageNumber: this.pageNum, pageSize: this.pageSize, sendFlag: false }
      if (this.options.from === 'invite') {
        bbkOrderList(params)
          .then(res => {
            this.inviteList(res, 'unDeliver')
          }).catch(err => {
            this.isLoading = false
            this.mescroll.endByPage(0, 0)
          })
      } else if (this.options.from === 'setcode') {
        sendCodeOrderList(params)
          .then(res => {
            this.inviteList(res, 'unDeliver')
          }).catch(err => {
            this.isLoading = false
            this.mescroll.endByPage(0, 0)
          })
      }
    },
    // 已发货接口
    listMyReceiveOrder() {
      const params = { pageNumber: this.pageNum, pageSize: this.pageSize, sendFlag: true }
      if (this.options.from === 'invite') {
        bbkOrderList(params)
          .then(res => {
            this.inviteList(res, 'deliver')
          }).catch(err => {
            this.isLoading = false
            this.mescroll.endByPage(0, 0)
          })
      } else if (this.options.from === 'setcode') {
        sendCodeOrderList(params)
          .then(res => {
            this.inviteList(res, 'deliver')
          }).catch(err => {
            this.isLoading = false
            this.mescroll.endByPage(0, 0)
          })
      }
    },
    inviteList(res, type) {
      let content = this.listData.myInviteList
      if (this.pageNum === 1) {
        content = []
      }
      let inviteOrders = res.inviteOrders && Array.isArray(res.inviteOrders) ? res.inviteOrders : []
      inviteOrders = inviteOrders.map(item => {
        if (item.orderDate) {
          item.createTime = dayjs(item.orderDate).format(
            'MM-DD HH:mm:ss'
          )
        }
        // let status = ''
        // switch (item.status) {
        //   case 0:
        //     break
        //   case 10:
        //     status = '待下单'
        //     break
        //   case 20:
        //     status = '已下单'
        //     break
        //   case 40:
        //     status = '已删除'
        //     break
        // }
        const senderCity = item.sendCity
        const senderName = item.sendMan
        const receiverCity = item.recCity
        const receiverName = item.recMan
        const invitePerson = item.buyerNickName
        const wChatPhoto = item.wChatPhoto
        return { ...item, senderCity, senderName, receiverCity, receiverName, invitePerson, wChatPhoto, type }
      })
      setTimeout(() => {
        this.listData.myInviteList = content.concat(inviteOrders)
        this.totalCount = res.totalCount
        this.totalPage = res.totalPage
        if (this.currentIndex === 0) {
          this.mescroll.endByPage(inviteOrders.length, res.totalPage)
          this.isLoading = false
        }
      }, 500)
    },
    // 无数据时 展现 邀请下单按钮 点击 跳转邀请下单
    emptyclick() {

    },
    orderDetail(item) {
      uni.navigateTo({
        url: `${this.$urls.INVITE_ORDER_DEATIL}?from=${options.from ? options.from : ''}&&orderCode=${item.tid ? item.tid : ''}&billCode=${item.billCode ? item.billCode : ''}`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import "./style.scss";
</style>
