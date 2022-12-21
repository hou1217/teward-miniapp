<template>
  <view class="advertising"
        v-if="show">
    <view class="advertising-shandow"
          @tap="advertisingClose"></view>
    <view class="advertising-box">
      <view class="advertising-close"
            @tap="advertisingClose">
        <view class="line x"></view>
        <view class="line y"></view>
      </view>
      <view class="advertising-img">
        <image :src="advertisingData.jumperShowContent"></image>
      </view>
      <view class="advertising-hide"
            @tap="handleBannerClick">
        <image :src="advertisingData.jumperShowBtn"></image>
      </view>
    </view>
  </view>
</template>

<script>
import {
  getUserElectrialInfoMini,
  querySheetListByScene
} from '@/utils/service'
export default {
  name: 'ztoAdvertising',
  props: {
    pro: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      show: false,
      advertisingData: {},
      advertisingTimer: null
    }
  },
  computed: {},
  methods: {
    // 开启广告
    advertisingShow() {
      this.show = true
      // this.advertisingTimer = setTimeout(() => {
      //   this.show = false
      // }, 5000)
    },
    // 关闭广告
    advertisingClose() {
      this.show = false
      // clearTimeout(this.advertisingTimer)
    },
    // 7天内不再提示
    // notShowAdvert() {
    //   api
    //     .notShowAdvert({
    //       data: { jumperId: this.advertisingData.id }
    //     })
    //     .then((res) => {
    //       this.advertisingClose()
    //     })
    //     .catch(() => {
    //       this.advertisingClose()
    //     })
    // },
    // 获取开屏广告图片
    getOpenAdvert() {
      // api
      //   .getOpenScreenAds({
      //     data: {}
      //   })
      //   .then((res) => {
      //     if (res) {
      //       if (res.needShow) {
      //         this.advertisingData = res
      //         this.advertisingShow()
      //       }
      //     }
      //   })
      //   .catch(() => {
      //   })
      this.advertisingData = {
        jumperShowContent: 'https://fscdn.zto.com/fs8/M00/50/7C/CgRfYWOcEwCAf1p8AAgUsVDwXZk431.png',
        jumperShowBtn: 'https://fscdn.zto.com/fs8/M03/50/7C/CgRfYWOcEwGALakgAABApJqAgng879.png',
        jumperUrl: '/pagesPackage/center/page/eFaceAccount/eFaceAccount'
      }
      this.advertisingShow()
    },
    // 跳转事件
    async handleBannerClick() {
      // 点击弹窗判断当前管家账号是否已绑定中通电子面单
      //（①含手动添加的线下面单，手动添加的线上面单，协议快递员，店铺授权的线上面单，自动绑定面单、crm绑定面单；
      // ②不含pc共享面单，小程序分享面单，子账号授权面单，只充值的线上面单，非中通面单），没有则弹窗提示：您还没有中通电子面单，请去绑定电子面单获取参与资格。
      try {
        const res = await querySheetListByScene({ scene: 'OPERATE_THE_ACTIVITY' })

        if (res.status) {
          const efaceList = [{}]
          if (efaceList.length === 0) {
            // 弹窗
            this.$emit('showElectBind')
          } else {
            this.advertisingClose()
            // 先去活动页抽奖页 正式:活动详情页
            uni.navigateTo({
              url: `/pagesActivity/startLottery/index`
            })
          }
        }
      } catch (e) {
        console.warn('获取快递员列表', e);
      }

    },
    concel() {
      // 关闭弹窗
    },
    confirm() {

    }
  }
}
</script>
<style lang="scss" scoped>
@import "./index.scss";
</style>

