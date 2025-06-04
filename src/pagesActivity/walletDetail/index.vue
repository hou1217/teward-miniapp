<template>
  <view class="ticket-container">
    <Header
      ref="header"
      :walletObj="walletObj"
      :redunfunding="redunfunding"
      :inDiscountBillActivity="inDiscountBillActivity"
      @handleSearch="onSearch"
      @hanldeTab="hanldeTab"
    />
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
      <view v-if="Number(listData.length)" class="tab_list" :class="{ tabhightPadding: redunfunding > 0 }">
        <!-- 内容布局 -->
        <view class="items_card">
          <view v-for="(item, index) in listData" :key="index" class="record-item">
            <view class="record-item-top">
              <view class="record-item-name">
                <view class="record-item-name-header">
                  <view class="flex-c titles"
                    ><text
                      >{{ item.flowTypeDesc
                      }}{{
                        item.flowType != 5 && item.flowType != 11 && !!item.note ? '(' + item.note + ')' : ''
                      }}</text
                    >
                    <text v-if="(item.flowType === 5 || item.flowType === 11) && item.systemNote" class="pickUp fail"
                      >提现失败</text
                    >
                    <image
                      v-if="item.flowType === 6 && item.isShowDetail"
                      class="more-detail-icon"
                      src="https://fscdn.zto.com/fs41/M05/45/18/CgRReWZpBpmAByNyAAABQ4NgRAw900.png"
                      @tap="lookDetail(item)"
                    ></image
                  ></view>
                  <view class="moneywraper" :class="item.inexTypeFlag === '+' && 'add'">
                    <text>{{ item.inexTypeFlag }} </text>
                    <text>{{ item.changeMoney }}</text>
                  </view>
                </view>

                <!-- <view v-if="item.note" class="note">{{ item.note }}</view> -->
                <view class="record-item-code">
                  <view class="recordwraoer">
                    <text>{{ item.totalMoney || '-' }}</text>
                    <text>{{ item.latestRefundTime }}</text>
                  </view>
                  <view>{{ item.statusDesc || '' }}</view>
                </view>
                <view v-if="(item.flowType === 5 || item.flowType === 11) && item.systemNote" class="failReason">{{
                  item.systemNote
                }}</view>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view v-else class="tab_list" :class="{ tabhightPadding: redunfunding > 0 }">
        <zto-list-empty emptyText="暂无明细"></zto-list-empty>
      </view>
    </mescroll-uni>
  </view>
</template>

<script>
import { mapGetters } from 'vuex'
import dayjs from 'dayjs'
import { walletDetailQueryApi, walletRegisterQueryApi, queryTotalMoneyByUserApi } from '@/api/buySheet/buySheet'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { showTip } from '@/utils/util.js'
import { getPropertiesFromApollo } from '@/api/userInfo'
import Header from './component/header.vue'

export default {
  components: {
    MescrollUni,
    Header
  },
  data() {
    return {
      range: [
        dayjs(new Date())
          .add(-6, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ],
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
      isFistLoading: true,
      walletObj: {},
      curTab: 'totalAndFreeze',
      redunfunding: 0, // 当前正在返款的数量
      kcNotShowDetailList: []
    }
  },
  computed: {
    ...mapGetters(['inDiscountBillActivity'])
  },
  onLoad(options) {
    this.queryTotalMoneyByUser()
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (res && this.isFistLoading) {
      try {
        await this.getKcNotShowDetailList()
        this.nextStep()
      } catch (error) {
        this.nextStep()
      }
    }
  },
  methods: {
    nextStep() {
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
        this.isFistLoading = false
        this.walletRegisterQuery()
      }, 200)
    },
    // 获取1+1推广判断标示
    getKcNotShowDetailList() {
      return new Promise((resolve, reject) => {
        getPropertiesFromApollo({
          apolloKey: 'xcxgateway.kcNotShowDetailList'
        })
          .then(data => {
            if (data.status && data.result && data.result.length > 0) {
              const kcNotShowDetailList = data.result.split(',') || []
              this.kcNotShowDetailList = kcNotShowDetailList.filter(el => !!el) || []
              resolve(this.kcNotShowDetailList)
              return
            }
            this.kcNotShowDetailList = []
            reject(data)
          })
          .catch(error => {
            this.kcNotShowDetailList = []
            reject(error)
          })
      })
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
    onSearch() {
      this.pageNum = 1
      this.pageSize = 10
      this.listMyReceiveOrder()
    },
    hanldeTab(data) {
      this.curTab = data
    },
    listMyReceiveOrder() {
      uni.showLoading({
        title: '加载中',
        mask: true
      })
      const getParams = this.$refs.header.getParams
      const params = {
        ...getParams,
        pageNum: this.pageNum,
        pageSize: this.pageSize
      }
      walletDetailQueryApi(params)
        .then(res => {
          if (!res.status) {
            showTip(res.message || '网络错误，请刷新重试', '', 2000)
            uni.hideLoading()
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
            if (this.curTab === 'freeze') {
              item.totalMoney = `冻结余额：￥${item.afterFreezeMoney}`
              item.changeMoney = item.freezeMoney
            } else {
              item.totalMoney = `总余额：￥${item.afterTotalAndFreezeMoney}`
              item.changeMoney = item.money
            }

            if (item.flowType === 6) {
              item.note = item.note || ''
              item.isShowDetail = !this.kcNotShowDetailList.some(subs => item.note.indexOf(subs) !== -1)
            }

            return { ...item }
          })

          setTimeout(() => {
            uni.hideLoading()
            this.listData = content.concat(list)
            this.mescroll.endByPage(res && res.list && Array.isArray(res.list) ? res.list.length : 0, res.total)
          }, 500)
        })
        .catch(err => {
          this.mescroll.endByPage(0, 0)
          uni.hideLoading()
        })
    },
    setTitle(item) {
      let billCodeEntry = ''
      if (item.billCode && item.billCode.includes('_')) {
        const billArray = item.billCode.split('_')
        billCodeEntry = `${billArray[0]}_${billArray[1].slice(0, 3)}***${billArray[1].slice(-5, -1)}`
      } else {
        billCodeEntry = `${item.billCode.slice(0, 3)}***${item.billCode.slice(-5, -1)}`
      }
      return `${item.flowTypeDesc}(交易单号${billCodeEntry})`
    },
    // switchBtn(item) { },
    // 无数据时 展现 点击 跳转返回
    emptyclick() {
      uni.navigateBack({
        delta: 1
      })
    },
    // 钱包余额查询
    walletRegisterQuery() {
      walletRegisterQueryApi({})
        .then(res => {
          if (res && res.status) {
            const result = res.result && Array.isArray(res.result) ? res.result : []
            if (result.length === 0) {
              result.push({
                totalMoney: 0,
                walletNo: null
              })
            }
            const walletObj = result[0]
            if (!walletObj.totalMoney) {
              walletObj.totalMoney = 0
            }
            this.walletObj = walletObj
          } else {
            this.walletObj = {}
            showTip(res.message || '网络异常，请稍后重试', '', 2000)
          }
        })
        .catch(err => {
          this.walletObj = {}
        })
    },
    // 当前返款的数量查询
    queryTotalMoneyByUser() {
      queryTotalMoneyByUserApi({}).then(res => {
        if (res.status && res.result) {
          this.redunfunding = res.result?.refundingOrderCount
        } else {
          this.redunfunding = 0
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
