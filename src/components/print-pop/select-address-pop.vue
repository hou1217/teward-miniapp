<template>
  <send-popup
    ref="selectAddress"
    class="select-address-pop"
    title="选择发货地址"
    :showClose="true"
    :isMh="true"
    :zIndex="1120"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <scroll-view scroll-y="true" class="scroll-class">
          <view class="courier-list">
            <radio-group>
              <view v-for="(item, index) in sendList" :key="index" class="item">
                <view class="courier-column" @tap="radioChange(index)">
                  <view class="courier-column-left">
                    <view v-if="item.senderName || item.senderMobilePhone" class="courier-column-left-name">
                      <view class="name">{{ item.senderName || '' }}</view>
                      <view class="phone">{{ item.senderMobilePhone || '' }}</view>
                    </view>
                    <p class="address-info">
                      {{ item.senderProvince || '' }}{{ item.senderCity || '' }}{{ item.senderCountry || ''
                      }}{{ item.senderAddr || '' }}
                    </p>
                  </view>
                  <view class="courier-column-right">
                    <radio
                      style="transform:scale(0.8)"
                      color="#0659EE"
                      :value="index"
                      :checked="index === selectIndex"
                    />
                  </view>
                </view>
              </view>
            </radio-group>
          </view>
        </scroll-view>
      </view>
    </template>
  </send-popup>
</template>
<script>
const app = getApp()
export default {
  props: {
    pro: {
      type: String,
      default: ''
    },
    sendList: {
      type: Array,
      default: () => []
    },
    selectIndex: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      selectAddress: ''
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    open() {
      console.log('this.printData=======', this.printData)
      this.$nextTick(() => {
        this.selectAddress = this.selectIndex
        this.$refs.selectAddress.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    },
    radioChange(index) {
      this.$emit('change', index)
      this.close()
    }
  }
}
</script>

<style scoped lang="scss">
.account-count-wen {
  margin-left: 10rpx;
  ::v-deep .zb-tooltip {
    .zb_tooltip__popper {
      width: auto !important;
      font-size: 12px !important;
      width: 170px !important;
      white-space: normal !important;
    }
  }
}
.account-count-img {
  width: 28rpx;
  height: 28rpx;
  margin-left: 8rpx;
  margin-bottom: -2px;
}
.tips {
  background-color: rgba(250, 173, 20, 0.1);
  padding: 14rpx 20rpx;
  color: #faad14;
  font-size: 24rpx;
}
.scroll-class {
  height: 50vh;
}
.courier-list {
  .item:nth-child(1) {
    .address-info {
      color: #1f2835 !important;
      margin-top: 0rpx;
    }
  }
  .courier-column {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx 30rpx;
    background-color: #ffffff;
    border-bottom: 1rpx solid #ebeced;
    .courier-column-left {
      flex: 1;
      .courier-column-left-name {
        width: 100%;
        height: 30rpx;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        color: #1f2835;
        font-size: 28rpx;
        .name {
          max-width: 160rpx;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
        .phone {
          margin-left: 20rpx;
        }
      }
      .address-info {
        font-size: 28rpx;
        color: #999;
        margin-top: 5rpx;
      }
    }
  }
}
</style>
