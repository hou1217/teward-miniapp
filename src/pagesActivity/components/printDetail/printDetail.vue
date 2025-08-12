<template>
  <view v-if="JSON.stringify(orderInfo) !== '{}'" class="container">
    <view
      v-if="!(print && (lists[0].plateFormId === 'TaoBao' || lists[0].plateFormId === 'Vdian'))"
      class="content_box"
    >
      <image class="img" src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send.png"></image>
      <view class="content">
        <text class="name">{{ orderInfo.sendMan }}</text>
        <text class="mobile">{{ orderInfo.sendMobile ? orderInfo.sendMobile : orderInfo.sendPhone }}</text>
        <view v-if="orderInfo.sendProvince" class="area">
          {{ orderInfo.sendProvince }}-{{ orderInfo.sendCity }}-{{ orderInfo.sendCounty }}
        </view>
        <view class="addr">{{ orderInfo.sendAddress }}</view>
      </view>
    </view>
    <view class="content_box">
      <image
        class="img"
        src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/710feeb0539e4838b73b08b519f2748e.png"
      ></image>
      <view class="content">
        <text class="name">{{ orderInfo.recMan }}</text>
        <text class="mobile">{{ orderInfo.recMobile ? orderInfo.recMobile : orderInfo.recPhone }}</text>
        <!-- 				<view v-if="['TaoBao'].includes(orderInfo.platformId)">
					<image v-if="!decrypt.rec" src="/static/images/icon_bi@2x.png" class="eyes-image"
						@tap="showInfo('rec')"></image>
					<image v-else src="/static/images/icon_kai@2x.png" class="eyes-image" @tap="hiddenInfo('rec')">
					</image>
				</view> -->
        <view v-if="orderInfo.recProvince" class="area">
          {{ orderInfo.recProvince }}-{{ orderInfo.recCity }}-{{ orderInfo.recCounty }}
        </view>
        <view class="addr">{{ orderInfo.recAddress }}</view>
      </view>
    </view>
    <view class="content_box1">
      <view v-for="(item, index) in goodsInfo" :key="index">
        <view class="item">
          <text class="_label">内容品名：</text>
          <text class="item_addr">{{ item.title }}</text>
        </view>

        <view class="item">
          <text class="label">SKU：</text>
          <text class="addr">{{ item.skuPropertiesName || '' }}</text>
        </view>

        <view class="item">
          <text class="_label">数量：</text>
          <text class="item_addr">{{ item.num }}</text>
        </view>

        <!-- <view class='item'>
        <text class='_label'>数量：</text><text class='item_addr'>{{item.num}}</text>
      </view> -->
      </view>

      <view>
        <text class="label">重量：</text>
        <text class="addr">{{ orderInfo.weight ? orderInfo.weight / 1000 + 'kg' : '' }}</text>
      </view>
      <!--            <view v-if="orderInfo.collectionMoney">
                <text class="label">代收金额：</text>
                <text class="addr">{{ orderInfo.collectionMoney ? orderInfo.collectionMoney + '元' : '' }}</text>
            </view> -->
      <view>
        <text class="label">卖家备注：</text>
        <text class="addr">{{ orderInfo.sellerMessage ? orderInfo.sellerMessage : '' }}</text>
      </view>
      <view>
        <text class="label">买家备注：</text>
        <text class="addr">{{ orderInfo.buyerMessage ? orderInfo.buyerMessage : '' }}</text>
      </view>
      <view>
        <text class="label">物流服务：</text>
        <text v-if="billInfo && billInfo.billCode" class="addr">
          <text v-for="item in billInfo.billIncrementDtoList" :key="item.increType" style="padding-right: 20rpx;">{{
            getIncrement2(item)
          }}</text>
        </text>
        <text v-else class="addr">
          <text v-for="item in orderIncrementList" :key="item.increType" style="padding-right: 20rpx;">{{
            getIncrement(item)
          }}</text>
        </text>
      </view>
    </view>
    <view class="content_box1">
      <view>
        <text class="label">订单号：</text>
        <text class="addr" @tap="copyOrderId(orderInfo.tid)"
          >{{ orderInfo.tid ? orderInfo.tid : '' }}<text class="copy-img"></text
        ></text>
      </view>
      <view v-if="orderInfo.expressName">
        <text class="label">物流公司：</text>
        <text class="addr">{{ orderInfo.expressName }}</text>
      </view>
      <view v-if="orderInfo.staffName">
        <text class="label">协议快递员：</text>
        <text class="addr">{{ orderInfo.staffName }}</text>
      </view>
      <view v-if="orderInfo.agentStatus === 2 || orderInfo.agentStatus === 3">
        <text class="label">代理人：</text>
        <text class="addr">{{ orderInfo.proxyName || '-' }}</text>
      </view>
      <view v-if="orderInfo.agentStatus === 2 || orderInfo.agentStatus === 3">
        <text class="label">代理公司：</text>
        <text class="addr">{{ orderInfo.proxyCompany || '-' }}</text>
      </view>
      <view v-if="orderInfo.agentStatus === 1 || orderInfo.agentStatus === 3">
        <text class="label">供货商：</text>
        <text class="addr">{{ orderInfo.supplierName || '-' }}</text>
      </view>
      <view v-if="orderInfo.agentStatus === 1 || orderInfo.agentStatus === 3">
        <text class="label">供货公司：</text>
        <text class="addr">{{ orderInfo.supplierCompany || '-' }}</text>
      </view>
      <view>
        <text class="label">下单时间：</text>
        <text class="addr">{{ orderInfo.orderdate | formatDateChange }}</text>
      </view>

      <!-- 已打印订单详情 -->
      <view v-if="!print">
        <text class="label">打印时间：</text>
        <text class="addr">{{ orderInfo.printdate | formatDateChange }}</text>
        <!--                <view class="print_time">
                    <view class="addr" v-for="(item, index) in subList.printDateTime" :key="index">{{ item }}</view>
                </view> -->
      </view>

      <view>
        <text class="label">店铺名称：</text>
        <text class="addr">{{ subList.shopName || '' }}</text>
      </view>
      <view v-if="!['LocalOffline', 'LocalStore'].includes(orderInfo.platformCode)">
        <text class="label">订单状态：</text>
        <text class="addr">
          {{
            orderInfo.orderStatus === 1
              ? '待付款'
              : orderInfo.orderStatus === 2
              ? '已付款'
              : orderInfo.orderStatus === 3
              ? '已发货'
              : orderInfo.orderStatus === 4
              ? '已收货'
              : orderInfo.orderStatus === 5
              ? '订单完成'
              : orderInfo.orderStatus === 6
              ? '订单关闭'
              : '其他'
          }}
        </text>
      </view>
      <view>
        <text class="label">订单来源：</text>
        <text v-if="orderInfo.orderChannel == 3" class="addr">微商订单</text>
        <text v-else class="addr">{{ orderInfo.platformId }}</text>
      </view>
      <view v-if="orderInfo.assignEmpName">
        <text class="label">取件快递员：</text>
        <text class="addr">{{ orderInfo.assignEmpName }} {{ orderInfo.assignEmpMobile }}</text>
      </view>
    </view>
    <view v-if="buttonShow">
      <view v-if="print" :class="from !== 'myBuys' ? 'bottom' : ''">
        <view>
          <view
            v-if="
              orderInfo.confirmStatus !== 0 &&
                lists[0].plateFormId !== 'TaoBao' &&
                lists[0].platStatus !== '0' &&
                from !== 'myBuys' &&
                orderInfo.agentStatus !== 1 &&
                orderInfo.agentStatus !== 3
            "
            class="more"
            @tap.stop.prevent="onMore"
          >
            <image class="moreImage" src="/static/images/more_point.png"></image>
          </view>
        </view>

        <view v-if="orderInfo.confirmStatus === 0" class="bottomRight">
          <view class="white" @tap.stop.prevent="onDelete">
            取消订单
          </view>
          <view class="primary" @tap.stop.prevent="sureOrder">
            确认下单
          </view>
        </view>
        <view v-else class="bottomRight">
          <view
            v-if="
              lists[0].platformId !== 'TaoBao' &&
                (orderInfo.platformId === '线下订单' || orderInfo.platformId === '门店订单') &&
                lists[0].agentStatus !== 1 &&
                lists[0].agentStatus !== 3 &&
                orderInfo.printStatus !== '3' &&
                from !== 'myBuys' &&
                orderInfo.status != '1' &&
                orderInfo.status !== '0' &&
                orderInfo.agentStatus !== 10
            "
            class="white"
            @tap="editOrder"
          >
            编辑快递
          </view>
          <view
            v-if="
              !(lists[0].platStatus === '0' || lists[0].platStatus === '1') &&
                from !== 'myBuys' &&
                lists[0].agentStatus !== 1 &&
                lists[0].agentStatus !== 3 &&
                orderInfo.downOrderType !== 1 &&
                orderInfo.agentStatus !== 10 &&
                lists[0].plateFormId !== 'TaoBao'
            "
            class="white"
            @tap.stop.prevent="onSubmit"
          >
            提交给快递员
          </view>
          <view
            v-if="lists[0].platStatus === '0' || lists[0].platStatus === '1'"
            class="white"
            @tap.stop.prevent="onDelete"
          >
            删除订单
          </view>
          <!-- <view wx:if="{{lists[0].plateFormID === 'miniapp' && lists[0].platStatus === '0'}}" class='default'>打印</view> -->
          <view
            v-if="
              lists[0].platStatus !== '0' &&
                from !== 'myBuys' &&
                orderInfo.agentStatus !== 1 &&
                orderInfo.agentStatus !== 3 &&
                orderInfo.agentStatus !== 10
            "
            class="primary"
            @tap.stop.prevent="handlePrintOrder"
          >
            打印
          </view>
          <view
            v-if="
              (orderInfo.agentStatus === 1 || orderInfo.agentStatus === 3) &&
                from !== 'myBuys' &&
                lists[0].plateFormId !== 'TaoBao'
            "
            class="white"
            @tap.stop.prevent="cancelProxyOrder"
          >
            撤回订单
          </view>
        </view>
      </view>

      <!-- 已打印订单详情 -->
      <view v-if="!print" class="bottom">
        <view v-if="lists[0].plateFormId !== 'TaoBao'" class="white" @tap.stop.prevent="onResend">再寄一单</view>
        <view class="white" @tap.stop.prevent="handleReprintOrder">原单重打</view>
        <view class="primary" @tap.stop.prevent="onExpress">查看物流</view>
      </view>
    </view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import printOrder from '@/service/print'
import { event } from '@/utils/util'
import { storeOrderDeleteApi } from '@/api/shortVersion'
import { deleteOrderAndRecycleBillCodeApi } from '@/api/print/print'
import { getPriceApi } from '@/utils/service'

const utils = require('@/utils/util')
// const app = getApp();
export default {
  filters: {
    formatDateChange(date) {
      if (!date) {
        return ''
      }
      const time = dayjs(date).format('YYYY-MM-DD HH:mm:ss')
      return time
    }
  },
  mixins: [printOrder],
  props: {
    orderIncrementList: {
      type: Array,
      default: () => []
    },
    print: {
      type: Boolean,
      default: true
    },
    list: {
      type: Array,
      default: () => []
    },
    billInfo: {
      type: Object,
      default: () => ({})
    },
    orderInfo: {
      type: Object,
      default: () => ({})
    },
    goodsInfo: {
      type: Array,
      default: () => []
    },
    subList: {
      type: Object,
      default() {
        return {}
      }
    },
    from: {
      type: String,
      default: ''
    },
    buttonShow: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      decrypt: {
        rec: false,
        recAddress: false,
        send: false,
        sendAddress: false
      },
      decryptList: {},
      noDecryptList: {},
      lists: [],
      repeat: false,
      printAll: 1,
      checked: [true],
      orderList: false,
      options: {
        number: true,
        prefix: true,
        color: 'black',
        debug: false,

        onValid() {},

        onInvalid() {},

        onSuccess() {},

        onError() {}
      },
      incrementList: {
        1: '代收货款',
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
        12: '代收货款',
        13: '到付',
        14: '保价',
        15: '签单返还',
        26: '密钥签收'
      },
      efaceList: [],
      selectEface: '',
      privateList: [],
      daishouMoney: '',
      baojiaMoney: '',
      daofuMoney: '',
      localIp: ''
    }
  },
  watch: {
    print: {
      handler(newValue, oldValue) {
        this.setData({
          repeat: !newValue
        })
      },

      immediate: true
    },

    list: {
      handler(newValue, oldValue) {
        this.setData({
          lists: newValue || [{}]
        })
      },

      immediate: true,
      deep: true
    }
  },
  mounted: () => {},

  methods: {
    async sureOrder() {
      console.log('sureOrder====>', this.orderInfo)
      const res = await this.checkMoney()
      console.log('checkMoney===>', res)
      if (!res) return
      this.$emit('sureOrder', {
        ...this.orderInfo,
        kdgjOrderId: this.orderInfo.id,
        sender: {
          sendAddress: this.orderInfo.sendAddress,
          sendCity: this.orderInfo.sendCity,
          sendCounty: this.orderInfo.sendCounty,
          sendMan: this.orderInfo.sendMan,
          sendMobile: this.orderInfo.sendPhone || this.orderInfo.sendMobile,
          sendProvince: this.orderInfo.sendProvince
        }
      })
    },
    // 取消订单
    onDelete() {
      const that = this
      const ids = [this.orderInfo.id]
      uni.showModal({
        title: '提示',
        content: '是否确认删除该订单?',
        async success(res) {
          if (res.confirm) {
            try {
              const res = await deleteOrderAndRecycleBillCodeApi({
                kdgjOrderIdList: ids,
                platformId: 'LocalStore'
              })

              if (res.status) {
                uni.showToast({
                  title: '删除成功'
                })
                event.trigger('REFRESH-PRINTING')
                setTimeout(() => {
                  uni.navigateBack({
                    delta: 1
                  })
                }, 300)
                return
              }

              uni.showToast({
                title: res.message,
                icon: 'none',
                mask: true
              })
            } catch (e) {
              console.warn('删除异常：', e)
            }
          }
        }
      })
    },
    copyOrderId(value) {
      utils.copyValue(value)
    },
    getIncrement(item) {
      if (item.increType === 1 || item.increType === 3 || item.increType === 6) {
        return `${this.incrementList[item.increType]}(金额：${item.money}）`
      }
      return this.incrementList[item.increType]
    },
    getIncrement2(item) {
      if (item.increValue) {
        return `${item.increName}(${item.increType === 15 ? '运单号：' : '金额：'}${item.increValue}）`
      }
      return item.increName
    },
    // 更多操作
    onMore(e) {
      console.log(this.from)
      this.$emit('more', {
        detail: {
          canShowFaceBtn: false
        }
      })
    },
    editOrder() {
      this.$emit('edit')
    },
    async checkMoney() {
      if (this.orderInfo.downOrderType === 1) {
        const des = await getPriceApi({
          receiveProvince: this.orderInfo.recProvince,
          receiveCity: this.orderInfo.recCity,
          receiveDistrict: this.orderInfo.recCounty,
          sendProvince: this.orderInfo.sendProvince,
          sendCity: this.orderInfo.sendCity,
          sendDistrict: this.orderInfo.sendCounty,
          platformId: 'LocalStore',
          pickupType: this.orderInfo.pickupTimeType === 1 ? 1 : 2
        })
        if (des && des.status && des.result) {
          const totalFeeCur = des.result.totalFee || 0
          const freightBalance = des.result.freightBalance || 0
          if (totalFeeCur > freightBalance) {
            uni.showModal({
              title: '“优惠寄运费”余额不足',
              content: `钱包“优惠寄运费”余额充足才可打单发货\r\n当前余额￥${freightBalance}`,
              cancelText: '取消',
              confirmText: '去充值',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success: res => {
                if (res.confirm) {
                  uni.navigateTo({
                    url: '/pagesActivity/freightRecharge/index'
                  })
                } else if (res.cancel) {
                }
              }
            })
            return false
          }
        } else {
          // uni.showToast({
          //   title: '获取价格信息失败',
          //   icon: 'none',
          //   mask: true
          // })
          // return
          throw new Error('获取价格信息失败')
        }
        return true
      }
    },
    async handlePrintOrder() {
      if (this.orderInfo.downOrderType === 1) {
        const res = await this.checkMoney()
        console.log('checkMoney===>', res)
        if (!res) return
      }
      this.$emit('openEface', {
        data: this.lists,
        isGetMail: false,
        isRepeat: false,
        isBatchPrint: false
      })
    },
    handleReprintOrder() {
      this.$emit('rePrinter', {
        data: this.lists,
        isGetMail: false,
        isRepeat: true,
        isBatchPrint: false
      })
    },
    // 查看物流
    onExpress() {
      this.$emit('express')
    },
    // 提交给快递员
    onSubmit() {
      if (this.orderInfo.downOrderType === 1) {
        uni.showToast({
          title: '"中通优惠寄"订单，暂不支持此功能。',
          icon: 'none',
          mask: true
        })
        return
      }
      this.$emit('openEface', {
        data: this.lists,
        isGetMail: false,
        isRepeat: false,
        isBatchPrint: false,
        isCourier: true
      })
    },
    // 再寄一单
    onResend() {
      this.$emit('resend')
    },
    // 撤回订单
    cancelProxyOrder() {
      this.$emit('cancelProxyOrder')
    }
  }
}
</script>
<style>
.container {
  width: 100%;
  background-color: #fff;
  padding-bottom: 110rpx;
}

.top {
  text-align: center;
  padding-top: 30rpx;
}

.code {
  width: 424rpx;
  height: 70rpx;
  margin: 0 auto;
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

.top_item {
  border-right: 1px solid #e6e6e6;
}

.content_box1,
.content_box {
  width: 100%;
  padding: 10rpx 30rpx 20rpx 30rpx;
  border-top: 1px solid #e6e6e6;
  box-sizing: border-box;
}

.content_box1 {
  padding-left: 100rpx;
}

.img,
.content {
  display: inline-block;
  vertical-align: middle;
}

.content {
  width: calc(100% - 66rpx);
}

.img {
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  margin-right: 30rpx;
}

.name,
.mobile {
  font-size: 28rpx;
  color: #333;
}

.name {
  display: inline-block;
  font-weight: bold;
  margin-right: 10rpx;
}

.print_time {
  display: inline-block;
  vertical-align: top;
  padding-top: 12rpx;
}

._label,
.label,
.area,
.addr,
.item_addr {
  font-size: 26rpx;
}

._label,
.item_addr {
  display: inline-block;
  vertical-align: top;
}

.addr {
  width: 100%;
  word-break: break-all;
}

.item_addr {
  width: 50%;
  word-break: break-all;
}

._label,
.label {
  color: #666;
}

.area {
  margin: 6rpx 0;
}

.item {
  display: inline-block;
  width: 48%;
  vertical-align: top;
}

.bottom {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  line-height: 90rpx;
  background-color: #fff;
  padding-right: 30rpx;
  box-sizing: border-box;
  border-top: 1px solid #e6e6e6;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10rpx 30rpx 30rpx 30rpx;
  font-size: 28rpx;
}

.bottomRight {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.white {
  color: #0f92f4;
  background-color: #fff;
  margin-right: 20rpx;
}

.primary {
  color: #fff;
  background-color: #0659ee;
}

.white,
.primary {
  display: inline-block;
  vertical-align: middle;
  font-size: 26rpx;
  line-height: 60rpx;
  height: 60rpx;
  min-width: 200rpx;
  text-align: center;
  padding: 0 20rpx;
  border-radius: 8rpx;
  border: 1px solid #0f92f4;
  box-sizing: border-box;
}

.more {
  margin-right: 20rpx;
  display: inline-block;
}

.more .moreImage {
  width: 44rpx;
  height: 44rpx;
}

.cancel_box {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
  z-index: 30;
}

.cancel_content {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  top: 100%;
  -webkit-transition: all 0.4s;
  transition: all 0.4s;
  z-index: 35;
}

.cancel_content_active {
  top: calc(100% - 380rpx);
}

.cancel_cont {
  width: calc(100% - 60rpx);
  margin: 0 30rpx 20rpx 30rpx;
  border-radius: 8rpx;
  background-color: #fff;
  overflow: hidden;
}

.cont_box {
  height: 168rpx;
}

.cont {
  width: 100%;
  height: 80rpx;
  line-height: 78rpx;
  color: #000;
  font-size: 32rpx;
  text-align: center;
  border-bottom: 1px solid #e6e6e6;
}

.cont_title {
  color: #999;
}

.copy-img {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 22rpx;
  height: 22rpx;
  margin-left: 20rpx;
  margin-right: 10rpx;
}

.copy-img::before {
  position: absolute;
  content: '';
  top: 0;
  left: 0;
  width: 17rpx;
  height: 17rpx;
  border-top: 2rpx solid #ccc;
  border-left: 2rpx solid #ccc;
}

.copy-img::after {
  position: absolute;
  content: '';
  top: 6rpx;
  left: 6rpx;
  width: 16rpx;
  height: 16rpx;
  border: 2rpx solid #ccc;
}
</style>
