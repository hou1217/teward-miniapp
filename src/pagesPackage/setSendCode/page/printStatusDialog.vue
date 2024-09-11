<template>
  <send-popup
    ref="popup"
    class="print-pop"
    :title="'打印设置'"
    :isSafeArea="false"
    :showClose="true"
    :isMh="true"
    :zIndex="1110"
    :hasTitleLine="true"
    @close="close"
  >
    <view slot="content" class="info">
      <view class="column" @tap="goSelectSheet">
        <view class="column-left">电子面单</view>
        <view class="column-text" :class="{ 'has-select': selectSheet }">
          {{
            selectSheet
              ? `${selectSheet.expressName}${selectSheet.siteName || selectSheet.shopName ? '-' : ''}${
                  selectSheet.siteName || selectSheet.shopName ? selectSheet.siteName || selectSheet.shopName : ''
                }-${selectSheet.electronicAccount || selectSheet.vendorCode}`
              : '请选择电子面单'
          }}
        </view>
        <view class="column-right">
          <template>
            <image
              class="right-icon"
              mode="aspectFit"
              src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
            ></image>
          </template>
        </view>
      </view>
      <view class="column" @tap="printSelect">
        <view class="column-left">打印机</view>
        <view class="column-text" :class="{ 'has-select': state.userLastPrinter }">
          {{
            state.userLastPrinter
              ? (state.userLastPrinter.flag === 0 ? '蓝' : '云') + ' ' + state.userLastPrinter.deviceLabel
              : '请选择打印机'
          }}
        </view>
        <view class="column-right has-content">
          <view class="right-text" :class="{ 'dis-connect': !state.connectedPrinter }">
            <view class="point" :class="{ 'dis-connect-point': !state.connectedPrinter }"></view
            >{{ state.connectedPrinter ? '已连接' : '去连接' }}
          </view>
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="column" @tap="goTemplate">
        <view class="column-left">打印模板</view>
        <view class="column-text" :class="{ 'has-select': state.printTemplate }">
          {{ state.printTemplate ? state.printTemplate.sheetModeChinese : '76*130 一联单' }}
        </view>
        <view class="column-right">
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </view>
      <view class="openbtn" @click="onOpen">确认</view>
      <select-sheet-pop
        v-if="selectSheetPopVisible"
        ref="selectSheetPop"
        :platform-id="'LocalStoreApp'"
        :isCourier="false"
        @change="changeSheet"
        @close="closeSheetPop"
      ></select-sheet-pop>
    </view>
  </send-popup>
</template>

<script>
import { BleUtil } from '@/service/blePrinter'
import selectSheetPop from '@/components/print-pop/select-sheet-pop.vue'

const bleUtil = new BleUtil()
const app = getApp()

export default {
  name: 'PrintStatusDialog',
  components: { selectSheetPop },
  data() {
    return {
      selectSheet: null,
      selectSheetPopVisible: false
    }
  },
  computed: {
    state() {
      return app.globalData.store.getters || {}
    }
  },
  mounted() {
    this.open()
  },
  methods: {
    onOpen() {
      if (!this.selectSheet) {
        uni.showToast({
          title: '请选择电子面单',
          icon: 'none',
          mask: true
        })
        return
      }
      if (!app.globalData.store.getters.userLastPrinter || !app.globalData.store.getters.connectedPrinter) {
        uni.showModal({
          title: '提示',
          content: '请连接打印机',
          showCancel: false
        })
        return false
      }
      if (!this.state.printTemplate) {
        uni.showToast({
          title: '请选择打印模版',
          icon: 'none',
          mask: true
        })
        return
      }

      this.$emit('printOption', {
        printTemplate: this.state.printTemplate,
        selectSheet: this.selectSheet,
        userLastPrinter: this.state.userLastPrinter
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('closePrintSet')
      })
    },
    open() {
      this.$refs.popup.open()
    },
    confirm() {
      console.log('选择的结果')
      this.$refs.popup.close()
    },
    cancel() {
      this.$refs.popup.close()
    },
    /**
     * 打印机选择
     */
    printSelect() {
      // 进入打印机管理页面
      uni.navigateTo({
        url: `/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder`
      })
    },
    goTemplate() {
      // 进入模板管理页面
      uni.navigateTo({
        url: '/pagesPackage/sheetTemplate/sheetTemplate?from=print'
      })
    },
    goSelectSheet() {
      this.selectSheetPopVisible = true
      console.log('this.selectSheetPopVisible', this.selectSheetPopVisible)
    },
    changeSheet(sheet) {
      this.selectSheet = sheet
    },
    closeSheetPop() {
      this.selectSheetPopVisible = false
    }
  }
}
</script>

<style scoped lang="scss">
.info {
  color: #1f2835;
  text-align: center;
  min-height: 900rpx;
  .info-title {
    font-size: 36rpx;
    font-weight: 500;
  }
  .column {
    padding: 38rpx 30rpx;
    display: flex;
    align-items: center;
    border-bottom: 1rpx solid #ebeced;
    box-sizing: border-box;
    &.wrap {
      display: block;
      .column-select-list {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        justify-content: space-between;
        .gou {
          width: 36rpx;
          height: 24rpx;
          background: #006aff;
          border-radius: 351rpx 0 351rpx 0;
          position: absolute;
          bottom: 0;
          right: 0;
          &::before {
            position: absolute;
            content: ' ';
            width: 7rpx;
            height: 13rpx;
            transform: rotate(45deg);
            border-right: 2rpx solid #fff;
            border-bottom: 2rpx solid #fff;
            top: 4rpx;
            left: 16rpx;
          }
        }
        .select-col {
          width: 335rpx;
          border-radius: 351rpx;
          background: #f2f3f5;
          color: #1f2835;
          font-size: 28rpx;
          text-align: center;
          margin-top: 20rpx;
          padding: 16rpx 0;
          position: relative;
          &.select {
            background: #e6f0ff;
            color: #006aff;
          }
        }
      }
    }
    .column-left {
      width: 136rpx;
      color: #5c626c;
      font-size: 28rpx;
      text-align: left;
    }
    .column-text {
      flex: 1;
      //超出隐藏
      overflow-x: hidden;
      //溢出显示
      text-overflow: ellipsis;
      //文本一行不换行直到遇到换行符
      white-space: nowrap;
      color: #999da3;
      font-size: 28rpx;
      &.has-select {
        color: #1f2835;
      }
    }
    .column-right {
      min-width: 44rpx;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      &.has-content {
        min-width: 150rpx;
      }
      .right-text {
        font-size: 28rpx;
        color: #999da3;
        display: flex;
        align-items: center;
        &.dis-connect {
          color: #eb2a33;
        }
        .point {
          margin-right: 8rpx;
          width: 16rpx;
          height: 16rpx;
          background: #37c21b;
          border-radius: 50%;
          &.dis-connect-point {
            background: #eb2a33;
          }
        }
      }
      .right-icon {
        width: 44rpx;
        height: 44rpx;
      }
    }
  }
  .openbtn {
    position: absolute;
    bottom: 50rpx;
    left: 50%;
    margin-left: -343rpx;
    width: 686rpx;
    height: 88rpx;
    line-height: 88rpx;
    text-align: center;
    border-radius: 44rpx;
    font-size: 32rpx;
    color: #ffffff;
    background: #006aff;
    &:active {
      opacity: 0.7;
    }
  }
}
</style>
