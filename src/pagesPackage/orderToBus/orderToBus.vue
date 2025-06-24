<template>
  <block>
    <view v-if="isOnSendCode" class="container">
      <view class="orderToBusTitle">
        <!-- <view class="grayCircle"></view> -->
        <image :src="avatarUrl" class="grayCircle" />
        <text class="title">{{ inviter }} 邀请您填写订单信息</text>
      </view>
      <view v-if="sendCodeAddress" class="sendAddress addressBox">
        <view class="circleText" style="background: #0659EE">寄</view>
        <view v-if="!sendAddress.sendAddress" class="addressMes noMes" @tap="addSendAddress">
          <view class="adresstitle">填写寄件地址</view>
          <view class="adressplace">点击输入/粘贴地址填写</view>
        </view>
        <view v-else class="addressMes hasMes" @tap="editSendAddress">
          <view v-if="sendAddress.sendName" class="name ellipsis-1"
            ><text class="usernamed">{{ sendAddress.sendName }}</text
            >{{ sendAddress.sendMobile }}</view
          >
          <view v-else class="name ellipsis-1"><text class="usernamed">填写寄件人</text></view>
          <view class="ellipsis-2" style="margin-top: 14rpx"
            >{{ sendAddress.sendProv + '-' + sendAddress.sendCity + '-' + sendAddress.sendCountry
            }}{{ sendAddress.sendAddress }}</view
          >
        </view>
        <view class="y-line"></view>
        <text class="opt" :class="downOrderType === 1 && 'disable'" @tap="toSendAddressBook">地址簿</text>
      </view>

      <view v-if="receive.length <= 0" class="receiveAddress addressBox">
        <view class="orderRow">
          <view class="circleText" style="background: #ff8a00">收</view>
          <view class="addressMes" @tap="addReceiveAddress">
            <view class="adresstitle">填写收件地址</view>
            <view class="adressplace">点击输入/粘贴地址填写</view>
          </view>
          <view class="y-line"></view>
          <text class="opt" @tap="toReceviceAddressBook">地址簿</text>
        </view>
        <view class="leaveMess">
          <text class="remark">备注</text>
          <input
            class="weui-input"
            type="text"
            placeholder-style="color: #d9d9d9"
            placeholder="留言给对方"
            maxlength="25"
            @input="bindKeyInput"
          />
        </view>
      </view>
      <view v-if="receive.length > 0" class="hasreceivewrap">
        <view class="totalnum">
          <text class="totalnums">共{{ receive.length }}个收件人</text>
          <view class="goadress">
            <view class="y-line"></view>
            <text class="adressbook" @tap="toReceviceAddressBook">地址簿</text>
          </view>
        </view>
        <view class="diviceLine"></view>
        <view class="addresslist">
          <view v-for="(item, index) in receive" :key="index" class="receiveAddress addressBox">
            <view class="orderRow">
              <view class="circleText" style="background: #ff8a00">收</view>
              <view class="addressMes hasMes" @tap="editReceiveAddress(index)">
                <view class="name ellipsis-1"
                  ><text class="usernamed">{{ item.name }}</text
                  >{{ item.phone }}</view
                >
                <view class="ellipsis-2" style="margin-top: 14rpx">
                  {{ item.province + '-' + item.city + '-' + item.district }}{{ item.address }}
                </view>
              </view>
              <view class="editwrap">
                <view class="editicon"></view>
                <image
                  src="https://fscdn.zto.com/fs8/M05/F3/6A/CgRfYWOYQKWAKYJ5AAAE1lNfmdw309.png"
                  class="icon"
                  @tap="onDeleteAdress(index)"
                />
              </view>
            </view>
            <view class="goodsinfowrap" @tap.stop.prevent="goObjectInfo(item, index)">
              <view class="goodsinfoinner">
                <text class="label">物品信息<text v-if="downOrderType == 2">及\n增值服务</text></text>
                <text v-if="item.getObjectInfo === 'noResult'" class="changeGoods">请选择</text>
                <text v-else class="serviceAndIncrement ellipsis-1"> {{ item.getObjectInfo }} </text>
              </view>
              <i-icon class="entericon" type="enter" :size="40" color="#999" style="display: flex" />
            </view>
            <view class="leaveMess">
              <text class="remark">备注</text>
              <input
                v-model="item.remark"
                class="weui-input"
                type="text"
                placeholder-style="color: #d9d9d9"
                maxlength="25"
                placeholder="留言给对方"
              />
            </view>
          </view>
        </view>
      </view>

      <view class="add-receive-list">
        <view class="add-receive-single" @tap="toAddReceiveInfo">
          <image
            class="add-receive-single-image"
            src="https://fscdn.zto.com/fs41/M02/0E/28/CgRRbWZrrKOAecsKAAADDiGQXvk000.png"
          ></image>
          <text class="add-receive-single-text">添加收件人</text>
        </view>
        <view class="add-receive-mul" @tap="toAddressAnalysis">
          <image
            class="add-receive-mul-image"
            src="https://fscdn.zto.com/fs21/M02/89/3E/CgRRhWOYO2WAaIOsAAAEIHu9lGw871.png"
          ></image>
          <text class="add-receive-mul-text">批量识别地址</text>
        </view>
      </view>
      <view class="tips" @tap="openExplain">
        <image src="https://fscdn.zto.com/fs41/M05/79/CB/CgRReWZrn9aARK8tAAAGfJnzxEA518.png" class="tips-icon"></image>
        <span>地址识别说明和示例</span>
      </view>

      <view class="bottonView">
        <view v-if="isSetPrint" class="print-info">
          <view class="column" @tap="printSelect">
            <view class="column-left">打印机</view>
            <!--            <view class="column-text" :class="{ 'has-select': state.userLastPrinter }">-->
            <!--              {{-->
            <!--                state.userLastPrinter-->
            <!--                  ? (state.userLastPrinter.flag === 0 ? '蓝' : '云') + ' ' + state.userLastPrinter.deviceLabel-->
            <!--                  : '未添加打印机'-->
            <!--              }}-->
            <!--            </view>-->
            <view class="column-right has-content">
              <view class="right-text">
                <view
                  v-if="printerInfo.deviceLabel"
                  class="point"
                  :class="{ 'dis-connect-point': !state.connectedPrinter }"
                ></view>
                <view v-if="printerInfo.deviceLabel">{{
                  (state.connectedPrinter ? '已连接' : '去连接') + ' | ' + printerInfo.deviceLabel
                }}</view>
                <view v-else class="no-print">未添加打印机</view>
              </view>
              <image
                class="right-icon"
                mode="aspectFit"
                src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
              ></image>
            </view>
          </view>
        </view>
        <view class="bottom-list">
          <text class="myOrder" @click="onGoMyOrder">我的订单</text>
          <button v-if="!isSetPrint" class="imediateOrder" @tap="addSendingCodeOrder(false)">
            立即下单 （{{ orderNum }}）
          </button>
          <button v-else class="imediateOrder" @tap="submitToPrint">立即下单并打印 （{{ orderNum }}）</button>
        </view>
      </view>
    </view>

    <!-- 没有开通接单s -->
    <view v-if="!isOnSendCode" class="emptyResult">
      <image
        class="emptyImage"
        style="width: 200px; height: 200px;"
        src="https://fscdn.zto.com/fs21/M00/C7/3F/CgRRhWOIHDyAXSpAAADmxb6kfI8193.png"
      ></image>
      <view class="emptyText">商家已暂停接单，请联系商家开通</view>
    </view>
    <!-- 没有开通接单e -->

    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeAuthPopup"
      @click-overlay="closeAuthPopup"
    >
      <view class="authPrinterTotol">
        <view class="closePopup" @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin" open-type="getUserInfo" lang="zh_CN" @getuserinfo="getUserInfo">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>

    <!-- 地址解析说明弹框 -->
    <i-popup
      :show="explainVisible"
      custom-class="explain-popup-root"
      @close="closeExplain"
      @touchmove.prevent="catchtouchmove"
    >
      <view class="explain-popup">
        <text class="title">地址识别说明和示例</text>
        <i-icon type="close" color="#333" :size="40" class="close" @tap.prevent="closeExplain" />
        <view class="explain-info">
          <text class="label">1</text>
          <text class="text">复制地址信息到系统粘贴板中</text>
        </view>
        <image src="https://fscdn.zto.com/fs1/M01/F8/64/wKhBFV3TgvWAB66RAABInz_tfzA531.png" class="address-explain" />
        <view class="explain-info" style="margin-bottom: 55rpx">
          <text class="label">2</text>
          <text class="text"
            >打开中通快递管家小程序，在寄快递和新建地址时，粘贴到输入框会自动识别地址，无需再手动输入。</text
          >
        </view>
        <view class="explain-info">
          <text class="label">3</text>
          <text class="text">输入多个地址需要使用分号“；”隔开。</text>
        </view>
      </view>
    </i-popup>
    <privacy-pop></privacy-pop>
  </block>
</template>

<script>
import vanPopup from '@/components/popup/index'
import iPopup from '@/components/popup/index'
import { addSendingCodeOrder, getSendingCodeInfo, getStaffInfoByCode, login } from '../../utils/service'
import { shippingCodeCreateOrderApi } from '@/api/cPortApi'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import iIcon from '@/components/icon/index'
import { BleUtil } from '@/service/blePrinter'
import { printSendCodeOrdersApi, cloudPrintApi, cloudPrintRePrintApi } from '@/api/print/print'
import utils from '@/utils/util'
import { batchPreTakeBillApi, batchPreTakeBillResultApi } from '@/api/billActivity/activityApi'

const app = getApp()
const bleUtil = new BleUtil()
export default {
  components: {
    PrivacyPop,
    vanPopup,
    iPopup,
    iIcon
  },
  data() {
    return {
      schedulePickUpTimeRangeType: '',
      isFlag: false,
      downOrderType: 2,
      pickupOptionDateType: '',
      scanTimeout: null,
      orderNum: 0,
      printerInfo: {},
      isSetPrint: false,
      inviter: '',
      avatarUrl: '',
      sendCodeAddress: true,
      hasSendAddress: false,
      sendAddress: {
        sendProv: '',
        sendCity: '',
        sendCountry: '',
        sendAddress: '',
        sendName: '',
        sendMobile: ''
      },
      hasReceiveAddress: false,
      receiveAddress: {
        receiveProv: '',
        receiveCity: '',
        receiveCountry: '',
        receiveAddress: '',
        receiveName: '',
        receiveMobile: ''
      },
      remark: '',
      sendingCodeId: '',
      authVisible: false,
      wxUser: null,
      receive: [],
      isOnSendCode: true,
      explainVisible: false,
      sendCodeType: '',
      isOrderFlag: false,
      goodsInfos: {},
      modelGoodsInfo: {
        getObjectInfo: '1单1kg生活用品',
        goodsInfo: { weight: 1, goodsType: '生活用品', packageCount: 1 }
      }, // 模板中的物品信息
      isLogin: false,
      businessUserId: '',
      action: undefined // action:c_port C端打开的
    }
  },
  computed: {
    state() {
      return app.globalData.store.getters || {}
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    const { sendingCodeId, sendCodeType, action } = { ...options }
    console.log(options, '寄件码options')
    this.sendingCodeId = sendingCodeId
    this.sendCodeType = sendCodeType
    this.action = action
    const res = await this.$handleUserLogin()
    if (sendingCodeId && res) {
      this.getSendingCodeInfo(sendingCodeId)
    }
  },
  async onReady() {
    const res = await this.$handleUserLogin(false)
    this.isLogin = !!res
  },
  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {
    this.clearScanTimeout()
    this.stopBluetoothDevicesDiscovery()
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow(options) {
    // 查询登陆情况
    const pages = getCurrentPages()
    const currPage = pages[pages.length - 1]
    if (currPage.data.sendAddress == undefined || currPage.data.sendAddress == '') {
    } else {
      this.sendAddress = currPage.data.sendAddress
      this.hasSendAddress = currPage.data.hasSendAddress
    }

    if (currPage.data.receiveAddress?.receiveName) {
      this.receiveAddress = currPage.data.receiveAddress
      this.hasReceiveAddress = currPage.data.hasReceiveAddress
      const {
        receiveAddress,
        receiveCity,
        receiveCountry,
        receiveMobile,
        receiveName,
        receiveProv
      } = currPage.data.receiveAddress
      console.log('this.modelGoodsInfo', this.modelGoodsInfo)
      let receives = [
        {
          name: receiveName,
          phone: receiveMobile,
          province: receiveProv,
          city: receiveCity,
          district: receiveCountry,
          address: receiveAddress,
          ...this.modelGoodsInfo
        }
      ]
      if (this.receive?.length > 0) {
        receives = [...this.receive, ...receives]
      }
      this.$nextTick(() => {
        this.receive = receives
        this.receiveAddress.receiveName = ''
      })
    }
    if (currPage.data.receive?.length >= 0) {
      this.receive = currPage.data.receive
    }
    console.log('this.state', this.state)
    this.wxUser = uni.getStorageSync('shareUserInfo')
    console.log('this.printerInfo', this.printerInfo)
    this.getOrderNum()
    uni.hideLoading()
  },
  onShareAppMessage() {
    return {
      title: `${this.inviter} 邀请您下单`,
      imageUrl: 'https://fscdn.zto.com/fs8/M00/E9/0D/CgRfYWOYEpCAc-fUAAU0wXdjtMU108.png',
      path: `/pages/index/index?scene=id:${this.sendingCodeId};type:${this.sendCodeType}`
    }
  },
  methods: {
    getOrderNum() {
      let num = 0
      console.log('this.receive========', this.receive)
      if (this.receive && this.receive.length > 0) {
        this.receive.forEach(item => {
          console.log('item.goodsInfo.packageCount===', item.goodsInfo.packageCount)
          num += item.goodsInfo.packageCount
        })
      }
      this.orderNum = num
    },
    /**
     * 打印机选择
     */
    printSelect() {
      // 进入打印机管理页面
      uni.navigateTo({
        url: `/pagesPackage/center/page/printerManagement/printerManagement?from=orderToBus`
      })
    },
    checkBlooth() {
      const that = this
      uni.getSetting({
        success(res) {
          console.log(res.authSetting)
          if (!res.authSetting['scope.bluetooth']) {
            console.log(res.authSetting['scope.bluetooth'])
            uni.authorize({
              scope: 'scope.bluetooth',
              success(res) {
                console.log(res)
                that.submitToPrint()
              },
              fail(res) {
                console.log(res)
                uni.showModal({
                  title: '',
                  content: '未授权小程序使用蓝牙，无法连接蓝牙设备，是否去设置打开？',
                  cancelText: '取消',
                  confirmText: '去设置',
                  confirmColor: '#0659EE',
                  success: res => {
                    if (res.confirm) {
                      uni.openSetting({
                        success(data) {
                          console.log(data)
                          if (data.authSetting['scope.bluetooth']) {
                            console.log('开启蓝牙逻辑')
                          }
                        }
                      })
                    }
                  }
                })
              }
            })
          }
        }
      })
    },
    /**
     * 停止搜索&更新状态
     */
    stopBluetoothDevicesDiscovery() {
      this.clearScanTimeout()
      uni.stopBluetoothDevicesDiscovery()
    },
    submitToPrint() {
      const that = this
      const params = this.hasAddressMes()
      if (!params) return
      if (that.printerInfo.flag === 0) {
        uni.showLoading({
          title: '检查打印机...',
          mask: true
        })
        bleUtil
          .checkBluetoothAdapterAvailable()
          .then(async res => {
            console.log('checkBluetoothAdapterAvailable===========', res)
            if (res.available) {
              if (!this.state.connectedPrinter) {
                this.scanTimeout = setTimeout(function() {
                  console.log('scanTimeout =============')
                  uni.hideLoading()
                  that.stopBluetoothDevicesDiscovery()
                  that.showModal('附近没有搜索到打印机，请尝试重启打印机')
                }, 30000)
                bleUtil
                  .startDiscovery(false, devices => {
                    console.log('bleUtil.startDiscovery==========', devices)
                    // 停止搜索变量赋值
                    if (devices && devices.length > 0) {
                      devices.forEach(async item => {
                        if (item.name === that.printerInfo.deviceLabel) {
                          this.clearScanTimeout()
                          that.stopBluetoothDevicesDiscovery()
                          that.printerInfo.deviceId = item.deviceId
                          console.log('item.deviceId====', item.deviceId)
                          console.log('that.printerInfo.deviceLabel====', that.printerInfo.deviceLabel)
                          await bleUtil.closeBL()
                          bleUtil
                            .createBLEConnection(that.printerInfo)
                            .then(resCon => {
                              console.log('createBLEConnection======', resCon)
                              this.addSendingCodeOrder(true)
                              uni.onBLEConnectionStateChange(resChange => {
                                console.log('蓝牙连接状态变化', resChange)

                                if (!resChange.connected) {
                                  app.globalData.store.dispatch('setState', {
                                    connectedPrinter: null
                                  })
                                }
                              })
                            })
                            .catch(err => {
                              const errMsg = (err && err.errMsg) || ''
                              const errCode = (err && err.errCode) || ''
                              uni.hideLoading()
                              if (errCode === 10001 || (errMsg && errMsg.indexOf('10001') >= 0)) {
                                uni.showModal({
                                  showCancel: false,
                                  title: '连接失败',
                                  content: '手机蓝牙未开启,请先开启蓝牙后重新搜索',
                                  confirmColor: '#0659EE'
                                })
                              } else {
                                uni.showModal({
                                  showCancel: true,
                                  title: '',
                                  content: '您未连接打印机，是否先连接打印机',
                                  cancelText: '直接下单',
                                  confirmText: '去连接',
                                  confirmColor: '#0659EE',
                                  success: res => {
                                    if (res.confirm) {
                                      this.printSelect()
                                    }
                                    if (res.cancel) {
                                      this.addSendingCodeOrder(false)
                                    }
                                  }
                                })
                              }

                              console.warn('连接蓝牙失败', err)
                            })
                        }
                      })
                    }
                  })
                  .catch(err => {
                    console.log('createBLEConnection======', err)
                    const errMsg = (err && err.errMsg) || ''
                    const errCode = (err && err.errCode) || ''
                    uni.hideLoading()
                    if (errCode === 10001 || (errMsg && errMsg.indexOf('10001') >= 0)) {
                      uni.showModal({
                        showCancel: false,
                        title: '连接失败',
                        content: '手机蓝牙未开启,请先开启蓝牙后重新搜索',
                        confirmColor: '#0659EE'
                      })
                    } else {
                      uni.showModal({
                        showCancel: true,
                        title: '',
                        content: '您未连接打印机，是否先连接打印机',
                        cancelText: '直接下单',
                        confirmText: '去连接',
                        confirmColor: '#0659EE',
                        success: res => {
                          if (res.confirm) {
                            this.printSelect()
                          }
                          if (res.cancel) {
                            this.addSendingCodeOrder(false)
                          }
                        }
                      })
                    }
                  })
              } else {
                await this.addSendingCodeOrder(true)
              }
            } else {
              uni.hideLoading()
              if (res.errCode === 10001 || (res.errMsg && res.errMsg.indexOf('fail:not available') >= 0)) {
                uni.showModal({
                  showCancel: false,
                  title: '连接失败',
                  content: '手机蓝牙未开启,请先开启蓝牙后重新搜索',
                  confirmColor: '#0659EE'
                })
                return
              }
              that.checkBlooth()
            }
          })
          .catch(err => {
            uni.hideLoading()
            console.log(err)
            if (err.errCode === 10001 || (err.errMsg && err.errMsg.indexOf('fail:not available') >= 0)) {
              uni.showModal({
                showCancel: false,
                title: '连接失败',
                content: '手机蓝牙未开启,请先开启蓝牙后重新搜索',
                confirmColor: '#0659EE'
              })
              return
            }
            that.checkBlooth()
          })
      } else {
        this.addSendingCodeOrder(true)
      }
    },
    /**
     * 清除搜索定时器
     */
    clearScanTimeout() {
      if (this.scanTimeout != null) {
        clearTimeout(this.scanTimeout)
        this.scanTimeout = null
      }
    },
    showModal(errMsg, title) {
      uni.showModal({
        showCancel: false,
        title: title || '提示',
        content: errMsg,
        confirmColor: '#0659EE'
      })
    },
    // 进入物品信息
    goObjectInfo(item, index) {
      // const goodsInfo = { ...item, index }
      const goodsInfo = item.goodsInfo || {}
      if (goodsInfo) {
        goodsInfo.remark = item.remark
      }
      uni.navigateTo({
        url: `/pagesPackage/objectInfo/objectInfo?from=orderToBus&index=${index}&goodsInfo=${encodeURIComponent(
          JSON.stringify(goodsInfo)
        )}&businessUserId=${this.businessUserId}&downOrderType=${this.downOrderType}`
      })
    },
    getObjectInfo(goodsInfo) {
      const { packageCount, weight, goodsType, daishouMoney, baojiaMoney, daofuMoney } = goodsInfo
      if (goodsType && weight) {
        const str1 = `${packageCount}单 ${weight}kg ${goodsType}`
        const str2 = daishouMoney ? `代收${daishouMoney}元` : ''
        const str3 = baojiaMoney ? `保价${baojiaMoney}元` : ''
        const str4 = daofuMoney ? `到付${daofuMoney}元` : ''
        return `${str1} ${str2} ${str3} ${str4}`
      }
      return `noResult`
    },
    catchtouchmove() {
      console.log('占位：函数 catchtouchmove 未声明')
    },
    openExplain() {
      this.$nextTick(() => {
        this.explainVisible = true
      })
    },
    closeExplain() {
      this.$nextTick(() => {
        this.explainVisible = false
      })
    },
    // 删除收件人地址
    onDeleteAdress(index) {
      const receives = [...this.receive]
      receives.splice(index, 1)
      this.receive = receives
      this.getOrderNum()
    },
    // 判断用户授权
    getUserInfo(e) {
      const that = this

      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        console.log('用户拒绝授权')
        return
      }

      login().then(() => {})
      this.closeAuthPopup()
    },

    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },

    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
    },

    /**
     * 跳转到寄件地址薄
     */
    async toSendAddressBook() {
      if (this.downOrderType === 1) return
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      if (this.action === 'c_port') {
        uni.navigateTo({
          url: '/pagesActivity/cReceiveAddressBook/receiveAddressBook?mode=2'
        })
      } else {
        uni.navigateTo({
          url: '/pagesActivity/sendAddressBook/sendAddressBook?mode=8'
        })
      }
    },

    /**
     * 跳转到收件地址薄
     */
    async toReceviceAddressBook() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      if (this.action === 'c_port') {
        uni.navigateTo({
          url: '/pagesActivity/cReceiveAddressBook/receiveAddressBook?mode=1'
        })
      } else {
        uni.navigateTo({
          url: '/pagesActivity/receiveAddressBook/receiveAddressBook?mode=1'
        })
      }
    },

    /**
     * input 事件监听
     * @param e
     */
    bindKeyInput(e) {
      this.setData({
        remark: e.detail.value
      })
    },
    /**
     * 优惠寄提前取号
     * @param list
     */
    async batchPreTakeBill(list) {
      this.isFlag = false
      if (!list || list.length === 0) return
      let taskCode
      const res = await batchPreTakeBillApi({
        headQuarterPrint: true,
        takeBillType: 1,
        orderPlatformId: 'LocalStore',
        businessUserId: this.businessUserId,
        orderIds: list.map(item => item.id)
      })
      if (res.status) {
        taskCode = res.result.taskCode
      } else if (res.statusCode === 802 || res.statusCode === '802') {
        uni.hideLoading({ noConflict: true })
        this.isFlag = true
        // uni.showModal({
        //   title: '取号失败',
        //   content: '商家运费余额不足，暂无法下单，请联系商家，需商家充值后方可下单',
        //   confirmText: '知道了',
        //   showCancel: false,
        //   success: res => {}
        // })
        return
      }
      if (!taskCode) return
      // eslint-disable-next-line no-return-await
      return await new Promise((resolve, reject) => {
        let times = 1
        const interval = setInterval(() => {
          if (times > 60) {
            clearInterval(interval)
            resolve()
          }
          batchPreTakeBillResultApi({ taskCode, times })
            .then(printRes => {
              if (printRes.status && printRes.result) {
                clearInterval(interval)
                resolve(printRes.result)
              } else if ([16006, 16003].includes(printRes.statusCode)) {
                clearInterval(interval)
                resolve()
              }
            })
            .catch(err => {
              if (!err) return
              // 监控1分钟
              if ([16006, 16003].includes(err.statusCode)) {
                clearInterval(interval)
                resolve()
              }
            })
          times += 1
        }, 1000)
      })
      // batchPreTakeBillApi()
    },

    /**
     * 寄件码寄件 下单
     */
    async addSendingCodeOrder(toPrint) {
      if (this.isOrderFlag) return
      this.isOrderFlag = true
      setTimeout(() => {
        this.isOrderFlag = false
      }, 2000)
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return
      console.log('loginRes====', loginRes)
      if (this.wxUser) {
        this.sureOrder(toPrint)
      } else {
        uni.setStorageSync('shareUserInfo', {
          avatarUrl:
            'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
          nickName: '微信用户'
        })
        this.wxUser = {
          avatarUrl:
            'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
          nickName: '微信用户'
        }
        this.sureOrder(toPrint)
      }
    },
    async printOrder(orderIds) {
      uni.showLoading({
        title: '打印中',
        mask: true
      })
      const param = {
        printType: this.printerInfo.flag === 0 ? 1 : this.printerInfo.flag,
        deviceId: this.printerInfo.deviceId,
        printerName: this.printerInfo.name || this.printerInfo.deviceLabel || null,
        orderIds,
        encryptId: this.sendingCodeId,
        downOrderType: this.downOrderType,
        pickupOptionDateType: this.downOrderType === 1 ? this.pickupOptionDateType : '',
        schedulePickUpTimeRangeType: this.downOrderType === 1 ? this.schedulePickUpTimeRangeType : ''
      }
      if (this.printerInfo.flag === 2) {
        param.qrcodeId = this.printerInfo.qrcodeId
      }
      const res = await printSendCodeOrdersApi(param)
      console.log('打印返回:', res)
      uni.hideLoading()
      try {
        if (res.status) {
          const printResult = res.result // 云打印结果处理
          if (
            this.printerInfo.flag !== 0 &&
            res.result &&
            res.result.realNameList &&
            Array.isArray(res.result.realNameList) &&
            res.result.realNameList.length > 0
          ) {
            console.log('进入realNameList')
            const realName = []
            const list = res.result.realNameList || []
            list.forEach((item, index) => {
              realName.push(item)
            })
            const msg = `您提交的订单中有${list.length}个寄件人手机号未实名,无法使用云打印打单。订单已下单未打印，请联系店家打单`
            uni.navigateTo({
              url: `/pagesPackage/orderToBus/page/submitSuccess/submitSuccess?submitNum=${
                orderIds.length
              }&msg=${encodeURIComponent(msg) || ''}`
            })
            uni.hideLoading()
            return
          } // 蓝牙打印

          // let printSuccess = 0 // 获取用户当前操作系统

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
              if (isIOS) {
                const ble = new BleUtil()

                try {
                  // eslint-disable-next-line no-await-in-loop
                  await ble.print(order, isIOS)
                } catch (e) {
                  console.warn(e)
                }
              } else {
                try {
                  const ble = new BleUtil()
                  // andriodList.push(order);
                  // eslint-disable-next-line no-await-in-loop
                  await ble.print([order], isIOS)
                  // printSuccess++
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

          if (printResult.printEntityList.length > 0 && this.printerInfo.flag === 0) {
            msg = `打印成功${printResult.printEntityList.length}条，失败${errorCount}条。${
              errorCount > 0 ? '订单已下单未打印，请联系店家打单' : ''
            }`
          } else {
            if (errorCount > 0) {
              // 云打印设备离线 提醒
              errMsg = errList[0].message

              if (errMsg.indexOf('离线') !== -1) {
                errMsg = '云打印机处于离线状态，请检查云打印机电脑软件是否正常登录，打印机是否正常工作'
              }
            }

            // printSuccess = Number(orderIds.length) - Number(errorCount)
            if (errMsg) {
              errMsg = `\n原因:${errMsg}。订单已下单未打印，请联系店家打单`
            }
            msg = `打印成功${printResult.printEntityList.length}条，失败${errorCount}条${errMsg}。`
          }
          uni.hideLoading()
          uni.navigateTo({
            url: `/pagesPackage/orderToBus/page/submitSuccess/submitSuccess?submitNum=${
              orderIds.length
            }&msg=${encodeURIComponent(msg) || ''}`
          })
          // 判断打印机长连接设置是否开启，如果未开启状态 打印完成断开蓝牙连接
          setTimeout(() => {
            console.log('断开打印机。。。。。。')
            bleUtil.closeBL()
          }, 6000 * printResult.printEntityList.length)

          // 事件监听蓝牙打印

          utils.event.on('changeRepeatTag', () => {
            uni.hideLoading()
          }) // 如果云打印不要监听时间,初始化repeatTag,隐藏loading

          if (this.printerInfo.flag !== 0) {
            uni.hideLoading()
          }
          return
        } // 返回false,根据message内容判断(目前两种情况:1.云打印设备离线 2.发件人手机号未实名),提示不同弹窗
      } catch (e) {
        console.warn('调用打印接口失败：', e)
      }

      uni.hideLoading()
    },
    // 下单
    sureOrder(toPrint) {
      const params = this.hasAddressMes()
      if (!params) {
      } else if (this.action === 'c_port') {
        this.addOrderToC(toPrint)
      } else {
        this.addOrder(toPrint)
      }
    },
    // 管家侧下单
    addOrder(toPrint) {
      const params = this.hasAddressMes()
      uni.showLoading({
        title: '下单中',
        mask: true
      })
      const { avatarUrl, nickName } = { ...this.wxUser }
      params.headAddress = avatarUrl
      params.nickName = nickName
      params.downOrderType = this.downOrderType
      params.pickupOptionDateType = this.downOrderType === 1 ? this.pickupOptionDateType : ''
      params.schedulePickUpTimeRangeType = this.downOrderType === 1 ? this.schedulePickUpTimeRangeType : ''
      addSendingCodeOrder(params)
        .then(async res => {
          console.log(res)
          if (res.status) {
            let fail = false
            if (this.downOrderType == 1) {
              try {
                const orderList = res.result && res.result.inviteOrders ? res.result.inviteOrders : []
                const result = await this.batchPreTakeBill(orderList)
                console.log('result', result)
                if (!result) {
                  uni.showModal({
                    title: '取号失败',
                    content: `成功0条, 失败${orderList.length}条,${
                      isFlag ? '管家钱包-预充运费余额不足，' : ''
                    }订单已下单未打印，请联系店家打单`,
                    confirmText: '知道了',
                    showCancel: false,
                    success: res => {}
                  })
                  fail = true
                }
                const errMsgList = result.errorList.filter(item => item.message.indexOf('预充运费余额不足') > -1)
                const failReason = result.errorList.map(item => `[${item.orderCode}]:${item.message}`) || []
                if (result.errorList && result.errorList.length > 0) {
                  uni.showModal({
                    title: '取号失败',
                    content: `打印成功${result.successList ? result.successList.length : 0}条,失败${
                      result.errorList ? result.errorList.length : 0
                    }条。订单已下单未打印，请联系店家打单。\n失败原因：\n ${
                      failReason.length > 0 ? `${failReason.join('\n')}` : ''
                    }`,
                    confirmText: '知道了',
                    showCancel: false,
                    richText: true,
                    success: res => {}
                  })
                  fail = true
                }
              } catch (err) {
                fail = true
                uni.showModal({
                  title: '提示',
                  content: '订单已下单未打印，请联系店家打单',
                  confirmText: '知道了',
                  showCancel: false,
                  success: res => {}
                })
              } finally {
                uni.hideLoading({
                  noConflict: true
                })
              }
            }
            uni.hideLoading({
              noConflict: true
            })
            if (fail) return
            if (toPrint) {
              const ids = res.result?.inviteOrders?.map(item => item.id)
              this.printOrder(ids)
              return
            }
            uni.navigateTo({
              url: `/pagesPackage/orderToBus/page/submitSuccess/submitSuccess?submitNum=${this.orderNum}&msg=${
                this.isSetPrint ? encodeURIComponent('订单已下单但未打印，请联系店家打单') : ''
              }`
            })
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none'
            })
          }
        })
        .catch(err => {
          uni.hideLoading({
            noConflict: true
          })
          console.error(err)
        })
    },
    // 下单到C端
    addOrderToC(toPrint) {
      const params = this.hasAddressMesForCport()
      uni.showLoading({
        title: '下单中',
        mask: true
      })
      const { avatarUrl, nickName } = { ...this.wxUser }
      params.headAddress = avatarUrl
      params.nickName = nickName
      params.downOrderType = this.downOrderType
      params.pickupOptionDateType = this.downOrderType === 1 ? this.pickupOptionDateType : ''
      params.schedulePickUpTimeRangeType = this.downOrderType === 1 ? this.schedulePickUpTimeRangeType : ''
      shippingCodeCreateOrderApi(params)
        .then(async res => {
          console.log(res)
          if (res.status) {
            let fail = false
            if (this.downOrderType == 1) {
              try {
                const orderList = res.result && res.result.inviteOrders ? res.result.inviteOrders : []
                const result = await this.batchPreTakeBill(orderList)
                console.log('result', result)
                if (!result) {
                  uni.showModal({
                    title: '取号失败',
                    content: `成功0条, 失败${orderList.length}条,${
                      isFlag ? '管家钱包-预充运费余额不足，' : ''
                    }订单已下单未打印，请联系店家打单`,
                    confirmText: '知道了',
                    showCancel: false,
                    success: res => {}
                  })
                  fail = true
                }
                const errMsgList = result.errorList.filter(item => item.message.indexOf('预充运费余额不足') > -1)
                const failReason = result.errorList.map(item => `[${item.orderCode}]:${item.message}`) || []
                if (result.errorList && result.errorList.length > 0) {
                  uni.showModal({
                    title: '取号失败',
                    content: `打印成功${result.successList ? result.successList.length : 0}条,失败${
                      result.errorList ? result.errorList.length : 0
                    }条。订单已下单未打印，请联系店家打单。\n失败原因：\n ${
                      failReason.length > 0 ? `${failReason.join('\n')}` : ''
                    }`,
                    confirmText: '知道了',
                    showCancel: false,
                    richText: true,
                    success: res => {}
                  })
                  fail = true
                }
              } catch (err) {
                fail = true
                uni.showModal({
                  title: '提示',
                  content: '订单已下单未打印，请联系店家打单',
                  confirmText: '知道了',
                  showCancel: false,
                  success: res => {}
                })
              } finally {
                uni.hideLoading({
                  noConflict: true
                })
              }
            }
            uni.hideLoading({
              noConflict: true
            })
            if (fail) return
            if (toPrint) {
              const ids = res.result?.inviteOrders?.map(item => item.id)
              this.printOrder(ids)
              return
            }
            uni.navigateTo({
              url: `/pagesPackage/orderToBus/page/submitSuccess/submitSuccess?submitNum=${this.orderNum}&msg=${
                this.isSetPrint ? encodeURIComponent('订单已下单但未打印，请联系店家打单') : ''
              }`
            })
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none'
            })
          }
        })
        .catch(err => {
          uni.hideLoading({
            noConflict: true
          })
          console.error(err)
        })
    },
    hasAddressMes() {
      const { sendProv, sendCity, sendCountry, sendAddress, sendName, sendMobile } = { ...this.sendAddress }
      const { sendingCodeId } = { ...this }

      if (this.receive.length <= 0) {
        uni.showToast({
          title: '请填写收件人信息',
          icon: 'none',
          mask: true
        })
        return false
      }
      const recieveAddresses = this.receive.map(ele => {
        const { goodsInfo, address, city, district, name, phone, province, remark } = ele
        const goods = goodsInfo
        return {
          receiveAddress: address,
          receiveCity: city,
          receiveCountry: district,
          receiveMobile: phone,
          receiveName: name,
          receiveProv: province,
          remark,
          parcelNumber: goods.packageCount,
          parcelWeight: goods.weight,
          goodInfos: [
            {
              productName: goods.goodsType,
              quantity: goods.packageCount,
              weight: goods.weight
            }
          ],
          orderIncrementInfo: {
            collectionMoney: goods.daishouMoney || null,
            freightMoney: goods.baojiaMoney || null,
            topayMoney: goods.daofuMoney || null
          }
        }
      })

      if (!sendProv || !sendCity || !sendCountry || !sendAddress || !sendName || !sendMobile) {
        uni.showToast({
          title: '请填写寄件人信息',
          icon: 'none',
          mask: true
        })
        return false
      }

      const params = {
        recieveAddresses: JSON.stringify(recieveAddresses),
        sendingCodeId,
        sendProv,
        sendCity,
        sendCountry,
        sendAddress,
        sendName,
        sendMobile
      }

      return params
    },
    hasAddressMesForCport() {
      const { sendProv, sendCity, sendCountry, sendAddress, sendName, sendMobile } = { ...this.sendAddress }
      const { sendingCodeId } = { ...this }

      if (this.receive.length <= 0) {
        uni.showToast({
          title: '请填写收件人信息',
          icon: 'none',
          mask: true
        })
        return false
      }
      const recieveAddresses = this.receive.map(ele => {
        const { goodsInfo, address, city, district, name, phone, province, remark } = ele
        const goods = goodsInfo
        return {
          receiver: {
            name,
            phone,
            province,
            city,
            district,
            address
          },
          remark,
          parcelNumber: goods.packageCount,
          parcelWeight: goods.weight,
          weight: 1,
          goodsList: [
            {
              name: goods.goodsType,
              num: goods.packageCount,
              weight: goods.weight
            }
          ],
          increment: {
            collectionMoney: goods.daishouMoney || null,
            freightMoney: goods.baojiaMoney || null,
            topayMoney: goods.daofuMoney || null
          }
        }
      })

      if (!sendProv || !sendCity || !sendCountry || !sendAddress || !sendName || !sendMobile) {
        uni.showToast({
          title: '请填写寄件人信息',
          icon: 'none',
          mask: true
        })
        return false
      }

      const params = {
        receiveList: recieveAddresses,
        shippingCodeId: sendingCodeId,
        sender: {
          name: sendName,
          phone: sendMobile,
          province: sendProv,
          city: sendCity,
          district: sendCountry,
          address: sendAddress
        }
      }

      return params
    },
    /**
     * 根据 寄件码id获取寄件信息
     * @param sendingCodeId
     */
    getSendingCodeInfo(sendingCodeId) {
      const self = this
      getSendingCodeInfo({ encryptId: sendingCodeId })
        .then(res => {
          console.log('136行', res)

          if (res.status) {
            const {
              sendProv,
              sendCity,
              sendCountry,
              sendAddress,
              sendName,
              sendMobile,
              creatorNickName,
              creatorHeadAddress,
              goodsTitle,
              quantity,
              weight,
              topayMoney,
              collectionMoney,
              insureMoney,
              downOrderType,
              pickupOptionDateType,
              schedulePickUpTimeRangeType
            } = { ...res.result }
            this.isOnSendCode = true
            this.downOrderType = downOrderType
            this.schedulePickUpTimeRangeType = schedulePickUpTimeRangeType
            this.pickupOptionDateType = pickupOptionDateType
            // 如果模板中有物品信息和增值需要带过来
            let goodsInfo = {}
            if (goodsTitle) {
              goodsInfo = {
                goodsType: goodsTitle,
                packageCount: 1,
                weight,
                daishouMoney: collectionMoney,
                baojiaMoney: insureMoney,
                daofuMoney: topayMoney
              }
              const getObjectInfo = this.getObjectInfo(goodsInfo)
              const modelGoodsInfo = { getObjectInfo, goodsInfo }
              this.modelGoodsInfo = modelGoodsInfo
            }
            if (sendProv) {
              self.setData({
                sendingCodeId,
                sendAddress: {
                  sendProv,
                  sendCity,
                  sendCountry,
                  sendAddress,
                  sendName,
                  sendMobile
                },
                inviter: creatorNickName,
                avatarUrl: creatorHeadAddress,
                hasSendAddress: true
                // sendCodeAddress: true
              })
            } else {
              self.setData({
                sendingCodeId,
                inviter: creatorNickName,
                avatarUrl: creatorHeadAddress
              })
            }
            const printer = {}
            printer.characteristic = {
              indicate: null,
              notify: null,
              read: null,
              write: null
            }
            printer.serviceId = null // 连接蓝牙
            printer.deviceId = res.result.deviceId
            printer.qrcodeId = res.result.printType === 2 ? res.result.qrcodeId : null
            printer.deviceLabel = res.result.printName
            printer.flag = res.result.printType === 1 ? 0 : res.result.printType
            this.printerInfo = printer
            this.isSetPrint = res.result.autoPrintStatus
            this.isOnSendCode = res.result.status === 1
            this.businessUserId = res.result.creator || ''
          } else {
            this.isOnSendCode = false
          }
        })
        .catch(err => {
          this.isOnSendCode = false
        })
    },

    /**
     * 添加寄件地址
     */
    addSendAddress() {
      if (this.downOrderType === 1) return
      uni.navigateTo({
        url: '/pagesActivity/newAddress/newAddress?mode=1&addressType=1'
      })
    },

    /**
     * 编辑寄件地址
     */
    editSendAddress() {
      if (this.downOrderType === 1) return
      const { sendProv, sendCity, sendCountry, sendAddress, sendName, sendMobile } = { ...this.sendAddress }
      const address = {
        province: sendProv,
        city: sendCity,
        district: sendCountry,
        address: sendAddress,
        name: sendName,
        phone: sendMobile
      }
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=6&addressType=2&address=${encodeURIComponent(
          JSON.stringify(address)
        )}`
      })
    },
    /**
     * 跳转到添加收件人页面
     */
    toAddReceiveInfo(e) {
      if (this.receive?.length >= 10) {
        uni.showToast({
          title: '收件人已满10条',
          icon: 'none',
          mask: true
        })
        return
      }
      const action = this.action
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=3&action=${action}`
      })
    },

    /**
     * 跳转到地址解析页面
     */
    toAddressAnalysis() {
      if (this.receive?.length >= 10) {
        uni.showToast({
          title: '收件人已满10条',
          icon: 'none',
          mask: true
        })
        return
      }
      const action = this.action
      uni.navigateTo({
        url: `/my/addressAnalysis/addressAnalysis?action=${action}`
      })
    },

    /**
     * 添加收件地址
     */
    addReceiveAddress() {
      const action = this.action
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=3&addressType=3&action=${action}`
      })
    },

    /**
     * 编辑收件地址
     */
    editReceiveAddress(index) {
      const { province, city, district, address, name, phone } = this.receive[index]
      const addresser = {
        province,
        city,
        district,
        address,
        name,
        phone,
        index
      }
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=2&addressType=5&address=${encodeURIComponent(
          JSON.stringify(addresser)
        )}`
      })
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    },
    onGoMyOrder() {
      uni.navigateTo({
        url: '/pagesPackage/myOrderList/index?from=setcode'
      })
    }
  }
}
</script>
<style lang="scss">
.container {
  padding-bottom: 220rpx;
}
.orderToBusTitle {
  box-sizing: border-box;
  width: 750rpx;
  margin: 20rpx 0 20rpx;
  padding: 0 30rpx;
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

.authPrinterTotol {
  width: 100%;
  /* margin: 0 auto 10px; */
  background-color: #fff;
  position: relative;
  padding-top: 80rpx;
  text-align: center;
  overflow: hidden;
}

.closePopup {
  position: absolute;
  right: 20rpx;
  top: 20rpx;
  font-size: 60rpx;
  padding: 0 25rpx;
  color: #ccc;
}

.authText {
  font-size: 36rpx;
  color: #333333;
  margin: 30rpx 0;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  background: #00bd64;
  color: #fff;
  margin: 50rpx auto 80rpx;
}

.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}

.orderToBusTitle .grayCircle {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  background-color: #cccccc;
  margin-right: 19rpx;
}

.orderToBusTitle .title {
  font-size: 28rpx;
  color: #333333;
}

.addressBox {
  width: 710rpx;
  min-height: 156rpx;
  border-radius: 10rpx;
  background-color: #fff;
  border: 1rpx solid #e6e6e6;
  margin: 0 auto;
  padding: 36rpx 28rpx 24rpx;
  border-radius: 24rpx;
  box-sizing: border-box;
}
.addresslist .addressBox {
  padding-bottom: 0;
}
.sendAddress {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-bottom: 20rpx;
}

.orderRow {
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.circleText {
  width: 46rpx;
  height: 46rpx;
  border-radius: 8rpx;
  color: #ffffff;
  font-size: 24rpx;
  text-align: center;
  line-height: 46rpx;
}
.addressMes {
  width: 510rpx;
  margin-left: 18rpx;
  font-size: 30rpx;
  color: #999999;
}
.adresstitle {
  font-size: 28rpx;
  color: #000000;
  line-height: 38rpx;
  margin-bottom: 10rpx;
}
.adressplace {
  font-size: 26rpx;
  font-weight: 400;
  color: #999999;
  line-height: 34rpx;
}
.y-line {
  width: 1px;
  height: 28rpx;
  background-color: #e6e6e6;
}
.opt {
  color: #333333;
  font-size: 28rpx;
  width: 130rpx;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  &.disable {
    color: #eeeeee;
  }
}
.editwrap {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 130rpx;
}

.editicon {
  width: 36rpx;
  height: 36rpx;
  background: url('https://fscdn.zto.com/fs8/M02/25/C4/CgRUnWONUB2AeevgAAAB6kj8HL0390.png') no-repeat;
  background-size: 100% 100%;
}
.editwrap .icon {
  width: 36rpx;
  height: 36rpx;
  margin-right: 30rpx;
}
.nameAndPhone {
  color: #333333;
  font-size: 28rpx;
}
.ellipsis-1 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
}
.name {
  color: #999999;
  font-size: 28rpx;
}
.usernamed {
  font-weight: bold;
  color: #000000;
  font-weight: 400;
  margin-right: 12rpx;
}
.ellipsis-2 {
  line-height: 34rpx;
  font-size: 24rpx;
}

.receiveAddress {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
}

.leaveMess {
  width: 654rpx;
  height: 68rpx;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  background: #f3f3f3;
  border-radius: 34rpx;
  padding: 0 30rpx;
  margin: 0 auto;
  margin-top: 24rpx;
  box-sizing: border-box;
}
.remark {
  color: #333333;
  font-size: 26rpx;
}
.rowLine {
  width: 650rpx;
  border-bottom: 1px solid #d9d9d9;
}

.weui-input {
  width: 516rpx;
  color: #333333;
  font-size: 26rpx;
  height: 48rpx;
  line-height: 48rpx;
  border: none;
  outline: none;
  margin-left: 20rpx;
}
.weui-input::-webkit-input-placeholder {
  color: #f3f3f3;
}

.bottonView {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background-color: #fff;
  z-index: 99;
  .print-info {
    padding: 26rpx 30rpx;
    .column {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .column-left {
        font-size: 26rpx;
        color: #434a6b;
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
          color: #00162e;
          display: flex;
          align-items: center;
          font-weight: 500;
          &.dis-connect {
            color: #eb2a33;
          }
          .no-print {
            color: #c2c4c8;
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
  }
  .bottom-list {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 30rpx 70rpx;
    box-sizing: border-box;
  }
}

.imediateOrder {
  width: 434rpx;
  height: 88rpx;
  line-height: 88rpx;
  color: #ffffff;
  background-color: #0659ee;
  border-radius: 44rpx;
  font-size: 32rpx;
}
.myOrder {
  display: inline-block;
  width: 226rpx;
  height: 88rpx;
  line-height: 88rpx;
  background: #ffffff;
  border-radius: 44rpx;
  border: 2rpx solid #0659ee;
  text-align: center;
  color: #0659ee;
  font-size: 32rpx;
}
.emptyResult {
  width: 100%;
  padding-top: 360rpx;
}
.emptyImage {
  display: block;
  width: 260rpx;
  height: 260rpx;
  margin: 0 auto;
}
.emptyText {
  width: 100%;
  font-size: 28rpx;
  color: #666666;
  line-height: 40rpx;
  margin-top: 32rpx;
  text-align: center;
}
.totalnum {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 710rpx;
  font-size: 28rpx;
  color: #333333;
  margin: 0 auto;
  border-radius: 24rpx 24rpx 0 0;
  background: #ffffff;
  padding: 24rpx 28rpx 8rpx;
  box-sizing: border-box;
}
.totalnum text {
  display: inline-block;
  line-height: 38rpx;
}
.totalnums {
  width: 510rpx;
}
.goadress {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.adressbook {
  display: inline-block;
  padding-left: 28rpx;
  font-size: 28rpx;
}
.addresslist {
  width: 710rpx;
  border-radius: 0 0 24rpx 24rpx;
  background: #ffffff;
  margin: 0 auto;
  padding-bottom: 24rpx;
}
.addresslist .addressBox {
  border: 0;
}
.addresslist .addressBox:nth-child(1) {
  padding-top: 15rpx;
}
.add-receive-list {
  margin: 20rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  .add-receive-single {
    width: 353rpx;
    margin: 30rpx 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-right: 2rpx solid #e6e6e6;
    .add-receive-single-image {
      width: 34rpx;
      height: 34rpx;
    }
    .add-receive-single-text {
      padding-left: 12rpx;
      font-size: 28rpx;
      font-weight: 500;
      color: #999999;
    }
  }
  .add-receive-mul {
    width: 355rpx;
    margin: 30rpx 0;
    display: flex;
    align-items: center;
    justify-content: center;
    .add-receive-mul-image {
      width: 34rpx;
      height: 34rpx;
    }
    .add-receive-mul-text {
      padding-left: 12rpx;
      font-size: 28rpx;
      font-weight: 500;
      color: #999999;
    }
  }
}
.explain-popup-root {
  border-radius: 10rpx;
}

.explain-popup {
  width: 540rpx;
  height: 707.8rpx;
  display: flex;
  flex-direction: column;
}

.explain-popup .title {
  font-size: 32rpx;
  line-height: 32rpx;
  color: #333;
  margin-top: 39rpx;
  margin-bottom: 63rpx;
  margin-left: 127rpx;
  margin-right: 127rpx;
}

.explain-popup .close {
  position: absolute;
  right: 26rpx;
  top: 24rpx;
}

.explain-popup .explain-info {
  font-size: 28rpx;
  line-height: 32rpx;
  color: #333;
  display: flex;
  flex-direction: row;
}

.explain-popup .explain-info .label {
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #0659ee;
  margin-left: 40rpx;
  margin-right: 20rpx;
  color: #fff;
  font-size: 22rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.explain-popup .explain-info .text {
  width: 389rpx;
  text-align: justify;
}

.explain-popup .address-explain {
  width: 448rpx;
  height: 168rpx;
  margin: 30rpx 40rpx;
}
.tips {
  display: flex;
  align-items: center;
  width: 710rpx;
  margin: 0 auto;
  margin-top: 20rpx;
  .tips-icon {
    margin-right: 6rpx;
    width: 28rpx;
    height: 28rpx;
  }
  span {
    height: 40rpx;
    font-size: 26rpx;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #999999;
    line-height: 40rpx;
  }
}
.diviceLine {
  display: block;
  width: 710rpx;
  height: 48rpx;
  background-image: url('https://fscdn.zto.com/fs21/M00/1B/04/CgRRhGOW1iSAOIh5AAAICBhsTys050.png');
  background-size: 100% 100%;
  background-position: 100% 100%;
  background-repeat: no-repeat;
  margin: 0 auto;
  margin-top: -2rpx;
  margin-bottom: -2rpx;
}
.goodsinfowrap {
  width: 100%;
  height: 88rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-right: 30rpx;
  margin-top: 20rpx;
  box-sizing: border-box;
  position: relative;
  .goodsinfoinner {
    display: flex;
    justify-content: flex-start;
    align-items: center;
  }
  .label {
    width: 176rpx;
    color: #333;
    font-weight: 500;
    font-size: 24rpx;
  }
  .ellipsis-1 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
  }
  .changeGoods {
    font-size: 24rpx;
    color: #999da3;
  }
  .serviceAndIncrement {
    color: #333333;
    font-size: 24rpx;
  }
}
</style>
