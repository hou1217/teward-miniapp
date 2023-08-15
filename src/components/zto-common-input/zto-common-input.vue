<template>
  <view
    class="zto-commoninput"
    :class="{ 'zto-commoninput-error': msg, 'zto-commoninput-Line': isShowBottomLine }"
    :style="boxStyle"
  >
    <view class="zto-commoninput__content" :class="inputContentClass" :style="inputContentStyle">
      <textarea
        v-if="type === 'textarea'"
        class="zto-commoninput__content-textarea"
        :class="{ 'input-padding': inputBorder }"
        :name="name"
        :value="val"
        :placeholder="placeholder"
        :placeholderStyle="placeholderStyle"
        :disabled="disabled"
        placeholder-class="zto-commoninput__placeholder-class"
        :maxlength="inputMaxlength"
        :focus="focused"
        :autoHeight="autoHeight"
        @input="onInput"
        @blur="_Blur"
        @focus="_Focus"
        @confirm="onConfirm"
      ></textarea>
      <input
        v-else
        :type="type === 'password' ? 'text' : type"
        class="zto-commoninput__content-input"
        :style="inputStyle"
        :name="name"
        :value="val"
        :password="!showPassword && type === 'password'"
        :placeholder="placeholder"
        :placeholderStyle="placeholderStyle"
        placeholder-class="zto-commoninput__placeholder-class"
        :disabled="disabled"
        :maxlength="inputMaxlength"
        :focus="focused"
        :confirmType="confirmType"
        @focus="_Focus"
        @blur="_Blur"
        @input="onInput"
        @confirm="onConfirm"
      />
      <view
        v-if="clearable && isVal && val && !disabled && type !== 'textarea'"
        class="clear-box clear-name"
        :class="$slots.location || $slots.arrow ? 'clear-name-other' : ''"
        @click.stop="onClear"
      >
        <view class="icon-edit-close"></view>
      </view>
      <view v-if="$slots.location" class="location" @tap.stop="locationAddress">
        <slot name="location"></slot>
      </view>
      <view v-if="$slots.arrow" class="location">
        <slot name="arrow"></slot>
      </view>
      <slot name="right"></slot>
    </view>
  </view>
</template>

<script>
/**
 * commoninput 输入框
 * @description 此组件可以实现表单的输入与校验，包括 "text" 和 "textarea" 类型。
 * @tutorial https://ext.dcloud.net.cn/plugin?id=3455
 * @property {String}	value	输入内容
 * @property {String }	type	输入框的类型（默认text） password/text/textarea/..
 * 	@value text			文本输入键盘
 * 	@value textarea	多行文本输入键盘
 * 	@value password	密码输入键盘
 * 	@value number		数字输入键盘，注意iOS上app-vue弹出的数字键盘并非9宫格方式
 * 	@value idcard		身份证输入键盘，信、支付宝、百度、QQ小程序
 * 	@value digit		带小数点的数字键盘	，App的nvue页面、微信、支付宝、百度、头条、QQ小程序支持
 * @property {Boolean}	clearable	是否显示右侧清空内容的图标控件，点击可清空输入框内容（默认true）
 * @property {Boolean}	autoHeight	是否自动增高输入区域，type为textarea时有效（默认true）
 * @property {String }	placeholder	输入框的提示文字
 * @property {String }	placeholderStyle	placeholder的样式(内联样式，字符串)，如"color: #ddd"
 * @property {Boolean}	focus	是否自动获得焦点（默认false）
 * @property {Boolean}	disabled	是否禁用（默认false）
 * @property {Number }	maxlength	最大输入长度，设置为 -1 的时候不限制最大长度（默认140）
 * @property {String }	confirmType	设置键盘右下角按钮的文字，仅在type="text"时生效（默认done）
 * @property {Number }	clearSize	清除图标的大小，单位px（默认15）
 * @property {String}	prefixIcon	输入框头部图标
 * @property {String}	suffixIcon	输入框尾部图标
 * @property {String}	primaryColor	设置主题色（默认#2979ff）
 * @property {Boolean}	trim	是否自动去除两端的空格
 * @value both	去除两端空格
 * @value left	去除左侧空格
 * @value right	去除右侧空格
 * @value start	去除左侧空格
 * @value end		去除右侧空格
 * @value all		去除全部空格
 * @value none	不去除空格
 * @property {Boolean}	inputBorder	是否显示input输入框的边框（默认true）
 * @property {Boolean}	passwordIcon	type=password时是否显示小眼睛图标
 * @property {Object}	styles	自定义颜色
 * @event {Function}	input	输入框内容发生变化时触发
 * @event {Function}	focus	输入框获得焦点时触发
 * @event {Function}	blur	输入框失去焦点时触发
 * @event {Function}	confirm	点击完成按钮时触发
 * @event {Function}	iconClick	点击图标时触发
 * @example <zto-commoninput v-model="mobile"></zto-commoninput>
 */
function obj2strClass(obj) {
  let classess = ''
  for (const key in obj) {
    const val = obj[key]
    if (val) {
      classess += `${key} `
    }
  }
  return classess
}

function obj2strStyle(obj) {
  let style = ''
  for (const key in obj) {
    const val = obj[key]
    style += `${key}:${val};`
  }
  return style
}
export default {
  name: 'zto-commoninput',
  inject: {
    form: {
      from: 'uniForm',
      default: null
    },
    formItem: {
      from: 'uniFormItem',
      default: null
    }
  },
  model: {
    prop: 'modelValue',
    event: 'update:modelValue'
  },
  props: {
    // eslint-disable-next-line
    name: String,
    // eslint-disable-next-line
    value: [Number, String],
    // eslint-disable-next-line
    modelValue: [Number, String],
    type: {
      type: String,
      default: 'text'
    },
    clearable: {
      type: Boolean,
      default: true
    },
    autoHeight: {
      type: Boolean,
      default: false
    },
    placeholder: {
      type: String,
      default: ' '
    },
    // eslint-disable-next-line
    placeholderStyle: String,
    focus: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    },
    maxlength: {
      type: [Number, String],
      default: 140
    },
    confirmType: {
      type: String,
      default: 'done'
    },
    clearSize: {
      type: [Number, String],
      default: 24
    },
    inputBorder: {
      type: Boolean,
      default: false
    },
    prefixIcon: {
      type: String,
      default: ''
    },
    paddingLeft: {
      type: String,
      default: ''
    },
    suffixIcon: {
      type: String,
      default: ''
    },
    trim: {
      type: [Boolean, String],
      default: true
    },
    passwordIcon: {
      type: Boolean,
      default: true
    },
    primaryColor: {
      type: String,
      default: '#2979ff'
    },
    styles: {
      type: Object,
      default() {
        return {
          color: '#1F2835',
          disableColor: '#F7F6F6',
          borderColor: '#e5e5e5'
        }
      }
    },
    errorMessage: {
      type: [String, Boolean],
      default: ''
    },
    isShowBottomLine: {
      type: Boolean,
      default: false
    }
  },
  emits: ['click', 'iconClick', 'update:modelValue', 'input', 'focus', 'blur', 'confirm', 'clear', 'eyes', 'change'],
  options: {
    virtualHost: true
  },
  data() {
    return {
      focused: false,
      val: '',
      showMsg: '',
      border: false,
      isFirstBorder: false,
      showClearIcon: false,
      showPassword: false,
      focusShow: false,
      localMsg: '',
      isEnter: false // 用于判断当前是否是使用回车操作
    }
  },
  computed: {
    // 输入框内是否有值
    isVal() {
      const val = this.val
      // fixed by mehaotian 处理值为0的情况，字符串0不在处理范围
      if (val || val === 0) {
        return true
      }
      return false
    },

    msg() {
      // console.log('computed', this.form, this.formItem);
      // if (this.form) {
      // 	return this.errorMessage || this.formItem.errMsg;
      // }
      // TODO 处理头条 formItem 中 errMsg 不更新的问题
      return this.localMsg || this.errorMessage
    },
    // 因为uniapp的input组件的maxlength组件必须要数值，这里转为数值，用户可以传入字符串数值
    inputMaxlength() {
      return Number(this.maxlength)
    },

    // 处理外层样式的style
    boxStyle() {
      return `color:${this.inputBorder && this.msg ? '#e43d33' : this.styles.color};`
    },
    // input 内容的类和样式处理
    inputContentClass() {
      return obj2strClass({
        'is-input-border': this.inputBorder,
        'is-input-error-border': this.inputBorder && this.msg,
        'is-textarea': this.type === 'textarea',
        'is-disabled': this.disabled
      })
    },
    inputContentStyle() {
      const focusColor = this.focusShow ? this.primaryColor : this.styles.borderColor
      const borderColor = this.inputBorder && this.msg ? '#dd524d' : focusColor
      return obj2strStyle({
        'border-color': borderColor || '#e5e5e5',
        'background-color': this.disabled ? this.styles.disableColor : '#fff'
      })
    },
    // input右侧样式
    inputStyle() {
      const paddingRight = this.type === 'password' || this.clearable || this.prefixIcon ? '' : '20rpx'
      return obj2strStyle({
        'padding-right': paddingRight,
        'padding-left': this.prefixIcon ? '' : this.paddingLeft ? this.paddingLeft : ''
      })
    }
  },
  watch: {
    value(newVal) {
      this.val = newVal
    },
    modelValue(newVal) {
      this.val = newVal
    },
    focus(newVal) {
      this.$nextTick(() => {
        this.focused = this.focus
        this.focusShow = this.focus
      })
    }
  },
  created() {
    this.init()
    // TODO 处理头条vue3 computed 不监听 inject 更改的问题（formItem.errMsg）
    if (this.form && this.formItem) {
      this.$watch('formItem.errMsg', newVal => {
        this.localMsg = newVal
      })
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.focused = this.focus
      this.focusShow = this.focus
    })
  },
  methods: {
    /**
     * 初始化变量值
     */
    init() {
      if (this.value || this.value === 0) {
        this.val = this.value
      } else if (this.modelValue || this.modelValue === 0) {
        this.val = this.modelValue
      } else {
        this.val = null
      }
    },

    /**
     * 点击图标时触发
     * @param {Object} type
     */
    onClickIcon(type) {
      this.$emit('iconClick', type)
    },

    /**
     * 显示隐藏内容，密码框时生效
     */
    onEyes() {
      this.showPassword = !this.showPassword
      this.$emit('eyes', this.showPassword)
    },

    /**
     * 输入时触发
     * @param {Object} event
     */
    onInput(event) {
      let value = event.detail.value
      // 判断是否去除空格
      if (this.trim) {
        if (typeof this.trim === 'boolean' && this.trim) {
          value = this.trimStr(value)
        }
        if (typeof this.trim === 'string') {
          value = this.trimStr(value, this.trim)
        }
      }
      if (this.errMsg) this.errMsg = ''
      this.val = value
      // TODO 兼容 vue2
      this.$emit('input', value)
    },

    /**
     * 外部调用方法
     * 获取焦点时触发
     * @param {Object} event
     */
    onFocus() {
      this.$nextTick(() => {
        this.focused = true
      })
      this.$emit('focus', null)
    },

    _Focus(event) {
      this.focusShow = true
      this.$emit('focus', event)
    },

    /**
     * 外部调用方法
     * 失去焦点时触发
     * @param {Object} event
     */
    onBlur() {
      this.focused = false
      this.$emit('focus', null)
    },
    _Blur(event) {
      // const value = event.detail.value
      this.focusShow = false
      this.$emit('blur', event)
      // 根据类型返回值，在event中获取的值理论上讲都是string
      if (this.isEnter === false) {
        this.$emit('change', this.val)
      }
      // 失去焦点时参与表单校验
      if (this.form && this.formItem) {
        const { validateTrigger } = this.form
        if (validateTrigger === 'blur') {
          this.formItem.onFieldChange()
        }
      }
    },

    /**
     * 按下键盘的发送键
     * @param {Object} e
     */
    onConfirm(e) {
      this.$emit('confirm', this.val)
      this.isEnter = true
      this.$emit('change', this.val)
      this.$nextTick(() => {
        this.isEnter = false
      })
    },

    /**
     * 清理内容
     * @param {Object} event
     */
    onClear(event) {
      this.val = ''
      // TODO 兼容 vue2
      this.$emit('input', '')
      // TODO 兼容 vue2
      // eslint-disable-next-line
      // TODO　兼容　vue3
      this.$emit('update:modelValue', '')
      // 点击叉号触发
      this.$emit('clear')
    },

    locationAddress() {
      // 点击定位icon
      this.$emit('locationAddress')
    },

    /**
     * 去除空格
     */
    trimStr(str, pos = 'both') {
      if (pos === 'both') {
        return str.trim()
      }
      if (pos === 'left') {
        return str.trimLeft()
      }
      if (pos === 'right') {
        return str.trimRight()
      }
      if (pos === 'start') {
        return str.trimStart()
      }
      if (pos === 'end') {
        return str.trimEnd()
      }
      if (pos === 'all') {
        return str.replace(/\s+/g, '')
      }
      if (pos === 'none') {
        return str
      }
      return str
    }
  }
}
</script>

<style lang="scss">
@import '@/scss/themeVar.scss';
.zto-commoninput {
  /* #ifndef APP-NVUE */
  width: 100%;
  /* #endif */
  flex: 1;
  position: relative;
  text-align: left;
  color: $--color-text-primarys;
  font-size: 28rpx;
}

.zto-commoninput__content {
  flex: 1;
  /* #ifndef APP-NVUE */
  width: 100%;
  display: flex;
  box-sizing: border-box;
  // min-height: 36px;
  /* #endif */
  flex-direction: row;
  align-items: center;
  // 处理border动画刚开始显示黑色的问题
  border-color: #fff;
  transition-property: border-color;
  transition-duration: 0.3s;
}

.zto-commoninput__content-input {
  /* #ifndef APP-NVUE */
  width: auto;
  /* #endif */
  position: relative;
  overflow: hidden;
  flex: 1;
  line-height: 1;
  font-size: 28rpx;
  height: 112rpx;
  // min-height: 36px;
}

.zto-commoninput__placeholder-class {
  color: $--color-text-disabled;
  font-size: 28rpx;
  // font-weight: 200;
}

.is-textarea {
  align-items: flex-start;
}

.is-textarea-icon {
  margin-top: 10rpx;
}

.zto-commoninput__content-textarea {
  position: relative;
  overflow: hidden;
  flex: 1;
  line-height: 1.5;
  font-size: 28rpx;
  margin: 12rpx;
  margin-left: 0;
  height: 160rpx;
  min-height: 160rpx;
  /* #ifndef APP-NVUE */
  min-height: 160rpx;
  width: auto;
  /* #endif */
}

.input-padding {
  padding-left: 20rpx;
}

.content-clear-icon {
  padding: 0 10rpx;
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
  justify-content: center;
  align-items: center;
  z-index: 100;
  &.clear-name {
    right: 0rpx;
  }
  &.clear-name-other {
    right: 61rpx;
  }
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
  view {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .local-right,
  .arrow {
    display: flex;
    justify-content: center;
    align-items: center;
  }
}

.label-icon {
  margin-right: 5px;
  margin-top: -1px;
}

// 显示边框
.is-input-border {
  /* #ifndef APP-NVUE */
  display: flex;
  box-sizing: border-box;
  /* #endif */
  flex-direction: row;
  align-items: center;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  /* #ifdef MP-ALIPAY */
  overflow: hidden;
  /* #endif */
}

.uni-error-message {
  position: absolute;
  bottom: -34rpx;
  left: 0;
  line-height: 24rpx;
  color: $--color-danger;
  font-size: 24rpx;
  text-align: left;
}

.uni-error-msg--boeder {
  position: relative;
  bottom: 0;
  line-height: 44rpx;
}

.is-input-error-border {
  border-color: $--color-danger;

  .zto-commoninput__placeholder-class {
    color: mix(#fff, $--color-danger, 50%);
  }
}

.zto-commoninput--border {
  margin-bottom: 0;
  padding: 20rpx 30rpx;
  // padding-bottom: 0;
  border-top: 1px #eee solid;
}

.zto-commoninput-error {
  padding-bottom: 0;
}
.zto-commoninput-Line {
  &::after {
    position: absolute;
    height: 1rpx;
    left: 0;
    right: 0;
    bottom: 0;
    content: '';
    background: $--color-line-light;
    z-index: 10;
  }
}

.is-first-border {
  /* #ifndef APP-NVUE */
  border: none;
  /* #endif */
  /* #ifdef APP-NVUE */
  border-width: 0;
  /* #endif */
}

.is-disabled {
  background-color: #f7f6f6;
  color: #d5d5d5;

  .zto-commoninput__placeholder-class {
    color: #d5d5d5;
    font-size: 24rpx;
  }
}
</style>
