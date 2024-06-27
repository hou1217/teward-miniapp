<template>
  <view class="cancel-reason-wrap">
    <view v-if="showTips" class="tips">
      <view class="tips-text">取消订单之前，请务必与客户电联确认</view>
      <image
        class="close-icon"
        src="https://fscdn.zto.com/fs8/M00/D6/1B/CgRUnWZiYR6Ae2qIAAABgPg6vTM897.png"
        @tap="closeTips"
      ></image>
    </view>
    <view class="reason-list">
      <view v-for="(item, index) in reasonList" :key="index" class="reason-col" @tap="reasonChange(index)">
        <view class="reason-col-left">{{ item.desc }}</view>
        <view class="reason-col-right">
          <zto-radio :checked="item.checked" checkedNoBorder></zto-radio>
        </view>
      </view>
    </view>
    <view class="footer">
      <view class="btn-list">
        <!--        <view class="only-cancel-btn">取消订单</view>-->
        <view class="cancel-btn" @tap="goBack">暂不取消</view>
        <view class="action-btn" @tap="sureCancel">确认取消</view>
      </view>
    </view>
  </view>
</template>
<script>
import { cancelOrderApi } from '@/api/storeShopOrder'
import { getPropertiesFromApollo } from '@/api/userInfo'

export default {
  name: 'orderCancelReason',

  components: {},
  data() {
    return {
      showTips: true,
      orderId: '',
      selectReason: null,
      reasonList: []
      // reasonDefaultList: [
      //   {
      //     remark: '客户取消',
      //     cancelType: 22
      //   },
      //   {
      //     remark: '下错单',
      //     cancelType: 23
      //   },
      //   {
      //     remark: '运费贵',
      //     cancelType: 24
      //   },
      //   {
      //     remark: '客户联系不上',
      //     cancelType: 25
      //   },
      //   {
      //     remark: '不符合中通寄递标准',
      //     cancelType: 26
      //   },
      //   {
      //     remark: '揽收时间无法达成一致',
      //     cancelType: 27
      //   },
      //   {
      //     remark: '重复订单',
      //     cancelType: 21
      //   }
      // ]
    }
  },
  computed: {},
  onLoad(options) {
    this.orderCode = options.orderCode
    this.getReasonList()
    // this.$nextTick(() => {
    //   console.log(this.$refs)
    //   this.$refs.num1.focus()
    // })
  },
  methods: {
    getReasonList() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.sendOrderCancelJson'
      })
        .then(res => {
          if (res.status) {
            this.reasonList = res.result ? JSON.parse(res.result) : []
          } else {
            this.reasonList = []
          }
        })
        .catch(() => {
          this.reasonList = []
        })
    },
    closeTips() {
      this.showTips = false
    },
    reasonChange(index) {
      console.log(index)
      this.$nextTick(() => {
        this.reasonList.forEach(i => {
          this.$set(i, 'checked', false)
        })
        this.$set(this.reasonList[index], 'checked', true)
        this.selectReason = this.reasonList[index]
        console.log(this.reasonList)
      })
    },
    goBack() {
      uni.navigateBack({
        delta: 1
      })
    },
    sureCancel() {
      if (!this.selectReason) {
        uni.showToast({
          title: '请选择取消订单原因',
          mask: true,
          icon: 'none'
        })
        return
      }
      uni.showLoading()
      cancelOrderApi({
        orderCode: this.orderCode,
        cancelType: this.selectReason.code,
        remark: this.selectReason.desc
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        if (res.status) {
          uni.showToast({
            title: '取消订单成功',
            mask: true,
            icon: 'none'
          })
          const lastPage = getCurrentPages()[getCurrentPages().length - 2]
          console.log('lastPage====', lastPage)
          if (
            lastPage &&
            (lastPage.route === 'my/goShopSendList/index' ||
              (lastPage.$page && lastPage.$page.fullPath === '/my/goShopSendList/index'))
          ) {
            lastPage.$vm.isFistLoading = true
            setTimeout(() => {
              uni.navigateBack({
                delta: 1
              })
            }, 1000)
            return
          }
          this.goBack()
        } else {
          uni.showToast({
            title: res.message,
            mask: true,
            icon: 'none'
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.cancel-reason-wrap {
  min-height: 100vh;
  width: 100%;
  // height: 277rpx;
  box-sizing: border-box;
  background: #ffffff;
  .reason-list {
    .reason-col {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 38rpx 32rpx;
      border-bottom: 1rpx solid #f5f5f6;
      .reason-col-left {
        font-size: 28rpx;
        color: #1f2835;
      }
    }
  }
  .tips {
    padding: 23rpx 28rpx;
    background-color: #fff5e6;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .tips-text {
      font-size: 26rpx;
      color: #ff9900;
    }
    .close-icon {
      width: 32rpx;
      height: 32rpx;
    }
  }
  .footer {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    padding-bottom: env(safe-area-inset-bottom);
    border-top: 1rpx solid #e4e7ed;
    .btn-list {
      display: flex;
      align-items: center;
      justify-content: space-evenly;
      padding-top: 20rpx;
      padding-bottom: 20rpx;
      .action-btn {
        border-radius: 44rpx;
        width: 327rpx;
        box-sizing: border-box;
        background-color: #006aff;
        padding: 25rpx 0;
        text-align: center;
        font-size: 32rpx;
        color: #ffffff;
      }
      .cancel-btn {
        border-radius: 44rpx;
        width: 327rpx;
        box-sizing: border-box;
        border: 2rpx solid #e0e1e3;
        padding: 25rpx 0;
        text-align: center;
        font-size: 32rpx;
        color: #1f2835;
      }
      .only-cancel-btn {
        width: 686rpx;
        border-radius: 44rpx;
        border: 2rpx solid #e0e1e3;
        padding: 25rpx 0;
        text-align: center;
        font-size: 32rpx;
        color: #1f2835;
      }
    }
  }
}
</style>
