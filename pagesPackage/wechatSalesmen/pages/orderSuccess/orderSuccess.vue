<template>
  <view class="container">
    <view class="send-main-container">
      <view class="panel">
        <view class="order_submit">
          <image class="success-img"
                 src="https://fscdn.zto.com/fs21/M02/36/6A/CgRRhWONWDmAc6G8AADuZ4Z59mU003.png"
                 mode="">
          </image>
          <view class="submitSuccessText"
                v-if="orderState === '1'">订单已被取消</view>
          <view class="submitSuccessText"
                v-if="orderState === '0' || !orderState">提交成功
          </view>
          <view class="submitSuccessPrompt"
                v-if="orderState === '0' || !orderState">请等待邀请人确认发货</view>
          <view class="btn-list">
            <view class="again"
                  @click="again">
              <text>再下一单</text>
            </view>
            <view class="myOrder"
                  @click="myOrder">
              <text>我的订单</text>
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
    <!-- <view class="order_submit">
      <view class="order_submit_head1">
        <view class="submitSuccessText"
              v-if="orderState === '1'">订单已被取消</view>
        <view class="submitSuccessText"
              v-if="orderState === '0' || !orderState">提交成功</view>
        <view class="submitSuccessPrompt"
              v-if="orderState === '0' || !orderState">请等待邀请人确认发货</view>
      </view>
      <view class="order_submit_head2">
        <image src="/static/images/print_success.png"></image>
      </view>
    </view>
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
    <view class="collectConBox">
      <view class="collectCon">
        <view class="collectIco">收</view>
        <view class="collectText">
          <view class="collectName">{{ order.buyerName }} {{ order.buyerMobile || order.buyerPhone || '无' }}</view>
          <view class="collectProvince">{{ order.buyerProvince }} {{ order.buyerCity }} {{ order.buyerCountry }}</view>
          <view class="collectProvince">{{ order.buyerAddress }}</view>
        </view>
      </view>
      <view class="shopListBox"
            v-for="(item, index) in orderLines"
            :key="index">
        <image :src="item.productImage ? item.productImage : '/static/pages/images/noneImage.jpg'"
               class="shopImage"></image>

        <view class="shopConBox">
          <view class="shopName">{{ item.productDescription }}</view>
          <view class="shopCon">
            <view class="shopCount">数量： {{ item.quantity || 1 }}</view>
            <view class="shopPrice">价格： ￥{{ item.price || 0 }}</view>
          </view>
        </view>
      </view>

      <view class="remark">备注： {{ order.buyerMessage || '无' }}</view>

      <view class="invitationPerson">
        <view>邀请人：</view>
        <image :src="shevles.wechatSellerPhoto"
               class="personIco"></image>
        <view class="personName">{{ shevles.wechatSellerNick }}</view>
      </view>

      <view class="createTime">提交时间： {{ createDate }}</view>
    </view> -->
  </view>
</template>

<script>
import { formatDate } from '../../../../utils/util.js';
export default {
  data() {
    return {
      orderLines: [],
      order: {
        buyerName: '',
        buyerMobile: '',
        buyerPhone: '',
        buyerProvince: '',
        buyerCity: '',
        buyerCountry: '',
        buyerAddress: '',
        buyerMessage: ''
      },
      shevles: {
        wechatSellerPhoto: '',
        wechatSellerNick: ''
      },
      createDate: '',
      orderState: ''
    };
  }
    /**
     * 生命周期函数--监听页面加载
     */,
  onLoad(options) {
    const title = options.from === 'viewShare' ? '邀请下单' : '下单成功'
    uni.setNavigationBarTitle({
      title
    });

    if (options.orderLines) {
      this.setData({
        orderLines: JSON.parse(decodeURIComponent(options.orderLines)),
        order: JSON.parse(decodeURIComponent(options.order)),
        shevles: JSON.parse(decodeURIComponent(options.shevles)),
        createDate: formatDate(new Date(JSON.parse(decodeURIComponent(options.order)).createDate)),
        orderState: options.orderState
      });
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
      uni.navigateBack({
        delta: 1
      })
    },
    myOrder() {

    }
  }
};
</script>
<style scoped lang="scss">
@import "./orderSuccess.scss";
// .submitSuccessText {
//   font-size: 34rpx;
//   color: #333;
//   margin-bottom: 10rpx;
// }

// .submitSuccessPrompt {
//   font-size: 28rpx;
//   color: #999;
// }

// .order_submit_head2 image {
//   width: 240rpx;
//   height: 160rpx;
// }

// .collectConBox {
//   padding: 20rpx 0;
//   width: 100%;
//   background: #fff;
// }

// .collectCon {
//   display: flex;
//   align-items: center;
//   padding: 0 30rpx 20rpx;
//   border-bottom: 2rpx solid #ccc;
// }

// .collectIco {
//   width: 44rpx;
//   height: 44rpx;
//   font-size: 22rpx;
//   color: #fff;
//   background: #ff8a00;
//   border-radius: 50%;
//   text-align: center;
//   line-height: 44rpx;
//   margin-right: 30rpx;
// }

// .collectName {
//   color: #333333;
//   font-size: 30rpx;
//   margin-bottom: 10rpx;
// }

// .collectProvince {
//   color: #999999;
//   font-size: 24rpx;
// }

// .shopListBox {
//   padding: 20rpx 30rpx;
//   border-bottom: 2rpx solid #ccc;
//   display: flex;
//   align-items: center;
//   justify-content: flex-start;
// }

// .shopImage {
//   width: 120rpx;
//   height: 120rpx;
//   margin-right: 20rpx;
// }

// .shopCon {
//   display: flex;
//   align-items: center;
//   justify-content: flex-start;
// }

// .shopCount,
// .shopPrice {
//   font-size: 28rpx;
//   color: #333333;
// }

// .shopCount {
//   margin-right: 30rpx;
// }

// .shopName {
//   overflow: hidden;
//   font-size: 28rpx;
//   color: #333;
//   margin-bottom: 26rpx;
// }

// .remark {
//   font-size: 30rpx;
//   color: #333;
//   padding: 20rpx 30rpx;
//   border-bottom: 2rpx solid #ccc;
// }

// .invitationPerson {
//   display: flex;
//   align-items: center;
//   font-size: 30rpx;
//   color: #333;
//   padding: 30rpx 30rpx 20rpx;
// }

// .personIco {
//   width: 44rpx;
//   height: 44rpx;
//   margin-right: 10rpx;
//   border-radius: 50%;
// }

// .createTime {
//   padding: 0 30rpx 20rpx;
//   font-size: 30rpx;
//   color: #333;
// }
</style>
