<template>
  <div :class="{ 'haokuai-activity-view': true, 'is-app': !calIsPC, 'is-pc': calIsPC }">
    <div v-if="calIsPC">
      <div class="header-content"></div>
      <div class="page-content">
        <div class="page-content-bg">
          <div class="item">
            <img
              class="img"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:b942a7de93d344ca83b59f2bcaaa0189.png"
            />
            <div class="text">
              中通快递管家为广大客户推出“中通好快限时免费15天”活动，旨在让更多用户体验中通好快的高效物流服务。活动期间，符合条件的客户可享受15天的中通好快服务免费试用
            </div>
          </div>
          <div class="item mt-28">
            <img
              class="img"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:8577a4639f9449fc984343ed818fd202.png"
            />
            <div class="text">{{ activityStartTime }}至{{ activityEndTime }}</div>
          </div>
          <div class="item mt-28">
            <img
              class="img"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:f0ceb5fe340e436c86f277b144eeaf34.png"
            />
            <div class="text">
              符合规则的未开通好快的电子面单账号或客户编码
            </div>
          </div>
          <div class="item mt-28">
            <img
              class="img"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:0d8f82735bcc4cbb9ab759d3ecc77d90.png"
            />
            <div class="text">
              从报名成功之日起，享受15天的中通好快服务免费试用
            </div>
          </div>
          <div class="item mt-28">
            <img
              class="img"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:b67ac89d6bcc42ac92392a7a571905cc.png"
            />
            <div class="text">
              试用期内，需通过中通快递管家渠道（PC、小程序、APP)打单发货，发出的快件可升级为中通好快服务。PC端支持渠道包含电商平台打单（拼多多、淘宝、抖音、快手）、电商自定义打单、极速版打单
            </div>
          </div>
          <div class="item mt-28">
            <img
              class="img"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:add99a578a444d2e8efa36282fecc595.png"
            />
            <div class="text">
              对于活动过程中通过任何方式恶意刷单，进行获利行为，情况严重者，中通总部有权中止客户活动参与资格；此次活动最终解释权归快递管家团队所有
            </div>
          </div>
          <div class="page-footer mt-28">
            <img
              v-if="participatingStatus === 0 && activityDeadlineDays > 0"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:3e8ff68938934c40a6722b287be2537d.png"
              class="signUp-btn_primary"
              @click="() => handleSignUp()"
            />
            <div v-if="participatingStatus === 1" class="activity-view mt-28">
              <div class="pending-left-view">
                <div v-if="trialDeadlineDays" class="activity-status_ongoing">试用中</div>
                <div v-if="!trialDeadlineDays" class="activity-status_end">已到期</div>
                <div class="activity-status_countdown-timer mt-12">
                  <div v-if="!!trialDeadlineDays" class="countdown-number">{{ trialDeadlineDays }}</div>
                  {{ !!trialDeadlineDays ? '天后到期' : '' }}
                  <div class="countdown-date-range">试用时间：{{ trialStartTime }}-{{ trialEndTime }}</div>
                </div>
              </div>
              <div class="pending-right-view">
                <div v-if="!applyStatus" class="apply_btn_primary apply_btn" @click="handleApply">申请正式开通</div>
                <div v-if="applyStatus === 2" class="apply_btn_primary apply_btn">正式开通</div>
                <div v-if="applyStatus === 1" class="apply_btn_primary disabled_btn">已提交申请</div>
              </div>
            </div>

            <img
              v-if="activityDeadlineDays <= 0"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:6659c6bd8dae40c8a314fad0c5a50da5.png"
              class="signUp-btn_primary mt-28"
            />
          </div>
        </div>
      </div>
    </div>
    <div v-else class="is-app-view">
      <div class="is-app-container">
        <div class="app-item-view">
          <img
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:d38c506d170943cb978573f82b64302a.png"
            class="app-img"
          />
          <div class="app-text">
            中通快递管家为广大客户推出“中通好快限时免费15天”活动，旨在让更多用户体验中通好快的高效物流服务。活动期间，符合条件的客户可享受15天的中通好快服务免费试用
          </div>
        </div>
        <div class="app-item-view">
          <img
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:2ab1261d3db548268cb0a402a65cd7b4.png"
            class="app-img"
          />
          <div class="app-text">{{ activityStartTime }}至{{ activityEndTime }}</div>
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
          v-if="participatingStatus === 0 && activityDeadlineDays > 0"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:3e8ff68938934c40a6722b287be2537d.png"
          class="signUp-btn_primary"
          @click="() => handleSignUp()"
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
            <div v-if="!applyStatus" class="apply_btn_primary apply_btn" @click="handleApply">申请正式开通</div>
            <div v-if="applyStatus === 1" class="apply_btn_primary disabled_btn">已提交申请</div>
          </div>
        </div>

        <img
          v-if="activityDeadlineDays <= 0"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:6659c6bd8dae40c8a314fad0c5a50da5.png"
          class="signUp-btn_primary mt-28"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { SOURCE_FOR_HOST_KEY, SOURCE_ORIGIN_URL } from './utils/index'
import { getToken } from '@/utils/service'
import { queryHaoKuaiActApi, applyActivityApi, onsignUpApi } from '@/api/activity'
import { env } from '@/config/env'

export default {
  name: 'hkActivity',
  components: {},
  data() {
    return {
      inited: false,
      source: '', // 来源1: pc, 2: 小程序， 3:app
      token: '', // 请求token
      participatingStatus: 0, // 活动报名状态：0-未报名，1-已报名
      applyStatus: 1, // 申请状态：0-未申请，1-申请中，2-已归档
      trialStartTime: '', // 试用开始时间
      trialEndTime: '', // 试用结束时间
      trialDeadlineDays: 2, // 试用截止天数
      activityStartTime: 0, // 活动开始时间
      activityEndTime: 0, // 活动结束时间
      activityDeadlineDays: 2, // 活动截止天数
      allOpened: false // true 全部电子面单已经全部开通， false 是部分开通
    }
  },
  computed: {
    calIsPC() {
      return SOURCE_FOR_HOST_KEY.PC === this.source
    }
  },
  onLoad(options) {
    const query = options.query
    this.source = options.source
    // 不在三端内, 直接退出
    if (![SOURCE_FOR_HOST_KEY.PC, SOURCE_FOR_HOST_KEY.APPLET, SOURCE_FOR_HOST_KEY.APP].includes(this.source)) return
    if ([SOURCE_FOR_HOST_KEY.PC, SOURCE_FOR_HOST_KEY.APPLET].includes(this.source)) {
      // PC 和 小程序, 直接去query里的token
      this.token = query?.token
    } else {
      this.token = getToken()
    }
    // token不存在, 直接退出
    if (!this.token) return
    // 保存token到localStorage, 供请求层使用
    uni.setStorageSync('h5-token', this.token)
    uni.setStorageSync('h5-channel', this.source)
    // 非生产环境支持自定义xDubboTag
    if (env.ENV !== 'PRO' && query.xDubboTag) {
      env.tag = query.xDubboTag
    }
    this.initData()

    const u = navigator.userAgent
    if (u.indexOf('iPhone') > -1) {
      console.log('不支持iPhone')
    }
  },
  beforeDestroy() {
    console.log('不支持iPhone')
  },
  mounted() {
    this.initData()

    // if (!this.calIsPC) return
    window.addEventListener(
      'message',
      event => {
        const { type, method, query } = event.data
        console.log('收到好快消息:', event, SOURCE_ORIGIN_URL[env.env], query)
        if (type === 'message' && method === 'getUserInfo') {
        }
        // 验证消息来源（重要！）
        if (event.origin !== 'https://example.com') return

        // 处理逻辑...
      },
      false
    )
  },
  methods: {
    getAppToken() {
      return new Promise(resolve => {
        ZMemoryStore.get('business-festival-h5-token', data => {
          console.log(`business-festival-h5-token ==> ${data}`)
          resolve(data)
        })
      })
    },
    initData() {
      queryHaoKuaiActApi({ activityId: 6 }).then(res => {
        if (res.status && res.result) {
          this.setData(res.result)
        } else {
          // uni.showToast({
          //   title: res.message,
          //   icon: 'none',
          //   mask: true
          // })
        }
      })
    },

    onSignUpSuccess() {
      const parentWindow = window.parent
      if (!parentWindow) return
      parentWindow.postMessage({ type: 'dialog', method: 'closeIm' }, '*')
      this.ruleVisible = true
    },
    onSignUpErr() {
      const parentWindow = window.parent
      if (!parentWindow) return
      parentWindow.postMessage({ type: 'dialog', method: 'closeIm' }, '*')
      this.recordVisible = true
    },
    handleApply() {
      applyActivityApi().then(res => {
        if (res.status) {
          uni.showToast({
            title: '开通成功',
            icon: 'success',
            mask: true
          })
          this.initData()
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    handleSignUp() {
      onsignUpApi()
        .then(res => {
          if (res.status) {
            uni.showToast({
              title: '报名成功',
              icon: 'success',
              mask: true
            })
            this.initData()
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {})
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
  min-height: 100%;
  .act-floatwrap {
    position: fixed;
    right: 0;
    z-index: 10;
    .act-rule {
      display: flex;
      align-items: center;
      background: rgba(0, 0, 0, 0.3);
      color: #ffffff;
      cursor: pointer;
    }
  }
  &.is-pc {
    height: 100%;
    position: relative;
    background-color: #dfebf9;
    display: flex;
    justify-content: flex-start;
    flex-direction: column;
    align-items: center;
    .header-content {
      //overflow: hidden;
      background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:03aea6b6bee7454285cb78ee0eab338a.png');
      background-size: 100% 100%;
      background-repeat: no-repeat;
      background-position: center;
      width: 100%;
      height: 398px;
      .header-image {
        width: 100%;
        height: 203px;
      }
    }
    .page-content-bg {
      width: 1246px;
      height: 719px;
      background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:087bbc659c854d5bae499c766259dbdc.png');
      background-size: 100% 100%;
      background-repeat: no-repeat;
      background-position: center;
      position: absolute;
      top: 156px;
      left: 50%;
      margin-left: -623px;
      padding: 49px 76px 0 76px;
      box-sizing: border-box;

      .item {
        display: flex;
        flex-direction: row;

        align-items: center;

        .img {
          width: 127px;
          height: 37px;
          margin-right: 15px;
        }
        .text {
          font-size: 16px;
          font-weight: 500;
          color: #333333;
        }
      }
      .page-footer {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        .signUp-btn_primary {
          width: 264px;
          height: 68px;
          cursor: pointer;
        }
        .signUp-end {
          width: 264px;
          height: 68px;
          margin-top: 14px;
        }
        .activity-view {
          box-sizing: border-box;
          width: 753px;
          height: 100px;
          padding: 0 32px;
          border-radius: 24px;
          background: linear-gradient(180deg, #e2efff 10%, rgba(233, 239, 252, 0.45) 88%);
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;

          .apply_btn_primary {
            width: 99px;
            height: 32px;
            line-height: 32px;
            font-size: 12px;
            text-align: center;
            border-radius: 16px;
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
            font-size: 20px;
            font-weight: 500;
          }

          .activity-status_end {
            color: #eb2a33;
            font-size: 20px;
            font-weight: 500;
          }

          .activity-status_countdown-timer {
            display: flex;
            flex-direction: row;
            align-items: center;
            color: #333333;
            font-size: 14px;
          }
          .countdown-number {
            color: #eb2a33;
            font-weight: 500;
            font-size: 20px;
            margin-right: 8px;
          }
          .countdown-date-range {
            color: #999999;

            margin-left: 5px;
          }
        }
      }
    }
    .mt-28 {
      margin-top: 1rem;
    }
    .mt-12 {
      margin-top: 12px;
    }
  }
  &.is-app {
    height: 100vh;
    background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:0722b99ca84d4af4b346b5d84226dc4c.png');
    background-size: 100% 100%;
    background-position: center;

    padding: 0 35rpx;
    padding-top: 760rpx;
    display: flex;
    justify-content: center;
    .is-app-view {
      display: flex;
      flex-direction: column;
      align-items: center;
      .is-app-container {
        height: 1060rpx;
        //padding: 15rpx 0rpx;
        background-color: #ffffff;
        border-radius: 24rpx;
        display: flex;
        flex-direction: column;
        margin-bottom: 28rpx;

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
