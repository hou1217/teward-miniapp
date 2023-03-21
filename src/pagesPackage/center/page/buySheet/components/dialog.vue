<template>
  <view v-if="dialog" class="popup-container">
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
        <text v-if="content">{{ content }}</text>
        <slot v-else name="content"></slot>
      </view>
    </view>
    <view class="popup-footer" :class="btnLayoutType ? btnLayoutType : ''">
      <view
        v-for="(item, index) in btnList"
        :key="index"
        class="btn"
        :class="item.active ? 'active' : ''"
        :style="item.style"
        @click="triggerEvent(item)"
        >{{ item.name }}
      </view>
    </view>
  </view>
</template>
<script>
export default {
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
      dialog: false
    }
  },
  methods: {
    triggerEvent(btn) {
      if (btn.event) {
        this.$emit(btn.event)
      }
    },
    // 打开弹框
    open() {
      this.dialog = true
    },
    // 关闭弹框
    close() {
      this.dialog = false
    },
    changeVisibleState(visibleState) {
      if (!visibleState) {
        this.$emit('close')
      }
    }
  }
}
</script>
<style lang="scss">
.popup-container {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 630rpx;
  min-height: 340rpx;
  background: #fff;
  border-radius: 24rpx;
  color: #333;
  box-sizing: border-box;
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
}

.btn {
  min-width: 260rpx;
  text-align: center;
  height: 80rpx;
  line-height: 80rpx;
  color: #666;
  font-size: 34rpx;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  border: 1px solid #a8a9b1;
  border-radius: 40rpx;
  box-sizing: border-box;
}

.active {
  color: #fff;
  border: none;
  background: #0279ff;
}

.popup-footer {
  display: flex;
  justify-content: space-between;
  padding: 0 45rpx 30rpx 45rpx;

  &.onlyone {
    padding: 10rpx 0;
    border-top: 1rpx solid #f0f0f0;

    .btn {
      width: 100%;
      border: 0;
      color: #0279ff;
    }
  }

  &.upDown {
    display: block;

    .btn {
      min-width: 550rpx;

      &:first-child {
        margin-bottom: 20rpx;
      }
    }
  }
}
</style>
