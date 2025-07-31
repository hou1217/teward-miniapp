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
        :class="selectType === item.type ? 'active' : ''"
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
        <view class="items_card">
          <view class="items_header">
            <view class="item_header_left">
              <view class="platform-logo platform-logo-2"></view>
              <view class="sheet_info">
                <view class="sheet_name">电子面单名称-网点名称</view>
                <view class="sheet_account">ZTO-8201691458630004 </view>
              </view>
            </view>
            <view class="item_header_right" @tap.prevent.stop="onClickSheetBill">
              <view class="text-btn">查看账单</view>
              <image
                class="blue-right-icon"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/blue-right-arrow-2.png"
              />
            </view>
          </view>
          <view class="items_number_info">
            <view class="items_number_info_col">
              <view class="items_number_info_num">10,000</view>
              <view class="items_number_info_text">面单余额</view>
            </view>
            <view class="items_number_info_col">
              <view class="items_number_info_num">10,000</view>
              <view class="items_number_info_text">客户数量</view>
            </view>
            <view class="items_number_info_col">
              <view class="items_number_info_num">10,000</view>
              <view class="items_number_info_text">发货量</view>
            </view>
          </view>
          <view class="items_sub_list">
            <view class="items_sub_list_col" @tap.prevent.stop="onClickCustomerBill">
              <view class="items_sub_list_col_left">
                <image
                  class="send-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"
                />
                <view class="sub_list_info">
                  <view class="person_info">
                    <view class="name">刘媛媛</view><view class="mobile">188****6378</view></view
                  >
                  <view class="address">绿地大道花溪公园1234号</view>
                </view>
              </view>
              <view class="items_sub_list_col_right">
                <view class="send_info">
                  <view class="number">1000</view>
                  <view class="send_text">发货量</view>
                </view>
                <image
                  class="gray-right-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"
                />
              </view>
            </view>
            <view class="items_sub_list_col">
              <view class="items_sub_list_col_left">
                <image
                  class="send-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"
                />
                <view class="sub_list_info">
                  <view class="person_info">
                    <view class="name">刘媛媛</view><view class="mobile">188****6378</view></view
                  >
                  <view class="address">绿地大道花溪公园1234号</view>
                </view>
              </view>
              <view class="items_sub_list_col_right">
                <view class="send_info">
                  <view class="number">1000</view>
                  <view class="send_text">发货量</view>
                </view>
                <image
                  class="gray-right-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"
                />
              </view>
            </view>
            <view class="items_sub_list_col">
              <view class="items_sub_list_col_left">
                <image
                  class="send-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"
                />
                <view class="sub_list_info">
                  <view class="person_info">
                    <view class="name">刘媛媛</view><view class="mobile">188****6378</view></view
                  >
                  <view class="address">绿地大道花溪公园1234号</view>
                </view>
              </view>
              <view class="items_sub_list_col_right">
                <view class="send_info">
                  <view class="number">1000</view>
                  <view class="send_text">发货量</view>
                </view>
                <image
                  class="gray-right-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"
                />
              </view>
            </view>
            <view class="more-btn">
              <view class="more-btn-text">查看更多</view>
              <image
                class="gray-down-icon"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-down-arrow.png"
              />
            </view>
          </view>
        </view>
        <view class="items_card">
          <view class="items_header">
            <view class="item_header_left">
              <view class="platform-logo platform-logo-2"></view>
              <view class="sheet_info">
                <view class="sheet_name">电子面单名称-网点名称</view>
                <view class="sheet_account">ZTO-8201691458630004 </view>
              </view>
            </view>
            <view class="item_header_right">
              <view class="text-btn">查看账单</view>
              <image
                class="blue-right-icon"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/blue-right-arrow-2.png"
              />
            </view>
          </view>
          <view class="items_number_info">
            <view class="items_number_info_col">
              <view class="items_number_info_num">10,000</view>
              <view class="items_number_info_text">面单余额</view>
            </view>
            <view class="items_number_info_col">
              <view class="items_number_info_num">10,000</view>
              <view class="items_number_info_text">客户数量</view>
            </view>
            <view class="items_number_info_col">
              <view class="items_number_info_num">10,000</view>
              <view class="items_number_info_text">发货量</view>
            </view>
          </view>
          <view class="items_sub_list no-sub">
            <view class="items_sub_list_col">
              <view class="items_sub_list_col_left">
                <image
                  class="send-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"
                />
                <view class="sub_list_info">
                  <view class="person_info">
                    <view class="name">刘媛媛</view><view class="mobile">188****6378</view></view
                  >
                  <view class="address">绿地大道花溪公园1234号</view>
                </view>
              </view>
              <view class="items_sub_list_col_right">
                <view class="send_info">
                  <view class="number">1000</view>
                  <view class="send_text">发货量</view>
                </view>
                <image
                  class="gray-right-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"
                />
              </view>
            </view>
            <view class="items_sub_list_col">
              <view class="items_sub_list_col_left">
                <image
                  class="send-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"
                />
                <view class="sub_list_info">
                  <view class="person_info">
                    <view class="name">刘媛媛</view><view class="mobile">188****6378</view></view
                  >
                  <view class="address">绿地大道花溪公园1234号</view>
                </view>
              </view>
              <view class="items_sub_list_col_right">
                <view class="send_info">
                  <view class="number">1000</view>
                  <view class="send_text">发货量</view>
                </view>
                <image
                  class="gray-right-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"
                />
              </view>
            </view>
            <view class="items_sub_list_col">
              <view class="items_sub_list_col_left">
                <image
                  class="send-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send-icon.png"
                />
                <view class="sub_list_info">
                  <view class="person_info">
                    <view class="name">刘媛媛</view><view class="mobile">188****6378</view></view
                  >
                  <view class="address">绿地大道花溪公园1234号</view>
                </view>
              </view>
              <view class="items_sub_list_col_right">
                <view class="send_info">
                  <view class="number">1000</view>
                  <view class="send_text">发货量</view>
                </view>
                <image
                  class="gray-right-icon"
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-arrow-2.png"
                />
              </view>
            </view>
          </view>
        </view>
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
      listData: [{}],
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
      isBottom: 20
    }
  },
  computed: {
    btnList() {
      const month = new Date().getMonth()
      return [
        {
          label: '本月',
          value: month + 1,
          type: 1
        },
        {
          label: `${month}月`,
          value: month,
          type: 2
        },
        {
          label: `${month - 1}月`,
          value: month - 1,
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
      setTimeout(() => {
        this.mescroll.endByPage(1, 1)
        // this.mescroll.endByPage(isArr ? list.length : 0, result.total)
      }, 500)
    },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      console.log(this.rangeValue)
      this.showCalendar = false
      this.selectType = 1
      this.getDataList()
    },
    reset() {
      this.showCalendar = false
      this.selectType = 1
      this.getDataList()
    },
    refreshFilterTime() {
      console.log(this.rangeValue)
      this.showCalendar = false
      this.getDataList()
    },
    maskClick() {},
    setRangeValue() {
      const year = new Date().getFullYear()
      const month = new Date().getMonth()
      console.log(new Date().getDate())
      this.rangeValue = [`${year}-${month + 1}-01`, `${year}-${month + 1}-${new Date().getDate()}`]
    },
    onChangeTab(item) {
      if (this.selectType === item.type) return
      if (item.type !== 4) {
        this.showCalendar = false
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
