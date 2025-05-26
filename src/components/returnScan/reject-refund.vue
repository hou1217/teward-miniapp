<template>
  <view>
    <send-popup
      ref="rejectRefund"
      class="reject-refund-pop"
      title="拒绝退款"
      :showClose="true"
      :isSafeArea="true"
      :isMh="true"
      :zIndex="1120"
      :hasTitleLine="true"
      @close="close"
    >
      <template slot="content">
        <view class="content">
          <scroll-view scroll-y="true" class="scroll-class">
            <view class="refund-col">
              <view class="refund-col-left">拒绝理由<text class="red-point">*</text></view>
              <view class="refund-col-right" @tap="showReasonList">
                <view class="reason-text" :class="subForm.rejectReasonDesc ? '' : 'placeholder'">{{
                  subForm.rejectReasonDesc ? subForm.rejectReasonDesc : '请选择'
                }}</view>
                <image
                  class="right-icon"
                  mode="aspectFit"
                  src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
                ></image>
              </view>
            </view>
            <view v-if="selectReason && selectReason.rejectImageType !== 0" class="refund-col-2">
              <view class="refund-col-2-header"
                >上传凭证<text v-if="selectReason && selectReason.requiredRejectImage" class="red-point">*</text
                ><text class="header-sub">(最多上传5张，最大5M)</text>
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
            <view v-if="selectReason && selectReason.rejectRemarkType !== 0" class="refund-col-2">
              <view class="refund-col-2-header"
                >原因描述<text v-if="selectReason && selectReason.requiredRejectRemark" class="red-point">*</text></view
              >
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
          </scroll-view>
          <view class="btn-list">
            <view class="sure-btn" @tap="sureSubmit">提交</view>
          </view>
        </view>
      </template>
    </send-popup>
    <reason-list-pop
      v-if="reasonListVisible"
      :select-index="selectIndex"
      :rs-order-id="rsOrderId"
      @closed="closeReasonList"
      @change="changeReasonHandle"
    />
  </view>
</template>
<script>
import { kdgjUploadMixin } from '@/utils/mixins/kdgjUploadMixin'
import reasonListPop from '@/components/returnScan/reason-list.vue'
import { rejectRefundApi } from '@/api/returnScan/returnScan'

export default {
  components: {
    reasonListPop
  },
  mixins: [kdgjUploadMixin],
  props: {
    refundData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      subForm: {
        fileName: [],
        fileNameUrl: [],
        rejectRemark: '',
        rejectReasonCode: '',
        rejectReasonDesc: ''
      },
      reasonListVisible: false,
      selectIndex: '',
      selectReason: null,
      rsOrderId: ''
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    changeReasonHandle(e) {
      console.log('changeReasonHandle===>', e)
      this.selectIndex = e.index
      this.selectReason = e.data
      this.subForm.rejectRemark = e.data.rejectReasonDefault || ''
      this.subForm.rejectReasonCode = e.data.rejectReasonCode
      this.subForm.rejectReasonDesc = e.data.rejectReasonDesc
      this.reasonListVisible = false
    },
    closeReasonList() {
      this.reasonListVisible = false
    },
    showReasonList() {
      this.reasonListVisible = true
    },
    sureSubmit() {
      if (!this.selectReason) {
        uni.showToast({
          title: '请选择拒绝理由',
          icon: 'none',
          mask: true
        })
        return
      }
      if (!this.subForm.rejectRemark && this.selectReason.requiredRejectRemark) {
        uni.showToast({
          title: '请输入拒绝原因描述',
          icon: 'none',
          mask: true
        })
        return
      }
      if (
        (!this.subForm.fileNameUrl || this.subForm.fileNameUrl.length === 0) &&
        this.selectReason.requiredRejectImage
      ) {
        uni.showToast({
          title: '请上传凭证',
          icon: 'none',
          mask: true
        })
        return
      }
      uni.showLoading()
      // Todo 确认接口调用
      rejectRefundApi({
        rejectPicList: this.subForm.fileNameUrl || [],
        searchType: 2,
        rejectRemark: this.subForm.rejectRemark,
        rejectReasonDesc: this.subForm.rejectReasonDesc,
        rejectReasonCode: this.subForm.rejectReasonCode,
        rsOrderId: this.rsOrderId
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        if (res.status) {
          uni.showToast({
            title: '拒绝退款成功',
            icon: 'none',
            mask: true
          })
          this.$emit('success', this.refundData)
        } else {
          uni.showModal({
            title: '',
            content: res.message,
            showCancel: false,
            cancelColor: '#333333',
            confirmColor: '#0659EE'
          })
          // uni.showToast({
          //   title: res.message,
          //   icon: 'none',
          //   mask: true
          // })
        }
      })
    },
    async upLoadImage(mediaUrl) {
      console.log('mediaUrl', mediaUrl)
      const that = this
      const tokenRes = await that.getPublicUploadToken()
      if (tokenRes && tokenRes.status) {
        // const resp = await that.upLoadFile(tokenRes.result, mediaUrl)
        const resp = await that.uploadPublicFile(tokenRes.result, mediaUrl)
        console.log('upLoadImage====>', resp)
        if (resp.fileName) {
          that.subForm.fileName.push(resp.fileName)
          that.subForm.fileNameUrl.push(resp.url)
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
      const count = 5 - that.subForm.fileNameUrl.length || 0
      uni.chooseMedia({
        count, // 默认9
        sizeType: ['original', 'compressed'],
        mediaType: ['image'],
        // 可以指定是原图还是压缩图，默认二者都有
        sourceType: ['album', 'camera'],
        // 可以指定来源是相册还是相机，默认二者都有
        success(res) {
          // 返回选定照片的本地文件路径列表，tempFilePath可以作为img标签的src属性显示图片
          console.log('接收的文件', res)
          if (res.tempFiles && res.tempFiles.length > 0) {
            for (let i = 0; i < count; i++) {
              const tempFilePath = res.tempFiles[i].tempFilePath
              const size = res.tempFiles[i].size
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
            }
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
    open() {
      console.log('this.refundData=======', this.refundData)
      this.$nextTick(() => {
        this.rsOrderId = this.refundData[0]?.rsOrderId || ''
        this.$refs.rejectRefund.open()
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
  flex-wrap: wrap;
  width: 100%;
}
.image-value {
  position: relative;
  width: 154rpx;
  height: 154rpx;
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
  border-top: 1rpx solid rgba(0, 0, 0, 0.08);
  .sure-btn {
    width: 686rpx;
    border-radius: 44rpx;
    box-sizing: border-box;
    font-size: 32rpx;
    color: #ffffff;
    text-align: center;
    padding: 25rpx 0;
    background-color: #006aff;
  }
}
.scroll-class {
  height: 36vh;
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
      width: 180rpx;
      display: flex;
      align-items: center;
      .red-point {
        color: #eb2a33;
      }
    }
    .refund-col-right {
      color: #1f2835;
      font-size: 28rpx;
      display: flex;
      flex: 1;
      align-items: center;
      justify-content: space-between;
      .reason-text {
        font-size: 28rpx;
        color: #1f2835;
        flex: 1;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        max-width: 500rpx;
        &.placeholder {
          color: rgba(0, 0, 0, 0.4);
        }
      }
      .right-icon {
        width: 36rpx;
        height: 36rpx;
      }
    }
  }
}
</style>
