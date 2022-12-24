<template>
  <view class="container">
    <image class="img-size"
           :src="backgroundUrl"
           mode="widthFix"></image>
    <view class="lottery"
          @tap="lottery">
      <image class="lottery-img"
             src="https://fscdn.zto.com/fs21/M00/89/6C/CgRRhGOigqKAXwxjAAD1Kh4VovE196.png"></image>
    </view>
    <lottery-alert ref="lotteryAlert"
                   imgWidth="561"
                   imgHeight="740"
                   :gift="gift"
                   alertType="1"
                   :bgImgUrl="bgImgUrl"
                   :btnImgList="btnImgList"
                   @cancel="cancel"
                   @addReceive="addReceive"></lottery-alert>
    <lottery-alert ref="lotteryAlertTwo"
                   imgWidth="643"
                   imgHeight="600"
                   alertType="2"
                   :bgImgUrl="bgImgUrlTwo"
                   :btnImgList="btnImgListTwo"
                   @cancel="cancel"></lottery-alert>
	<receiver-info-from-popup :visible.sync="receiverVisible" @success="receiverVisible = false;successV = true" />
	<submit-success-popup :visible.sync="successV" />
				   
  </view>
</template>

<script>
import lotteryAlert from './components/lotteryAlert/lotteryAlert';
import receiverInfoFromPopup from '../../pages/index/components/ReceiverInfoFormPopup'
import submitSuccessPopup from '../../pages/index/components/SubmitSuccessPopup'
export default {
  components: {
    lotteryAlert,
	receiverInfoFromPopup,
	submitSuccessPopup
  },
  mixins: [],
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
      }]
    }
  },
  onLoad(options) {
    uni.hideShareMenu()
  },
  async onShow() {
  },
  computed: {
  },
  methods: {
    lottery() {
      // this.$refs.lotteryAlert.open()
      this.$refs.lotteryAlertTwo.open()

    },
    cancel() {
      // this.$refs.lotteryAlert.close()
      this.$refs.lotteryAlertTwo.close()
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
