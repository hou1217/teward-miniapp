<template>
  <uni-popup ref="dialog"
             type="center"
             :mask-click="closeOnClickModal"
             @change="changeVisibleState">
    <view class="popup-container"
          v-if="alertType==='1' || alertType==='3'">
      <image class="img"
             :src="bgImgUrl"
             :style="[{width:imgWidth+'rpx'},{height:imgHeight+'rpx'}]"
             v-if="bgImgUrl"></image>
      <view class="gift" :class="alertType==='3' ? 'onlyGift' : ''"
            :style="[{width:giftImg.width+'rpx'},{height:giftImg.height+'rpx'}]"
            v-if="awardImgUrl">
        <image class="gift-img"
               :src="awardImgUrl"></image>
			   
      </view>
	  <view class="award-text" v-if="alertType==='3'">
	  				   <view class="text1">我们将尽快为您寄出奖品～</view>
	  				   <view class="text2">若因疫情原因，导致发货时间延迟，敬请谅解</view>
	  </view>
      <view class="list" :class="alertType==='3' ? 'onlyGiftList' : ''">
        <image v-for="(item, index) in btnImgList"
               class="list-btn"
               :src="item.img"
               :style="[{marginLeft: item.left+'rpx'},{width:item.width+'rpx'},{height:item.height+'rpx'}]"
               :key="index"
               @click="triggerEvent(item)"></image>
      </view>
    </view>
    <view class="popup-container"
          v-if="alertType==='2'">
      <image class="img"
             :src="bgImgUrl"
             :style="[{width:imgWidth+'rpx'},{height:imgHeight+'rpx'}]"
             v-if="bgImgUrl"></image>

      <view class="list bom">
        <image v-for="(item, index) in btnImgList"
               class="list-btn"
               :src="item.img"
               :style="[{marginLeft: item.left+'rpx'},{width:item.width+'rpx'},{height:item.height+'rpx'}]"
               :key="index"
               @click="triggerEvent(item)"></image>
      </view>
    </view>
  </uni-popup>
</template>
<script>
import uniPopup from '@/components/uni-popup/uni-popup';
export default {
  components: {
    uniPopup
  },
  props: {
    // 点击蒙层是否可关闭
    closeOnClickModal: {
      type: Boolean,
      default: false
    },
    // 
    alertType: {
      type: String,
      default: '1'
    },
    awardImgUrl: {
      type: String,
      default: ''
    },
    // 图片长度
    imgWidth: {
      type: String,
      default: ''
    },
    // 图片高度
    imgHeight: {
      type: String,
      default: ''
    },
    bgImgUrl: {
      type: String,
      default: ''
    },
    gift: {
      type: String,
      default: '键鼠套装'
    },
    btnImgList: {
      type: Array,
      default: () => []
    },
  },
  computed: {
    giftImg() {
      const { gift, giftArr } = this
      const obj = giftArr.filter(item => item.gift === gift)
      console.log('---obj:', obj)
      return obj[0]
    }
  },
  data() {
    return {
      name: 'lotteryAlert',
      giftArr: [{
        width: 290,
        height: 95,
        gift: '打印机',
        img: 'https://fscdn.zto.com/fs21/M00/CD/B6/CgRRhWOiseWATrB7AAEAiESVhW8131.png'
      }, {
        width: 373,
        height: 73,
        gift: '键鼠套装',
        img: 'https://fscdn.zto.com/fs8/M05/38/E9/CgRUnWOiseWAC_fVAAFE2U_64G4604.png'
      }, {
        width: 322,
        height: 94,
        gift: '卡车玩偶',
        img: 'https://fscdn.zto.com/fs21/M00/92/70/CgRRhGOiseWAbQP6AAF3SPrnO9U051.png'
      }]
    }
  },
  methods: {
    triggerEvent(btn) {
      if (btn && btn.event) {
        this.$emit(btn.event)
      }
    },
    // 打开弹框
    open() {
      this.$refs.dialog.open()
    },
    // 关闭弹框
    close() {
      this.$nextTick(() => {
        this.$refs.dialog && this.$refs.dialog.close()
      })
    },
    changeVisibleState(visibleState) {
      if (!visibleState) {
        this.$emit('close')
      }
    }
  }
}
</script>
<style scoped lang="scss">
@import "./index";
</style>
