<template>
  <view class="customer-shipping-invoice">
    <view class="header">
      <view class="header-col bkg1" @tap="onClickSheetShare">
        <view class="header-col-text">面单共享</view>
        <image
          class="header-col-icon"
          mode="aspectFit"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/sheetShare.png"
        />
      </view>
      <view class="header-col bkg2" @tap="onCodeSearch">
        <view class="header-col-text">单号查询</view>
        <image
          class="header-col-icon"
          mode="aspectFit"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/codeSearch.png"
        />
      </view>
      <view class="header-col bkg3" @tap="onClickBill">
        <view class="header-col-text">对账账单</view>
        <image
          class="header-col-icon"
          mode="aspectFit"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/reconciliationStatement.png"
        />
      </view>
    </view>
    <view class="select-wrap">
      <view
        v-for="item in btnList"
        :key="item.type"
        class="select-col"
        :class="[
          selectType === item.type ? 'active' : '',
          selectType === item.type && item.type === 4 ? 'time-range' : ''
        ]"
        @click="onChangeTab(item)"
        >{{ item.label }}</view
      >
    </view>
    <mescroll-uni
      ref="mescrollRef"
      class="ini-wrapper"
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
    >
      <view v-if="Number(listData.length)" class="tab_list">
        <view v-for="(item, index) in listData" :key="index" class="items_card">
          <view class="items_header">
            <view class="item_header_left">
              <view class="platform-logo platform-logo-2"></view>
              <view class="sheet_info">
                <view class="sheet_name">{{ item.eleAccountName }}-{{ item.eleSiteName }}</view>
                <view class="sheet_account">{{ item.eleAccount }} </view>
              </view>
            </view>
            <view class="item_header_right" @tap.prevent.stop="onClickSheetBill(item)">
              <view class="text-btn">查看账单</view>
              <image
                class="blue-right-icon"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/blue-right-arrow-2.png"
              />
            </view>
          </view>
          <view class="items_number_info">
            <view class="items_number_info_col">
              <view class="items_number_info_num">{{ item.eleAccountAmount }}</view>
              <view class="items_number_info_text">面单余额</view>
            </view>
            <view class="items_number_info_col">
              <view class="items_number_info_num">{{ item.senderCount }}</view>
              <view class="items_number_info_text">客户数量</view>
            </view>
            <view class="items_number_info_col">
              <view class="items_number_info_num">{{ item.sendCount }}</view>
              <view class="items_number_info_text">发货量</view>
            </view>
          </view>
          <view
            :class="
              item.scalperEleAccountCustomerStatList && item.scalperEleAccountCustomerStatList.length > 0
                ? ''
                : 'no-sub'
            "
            class="items_sub_list"
          >
            <view
              v-for="(item2, index2) in item.scalperEleAccountCustomerStatList"
              :key="index2"
              class="items_sub_list_col"
              @tap.prevent.stop="onClickCustomerBill(item, item2)"
            >
              <view class="items_sub_list_col_left">
                <image
                  class="send-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"
                />
                <view class="sub_list_info">
                  <view class="person_info">
                    <view class="name">{{ item2.smbCustomerName }}</view
                    ><view class="mobile">{{ item2.smbCustomerMobile }}</view></view
                  >
                  <view class="address">{{ item2.smbCustomerAddress }}</view>
                </view>
              </view>
              <view class="items_sub_list_col_right">
                <view class="send_info">
                  <view class="number">{{ item2.sendCount }}</view>
                  <view class="send_text">发货量</view>
                </view>
                <image
                  class="gray-right-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"
                />
              </view>
            </view>
            <!--            <view class="items_sub_list_col">-->
            <!--              <view class="items_sub_list_col_left">-->
            <!--                <image-->
            <!--                  class="send-icon"-->
            <!--                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"-->
            <!--                />-->
            <!--                <view class="sub_list_info">-->
            <!--                  <view class="person_info">-->
            <!--                    <view class="name">刘媛媛</view><view class="mobile">188****6378</view></view-->
            <!--                  >-->
            <!--                  <view class="address">绿地大道花溪公园1234号</view>-->
            <!--                </view>-->
            <!--              </view>-->
            <!--              <view class="items_sub_list_col_right">-->
            <!--                <view class="send_info">-->
            <!--                  <view class="number">1000</view>-->
            <!--                  <view class="send_text">发货量</view>-->
            <!--                </view>-->
            <!--                <image-->
            <!--                  class="gray-right-icon"-->
            <!--                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"-->
            <!--                />-->
            <!--              </view>-->
            <!--            </view>-->
            <!--            <view class="items_sub_list_col">-->
            <!--              <view class="items_sub_list_col_left">-->
            <!--                <image-->
            <!--                  class="send-icon"-->
            <!--                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"-->
            <!--                />-->
            <!--                <view class="sub_list_info">-->
            <!--                  <view class="person_info">-->
            <!--                    <view class="name">刘媛媛</view><view class="mobile">188****6378</view></view-->
            <!--                  >-->
            <!--                  <view class="address">绿地大道花溪公园1234号</view>-->
            <!--                </view>-->
            <!--              </view>-->
            <!--              <view class="items_sub_list_col_right">-->
            <!--                <view class="send_info">-->
            <!--                  <view class="number">1000</view>-->
            <!--                  <view class="send_text">发货量</view>-->
            <!--                </view>-->
            <!--                <image-->
            <!--                  class="gray-right-icon"-->
            <!--                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"-->
            <!--                />-->
            <!--              </view>-->
            <!--            </view>-->
            <view
              v-if="
                item.scalperEleAccountCustomerStatList &&
                  item.scalperEleAccountCustomerStatList.length > 0 &&
                  item.scalperEleAccountCustomerStatList.length < item.scalperEleAccountCustomerCount
              "
              class="more-btn"
              @tap.prevent.stop="onMore(item)"
            >
              <view v-if="!isLoading" class="more-btn-text">查看更多</view>
              <image
                v-if="!isLoading"
                class="gray-down-icon"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-down-arrow.png"
              />
              <uni-icons v-if="isLoading" type="loop" size="16" color="#999da3"></uni-icons>
              <view v-if="isLoading" class="more-btn-text">正在加载中...</view>
            </view>
          </view>
        </view>
        <!--        <view class="items_card">-->
        <!--          <view class="items_header">-->
        <!--            <view class="item_header_left">-->
        <!--              <view class="platform-logo platform-logo-2"></view>-->
        <!--              <view class="sheet_info">-->
        <!--                <view class="sheet_name">电子面单名称-网点名称</view>-->
        <!--                <view class="sheet_account">ZTO-8201691458630004 </view>-->
        <!--              </view>-->
        <!--            </view>-->
        <!--            <view class="item_header_right">-->
        <!--              <view class="text-btn">查看账单</view>-->
        <!--              <image-->
        <!--                class="blue-right-icon"-->
        <!--                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/blue-right-arrow-2.png"-->
        <!--              />-->
        <!--            </view>-->
        <!--          </view>-->
        <!--          <view class="items_number_info">-->
        <!--            <view class="items_number_info_col">-->
        <!--              <view class="items_number_info_num">10,000</view>-->
        <!--              <view class="items_number_info_text">面单余额</view>-->
        <!--            </view>-->
        <!--            <view class="items_number_info_col">-->
        <!--              <view class="items_number_info_num">10,000</view>-->
        <!--              <view class="items_number_info_text">客户数量</view>-->
        <!--            </view>-->
        <!--            <view class="items_number_info_col">-->
        <!--              <view class="items_number_info_num">10,000</view>-->
        <!--              <view class="items_number_info_text">发货量</view>-->
        <!--            </view>-->
        <!--          </view>-->
        <!--          <view class="items_sub_list no-sub">-->
        <!--            <view class="items_sub_list_col">-->
        <!--              <view class="items_sub_list_col_left">-->
        <!--                <image-->
        <!--                  class="send-icon"-->
        <!--                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"-->
        <!--                />-->
        <!--                <view class="sub_list_info">-->
        <!--                  <view class="person_info">-->
        <!--                    <view class="name">刘媛媛</view><view class="mobile">188****6378</view></view-->
        <!--                  >-->
        <!--                  <view class="address">绿地大道花溪公园1234号</view>-->
        <!--                </view>-->
        <!--              </view>-->
        <!--              <view class="items_sub_list_col_right">-->
        <!--                <view class="send_info">-->
        <!--                  <view class="number">1000</view>-->
        <!--                  <view class="send_text">发货量</view>-->
        <!--                </view>-->
        <!--                <image-->
        <!--                  class="gray-right-icon"-->
        <!--                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"-->
        <!--                />-->
        <!--              </view>-->
        <!--            </view>-->
        <!--            <view class="items_sub_list_col">-->
        <!--              <view class="items_sub_list_col_left">-->
        <!--                <image-->
        <!--                  class="send-icon"-->
        <!--                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"-->
        <!--                />-->
        <!--                <view class="sub_list_info">-->
        <!--                  <view class="person_info">-->
        <!--                    <view class="name">刘媛媛</view><view class="mobile">188****6378</view></view-->
        <!--                  >-->
        <!--                  <view class="address">绿地大道花溪公园1234号</view>-->
        <!--                </view>-->
        <!--              </view>-->
        <!--              <view class="items_sub_list_col_right">-->
        <!--                <view class="send_info">-->
        <!--                  <view class="number">1000</view>-->
        <!--                  <view class="send_text">发货量</view>-->
        <!--                </view>-->
        <!--                <image-->
        <!--                  class="gray-right-icon"-->
        <!--                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"-->
        <!--                />-->
        <!--              </view>-->
        <!--            </view>-->
        <!--            <view class="items_sub_list_col">-->
        <!--              <view class="items_sub_list_col_left">-->
        <!--                <image-->
        <!--                  class="send-icon"-->
        <!--                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"-->
        <!--                />-->
        <!--                <view class="sub_list_info">-->
        <!--                  <view class="person_info">-->
        <!--                    <view class="name">刘媛媛</view><view class="mobile">188****6378</view></view-->
        <!--                  >-->
        <!--                  <view class="address">绿地大道花溪公园1234号</view>-->
        <!--                </view>-->
        <!--              </view>-->
        <!--              <view class="items_sub_list_col_right">-->
        <!--                <view class="send_info">-->
        <!--                  <view class="number">1000</view>-->
        <!--                  <view class="send_text">发货量</view>-->
        <!--                </view>-->
        <!--                <image-->
        <!--                  class="gray-right-icon"-->
        <!--                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"-->
        <!--                />-->
        <!--              </view>-->
        <!--            </view>-->
        <!--          </view>-->
        <!--        </view>-->
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </mescroll-uni>
    <view class="tui-dropdownlist" :class="[showCalendar ? 'tui-dropdownlist-show' : '']">
      <datetime-picker
        v-model="rangeValue"
        type="daterange"
        :end="getDay()"
        @maskClick="maskClick"
        @input="refreshFilterTime"
        @reset="reset"
      />
    </view>
    <view
      class="tui-dropdownlist-mask"
      :class="[showCalendar ? 'tui-mask-show' : '']"
      @tap.stop="hideDropdownList"
    ></view>
  </view>
</template>
<script>
import dayjs from 'dayjs'
import datetimePicker from '@/components/kdgj-date-time-picker/datetime-picker/datetime-picker.vue'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { pageScalperEleAccountCustomerStatApi, pageScalperEleAccountStatApi } from '@/api/customerBill'

export default {
  name: 'customerShippingInvoice',
  components: { MescrollUni, datetimePicker },
  data() {
    return {
      pageName: 'customerShippingInvoice',
      selectType: 1,
      rangeValue: [],
      showCalendar: false,
      topH: 210,
      listData: [],
      //  上拉加载配置
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 20 }, // 默认值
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
      isBottom: 20,
      isLoading: false
    }
  },
  computed: {
    btnList() {
      const current = new Date()
      const month = new Date().getMonth()
      const pre = new Date(current.setMonth(current.getMonth() - 1))
      const preMonth = pre.getMonth()
      const pre2 = new Date(current.setMonth(current.getMonth() - 1))
      const pre2Month = pre2.getMonth()
      return [
        {
          label: '本月',
          value: month + 1,
          type: 1
        },
        {
          label: `${preMonth + 1}月`,
          value: preMonth + 1,
          type: 2
        },
        {
          label: `${pre2Month + 1}月`,
          value: pre2Month + 1,
          type: 3
        },
        {
          label: '自定义',
          value: '',
          type: 4
        }
      ]
    }
  },
  onLoad(options) {},
  async onShow() {
    const res = await this.$handleUserLogin()
    if (!res) return
    this.getDataList()
  },
  methods: {
    onMore(item) {
      this.isLoading = true
      const params = this.getParams()
      item.pageNum++
      pageScalperEleAccountCustomerStatApi({
        pageSize: item.pageSize,
        current: item.pageNum,
        eleSiteCode: item.eleSiteCode,
        eleAccount: item.eleAccount,
        endTime: params.endTime,
        beginTime: params.beginTime
      })
        .then(res => {
          if (res.status) {
            this.$nextTick(() => {
              item.scalperEleAccountCustomerStatList.push(res.result.list || [])
            })
          } else {
            uni.showToast({
              title: res.message,
              mask: true,
              icon: 'none'
            })
          }
        })
        .finally(() => {
          this.isLoading = false
        })
    },
    getParams() {
      const year = new Date().getFullYear()
      const month = new Date().getMonth()
      const params = {}
      if (this.selectType === 1) {
        params.beginTime = `${year}-${month + 1 < 10 ? '0' : ''}${month + 1}-01 00:00:00`
        params.endTime = dayjs(new Date()).format('YYYY-MM-DD 23:59:59')
      } else if (this.selectType === 2) {
        // 创建一个新的日期对象，避免修改原始日期
        const previousMonthDate = new Date()
        // 设置月份为前一个月
        const pre = new Date(previousMonthDate.setMonth(previousMonthDate.getMonth() - 1))
        console.log('getParams ===>', pre)
        const preYear = pre.getFullYear()
        const preMonth = pre.getMonth()
        params.beginTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-01 00:00:00`
        params.endTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-${new Date(
          preYear,
          preMonth + 1,
          0
        ).getDate()} 23:59:59`
      } else if (this.selectType === 3) {
        const previousMonthDate = new Date()
        // 设置月份为前一个月
        const pre = new Date(previousMonthDate.setMonth(previousMonthDate.getMonth() - 2))
        console.log('getParams ===>', pre)
        const preYear = pre.getFullYear()
        const preMonth = pre.getMonth()
        params.beginTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-01 00:00:00`
        params.endTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-${new Date(
          preYear,
          preMonth + 1,
          0
        ).getDate()} 23:59:59`
      } else if (this.selectType === 4) {
        params.beginTime = `${this.rangeValue[0]} 00:00:00`
        params.endTime = `${this.rangeValue[1]} 23:59:59`
      }
      params.pageSize = this.pageSize
      params.current = this.pageNum
      return params
    },
    onClickCustomerBill(sheet, customer) {
      uni.navigateTo({
        url: `/my/reconciliationStatement/index?timeType=${this.selectType}&timeRange=${JSON.stringify(
          this.rangeValue
        )}&sheet=${decodeURIComponent(JSON.stringify(sheet))}&customer=${decodeURIComponent(JSON.stringify(customer))}`
      })
    },
    onClickSheetBill(item) {
      uni.navigateTo({
        url: `/my/reconciliationStatement/index?timeType=${this.selectType}&timeRange=${JSON.stringify(
          this.rangeValue
        )}&sheet=${decodeURIComponent(JSON.stringify(item))}`
      })
    },
    onClickBill() {
      uni.navigateTo({
        url: '/my/reconciliationStatement/index'
      })
    },
    /**
     * 快递单号查询
     */
    onCodeSearch() {
      uni.navigateTo({
        url: '/pagesPackage/queryOrderNum/queryOrderNum'
      })
    },
    onClickSheetShare() {
      uni.navigateTo({
        url: '/my/shareSheetList/shareSheetList'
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
      this.getDataList()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    getDay() {
      return dayjs(new Date()).format('YYYY-MM-DD')
    },
    getDataList() {
      console.log('获取列表')
      const params = this.getParams()
      console.log('获取列表params ===>', params)
      uni.showLoading()
      pageScalperEleAccountStatApi(params)
        .then(res => {
          uni.hideLoading({ noConflict: true })
          if (res.status) {
            let content = this.listData
            if (this.pageNum === 1) {
              content = []
            }
            let list = res.list || []
            list = list.map(item => {
              return {
                ...item,
                pageSize: 10,
                pageNum: 1
              }
            })
            this.total = res.total
            content = content.concat(list)
            setTimeout(() => {
              this.listData = content
              console.log('')
              this.mescroll.endByPage(this.listData.length, this.total)
            }, 500)
          } else {
            uni.showToast({
              title: res.message,
              mask: true,
              icon: 'none'
            })
            setTimeout(() => {
              this.mescroll.endByPage(this.listData.length, this.total)
            }, 500)
          }
        })
        .finally(() => {
          uni.hideLoading({ noConflict: true })
        })
      // setTimeout(() => {
      //   this.mescroll.endByPage(1, 1)
      //   // this.mescroll.endByPage(isArr ? list.length : 0, result.total)
      // }, 500)
    },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      console.log(this.rangeValue)
      this.showCalendar = false
      // this.selectType = 1
      this.getDataList()
    },
    reset() {
      this.btnList[3].label = '自定义'
      this.showCalendar = false
      this.selectType = 1
      this.getDataList()
    },
    refreshFilterTime() {
      console.log(this.rangeValue)
      this.btnList[3].label = `${this.rangeValue[0]}~${this.rangeValue[1]}`
      this.showCalendar = false
      this.getDataList()
    },
    maskClick() {},
    setRangeValue() {
      const year = new Date().getFullYear()
      const month = new Date().getMonth()
      console.log(new Date().getDate())
      this.rangeValue = [`${year}-${month + 1}-01`, `${year}-${month + 1}-${new Date().getDate()}`]
      this.btnList[3].label = `${year}-${month + 1}-01~${year}-${month + 1}-${new Date().getDate()}`
    },
    onChangeTab(item) {
      if (item.type !== 4) {
        if (this.selectType === item.type) return
        this.showCalendar = false
        this.btnList[3].label = '自定义'
        this.getDataList()
        //
      } else {
        if (!this.rangeValue || this.rangeValue.length === 0) {
          this.setRangeValue()
        }
        this.showCalendar = true
      }
      this.selectType = item.type
    }
  }
}
</script>

<style scoped lang="scss">
.customer-shipping-invoice {
  background: #f5f8fc;
  padding: 20rpx;
  .tab_list {
    padding: 0 20rpx;
    .items_card {
      padding: 30rpx 28rpx 0 30rpx;
      border-radius: 20rpx;
      background: #ffffff;
      margin-bottom: 20rpx;
      .items_sub_list {
        padding-top: 20rpx;
        &.no-sub {
          padding-bottom: 20rpx;
        }
        .more-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          padding-bottom: 20rpx;
          .more-btn-text {
            font-size: 26rpx;
            color: #999da3;
          }
          .gray-down-icon {
            width: 36rpx;
            height: 36rpx;
          }
        }
        .items_sub_list_col {
          padding: 30rpx 24rpx;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20rpx;
          border-radius: 20rpx;
          background: #f8f9fa;
          .items_sub_list_col_right {
            display: flex;
            align-items: center;
            .send_info {
              padding-right: 13rpx;
              .number {
                font-size: 32rpx;
                font-weight: 500;
                color: #1f2835;
              }
              .send_text {
                font-size: 24rpx;
                padding-top: 6rpx;
                color: #999da3;
              }
            }
            .gray-right-icon {
              width: 36rpx;
              height: 36rpx;
            }
          }
          .items_sub_list_col_left {
            flex: 1;
            display: flex;
            align-items: center;
            .send-icon {
              width: 38rpx;
              height: 38rpx;
            }
            .sub_list_info {
              padding-left: 20rpx;
              .address {
                padding-top: 8rpx;
                font-size: 24rpx;
                color: #999da3;
              }
              .person_info {
                display: flex;
                align-items: center;
                .name {
                  font-size: 32rpx;
                  font-weight: 600;
                  color: #1f2835;
                }
                .mobile {
                  font-size: 28rpx;
                  padding-left: 12rpx;
                  color: #999da3;
                }
              }
            }
          }
        }
      }
      .items_number_info {
        display: flex;
        align-items: center;
        border-radius: 20rpx;
        background: #f5faff;
        padding: 24rpx 0;
        .items_number_info_col {
          width: 33.33%;
          text-align: center;
          .items_number_info_num {
            font-size: 32rpx;
            font-weight: 500;
            color: #1f2835;
          }
          .items_number_info_text {
            padding-top: 8rpx;
            font-size: 24rpx;
            color: #5c626c;
          }
        }
      }
      .items_header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 30rpx;
        .item_header_right {
          display: flex;
          align-items: center;
          .text-btn {
            font-size: 26rpx;
            color: #006aff;
          }
          .blue-right-icon {
            width: 36rpx;
            height: 36rpx;
          }
        }
        .item_header_left {
          display: flex;
          align-items: center;
          .platform-logo {
            width: 46rpx;
            height: 46rpx;
            background-size: 42rpx 42rpx;
          }
          .sheet_info {
            padding-left: 18rpx;
            .sheet_name {
              font-size: 32rpx;
              font-weight: 500;
              color: #1f2835;
            }
            .sheet_account {
              font-size: 24rpx;
              padding-top: 8rpx;
              color: #999da3;
            }
          }
        }
      }
    }
  }
  .tui-dropdownlist-mask {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.6);
    z-index: 9;
    transition: all 0.2s ease-in-out;
    opacity: 0;
    visibility: hidden;
    overflow: hidden;
    &.tui-mask-show {
      opacity: 1;
      visibility: visible;
    }
  }
  .tui-dropdownlist {
    width: 100%;
    height: 900rpx;
    position: absolute;
    background: #fff;
    overflow: hidden;
    box-sizing: border-box;
    // padding-top: 10rpx;
    // padding-bottom: 26rpx;
    left: 0;
    top: 0;
    visibility: hidden;
    transition: all 0.2s ease-in-out;
    z-index: 998;

    &.tui-dropdownlist-show {
      visibility: visible;
    }
  }
  .select-wrap {
    padding: 20rpx 0;
    display: flex;
    align-items: center;
    .select-col {
      padding: 8rpx 32rpx;
      border-radius: 250rpx;
      background: #f2f3f5;
      font-size: 24rpx;
      color: rgba(0, 0, 0, 0.88);
      border: 1rpx solid #f2f3f5;
      margin-right: 20rpx;
      &.active {
        border: 1rpx solid #006aff;
        background: #e6f0ff;
        color: #006aff;
      }
      &.time-range {
        font-size: 20rpx;
      }
    }
  }
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .header-col {
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 20px;
      height: 104rpx;
      width: 226rpx;
      &.bkg1 {
        background: #eeecfd;
      }
      &.bkg2 {
        background: #e0f2fd;
      }
      &.bkg3 {
        background: #fdf0e8;
      }
      .header-col-text {
        font-size: 28rpx;
        font-weight: 500;
        color: #1f2835;
        padding-right: 10rpx;
      }
      .header-col-icon {
        width: 42rpx;
        height: 42rpx;
      }
    }
  }
}
</style>
