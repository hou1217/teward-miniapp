<template>
  <view class="tab">
    <view class="tui-dropdownlist">
      <view class="option-list-inner">
        <view
          v-for="item in dateTypeList"
          :key="item.type"
          class="time-type-btn"
          :class="{ active: item.type === dateType, fromCheck: true, shrink: item.type === DATA_TYPE.CUSTOMER }"
          @click="setTimeTab(item.type)"
        >
          <text v-if="item.type === DATA_TYPE.CUSTOMER && item.type === dateType && timeName">{{ timeName }}</text>
          <text v-else>{{ item.name }}</text>
        </view>
      </view>
      <view v-if="showCanlender" class="backBlack">
        <view class="datepickwrap">
          <datetime-picker
            v-model="rangeValue"
            type="daterange"
            :maxDays="31"
            :end="endDate"
            :start="startDate"
            :dateType="dateType"
            @maskClick="maskClick"
            @input="refreshFilterTime"
            @reset="reset"
          />
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import datetimePicker from '@/components/kdgj-date-time-picker/datetime-picker/datetime-picker'

const DATA_TYPE = {
  LAST_DAY: 'last_day',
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
    timeType: {
      type: String,
      default: 'custom'
    }
  },
  data() {
    return {
      btnText: '自定义',
      dateType: DATA_TYPE.CUSTOMER,
      showCanlender: false,
      rangeValue: [
        dayjs(new Date())
          .add(-27, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ],
      DATA_TYPE,
      endDate: dayjs(new Date()).format('YYYY-MM-DD'),
      startDate: dayjs(new Date())
        .add(-90, 'day')
        .format('YYYY-MM-DD'),
      dateTypeList: [
        {
          type: DATA_TYPE.LAST_DAY,
          name: '昨天'
        },
        // {
        //   type: DATA_TYPE.TODAY,
        //   name: '今天'
        // },
        {
          type: DATA_TYPE.LAST_WEEK,
          name: '近7天'
        },
        {
          type: DATA_TYPE.LAST_MONTH,
          // name: `${new Date().getMonth()}月`
          name: '近30天'
        },
        {
          type: DATA_TYPE.CUSTOMER,
          name: '自定义'
        }
      ]
    }
  },
  computed: {
    timeName() {
      const obj = this.typeFilter(this.dateType, this.rangeValue) || {}
      return obj.text || '自定义'
    }
  },
  created() {
    const obj = this.typeFilter(this.dateType, this.rangeValue)
    this.$nextTick(() => {
      this.rangeValue = JSON.parse(JSON.stringify(obj.date))
    })
  },
  methods: {
    setTimeTab(type) {
      const obj = this.typeFilter(type, this.rangeValue)
      this.$nextTick(() => {
        this.dateType = type
        this.rangeValue = JSON.parse(JSON.stringify(obj.date))
        this.btnText = obj.text
        this.showCanlender = type === DATA_TYPE.CUSTOMER
        if (type !== DATA_TYPE.CUSTOMER) {
          this.$emit('refreshFilterTime', { rangeValue: this.rangeValue })
        }
      })
    },
    typeFilter(type, range) {
      const format = 'YYYY-MM-DD'
      const today = new Date()
      let text
      let date = JSON.parse(JSON.stringify(range))
      switch (type) {
        case 'last_day':
          text = '昨天'
          date = [
            dayjs(new Date())
              .add(-1, 'day')
              .format(format),
            dayjs(new Date())
              .add(-1, 'day')
              .format(format)
          ]
          break
        case 'today':
          {
            text = '今天'
            const temp = dayjs(today).format(format)
            date = [temp, temp]
          }
          break
        case 'last_week':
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
          text = '近30天'
          date = [
            dayjs(new Date())
              .add(-29, 'day')
              .format(format),
            dayjs(today).format(format)
          ]
          break
        case 'custom':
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
            text = '今天'
            const temp = dayjs(today).format(format)
            date = [temp, temp]
          }
          break
      }
      return { text, date }
    },
    hideDropdownList() {
      this.$emit('hideDropdownList')
    },
    maskClick(e) {
      // console.log('----maskClick事件:', e)
    },
    refreshFilterTime(e) {
      console.log('----refreshFilterTime:', e)
      if (!e) {
        return
      }
      this.showCanlender = false
      this.$emit('refreshFilterTime', { rangeValue: e })
    },
    reset() {
      this.rangeValue = [
        dayjs(new Date())
          .add(-27, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ]
      const obj = this.typeFilter(this.dateType, this.rangeValue)
      this.$nextTick(() => {
        this.showCanlender = false
        this.rangeValue = JSON.parse(JSON.stringify(obj.date))
        this.$emit('refreshFilterTime', { rangeValue: this.rangeValue })
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.tab {
  position: relative;
  width: 750rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  .tui-dropdownlist {
    width: 100%;
    height: auto;
    background: #fff;
    box-sizing: border-box;
    transition: all 0.2s ease-in-out;
    z-index: 998;
    .typesTabs {
      width: 100%;
      height: 282rpx;
      box-sizing: border-box;
      padding: 0 20rpx;
      display: flex;
      flex-wrap: wrap;
      border-top: 1rpx solid #ededed;
      overflow: auto;
      .types-tabs-item {
        width: calc((100% - 80rpx) / 3);
        // width: 223rpx;
        // padding: 0 30rpx;
        height: 64rpx;
        border-radius: 100rpx;
        background: #f2f3f5;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #333333;
        margin-top: 10rpx;
        margin-right: 20rpx;
        font-size: 26rpx;
        &.types-tabs-item-active {
          background: #eaf4ff;
          color: #006aff;
        }
        // &:not(:nth-child(3n + 1)) {
        //   margin-left: 20rpx;
        // }
      }
    }

    .after-btns {
      width: 100%;
      height: 136rpx;
      box-sizing: border-box;
      border-top: 1rpx solid #ededed;
      display: flex;
      align-items: center;
      justify-content: center;
      // margin-top: 20rpx;
      overflow: hidden;
      .after-btns-some {
        width: 300rpx;
        height: 88rpx;
        border-radius: 43rpx;
        box-sizing: border-box;
        font-size: 32rpx;
        font-weight: 500;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .after-btns-reset {
        border: 2rpx solid #006aff;
        color: #006aff;
      }
      .after-btns-sure {
        background: #006aff;
        margin-left: 34rpx;
        color: #fff;
      }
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
      .tui-item-img {
        width: 32rpx;
        height: 32rpx;
      }
    }
    .datepickwrap {
      background: #ffffff;
      width: 100%;
      padding-bottom: 20rpx;
    }
    .backBlack {
      position: absolute;
      top: 82rpx;
      left: 0;
      width: 100%;
      height: 3000rpx;
      background: rgba(0, 0, 0, 0.5);
      z-index: 10;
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
      padding: 20rpx;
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
      &.shrink {
        flex-shrink: 0;
      }
    }
  }
}
</style>
