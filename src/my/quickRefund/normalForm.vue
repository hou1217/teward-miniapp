<template>
  <view class="quickformwrap">
    <zto-name-input
      v-model.trim="refundObj.refundMoney"
      :required="true"
      lableWidth="210rpx"
      :isFocusName="focusObj.isFocusRefundMoney"
      title="期望理赔金额"
      :placeholdStr="'请填写期望理赔金额'"
      :errName="errMsgObj.errRefundMoney"
      @tapInputName="tapInputFoucs('isFocusRefundMoney')"
      @clearName="clearInput('refundMoney')"
      @blur="onBlurreFundMoney"
    ></zto-name-input>
    <zto-name-input
      v-model.trim="refundObj.goodsInfo"
      :required="true"
      :isFocusName="focusObj.isFocusGoodsInfo"
      title="快件内物品"
      :placeholdStr="'请输入件内物品'"
      :errName="errMsgObj.errGoodsInfo"
      @tapInputName="tapInputFoucs('isFocusGoodsInfo')"
      @clearName="clearInput('goodsInfo')"
      @blur="onBlurGoods"
    ></zto-name-input>
    <zto-name-input
      v-model.trim="refundObj.phone"
      :required="true"
      :isFocusName="focusObj.isFocusPhone"
      title="联系人电话"
      :placeholdStr="'请输入联系人电话'"
      :errName="errMsgObj.errPhone"
      @tapInputName="tapInputFoucs('isFocusPhone')"
      @clearName="clearInput('phone')"
      @blur="onBlurPhone"
    ></zto-name-input>
    <view class="checkitemtext">
      <view class="checktitler">详细描述<text>（非必填）</text></view>
      <view class="checkinput">
        <textarea
          v-model="refundObj.description"
          type="text"
          placeholder="请输入详细描述"
          placeholder-class="placeHolderclass"
          maxlength="500"
        />
      </view>
    </view>
    <view class="checkitemtext">
        <view class="checktitler">证明材料<text>（价值证明；快件破损、短少图片；丢失证明）</text></view>
        <view class="value">
            <image class="closeImg" src="/static/pages/images/cancel.png" v-if="refundObj.image" @tap="deleteImage"></image>
            <image class="img" v-if="refundObj.image" :src="refundObj.image" mode="aspectFit" @tap.stop.prevent="handleChooseImage" />
            <image class="img" v-if="!refundObj.image" src="/static/pages/images/add_photo.png" mode="aspectFit" @tap.stop.prevent="handleChooseImage" />
        </view>
    </view>
  </view>
</template>

<script>
import { isMobileOrTelS } from '@/utils/util'

export default {
  props:{
     errMsgObj: {
        type: Object,
        default: () => {}
      }
  },
  data() {
    return {
      refundObj: {
        refundMoney: '',
        goodsInfo: '',
        phone: '',
        description: '',
        image: ''
      },
      focusObj: {
        isFocusRefundMoney: false,
        isFocusGoodsInfo: false,
        isFocusPhone: false
      },
      uploadImgUrl: ''
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {},
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  onUnload() {},
  methods: {
    onBlurreFundMoney() {
      this.validaterefundMoney()
    },
    onBlurGoods() {
      this.validateGoodsInfo()
    },
    onBlurPhone() {
      this.validatePhone()
    },
    tapInputFoucs(key) {
      this.$set(this.focusObj, key, true)
    },
    clearInput(key) {
      this.$set(this.refundObj, key, null)
    },
    validateGoodsInfo() {
      const { goodsInfo } = this.refundObj
      if (!goodsInfo) {
        const errMsgObj = {...this.errMsgObj,errGoodsInfo: '请输入件内物品'}
        this.$emit('update:errMsgObj', errMsgObj)
        return false
      }
      const errMsgObj = {...this.errMsgObj,errGoodsInfo: null}
      this.$emit('update:errMsgObj', errMsgObj)
      return true
    },
    validaterefundMoney() {
      const { refundMoney } = this.refundObj
      if (!refundMoney) {
        const errMsgObj = {...this.errMsgObj,errRefundMoney: '请输入期望理赔金额'}
        this.$emit('update:errMsgObj', errMsgObj)
        return false
      }
      const errMsgObj = {...this.errMsgObj,errRefundMoney: null}
      this.$emit('update:errMsgObj', errMsgObj)
      return true
    },
    validatePhone() {
      const { phone } = this.refundObj
      let errTel
      if (!phone) {
        errTel = '请输入手机号'
        const errMsgObj = {...this.errMsgObj,errPhone: errTel}
        this.$emit('update:errMsgObj', errMsgObj)
        return false
      }
      if (!isMobileOrTelS(phone)) {
        errTel = '手机号格式有误'
        const errMsgObj = {...this.errMsgObj,errPhone: errTel}
        this.$emit('update:errMsgObj', errMsgObj)
        return false
      }
      const errMsgObj = {...this.errMsgObj,errPhone: null}
      this.$emit('update:errMsgObj', errMsgObj)
      return true
    },
    validate(){
      const fundMoney = this.validaterefundMoney()
      const goodsInfo = this.validateGoodsInfo()
      const phone = this.validatePhone()
      return fundMoney&&goodsInfo&&phone
    },
    uploadFile: function () {
        let tempFilePaths = this.tempFilePaths;
        let that = this;
        uni.uploadFile({
            url: `${uploadUrl}/product/newUploadWechatFile`,
            filePath: tempFilePaths[0],
            name: 'file',
            formData: {
                appkey: 'yddProduct',
                time: new Date().getTime()
            },
            success: function (res) {
                if (res.data.indexOf('status') < 0) {
                    uni.showModal({
                        title: '上传失败',
                        content: '上传文件失败,请稍后重试',
                        showCancel: false,
                        confirmText: '确定',
                        cancelColor: '#333333',
                        confirmColor: '#0659EE'
                    });
                    return;
                }

                const data = JSON.parse(res.data);

                if (data.status) {
                    console.log('上传文件success', res, res.data);

                    if (res.data.indexOf('5242880') > 0) {
                        uni.showModal({
                            title: '提示',
                            content: '请上传不超过5M的图片',
                            showCancel: false,
                            confirmText: '确定',
                            cancelColor: '#333333',
                            confirmColor: '#0659EE'
                        });
                        return;
                    } //获取当前上传的图片路径

                    let url = JSON.parse(res.data).result;
                    console.log('上传文件的路径', url);
                    that.setData({
                        uploadImgUrl: url,
                        'list.image': url
                    });
                    that.uploadImgUrl = url
                    that.refundObj.image = url
                } else {
                    uni.showModal({
                        title: '上传失败',
                        content: '上传文件失败,请稍后重试',
                        showCancel: false,
                        confirmText: '确定',
                        cancelColor: '#333333',
                        confirmColor: '#0659EE'
                    });
                }
            },
            fail: function (res) {
                console.log('上传文件fail', res);
                uni.showModal({
                    title: '上传失败',
                    content: '上传文件失败,请稍后重试',
                    showCancel: false,
                    confirmText: '确定',
                    cancelColor: '#333333',
                    confirmColor: '#0659EE'
                });
            },
            complete: function (res) {
                console.log('上传文件complete', res);
            }
        });
    },

    /**
     * 添加图片
     */
    handleChooseImage: function () {
        if (this.refundObj.image) {
            uni.previewImage({
                current: this.refundObj.image,
                // 当前显示图片的http链接
                urls: [this.refundObj.image] // 需要预览的图片http链接列表
            });
            return;
        }
        const that = this;
        uni.chooseImage({
            count: 1,
            // 默认9
            sizeType: ['original', 'compressed'],
            // 可以指定是原图还是压缩图，默认二者都有
            sourceType: ['album', 'camera'],
            // 可以指定来源是相册还是相机，默认二者都有
            success: function (res) {
                // 返回选定照片的本地文件路径列表，tempFilePath可以作为img标签的src属性显示图片
                console.log('接收的文件', res);
                const tempFilePaths = res.tempFilePaths
                that.tempFilePaths = tempFilePaths
                that.refundObj.image = tempFilePaths[0]
            }
        });
    }
  }
}
</script>
<style lang="scss">
.quickformwrap {
  .name-box {
    width: auto !important;
    flex: 1;
    .ibox-cont {
      width: 100% !important;
    }
  }
}
</style>
<style lang="scss" scoped>
.quickformwrap {
  width: 100%;
  .checkitemtext {
    padding-top: 32rpx;
    .checktitler {
      width: 100%;
      font-size: 28rpx;
      line-height: 38rpx;
      color: #232b3a;
      margin-bottom: 16rpx;
      text {
        color: #8b93a4;
      }
    }
    .checkinput {
      width: 100%;
      textarea {
        width: 100%;
        height: 160rpx;
        padding: 0;
        font-size: 28rpx;
      }
    }
  }
  .closeImg {
    width: 44rpx;
    height: 44rpx;
    position: absolute;
    top: -18rpx;
    left: 90rpx;
    z-index: 99;
}

.img {
    width: 120rpx;
    height: 120rpx;
}
}
</style>
