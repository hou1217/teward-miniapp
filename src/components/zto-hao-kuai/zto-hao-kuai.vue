<template>
  <view v-if="showBanner" class="zto-hao-kuai" :class="bgClass">
    <view v-if="participatingStatus" class="left-view" @click="toSignUp">
      <view class="banner-title"
        >限时福利：中通好快限时免费使用仅剩 <view>{{ trialDeadlineDays }}</view
        >天!</view
      >
      <view v-if="increData.showPerInfoFlag" class="content-text"
        >送货上门率 <view class="warning-txt">{{ increData.baseHomeDeliveryPer || '' }}%</view>（较之前<view
          class="warning-txt"
          >↑</view
        >{{ increData.incrementHomeDeliveryPer || '' }}%）</view
      >
      <view v-if="increData.showPerInfoFlag" class="content-text"
        >派前电联率率 <view class="warning-txt">{{ increData.baseElectricUnionPer || '' }}%</view>（较之前<view
          class="warning-txt"
          >↑</view
        >{{ increData.incrementElectricUnionPer || '' }}%）</view
      >
    </view>
    <view v-if="participatingStatus === 0" class="noSignUp-btn"></view>
    <view v-if="!allOpened" class="right-view">
      <view v-if="participatingStatus === 1 && applyStatus === 0" class="signUpandNotApply"></view>
      <view v-if="participatingStatus === 1 && applyStatus === 1" class="signUpandApplyed"></view>
    </view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import { queryHaoKuaiActApi, getActivityIncrementPerApi } from '@/api/activity'

const app = getApp()
export default {
  props: {},
  data() {
    return {
      showBanner: false,
      participatingStatus: 0, // 活动报名状态：0-未报名，1-已报名
      applyStatus: 0, // 申请状态：0-未申请，1-申请中，2-已归档
      trialStartTime: '', // 试用开始时间
      trialEndTime: '', // 试用结束时间
      trialDeadlineDays: 2, // 试用截止天数
      activityStartTime: 0, // 活动开始时间
      activityEndTime: 0, // 活动结束时间
      activityDeadlineDays: 2, // 活动截止天数
      allOpened: false, // true 全部电子面单已经全部开通， false 是部分开通
      participable: false, // 资格报名
      increData: {
        baseHomeDeliveryPer: 0,
        incrementHomeDeliveryPer: 0,
        baseElectricUnionPer: 0,
        incrementElectricUnionPer: 0,
        showPerInfoFlag: false
      }
    }
  },
  computed: {
    bgClass() {
      if (this.participatingStatus == 0) {
        return 'noSignUp'
      }
      if (this.participatingStatus == 1) {
        return 'inProgress'
      }

      return ''
    },
    btnBg() {
      if (this.participatingStatus == 0) {
        return 'noSign-btn'
      }
      return ''
    }
  },
  mounted() {},

  methods: {
    init() {
      this.query()
      this.getActivityIncrementData()
    },
    query() {
      if (getApp().globalData.store.getters.mobile) {
        queryHaoKuaiActApi({}).then(res => {
          if (res?.status && res?.result) {
            this.setData(res.result)
            this.handleShowBanner()
          }
        })
      }
    },
    handleShowBanner() {
      if (this.allOpened) {
        this.showBanner = false
        return
      }
      const now = dayjs()
      const actStartTime = this.activityStartTime ? dayjs(this.activityStartTime) : ''
      const actEndTime = this.activityEndTime ? dayjs(this.activityEndTime) : ''
      const trialStartTime = this.trialStartTime ? dayjs(this.trialStartTime) : ''
      const trialEndTime = this.trialEndTime ? dayjs(this.trialEndTime) : ''
      console.log(
        `活动开始时间: ${actStartTime ? actStartTime.format('YYYY-MM-DD HH:mm:ss') : '未定义'}`,
        `活动结束时间: ${actEndTime ? actEndTime.format('YYYY-MM-DD HH:mm:ss') : '未定义'}`,
        `试用开始时间: ${trialStartTime ? trialStartTime.format('YYYY-MM-DD HH:mm:ss') : '未定义'}`,
        `试用结束时间: ${trialEndTime ? trialEndTime.format('YYYY-MM-DD HH:mm:ss') : '未定义'}`,
        '活动时间'
      )
      // 有资格报名,未报名根据活动时间
      if (
        this.participable &&
        this.participatingStatus === 0 &&
        actStartTime &&
        actEndTime &&
        now.isAfter(actStartTime) &&
        now.isBefore(actEndTime)
      ) {
        this.showBanner = true
        return
      }
      // 报名了没参加根据试用时间
      if (
        this.participatingStatus === 1 &&
        this.applyStatus === 0 &&
        trialStartTime &&
        trialEndTime &&
        now.isAfter(trialStartTime) &&
        now.isBefore(trialEndTime)
      ) {
        this.showBanner = true
        return
      }
      this.showBanner = false
    },
    toSignUp() {
      uni.navigateTo({
        url: '/pagesActivity/haokuaiActivity/index?source=2'
      })
    },
    getActivityIncrementData() {
      getActivityIncrementPerApi({}).then(res => {
        if (res && res.status && res.result) {
          this.setData({
            increData: res.result
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.zto-hao-kuai {
  height: 146rpx;
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  position: relative;

  .left-view {
    display: flex;
    flex-direction: column;
    margin-left: 29rpx;

    .banner-title {
      color: #ffffff;
      font-size: 32rpx;
      font-weight: 600;
      display: flex;
      flex-direction: row;
      margin-top: 22rpx;
      margin-bottom: 5rpx;
    }
    .content-text {
      font-size: 18rpx;
      color: #ffffff;
      line-height: 30rpx;
      display: flex;
      flex-direction: row;
      align-items: center;
    }
  }
}
.noSignUp {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:3751bc66b87b472a949210fd6d96678a.png');
  background-size: 100% 100%;
}
.inProgress {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:d83c99fd3a114d38a2777fdd8eb5e0e3.png');
  background-size: 100% 100%;
}
.noSignUp-btn {
  width: 182rpx;
  height: 65rpx;
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/中通好快推广活动/banner/免费试用按钮@2x.png');
  background-size: 100% 100%;
  position: absolute;
  top: 40rpx;
  right: 36.5rpx;
}
.signUpandNotApply {
  width: 191rpx;
  height: 65rpx;
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:6ff7ca27559c4b819b750d67adf03a25.png');
  background-size: 100% 100%;
  position: absolute;
  top: 65rpx;
  right: 20rpx;
}
.signUpandApplyed {
  width: 182rpx;
  height: 65rpx;
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:dffb9b8382ed4e91adb7084c6a570f9f.png');
  background-size: 100% 100%;
  position: absolute;
  top: 65rpx;
  right: 20rpx;
}
.inProgress-btn {
  width: 182rpx;
  height: 65rpx;
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:6ff7ca27559c4b819b750d67adf03a25.png');
  background-size: 100% 100%;
  position: absolute;
  top: 40rpx;
  right: 36.5rpx;
}
.warning-txt {
  font-size: 21rpx;
  color: #ffda00;
  font-weight: 500;
}
</style>
<style scoped>
#hasTotal {
  padding-top: 0rpx !important;
}
</style>
