<template>
  <block>
    <view class="container">
      <view class="imgboxwrap">
        <view class="imgBox">
          <view class="sendcodemanage">
            <view class="selctMode" @click="onSelectMode">
              <text>{{ currentModel.templateName || '' }}</text>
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
          <view class="bottombody">
            <view class="headertopwrap">
              <text v-if="downOrderType === 1" class="pickup-type"
                >中通优惠寄｜{{
                  schedulePickUpTimeRangeType ? pickupOptionDateOptions[schedulePickUpTimeRangeType] : ''
                }}</text
              >
              <view class="sendCodeimg">
                <image :src="codeImg" class="dimensionCode"></image>
              </view>
              <view class="sendAdresswrap">
                <view class="sendtext">寄</view>
                <view v-if="detailAddress">
                  <!-- <view class="setPersionMes" @tap="setSendPersonMes">
                    <text class="sendname">{{ sendAddressMes.name }}</text>
                    <text class="editicon"></text>
                  </view> -->
                  <view class="setPersionMes" @tap="setSendPersonMes">
                    <text class="sendadress">{{
                      `${sendAddressMes.name} ${sendAddressMes.phone} ${sendAddressMes.province ||
                        ''}${sendAddressMes.city || ''}${sendAddressMes.district || ''}${sendAddressMes.address || ''}`
                    }}</text
                    ><text class="editicon"></text>
                  </view>
                </view>
                <view v-else class="setPersionMes" @tap="setSendPersonMes">
                  <text class="sendadress">设置寄件人信息生成二维码</text>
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
              <view class="codeSendState printwrap">
                <text class="ststetext">客户自助打印</text>
                <view class="switchstate">
                  <view class="blank" @tap="onChangePrintStatus"></view>
                  <text class="statetext" :class="{ stateactive: printStatus }">{{
                    printStatus ? '启用中' : '未启用'
                  }}</text>
                  <switch class="switchclass" :checked="printStatus" color="#0659EE" disabled></switch>
                </view>
              </view>
              <!-- <view v-if="printPrintOption" class="printSetInfo" @click="onEditPrintInfo"
                >设置信息：{{ printPrintOption.expressName
                }}<text v-if="printPrintOption.siteName">-{{ printPrintOption.siteName }}</text
                >-{{ printPrintOption.electronicAccount }}<text class="ico"></text
              ></view> -->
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
        <button class="btn saveImage" type="primary" plain="true" @tap="saveImage">保存</button>

        <button v-if="wxUer" class="btn saveImage" type="primary" plain="true" open-type="share">分享</button>
        <button v-else class="btn saveImage" type="primary" plain="true" @click="getShareUserInfo">分享</button>
        <button class="btn shareDimensionCode" type="primary" @click="showPrint">打印</button>
      </view>
    </view>

    <canvasdrawer :painting="painting" @getImage="eventGetImage" />
    <privacy-pop></privacy-pop>
    <print-code v-if="printPopVisible" ref="printPop" :info="info" @close="printClose"></print-code>
    <!-- <view style="position: fixed;top: 60rpx;left: 0;z-index: 999;width: 100%;display: flex;">
            <input type="text" style="border: 2rpx solid blue;background: #f7b2e5;width: 80%;" v-model="shareCode"><text style="margin-left: 20rpx;" @tap="goRealName()">GO</text>
        </view> -->
    <zto-select-radio ref="selectModel" :list="modelList" @change="modelChange"></zto-select-radio>
    <view v-if="showGuide" class="guide" @click="onCloseGuide">
      <view class="innner">
        <view class="imgwrap">
          <image
            class="textinner"
            mode="widthFix"
            src="https://fscdn.zto.com/fs41/M03/C3/D9/CgRReWaeHT-AE_upAAAc6TShO8g860.png"
          ></image>
        </view>
        <view class="imgwrap">
          <image
            class="ikonw"
            mode="widthFix"
            src="https://fscdn.zto.com/fs41/M02/55/72/CgRRbWaeHT-AX1F4AAFOM6Ozn9w191.png"
          ></image>
        </view>
      </view>
    </view>
    <print-status-dialog
      v-if="showPrintSet"
      ref="printStatusDialog"
      :downOrderType="downOrderType"
      @closePrintSet="closePrintSet"
      @printOption="printOption"
    ></print-status-dialog>
  </block>
</template>

<script>
import canvasdrawer from '../components/canvasdrawer/canvasdrawer'
import { base64src } from '../../utils/service'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import PrintCode from './page/printSendCode/printSendCode.vue'
import PrintStatusDialog from './page/printStatusDialog.vue'
import {
  querySendCodeListApi,
  getSendingCodeInfoApi,
  updateSendingCodeApi,
  changeSendingCodePrintStatusApi
} from '@/api/optimize/optimize'
import { BleUtil } from '@/service/blePrinter'

const bleUtil = new BleUtil()
const app = getApp()
const helpUrl =
  'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247484056&idx=2&sn=1b170ca2b9e7298ea0a9dcaf7b88398b&chksm=ebe5da24dc9253325ab774f0fd26f240c33ea030da107b928da5e3b4536f72a9fe7c2f8bc0f4&token=274227264&lang=zh_CN#rd'
const timeCompute = 0
export default {
  components: {
    PrivacyPop,
    canvasdrawer,
    PrintCode,
    PrintStatusDialog
  },
  data() {
    return {
      pickupOptionDateOptions: {
        1: '当日取',
        2: '定时取'
      },
      showGuide: false,
      printPopVisible: false,
      codeImg: '',
      downOrderType: null,
      pickupOptionDateType: null,
      schedulePickUpTimeRangeType: 1,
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
      printStatus: false,
      isHightScreen: false,
      shareCode: '',
      isNeedCheckAdress: true,
      isBackCheck: false,
      info: '',
      modelList: [],
      currentModel: {},
      showPrintSet: false,
      printPrintOption: null
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.wxUer = uni.getStorageSync('shareUserInfo')
    uni.getSystemInfo({
      success: res => {
        if (res.windowHeight > 650) {
          this.isHightScreen = true
        }
      }
    })
    this.isBackCheck = false
  },
  /**
   * 生命周期函数--监听页面显示
   */
  async onShow() {
    this.wxUer = uni.getStorageSync('shareUserInfo')
    // const pages = getCurrentPages()
    // const currPage = pages[pages.length - 1]
    // const { sendAddressMes, setStatus } = currPage.data
    // console.log('------sendAddressMes:', JSON.parse(JSON.stringify(sendAddressMes)))
    // if (sendAddressMes?.province && setStatus) {
    //   this.sendAddressMes = sendAddressMes
    //   this.setStatus = setStatus
    //   this.isNeedCheckAdress = false
    //   await this.updateCodeAdress()
    //   this.quertModelDetail(this.currentModel.encryptId)
    //   return
    // }
    this.isBackCheck = true
    this.queryModelList()
    this.showGuide = !uni.getStorageSync('showGuide')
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
    onCloseGuide() {
      this.showGuide = false
      uni.setStorageSync('showGuide', true)
    },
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
        const { status, result } = await getSendingCodeInfoApi({ encryptId, needCreateQRCode: true })
        if (status) {
          console.log('result', result)
          this.currentModel = result
          const params = {
            info: result.templateInfo,
            wechatCode: result.wechatCode
          }
          this.dealwithCodeImg(params)
          this.codeSendState = result.status === 1
          this.downOrderType = result.downOrderType
          this.pickupOptionDateType = result.pickupOptionDateType
          this.schedulePickUpTimeRangeType = result.schedulePickUpTimeRangeType
          const sendAddressMes = {
            province: result.sendProv,
            city: result.sendCity,
            district: result.sendCountry,
            address: result.sendAddress,
            name: result.sendName,
            phone: result.sendMobile
          }
          this.sendAddressMes = sendAddressMes
          this.detailAddress = `${result.sendProv}${result.sendCity}${result.sendCountry}${result.sendAddress}`

          if (result.creatorHeadAddress) {
            this.wxUser = {
              avatarUrl: result.creatorHeadAddress,
              nickName: result.creatorNickName
            }
          }
          this.printStatus = result?.autoPrintStatus === 1
        }
      } catch (error) {}
    },
    printClose() {
      this.printPopVisible = false
    },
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
            that.updateCodeCollectStatus()
            app.globalData.zcatTrack('寄件码-接单状态', that.codeSendState)
          }
        }
      })
    },
    // 修改寄件码的状态
    async updateCodeCollectStatus() {
      const that = this
      const state = this.codeSendState ? 0 : 1
      const encryptId = this.currentModel.encryptId
      const { status } = await updateSendingCodeApi({ updateScene: 'status', status: state, encryptId })
      if (status) {
        this.codeSendState = !this.codeSendState
        uni.showToast({
          title: that.codeSendState ? '已打开' : '已关闭',
          icon: 'none',
          mask: true
        })
      }
    },
    onChangePrintStatus() {
      if (!this.printStatus) {
        console.log('this.printStatus', this.printStatus)
        this.showPrintSet = true
      } else {
        this.showPrintSet = false
        this.hadndleClosedPrintSet()
      }
    },
    onEditPrintInfo() {
      this.showPrintSet = true
    },
    closePrintSet() {
      this.showPrintSet = false
    },
    async printOption(data) {
      console.log(data)
      this.printPrintOption = data
      try {
        const { status, statusCode, message } = await changeSendingCodePrintStatusApi({
          encryptId: this.sendCodeId,
          autoPrintStatus: 1,
          electronicAccount: data.selectSheet,
          senderId: data.senderId ? data.senderId : null,
          // senderType: data.senderId ? 'SENDER_ADDRESS_BOOK' : 'ORDER_SENDER',
          printType: data.userLastPrinter.flag === 0 ? 1 : data.userLastPrinter.flag,
          sheetMode: data.printTemplate && data.printTemplate.sheetMode ? data.printTemplate.sheetMode : 'PRINT_SHEET',
          qrcodeId: data.userLastPrinter.qrcodeId,
          deviceId: data.userLastPrinter.deviceId,
          printer: data.userLastPrinter.name || data.userLastPrinter.deviceLabel
        })
        if (status) {
          uni.showToast({
            title: '保存成功',
            icon: 'none',
            mask: true
          })
          this.printStatus = true
          this.closePrintSet()
          bleUtil.closeBL()
        } else {
          if (statusCode === 70010010 || statusCode === '70010010') {
            uni.showModal({
              title: '提示',
              content: message,
              showCancel: true,
              cancelText: '去除增值',
              cancelColor: '#666666',
              confirmText: '重选面单',
              confirmColor: '#0659ee',

              success: async res => {
                if (res.cancel) {
                  const res = await updateSendingCodeApi({
                    updateScene: 'edit',
                    ...this.currentModel,
                    collectionMoney: null,
                    insureMoney: null,
                    topayMoney: null,
                    encryptId: this.sendCodeId
                  })
                  if (res.status) {
                    await this.printOption(data)
                  } else {
                    uni.showToast({
                      title: message,
                      icon: 'none',
                      mask: true
                    })
                  }
                }

                if (res.confirm) {
                  this.$refs.printStatusDialog.goSelectSheet()
                }
              }
            })
            return
          }
          uni.showToast({
            title: message,
            icon: 'none',
            mask: true
          })
          this.printStatus = false
        }
      } catch (error) {}
      // this.closePrintSet()
    },
    async hadndleClosedPrintSet() {
      try {
        const { status, message } = await changeSendingCodePrintStatusApi({
          encryptId: this.sendCodeId,
          autoPrintStatus: 0
        })
        if (status) {
          uni.showToast({
            title: '已经关闭',
            icon: 'none',
            mask: true
          })
          this.printStatus = false
        } else {
          uni.showToast({
            title: message,
            icon: 'none',
            mask: true
          })
        }
      } catch (error) {}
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
     * 选完寄件人地址并保存模板
     */
    updateCodeAdress() {
      if (this.setStatus) {
        uni.showLoading()
        const { province, city, district, address, name, phone } = { ...this.sendAddressMes }
        const { avatarUrl, nickName } = { ...this.wxUer }
        this.detailAddress = `${province}${city}${district}${address}`
        this.setStatus = false
        this.updateCodeStatus({ province, city, district, address, name, phone })
      }
    },
    // 修改寄件码的地址
    async updateCodeStatus(params) {
      const encryptId = this.sendCodeId
      try {
        const { status, message } = await updateSendingCodeApi({
          updateScene: 'updateAddress',
          encryptId,
          sendName: params.name,
          sendMobile: params.phone,
          sendProv: params.province,
          sendCity: params.city,
          sendCountry: params.sendCountry,
          sendAddress: params.address
        })
        if (status) {
          uni.showToast({
            title: '地址保存成功',
            icon: 'none',
            mask: true
          })
        } else {
          uni.showToast({
            title: message,
            icon: 'none',
            mask: true
          })
        }
        uni.hideLoading()
      } catch (error) {
        uni.hideLoading()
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
      // const current = Date.now()
      // const self = this
      // if (current - timeCompute < 60000) {
      //   uni.showToast({
      //     title: '请一分钟后再修改寄件信息',
      //     icon: 'none',
      //     duration: 1500
      //   })
      // } else {
      //   uni.showActionSheet({
      //     itemList: ['更改寄件信息', '清空寄件信息'],
      //     itemColor: '#333',
      //     success(res) {
      //       timeCompute = Date.now()
      //       if (res.tapIndex === 0) {
      //         self.setSendMes()
      //       }
      //       if (res.tapIndex === 1) {
      //         self.setData({
      //           detailAddress: '',
      //           sendAddressMes: {
      //             province: null,
      //             city: null,
      //             district: null,
      //             address: null,
      //             name: null,
      //             phone: null
      //           }
      //         })
      //         const { avatarUrl, nickName } = { ...self.wxUer }
      //         uni.showLoading()
      //         self.updateCodeStatus({ province: '', city: '', district: '', address: '', name: '', phone: '' })
      //         uni.hideLoading()
      //       }
      //     }
      //   })
      // }
      this.setSendMes()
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
    },

    /**
     * 跳转到 寄件码地址薄页面
     */
    setSendMes() {
      // uni.navigateTo({
      //   url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=5&address=${encodeURIComponent(
      //     JSON.stringify(this.sendAddressMes)
      //   )}`
      // })
      const that = this
      uni.navigateTo({
        url: `/pagesActivity/modifySendCodeModel/modifySendCodeModel?mode=edit&encryptId=${that.currentModel.encryptId}`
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
              if (this.$refs.selectModel) {
                this.$refs.selectModel.current = 0
              }
              if (this.currentModel && this.currentModel.encryptId) {
                const nowModel = res.result.find((ele, index) => {
                  if (ele.encryptId === this.currentModel.encryptId) {
                    return {
                      index,
                      ...ele
                    }
                  }
                })
                if (nowModel) {
                  if (this.$refs.selectModel) {
                    this.$refs.selectModel.current = nowModel.index
                  }
                  this.quertModelDetail(this.currentModel.encryptId)
                } else {
                  this.modelChange(res.result[0])
                }
              } else {
                this.modelChange(res.result[0])
              }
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
  border-radius: 28rpx;
}
.bottombody {
  box-shadow: 0rpx 24rpx 24rpx 0rpx rgba(0, 10, 25, 0.1);
  border-radius: 0 0 28rpx 28rpx;
}
.headertopwrap {
  width: 100%;
  background: #ffffff;
  padding: 0rpx 0 32rpx;
}
.imgBox {
  position: relative;
  width: 100%;
  box-sizing: border-box;
  z-index: 2;
}
.pickup-type {
  padding: 4rpx 8rpx;
  color: #7433ff;
  font-size: 20rpx;
  line-height: 36rpx;
  font-weight: 500;
  border-radius: 8rpx;
  border: 2rpx solid #7433ff;
  background-color: #ffffff;
  margin-left: 40rpx;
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
    width: auto;
    height: 46rpx;
    border-radius: 23rpx;
    font-size: 26rpx;
    background: #f2f3f5;
    color: #5c626c;
    padding: 0 15rpx;
    text {
      display: inline-block;
      max-width: 370rpx;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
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
  margin-top: 8rpx;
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
  word-break: break-all;
}
.sendtext {
  width: 40rpx;
  height: 40rpx;
  line-height: 40rpx;
  font-size: 20rpx;
  background: #0659ee;
  text-align: center;
  color: #ffffff;
  border-radius: 6rpx;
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
  align-items: flex-start;
  box-sizing: border-box;
  .sendname {
    font-size: 28rpx;
    font-weight: bold;
    line-height: 36rpx;
    color: #1f2835;
  }
  .sendadress {
    width: auto;
    max-width: 520rpx;
    font-size: 28rpx;
    line-height: 36rpx;
    color: #1f2835;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    display: -webkit-box;
    /* autoprefixer: ignore next */
    -webkit-box-orient: vertical;
  }
}
.editicon {
  display: inline-block;
  width: 32rpx;
  height: 32rpx;
  margin-left: 12rpx;
  background: url('https://fscdn.zto.com/fs41/M03/56/80/CgRRbWaeYsiAIZzWAAAHSJJ_tFg181.png') no-repeat;
  background-size: 100% 100%;
  margin-top: 2rpx;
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
  padding: 32rpx 0 40rpx 0;
  border-top: 1rpx solid #ebeced;
}
.codeSendState {
  width: 626rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 36rpx;
  margin: 0 auto;
  &.printwrap {
    padding-bottom: 16rpx;
  }
}
.printSetInfo {
  position: relative;
  width: 626rpx;
  height: 52rpx;
  margin: 0 auto;
  line-height: 52rpx;
  border-radius: 26rpx;
  padding: 0 60rpx 0 24rpx;
  box-sizing: border-box;
  font-size: 24rpx;
  color: #999da3;
  background: #f5f8fc;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  .ico {
    position: absolute;
    right: 24rpx;
    top: 50%;
    margin-top: -18rpx;
    display: inline-block;
    width: 36rpx;
    height: 36rpx;
    background: url('https://fscdn.zto.com/fs41/M05/07/72/CgRRbWaNAdaAVW7AAAADAoTndFM996.png') 50% 50% no-repeat;
    background-size: 100% 100%;
  }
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
  line-height: 80rpx;
  text-align: center;
  border: 1px solid #006aff !important;
  color: #006aff !important;
  background: none;
  outline: none;
  font-weight: normal;
  box-sizing: border-box;
}
.shareDimensionCode {
  width: 207rpx;
  height: 88rpx;
  line-height: 86rpx;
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
.guide {
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  z-index: 100;
  .innner {
    position: absolute;
    top: 30rpx;
    right: 30rpx;
    width: 100%;
    overflow: hidden;
    .imgwrap {
      width: 100%;
      text-align: right;
    }
    .textinner {
      width: 284rpx;
      height: 86rpx;
    }
    .ikonw {
      width: 374rpx;
      height: 176rpx;
    }
  }
}
</style>
