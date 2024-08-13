<template>
  <view class="tabwrap">
    <view
      v-for="(item, index) in tabList"
      :key="index"
      class="tab-one"
      :class="activeTab === item.label ? 'tabactive' : ''"
      @click="onChange(item)"
      >{{ item.value }}</view
    >
  </view>
</template>

<script>
export default {
  props: {
    tabList: {
      type: Array,
      default: () => []
    },
    defaultTab: {
      type: [String, Number],
      default: 1
    }
  },
  data() {
    return {
      activeTab: ''
    }
  },
  computed: {
    calActiveTab() {
      return this.defaultTab
    }
  },
  watch: {
    calActiveTab: {
      handler(val) {
        console.log('val', val)
        this.activeTab = val
      },
      immediate: true
    }
  },
  methods: {
    onChange(item) {
      this.activeTab = item.label
      this.$emit('tabChange', item.label)
    }
  }
}
</script>

<style lang="scss" scoped>
.tabwrap {
  display: flex;
  justify-content: space-around;
  align-items: center;
  width: 100%;
  padding: 20rpx;
  box-sizing: border-box;
  .tab-one {
    display: inline-block;
    width: 6em;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: 28rpx;
    padding-bottom: 16rpx;
    position: relative;
    text-align: center;
    &.tabactive {
      color: #006aff;
      font-weight: bold;
      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        margin-left: -41rpx;
        background: #006aff;
        width: 82rpx;
        height: 6rpx;
        border-radius: 6rpx 0;
      }
    }
  }
}
</style>
