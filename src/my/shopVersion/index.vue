<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2024-03-14 12:57:28
-->
<template>
  <view class="container">
    <view class="box-c">
      <view class="title">可登录三方门店APP查询门店编码（如：兔喜生活APP-我的-门店编码）</view>
      <!-- 门店编码 -->
      <zto-name-input
        ref="ztoNameInput"
        v-model="shopObj.name"
        :isFocusName="isFocusName"
        :title="'门店编码'"
        :maxlength="30"
        :placeholdStr="'请输入门店编码'"
        :errName="errMsgObj.errName"
        @tapInputName="tapInputName"
        @clearName="clearName"
        @input="inputName"
        @blur="blurName"
      ></zto-name-input>
      <!-- 手机号 -->
      <zto-name-input
        ref="ztoPhoneInput"
        v-model="shopObj.phone"
        :isFocusName="isFocusTel"
        :title="'手机号'"
        :maxlength="16"
        :inputType="'text'"
        :placeholdStr="'通过门店编码自动带出'"
        :errName="errMsgObj.errTel"
        @tapInputName="tapInputTel"
        @clearName="clearPhone"
        @input="inputTel"
        @blur="blurTel"
      ></zto-name-input>
      <!-- 图形验证码 -->
      <view class="pic">
        <view class="pic-left">
          <zto-name-input
            ref="ztoPicInput"
            v-model="shopObj.picValide"
            :isFocusName="isFocusPicValide"
            :title="'图形验证码'"
            :maxlength="6"
            :inputType="'text'"
            :placeholdStr="'请输入图形验证码'"
            :errName="errMsgObj.errPicValide"
            @tapInputName="tapInputPic"
            @clearName="clearPic"
            @input="inputPic"
            @blur="blurPic"
          ></zto-name-input>
        </view>
        <view class="pic-right"></view>
      </view>
      <view class="pic">
        <view class="pic-left">
          <zto-name-input
            ref="ztoMessageInput"
            v-model="shopObj.messageValide"
            :isFocusName="isFocusMessageValide"
            :title="'短信验证码'"
            :maxlength="6"
            :inputType="'text'"
            :placeholdStr="'请输入短信验证码'"
            :errName="errMsgObj.errMessageValide"
            @tapInputName="tapInputMessage"
            @clearName="clearMessage"
            @input="inputMessage"
            @blur="blurMessage"
          ></zto-name-input>
        </view>
        <view class="pic-right messageBtn" @tap.stop="sendMessage"><span>发送验证码</span></view>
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
        <view class="title-two">
          021-31185738
        </view>
      </view>
    </zto-dialog>
  </view>
</template>

<script>
import bottomSubmit from '@/components/bottomSubmit/bottomSubmit'
import { filterSpace, filterSpaceAll, filterEmoji } from '@/utils/regExps'
import { debounce, isMobileOrTelS, showTip } from '@/utils/util'

export default {
  components: {
    bottomSubmit
  },
  mixins: [],
  props: {},
  data() {
    return {
      pageName: 'shopVersion',
      isLogin: false,
      isFistLoading: true,
      isFocusName: false, // 是否聚焦 门店编码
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
        name: '',
        phone: '',
        picValide: '',
        messageValide: ''
      },
      isFirstSure: true,
      btnList: [{ text: '我知道了', event: 'confirms' }],
      submitFailTitle: '门店绑定失败，请核对录入信息'
    }
  },
  watch: {},
  onLoad(options) {
    console.log('options', options)
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (this.isLogin && this.isFistLoading) {
    }
  },
  onUnload() {},
  methods: {
    clearName() {
      this.$set(this.shopObj, 'name', null)
    },
    clearPhone() {
      this.$set(this.shopObj, 'phone', null)
    },
    clearPic() {
      this.$set(this.shopObj, 'picValide', null)
    },
    clearMessage() {
      this.$set(this.shopObj, 'messageValide', null)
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
      if (val && val.length > 30) {
        val = val.slice(0, 30)
      }
      this.$set(this.shopObj, 'name', val)
    },
    // 校验表单-门店编码
    blurName() {
      const name = this.shopObj.name
      if (name) {
        const filterName = filterSpace(filterEmoji(name))
        this.$set(this.shopObj, 'name', filterName)
      }
      this.validateName()
      setTimeout(() => {
        this.isFocusName = false
      }, 200)
    },
    // 校验表单-门店编码
    validateName() {
      if (this.isFirstSure) return
      const { name } = this.shopObj
      let errName
      if (!name) {
        errName = '请输入门店编码'
      } else if (name && name.length > 30) {
        errName = '门店编码不能超过30个字'
      }
      this.$set(this.errMsgObj, 'errName', errName)
    },
    // 校验表单-电话
    tapInputTel() {
      this.validateName()
      setTimeout(() => {
        this.isFocusTel = true
      }, 300)
    },
    // 校验表单-电话
    inputTel: debounce(function(e) {
      const tel = e
      const phoneStr = filterSpaceAll(tel).replace(/[^0-9-]/g, '')
      // console.log('-----inputTel:', phoneStr)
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
      if (this.isFirstSure) return
      const { phone } = this.shopObj
      let errTel
      if (!phone) {
        errTel = '请填写手机号'
        this.$set(this.errMsgObj, 'errTel', errTel)
      } else if (!isMobileOrTelS(phone)) {
        errTel = '手机号格式有误'
        this.$set(this.errMsgObj, 'errTel', errTel)
      } else {
        this.$set(this.errMsgObj, 'errTel', null)
      }
    },
    // 校验表单-图形验证码
    tapInputPic() {
      this.validateName()
      this.validateTel()
      setTimeout(() => {
        this.isFocusPicValide = true
      }, 300)
    },
    // 校验表单-图形验证码
    inputPic: debounce(function(e) {
      const picValue = e
      const picValide = filterSpaceAll(picValue).replace(/[^0-9]/g, '')
      this.$set(this.shopObj, 'picValide', picValide)
      this.validatePic()
    }, 100),
    // 校验表单-图形验证码
    blurPic() {
      const picValide = this.shopObj.picValide
      const picValue = filterSpaceAll(picValide).replace(/[^0-9]/g, '')
      this.$set(this.shopObj, 'picValide', picValue)
      this.validatePic()
      setTimeout(() => {
        this.isFocusPicValide = false
      }, 200)
    },
    // 校验表单-图形验证码
    validatePic() {
      if (this.isFirstSure) return
      const { picValide } = this.shopObj
      let errPicValide
      if (!picValide) {
        errPicValide = '请填写手机号'
        this.$set(this.errMsgObj, 'errPicValide', errPicValide)
      } else if (!isMobileOrTelS(picValide)) {
        errPicValide = '手机号格式有误'
        this.$set(this.errMsgObj, 'errPicValide', errPicValide)
      } else {
        this.$set(this.errMsgObj, 'errPicValide', null)
      }
    },

    // 校验表单-图形验证码
    tapInputMessage() {
      this.validateName()
      this.validateTel()
      this.validatePic()
      setTimeout(() => {
        this.isFocusMessageValide = true
      }, 300)
    },
    // 校验表单-图形验证码
    inputMessage: debounce(function(e) {
      const messageValue = e
      const messageValide = filterSpaceAll(messageValue).replace(/[^0-9]/g, '')
      this.$set(this.shopObj, 'messageValide', messageValide)
      this.validateMessage()
    }, 100),
    // 校验表单-图形验证码
    blurMessage() {
      const messageValide = this.shopObj.messageValide
      const messageValue = filterSpaceAll(messageValide).replace(/[^0-9]/g, '')
      this.$set(this.shopObj, 'messageValide', messageValue)
      this.validatePic()
      setTimeout(() => {
        this.isFocusMessageValide = false
      }, 200)
    },
    // 校验表单-图形验证码
    validateMessage() {
      if (this.isFirstSure) return
      const { messageValide } = this.shopObj
      let errMessageValide
      if (!messageValide) {
        errMessageValide = '请填写手机号'
        this.$set(this.errMsgObj, 'errMessageValide', errMessageValide)
      } else if (!isMobileOrTelS(picValide)) {
        errMessageValide = '手机号格式有误'
        this.$set(this.errMsgObj, 'errMessageValide', errMessageValide)
      } else {
        this.$set(this.errMsgObj, 'errMessageValide', null)
      }
    },
    sendMessage() {
      console.log('---sendMessage')
    },
    valideTypeBtnConcels() {
      this.$refs.dialogSubmitType.close()
    },
    submit() {
      console.log('---111')
      this.$refs.dialogSubmitType.open()
    }
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
