<template>
  <send-popup
    v-if="show"
    ref="selectAddress"
    class="select-address-pop"
    title="选择模板"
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
            <radio-group @change="radioChange">
              <view v-for="(item, index) in list" :key="index">
                <view class="courier-column">
                  <view class="courier-column-left">
                    <p class="address-info">
                      {{ item.name || '' }}
                    </p>
                    <view v-if="item.downOrderType === 1" class="pickup-type"
                      >中通优惠寄｜{{
                        item.schedulePickUpTimeRangeType
                          ? pickupOptionDateOptions[item.schedulePickUpTimeRangeType]
                          : ''
                      }}</view
                    >
                  </view>
                  <view class="courier-column-right">
                    <radio style="transform:scale(0.8)" color="#006aff" :value="index" :checked="index === current" />
                  </view>
                </view>
              </view>
            </radio-group>
          </view>
        </scroll-view>
        <view class="btnwraps">
          <view class="btntext" @click="onSubmit">确定</view>
        </view>
      </view>
    </template>
  </send-popup>
</template>
<script>
const app = getApp()
export default {
  props: {
    list: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      pickupOptionDateOptions: {
        1: '当日取',
        2: '定时取'
      },
      show: false,
      current: 0,
      selectItem: null
    }
  },
  computed: {},
  mounted() {},
  methods: {
    open() {
      this.show = true
      this.$nextTick(() => {
        this.$refs.selectAddress.open()
      })
    },
    close() {
      this.show = false
    },
    radioChange(event) {
      const nowValue = Number(event.detail.value)
      this.current = nowValue
      this.selectItem = this.list[nowValue]
    },
    onSubmit() {
      this.$emit('change', this.selectItem)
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
  .courier-column {
    display: flex;
    align-items: center;
    justify-content: space-between;
    // height: 112rpx;
    padding: 30rpx 32rpx;
    background-color: #ffffff;
    border-bottom: 1rpx solid #f5f5f6;
    box-sizing: border-box;
    .courier-column-left {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      .address-info {
        font-size: 28rpx;
        color: #333333;
      }
      .pickup-type {
        padding: 4rpx 8rpx;
        color: #7433ff;
        font-size: 20rpx;
        line-height: 30rpx;
        font-weight: 500;
        border-radius: 8rpx;
        border: 2rpx solid #7433ff;
        background-color: #ffffff;
        margin: 13rpx 0rpx 0rpx 0;
      }
    }
  }
}
.btnwraps {
  width: 100%;
  padding: 20rpx 32rpx 50rpx;
  box-sizing: border-box;
}
.btntext {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  font-size: 32rpx;
  border-radius: 44rpx;
  text-align: center;
  color: #ffffff;
  background: #006aff;
  margin: 0 auto;
}
</style>
