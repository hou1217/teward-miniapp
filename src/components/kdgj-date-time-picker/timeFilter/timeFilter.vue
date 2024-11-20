<template>
  <view class="time-filter">
    <view class="uni-calendar__header">
      <view v-if="left" class="uni-calendar__header-btn-box" @click.stop="pre">
        <view class="uni-calendar__header-btn uni-calendar--left"></view>
      </view>
      <picker mode="date" :value="date" fields="month" @change="bindDateChange">
        <text class="uni-calendar__header-text">{{
          (nowDate.year || '') + yearText + (nowDate.month || '') + monthText
        }}</text>
      </picker>
      <view v-if="right" class="uni-calendar__header-btn-box" @click.stop="next">
        <view class="uni-calendar__header-btn uni-calendar--right"></view>
      </view>
      <view v-if="!insert" class="dialog-close" @click="clean">
        <view class="dialog-close-plus" data-id="close"></view>
        <view class="dialog-close-plus dialog-close-rotate" data-id="close"></view>
      </view>
    </view>

    <view class="uni-calendar__box">
      <view v-if="showMonth" class="uni-calendar__box-bg">
        <text class="uni-calendar__box-bg-text">{{ nowDate.month }}</text>
      </view>
      <view class="uni-calendar__weeks" style="padding-bottom: 7px;">
        <view class="uni-calendar__weeks-day">
          <text class="uni-calendar__weeks-day-text wsk">{{ SUNText }}</text>
        </view>
        <view class="uni-calendar__weeks-day">
          <text class="uni-calendar__weeks-day-text">{{ MONText }}</text>
        </view>
        <view class="uni-calendar__weeks-day">
          <text class="uni-calendar__weeks-day-text">{{ TUEText }}</text>
        </view>
        <view class="uni-calendar__weeks-day">
          <text class="uni-calendar__weeks-day-text">{{ WEDText }}</text>
        </view>
        <view class="uni-calendar__weeks-day">
          <text class="uni-calendar__weeks-day-text">{{ THUText }}</text>
        </view>
        <view class="uni-calendar__weeks-day">
          <text class="uni-calendar__weeks-day-text">{{ FRIText }}</text>
        </view>
        <view class="uni-calendar__weeks-day">
          <text class="uni-calendar__weeks-day-text wsk">{{ SATText }}</text>
        </view>
      </view>
      <view v-for="(item, weekIndex) in weeks" :key="weekIndex" class="uni-calendar__weeks">
        <view v-for="(weeks, weeksIndex) in item" :key="weeksIndex" class="uni-calendar__weeks-item">
          <calendar-item
            class="uni-calendar-item--hook"
            :weeks="weeks"
            :calendar="calendar"
            :selected="selected"
            :lunar="lunar"
            :checkHover="range"
            @change="choiceDate"
            @handleMouse="handleMouse"
          >
          </calendar-item>
        </view>
      </view>
    </view>
    <!-- v-if="!insert && range && tempRange && tempRange.before && tempRange.after" -->
    <view class="footer">
      <view class="timeShow">
        已选
        {{ tempRange.before }} ~ {{ tempRange.after }}
      </view>
      <view class="uni-date-changed uni-date-btn--ok">
        <view class="regainPay" @click="reset">
          <text>重置</text>
        </view>
        <view class="uni-datetime-picker--btn" @click="confirm">
          <text>{{ confirmText }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import Calendar from './calendar.js'
import calendarItem from '../calendar-item/calendar-item'

export default {
  components: {
    calendarItem
  },
  props: {
    dateType: {
      type: String,
      default: ''
    },
    date: {
      type: String,
      default: ''
    },
    defTime: {
      type: [String, Object],
      default: ''
    },
    selectableTimes: {
      type: [Object],
      default() {
        return {}
      }
    },
    selected: {
      type: Array,
      default() {
        return []
      }
    },
    lunar: {
      type: Boolean,
      default: false
    },
    startDate: {
      type: String,
      default: ''
    },
    endDate: {
      type: String,
      default: ''
    },
    range: {
      type: Boolean,
      default: false
    },
    typeHasTime: {
      type: Boolean,
      default: false
    },
    insert: {
      type: Boolean,
      default: true
    },
    showMonth: {
      type: Boolean,
      default: true
    },
    clearDate: {
      type: Boolean,
      default: true
    },
    left: {
      type: Boolean,
      default: true
    },
    right: {
      type: Boolean,
      default: true
    },
    checkHover: {
      type: Boolean,
      default: true
    },
    hideSecond: {
      type: [Boolean],
      default: false
    },
    pleStatus: {
      type: Object,
      default() {
        return {
          before: '',
          after: '',
          data: [],
          fulldate: ''
        }
      }
    }
  },
  data() {
    return {
      show: false,
      weeks: [],
      calendar: {},
      nowDate: '',
      aniMaskShow: false,
      firstEnter: true,
      time: '',
      timeRange: {
        startTime: '',
        endTime: ''
      },
      tempSingleDate: '',
      tempRange: {
        before: '',
        after: ''
      }
    }
  },
  computed: {
    reactStartTime() {
      const activeDate = this.range ? this.tempRange.before : this.calendar.fullDate
      const res = activeDate === this.startDate ? this.selectableTimes.start : ''
      return res
    },
    reactEndTime() {
      const activeDate = this.range ? this.tempRange.after : this.calendar.fullDate
      const res = activeDate === this.endDate ? this.selectableTimes.end : ''
      return res
    },
    /**
     * for i18n
     */
    selectDateText() {
      return '选择日期时间'
    },
    startDateText() {
      return this.startPlaceholder || '开始日期'
    },
    endDateText() {
      return this.endPlaceholder || '结束日期'
    },
    okText() {
      return '确定'
    },
    yearText() {
      return '年'
    },
    monthText() {
      return '月'
    },
    MONText() {
      return '一'
    },
    TUEText() {
      return '二'
    },
    WEDText() {
      return '三'
    },
    THUText() {
      return '四'
    },
    FRIText() {
      return '五'
    },
    SATText() {
      return '六'
    },
    SUNText() {
      return '日'
    },
    confirmText() {
      return '确认'
    }
  },
  watch: {
    date: {
      immediate: true,
      handler(newVal, oldVal) {
        if (!this.range) {
          this.tempSingleDate = newVal
          setTimeout(() => {
            this.init(newVal)
          }, 100)
        }
      }
    },
    defTime: {
      immediate: true,
      handler(newVal, oldVal) {
        if (!this.range) {
          this.time = newVal
        } else {
          // console.log('-----', newVal);
          this.timeRange.startTime = newVal.start
          this.timeRange.endTime = newVal.end
        }
      }
    },
    startDate(val) {
      this.cale.resetSatrtDate(val)
      this.cale.setDate(this.nowDate.fullDate)
      this.weeks = this.cale.weeks
    },
    endDate(val) {
      this.cale.resetEndDate(val)
      this.cale.setDate(this.nowDate.fullDate)
      this.weeks = this.cale.weeks
    },
    selected(newVal) {
      this.cale.setSelectInfo(this.nowDate.fullDate, newVal)
      this.weeks = this.cale.weeks
    },
    pleStatus: {
      immediate: true,
      handler(newVal, oldVal) {
        const { before, after, fulldate, which } = newVal
        this.tempRange.before = before
        this.tempRange.after = after
        setTimeout(() => {
          if (fulldate) {
            this.cale.setHoverMultiple(fulldate)
            if (before && after) {
              this.cale.lastHover = true
              if (this.rangeWithinMonth(after, before)) return
              this.setDate(before)
            } else {
              this.cale.setMultiple(fulldate)
              this.setDate(this.nowDate.fullDate)
              this.calendar.fullDate = ''
              this.cale.lastHover = false
            }
          } else {
            this.cale.setDefaultMultiple(before, after)
            if (which === 'left') {
              this.setDate(before)
              this.weeks = this.cale.weeks
            } else {
              this.setDate(after)
              this.weeks = this.cale.weeks
            }
            this.cale.lastHover = true
          }
        }, 16)
      }
    }
  },
  created() {
    // 获取日历方法实例
    this.cale = new Calendar({
      // date: new Date(),
      selected: this.selected,
      startDate: this.startDate,
      endDate: this.endDate,
      range: this.range
      // multipleStatus: this.pleStatus
    })
    // 选中某一天
    // this.cale.setDate(this.date)
    this.init(this.date)
    // this.setDay
    // this.open()
  },
  mounted() {},
  methods: {
    leaveCale() {
      this.firstEnter = true
    },
    handleMouse(weeks) {
      if (weeks.disable) return
      if (this.cale.lastHover) return
      const { before, after } = this.cale.multipleStatus
      if (!before) return
      this.calendar = weeks
      // 设置范围选
      this.cale.setHoverMultiple(this.calendar.fullDate)
      this.weeks = this.cale.weeks
      // hover时，进入一个日历，更新另一个
      if (this.firstEnter) {
        this.$emit('firstEnterCale', this.cale.multipleStatus)
        this.firstEnter = false
      }
    },
    rangeWithinMonth(A, B) {
      const [yearA, monthA] = A.split('-')
      const [yearB, monthB] = B.split('-')
      return yearA === yearB && monthA === monthB
    },

    // 取消穿透
    clean() {
      this.close()
    },

    clearCalender() {
      if (this.range) {
        this.timeRange.startTime = ''
        this.timeRange.endTime = ''
        this.tempRange.before = ''
        this.tempRange.after = ''
        this.cale.multipleStatus.before = ''
        this.cale.multipleStatus.after = ''
        this.cale.multipleStatus.data = []
        this.cale.lastHover = false
      } else {
        this.time = ''
        this.tempSingleDate = ''
      }
      this.calendar.fullDate = ''
      this.setDate()
    },

    bindDateChange(e) {
      const value = `${e.detail.value}-1`
      this.init(value)
    },
    /**
     * 初始化日期显示
     * @param {Object} date
     */
    init(date) {
      this.cale.setDate(date)
      this.weeks = this.cale.weeks
      this.calendar = this.cale.getInfo(date)
      this.nowDate = this.calendar
    },
    // choiceDate(weeks) {
    // 	if (weeks.disable) return
    // 	this.calendar = weeks
    // 	// 设置多选
    // 	this.cale.setMultiple(this.calendar.fullDate, true)
    // 	this.weeks = this.cale.weeks
    // 	this.tempSingleDate = this.calendar.fullDate
    // 	this.tempRange.before = this.cale.multipleStatus.before
    // 	this.tempRange.after = this.cale.multipleStatus.after
    // 	this.change()
    // },
    /**
     * 打开日历弹窗
     */
    open() {
      // 弹窗模式并且清理数据
      if (this.clearDate && !this.insert) {
        this.cale.cleanMultipleStatus()
        // this.cale.setDate(this.date)
        this.init(this.date)
      }
      this.show = true
      this.$nextTick(() => {
        setTimeout(() => {
          this.aniMaskShow = true
        }, 50)
      })
    },
    /**
     * 关闭日历弹窗
     */
    close() {
      this.aniMaskShow = false
      this.$nextTick(() => {
        setTimeout(() => {
          this.show = false
          this.$emit('close')
        }, 300)
      })
    },
    /**
     * 确认按钮
     */
    confirm() {
      this.setEmit('confirm')
      this.close()
    },
    /**
     * 变化触发
     */
    change() {
      if (!this.insert) return
      this.setEmit('change')
    },
    /**
     * 选择月份触发
     */
    monthSwitch() {
      const { year, month } = this.nowDate
      this.$emit('monthSwitch', {
        year,
        month: Number(month)
      })
    },
    /**
     * 派发事件
     * @param {Object} name
     */
    setEmit(name) {
      const { year, month, date, fullDate, lunar, extraInfo } = this.calendar
      this.$emit(name, {
        range: this.cale.multipleStatus,
        year,
        month,
        date,
        time: this.time,
        timeRange: this.timeRange,
        fulldate: fullDate,
        lunar,
        extraInfo: extraInfo || {}
      })
    },
    /**
     * 选择天触发
     * @param {Object} weeks
     */
    choiceDate(weeks) {
      if (weeks.disable) return
      this.calendar = weeks
      this.calendar.userChecked = true
      // 设置多选
      this.cale.setMultiple(this.calendar.fullDate, true)
      this.weeks = this.cale.weeks
      this.tempSingleDate = this.calendar.fullDate
      this.tempRange.before = this.cale.multipleStatus.before
      this.tempRange.after = this.cale.multipleStatus.after
      this.change()
    },
    /**
     * 回到今天
     */
    backtoday() {
      const date = this.cale.getDate(new Date()).fullDate
      // this.cale.setDate(date)
      this.init(date)
      this.change()
    },
    /**
     * 比较时间大小
     */
    dateCompare(startDate, endDate) {
      // 计算截止时间
      startDate = new Date(startDate.replace('-', '/').replace('-', '/'))
      // 计算详细项的截止时间
      endDate = new Date(endDate.replace('-', '/').replace('-', '/'))
      if (startDate <= endDate) {
        return true
      }
      return false
    },
    /**
     * 上个月
     */
    pre() {
      const preDate = this.cale.getDate(this.nowDate.fullDate, -1, 'month').fullDate
      this.setDate(preDate)
      this.monthSwitch()
    },
    /**
     * 下个月
     */
    next() {
      const nextDate = this.cale.getDate(this.nowDate.fullDate, +1, 'month').fullDate
      this.setDate(nextDate)
      this.monthSwitch()
    },
    /**
     * 设置日期
     * @param {Object} date
     */
    setDate(date) {
      this.cale.setDate(date)
      this.weeks = this.cale.weeks
      this.nowDate = this.cale.getInfo(date)
    },
    reset() {
      this.$emit('reset')
    }
  }
}
</script>
<style lang="scss" scoped>
.uni-calendar {
  display: flex;
  flex-direction: column;
}

.uni-calendar__mask {
  position: fixed;
  bottom: 0;
  top: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.4);
  transition-property: opacity;
  transition-duration: 0.3s;
  opacity: 0;
  z-index: 99;
}

.uni-calendar--mask-show {
  opacity: 1;
}

.uni-calendar--fixed {
  position: fixed;
  bottom: calc(var(--window-bottom));
  left: 0;
  right: 0;
  transition-property: transform;
  transition-duration: 0.3s;
  transform: translateY(460px);
  z-index: 99;
}

.uni-calendar--ani-show {
  transform: translateY(0);
}

.uni-calendar__content {
  background-color: #fff;
}

.uni-calendar__content-mobile {
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  box-shadow: 0px 0px 5px 3px rgba(0, 0, 0, 0.1);
}

.uni-calendar__header {
  position: relative;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  height: 50px;
}

.uni-calendar__header-mobile {
  padding: 10px;
  padding-bottom: 0;
}

.uni-calendar--fixed-width {
  width: 50px;
}

.uni-calendar__backtoday {
  position: absolute;
  right: 0;
  top: 25rpx;
  padding: 0 5px;
  padding-left: 10px;
  height: 25px;
  line-height: 25px;
  font-size: 12px;
  border-top-left-radius: 25px;
  border-bottom-left-radius: 25px;
  color: #fff;
  background-color: #f1f1f1;
}

.uni-calendar__header-text {
  text-align: center;
  width: 100px;
  font-size: 30rpx;
  font-family: PingFang-SC-Bold, PingFang-SC;
  font-weight: bold;
  color: #333333;
  line-height: 42rpx;
}

.uni-calendar__button-text {
  text-align: center;
  width: 100px;
  font-size: 14px;
  color: #007aff;
  letter-spacing: 3px;
}

.uni-calendar__header-btn-box {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
}

.uni-calendar__header-btn {
  width: 9px;
  height: 9px;
  border-left-color: #808080;
  border-left-style: solid;
  border-left-width: 1px;
  border-top-color: #555555;
  border-top-style: solid;
  border-top-width: 1px;
}

.uni-calendar--left {
  transform: rotate(-45deg);
}

.uni-calendar--right {
  transform: rotate(135deg);
}

.uni-calendar__weeks {
  position: relative;
  display: flex;
  flex-direction: row;
}

.uni-calendar__weeks-item {
  flex: 1;
}

.uni-calendar__weeks-day {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 56rpx;
  border-top-color: #f5f5f5;
  border-top-style: solid;
  border-top-width: 1rpx;
}

.uni-calendar__weeks-day-text {
  color: #333;
  font-size: 26rpx;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  &.wsk {
    color: #999;
  }
}
.uni-calendar__box {
  position: relative;
  // padding: 0 10px;
  padding-bottom: 7px;
  padding: 0 18rpx 0;
}

.uni-calendar__box-bg {
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.uni-calendar__box-bg-text {
  font-size: 200px;
  font-weight: bold;
  color: #999;
  opacity: 0.1;
  text-align: center;
  line-height: 1;
}
.footer {
  padding-top: 20rpx;
  border-top: 1rpx solid #ededed;
}
.timeShow {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28rpx;
  font-size: 24rpx;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #0659ee;
  line-height: 28rpx;
  text-align: center;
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

.time-picker-style {
  // width: 62px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.mr-10 {
  margin-right: 10px;
}
</style>
