<template>
  <uni-popup ref="noticeModal" :mask-click="false" class="scan-modal">
    <view class="modal">
      <view class="notice" @tap.stop="hideModal">
        <image class="notice-img" :src="noticeObj.content" mode="" />
      </view>
      <view class="close" @tap.stop="hideModal">
        <image
          class="close-img"
          src="https://fscdn.zto.com/fs41/M01/E3/F6/CgRReWSSlcKAXiKXAAAGXFxS_Uo723.png"
          mode=""
        />
      </view>
    </view>
  </uni-popup>
</template>
<script>
export default {
  name: 'noticeModal',
  props: {
    noticeMes: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {}
  },
  computed: {
    noticeObj() {
      const { noticeMes } = this
      return noticeMes && Array.isArray(noticeMes) && noticeMes.length > 0 ? noticeMes[0] : {}
    }
  },
  methods: {
    open() {
      this.$refs.noticeModal.open()
    },
    hide() {
      this.$refs.noticeModal.close()
    },
    hideModal() {
      this.$emit('hideModal')
    }
  }
}
</script>
<style lang="scss" scoped>
.modal {
  width: 580rpx;
  height: 660rpx;
  background: transparent;
  border-radius: 12rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  .notice {
    width: 580rpx;
    height: 512rpx;
    .notice-img {
      width: 100%;
      height: 100%;
    }
  }
  .close {
    width: 60rpx;
    height: 60rpx;
    margin-top: 43rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    .close-img {
      width: 58rpx;
      height: 58rpx;
    }
  }
}
</style>
