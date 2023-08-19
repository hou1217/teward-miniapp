<template>
  <block>
    <view v-if="isOnSendCode" class="container">
      <view class="orderToBusTitle">
        <!-- <view class="grayCircle"></view> -->
        <image :src="avatarUrl" class="grayCircle" />
        <text class="title">{{ inviter }} 邀请您填写订单信息</text>
      </view>
      <view v-if="!sendCodeAddress" class="sendAddress addressBox">
        <view class="circleText" style="background: #0659EE">寄</view>
        <view v-if="!sendAddress.sendAddress" class="addressMes noMes" @tap="addSendAddress">
          <view class="adresstitle">填写寄件地址</view>
          <view class="adressplace">点击输入/粘贴地址填写</view>
        </view>
        <view v-else class="addressMes hasMes" @tap="editSendAddress">
          <view class="name ellipsis-1"
            ><text class="usernamed">{{ sendAddress.sendName }}</text
            >{{ sendAddress.sendMobile }}</view
          >
          <view class="ellipsis-2" style="margin-top: 14rpx"
            >{{ sendAddress.sendProv + '-' + sendAddress.sendCity + '-' + sendAddress.sendCountry
            }}{{ sendAddress.sendAddress }}</view
          >
        </view>
        <view class="y-line"></view>
        <text class="opt" @tap="toSendAddressBook">地址簿</text>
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
            <view class="leaveMess">
              <text class="remark">备注</text>
              <input
                v-model="item.remark"
                class="weui-input"
                type="text"
                placeholder-style="color: #d9d9d9"
                maxlength="15"
                placeholder="留言给对方"
              />
            </view>
          </view>
        </view>
      </view>

      <view class="add-receive-list">
        <view class="add-receive-single" @tap="toAddReceiveInfo">
          <image class="add-receive-single-image" src="/pagesPackage/static/image/newOrder/tianjia@2x.png"></image>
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
        <image src="/pagesPackage/static/image/tishi@2x.png" class="tips-icon"></image>
        <span>地址识别说明和示例</span>
      </view>

      <view class="bottonView">
        <text class="myOrder" @click="onGoMyOrder">我的订单</text>
        <button class="imediateOrder" @tap="addSendingCodeOrder">立即下单 （{{ receive.length }}）</button>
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
  </block>
</template>

<script>
import vanPopup from '@/components/popup/index'
import iPopup from '@/components/popup/index'
import {
  addSendingCodeOrder,
  getSendingCodeInfo,
  wxGetUserInfo,
  login,
  miniappLogin,
  wxLogin
} from '../../utils/service'

const app = getApp()
export default {
  components: {
    vanPopup,
    iPopup
  },
  data() {
    return {
      inviter: '',
      avatarUrl: '',
      sendCodeAddress: false,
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
      sendCodeType: ''
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const { sendingCodeId, sendCodeType } = { ...options }
    console.log(options)
    this.sendingCodeId = sendingCodeId
    this.sendCodeType = sendCodeType
    if (sendingCodeId) {
      this.getSendingCodeInfo(sendingCodeId)
    }
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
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
      let receives = [
        {
          name: receiveName,
          phone: receiveMobile,
          province: receiveProv,
          city: receiveCity,
          district: receiveCountry,
          address: receiveAddress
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

    this.wxUser = uni.getStorageSync('shareUserInfo')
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

    handleUserAuth() {
      if (!app.globalData.store.getters || !app.globalData.store.getters.userInfo) {
        wxGetUserInfo().then(res => {
          if (!res) {
            this.setData({
              authVisible: true
            })
            return false
          }
          wxLogin()
            .then(res => miniappLogin(res))
            .then(res => {
              if (!res) {
                uni.showModal({
                  title: '温馨提示',
                  content: '登录后才可进行更多操作，请登录',
                  cancelText: '暂不登录',
                  confirmText: '立即登录',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    uni.hideLoading()

                    if (res.confirm) {
                      uni.navigateTo({
                        url: '/pages/authorization/authorization'
                      })
                    } else if (res.cancel) {
                      //
                    }
                  }
                })
                return false
              }

              return true
            })
        })
        return false
      }

      return true
    },

    /**
     * 跳转到寄件地址薄
     */
    toSendAddressBook() {
      if (!this.handleUserAuth()) {
        return
      }

      uni.navigateTo({
        url: '/pagesPackage/sendAddressBook/sendAddressBook?mode=8'
      })
    },

    /**
     * 跳转到收件地址薄
     */
    toReceviceAddressBook() {
      if (!this.handleUserAuth()) {
        return
      }

      uni.navigateTo({
        url: '/pagesPackage/receiveAddressBook/receiveAddressBook?mode=1'
      })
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
     * 寄件码寄件 下单
     */
    addSendingCodeOrder() {
      if (!this.handleUserAuth()) {
        return
      }
      if (this.wxUser) {
        this.sureOrder()
      } else {
        uni.getUserProfile({
          desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
          success: res => {
            console.log(res)
            this.wxUser = res.userInfo
            uni.setStorageSync('shareUserInfo', res.userInfo)
            this.sureOrder()
          },
          fail: res => {
            uni.setStorageSync('shareUserInfo', null)
            console.log(res)
          }
        })
      }
    },
    sureOrder() {
      const params = this.hasAddressMes()
      if (!params) {
        uni.showToast({
          title: '请输入完整的收寄信息',
          icon: 'none',
          mask: true
        })
      } else {
        const { avatarUrl, nickName } = { ...this.wxUser }
        params.headAddress = avatarUrl
        params.nickName = nickName
        addSendingCodeOrder(params)
          .then(res => {
            console.log(res)

            if (res.status) {
              uni.showToast({
                title: '订单创建成功',
                icon: 'none',
                duration: 1500
              })
              setTimeout(() => {
                uni.navigateTo({
                  url: `/pagesPackage/orderToBus/page/submitSuccess/submitSuccess?submitNum=${this.receive.length}`
                })
              }, 1500)
            } else {
              uni.showToast({
                title: res.message,
                icon: 'none'
              })
            }
          })
          .catch(err => {
            console.error(err)
          })
      }
    },
    hasAddressMes() {
      const { sendProv, sendCity, sendCountry, sendAddress, sendName, sendMobile } = { ...this.sendAddress }
      const { sendingCodeId } = { ...this }

      if (this.receive.length <= 0) {
        return false
      }
      const recieveAddresses = this.receive.map(ele => {
        const { goodsType, weight, packageCount, address, city, district, id, name, phone, province, remark } = ele
        return {
          receiveAddress: address,
          receiveCity: city,
          receiveCountry: district,
          receiveMobile: phone,
          receiveName: name,
          receiveProv: province,
          remark
        }
      })

      if (!sendProv || !sendCity || !sendCountry || !sendAddress || !sendName || !sendMobile) {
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

    /**
     * 根据 寄件码id获取寄件信息
     * @param sendingCodeId
     */
    getSendingCodeInfo(sendingCodeId) {
      const self = this
      getSendingCodeInfo({
        request: JSON.stringify({ encryptId: `${sendingCodeId}` })
      })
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
              creatorHeadAddress
            } = { ...res.result }
            this.isOnSendCode = true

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
                hasSendAddress: true,
                sendCodeAddress: true
              })
            } else {
              self.setData({
                sendingCodeId,
                inviter: creatorNickName,
                avatarUrl: creatorHeadAddress
              })
            }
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
      uni.navigateTo({
        url: '/pagesPackage/newAddress/newAddress?mode=1&addressType=1'
      })
    },

    /**
     * 编辑寄件地址
     */
    editSendAddress() {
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
        url: `/pagesPackage/newAddress/newAddress?mode=6&addressType=2&address=${encodeURIComponent(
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
      uni.navigateTo({
        url: '/pagesPackage/newAddress/newAddress?mode=3'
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
      uni.navigateTo({
        url: '/my/addressAnalysis/addressAnalysis'
      })
    },

    /**
     * 添加收件地址
     */
    addReceiveAddress() {
      uni.navigateTo({
        url: '/pagesPackage/newAddress/newAddress?mode=3&addressType=3'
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
        url: `/pagesPackage/newAddress/newAddress?mode=2&addressType=5&address=${encodeURIComponent(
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
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background-color: #fff;
  padding: 20rpx 30rpx 70rpx;
  box-sizing: border-box;
  z-index: 99;
}

.imediateOrder {
  width: 434rpx;
  height: 88rpx;
  line-height: 88rpx;
  color: #ffffff;
  background-color: #0659ee;
  border-radius: 44rpx;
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
</style>
