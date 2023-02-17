<template>
  <view class="container">
    <view class="send-main-container">
      <view class="panel">
        <view class="box">
          <view class="organization">
            <view class="organization-left">组织类型</view>
            <view class="organization-right">
              <view
                v-for="(tab, index) in tabs"
                :key="index"
                class="organization-right-btn"
                :class="selectIndex === index ? 'organization-right-btn-active' : ''"
                @tap="selectTab(index)"
                >{{ tab }}</view
              >
            </view>
          </view>
          <view v-if="selectIndex === 0" class="tab">
            <view class="tab-ti">
              <view class="tab-ti-left">身份证图片</view>
              <view class="tab-ti-right">请确保图片清晰，四角完整</view>
            </view>
            <view class="upload">
              <view class="cer_img_content" @tap="onUploadImg('frontUrl')">
                <view class="cer_img">
                  <image
                    class="cer_img__bg"
                    :src="uploadData.frontUrl ? uploadData.frontUrl : '/pagesPackage/static/image/sfz_tx.png'"
                  ></image>
                  <image
                    v-if="!uploadData.frontUrl"
                    class="cer_img__fg"
                    src="/pagesPackage/static/image/zxj.png"
                  ></image>
                  <view v-if="uploadData.frontUrl" class="inputagain">重新上传</view>
                </view>
                <view class="tips"
                  >身份证
                  <text class="tips-name">人面像</text>
                </view>
              </view>
              <view class="cer_img_content" @tap="onUploadImg('reverseUrl')">
                <view class="cer_img">
                  <image
                    class="cer_img__bg"
                    :src="uploadData.reverseUrl ? uploadData.reverseUrl : '/pagesPackage/static/image/sfz_gh.png'"
                  ></image>
                  <image
                    v-if="!uploadData.reverseUrl"
                    class="cer_img__fg"
                    src="/pagesPackage/static/image/zxj.png"
                  ></image>
                  <view v-if="uploadData.reverseUrl" class="inputagain">重新上传</view>
                </view>
                <view class="tips"
                  >身份证
                  <text class="tips-name">国徽面</text>
                </view>
              </view>
            </view>
            <view class="input-item item-top">
              <text class="input-item-ti">身份证姓名</text>
              <input
                v-model="uploadData.name"
                class="input-item-in"
                name="name"
                type="text"
                maxlength="14"
                placeholder="请输入身份证姓名"
                placeholder-style="text-align:left;color:#999;"
              />
            </view>
            <view class="input-item">
              <text class="input-item-ti">身份证号</text>
              <input
                v-model="uploadData.idcarNum"
                class="input-item-in"
                name="idcarNum"
                maxlength="18"
                type="idcard"
                placeholder="请输入身份证号"
                placeholder-style="text-align:left;color:#999;"
              />
            </view>
          </view>
          <view v-if="selectIndex === 1" class="tab">
            <view class="tab-ti">
              <view class="tab-ti-left">营业执照</view>
              <view class="tab-ti-right">请确保图片清晰，四角完整</view>
            </view>
            <view class="upload">
              <view class="business_license_img_content">
                <view class="business_license_img" @tap="onUploadImg('certUrl')">
                  <image
                    class="business_license_img__bg"
                    :src="uploadData.certUrl ? uploadData.certUrl : '/pagesPackage/static/image/yyzz.png'"
                  ></image>
                  <image
                    v-if="!uploadData.certUrl"
                    class="business_license_img__fg"
                    src="/pagesPackage/static/image/zxj.png"
                  ></image>
                  <view v-if="uploadData.certUrl" class="inputagain">重新上传</view>
                </view>
              </view>
            </view>
            <view class="input-item item-top">
              <text class="input-item-ti w-ti">社会使用统一代码:</text>
              <input
                v-model="uploadData.certificateNum"
                class="input-item-in"
                name="certificateNum"
                maxlength="18"
                type="text"
                placeholder="请输入社会使用统一代码"
                placeholder-style="text-align:left;color:#999;"
              />
            </view>
          </view>
        </view>
      </view>
    </view>
    <!-- 提交按钮 -->
    <bottom-submit
      ref="bottomSubmit"
      :submitTxt="uploadData.submitTxt"
      :submitDisable="submitDisable"
      :bgColor="transparent"
      @submit="submit"
    ></bottom-submit>
    <!-- 上传提示说明弹窗 -->
    <upLoadDialogTips
      ref="upLoadDialogTips"
      :btnList="btnList"
      :imageKey="imageKey"
      @onUpLoad="onUpLoad"
      @onPoto="onPoto"
    ></upLoadDialogTips>
    <!-- 授权弹窗 -->
    <zto-wx-auth
      :authVisible="authVisible"
      :canIUseGetUserProfile="canIUseGetUserProfile"
      @onCloseAuthPopup="onCloseAuthPopup"
      @getUserProfile="getUserProfile"
      @getUserInfo="getUserInfo"
    ></zto-wx-auth>
  </view>
</template>

<script>
import upLoadDialogTips from '../components/upLoadDialogTips/upLoadDialogTips'
import { commonMixin } from '@/utils/mixins/commonMixin'
import { imageRecognitionMixin } from '@/utils/mixins/imageRecognitionMixin'
import ztoWxAuth from '../../components/zto-wx-auth/zto-wx-auth'
import bottomSubmit from '@/components/bottomSubmit/bottomSubmit'
import { showTip, icertificateNum, idCardValide, newRealNameCust } from '@/utils/util.js'
// import { dto } from '@/utils/userDto.js'

// const app = getApp()
export default {
  components: {
    upLoadDialogTips,
    ztoWxAuth,
    bottomSubmit
  },
  mixins: [commonMixin, imageRecognitionMixin],
  data() {
    return {
      selectIndex: 0,
      tabs: ['个人', '公司/个人'],
      uploadData: {
        frontUrl: '',
        reverseUrl: '',
        certUrl: '',
        name: '',
        idcarNum: '',
        certificateNum: '',
        submitTxt: '提交'
      },
      imageKey: undefined, // 图片的类型
      btnList: [
        {
          name: '照片上传',
          event: 'onUpLoad'
        },
        {
          name: '开始拍摄',
          event: 'onPoto',
          active: true
        }
      ]
    }
  },
  computed: {
    submitDisable() {
      const { name, idcarNum, certificateNum } = this.uploadData
      if (this.selectIndex === 0) {
        return !name || !idcarNum
      }
      return !certificateNum
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    await this.queryHandleUserAuth()
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  methods: {
    selectTab(index) {
      if (index === this.selectIndex) return
      this.selectIndex = index
    },
    onUploadImg(key) {
      this.imageKey = key
      this.$refs.upLoadDialogTips.open()
    },
    onUpLoad() {
      this.onChooseImage(this.imageKey)
    },
    onPoto() {
      uni.navigateTo({
        url: `/pagesPackage/realNameAuth/openCamera?imageKey=${this.imageKey}`
      })
    },
    onChooseImage(key) {
      const that = this
      uni.chooseImage({
        // 限制上传图片张数
        count: 1,
        sourceType: ['album'],
        // 成功之后的回调函数
        success: res => {
          console.log('-----onChooseImage0:', res)
          const imgSize = res.tempFiles[0].size
          if (Number(imgSize) > Number(4194304)) {
            uni.showToast({
              title: '图片大小不能超过4M',
              icon: 'none'
            })
            return
          }
          const imgUrl = res.tempFilePaths[0]
          that.upLoadImage(key, imgUrl)
        },
        fail: err => {
          console.log('-----onChooseImage1:', err)
        }
      })
    },
    async upLoadImage(key, imgUrl) {
      const that = this
      const tokenRes = await that.getUploadToken()
      if (tokenRes && tokenRes.status) {
        const resp = await that.upLoadFile(tokenRes.result, imgUrl)
        if (resp) {
          const parseObj = await that.parseQualification(key, resp.fileName)
          if (parseObj) {
            that.uploadData[key] = imgUrl
            const { qualificationName, qualificationIDCard, qualificationCreditCode } = parseObj
            that.uploadData = {
              ...that.uploadData,
              qualificationName: '滑红波',
              qualificationIDCard: '410728198807152572',
              qualificationCreditCode
            }
          }
        } else {
          showTip('识别失败,请提升照片清晰度后重试')
        }
        // let hasEmpty = false
        // if (key === 'frontUrl') {
        //   const { qualificationIDCard, qualificationName } = resp
        //   that.uploadData.cerNoId = qualificationIDCard
        //   that.uploadData.cerName = qualificationName
        //   if (!qualificationIDCard || !qualificationName) {
        //     hasEmpty = true
        //   }
        // } else if (key === 'reverseUrl') {
        //   const { qualificationValidBegin, qualificationValidEnd } = resp
        //   that.uploadData.validStart = qualificationValidBegin
        //   that.uploadData.validEnd = qualificationValidEnd
        //   if (!qualificationValidBegin || !qualificationValidEnd) {
        //     hasEmpty = true
        //   }
        // } else {
        //   const {
        //     qualificationAddress,
        //     qualificationBusinessName,
        //     qualificationCreditCode,
        //     qualificationName,
        //     qualificationValidBegin,
        //     qualificationValidEnd
        //   } = resp
        //   that.uploadData.address = qualificationAddress
        //   that.uploadData.companyName = qualificationBusinessName
        //   that.uploadData.creditCode = qualificationCreditCode
        //   that.uploadData.name = qualificationName
        //   that.uploadData.certValidStart = qualificationValidBegin
        //   that.uploadData.certValidEnd = qualificationValidEnd
        //   that.uploadData.cervalidDate = `${qualificationValidBegin} 至 ${qualificationValidEnd}`
        //   if (
        //     !qualificationAddress ||
        //     !qualificationBusinessName ||
        //     !qualificationCreditCode ||
        //     !qualificationName ||
        //     !qualificationValidBegin ||
        //     !qualificationValidEnd
        //   ) {
        //     hasEmpty = true
        //   }
        // }
        // if (hasEmpty) {
        //   uni.showModal({
        //     title: '部分识别',
        //     content: '部分信息无法识别,请重新上传',
        //     showCancel: false,
        //     confirmText: '确定',
        //     cancelColor: '#333333',
        //     confirmColor: '#0659EE'
        //   })
        // }
      }
    },
    submit() {
      const { name, idcarNum, certificateNum } = this.uploadData
      let qualType
      if (this.selectIndex === 0) {
        if (!name) {
          showTip('姓名不能为空')
          return
        }
        if (name.length > 14) {
          showTip('姓名长度最长14位')
          return
        }
        if (!idcarNum) {
          showTip('证件号不能为空')
          return
        }
        if (!idCardValide(idcarNum)) {
          showTip('证件号格式不正确')
          return
        }
        qualType = 10
      } else if (this.selectIndex === 1) {
        if (!certificateNum) {
          showTip('社会统一信用代码不能为空')
          return
        }
        if (!icertificateNum(certificateNum)) {
          showTip('社会统一信用代码格式不正确')
          return
        }
        qualType = 20
      }
      this.uploadData = {
        ...this.uploadData,
        submitTxt: '实名认证中...'
      }
      newRealNameCust({ qualType, linkName: name, linkIdCardNumber: idcarNum, creditCode: certificateNum })
        .then(res => {
          const { status } = res
          if (status) {
            this.uploadData = {
              ...this.uploadData,
              submitTxt: '实名认证成功'
            }
            setTimeout(() => {
              uni.navigateBack({
                delta: 1
              })
            }, 600)
            return
          }
          showTip('网络错误，请稍后重试')
        })
        .catch(err => {
          showTip(err.message || '网络错误，请稍后重试')
        })
    }
  }
}
</script>
<style scoped lang="scss">
@import './index.scss';
</style>
