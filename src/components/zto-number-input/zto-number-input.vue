<template>
  <view class="item-input-box">
    <view class="input-box">
      <view v-if="title" class="input-title">{{ title }}<span>*</span></view>
      <input
        v-model="inputValue"
        class="input-m"
        :type="inputType"
        :placeholder-style="placeholdStyleStr"
        :placeholder="placeholdStr"
        maxlength="8"
        @input="handleInput"
      />
      <view class="yuan">元</view>
    </view>
    <view v-if="errorTips" class="err-tips" :class="title ? '' : 'no-title'">{{ errorTips }}</view>
    <!-- <view class="input-tips">{{ tips }}</view> -->
  </view>
</template>

<script>
import { showTip } from '@/utils/util'

export default {
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    // eslint-disable-next-line
    value: {
      type: [String, Number]
    },
    min: {
      type: Number,
      default: 1
    },
    max: {
      type: Number,
      default: 10000
    },
    types: {
      type: String,
      default: 'daishou'
    },
    title: {
      type: String,
      default: ''
    },
    placeholdStr: {
      type: String,
      default: ''
    },
    placeholdStyleStr: {
      type: String,
      default: 'color: #C2C4C8;font-size: 28rpx;'
    },
    tips: {
      type: String,
      default: ''
    },
    errorTips: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      inputType: 'digit',
      inputValue: 1
    }
  },
  watch: {
    value(val) {
      this.inputValue = val
    }
  },
  mounted() {
    this.inputValue = this.value
  },
  methods: {
    handleInput(e) {
      let val = e.detail.value
      if (this.types === 'daishou' || this.types === 'daofu') {
        val = val
          .replace(/[^\d.]/g, '') // 清除“数字”和“.”以外的字符
          .replace(/\.{2,}/g, '.') // 只保留第一个. 清除多余的
          .replace(/^\./g, '') // 保证第一个为数字而不是.
          .replace('.', '$#$')
          .replace(/\./g, '')
          .replace('$#$', '.')
        if (val.indexOf('.') < 0 && val !== '') {
          // 以上已经过滤，此处控制的是如果没有小数点，首位不能为类似于 01、02的金额
          val = `${parseFloat(val)}`
        } else if (val.indexOf('.') >= 0) {
          val = val.replace(/^()*(\d+)\.(\d\d).*$/, '$1$2.$3') // 只能输入两个小数
        }
        if (val > this.max) {
          val = this.max
          showTip(this.tips || `${this.title}最多不超过${this.max}元`, '', 2000)
        }
      } else if (this.types === 'baojia') {
        // 将.和数字以外的文本全部删除
        val = val.replace(/[^\d]/g, '')
        // // 开始的0位于0-9前面，需要删除
        val = val.replace(/^0+(?=[0-9])/, '')
        if (val > this.max) {
          val = this.max
          showTip(this.tips || `${this.title}最多不超过${this.max}元`, '', 2000)
        }
      }

      setTimeout(() => {
        this.inputValue = val
      }, 0)
      this.$emit('input', val)
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.item-input-box {
  width: 100%;
  height: 112rpx;
  box-sizing: border-box;
  background: $--bg-blue;
  padding: 32rpx;
  position: relative;
  &::before {
    position: absolute;
    content: '';
    right: 60rpx;
    top: -38rpx;
    width: 0;
    height: 0;
    border-bottom: 22rpx solid $--bg-blue;
    border-top: 22rpx solid transparent;
    border-left: 13rpx solid transparent;
    border-right: 13rpx solid transparent;
    opacity: 1;
  }
  .input-box {
    display: flex;
    align-items: center;
    .input-title {
      width: 176rpx;
      height: 36rpx;
      font-size: 28rpx;
      color: #5c626c;
      span {
        color: $--color-border-danger;
      }
    }
    .input-m {
      flex: 1;
      height: 100%;
      padding: 0;
      line-height: 36rpx;
    }
    .yuan {
      color: $--color-button-weak;
      font-size: 28rpx;
    }
  }
  .err-tips {
    width: 500rpx;
    height: 36rpx;
    font-size: 24rpx;
    line-height: 36rpx;
    position: absolute;
    left: 207rpx;
    bottom: 0;
    z-index: 10;
    color: $--color-danger;
    &.no-title {
      left: 35rpx;
    }
  }
  .input-tips {
    color: $--color-text-disabled;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-top: 20rpx;
  }
}
</style>
