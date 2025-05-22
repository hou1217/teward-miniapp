<template>
  <send-popup
    ref="reasonListPop"
    class="reason-list-pop"
    title="拒绝理由"
    :showClose="true"
    :isMh="true"
    :zIndex="1130"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <scroll-view scroll-y="true" class="scroll-class">
          <view class="courier-list">
            <radio-group>
              <view v-for="(item, index) in reasonList" :key="index" class="item">
                <view class="courier-column" @tap="radioChange(index, item)">
                  <view class="courier-column-left">
                    <view class="reason-text">{{ item.rejectReasonDesc }}</view>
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
import { getRejectReasonApi } from '@/api/returnScan/returnScan'

export default {
  props: {
    rsOrderId: {
      type: String,
      default: ''
    },
    selectIndex: {
      type: [Number, String],
      default: ''
    }
  },
  data() {
    return {
      reasonList: [],
      select: ''
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    getReasonList() {
      uni.showLoading()
      getRejectReasonApi({
        rsOrderId: this.rsOrderId
      })
        .then(res => {
          if (res.status) {
            this.reasonList = res.result || []
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .finally(() => {
          uni.hideLoading({
            noConflict: true
          })
        })
    },
    open() {
      console.log('this.printData=======', this.reasonList)
      this.$nextTick(() => {
        this.$refs.reasonListPop.open()
        this.select = this.selectIndex
        this.getReasonList()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    },
    radioChange(index, item) {
      this.select = index
      this.$emit('change', {
        index,
        data: item
      })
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
      max-width: 600rpx;
      .reason-text {
        word-break: break-all;
        overflow: hidden;
        text-overflow: ellipsis;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        display: -webkit-box;
        /* autoprefixer: ignore next */
        -webkit-box-orient: vertical;
      }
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
