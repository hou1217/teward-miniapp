<template>
  <div :class="{ 'haokuai-activity-view': true, 'is-app': !calIsPC, 'is-pc': calIsPC }">
    <div class="is-app-view">
      <div class="is-app-container">
        <div class="app-item-view">
          <img
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:d38c506d170943cb978573f82b64302a.png"
            class="app-img"
          />
          <div class="app-text">
            中通快递管家为广大客户推出“中通好快
            <text class="yellow-txt">限时免费15天</text>
            ”活动，旨在让更多用户体验中通好快的高效物流服务。活动期间，符合条件的客户可享受15天的中通好快服务免费试用
          </div>
        </div>
        <div class="app-item-view">
          <img
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:2ab1261d3db548268cb0a402a65cd7b4.png"
            class="app-img"
          />
          <div class="app-text">
            <text class="yellow-txt">{{ activityStartTime }}</text
            >至<text class="yellow-txt">{{ activityEndTime }}</text>
          </div>
        </div>
        <div class="app-item-view">
          <img
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:d88e10c3d1a74ccbb5212faad89f234d.png"
            class="app-img"
          />
          <div class="app-text">
            符合规则的未开通好快的电子面单账号或客户编码
          </div>
        </div>
        <div class="app-item-view">
          <img
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:81c896ece69d4ebdbcea8060eaae79d0.png"
            class="app-img"
          />
          <div class="app-text">
            从报名成功之日起，享受15天的中通好快服务免费试用
          </div>
        </div>
        <div class="app-item-view">
          <img
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:055e046a812249ea87b75defd09d4682.png"
            class="app-img"
          />
          <div class="app-text">
            试用期内，需通过中通快递管家渠道（PC、小程序、APP)打单发货，发出的快件可升级为中通好快服务。PC端支持渠道包含电商平台打单（拼多多、淘宝、抖音、快手）、电商自定义打单、极速版打单
          </div>
        </div>
        <div class="app-item-view">
          <img
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:0cb2c2f4e11d468cb8edd2aeb5da06c6.png"
            class="app-img"
          />
          <div class="app-text">
            对于活动过程中通过任何方式恶意刷单，进行获利行为，情况严重者，中通总部有权中止客户活动参与资格；此次活动最终解释权归快递管家团队所有
          </div>
        </div>
      </div>
      <div class="page-footer mt-28">
        <img
          v-if="participatingStatus === 0 && activityDeadlineDays > 0 && !isActUnStart"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:3e8ff68938934c40a6722b287be2537d.png"
          class="signUp-btn_primary"
          @click="handleSignUp"
        />

        <div v-if="participatingStatus === 1" class="activity-view mt-28">
          <div class="pending-left-view">
            <div v-if="trialDeadlineDays" class="activity-status_ongoing">试用中</div>
            <div v-if="!trialDeadlineDays" class="activity-status_end">已到期</div>
            <div class="activity-status_countdown-timer mt-12">
              <div v-if="!!trialDeadlineDays" class="countdown-number">{{ trialDeadlineDays }}</div>
              {{ !!trialDeadlineDays ? '天后到期' : '' }}
            </div>
            <div class="countdown-date-range">试用时间：{{ trialStartTime }}-{{ trialEndTime }}</div>
          </div>
          <div v-if="!allOpened" class="pending-right-view">
            <div v-if="applyStatus !== 1" class="apply_btn_primary apply_btn" @click="handleApply">申请正式开通</div>
            <div v-if="applyStatus === 1" class="apply_btn_primary disabled_btn">已提交申请</div>
          </div>
        </div>
        <img
          v-if="isActUnStart"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:1728cd11eade424daf46e7c89142e0d0.png"
          class="signUp-btn_primary mt-28"
        />
        <img
          v-if="isActEnd"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:6659c6bd8dae40c8a314fad0c5a50da5.png"
          class="signUp-btn_primary mt-28"
        />
      </div>
    </div>
  </div>
</template>

<script>
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import { SOURCE_FOR_HOST_KEY, SOURCE_ORIGIN_URL } from './utils/index'
import { queryHaoKuaiActApi, applyActivityApi, onsignUpApi } from '@/api/activity'

const app = getApp()

export default {
  name: 'hkActivity',
  components: {},
  data() {
    return {
      inited: false,
      srouce: '', // 来源1: pc, 2: 小程序， 3:app
      token: '', // 请求token
      participatingStatus: 0, // 活动报名状态：0-未报名，1-已报名
      applyStatus: 0, // 申请状态：0-未申请，1-申请中，2-已归档
      trialStartTime: '', // 试用开始时间
      trialEndTime: '', // 试用结束时间
      trialDeadlineDays: 0, // 试用截止天数
      activityStartTime: '', // 活动开始时间
      activityEndTime: '', // 活动结束时间
      activityDeadlineDays: 0, // 活动截止天数
      allOpened: false, // true 全部电子面单已经全部开通， false 是部分开通
      participable: true,
      isSigned: false,
      isApplyed: false,
      isActUnStart: false,
      isActEnd: false
    }
  },
  computed: {
    calIsPC() {
      return SOURCE_FOR_HOST_KEY.PC === this.srouce
    }
  },
  onLoad(options) {
    const query = options.query
    this.srouce = options.srouce || options.source
    // 不在三端内, 直接退出
    // if (![SOURCE_FOR_HOST_KEY.APPLET, SOURCE_FOR_HOST_KEY.APP].includes(this.source)) return
    console.log(this.srouce, query, getApp().globalData.store.getters.mobile)
    // if (this.srouce == 3) {
    //   this.initData()
    //   return
    // }
    this.$handleUserLogin(false).then(res => {
      if (res) {
        this.initData()
      }
    })
  },

  methods: {
    onPullDownRefresh() {
      this.initData()
    },

    async initData() {
      const res = await queryHaoKuaiActApi({})
      console.log('好快活动接口===>', res)
      if (res.status) {
        const _res = res.result
        const now = dayjs()
        if (!res.result) {
          uni.showToast({
            title: '暂无活动参与资格',
            icon: 'none',
            mask: true
          })
          return
        }
        this.setData({
          ...res.result,
          participatingStatus: _res.participatingStatus ?? 0,
          applyStatus: _res.applyStatus ?? 0,
          trialDeadlineDays: _res.trialDeadlineDays,
          activityDeadlineDays: _res.activityDeadlineDays,
          allOpened: _res.allOpened ?? false,
          participable: _res.participable ?? false,
          activityStartTime: _res.activityStartTime ? dayjs(_res.activityStartTime).format('YYYY年MM月DD日') : '',
          activityEndTime: _res.activityEndTime ? dayjs(_res.activityEndTime).format('YYYY年MM月DD日') : '',
          trialStartTime: _res.trialStartTime ? dayjs(_res.trialStartTime).format('YYYY.MM.DD') : '',
          trialEndTime: _res.trialEndTime ? dayjs(_res.trialEndTime).format('YYYY.MM.DD') : '',
          isActUnStart: _res.activityStartTime ? now.isBefore(dayjs(_res.activityStartTime)) : false,
          isActEnd: _res.activityEndTime ? now.isAfter(dayjs(_res.activityEndTime)) : false
        })
      } else {
        uni.showToast({
          title: '网络问题，请刷新页面重试',
          icon: 'none',
          mask: true
        })
      }
    },
    refresh() {
      uni.showLoading()
      setTimeout(() => {
        this.initData()
        uni.hideLoading()
      }, 400)
    },
    async handleApply() {
      if (this.isApplyed) return
      this.setData({
        isApplyed: true
      })
      const res = await applyActivityApi({})
      if (res.status) {
        uni.showToast({
          title: '提交申请成功',
          icon: 'success',
          mask: true
        })
      } else {
        uni.showToast({
          title: '提交申请失败',
          icon: 'none',
          mask: true
        })
      }
      this.setData({
        isApplyed: false
      })
      this.refresh()
    },
    async handleSignUp() {
      if (this.isSigned) return
      this.setData({
        isSigned: true
      })
      const res = await onsignUpApi({})
      if (res && res.statusCode == 501) {
        uni.showModal({
          title: '提示',
          content: '抱歉，您当前账号下电子面单/客户编码不符合本次活动参与条件，无法参加此次活动 ',
          showCancel: false,
          confirmText: '我知道了'
        })
        this.setData({
          isSigned: false
        })
        return
      }
      if (res && res.status) {
        uni.showToast({
          title: '报名成功',
          icon: 'success',
          mask: true
        })

        this.initData()
      } else {
        uni.showToast({
          title: '报名失败',
          icon: 'none',
          mask: true
        })
      }
      this.setData({
        isSigned: false
      })
    }
  }
}
</script>
<style lang="scss">
img {
  -webkit-user-drag: none; /*webkit浏览器*/
  -moz-user-drag: none; /*Firefox浏览器*/
  -ms-user-drag: none; /*IE浏览器*/
  user-drag: none;
}
body {
  /* 禁用默认的下拉刷新和边界效果,但是依然可以进行滑动导航 */
  overscroll-behavior-y: none;
}
</style>
<style scoped lang="scss">
.haokuai-activity-view {
  height: 100%;

  &.is-app {
    height: 100%;
    background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:0722b99ca84d4af4b346b5d84226dc4c.png');
    background-size: 100% 100%;
    background-position: center;

    padding: 0 35rpx;
    padding-top: 700rpx;
    display: flex;
    justify-content: center;
    padding-bottom: 80rpx;
    .is-app-view {
      display: flex;
      flex-direction: column;
      align-items: center;
      .is-app-container {
        //height: 1060rpx;
        //padding: 15rpx 0rpx;
        background-color: #ffffff;
        border-radius: 24rpx;
        display: flex;
        flex-direction: column;
        margin-bottom: 28rpx;
        padding-bottom: 28rpx;

        .app-item-view {
          width: 100%;

          .app-img {
            margin-left: -26rpx;
            width: 214rpx;
            height: 73rpx;
            margin-top: 20rpx;
          }
          .app-text {
            font-size: 28rpx;
            font-weight: 500;
            color: #333333;
            margin: 0 30rpx;
          }
          .yellow-txt {
            color: #fd8709;
          }
        }
      }
      .activity-view {
        box-sizing: border-box;
        width: 672rpx;
        height: 178rpx;
        padding: 0 32rpx;
        border-radius: 33rpx;
        box-sizing: border-box;
        background: linear-gradient(180deg, #e2efff 10%, #ffffff 88%);
        border-image: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;

        .apply_btn_primary {
          width: 177rpx;
          height: 54rpx;
          line-height: 54rpx;
          font-size: 22rpx;
          text-align: center;
          border-radius: 27rpx;
          color: #ffffff;
        }

        .apply_btn {
          background-color: #006aff;
        }

        .disabled_btn {
          background-color: #c2c4c8;
        }

        .activity-status_ongoing {
          color: #1068e7;
          font-size: 32rpx;
          font-weight: 500;
        }

        .activity-status_end {
          color: #eb2a33;
          font-size: 32rpx;
          font-weight: 500;
        }

        .activity-status_countdown-timer {
          display: flex;
          flex-direction: row;
          align-items: center;
          color: #333333;
          font-size: 28rpx;
        }
        .countdown-number {
          color: #eb2a33;
          font-weight: 500;
          font-size: 32rpx;
          margin-right: 8rpx;
        }
        .countdown-date-range {
          color: #999999;
          font-size: 24rpx;
          margin-left: 5px;
        }
      }
      .signUp-btn_primary {
        width: 448rpx;
        height: 116rpx;
        margin-top: 32rpx;
      }
      .page-footer {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
    }
  }
}
</style>
