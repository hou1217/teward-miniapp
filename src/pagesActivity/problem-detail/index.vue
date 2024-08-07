<template>
  <view v-if="orderInfo.problemNo" class="problem-detail">
    <view class="express-info">
      <view class="bill-code-info">
        <view class="bill-code">运单号 {{ orderInfo.billCode }}</view>
        <view class="copy" @tap.stop="copyValue(orderInfo.billCode)">
          <image
            class="copy-info"
            src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"
          ></image>
        </view>
      </view>
      <view class="express-detail">
        <view class="send-info">
          <view class="province ellipsis">{{ orderInfo.billTackInfoDTO.sendCity }}</view>
          <view class="name ellipsis">{{ orderInfo.billTackInfoDTO.sendName }}</view>
        </view>
        <view>
          <view class="bill-status">{{ orderInfo.billTackInfoDTO.billStatus }}</view>
          <image class="arrow-img" src="https://fscdn.zto.com/fs8/M00/72/EF/CgRUnWaonG-AMm3pAAAEPInWWpA636.png"></image>
        </view>

        <view class="receive-info">
          <view class="province ellipsis">{{ orderInfo.billTackInfoDTO.receiveCity }}</view>
          <view class="name ellipsis">{{ orderInfo.billTackInfoDTO.receiveName }}</view>
        </view>
      </view>
    </view>
    <view class="problem-type">
      <view class="problem-type-text">问题件类型：{{ orderInfo.problemTypeName }}</view>
      <view class="problem-site">登记网点：{{ orderInfo.registerSiteName }}</view>
      <view class="problem-time">登记时间：{{ orderInfo.registerTime }}</view>
      <view class="problem-reason">登记问题件原因：{{ orderInfo.problemExpressReason.join('/') }}</view>
    </view>
    <view class="record">
      <view class="record-title">协商记录</view>
      <view v-if="orderInfo.replyMessage && orderInfo.replyMessage.length > 0" class="record-list">
        <view v-for="(item, index) in orderInfo.replyMessage" :key="index" class="record-col">
          <view class="record-col-left" :class="index !== 0 ? 'PT0' : ''">
            <image
              class="col-point"
              :src="
                index === 0
                  ? 'https://fscdn.zto.com/fs41/M0A/8A/38/CgRRbWaopRGAV9oFAAACMKa5RDQ599.png'
                  : 'https://fscdn.zto.com/fs41/M0A/F8/9E/CgRReWaopRGAZZBgAAADvgzN-Rc191.png'
              "
            ></image>
            <view class="solid" :class="index === orderInfo.replyMessage.length - 1 ? 'last' : ''"></view>
          </view>
          <view class="record-col-right" :class="index === 0 ? 'select' : ''">
            <view class="col-title">{{
              item.sendPartyType === 0 ? `网点 ·${item.sendSiteName}` : `商家 · ${item.sendUserName}`
            }}</view>
            <view class="col-content">{{ item.sendContent }}</view>
            <view class="col-time">{{ item.sendDate }}</view>
          </view>
        </view>
        <!--        <view class="record-col">-->
        <!--          <view class="record-col-left PT0">-->
        <!--            <image-->
        <!--              class="col-point"-->
        <!--              src="https://fscdn.zto.com/fs41/M0A/F8/9E/CgRReWaopRGAZZBgAAADvgzN-Rc191.png"-->
        <!--            ></image>-->
        <!--            <view class="solid"></view>-->
        <!--          </view>-->
        <!--          <view class="record-col-right">-->
        <!--            <view class="col-title">第二步: 指定交件网点</view>-->
        <!--            <view class="col-content">当前管家账号需指定交件网点</view>-->
        <!--            <view class="col-time">2023-05-20 19:00:00</view>-->
        <!--          </view>-->
        <!--        </view>-->
        <!--        <view class="record-col">-->
        <!--          <view class="record-col-left  PT0">-->
        <!--            <image-->
        <!--              class="col-point"-->
        <!--              src="https://fscdn.zto.com/fs41/M0A/F8/9E/CgRReWaopRGAZZBgAAADvgzN-Rc191.png"-->
        <!--            ></image>-->
        <!--            <view class="solid last"></view>-->
        <!--          </view>-->
        <!--          <view class="record-col-right">-->
        <!--            <view class="col-title">第三步: 在兔喜APP报名“到店寄”业务</view>-->
        <!--            <view class="col-content">报名路径：兔喜生活APP-运营管理-运营活动。已报名成功请刷新页面</view>-->
        <!--            <view class="col-time">2023-05-20 19:00:00</view>-->
        <!--          </view>-->
        <!--        </view>-->
      </view>
    </view>
    <!--    <view class="bottom">-->
    <!--      <view class="bottom-btn">-->
    <!--        <view class="reply-btn" @tap="goReply">回复</view>-->
    <!--      </view>-->
    <!--    </view>-->
    <privacy-pop></privacy-pop>
  </view>
</template>
<script>
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import { problemExpressDetailApi } from '@/api/problem/index'

const utils = require('@/utils/util')

export default {
  components: {
    PrivacyPop
  },
  data() {
    return {
      problemNo: '',
      orderInfo: {}
    }
  },

  onLoad(options) {
    this.problemNo = options.problemNo || 'P1659822922941857897'
  },
  async onShow() {
    const res = await this.$handleUserLogin()
    if (res) {
      this.getDetailInfo()
    }
  },
  onShareAppMessage() {
    const title = '中通快递问题件详情'
    const path = `/pagesActivity/problem-detail/index?problemNo=${this.problemNo}`
    const imageUrl = 'https://fscdn.zto.com/fs8/M04/FF/D6/CgRUnWaxzjaAPeIMAAF36M39MhY870.png'
    // title = info.title
    // path = info.path
    // imageUrl = info.imageUrl
    return {
      title,
      path,
      imageUrl
    }
  },
  methods: {
    goReply() {
      uni.navigateTo({
        url: `/my/problem-reply/index?problemNo=${this.problemNo}&problemTypeCode=${this.orderInfo.problemTypeCode}`
      })
    },
    copyValue(value) {
      utils.copyValue(value)
      console.log('占位：函数 copyValue 未声明')
    },
    getDetailInfo() {
      uni.showLoading()
      problemExpressDetailApi({
        problemNo: this.problemNo
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        if (res.status) {
          this.orderInfo = res.result
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.PT0 {
  padding-top: 0 !important;
}
.bottom {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background-color: #ffffff;
  padding-bottom: env(safe-area-inset-bottom);
  .bottom-btn {
    padding: 20rpx 75rpx;
    .reply-btn {
      border-radius: 44rpx;
      background: #006aff;
      font-size: 32rpx;
      font-weight: 500;
      color: #ffffff;
      text-align: center;
      padding: 22rpx;
    }
  }
}
.record {
  border-radius: 20rpx;
  background: #ffffff;
  margin-bottom: env(safe-area-inset-bottom);
  .record-title {
    font-size: 32rpx;
    font-weight: 600;
    padding: 24rpx 28rpx 32rpx 28rpx;
    color: #1f2835;
  }
  .record-list {
    .record-col {
      position: relative;
      display: flex;
      .record-col-left {
        display: flex;
        flex-direction: column;
        padding: 12rpx 34rpx 0 40rpx;
        align-items: center;
        .col-point {
          width: 18rpx;
          height: 18rpx;
          position: absolute;
          top: 11rpx;
          left: 32rpx;
        }
        .solid {
          &.last {
            height: 24rpx !important;
          }
          height: 100%;
          width: 2rpx;
          border-left: 2rpx solid #e4e7ed;
        }
      }
      .record-col-right {
        padding-bottom: 48rpx;
        padding-right: 45rpx;
        &.select {
          .col-title {
            font-size: 32rpx;
            font-weight: 600;
            color: #006aff;
          }
        }
        .col-title {
          font-size: 28rpx;
          font-weight: 600;
          color: #1f2835;
        }
        .col-content {
          font-size: 28rpx;
          color: #5c626c;
          padding-top: 24rpx;
        }
        .col-time {
          font-size: 28rpx;
          color: #5c626c;
          padding-top: 20rpx;
        }
      }
    }
  }
}
.problem-detail {
  min-height: 95vh;
  background: #f3f3f3;
  padding: 20rpx;
  .problem-type {
    position: relative;
    top: -28rpx;
    border-radius: 20rpx;
    background: #ffffff;
    padding: 24rpx 28rpx;
    .problem-type-text {
      font-size: 32rpx;
      font-weight: 600;
      color: #1f2835;
      padding-bottom: 24rpx;
    }
    .problem-site {
      font-size: 28rpx;
      color: #576176;
      padding-bottom: 20rpx;
    }
    .problem-time {
      font-size: 28rpx;
      color: #576176;
      padding-bottom: 20rpx;
    }
    .problem-reason {
      font-size: 28rpx;
      color: #576176;
      padding-bottom: 6rpx;
      text-overflow: ellipsis;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      word-break: break-all;
    }
  }
  .express-info {
    border-radius: 20rpx;
    background: #f5f8fc;
    padding: 24rpx 28rpx;
    height: 180rpx;
    .express-detail {
      padding: 24rpx 0;
      display: flex;
      align-items: flex-start;
      justify-content: space-around;
      .send-info {
        text-align: center;
        width: 220rpx;
        .province {
          font-size: 32rpx;
          font-weight: 600;
          color: #333333;
        }
        .name {
          padding-top: 20rpx;
          font-size: 26rpx;
          width: 210rpx;
          color: #999999;
        }
      }
      .bill-status {
        font-size: 26rpx;
        text-align: center;
        color: #1f2835;
      }
      .arrow-img {
        padding-top: 10rpx;
        width: 120rpx;
        height: 20rpx;
      }
      .receive-info {
        width: 220rpx;
        text-align: center;
        .province {
          font-size: 32rpx;
          font-weight: 600;
          color: #333333;
        }
        .name {
          padding-top: 20rpx;
          font-size: 26rpx;
          color: #999999;
        }
      }
    }
    .bill-code-info {
      display: flex;
      align-items: center;
      .bill-code {
        font-size: 26rpx;
        color: #333333;
      }
      .copy {
        padding-left: 6rpx;
        .copy-info {
          width: 20rpx;
          height: 20rpx;
        }
      }
    }
  }
}
</style>
