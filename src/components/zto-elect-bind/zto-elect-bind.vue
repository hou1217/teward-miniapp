<template>
  <uni-popup ref="dialog"
             type="center"
             :mask-click="closeOnClickModal"
             @change="changeVisibleState">
    <view class="popup-container">
      <image class="img"
             :src="bgImgUrl"
             :style="[{width:imgWidth+'rpx'},{height:imgHeight+'rpx'}]"
             v-if="bgImgUrl"></image>
      <view class="list">
        <image v-for="(item, index) in btnImgList"
               class="list-btn"
               :src="item.img"
               :style="[{marginLeft: item.left+'rpx'},{width:item.width+'rpx'},{height:item.height+'rpx'}]"
               :key="index"
               @click="triggerEvent(item)"></image>
      </view>
    </view>
  </uni-popup>
</template>
<script>
import uniPopup from '@/components/uni-popup/uni-popup';
export default {
  components: {
    uniPopup
  },
  props: {
    // 点击蒙层是否可关闭
    closeOnClickModal: {
      type: Boolean,
      default: false
    },
    // 图片长度
    imgWidth: {
      type: String,
      default: ''
    },
    // 图片高度
    imgHeight: {
      type: String,
      default: ''
    },
    bgImgUrl: {
      type: String,
      default: ''
    },
    btnImgList: {
      type: Array,
      default: () => []
    },
  },
  methods: {
    triggerEvent(btn) {
      if (btn.event) {
        this.$emit(btn.event)
      }
    },
    // 打开弹框
    open() {
      this.$refs.dialog.open()
    },
    // 关闭弹框
    close() {
      this.$refs.dialog.close()
    },
    changeVisibleState(visibleState) {
      if (!visibleState) {
        this.$emit('close')
      }
    }
  }
}
</script>
<style scoped lang="scss">
@import "./index";
</style>
