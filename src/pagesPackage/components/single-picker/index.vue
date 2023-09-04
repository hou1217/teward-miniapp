<template>
  <vanPopup borderStyle="border-radius: 24rpx 24rpx 0 0" :show="recShow" position="bottom" @close="closeRecShow">
    <view class="abnormal-select-day">
      <view class="title">
        <text>{{ title }}</text>
        <i-icon type="close" color="#999999" :size="40" class="close" @tap.native.stop.prevent="closeRecShow" />
      </view>
      <view class="selectArea">
        <picker-view :indicator-style="indicatorStyle" :value="selectColumn" class="picker-view" @change="bindChange">
          <picker-view-column style="width: 100%;">
            <view v-for="(item, index) in list" :key="index" class="item">{{ item }}</view>
          </picker-view-column>
        </picker-view>
      </view>
      <view class="bottom">
        <button type="primary" class="sure-btn" @tap="sureEvent">确认</button>
      </view>
    </view>
  </vanPopup>
</template>

<script>
import vanPopup from '@/components/popup/index'
import iIcon from '@/components/icon/index'

export default {
  components: {
    vanPopup,
    iIcon
  },
  props: {
    title: {
      type: String,
      default: '请选择'
    },
    list: {
      type: Array,
      default: () => []
    },
    showLabel: {
      type: String,
      default: ''
    },
    value: {
      type: String || Number,
      default: ''
    },
    selectDefault: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      recShow: false,
      selectColumn: [0],
      indicatorStyle: `height: 55px;color: #0659EE;`
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.getAbnormalDays()
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  methods: {
    open(data) {
      this.recShow = true
      if (this.selectDefault) {
        this.selectColumn = [this.selectDefault]
      }
    },
    sureEvent() {
      this.$emit('confirm', this.selectColumn[0])
      this.closeRecShow()
    },
    closeRecShow() {
      this.dayList = []
      this.recShow = false
    },
    bindChange(e) {
      this.selectColumn = e.detail.value

      console.log(e.detail.value)
      console.log(this.selectColumn)
    }
  }
}
</script>

<style scoped lang="scss">
.abnormal-select-day {
  background-color: #f3f3f3;
  .picker-view {
    width: 750rpx;
    height: 440rpx;
    background-color: #ffffff;
  }
  .item {
    line-height: 55px !important;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
  .bottom {
    padding: 24rpx 75rpx 40rpx 75rpx;
    background-color: #ffffff;
    .sure-btn {
      border-radius: 41rpx;
      font-size: 32rpx;
      height: 88rpx;
      background-color: #0659ee;
    }
  }
  .title {
    background-color: #ffffff;
    padding: 30rpx;
    text-align: center;
    position: relative;
    font-size: 32rpx;
    font-weight: 500;
    color: #333333;
    .close {
      position: absolute;
      top: 28rpx;
      right: 30rpx;
    }
  }
}
</style>
