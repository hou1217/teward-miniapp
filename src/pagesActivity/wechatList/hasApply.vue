<template>
  <view v-if="hasApplyList.length > 0" class="cannotapply">
    <view class="cannottext">以下面单已建群或已申请，暂不支持重复申请</view>
    <view class="wechatcontent">
      <view v-for="(item, index) in hasApplyList" :key="index" class="typeone">
        <view class="wechatinfo">
          <view class="title">
            <image :src="item.platformPicUrl"></image>
            <view class="shopename"
              ><text>{{ item.shopName }}</text></view
            >
          </view>
          <view class="sheetmont">面单账号：{{ item.partnerId }}</view>
          <view class="sheetmont"
            >{{ item.siteName
            }}<text v-if="item.customerManagerPhone"
              >（<text class="mobile" @click="onConcatSite(item.customerManagerPhone)">{{
                item.customerManagerPhone
              }}</text
              >）</text
            ></view
          >
        </view>
        <view class="wechatstatus">
          <text v-if="item.status === 1" class="applying">{{ item.statusName }}</text>
          <text v-if="item.status === 2" class="applyed">{{ item.statusName }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'applyList',
  props: {
    hasApplyList: {
      type: Array,
      default: () => {
        return []
      }
    }
  },
  data() {
    return {}
  },
  methods: {
    onConcatSite(phone) {
      uni.makePhoneCall({
        phoneNumber: phone
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.cannotapply {
  .cannottext {
    width: 100%;
    font-size: 28rpx;
    line-height: 36rpx;
    color: #8b93a4;
    padding: 32rpx 0;
  }
  .wechatcontent {
    width: 100%;
    background: #ffffff;
    border-radius: 24rpx;
    box-sizing: border-box;
  }
  .noapplysheet {
    width: 100%;
    padding: 70rpx 83rpx;
    box-sizing: border-box;
    image {
      display: block;
      margin: 0 auto;
      width: 200px;
      height: 200px;
    }
    .notext {
      width: 100%;
      font-size: 28rpx;
      line-height: 36rpx;
      text-align: center;
      margin: 30rpx 0;
    }
    .gobind {
      display: block;
      width: 152rpx;
      height: 55rpx;
      line-height: 55rpx;
      border-radius: 28rpx;
      background: #006aff;
      border: 0;
      padding: 0;
      outline: 0;
      margin: 0 auto;
      font-size: 26rpx;
    }
  }
  .typeone {
    color: #333333;
    font-size: 28rpx;
    padding: 28rpx;
    border-top: 1rpx solid #e4e7ed;
    position: relative;
    &:nth-child(1) {
      border-top: 0;
    }

    .wechatinfo {
      width: 100%;
      .title {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        margin-bottom: 20rpx;
        image {
          display: block;
          width: 38rpx;
          height: 38rpx;
          margin-right: 20rpx;
        }
        .shopename {
          width: 480rpx;
          height: 44rpx;
          line-height: 44rpx;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          font-size: 30rpx;
          color: #232b3a;
        }
      }
      .sheetmont {
        width: 100%;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-size: 28rpx;
        line-height: 36rpx;
        color: #8b93a4;
        padding-right: 68rpx;
        box-sizing: border-box;
        .mobile {
          color: #006aff;
        }
      }
    }
    .wechatstatus {
      position: absolute;
      top: 32rpx;
      right: 28rpx;
      font-size: 28rpx;
      .applying {
        color: #0659ee;
      }
      .applyed {
        color: #37c21b;
      }
    }
    .radio {
      position: absolute;
      top: 80rpx;
      right: 14rpx;
    }
  }
}
</style>
