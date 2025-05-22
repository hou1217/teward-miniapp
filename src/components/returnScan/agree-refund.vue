<template>
  <view>
    <send-popup
      ref="agreeRefund"
      class="agree-refund-pop"
      title="同意退款"
      :showClose="true"
      :isSafeArea="true"
      :isMh="true"
      :zIndex="1120"
      :hasTitleLine="true"
      @close="close"
    >
      <template slot="content">
        <view class="content">
          <view v-if="showTips" class="tips">
            <view>提示：请确保已验收退货商品，同意退款后不可更改</view>
            <image
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/close-icon-yellow.png"
              class="close-icon"
              @tap="closeTips"
            />
          </view>
          <view v-if="!isKuaiShou" class="batch-money">
            <view class="order-info">共退款{{ refundData.length }}单，退款金额</view>
            <view class="money">¥{{ calRefundMoney }}</view>
          </view>
          <scroll-view v-else scroll-y="true" class="scroll-class">
            <view class="refund-col">
              <view class="refund-col-left">退款金额</view>
              <view class="refund-col-right">¥{{ refundData[0].aftersaleAmount }}</view>
            </view>
            <view
              v-if="refundData[0].aftersaleFreightAmount && refundData[0].aftersaleFreightAmount > 0"
              class="refund-col"
            >
              <view class="refund-col-left">补偿买家退货运费金额</view>
              <view class="refund-col-right">¥{{ refundData[0].aftersaleFreightAmount || 0 }}</view>
            </view>
            <view
              v-if="refundData[0].aftersaleFreightAmount && refundData[0].aftersaleFreightAmount > 0"
              class="refund-col"
            >
              <view class="refund-col-left">退货运费<text class="red-point">*</text></view>
              <view class="refund-col-right">
                <view class="radio-group">
                  <view
                    v-for="(item, index) in groupList"
                    :key="index"
                    class="group-radio-col"
                    :class="selectType === item.value ? 'isChecked' : ''"
                    @tap="selectRadioHandle(item)"
                  >
                    <image
                      :src="
                        selectType === item.value
                          ? 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/radio-checked.png'
                          : 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/radio-unchecked.png'
                      "
                      class="radio-icon"
                    />
                    <view class="radio-text">{{ item.label }}</view>
                  </view>
                </view>
              </view>
            </view>
            <view v-if="selectType === 2" class="refund-col-2">
              <view class="refund-col-2-header"
                >上传凭证<text class="red-point">*</text><text class="header-sub">(最多上传5张)</text>
              </view>
              <view class="image-wrap">
                <view v-if="subForm.fileNameUrl.length < 5" class="image-value">
                  <image
                    class="img"
                    src="https://fscdn.zto.com/fs8/M04/74/18/CgRUnWbNLueAFjDfAAAE9FmDTI0833.png"
                    mode="aspectFit"
                    @tap.stop.prevent="handleChooseImage"
                  />
                </view>
                <view v-for="(item, index) in subForm.fileNameUrl" :key="index" class="image-value">
                  <image
                    class="close-img"
                    src="https://fscdn.zto.com/fs41/M07/40/4A/CgRReWbNhFqAbWxPAAADNQHeB4U768.png"
                    @tap="onDeleteImage(index)"
                  ></image>
                  <image class="img" :src="item" mode="aspectFit" @tap="prevImages(0, [item])" />
                </view>
              </view>
            </view>
            <view v-if="selectType === 2" class="refund-col-2">
              <view class="refund-col-2-header">原因描述 </view>
              <view class="check-input">
                <textarea
                  v-model="subForm.rejectRemark"
                  type="text"
                  placeholder="请详细描述拒绝原因"
                  placeholder-class="placeHolderclass"
                  maxlength="200"
                />
                <view class="length-label">{{ subForm.rejectRemark.length }}/200</view>
              </view>
            </view>
            <view class="refund-col">
              <view class="refund-col-left">最终退款</view>
              <view class="refund-col-right blue">¥{{ getTotalMoney() }}</view>
            </view>
          </scroll-view>
          <view class="btn-list">
            <view class="cancel-btn" @tap="close">取消</view>
            <view class="sure-btn" @tap="sureRefund">确认退款</view>
          </view>
        </view>
      </template>
    </send-popup>
    <zto-dialog ref="dialog" class="fail-dialog" title="提示" :z-index="1500" @closed="closeFailList">
      <view slot="content">
        <view class="result-text"
          ><view class="success-number">{{ successList.length }}</view
          >单退款成功，<view class="failed-number">{{ failedList.length }}</view
          >单退款失败</view
        >
        <scroll-view scroll-y="true" class="reason-list">
          <view v-for="(item, index) in failedList" :key="index" class="reason-col">
            <view class="id">售后编号：{{ item.aftersaleId }}</view>
            <view class="reason-text"> 失败原因：{{ item.resultMessage }}</view>
          </view>
          <!--          <view class="reason-col">-->
          <!--            <view class="id">售后编号：45365746545</view>-->
          <!--            <view class="reason-text"> 失败原因：电脑端已处理</view>-->
          <!--          </view>-->
        </scroll-view>
        <view class="know-btn" @tap="closeFailList">我知道了</view>
      </view>
    </zto-dialog>
  </view>
</template>
<script>
import { kdgjUploadMixin } from '@/utils/mixins/kdgjUploadMixin'
import { approveRefundApi } from '@/api/returnScan/returnScan'
import ZtoDialog from '@/components/zto-dialog/zto-dialog.vue'

export default {
  components: { ZtoDialog },
  mixins: [kdgjUploadMixin],
  props: {
    refundData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      btnList: [
        {
          text: '我知道了',
          event: 'closed'
        }
      ],
      failListVisible: true,
      showTips: true,
      groupList: [
        {
          label: '同意退货运费',
          value: 1
        },
        {
          label: '不同意退货运费',
          value: 2
        }
      ],
      selectType: '',
      subForm: {
        fileName: [],
        fileNameUrl: [],
        rejectRemark: ''
      },
      totalMoney: '',
      successList: [],
      failedList: []
    }
  },
  computed: {
    isKuaiShou() {
      const list = this.refundData.filter(item => item.platformId === 'KuaiShou')
      return list.length > 0
    },
    calIsBatch() {
      return this.refundData.length > 1
    },
    calRefundMoney() {
      if (!this.refundData || this.refundData.length < 1) return
      return this.refundData.reduce((sum, e) => (sum * 100 + Number(e.aftersaleAmount || 0) * 100) / 100, 0)
    }
  },
  mounted() {
    this.open()
  },
  methods: {
    closeFailList() {
      this.$refs.dialog.close()
      console.log('closeFailList===>')
      this.$emit('closed')
    },
    getTotalMoney() {
      if (this.selectType === 1) {
        return this.refundData[0].aftersaleAmount + this.refundData[0].aftersaleFreightAmount
      }
      if (this.selectType === 2) {
        return this.refundData[0].aftersaleAmount
      }
      return ''
    },
    sureRefund() {
      if (this.isKuaiShou && !this.selectType) {
        uni.showToast({
          title: '请选择退货运费类型',
          icon: 'none',
          mask: true
        })
        return
      }
      if (this.selectType === 2 && (!this.subForm.fileNameUrl || this.subForm.fileNameUrl.length === 0)) {
        uni.showToast({
          title: '请上传凭证',
          icon: 'none',
          mask: true
        })
        return
      }
      uni.showLoading()
      // Todo 确认接口调用
      const rsOrderIdList = this.refundData.map(item => item.rsOrderId)
      approveRefundApi({
        searchType: 2,
        returnFreight: this.selectType,
        rsOrderIdList,
        rejectPicList: this.subForm.fileNameUrl,
        rejectRemark: this.subForm.rejectRemark
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        console.log('approveRefundApi===>', res)
        if (res.status) {
          this.failedList = (res.result || []).filter(item => !item.resultStatus)
          this.successList = (res.result || []).filter(item => item.resultStatus)
          if (this.failedList.length > 0) {
            this.$refs.agreeRefund.close()
            this.$refs.dialog.open()
            console.log('this.failedList', this.failedList)
            console.log('this.successList', this.successList)
            const afterIds = this.successList.map(item => item.aftersaleId)
            const successList = this.refundData.filter(item => afterIds.includes(item.aftersaleId))
            if (this.successList.length > 0) {
              this.$emit('success', successList)
            }
            return
          }
          uni.showToast({
            title: '同意退款成功',
            icon: 'none',
            mask: true
          })
          this.$emit('success', this.refundData)
          console.log('success====> closed')
          this.$emit('closed')
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
      // this.$emit('confirm', this.refundData)
    },
    async upLoadImage(mediaUrl) {
      console.log('mediaUrl', mediaUrl)
      const that = this
      const tokenRes = await that.getPublicUploadToken()
      if (tokenRes && tokenRes.status) {
        // const resp = await that.upLoadFile(tokenRes.result, mediaUrl)
        const resp = await that.uploadPublicFile(tokenRes.result, mediaUrl)
        if (resp.fileName) {
          that.subForm.fileName.push(resp.fileName)
          that.subForm.fileNameUrl.push(mediaUrl)
          console.log('resp.fileName=======', resp.fileName)
        } else {
          uni.showToast({
            title: '上传失败，请重新上传',
            icon: 'none',
            mask: true
          })
        }
      }
    },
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
            const size = res.tempFiles[0].size
            const ext = tempFilePath.split('.')[1].toLowerCase()
            if (!['bmp', 'jpg', 'jpeg', 'png', 'image'].includes(ext)) {
              uni.showToast({
                title: '请上传bmp、jpg、jpeg、png格式的图片',
                icon: 'none',
                mask: true
              })
              return
            }
            if (size > 5 * 1024 * 1024) {
              uni.showToast({
                title: '仅支持5M以下的图片',
                icon: 'none',
                mask: true
              })
              return
            }
            that.upLoadImage(tempFilePath)
          } else {
            uni.showToast({
              title: '选择图片失败，请稍后重试',
              icon: 'none',
              mask: true
            })
          }
        }
      })
    },
    prevImages(index, imgArr) {
      uni.previewImage({
        current: index,
        urls: imgArr,
        loop: false
      })
    },
    // 删除图片
    onDeleteImage(index) {
      this.subForm.fileName.splice(index, 1)
      this.subForm.fileNameUrl.splice(index, 1)
      console.log('this.subForm=============', this.subForm)
    },
    selectRadioHandle(item) {
      this.selectType = item.value
    },
    closeTips() {
      this.showTips = false
    },
    open() {
      console.log('this.refundData=======', this.refundData)
      this.$nextTick(() => {
        this.$refs.agreeRefund.open()
        if (this.isKuaiShou) {
          this.selectType = 1
        }
        // this.$refs.dialog.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('closed')
      })
    }
  }
}
</script>
<style scoped lang="scss">
.know-btn {
  font-size: 36rpx;
  text-align: center;
  padding: 24rpx 0;
  color: #006aff;
  border-top: 2rpx solid #e0e1e3;
}
.reason-list {
  padding-top: 20rpx;
  padding-bottom: 20rpx;
  height: 250rpx;
  overflow-y: auto;
  .reason-col {
    padding: 10rpx 20rpx;
    border-radius: 8px;
    margin-bottom: 20rpx;
    margin-left: 24rpx;
    margin-right: 24rpx;
    /* 背景色/常规容器背景 */
    background: #f2f3f5;
    .id {
      font-size: 28rpx;
      color: #1f2835;
    }
    .reason-text {
      font-size: 28rpx;
      color: #1f2835;
      padding-top: 6rpx;
    }
  }
}
.result-text {
  display: flex;
  align-items: center;
  font-size: 30rpx;
  padding: 0 24rpx;
  color: #1f2835;
  .success-number {
    color: #006aff;
  }
  .failed-number {
    color: #eb2a33;
  }
}
.batch-money {
  padding: 58rpx 0;
  text-align: center;
  .order-info {
    font-size: 32rpx;
    color: #5c626c;
  }
  .money {
    font-size: 64rpx;
    font-weight: bold;
    padding-top: 16rpx;
    color: #000a19;
  }
}
.image-wrap {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
}
.image-value {
  position: relative;
  width: 156rpx;
  height: 156rpx;
  margin-right: 20rpx;
  margin-top: 20rpx;
  .img {
    width: 156rpx;
    height: 156rpx;
    border-radius: 24rpx;
  }
}
.close-img {
  width: 32rpx;
  height: 32rpx;
  position: absolute;
  top: 10rpx;
  right: 10rpx;
}
.btn-list {
  padding: 20rpx 32rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1rpx solid rgba(0, 0, 0, 0.08);
  .cancel-btn {
    border-radius: 44rpx;
    box-sizing: border-box;
    border: 2rpx solid #e0e1e3;
    font-size: 32rpx;
    color: #1f2835;
    text-align: center;
    padding: 25rpx 0;
    width: 327rpx;
  }
  .sure-btn {
    width: 327rpx;
    border-radius: 44rpx;
    box-sizing: border-box;
    font-size: 32rpx;
    color: #ffffff;
    text-align: center;
    padding: 25rpx 0;
    background-color: #006aff;
  }
}
.tips {
  background-color: #fff5e6;
  padding: 23rpx 32rpx;
  color: #ff9900;
  font-size: 26rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .close-icon {
    width: 32rpx;
    height: 32rpx;
  }
}
.batch-money {
}
.scroll-class {
  height: 50vh;
  .refund-col-2 {
    padding: 38rpx 32rpx;
    border-bottom: 1rpx solid #f5f5f6;
    .check-input {
      width: 100%;
      padding-top: 20rpx;
      position: relative;
      .length-label {
        font-size: 28rpx;
        color: rgba(0, 0, 0, 0.4);
        position: absolute;
        right: 0;
        bottom: 0;
      }
      textarea {
        width: 100%;
        height: 180rpx;
        padding: 0;
      }
    }
    .refund-col-2-header {
      font-size: 28rpx;
      color: rgba(0, 0, 0, 0.64);
      .red-point {
        color: #eb2a33;
      }
      .header-sub {
        font-size: 28rpx;
        color: rgba(0, 0, 0, 0.4);
      }
    }
  }
  .refund-col {
    padding: 38rpx 32rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1rpx solid #f5f5f6;
    .refund-col-left {
      font-size: 28rpx;
      color: rgba(0, 0, 0, 0.64);
      display: flex;
      align-items: center;
      .red-point {
        color: #eb2a33;
      }
    }
    .refund-col-right {
      color: #1f2835;
      font-size: 28rpx;
      &.blue {
        font-weight: 500;
        color: #006aff;
      }
      .radio-group {
        display: flex;
        align-items: center;
        .group-radio-col {
          display: flex;
          align-items: center;
          font-size: 28rpx;
          color: #1f2835;
          & + .group-radio-col {
            margin-left: 42rpx;
          }
          &.isChecked {
            color: #006aff;
          }
          .radio-icon {
            width: 40rpx;
            height: 40rpx;
          }
          .radio-text {
            padding-left: 8rpx;
          }
        }
      }
    }
  }
}
</style>
