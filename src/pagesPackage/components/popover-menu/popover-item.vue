<template>
  <view
    :class="'popover-item ' + (hasline ? 'underline' : '')"
    hover-class="popover-item-hover"
    :style="'height:' + height + 'px;line-height:' + height + 'px;'"
    @tap.stop.prevent="onClick"
  >
    <slot />
  </view>
</template>

<script>
export default {
  /**
   * 组件的属性列表
   */
  props: {
    // 是否有底线
    hasline: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      // 每项的高度
      height: 40
    }
  },
  relations: {
    './popover': {
      type: 'parent'
    }
  },
  /**
   * 组件的方法列表
   */
  methods: {
    onClick() {
      const { index } = this
      const eventDetail = {
        index
      }
      const eventOption = {}
      this.$emit(
        'tap',
        {
          detail: eventDetail
        },
        eventOption
      )
    }
  }
}
</script>
<style>
.popover-item {
  width: 100%;
  font-size: 14px;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.popover-item-hover {
  background-color: #eee;
}
.underline {
  border-bottom: 1px #eee solid;
}
</style>
