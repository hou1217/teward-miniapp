<template>
  <send-popup
    ref="selectStatus"
    class="select-status-pop"
    :title="title"
    :showClose="true"
    :isMh="true"
    :zIndex="1120"
    :is-safe-area="true"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <scroll-view scroll-y="true" class="scroll-class">
          <view class="courier-list">
            <view v-for="(item, index) in list" :key="index" class="status-item" @tap="radioChange(index)">
              <view>{{ item.name }}</view>
              <image
                v-if="selectIndex === index"
                class="checked-icon"
                src="https://fscdn.zto.com/fs41/M04/69/2C/CgRRbWaiChaAHV0CAAADlxd0v3U632.png"
              ></image>
            </view>
          </view>
        </scroll-view>
      </view>
    </template>
  </send-popup>
</template>
<script>
export default {
  name: 'reply-select',
  props: {
    title: {
      type: String,
      default: '请选择'
    },
    curIndex: {
      type: Number,
      default: null
    },
    list: {
      type: Array,
      default: () => {
        return []
      }
    }
  },
  data() {
    return {
      selectIndex: 0
    }
  },
  watch: {
    curIndex: {
      handler(val) {
        this.selectIndex = val
      },
      immediate: true
    }
  },
  mounted() {
    this.open()
  },
  methods: {
    open() {
      console.log('this.selectIndex=======', this.selectIndex)
      this.$nextTick(() => {
        this.$refs.selectStatus.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    },
    radioChange(index) {
      this.selectIndex = index
      this.$emit('change', index)
      this.close()
    }
  }
}
</script>
<style scoped lang="scss">
.courier-list {
  max-height: 1100rpx;
  .status-item {
    padding: 38rpx 32rpx;
    border-bottom: 1rpx solid #f5f5f6;
    font-size: 28rpx;
    color: #232b3a;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .checked-icon {
      width: 32rpx;
      height: 32rpx;
    }
  }
}
</style>
