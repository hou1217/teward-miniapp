<template>
  <view class="number-counter" :class="customClass">
    <!-- 减号按钮 -->
    <view class="counter-btn" :class="[btnClass, { disabled: currentValue <= min }]" @click="decrement">
      -
    </view>

    <input
      v-model.trim="currentValue"
      type="number"
      class="counter-value"
      :class="inputClass"
      :min="min"
      :max="max"
      @input="handleInput"
      @blur="handleBlur"
    />
    <!-- 加号按钮 -->
    <view class="counter-btn" :class="[btnClass, { disabled: currentValue >= max }]" @click="increment">
      +
    </view>
  </view>
</template>

<script>
export default {
  name: 'NumberCounter',
  props: {
    // 初始值，外部传入
    value: {
      type: Number,
      default: 0
    },
    // 最小值限制
    min: {
      type: Number,
      default: 0
    },
    // 最大值限制
    max: {
      type: Number,
      default: 1000
    },
    // 步长，每次增减的数值
    step: {
      type: Number,
      default: 1
    },
    customClass: {
      type: String,
      default: ''
    },
    btnClass: {
      type: String,
      default: ''
    },
    inputClass: {
      type: String,
      default: ''
    },
    mode: {
      type: String,
      default: '', // 默认值
      validator: value => ['success', 'error', ''].includes(value)
    }
  },
  data() {
    return {
      // 内部维护的当前值，和 props 做联动
      currentValue: this.value
    }
  },
  watch: {
    // 监听外部传入 value 的变化，同步更新内部 currentValue
    value(newVal) {
      this.currentValue = newVal
      this.$emit('change', newVal)
    }
  },
  methods: {
    // 增加数值逻辑
    increment() {
      const newValue = this.currentValue + this.step
      if (newValue <= this.max) {
        this.currentValue = newValue
        this.emitValue()
      }
    },
    // 减少数值逻辑
    decrement() {
      const newValue = this.currentValue - this.step
      if (newValue >= this.min) {
        this.currentValue = newValue
        this.emitValue()
      }
    },
    // 处理输入事件
    handleInput(e) {
      let value = e.detail.value
      // 移除所有非数字字符
      value = value.replace(/[^\d]/g, '')

      if (value === '') {
        this.$nextTick(() => {
          this.currentValue = this.min
        })
        return
      }

      // 转换为整数
      const num = parseInt(value, 10)
      // 限制在范围内
      let currentValue = num
      if (num < this.min) {
        currentValue = this.min
      } else if (num > this.max) {
        currentValue = this.max
      } else {
        currentValue = num
      }
      this.$nextTick(() => {
        this.currentValue = currentValue ? Number(currentValue) : 0
      })
    },
    // 处理失去焦点事件
    handleBlur() {
      // 如果为空，设置为最小值
      let currentValue = this.currentValue
      if (this.currentValue === '' || Number.isNaN(this.currentValue)) {
        currentValue = this.min
      }
      if (this.currentValue < this.min) {
        currentValue = this.min
      }
      if (this.currentValue > this.max) {
        currentValue = this.max
      }
      this.$nextTick(() => {
        this.currentValue = currentValue ? Number(currentValue) : 0
      })
      this.emitValue()
    },
    // 向父组件传递当前值
    emitValue() {
      this.$emit('input', this.currentValue)
      this.$emit('change', this.currentValue)
    }
  }
}
</script>

<style scoped lang="scss">
/* 计数器整体布局 */
.number-counter {
  height: 48rpx;
  display: inline-flex;
  align-items: center;

  border-radius: 800rpx;
  overflow: hidden;
}

/* 按钮通用样式 */
.counter-btn {
  width: 57rpx;
  height: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f2f3f5;
  border: none;
  font-size: 26rpx;
  padding: 0;
  line-height: 1;
  color: #232b3a;

  &.disabled {
    color: #c2c4c8;
  }
}

/* 禁用状态样式 */
.counter-btn:disabled {
  background-color: #f9fafb;
  color: #d1d5db;
}

/* 中间数值显示样式，和设计稿匹配 */
.counter-value {
  width: 60rpx;
  text-align: center;
  font-size: 28rpx;
  font-weight: 500;
  color: #1f2835; /* 数值颜色，按需求改 */
  line-height: 32px;
  background-color: #fafafa;

  &.error {
    background-color: #fdeaeb;
    color: #eb2a33;
  }
  &.success {
    background-color: #ebf9e8;
    color: #37c21b;
  }
}
</style>
