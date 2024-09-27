<template>
  <view class="tab">
    <view class="tab-one" :class="activeIndex === 0 ? 'active-color' : ''" @tap="switchTab(0)">
      <text class="tab-one-txt">{{ stateName }}</text>
      <view class="arrow" :class="activeIndex === 0 ? 'arrow-up' : ''"></view>
    </view>
    <view class="tab-two ellipsis" :class="activeIndex === 1 ? 'active-color' : ''" @tap="switchTab(1)">
      {{ timeName }}
      <view class="arrow" :class="activeIndex === 1 ? 'arrow-up' : ''"></view>
    </view>
    <view class="tab-one" :class="activeIndex === 2 ? 'active-color' : ''" @tap="switchTab(2)">
      <text class="tab-one-txt">{{ payName }}</text>
      <view class="arrow" :class="activeIndex === 2 ? 'arrow-up' : ''"></view>
    </view>
    <!-- #ifdef MP-ALIPAY -->
    <view class="tab-one" :class="activeIndex === 3 ? 'active-color' : ''" @tap="switchTab(3)">
      <text class="tab-one-txt">{{ chargeName }}</text>
      <view class="arrow" :class="activeIndex === 3 ? 'arrow-up' : ''"></view>
    </view>
    <!-- #endif -->
    <view
      class="tui-dropdownlist"
      :class="[selectH > 0 ? 'tui-dropdownlist-show' : '']"
      :style="{ height: selectH + 'rpx' }"
    >
      <block v-if="activeIndex === 0">
        <view
          v-for="(item, index) in statusArr"
          :key="index"
          class="tui-item"
          :data-index="index"
          @tap.stop="selectStatus"
        >
          <text class="tui-item-txt">{{ item.name }}</text>
          <image
            v-if="item.selected"
            class="tui-item-img"
            src="https://fscdn.zto.com/fs41/M09/8D/C1/CgRReWQRkzaAYfcTAAAHI10q32Y713.png"
            mode="aspectFit"
          />
        </view>
      </block>
      <block v-if="activeIndex === 1">
        <view class="option-list-inner">
          <view
            v-for="item in dateTypeList"
            :key="item.type"
            class="time-type-btn"
            :class="{ active: item.selected, fromCheck: true }"
            @click="switchTypeByUser(item.type)"
          >
            {{ item.type === DATA_TYPE.CUSTOMER && item.type === dateType && timeName ? timeName : item.name }}
          </view>
        </view>
        <block v-if="type === DATA_TYPE.CUSTOMER">
          <datetime-picker
            v-model="rangeValue"
            type="daterange"
            :dateType="dateType"
            @maskClick="maskClick"
            @input="refreshFilterTime"
            @reset="reset"
          />
        </block>
      </block>
      <block v-if="activeIndex === 2">
        <view
          v-for="(item, index) in payTypeArr"
          :key="index"
          class="tui-item"
          :data-index="index"
          @tap.stop="selectPayType"
        >
          <text class="tui-item-txt">{{ item.name }}</text>
          <image
            v-if="item.selected"
            class="tui-item-img"
            src="https://fscdn.zto.com/fs41/M09/8D/C1/CgRReWQRkzaAYfcTAAAHI10q32Y713.png"
            mode="aspectFit"
          />
        </view>
      </block>
      <!-- #ifdef MP-ALIPAY -->
      <block v-if="activeIndex === 3">
        <view
          v-for="(item, index) in chargeTypeArr"
          :key="index"
          class="tui-item"
          :data-index="index"
          @tap.stop="selectChargeType"
        >
          <text class="tui-item-txt">{{ item.name }}</text>
          <image
            v-if="item.selected"
            class="tui-item-img"
            src="https://fscdn.zto.com/fs41/M09/8D/C1/CgRReWQRkzaAYfcTAAAHI10q32Y713.png"
            mode="aspectFit"
          />
        </view>
      </block>
      <!-- #endif -->
    </view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import datetimePicker from '@/components/kdgj-date-time-picker/datetime-picker/datetime-picker'

const DATA_TYPE = {
  TODAY: 'today',
  LAST_WEEK: 'last_week',
  LAST_MONTH: 'last_month',
  CUSTOMER: 'custom',
  PAST_THIRTY_DAY: 'past_thirty_day',
  SEARCHER_ORDER: 'searcher_order'
}
export default {
  components: {
    datetimePicker
  },
  props: {
    chargeName: {
      type: String,
      default: '充值方式'
    },
    chargeType: {
      type: Number,
      default: null
    },
    activeIndex: {
      type: Number,
      default: -1
    },
    selectH: {
      type: Number,
      default: 0
    },
    btnText: {
      type: String,
      default: ''
    },
    type: {
      type: String,
      default: ''
    },
    stateName: {
      type: String,
      default: '充值状态'
    },
    status: {
      type: Number,
      default: null
    },
    payName: {
      type: String,
      default: '结算方式'
    },
    payType: {
      type: Object,
      default: null
    },
    range: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      rangeValue: [],
      DATA_TYPE,
      statusArr: [
        {
          name: '全部',
          status: null,
          selected: true
        },
        {
          name: '待付款',
          status: 1,
          selected: false
        },
        {
          name: '待充号',
          status: 2,
          selected: false
        },
        {
          name: '已充号',
          status: 3,
          selected: false
        },
        {
          name: '退款中',
          status: 4,
          selected: false
        },
        {
          name: '已退款',
          status: 5,
          selected: false
        },
        {
          name: '已取消',
          status: 6,
          selected: false
        },
        {
          name: '已关闭',
          status: 7,
          selected: false
        }
      ],
      payTypeArr: [
        {
          name: '全部',
          payType: null,
          settlementMode: '',
          selected: true
        },
        {
          name: '线下结算',
          payType: 'offlineMonthly',
          settlementMode: 'offlineMonthly',
          selected: false
        },
        {
          name: '现结',
          payType: 'spot',
          settlementMode: 'spot',
          selected: false
        }
      ],
      dateTypeList: [
        {
          type: DATA_TYPE.TODAY,
          name: '今天',
          selected: false
        },
        {
          type: DATA_TYPE.LAST_WEEK,
          name: '近7天',
          selected: false
        },
        {
          type: DATA_TYPE.LAST_MONTH,
          // name: `${new Date().getMonth()}月`
          name: '近31天',
          selected: false
        },
        {
          type: DATA_TYPE.CUSTOMER,
          name: '自定义',
          selected: false
        }
      ],

      chargeTypeArr: [
        {
          name: '全部',
          payType: null,
          settlementMode: '',
          selected: true
        },
        {
          name: '代客充值',
          payType: 'proxy',
          settlementMode: 'proxy',
          selected: false
        },
        {
          name: '直接充值',
          payType: 'notProxy',
          settlementMode: 'notProxy',
          selected: false
        }
      ]
      // tempStatus: [],
      // tempStateName: ''
    }
  },
  computed: {
    timeName() {
      return this.btnText
    }
  },
  watch: {
    type(newval) {
      this.dateType = newval
    },
    range(newval) {
      this.rangeValue = JSON.parse(JSON.stringify(newval))
    },
    status(newVal) {
      this.handleStatus(newVal)
    },
    chargeType(newVal) {
      this.handleChargeType(newVal)
    },
    payType(newVal) {
      this.handlePayType(newVal)
    }
  },
  created() {
    this.handleStatus(this.status)
    this.handleChargeType(this.chargeType)
    this.handlePayType(this.payType)
    this.setTimeTab(this.type)
  },
  methods: {
    switchTab(e) {
      this.$emit('switchTab', e)
    },
    selectStatus(e) {
      const index = e.currentTarget.dataset.index
      const arr = this.statusArr
      let status = null
      for (let i = 0; i < arr.length; i++) {
        if (i === index) {
          arr[i].selected = true
          status = arr[i].status
        } else {
          arr[i].selected = false
        }
      }
      this.statusArr = arr
      const stateName = arr[index].name
      const selectH = 0
      this.$emit('selectStatus', { stateName, selectH, status })
    },
    selectPayType(e) {
      const index = e.currentTarget.dataset.index
      const arr = this.payTypeArr
      let payType = null
      for (let i = 0; i < arr.length; i++) {
        if (i === index) {
          arr[i].selected = true
          payType = arr[i].payType
        } else {
          arr[i].selected = false
        }
      }
      this.payTypeArr = arr
      const payName = arr[index].name
      const selectH = 0
      this.$emit('selectPayType', { payName, selectH, payType })
    },
    switchTypeByUser(e) {
      switch (e) {
        case DATA_TYPE.TODAY:
          break
        case DATA_TYPE.LAST_WEEK:
          break
        case DATA_TYPE.LAST_MONTH:
          break
        case DATA_TYPE.CUSTOMER:
          break
        default:
          break
      }
      this.setTimeTab(e)
      this.$emit('switchTypeByUser', e)
    },
    handleStatus(newVal) {
      const arr = this.statusArr
      arr.forEach(element => {
        if (Number(element.status) === Number(newVal)) {
          element.selected = true
        } else {
          element.selected = false
        }
      })
      this.statusArr = JSON.parse(JSON.stringify(arr))
    },
    handleChargeType(newVal) {
      const arr = this.chargeTypeArr
      arr.forEach(element => {
        if (element.payType === newVal) {
          element.selected = true
        } else {
          element.selected = false
        }
      })
      this.chargeTypeArr = JSON.parse(JSON.stringify(arr))
    },
    handlePayType(newVal) {
      const arr = this.payTypeArr
      arr.forEach((element, index) => {
        if (`${element.payType}` === `${newVal}`) {
          element.selected = true
        } else {
          element.selected = false
        }
      })
      this.payTypeArr = JSON.parse(JSON.stringify(arr))
    },
    setTimeTab(type) {
      const arr = this.dateTypeList
      for (let i = 0; i < arr.length; i++) {
        const obj = arr[i]
        if (obj.type === type) {
          obj.selected = true
        } else {
          obj.selected = false
        }
      }
      const obj = this.typeFilter(type, this.rangeValue)
      this.$nextTick(() => {
        this.dateTypeList = JSON.parse(JSON.stringify(arr))
        this.dateType = type
        this.rangeValue = JSON.parse(JSON.stringify(obj.date))
      })
    },
    typeFilter(type, range) {
      const format = 'YYYY-MM-DD'
      const today = new Date()
      let date = JSON.parse(JSON.stringify(range))
      switch (type) {
        case 'today':
          {
            const temp = dayjs(today).format(format)
            date = [temp, temp]
          }
          break
        case 'last_week':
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
          date = [
            dayjs(new Date())
              .add(-30, 'day')
              .format(format),
            dayjs(today).format(format)
          ]
          break
        case 'custom':
          break
        default:
          {
            selectH = 0
            const temp = dayjs(today).format(format)
            date = [temp, temp]
          }
          break
      }
      return { date }
    },
    hideDropdownList() {
      this.$emit('hideDropdownList')
    },
    maskClick(e) {
      // console.log('----maskClick事件:', e)
    },
    refreshFilterTime(e) {
      // console.log('----refreshFilterTime:', e)
      if (!e) {
        return
      }
      this.$emit('refreshFilterTime', { e, type: this.dateType, selectH: 0 })
    },
    reset() {
      this.setTimeTab('last_week')
      this.$emit('reset')
    },
    selectChargeType(e) {
      const index = e.currentTarget.dataset.index
      const arr = this.chargeTypeArr
      let chargeType = null
      for (let i = 0; i < arr.length; i++) {
        if (i === index) {
          arr[i].selected = true
          chargeType = arr[i].payType
        } else {
          arr[i].selected = false
        }
      }
      this.chargeTypeArr = arr
      const chargeName = arr[index].name
      const selectH = 0
      this.$emit('selectChargeType', { chargeName, selectH, chargeType })
    }
  }
}
</script>
<style lang="scss" scoped>
.tab {
  position: relative;
  width: 750rpx;
  height: 90rpx;
  box-sizing: border-box;
  padding: 11rpx 0;
  display: flex;
  align-items: center;
  .tab-one {
    flex: 1;
    height: 68rpx;
    display: flex;
    align-items: center;
    font-size: 28rpx;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #333333;
    line-height: 68rpx;
    text-align: center;
    justify-content: center;
    .tab-one-txt {
      max-width: 300rpx;
      //超出隐藏
      overflow-x: hidden;
      //溢出显示
      text-overflow: ellipsis;
      //文本一行不换行直到遇到换行符
      white-space: nowrap;
    }
  }

  .tab-two {
    flex: 1;
    width: calc(100% / 4);
    height: 68rpx;
    display: flex;
    align-items: center;
    font-size: 28rpx;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #333333;
    line-height: 68rpx;
    text-align: center;
    justify-content: center;

    &.ellipsis {
      /* 强制转换成一行显示 */
      white-space: nowrap;
      /* 去除超出盒子的文本 */
      overflow: hidden;
      /* 省略超出盒子的文本 */
      text-overflow: ellipsis;
    }
    .arrow {
      margin-left: 1px !important;
    }
  }
  .active-color {
    color: #006aff;
  }
  .arrow {
    width: 0;
    height: 0;
    border-top: 10rpx solid #b3b3b3;
    border-left: 10rpx solid transparent;
    border-right: 10rpx solid transparent;
    border-bottom: none;
    margin-left: 20rpx;
    &.arrow-up {
      border-top: 10rpx solid #006aff;
      transform: rotate(180deg);
    }
  }
  .tui-dropdownlist {
    width: 100%;
    position: absolute;
    background: #fff;
    overflow: hidden;
    box-sizing: border-box;
    // padding-top: 10rpx;
    // padding-bottom: 26rpx;
    left: 0;
    top: 90rpx;
    visibility: hidden;
    transition: all 0.2s ease-in-out;
    z-index: 998;
    &.tui-dropdownlist-show {
      visibility: visible;
    }
    .tui-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 112rpx;
      border-bottom: 1rpx solid #ededed;
      padding: 0 40rpx;
      font-size: 28rpx;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #333333;
      line-height: 112px;
      &:last-child {
        border-bottom: none;
      }
      .tui-item-txt {
      }
      .tui-item-img {
        width: 32rpx;
        height: 32rpx;
      }
    }

    .uni-date-changed {
      padding-top: 12rpx;
      height: 80rpx;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      .regainPay {
        width: 300rpx;
        height: 80rpx;
        box-sizing: border-box;
        border-radius: 40rpx;
        border: 2rpx solid #0659ee;
        background: #fff;
        font-size: 32rpx;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #0659ee;
        line-height: 78rpx;
        text-align: center;
        margin-right: 34rpx;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .uni-datetime-picker--btn {
        width: 300rpx;
        height: 80rpx;
        box-sizing: border-box;
        border-radius: 40rpx;
        background: #0659ee;
        font-size: 32rpx;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #fff;
        line-height: 80rpx;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }

    .option-list-inner {
      padding: 10rpx 20rpx;
      display: flex;
      justify-content: space-between;
      align-items: center;
      overflow: visible;
    }
    .time-type-btn {
      font-size: 24rpx;
      line-height: 60rpx;
      padding: 0rpx 30rpx;
      box-sizing: border-box;
      text-align: center;
      border-radius: 30rpx;
      color: #333;
      background: #f3f3f3;

      &.fromCheck {
        padding: 0;
        margin: 0 5rpx;
        width: 170rpx;
      }

      &.active {
        color: #006aff;
        background: rgb(238, 246, 255);
      }
    }
  }
}
</style>
