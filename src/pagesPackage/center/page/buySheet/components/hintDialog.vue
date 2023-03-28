<template>
  <view v-if="dialogSwitch" class="popup-container">
    <view class="popup-box">
      <view class="popup-cont">
        <image
          v-if="imgUrl"
          class="img"
          :style="[{ width: imgWidth + 'rpx' }, { height: imgHeight + 'rpx' }]"
          :src="imgUrl"
        ></image>
        <view v-if="title" class="title">{{ title }}</view>
        <view v-if="showClose" class="close-btn" @click="close">
          <view class="icon-close-gray"></view>
        </view>
        <view class="content">
          <text v-if="!contentType">{{ content }}</text>
          <view v-if="contentType === 'telPhone'">
            {{ telPhoneContent.start }}
            <view class="mobile" @tap="telPhone">{{ telPhoneContent.mobile }}</view>
            {{ telPhoneContent.end }}
          </view>
        </view>
      </view>
      <view class="popup-footer" :class="btnLayoutType ? btnLayoutType : ''">
        <view
          v-for="(item, index) in btnList"
          :key="index"
          class="btn"
          :class="[{ active: item.active }, { first: item.first }]"
          :style="item.style"
          @tap.stop="triggerEvent(item)"
          >{{ item.name }}
        </view>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'hintDialog',
  props: {
    // 按钮列表
    btnList: {
      type: Array,
      default() {
        return []
      }
    },
    // 图片
    imgUrl: {
      type: String,
      default: ''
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
    // 标题
    title: {
      type: String,
      default: ''
    },
    // 内容
    content: {
      type: String,
      default: ''
    },
    // 内容类型
    contentType: {
      type: String,
      default: ''
    },
    // 可拨打电话内容
    telPhoneContent: {
      type: Object,
      default() {}
    },
    // 是否显示关闭按钮
    showClose: {
      type: Boolean,
      default: false
    },
    // 点击蒙层是否可关闭
    closeOnClickModal: {
      type: Boolean,
      default: true
    },
    // 按钮布局
    btnLayoutType: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      dialogSwitch: false
    }
  },
  methods: {
    triggerEvent(btn) {
      if (btn.event) {
        this.$emit(btn.event)
      }
    },
    open() {
      this.dialogSwitch = true
    },
    close() {
      this.dialogSwitch = false
    },
    changeVisibleState(visibleState) {
      if (!visibleState) {
        this.$emit('close')
      }
    },
    telPhone() {
      uni.makePhoneCall({
        phoneNumber: this.telPhoneContent.mobile
      })
    }
  }
}
</script>
<style lang="scss">
.popup-container {
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  position: fixed;
  left: 0;
  top: 0;
  z-index: 110;
}
.popup-box {
  display: flex;
  flex-direction: column;
  width: 630rpx;
  min-height: 200rpx;
  background: #fff;
  border-radius: 24rpx;
  color: #333;
  box-sizing: border-box;
  position: absolute;
  left: 50%;
  top: 50%;
  margin-left: -315rpx;
  margin-top: -300rpx;
}

.popup-cont {
  padding: 30rpx 48rpx;
  box-sizing: border-box;
}

.img {
  display: block;
  margin: 0 auto;
  width: auto;
  height: auto;
}

.title {
  flex-grow: 1;
  line-height: 42rpx;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #333;
  font-size: 38rpx;
  font-weight: 600;
  padding-top: 26rpx;
}

.close-btn {
  position: absolute;
  top: 0;
  right: 0;
  padding: 31rpx 32rpx;
}

.content {
  flex: 1;
  padding: 30rpx 0;
  text-align: center;
  font-size: 32rpx;
  line-height: 52rpx;
  color: #333;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  box-sizing: border-box;
  .mobile {
    display: inline;
    margin: 0 10rpx;
    color: #0659ee;
  }
}

.popup-footer {
  height: 100rpx;
  display: flex;
  border-top: 1px solid #e5e5e5;
  box-sizing: border-box;
  justify-content: space-between;
  .btn {
    width: 50%;
    line-height: 100rpx;
    text-align: center;
    font-size: 36rpx;
    &.first {
      border-right: 1px solid #e5e5e5;
    }
    &.active {
      color: #0659ee;
    }
  }
}
</style>
