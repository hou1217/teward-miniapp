<template>
  <view class="quickwrap">
    <view class="quickhead"></view>
    <view class="quickbody">
      <view class="quickaction">
        <view class="quicktitle">使用场景</view>
        <view class="quickcontent">
          <view class="quickone">
            <view class="quickonename">丢失</view>
            <view class="quickonetext">理赔类型</view>
          </view>
          <view class="quickone">
            <view class="quickonename">≤200</view>
            <view class="quickonetext">理赔金额</view>
          </view>
          <view class="quickone">
            <view class="quickonename">线上授权</view>
            <view class="quickonetext">快递管家店铺授权</view>
          </view>
          <view class="quickone">
            <view class="quickonename">更多场景</view>
            <view class="quickonetext">接入中</view>
          </view>
        </view>
      </view>
      <view class="formwrap">
        
      </view>
    </view>
  </view>
</template>

<script>

export default {
  components: {
  },
  data() {
    return {
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.options = options
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  onUnload() {
  },
  methods: {
  }
}
</script>
<style lang="scss" scoped>
.quickwrap{
  width: 100%;
  .quickbody{
    width: 100%;
    padding: 0 24rpx;
    box-sizing: border-box;
  }
  .quickaction{
    width: 100%;
    background: #ffffff;
    border-radius: 9rpx;
    padding: 32rpx 24rpx; 
    box-sizing: border-box;
    .quicktitle{
      width: 100%;
      text-align: center;
      font-size: 28rpx;
      line-height: 42rpx;
      color: #5C626C;
    }
    .quickcontent{
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      margin-top: 24rpx;
      .quickone{
        position: relative;
        width: 23%;
        text-align: center;
        &::after{
          content: '';
          position: absolute;
          right: 0;
          top: 50%;
          margin-top: -15rpx;
          width: 3rpx;
          height: 30rpx;
          background: #EBECED;
        }
        &:nth-child(3){
          width: 30%;
        }
        .quickonename{
          width: 100%;
          font-size: 28rpx;
          font-weight: bold;
          line-height: 32px;
          color: #1F2835;
        }
        .quickonetext{
          font-size: 20rpx;
          line-height: 32rpx;
          margin-top: 12rpx;
          color: #1F2835;
        }
      }
    }
  }
}
</style>
