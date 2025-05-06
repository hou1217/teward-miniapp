<template>
  <view class="container">
    <view class="send-main-container">
      <view class="panel">
        <view class="order_submit">
          <image
            class="success-img"
            src="https://fscdn.zto.com/fs21/M02/36/6A/CgRRhWONWDmAc6G8AADuZ4Z59mU003.png"
            mode=""
          >
          </image>
          <view class="submitSuccessText"
            >提交成功&nbsp;{{ '' }}<span v-if="orderLines.length">{{ orderLines.length }}&nbsp;{{ '' }}条</span>
          </view>
          <view class="submitSuccessPrompt">请等待邀请人确认发货</view>
          <view class="btn-list">
            <view class="again" @click="again">
              <text>再下一单</text>
            </view>
            <view class="myOrder" @click="myOrder">
              <text>查看订单</text>
            </view>
          </view>
        </view>
      </view>
      <view class="panel">
        <zto-scan-code></zto-scan-code>
      </view>
    </view>
  </view>
</template>

<script>
import ztoScanCode from '../../../../components/zto-scan-code/zto-scan-code'
import { formatDate } from '../../../../utils/util.js'
import { searchShevles, searchShevlesNew } from '@/utils/service'

const app = getApp()
export default {
  components: {
    ztoScanCode
  },
  data() {
    return {
      orderLines: [],
      order: [],
      shevles: {
        wechatSellerPhoto: '',
        wechatSellerNick: ''
      },
      // createDate: '',
      // orderState: '',
      options: null
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */ onLoad(options) {
    this.options = options
    const title = options.from === 'invite' ? '邀请下单' : '下单成功'
    uni.setNavigationBarTitle({
      title
    })

    if (options.orderLines) {
      this.$nextTick(() => {
        this.orderLines = JSON.parse(decodeURIComponent(options.orderLines ? options.orderLines : '[]'))
        this.order = JSON.parse(decodeURIComponent(options.order ? options.order : '[]'))
        this.shevles = JSON.parse(decodeURIComponent(options.shevles ? options.shevles : '{}'))
      })
    }
  },
  /**
   * 监听用户下拉动作
   */
  // onPullDownRefresh: function () {
  //   uni.stopPullDownRefresh();
  // },
  methods: {
    /**
     * 拨打电话
     */
    makeMobileFunc() {
      uni.makePhoneCall({
        phoneNumber: this.mobile
      })
    },
    again() {
      searchShevlesNew({
        shevlesCode: this.shevles
      }).then(res => {
        app.globalData.putPreloadData('share', Promise.resolve(res))
        app.globalData.query = {}
        const result = res.result || {}
        const downOrderType = result?.downOrderType
        const schedulePickUpTimeRangeType = result?.schedulePickUpTimeRangeType
        setTimeout(() => {
          uni.redirectTo({
            url: `/pagesPackage/wechatSalesmen/pages/viewShare/viewShare?shevlesCode=${
              this.shevles
            }&businessUserId=${result.createUserId || ''}${
              downOrderType
                ? `&downOrderType=${downOrderType}&schedulePickUpTimeRangeType=${schedulePickUpTimeRangeType}`
                : ''
            }`
          })
        }, 500)
      })
    },
    myOrder() {
      const url = `${this.$urls.MY_ORDER_LIST}?from=invite`
      console.log('--url:', url)
      uni.navigateTo({
        url
      })
    }
  }
}
</script>
<style scoped lang="scss">
@import './orderSuccess.scss';
</style>
