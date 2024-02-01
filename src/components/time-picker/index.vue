<template>
  <view class="container" @touchmove.stop.prevent="moveHandle">
    <!-- 星期 -->
    <!--    提示条-->

    <view class="week">
      <view
        v-for="(item, index) in weekData"
        :key="index"
        class="week-item"
        :class="{ 'week-end': index === 0 || index === 6 }"
        >{{ item }}</view
      >
    </view>
    <scroll-view class="month" scroll-y="true" :style="{ height: monthHeight + 'rpx' }" :scroll-into-view="scrollId">
      <!-- 月数据 -->
      <!-- 年月  -->

      <view v-for="(itemList, oneIndex) in bigList" :id="'date_' + oneIndex" :key="oneIndex" class="date-wrap">
        <view class="years-title">
          <text>{{ `${itemList[oneIndex].date.getFullYear()}年${itemList[oneIndex].date.getMonth() + 1}月` }}</text>
        </view>
        <view class="space" :style="{ width: 98.56 * itemList[oneIndex].firstDay + 'rpx' }"></view>
        <view class="big-back">{{ itemList[oneIndex].date.getMonth() + 1 }}</view>
        <view
          v-for="(item, twoIndex) in itemList"
          :key="twoIndex"
          class="date-item"
          :class="{
            'other-month': item.otherMonth,
            'disabled-date': item.disabled,
            'week-blue': !item.disabled && item.weekend,
            'shallow-gray': item.shallowGray,
            'shallow-blue': item.shallowBlue,
            'deep-blue': item.deepBlue,
            'left-radius': (twoIndex === 0 && !item.deepBlue) || (item.shallowBlue && item.sunday),
            'right-radius': (twoIndex === itemList.length - 1 && !item.deepBlue) || (item.shallowBlue && item.saturday)
          }"
          @tap="chooseDate(item, oneIndex, item.id)"
        >
          <!--之前这个逻辑可行-->
          <text v-if="!Boolean(item.otherMonth)">
            {{ item.date | dateFormatter('DD') }}
          </text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import isBetween from 'dayjs/plugin/isBetween'
import { mapState } from 'vuex'
import { showToast, getClientTitleBarInfo } from '../../utils/util.js'

const format = 'YYYY-MM-DD'

dayjs.extend(isBetween)
export default {
  name: 'datePicker',
  props: {
    value: {
      type: Array,
      required: true
    },
    minDate: {
      type: String,
      required: true
    },
    maxDate: {
      type: String,
      required: true
    },
    checkType: {
      type: String,
      default: ''
    },
    themeColor: {
      type: String
    },
    lighterThemeColor: {
      type: String
    }
  },
  data() {
    const date = dayjs(new Date())
    return {
      startDate: null,
      endDate: null,
      minDateObj: dayjs(this.minDate),
      maxDateObj: dayjs(this.maxDate),
      curYear: date.year(),
      curMonth: date.month(),
      dateList: [],
      weekData: ['日', '一', '二', '三', '四', '五', '六'],
      bigList: [],
      scrollId: 'date_0',
      monthHeight: 530
    }
  },
  computed: {},
  watch: {
    value(value) {
      this.init(value)
    }
  },
  mounted() {
    this.getSixDateList()
    // 在组件移除后，重新渲染组件
    this.setMonthHeight()
  },
  methods: {
    moveHandle() {
      return false
    },
    init(value) {
      if (value && value.length) {
        let dates = JSON.parse(JSON.stringify(value))
        dates = dates.map(date => {
          return date ? date.replace(/\./g, '-') : date
        })
        this.startDate = dates[0] ? dayjs(dates[0]) : null
        this.endDate = dates[1] ? dayjs(dates[1]) : null
      } else {
        // 支付宝,百度重置时数据不清空处理
        this.startDate = null
        this.endDate = null
      }
    },
    chooseDate(dateObj, index, id) {
      if (dateObj.otherMonth || dateObj.disabled) {
        return
      }
      if (this.checkType === 'day') {
        this.startDate = dayjs(dateObj.date)
        this.endDate = dayjs(dateObj.date)
        this.$emit('search', [this.startDate.format(format), this.endDate.format(format)])
      } else {
        // 开始日期，结束日期都选过了，或者都没选的情况下，点击日期，设置的是开始日期
        if (this.endDate || (!this.startDate && !this.endDate)) {
          this.reset()
          this.addUnChoice(dateObj, index, id)
          this.startDate = dayjs(dateObj.date)
          this.endDate = null
          const dateStr = this.startDate.format(format)
          // this.$emit('input', [dateStr, null])
        } else {
          // 如果选择结束日期时，结束日期比开始日期要小，两者需要调换
          const endDate = dayjs(dateObj.date)
          if (endDate.isBefore(this.startDate)) {
            this.endDate = this.startDate
            this.startDate = endDate
          } else {
            this.endDate = endDate
          }
          this.addUnChoice(dateObj, index, id)
          this.addShallowBlue(this.startDate, this.endDate)
          // this.$emit('input', [this.startDate.format(format), this.endDate.format(format)])
          this.$emit('search', [this.startDate.format(format), this.endDate.format(format)])
        }
        setTimeout(() => {
          const date = dayjs(dateObj.date)
          this.switchMonth(date.year(), date.month())
        }, 0)
      }
    },
    // 选中背景色
    addUnChoice(dateObj, index, id) {
      dateObj.deepBlue = true
    },
    // 选中区间背景色
    addShallowBlue(startDate, endDate) {
      const startTime = startDate.format(format)
      const endTime = endDate.format(format)
      const startTimestamp = new Date(startTime).getTime()
      const endTimestamp = new Date(endTime).getTime()
      // 如果结束时间和开始时间的差小于86400000则说明用户选的是同一天或者是相邻的一天 不做背景处理
      if (endTimestamp - startTimestamp > 86400000) {
        const choiceList = []
        for (let i = 0; i < this.bigList.length; i++) {
          for (let j = 0; j < this.bigList[i].length; j++) {
            if (
              this.bigList[i][j].date.getTime() > startTimestamp &&
              this.bigList[i][j].date.getTime() < endTimestamp - 86400000
            ) {
              this.bigList[i][j].shallowBlue = true
              choiceList.push(this.bigList[i][j])
            }
          }
        }
        // 如果超过31则提示
        if (choiceList.length + 2 > 31) {
          showToast('选择范围不能超过31天')
          this.$emit('clear')
          this.reset()
        }
      }
    },
    // 重置
    reset() {
      const bigList = this.bigList
      for (let i = 0; i < bigList.length; i++) {
        for (let j = 0; j < bigList[i].length; j++) {
          bigList[i][j].deepBlue = false
          bigList[i][j].shallowBlue = false
        }
      }
    },
    switchMonth(year, month) {
      this.curYear = year
      this.curMonth = month
      this.dateList = this.getDateList(year, month)
    },
    // 获取当前时间开始的前六个月
    getSixDateList() {
      const bigList = this.bigList
      for (let i = 0; i < 7; i++) {
        const date = new Date(this.curYear, this.curMonth - i, 1)
        const year = date.getFullYear()
        const month = date.getMonth()
        const testList = this.getDateList(year, month)
        this.bigList.unshift(testList)
      }
      for (let i = 0; i < bigList.length; i++) {
        for (let j = 0; j < bigList[i].length; j++) {
          // bigList[i][j].deepBlue = false
          // bigList[i][j].shallowBlue = false
          const week = new Date(dayjs(bigList[i][j].date).format(format)).getDay()
          if (week === 0 || week === 6) {
            bigList[i][j].weekend = true
            if (week === 0) {
              bigList[i][j].sunday = true
            } else if (week === 6) {
              bigList[i][j].saturday = true
            }
          }
        }
      }
      // 说明之前选过时间
      if (this.value && this.value.length > 0) {
        const startTime = new Date(this.value[0]).getTime() - 86400000
        const endTime = new Date(this.value[1]).getTime()
        const choiceYet = []
        for (let i = 0; i < this.bigList.length; i++) {
          for (let j = 0; j < this.bigList[i].length; j++) {
            // 开始时间
            if (this.bigList[i][j].date.getTime() > startTime && this.bigList[i][j].date.getTime() < endTime) {
              this.bigList[i][j].shallowBlue = true
              choiceYet.push(this.bigList[i][j])
              // 定位到所选月分的开始月
              if (this.bigList[i][j].date.getTime() - startTime <= 86400000) {
                this.scrollId = `date_${i}`
              }
            }
          }
        }
        choiceYet.forEach((item, index) => {
          if (index === 0 || index === choiceYet.length - 1) {
            item.deepBlue = true
          }
        })
        // 未选日期,则定位到最近一个月
      } else {
        this.scrollId = 'date_6'
      }
      // this.setMonthHeight()
    },
    // 设置month高度
    setMonthHeight() {
      const that = this
      const height = getClientTitleBarInfo()
      uni.getSystemInfo({
        success(res) {
          let barHeight = 0
          const screenHeight = res.windowHeight * (750 / res.windowWidth)
          // #ifdef  MP-WEIXIN
          if (screenHeight % 1 === 0) {
            barHeight = height.totalBarHeight + 545
          } else {
            barHeight = height.totalBarHeight + 525
          }
          that.monthHeight = screenHeight - barHeight
          // #endif
          // #ifdef  MP-ALIPAY || MP-BAIDU
          if (screenHeight % 1 === 0) {
            barHeight = height.totalBarHeight + 550
          } else {
            barHeight = height.totalBarHeight + 530
          }
          that.monthHeight = screenHeight - barHeight
          // #endif
        }
      })
    },
    getDateList(year, month) {
      // console.log(year, month, '---传过来---')
      const allDate = []
      // 最后一天
      const lastDate = new Date(year, month + 1, 0)
      // 第一天
      const firstDate = new Date(year, month, 1)
      // 最后一天星期
      // const lastDay = lastDate.getDay()
      // 第一天星期
      const firstDay = firstDate.getDay()
      // console.log(firstDay, '第一天星期')
      // const allDay = Array.from({ length: lastDate.getDate() }).map((_, index) => {
      //   return index + 1
      // })
      // 上个月的日期
      // for (let i = firstDay - 1; i >= 0; i--) {
      //   allDate.push({
      //     otherMonth: true,
      //     date: new Date(year, month, -i)
      //   })
      // }
      // 当月的日期
      for (let i = 1, l = lastDate.getDate(); i <= l; i++) {
        const date = new Date(year, month, i, 0, 0, 0, 0)
        allDate.push({
          otherMonth: false,
          disabled: !dayjs(date).isBetween(this.minDate, this.maxDate, null, '[]'),
          date,
          firstDay,
          id: i,
          deepBlue: false,
          shallowBlue: false,
          shallowGray: false,
          weekend: false,
          saturday: false,
          sunday: false
        })
      }
      // 下个月的日期
      // for (let i = 1, l = 7 - lastDay; i < l; i++) {
      //   allDate.push({
      //     otherMonth: true,
      //     date: new Date(year, month, lastDate.getDate() + i)
      //   })
      // }
      // console.log('allDate--->>', allDate[0].date.getFullYear() + '年', allDate[0].date.getMonth() + '月')
      // console.log('allDate--->>', allDate)
      return allDate
    }
  }
}
</script>

<style scoped lang="scss">
@import '@/scss/themeVar.scss';

.header {
  display: flex;
  align-items: center;
  color: $--color-black;
}

.date-notice {
  display: flex;
  align-items: center;
  padding: 16rpx 39rpx;
  background-color: #fff3e8;
  color: #ff8102;
  font-size: 24rpx;
  height: 66rpx;
  box-sizing: border-box;
}

.space {
  height: 78rpx;
}

.date-wrap {
  display: flex;
  flex-wrap: wrap;
  padding: 20rpx 30rpx 20rpx 30rpx;
  position: relative;
  margin-top: 20rpx;

  .years-title {
    position: absolute;
    top: -20rpx;
    left: 275rpx;
    width: 200rpx;
    text-align: center;
    font-size: 34rpx;
    font-weight: bold;
    color: #00162e;
  }
}

.big-back {
  width: 300rpx;
  height: 300rpx;
  z-index: -500;
  position: absolute;
  top: 50rpx;
  left: 225rpx;
  font-size: 300rpx;
  text-align: center;
  font-weight: bold;
  color: #f4faff;
}

.date-item {
  margin: 10rpx 0;
  text-align: center;
  width: 98.56rpx;
  height: 78rpx;
  line-height: 78rpx;
  font-size: 30rpx;
  color: $--color-black;
  font-weight: 500;
}

.disabled-date {
  color: $--color-text-secondary;
}

.shallow-gray {
  color: $--color-text-secondary;
}

.week-blue {
  color: #0279ff;
}

.shallow-blue {
  background: #d1f0ff;
}

.deep-blue {
  -webkit-transform: scale(1.1);
  background: linear-gradient(90deg, #00d3ff 0%, #00adff 100%);
  border-radius: 20rpx;
  color: #fff;
  font-size: 28rpx;
}

.left-radius {
  border-top-left-radius: 20rpx;
  border-bottom-left-radius: 20rpx;
}

.right-radius {
  border-top-right-radius: 20rpx;
  border-bottom-right-radius: 20rpx;
}

.active-date {
  background: $--color-primary;
  color: $--color-white;
  border-radius: 8rpx;
}

.in-range-date {
  margin: 8rpx 0;
  height: 70rpx;
  line-height: 70rpx;
  background: #d6e9ff;
}

.other-month {
  background: transparent;
}

.week {
  display: flex;
  color: $--color-black;
  padding: 2rpx 30rpx;
  background: #f5f5f5;

  .week-end {
    color: #0279ff;
  }
}

.week-item {
  height: 60rpx;
  line-height: 60rpx;
  font-size: 28rpx;
  width: 98.56rpx;
  text-align: center;
}
</style>
