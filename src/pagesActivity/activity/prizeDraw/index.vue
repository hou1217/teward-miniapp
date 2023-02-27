<template>
  <view class="prize-draw">
    <image
      class="prize-bkg"
      mode="scaleToFill"
      src="https://fscdn.zto.com/fs41/M0B/88/D7/CgRRbWOsEN6AG3aEAEgPLqNwKgc618.png"
    ></image>
    <view class="activity-info">
      <view v-if="!isEnd" class="join-method">
        <view class="photoList">
          <image
            mode="scaleToFill"
            :src="
              photoList && photoList.length >= 1
                ? photoList[0]
                : 'https://fscdn.zto.com/fs21/M00/B6/08/CgRRhGObzkqAGG_5AAARs-oGTnY629.png'
            "
            class="photo"
          ></image>
          <image
            mode="scaleToFill"
            :src="
              photoList && photoList.length >= 2
                ? photoList[1]
                : 'https://fscdn.zto.com/fs21/M00/B6/08/CgRRhGObzkqAGG_5AAARs-oGTnY629.png'
            "
            class="photo"
          ></image>
          <image
            mode="scaleToFill"
            :src="
              photoList && photoList.length >= 3
                ? photoList[2]
                : 'https://fscdn.zto.com/fs21/M00/B6/08/CgRRhGObzkqAGG_5AAARs-oGTnY629.png'
            "
            class="photo"
          ></image>
        </view>
        <view class="operation">
          <button
<<<<<<< HEAD
            v-if="(!isLogin || !hasEface) && activityDetail !==2  && activityDetail !==3"
            class="invite-btn"
                  @tap="onCheckStatus">
=======
            v-if="(!isLogin || !hasEface) && activityDetail !== 2 && activityDetail !== 3"
            class="invite-btn"
            @tap="onCheckStatus"
          >
>>>>>>> feature-V3.69.0
            <image
              mode="scaleToFill"
              src="https://fscdn.zto.com/fs21/M02/F1/4E/CgRRhWObzkqAJPrZAABfSkZfR6U020.png"
              class="operationBtn"
            ></image>
          </button>
          <button v-else-if="isLogin && hasEface && activityDetail === 1" class="invite-btn" open-type="share">
            <image
              v-if="activityDetail === 1"
<<<<<<< HEAD
                   mode="scaleToFill"
=======
              mode="scaleToFill"
>>>>>>> feature-V3.69.0
              src="https://fscdn.zto.com/fs21/M02/F1/4E/CgRRhWObzkqAJPrZAABfSkZfR6U020.png"
              class="operationBtn"
            ></image>
          </button>
<<<<<<< HEAD
          <view v-else
                class="invite-btn">
              mode="scaleToFill"
              v-if="activityDetail === 2"
                   @tap="goPrize"
              src="https://fscdn.zto.com/fs8/M03/83/FB/CgRRcWObzkqAYGzWAABNW4251jY661.png"
              class="operationBtn"
            ></image>
            <image
              v-if="activityDetail === 3"
                   mode="scaleToFill"
=======
          <view v-else class="invite-btn">
            <image
              v-if="activityDetail === 2"
              mode="scaleToFill"
              src="https://fscdn.zto.com/fs8/M03/83/FB/CgRRcWObzkqAYGzWAABNW4251jY661.png"
              class="operationBtn"
              @tap="goPrize"
            ></image>
            <image
              v-if="activityDetail === 3"
              mode="scaleToFill"
>>>>>>> feature-V3.69.0
              src="https://fscdn.zto.com/fs21/M02/F1/4E/CgRRhWObzkqAHqxBAABLwANIci0592.png"
              class="operationBtn"
            ></image>
          </view>
        </view>
      </view>
<<<<<<< HEAD
      <view v-else
            class="isEnd">
=======
      <view v-else class="isEnd">
>>>>>>> feature-V3.69.0
        <image
          class="isEnd-image"
          mode="scaleToFill"
          src="https://fscdn.zto.com/fs21/M03/50/40/CgRRhGOhSvOARrusAACZIdroQbE585.png"
        ></image>
      </view>
<<<<<<< HEAD
      <view v-if="activityDetail === 3"
            class="myPrize">
        <image
          mode="scaleToFill"
          src="https://fscdn.zto.com/fs21/M00/F1/4E/CgRRhWObzkmAPsL2AABkZjMQ-kE128.png"
               class="myPrizeBtn"
=======
      <view v-if="activityDetail === 3" class="myPrize">
        <image
          mode="scaleToFill"
          src="https://fscdn.zto.com/fs21/M00/F1/4E/CgRRhWObzkmAPsL2AABkZjMQ-kE128.png"
          class="myPrizeBtn"
>>>>>>> feature-V3.69.0
          @tap="getMyPrize"
        ></image>
      </view>
    </view>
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
    <!-- 电子面单 -->
    <van-popup
      :show="efaceVisible"
      borderStyle="background-color: transparent"
      custom-class="help-popup"
      position="center"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeEfacePopup"
      @click-overlay="closeEfacePopup"
    >
      <view class="eface-popup-detail">
        <view class="efaceBtnList">
          <image
            mode="scaleToFill"
            class="cancel-image"
<<<<<<< HEAD
                 src="https://fscdn.zto.com/fs8/M05/55/7E/CgRfYWOcLrWAZY24AABox7auwAE696.png"
=======
            src="https://fscdn.zto.com/fs8/M05/55/7E/CgRfYWOcLrWAZY24AABox7auwAE696.png"
>>>>>>> feature-V3.69.0
            @tap="closeEfacePopup"
          ></image>
          <image
            mode="scaleToFill"
            class="bind-image"
<<<<<<< HEAD
                 src="https://fscdn.zto.com/fs8/M00/55/7E/CgRfYWOcLrWAGt2xAAC-eWvRQWg673.png"
=======
            src="https://fscdn.zto.com/fs8/M00/55/7E/CgRfYWOcLrWAGt2xAAC-eWvRQWg673.png"
>>>>>>> feature-V3.69.0
            @tap="bindEface"
          ></image>
        </view>
      </view>
    </van-popup>
    <!-- 助力结果 -->
    <van-popup
      :show="helpResultVisible"
      borderStyle="background-color: transparent"
      custom-class="help-popup"
      position="center"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeHelpResultPopup"
      @click-overlay="closeHelpResultPopup"
    >
      <view class="help-result-popup-detail">
        <view class="help-resul-list">
          <view class="help-messsage">{{ helpMessage }}</view>
          <image
            mode="scaleToFill"
            class="close-image"
<<<<<<< HEAD
                 src="https://fscdn.zto.com/fs41/M04/88/28/CgRReWOpfhuARETuAABNelBNf94453.png"
=======
            src="https://fscdn.zto.com/fs41/M04/88/28/CgRReWOpfhuARETuAABNelBNf94453.png"
>>>>>>> feature-V3.69.0
            @tap="closeHelpResultPopup"
          ></image>
        </view>
      </view>
    </van-popup>
    <!-- 助力弹窗 -->
    <van-popup
      :show="helpVisible"
      borderStyle="background-color: transparent"
      custom-class="help-popup"
      position="center"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeHelpPopup"
      @click-overlay="closeHelpPopup"
    >
      <view class="help-popup-detail">
        <view class="helpCloseList">
          <image
            mode="scaleToFill"
            class="close-image"
<<<<<<< HEAD
                 src="https://fscdn.zto.com/fs21/M02/2C/6D/CgRRhGOgE0iALNQYAAATEfeac8s404.png"
=======
            src="https://fscdn.zto.com/fs21/M02/2C/6D/CgRRhGOgE0iALNQYAAATEfeac8s404.png"
>>>>>>> feature-V3.69.0
            @tap="closeHelpPopup"
          ></image>
        </view>
      </view>
    </van-popup>
    <lottery-alert
      ref="lotteryAlert"
      imgWidth="561"
      imgHeight="740"
      :gift="gift"
      :awardImgUrl="awardImgUrl"
      alertType="1"
      :bgImgUrl="bgImgUrl"
      :btnImgList="btnImgList"
      @cancel="cancel"
      @addReceive="addReceive"
    ></lottery-alert>
    <lottery-alert
      ref="lotteryAlertThree"
      imgWidth="561"
      imgHeight="740"
      :gift="gift"
      :awardImgUrl="awardImgUrl"
      alertType="3"
      :bgImgUrl="bgImgUrlThree"
      :btnImgList="btnImgListTwo"
      @cancel="cancelThree"
    ></lottery-alert>
    <lottery-alert
      ref="lotteryAlertTwo"
      imgWidth="643"
      imgHeight="600"
      alertType="2"
      :bgImgUrl="bgImgUrlTwo"
      :btnImgList="btnImgListTwo"
      @cancel="cancel"
    ></lottery-alert>
    <receiver-info-from-popup
      :visible.sync="receiverVisible"
      @success="
        receiverVisible = false
        successV = true
      "
    />
    <submit-success-popup :visible.sync="successV" @ensure="ensure" />
  </view>
</template>

<script>
import lotteryAlert from '../../startLottery/components/lotteryAlert/lotteryAlert'
import receiverInfoFromPopup from '../../../pages/index/components/ReceiverInfoFormPopup'
import submitSuccessPopup from '../../../pages/index/components/SubmitSuccessPopup'
import vanPopup from '../../../components/popup/index'
import { reject } from '../../../libs/promise'
import { debounce } from '@/utils/util'
import {
  wxGetUserInfo,
  login,
  miniappLogin,
  wxLogin,
  activityDetailApi,
  lotteryHelpApi,
  judgeActivityValidityApi,
  recordActivitySourceApi,
  giftDetailsApi,
  querySheetListBySceneApi
} from '../../../utils/service'

const app = getApp()
export default {
  components: {
    vanPopup,
    lotteryAlert,
    receiverInfoFromPopup,
    submitSuccessPopup
  },
  data() {
    return {
      helpMessage: '助力成功',
      helpResultVisible: false,
      successV: false,
      receiverVisible: false,
      bgImgUrl: 'https://fscdn.zto.com/fs21/M03/CD/EC/CgRRhWOiwXKAHBoeAAOBQoYLHBU752.png',
      bgImgUrlTwo: 'https://fscdn.zto.com/fs21/M00/CE/2F/CgRRhWOi0x-ABjaNAAGiTen-OaI409.png',
      bgImgUrlThree: 'https://fscdn.zto.com/fs41/M02/56/0D/CgRReWOtgqKAEe1AAAqdB24XQkE333.png',
      gift: '',
      awardImgUrl: '',
      btnImgList: [
        {
          img: 'https://fscdn.zto.com/fs8/M04/B5/7F/CgRfYWOihgmALtV-AACGSTv9rgE618.png',
          width: 191,
          height: 68,
          left: 0,
          event: 'cancel'
        },
        {
          img: 'https://fscdn.zto.com/fs21/M00/8A/6F/CgRRhGOihgmAO7knAACz336Qz-k325.png',
          width: 236,
          height: 68,
          left: 27,
          event: 'addReceive'
        }
      ],
      btnImgListTwo: [
        {
          img: 'https://fscdn.zto.com/fs8/M00/B5/F2/CgRfYWOi0waAThoeAAAYnHYF0jo676.png',
          width: 292,
          height: 68,
          left: 0,
          event: 'cancel'
        }
      ],
      sharePersonalCode: '',
      shareFrom: '',
      efaceVisible: false,
      helpVisible: false,
      authVisible: false,
      isEnd: false,
      hasEface: false,
      activityDetail: 1,
      hasLottery: false,
      isLogin: false,
      photoList: [],
      prizeInfo: {},
      errCode: ''
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
<<<<<<< HEAD
  onLoad (options) {
=======
  onLoad(options) {
>>>>>>> feature-V3.69.0
    console.log('options', options)
    this.sharePersonalCode = options.mobile || ''
    if (options.q) {
      this.shareFrom = decodeURIComponent(options.q).split('channel=')[1]
    } else {
      this.shareFrom = options.from || 'WX'
    }
    // const encrypt = this.AES.encrypt(app.globalData.store.getters.mobile, '1234567891234567', '1234567891234567')
    // console.log('encrypt', encrypt)
    // const decrypt = this.AES.decrypt(encrypt, '1234567891234567', '1234567891234567')
    // console.log('decrypt', decrypt)
    // this.$refs.lotteryAlert.open()
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
<<<<<<< HEAD
  onReady () {

  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow () {
=======
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
>>>>>>> feature-V3.69.0
    this.onShowMethod()
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
<<<<<<< HEAD
  onPullDownRefresh () {
=======
  onPullDownRefresh() {
>>>>>>> feature-V3.69.0
    this.onShowMethod()
  },
  /**
   * 用户点击右上角分享
   */
<<<<<<< HEAD
  async onShareAppMessage (ops) {
    let url = '';
    if (ops.from === 'button') {
      app.globalData.zcatTrack('活动页-立即邀请')
      url = `/pagesActivity/activity/prizeDraw/index?mobile=${  this.AES.encrypt(app.globalData.store.getters.mobile, '1234567891234567', '1234567891234567')  }&from=WX`
    } else {
      app.globalData.zcatTrack('活动页-菜单分享')
      url = `/pagesActivity/activity/prizeDraw/index?mobile=${  this.sharePersonalCode  }&from=${  this.shareFrom}`
=======
  async onShareAppMessage(ops) {
    let url = ''
    if (ops.from === 'button') {
      app.globalData.zcatTrack('活动页-立即邀请')
      url = `/pagesActivity/activity/prizeDraw/index?mobile=${this.AES.encrypt(
        app.globalData.store.getters.mobile,
        '1234567891234567',
        '1234567891234567'
      )}&from=WX`
    } else {
      app.globalData.zcatTrack('活动页-菜单分享')
      url = `/pagesActivity/activity/prizeDraw/index?mobile=${this.sharePersonalCode}&from=${this.shareFrom}`
>>>>>>> feature-V3.69.0
    }
    console.log('url==============', url)
    return {
      title: '快递管家商家节，免费抽大奖',
      path: url,
      imageUrl: 'https://fscdn.zto.com/fs21/M00/2B/BD/CgRRhGOgD_mAC894AATjLFIWZro198.png',
<<<<<<< HEAD
      success (res) {
        console.log('res', res);
=======
      success(res) {
        console.log('res', res)
>>>>>>> feature-V3.69.0
      }
    }
  },
  methods: {
    closeHelpResultPopup() {
      this.helpResultVisible = false
    },
    ensure() {
      this.successV = false
    },
    cancelThree() {
      this.$refs.lotteryAlertThree.close()
    },
    cancel() {
      // this.$refs.lotteryAlert.close()
      this.$refs.lotteryAlertTwo.close()
      this.$refs.lotteryAlert.close()
    },
    addReceive() {
      this.$refs.lotteryAlert.close()
      this.receiverVisible = true
    },
    goPrize() {
      if (this.errCode === 509) {
        uni.showToast({
          title: '本次活动期间注销账号后不允许抽奖',
          icon: 'none',
          mask: true
        })
        return
      }
      uni.navigateTo({
        url: '/pagesActivity/startLottery/index'
      })
    },
    getMyPrize() {
      giftDetailsApi({
        channel: this.shareFrom || 'WX'
      }).then(res => {
        if (res.status) {
          this.prizeInfo = res.result
          if (res.result.giftName) {
            this.gift = res.result.giftName
            this.awardImgUrl = res.result.giftUrl
            if (res.result.addressFilled) {
              this.$refs.lotteryAlertThree.open()
            } else {
              this.$refs.lotteryAlert.open()
            }
          } else {
            this.$refs.lotteryAlertTwo.open()
          }
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    recordActivitySource() {
      recordActivitySourceApi({
        channel: this.shareFrom || 'WX',
        clientSource: this.shareFrom || 'WX'
      }).then(res => {
        if (!res.status) {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    getStatusText(status) {
      let text = ''
      switch (status) {
        case 0:
          text = '活动未开始'
          break
        case 2:
          text = '活动已关闭'
          break
        case 3:
          text = '活动已结束'
          break
        case 99:
          text = '活动已删除'
          break
        default:
          text = ''
          break
      }
      return text
    },
    judgeActivityValidity() {
      judgeActivityValidityApi({
        channel: this.shareFrom || 'WX',
        clientSource: this.shareFrom || 'WX'
      }).then(res => {
        if (res.status) {
          const text = this.getStatusText(res.result.status)
          if (res.result.status === 2 || res.result.status === 3) {
            this.isEnd = true
          }
          if (text) {
            uni.showToast({
              title: text,
              icon: 'none',
              mask: true
            })
          }
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    checkActivityDetail() {
      activityDetailApi({}).then(res => {
        if (res.status) {
          this.activityDetail = res.result.lotteryStatus
          console.log('this.activityDetail', this.activityDetail)
          this.photoList = res.result.helperPhoto || []
        } else if (res.statusCode === 509) {
<<<<<<< HEAD
            this.errCode = res.statusCode
            uni.showToast({
              title: '本次活动期间注销账号后不允许抽奖',
              icon: 'none',
              mask: true
            })
          }
=======
          this.errCode = res.statusCode
          uni.showToast({
            title: '本次活动期间注销账号后不允许抽奖',
            icon: 'none',
            mask: true
          })
        }
>>>>>>> feature-V3.69.0
      })
    },
    closeHelpPopup() {
      this.helpVisible = false
    },
    lotteryHelp() {
      const that = this
      // const decrypt = that.AES.decrypt(that.sharePersonalCode, '1234567891234567', '1234567891234567')
      if (!uni.getStorageSync('shareUserInfo')) {
        uni.showModal({
          title: '温馨提示',
          content: `您还没有授权获取微信名称和头像`,
          showCancel: false,
          confirmText: '去授权',
          confirmColor: '#0659EE',
          success: res => {
            if (res.confirm) {
              uni.getUserProfile({
                desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
                success: resUser => {
                  console.log(resUser)
                  uni.setStorageSync('shareUserInfo', resUser.userInfo)
                  lotteryHelpApi({
                    mainUserMobile: that.sharePersonalCode,
                    channel: that.shareFrom,
                    clientSource: that.shareFrom,
                    helperPhoto: resUser.userInfo.avatarUrl
                  }).then(res => {
                    that.hasLottery = true
                    if (res.status) {
                      app.globalData.zcatTrack('活动页-助力次数')
                    }
                    if (
                      res.statusCode === 200 ||
                      res.statusCode === 505 ||
                      res.statusCode === 506 ||
                      res.statusCode === 507
                    ) {
                      that.helpMessage = res.statusCode === 200 ? '助力成功' : res.message
                      that.helpResultVisible = true
                    }
                  })
                },
                fail: resUser => {
                  uni.showToast({
                    title: '获取用户昵称和头像失败！',
                    icon: 'none',
                    mask: true
                  })
                  console.log(resUser)
                }
              })
            }
          }
        })
      } else {
        lotteryHelpApi({
          mainUserMobile: that.sharePersonalCode,
          channel: that.shareFrom,
          clientSource: that.shareFrom,
          helperPhoto: uni.getStorageSync('shareUserInfo').avatarUrl
        }).then(res => {
          that.hasLottery = true
          if (res.status) {
            app.globalData.zcatTrack('活动页-助力次数')
          }
          if (res.statusCode === 200 || res.statusCode === 505 || res.statusCode === 506 || res.statusCode === 507) {
            that.helpMessage = res.statusCode === 200 ? '助力成功' : res.message
            that.helpResultVisible = true
          }
        })
      }
    },
    onCheckStatus: debounce(async function() {
      this.isLogin = await this.handleUserAuth()
      console.log('isLogin', this.isLogin)
      if (!this.isLogin) return false
      if (this.errCode === 509) {
        uni.showToast({
          title: '本次活动期间注销账号后不允许抽奖',
          icon: 'none',
          mask: true
        })
        return
      }
      await this.recordActivitySource()
      await this.judgeActivityValidity()
      await this.checkEface()
    }, 1500),
    async onShowMethod() {
      this.isLogin = await this.handleUserAuth()
      console.log('isLogin', this.isLogin)
      if (!this.isLogin) return false
      await this.recordActivitySource()
      await this.judgeActivityValidity()

      if (this.sharePersonalCode && this.shareFrom && !this.hasLottery) {
        await this.notWindowCheckEface()
        await this.lotteryHelp()
      } else {
        await this.checkEface()
      }

      await this.checkActivityDetail()
    },
    async checkActivityTime() {
      const res = await wxGetUserInfo({})
      console.log('res', res)
      // this.isEnd = true
    },
    bindEface() {
      this.efaceVisible = false
      app.globalData.zcatTrack('绑定电子面单-点击次数')
      uni.navigateTo({
        url: '/pagesPackage/center/page/eFaceAccount/eFaceAccount?source=6'
      })
    },
    notWindowCheckEface() {
      querySheetListBySceneApi({
        scene: 'OPERATE_THE_ACTIVITY'
      }).then(res => {
        if (res.status) {
          if (res.result && res.result.length > 0) {
            this.hasEface = true
          } else {
            this.hasEface = false
          }
        } else {
          this.hasEface = false
        }
      })
    },
    // 检查电子面单
    checkEface() {
      querySheetListBySceneApi({
        scene: 'OPERATE_THE_ACTIVITY'
      }).then(res => {
        if (res.status) {
          if (res.result && res.result.length > 0) {
            this.hasEface = true
          } else {
            this.hasEface = false
            this.efaceVisible = true
            app.globalData.zcatTrack('绑定电子面单-弹窗次数')
          }
        } else {
          this.hasEface = false
          if (res.statusCode === -100 || res.statusCode === 500 || res.statusCode === '500') {
            this.efaceVisible = true
            app.globalData.zcatTrack('绑定电子面单-弹窗次数')
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        }
      })
      // this.efaceVisible = true
    },
    closeEfacePopup() {
      this.efaceVisible = false
    },
<<<<<<< HEAD
    async handleUserAuth () {
=======
    async handleUserAuth() {
>>>>>>> feature-V3.69.0
      if (!app.globalData.store.getters || !app.globalData.store.getters.mobile) {
        await wxGetUserInfo().then(async res => {
          if (!res) {
            this.setData({
              authVisible: true
<<<<<<< HEAD
            });
            return false;
          } 
            await wxLogin()
              .then((res) => miniappLogin(res))
              .then((res) => {
                console.log('res', res)
                if (!res) {
                  uni.showModal({
                    title: '温馨提示',
                    content: '登录后才可进行更多操作，请登录',
                    cancelText: '暂不登录',
                    confirmText: '立即登录',
                    cancelColor: '#333333',
                    confirmColor: '#0659EE',
                    success (res) {
                      uni.hideLoading();

                      if (res.confirm) {
                        uni.navigateTo({
                          url: '/pages/authorization/authorization'
                        });
                      } else if (res.cancel) {
                        //
                      }
                    }
                  });
                  return false;
                } 
					return true;
				
              });
          
        });
=======
            })
            return false
          }
          await wxLogin()
            .then(res => miniappLogin(res))
            .then(res => {
              console.log('res', res)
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
>>>>>>> feature-V3.69.0
      } else {
        return true
      }
    },

<<<<<<< HEAD
    getUserInfo (e) {
=======
    getUserInfo(e) {
>>>>>>> feature-V3.69.0
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        console.log('用户拒绝授权')
        return
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
<<<<<<< HEAD
          this.onShowClone3389({});
        });
        this.closeAuthPopup();
=======
          this.onShowClone3389({})
        })
        this.closeAuthPopup()
>>>>>>> feature-V3.69.0
        const params = {
          eventId: '00002'
        }
        setBuriedPoint(params)
      })
    },

    // 关闭授权弹窗
<<<<<<< HEAD
    closeAuthPopup () {
=======
    closeAuthPopup() {
>>>>>>> feature-V3.69.0
      this.setData({
        authVisible: false
      })
    },
    touchmove(e) {
      console.log('占位：函数 touchmove 未声明')
    }
  }
}
</script>
<style scoped lang="scss">
.help-result-popup-detail {
  background: url('https://fscdn.zto.com/fs41/M0B/20/AA/CgRRbWOqZHiAcscUAAAVtqTsf_U501.png') center center no-repeat;
  background-size: 403rpx 232rpx;
  width: 403rpx;
  height: 232rpx;
  .help-resul-list {
    position: absolute;
    top: 0;
    left: 0;
    text-align: center;
    width: 100%;
    .help-messsage {
      font-size: 26rpx;
      color: #333333;
      padding-top: 50rpx;
    }
    .close-image {
      padding-top: 40rpx;
      width: 253rpx;
      height: 53rpx;
    }
  }
}
.help-popup-detail {
  background: url('https://fscdn.zto.com/fs41/M03/FA/76/CgRRbWOpWPWAQ-KYABWgVif0uUk600.png') center center no-repeat;
  background-size: 558rpx 904rpx;
  width: 558rpx;
  height: 904rpx;
  .helpCloseList {
    position: absolute;
    top: 22rpx;
    right: 19rpx;
    .close-image {
      width: 35rpx;
      height: 35rpx;
    }
  }
}
.eface-popup-detail {
  background: url('https://fscdn.zto.com/fs21/M03/07/02/CgRRhWOcLrSARgISAAJso7bZ4Bg261.png') center center no-repeat;
  background-size: 573rpx 311rpx;
  width: 573rpx;
  height: 311rpx;
  .efaceBtnList {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: absolute;
    left: 45rpx;
    bottom: 60rpx;

    .cancel-image {
      width: 175rpx;
      height: 65rpx;
    }
    .bind-image {
      width: 294rpx;
      height: 65rpx;
      padding-left: 20rpx;
    }
  }
}
.prize-draw {
  .prize-bkg {
    width: 100%;
    height: 2600rpx;
    display: block;
  }
  .activity-info {
    position: absolute;
    top: 1280rpx;
    left: 105rpx;
    .myPrize {
      position: absolute;
      top: -30rpx;
      left: -55rpx;
      .myPrizeBtn {
        width: 129rpx;
        height: 49rpx;
      }
    }
    .isEnd {
      position: absolute;
      top: 100rpx;
      left: 100rpx;
      .isEnd-image {
        width: 382rpx;
        height: 68rpx;
      }
    }
    .join-method {
      background: url(https://fscdn.zto.com/fs21/M00/F1/4E/CgRRhWObzkqAVydUAAEo5bXr3E8652.png) center center no-repeat;
      background-size: 540rpx 220rpx;
      width: 540rpx;
      height: 220rpx;
      position: relative;
      .photoList {
        position: absolute;
        padding: 14rpx 34rpx;
        bottom: 0;
        left: 0;
        display: flex;
        align-items: center;
        .photo {
          padding: 0 16rpx;
          width: 68rpx;
          height: 68rpx;
        }
      }
      .operation {
        position: absolute;
        right: 0;
        bottom: 0;
        padding: 20rpx;
        .invite-btn {
          padding: 0;
          border: none;
          border-radius: 0;
          line-height: 0;
          background: transparent;
          &::after {
            border: none;
          }
        }
        .operationBtn {
          width: 134rpx;
          height: 55rpx;
        }
      }
    }
  }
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
  color: #333;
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

.my-bg {
  width: 100%;
  height: 552rpx;
}
</style>
