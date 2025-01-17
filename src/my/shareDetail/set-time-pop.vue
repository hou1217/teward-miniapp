<template>
  <send-popup
    ref="setTimePop"
    class="set-time-pop"
    title="选择日期"
    :showClose="true"
    :isMh="true"
    :zIndex="1120"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view v-if="!isShowCustomerDate" class="statusArr">
        <view
          v-for="(item, index) in dateTypeList"
          :key="index"
          class="tui-item"
          :data-index="index"
          @tap.stop="switchTypeByUser(item.type)"
        >
          <text class="tui-item-txt" :class="{ active: item.selected }">{{
            item.type === DATA_TYPE.CUSTOMER && item.type === dateType && timeName ? timeName : item.name
          }}</text>
          <image
            v-if="item.selected"
            class="tui-item-img"
            src="https://fscdn.zto.com/fs41/M0B/6D/04/CgRReWawLKuACd1FAAAD53c0DMg245.png"
            mode="aspectFit"
          />
        </view>
      </view>
      <block v-if="isShowCustomerDate">
        <datetime-picker
          v-model="rangeValue"
          type="daterange"
          :dateType="dateType"
          :maxDays="30"
          :end="endDate"
          @maskClick="maskClick"
          @input="refreshFilterTime"
          @reset="reset"
        />
      </block>
    </template>
  </send-popup>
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
  props: {},
  data() {
    return {
      dateType: '',
      isShowCustomerDate: false,
      endDate: dayjs(new Date()).format('YYYY-MM-DD'),
      rangeValue: [],
      DATA_TYPE,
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
          type: DATA_TYPE.CUSTOMER,
          name: '自定义',
          selected: false
        }
      ]
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    switchTypeByUser(e) {
      switch (e) {
        case DATA_TYPE.TODAY:
          break
        case DATA_TYPE.LAST_WEEK:
          break
        case DATA_TYPE.LAST_MONTH:
          break
        case DATA_TYPE.CUSTOMER:
          this.isShowCustomerDate = true
          break
        default:
          break
      }
      this.setTimeTab(e)
    },
    setTimeTab(type) {
      const arr = this.dateTypeList
      for (let i = 0; i < arr.length; i++) {
        const obj = arr[i]
        obj.selected = obj.type === type
      }
      const obj = this.typeFilter(type, this.rangeValue)
      this.$nextTick(() => {
        this.dateTypeList = JSON.parse(JSON.stringify(arr))
        this.dateType = type
        this.rangeValue = JSON.parse(JSON.stringify(obj.date))
        if (type !== DATA_TYPE.CUSTOMER) {
          this.$emit('switchTypeByUser', obj)
        }
      })
    },
    typeFilter(type, range) {
      const format = 'YYYY-MM-DD'
      const today = new Date()
      let date = JSON.parse(JSON.stringify(range))
      switch (type) {
        case 'today':
          const tempToday = dayjs(today).format(format)
          date = [tempToday, tempToday]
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
          const temp = dayjs(today).format(format)
          date = [temp, temp]
          break
      }
      return { date }
    },
    maskClick(e) {
      // console.log('----maskClick事件:', e)
    },
    refreshFilterTime(e) {
      console.log('----refreshFilterTime:', e)
      if (!e) {
        return
      }
      this.$emit('refreshFilterTime', { e, type: this.dateType })
    },
    reset() {
      this.setTimeTab('last_week')
      this.$emit('reset')
    },
    open() {
      this.$nextTick(() => {
        this.$refs.setTimePop.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    }
  }
}
</script>

<style scoped lang="scss">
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
    &.active {
      color: #006aff;
    }
  }
  .tui-item-img {
    width: 32rpx;
    height: 32rpx;
  }
}
</style>
