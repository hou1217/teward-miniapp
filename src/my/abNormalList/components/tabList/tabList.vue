<template>
  <view class="tab">
    <view class="tab-one" :class="activeIndex === 0 ? 'active-color' : ''" @tap="switchTab(0)">
      <text class="tab-one-txt">{{ afterSalesTypeName }}</text>
      <view class="arrow" :class="activeIndex === 0 ? 'arrow-up' : ''"></view>
    </view>
    <view class="tab-one" :class="activeIndex === 1 ? 'active-color' : ''" @tap="switchTab(1)">
      <text class="tab-one-txt">{{ stateName }}</text>
      <view class="arrow" :class="activeIndex === 1 ? 'arrow-up' : ''"></view>
    </view>
    <view class="tab-two" :class="activeIndex === 3 ? 'active-color' : ''" @tap="switchTab(3)">
      {{ channelName }}
      <view class="arrow" :class="activeIndex === 3 ? 'arrow-up' : ''"></view>
    </view>
    <view class="tab-two" :class="activeIndex === 2 ? 'active-color' : ''" @tap="switchTab(2)">
      {{ timeName }}
      <view class="arrow" :class="activeIndex === 2 ? 'arrow-up' : ''"></view>
    </view>
    <view
      class="tui-dropdownlist"
      :class="[selectH > 0 ? 'tui-dropdownlist-show' : '']"
      :style="{ height: selectH + 'rpx' }"
    >
      <block v-if="activeIndex === 0">
         <view class="statusArr types">
          <view
            v-for="(item, index) in salesTypes"
            :key="index"
            class="tui-item"
            :data-index="index"
            @tap.stop="selectAfterSalesType"
          >
            <text class="tui-item-txt">{{ item.typeName }}</text>
            <image
              v-if="item.selected"
              class="tui-item-img"
              src="https://fscdn.zto.com/fs41/M09/8D/C1/CgRReWQRkzaAYfcTAAAHI10q32Y713.png"
              mode="aspectFit"
            />
          </view>
        </view>
        <view class="after-btns">
          <view class="after-btns-some after-btns-reset" @click="typesReset"><span>重置</span></view>
          <view class="after-btns-some after-btns-sure" @click="typesSure"><span>确定</span></view>
        </view>
      </block>
      <block v-if="activeIndex === 1">
        <view class="statusArr">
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
        </view>
      </block>
      <block v-if="activeIndex === 2">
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
      <block v-if="activeIndex === 3">
        <view
          v-for="(item, index) in channelArr"
          :key="index"
          class="tui-item"
          :data-index="index"
          @tap.stop="selectChannel"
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
      default: '问题件状态'
    },
    afterSalesTypeName: {
      type: String,
      default: '问题件类型'
    },
    afterSalesTypeSelectCode: {
      type: String,
      default: ''
    },
    status: {
      type: Number,
      default: null
    },
    range: {
      type: Array,
      default: () => []
    },
    afterSalesTypes: {
      type: Array,
      default: () => []
    },
    afterSalesStatus: {
      type: Array,
      default: () => []
    },
    channelType: {
      type: String,
      default: null
    },
    channelName: {
      type: String,
      default: ''
    },
    stateType:{
      type: String,
      default: null
    }
  },
  data() {
    return {
      rangeValue: [],
      DATA_TYPE,
      salesTypes: [],
      statusArr: [],
      channelArr: [
        {
          name: '全部',
          channel: '',
          selected: false
        },
        {
          name: '已签收',
          channel: 1,
          selected: true
        },
        {
          name: '未签收',
          channel: 999,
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
          type: DATA_TYPE.CUSTOMER,
          name: '自定义',
          selected: false
        }
      ]
      // tempStatus: [],
      // tempStateName: ''
    }
  },
  computed: {
    timeName() {
      // console.log('btnText:', this.btnText)
      return this.btnText
    }
  },
  watch: {
    afterSalesTypes: {
      handler(newValue, oldValue) {
        this.salesTypes = JSON.parse(JSON.stringify(newValue))
      },
      immediate: true,
      deep: true
    },
    type(newval) {
      // console.log('type---newval:', newval)
      this.dateType = newval
    },
    range(newval) {
      // console.log('范围选:', this.range)
      this.rangeValue = JSON.parse(JSON.stringify(newval))
    },
    afterSalesStatus(newVal) {
      this.statusArr = JSON.parse(JSON.stringify(newVal))
    },
    channelType(newVal) {
      this.handleChannel(newVal)
    },
    stateType(val){
      this.handleStateType(val)
    }
  },
  created() {
    this.salesTypes = JSON.parse(JSON.stringify(this.afterSalesTypes))
    this.statusArr = JSON.parse(JSON.stringify(this.afterSalesStatus))
    this.handleChannel(this.channelType)
    this.setTimeTab(this.type)
    this.handleStateType(this.stateType)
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
          status = arr[i].enumKey
        } else {
          arr[i].selected = false
        }
      }
      this.statusArr = arr
      const stateName = arr[index].name
      const selectH = 0
      this.$emit('selectStatus', { stateName, selectH, status })
    },
    selectChannel(e) {
      const index = e.currentTarget.dataset.index
      const arr = this.channelArr
      let channel = null
      for (let i = 0; i < arr.length; i++) {
        if (i === index) {
          arr[i].selected = true
          channel = arr[i].channel
        } else {
          arr[i].selected = false
        }
      }
      this.channelArr = arr
      const channelName = arr[index].name
      const selectH = 0
      this.$emit('selectChannel', { channelName, selectH, channel })
    },
    handleChannel(newVal) {
      const arr = this.channelArr
      arr.forEach((element,index) => {
        if(!newVal) {
          if(index===0) {
            element.selected = true
          } else {
            element.selected = false
          }
        } else {
          if (Number(element.channel) === Number(newVal)) {
            element.selected = true
          } else {
            element.selected = false
          }
        }
      })
      this.channelArr = JSON.parse(JSON.stringify(arr))
    },
    handleStateType(newVal){
      const arr = this.statusArr
      arr.forEach((element,index) => {
        if(!newVal) {
          if(index===0) {
            element.selected = true
          } else {
            element.selected = false
          }
        } else {
          if (Number(element.enumKey) === Number(newVal)) {
            element.selected = true
          } else {
            element.selected = false
          }
        }
        
      })
      this.statusArr = JSON.parse(JSON.stringify(arr))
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
    selectAfterSalesType(e) {
      const index = e.currentTarget.dataset.index
      const arr = this.salesTypes
      for (let i = 0; i < arr.length; i++) {
        if (i === index) {
          arr[i].selected = !arr[i].selected
        }
      }
      this.salesTypes = arr
    },
    typesReset() {
      const arr = this.salesTypes
      for (let i = 0; i < arr.length; i++) {
        arr[i].selected = false
      }
      this.salesTypes = arr
      this.$emit('typesReset', { arr, selectStr: '售后类型' })
    },
    typesSure() {
      const arr = this.salesTypes
      let isSelected = false
      let selectStr = ''
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].selected) {
          isSelected = true
          selectStr = `${selectStr + arr[i].typeName}、`
        }
      }
      selectStr = selectStr.substring(0, selectStr.length - 1)
      if (!isSelected) {
        uni.showToast({
          title: '请选择问题件类型',
          icon: 'none',
          duration: 1500
        })
        return
      }
      this.$emit('typesSure', { arr, selectStr })
    },
    statusReset() {
      const arr = this.statusArr
      for (let i = 0; i < arr.length; i++) {
        arr[i].selected = false
      }
      this.statusArr = arr
      this.$emit('typesReset', { arr, selectStr: '问题件状态' })
    },
    statusSure() {
      const arr = this.statusArr
      let isSelected = false
      let selectStr = ''
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].selected) {
          isSelected = true
          selectStr = `${selectStr + arr[i].name}、`
        }
      }
      selectStr = selectStr.substring(0, selectStr.length - 1)
      if (!isSelected) {
        uni.showToast({
          title: '请选择问题件类型',
          icon: 'none',
          duration: 1500
        })
        return
      }
      this.$emit('typesSure', { arr, selectStr })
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
      max-width: 200rpx;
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
    height: 68rpx;
    font-size: 28rpx;
    font-weight: 400;
    color: #333333;
    line-height: 68rpx;
    text-align: center;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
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
    overflow: hidden;
    position: absolute;
    background: #fff;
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
   .types{
      width: 100%;
      max-height: 590rpx;
      overflow: auto;
    }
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
