<template>
  <view class="container">
    <block v-if="list.billCode">
      <view class="panel">
        <canvas class="barcode" canvas-id="barcode"></canvas>
        <view
          style="display: flex; align-items: center"
          :data-value="list.billCode"
          @tap.stop.prevent="copyValue(list.billCode)"
        >
          <view class="blod font32">{{ list.billCode ? list.billCode : '' }}</view>
          <view class="copy-img"></view>
          <text style="font-size: 22rpx; color: #999">复制</text>
        </view>
      </view>

      <view class="panel">
        <view class="blod font28">{{ list.bigpen === null ? '密文数据不影响打印' : list.bigpen }}</view>
      </view>

      <view class="flex-row">
        <view class="panel font28" style="flex: 45%; border-right: 2rpx solid #f5f5f5; border-bottom: none">{{
          list.bagPackage ? list.bagPackage : ''
        }}</view>
        <view class="panel font28" style="flex: 55%; border-bottom: none">{{
          list.modifyDate ? timeFormat(list.modifyDate) : ''
        }}</view>
      </view>
    </block>

    <view class="flex-row">
      <view class="panel" style="border-bottom: none"><view class="send-logo">寄</view></view>
      <view class="panel flex-align-start" style="border-bottom: none">
        <view class="eyes">
          <view class="blod font28 mb10"
            >{{ list.sendMan ? list.sendMan : '' }}
            {{ list.sendMobile ? list.sendMobile : list.sendPhone ? list.sendPhone : '' }}</view
          >
        </view>
        <view class="mb10"
          >{{ list.sendProvince ? list.sendProvince : '' }} - {{ list.sendCity ? list.sendCity : '' }} -
          {{ list.sendCounty ? list.sendCounty : '' }}</view
        >
        <view class="eyes">
          <view>{{ list.sendAddress ? list.sendAddress : '' }}</view>
        </view>
      </view>
    </view>

    <view class="flex-row">
      <view class="panel" style="border-bottom: none"><view class="rec-logo">收</view></view>
      <view class="panel flex-align-start" style="border-bottom: none">
        <view class="eyes mb10">
          <view class="blod font28"
            >{{ list.recMan ? list.recMan : '' }}
            {{ list.recMobile ? list.recMobile : list.recPhone ? list.recPhone : '' }}</view
          >
          <view v-if="['Jd', 'Pdd', 'LuBan', 'TaoBao', 'YouZan', 'KuaiShou'].includes(list.platformId)">
            <image
              v-if="!decrypt.rec"
              src="https://fscdn.zto.com/fs41/M0B/80/EE/CgRReWTr-P6ABNZWAAADd40NvFE425.png"
              class="eyes-image"
              @tap="showInfo('rec')"
            ></image>
            <image
              v-else
              src="https://fscdn.zto.com/fs41/M00/80/EE/CgRReWTr-P6AHsxAAAADKxTWy0M717.png"
              class="eyes-image"
              @tap="hiddenInfo('rec')"
            ></image>
          </view>
        </view>
        <view class="mb10"
          >{{ list.recProvince ? list.recProvince : '' }} - {{ list.recCity ? list.recCity : '' }} -
          {{ list.recCounty ? list.recCounty : '' }}</view
        >
        <view class="eyes">
          <view>{{ list.recAddress ? list.recAddress : '' }}</view>
          <view v-if="['Jd', 'Pdd', 'LuBan', 'TaoBao', 'YouZan', 'KuaiShou'].includes(list.platformId)">
            <image
              v-if="!decrypt.recAddress"
              src="https://fscdn.zto.com/fs41/M0B/80/EE/CgRReWTr-P6ABNZWAAADd40NvFE425.png"
              class="eyes-image"
              @tap="showInfo('recAddress')"
            ></image>
            <image
              v-else
              src="https://fscdn.zto.com/fs41/M00/80/EE/CgRReWTr-P6AHsxAAAADKxTWy0M717.png"
              class="eyes-image"
              @tap="hiddenInfo('recAddress')"
            ></image>
          </view>
        </view>
      </view>
    </view>

    <view class="panel flex-align-start padding-arround">
      <block v-for="(item, index) in goods" :key="index">
        <view class="mb10" style="display: flex;align-items: flex-start;width: 100%;">
          <view style="width: 50%;display: flex;align-items: center;">
            <view class="text-gray" style="width: 140rpx;">内容品名：</view>
            <view space="ensp" style="flex: 1;word-break: break-all;">{{ item.title ? item.title : '' }}</view>
          </view>
          <view style="width: 50%;display: flex;align-items: center;">
            <view class="text-gray" style="width: 80rpx;">SKU：</view>
            <view style="flex: 1;word-break: break-all;">{{
              item.skuPropertiesName ? item.skuPropertiesName : ''
            }}</view>
          </view>
        </view>
        <view class="mb10">
          <text class="text-gray">数量：</text>
          <text>{{ item.num ? item.num : '' }}</text>
        </view>
      </block>
      <view class="mb10">
        <text class="text-gray">重量：</text>
        {{ list.weight ? list.weight / 1000 + 'kg' : '' }}
      </view>
      <view class="mb10">
        <text class="text-gray">卖家备注：</text>
        {{ list.sellerMessage ? list.sellerMessage : '' }}
      </view>
      <!--            <view v-if="list.collectionMoney" class="mb10">
                <text class="text-gray">代收金额：</text>
                {{ list.collectionMoney ? list.collectionMoney + '元' : '' }}
            </view> -->
      <view class="mb10">
        <text class="text-gray">买家备注：</text>
        {{ list.buyerMessage ? list.buyerMessage : '' }}
      </view>
      <view>
        <text class="text-gray">物流服务：</text>
        <text v-if="billInfo && billInfo.billCode" class="addr">
          <text v-for="item in billInfo.billIncrementDtoList" :key="item.increType" style="padding-right: 20rpx;">{{
            getIncrement2(item)
          }}</text>
        </text>
      </view>
    </view>

    <view class="panel flex-align-start padding-arround">
      <view class="mb10" @tap="copyValue(list.tid)">
        <text class="text-gray">订单号：</text>
        <text>{{ list.tid ? list.tid : '' }}</text>
        <view class="copy-img"></view>
      </view>
      <view v-if="list.expressName" class="mb10">
        <text class="text-gray">物流公司：</text>
        <text>{{ list.expressName ? list.expressName : '' }}</text>
      </view>
      <view v-if="list.staffName" class="mb10">
        <text class="text-gray">协议快递员：</text>
        <text>{{ list.staffName ? list.staffName : '' }}</text>
      </view>
      <view class="mb10">
        <text class="text-gray">下单时间：</text>
        <text>{{ list.orderdate ? timeFormat(list.orderdate) : '' }}</text>
      </view>
      <view class="mb10">
        <text class="text-gray">打印时间：</text>
        <text>{{ list.printdate ? timeFormat(list.printdate) : '' }}</text>
      </view>
    </view>

    <view class="panel flex-align-start padding-arround">
      <view class="mb10">
        <text class="text-gray">店铺名称：</text>
        <text>{{ list.shopName ? list.shopName : '' }}</text>
      </view>
      <view class="mb10">
        <text class="text-gray">订单状态：</text>
        <text v-if="list.orderStatus == 1">待付款</text>
        <text v-if="list.orderStatus == 2">已付款</text>
        <text v-if="list.orderStatus == 3">已发货</text>
        <text v-if="list.orderStatus == 4">已收货</text>
        <text v-if="list.orderStatus == 5">订单完成</text>
        <text v-if="list.orderStatus == 6">订单关闭</text>
        <text v-if="list.orderStatus == 99">其他</text>
      </view>
      <view class="mb10">
        <text class="text-gray">订单来源：</text>
        <text v-if="list.orderChannel == 3">微商订单</text>
        <text v-else>{{ formatOrder(list.platformId) }}</text>
      </view>
      <!--            <view class="mb10" v-if="list.ordertype == 1">
                <text class="text-gray">代收货款：</text>
                <text v-if="list.collectionMoney > 0">{{ list.collectionMoney ? list.collectionMoney : '' }}元</text>
            </view> -->
    </view>
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
import { BleUtil } from '@/service/blePrinter'
import {
  printOrders,
  selectExceptionBillInfo,
  getJdOrderData,
  pddReceiverAddress,
  pddReceiverName
} from '@/utils/service'
import {
  getJdSignForMiniApp,
  selectOrderByMasterIdForMiniApp,
  signPddMethodMini,
  decryptByOldIdMini,
  selectOrderInfoV2
} from '@/api/print/print'
import wxbarcode from '@/components/barcode/index'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

const utils = require('@/utils/util')

const app = getApp()
export default {
  components: { PrivacyPop },
  data() {
    return {
      reel: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/eeb6da65302544329317838a29b2fadb.png',
      foot: 'https://fscdn.zto.com/fs41/M02/14/A4/CgRRbWTtQpaAc3JhAAALWxojkmo628.jpg',
      edit: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/036510c77e154f4498ba0533318e77ad.png',
      isPrint: false,
      isStay: false,
      isProblem: false,
      decryptList: {},
      noDecryptList: {},
      list: {
        paydate: '',
        shopName: '',
        billCode: '',
        bigpen: false,
        bagPackage: false,
        modifyDate: false,
        sendMan: false,
        sendMobile: false,
        sendPhone: false,
        sendProvince: false,
        sendCity: false,
        sendCounty: false,
        sendAddress: false,
        recMan: false,
        recMobile: false,
        recPhone: false,
        recProvince: false,
        recCity: false,
        recCounty: false,
        recAddress: false,
        collectionMoney: '',
        tid: false,
        expressName: '',
        staffName: '',
        orderdate: false,
        printdate: false,
        orderStatus: 0,
        orderChannel: 0,
        ordersource: 0,
        ordertype: 0
      },
      info: null,
      goods: [],
      // 商品信息
      width: 424,
      height: 70,
      incrementList: {
        1: '代收',
        3: '到付',
        6: '保价'
      },
      incrementList2: {
        0: '中通标快',
        1: '优鲜送',
        2: '星联',
        3: '当日达',
        4: '星联同城',
        5: '星联文件',
        7: '冷链尊享',
        8: '冷链优鲜送',
        9: 'VIP尊享',
        10: '中通好快',
        11: '中通飞快',
        12: '代收',
        13: '到付',
        14: '保价',
        15: '签单返还',
        26: '密钥签收'
      },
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
          value: 'LuBan',
          label: '抖音'
        },
        {
          value: 'OpenKDGJ',
          label: '自主对接'
        }
      ],
      billInfo: {},
      decrypt: {
        rec: false,
        recAddress: false,
        send: false,
        sendAddress: false
      }
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */ async onLoad(options) {
    // 待发货订单详情
    if (options.isOrder) {
      uni.setNavigationBarTitle({
        title: '订单详情'
      })
      var info = JSON.parse(options.info)
      this.setData({
        info,
        isProblem: false,
        isStay: options.isOrder !== 'true'
      })
    } // 问题件订单详情

    if (options.problemList) {
      uni.setNavigationBarTitle({
        title: '问题件详情'
      })
      var info = JSON.parse(options.problemList)
      this.setData({
        isProblem: true
      })
      const param = {
        shopvalue: info.shopId,
        billCode: info.billCode,
        expressNo: info.expressNo
      }
      this.problemDetail(param)
    }

    if (this.info) {
      const param = {
        shopId: this.info.shopId,
        id: this.info.id
      }
      await this.orderDetail(param)
    }
  },
  /**
   * 生命周期函数--监听页面显示
   */
  async onShow() {
    // 判断是否重新选择了寄件人地址
    if (app.globalData.detailInfo) {
      this.setData({
        list: app.globalData.detailInfo
      })
    }
  },
  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {
    if (this.isStay && this.list.ordersource === 0) {
      app.globalData.detailInfo = this.list
    }
  },
  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {
    app.globalData.detailInfo = ''
  },
  methods: {
    timeFormat(date) {
      return utils.formatTime(new Date(date))
    },
    async showOther(type) {
      if (JSON.stringify(this.noDecryptList) !== '{}') {
        if (type === 'rec') {
          this.list.recMan = this.noDecryptList.recMan
          this.list.recMobile = this.noDecryptList.recMobile
          this.list.recPhone = this.noDecryptList.recPhone
        } else {
          this.list[type] = this.noDecryptList[type]
        }
        this.decrypt[type] = true
      } else {
        uni.showLoading({
          title: '加载中...',
          mask: true
        })
        const res = await decryptByOldIdMini({
          shopId: this.list.shopId,
          orderId: this.list.id,
          platformId: this.list.platformId
        })
        uni.hideLoading()
        if (!res.status) {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true,
            duration: 1000
          })
          return
        }
        this.noDecryptList.recMan = res.result.name
        this.noDecryptList.recMobile = res.result.mobile
        this.noDecryptList.recPhone = res.result.phone
        this.noDecryptList.recAddress = res.result.address
        if (type === 'rec') {
          this.list.recMan = this.noDecryptList.recMan
          this.list.recMobile = this.noDecryptList.recMobile
          this.list.recPhone = this.noDecryptList.recPhone
        } else {
          this.list[type] = this.noDecryptList[type]
        }
        this.decrypt[type] = true
      }
    },
    async showJd(type) {
      if (JSON.stringify(this.noDecryptList) !== '{}') {
        if (type === 'rec') {
          this.list.recMan = this.noDecryptList.recMan
          this.list.recMobile = this.noDecryptList.recMobile
          this.list.recPhone = this.noDecryptList.recPhone
        } else {
          this.list[type] = this.noDecryptList[type]
        }
        this.decrypt[type] = true
      } else {
        uni.showLoading({
          title: '加载中...',
          mask: true
        })
        const zbodyContent = {
          orderId: this.info.id,
          shopId: this.list.shopId
        }
        if (this.info.id.indexOf('MG')) {
          const childTidsInfo = await selectOrderByMasterIdForMiniApp({
            masterId: this.info.id,
            platformId: 'Jd'
          })
          if (!childTidsInfo.status) {
            uni.hideLoading()
            uni.showToast({
              title: childTidsInfo.message,
              icon: 'none',
              mask: true,
              duration: 1000
            })
            return
          }
          if (childTidsInfo.result.length) {
            zbodyContent.orderId = childTidsInfo.result[0]
          }
        }

        const zBody = [zbodyContent]
        const getJdSignRes = await getJdSignForMiniApp({
          method: '/order/getSensitiveData',
          zBody: JSON.stringify(zBody)
        })

        if (!getJdSignRes.status) {
          uni.hideLoading()
          uni.showToast({
            title: getJdSignRes.message,
            icon: 'none',
            mask: true,
            duration: 1000
          })
          return
        }
        if (!(getJdSignRes.result && getJdSignRes.result.url)) {
          uni.hideLoading()
          uni.showToast({
            title: '解密失败，请稍后重试',
            icon: 'none',
            mask: true,
            duration: 1000
          })
          return
        }
        const dataRes = await getJdOrderData({
          url: getJdSignRes.result.url,
          date: getJdSignRes.result.date,
          nonce: getJdSignRes.result.nonce,
          Authorization: getJdSignRes.result.authorization,
          zBody: JSON.stringify(zBody)
        })
        uni.hideLoading()
        if (!dataRes.status) {
          uni.showToast({
            title: '解密失败，请稍后重试',
            icon: 'none',
            mask: true,
            duration: 1000
          })
          return
        }
        this.noDecryptList.recMan = dataRes.result[0].recMan
        this.noDecryptList.recMobile = dataRes.result[0].recMobile
        this.noDecryptList.recPhone = dataRes.result[0].recPhone
        this.noDecryptList.recAddress = dataRes.result[0].recAddress
        if (type === 'rec') {
          this.list.recMan = this.noDecryptList.recMan
          this.list.recMobile = this.noDecryptList.recMobile
          this.list.recPhone = this.noDecryptList.recPhone
        } else {
          this.list[type] = this.noDecryptList[type]
        }
        this.decrypt[type] = true
      }
    },
    async showPdd(type) {
      if (type === 'rec') {
        if (this.noDecryptList.recMan) {
          this.list.recMan = this.noDecryptList.recMan
          this.list.recMobile = this.noDecryptList.recMobile
          this.list.recPhone = this.noDecryptList.recPhone
          this.decrypt[type] = true
        } else {
          let tid = this.list.tid
          if (
            this.list.enabled === 3 &&
            (this.list.orderStatus !== 7 || this.list.orderStatus !== 6 || this.list.orderStatus !== 1)
          ) {
            tid = this.list.childTid
          }
          const pddSign = await signPddMethodMini({
            zBody: this.list.shopId ? this.list.shopId.slice(4) : `${tid}`
          })
          let request_id = ''
          if (pddSign.status) {
            request_id = pddSign.result
          }
          const res = await pddReceiverName({
            order_sn: tid,
            request_id,
            page_table_id: this.list.shopId ? this.list.shopId.slice(4) : ''
          })
          if (res.error_msg) {
            uni.showToast({
              title: res.error_msg,
              icon: 'none',
              mask: true,
              duration: 1000
            })
            return
          }
          this.noDecryptList.recMan = res.order_info.receiver_name
          // const phoneRes = await pddReceiverPhone({
          // 	order_sn: tid,
          // 	request_id,
          // 	page_table_id: this.list.shopId.slice(4)
          // });
          this.noDecryptList.recMobile = res.order_info.receiver_phone
          this.noDecryptList.recAddress = res.order_info.address
          this.list.recMan = this.noDecryptList.recMan
          this.list.recMobile = this.noDecryptList.recMobile
          this.decrypt[type] = true
        }
      } else if (this.noDecryptList.recAddress) {
        this.list.recAddress = this.noDecryptList.recAddress
        this.decrypt[type] = true
      } else {
        let tid = this.list.tid
        let request_id = ''
        if (
          this.list.enabled === 3 &&
          (this.list.orderStatus !== 7 || this.list.orderStatus !== 6 || this.list.orderStatus !== 1)
        ) {
          tid = this.list.childTid
        }
        const pddSign = await signPddMethodMini({
          zBody: this.list.shopId ? this.list.shopId.slice(4) : `${tid}`
        })
        if (pddSign.status) {
          request_id = pddSign.result
        }
        const res = await pddReceiverAddress({
          order_sn: tid,
          request_id,
          page_table_id: this.list.shopId ? this.list.shopId.slice(4) : ''
        })
        if (res.error_msg) {
          uni.showToast({
            title: res.error_msg,
            icon: 'none',
            mask: true,
            duration: 1000
          })
          return
        }
        this.noDecryptList.recMan = res.order_info.receiver_name
        this.noDecryptList.recMobile = res.order_info.receiver_phone
        this.noDecryptList.recAddress = res.order_info.address
        this.list.recAddress = this.noDecryptList.recAddress
        this.decrypt[type] = true
      }
    },
    showInfo(type) {
      if (this.list.platformId === 'Pdd') {
        this.showPdd(type)
      } else if (this.list.platformId === 'Jd') {
        this.showJd(type)
      } else {
        this.showOther(type)
      }
    },
    hiddenInfo(type) {
      if (type === 'rec') {
        this.list.recMan = this.decryptList.recMan
        this.list.recMobile = this.decryptList.recMobile
        this.list.recPhone = this.decryptList.recPhone
      } else {
        this.list[type] = this.decryptList[type]
      }
      this.decrypt[type] = false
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
    getIncrement(item) {
      if (item.increType === 1 || item.increType === 3 || item.increType === 6) {
        return `${this.incrementList[item.increType]}(金额：${item.money}）`
      }
      return this.incrementList[item.increType]
    },
    getIncrement2(item) {
      if (item.increType === 12 || item.increType === 13 || item.increType === 14) {
        return `${this.incrementList2[item.increType]}(金额：${item.increValue}）`
      }
      return this.incrementList2[item.increType]
    },
    // 调用问题件详情接口
    async problemDetail(param) {
      const res = await selectExceptionBillInfo(param)

      if (res.status) {
        this.setData({
          list: res.result.waybillInfo,
          decryptList: res.result.waybillInfo
        })
      }
    },

    /**
     * 获取订单详情数据接口
     */
    async orderDetail(param) {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })

      try {
        const res = await selectOrderInfoV2(param)

        if (res.status) {
          uni.hideLoading()
          const goods = res.result.goodsInfo
          const order = res.result.orderInfo
          const DATE = !order.paydate ? order.orderdate : order.paydate
          const time = utils.formatTime(new Date(DATE))
          this.setData(
            {
              decryptList: { ...order },
              billInfo: res.result.billInfo || {},
              list: order,
              goods,
              'list.paydate': time,
              'list.shopName': res.result.shopName
            },
            () => {
              if (this.list.billCode) {
                wxbarcode.barcode('barcode', this.list.billCode, this.width, this.height)
              }
            }
          )
          return
        }

        uni.hideLoading()
        let message = res.message

        if (message === '越权操作') {
          message = '您没查看权限哦'
        }

        utils.showToast(
          message,
          'https://fscdn.zto.com/cloudm/dfs1407360564386406401/5f49cc4e199d4b9aa305731f49e7624e.png'
        )
      } catch (e) {
        console.warn('获取订单详情：', e)
      }
    },

    copyValue(value) {
      utils.copyValue(value)
      console.log('占位：函数 copyValue 未声明')
    }
  }
}
</script>
<style scoped lang="scss">
.eyes {
  display: flex;
  align-items: center;
  padding-right: 20rpx;
  .eyes-image {
    width: 30rpx;
    height: 30rpx;
    margin-left: 20rpx;
    display: block;
  }
}
.container {
  font-size: 26rpx;
  color: #333;
}

.barcode {
  width: 424rpx;
  height: 70rpx;
  margin-bottom: 16rpx;
}

.blod {
  font-weight: bold;
}

.font32 {
  font-size: 32rpx;
}

.font28 {
  font-size: 28rpx;
}

.panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 30rpx 0 28rpx 0;
  background-color: #fff;
  flex-wrap: wrap;
  word-break: break-all;
  border-bottom: 2rpx solid #f5f5f5;
}

.flex-row {
  display: flex;
  align-items: center;
  background-color: #fff;
  border-bottom: 2rpx solid #f5f5f5;
}

.flex-align-start {
  align-items: flex-start;
}

.padding-arround {
  padding-left: 96rpx;
  padding-right: 56rpx;
}

.send-logo {
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #0659ee;
  color: #fff;
  font-size: 22rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 30rpx;
}

.rec-logo {
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #ff8a00;
  margin: 0 30rpx;
  color: #fff;
  font-size: 22rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.text-gray {
  color: #666;
}

.mb10 {
  margin-bottom: 16rpx;
}
</style>
