<!-- components/shipping-modal.vue -->
<template>
  <view v-if="visible" class="modal-mask" @tap="onFocus">
    <view class="modal-container">
      <!-- 标题 -->
      <view class="modal-title">{{ type }}</view>

      <!-- 输入区域 -->
      <view class="input-wrapper" @tap="onFocus">
        <input
          ref="input"
          v-model="trackingNumber"
          class="input-box"
          :focus="autoFocus"
          :placeholder="`请输入${type}`"
          placeholder-class="placeholder-style"
        />
        <cover-image
          v-if="showClear"
          src="https://fscdn.zto.com/fs21/M01/00/83/CgRRhGMIJVWAN_pbAAADQQ8diAM550.png"
          class="clear-btn"
          @click="clearInput"
        />
      </view>
      <!-- 操作按钮组 -->
      <view class="action-group">
        <view class="action-btn cancel-btn" @click="handleCancel">
          取消
        </view>
        <view class="action-btn confirm-btn" @click="handleConfirm">
          确定
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      default: ''
    }
  },

  data() {
    return {
      trackingNumber: '',
      autoFocus: false
    }
  },

  computed: {
    showClear() {
      return this.trackingNumber.length > 0
    }
  },

  watch: {
    visible(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.autoFocus = true
        })
      } else {
        this.trackingNumber = ''
      }
    }
  },

  methods: {
    clearInput() {
      this.trackingNumber = ''
    },

    handleInput(e) {
      this.$emit('input', e.detail.value)
    },

    handleCancel() {
      this.$emit('cancel')
    },

    handleConfirm() {
      this.$emit('confirm', this.trackingNumber)
    },

    onFocus() {
      this.$nextTick(() => {
        this.autoFocus = true
      })
    },
    onBlur() {
      this.autoFocus = true
    }
  }
}
</script>

<style lang="scss" scoped>
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;

  z-index: 999;
}

.modal-container {
  width: 650rpx;
  height: 340rpx;
  margin-top: 700rpx;
  background: #fff;
  border-radius: 16rpx;
  padding: 32rpx 0 0 0;
  z-index: 999;
}

.modal-title {
  font-size: 36rpx;
  color: #333;
  text-align: center;
  margin-bottom: 40rpx;
}

.input-wrapper {
  position: relative;
  margin-bottom: 60rpx;
  padding: 0 32rpx;
}

.input-box {
  height: 88rpx;
  padding: 0 80rpx 0 30rpx;
  border: 2rpx solid #ddd;
  border-radius: 8rpx;
  font-size: 32rpx;
  z-index: 111;
}

.placeholder-style {
  color: #999;
}

.clear-btn {
  width: 32rpx;
  height: 32rpx;
  position: absolute;
  right: 47rpx;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  padding: 10rpx;
}

.action-buttons {
  display: flex;
  justify-content: space-between;
}

.action-group {
  display: flex;
  border-top: 2rpx solid #ebeced;
}

.action-btn {
  flex: 1;
  height: 98rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 36rpx;
  color: #333;
  background: #fff;
  transition: all 0.2s;
  border-bottom-left-radius: 16rpx;
  border-bottom-right-radius: 16rpx;

  & + .action-btn {
    border-left: 2rpx solid #ebeced;
  }

  &:active {
    background-color: rgba(0, 0, 0, 0.05);
  }
  &.confirm-btn {
    color: #006aff;
  }
}
</style>
