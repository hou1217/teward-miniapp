<template>
  <view class="container">
    <view class="box-c">
      <view class="title"
        >请正确填写门店合作交件网点，如若有误，将会影响门店寄件结算！<text class="title-tips"
          >（仅需开通到店寄业务时填写，其它业务不涉及）</text
        ></view
      >
      <!-- 网点编码 -->
      <view class="phone" @tap.stop="reSelectSite">
        <view class="phone-left">
          <zto-name-input
            ref="ztoNameInput"
            v-model="bindSiteObj.siteName"
            :isFocusName="isFocusName"
            :title="'交件网点'"
            :maxlength="100"
            :placeholdStr="'请输入交件网点'"
            :errName="errMsgObj.errName"
            :isShowClose="false"
            @tapInputName="tapInputName"
            @clearName="clearName"
            @input="inputName"
            @blur="blurName"
          ></zto-name-input>
        </view>
        <view class="phone-right">
          <image
            class="phone-right-icon"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
            mode="aspectFit"
          />
        </view>
      </view>
      <!-- 手机号 -->
      <view class="phone">
        <view class="phone-left">
          <zto-name-input
            ref="ztoPhoneInput"
            v-model="bindSiteObj.phone"
            :isFocusName="isFocusTel"
            :title="'手机号'"
            :maxlength="16"
            :inputType="'text'"
            :isShowClose="false"
            :placeholdStr="'通过交件网点自动带出'"
            :errName="errMsgObj.errTel"
            @tapInputName="tapInputTel"
            @clearName="clearPhone"
            @input="inputTel"
            @blur="blurTel"
          ></zto-name-input>
        </view>
        <view v-if="mobileList.length > 1" class="phone-right" @tap.stop="reSelectPhone">
          更换
          <image
            class="phone-right-icon"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
            mode="aspectFit"
          />
        </view>
      </view>
      <!-- 图形验证码 -->
      <view class="pic">
        <view class="pic-left">
          <zto-name-input
            ref="ztoPicInput"
            v-model="bindSiteObj.picValide"
            :isFocusName="isFocusPicValide"
            :title="'图形验证码'"
            :maxlength="8"
            :inputType="'text'"
            :placeholdStr="'请输入图形验证码'"
            :errName="errMsgObj.errPicValide"
            @tapInputName="tapInputPic"
            @clearName="clearPic"
            @input="inputPic"
            @blur="blurPic"
          ></zto-name-input>
        </view>
        <view class="pic-right">
          <image class="pic-right-icon" :src="imageVerify.image" mode="aspectFit" @tap.stop="refreshImageVerify" />
        </view>
      </view>
      <view class="message">
        <view class="message-left">
          <zto-name-input
            ref="ztoMessageInput"
            v-model="bindSiteObj.messageValide"
            :isFocusName="isFocusMessageValide"
            :title="'短信验证码'"
            :maxlength="8"
            :inputType="'text'"
            :placeholdStr="'请输入短信验证码'"
            :errName="errMsgObj.errMessageValide"
            @tapInputName="tapInputMessage"
            @clearName="clearMessage"
            @input="inputMessage"
            @blur="blurMessage"
          ></zto-name-input>
        </view>
        <view class="message-right messageBtn" :class="{ disabled: smsVerify.disabled }" @tap.stop="onSendSmsCode"
          ><span>{{ smsVerify.text }}</span></view
        >
      </view>
      <!-- 短信验证码 -->
    </view>
    <!-- 提交按钮 -->
    <bottom-submit
      ref="bottomSubmit"
      :submitTxt="'提交'"
      :submitDisable="false"
      :bgColor="'#fff'"
      @submit="submit"
    ></bottom-submit>
    <!-- 提交失败弹窗 -->
    <zto-dialog
      ref="dialogSubmitType"
      :isShowTitle="false"
      :maskClick="true"
      :title="submitFailTitle"
      :btnList="btnList"
      @confirms="valideTypeBtnConcels"
    >
      <view slot="content" class="info">
        <view class="info-title">{{ submitFailTitle }}</view>
        <view class="title-one">
          如还有疑问，可拨打电话
        </view>
        <view class="title-two" @tap.stop="handleMobile('021-31185738')">
          021-31185738
        </view>
      </view>
    </zto-dialog>
    <zto-action-sheet
      ref="actionSheet"
      :show="showActionSheet"
      :tips="tips"
      :item-list="mobileList"
      :mask-closable="maskClosable"
      :color="color"
      :size="size"
      :is-cancel="isCancel"
      @click="itemClick"
      @cancel="closeActionSheet"
    ></zto-action-sheet>
  </view>
</template>

<script>
import bottomSubmit from '@/components/bottomSubmit/bottomSubmit'
import { filterSpaceAll } from '@/utils/regExps'
import { debounce, showTip } from '@/utils/util'
import { bindStoreApi, phoneQueryApi, rebindStoreApi } from '@/api/shopVersion/index'
import {
  bindDeliverSiteApi,
  getGraphicVerificationCodeCommonApi,
  sendBindDeliverSiteSmsApi
} from '@/api/storeShopOrder'

export default {
  components: {
    bottomSubmit
  },
  mixins: [],
  props: {},
  data() {
    return {
      pageName: 'assignSite',
      isReBinding: false,
      isLogin: false,
      isFistLoading: true,
      isFocusName: false, // 是否聚焦 网点编码
      isFocusTel: false, // 是否聚焦 电话
      isFocusPicValide: false, // 是否聚焦 图形验证码
      isFocusMessageValide: false, // 是否聚焦短信验证码
      errMsgObj: {
        errName: '',
        errTel: '',
        errPicValide: '',
        errMessageValide: ''
      },
      bindSiteObj: {
        siteCode: '',
        siteName: '',
        phone: '',
        phoneId: '',
        picValide: '',
        messageValide: ''
      },
      selectSiteObj: null,
      // 图片验证码
      imageVerify: {
        image: '',
        picId: ''
      },
      // 短信验证码
      smsVerify: {
        text: '发送验证码',
        disabled: false,
        time: 60,
        interval: null
      },
      mobileList: [],
      storeList: [],
      isFirstSure: false,
      btnList: [{ text: '我知道了', event: 'confirms' }],
      submitFailTitle: '',
      timeoutId: null,
      hidePopper: true,
      showActionSheet: false,
      tips: '以下为当前门店绑定手机号，任选其一验证即可',
      isCancel: true,
      color: '#8B93A4',
      size: 28,
      maskClosable: true,
      isSubmiting: false,
      isEditoringName: false
    }
  },
  watch: {},
  onLoad(options) {
    console.log('options', options)
    this.isReBinding = options.isReBinding || false
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin(false)
    this.isLogin = !!res
    if (this.isLogin && this.isFistLoading) {
      this.initData()
    }
  },
  onUnload() {
    clearTimeout(this.timeoutId)
    this.timeoutId = null
    // 清空短信验证码计时器
    this.smsVerify && this.smsVerify.interval && clearInterval(this.smsVerify.interval)
  },
  methods: {
    initData() {
      this.refreshImageVerify()
      this.isFistLoading = false
    },
    refreshImageVerify() {
      this.hidePopper = true
      getGraphicVerificationCodeCommonApi({ type: 18 }).then(res => {
        if (res.status) {
          this.imageVerify.image = res.result.image
          this.imageVerify.picId = res.result.picId
          return
        }
        showTip(res.message || '网络异常，请稍后重试', '', 2000)
      })
    },
    onSendSmsCode() {
      const that = this
      this.hidePopper = true
      if (this.smsVerify.disabled) return
      new Promise((resolve, reject) => {
        clearTimeout(this.timeoutId)
        that.timeoutId = setTimeout(() => {
          // 表单校验完成再次校验值
          const { siteCode, phone, phoneId, picValide } = that.bindSiteObj
          const { errName, errTel, errPicValide } = that.errMsgObj
          console.log(siteCode, phone, phoneId)
          if (siteCode && phone && phoneId && picValide && !errName && !errTel && !errPicValide) {
            resolve()
            return
          }
          reject()
        }, 500)
      })
        .then(() =>
          sendBindDeliverSiteSmsApi({
            mobileId: this.bindSiteObj.phoneId,
            type: 18,
            picCode: this.bindSiteObj.picValide,
            picId: this.imageVerify.picId,
            siteCode: this.bindSiteObj.siteCode
          })
        )
        .then(res => {
          console.log('sendBindDeliverSiteSmsApi')
          if (res.status) {
            that.smsVerify.text = `${that.smsVerify.time}s后重新发送`
            that.smsVerify.disabled = true
            that.smsVerify.interval = setInterval(() => {
              that.smsVerify.time--
              that.smsVerify.text = `${that.smsVerify.time}s后重新发送`
              if (that.smsVerify.time === 0) {
                that.resetSmsVerify()
              }
            }, 1000)
          } else {
            this.refreshImageVerify()
            showTip(res.message || '网络异常，请稍后重试', '', 2000)
          }
        })
        .catch(e => {})
    },
    resetSmsVerify() {
      this.smsVerify && this.smsVerify.interval && clearInterval(this.smsVerify.interval)
      this.smsVerify.text = '发送验证码'
      this.smsVerify.disabled = false
      this.smsVerify.time = 60
    },
    getMobileList(list) {
      if (!this.bindSiteObj.siteCode) {
        this.mobileList = []
        return
      }
      console.log(this.bindSiteObj.siteCode)
      let siteBindingPhoneDTOList = list || []
      siteBindingPhoneDTOList = siteBindingPhoneDTOList.map(el => {
        el.text = el.mobile
        el.color = '#1F2835'
        el.fontWeight = 600
        return el
      })
      this.mobileList = siteBindingPhoneDTOList
      console.log('this.mobileList====', this.mobileList)
      this.phoneSelectChange(this.mobileList[0].mobileId, this.mobileList[0].mobile)
    },
    phoneSelectChange(val, phone) {
      this.$set(this.bindSiteObj, 'phoneId', val)
      let phoneVal = phone
      if (phone && phone.length >= 7) {
        phoneVal = `${phone.slice(0, 3)}****${phone.slice(phone.length - 4, phone.length)}`
      }
      this.$set(this.bindSiteObj, 'phone', phoneVal)
    },
    siteSelectChange(val, siteCode, siteName, isTips = false) {
      this.$set(this.bindSiteObj, 'siteCode', siteCode)
      this.$set(this.bindSiteObj, 'siteName', siteName)
      // 触发校验 交件网点是否正确
      this.siteValidator(isTips)
      this.getMobileList(val.mobileList)
    },
    siteValidator(isTips = false) {
      if (this.isFirstSure) return
      console.log('----siteValidator:', this.bindSiteObj)
      if (!this.bindSiteObj.siteCode) {
        this.$set(this.errMsgObj, 'errName', '请选择交件网点')
        return
      }
      this.$set(this.errMsgObj, 'errName', null)
    },
    clearName() {
      this.hidePopper = true
      this.siteSelectChange('', '', '')
      this.clearPhone()
      this.clearPic()
      this.clearMessage()
    },
    clearPhone() {
      this.$set(this.bindSiteObj, 'phone', null)
      this.$set(this.bindSiteObj, 'phoneId', null)
    },
    clearPic() {
      this.$set(this.bindSiteObj, 'picValide', null)
    },
    clearMessage() {
      this.$set(this.bindSiteObj, 'messageValide', null)
    },
    // 校验表单-网点编码
    tapInputName() {
      setTimeout(() => {
        this.isEditoringName = true
        this.isFocusName = true
      }, 300)
    },
    // 校验表单-网点编码
    inputName(e) {
      let val = e.trim()
      if (val && val.length > 100) {
        val = val.slice(0, 100)
      }
      this.$set(this.bindSiteObj, 'name', val)
    },
    // 校验表单-网点编码
    blurName() {
      const name = this.bindSiteObj.siteCode
      if (name) {
        this.$set(this.bindSiteObj, 'siteCode', name)
      }
      // 获取storeUniqueCode
      // if (this.isEditoringName) {
      // }
      // this.getStoreListByStoreCode(name)

      this.hidePopper = true
      setTimeout(() => {
        this.isFocusName = false
      }, 200)
    },
    // 校验表单-电话
    tapInputTel() {
      this.hidePopper = true
      this.siteValidator()
      if (this.mobileList.length > 1) {
        this.reSelectPhone()
      } else if (this.mobileList.length === 1) {
        showTip('手机号不可更改', '', 2000)
      }
    },
    // 校验表单-电话
    inputTel: debounce(function(e) {
      const tel = e
      const phoneStr = filterSpaceAll(tel).replace(/[^0-9-]/g, '')
      this.$set(this.bindSiteObj, 'phone', phoneStr)
      this.validateTel()
    }, 100),
    // 校验表单-电话
    blurTel() {
      this.hidePopper = true
      const tel = this.bindSiteObj.phone
      const phoneStr = filterSpaceAll(tel).replace(/[^0-9-]/g, '')
      this.$set(this.bindSiteObj, 'phone', phoneStr)
      this.validateTel()
      setTimeout(() => {
        this.isFocusTel = false
      }, 200)
    },
    // 校验表单-电话
    validateTel() {
      if (this.isFirstSure) return
      const { phone } = this.bindSiteObj
      let errTel
      if (!phone) {
        errTel = '请填写手机号'
        this.$set(this.errMsgObj, 'errTel', errTel)
        return
      }
      // if (!isMobileOrTelS(phone)) {
      //   errTel = '手机号格式有误'
      //   this.$set(this.errMsgObj, 'errTel', errTel)
      //   return
      // }
      this.$set(this.errMsgObj, 'errTel', null)
    },
    // 校验表单-图形验证码
    tapInputPic() {
      this.hidePopper = true
      this.siteValidator()
      this.validateTel()
      setTimeout(() => {
        this.isFocusPicValide = true
      }, 300)
    },
    // 校验表单-图形验证码
    inputPic: debounce(function(e) {
      const picValide = e
      this.$set(this.bindSiteObj, 'picValide', picValide)
    }, 100),
    // 校验表单-图形验证码
    blurPic() {
      this.hidePopper = true
      const picValide = this.bindSiteObj.picValide
      if (picValide) {
        this.$set(this.bindSiteObj, 'picValide', picValide)
      }
      this.validatePic()
      setTimeout(() => {
        this.isFocusPicValide = false
      }, 200)
    },
    // 校验表单-图形验证码
    validatePic() {
      if (this.isFirstSure) return
      const { picValide } = this.bindSiteObj
      let errPicValide
      if (!picValide) {
        errPicValide = '请输入图形验证码'
        this.$set(this.errMsgObj, 'errPicValide', errPicValide)
        return
      }
      this.$set(this.errMsgObj, 'errPicValide', null)
    },

    // 校验表单-短信验证码
    tapInputMessage() {
      this.hidePopper = true
      // 触发校验 门店编码是否正确
      this.siteValidator()
      this.validateTel()
      this.validatePic()
      setTimeout(() => {
        this.isFocusMessageValide = true
      }, 300)
    },
    // 校验表单-短信验证码
    inputMessage: debounce(function(e) {
      const messageValue = e
      const messageValide = filterSpaceAll(messageValue).replace(/[^0-9]/g, '')
      this.$set(this.bindSiteObj, 'messageValide', messageValide)
      this.validateMessage()
    }, 100),
    // 校验表单-短信验证码
    blurMessage() {
      this.hidePopper = true
      const messageValide = this.bindSiteObj.messageValide
      const messageValue = filterSpaceAll(messageValide).replace(/[^0-9]/g, '')
      this.$set(this.bindSiteObj, 'messageValide', messageValue)
      this.validateMessage()
      setTimeout(() => {
        this.isFocusMessageValide = false
      }, 200)
    },
    // 校验表单-短信验证码
    validateMessage() {
      if (this.isFirstSure) return
      const { messageValide } = this.bindSiteObj
      let errMessageValide
      if (!messageValide) {
        errMessageValide = '请输入短信验证码'
        this.$set(this.errMsgObj, 'errMessageValide', errMessageValide)
        return
      }
      this.$set(this.errMsgObj, 'errMessageValide', null)
    },
    reSelectSite() {
      console.log('goSelectSite')
      uni.navigateTo({
        url: '/my/assignSite/siteSelectList'
      })
    },
    // 更换手机号
    reSelectPhone() {
      this.hidePopper = true
      this.showActionSheet = true
    },
    valideTypeBtnConcels() {
      this.$refs.dialogSubmitType.close()
    },
    closeActionSheet() {
      this.showActionSheet = false
    },
    itemClick(e) {
      const that = this
      const index = e.index
      console.log('---itemClick:', index)
      let item
      if (index < that.mobileList.length && index >= 0) {
        item = that.mobileList[index]
      } else {
        item = that.mobileList[0]
      }
      let phoneVal = item.mobile
      if (item.mobile && item.mobile.length >= 7) {
        phoneVal = `${item.mobile.slice(0, 3)}****${item.mobile.slice(item.mobile.length - 4, item.mobile.length)}`
      }
      that.$set(that.bindSiteObj, 'phone', phoneVal)
      that.$set(that.bindSiteObj, 'phoneId', item.mobileId)
      // 校验手机号
      that.validateTel()
      that.closeActionSheet()
    },
    // 拨打电话
    handleMobile(mobile) {
      uni.makePhoneCall({
        phoneNumber: mobile,
        success() {},
        fail() {}
      })
    },
    submit() {
      const that = this
      this.hidePopper = true
      if (that.isSubmiting) return
      that.isSubmiting = true
      // 最终校验
      that.siteValidator()
      that.validateTel()
      that.validatePic()
      that.validateMessage()
      const { siteName, siteCode, phone, phoneId, picValide, messageValide } = that.bindSiteObj
      const { errName, errTel, errPicValide, errMessageValide } = that.errMsgObj
      const { image, picId } = this.imageVerify
      if (
        !(
          siteName &&
          phone &&
          siteCode &&
          phoneId &&
          messageValide &&
          picValide &&
          image &&
          picId &&
          !errName &&
          !errTel &&
          !errPicValide &&
          !errMessageValide
        )
      ) {
        console.log('----submit拦截：', that.bindSiteObj)
        that.isSubmiting = false
        return
      }
      console.log('----submit通过：', that.bindSiteObj)
      // 校验完成
      bindDeliverSiteApi({
        type: 18,
        code: that.bindSiteObj.messageValide,
        siteCode: that.bindSiteObj.siteCode
      })
        .then(res => {
          if (res.status) {
            const msg = '绑定成功'
            setTimeout(() => {
              showTip(msg, '', 2000)
            }, 1000)
            setTimeout(() => {
              that.isSubmiting = false
              uni.redirectTo({
                url: '/my/assignSite/assignSiteDetail'
              })
            }, 600)
          } else {
            showTip(res.message || '网络异常，请稍后重试', '', 2000)
            // that.submitFailTitle = res.message || '网络异常，请稍后重试'
            // that.$refs.dialogSubmitType.open()
            that.refreshImageVerify()
            // showTip(res.message || '网络异常，请稍后重试', '', 2000)
            that.isSubmiting = false
          }
        })
        .catch(error => {})
    }
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
