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
                               @clearData="clearData"
                               @goOrder="goOrder"></invite-order-item>
          </block>
        </view>
      </view>
      <view class="tab_list"
            v-else>
        <list-empty emptyText="暂无邀请记录"></list-empty>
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
// import { selectOrderList } from '@/utils/service';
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
      let content = this.listData.myInviteList
      if (this.pageNum === 1) {
        content = []
      }
      const items = [{
        createTime: '2022-12-05 15:49:59',
        senderCity: '长沙市',
        senderName: '张三三似懂非懂短发短发短发',
        receiverCity: '上海市',
        receiverName: '张思锐说到底是的复古风格让他',
        invitePerson: '张希哈收到大大方方的复古风格复古风格',
        type: 'unDeliver'
      }, {
        createTime: '2022-12-05 15:49:59',
        senderCity: '长沙市1',
        senderName: '张三三',
        receiverCity: '上海市',
        receiverName: '张思锐',
        invitePerson: '张希哈',
        type: 'unDeliver'
      }, {
        createTime: '2022-12-05 15:49:59',
        senderCity: '长沙市2',
        senderName: '张三三',
        receiverCity: '上海市',
        receiverName: '张思锐',
        invitePerson: '张希哈',
        type: 'unDeliver'
      }, {
        createTime: '2022-12-05 15:49:59',
        senderCity: '长沙市3',
        senderName: '张三三',
        receiverCity: '上海市',
        receiverName: '张思锐',
        invitePerson: '张希哈',
        type: 'unDeliver'
      }, {
        createTime: '2022-12-05 15:49:59',
        senderCity: '长沙市4',
        senderName: '张三三',
        receiverCity: '上海市',
        receiverName: '张思锐',
        invitePerson: '张希哈',
        type: 'unDeliver'
      }]
      setTimeout(() => {
        const myInviteList = content.concat(items)
        this.listData = {
          ...this.listData,
          myInviteList
        }
        // console.log('---myInviteList:', this.listData.myInviteList)
        this.totalCount = 100
        this.totalPage = 20
        if (this.currentIndex === 0) {
          this.mescroll.endByPage(items.length, 20)
          this.isLoading = false
        }
      }, 500)

      // api
      //   .listMySendOrder({
      //     data: { pageIndex: this.pageNum, pageSize: this.pageSize }
      //   })
      //   .then(res => {
      // let content = this.listData.myInviteList
      // if (this.pageNum === 1) {
      //   content = []
      // }
      // let items = res.items
      // items = items.map(item => {
      //   if (item.createDate) {
      //     item.createDate = dayjs(item.createDate).format(
      //       'YYYY/MM/DD HH:mm'
      //     )
      //   }
      //   if (item.updateDate) {
      //     item.updateDate = dayjs(item.updateDate).format(
      //       'YYYY/MM/DD HH:mm'
      //     )
      //   }
      //   let statusStr = ''
      //   switch (item.status) {
      //     case 0:
      //       break
      //     case 10:
      //       statusStr = '待下单'
      //       break
      //     case 20:
      //       statusStr = '已下单'
      //       break
      //     case 40:
      //       statusStr = '已删除'
      //       break
      //   }
      //   const receiveMobile = item.receivePhone ? desTel(item.receivePhone) : ''
      //   const receiveConnectName = item.receiveName ? desHideName(item.receiveName) : ''
      //   return { ...item, receiveMobile, receiveConnectName, statusStr }
      // })
      // setTimeout(() => {
      // this.listData.myInviteList = content.concat(items)
      // this.totalCount = res.totalCount
      // this.totalPage = res.totalPage
      // if (this.currentIndex === 0) {
      //   this.mescroll.endByPage(res.items.length, res.totalPage)
      //   this.isLoading = false
      // }
      // }, 500)
      // eslint-disable-next-line handle-callback-err
      // }).catch(err => {
      //   this.isLoading = false
      //   this.mescroll.endByPage(0, 0)
      // })
    },
    // 已发货接口
    listMyReceiveOrder() {
      let content = this.listData.listInviteMy
      if (this.pageNum === 1) {
        content = []
      }
      const items = [{
        createTime: '2022-12-05 15:49:59',
        senderCity: '长沙市',
        senderName: '张三三',
        billCode: '1234444555',
        receiverCity: '上海市',
        receiverName: '张思锐',
        invitePerson: '张希哈',
        type: 'deliver'
      }, {
        createTime: '2022-12-05 15:49:59',
        senderCity: '长沙市1',
        senderName: '张三三',
        billCode: '1234444555',
        receiverCity: '上海市',
        receiverName: '张思锐',
        invitePerson: '张希哈',
        type: 'deliver'
      }, {
        createTime: '2022-12-05 15:49:59',
        senderCity: '长沙市2',
        senderName: '张三三',
        receiverCity: '上海市',
        billCode: '1234444555',
        receiverName: '张思锐',
        invitePerson: '张希哈',
        type: 'deliver'
      }, {
        createTime: '2022-12-05 15:49:59',
        senderCity: '长沙市3',
        senderName: '张三三',
        receiverCity: '上海市',
        billCode: '1234444555',
        receiverName: '张思锐',
        invitePerson: '张希哈',
        type: 'deliver'
      }, {
        createTime: '2022-12-05 15:49:59',
        senderCity: '长沙市4',
        senderName: '张三三',
        receiverCity: '上海市',
        billCode: '1234444555',
        receiverName: '张思锐',
        invitePerson: '张希哈',
        type: 'deliver'
      }]
      setTimeout(() => {
        const listInviteMy = content.concat(items)
        this.listData = {
          ...this.listData,
          listInviteMy
        }
        // console.log('---listInviteMy:', this.listData.listInviteMy)
        // console.log('---currentIndex:', this.currentIndex)
        this.totalPage = 20
        if (this.currentIndex === 1) {
          this.mescroll.endByPage(items.length, 20)
          this.isLoading = false
        }
      }, 500)


      // api
      //   .listMyReceiveOrder({
      //     data: { pageIndex: this.pageNum, pageSize: this.pageSize }
      //   })
      //   .then(res => {
      // let content = this.listData.listInviteMy
      // if (this.pageNum === 1) {
      //   content = []
      // }
      // let items = res.items
      // items = items.map(item => {
      //   if (item.createDate) {
      //     item.createDate = dayjs(item.createDate).format(
      //       'YYYY/MM/DD HH:mm:ss'
      //     )
      //   }
      //   if (item.updateDate) {
      //     item.updateDate = dayjs(item.updateDate).format(
      //       'YYYY/MM/DD HH:mm:ss'
      //     )
      //   }
      //   let statusStr = ''
      //   switch (item.status) {
      //     case 0:
      //       break
      //     case 10:
      //       statusStr = '待下单'
      //       break
      //     case 20:
      //       statusStr = '已下单'
      //       break
      //     case 40:
      //       statusStr = '已删除'
      //       break
      //   }
      //   const sendMobile = item.sendPhone
      //   const sendConnectName = item.sendName

      //   const pathUrl = `${this.$urls.SEND_INVITE_TOME}?inviteId=${item.inviteId}&sendName=${item.sendName}&storeId=${item.storeId}`
      //   return { ...item, sendMobile, sendConnectName, pathUrl, statusStr }
      // })
      // setTimeout(() => {
      // this.listData.listInviteMy = content.concat(items)
      // this.receiveTotalCount = res.totalCount
      // if (this.currentIndex === 1) {
      //   this.mescroll.endByPage(res.items.length, res.totalPage)
      //   this.isLoading = false
      // }
      // }, 500)
      // eslint-disable-next-line handle-callback-err
      // }).catch(err => {
      //   this.isLoading = false
      //   this.mescroll.endByPage(0, 0)
      // })
    },
    // clearData(item) {
    //   if (!item.storeId) {
    //     return
    //   }
    //   this.deleteItem = item
    //   this.$refs.deleteItemOut.open()
    // },
    // concel() {
    //   this.deleteItem = {}
    //   this.$refs.deleteItemOut.close()
    // },
    // async confirm() {
    //   const storeId = this.deleteItem.storeId
    //   const storeStatus = await this.removeStore(storeId)
    //   if (storeStatus) {
    //     this.handleDelete(storeId)
    //   }
    // },
    // removeStore(storeId) {
    //   this.$showLoading({
    //     title: '加载中',
    //     mask: true
    //   })
    //   return new Promise((resolve) => {
    //     api.removeStoreOrder({ data: { storeId } }).then(res => {
    //       this.$hideLoading()
    //       showTip('删除成功')
    //       resolve(true)
    //     }).catch(() => {
    //       this.$hideLoading()
    //       showTip('删除失败')
    //       resolve(false)
    //     })
    //   })
    // },
    // handleDelete(storeId) {
    //   const myInviteList = this.listData.myInviteList
    //   const index = myInviteList.findIndex((item) => item.storeId === storeId)
    //   if (index !== -1) {
    //     myInviteList.splice(index, 1)
    //     this.totalCount = this.totalCount - 1
    //   }
    //   // 当前列表数量 < 每页加载数量 && 列表总页数 > 1,下拉刷新,加载列表,避免删完一页刷新出第二页
    //   if (myInviteList.length < this.pageSize && this.totalPage > 1) {
    //     this.mescroll.triggerDownScroll()
    //   }
    // },
    // goOrder(item) {
    //   this.placeTheOrder(item)
    // },
    // 去下单
    // placeTheOrder(item) {
    //   Object.assign(this, {
    //     newReceiver: {
    //       contactName: item.receiveName,
    //       phoneNumber: item.receivePhone,
    //       mobile: item.receivePhone,
    //       phone: item.receivePhone,
    //       province: item.receiveProvince,
    //       city: item.receiveCity,
    //       district: item.receiveDistrict,
    //       address: item.receiveAddress,
    //       objectInfo: getInitialObjectInfo()
    //     },
    //     newSender: {
    //       contactName: item.sendName,
    //       phoneNumber: item.sendPhone,
    //       province: item.sendProvince,
    //       city: item.sendCity,
    //       district: item.sendDistrict,
    //       address: item.sendAddress,
    //       mobile: item.sendPhone,
    //       phone: item.sendPhone
    //     }
    //   })

    //   const sAObj = {
    //     sender: this.newSender,
    //     receiver: [this.newReceiver]
    //   }

    //   this.SET_SAOBJ(sAObj)
    //   this.SET_INVITE_STPREID(item.storeId)
    //   uni.navigateTo({
    //     url: this.$urls.SEND_APPOINT
    //   })
    // },
    // 无数据时 展现 邀请下单按钮 点击 跳转邀请下单
    emptyclick() {
      // uni.navigateTo({
      //   url: this.$urls.SEND_INVITE
      // })
    }
    // addBlackList() {
    //   this.$report2('in_re_inv_btn')
    //   uni.navigateTo({
    //     url: this.$urls.SEND_INVITE
    //   })
    // }
  }
}
</script>

<style lang="scss" scoped>
@import "./style.scss";
</style>
