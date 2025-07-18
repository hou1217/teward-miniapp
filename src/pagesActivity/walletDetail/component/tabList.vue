<template>
  <view class="tab">
    <view class="tab-two ellipsis" :class="activeIndex === 1 ? 'active-color' : ''" @tap="switchTab(1)">
      {{ btnText }}
      <view class="arrow" :class="activeIndex === 1 ? 'arrow-up' : ''"></view>
    </view>
    <view
      v-if="avtiveTab === 'totalAndFreeze' && isShowIndexType"
      class="tab-one"
      :class="activeIndex === 2 ? 'active-color' : ''"
      @tap="switchTab(2)"
    >
      <text class="tab-one-txt">{{ buyTypeName }}</text>
      <view class="arrow" :class="activeIndex === 2 ? 'arrow-up' : ''"></view>
    </view>
    <view
      v-if="avtiveTab === 'freeze'"
      class="tab-one"
      :class="activeIndex === 4 ? 'active-color' : ''"
      @tap="switchTab(4)"
    >
      <text class="tab-one-txt">{{ handleTypeName }}</text>
      <view class="arrow" :class="activeIndex === 4 ? 'arrow-up' : ''"></view>
    </view>
    <view class="tab-one" :class="activeIndex === 3 ? 'active-color' : ''" @tap="switchTab(3)">
      <text class="tab-one-txt">{{ saleTypeName }}</text>
      <view class="arrow" :class="activeIndex === 3 ? 'arrow-up' : ''"></view>
    </view>
    <view
      v-if="activeIndex === 1"
      class="tui-dropdownlist tui-dropdownlist-show"
      :class="{ showCander: dateType === DATA_TYPE.CUSTOMER }"
    >
      <view class="tui-droeminner" :class="{ bottomed: dateType === DATA_TYPE.CUSTOMER }">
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
        <block v-if="dateType === DATA_TYPE.CUSTOMER">
          <datetime-picker
            v-model="rangeValue"
            type="daterange"
            :dateType="dateType"
            @maskClick="maskClick"
            @input="refreshFilterTime"
            @reset="reset"
          />
        </block>
      </view>
    </view>
    <select-pop
      v-if="activeIndex === 2"
      ref="buyType"
      title="收支类型"
      :list="buyTypeList"
      :curIndex="buyTypeIndex"
      @close="buyTypeClosed"
      @change="buyTypeChange"
    >
    </select-pop>
    <select-pop
      v-if="activeIndex === 4"
      ref="saleType"
      title="操作类型"
      :list="handleTypeList"
      :curIndex="handleTypeIndex"
      @close="buyTypeClosed"
      @change="handleTypeChange"
    >
    </select-pop>
    <select-pop
      v-if="activeIndex === 3"
      ref="saleType"
      title="交易类型"
      :list="saleTypeList"
      :curIndex="saleTypeIndex"
      @close="buyTypeClosed"
      @change="saleTypeChange"
    >
    </select-pop>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import datetimePicker from '@/components/kdgj-date-time-picker/datetime-picker/datetime-picker'
import SelectPop from './selectPop.vue'

const app = getApp()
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
    datetimePicker,
    SelectPop
  },
  props: {
    type: {
      type: String,
      default: 'last_month'
    },
    range: {
      type: Array,
      default: () => []
    },
    avtiveTab: {
      type: String,
      default: 'totalAndFreeze'
    }
  },
  data() {
    return {
      btnText: '近31天',
      dateType: 'last_month',
      activeIndex: -1,
      rangeValue: [
        dayjs(new Date())
          .add(-6, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ],
      DATA_TYPE,
      buyTypeName: '收支类型',
      buyTypeIndex: 0,
      buyType: '',
      saleTypeName: '交易类型',
      saleTypeIndex: 0,
      saleType: '',
      handleTypeName: '操作类型',
      handleType: '',
      handleTypeIndex: 0,
      buyTypeList: [
        { name: '全部', label: '' },
        { name: '收入', label: '0' },
        { name: '支出', label: '1' }
      ],
      handleTypeList: [
        { name: '全部', label: '' },
        { name: '冻结', label: '0' },
        { name: '解冻', label: '1' }
      ],
      saleTypeList: [
        { label: '', name: '全部' },
        { label: 1, name: '订购返款' },
        { label: 6, name: '大客户补贴' },
        { label: 7, name: '大客户快递费' },
        { label: 3, name: '标快返款' },
        { label: 4, name: '商家节奖品' },
        { label: 5, name: '余额提现' },
        { label: 2, name: '购买面单' },
        { label: 8, name: '优惠寄运费' },
        { label: 9, name: '提现手续费' },
        { label: 10, name: '运费扣款' },
        { label: 11, name: '运费余额提现' },
        { label: 13, name: '拦截费扣款' }

        // { name: '返款解冻', label: '8' },
        // { name: '终止返款红冲', label: '9' }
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
      ]
    }
  },
  computed: {
    isShowIndexType() {
      return (
        app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.showTotalAndFreezeMoneyFlowInexType
      )
    }
  },
  watch: {},
  created() {
    this.setTimeTab(this.type)
  },
  methods: {
    switchTab(e) {
      this.activeIndex = e
    },
    buyTypeChange(index) {
      const selectObj = this.buyTypeList[index]
      this.buyTypeName = selectObj.name === '全部' ? '收支类型' : selectObj.name
      this.buyTypeIndex = index
      this.buyType = selectObj.label
      this.handleEmitSearch()
    },
    saleTypeChange(index) {
      const selectObj = this.saleTypeList[index]
      this.saleTypeName = selectObj.name === '全部' ? '交易类型' : selectObj.name
      this.saleTypeIndex = index
      this.saleType = selectObj.label
      this.handleEmitSearch()
    },
    handleTypeChange(index) {
      const selectObj = this.handleTypeList[index]
      this.handleTypeName = selectObj.name === '全部' ? '操作类型' : selectObj.name
      this.handleTypeIndex = index
      this.handleType = selectObj.label
      this.handleEmitSearch()
    },
    buyTypeClosed() {
      this.activeIndex = -1
    },
    switchTypeByUser(e) {
      this.setTimeTab(e)
    },
    // 自定义-确定
    refreshFilterTime(val) {
      console.log('this.dateType', this.dateType)
      const obj = this.typeFilter2(this.dateType, val)
      console.log('obj', obj)
      this.$nextTick(() => {
        this.btnText = obj.text
        this.dateType = obj.type
        this.rangeValue = JSON.parse(JSON.stringify(obj.date))
        this.handleEmitSearch()
      })
    },
    typeFilter2(type, range) {
      const format = 'YYYY-MM-DD'
      const today = new Date()
      let text
      let date = JSON.parse(JSON.stringify(range))
      switch (type) {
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
          text = '近31天'
          date = [
            dayjs(new Date())
              .add(-30, 'day')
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
      return { text, date, type }
    },
    setTimeTab(type) {
      console.log('type', type)
      const arr = this.dateTypeList
      for (let i = 0; i < arr.length; i++) {
        const obj = arr[i]
        if (obj.type === type) {
          obj.selected = true
        } else {
          obj.selected = false
        }
      }
      const obj = this.typeFilter2(type, this.rangeValue)
      this.$nextTick(() => {
        this.dateTypeList = JSON.parse(JSON.stringify(arr))
        this.dateType = type
        this.rangeValue = JSON.parse(JSON.stringify(obj.date))
        this.btnText = JSON.parse(JSON.stringify(obj.text))
        if (type !== this.DATA_TYPE.CUSTOMER) {
          this.handleEmitSearch()
        }
      })
    },
    handleEmitSearch() {
      this.activeIndex = -1
      this.$emit('hanldeSearch', {
        rangeValue: this.rangeValue,
        buyType: this.buyType,
        saleType: this.saleType,
        handleType: this.handleType
      })
    },
    maskClick(e) {
      // console.log('----maskClick事件:', e)
    },
    resetOption() {
      this.buyTypeName = '收支类型'
      this.buyTypeIndex = 0
      this.buyType = ''
      this.saleTypeName = '交易类型'
      this.saleTypeIndex = 0
      this.saleType = ''
      this.handleName = '操作类型'
      this.handleType = ''
      this.handleTypeIndex = 0
      this.setTimeTab(this.type)
    },
    reset() {
      this.setTimeTab(this.type)
    }
  }
}
</script>
<style lang="scss" scoped>
.tab {
  position: relative;
  width: 750rpx;
  padding: 0 28rpx 20rpx;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-sizing: border-box;
  .tab-one {
    height: 58rpx;
    display: flex;
    align-items: center;
    font-size: 26rpx;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #333333;
    background: #f2f3f5;
    line-height: 58rpx;
    border-radius: 29rpx;
    text-align: center;
    justify-content: center;
    margin-left: 32rpx;
    padding: 0 10rpx;
    width: 25%;
    box-sizing: border-box;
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
    width: 40%;
    height: 58rpx;
    display: flex;
    align-items: center;
    font-size: 26rpx;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #333333;
    background: #f2f3f5;
    line-height: 58rpx;
    border-radius: 29rpx;
    text-align: center;
    justify-content: center;
    padding: 0 10rpx;
    box-sizing: border-box;
    &.ellipsis {
      /* 强制转换成一行显示 */
      white-space: nowrap;
      /* 去除超出盒子的文本 */
      overflow: hidden;
      /* 省略超出盒子的文本 */
      text-overflow: ellipsis;
    }
    .arrow {
      margin-right: 20rpx;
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
    left: 0;
    top: 60rpx;
    visibility: hidden;
    transition: all 0.2s ease-in-out;
    z-index: 50;
    &.tui-dropdownlist-show {
      visibility: visible;
    }
    &.showCander {
      position: fixed;
      bottom: 0;
      top: auto;
      left: 0;
      width: 100%;
      height: 100% !important;
      background: rgba(0, 0, 0, 0.6);
    }
    .tui-droeminner {
      width: 100%;
      background: #fff;
      overflow: hidden;
      padding: 20rpx 0 60rpx 0;
      box-sizing: border-box;
      &.bottomed {
        position: absolute;
        bottom: 0;
        left: 0;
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
