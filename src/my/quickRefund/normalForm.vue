<template>
  <view class="quickformwrap">
    <zto-name-input
      v-model.trim="refundObj.refundMoney"
      :required="true"
      lableWidth="210rpx"
      :isFocusName="focusObj.isFocusRefundMoney"
      title="实际损失金额"
      :placeholdStr="'请输入金额'"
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
      :placeholdStr="'请输入快件内物品'"
      :errName="errMsgObj.errGoodsInfo"
      @tapInputName="tapInputFoucs('isFocusGoodsInfo')"
      @clearName="clearInput('goodsInfo')"
      @blur="onBlurGoods"
    ></zto-name-input>
    <!-- <zto-name-input
      v-model.trim="refundObj.phone"
      :required="true"
      :isFocusName="focusObj.isFocusPhone"
      title="联系人电话"
      :placeholdStr="'请输入联系人电话'"
      :errName="errMsgObj.errPhone"
      @tapInputName="tapInputFoucs('isFocusPhone')"
      @clearName="clearInput('phone')"
      @blur="onBlurPhone"
    ></zto-name-input> -->
    <view class="checkitemtext">
      <view class="checktitler">详细描述<text>（非必填）</text></view>
      <view class="checkinput">
        <textarea
          v-model="refundObj.description"
          type="text"
          placeholder="请输入文本 0/100"
          placeholder-class="placeHolderclass"
          maxlength="100"
        />
      </view>
    </view>
    <view class="checkitemtext">
      <view class="checktitler">证明材料<text>（价值证明；快件破损、短少图片；丢失证明）</text></view>
      <view class="imagewrap">
        <view v-for="(image, index) in refundObj.imageArray" :key="index" class="imagevalue">
          <image
            class="closeImg"
            src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/5ba793d2efae473ea5f162da968e311a.png"
            @tap="onDeleteImage(index)"
          ></image>
          <image class="img" :src="image.tempPath" mode="aspectFit" />
        </view>
        <view v-if="refundObj.imageArray && refundObj.imageArray.length < 4" class="imagevalue">
          <image
            class="img"
            src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/8f3edabae79b4d77a77f2acae707aedc.png"
            mode="aspectFit"
            @tap.stop.prevent="handleChooseImage"
          />
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { isMobileOrTelS, showTip } from '@/utils/util'
import { imageRecognitionMixin } from '@/utils/mixins/imageRecognitionMixin'

export default {
  mixins: [imageRecognitionMixin],
  props: {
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
        imageArray: []
      },
      focusObj: {
        isFocusRefundMoney: false,
        isFocusGoodsInfo: false,
        isFocusPhone: false
      }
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
        const errMsgObj = { ...this.errMsgObj, errGoodsInfo: '请输入件内物品' }
        this.$emit('update:errMsgObj', errMsgObj)
        return false
      }
      const errMsgObj = { ...this.errMsgObj, errGoodsInfo: null }
      this.$emit('update:errMsgObj', errMsgObj)
      return true
    },
    validaterefundMoney() {
      const { refundMoney } = this.refundObj
      if (!refundMoney) {
        const errMsgObj = { ...this.errMsgObj, errRefundMoney: '请输入金额' }
        this.$emit('update:errMsgObj', errMsgObj)
        return false
      }
      if (refundMoney.indexOf('0') === 0) {
        this.$set(this.refundObj, 'refundMoney', Number(refundMoney))
      }
      // 数字校验
      const isNum = /^([0-9][0-9]*)+(\.\d+)?$/
      if (!isNum.test(refundMoney)) {
        const errMsgObj = { ...this.errMsgObj, errRefundMoney: '请输入数字' }
        this.$emit('update:errMsgObj', errMsgObj)
        return false
      }
      if (Number(refundMoney) > 500000 || Number(refundMoney) <= 0) {
        const errMsgObj = { ...this.errMsgObj, errRefundMoney: '物品价值必须0-500000元范围内' }
        this.$emit('update:errMsgObj', errMsgObj)
        return false
      }
      // 小数数值支持小数点后2位
      const reg = /^\d+\.\d{0,2}$/
      if (refundMoney.indexOf('.') !== -1) {
        if (!reg.test(refundMoney)) {
          const errMsgObj = { ...this.errMsgObj, errRefundMoney: '支持小数点后2位' }
          this.$emit('update:errMsgObj', errMsgObj)
          return false
        }
      }
      const errMsgObj = { ...this.errMsgObj, errRefundMoney: null }
      this.$emit('update:errMsgObj', errMsgObj)
      return true
    },
    validatePhone() {
      const { phone } = this.refundObj
      let errTel
      if (!phone) {
        errTel = '请输入手机号'
        const errMsgObj = { ...this.errMsgObj, errPhone: errTel }
        this.$emit('update:errMsgObj', errMsgObj)
        return false
      }
      if (!isMobileOrTelS(phone)) {
        errTel = '手机号格式有误'
        const errMsgObj = { ...this.errMsgObj, errPhone: errTel }
        this.$emit('update:errMsgObj', errMsgObj)
        return false
      }
      const errMsgObj = { ...this.errMsgObj, errPhone: null }
      this.$emit('update:errMsgObj', errMsgObj)
      return true
    },
    validate() {
      const fundMoney = this.validaterefundMoney()
      const goodsInfo = this.validateGoodsInfo()
      // const phone = this.validatePhone()
      return fundMoney && goodsInfo
    },
    async upLoadImage(imgUrl) {
      console.log('imgUrl', imgUrl)
      const that = this
      const tokenRes = await that.getUploadToken()
      if (tokenRes && tokenRes.status) {
        const resp = await that.upLoadFile(tokenRes.result, imgUrl)
        if (resp.fileName) {
          const desp = await that.getPrivateFile({ file_name: resp.fileName })
          if (desp.status && desp.result) {
            that.refundObj.imageArray.push({
              name: resp.fileName,
              tempPath: imgUrl,
              path: desp.result
            })
          }
        } else {
          showTip('上传失败，请重新上传')
        }
      }
    },

    /**
     * 添加图片
     */
    handleChooseImage() {
      if (this.refundObj.image) {
        uni.previewImage({
          current: this.refundObj.image,
          // 当前显示图片的http链接
          urls: [this.refundObj.image] // 需要预览的图片http链接列表
        })
        return
      }
      const that = this
      uni.chooseImage({
        count: 1,
        // 默认9
        sizeType: ['original', 'compressed'],
        // 可以指定是原图还是压缩图，默认二者都有
        sourceType: ['album', 'camera'],
        // 可以指定来源是相册还是相机，默认二者都有
        success(res) {
          // 返回选定照片的本地文件路径列表，tempFilePath可以作为img标签的src属性显示图片
          console.log('接收的文件', res)
          if (res.tempFilePaths && res.tempFilePaths.length > 0) {
            const tempFilePath = res.tempFilePaths[0]
            that.upLoadImage(tempFilePath)
          } else {
            showTip('选择图片失败，请稍后重试')
          }
        }
      })
    },
    // 删除图片
    onDeleteImage(index) {
      this.refundObj.imageArray.splice(index, 1)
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
  .imagewrap {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    padding: 10rpx 0 20rpx;
  }
  .imagevalue {
    position: relative;
    width: 120rpx;
    height: 120rpx;
    margin-right: 18rpx;
  }
  .closeImg {
    width: 32rpx;
    height: 32rpx;
    position: absolute;
    top: -10rpx;
    right: -10rpx;
  }

  .img {
    width: 100%;
    height: 100%;
  }
}
</style>
