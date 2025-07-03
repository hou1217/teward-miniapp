<template>
  <view class="weight-input">
    <view class="btn minus-wrap" @tap="handleClickMinus">
      <view class="icon" :class="isMinusDisabled ? 'minus-disable' : 'minus'"></view>
    </view>
    <view class="input-wrap">
      <input
        v-model="inputValue"
        class="input"
        :type="inputType"
        maxlength="5"
        :disabled="disabled"
        @input="handleInput"
        @blur="handleBlur"
      />
    </view>
    <view class="btn plus-wrap" @tap="handleClickPlus">
      <view class="icon" :class="isPlusDisabled ? 'plus-disable' : 'plus'"></view>
    </view>
  </view>
</template>

<script>
import { showTip } from '@/utils/util'
import { accAdd, accSub } from '@/utils/math'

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
      default: 50
    },
    step: {
      type: Number,
      default: 1
    },
    types: {
      type: String,
      default: 'weight'
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      inputType: 'digit',
      inputValue: 1,
      isMinusDisabled: false,
      isPlusDisabled: false
    }
  },
  watch: {
    value(val) {
      this.inputValue = val
      this.setBtnStatus(val)
    }
  },
  mounted() {
    this.inputValue = this.value
    this.setBtnStatus(this.value)
  },
  methods: {
    setBtnStatus(val) {
      try {
        val = Number(val)
        if (val <= this.min) {
          this.isMinusDisabled = true
        } else {
          this.isMinusDisabled = false
        }

        if (val >= this.max) {
          this.isPlusDisabled = true
        } else {
          this.isPlusDisabled = false
        }
      } catch (err) {}
    },
    handleClickMinus() {
      const val = accSub(this.value, this.step)
      if (val <= this.min) {
        if (this.isMinusDisabled) {
          return
        }
        this.isMinusDisabled = true
        this.$emit('input', this.min)
      } else {
        this.$emit('input', val)
        this.isMinusDisabled = false
      }
    },
    handleClickPlus() {
      const val = accAdd(this.value, this.step)
      if (val >= this.max) {
        this.isPlusDisabled = true
        this.$emit('input', this.max)
      } else {
        this.$emit('input', val)
        this.isPlusDisabled = false
      }
    },
    handleInput(e) {
      let val = e.detail.value
      console.log('handleInput======', val)
      if (this.types === 'weight') {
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
        // if (val < this.min) {
        //   val = this.min
        // }
        if (val > this.max) {
          val = this.max
          showTip(`重量需为大于0小于等于${this.max}kg`, '', 2000)
        }
      } else if (this.types === 'order') {
        // 将.和数字以外的文本全部删除
        val = val.replace(/[^\d]/g, '')
        // // 开始的0位于0-9前面，需要删除
        val = val.replace(/^0+(?=[0-9])/, '')
      }
      setTimeout(() => {
        this.inputValue = val
      }, 0)
      this.$emit('input', val)
    },
    handleBlur() {
      let val = `${this.inputValue}`
      // 最后为.时，需要删除
      val = val.replace(/\.$/, '')
      const num = Number(val)
      if (this.types === 'weight') {
        if (num === 0) {
          val = '1'
          showTip('重量不可以为0KG')
        } else if (num > this.max) {
          val = this.max.toString()
          showTip(`重量最大不可超过${this.max}Kg`)
        } else if (num < this.min) {
          val = this.min.toString()
          showTip(`重量最小不可小于${this.min}Kg`)
        }
      } else if (this.types === 'order') {
        if (num === 0) {
          val = '1'
          showTip('包裹数量不可以为0单')
        } else if (num > this.max) {
          val = this.max.toString()
          showTip('包裹数量最大不可超过10单')
        }
      }

      this.$emit('input', val)
      this.inputValue = val
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';

.weight-input {
  width: 273rpx;
  height: 60rpx;
  display: flex;
  background: $--bg-disabled;
  border-radius: 1000rpx;
  overflow: hidden;

  .btn {
    width: 72rpx;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: $--bg-primary;
    &.minus-wrap {
      border-radius: 30rpx 0 0 30rpx;
    }
    &.plus-wrap {
      border-radius: 0 30rpx 30rpx 0;
    }
    .icon {
      width: 20rpx;
      height: 20rpx;
    }
    .minus-disable {
      width: 20rpx;
      height: 20rpx;
      background-image: url('https://fscdn.zto.com/fs41/M09/DF/C2/CgRRbWTMyXKAJUJVAAAAdYXZNn4535.png');
      background-position: 0 8rpx;
      margin: 0 auto;
      background-size: 90%;
      background-repeat: no-repeat;
    }
    .minus {
      width: 20rpx;
      height: 20rpx;
      background-image: url('https://fscdn.zto.com/fs41/M09/4E/C0/CgRReWTMyXKADO7DAAAAdrARrrk377.png');
      background-position: 0 8rpx;
      margin: 0 auto;
      background-size: 90%;
      background-repeat: no-repeat;
    }
    .plus-disable {
      width: 20rpx;
      height: 20rpx;
      background-image: url('https://fscdn.zto.com/fs41/M08/4E/C0/CgRReWTMyXGAfoqYAAAAoR8sLh4290.png');
      margin: 0 auto;
      background-size: 100%;
      background-repeat: no-repeat;
    }
    .plus {
      width: 20rpx;
      height: 20rpx;
      background-image: url('https://fscdn.zto.com/fs41/M08/DF/C2/CgRRbWTMyXGAfn_bAAAApn2pwUk655.png');
      margin: 0 auto;
      background-size: 100%;
      background-repeat: no-repeat;
    }
  }

  .input-wrap {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;

    .input {
      width: 129rpx;
      font-weight: normal;
      text-align: center;
      font-size: 32rpx;
      background: transparent;
      flex: none;
      color: $--color-text-primarys;
    }

    .text {
      font-size: 25rpx;
      font-weight: bold;
      color: rgba(51, 51, 51, 1);
      margin-left: 10rpx;
    }
  }
}
</style>
