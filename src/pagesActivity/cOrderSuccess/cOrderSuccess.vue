<template>
  <view class="container">
    <view class="orderStatus">
      <image class="trendsImg" :src="successimage"></image>
      <view class="orderStatusText">
        <view class="successSubmit">提交成功 {{ submitNum }} 条</view>
        <view class="waitsend">您可前往【查快递-寄出】页面查看订单</view>
      </view>
      <view class="btnwraps">
        <view class="btndagain" @click="onViewOrder">查快递</view>
        <view class="btnd" @click="onAddAgain">再下一单</view>
      </view>
    </view>
  </view>
</template>

<script>
import { env } from '@/config/env'

export default {
  data() {
    return {
      successimage: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/1cb228540dfc47548409597a784e64a7.png',
      submitNum: 0
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */ onLoad: function(options) {
    this.submitNum = options.submitNum
    if (options.msg) {
      uni.showModal({
        title: '提示',
        content: decodeURIComponent(options.msg),
        confirmText: '我知道了',
        showCancel: false,
        confirmColor: '#0659EE',
        success: res => {}
      })
    }
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function() {},
  methods: {
    onAddAgain() {
      let lastPage = getCurrentPages()[getCurrentPages().length - 2]
      lastPage.setData({
        receive: [],
        action: 'c_port'
      })
      uni.navigateBack({
        delta: 1
      })
    },
    // 测试环境：C端小二  appid: wx2c0544a2707d8550
    // 生产环境：中通快递  appid: wx7ddec43d9d27276a
    onViewOrder() {
      let appId = 'wx7ddec43d9d27276a'
      if(env.env === 'test') appId = 'wx2c0544a2707d8550'
      wx.navigateToMiniProgram({
        appId,
        path: 'pages/check/check',
        extraData: {},
        envVersion: 'trial',
        success(res) {
          // 打开成功
          console.log('跳转到C端小程序了')
        }
      })
    }
  }
}
</script>
<style lang="scss">
.container {
  width: 100%;
  padding: 20rpx;
  box-sizing: border-box;
}
.orderStatus {
  width: 100%;
  background-color: #ffffff;
  padding: 64rpx 60rpx 32rpx;
  border-radius: 24rpx;
  box-sizing: border-box;
}

.orderStatusText {
  width: 100%;
  text-align: center;
  margin-top: 16rpx;
}
.successSubmit {
  height: 48rpx;
  line-height: 48rpx;
  font-size: 40rpx;
  font-weight: bold;
  color: #333333;
}
.waitsend {
  width: 100%;
  height: 38rpx;
  font-size: 28rpx;
  color: #666666;
  line-height: 38rpx;
  padding: 40rpx 0;
}
.trendsImg {
  display: block;
  width: 112rpx;
  height: 112rpx;
  margin: 0 auto;
}
.btnwraps {
  width: 100%;
}
.btnd {
  width: 100%;
  height: 88prx;
  border-radius: 44rpx;
  line-height: 84rpx;
  font-size: 32rpx;
  color: #0659ee;
  border: 2rpx solid #0659ee;
  text-align: center;
  margin-top: 40rpx;
}
.btndagain {
  width: 100%;
  height: 88prx;
  background: #0659ee;
  border-radius: 44rpx;
  line-height: 88rpx;
  font-size: 32rpx;
  color: #ffffff;
  text-align: center;
}
.wxcode {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 40rpx 20rpx;
  background-color: #ffffff;
  margin: 20rpx 0;
  border-radius: 24rpx;
  .wxcode-left {
    .wxcode-left-text1 {
      font-size: 28rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #333;
    }
    .wxcode-left-text2 {
      padding-top: 10rpx;
      font-size: 26rpx;
      font-weight: 400;
      color: #999999;
    }
    .wxcode-left-text3 {
      padding-top: 20rpx;
      font-size: 26rpx;
      font-weight: 400;
      color: #999999;
    }
  }
  .wxcode-right {
    .qrcode-image {
      width: 160rpx;
      height: 160rpx;
    }
  }
}
</style>
