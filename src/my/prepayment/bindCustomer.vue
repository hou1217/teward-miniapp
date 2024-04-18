<template>
  <view class="container">
    <view class="box-c">
      <view class="name">
        <view class="name-left">
          <zto-name-input
            ref="ztoNameInput"
            v-model="shopObj.customerCode"
            :isFocusName="isFocusName"
            :title="'客户编码'"
            :maxlength="100"
            :placeholdStr="'请输入客户编码'"
            :errName="errMsgObj.errName"
            :isShowClose="false"
            @tapInputName="tapInputName"
            @clearName="clearName('customerCode')"
            @input="inputName"
            @blur="blurName"
          ></zto-name-input>
        </view>
      </view>
      <!-- 手机号 -->
      <view class="phone">
        <view class="phone-left">
          <zto-name-input
            ref="ztoPhoneInput"
            v-model="shopObj.phone"
            :isFocusName="isFocusTel"
            :title="'手机号'"
            :maxlength="16"
            :inputType="'text'"
            :isShowClose="false"
            :placeholdStr="'根据客户编码自动填入'"
            :errName="errMsgObj.errTel"
            @input="inputTel"
            @blur="blurTel"
          ></zto-name-input>
        </view>
      </view>
      <!-- 图形验证码 -->
      <view class="pic">
        <view class="pic-left">
          <zto-name-input
            ref="ztoPicInput"
            v-model="shopObj.picValide"
            :isFocusName="isFocusPicValide"
            :title="'图形验证码'"
            :maxlength="8"
            :inputType="'text'"
            :placeholdStr="'请输入验证码'"
            :errName="errMsgObj.errPicValide"
            @tapInputName="tapInputPic"
            @clearName="clearName('picValide')"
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
            v-model="shopObj.messageValide"
            :isFocusName="isFocusMessageValide"
            :title="'短信验证码'"
            :maxlength="8"
            :inputType="'text'"
            :placeholdStr="'请输入验证码'"
            :errName="errMsgObj.errMessageValide"
            @tapInputName="tapInputMessage"
            @clearName="clearName('messageValide')"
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
    <view class="submitbtn" @click="onSubmit">提交</view>
    <customer-dialog
      ref="customerDialog"
      :sheetList="sheetList"
      :walletList="walletList"
      @handleSubmit="handleSubmit"
    ></customer-dialog>
  </view>
</template>

<script>
import CustomerDialog from './customerDialog'
import { filterSpaceAll } from '@/utils/regExps'
import { debounce, showTip } from '@/utils/util'
import {
  sendBindingSmsCodeApi,
  getGraphicVerificationCodeCommonApi,
  prePayWalletBindApi,
  querySheetByCustomerCodeApi,
  checkSmsApi,
  prePayWalletQueryMobileApi
} from '@/api/prepayment/prepayment'

export default {
  components: {
    CustomerDialog
  },
  props: {},
  data() {
    return {
      isLogin: false,
      isFocusName: false, // 是否聚焦 客户编码
      isFocusTel: false, // 是否聚焦 电话
      isFocusPicValide: false, // 是否聚焦 图形验证码
      isFocusMessageValide: false, // 是否聚焦短信验证码
      errMsgObj: {
        errName: '',
        errTel: '',
        errPicValide: '',
        errMessageValide: ''
      },
      shopObj: {
        customerCode: '',
        phone: '',
        phoneId: '',
        picValide: '',
        messageValide: ''
      },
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
      timeoutId: null,
      isSubmiting: false,
      sheetList: [],
      walletList: []
    }
  },
  watch: {},
  onLoad(options) {},
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin(false)
    this.isLogin = !!res
    if (this.isLogin) {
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
    },
    refreshImageVerify() {
      getGraphicVerificationCodeCommonApi({ type: 17 }).then(res => {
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
      if (this.smsVerify.disabled) return
      if (!this.shopObj.picValide) {
        this.$set(this.errMsgObj, 'errPicValide', '请输入图形验证码')
        return
      }
      sendBindingSmsCodeApi({
        type: 17,
        authCode: this.shopObj.picValide,
        picId: this.imageVerify.picId,
        customerCode: this.shopObj.customerCode
      })
        .then(res => {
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
    phoneSelectChange(val, phone) {
      this.$set(this.shopObj, 'phoneId', val)
      let phoneVal = phone
      if (phone && phone.length >= 7) {
        phoneVal = `${phone.slice(0, 3)}****${phone.slice(phone.length - 4, phone.length)}`
      }
      this.$set(this.shopObj, 'phone', phoneVal)
    },
    customerCodeValidator() {
      if (!this.shopObj.customerCode) {
        this.$set(this.errMsgObj, 'errName', '请输入门店编码')
        return false
      }
      this.$set(this.errMsgObj, 'errName', null)
      return true
    },
    clearName(key) {
      this.$set(this.shopObj, key, null)
    },
    // 校验表单-门店编码
    tapInputName() {
      setTimeout(() => {
        this.isFocusName = true
      }, 300)
    },
    // 校验表单-门店编码
    inputName(e) {
      let val = e.trim()
      if (val && val.length > 100) {
        val = val.slice(0, 100)
      }
      this.$set(this.shopObj, 'customerCode', val)
    },
    // 校验表单-门店编码
    blurName() {
      const customerCode = this.shopObj.customerCode
      if (customerCode) {
        this.$set(this.shopObj, 'customerCode', customerCode)
      }
      const customerCodeValidator = this.customerCodeValidator()
      if (customerCodeValidator) this.queryMobile()
      setTimeout(() => {
        this.isFocusName = false
      }, 200)
    },
    // 根据客户编码获取手机号
    async queryMobile() {
      console.log('查询手机号')
      try {
        const { status, result, message } = await prePayWalletQueryMobileApi({
          customerCode: this.shopObj.customerCode
        })
        if (status && result) {
          this.$set(this.shopObj, 'phone', result)
        } else {
          this.$set(this.errMsgObj, 'errName', message)
        }
      } catch (error) {}
    },
    // 根据客户编码查询面单
    async querySheetByCustomerCode() {
      try {
        const { status, result, message } = await querySheetByCustomerCodeApi({
          customerCode: this.customerCode,
          pageSize: 10,
          current: 1
        })
        if (status && result) {
          this.sheetList = result?.list || []
        } else {
          this.$set(this.errMsgObj, 'errName', message)
        }
      } catch (error) {}
    },
    // 根据客户编码查询客户的预付款钱包
    async findPrePayWallet() {
      try {
        const { status, result, message } = await findPrePayWalletApi({ customerCode: this.customerCode })
        if (status && result) {
          this.walletList = result || []
        } else {
          this.$set(this.errMsgObj, 'errName', message)
        }
      } catch (error) {}
    },
    // 校验表单-电话
    inputTel: debounce(function(e) {
      const tel = e
      const phoneStr = filterSpaceAll(tel).replace(/[^0-9-]/g, '')
      this.$set(this.shopObj, 'phone', phoneStr)
      this.validateTel()
    }, 100),
    // 校验表单-电话
    blurTel() {
      const tel = this.shopObj.phone
      const phoneStr = filterSpaceAll(tel).replace(/[^0-9-]/g, '')
      this.$set(this.shopObj, 'phone', phoneStr)
      this.validateTel()
      setTimeout(() => {
        this.isFocusTel = false
      }, 200)
    },
    // 校验表单-电话
    validateTel() {
      const { phone } = this.shopObj
      let errTel
      if (!phone) {
        errTel = '请填写手机号'
        this.$set(this.errMsgObj, 'errTel', errTel)
        return
      }
      this.$set(this.errMsgObj, 'errTel', null)
    },
    // 校验表单-图形验证码
    tapInputPic() {
      this.customerCodeValidator()
      this.validateTel()
      setTimeout(() => {
        this.isFocusPicValide = true
      }, 300)
    },
    // 校验表单-图形验证码
    inputPic: debounce(function(e) {
      const picValide = e
      this.$set(this.shopObj, 'picValide', picValide)
    }, 100),
    // 校验表单-图形验证码
    blurPic() {
      const picValide = this.shopObj.picValide
      if (picValide) {
        this.$set(this.shopObj, 'picValide', picValide)
      }
      this.validatePic()
      setTimeout(() => {
        this.isFocusPicValide = false
      }, 200)
    },
    // 校验表单-图形验证码
    validatePic() {
      const { picValide } = this.shopObj
      let errPicValide
      if (!picValide) {
        errPicValide = '请输入图形验证码'
        this.$set(this.errMsgObj, 'errPicValide', errPicValide)
        return false
      }
      this.$set(this.errMsgObj, 'errPicValide', null)
      return true
    },

    // 校验表单-短信验证码
    tapInputMessage() {
      // 触发校验 门店编码是否正确
      this.customerCodeValidator()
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
      this.$set(this.shopObj, 'messageValide', messageValide)
      this.validateMessage()
    }, 100),
    // 校验表单-短信验证码
    blurMessage() {
      const messageValide = this.shopObj.messageValide
      const messageValue = filterSpaceAll(messageValide).replace(/[^0-9]/g, '')
      this.$set(this.shopObj, 'messageValide', messageValue)
      this.validateMessage()
      setTimeout(() => {
        this.isFocusMessageValide = false
      }, 200)
    },
    // 校验表单-短信验证码
    validateMessage() {
      const { messageValide } = this.shopObj
      let errMessageValide
      if (!messageValide) {
        errMessageValide = '请输入短信验证码'
        this.$set(this.errMsgObj, 'errMessageValide', errMessageValide)
        return false
      }
      this.$set(this.errMsgObj, 'errMessageValide', null)
      return true
    },
    // 提交校验手机号
    async onSubmit() {
      const customerCodeValidator = this.customerCodeValidator()
      const validatePic = this.validatePic()
      const validateMessage = this.validateMessage()
      console.log('customerCodeValidator', customerCodeValidator, validatePic, validateMessage)
      if (!customerCodeValidator || !validatePic || !validateMessage) {
        return
      }
      try {
        const { status, message } = await checkSmsApi({
          type: 17,
          authCode: this.shopObj.messageValide,
          customerCode: this.customerCode
        })
        if (status) {
          await this.querySheetByCustomerCode()
          await this.findPrePayWallet()
          this.$refs.customerDialog.open()
        } else {
          showTip(message, '', 2000)
        }
      } catch (error) {}
    },
    handleSubmit() {
      const that = this
      if (that.isSubmiting) return
      that.isSubmiting = true
      // 校验完成
      prePayWalletBindApi({
        customerCode: that.shopObj.customerCode
      })
        .then(res => {
          if (res.status) {
            const msg = '绑定成功'
            setTimeout(() => {
              showTip(msg, '', 2000)
            }, 1000)
          } else {
            that.refreshImageVerify()
          }
          that.isSubmiting = false
        })
        .catch(error => {})
    }
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
