<template>
  <view class="container">
    <view v-if="hasAuth">
      <view class="topBox">
        <view class="search-wrap" :class="{ isFocus: isFocus }">
          <view class="search-input-wrap">
            <view class="search">
              <image
                class="search-img"
                src="https://fscdn.zto.com/fs41/M02/8A/25/CgRReWQQQK6AS0KrAAAFsPKuo5s995.png"
                mode="aspectFit"
              />
            </view>
            <input
              v-model="search"
              class="search-input"
              :focus="isFocus"
              maxlength="500"
              confirm-type="search"
              placeholder="请输入姓名、手机号快速查找"
              :enableNative="false"
              placeholder-style="color: #B3B3B3;"
              @input="validateSearch"
              @confirm="handleSearch"
              @focus="focus"
            />
            <view v-if="search" class="cancel-wrap" @tap="clearWaybill">
              <image
                class="close-img"
                src="https://fscdn.zto.com/fs41/M0B/89/19/CgRRbWSbgd6ABgZDAAACtC9SMbY631.png"
                mode="aspectFit"
              />
            </view>
          </view>
          <view v-if="isFocus && search.length" class="focus-btn" @tap="handleSearch">
            <text>查询</text>
          </view>
          <view v-if="isFocus && !search.length" class="focus-btn" @tap="cancelSearch">
            <text>取消</text>
          </view>
        </view>
        <view class="top-tab">
          <view class="top-tab-col" :class="activeTopIndex === 1 ? 'active' : ''" @tap="selectTopTab(1)"
            >待处理 <view v-if="activeTopIndex === 1" class="border"></view
          ></view>
          <view class="top-tab-col" :class="activeTopIndex === 3 ? 'active' : ''" @tap="selectTopTab(3)"
            >已处理<view v-if="activeTopIndex === 3" class="border"></view
          ></view>
        </view>
        <tab-list
          :selectH="selectH"
          :activeTopIndex="activeTopIndex"
          :status="status"
          :stateName="stateName"
          :channelType="channelType"
          :channelName="channelName"
          :btnText="btnText"
          :type="dateType"
          :range="range"
          :activeIndex="activeIndex"
          @switchTab="switchTab"
          @selectStatus="selectStatus"
          @switchTypeByUser="switchTypeByUser"
          @hideDropdownList="hideDropdownList"
          @refreshFilterTime="refreshFilterTime"
          @reset="reset"
          @typesReset="typesReset"
          @typesSure="typesSure"
        ></tab-list>
      </view>
      <mescroll-uni
        ref="mescrollRef"
        :page="pageName"
        :up="upOptions"
        :down="downOptions"
        :top="topH"
        :safearea="true"
        :showEmpty="false"
        :bottom="isBottom"
        @init="initData"
        @up="upCallback"
        @down="downCallback"
        @emptyclick="emptyclick"
      >
        <view v-if="activeTopIndex === 1" class="tips">
          <div class="tips-info" @tap="showNotePop">
            <view class="tips-text"
              >注意事项：1. 运费抖音平台支付，杜绝线下收费。2.
              订单未核销超7天自动取消，核销+2天后可取消，揽收完结不可取消</view
            >
            <image
              class="tips-icon"
              src="https://fscdn.zto.com/fs8/M05/9E/48/CgRUnWZdiOOADhx-AAABQ4NgRAw596.png"
            ></image>
          </div>
        </view>
        <view v-if="Number(listData.length)" class="tab_list">
          <view class="items_card">
            <block v-for="(item, index) in listData" :key="index">
              <charge-item
                ref="orderItem"
                :index="activeTopIndex"
                :item="item"
                :itemIndex="index"
                :range="range"
                @print="openPrint"
              ></charge-item>
            </block>
          </view>
        </view>
        <view v-else class="tab_list">
          <zto-list-empty emptyText="暂无数据"></zto-list-empty>
        </view>
      </mescroll-uni>
      <view
        class="tui-dropdownlist-mask"
        :class="[selectH > 0 ? 'tui-mask-show' : '']"
        @tap.stop="hideDropdownList"
      ></view>
    </view>
    <view v-else class="no-auth">
      <image class="no-auth-image" src="https://fscdn.zto.com/fs8/M02/2D/E6/CgRUnWZqhBaARS9LAABKYJ9k8aI249.png"></image>
      <view class="no-auth-text">您当前尚不具备接收“到店寄”订单的资格</view>
      <view class="no-auth-btn" @tap="showGuidePop">获取接收资格</view>
    </view>
    <guide
      v-if="guidePopVisible"
      ref="guidePop"
      :has-shop="boundStoreList.length > 0"
      :has-site="deliverSiteList.length > 0"
      :has-sign-up="platformList.length > 0"
      @refresh="getCustomerInfo"
      @close="closeGuidePop"
    ></guide>
    <note v-if="notePopVisible" ref="notePop" @close="closeNotePop"></note>
    <!-- 授权弹窗 -->
    <zto-wx-auth
      :authVisible="authVisible"
      :canIUseGetUserProfile="canIUseGetUserProfile"
      @onCloseAuthPopup="onCloseAuthPopup"
      @getUserProfile="getUserProfile"
      @getUserInfo="getUserInfo"
    ></zto-wx-auth>
    <print-pop
      v-if="printPopVisible"
      ref="printPop"
      platform-id="SendToStoreApp"
      :btnList="btnList"
      :print-data="printData"
      :selectIncrement="selectIncrement"
      :isRepeat="isRepeat"
      :isBatchPrint="isBatchPrint"
      :isGetMail="isGetMail"
      :isSafeArea="true"
      @close="closePrintPop"
      @refresh="refreshEvent"
    ></print-pop>
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import chargeItem from './components/chargeItem/chargeItem'
import ztoWxAuth from '@/components/zto-wx-auth/zto-wx-auth'
import { queryListApi } from '@/api/storeShopOrder/index'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { filterEmoji, filterSpace } from '@/utils/regExps'
import tabList from './components/tabList/tabList.vue'
import { commonMixin } from '@/utils/mixins/commonMixin'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import Guide from './components/guide/index.vue'
import Note from '@/my/goShopSendList/components/note/index.vue'
import { listBoundStoreApi } from '@/api/shopVersion'
import PrintPop from '@/components/print-pop/print-pop.vue'

export default {
  components: {
    PrintPop,
    PrivacyPop,
    tabList,
    MescrollUni,
    chargeItem,
    ztoWxAuth,
    Guide,
    Note
  },
  mixins: [commonMixin],
  props: {},
  data() {
    return {
      printPopVisible: false,
      btnList: [
        {
          name: '立即打印',
          event: 'print',
          active: true
        }
      ],
      selectIncrement: null,
      printData: [],
      isGetMail: false,
      isRepeat: false,
      isBatchPrint: false,
      notePopVisible: false,
      guidePopVisible: false,
      hasAuth: false,
      activeTopIndex: 1,
      pageName: 'goShopSendList',
      isFocus: false,
      search: '',
      activeIndex: -1,
      selectH: 0,
      btnText: '近31天',
      dateType: 'last_month',
      stateName: '订单状态',
      status: null,
      channelType: [],
      channelName: '订单来源',
      range: [
        dayjs(new Date())
          .add(-30, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ],
      pageNum: 1,
      pageSize: 5,
      listData: [],
      //  上拉加载配置
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 6 }, // 默认值
        noMoreSize: 2, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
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
      isBottom: 10,
      platform: '',
      isLogin: false,
      currentItem: null,
      isLoading: false,
      total: 0,
      isFistLoading: true,
      topH: 260,
      boundStoreList: [],
      deliverSiteList: [],
      platformList: []
    }
  },
  computed: {},
  watch: {},
  onShareAppMessage() {
    const title = '中通快递到店寄列表'
    const path = '/my/goShopSendList/index'
    const imageUrl = 'https://fscdn.zto.com/fs41/M0B/35/50/CgRReWZUXVqANHLDAA7TK63UKUg875.png'
    // title = info.title
    // path = info.path
    // imageUrl = info.imageUrl
    return {
      title,
      path,
      imageUrl
    }
  },
  onLoad(options) {},
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (this.isLogin && this.isFistLoading) {
      // uni.showLoading({
      //   title: '加载中...',
      //   mask: true
      // })
      await this.getCustomerInfo()
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 200)
      // } else if (this.isLogin && !this.isFistLoading) {
      //   this.mescroll && this.mescroll.scrollTo(0)
      this.pageNum = 1
      this.getList()
    }
  },
  onUnload() {},
  methods: {
    openPrint(e) {
      this.printData = e.data
      this.isGetMail = e.isGetMail
      this.isBatchPrint = e.isBatchPrint
      this.isRepeat = e.isRepeat
      this.printPopVisible = true
    },
    // 刷新列表
    refreshEvent() {
      this.handleSearch()
    },
    closePrintPop() {
      this.printPopVisible = false
    },
    closeNotePop() {
      this.notePopVisible = false
    },
    showNotePop() {
      this.notePopVisible = true
    },
    getCustomerInfo() {
      console.log('getCustomerInfo===')
      listBoundStoreApi({}).then(res => {
        if (res.status) {
          const storeList = res.result.boundStoreList || []
          this.boundStoreList = storeList.filter(item => item.storeBrandCode === '1022')
          console.log('this.boundStoreList=======', this.boundStoreList)
          this.deliverSiteList = res.result.deliverSiteList || []
          this.platformList = res.result.platformList || []
          // this.hasAuth = true
          this.hasAuth =
            this.boundStoreList.length > 0 && this.deliverSiteList.length > 0 && this.platformList.length > 0
        } else {
          uni.showToast({
            title: res.message,
            mask: true,
            icon: 'none'
          })
        }
      })
    },
    closeGuidePop() {
      this.guidePopVisible = false
    },
    showGuidePop() {
      this.guidePopVisible = true
    },
    selectTopTab(index) {
      this.$nextTick(() => {
        if (index === 1) {
          this.topH = 260
        } else {
          this.topH = 260
        }
      })
      this.activeTopIndex = index
      this.activeIndex = -1
      this.selectH = 0
      this.btnText = '近31天'
      this.dateType = 'last_month'
      this.stateName = '订单状态'
      this.status = null
      this.channelType = []
      this.channelName = '订单来源'
      this.range = [
        dayjs(new Date())
          .add(-30, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ]
      this.pageNum = 1
      this.pageSize = 5
      this.handleSearch()
    },
    // 初始方法
    initData(mescroll) {
      this.mescroll = mescroll
    },
    // 上拉加载回调
    upCallback(page) {
      this.pageNum = page.num
      this.pageSize = page.size
      this.getList()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    getList() {
      if (!this.hasAuth) return
      this.isFistLoading = false
      let rangeTime = JSON.parse(JSON.stringify(this.range))
      if (Array.isArray(rangeTime) && rangeTime.length === 1) {
        const date = rangeTime[0]
        rangeTime.push(date)
      } else if (Array.isArray(rangeTime) && rangeTime.length !== 2) {
        const temp = dayjs(new Date()).format('YYYY-MM-DD')
        rangeTime = [temp, temp]
      }
      rangeTime = [dayjs(rangeTime[0]).format('YYYY-MM-DD 00:00:00'), dayjs(rangeTime[1]).format('YYYY-MM-DD 23:59:59')]
      console.log('rangeTime========', rangeTime)
      queryListApi({
        current: this.pageNum,
        pageSize: this.pageSize,
        startDate: rangeTime[0],
        endDate: rangeTime[1],
        nameAndMobile: this.search,
        orderStatus: this.status,
        printStatus: this.activeTopIndex,
        partnerIdList: this.channelType
      })
        .then(res => {
          if (res.status) {
            this.total = res.total
            setTimeout(() => {
              if (this.pageNum === 1) {
                this.listData = res.list || []
              } else {
                this.listData = this.listData.concat(res.list)
              }
              this.mescroll.endByPage(this.listData.length, Math.ceil(this.total / this.pageSize))
            }, 500)
          } else {
            setTimeout(() => {
              this.mescroll.endByPage(this.listData.length, Math.ceil(this.total / this.pageSize))
            }, 500)
            uni.showToast({
              title: res.message,
              mask: true,
              icon: 'none'
            })
          }
        })
        .catch(err => {
          uni.hideLoading()
          this.mescroll.endByPage(this.listData.length, Math.ceil(this.total / this.pageSize))
        })
    },
    // 无数据时 展现 邀请下单按钮 点击 跳转邀请下单
    emptyclick() {
      // uni.navigateTo({
      //   url: this.$urls.HOME_INDEX
      // })
    },
    validateSearch(e) {
      this.$nextTick(() => {
        // 表情空格过滤
        this.search = filterEmoji(filterSpace(e.target.value))
      })
    },
    focus() {
      this.hideDropdownList()
      this.isFocus = true
    },
    // 清空搜索运单条件
    clearWaybill() {
      this.$nextTick(() => {
        this.search = ''
        this.handleSearch()
      })
    },
    // 取消搜索
    cancelSearch() {
      this.isFocus = false
      this.search = ''
      if (this.search) {
        this.handleSearch()
      }
    },
    // 刷新搜索条件
    handleSearch() {
      this.mescroll.scrollTo(0)
      this.mescroll.triggerDownScroll()
    },
    // 切换tab类型
    switchTab(e) {
      this.activeIndex = e
      if (e === 0) {
        if (this.dateType === 'custom') {
          this.selectH = 477 * 2
        } else {
          this.selectH = 44 * 2
        }
      } else if (e === 1) {
        this.selectH = 114 * 5
      } else if (e === 2) {
        this.selectH = 112 * 3 + 116
      }
      console.log('this.selectH========', this.selectH)
    },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      this.selectH = 0
      this.activeIndex = -1
    },
    // 选择状态
    // selectStatus(e) {
    //   this.$nextTick(() => {
    //     this.stateName = e.stateName
    //     this.status = e.status
    //     this.selectH = e.selectH
    //     this.handleSearch()
    //   })
    // },
    // 选择状态
    selectStatus(e) {
      this.$nextTick(() => {
        console.log(e)
        this.stateName = e.statusName
        this.status = e.channel
        this.selectH = e.selectH
        this.handleSearch()
      })
    },
    // 切换时间类型
    switchTypeByUser(type) {
      const obj = this.typeFilter(type, this.range, this.selectH)

      this.$nextTick(() => {
        this.selectH = obj.selectH
        this.range = JSON.parse(JSON.stringify(obj.date))
        this.btnText = obj.text
        this.dateType = type
        if (this.dateType !== 'custom') {
          this.handleSearch()
        }
      })
    },
    // 自定义-确定
    refreshFilterTime(val) {
      if (!val) return
      const obj = this.typeFilter(val.type, val.e, val.selectH)
      // console.log('----obj:', obj)
      this.$nextTick(() => {
        this.selectH = 0
        this.btnText = obj.text
        this.range = JSON.parse(JSON.stringify(obj.date))
        this.dateType = val.type
        this.handleSearch()
      })
    },
    typeFilter(type, range, h) {
      const format = 'YYYY-MM-DD'
      const today = new Date()
      let text
      let date = JSON.parse(JSON.stringify(range))
      let selectH = h
      switch (type) {
        case 'today':
          {
            selectH = 0
            text = '今天'
            const temp = dayjs(today).format(format)
            date = [temp, temp]
          }
          break
        case 'last_week':
          selectH = 0
          text = '近7天'
          date = [
            dayjs(new Date())
              .add(-6, 'day')
              .format(format),
            dayjs(new Date())
              .add(-1)
              .format(format)
          ]
          break
        case 'last_month':
          selectH = 0
          text = '近31天'
          date = [
            dayjs(new Date())
              .add(-30, 'day')
              .format(format),
            dayjs(today).format(format)
          ]
          break
        case 'custom':
          selectH = 477 * 2
          if (date[0] && date[1]) {
            const start = date[0].split('-')
            const end = date[1].split('-')
            text = `${start[1]}.${start[2]}-${end[1]}.${end[2]}`
          } else if (date[0] && !date[1]) {
            const start = date[0].split('-')
            text = `${start[1]}.${start[2]}-${start[1]}.${start[2]}`
          } else {
            text = '自定义'
          }
          break
        default:
          {
            selectH = 0
            text = '今天'
            const temp = dayjs(today).format(format)
            date = [temp, temp]
          }
          break
      }
      return { text, date, selectH }
    },
    // 自定义-重置
    reset() {
      this.selectH = 0
      this.btnText = '近七天'
      this.dateType = 'last_week'
      this.range = [
        dayjs(new Date())
          .add(-6, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ]
      this.handleSearch()
    },
    typesReset(e) {
      this.$nextTick(() => {
        if (this.activeIndex === 2) {
          this.channelName = e.selectStr
          this.channelType = []
        }
        this.selectH = 0
        this.handleSearch()
      })
    },
    typesSure(e) {
      this.$nextTick(() => {
        console.log(e)
        console.log(this.activeIndex)
        if (this.activeIndex === 2) {
          this.channelName = e.selectStr
          this.channelType = e.list
        }
        this.selectH = 0
        console.log(this.channelName)
        console.log(this.channelType)
        this.handleSearch()
      })
    },
    showModal(err) {
      const msg = err.message || '网络异常，请稍后重试'
      uni.showModal({
        title: `${this.cancelText(this.currentItem)}工单创建失败`,
        content: msg,
        showCancel: false,
        confirmText: '我知道了',
        confirmColor: '#006aff',
        success: res => {}
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
