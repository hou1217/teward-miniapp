<template>
  <send-popup
    ref="ztoTimePicker"
    class="time-picker-pop"
    title="期望上门时间"
    :showClose="true"
    :isMh="true"
    :zIndex="1120"
    :hasTitleLine="false"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <view class="tips">请准确选择快递员上门取件时间，并提前准备好包裹哦~</view>
        <view class="time-wrap">
          <view class="left-wrap">
            <view
              v-for="item in list"
              :key="item.value"
              class="left-time-label"
              :class="leftIndex === item.value ? 'active' : ''"
              @tap="selectLeft(item)"
              >{{ item.label }}</view
            >
            <!--            <view class="left-time-label">明天</view>-->
          </view>
          <view class="right-wrap">
            <view v-if="rightList && rightList.length > 0" class="right-wrap-list">
              <view
                v-for="item2 in rightList"
                :key="item2.value"
                class="right-wrap-time-label"
                :class="rightIndex === item2.value ? 'active' : ''"
                @tap="selectRight(item2)"
              >
                <view>{{ item2.label }}</view>
                <view>
                  <image
                    class="check-icon"
                    src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gou-checked.png"
                  />
                </view>
              </view>
            </view>
            <view v-else class="empty">
              <image
                class="empty-warning-icon"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/warning-icon.png"
              ></image>
              <view class="empty-text">今日取件时间已运营结束，可继续预约明天上门取件</view>
            </view>
          </view>
        </view>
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
    list: {
      type: Array,
      default: () => []
    },
    default: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      leftIndex: 1,
      rightIndex: ''
    }
  },
  computed: {
    rightList() {
      const obj = this.list.find(item => item.value === this.leftIndex)
      console.log('rightList===>', this.leftIndex, obj)
      if (obj) {
        return obj.children
      }
      return []
    }
  },
  mounted() {
    console.log('timeList', this.list)
    if (this.default && this.default.length > 0) {
      this.leftIndex = this.default[0]
      this.rightIndex = this.default[1]
    }
    this.open()
  },
  methods: {
    selectRight(item) {
      this.$nextTick(() => {
        this.rightIndex = item.value
        this.$emit('timeSelect', [this.leftIndex, this.rightIndex])
      })
    },
    selectLeft(item) {
      if (this.leftIndex === item.value) return
      this.$nextTick(() => {
        this.leftIndex = item.value
        this.rightIndex = ''
      })
    },
    open() {
      this.$nextTick(() => {
        this.$refs.ztoTimePicker.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    }
  }
}
</script>

<style scoped lang="scss">
.empty {
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  padding: 0 30rpx;
  text-align: center;
  height: 100%;
  .empty-warning-icon {
    width: 56rpx;
    height: 56rpx;
  }
  .empty-text {
    font-size: 24rpx;
    padding-top: 32rpx;
    color: #5c626c;
  }
}
.content {
  .tips {
    font-size: 24rpx;
    padding: 0 32rpx 6rpx 32rpx;
    color: #ff9900;
  }
  .time-wrap {
    display: flex;
    height: 500rpx;
    .right-wrap {
      flex: 1;
      background-color: #ffffff;
      .right-wrap-list {
        .right-wrap-time-label {
          padding: 24rpx 32rpx;
          font-size: 28rpx;
          font-weight: 500;
          color: #1f2835;
          display: flex;
          align-items: center;
          justify-content: space-between;
          &.active {
            color: #006aff;
            .check-icon {
              display: block;
            }
          }
          .check-icon {
            width: 40rpx;
            height: 40rpx;
            display: none;
          }
        }
      }
    }
    .left-wrap {
      width: 240rpx;
      background-color: #f3f6f9;

      .left-time-label {
        padding: 32rpx;
        text-align: left;
        font-size: 28rpx;
        font-weight: 500;
        color: #1f2835;
        &.active {
          background-color: #ffffff;
        }
      }
    }
  }
}
</style>
