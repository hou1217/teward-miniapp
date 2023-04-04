<template>
  <view class="empty-wrap" :class="notFixed ? 'notFixed' : ''">
    <view class="empty-cont">
      <image
        class="empty-img"
        :src="imgSrc"
        :style="{ width: imgWidth ? imgWidth : '200' + 'rpx', height: imgHeight ? imgHeight : '200' + 'rpx' }"
      ></image>
      <view v-if="title" name="btnOperation" class="title">{{ title }}</view>
      <view class="text" name="text" :style="textStyle">
        {{ text }}
      </view>
      <view class="operation">
        <view v-if="btnText" name="btnOperation" class="operation-btn" @tap="$emit('btnOperation')">
          <view v-if="btnTextIcon" :class="btnTextIcon" class="operation-btn-icon"></view>
          <view class="operation-btn-text">{{ btnText }}</view>
        </view>
        <view v-if="linkText" name="linkOperation" class="operation-link" @tap="$emit('linkOperation')">{{
          linkText
        }}</view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'ztoEmpty',
  props: {
    // 图片:在雪碧图中找 spritesSrc -> empty
    imgSrc: {
      type: String,
      dedault: 'icon-empty-fail'
    },
    imgWidth: {
      type: String,
      dedault: ''
    },
    imgHeight: {
      type: String,
      dedault: ''
    },
    title: {
      type: String,
      default: null
    },
    text: {
      type: String,
      dedault: null
    },
    // 文字样式:主要是字色
    textStyle: {
      type: String,
      dedault: null
    },
    btnText: {
      type: String,
      dedault: null
    },
    btnTextIcon: {
      type: String,
      default: null
    },
    linkText: {
      type: String,
      dedault: null
    },
    notFixed: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {}
  }
}
</script>
<style lang="scss" scoped>
@import './index.scss';
</style>
