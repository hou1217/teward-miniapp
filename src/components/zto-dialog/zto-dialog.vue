<template>
  <uni-popup ref="dialog" type="center" :zIndex="zIndex ? zIndex : null" :maskClick="maskClick" @change="handleChange">
    <view class="zto-dialog" :class="needTop ? '' : 'top0'">
      <view v-if="isShowIcon && isShowTitle && $slots.iconshot" class="title">
        <!-- 标题左边小icon -->
        <view class="icon">
          <slot name="iconshot"></slot>
        </view>
        <view class="text">{{ title || '' }}</view>
      </view>
      <!-- 没有标题只有中等icon -->
      <view v-else-if="isShowIcon && !isShowTitle && $slots.iconm" class="iconm">
        <slot name="iconm"></slot>
      </view>
      <!-- 有标题没有icon -->
      <view v-else-if="!isShowIcon && isShowTitle" class="title">
        <view class="text">{{ title || '' }}</view>
        <view v-if="showClose" class="close-btn" @click="closeBtn">
          <image
            class="close-gray"
            src="https://fscdn.zto.com/fs21/M03/F8/BE/CgRRhWIFx82AJcFgAAABOkAbJiE260.png"
            mode="widthFix"
          />
        </view>
      </view>
      <!-- 内容 可自定义插槽内容 -->
      <view v-if="content || $slots.content" class="content" :class="{ 'content-other': !isShowTitle && !isShowIcon }">
        <view v-if="content" class="text" :style="{ 'text-align': contPosition }">{{ content }}</view>
        <slot v-else name="content" :style="{ 'text-align': contPosition }"></slot>
      </view>
      <!-- 页脚 可自定义页脚 -->
      <view v-if="btnList && btnList.length > 0" class="footer">
        <view :class="btnList.length === 2 ? 'two-btn-line' : 'one-btn-line'">
          <view v-for="(item, i) in btnList" :key="i" class="btn" :class="item.class" @tap="triggerEvent(item)">{{
            item.text
          }}</view>
        </view>
      </view>
      <slot name="other"></slot>
    </view>
  </uni-popup>
</template>

<script>
import uniPopup from '@/components/uni-popup/uni-popup'

export default {
  components: {
    uniPopup
  },
  props: {
    title: {
      type: String,
      default: ''
    },
    // eslint-disable-next-line
    content: {
      type: String
    },
    contPosition: {
      type: String,
      default: 'center'
    },
    // eslint-disable-next-line
    btnList: {
      type: Array
    },
    maskClick: {
      type: Boolean,
      default: true
    },
    type: {
      type: String,
      default: ''
    },
    isShowTitle: {
      type: Boolean,
      default: true
    },
    isShowIcon: {
      type: Boolean,
      default: false
    },
    showClose: {
      type: Boolean,
      default: false
    },
    // 层级
    zIndex: {
      type: String,
      default: ''
    },
    manualClose: {
      type: Boolean,
      default: false
    },
    needTop: {
      type: Boolean,
      default: true
    }
  },
  methods: {
    open() {
      this.$refs.dialog.open()
    },
    close() {
      this.$refs.dialog.close()
    },
    closeBtn() {
      this.close()
      this.$emit('closeBtn')
    },
    handleChange(isVisible) {
      if (!isVisible) {
        this.$emit('close')
      }
    },
    triggerEvent(item) {
      if (!this.manualClose) {
        this.close()
      }
      if (item && item.event) {
        this.$emit(item.event)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';

.zto-dialog {
  background: #fff;
  border-radius: $--border-radius-md;
  width: 630rpx;
  padding-top: 10rpx;
  position: relative;
  &.top0 {
    padding-top: 0 !important;
  }
  .title {
    color: $--color-text-primarys;
    height: 44rpx;
    font-weight: 500;
    padding: 0 48rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 30rpx;

    .icon {
      width: 46rpx;
      height: 46rpx;
      background-repeat: no-repeat;
      margin-right: 20rpx;
      view {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
    .text {
      font-size: 30rpx;
      font-weight: 500;
      text-align: center;
      line-height: 44rpx;
    }
    .close-btn {
      width: 60rpx;
      height: 60rpx;
      position: absolute;
      right: 0rpx;
      top: 0rpx;
      z-index: 1;

      display: flex;
      align-items: center;
      justify-content: center;
      .close-gray {
        width: 30rpx;
        height: 30rpx;
      }
    }
  }

  .iconm {
    width: 80rpx;
    height: 80rpx;
    margin: 0 auto;
    margin-top: 30rpx;
  }

  .content {
    padding: 0 48rpx;
    margin-top: 30rpx !important;
    margin-bottom: 40rpx !important;
    box-sizing: border-box;
    overflow-y: scroll;
    &.content-other {
      margin-top: 50rpx !important;
    }
    .text {
      font-size: 30rpx;
      line-height: 40rpx;
      color: $--color-text-primarys;
      white-space: pre-line;
    }
  }

  .footer {
    border-top: 1rpx solid $--color-line-primary;
    box-sizing: border-box;
    .two-btn-line {
      padding: 0 48rpx;
      display: flex;
      justify-content: space-between;

      .btn {
        width: 315rpx;
        height: 98rpx;
        box-sizing: border-box;
        font-size: 36rpx;
        color: $--color-text-placeholder;
        display: flex;
        align-items: center;
        justify-content: center;

        &:last-child {
          color: $--color-primary;
          border-left: 1rpx solid $--color-line-primary;
        }
      }
    }

    .blue-light {
      background: #e8f3ff;
      color: $--color-primary !important;
      border-color: #e8f3ff !important;
    }

    .one-btn-line {
      padding: 0 48rpx;

      .btn {
        height: 98rpx;
        line-height: 98rpx;
        display: block;
        font-size: 36rpx;
        color: $--color-primary;
        text-align: center;
      }
    }
  }
}
</style>
