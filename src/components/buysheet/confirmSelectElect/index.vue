<template>
  <send-popup ref="popup" :bgColor="bgColor" :isMh="true" :title="title">
    <template slot="content">
      <view class="content">
        <view class="content-box">
          <block v-for="(item, index) in dataArr" :key="index">
            <sheet-item
              ref="sheetItem"
              :source="'selectedAlert'"
              :item="item"
              @deleteSheet="regainSelectSheet"
            ></sheet-item>
          </block>
        </view>
        <view class="content-space"></view>
        <view class="content-btn-list">
          <view
            v-for="(item, index) in btnList"
            :key="index"
            class="btn"
            :class="[
              {
                btnSingle: btnList.length === 1,
                disabled: selectList.length <= 0 && item.event === 'confirmSelectedElect'
              }
            ]"
            @tap="triggerEvent(item)"
          >
            <text class="btn-txt">{{ item.name }}</text>
          </view>
        </view>
      </view>
    </template>
  </send-popup>
</template>

<script>
import sheetItem from '../sheetItem.vue'

export default {
  components: { sheetItem },
  props: {
    btnList: {
      type: Array,
      default: () => []
    },
    selectList: {
      type: Array,
      default: () => []
    },
    numChecked: {
      type: String,
      default: ''
    }
  },
  data() {
    return {}
  },
  computed: {
    dataArr() {
      const { selectList } = this
      return JSON.parse(JSON.stringify(selectList))
    },
    title() {
      const { selectList } = this
      let titleStr = '已选面单'
      if (selectList.length) {
        titleStr += `（${selectList.length}）`
      }
      return titleStr
    }
  },
  onLoad() {},
  methods: {
    open() {
      this.$nextTick(() => {
        this.$refs.popup.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$refs.popup.close()
      })
    },
    regainSelectSheet(item) {
      this.$emit('regainSelectSheet', item)
    },
    triggerEvent(item) {
      this.close()
      if (item && item.event) {
        this.$emit(item.event)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.content {
  width: 100%;
  height: auto;
  position: relative;
  overflow: hidden;
  .content-box {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #fff;
    height: 764rpx;
    overflow-y: scroll;
  }
  .content-space {
    height: 130rpx;
  }
  .content-btn-list {
    position: absolute;
    width: 750rpx;
    height: 130rpx;
    box-sizing: border-box;
    padding: 0 33rpx;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: row;
    background: #ffffff;
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: -1rpx;
      right: 0;
      height: 1rpx;
      background: #e7e7e7;
    }
    .btn {
      display: flex;
      align-items: center;
      justify-content: center;
      // position: relative;

      width: 300rpx;
      height: 88rpx;
      box-sizing: border-box;
      background: #ffffff;
      border-radius: 44rpx;
      border: 1px solid #006aff;
      &.btnSingle {
        width: 686rpx;
        height: 88rpx;
        background: #006aff;
        .btn-txt {
          color: #fff;
        }
      }
      &.disabled {
        opacity: 0.5;
        pointer-events: none !important;
      }
      .btn-txt {
        color: #006aff;
        font-size: 32rpx;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
      }
    }
    .btn:not(:first-child) {
      margin-left: 34rpx;
      background: #006aff;
      display: flex;
      align-items: center;
      justify-content: center;
      .btn-txt {
        color: #fff;
        font-size: 32rpx;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
      }
    }
  }
}
</style>
