<template>
  <view class="container">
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
            placeholder="请输入运单号(多个单号用“;”间隔)"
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
          <view class="flexCenter" @tap="onCodeScan">
            <image
              mode="widthFix"
              class="scanImage"
              src="https://fscdn.zto.com/fs21/M02/C6/24/CgRRhWOIFOuAVYJNAAAGwGbWk44107.png"
            ></image>
          </view>
        </view>
        <view v-if="isFocus && search.length" class="focus-btn" @tap="handleSearch">
          <text>查询</text>
        </view>
        <view v-if="isFocus && !search.length" class="focus-btn" @tap="cancelSearch">
          <text>取消</text>
        </view>
      </view>

      <tab-list
        ref="tabListRef"
        :selectH="selectH"
        :status="status"
        :stateName="stateName"
        :afterSalesTypeName="afterSalesTypeName"
        :afterSalesStatus="afterSalesStatus"
        :channelType="channelType"
        :channelName="channelName"
        :btnText="btnText"
        :type="dateType"
        :afterSalesTypes="afterSalesTypes"
        :range="range"
        :activeIndex="activeIndex"
        @switchTab="switchTab"
        @selectChannel="selectChannel"
        @switchTypeByUser="switchTypeByUser"
        @hideDropdownList="hideDropdownList"
        @refreshFilterTime="refreshFilterTime"
        @reset="reset"
        @typesReset="typesReset"
        @typesSure="typesSure"
      ></tab-list>
    </view>
    <zto-year-activity-banner
      :pro="pageName"
      :isVisible="isActivityWitch"
      :mfaGrayV3="mfaGrayV3"
      @closed="closedBanner"
      @goLottery="goLottery"
    ></zto-year-activity-banner>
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
      <view v-if="Number(listData.length)" class="tab_list">
        <view class="total">共{{ total }}条</view>
        <view class="items_card">
          <block v-for="(item, index) in listData" :key="index">
            <charge-item
              ref="orderItem"
              :item="item"
              :itemIndex="index"
              :range="range"
              :orderType="orderType"
              @onWeightPicClick="onWeightPicClick"
              @onCancelClick="onCancelClick"
              @skanDetail="skanDetail"
              @changeTipsStatus="changeTipsStatus"
            ></charge-item>
          </block>
        </view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </mescroll-uni>
    <footerAfterSalesAdd
      ref="footerAfterSalesAdd"
      @addAfterSales="addAfterSales"
      @addFastRefund="addFastRefund"
    ></footerAfterSalesAdd>
    <view
      class="tui-dropdownlist-mask"
      :class="[selectH > 0 ? 'tui-mask-show' : '']"
      @tap.stop="hideDropdownList"
    ></view>

    <!-- 授权弹窗 -->
    <zto-wx-auth
      :authVisible="authVisible"
      :canIUseGetUserProfile="canIUseGetUserProfile"
      @onCloseAuthPopup="onCloseAuthPopup"
      @getUserProfile="getUserProfile"
      @getUserInfo="getUserInfo"
    ></zto-wx-auth>
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import { getPlatform } from '@/utils/compatible'
import { AFTERSALESTYPES, AFTERSALESSTATUS } from '@/constants/constants'
import chargeItem from './components/chargeItem/chargeItem'
import ztoWxAuth from '@/components/zto-wx-auth/zto-wx-auth'
import {
  gainWorkOrderListApi,
  getMerchantEnumMapApi,
  createWorkOrderApi,
  queryGoodsWeightPicApi,
  validateClaimsPermissionApi,
  saveWxRoomKDGJUserRelationApi
} from '@/utils/afterSaleApi'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { filterEmoji, filterSpace } from '@/utils/regExps'
import { showTip, isNumber } from '@/utils/util'
import tabList from './components/tabList/tabList.vue'
import footerAfterSalesAdd from './components/footerAfterSalesAdd/index.vue'
import { commonMixin } from '@/utils/mixins/commonMixin'
import { yearActivitySwitch } from '@/utils/mixins/yearActivitySwitch'
import { afterSalesCommon } from '@/my/mixins/afterSalesCommon'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

const formatsd = 'YYYY-MM-DD'
export default {
  components: {
    PrivacyPop,
    tabList,
    MescrollUni,
    footerAfterSalesAdd,
    chargeItem,
    ztoWxAuth
  },
  mixins: [commonMixin, afterSalesCommon, yearActivitySwitch],
  props: {},
  data() {
    return {
      pageName: 'afterSalesList',
      isFocus: false,
      search: '',
      activeIndex: -1,
      selectH: 0,
      btnText: '近7天',
      dateType: 'last_week',
      stateName: '售后状态',
      afterSalesTypeName: '售后类型',
      status: null,
      afterSalesStatus: [...AFTERSALESSTATUS],
      afterSalesTypes: [...AFTERSALESTYPES],
      channelType: 3,
      channelName: '我发起',
      range: [
        dayjs(new Date())
          .add(-6, 'day')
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
        noMoreSize: 5, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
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
      isBottom: 200,
      platform: '',
      isLogin: false,
      currentItem: null,
      isLoading: false,
      total: 0,
      isFistLoading: true,
      topH: 180,
      groupId: '',
      options: {},
      timeId: null,
      clockTime: 0,
      isCircleQueryWeightScreenshot: false,
      orderType: [],
      scene: ''
    }
  },
  computed: {
    mine() {
      return this.channelType === 3
    }
  },
  watch: {},
  onShareAppMessage() {
    const title = '中通快递售后列表'
    const path = '/my/afterSalesList/index'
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
  onLoad(options) {
    console.log('----afterSalesList-options', options)
    console.log('AFTERSALESTYPES=====', AFTERSALESTYPES)
    uni.showLoading({
      title: '加载中...',
      mask: true
    })
    this.initHandleOptions(options)
  },
  async onShow() {
    console.log('uiuiiuuiiuiiui')
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (this.isLogin && this.isFistLoading) {
      await this.getActivityBase()
      if (this.mfaGrayV3 && this.isActivityWitch) {
        this.topH = 270
      } else {
        this.topH = 180
      }

      // await this.initDictData()
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
        this.isFistLoading = false
      }, 300)
      // } else if (this.isLogin && !this.isFistLoading) {
      //   this.mescroll && this.mescroll.scrollTo(0)
      this.pageNum = 1
      this.getList()
    } else {
      uni.hideLoading()
    }
  },
  onUnload() {},
  methods: {
    initHandleOptions(options) {
      if (options.groupId) {
        this.handleSaveWxRoomKDGJUserRelation(options)
      }
      if (options.search) {
        this.search = options.search
      }
      if (options.from === 'afterSales') {
        getApp().globalData.zcatTrack('微信群聊--售后列表--我发起的')
      }
      if (options.from === 'workList') {
        if (options.groupId) {
          getApp().globalData.zcatTrack('微信群聊--工单列表--我发起的')
        } else {
          getApp().globalData.zcatTrack('微信群聊--工单列表--查看本群工单详情--全部')
        }
      }
      if (options.type) {
        if (options.type === 'finish') {
          getApp().globalData.zcatTrack('微信群聊--完结工单--我发起的')
          const afterSalesStatus = JSON.parse(JSON.stringify(this.afterSalesStatus))
          afterSalesStatus.forEach(item => {
            if (['third_finished'].includes(item.enumKey)) {
              this.$set(item, 'selected', true)
              this.stateName = item.name
            } else {
              this.$set(item, 'selected', false)
            }
          })
          this.afterSalesStatus = afterSalesStatus
          // const status = this.afterSalesStatus.filter(item => item.enumKey === 'third_finished')
          // this.stateName = status[0].name
          // this.$set(status[0], 'selected', true)
          // console.log('status===', status)
          this.dateType = 'today'
          const obj = this.typeFilter(this.dateType, [], 0)
          this.selectH = 0
          this.btnText = obj.text
          this.range = JSON.parse(JSON.stringify(obj.date))
        } else if (options.type === 'third_finish') {
          getApp().globalData.zcatTrack('微信群聊--完结工单--全部')
          const afterSalesStatus = JSON.parse(JSON.stringify(this.afterSalesStatus))
          afterSalesStatus.forEach(item => {
            if (['third_finished'].includes(item.enumKey)) {
              this.$set(item, 'selected', true)
              this.stateName = item.name
            } else {
              this.$set(item, 'selected', false)
            }
          })
          this.afterSalesStatus = afterSalesStatus
          // const status = this.afterSalesStatus.filter(item => item.enumKey === 'third_finished')
          // this.stateName = status[0].name
          // this.$set(status[0], 'selected', true)
          // console.log('status===', status)
          this.channelType = null
          this.channelName = '全部'
        } else if (options.type === 'third_processing') {
          getApp().globalData.zcatTrack('微信群聊--处理中工单--全部')
          const afterSalesStatus = JSON.parse(JSON.stringify(this.afterSalesStatus))
          afterSalesStatus.forEach(item => {
            if (['third_processing'].includes(item.enumKey)) {
              this.$set(item, 'selected', true)
              this.stateName = item.name
            } else {
              this.$set(item, 'selected', false)
            }
          })
          this.afterSalesStatus = afterSalesStatus
          // const status = this.afterSalesStatus.filter(item => item.enumKey === 'third_processing')
          // this.stateName = status[0].name
          // this.$set(status[0], 'selected', true)
          // console.log('status===', status)
          this.channelType = null
          this.channelName = '全部'
        } else if (options.type === 'intercept') {
          getApp().globalData.zcatTrack('微信群聊--工单列表--拦截工单')
          this.afterSalesTypeName = '退回、改地址/电话'
          const salesTypes = JSON.parse(JSON.stringify(this.afterSalesTypes))
          salesTypes.forEach(item => {
            if (['return', 'edit'].includes(item.enumKey)) {
              this.$set(item, 'selected', true)
            } else {
              this.$set(item, 'selected', false)
            }
          })
          this.afterSalesTypes = salesTypes
          this.channelType = null
          this.channelName = '全部'
        } else if (options.type === 'claim') {
          console.log('----afterSalesList-options22:', options)
          getApp().globalData.zcatTrack('微信群聊--工单列表--理赔工单')
          this.afterSalesTypeName = '破损短少丢失'
          const salesTypes = JSON.parse(JSON.stringify(this.afterSalesTypes))
          salesTypes.forEach(item => {
            if (['claim'].includes(item.enumKey)) {
              this.$set(item, 'selected', true)
            } else {
              this.$set(item, 'selected', false)
            }
          })
          this.afterSalesTypes = salesTypes
          this.channelType = null
          this.channelName = '全部'
          this.activeIndex = 2
          this.dateType = 'last_month'
          this.range = [
            dayjs(new Date())
              .add(-30, 'day')
              .format(formatsd),
            dayjs(new Date()).format(formatsd)
          ]
          this.$refs.tabListRef && this.$refs.tabListRef.setTimeTab(this.dateType)
          const obj = this.typeFilter(this.dateType, this.range, 0)
          this.selectH = 0
          this.btnText = obj.text
          this.range = JSON.parse(JSON.stringify(obj.date))
        } else if (options.type === 'other') {
          getApp().globalData.zcatTrack('微信群聊--工单列表--其它工单')
          this.afterSalesTypeName = '催件、查重量、签收未收到、签收证明、派件上门、获取取件码'
          const salesTypes = JSON.parse(JSON.stringify(this.afterSalesTypes))
          salesTypes.forEach(item => {
            if (
              [
                'reminder',
                'check_goods_weight',
                'verify_receipt_non_received',
                'customer_receives_back_order',
                'dispatch_drop_in',
                'get_pick_up_code'
              ].includes(item.enumKey)
            ) {
              this.$set(item, 'selected', true)
            } else {
              this.$set(item, 'selected', false)
            }
          })
          this.afterSalesTypes = salesTypes
          this.channelType = null
          this.channelName = '全部'
        }
      } else if (options.scene === 'checkGoodsWight') {
        getApp().globalData.zcatTrack('工单列表', '查重截图工单')
        this.afterSalesTypeName = '查重量'

        const salesTypes = JSON.parse(JSON.stringify(this.afterSalesTypes))
        salesTypes.forEach(item => {
          if (['check_goods_weight'].includes(item.enumKey)) {
            this.$set(item, 'selected', true)
          } else {
            this.$set(item, 'selected', false)
          }
        })
        this.afterSalesTypes = salesTypes
        this.channelType = null
        this.channelName = '全部'
        this.orderType = ['check_goods_weight']

        this.activeIndex = 2
        this.dateType = 'last_month'
        this.range = [
          dayjs(new Date())
            .add(-30, 'day')
            .format(formatsd),
          dayjs(new Date()).format(formatsd)
        ]
        this.$refs.tabListRef && this.$refs.tabListRef.setTimeTab(this.dateType)
        const obj = this.typeFilter(this.dateType, this.range, 0)
        this.selectH = 0
        this.btnText = obj.text
        this.range = JSON.parse(JSON.stringify(obj.date))
        if (options.billCode) {
          this.search = options.billCode
        }
        // if (queryObj.billCode && queryObj.workCode && queryObj.groupId) {
        //   this.onWeightPicClick({ billCode: queryObj.billCode, workCode: queryObj.workCode })
        // }
      }
      if (options.range) {
        this.activeIndex = 2
        const obj = this.typeFilter('custom', options.range.split(','), 0)
        // console.log('----obj:', obj)
        this.selectH = 0
        this.btnText = obj.text
        this.range = JSON.parse(JSON.stringify(obj.date))
        this.dateType = 'custom'
        if (options.groupId) {
          this.channelType = null
          this.channelName = '全部'
        }
      }
      this.groupId = options.groupId ? decodeURIComponent(options.groupId) : ''
      this.scene = options.scene || ''
      this.platform = getPlatform()
      this.options = options
      console.log('----afterSalesList-options1:', options)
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
    // 获取字典相关数据
    initDictData() {
      return new Promise((resolve, reject) => {
        const orderType = this.afterSalesTypes.filter(item => item.selected).map(item => item.enumKey) || []
        getMerchantEnumMapApi({})
          .then(res => {
            const result = res.result || {}
            let arr = result.merchant_order_type || []
            arr = arr.map((element, index) => {
              if (element.enumKey === 'claim') {
                element.name = '破损短少丢失'
              } else {
                element.name = element.enumValue
              }
              return { ...element, status: index, selected: false }
            })
            arr.forEach(element => {
              if (orderType.indexOf(element.enumKey) !== -1) {
                element.selected = true
              }
            })
            this.afterSalesTypes = arr
            resolve(true)
          })
          .catch(err => {
            resolve(true)
          })
      })
    },
    getList() {
      let rangeTime = JSON.parse(JSON.stringify(this.range))
      if (Array.isArray(rangeTime) && rangeTime.length === 1) {
        const date = rangeTime[0]
        rangeTime.push(date)
      } else if (Array.isArray(rangeTime) && rangeTime.length !== 2) {
        const temp = dayjs(new Date()).format('YYYY-MM-DD')
        rangeTime = [temp, temp]
      }
      const orderStatus = this.afterSalesStatus.filter(item => item.selected).map(item => item.enumKey)
      const orderType = this.afterSalesTypes.filter(item => item.selected).map(item => item.enumKey)
      this.orderType = orderType || []
      let orderSourceList = []
      if (!this.channelType) {
        orderSourceList = []
      } else if (this.channelType === 1) {
        orderSourceList.push('manual_operation', 'merchant', 'kdgj-refund-auto-interception', 'other_channel_operation')
      } else if (this.channelType === 2) {
        orderSourceList.push('site_operation')
      }
      const params = {
        pageSize: this.pageSize,
        pageNum: this.pageNum,
        startTime: `${rangeTime[0]}`.replace(/-/g, ''),
        endTime: `${rangeTime[1]}`.replace(/-/g, ''),
        orderStatus,
        orderType,
        orderSourceList,
        groupId: this.groupId,
        mine: this.mine,
        scene: this.scene || ''
      }
      if (this.search) {
        const billCode = this.search
          .replace(/[;；\r\n]/g, ';')
          .split(';')
          .filter(item => !!item)
          .map(item => item.trim())
        if (billCode.length > 20) {
          showTip('最多查询20条运单')
        }
        params.billCode = billCode.slice(0, 20)
        // delete params.startTime
        // delete params.endTime
        // delete params.orderStatus
        // delete params.orderSourceList
        // delete params.orderType
      }

      gainWorkOrderListApi(params)
        .then(res => {
          // console.log('----res:', res)
          const result = res.result ? res.result : {}
          let content = this.listData
          if (this.pageNum === 1) {
            content = []
          }
          let list = result.data || []
          const isArr = list && Array.isArray(list)
          list = isArr ? list : []
          list = list.map((item, index) => {
            if (item.orderStartTime) {
              item.orderStartTime = dayjs(item.orderStartTime).format('YYYY-MM-DD HH:mm:ss')
            }
            if (item.processNodeTime) {
              item.processNodeTime = dayjs(item.processNodeTime).format('YYYY-MM-DD HH:mm:ss')
            }

            return { ...item, newIndex: index }
          })
          // console.log('-----0:', list)
          this.total = result.total
          uni.hideLoading()
          content = content.concat(list)
          content = content.map((item, index) => {
            return { ...item, newIndex: index }
          })
          setTimeout(() => {
            this.listData = content
            this.mescroll.endByPage(isArr ? list.length : 0, result.pageCount)
          }, 500)
        })
        .catch(err => {
          uni.hideLoading()
          this.mescroll.endByPage(0, 0)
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
        this.selectH = 210 * 2
      } else if (e === 1) {
        this.selectH = 185 * 2
      } else if (e === 2) {
        if (this.dateType === 'custom') {
          this.selectH = 477 * 2
        } else {
          this.selectH = 44 * 2
        }
      } else if (e === 3) {
        this.selectH = 230 * 2
      }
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
    selectChannel(e) {
      this.$nextTick(() => {
        this.channelName = e.channelName
        this.channelType = e.channel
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
    // 查看详情
    skanGoDetail(e) {
      if (!(e && e.billCode)) return
      uni.navigateTo({
        url: `${this.$urls.SALESDETAILS}?billCode=${e.billCode}&workCode=${e.workCode}`
      })
    },
    skanDetail(row) {
      const that = this
      // 只有引流的 查重类型、去详情校验权限，其他情况去原逻辑
      if (that.options && this.options.scene === 'checkGoodsWight') {
        that.goSkanWeightDetail(row)
        return
      }
      that.skanGoDetail(row)
    },
    async goSkanWeightDetail(row) {
      try {
        const { status, message, result } = await validateClaimsPermissionApi({ billCode: row.billCode })
        if (status) {
          if (result) {
            if (result.hasPermission) {
              uni.navigateTo({
                url: `${this.$urls.SALESDETAILS}?billCode=${row.billCode}&workCode=${row.workCode}&scene=${this.options.scene}`
              })
            } else if (result.needAuthNickname) {
              uni.navigateTo({
                url: `/my/getRoomNickName/getRoomNickName?wxRoomId=${this.options.groupId || ''}&billCode=${
                  this.options.billCode
                }&workCode=${this.options.workCode || ''}&scene=${this.options.scene || ''}`
              })
            } else {
              // 暂无权限
              showTip('您暂无权限查看此工单', '', 2000)
            }
          } else {
            showTip(message || '网络异常，请稍后重试', '', 2000)
          }
        } else {
          showTip(message || '网络异常，请稍后重试', '', 2000)
        }
      } catch (error) {
        showTip(error.message || '网络异常，请稍后重试', '', 2000)
      }
    },
    // 扫一扫
    onCodeScan() {
      uni.scanCode({
        fail: err => {
          console.log('err: ', err)
        },
        success: res => {
          console.log('res: ', res)
          if (res.errMsg != 'scanCode:ok') {
            return
          }

          const url = res.path || res.result
          if (url && isNumber(url)) {
            // 扫描运单条形码
            this.$nextTick(() => {
              // 表情空格过滤
              this.search = filterEmoji(filterSpace(url))
            })
          } else {
            uni.showModal({
              title: '提示',
              content: `无法识别扫描内容`,
              showCancel: false,
              confirmText: '我知道了',
              confirmColor: '#006aff',
              success(res) {}
            })
          }
        }
      })
    },
    typesReset(e) {
      this.$nextTick(() => {
        if (this.activeIndex === 0) {
          this.afterSalesTypes = e.arr
          this.afterSalesTypeName = e.selectStr
        } else if (this.activeIndex === 1) {
          this.afterSalesStatus = e.arr
          this.stateName = e.selectStr
        }
        this.selectH = 0
        this.handleSearch()
      })
    },
    typesSure(e) {
      this.$nextTick(() => {
        if (this.activeIndex === 0) {
          this.afterSalesTypes = e.arr
          this.afterSalesTypeName = e.selectStr
        } else if (this.activeIndex === 1) {
          this.afterSalesStatus = e.arr
          this.stateName = e.selectStr
        }
        this.selectH = 0
        this.handleSearch()
      })
    },
    onCancelClick(e) {
      this.currentItem = e
      uni.showModal({
        title: '',
        content: `您确定要取消该运单的${e.orderTypeName || ''}吗?`,
        confirmText: '确认',
        cancelText: '取消',
        cancelColor: '#999',
        confirmColor: '#006aff',
        success: async res => {
          if (res.confirm) {
            if (this.isLoading) return
            this.isLoading = true
            const flag = await this.getNetWork()
            if (flag) {
              this.createWorkOrder(e)
            } else {
              this.isLoading = false
              this.showModal({})
            }
          }
        }
      })
    },
    getNetWork() {
      return new Promise((resolve, reject) => {
        uni.getNetworkType({
          success(res) {
            if (res.networkType !== 'none') {
              resolve(true)
              return
            }
            resolve(false)
          },
          fail(err) {
            resolve(false)
          }
        })
      })
    },
    createWorkOrder(row) {
      createWorkOrderApi({
        billCode: row.billCode,
        orderType: row.orderTypeCode,
        cancelStatus: 1,
        workCode: row.workCode
      })
        .then(res => {
          this.isLoading = false
          if (res.status) {
            showTip('取消成功', '', 2000)
            this.handleSearch()
            return
          }
          this.showModal(res)
        })
        .catch(err => {
          this.isLoading = false
          this.showModal(err)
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
    },
    addAfterSales() {
      uni.navigateTo({
        url: this.$urls.CREATE_AFTER_SALE
      })
    },
    addFastRefund() {
      uni.navigateTo({
        url: '/my/quickRefund/quickRefund'
      })
    },
    closedBanner() {
      this.$nextTick(() => {
        this.topH = 180
        this.isActivityWitch = !this.isActivityWitch
      })
    },
    goLottery() {
      if (!this.isLogin) return
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      if (
        lastPage &&
        (lastPage.route === 'pagesActivity/yearActivity/index' ||
          (lastPage.$page && lastPage.$page.fullPath === '/pagesActivity/yearActivity/index'))
      ) {
        uni.navigateBack({
          delta: 1
        })
        return
      }
      uni.navigateTo({
        url: `${this.$urls.YEARACTIVITY}?source=2`
      })
    },
    changeTipsStatus(newItem) {
      this.listData.forEach(ele => {
        this.$set(ele, 'showTips', false)
      })
      const { itemIndex, ...item } = newItem
      this.$set(this.listData, itemIndex, item)
    },
    destroyed() {
      const that = this
      clearInterval(that.timeId)
      that.timeId = null
    },
    // 查重截图预览
    onWeightPicClick(row) {
      getApp().globalData.zcatTrack('工单列表', '查重截图')
      if (row.goodsWightPicStatus === 2) {
        getApp().globalData.zcatTrack('工单列表', '查重截图置灰')
        showTip(row.goodsWeightPicStatusDesc || '系统繁忙，请稍后重试', '', 2000)
        return
      }

      if (this.isCircleQueryWeightScreenshot) return
      this.isCircleQueryWeightScreenshot = true
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      this.clockTime = 30
      this.timeQueryCircleWeightPic(row)
    },
    queryGoodsWeightPic(row) {
      return new Promise((resolve, reject) => {
        queryGoodsWeightPicApi({
          billCode: row.billCode || '',
          workCode: row.workCode || ''
        })
          .then(data => {
            resolve(data)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    // 轮询查重截图
    timeQueryCircleWeightPic(row) {
      const that = this
      clearInterval(that.timeId)
      let time = that.clockTime
      that.clockTime = --time
      that.timeId = setInterval(async () => {
        const tempRow = JSON.parse(JSON.stringify(row))
        console.log('-----clockTime0:', that.clockTime)
        console.log('-----tempRow:', tempRow)
        try {
          const { message, status, result } = await that.queryGoodsWeightPic(tempRow)
          if (status) {
            if (result) {
              const { goodsWeightPicUrl, goodsWightPicStatus, goodsWeightPicStatusDesc } = result
              if (goodsWightPicStatus === 1) {
                getApp().globalData.zcatTrack('工单列表', '查重截图展示')
                clearInterval(that.timeId)
                that.timeId = null
                that.clockTime = 0
                uni.hideLoading()
                that.isCircleQueryWeightScreenshot = false
                that.previewPic(goodsWeightPicUrl)
                const newItem = {
                  ...row,
                  ...result
                }
                this.$set(this.listData, row.newIndex, newItem)
                return
              }
              if (goodsWightPicStatus === 0) {
                if (this.clockTime <= 0) {
                  that.handleErrorMsg('系统繁忙，请稍后重试')
                } else {
                  that.timeQueryCircleWeightPic(row)
                }
                return
              }
              const newItem = {
                ...row,
                ...result
              }
              that.$set(this.listData, row.newIndex, newItem)
              that.handleErrorMsg(goodsWeightPicStatusDesc)
              return
            }
            that.handleErrorMsg('')
          }
          that.handleErrorMsg(message)
        } catch (error) {
          that.handleErrorMsg(error.message)
        }
      }, 1000)
    },
    handleErrorMsg(message) {
      const that = this
      clearInterval(that.timeId)
      that.timeId = null
      that.clockTime = 0
      uni.hideLoading()
      that.isCircleQueryWeightScreenshot = false
      showTip(message || '系统繁忙，请稍后重试', '', 2000)
    },
    previewPic(e) {
      uni.hideLoading()
      if (e) {
        const arr = [e]
        const imgArr = JSON.parse(JSON.stringify(arr))
        uni.previewImage({
          current: 0,
          urls: imgArr,
          loop: false
        })
      }
    },
    // 群聊进来后，保存微信群聊和管家用户关联关系
    handleSaveWxRoomKDGJUserRelation(options) {
      saveWxRoomKDGJUserRelationApi({
        roomId: options.groupId || '',
        scene: options.scene || ''
      }).then(res => {
        console.log('保存微信群聊和管家用户关联关系成功')
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
