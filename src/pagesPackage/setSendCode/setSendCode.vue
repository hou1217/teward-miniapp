<template>
  <block>
    <view class="container">
      <view class="imgboxwrap">
        <view class="imgBox">
          <view class="sendcodemanage">
            <view class="selctMode" @click="onSelectMode">
              <text>鲜花市场</text>
              <image src="https://fscdn.zto.com/fs41/M06/6E/6D/CgRReWaLebmACltHAAACwy-YQes922.png"></image>
            </view>
            <view class="btnwrap">
              <view class="addbtn" @click="onAddModel">
                <image src="https://fscdn.zto.com/fs41/M07/00/03/CgRRbWaLeOeAHil7AAAFuGR8syg405.png"></image>
                <text>添加</text>
              </view>
              <view class="addbtn" @click="onManageModel">
                <image src="https://fscdn.zto.com/fs41/M0A/00/03/CgRRbWaLeOyAWHH6AAAG0573iZ8141.png"></image>
                <text>管理</text>
              </view>
            </view>
          </view>
          <view class="diviceLine"></view>
          <view class="headertopwrap">
            <view class="sendCodeimg">
              <image :src="codeImg" class="dimensionCode"></image>
            </view>
            <view class="sendAdresswrap">
              <view class="sendtext">寄</view>
              <view v-if="detailAddress">
                <view class="setPersionMes" @tap="setSendPersonMes">
                  <text class="sendname">{{ sendAddressMes.name }}</text>
                  <text class="editicon"></text>
                </view>
                <view class="setPersionMes" @tap="setSendPersonMes">
                  <text class="sendadress">{{
                    sendAddressMes.province + sendAddressMes.city + sendAddressMes.district + sendAddressMes.address
                  }}</text>
                </view>
              </view>
              <view v-else class="setPersionMes" @tap="setSendPersonMes">
                <text>设置寄件人信息生成二维码</text>
                <text class="editicon"></text>
              </view>
            </view>
          </view>
          <view class="codeSendStatewrap">
            <view class="codeSendState">
              <text class="ststetext">寄件码状态</text>
              <view class="switchstate">
                <view class="blank" @tap="asyncChangeState"></view>
                <text class="statetext" :class="{ stateactive: codeSendState }">{{
                  codeSendState ? '接单中' : '暂停接单'
                }}</text>
                <switch class="switchclass" :checked="codeSendState" color="#0659EE" disabled></switch>
              </view>
            </view>
          </view>
        </view>
        <view class="bottomwraps"></view>
      </view>
      <switch checked style="opacity: 0;zoom: 0.5;" />
      <view class="useHelp" @tap="toUseHelp">
        <text class="helpText">寄件码使用帮助</text>
        <text class="ico"></text>
      </view>
      <view class="btnBox" :class="isHightScreen ? 'fixbtoom' : ''">
        <button class="btn saveImage" @tap="saveImage">保存</button>

        <button v-if="wxUer" class="btn saveImage" open-type="share">分享</button>
        <button v-else class="btn saveImage" @click="getShareUserInfo">分享</button>
        <button class="btn shareDimensionCode" @click="showPrint">打印</button>
      </view>
    </view>

    <canvasdrawer :painting="painting" @getImage="eventGetImage" />
    <privacy-pop></privacy-pop>
    <print-code v-if="printPopVisible" ref="printPop" :info="info" @close="printClose"></print-code>
    <!-- <view style="position: fixed;top: 60rpx;left: 0;z-index: 999;width: 100%;display: flex;">
            <input type="text" style="border: 2rpx solid blue;background: #f7b2e5;width: 80%;" v-model="shareCode"><text style="margin-left: 20rpx;" @tap="goRealName()">GO</text>
        </view> -->
    <zto-select-radio ref="selectModel" :list="modelList" @change="modelChange"></zto-select-radio>
  </block>
</template>

<script>
import canvasdrawer from '../components/canvasdrawer/canvasdrawer'
import {
  getSendingCodeByUser,
  generateSendingCode,
  base64src,
  getSendingCodeForSet,
  sendCodeStatus
} from '../../utils/service'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import PrintCode from './page/printSendCode/printSendCode.vue'
import { querySendCodeListApi } from '@/api/optimize/optimize'
import chargeItem from '../../../dist/dev/mp-weixin/my/goShopSendList/components/chargeItem/chargeItem'

const app = getApp()
const helpUrl =
  'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247484056&idx=2&sn=1b170ca2b9e7298ea0a9dcaf7b88398b&chksm=ebe5da24dc9253325ab774f0fd26f240c33ea030da107b928da5e3b4536f72a9fe7c2f8bc0f4&token=274227264&lang=zh_CN#rd'
let timeCompute = 0
export default {
  components: {
    PrivacyPop,
    canvasdrawer,
    PrintCode
  },
  data() {
    return {
      printPopVisible: false,
      codeImg: '',
      base64Data: '',
      painting: '',
      cardImageUrl: '',
      detailAddress: '',
      sendCodeType: '',
      sendCodeId: '',
      setStatus: false,
      sendAddressMes: {
        province: null,
        city: null,
        district: null,
        address: null,
        name: null,
        phone: null
      },
      wxUer: null,
      codeSendState: true,
      isHightScreen: false,
      shareCode: '',
      isNeedCheckAdress: true,
      isBackCheck: false,
      info: '',
      modelList: [],
      currentModel: {}
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.wxUer = uni.getStorageSync('shareUserInfo')
    // this.getSendingCodeByUser()
    uni.getSystemInfo({
      success: res => {
        if (res.windowHeight > 650) {
          this.isHightScreen = true
        }
      }
    })
    this.isBackCheck = false
    this.queryModelList()
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.wxUer = uni.getStorageSync('shareUserInfo')
    const pages = getCurrentPages()
    const currPage = pages[pages.length - 1]
    // if (currPage.data.sendAddressMes === undefined || currPage.data.sendAddressMes === '') {
    // } else {
    //   this.sendAddressMes = currPage.data.sendAddressMes
    //   this.setStatus = currPage.data.setStatus
    // }
    const { sendAddressMes, setStatus } = currPage.data
    if (sendAddressMes?.province) {
      this.sendAddressMes = sendAddressMes
      this.setStatus = setStatus
      this.isNeedCheckAdress = false
      this.firstCreateSendCode()
    }

    // 去了地址本页面后没有选择地址，回来后需要再次校验
    // if (this.isBackCheck) this.checkHadAdress()
    this.isBackCheck = true
  },
  onUnload() {
    this.isNeedCheckAdress = true
  },
  /**
   * 分享寄件码 - 链接
   * @returns {{path: string, imageUrl: string, title: string}}
   */
  onShareAppMessage() {
    return {
      title: `${this.wxUer.nickName} 邀请您下单`,
      imageUrl: 'https://fscdn.zto.com/fs8/M00/E9/0D/CgRfYWOYEpCAc-fUAAU0wXdjtMU108.png',
      path: `/pages/index/index?scene=id:${encodeURIComponent(this.sendCodeId)};type:${this.sendCodeType}`
    }
  },
  computed: {
    state() {
      return app.globalData.store.getters || {}
    }
  },
  methods: {
    onAddModel() {
      uni.navigateTo({
        url: '/pagesActivity/modifySendCodeModel/modifySendCodeModel'
      })
    },
    onManageModel() {
      uni.navigateTo({
        url: '/pagesActivity/modelManage/modelManage'
      })
    },
    onSelectMode() {
      this.$refs.selectModel.open()
    },
    modelChange(item) {
      console.log('item', item)
      this.quertModelDetail(item.encryptId)
    },
    // 获取详情
    async quertModelDetail(encryptId) {
      try {
        const { status, result } = await getSendingCodeInfoApi({ encryptId })
        if (status) {
          console.log('result', result)
          this.currentInfo = result
          const params = {
            info: result.templateInfo,
            wechatCode: result.wechatCode
          }
          this.dealwithCodeImg(params)
          if (result.creatorHeadAddress) {
            this.wxUser = {
              avatarUrl: result.creatorHeadAddress,
              nickName: result.creatorNickName
            }
          }
        }
      } catch (error) {}
    },
    printClose() {
      this.printPopVisible = false
    },
    printSendCode() {},
    showPrint() {
      this.printPopVisible = true
    },
    checkHadAdress() {
      if (!this.isNeedCheckAdress) return
      const { province, city, district } = this.sendAddressMes
      const self = this
      if (!province || !city || !district) {
        uni.showModal({
          title: '',
          content: '暂未设置寄件信息，他人扫码后可以自己填写寄件信息',
          showCancel: true,
          cancelText: '暂不设置',
          cancelColor: '#666666',
          confirmText: '立即设置',
          confirmColor: '#0659ee',

          success(res) {
            if (res.cancel) {
              // 选择暂不设置 生成一个不包含 寄件信息的二维码
              const { avatarUrl, nickName } = self.wxUer
              uni.showLoading()
              self.isNeedCheckAdress = false
              self.generateSendingCode({
                request: JSON.stringify({
                  creatorHeadAddress: avatarUrl,
                  creatorNickName: nickName
                })
              })
            }

            if (res.confirm) {
              // 选择立即设置 进入寄件码地址薄
              self.setSendMes()
              app.globalData.zcatTrack('寄件码-设置寄件信息', '立即设置')
            }
          }
        })
      }
    },
    asyncChangeState() {
      const that = this
      uni.showModal({
        content: that.codeSendState ? '暂停接单后您将无法收到用户下单，确认要暂停吗？' : '确定要开始接单吗？',
        cancelColor: '#333333',
        confirmColor: '#0659ee',
        success: res => {
          if (res.confirm) {
            that.updateCodeStatus()
            app.globalData.zcatTrack('寄件码-接单状态', that.codeSendState)
          }
        }
      })
    },
    // 修改寄件码的状态
    async updateCodeStatus() {
      const that = this
      const state = this.codeSendState ? '0' : '1'
      const encryptId = this.sendCodeId
      const { status } = await sendCodeStatus({ status: state, encryptId })
      if (status) {
        this.codeSendState = !this.codeSendState
        uni.showToast({
          title: that.codeSendState ? '已打开' : '已关闭',
          icon: 'none',
          mask: true
        })
      }
    },
    getShareUserInfo() {
      uni.getUserProfile({
        desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
        success: res => {
          console.log(res)
          this.wxUer = res.userInfo
          uni.setStorageSync('shareUserInfo', res.userInfo)
        },
        fail: res => {
          console.log(res)
        }
      })
    },
    /**
     * 进入页面 获取 寄件码
     */
    firstCreateSendCode() {
      if (this.setStatus) {
        uni.showLoading()
        const { province, city, district, address, name, phone } = { ...this.sendAddressMes }
        const { avatarUrl, nickName } = { ...this.wxUer }
        const params = {
          creatorNickName: nickName,
          creatorHeadAddress: avatarUrl,
          sendProv: province,
          sendCity: city,
          sendCountry: district,
          sendAddress: address,
          sendName: name,
          sendMobile: phone
        }
        this.setData({
          detailAddress: `${province}${city}${district}${address}`
        })
        this.generateSendingCode({
          request: JSON.stringify(params)
        })
      }
    },

    /**
     * custom--保存二维码图片到本地
     */
    saveImage() {
      const that = this // base64src(this.base64Data, filePath => {

      uni.showLoading()
      base64src(this.codeImg, filePath => {
        const obj = {
          width: 750,
          height: 1000,
          views: [
            {
              type: 'image',
              url: 'https://fscdn.zto.com/fs21/M03/7E/7D/CgRRhWOYFxeALCJIAAUGoXQpyhg300.png',
              top: 0,
              left: 0,
              width: 750,
              height: 1000
            },
            {
              type: 'image',
              url: filePath,
              top: 330,
              left: 95,
              width: 560,
              height: 560
            },
            {
              type: 'text',
              content: '扫描二维码，即可提交订单给邀请人',
              fontSize: 28,
              color: '#333333',
              textAlign: 'left',
              top: 916,
              left: 151
            }
          ]
        }
        that.setData({
          painting: obj
        })
      }) // })
    },

    /**
     * custom--跳转到寄件码使用帮助
     */
    toUseHelp() {
      uni.navigateTo({
        url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
      })
    },

    /**
     * 设置寄件信息
     */
    setSendPersonMes() {
      const current = Date.now()
      const self = this

      if (current - timeCompute < 60000) {
        uni.showToast({
          title: '请一分钟后再修改寄件信息',
          icon: 'none',
          duration: 1500
        })
      } else {
        uni.showActionSheet({
          itemList: ['更改寄件信息', '清空寄件信息'],
          itemColor: '#333',

          success(res) {
            timeCompute = Date.now()

            if (res.tapIndex === 0) {
              self.setSendMes()
            }

            if (res.tapIndex === 1) {
              self.setData({
                detailAddress: '',
                sendAddressMes: {
                  province: null,
                  city: null,
                  district: null,
                  address: null,
                  name: null,
                  phone: null
                }
              })
              const { avatarUrl, nickName } = { ...self.wxUer }
              uni.showLoading()
              self.generateSendingCode({
                request: JSON.stringify({
                  creatorHeadAddress: avatarUrl,
                  creatorNickName: nickName
                })
              })
            }
          }
        })
      }
    },

    /**
     * 获取默认二维码信息
     */
    getSendingCodeByUser() {
      uni.showLoading({
        title: '加载中',
        mask: true
      })
      getSendingCodeByUser({})
        .then(res => {
          console.log(res)

          if (res.status) {
            if (!res.result) {
              const { avatarUrl, nickName } = { ...this.wxUer }
              this.generateSendingCode({
                request: JSON.stringify({
                  creatorHeadAddress: avatarUrl,
                  creatorNickName: nickName
                })
              })
            } else {
              this.dealwithCodeImg(res.result)
            }
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          console.error(err)
        })
    },

    /**
     * 生成寄件码信息
     */
    generateSendingCode(params) {
      generateSendingCode(params)
        .then(res => {
          if (res.status) {
            if (res.result) {
              this.dealwithCodeImg(res.result)
            }
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          console.error(err)
        })
    },

    /**
     * 获取二维码数据后处理
     */
    dealwithCodeImg(data) {
      const that = this
      const base64Data = `data:image/png;base64,${data.wechatCode}`
      const codeImg = base64Data.replace(/[\r\n]/g, '')
      const sendCodeId = data.info.split(';')[0].split(':')[1]
      const sendCodeType = data.info.split(';')[1].split(':')[1]
      this.info = data.info
      console.log('this.info===================', this.info)
      this.setData({
        codeImg,
        sendCodeType,
        sendCodeId
      })
      uni.hideLoading()

      if (sendCodeId && sendCodeId !== 'null' && sendCodeId !== 'undefined') {
        this.getSendingCodeForSet(sendCodeId)
      }
    },

    /**
     * 获取寄件码信息
     * @param sendCodeId
     */
    getSendingCodeForSet(sendCodeId) {
      getSendingCodeForSet({
        encryptId: `${sendCodeId}`
      })
        .then(res => {
          console.log(res)

          if (res.status) {
            if (res.result) {
              const { sendProv, sendCity, sendCountry, sendAddress, sendName, sendMobile, status } = { ...res.result }

              if (sendAddress) {
                this.setData({
                  sendAddressMes: {
                    province: sendProv,
                    city: sendCity,
                    district: sendCountry,
                    address: sendAddress,
                    name: sendName,
                    phone: sendMobile
                  },
                  detailAddress: `${sendProv}${sendCity}${sendCountry}${sendAddress}`
                })
              }
              this.codeSendState = status === 1
              // this.checkHadAdress()
            }
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          console.error(err)
        })
    },

    /**
     * 跳转到 寄件码地址薄页面
     */
    setSendMes() {
      uni.navigateTo({
        url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=5&address=${encodeURIComponent(
          JSON.stringify(this.sendAddressMes)
        )}`
      })
    },

    // 获取画板绘画的图片路径
    eventGetImage(url) {
      const cardImageUrl = url.detail.tempFilePath
      const that = this
      if (cardImageUrl) {
        uni.saveImageToPhotosAlbum({
          filePath: cardImageUrl,

          success(res) {
            that.setData({
              cardImageUrl,
              painting: {}
            })
            uni.hideLoading()
            uni.showToast({
              title: '成功',
              icon: 'success',
              duration: 2000
            })
          }
        })
        uni.hideLoading()
      }
    },
    // 获取模版列表
    queryModelList() {
      querySendCodeListApi({})
        .then(res => {
          if (res.status && res.result) {
            this.modelList = res.result.map(item => {
              return {
                name: item.templateName,
                value: item.encryptId,
                ...item
              }
            })
            if (res.result.length > 0) {
              this.currentModel = res.result[0]
              this.modelChange(res.result[0])
            }
          }
        })
        .catch(err => {})
    }
  }
}
</script>
<style lang="scss">
page {
  width: 100%;
  background: #f5f8fc;
}
.container {
  width: 100%;
  padding: 40rpx 30rpx 30rpx;
  box-sizing: border-box;
}
.imgboxwrap {
  position: relative;
}
.headertopwrap {
  width: 100%;
  background: #ffffff;
  padding: 60rpx 0 32rpx;
}
.imgBox {
  position: relative;
  width: 100%;
  box-sizing: border-box;
  z-index: 2;
}
.sendcodemanage {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  background: #ffffff;
  padding: 32rpx 32rpx 10rpx;
  border-radius: 20rpx 20rpx 0 0;
  box-sizing: border-box;
  .selctMode {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 176rpx;
    height: 46rpx;
    border-radius: 23rpx;
    font-size: 26rpx;
    background: #f2f3f5;
    color: #5c626c;
    image {
      width: 28rpx;
      height: 28rpx;
      margin-left: 4rpx;
    }
  }
  .btnwrap {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    .addbtn {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 92rpx;
      margin-left: 32rpx;
      image {
        width: 28rpx;
        height: 28rpx;
      }
      text {
        font-size: 28rpx;
        color: #1f2835;
      }
    }
  }
}
.codeTitle {
  width: 626rpx;
  line-height: 42rpx;
  font-size: 30rpx;
  color: #333333;
  margin: 0 auto 24rpx;
}
.sendCodeimg {
  width: 626rpx;
  text-align: center;
  margin: 0 auto;
  padding-bottom: 32rpx;
  box-sizing: border-box;
}
.dimensionCode {
  width: 504rpx;
  height: 500rpx;
  background-color: #ffffff;
  margin: 0 auto;
}
.sendAdresswrap {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 626rpx;
  margin: 0 auto;
  margin-top: 32rpx;
}
.sendtext {
  width: 40rpx;
  height: 40rpx;
  line-height: 40rpx;
  font-size: 20rpx;
  background: #0659ee;
  text-align: center;
  color: #ffffff;
  border-radius: 8rpx;
  margin-right: 20rpx;
}
.setPersionMes {
  width: 566rpx;
  line-height: 40rpx;
  font-size: 28rpx;
  color: #333333;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
  box-sizing: border-box;
  .sendname {
    font-size: 28rpx;
    font-weight: bold;
    line-height: 36rpx;
    color: #1f2835;
  }
  .sendadress {
    font-size: 28rpx;
    line-height: 36rpx;
    color: #999da3;
    margin-top: 12rpx;
  }
}
.editicon {
  display: inline-block;
  width: 32rpx;
  height: 32rpx;
  margin-left: 6rpx;
  margin-top: 4rpx;
  background: url('https://fscdn.zto.com/fs21/M02/BE/FD/CgRRhWOHQZCAU6J4AAAB3G4Ai5M972.png') no-repeat;
  background-size: 100% 100%;
}
.diviceLine {
  display: block;
  width: 100%;
  height: 48rpx;
  background-image: url('https://fscdn.zto.com/fs21/M00/1B/04/CgRRhGOW1iSAOIh5AAAICBhsTys050.png');
  background-size: 100% 100%;
  background-position: 100% 100%;
  background-repeat: no-repeat;
  margin-top: -2rpx;
  margin-bottom: -2rpx;
}
.codeSendStatewrap {
  width: 100%;
  background-color: #ffffff;
  border-radius: 0 0 20rpx 20rpx;
  padding-top: 32rpx;
  border-top: 1rpx solid #ebeced;
}
.codeSendState {
  width: 626rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 36rpx;
  margin: 0 auto;
}
.ststetext {
  font-size: 28rpx;
  color: #1f2835;
}
.switchstate {
  position: relative;
  width: 50%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}
.statetext {
  font-size: 28rpx;
  font-weight: bold;
  color: #999999;
  margin-right: 16rpx;
}
.stateactive {
  color: #0659ee;
}
.switchclass {
  zoom: 0.7;
}
.blank {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 64rpx;
  z-index: 2;
}
.fixbtoom {
  position: fixed;
  bottom: 80rpx;
  left: 0;
  z-index: 99;
}
.btnBox {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 60rpx;
}
.btn {
  width: 200rpx;
  height: 88rpx;
  line-height: 88rpx;
  font-size: 32rpx;
  border-radius: 44rpx;
  color: #0659ee;
  font-weight: bold;
}
.btn::after {
  height: 0;
  border: 0;
}
.saveImage {
  width: 207rpx;
  height: 88rpx;
  line-height: 86rpx;
  text-align: center;
  border: 1rpx solid #006aff;
  box-sizing: border-box;
  color: #006aff;
}
.shareDimensionCode {
  width: 207rpx;
  height: 88rpx;
  background-color: #006aff;
  color: #ffffff;
}

.useHelp {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
.helpText {
  font-size: 32rpx;
  color: #5c626c;
}
.useHelp .ico {
  display: inline-block;
  width: 36rpx;
  height: 36rpx;
  margin-right: 10rpx;
  background: url('https://fscdn.zto.com/fs41/M05/07/72/CgRRbWaNAdaAVW7AAAADAoTndFM996.png') no-repeat;
  background-size: 100% 100%;
}

.canvas-code {
  position: absolute;
  top: -10000rpx;
}
.bottomwraps {
  position: absolute;
  bottom: -16rpx;
  left: 0;
  width: 100%;
  height: 136rpx;
  z-index: 0;
}
.uni-switch-input:before {
  background-color: #ccc;
}
</style>
