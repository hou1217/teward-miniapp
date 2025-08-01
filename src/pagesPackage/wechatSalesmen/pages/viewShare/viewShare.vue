<template>
  <view class="container">
    <view class="send-main-container">
      <view class="panel">
        <view v-if="name" class="salesmen">
          <image class="avatar" :src="avatar"></image>
          <view class="nickName">{{ name }}</view>
          <view class="nameprompt">邀请您下单</view>
        </view>
      </view>
      <view class="panel">
        <shop-list :list="list"></shop-list>
      </view>

      <view class="panel">
        <receiver-info
          ref="receiverInfo"
          sourceType="receiver"
          :hideAddService="downOrderType == 1"
          :receivers="receivers"
          @info="toEditReceiveInfo"
          @book="toReceiveAddressBook"
          @delete="removeReceiver"
          @remark="editRemark"
          @addReceiver="toAddReceiveInfo"
          @recorgonize="toAddressAnalysis"
          @goObjectInfo="goObjectInfo"
        ></receiver-info>
      </view>
    </view>

    <!-- <view class="rec-box">
      <i-address-card class="receive"
                      logoText="收"
                      from="viewShare"
                      :address="receive[0]"
                      @info="toEditReceiveInfo"
                      @book="toReceiveAddressBook"
                      @remark="editRemark" />
    </view> -->
    <!-- <view class="propty"
          v-if="binding">温馨提示：绑定手机号后下单，可以查看跟踪订单信息</view> -->
    <!-- <cover-view class="btn-box"
                v-if="!authVisible">
      <cover-view class="count">共计 {{ totalNum }} 件</cover-view>
      <button class="btn"
              type="primary"
              @tap.stop.prevent="orderFunc">立即下单</button>
    </cover-view> -->
    <footer-submit
      :authVisible="authVisible"
      :receivers="receivers"
      :submitDisable="!canSubmit"
      @myOrders="myOrders"
      @orderFunc="orderFunc"
    ></footer-submit>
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
  </view>
</template>

<script>
import iAddressCard from '../../../components/addressCard/index'
import vanPopup from '@/components/popup/index'
import shopList from '../../../components/shopList/shopList'
import receiverInfo from '../../../components/receiverInfo/receiverInfo'
import footerSubmit from '@/pagesPackage/components/footerSubmit/footerSubmit'
import { bbkAddOrder, wxGetUserInfo } from '@/utils/service.js'
import { dto } from '@/utils/userDto'
import { isAllFullS } from '@/utils/validateInfo'
import iIcon from '@/components/icon/index'
import { batchPreTakeBillApi, batchPreTakeBillResultApi } from '@/api/billActivity/activityApi'

const utils = require('@/utils/util.js')

const app = getApp()
export default {
  components: {
    iAddressCard,
    vanPopup,
    shopList,
    receiverInfo,
    footerSubmit,
    iIcon
  },
  data() {
    return {
      downOrderType: 2,
      schedulePickUpTimeRangeType: '',
      name: 'viewShare',
      pageName: 'viewShare',
      avatar: 'https://fscdn.zto.com/fs21/M01/17/62/CgRRhGOWydiAfP_iAAAPuOEyCr0967.jpg',
      autoHeight: true,
      shevlesCode: '',
      isEmpty: true,
      list: [],
      addList: [],
      isFlag: false,
      receive: [
        {
          goodsType: '生活用品',
          packageCount: 1,
          weight: 1,
          remark: '',
          getObjectInfo: '1单1kg',
          goodsInfo: { weight: 1, goodsType: '', packageCount: 1 }
        }
      ],

      addBoxs: [],
      totalNum: 0,
      remark: '',
      android: false,
      newUser: false,

      // 新老用户标识
      // 授权弹框
      authVisible: false,
      wxUser: null,
      boxs: '',
      binding: '',
      canSubmit: false,
      modelGoodsInfo: {
        getObjectInfo: '1单1kg',
        goodsInfo: { weight: 1, goodsType: '', packageCount: 1 }
      }, // 默认物品信息
      businessUserId: ''
    }
  },
  computed: {
    receivers() {
      const { receive } = this
      return JSON.parse(JSON.stringify(receive))
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    uni.setNavigationBarTitle({
      title: '邀请下单'
    })
    this.businessUserId = options.businessUserId || ''
    this.setData({
      shevlesCode: options.shevlesCode,
      schedulePickUpTimeRangeType: options?.schedulePickUpTimeRangeType,
      downOrderType: options?.downOrderType
    })
    console.log('打开分享下单页面传递的参数', options)

    if (!this.handleUserAuth()) {
      return
    }

    this.bindData(this)
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.wxUser = uni.getStorageSync('shareUserInfo')
    const pages = getCurrentPages()
    const currPage = pages[pages.length - 1]
    if (currPage.data.receive == undefined || currPage.data.receive == '') {
    } else {
      console.log('----receive:', currPage.data.receive)
      this.receive = JSON.parse(JSON.stringify(currPage.data.receive))
      this.isEmpty = currPage.data.isEmpty
    }
    this.canSubmit = this.validateOrderInfo()
    this.onShowClone3389()
  },
  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {
    app.globalData.shareRecList = {}
    app.globalData.goodsNum = []
    uni.removeStorageSync('shareAddr')
    uni.removeStorageSync('totalNum')
  },
  onShareAppMessage() {
    return {
      title: `${this.name} 邀请您下单`,
      imageUrl: 'https://fscdn.zto.com/fs21/M02/73/11/CgRRhWOX5qiAfoomABJjCoYhLys099.png',
      path: `/pages/index/index?shevlesCode=${this.shevlesCode}`
    }
  },
  methods: {
    /**
     * 生命周期函数--监听页面显示
     */
    async onShowClone3389() {
      const that = this
      uni.getSystemInfo({
        success(res_p) {
          if (res_p.system.indexOf('Android') >= 0) {
            that.setData({
              android: true
            })
          }
        }
      })
    },

    goObjectInfo(obj) {
      const { index, item } = obj

      uni.navigateTo({
        url: `/pagesPackage/objectInfo/objectInfo?from=viewShare&index=${index}&goodsInfo=${encodeURIComponent(
          JSON.stringify(item.goodsInfo)
        )}&businessUserId=${this.businessUserId}&downOrderType=${this.downOrderType}`
      })
    },
    // 预览图片
    showShopImage(e) {
      const current = e.currentTarget.dataset.src
      uni.previewImage({
        current,
        // 当前显示图片的http链接
        urls: [current] // 需要预览的图片http链接列表
      })
    },

    // 登录判断
    handleUserAuth() {
      if (!app.globalData.store.getters.mobile) {
        wxGetUserInfo().then(res => {
          if (!res) {
            this.setData({
              authVisible: true
            })
            return false
          }
          return true
        })
      }

      return true
    },

    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        console.log('用户拒绝授权')
        return
      }

      wxGetUserInfo().then(() => {
        this.onShowClone3389({})
      })
      this.bindData(this)
      this.closeAuthPopup()
    },

    // 关闭授权弹窗
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },

    // 修改备注
    editRemark(val) {
      // console.log('---editRemark:', val);
      const { e, index } = val
      this.$set(this.receive[index], 'remark', e.detail.value)
    },
    // 删除收件人
    removeReceiver(e) {
      const { receive } = this
      if (Array.isArray(receive) && receive.length > 1 && receive.length > e.index) {
        receive.splice(e.index, 1)
        this.receive = JSON.parse(JSON.stringify(receive))
      }
    },
    /**
     * 跳转到编辑收件人信息页面
     */
    toEditReceiveInfo(e) {
      const index = e.index
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=2&index=${index}&address=${encodeURIComponent(
          JSON.stringify(this.receive[index])
        )}`
      })
    },

    /**
     * 跳转到收件人地址簿页面
     */
    toReceiveAddressBook() {
      if (!this.handleUserAuth()) return
      uni.navigateTo({
        url: '/pagesActivity/receiveAddressBook/receiveAddressBook?mode=1'
      })
    },

    async bindData(that) {
      // 获取分享的内容
      try {
        console.log('app.globalData,', app.globalData)
        const res = await app.globalData.getPreloadData('share')
        console.log('app.globalData res,', res)
        const array = res.result.shevlesLineDTOList
        console.log(array)
        var temp = []
        this.$nextTick(() => {
          this.shevlesCode = this.shevlesCode
          this.name = res.result.wechatSellerNick
          this.avatar = res.result.wechatSellerPhoto
        })
        var goodsNum = []

        for (var i = 0; i < array.length; i++) {
          temp.push({
            productDescription: array[i].productDescription,
            productImage: array[i].productImage,
            productName: array[i].productName,
            productPrice: utils.price(`${array[i].productPrice}`),
            productId: array[i].productId,
            shevlesLineid: array[i].shevlesLineid,
            num: app.globalData.goodsNum.length === 0 ? 0 : app.globalData.goodsNum[i]
          })

          if (app.globalData.goodsNum.length === 0) {
            goodsNum.push(1)
          }
        }

        if (app.globalData.goodsNum.length === 0) {
          app.globalData.goodsNum = goodsNum
        } else {
          app.globalData.goodsNum = app.globalData.goodsNum
        }

        this.setData({
          list: temp,
          totalNum: temp.length
        })
        uni.getStorage({
          key: 'totalNum',
          success(res) {
            if (res.totalNum) {
              that.setData({
                totalNum: res.totalNum
              })
            }
          }
        })
      } catch (e) {
        console.log('获取分享的内容catch：', e)
      }
    },

    /**
     * 添加商品
     */
    addGoodsFunc() {
      const array = this.addList
      array.push({
        name: '',
        num: 1
      })
      const len = array.length - 1
      this.setData({
        addList: array,
        totalNum: this.totalNum + 1
      })
    },

    /**
     * 输入商品名称
     */
    inputFunc(e) {
      const id = parseInt(e.currentTarget.id)
      const value = e.detail.value
      this.addList[id].name = value
    },

    /**
     * 编辑收件/已绑手机号展示收件列表
     */
    onEditRec() {
      uni.setStorageSync('totalNum', this.totalNum)
      uni.navigateTo({
        url: '/pagesActivity/sendAddressBook/sendAddressBook?mode=3'
      })
    },
    /**
     * 跳转到添加收件人页面
     */
    toAddReceiveInfo(e) {
      if (Array.isArray(this.receive) && this.receive.length >= 10) {
        uni.showToast({
          title: '收件人已满10条，添加失败',
          icon: 'none',
          mask: true
        })
        return
      }
      uni.navigateTo({
        url: '/pagesActivity/newAddress/newAddress?mode=3'
      })
    },

    /**
     * 跳转到地址解析页面
     */
    toAddressAnalysis() {
      if (Array.isArray(this.receive) && this.receive.length >= 10) {
        uni.showToast({
          title: '收件人已满10条，添加失败',
          icon: 'none',
          mask: true
        })
        return
      }
      uni.navigateTo({
        url: '/my/addressAnalysis/addressAnalysis'
      })
    },

    /**
     * 我的订单
     */
    myOrders() {
      const url = `${this.$urls.MY_ORDER_LIST}?from=invite`
      console.log('--url:', url)
      uni.navigateTo({
        url
      })
    },

    /**
     * 校验订单信息是否完整
     */
    validateOrderInfo() {
      // 校验收件人信息
      const receive = this.receive
      for (let i = 0; i < receive.length; i++) {
        const obj = receive[i]
        if (!isAllFullS(obj)) {
          return false
        }
      }
      return true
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
     * 立即下单
     */
    async orderFuncSure() {
      const that = this
      // const recList = that.receive;
      // const list = that.list;
      // const addList = that.addList;
      const array = []
      // let orderLines = [];
      const isFull = this.validateOrderInfo()
      console.log('---isFull:', isFull)
      if (!isFull) {
        uni.showModal({
          title: '提示',
          content: '请完善收件人信息',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      const orders = this.receive.map(item => {
        const goods = item.goodsInfo
        return {
          buyerName: item.name,
          buyerProvince: item.province,
          buyerCity: item.city,
          buyerCountry: item.district.length === 0 ? ' ' : item.district,
          buyerAddress: item.address,
          buyerMobile: item.phone,
          buyerPhone: item.phone,
          buyerMessage: item.remark,
          parcelNumber: goods.packageCount,
          parcelWeight: goods.weight,
          orderIncrementInfo: {
            collectionMoney: goods.daishouMoney || null,
            freightMoney: goods.baojiaMoney || null,
            topayMoney: goods.daofuMoney || null
          }
        }
      })
      // console.log('---list:', that.list)
      for (let i = 0; i < that.list.length; i++) {
        const temp = that.list[i]
        array.push({
          productId: temp.productId,
          productName: temp.productName,
          status: 1,
          productDescription: temp.productDescription,
          price: temp.productPrice,
          quantity: 1,
          productImage: temp.productImage
        })
      }

      const param = {
        recieveInfosList: JSON.stringify(orders),
        goodsList: JSON.stringify(array),
        receiveNickName: that.wxUser.nickName,
        receiveHeadPic: that.wxUser.avatarUrl,
        buyerOpenId: dto.getUserDto.openid,
        shevlesCode: that.shevlesCode
      }
      if (this.downOrderType) {
        param.downOrderType = this.downOrderType
        param.pickupOptionDateType = this.downOrderType == 1 ? 1 : ''
        param.schedulePickUpTimeRangeType = this.downOrderType == 1 ? this.schedulePickUpTimeRangeType : ''
      }

      try {
        const res = await bbkAddOrder(param)
        console.log('12313', res)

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
                    isFlag ? '管家钱包-优惠寄运费余额不足，' : ''
                  }订单已下单未打印，请联系店家打单`,
                  confirmText: '知道了',
                  showCancel: false,
                  success: res => {}
                })
                fail = true
              }
              const errMsgList = result.errorList.filter(item => item.message.indexOf('优惠寄运费余额不足') > -1)
              const failReason = result.errorList.map(item => `[${item.orderCode}]:${item.message}`) || []

              if (result.errorList && result.errorList.length > 0) {
                uni.showModal({
                  title: '取号失败',
                  content: `打印成功${result.successList ? result.successList.length : 0}条,失败${
                    result.errorList ? result.errorList.length : 0
                  }条。\n订单已下单未打印，请联系店家打单。\n失败原因：\n ${
                    failReason.length > 0 ? failReason.join('\n') : ''
                  }`,
                  confirmText: '知道了',
                  showCancel: false,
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
              uni.hideLoading()
            }
          }
          if (fail) return
          uni.hideLoading()
          uni.redirectTo({
            url: `/pagesPackage/wechatSalesmen/pages/orderSuccess/orderSuccess?from=invite&orderLines=${encodeURIComponent(
              JSON.stringify(res.result.inviteOrders)
            )}&shevles=${encodeURIComponent(JSON.stringify(that.shevlesCode))}`
          })
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      } catch (e) {
        console.warn('下单catch：', e)
      }
    },
    /**
     * 下单
     */
    orderFunc() {
      this.handleUserAuth()
      if (this.wxUser) {
        this.orderFuncSure()
      } else {
        // uni.navigateTo({
        //   url: '/pagesPackage/center/page/nickAndPhoto/index'
        // });
        // return
        uni.getUserProfile({
          desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
          success: res => {
            console.log(res)
            this.wxUser = res.userInfo
            uni.setStorageSync('shareUserInfo', res.userInfo)
            this.orderFuncSure()
          },
          fail: res => {
            uni.setStorageSync('shareUserInfo', null)
            console.log(res)
          }
        })
      }
    },

    /**
     * 增加商品数量
     */
    addGoodsNumFunc(e) {
      const index = parseInt(e.currentTarget.id)

      const _type = e.currentTarget.dataset.type === 'true'

      if (_type) {
        this.list[index].num = this.list[index].num + 1
        this.setData({
          totalNum: this.totalNum + 1
        })
        app.globalData.goodsNum[index] = this.list[index].num
      } else {
        this.addList[index].num = this.addList[index].num + 1
        this.setData({
          totalNum: this.totalNum + 1
        })
      }
    },

    /**
     * 减少商品数量
     */
    reduceGoodsNumFunc(e) {
      const array = this.addList
      const index = parseInt(e.currentTarget.id)

      const _type = e.currentTarget.dataset.type === 'true'

      if (_type) {
        if (this.list[index].num === 0) {
          return
        }

        this.list[index].num = this.list[index].num - 1

        this.setData({
          totalNum: this.totalNum - 1
        })
        app.globalData.goodsNum[index] = this.list[index].num
      } else {
        // 减少新添加商品的数量
        if (array[index].num === 1) {
          array.splice(index, 1)
          this.setData({
            addList: array,
            totalNum: this.totalNum - 1
          })
          return
        }

        this.addList[index].num = this.addList[index].num - 1

        this.setData({
          totalNum: this.totalNum - 1
        })
      }
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    }
  }
}
</script>
<style lang="scss" scoped>
@import './viewShare.scss';
</style>
