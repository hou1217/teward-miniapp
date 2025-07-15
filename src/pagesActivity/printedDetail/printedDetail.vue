<template>
  <view class="container">
    <view v-if="orderInfo.billCode !== null" class="top">
      <block v-if="orderInfo.billCode">
        <canvas canvas-id="barcode" class="barcode" />
      </block>
      <view class="num" :data-value="orderInfo.billCode" @tap.stop.prevent="copyValue(orderInfo.billCode)">
        {{ orderInfo.billCode }}
        <view class="copy-img"></view>
        <text style="font-size: 22rpx; color: #999">复制</text>
      </view>
      <view class="num1">{{
        orderInfo.bigpen === null || orderInfo.bigpen === '' || orderInfo.bigpen === ' '
          ? '密文数据不影响打印'
          : orderInfo.bigpen
      }}</view>
      <view class="top_item">{{ orderInfo.bagPackage || '' }}</view>
      <view class="top_item1">{{ orderInfo.modifyDate ? formatDateChange(orderInfo.modifyDate) : '' }}</view>
    </view>
    <printDetail
      id="printDetail"
      ref="printDetail"
      :print="print"
      :list="list"
      :billInfo="billInfo"
      :order-info="orderInfo"
      :goods-info="goodsInfo"
      :print-date-time="printDateTime"
      :sub-list="subList"
      :from="from"
      @submit="submitEvent"
      @more="moreEvent"
      @express="expressEvent"
      @openEface="openEfaceEvent"
      @printer="printerEvent"
      @resend="onResend"
      @rePrinter="rePrinterEvent"
    ></printDetail>
    <!-- 更多操作 -->
    <moreOperations ref="moreOperationsRef" @print="detailRepeatEvent"></moreOperations>
    <print-pop
      v-if="printPopVisible"
      ref="printPop"
      :btnList="btnList"
      :print-data="printData"
      :selectIncrement="selectIncrement"
      :isRepeat="isRepeat"
      :isBatchPrint="isBatchPrint"
      :isGetMail="isGetMail"
      :isSafeArea="true"
      @close="closePrintPop"
    ></print-pop>
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
import moreOperations from '@/components/moreOperations/moreOperations'
import printDetail from '../components/printDetail/printDetail'
import { selectOrderInfoV2 } from '@/api/print/print'
import wxbarcode from '@/components/barcode/index'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import printPop from '@/components/print-pop/print-pop.vue'

const utils = require('@/utils/util')

const app = getApp()
export default {
  components: {
    printPop,
    PrivacyPop,
    moreOperations,
    printDetail
  },
  data() {
    return {
      btnList: [
        {
          name: '立即打印',
          event: 'print',
          active: true
        }
      ],
      selectIncrement: null,
      printPopVisible: false,
      printData: [],
      isGetMail: false,
      isRepeat: false,
      isBatchPrint: false,
      repeat: true,
      width: 424,
      height: 70,
      list: [],
      print: false,
      orderInfo: {
        billCode: '',
        bigpen: '',
        bagPackage: '',
        modifyDate: ''
      },
      goodsInfo: [],
      printDateTime: [],
      subList: {
        shopName: '',
        staffName: '',
        printDateTime: []
      },
      from: '',
      billInfo: {},
      orderFromOptions: [
        {
          value: 'TaoBao',
          label: '淘宝'
        },
        {
          value: 'Jd',
          label: '京东'
        },
        {
          value: 'Pdd',
          label: '拼多多'
        },
        {
          value: 'Vdian',
          label: '微店'
        },
        {
          value: 'YouZan',
          label: '有赞'
        },
        {
          value: 'JuanPi',
          label: '卷皮'
        },
        {
          value: 'BeiBei',
          label: '贝贝网'
        },
        {
          value: 'LuBan',
          label: '抖音'
        },
        {
          value: 'MoGuJie',
          label: '蘑菇街'
        },
        {
          value: 'MeiLiShuo',
          label: '美丽说'
        },
        {
          value: 'Zhe800',
          label: '折800'
        },
        {
          value: 'YouLiang',
          label: '有量'
        },
        {
          value: 'Yhd',
          label: '一号店'
        },
        {
          value: 'Gome',
          label: '国美在线'
        },
        {
          value: 'KuaiShou',
          label: '快手'
        },
        {
          value: 'DangDang',
          label: '当当网'
        },
        {
          value: 'LocalOffline',
          label: '线下'
        },
        {
          value: 'LocalStore',
          label: '门店'
        },
        {
          value: 'OpenKDGJ',
          label: '自主对接'
        }
      ]
    }
  },
  onReady() {},
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage(ops) {
    let url = ''
    url = `/pagesPackage/orderWay/index?billCode=${this.orderInfo.billCode || ''}&expressNo=${this.orderInfo
      .expressNo || ''}&phone=${this.orderInfo.sendMobile || this.orderInfo.recMobile || ''}`
    // url = '/pagesPackage/orderWay/index?billCode=' + this.orderInfo.billCode;
    return {
      title: `运单号：${this.orderInfo.billCode || '暂无'} [${this.orderInfo.sendProvince || ''} ${this.maskedName(
        this.orderInfo.sendMan
      )}]寄给[${this.orderInfo.recProvince || ''} ${this.maskedName(this.orderInfo.recMan)}]`,
      path: url,
      imageUrl: 'https://fscdn.zto.com/fs21/M00/8D/21/CgRRhWOYR36ANdBgAALfPM5H5Xc441.png',
      success(res) {
        console.log('res', res)
      }
    }
  },
  async onLoad(options) {
    console.log(JSON.parse(decodeURIComponent(options.list)))
    // 获得moreOperations组件
    // this.moreOperations = this.$refs.moreOperations;
    if (options.list) {
      const list = JSON.parse(decodeURIComponent(options.list))
      this.setData({
        list: [list],
        from: options.from || ''
      })

      this._get_page_data()
    }
  },
  onShow() {
    this.selectIncrement = uni.getStorageSync('selectIncrement') || []
  },
  methods: {
    maskedName(data) {
      if (!data) return ''
      const length = data.length
      if (length <= 1) return data // 如果名字长度小于等于2，则直接返回
      if (length === 2) return `${data.substring(0, 1)}*`
      return `${data.substring(0, 1)}*${data.substring(length - 1)}` // 返回前两个字符和后面用*替换的部分
    },
    closePrintPop() {
      this.printPopVisible = false
    },
    formatDateChange(date) {
      return utils.formatTime(new Date(date))
    },
    // 获取页面数据
    async _get_page_data() {
      const list = this.list
      try {
        uni.showLoading()
        const res = await selectOrderInfoV2({
          id: list[0].kdgjOrderId,
          shopId: list[0].shopId
        })
        console.log(res, 123456)
        uni.hideLoading({ noConflict: true })
        if (res.status) {
          const orderInfo = res.result.orderInfo
          orderInfo.platformId = this.formatOrder(orderInfo.platformId)
          orderInfo.shopName = res.result.shopName
          this.setData(
            {
              billInfo: res.result.billInfo,
              orderInfo,
              goodsInfo: res.result.goodsInfo,
              subList: {
                shopName: res.result.shopName,
                staffName: res.result.staffName,
                printDateTime: res.result.printDateTime
              }
            },
            () => {
              if (this.orderInfo.billCode) {
                wxbarcode.barcode('barcode', this.orderInfo.billCode, this.width, this.height)
              }
            }
          )
        }
      } catch (err) {
        uni.hideLoading({ noConflict: true })
        console.warn('订单详情', err)
      }
    },

    // 更多
    moreEvent() {
      this.$refs.moreOperationsRef.onMore({
        ind: '',
        submit: true,
        eface: !!this.orderInfo.billCode,
        repeat: true,
        list: this.list,
        canShowFaceBtn: false
      })
    },

    // 查看物流
    expressEvent(e) {
      var billCode = this.list[0] && this.list[0].billCode // 运单号为空不可跳

      if (billCode) {
        uni.navigateTo({
          url: `/pagesPackage/orderWay/index?billCode=${billCode}&expressNo=${this.list[0].expressNo || ''}&phone=${this
            .list[0].sendMobile || this.list[0].recMobile}`
        })
      } // wx.navigateTo({
      //   url: '../common/tracks/track?info=' + JSON.stringify(this.list[0]),
      // })
    },

    // 提交给快递员
    submitEvent() {
      this.$refs.moreOperationsRef.onSubmitToExpressor()
    },
    // 原单重打
    rePrinterEvent(e) {
      console.log(e)
      if (e.isCourier) {
        this.btnList = [
          {
            name: '确认',
            event: 'courier',
            active: true
          }
        ]
      } else if (e.isGetMail) {
        this.btnList = [
          {
            name: '立即取号',
            event: 'print',
            active: true
          }
        ]
      } else {
        this.btnList = [
          {
            name: '立即打印',
            event: 'print',
            active: true
          }
        ]
      }
      this.printData = e.data
      this.isGetMail = e.isGetMail || false
      this.isBatchPrint = e.isBatchPrint || false
      this.isRepeat = e.isRepeat || false
      this.printPopVisible = true
    },
    // 原单重打
    detailRepeatEvent(e) {
      // this.$refs.printDetail.handleSureReprint(e)
    },
    // 弹出电子面单账户
    openEfaceEvent() {
      console.log(e)
      if (e.isCourier) {
        this.btnList = [
          {
            name: '确认',
            event: 'courier',
            active: true
          }
        ]
      } else if (e.isGetMail) {
        this.btnList = [
          {
            name: '立即取号',
            event: 'print',
            active: true
          }
        ]
      } else {
        this.btnList = [
          {
            name: '立即打印',
            event: 'print',
            active: true
          }
        ]
      }
      this.printData = e.data
      this.isGetMail = e.isGetMail || false
      this.isBatchPrint = e.isBatchPrint || false
      this.isRepeat = e.isRepeat || false
      this.printPopVisible = true
    },

    // 订单来源
    formatOrder(e) {
      let orderFrom = ''

      if (!e) {
        return ''
      }

      this.orderFromOptions.forEach(item => {
        if (item.value === e) {
          orderFrom = `${item.label}订单`
        }
      })
      return orderFrom
    },

    // 弹出打印机列表
    printerEvent(e) {
      this.$refs.moreOperationsRef.onGetFaceList({
        print_select_eface: true
      })
    },

    // 再寄一单
    onResend() {
      const info = this.list[0] // 获取订单的唯一标识符和订单所在的店铺的唯一标识符

      const param = {
        id: info.kdgjOrderId,
        shopId: info.shopId
      } // 进入“寄快递”页面，并把订单信息传参

      uni.navigateTo({
        url: `/pagesPackage/newOrder/newOrder?info=${JSON.stringify(param)}`
      })
    },

    copyValue(value) {
      utils.copyValue(value)
      console.log('占位：函数 copyValue 未声明')
    }
  }
}
</script>
<style>
.container {
  width: 100%;
  background-color: #fff;
}

.top {
  text-align: center;
  padding-top: 30rpx;
}

.num,
.num1 {
  color: #333;
  font-weight: bold;
  line-height: 70rpx;
  border-bottom: 1px solid #e6e6e6;
}

.num {
  font-size: 32rpx;
}

.top_item1,
.top_item,
.num1 {
  font-size: 28rpx;
}

.top_item1,
.top_item {
  display: inline-block;
  width: 50%;
  line-height: 70rpx;
  vertical-align: top;
  box-sizing: border-box;
}

.top_item1 {
  border-left: 1px solid #e6e6e6;
}

.barcode {
  width: 424rpx;
  height: 70rpx;
  margin: 0 auto;
}
</style>
