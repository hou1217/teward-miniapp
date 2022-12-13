<template>
  <view class="container">
    <view class="send-main-container">
      <view class="panel">
        <view class="order_submit">
          <image class="success-img"
                 src="https://fscdn.zto.com/fs21/M02/36/6A/CgRRhWONWDmAc6G8AADuZ4Z59mU003.png"
                 mode="">
          </image>
          <view class="submitSuccessText">提交成功&nbsp;{{''}}<span v-if="orderLines.length">{{orderLines.length}}&nbsp;{{''}}条</span>
          </view>
          <view class="submitSuccessPrompt">请等待邀请人确认发货</view>
          <view class="btn-list">
            <view class="again"
                  @click="again">
              <text>再下一单</text>
            </view>
            <view class="myOrder"
                  @click="myOrder">
              <text>查看订单</text>
            </view>
          </view>
        </view>
      </view>
      <view class="panel">
        <view class="wxcode">
          <view class="wxcode-left">
            <view class="wxcode-left-text1">长按二维码关注管家公众号</view>
            <view class="wxcode-left-text2">实时物流跟踪及一键拦截</view>
            <view class="wxcode-left-text3">www.yundadan.com</view>
          </view>
          <view class="wxcode-right">
            <image :show-menu-by-longpress="true"
                   class="qrcode-image"
                   src="https://fscdn.zto.com/fs8/M01/B0/FF/CgRfYWMbFpaABYzFAAK9ZfTI3mE696.png"></image>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { formatDate } from '../../../../utils/util.js';
import {
  searchShevles
} from '@/utils/service'
const app = getApp()
export default {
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
    };
  }
    /**
     * 生命周期函数--监听页面加载
     */,
  onLoad(options) {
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
      // uni.navigateTo({
      //   url: '/pagesPackage/invitationPlaceOrder/index'
      // });
      searchShevles({
        shevlesCode: this.shevles
      }).then((res) => {
        app.globalData.putPreloadData('share', Promise.resolve(res));
        app.globalData.query = {};
        setTimeout(() => {
          uni.redirectTo({
            url: `/pagesPackage/wechatSalesmen/pages/viewShare/viewShare?shevlesCode=${this.shevles}`
          });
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
};
</script>
<style scoped lang="scss">
@import "./orderSuccess.scss";
</style>
