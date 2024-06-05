<template>
  <view class="container">
    <image class="img-size" :src="backgroundUrl" mode="widthFix"></image>
    <lff-barrage ref="lffBarrage" :maxTop="100"></lff-barrage>
    <view class="pai">
      <!-- <image class="pai-img"
             src="https://fscdn.zto.com/fs41/M08/8C/21/CgRRbWOsGmOAHaUdAATmE4GqAdA551.png"></image> -->
      <almost-lottery
        v-if="prizeList.length"
        :lottery-size="lotteryConfig.lotterySize"
        :action-size="lotteryConfig.actionSize"
        :ring-count="2"
        :duration="1"
        :img-circled="true"
        :canvasCached="true"
        :prize-list="prizeList"
        :prize-index="prizeIndex"
        @reset-index="prizeIndex = -1"
        @draw-start="lottery"
        @draw-end="handleDrawEnd"
        @finish="handleDrawFinish"
      ></almost-lottery>
    </view>

    <!-- <view class="lottery">
      <image class="lottery-img"
             src="https://fscdn.zto.com/fs21/M00/89/6C/CgRRhGOigqKAXwxjAAD1Kh4VovE196.png"></image>
    </view> -->
    <view class="rule">
      <image class="rule-img" src="https://fscdn.zto.com/fs41/M0A/8C/44/CgRRbWOsGtWABdEjAADXo4JnnYw397.png"></image>
    </view>
    <!-- 中奖 -->
    <lottery-alert
      ref="lotteryAlert"
      imgWidth="561"
      imgHeight="740"
      :gift="gift"
      alertType="1"
      :bgImgUrl="bgImgUrl"
      :awardImgUrl="awardImgUrl"
      :btnImgList="btnImgList"
      @cancel="cancelDs"
      @addReceive="addReceive"
    ></lottery-alert>
    <!-- 未抽奖 -->
    <lottery-alert
      ref="lotteryAlertTwo"
      imgWidth="643"
      imgHeight="600"
      alertType="2"
      :bgImgUrl="bgImgUrlTwo"
      :btnImgList="btnImgListTwo"
      @cancel="cancelDs"
    ></lottery-alert>
    <receiver-info-from-popup :visible.sync="receiverVisible" @success="successMethod" />
    <submit-success-popup :visible.sync="successV" @ensure="ensure" />
  </view>
</template>

<script>
import { startLottery } from '@/utils/service.js'
import {
  lotteryUserList
} from '@/api/activity'
import lotteryAlert from './components/lotteryAlert/lotteryAlert'
import lffBarrage from '../components/lff-barrage/lff-barrage'
import { commonMixin } from '@/utils/mixins/commonMixin'
import { debounce } from '@/utils/util'
import receiverInfoFromPopup from '../../pages/index/components/ReceiverInfoFormPopup'
import submitSuccessPopup from '../../pages/index/components/SubmitSuccessPopup'
import AlmostLottery from '../components/almost-lottery/almost-lottery.vue'
import { clearCacheFile, clearStore } from '../components/almost-lottery/almost-utils.js'

const app = getApp()
export default {
  components: {
    lffBarrage,
    lotteryAlert,
    receiverInfoFromPopup,
    submitSuccessPopup,
    AlmostLottery
  },
  mixins: [commonMixin],
  data() {
    return {
      name: 'startLottery',
      receiverVisible: false,
      successV: false,
      pageName: 'startLottery',
      bgImgUrl: 'https://fscdn.zto.com/fs21/M03/CD/EC/CgRRhWOiwXKAHBoeAAOBQoYLHBU752.png',
      bgImgUrlTwo: 'https://fscdn.zto.com/fs21/M00/CE/2F/CgRRhWOi0x-ABjaNAAGiTen-OaI409.png',
      backgroundUrl: 'https://fscdn.zto.com/fs41/M01/8C/21/CgRRbWOsGmOAZ14NAAPT3U2tlZs797.png',
      gift: '键鼠套装',
      awardImgUrl: '',
      btnImgList: [
        {
          img: 'https://fscdn.zto.com/fs8/M04/B5/7F/CgRfYWOihgmALtV-AACGSTv9rgE618.png',
          width: 191,
          height: 68,
          left: 0,
          event: 'cancel'
        },
        {
          img: 'https://fscdn.zto.com/fs21/M00/8A/6F/CgRRhGOihgmAO7knAACz336Qz-k325.png',
          width: 236,
          height: 68,
          left: 27,
          event: 'addReceive'
        }
      ],
      btnImgListTwo: [
        {
          img: 'https://fscdn.zto.com/fs8/M00/B5/F2/CgRfYWOi0waAThoeAAAYnHYF0jo676.png',
          width: 292,
          height: 68,
          left: 0,
          event: 'cancel'
        }
      ],
      list: [],
      addIndex: 0,
      timeoutId: null,
      intervalId: null,
      timeoutTwoId: null,
      isLoadingLottery: false,
      prizeList: [],
      prizeIndex: -1, // 中奖下标
      // 以下是转盘配置相关数据
      lotteryConfig: {
        // 抽奖转盘的整体尺寸，单位rpx
        lotterySize: 600,
        // 抽奖按钮的尺寸，单位rpx
        actionSize: 200
      }
    }
  },
  onLoad(options) {
    uni.hideShareMenu()
    this.colrdo()
  },
  onShow() {
    this.getPrizeList()
  },
  computed: {},
  onUnload() {
    clearInterval(this.intervalId)
    clearTimeout(this.timeoutId)
  },
  methods: {
    successMethod() {
      this.receiverVisible = false
      this.successV = true
    },
    ensure() {
      this.successV = false
      uni.navigateBack({
        delta: 1
      })
    },
    async colrdo() {
      const isLogin = await this.$handleUserLogin()
      console.log('-----colrdo-login:', isLogin)
      if (isLogin) {
        lotteryUserList({})
          .then(res => {
            console.log('----lotteryUserList:', res)
            if (res.status) {
              const result = res.result ? res.result : []
              this.list = result
              if (this.list.length > 0) {
                this.done()
                clearInterval(this.intervalId)
                this.intervalId = setInterval(() => {
                  this.addIndex = 0
                  this.done()
                }, this.list.length * 1500)
              }
            }
          })
          .catch(err => {})
      }
    },
    async done() {
      for (let i = 0; i < this.list.length; i++) {
        const msg = this.list[this.addIndex]
        // console.log('--------1:', msg)
        this.$refs.lffBarrage.add({ item: msg })
        await this.fun('wait')
        this.addIndex += 1
      }
    },
    fun(prop) {
      return new Promise(resolve => {
        clearTimeout(this.timeoutId)
        this.timeoutId = setTimeout(() => resolve(`done ${prop}`), 1500)
      })
    },
    lottery: debounce(async function() {
      app.globalData.zcatTrack('抽奖页-点击【开始抽奖】')
      const isLogin = await this.$handleUserLogin()
      console.log('-----isLogin:', isLogin)
      if (isLogin) {
        if (this.isLoadingLottery) {
          return
        }
        this.isLoadingLottery = true
        startLottery({})
          .then(res => {
            console.log('----startLottery:', res)
            if (res.status) {
              const result = res.result ? res.result : {}
              if (result.win) {
                this.gift = result.awardName ? result.awardName : '鼠标套装'
                this.awardImgUrl = result.awardImgUrl ? result.awardImgUrl : ''
                const list = [...this.prizeList]
                const prize = list.filter(item => item.prizeName === this.gift)

                // 拿到后端返回的 prizeId 后，开始循环比对得出那个中奖的数据
                for (let i = 0; i < list.length; i++) {
                  const item = list[i]
                  if (item.prizeId === prize[0].prizeId) {
                    // 中奖下标
                    this.prizeIndex = i
                    break
                  }
                }

                // this.$refs.lotteryAlert.open()
              } else {
                this.prizeIndex = 7
                // this.$refs.lotteryAlertTwo.open()
              }
            } else {
              this.prizeIndex = 7
              uni.showToast({
                title: res.message,
                icon: 'none',
                mask: true
              })
            }
            clearTimeout(this.timeoutTwoId)
            this.timeoutTwoId = setTimeout(() => {
              this.isLoadingLottery = false
            }, 1000)
          })
          .catch(err => {
            this.prizeIndex = 7
            clearTimeout(this.timeoutTwoId)
            this.timeoutTwoId = setTimeout(() => {
              this.isLoadingLottery = false
            }, 1000)
          })
      }
    }, 300),
    cancelDs() {
      this.$refs.lotteryAlert.close()
      this.$refs.lotteryAlertTwo.close()
      uni.navigateBack({
        delta: 1
      })
    },
    addReceive() {
      this.receiverVisible = true
    },
    receiverSuccess() {
      this.receiverVisible = false
      this.successV = true
    },
    // 获取奖品列表
    getPrizeList() {
      this.prizeList = [
        {
          prizeId: 1,
          prizeName: '打印机',
          prizeStock: 1000,
          prizeWeight: 200,
          prizeImage: 'https://fscdn.zto.com/fs41/M08/CA/BC/CgRRbWOtXPiAW49-AAAM3Yel6us937.png'
        },
        {
          prizeId: 2,
          prizeName: '卡车玩偶',
          prizeStock: 1000,
          prizeWeight: 50,
          prizeImage: 'https://fscdn.zto.com/fs41/M03/CA/BC/CgRRbWOtXPiAJZSaAAAbkqQKt6o972.png'
        },
        {
          prizeId: 3,
          prizeName: '打印机',
          prizeStock: 1000,
          prizeWeight: 80,
          prizeImage: 'https://fscdn.zto.com/fs41/M08/CA/BC/CgRRbWOtXPiAW49-AAAM3Yel6us937.png'
        },
        {
          prizeId: 4,
          prizeName: '键鼠套装',
          prizeStock: 1000,
          prizeWeight: 10,
          prizeImage: 'https://fscdn.zto.com/fs41/M0B/4A/48/CgRReWOtXPiARl4ZAAAREaRc6qc728.png'
        },
        {
          prizeId: 5,
          prizeName: '卡车玩偶',
          prizeStock: 1000,
          prizeWeight: 3000,
          prizeImage: 'https://fscdn.zto.com/fs41/M03/CA/BC/CgRRbWOtXPiAJZSaAAAbkqQKt6o972.png'
        },
        {
          prizeId: 6,
          prizeName: '键鼠套装',
          prizeStock: 1000,
          prizeWeight: 120,
          prizeImage: 'https://fscdn.zto.com/fs41/M0B/4A/48/CgRReWOtXPiARl4ZAAAREaRc6qc728.png'
        },
        {
          prizeId: 7,
          prizeName: '谢谢参与',
          prizeStock: 1000,
          prizeWeight: 10000,
          prizeImage: 'https://fscdn.zto.com/fs41/M0B/CA/BC/CgRRbWOtXPiAd4t1AAAQKm5N3zE307.png'
        },
        {
          prizeId: 8,
          prizeName: '谢谢参与',
          prizeStock: 1000,
          prizeWeight: 3000,
          prizeImage: 'https://fscdn.zto.com/fs41/M0B/CA/BC/CgRRbWOtXPiAd4t1AAAQKm5N3zE307.png'
        }
      ]
    },
    // 本次抽奖结束
    handleDrawEnd() {
      // console.log('旋转结束，执行拿到结果后到逻辑')
      // 旋转结束后，开始处理拿到结果后的逻辑
      const prizeName = this.prizeList[this.prizeIndex].prizeName
      if (prizeName === '谢谢参与') {
        this.$refs.lotteryAlertTwo.open()
      } else {
        this.$refs.lotteryAlert.open()
      }
    },
    // 抽奖转盘绘制完成
    handleDrawFinish(res) {
      // console.log('抽奖转盘绘制完成', res)
    }
  }
}
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>
