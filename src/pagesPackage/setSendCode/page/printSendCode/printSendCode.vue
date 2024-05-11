<template>
  <block>
    <send-popup
      ref="popup"
      class="print-pop"
      title="打印确认"
      :isSafeArea="true"
      :showClose="true"
      :isMh="true"
      :hasTitleLine="true"
      @close="close"
    >
      <template slot="content">
        <view class="content">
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
          <view class="content-space"></view>
          <view class="content-btn-list">
            <button class="btn" @tap="printSendCode">
              立即打印
            </button>
          </view>
        </view>
      </template>
    </send-popup>
  </block>
</template>

<script>
import { sendingCodeBluetoothPrintApi, sendingCodeCloudPrintApi } from '@/api/print/print'

const app = getApp()

export default {
  components: {},
  props: {
    info: {
      type: String,
      default: ''
    }
  },
  data() {
    return {}
  },
  onUnload() {},
  computed: {
    state() {
      return app.globalData.store.getters || {}
    }
  },
  mounted() {
    this.$refs.popup.open()
  },
  methods: {
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    },
    async printSendCode() {
      console.log(this.state.connectedPrinter)
      uni.showLoading({
        title: '打印中...',
        mask: true
      })
      if (!this.state.userLastPrinter || !this.state.connectedPrinter) {
        uni.hideLoading()
        uni.showModal({
          title: '提示',
          content: '请连接打印机后再打印',
          showCancel: false
        })
        return false
      }
      const params = {}
      params.miniProgramPrintCO = {
        deviceId: this.state.userLastPrinter.flag === 0 ? null : this.state.userLastPrinter.deviceId,
        pFlag: this.state.userLastPrinter.flag,
        qrcodeId: this.state.userLastPrinter.flag === 2 ? this.state.userLastPrinter.qrcodeId : '',
        printerName: this.state.userLastPrinter.name || this.state.userLastPrinter.deviceLabel || null,
        printChannelType: 1,
        sheetMode: ''
      }
      params.info = this.info
      const res =
        this.state.userLastPrinter.flag === 0
          ? await sendingCodeBluetoothPrintApi(params)
          : await sendingCodeCloudPrintApi(params)
      console.log(res)
      uni.hideLoading()
      try {
        if (res.status) {
          const printResult = res.result // 云打印结果处理
          const userSystem = app.globalData.userSystem
          let isIOS = false

          if (userSystem.indexOf('IOS') >= 0) {
            isIOS = true
          } // 安卓打印列表数据

          if (printResult !== undefined && printResult !== '' && printResult !== null) {
            const printList =
              printResult.miniProgramPrintDTO && Array.isArray(printResult.miniProgramPrintDTO)
                ? printResult.miniProgramPrintDTO
                : []

            for (let i = 0; i < printList.length; i++) {
              const thisPrintParam = printList[i] // 打印区域内容
              const order = {
                cpcl: thisPrintParam.printCPCL || null,
                printCPCLToBase64: thisPrintParam.printCPCLToBase64 || null
              }
              console.log('发送给打印机的参数：', order)
              const ble = new BleUtil()
              if (isIOS) {
                try {
                  await ble.print(order, isIOS)
                } catch (e) {
                  console.warn(e)
                }
              } else {
                try {
                  await ble.print([order], isIOS)
                } catch (e) {
                  console.warn(e)
                }
              }
            }
          } // 打印安卓订单
          let msg = '打印失败'
          const errList = printResult.errorList && Array.isArray(printResult.errorList) ? printResult.errorList : []
          const errorCount = errList && Array.isArray(errList) ? errList.length : []
          let errMsg = '' // 判断是否连接云打印

          if (printResult.printEntityList.length > 0) {
            msg = `打印成功`
          } else {
            if (errorCount > 0) {
              // 云打印设备离线 提醒
              errMsg = errList[0].message

              if (errMsg.indexOf('离线') !== -1) {
                uni.showModal({
                  title: '打印失败',
                  content: `云打印机处于离线状态，请检查云打印机电脑软件是否正常登录，打印机是否正常工作`,
                  cancelText: '换打印机',
                  confirmText: '重新打印',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    uni.hideLoading()
                    if (res.confirm) {
                      this.printSendCode()
                    } else if (res.cancel) {
                      uni.navigateTo({
                        url: '/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder'
                      })
                    }
                  }
                })
                uni.hideLoading()
                return
              }
            }

            // printSuccess = Number(orderIds.length) - Number(errorCount)
            if (errMsg) {
              errMsg = `\n原因:${errMsg}`
            }
            msg = `打印失败${errMsg}`
          }

          if (errorCount > 0) {
            uni.showModal({
              title: '打印失败',
              content: `云打印机处于离线状态，请检查云打印机电脑软件是否正常登录，打印机是否正常工作`,
              cancelText: '换打印机',
              confirmText: '重新打印',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                uni.hideLoading()
                if (res.confirm) {
                  this.printSendCode()
                } else if (res.cancel) {
                  uni.navigateTo({
                    url: '/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder'
                  })
                }
              }
            })
            uni.hideLoading()
            return
          }
        }
      } catch (e) {
        console.warn('调用打印接口失败：', e)
      }
    },
    /**
     * 打印机选择
     */
    printSelect() {
      // 进入打印机管理页面
      uni.navigateTo({
        url: `/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder`
      })
    }
  }
}
</script>
<style lang="scss" scoped>
/* pages/deployFunctions/queryOrderNum.wxss */
.content {
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  .column {
    padding: 38rpx 31rpx 38rpx 31rpx;
    display: flex;
    align-items: center;
    border-bottom: 1rpx solid #ebeced;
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
      width: 184rpx;
      color: #5c626c;
      font-size: 28rpx;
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
  .content-btn-list {
    padding: 19rpx 32rpx;
    .btn {
      background: #006aff;
      width: 686rpx;
      height: 88rpx;
      border-radius: 44rpx;
      color: #ffffff;
      font-size: 32rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
