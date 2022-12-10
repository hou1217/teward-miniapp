<template>
  <view class="con">
    <view class="con-count"
          v-if="receiverLength>1">
      <view class="con-count-left">共{{receiverLength}}个收件人</view>
      <view class="con-count-right"
            @tap="onClickAddressBook">地址簿</view>
      <!-- <image class="line"
             src="/static/images/icon_jiantou2.png"></image> -->
    </view>
    <view class="box"
          :class="receiverLength>1?'box-cornor':''">
      <view class="item"
            v-for="(item,index) in dataList"
            :key="index">
        <view class="item-address">
          <view class="icon">{{sourceType==='receiver'?'收':'寄'}}</view>
          <view class="receiver"
                @tap.stop="onClickAddress(index)">
            <view class="per"
                  v-if="item.name||item.phone">
              <view class="name">{{item.name?item.name:''}}</view>
              <view class="phone">{{item.phone?item.phone:''}}</view>
            </view>
            <view class="per"
                  v-else>
              <view class="per-holderplace">填写收件地址</view>
            </view>
            <view class="detail">
              <view class="info">{{address(item)?address(item):'点击输入/粘贴地址填写'}}</view>
            </view>
          </view>
          <view class="arrow"
                v-if="receiverLength>1">
            <image class="arrow-img"
                   src="/static/images/icon_jiantou2.png"></image>
          </view>
          <view class="addressBook">
            <view class="addressBook-txt"
                  v-if="receiverLength<=1"
                  @tap.stop="onClickAddressBook">地址簿</view>
            <image class="addressBook-del"
                   v-else
                   src="/static/images/shanchu2.png"
                   @tap.stop="onClickDelete(index)"></image>
          </view>
        </view>
        <view class="item-input">
          <input class="item-input-remark"
                 placeholder="备注：留言给对方"
                 placeholder-class="remark-placeholder"
                 maxlength="200"
                 :value="item.remark"
                 @input="onInputRemark($event,index)"
                 type="text"
                 confirm-type="done" />
        </view>
      </view>
    </view>
    <view class="add">
      <view class="add-left"
            @click.stop="addReceiver">
        <image src="/pagesPackage/static/image/newOrder/tianjia@2x.png"></image>
        <span>添加收件人</span>
      </view>
      <view class="add-right"
            @click.stop="recorgonize">
        <view class="line"></view>
        <image src="/static/images/pil_shibie.png"></image>
        <span>批量识别地址</span>
      </view>
    </view>
    <view class="tips"
          @tap="openExplain">
      <image src="/pagesPackage/static/image/tishi@2x.png"
             class="tips-icon"></image>
      <span>地址识别说明和示例</span>
    </view>

    <!-- 地址解析说明弹框 -->
    <i-popup :show="explainVisible"
             @close="closeExplain"
             @touchmove.prevent="catchtouchmove"
             custom-class="explain-popup-root">
      <view class="explain-popup">
        <text class="title">地址识别说明和示例</text>
        <i-icon type="close"
                color="#333"
                :size="40"
                class="close"
                @tap.prevent="closeExplain" />
        <view class="explain-info">
          <text class="label">1</text>
          <text class="text">复制地址信息到系统粘贴板中</text>
        </view>
        <image src="https://fscdn.zto.com/fs1/M01/F8/64/wKhBFV3TgvWAB66RAABInz_tfzA531.png"
               class="address-explain" />
        <view class="explain-info"
              style="margin-bottom: 55rpx">
          <text class="label">2</text>
          <text class="text">打开中通快递管家小程序，在寄快递和新建地址时，粘贴到输入框会自动识别地址，无需再手动输入。</text>
        </view>
        <view class="explain-info">
          <text class="label">3</text>
          <text class="text">输入多个地址需要使用分号“；”隔开。</text>
        </view>
      </view>
    </i-popup>
  </view>
</template>

<script>
const initObj = {
  goodsType: '生活用品',
  packageCount: 1,
  weight: 1,
  remark: ''
}
import { concatAddress } from '@/utils/util'
import iPopup from '@/components/popup/index';
export default {
  name: 'receiverInfo',
  components: {
    iPopup
  },
  props: {
    sourceType: {
      type: String,
      default: 'sender'
    },
    receivers: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      explainVisible: false
    }
  },
  // watch: {
  //   list(val, oldVal) {
  //     if (!Array.isArray(val) || (Array.isArray(val) && val.length <= 0)) {
  //       this.dataList = [initObj]
  //       return
  //     }
  //     this.dataList = JSON.parse(JSON.stringify(val))
  //   }
  // },
  computed: {
    dataList() {
      const { receivers } = this
      if (!Array.isArray(receivers) || (Array.isArray(receivers) && receivers.length <= 0)) {
        return [initObj]
      }
      return JSON.parse(JSON.stringify(receivers))
    },
    receiverLength() {
      const { dataList } = this
      return dataList.length
    }
  },

  created() {
    // 曝光大数据统计
  },
  methods: {
    /**
     * 打开地址解析说明
     */
    openExplain() {
      this.$nextTick(() => {
        this.explainVisible = true
      })
    },
    closeExplain() {
      this.$nextTick(() => {
        this.explainVisible = false
      })
    },
    catchtouchmove() {

    },
    address(item) {
      return concatAddress(item)
    },
    goJump(e) {
      this.$emit('goJump', e)
    },
    closeTip() {
      this.$emit('closeTip')
    },
    addReceiver() {
      this.$emit('addReceiver')
    },
    recorgonize() {
      this.$emit('recorgonize')
    },
    onClickAddress(index) {
      this.$emit('info', {
        index
      });
    },
    onInputRemark(e, index) {
      this.$emit('remark', { e, index })
    },
    onClickAddressBook() {
      this.$emit('book');
    },
    onClickDelete(index) {
      this.$emit('delete', {
        index
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.explain-popup-root {
  border-radius: 10rpx;
}

.explain-popup {
  width: 540rpx;
  height: 707.8rpx;
  display: flex;
  flex-direction: column;
}

.explain-popup .title {
  font-size: 32rpx;
  line-height: 32rpx;
  color: #333;
  margin-top: 39rpx;
  margin-bottom: 63rpx;
  margin-left: 127rpx;
  margin-right: 127rpx;
}

.explain-popup .close {
  position: absolute;
  right: 26rpx;
  top: 24rpx;
}

.explain-popup .explain-info {
  font-size: 28rpx;
  line-height: 32rpx;
  color: #333;
  display: flex;
  flex-direction: row;
}

.explain-popup .explain-info .label {
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #3b95fa;
  margin-left: 40rpx;
  margin-right: 20rpx;
  color: #fff;
  font-size: 22rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.explain-popup .explain-info .text {
  width: 389rpx;
  text-align: justify;
}

.explain-popup .address-explain {
  width: 448rpx;
  height: 168rpx;
  margin: 30rpx 40rpx;
}
.con {
  .con-count {
    border-radius: 24rpx 24rpx 0 0;
    font-size: 28rpx;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #333333;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24rpx 28rpx 25rpx;
    position: relative;
    border-bottom: 1rpx dashed #ededed;
    background: #fff;
    &::before {
      position: absolute;
      content: "";
      width: 22rpx;
      height: 22rpx;
      background: #f3f3f3;
      border-radius: 11rpx;
      left: -11rpx;
      bottom: -11rpx;
      z-index: 1;
    }
    &::after {
      position: absolute;
      content: "";
      width: 22rpx;
      height: 22rpx;
      background: #f3f3f3;
      border-radius: 11rpx;
      right: -11rpx;
      bottom: -11rpx;
      z-index: 1;
    }
  }
  .box {
    background: #fff;
    border-radius: 24rpx;
    overflow: hidden;
    padding: 32rpx 28rpx;
    &.box-cornor {
      border-radius: 0 0 24rpx 24rpx;
    }
    .item {
      margin-top: 24rpx;
      &:first-child {
        margin-top: 0;
      }
      .item-address {
        position: relative;
        padding: 0 106rpx 0 70rpx;
        .icon {
          position: absolute;
          width: 46rpx;
          height: 46rpx;
          background: #ff9700;
          font-size: 24rpx;
          font-family: PingFangSC-Medium, PingFang SC;
          font-weight: 500;
          color: #ffffff;
          text-align: center;
          line-height: 46rpx;
          border-radius: 8rpx;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
        }
        .receiver {
          .per {
            height: 38rpx;
            font-size: 28rpx;
            font-family: PingFangSC-Medium, PingFang SC;
            font-weight: 500;
            color: #000000;
            line-height: 38rpx;
            display: flex;
            align-items: center;
            .name {
              height: 38rpx;
              max-width: 140rpx;
              white-space: nowrap;
              text-overflow: ellipsis;
              overflow: hidden;
            }
            .phone {
              height: 38rpx;
              margin-left: 12rpx;
              font-weight: 400;
              color: #999999;
            }
          }
          .detail {
            margin-top: 10rpx;
            .info {
              width: 441rpx;
              font-size: 26rpx;
              font-family: PingFangSC-Regular, PingFang SC;
              font-weight: 400;
              color: #999999;
              line-height: 34rpx;
              white-space: normal;
              word-break: break-all;
            }
          }
        }
        .arrow {
          width: 36rpx;
          height: 36rpx;
          position: absolute;
          top: 50%;
          right: 106rpx;
          transform: translateY(-50%);
          .arrow-img {
            position: absolute;
            width: 100%;
            height: 100%;
            left: 0;
            top: 0;
            z-index: 1;
          }
        }
        .addressBook {
          position: absolute;
          height: 32rpx;
          line-height: 32rpx;
          width: 106rpx;
          box-sizing: border-box;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          justify-content: flex-end;
          align-items: center;
          // &::before {
          //   position: absolute;
          //   content: "";
          //   width: 1rpx;
          //   border-left: 1rpx solid #ededed;
          //   left: 0;
          //   top: 2;
          //   bottom: 2;
          // }
          .addressBook-txt {
            width: 105rpx;
            height: 32rpx;
            text-align: right;
            font-size: 26rpx;
            font-family: PingFangSC-Medium, PingFang SC;
            font-weight: 500;
            color: #333333;
            border-left: 1rpx solid #ededed;
          }
          .addressBook-del {
            width: 36rpx;
            height: 36rpx;
            position: absolute;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
            z-index: 1;
          }
        }
      }
      .item-input {
        margin-top: 24rpx;
        height: 68rpx;
        background: #f3f3f3;
        border-radius: 33rpx;
        overflow: hidden;
        padding: 0 32rpx;
        .item-input-remark {
          width: 100%;
          height: 100%;
          font-size: 26rpx;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #333333;
        }
        .remark-placeholder {
          font-size: 26rpx;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #b3b3b3;
        }
      }
    }
  }
  .add {
    margin-top: 20rpx;
    width: 710rpx;
    height: 112rpx;
    box-sizing: border-box;
    background: #ffffff;
    border-radius: 24rpx;
    display: flex;
    align-items: center;
    .add-left {
      flex: 1;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      image {
        width: 36rpx;
        height: 36rpx;
        margin-right: 12rpx;
      }
      span {
        font-size: 28rpx;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #999999;
      }
    }
    .add-right {
      flex: 1;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      .line {
        position: absolute;
        width: 1rpx;
        height: 42rpx;
        border-left: 1rpx solid #ededed;
        top: 50%;
        left: 0;
        transform: translateY(-50%);
        z-index: 1;
      }
      image {
        width: 30rpx;
        height: 30rpx;
        margin-right: 12rpx;
      }
      span {
        font-size: 28rpx;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #999999;
      }
    }
  }
  .tips {
    display: flex;
    align-items: center;
    margin-top: 20rpx;
    .tips-icon {
      margin-right: 6rpx;
      width: 28rpx;
      height: 28rpx;
    }
    span {
      height: 40rpx;
      font-size: 26rpx;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #999999;
      line-height: 40rpx;
    }
  }
}
</style>
