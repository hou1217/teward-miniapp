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
      <view class="name">
        <view class="name-left">
          <zto-name-input
            ref="ztoNameInput"
            v-model="shopObj.name"
            :isFocusName="isFocusName"
            :title="'门店编码'"
            :maxlength="100"
            :placeholdStr="'请输入门店编码'"
            :errName="errMsgObj.errName"
            :isShowClose="false"
            @tapInputName="tapInputName"
            @clearName="clearName"
            @input="inputName"
            @blur="blurName"
          ></zto-name-input>
        </view>
        <view v-if="!hidePopper && storeList.length > 0" class="name-list">
          <view
            v-for="(item, index) in storeList"
            :key="`${item.storeUniqueCode}-${index}`"
            class="item"
            @tap.stop="selectStoreList(item)"
          >
            {{ item.label }}
          </view>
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
            :placeholdStr="'通过门店编码自动带出'"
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
            v-model="shopObj.picValide"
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
            v-model="shopObj.messageValide"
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
import { filterSpace, filterSpaceAll, filterEmoji } from '@/utils/regExps'
import { debounce, isMobileOrTelS, showTip } from '@/utils/util'
import {
  getGraphicCodeApi,
  listStoreByStoreCodeApi,
  bindStoreApi,
  phoneQueryApi,
  rebindStoreApi,
  sendBindingSmsCodeApi
} from '@/api/shopVersion/index'

export default {
  components: {
    bottomSubmit
  },
  mixins: [],
  props: {},
  data() {
    return {
      pageName: 'shopVersion',
      isReBinding: false,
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
        storeUniqueCode: '',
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
      getGraphicCodeApi({ type: 15 }).then(res => {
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
          const { name, storeUniqueCode, phone, phoneId, picValide } = that.shopObj
          const { errName, errTel, errPicValide } = that.errMsgObj
          if (name && phone && storeUniqueCode && phoneId && picValide && !errName && !errTel && !errPicValide) {
            resolve()
            return
          }
          reject()
        }, 500)
      })
        .then(() =>
          sendBindingSmsCodeApi({
            phoneId: this.shopObj.phoneId,
            code: this.shopObj.picValide,
            picId: this.imageVerify.picId,
            storeUniqueCode: this.shopObj.storeUniqueCode
          })
        )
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
    getMobileList() {
      if (!this.shopObj.storeUniqueCode) {
        this.mobileList = []
        return
      }
      console.log(this.shopObj.storeUniqueCode)
      phoneQueryApi({
        storeUniqueCode: this.shopObj.storeUniqueCode
      })
        .then(res => {
          let storeBindingPhoneDTOList = res.result.storeBindingPhoneDTOList || []
          storeBindingPhoneDTOList = storeBindingPhoneDTOList.map(el => {
            el.text = el.phone
            el.color = '#1F2835'
            el.fontWeight = 600
            return el
          })
          this.mobileList = storeBindingPhoneDTOList
          this.phoneSelectChange(this.mobileList[0].phoneId, this.mobileList[0].phone)
        })
        .catch(err => {
          this.mobileList = []
        })
    },
    phoneSelectChange(val, phone) {
      this.$set(this.shopObj, 'phoneId', val)
      let phoneVal = phone
      if (phone && phone.length >= 7) {
        phoneVal = `${phone.slice(0, 3)}****${phone.slice(phone.length - 4, phone.length)}`
      }
      this.$set(this.shopObj, 'phone', phoneVal)
    },
    storeSelectChange(val, name, isTips = false) {
      this.$set(this.shopObj, 'storeUniqueCode', val)
      this.$set(this.shopObj, 'name', name)
      // 触发校验 门店编码是否正确
      this.storeValidator(isTips)
      this.getMobileList()
    },
    storeValidator(isTips = false) {
      if (this.isFirstSure) return
      console.log('----storeValidator:', this.shopObj)
      if (!this.shopObj.storeUniqueCode || !this.shopObj.name) {
        this.$set(this.errMsgObj, 'errName', '请输入门店编码')
        return
      }
      const store = (this.storeList || []).find(item => item.storeUniqueCode === this.shopObj.storeUniqueCode)
      console.log('----storeValidator-store:', store)
      if (!store) {
        this.$set(this.errMsgObj, 'errName', '请输入正确的门店编码')
        if (isTips) {
          showTip('请输入正确的门店编码', '', 2000)
        }
        return
      }
      if (!store.canBeBound) {
        this.$set(this.errMsgObj, 'errName', store.canNotBoundReason || '请输入正确的门店编码')
        if (isTips) {
          showTip(store.canNotBoundReason || '请输入正确的门店编码', '', 2000)
        }
        return
      }
      this.$set(this.errMsgObj, 'errName', null)
    },
    getStoreListByStoreCode(code) {
      // code不存在, 或者code里包含（, 不查接口
      if (!code || code.indexOf('（') !== -1 || code.indexOf(':') !== -1) {
        // this.$set(this.errMsgObj, 'errName', '请输入正确的门店编码')
        return
      }

      uni.showLoading()
      listStoreByStoreCodeApi({ storeCode: code }).then(ret => {
        uni.hideLoading()
        if (ret.status) {
          this.storeList = (ret.result || []).map(item => ({
            ...item,
            label: `${item.storeUniqueCode}（${item.storeName}）`
          }))
          if (this.storeList.length > 1) {
            // 查出数量大于1个, 弹出下拉, 让用户选择
            // 如果只有1个, 默认选中
            const store = this.storeList[0]
            this.storeSelectChange(store.storeUniqueCode, store.label, true)
            setTimeout(() => {
              // 打开提示蒙层
              this.hidePopper = false
            }, 300)
          } else {
            let val = ''
            let name = ''
            if (this.storeList.length === 1) {
              // 如果只有1个, 默认选中
              const store = this.storeList[0]
              val = store.storeUniqueCode
              name = store.label
            }
            this.storeSelectChange(val, name, true)
          }
        } else {
          this.storeSelectChange('', '')
          showTip(ret.message || '网络异常，请稍后重试', '', 2000)
        }
      })
    },
    clearName() {
      this.hidePopper = true
      this.storeSelectChange('', '')
      this.clearPhone()
      this.clearPic()
      this.clearMessage()
    },
    clearPhone() {
      this.$set(this.shopObj, 'phone', null)
      this.$set(this.shopObj, 'phoneId', null)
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
        this.isEditoringName = true
        this.isFocusName = true
      }, 300)
    },
    // 校验表单-门店编码
    inputName(e) {
      let val = e.trim()
      if (val && val.length > 100) {
        val = val.slice(0, 100)
      }
      this.$set(this.shopObj, 'name', val)
    },
    // 校验表单-门店编码
    blurName() {
      const name = this.shopObj.name
      if (name) {
        this.$set(this.shopObj, 'name', name)
      }
      // 获取storeUniqueCode
      // if (this.isEditoringName) {
      // }
      this.getStoreListByStoreCode(name)

      this.hidePopper = true
      setTimeout(() => {
        this.isFocusName = false
      }, 200)
    },
    // 校验表单-电话
    tapInputTel() {
      this.hidePopper = true
      this.storeValidator()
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
      this.$set(this.shopObj, 'phone', phoneStr)
      this.validateTel()
    }, 100),
    // 校验表单-电话
    blurTel() {
      this.hidePopper = true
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
      this.storeValidator()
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
      this.hidePopper = true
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
      if (this.isFirstSure) return
      const { picValide } = this.shopObj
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
      this.storeValidator()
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
      this.hidePopper = true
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
      if (this.isFirstSure) return
      const { messageValide } = this.shopObj
      let errMessageValide
      if (!messageValide) {
        errMessageValide = '请输入短信验证码'
        this.$set(this.errMsgObj, 'errMessageValide', errMessageValide)
        return
      }
      this.$set(this.errMsgObj, 'errMessageValide', null)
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
      let phoneVal = item.phone
      if (item.phone && item.phone.length >= 7) {
        phoneVal = `${item.phone.slice(0, 3)}****${item.phone.slice(item.phone.length - 4, item.phone.length)}`
      }
      that.$set(that.shopObj, 'phone', phoneVal)
      that.$set(that.shopObj, 'phoneId', item.phoneId)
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
      that.storeValidator()
      that.validateTel()
      that.validatePic()
      that.validateMessage()
      const { name, storeUniqueCode, phone, phoneId, picValide, messageValide } = that.shopObj
      const { errName, errTel, errPicValide, errMessageValide } = that.errMsgObj
      const { image, picId } = this.imageVerify
      if (
        !(
          name &&
          phone &&
          storeUniqueCode &&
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
        console.log('----submit拦截：', that.shopObj)
        that.isSubmiting = false
        return
      }
      console.log('----submit通过：', that.shopObj)
      console.log('----submit通过1：', {
        smsCode: that.shopObj.messageValide,
        storeUniqueCode: that.shopObj.storeUniqueCode,
        phoneId: that.shopObj.phoneId
      })
      // 校验完成
      const func = that.isReBinding ? rebindStoreApi : bindStoreApi
      func({
        smsCode: that.shopObj.messageValide,
        storeUniqueCode: that.shopObj.storeUniqueCode,
        phoneId: that.shopObj.phoneId
      })
        .then(res => {
          if (res.status) {
            const msg = that.isReBinding ? '换绑成功' : '绑定成功'
            setTimeout(() => {
              showTip(msg, '', 2000)
            }, 1000)
            setTimeout(() => {
              that.isSubmiting = false
              uni.navigateTo({
                url: that.$urls.SHOP_BIND_LIST
              })
            }, 600)
          } else {
            that.submitFailTitle = res.message || '网络异常，请稍后重试'
            that.$refs.dialogSubmitType.open()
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
