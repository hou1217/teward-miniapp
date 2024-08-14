<template>
  <view class="search-wrap" :class="{ isFocus: isFocus }">
    <view class="search-input-wrap">
      <view class="search">
        <image
          class="search-img"
          src="https://fscdn.zto.com/fs41/M02/8A/25/CgRReWQQQK6AS0KrAAAFsPKuo5s995.png"
          mode="aspectFit"
        />
      </view>
      <input
        v-model="nameValue"
        class="search-input"
        :focus="isFocus"
        maxlength="50"
        confirm-type="search"
        :placeholder="placeholdStr"
        :enableNative="false"
        placeholder-style="color: #B3B3B3;"
        @input="handleInput"
        @confirm="confirm"
        @focus="focus"
        @blur="blur"
      />
      <view v-if="nameValue" class="cancel-wrap" @tap="clearWaybill">
        <image
          class="close-img"
          src="https://fscdn.zto.com/fs41/M01/53/B0/CgRReWVVhjqAVlwuAAADnSvfjI0792.png"
          mode="aspectFit"
        />
      </view>
    </view>
    <view v-if="searchType === 'showSearch'" class="search-btn" @tap="confirm">
      <text>搜索</text>
    </view>
    <view v-if="searchType === 'showConcel' && isFocus" class="focus-btn" @tap="cancelSearch">
      <text>取消</text>
    </view>
  </view>
</template>

<script>
export default {
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    // eslint-disable-next-line
    value: {
      type: [String, Number]
    },
    searchType: {
      type: String,
      default: 'default'
    },
    isFocus: {
      type: Boolean,
      default: false
    },
    maxlength: {
      type: Number,
      default: 64
    },
    placeholdStr: {
      type: String,
      default: '请输入姓名、电话、地址快速查找'
    },
    placeholdStyleStr: {
      type: String,
      default: 'color: #C2C4C8;font-weight: normal;font-size: 28rpx;'
    }
  },
  data() {
    return {
      nameValue: ''
    }
  },
  watch: {
    value: {
      handler(val) {
        this.$nextTick(() => {
          this.nameValue = val
        })
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.nameValue = this.value
  },
  methods: {
    clearName() {
      this.$emit('clearName')
    },
    tapInputName() {
      this.$emit('tapInputName')
    },
    handleInput(e) {
      const val = e.detail.value

      setTimeout(() => {
        this.nameValue = val
      }, 0)
      this.$emit('input', val)
    },
    focus(e) {
      this.$emit('focus')
    },
    blur(e) {
      this.$emit('blur')
    },
    cancelSearch() {
      this.$emit('cancelSearch')
    },
    clearWaybill() {
      this.$emit('clearWaybill')
    },
    confirm() {
      this.$emit('confirm')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.search-wrap {
  position: relative;
  width: 750rpx;
  height: 69rpx;
  box-sizing: border-box;
  padding: 11rpx 20rpx;
  display: flex;

  .search-input-wrap {
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
    height: 68rpx;
    border-radius: 33rpx;
    background: #f3f3f3;
    overflow: hidden;

    .search {
      margin-left: 28rpx;
      width: 32rpx;
      height: 32rpx;
      // #ifdef MP-WEIXIN
      margin-bottom: 7rpx;
      // #endif

      .search-img {
        width: 100%;
        height: 100%;
      }
    }

    .search-input {
      flex: 1;
      height: 68rpx;
      line-height: 68rpx;
      margin-left: 20rpx;
      box-sizing: border-box;
      font-size: 28rpx;
      color: #1f2835;
      background: transparent;
    }

    .cancel-wrap {
      position: relative;
      width: 68rpx;
      height: 68rpx;

      .close-img {
        position: absolute;
        width: 32rpx;
        height: 32rpx;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
      }
    }
  }

  .focus-btn,
  .search-btn {
    width: 80rpx;
    height: 68rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28rpx;
    color: #333;
    margin-left: 10rpx;
    color: #1f2835;
    font-weight: 500;
  }
  .search-btn {
    color: #006aff;
  }
}
</style>
