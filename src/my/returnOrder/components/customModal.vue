<!-- components/confirm-dialog.vue -->
<template>
  <view v-if="visible" class="dialog-mask" @touchmove.prevent>
    <view class="dialog-container">
      <!-- 内容区域 -->
      <view>{{ title }}</view>
      <view class="content-wrapper">
        <text class="content-line">{{ content }}</text>
        <slot name="content"></slot>
      </view>

      <!-- 操作按钮组 -->
      <view class="action-group">
        <view class="action-btn cancel-btn" @click="handleCancel">
          {{ cancelText }}
        </view>
        <view class="action-btn confirm-btn" @click="handleConfirm">
          {{ confirmText }}
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    cancelText: {
      type: String,
      default: '取消'
    },
    confirmText: {
      type: String,
      default: '清空'
    },
    content: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      visible: false
    }
  },

  methods: {
    open() {
      this.visible = true
    },
    close() {
      this.visible = false
    },
    handleCancel() {
      this.$emit('cancel')
    },
    handleConfirm() {
      this.$emit('confirm')
    }
  }
}
</script>

<style lang="scss" scoped>
.dialog-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.dialog-container {
  width: 630rpx;
  background: #ffffff;
  border-radius: 16rpx;
  border: 2rpx solid #666;
  overflow: hidden;
  color: #1f2835;
  font-size: 30rpx;
}

.content-wrapper {
  padding: 40rpx 30rpx;
}

.content-line {
  display: block;
  font-size: 32rpx;
  color: #333;
  text-align: center;
  line-height: 1.5em;
}

.action-group {
  display: flex;
  border-top: 2rpx solid #ebeced;
}

.action-btn {
  flex: 1;
  height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 36rpx;
  color: #333;
  background: #fff;
  transition: all 0.2s;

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
