<template>
  <view class="form-item">
    <view class="item-wrap">
      <view v-if="title" class="label" :style="[{ width: lableWidth }]"
        >{{ title }}<text v-if="required" class="required">*</text></view
      >
      <view class="ibox name-box">
        <input
          v-if="isFocusName"
          v-model="nameValue"
          name="editName"
          class="ibox-cont name input"
          :type="inputType"
          :placeholder="placeholdStr"
          :maxlength="maxlength"
          :placeholder-style="placeholdStyleStr"
          :focus="isFocusName"
          :disabled="disabled"
          @input="handleInput"
          @blur="blurHandleInput"
        />
        <view v-else name="editName" :class="['ibox-cont', { 'placeholder-style': !nameValue }]" @tap="tapInputName"
          >{{ nameValue || placeholdStr }}
        </view>
      </view>
      <view
        v-if="isShowClose && nameValue"
        class="clear-box clear-name"
        :class="$slots.location ? 'clear-name-other' : ''"
        @click.stop="clearName"
      >
        <view class="icon-edit-close"></view>
      </view>
      <view v-if="$slots.location" class="location" @tap.stop="locationAddress">
        <slot name="location"></slot>
      </view>
      <view v-if="$slots.arrow" class="location">
        <slot name="arrow"></slot>
      </view>
    </view>
    <view v-if="errName" name="errName" class="err-message" :style="[{ 'padding-left': lableWidth }]"
      >{{ errName }}
    </view>
  </view>
</template>

<script>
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
    isFocusName: {
      type: Boolean,
      default: false
    },
    isShowClose: {
      type: Boolean,
      default: true
    },
    title: {
      type: String,
      default: '姓名'
    },
    maxlength: {
      type: Number,
      default: 64
    },
    placeholdStr: {
      type: String,
      default: '请填写姓名'
    },
    placeholdStyleStr: {
      type: String,
      default: 'color: #C2C4C8;font-weight: normal;font-size: 28rpx;'
    },
    errName: {
      type: String,
      default: ''
    },
    inputType: {
      type: String,
      default: 'text'
    },
    required: {
      type: Boolean,
      default: false
    },
    lableWidth: {
      type: String,
      default: '176rpx'
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      nameValue: ''
    }
  },
  watch: {
    value: {
      handler(val) {
        this.$nextTick(() => {
          this.nameValue = val
        })
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.nameValue = this.value
  },
  methods: {
    clearName() {
      this.$emit('clearName')
    },
    tapInputName() {
      this.$emit('tapInputName')
    },
    handleInput(e) {
      const val = e.detail.value

      setTimeout(() => {
        this.inputValue = val
      }, 0)
      this.$emit('input', val)
    },
    blurHandleInput(e) {
      this.$emit('blur')
    },
    locationAddress() {
      this.$emit('locationAddress')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.form-item {
  box-sizing: border-box;
  min-height: 111rpx;
  border-bottom: 1rpx solid $--color-line-light;
  position: relative;
  .item-wrap {
    display: flex;
    align-items: flex-start;
    position: relative;

    .label {
      padding: 34rpx 0;
      height: 42rpx;
      line-height: 42rpx;
      width: 186rpx;
      font-size: 28rpx;
      color: $--color-text-secondarys;
      padding-right: 10rpx;
      box-sizing: border-box;
      .required {
        color: #eb2a33;
        margin-left: 4rpx;
      }
    }

    .ibox {
      width: 430rpx;
      // padding: 0 50rpx 0 0;
      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-sizing: border-box;
      overflow: hidden;
    }

    .name-box {
      width: 360rpx;
    }
    .address-box {
      width: 380rpx;
    }
    .regionW {
      width: 430rpx !important;
    }
    .ibox-cont {
      box-sizing: border-box;
      padding: 34rpx 0;
      max-height: 198rpx; /* 130 + 68rpx */
      font-size: 28rpx;
      line-height: 42rpx;
      font-weight: normal;
      color: $--color-button-weak;
      width: 380rpx;

      .text-wrap {
        max-height: 130rpx;
        overflow-y: scroll;
        line-height: 42rpx;
        -webkit-overflow-scrolling: touch;
      }

      &.input {
        height: 110rpx;
        padding: 0;
        line-height: auto;
        background: transparent;
        width: 380rpx;
      }
    }

    .name {
      width: 500rpx;
    }

    .placeholder {
      color: #f5f8fc;
      font-size: 30rpx;
      line-height: 42rpx;
      font-weight: normal !important;
    }

    .picker {
      font-size: 30rpx;
      line-height: 42rpx;
    }

    .placeholder-style {
      font-weight: normal !important;
      color: #ccc;
    }

    .clear-box {
      width: 90rpx;
      height: 100rpx;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      right: 60rpx;
      z-index: 500;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      z-index: 100;
      &.clear-name {
        right: 0rpx;
      }
      &.clear-name-other {
        right: 61rpx;
      }
    }
    &.item-wrap-sp {
      height: 111rpx;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-right: 28rpx;
      .info {
        color: $--color-button-weak;
        font-weight: $--font-weight-500;
        font-size: 28rpx;
      }

      .info-book {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        .info-book-img {
          width: 24rpx;
          height: 24rpx;
        }
        .book-txt {
          font-size: 26rpx;
          color: $--color-text-secondarys;
          margin-left: 4rpx;
        }
      }
    }
    .arrow {
      width: 36rpx;
      height: 36rpx;
    }
  }
}
.err-message {
  width: 400rpx;
  font-size: 24rpx;
  color: $--color-danger;
  min-height: 30rpx;
  line-height: 30rpx;
  margin-top: -36rpx;
  padding-left: 186rpx;
}
.icon-edit-close {
  background-image: url(https://fscdn.zto.com/fs8/M03/E9/2F/CgRRcWLgntKAanbCAAAE-veYWaw217.png);
  width: 32rpx;
  height: 32rpx;
  background-size: 100%;
  background-repeat: no-repeat;
}

.location {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 24rpx;
  width: 50rpx;
  height: 50rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  .local-right,
  .arrow {
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
