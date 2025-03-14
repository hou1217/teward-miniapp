<template>
  <view v-if="showBanner" class="zto-hao-kuai">
    <view class="left-view">
      <view v-if="participatingStatus" class="banner-title"
        >限时福利：中通好快限时免费使用仅剩{{ trialDeadlineDays }}天!</view
      >
      <view v-else class="banner-title">中通好快限时免费活动截止时间仅剩{{ activityDeadlineDays }}天!</view>
      <view v-if="increData.showPerInfoFlag" class="content-text"
        >送货上门率 <view class="warning-txt">{{ increData.baseHomeDeliveryPer || '' }}</view
        >（较之前<view class="warning-txt">↑</view>{{ increData.incrementHomeDeliveryPer || '' }}）</view
      >
      <view v-if="increData.showPerInfoFlag" class="content-text"
        >派前电联率率 <view class="warning-txt">{{ increData.baseElectricUnionPer || '' }}</view
        >（较之前<view class="warning-txt">↑</view>{{ increData.incrementElectricUnionPer || '' }}）</view
      >
      <view v-if="!increData.showPerInfoFlag" class="content-text">派前电联 送货上门</view>
    </view>

    <view v-if="!allOpened && participatingStatus === 0" class="noSignUp-btn" @click="toSignUp"></view>
    <view v-if="!allOpened" class="right-view">
      <view v-if="participatingStatus === 1 && applyStatus !== 1" class="signUpandNotApply" @click="handleApply"></view>
      <view v-if="participatingStatus === 1 && applyStatus === 1" class="signUpandApplyed"></view>
    </view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import { queryHaoKuaiActApi, getActivityIncrementPerApi, applyActivityApi } from '@/api/activity'

const app = getApp()
export default {
  props: {},
  data() {
    return {
      showBanner: false,
      participatingStatus: 0, // 活动报名状态：0-未报名，1-已报名
      applyStatus: 0, // 申请状态：0,2-未申请，1-申请中，
      trialStartTime: '', // 试用开始时间
      trialEndTime: '', // 试用结束时间
      trialDeadlineDays: 0, // 试用截止天数
      activityStartTime: 0, // 活动开始时间
      activityEndTime: 0, // 活动结束时间
      activityDeadlineDays: 0, // 活动截止天数
      allOpened: false, // true 全部电子面单已经全部开通， false 是部分开通
      participable: false, // 资格报名
      increData: {
        baseHomeDeliveryPer: 0,
        incrementHomeDeliveryPer: 0,
        baseElectricUnionPer: 0,
        incrementElectricUnionPer: 0,
        showPerInfoFlag: false
      },
      isApplyed: false
    }
  },
  computed: {
    btnBg() {
      if (this.participatingStatus == 0) {
        return 'noSign-btn'
      }
      return ''
    }
  },
  mounted() {},

  methods: {
    query() {
      this.init()
      this.getActivityIncrementData()
    },
    init() {
      if (getApp().globalData.store.getters.mobile) {
        queryHaoKuaiActApi({}).then(res => {
          console.log('好快活动接口===>', res)
          if (res?.status) {
            if (res?.result) {
              const _res = res.result
              this.setData({
                ...res.result,
                participatingStatus: _res.participatingStatus ?? 0,
                applyStatus: _res.applyStatus ?? 0,
                allOpened: _res.allOpened ?? false,
                participable: _res.participable ?? false
              })
              this.handleShowBanner()
            } else {
              this.setData({
                showBanner: false
              })
            }
          }
        })
      }
    },
    handleShowBanner() {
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
      if (this.participatingStatus === 0 && this.activityDeadlineDays > 0) {
        this.showBanner = true
        return
      }
      // 报名了没参加根据试用时间
      if (this.participatingStatus === 1 && this.trialDeadlineDays > 0) {
        this.showBanner = true
        return
      }
      // if (!this.participatingStatus && !this.activityDeadlineDays) {
      //   this.showBanner = false
      // }
      this.showBanner = false
    },
    toSignUp() {
      uni.navigateTo({
        url: '/pagesActivity/haokuaiActivity/index?source=2'
      })
    },
    async handleApply() {
      if (this.isApplyed) return
      const res = await applyActivityApi({})
      if (res.status) {
        uni.showToast({
          title: '开通成功',
          icon: 'success',
          mask: true
        })
        this.setData({
          isApplyed: true
        })
      } else {
        uni.showToast({
          title: res.message || '开通失败',
          icon: 'none',
          mask: true
        })
      }
      setTimeout(() => {
        this.init()
      }, 300)
    },
    getActivityIncrementData() {
      getActivityIncrementPerApi({}).then(res => {
        console.log('电联率接口=====>', res)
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
  height: 166rpx;
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  position: relative;
  z-index: 10000;
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:d83c99fd3a114d38a2777fdd8eb5e0e3.png');
  background-size: 100% 100%;

  .left-view {
    display: flex;
    flex-direction: column;
    margin-left: 29rpx;

    .banner-title {
      max-width: 450rpx;
      color: #ffffff;
      font-size: 28rpx;
      font-weight: 600;
      display: flex;
      flex-direction: row;
      margin-top: 10rpx;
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
