<template>
  <view class="abnormal-settings">
    <view class="abnormal_box">
      <view class="abnormal-header bkg1">
        <image
          class="abnormal-header-image"
          src="https://fscdn.zto.com/fs41/M06/7B/95/CgRReWZrqCKACTSFAAATzCOn_14130.png"
        ></image>
        <view class="abnormal-header-text">超时未揽收异常</view>
      </view>
      <view class="abnormal-choice">
        <view class="abnormal-choice-label">取号后超过</view>
        <view class="select-area" @tap="showSelectDay('rec')">
          <view class="day">{{ recSelectDay }}天</view>
          <image
            class="select-area-image"
            src="https://fscdn.zto.com/fs41/M07/7B/7D/CgRReWZrp6aAcze8AAACMVy8zQY932.png"
          ></image>
        </view>
        <view class="abnormal-choice-label">未揽收，视为异常</view>
      </view>
    </view>
    <view class="abnormal_box">
      <view class="abnormal-header bkg2">
        <image
          class="abnormal-header-image"
          src="https://fscdn.zto.com/fs41/M05/0D/23/CgRRbWZrp-iAZ_C0AAAQNZnmJf8978.png"
        ></image>
        <view class="abnormal-header-text">超时未签收异常</view>
      </view>
      <view class="abnormal-choice">
        <view class="abnormal-choice-label">发货后超过</view>
        <view class="select-area" @tap="showSelectDay('sign')">
          <view class="day">{{ signSelectDay }}天</view>
          <image
            class="select-area-image"
            src="https://fscdn.zto.com/fs41/M07/7B/7D/CgRReWZrp6aAcze8AAACMVy8zQY932.png"
          ></image>
        </view>
        <view class="abnormal-choice-label">未签收，视为异常</view>
      </view>
    </view>
    <view class="save-bottom">
      <button type="primary" class="save-btn" @tap="saveEvent">保存</button>
    </view>
    <vanPopup borderStyle="border-radius: 22rpx 22rpx 0 0" :show="recShow" position="bottom" @close="closeRecShow">
      <view class="abnormal-select-day">
        <view class="title">
          <text>请选择</text>
          <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeRecShow" />
        </view>
        <view class="selectArea">
          <picker-view :indicator-style="indicatorStyle" :value="selectColumn" class="picker-view" @change="bindChange">
            <picker-view-column>
              <view v-for="(item, index) in dayList" :key="index" class="item">{{ item }}天</view>
            </picker-view-column>
          </picker-view>
        </view>
        <view class="bottom">
          <button type="primary" class="sure-btn" @tap="sureDay">确认</button>
        </view>
      </view>
    </vanPopup>
  </view>
</template>

<script>
import vanPopup from '@/components/popup/index'
import iIcon from '@/components/icon/index'
import { addOrUpdateAbnormalDeployMini, getAbnormalDeploysMini } from '@/api/print/print'

export default {
  components: {
    vanPopup,
    iIcon
  },
  data() {
    return {
      recSelectDay: 1,
      signSelectDay: 5,
      recShow: false,
      selectColumn: [0],
      recList: [1, 2, 3, 4, 5, 6, 7],
      signList: [1, 2, 3, 4, 5, 6, 7],
      dayList: [],
      indicatorStyle: `height: 55px;color: #0659EE;`,
      type: '',
      abnormalList: []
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
    // 小程序端异常配置查询
    getAbnormalDays() {
      getAbnormalDeploysMini({
        deployTypes: JSON.stringify([1, 2])
      }).then(res => {
        if (!res.status) {
          uni.showToast({
            title: '查询异常配置失败',
            icon: 'none',
            duration: 2000
          })
          return
        }
        const abnormalList = res.result || []
        this.abnormalList = res.result || []
        abnormalList.forEach(item => {
          if (item.deployType === 1) {
            this.recSelectDay = item.deployValue
          }
          if (item.deployType === 2) {
            this.signSelectDay = item.deployValue
          }
        })
      })
    },
    async saveEvent() {
      uni.showLoading({
        title: '保存中...',
        mask: true
      })
      this.abnormalList.forEach(item => {
        if (item.deployType === 1) {
          item.deployValue = this.recSelectDay.toString()
        }
        if (item.deployType === 2) {
          item.deployValue = this.signSelectDay.toString()
        }
      })
      const res = await addOrUpdateAbnormalDeployMini({
        abnormalDeployList: JSON.stringify(this.abnormalList)
      })
      uni.hideLoading()
      if (!res.status) {
        uni.showToast({
          title: res.message,
          icon: 'none',
          duration: 2000
        })
        return
      }
      uni.showToast({
        title: '保存成功',
        icon: 'none',
        duration: 2000
      })
      uni.navigateBack({
        delta: 1
      })
    },
    sureDay() {
      if (this.type === 'rec') {
        this.recSelectDay = this.recList[this.selectColumn[0]]
      } else {
        this.signSelectDay = this.signList[this.selectColumn[0]]
      }
      this.closeRecShow()
    },
    showSelectDay(type) {
      this.type = type
      if (type === 'rec') {
        this.dayList = [...this.recList]
        this.$nextTick(() => {
          const index = this.recList.findIndex(item => item === this.recSelectDay)
          this.selectColumn = [index]
        })
      } else {
        this.dayList = [...this.signList]
        this.$nextTick(() => {
          const index = this.signList.findIndex(item => item === this.signSelectDay)
          this.selectColumn = [index]
        })
      }
      this.recShow = true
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
.picker-view {
  width: 750rpx;
  height: 440rpx;
  background-color: #ffffff;
  margin-bottom: 20rpx;
}
.item {
  line-height: 55px !important;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.abnormal-settings {
  padding: 0 20rpx;
  .save-bottom {
    position: absolute;
    width: calc(100% - 60rpx);
    bottom: 0;
    left: 0;
    padding: 24rpx 30rpx 40rpx 30rpx;
    background-color: #ffffff;
    .save-btn {
      border-radius: 8rpx;
      font-size: 34rpx;
      height: 88rpx;
    }
  }
  .abnormal-select-day {
    background-color: #f3f3f3;

    .bottom {
      padding: 24rpx 30rpx 40rpx 30rpx;
      background-color: #ffffff;
      .sure-btn {
        border-radius: 8rpx;
        font-size: 34rpx;
        height: 88rpx;
      }
    }
    .title {
      background-color: #ffffff;
      padding: 37rpx;
      text-align: center;
      position: relative;
      font-size: 32rpx;
      font-weight: 500;
      color: #333333;
      .close {
        position: absolute;
        top: 37rpx;
        left: 37rpx;
      }
    }
  }

  .abnormal_box {
    margin-top: 20rpx;
    border-radius: 16rpx;
    .abnormal-choice {
      background-color: #ffffff;
      padding: 26rpx 20rpx;
      display: flex;
      align-items: center;
      .abnormal-choice-label {
        font-size: 28rpx;
        color: #333333;
      }
      .select-area {
        margin: 0 28rpx;
        border-radius: 10rpx;
        border: 1rpx solid #979797;
        text-align: center;
        position: relative;
        flex: 1;
        height: 60rpx;
        .day {
          text-align: center;
          font-size: 28rpx;
          font-weight: 600;
          color: #f5242d;
          line-height: 60rpx;
        }
        .select-area-image {
          width: 46rpx;
          height: 46rpx;
          position: absolute;
          right: 16rpx;
          top: 7rpx;
        }
      }
    }
    .abnormal-header {
      padding: 23rpx 28rpx;
      display: flex;
      align-items: center;
      &.bkg1 {
        background: linear-gradient(90deg, #e4eeff 0%, #ffffff 100%);
      }
      &.bkg2 {
        background: linear-gradient(90deg, #fff5e5 0%, #ffffff 100%);
      }
      .abnormal-header-image {
        width: 35rpx;
        height: 35rpx;
      }
      .abnormal-header-text {
        padding-left: 12rpx;
        font-size: 28rpx;
        font-weight: 600;
        color: #333333;
      }
    }
  }
}
</style>
