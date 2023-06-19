<template>
  <view class="wechatcontent">
    <checkbox-group v-if="applyList.length > 0" @change="checkboxChange">
      <view v-for="(item, index) in applyList" :key="index" class="typeone">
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
        <label class="radio">
          <checkbox :checked="item.checked" :value="item.partnerId" style="transform:scale(0.7)" />
        </label>
      </view>
    </checkbox-group>
    <view v-else class="noapplysheet">
      <image src="https://fscdn.zto.com/fs41/M08/8D/DE/CgRRbWO1H7qALJKDAADMEzcNPEc048.png" />
      <view class="notext">当前暂无可申请的电子面单，若需申请新群聊请先绑定电子面单</view>
      <button class="gobind" type="default" @click="onBindSheet">去绑定</button>
    </view>
  </view>
</template>

<script>
export default {
  name: 'canAlpply',
  props: {
    applyList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {}
  },
  methods: {
    onBindSheet() {
      uni.navigateTo({
        url: '/pagesPackage/center/page/eFace/eFace'
      })
    },
    checkboxChange(e) {
      const item = e.detail.value
      this.$emit('checkboxChange', item)
    },
    onConcatSite(phone) {
      uni.makePhoneCall({
        phoneNumber: phone
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.wechatcontent {
  width: 100%;
  background: #ffffff;
  border-radius: 24rpx;
  box-sizing: border-box;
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
  .opt {
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 20rpx 48rpx 70rpx;
    background: #ffffff;
    box-sizing: border-box;
    z-index: 999;
    .disablebtn {
      background: #99c3ff;
    }
  }

  .opt button {
    width: 360rpx;
    height: 88rpx;
    line-height: 88rpx;
    background-color: #0659ee;
    border-radius: 44rpx;
    padding: 0;
    color: #ffffff;
    font-size: 32rpx;
    margin: 0;
  }
  .opt button::after {
    border: none;
  }
  .allradio text {
    color: #232b3a;
    font-size: 28rpx;
  }
  checkbox .wx-checkbox-input {
    border-radius: 50%; /* 圆角 */
    width: 46rpx; /* 背景的宽 */
    height: 46rpx; /* 背景的高 */
  }
  /* 选中后的 背景样式*/
  checkbox .wx-checkbox-input.wx-checkbox-input-checked {
    border: 1rpx solid #0659ee;
    background: #0659ee;
  }

  checkbox .wx-checkbox-input.wx-checkbox-input-checked::before {
    border-radius: 50%; /* 圆角 */
    width: 40rpx; /* 选中后对勾大小，不要超过背景的尺寸 */
    height: 40rpx; /* 选中后对勾大小，不要超过背景的尺寸 */
    line-height: 40rpx;
    text-align: center;
    font-size: 30rpx; /* 对勾大小 30rpx */
    color: #fff; /* 对勾颜色 白色 */
    background: transparent;
    transform: translate(-50%, -50%) scale(1);
    -webkit-transform: translate(-50%, -50%) scale(1);
  }
}
</style>
