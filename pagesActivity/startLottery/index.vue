<template>
  <view class="container">
    <image class="img-size"
           :src="backgroundUrl"
           mode="widthFix"></image>
    <lff-barrage ref="lffBarrage"
                 :maxTop="100"></lff-barrage>
    <view class="lottery"
          @tap="lottery">
      <image class="lottery-img"
             src="https://fscdn.zto.com/fs21/M00/89/6C/CgRRhGOigqKAXwxjAAD1Kh4VovE196.png"></image>
    </view>
    <!-- 中奖 -->
    <lottery-alert ref="lotteryAlert"
                   imgWidth="561"
                   imgHeight="740"
                   :gift="gift"
                   alertType="1"
                   :bgImgUrl="bgImgUrl"
                   :btnImgList="btnImgList"
                   @cancel="cancel"
                   @addReceive="addReceive"></lottery-alert>
    <!-- 未抽奖 -->
    <lottery-alert ref="lotteryAlertTwo"
                   imgWidth="643"
                   imgHeight="600"
                   alertType="2"
                   :bgImgUrl="bgImgUrlTwo"
                   :btnImgList="btnImgListTwo"
                   @cancel="cancel"></lottery-alert>
    <receiver-info-from-popup :visible.sync="receiverVisible"
                              @success="receiverVisible = false;successV = true" />
    <submit-success-popup :visible.sync="successV" />

  </view>
</template>

<script>
import { startLottery, lotteryUserList } from '@/utils/service.js';
import lotteryAlert from './components/lotteryAlert/lotteryAlert';
import lffBarrage from '../components/lff-barrage/lff-barrage';
import { commonMixin } from '@/utils/mixins/commonMixin'
import { debounce } from '@/utils/util'
import receiverInfoFromPopup from '../../pages/index/components/ReceiverInfoFormPopup'
import submitSuccessPopup from '../../pages/index/components/SubmitSuccessPopup'
export default {
  components: {
    lffBarrage,
    lotteryAlert,
    receiverInfoFromPopup,
    submitSuccessPopup
  },
  mixins: [commonMixin],
  data() {
    return {
      receiverVisible: false,
      successV: false,
      pageName: 'startLottery',
      bgImgUrl: 'https://fscdn.zto.com/fs21/M03/CD/EC/CgRRhWOiwXKAHBoeAAOBQoYLHBU752.png',
      bgImgUrlTwo: 'https://fscdn.zto.com/fs21/M00/CE/2F/CgRRhWOi0x-ABjaNAAGiTen-OaI409.png',
      backgroundUrl: 'https://fscdn.zto.com/fs21/M00/92/B0/CgRRhGOixB-ABg_XAAbw9QVv4VU016.png',
      gift: 0,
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
      btnImgListTwo: [{
        img: 'https://fscdn.zto.com/fs8/M00/B5/F2/CgRfYWOi0waAThoeAAAYnHYF0jo676.png',
        width: 292,
        height: 68,
        left: 0,
        event: 'cancel'
      }],
      list: [],
      addIndex: 0,
      timeoutId: null,
      intervalId: null,
    }
  },
  onLoad(options) {
    uni.hideShareMenu()
    this.colrdo()
  },
  async onShow() {
  },
  computed: {
  },
  onUnload() {
    clearInterval(this.intervalId)
    clearTimeout(this.timeoutId)
  },
  methods: {
    async colrdo() {
      const isLogin = await this.queryHandleUserAuth()
      console.log('-----colrdo-login:', isLogin)
      if (isLogin) {
        lotteryUserList({})
          .then((res) => {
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
          .catch((err) => {
          })
        // this.list = [
        // '小明1抽到了键鼠套装',
        // '小明2抽到了打印机',
        // '小明3抽到了卡车玩偶',
        // '小明4抽到了键鼠套装',
        // '小明5抽到了打印机',
        // '小明6抽到了卡车玩偶',
        // '小明7抽到了键鼠套装',
        // '小明8抽到了打印机',
        // '小明9抽到了卡车玩偶',
        // '小明10抽到了键鼠套装',
        // '小明11抽到了打印机',
        // '小明12抽到了卡车玩偶',
        // '小明13抽到了键鼠套装',
        // '小明14抽到了打印机',
        // '小明15抽到了卡车玩偶',
        // '小明16抽到了键鼠套装',
        // '小明17抽到了打印机',
        // '小明18抽到了卡车玩偶',
        // '小明19抽到了键鼠套装',
        // '小明20抽到了打印机',
        // ]

      }

    },
    async done() {
      for (let i = 0; i < this.list.length; i++) {
        const msg = this.list[this.addIndex]
        console.log('--------1:', msg)
        this.$refs.lffBarrage.add({ item: msg })
        await this.fun('wait')
        this.addIndex += 1;
      }
    },
    fun(prop) {
      return new Promise(resolve => {
        clearTimeout(this.timeoutId)
        this.timeoutId = setTimeout(() =>
          resolve(`done ${prop}`), 1500)
      })
    },
    lottery: debounce(async function () {
      const isLogin = await this.queryHandleUserAuth()
      console.log('-----isLogin:', isLogin)
      if (isLogin) {
        startLottery({})
          .then((res) => {
            console.log('----startLottery:', res)
            if (res.status) {
              const result = res.result ? res.result : {}
              if (result.win) {
                this.gift = result.awardName ? result.awardName : '鼠标套装'
                this.awardImgUrl = result.awardImgUrl ? result.awardImgUrl : ''
                this.$refs.lotteryAlert.open()
              } else {
                this.$refs.lotteryAlertTwo.open()
              }
            } else {
              uni.showToast({
                title: res.message,
                icon: 'none',
                mask: true
              })
            }
          })
          .catch((err) => {
          })
      }
    }, 500),
    cancel() {
      this.$refs.lotteryAlert.close()
      this.$refs.lotteryAlertTwo.close()
      uni.navigateBack({
        delta: 1
      })
    },
    addReceive() {
      this.receiverVisible = true
    }
  }
}
</script>

<style lang="scss" scoped>
@import "./style.scss";
</style>
