<template>
  <view class="z-zto-form-item" :style="{ backgroundColor: backgroundColor }">
    <view v-if="label" class="z-zto-form-item-label" :style="{ width: labelWidth }">
      <text v-if="required" class="important">*</text>
      {{ label }}
    </view>
    <view v-else-if="$slots.label" class="z-zto-form-item-label">
      <slot name="label"></slot>
    </view>
    <view class="z-zto-form-item-content">
      <slot></slot>
    </view>
  </view>
</template>

<script>
export default {
  name: 'zZtoFormItem',
  props: {
    labelWidth: {
      type: String,
      default: '160rpx'
    },
    required: {
      type: Boolean,
      default: false
    },
    backgroundColor: {
      type: String,
      default: 'transparent'
    },
    label: {
      type: String,
      default: ''
    }
  },
  data() {
    return {}
  },
  watch: {},
  created() {},
  methods: {}
}
</script>
<style lang="scss" scoped>
.z-zto-form-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 37rpx 30rpx;
  border-bottom: 1rpx solid #e1e1e1;
  .z-zto-form-item-label {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    vertical-align: middle;
    .important {
      color: red;
      padding-right: 5rpx;
    }
  }
  .z-zto-form-item-content {
    flex: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
