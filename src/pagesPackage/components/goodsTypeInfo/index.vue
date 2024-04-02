<template>
  <view class="list">
    <view class="goods-type-list">
      <view
        v-for="(item, index) in goodsTypeList"
        :key="index"
        class="goods-type-item"
        :class="currentGoodsType === index ? 'goods-type-item-selected' : ''"
        :data-index="index"
        @tap.stop.prevent="onChangeGoodsType"
      >
        <text>{{ item.value }}</text>
      </view>
    </view>
    <input
      v-show="currentGoodsValue === '其他'"
      v-model="otherValue"
      class="goods-type-input"
      maxlength="25"
      placeholder="请输入物品类型"
      placeholder-class="tip1"
      placeholder-style="text-align:left;color:#C2C4C8;font-size:26rpx;"
      :focus="otherGoodsTypeFocus"
      type="text"
      confirm-type="done"
      @input="onInputOtherGoodsType"
    />
  </view>
</template>

<script>
export default {
  name: 'submitBtn',
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    // eslint-disable-next-line
    // value: {
    //   type: [String, Number]
    // },
    otherGoodsTypeFocus: {
      type: Boolean,
      default: true
    },
    otherGoodsType: {
      type: String,
      default: ''
    },
    currentGoodsValue: {
      type: String,
      default: ''
    },
    currentGoodsType: {
      type: Number,
      default: 0
    },
    goodsTypeList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      otherValue: ''
    }
  },
  computed: {
    calOtherGoodsType() {
      return this.otherGoodsType
    }
  },
  watch: {
    value(val) {
      this.otherValue = val
    },
    calOtherGoodsType: {
      handler(val) {
        this.otherValue = val
      },
      immediate: true
    }
  },

  mounted() {
    // this.otherValue = this.value
  },
  methods: {
    onChangeGoodsType(e) {
      this.$emit('onChangeGoodsType', e)
    },
    onInputOtherGoodsType(e) {
      const val = e.detail.value
      setTimeout(() => {
        this.otherValue = val
      }, 0)
      this.$emit('input', val)
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.goods-type-list {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  padding-top: 8rpx;
}

.goods-type-item {
  width: calc((100% - 112rpx) / 3);
  height: 62rpx;
  box-sizing: border-box;
  border-radius: 351rpx;
  background-color: $--bg-primary;
  color: $--color-text-primarys;
  font-size: 26rpx;
  margin-top: 24rpx;
  margin-right: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  &.goods-type-item-selected {
    background-color: $--color-fill-weak;
    color: $--color-primary;
  }
}

.goods-type-input {
  width: 684rpx;
  height: 62rpx;
  box-sizing: border-box;
  border-radius: 351rpx;
  font-size: 26rpx;
  padding: 0 32rpx;
  color: $--color-text-primarys;
  background: $--bg-primary;
  margin-top: 24rpx;
}
</style>
