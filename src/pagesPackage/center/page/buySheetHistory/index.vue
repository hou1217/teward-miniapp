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
            maxlength="50"
            confirm-type="search"
            placeholder="请输入面单账号"
            :enableNative="false"
            placeholder-style="color: #B3B3B3;"
            @input="validateSearch"
            @confirm="handleSearch"
            @focus="focus"
          />
          <view v-if="search" class="cancel-wrap" @tap="clearWaybill">
            <image
              class="close-img"
              src="https://fscdn.zto.com/fs41/M02/E4/72/CgRReWPthl-ALSTGAAABK0V0xqc245.png"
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

      <tab-list
        :selectH="selectH"
        :stateName="stateName"
        :status="status"
        :payName="payName"
        :payType="payType"
        :chargeName="chargeName"
        :chargeType="chargeType"
        :btnText="btnText"
        :type="dateType"
        :range="range"
        :activeIndex="activeIndex"
        @switchTab="switchTab"
        @selectStatus="selectStatus"
        @selectPayType="selectPayType"
        @selectChargeType="selectChargeType"
        @switchTypeByUser="switchTypeByUser"
        @hideDropdownList="hideDropdownList"
        @refreshFilterTime="refreshFilterTime"
        @reset="reset"
      ></tab-list>
    </view>
    <mescroll-uni
      ref="mescrollRef"
      :page="pageName"
      :up="upOptions"
      :down="downOptions"
      :top="159"
      :safearea="true"
      :showEmpty="false"
      :bottom="isBottom"
      @init="initData"
      @up="upCallback"
      @down="downCallback"
      @emptyclick="emptyclick"
    >
      <view v-if="Number(listData.length)" class="tab_list">
        <view class="items_card">
          <block v-for="(item, index) in listData" :key="index">
            <charge-item
              ref="orderItem"
              :item="item"
              @skanDetail="skanDetail"
              @concelOrder="concelOrder"
              @pay="pay"
              @regainPay="regainPay"
            ></charge-item>
          </block>
        </view>
      </view>
      <view v-else class="tab_list">
        <list-empty emptyText="您充值的记录会显示在这里哦~"></list-empty>
      </view>
    </mescroll-uni>
    <view
      class="tui-dropdownlist-mask"
      :class="[selectH > 0 ? 'tui-mask-show' : '']"
      @tap.stop="hideDropdownList"
    ></view>
    <!-- 手机号验证 -->
    <mobile-verification
      ref="mobilePopup"
      type="sheet"
      :item="hintSheetItem"
      @success="sheetCheckSuccess"
    ></mobile-verification>

    <!-- 提示类弹窗 -->
    <hint-dialog
      ref="hintDialog"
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

    <zto-dialog
      ref="dialogPayMulConfirm"
      :content="mulAlertStr"
      :contPosition="'center'"
      :maskClick="true"
      :isShowTitle="false"
      :btnList="payTypeBtnList"
      @concelMul="concelMul"
      @confirmMul="confirmMul"
    >
    </zto-dialog>

    <zto-action-sheet
      ref="actionSheet"
      :show="showActionSheet"
      :tips="tips"
      :item-list="itemList"
      :mask-closable="maskClosable"
      :color="color"
      :size="size"
      :is-cancel="isCancel"
      @click="itemClick"
      @cancel="closeActionSheet"
    ></zto-action-sheet>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import { mapMutations } from 'vuex'
import { getPlatform } from '@/utils/compatible'
import { PAY_TYPE } from '@/constants/constants'
import { wxLogin, alipayLogin } from '@/utils/service'
import {
  cancelTradeOrderApi,
  electronicRechargeOrderDetailApi,
  pageRechargeRecordApi,
  getPayPrice,
  toAppPay
} from '@/api/buySheet/buySheet'

import { listOrderDetailApi } from '@/api/sheetRecharge/index'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { filterEmoji, filterSpace } from '@/utils/regExps'
import { showTip, debounce } from '@/utils/util'
import { wxPay } from '@/pagesPackage/mixins/wxPay'
import { alipayPay } from '@/pagesPackage/mixins/alipayPay'
import tabList from './components/tabList/tabList.vue'
import chargeItem from './components/chargeItem/chargeItem'
import listEmpty from './components/listEmpty/listEmpty'
import hintDialog from './components/hintDialog'
import mobileVerification from './components/mobileVerification'
import priceHint from '@/utils/mixins/priceHint.js'

// 配置信息
const app = getApp()
export default {
  components: {
    tabList,
    MescrollUni,
    chargeItem,
    listEmpty,
    mobileVerification,
    hintDialog
  },
  mixins: [
    priceHint,
    // #ifdef MP-WEIXIN
    wxPay,
    // #endif
    // #ifdef MP-ALIPAY
    alipayPay
    // #endif
  ],
  props: {},
  data() {
    return {
      pageName: 'buySheetHistory',
      isFocus: false,
      search: '',
      activeIndex: -1,
      selectH: 0,
      btnText: '近7天',
      dateType: 'last_week',
      stateName: '充值状态', // 状态
      status: null, // 状态
      chargeName: '充值模式',
      chargeType: null,

      payName: '结算方式', // 支付方式
      payType: null, // 支付方式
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
        page: { num: 0, size: 10 }, // 默认值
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
      isBottom: 0,
      platform: '',
      deleteItem: null,
      isPaying: false,
      orderNo: undefined,
      checkSheetSwitch: true, // 面单选择防抖开关
      isFirstLoad: true,
      mulAlertStr: '',
      payTypeBtnList: [
        {
          text: '取消',
          event: 'concelMul'
        },
        {
          text: '确认',
          event: 'confirmMul',
          active: true
        }
      ],
      currentItem: {},
      mulAlertType: 1 // 1 批量支付宝支付 2 批量取消
    }
  },
  computed: {
    isWeiXin() {
      return this.platform === 'weixin'
    }
  },
  watch: {},
  onLoad() {
    // this.btnText = '近7天'
    // this.dateType = 'last_week'
    // const temp = [
    //   dayjs(new Date())
    //     .add(-6, 'day')
    //     .format('YYYY-MM-DD'),
    //   dayjs(new Date())
    //     .add(-1)
    //     .format('YYYY-MM-DD')
    // ]
    // this.range = temp
    this.platform = getPlatform()
    if (app.globalData.query && app.globalData.query.source === 'zzt' && this.platform === 'alipay') {
      this.options = JSON.parse(JSON.stringify(app.globalData.query))
      console.log('------00:', this.options)
      app.globalData.query = {}
    }
  },
  async onShow() {
    this.pageNum = 1
    this.mescroll && this.mescroll.scrollTo(0)
    const loginRes = await this.$handleUserLogin(false)
    if (loginRes) {
      if (this.isFirstLoad) {
        uni.showLoading()
        setTimeout(() => {
          this.mescroll && this.mescroll.triggerDownScroll()
        }, 200)
        this.isFirstLoad = false
      } else {
        this.getList()
      }
    } else {
      const loginResTwo = await this.$handleUserLogin()
      if (loginResTwo) {
        if (this.isFirstLoad) {
          uni.showLoading()
          setTimeout(() => {
            this.mescroll && this.mescroll.triggerDownScroll()
          }, 200)
          this.isFirstLoad = false
        } else {
          this.getList()
        }
      }
    }

    if (this.orderNo) {
      this.queryDetail()
    }
  },
  onUnload() {
    this.orderNo = undefined
  },
  methods: {
    ...mapMutations([
      'SET_SHEET_CHECKED_ACCOUNT',
      'SET_PAY_PRICE_SITE',
      'SET_MUL_SHEET_CHECKED_ACCOUNT',
      'SET_MUL_PAY_PRICE_SITE'
    ]),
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
    // 支付宝 - 登录判断方法
    needLoginAlipay() {
      return new Promise(resolve => {
        if (!app.globalData.store.getters.mobile) {
          // 获取 auth_code （微信/支付宝通用）
          wxLogin()
            // code换取支付宝用户信息
            .then(res => alipayLogin(res))
            .then(res => {
              console.log(res, '支付宝用户信息')
              if (!res) {
                uni.showModal({
                  title: '温馨提示',
                  content: '登录后才可进行更多操作，请登录',
                  cancelText: '暂不登录',
                  confirmText: '立即登录',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    uni.hideLoading()
                    if (res.confirm) {
                      uni.navigateTo({
                        url: '/pages/authorization/authorization'
                      })
                    }
                  }
                })
                resolve(false)
              }
              resolve(true)
            })
        } else {
          resolve(true)
        }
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
      const status = this.status
      const payType = this.payType
      const rechargeScene = this.chargeType
      const params = {
        channel: this.platform,
        pageSize: this.pageSize,
        current: this.pageNum,
        startTime: `${rangeTime[0]} 00:00:00`,
        endTime: `${rangeTime[1]} 23:59:59`,
        timeType: 1,
        status,
        settlementMode: payType,
        rechargeScene
      }
      if (this.search) {
        params.electronicAccount = this.search ? this.search : null
      }

      // console.log('----params:', params)
      pageRechargeRecordApi(params)
        .then(res => {
          uni.hideLoading()
          if (!res.status && res.statusCode === 300) {
            showTip('网络错误，请刷新重试', '', 2000)
            return
          }
          let content = this.listData
          if (this.pageNum === 1) {
            content = []
          }
          let list = res.list && Array.isArray(res.list) ? res.list : []
          list = list.map(item => {
            if (item.orderDate) {
              item.orderDate = dayjs(item.orderDate).format('YYYY-MM-DD HH:mm:ss')
            }
            const status = item.status
            let statusStr = ''
            switch (status) {
              case null:
                statusStr = ''
                break
              case 1:
                statusStr = '待付款'
                break
              case 2:
                statusStr = '待充号'
                break
              case 3:
                statusStr = '已充号'
                break
              case 4:
                statusStr = '退款中'
                break
              case 5:
                statusStr = '已退款'
                break
              case 6:
                statusStr = '已取消'
                break
              case 7:
                statusStr = '已关闭'
                break
              default:
                statusStr = ''
                break
            }
            let platformName = ''
            switch (item.eorderType) {
              case 1:
                platformName = '中通线下'
                break
              case 2:
                platformName = '淘宝'
                break
              case 3:
                platformName = '京东'
                break
              case 4:
                platformName = '协议快递员'
                break
              case 5:
                platformName = '拼多多'
                break
              case 6:
                platformName = '抖音'
                break
              case 7:
                platformName = '快手'
                break
              case 74:
                platformName = '星联'
                break
            }
            const platformLogo = this.getPlatformLogo(item.eorderType)
            // 店铺名称-平台-电子面单账号
            const nameShow = `${[item.shopName, platformName, item.electronicAccount].filter(i => !!i).join('-')}`
            // 是否展示立即支付 payType 13 月结 展示标示
            const platform = ''
            let showPay = false
            if (
              this.platform === 'alipay' &&
              (item.payType === 7 ||
                item.payType === 8 ||
                item.payType === 9 ||
                item.payType === 10 ||
                item.payType === 11 ||
                item.payType === 12 ||
                item.payType === 14)
            ) {
              showPay = true
            }
            if (
              this.platform === 'weixin' &&
              (item.payType === 2 ||
                item.payType === 10 ||
                item.payType === 11 ||
                item.payType === 12 ||
                item.payType === 14)
            ) {
              showPay = true
            }

            return { ...item, nameShow, statusStr, showPay, platformLogo }
          })
          // console.log('-----0:', list)
          setTimeout(() => {
            this.listData = content.concat(list)
            this.mescroll.endByPage(res && res.list && Array.isArray(res.list) ? res.list.length : 0, res.totalPage)
          }, 500)
        })
        .catch(err => {
          uni.hideLoading()
          console.log('-------er:', err)
          if (err && (err.statusCode === '300' || err.statusCode === 300)) {
            showTip('网络错误，请刷新重试', '', 2000)
          }
          this.mescroll.endByPage(0, 0)
        })
    },
    // 无数据时 展现 邀请下单按钮 点击 跳转邀请下单
    emptyclick() {
      uni.navigateTo({
        url: this.$urls.HOME_INDEX
      })
    },
    validateSearch(e) {
      this.$nextTick(() => {
        // 表情空格过滤
        this.search = filterEmoji(filterSpace(e.target.value))
      })
    },
    focus() {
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
        this.selectH = 457 * 2
      } else if (e === 1) {
        if (this.dateType === 'custom') {
          this.selectH = 477 * 2
        } else {
          this.selectH = 44 * 2
        }
      } else if (e === 2) {
        this.selectH = 168 * 2
      } else if (e === 3) {
        this.selectH = 168 * 2
      }
    },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      this.selectH = 0
      this.activeIndex = -1
    },
    // 选择状态
    selectStatus(e) {
      this.$nextTick(() => {
        this.stateName = e.stateName
        this.status = e.status
        this.selectH = e.selectH
        this.handleSearch()
      })
    },
    selectPayType(e) {
      this.$nextTick(() => {
        this.payName = e.payName
        this.payType = e.payType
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
    skanDetail(e) {
      if (!(e && e.orderNo && e.subOrderNo && e.rechargeScene)) return
      uni.navigateTo({
        url: `${this.$urls.CHARGEREDETAIL}?parentOrderNo=${e.parentOrderNo || ''}&orderNo=${e.orderNo ||
          ''}&subOrderNo=${e.subOrderNo || ''}&tradeNo=${e.tradeNo || ''}&rechargeScene=${e.rechargeScene}`
      })
    },
    // 取消订单
    concelOrder(e) {
      if (!(e && e.orderNo)) return
      if (e.rechargeScene === 'batch' || e.rechargeScene === 'proxy') {
        this.mulAlertStr = `当前订单为批量订单，确认取消订单后，同一批次订单将会一并取消`
        this.mulAlertType = 2
        this.deleteItem = e
        this.$refs.dialogPayMulConfirm.open()
      } else {
        uni.showModal({
          title: '提示',
          content: '您确定要取消订单吗?',
          confirmText: '确认',
          cancelText: '取消',
          success: res => {
            if (res.confirm) {
              this.deleteItem = e
              this.concelDeOrder()
            }
          }
        })
      }
    },

    async concelDeOrder() {
      const { orderNo } = this.deleteItem
      try {
        const res = await cancelTradeOrderApi({
          orderNo
        })
        if (res.status) {
          showTip('取消成功', '', 2000)
          // 刷新详情
          this.handleSearch()
        } else {
          showTip(res.message || '网络异常，请稍后重试', '', 2000)
        }
        this.deleteItem = null
      } catch (err) {
        this.deleteItem = null
        showTip(err.message || '网络异常，请稍后重试', '', 2000)
      }
    },
    // 立即支付
    async pay(e) {
      if (!(e && e.orderNo)) return
      if (this.isPaying) return
      this.isPaying = true
      // 钱包支付
      if (this.platform === 'weixin') {
        if (e.rechargeScene === 'batch') {
          if ([10, 11, 12].includes(e.payType)) {
            this.isPaying = false
            try {
              const { status, result = {} } = await this.listOrderDetail(e)
              if (status) {
                // 批量
                this.mulAlertStr = `当前订单为批量订单，继续支付将会合并同一批次订单一并支付，合计${result.totalFee}元`
                this.mulAlertType = 1
                this.currentItem = e
                this.$refs.dialogPayMulConfirm.open()
              }
            } catch (error) {
              showTip(error.message || '网络异常，请稍后重试', '', 2000)
            }
            return
          }
        } else {
          // 10-pc钱包,11-小程序钱包,12-app钱包 14 预付款钱包
          if ([10, 11, 12, 14].includes(e.payType)) {
            this.orderNo = e.orderNo
            this.queryToAppPay(e)
            return
          }
        }
        // 微信端微信支付
        const result = await this.onCharge(e.orderNo, 2)
        if (result.flag) {
          this.handleSearch()
        } else if (result.statusCode && result.statusCode === 118) {
          uni.showModal({
            title: '温馨提示',
            content: result.message,
            showCancel: false,
            confirmText: '我知道了',
            confirmColor: '#006aff',
            success(res) {}
          })
        } else {
          showTip(result.message || '网络异常，请稍后重试', '', 2000)
        }
        this.isPaying = false
      } else if (this.platform === 'alipay') {
        if (e.rechargeScene === 'batch' || e.rechargeScene === 'proxy') {
          this.isPaying = false
          try {
            const { status, result = {} } = await this.listOrderDetail(e)
            if (status) {
              // 批量
              this.mulAlertStr = `当前订单为批量订单，继续支付将会合并同一批次订单一并支付，合计${result.totalFee}元`
              this.mulAlertType = 1
              this.currentItem = e
              this.$refs.dialogPayMulConfirm.open()
            }
          } catch (error) {
            showTip(error.message || '网络异常，请稍后重试', '', 2000)
          }
        } else {
          // 10-pc钱包,11-小程序钱包,12-app钱包 14 预付款钱包
          if ([10, 11, 12, 14].includes(e.payType)) {
            this.orderNo = e.orderNo
            const payRes = await toAppPay({
              orderNo: e.orderNo,
              payType: e.payType === 10 || e.payType === 12 ? 11 : e.payType
            })
            if (payRes.status) {
              this.loadUrl = payRes.result.nonceStr
              uni.navigateTo({
                url: `/pagesActivity/openCasher/openCasher?url=${encodeURIComponent(payRes.result.nonceStr)}`
              })
            } else {
              uni.showToast({
                title: payRes.message,
                icon: 'none',
                mask: true
              })
            }
            this.isPaying = false
            return
          }
          this.alipayToPay(e)
        }
      }
    },
    async queryToAppPay(e) {
      const payRes = await toAppPay({
        orderNo: e.orderNo,
        payType: e.payType === 10 || e.payType === 12 ? 11 : e.payType
      })
      if (payRes.status && payRes.result) {
        uni.navigateTo({
          url: `/pagesActivity/openCasher/openCasher?url=${encodeURIComponent(payRes.result.nonceStr)}`
        })
      } else {
        showTip(payRes.message || '网络异常，请稍后重试', '', 2000)
      }
      this.isPaying = false
    },
    // 获取总费用
    listOrderDetail(e) {
      const params = {
        orderNo: e.orderNo
      }
      return new Promise((resolve, reject) => {
        listOrderDetailApi(params)
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    async alipayToPay(e) {
      // 支付宝 小程序支付
      try {
        await this.onPayAlipay(e.orderNo)
        const result = await this.onCharge(e.orderNo, 7)
        if (result.flag) {
          this.handleSearch()
        } else if (result.statusCode && result.statusCode === 118) {
          uni.showModal({
            title: '温馨提示',
            content: result.message,
            showCancel: false,
            confirmText: '我知道了',
            confirmColor: '#006aff',
            success(res) {}
          })
        } else {
          showTip(result.message || '网络异常，请稍后重试', '', 2000)
        }
        this.isPaying = false
      } catch (error) {
        this.isPaying = false
        // showToast('支付失败', '', 2000)
      }
    },
    concelMul() {
      this.$refs.dialogPayMulConfirm.close()
    },
    confirmMul() {
      if (this.mulAlertType === 1) {
        this.alipayToPay(this.currentItem)
      } else {
        this.concelDeOrder()
      }
    },
    // 查询支付是否成功
    queryDetail() {
      electronicRechargeOrderDetailApi({
        orderNo: this.orderNo
      }).then(res => {
        const { status, result } = res
        /**
         *1、支付成功：status为2、3、4、5：待充号、已充号、退款中、已退款
         *2、支付失败：status为6：已取消
         *3、超时未完成支付：status为7：已关闭
         */
        if (status) {
          if ([2, 3, 4, 5].includes(result.status)) {
            // 支付成功后清空页面数据
            setTimeout(() => {
              showTip('支付成功', '', 2000)
            }, 1000)
          }
        } else {
          setTimeout(() => {
            showTip('支付失败，请重试', '', 2000)
          }, 1000)
        }
        this.getList()
        this.orderNo = undefined
      })
    },
    regainPay(item) {
      const that = this
      if (!that.checkSheetSwitch) return
      that.checkSheetSwitch = false
      this.checkSheetOther(item)
    },
    checkSheetOther: debounce(function(item) {
      const that = this
      // 触发获取报价
      that.getPrice(item)
    }, 200),
    // 获取报价
    async getPrice(sheet) {
      const params = {
        electronicAccount: sheet.electronicAccount,
        siteCode: sheet.siteCode
      }
      if (sheet.rechargeScene === 'proxy') {
        params.rechargeScene = 'proxy'
      }
      uni.showLoading()
      const res = await getPayPrice(params)
      if (res.status && res.result) {
        const result = res.result || {}
        if (this.isWeiXin && result.salesmanName) {
          this.showWeixinNotSupport()
          this.checkSheetSwitch = true
          return
        }
        console.log('-----00')
        if (
          result &&
          ((result.settlementMode === PAY_TYPE.OFFLINEMONTHLY && (result.unitPrice || result.unitPrice === 0)) ||
            (result.settlementMode === PAY_TYPE.SPOT &&
              ((sheet.rechargeScene !== 'proxy' && result.unitPrice) ||
                (sheet.rechargeScene === 'proxy' && result.siteUnitPrice))))
        ) {
          const item = {
            ...sheet,
            eleNo: sheet.electronicAccount || ''
          }
          if (item.rechargeScene === 'proxy') {
            const priceArr = []
            result.shopAndSiteName = `${item.shopName || ''}-${item.siteName || ''}`
            result.eleShopAndSiteName = [item.shopName, item.siteName, item.eleNo].filter(el => !!el).join('-')
            result.eleNo = item.eleNo
            result.shopName = item.shopName
            priceArr.push(result)

            const platformLogo = this.getPlatformLogo(item.eorderType)
            Object.assign(item, {
              ...item,
              ...result,
              platformLogo,
              siteCode: result.siteCode,
              contractSubject: result.contractSubject || false,
              settlementMode: result.settlementMode,
              unitPrice: result.unitPrice,
              siteUnitPrice: result.siteUnitPrice,
              numText: '',
              maxBuyCount: result.maxBuyCount,
              minBuyCount: result.minBuyCount,
              eleShopAndSiteName: result.eleShopAndSiteName,
              shopAndSiteName: result.shopAndSiteName,
              errorTips: '',
              totalFee: ''
            })
            const selectMulListCopy = this.removeDuplicate([item])
            const priceArrCopy = this.removeDuplicate(priceArr)
            // 储存选中面单 报价
            this.SET_MUL_SHEET_CHECKED_ACCOUNT(selectMulListCopy)
            this.SET_MUL_PAY_PRICE_SITE(priceArrCopy)
            uni.navigateTo({
              url: `${this.$urls.MULCREATEORDER}?from=buySheetHistory&rechargeScene=proxy`
            })
          } else {
            // 储存选中面单
            this.SET_SHEET_CHECKED_ACCOUNT(item)

            const priceItem = res.result
            priceItem.quantity = sheet.quantity
            // 储存报价数据
            this.SET_PAY_PRICE_SITE(priceItem)
            this.checkSheetSwitch = true
            uni.navigateTo({
              url: `${this.$urls.CREATEORDER}?from=${this.pageName}`
            })
          }
        }
        this.checkSheetSwitch = true
        uni.hideLoading()
      } else if ((res.statusCode === 210 || res.statusCode === 214) && this.isWeiXin) {
        this.showWeixinNotSupport()
        this.checkSheetSwitch = true
      } else {
        uni.hideLoading()
        sheet.eleNo = sheet.electronicAccount || ''
        // 处理错误code弹窗（方法在mixins:priceHint）
        this.openDialog(res.statusCode, sheet, true, res.message)
        this.checkSheetSwitch = true
      }
    },
    removeDuplicate(arr) {
      const newArr = []
      arr.forEach(item => {
        const obj = newArr.find(subitem => item.eleShopAndSiteName === subitem.eleShopAndSiteName)
        if (!obj || obj.length === 0) {
          newArr.push(item)
        }
      })
      return newArr
    },
    showWeixinNotSupport() {
      showTip('仅支持在快递管家PC、APP、支付宝充值')
    },
    // 面单手机号验证成功
    sheetCheckSuccess() {
      this.checkSheetOther(this.hintSheetItem)
    },
    selectChargeType(e) {
      this.$nextTick(() => {
        this.chargeName = e.chargeName
        this.chargeType = e.chargeType
        this.selectH = e.selectH
        this.handleSearch()
      })
    },
    clearSelectSheet() {}
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
