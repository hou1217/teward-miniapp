<template>
  <view class="upload-claim-certificate">
    <view class="check-wrap">
      <view class="type-wraps">
        <view class="check-form">
          <!-- <view class="check-item">
            <view class="check-label">理赔类型</view>
            <view class="check-input">
              <input
                v-model="subForm.orderTypeName"
                :disabled="true"
                type="text"
                placeholder="请输入理赔类型"
                placeholder-class="placeHolderclass"
                maxlength="25"
              />
            </view>
          </view> -->
          <view class="check-item">
            <view class="check-label">运单号</view>
            <view class="check-input">
              <input
                v-model="subForm.billCode"
                :disabled="true"
                type="text"
                placeholder="请输入运单号(仅支持单个运单号）"
                placeholder-class="placeHolderclass"
                maxlength="25"
              />
            </view>
          </view>
          <view v-if="subForm.isPlatFormOrder" class="check-item">
            <view class="check-label">平台</view>
            <view class="check-input">
              <input
                v-model="subForm.platFormName"
                :disabled="true"
                type="text"
                placeholder="请输入平台"
                placeholder-class="placeHolderclass"
                maxlength="25"
              />
            </view>
          </view>
        </view>
      </view>
    </view>
    <view v-if="subForm.isPlatFormOrder" class="check-wrap">
      <view class="type-wraps">
        <view class="check-form">
          <view class="check-item-text upload">
            <view class="check-titler">
              <view class="check-titler-left">
                <view>价值证明</view>
                <image
                  class="wen-img"
                  src="https://fscdn.zto.com/fs8/M04/74/70/CgRUnWbNMVGACGDAAAAEdCpQlsw332.png"
                  @tap.stop="shareGoodsTips('文件大小≤30M。支持格式：bmp、jpg、jpeg、png')"
                ></image>
              </view>
              <view class="check-titler-right" @tap="showSamplePop">
                <view class="vieweg">查看示例</view>
                <image
                  class="arrow-img"
                  src="https://fscdn.zto.com/fs41/M04/F3/C6/CgRReWcPi3iAR6G7AAABA7uFT7k981.png"
                  mode="aspectFit"
                  @tap.stop="sharePriceTips"
                ></image>
              </view>
            </view>
            <view class="check-sub-titler alertocr"
              >截取须至少包括<span>“运单号”、“订单号”、“商品交易金额”等商品信息</span>，请截全关键信息，否则会影响理赔金额！</view
            >
            <view class="image-wrap">
              <view v-if="subForm.proofFileName" class="image-value">
                <image
                  class="close-img"
                  src="https://fscdn.zto.com/fs41/M07/40/4A/CgRReWbNhFqAbWxPAAADNQHeB4U768.png"
                  @tap="onDeleteImage('proofFileName')"
                ></image>
                <image
                  class="img"
                  :src="subForm.proofFileNameUrl"
                  mode="aspectFit"
                  @tap="prevImages(0, [subForm.proofFileNameUrl])"
                />
              </view>
              <view v-else class="image-value">
                <image
                  class="img"
                  src="https://fscdn.zto.com/fs8/M04/74/18/CgRUnWbNLueAFjDfAAAE9FmDTI0833.png"
                  mode="aspectFit"
                  @tap.stop.prevent="handleChooseImage"
                />
              </view>
            </view>
            <view
              v-if="ocrObj.ocrOrderCode || ocrObj.ocrBillCode || ocrObj.productName || ocrObj.productAmount"
              class="ai-info"
            >
              <view class="point"></view>
              <view class="ai-header">
                <image
                  class="ai-img"
                  src="https://fscdn.zto.com/fs41/M09/34/76/CgRReWbNNfiAYi9-AAADiapu8SE883.png"
                  mode="aspectFit"
                />
                <view class="ai-header-text">识别到以下信息</view>
              </view>
              <view class="ai-detail">
                <view class="ai-ocr-info">
                  <!-- <view v-if="ocrObj.ocrOrderCode" class="ai-ocr-info-text">订单号：{{ ocrObj.ocrOrderCode }}</view>
                  <view v-if="ocrObj.ocrBillCode" class="ai-ocr-info-text">运单号：{{ ocrObj.ocrBillCode }}</view>
                  <view v-if="ocrObj.productName" class="ai-ocr-info-text">内物品名：{{ ocrObj.productName }}</view> -->
                  <view
                    v-if="
                      ocrObj.productAmount !== null && ocrObj.productAmount !== '' && ocrObj.productAmount !== undefined
                    "
                    class="ai-ocr-info-text"
                    >实收金额：￥{{ ocrObj.productAmount }}</view
                  >
                </view>
                <view class="ai-ocr-icon">
                  <image
                    v-if="ocrObj.ocrProductImageBase64"
                    class="ai-ocr-img"
                    :src="ocrObj.ocrProductImageBase64"
                    mode="aspectFit"
                  />
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
    <view v-else class="check-wrap">
      <view class="type-wraps">
        <view class="check-form">
          <view class="check-item-text upload">
            <view class="check-titler">
              <view class="check-titler-left">
                <view>价值证明</view>
                <image
                  class="wen-img"
                  src="https://fscdn.zto.com/fs8/M04/74/70/CgRUnWbNMVGACGDAAAAEdCpQlsw332.png"
                  @tap.stop="shareGoodsTips('支持图片、视频格式。支持格式：bmp、jpg、jpeg、png、mp4')"
                ></image>
              </view>
              <view class="check-titler-right"> </view>
            </view>
            <view class="check-sub-titler"
              >提供盖有企业公章且包含时间、品名、金额、公章、抬头的销售发票、随货清单、购买小票等。</view
            >
            <view class="image-wrap">
              <view v-if="subForm.proofFileName" class="image-value">
                <template v-if="getMedialType(subForm.proofFileName) === 2">
                  <image
                    class="close-img"
                    src="https://fscdn.zto.com/fs41/M07/40/4A/CgRReWbNhFqAbWxPAAADNQHeB4U768.png"
                    @tap="onDeleteImage('proofFileName')"
                  ></image>
                  <image
                    class="img"
                    :src="subForm.proofFileNameUrl"
                    mode="aspectFit"
                    @tap="prevImages(0, [subForm.proofFileNameUrl])"
                  />
                </template>
                <template
                  v-if="getMedialType(subForm.proofFileName) === 1 || getMedialType(subForm.proofFileName) === 3"
                >
                  <video class="img" :src="subForm.proofFileNameUrl">
                    <cover-view class="close" @tap="onDeleteImage('proofFileName')">
                      <cover-image
                        class="close-media-img"
                        src="https://fscdn.zto.com/fs41/M07/40/4A/CgRReWbNhFqAbWxPAAADNQHeB4U768.png"
                      ></cover-image>
                    </cover-view>
                  </video>
                </template>
              </view>
              <view v-else class="image-value">
                <image
                  class="img"
                  src="https://fscdn.zto.com/fs8/M04/74/18/CgRUnWbNLueAFjDfAAAE9FmDTI0833.png"
                  mode="aspectFit"
                  @tap.stop.prevent="handleChooseImageAndMedial('proofFileName')"
                />
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
    <view class="check-wrap">
      <view class="type-wraps">
        <view class="check-form">
          <view class="check-item-text upload">
            <view class="check-titler">
              <view class="check-titler-left">
                <view>内物证明<text>(最多上传2张)</text></view>
                <image
                  class="wen-img"
                  src="https://fscdn.zto.com/fs8/M04/74/70/CgRUnWbNMVGACGDAAAAEdCpQlsw332.png"
                  @tap.stop="shareGoodsTips('支持图片、视频格式。支持格式：bmp、jpg、jpeg、png、mp4')"
                ></image>
              </view>
              <view class="check-titler-right"> </view>
            </view>
            <view class="image-wrap">
              <view v-for="(image, index) in subForm.productFileList" :key="index" class="image-value">
                <image
                  v-if="getMedialType(image) !== 3"
                  class="close-img"
                  src="https://fscdn.zto.com/fs41/M07/40/4A/CgRReWbNhFqAbWxPAAADNQHeB4U768.png"
                  @tap="onDeleteImage('productFileList', index)"
                ></image>
                <template v-if="getMedialType(image) === 2">
                  <image
                    class="img"
                    :src="subForm.productFileListUrl[index]"
                    mode="aspectFit"
                    @tap="prevImages(index, subForm.productFileListUrl)"
                  />
                </template>
                <template v-if="getMedialType(image) === 3">
                  <video class="img" :src="subForm.productFileListUrl[index]">
                    <cover-view class="close" @tap="onDeleteImage('productFileList', index)">
                      <cover-image
                        class="close-media-img"
                        src="https://fscdn.zto.com/fs41/M07/40/4A/CgRReWbNhFqAbWxPAAADNQHeB4U768.png"
                      ></cover-image>
                    </cover-view>
                  </video>
                </template>
              </view>
              <view v-if="subForm.productFileList && subForm.productFileList.length < 2" class="image-value">
                <image
                  class="img"
                  src="https://fscdn.zto.com/fs8/M04/74/18/CgRUnWbNLueAFjDfAAAE9FmDTI0833.png"
                  mode="aspectFit"
                  @tap.stop.prevent="handleChooseImageAndMedial('productFileList')"
                />
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
    <view class="check-wrap">
      <view class="type-wraps">
        <view class="check-form">
          <view class="check-itemwraowe">
            <view class="check-item jus-between">
              <view class="check-label-qiwang">实际损失金额</view>
              <view class="check-input">
                <input
                  v-model="subForm.lossAmount"
                  type="text"
                  placeholder="请输入金额"
                  maxlength="20"
                  placeholder-class="placeHolderclass"
                  @blur="claimAmountChange"
                />
                <text>元</text>
              </view>
            </view>
            <view v-if="calLossmount" class="alerttext"
              >填写的实际损失金额与ocr识别的金额不符，请核实后确认是否重新上传</view
            >
          </view>
          <view class="check-item">
            <view class="check-label">发起人电话</view>
            <view class="check-input">
              <input
                v-model="subForm.encryptMobile"
                type="text"
                placeholder="请输入发起人电话"
                maxlength="20"
                placeholder-class="placeHolderclass"
                @input="changeMobile"
              />
            </view>
          </view>
          <view class="check-item-text">
            <view class="check-titler">问题描述<text>（非必填）</text></view>
            <view class="check-input">
              <textarea
                v-model="subForm.description"
                type="text"
                placeholder="请输入问题描述"
                placeholder-class="placeHolderclass"
                maxlength="500"
              />
            </view>
          </view>
        </view>
      </view>
    </view>
    <view class="bottom">
      <view class="bottom-btn">
        <view class="reply-btn" @tap="submit">提交</view>
      </view>
    </view>
    <sample-pop v-if="showSampleVisible" @close="closeSamplePop"></sample-pop>
    <privacy-pop></privacy-pop>
  </view>
</template>
<script>
import { encryptMobile, isMobile, showTip } from '@/utils/util'
import { imageRecognitionMixin } from '@/utils/mixins/imageRecognitionMixin'
import SamplePop from '@/my/uploadClaimCertificate/sample-pop.vue'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import { queryClaimProofDetailApi, claimsOcrApi, submitClaimProofApi } from '@/api/quickRefund/quickRefund'

const app = getApp()
export default {
  name: 'uploadClaimCertificate',
  components: { SamplePop, PrivacyPop },
  mixins: [imageRecognitionMixin],
  data() {
    return {
      showSampleVisible: false,
      options: '',
      isPriceShow: false,
      isGoodsShow: false,
      isChangeMobile: false,
      ocrObj: {},
      groupId: '',
      subForm: {
        platFormName: '',
        isPlatFormOrder: false,
        lossAmount: '',
        description: '',
        incidentId: '',
        orderTypeName: '',
        orderType: '',
        productFileList: [],
        productFileListUrl: [],
        proofFileName: '',
        proofFileNameUrl: '',
        phoneNumber: app.globalData.store.getters.mobile,
        encryptMobile: encryptMobile(app.globalData.store.getters.mobile),
        billCode: ''
      }
    }
  },
  computed: {
    calLossmount() {
      const lossAmount = Number(this.subForm.lossAmount)
      const productAmount = Number(this.ocrObj.productAmount)
      if (this.subForm.lossAmount && lossAmount !== productAmount) return true
      return false
    }
  },
  onLoad(options) {
    this.options = options
    if (options.action) {
      app.globalData.zcatTrack('卡片跳转理赔上传-授权成功后进入理赔上传', options.action)
    }
    this.getDetail()
  },
  onShow() {
    // uni.showLoading({
    //   title: 'AI识别中'
    // })
  },
  onShareAppMessage() {
    const title = 'ai识别价值证明、理赔快速处理'
    const path = `/my/uploadClaimCertificate/index?action=${this.options.action || ''}&workCode=${this.options
      .workCode || ''}&wxRoomId=${this.options.wxRoomId || ''}&billCode=${this.options.billCode || ''}`
    const imageUrl = 'https://fscdn.zto.com/fs8/M04/15/8D/CgRUnWbeZtmAVXoLAAIAlaR2RvE631.png'
    // title = info.title
    // path = info.path
    // imageUrl = info.imageUrl
    return {
      title,
      path,
      imageUrl
    }
  },
  methods: {
    submit() {
      app.globalData.zcatTrack('卡片跳转理赔上传-提交')
      if (!this.subForm.proofFileName) {
        showTip('请上传价值证明')
        return
      }
      if (!this.subForm.lossAmount) {
        showTip('请输入实际损失金额')
        return
      }
      if (!this.subForm.phoneNumber) {
        showTip('请输入手机号')
        return
      }
      console.log('isMobile(this.subForm.phoneNumber)', isMobile(this.subForm.phoneNumber))
      if (this.isChangeMobile && !isMobile(this.subForm.phoneNumber)) {
        showTip('请输入正确格式的手机号')
        return
      }
      // 数字校验
      const isNum = /^\d+(\.\d+)?$/
      if (!isNum.test(this.subForm.lossAmount)) {
        uni.showToast({
          title: '请输入数字',
          icon: 'none'
        })
        return
      }
      if (Number(this.subForm.lossAmount) > 500000 || Number(this.subForm.lossAmount) <= 0) {
        uni.showToast({
          title: '物品价值必须0-500000元范围内',
          icon: 'none'
        })
        return
      }
      // 小数数值支持小数点后2位
      const reg = /^\d+\.\d{0,2}$/
      if (this.subForm.lossAmount.indexOf('.') !== -1) {
        if (!reg.test(this.subForm.lossAmount)) {
          uni.showToast({
            title: '支持小数点后2位',
            icon: 'none'
          })
          return
        }
      }
      if (!this.subForm.productFileList || this.subForm.productFileList.length === 0) {
        showTip('请上传内物证明')
        return
      }
      uni.showLoading({
        title: '提交中'
      })
      submitClaimProofApi({
        ...this.subForm,
        ocrOrderCode: this.ocrObj.ocrOrderCode || '',
        ocrBillCode: this.ocrObj.ocrBillCode || '',
        ocrResultSign: this.ocrObj.ocrResultSign || '',
        proofOcrFileName: this.ocrObj.proofOcrFileName || '',
        productName: this.ocrObj.productName || '',
        productAmount:
          this.ocrObj.productAmount !== null &&
          this.ocrObj.productAmount !== '' &&
          this.ocrObj.productAmount !== undefined
            ? Number(this.ocrObj.productAmount.toFixed(2))
            : this.ocrObj.productAmount
      })
        .then(res => {
          uni.hideLoading({
            noConflict: true
          })
          if (res.status) {
            uni.showToast({
              title: '提交成功',
              icon: 'none'
            })
            app.globalData.zcatTrack('卡片跳转理赔上传-提交成功-跳转售后列表')
            if (this.options.from === 'detail') {
              uni.navigateBack({
                delta: 1
              })
              return
            }
            setTimeout(() => {
              uni.redirectTo({
                url: `/my/afterSalesDetail/index?billCode=${this.subForm.billCode || ''}&workCode=${this.options
                  .workCode || ''}`
              })
            }, 1000)
          } else if (res.statusCode === 502 || res.statusCode === '502') {
            this.ocrObj = {}
            this.subForm.proofFileName = ''
            this.subForm.proofFileNameUrl = ''
            uni.showModal({
              title: '提示',
              content: res.message,
              cancelText: '取消',
              confirmText: '重新上传',
              confirmColor: '#0659EE',
              cancelColor: '#999',
              success: res => {
                if (res.confirm) {
                  this.handleChooseImage()
                }
              }
            })
          } else if (res.statusCode === 503) {
            uni.showModal({
              title: '提示',
              content: res.message,
              cancelText: '取消',
              confirmText: '确定',
              confirmColor: '#0659EE',
              cancelColor: '#999',
              success: res => {
                if (res.confirm) {
                  uni.navigateTo({
                    url: `/my/getRoomNickName/getRoomNickName?wxRoomId=${this.groupId}&workCode=${this.options.workCode}&fromPage=uploadCerity`
                  })
                }
              }
            })
          } else {
            showTip(res.message)
          }
        })
        .finally(() => {
          uni.hideLoading({
            noConflict: true
          })
        })
    },
    changeMobile(e) {
      console.log(e)
      this.isChangeMobile = true
      if (e.detail.keyCode === 8) {
        // 判断是否是删除键（Backspace）
        this.subForm.encryptMobile = '' // 清空input的值
        this.subForm.phoneNumber = '' // 清空input的值
      } else {
        this.subForm.phoneNumber = e.target.value
        console.log('this.isChangeMobile===', this.isChangeMobile)
      }
    },
    getDetail() {
      queryClaimProofDetailApi({
        workCode: this.options.workCode
      }).then(async res => {
        if (res.status) {
          if (res.result.orderStatusCode === 'third_finished') {
            showTip('工单已完结')
            setTimeout(() => {
              uni.redirectTo({
                url: '/my/afterSalesList/index'
              })
            }, 700)
            return
          }
          this.subForm.incidentId = res.result.incidentId
          this.subForm.workCode = res.result.workCode
          this.subForm.billCode = res.result.billCode
          this.subForm.platFormName = res.result.platFormName
          this.subForm.platFormOrderCode = res.result.platFormOrderCode
          this.subForm.isPlatFormOrder = res.result.isPlatFormOrder
          this.subForm.orderTypeName = res.result.orderTypeName
          this.subForm.orderType = res.result.orderType
          if (res.result.claimProofRecordList && res.result.claimProofRecordList.length > 0) {
            showTip('已上传过一次理赔证明，可修改再次上传')
            this.subForm.proofFileName = res.result.claimProofRecordList[0].proofFileName
            this.subForm.lossAmount = res.result.claimProofRecordList[0].lossAmount.toString()
            this.subForm.description = res.result.claimProofRecordList[0].descriptions
            this.ocrObj.productAmount = res.result.claimProofRecordList[0].productAmount
            this.ocrObj.ocrOrderCode = res.result.claimProofRecordList[0].partnerOrderCode
            this.ocrObj.ocrBillCode = res.result.claimProofRecordList[0].billCode
            this.ocrObj.productName = res.result.claimProofRecordList[0].productName
            // this.ocrObj.ocrProductImageBase64 = res.result.claimProofRecordList[0].proofOcrFileName
            this.ocrObj.ocrResultSign = res.result.claimProofRecordList[0].ocrResultSign
            this.subForm.phoneNumber = res.result.claimProofRecordList[0].phoneNumber
            this.subForm.encryptMobile = encryptMobile(res.result.claimProofRecordList[0].phoneNumber)
            if (this.subForm.proofFileName) {
              const proofRes = await this.getPrivateFile({ file_name: this.subForm.proofFileName })
              if (proofRes.status && proofRes.result) {
                this.subForm.proofFileNameUrl = proofRes.result
              }
            }
            this.ocrObj.proofOcrFileName = res.result.claimProofRecordList[0].proofOcrFileName
            if (this.ocrObj.proofOcrFileName) {
              const proofOcrRes = await this.getPrivateFile({ file_name: this.ocrObj.proofOcrFileName })
              if (proofOcrRes.status && proofOcrRes.result) {
                this.ocrObj.ocrProductImageBase64 = proofOcrRes.result
              }
            }

            this.subForm.productFileList = res.result.claimProofRecordList[0].productFileList
            if (this.subForm.productFileList && this.subForm.productFileList.length > 0) {
              for (const item of this.subForm.productFileList) {
                // eslint-disable-next-line no-await-in-loop
                const productRes = await this.getPrivateFile({ file_name: item })
                if (productRes.status && productRes.result) {
                  this.subForm.productFileListUrl.push(productRes.result)
                }
              }
            }
            this.groupId = res.result.groupId
          }
        } else {
          showTip(res.message)
          if (res.statusCode === -1) {
            setTimeout(() => {
              uni.redirectTo({
                url: '/my/afterSalesList/index'
              })
            }, 700)
          }
        }
      })
    },
    showSamplePop() {
      this.showSampleVisible = true
    },
    closeSamplePop() {
      this.showSampleVisible = false
    },
    sharePriceTips() {
      if (this.isPriceShow) {
        this.isPriceShow = false
        return
      }
      this.isPriceShow = true
    },
    shareGoodsTips(msg) {
      uni.showModal({
        title: '提示',
        content: msg,
        showCancel: false,
        confirmText: '我知道了',
        confirmColor: '#0659EE',
        success: res => {}
      })
    },
    getMedialType(mediaName) {
      const ext = mediaName.split('.')[1].toLowerCase()
      if (['mp4', 'video'].includes(ext)) {
        return 3
      }
      if (['bmp', 'jpg', 'jpeg', 'png', 'image'].includes(ext)) {
        return 2
      }
      return 9
    },
    base64ToPath(base64) {
      return new Promise((resolve, reject) => {
        if (typeof window === 'object' && 'document' in window) {
          base64 = base64.split(',')
          const type = base64[0].match(/:(.*?);/)[1]
          const str = atob(base64[1])
          let n = str.length
          const array = new Uint8Array(n)
          while (n--) {
            array[n] = str.charCodeAt(n)
          }
          return resolve(
            (window.URL || window.webkitURL).createObjectURL(
              new Blob([array], {
                type
              })
            )
          )
        }
        let extName = base64.match(/data\:\S+\/(\S+);/)
        if (extName) {
          extName = extName[1]
        } else {
          reject(new Error('base64 error'))
        }
        const fileName = `${Date.now()}.${extName}`
        // if (typeof plus === 'object') {
        //   const bitmap = new plus.nativeObj.Bitmap(`bitmap${Date.now()}`)
        //   bitmap.loadBase64Data(
        //     base64,
        //     () => {
        //       const filePath = `_doc/uniapp_temp/${fileName}`
        //       bitmap.save(
        //         filePath,
        //         {},
        //         () => {
        //           bitmap.clear()
        //           resolve(filePath)
        //         },
        //         error => {
        //           bitmap.clear()
        //           reject(error)
        //         }
        //       )
        //     },
        //     error => {
        //       bitmap.clear()
        //       reject(error)
        //     }
        //   )
        //   return
        // }
        if (typeof wx === 'object' && wx.canIUse('getFileSystemManager')) {
          const filePath = `${wx.env.USER_DATA_PATH}/${fileName}`
          wx.getFileSystemManager().writeFile({
            filePath,
            data: base64.replace(/^data:\S+\/\S+;base64,/, ''),
            encoding: 'base64',
            success: () => {
              resolve(filePath)
            },
            fail: error => {
              reject(error)
            }
          })
          return
        }
        reject(new Error('not support'))
      })
    },
    async upLoadImage(mediaUrl) {
      console.log('mediaUrl', mediaUrl)
      const that = this
      const tokenRes = await that.getUploadToken()
      if (tokenRes && tokenRes.status) {
        const resp = await that.upLoadFile(tokenRes.result, mediaUrl)
        if (resp.fileName) {
          that.subForm.proofFileName = resp.fileName
          that.subForm.proofFileNameUrl = mediaUrl
          console.log('resp.fileName=======', resp.fileName)
          uni.showLoading({
            title: 'AI识别中'
          })
          claimsOcrApi({ fileName: resp.fileName, workCode: that.options.workCode })
            .then(async res => {
              if (res.status) {
                let msg = ''
                let hasError = false
                if (!res.result || (!res.result.billCode && !res.result.orderCode)) {
                  hasError = true
                  msg = '图片中未识别到运单号及订单号，请重新上传'
                }
                if (hasError) {
                  that.ocrObj = {}
                  that.subForm.proofFileName = ''
                  that.subForm.proofFileNameUrl = ''
                  uni.showModal({
                    title: '提示',
                    content: msg,
                    cancelText: '取消',
                    confirmText: '重新上传',
                    confirmColor: '#0659EE',
                    cancelColor: '#999',
                    success: res => {
                      if (res.confirm) {
                        this.handleChooseImage()
                      }
                    }
                  })
                  return
                }
                that.ocrObj = res.result || {}
                that.ocrObj.ocrOrderCode = res.result.orderCode || ''
                that.ocrObj.ocrBillCode = res.result.billCode || ''
                if (!res.result.ocrProductImageBase64) {
                  that.ocrObj.ocrProductImageBase64 = ''
                  that.ocrObj.proofOcrFileName = ''
                  return
                }
                that.ocrObj.ocrProductImageBase64 = `data:image/png;base64,${res.result.ocrProductImageBase64}`
                await that
                  .base64ToPath(this.ocrObj.ocrProductImageBase64)
                  .then(data => {
                    console.log(data)
                    that.upLoadOcrImage(data)
                  })
                  .catch(e => {
                    console.log(e)
                  })
                  .finally(() => {
                    uni.hideLoading()
                  })
              } else {
                that.ocrObj = {}
                that.subForm.proofFileName = ''
                that.subForm.proofFileNameUrl = ''
                uni.showModal({
                  title: '提示',
                  content: res.message,
                  cancelText: '取消',
                  confirmText: '重新上传',
                  confirmColor: '#0659EE',
                  cancelColor: '#999',
                  success: res => {
                    if (res.confirm) {
                      that.handleChooseImage()
                    }
                  }
                })
              }
            })
            .finally(() => {
              uni.hideLoading({
                noConflict: true
              })
            })
        } else {
          showTip('上传失败，请重新上传')
        }
      }
    },
    async upLoadOcrImage(mediaUrl) {
      console.log('mediaUrl', mediaUrl)
      const that = this
      const tokenRes = await that.getUploadToken()
      if (tokenRes && tokenRes.status) {
        const resp = await that.upLoadFile(tokenRes.result, mediaUrl)
        if (resp.fileName) {
          that.ocrObj.proofOcrFileName = resp.fileName
        } else {
          showTip('上传失败，请重新上传')
        }
      }
    },
    async upLoadImageAndMedia(mediaUrl, type) {
      console.log('mediaUrl', mediaUrl)

      const that = this
      console.log('that.subForm.productFileList', that.subForm.productFileList)
      const tokenRes = await that.getUploadToken()
      if (tokenRes && tokenRes.status) {
        const resp = await that.upLoadFileImageAndMedia(tokenRes.result, mediaUrl)
        if (resp.fileName) {
          if (type === 'proofFileName') {
            that.subForm.proofFileName = resp.fileName
            that.subForm.proofFileNameUrl = mediaUrl
          } else if (type === 'productFileList') {
            that.subForm.productFileList.push(resp.fileName)
            that.subForm.productFileListUrl.push(mediaUrl)
          }
          console.log('that.subForm=============', that.subForm)
        } else {
          showTip('上传失败，请重新上传')
        }
      }
    },
    handleChooseImageAndMedial(type) {
      const that = this
      uni.chooseMedia({
        count: 1,
        // 默认9
        sizeType: ['original', 'compressed'],
        // 可以指定是原图还是压缩图，默认二者都有
        mediaType: ['image', 'video'],
        maxDuration: 30,
        sourceType: ['album', 'camera'],
        // 可以指定来源是相册还是相机，默认二者都有
        success(res) {
          // 返回选定照片的本地文件路径列表，tempFilePath可以作为img标签的src属性显示图片
          console.log('接收的文件', res)
          if (res.tempFiles && res.tempFiles.length > 0) {
            const tempFilePath = res.tempFiles[0].tempFilePath
            const ext = tempFilePath.split('.')[1].toLowerCase()
            if (!['bmp', 'jpg', 'jpeg', 'png', 'image', 'mp4'].includes(ext)) {
              showTip('请上传bmp、jpg、jpeg、png、mp4格式的文件')
              return
            }
            that.upLoadImageAndMedia(tempFilePath, type)
          } else {
            showTip('选择失败，请稍后重试')
          }
        }
      })
    },
    /**
     * 添加图片
     */
    handleChooseImage() {
      const that = this
      console.log('handleChooseImage==============')
      uni.chooseMedia({
        count: 1, // 默认9
        sizeType: ['original', 'compressed'],
        mediaType: ['image'],
        // 可以指定是原图还是压缩图，默认二者都有
        sourceType: ['album', 'camera'],
        // 可以指定来源是相册还是相机，默认二者都有
        success(res) {
          // 返回选定照片的本地文件路径列表，tempFilePath可以作为img标签的src属性显示图片
          console.log('接收的文件', res)
          if (res.tempFiles && res.tempFiles.length > 0) {
            const tempFilePath = res.tempFiles[0].tempFilePath
            const ext = tempFilePath.split('.')[1].toLowerCase()
            if (!['bmp', 'jpg', 'jpeg', 'png', 'image'].includes(ext)) {
              showTip('请上传bmp、jpg、jpeg、png格式的图片')
              return
            }
            that.upLoadImage(tempFilePath)
          } else {
            showTip('选择图片失败，请稍后重试')
          }
        }
      })
    },
    // 删除图片
    onDeleteImage(type, index) {
      if (type === 'proofFileName') {
        this.subForm.proofFileName = ''
        this.subForm.proofFileNameUrl = ''
        this.ocrObj = {}
      } else if (type === 'productFileList') {
        this.subForm.productFileList.splice(index, 1)
        this.subForm.productFileListUrl.splice(index, 1)
        console.log('this.subForm=============', this.subForm)
      }
    },
    claimAmountChange(e) {
      const claimAmount = e.detail.value
      // 数字校验
      const isNum = /^\d+(\.\d+)?$/
      if (!isNum.test(claimAmount)) {
        uni.showToast({
          title: '请输入数字',
          icon: 'none'
        })
        return
      }
      if (Number(claimAmount) > 500000 || Number(claimAmount) <= 0) {
        uni.showToast({
          title: '物品价值必须0-500000元范围内',
          icon: 'none'
        })
        return
      }
      // 小数数值支持小数点后2位
      const reg = /^\d+\.\d{0,2}$/
      if (claimAmount.indexOf('.') !== -1) {
        if (!reg.test(claimAmount)) {
          uni.showToast({
            title: '支持小数点后2位',
            icon: 'none'
          })
        }
      }
    },
    prevImages(index, imgArr) {
      uni.previewImage({
        current: index,
        urls: imgArr,
        loop: false
      })
    }
  }
}
</script>
<style scoped lang="scss">
.upload-claim-certificate {
  padding-bottom: 180rpx;
}
.alerttext {
  width: 100%;
  color: #ff9900;
  font-size: 24rpx;
}
.bottom {
  width: 100%;
  background-color: #ffffff;
  padding-bottom: env(safe-area-inset-bottom);
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 100;
  .bottom-btn {
    padding: 20rpx 75rpx;
    .reply-btn {
      border-radius: 44rpx;
      background: #006aff;
      font-size: 32rpx;
      font-weight: 500;
      color: #ffffff;
      text-align: center;
      padding: 22rpx;
      &.disabled {
        opacity: 0.5;
      }
    }
  }
}
.image-wrap {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  padding: 10rpx 0 20rpx;
}
.image-value {
  position: relative;
  width: 148rpx;
  height: 148rpx;
  margin-right: 18rpx;
}
.close-img {
  width: 32rpx;
  height: 32rpx;
  position: absolute;
  top: -10rpx;
  right: -10rpx;
}
.close {
  z-index: 99;
  height: 40rpx;
}
.close-media-img {
  width: 32rpx;
  height: 32rpx;
  position: absolute;
  top: 0;
  right: 0;
  z-index: 100;
}

.img {
  width: 100%;
  height: 100%;
}
.check-wrap {
  width: 100%;
  .type-wraps {
    border-radius: 24rpx;
    background: #ffffff;
    margin: 24rpx 20rpx;
    box-sizing: border-box;

    .checkadress {
      width: 100%;
      height: 238rpx;
      background: #f2f3f5;
      border-radius: 20rpx;
      padding: 24rpx;
      box-sizing: border-box;
      textarea {
        width: 100%;
        height: 126rpx;
        padding: 0;
      }
      .adressplaceholder {
        font-size: 28rpx;
        font-weight: normal;
        line-height: 42rpx;
        color: #8b93a4;
      }
      .checkbtn {
        width: 100%;
        text-align: right;
        margin-top: 2rpx;
        text {
          display: inline-block;
          width: 140rpx;
          height: 54rpx;
          line-height: 54rpx;
          border-radius: 27rpx;
          background: #006aff;
          color: #ffffff;
          font-size: 28rpx;
          text-align: center;
        }
      }
    }
    .check-form {
      width: 100%;
      .check-itemwraowe {
        border-bottom: 1rpx solid #f5f5f6;
        margin-left: 28rpx;
        padding-right: 28rpx;
        .check-item {
          border-bottom: 0;
          width: 100%;
          margin: 0;
        }
      }
      .check-item {
        margin-left: 28rpx;
        padding-right: 28rpx;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        height: 112rpx;
        border-bottom: 1rpx solid #f5f5f6;
        &:last-child {
          border: none;
        }
        .check-label {
          width: 192rpx;
          font-size: 28rpx;
          line-height: 48rpx;
          color: #232b3a;
        }
        .check-label-qiwang {
          width: 192rpx;
          font-size: 28rpx;
          text {
            color: #8b93a4;
          }
        }
        .check-input {
          width: auto;
          height: 48rpx;
          flex: 1 auto;
          input {
            display: inline-block;
            width: 100%;
            height: 48rpx;
            font-size: 28rpx;
            color: #232b3a;
            border: 0;
            outline: 0;
            padding: 0;
          }
          .moneyplacehonlder {
            text-align: right;
          }
        }
      }
      .jus-between {
        // display: flex;
        // justify-content: space-between;
        // align-items: center;
        .check-input {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          input {
            width: 160rpx;
            margin-right: 12rpx;
            padding-right: 20rpx;
            flex: 1;
          }
          text {
            font-size: 28rpx;
          }
        }
      }
      .check-item-text {
        padding: 38rpx 28rpx 18rpx 28rpx;
        .ai-info {
          position: relative;
          background-color: #f5f8fc;
          border-radius: 12rpx;
          padding: 20rpx;
          .ai-detail {
            display: flex;
            align-items: center;
            justify-content: space-between;
            .ai-ocr-icon {
              width: 80rpx;
              height: 80rpx;
              .ai-ocr-img {
                width: 80rpx;
                height: 80rpx;
              }
            }
            .ai-ocr-info {
              width: 500rpx;
              .ai-ocr-info-text {
                font-size: 28rpx;
                padding-bottom: 20rpx;
                color: #5c626c;
                //超出隐藏
                overflow-x: hidden;
                //溢出显示
                text-overflow: ellipsis;
                //文本一行不换行直到遇到换行符
                white-space: nowrap;
              }
            }
          }
          .point {
            border-left: 6px solid transparent;
            border-right: 6px solid transparent;
            border-bottom: 6px solid #f5f8fc;
            position: absolute;
            top: -6px;
            left: 60rpx;
          }
          .ai-header {
            display: flex;
            align-items: center;
            padding-bottom: 24rpx;
            .ai-img {
              width: 28rpx;
              height: 28rpx;
            }
            .ai-header-text {
              font-size: 24rpx;
              padding-left: 8rpx;
              color: #999da3;
            }
          }
        }
        .check-sub-titler {
          font-size: 24rpx;
          color: #999da3;
          padding-bottom: 14rpx;
          &.alertocr {
            span {
              color: #006aff;
            }
          }
        }
        .check-titler {
          width: 100%;
          font-size: 28rpx;
          line-height: 38rpx;
          color: #5c626c;
          margin-bottom: 12rpx;
          display: flex;
          align-items: center;
          justify-content: space-between;
          .check-titler-right {
            display: flex;
            align-items: center;
            font-size: 24rpx;
            color: #999da3;
            .arrow-img {
              width: 24rpx;
              height: 24rpx;
            }
            .vieweg {
              color: #006aff;
            }
          }
          .check-titler-left {
            display: flex;
            align-items: center;
            ::v-deep {
              .zb_tooltip_content {
                display: block !important;
              }
              .zb_tooltip__popper {
                white-space: normal !important;
                width: 300rpx !important;
              }
            }
            .wen-img {
              width: 28rpx;
              height: 28rpx;
              margin-left: 4rpx;
              display: block;
            }
          }
          text {
            color: #8b93a4;
          }
        }
        .check-input {
          width: 100%;
          textarea {
            width: 100%;
            height: 160rpx;
            padding: 0;
          }
        }
      }
    }
  }
}
</style>
