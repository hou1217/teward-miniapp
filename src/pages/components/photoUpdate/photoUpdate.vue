<template>
  <block>
    <!-- pages/components/photoUpdate/photoUpdate.wxml -->
    <image-cropper
      ref="imageCropperRef"
      :limit_move="false"
      :disable_rotate="false"
      :width="width"
      :height="height"
      :imgSrc="src"
      @load="cropperload"
      @imageload="loadimage"
    ></image-cropper>

    <view class="photoUpdate">
      <view class="btn" @tap="cancle">取消</view>
      <view class="btn" @tap="setAngle">旋转</view>
      <view class="btn" @tap="submit">确定</view>
    </view>
  </block>
</template>

<script>
import imageCropper from '../../../components/imageCropper/image-cropper'
import { parseAddressByImage, parseAddressByImageNew } from '../../../utils/service.js'
import { isBlank, validateAddress } from '../../../utils/util.js'
import { imageRecognitionMixin } from '@/utils/mixins/imageRecognitionMixin'
import { showTip } from '@/utils/util.js'

export default {
  components: {
    imageCropper
  },
  mixins: [imageRecognitionMixin],
  data() {
    return {
      src: '',
      width: 250,

      // 宽度
      height: 250,

      // 高度
      // 旋转度数
      photoDeg: 0,

      nameErrorTip: '',
      phoneErrorTip: '',
      regionErrorTip: '',
      address: '',
      receiveInfo: {},
      region: '',
      intellAddress: ''
    }
  },
  onLoad(options) {
    this.setData({
      src: options.src
    })
    uni.showLoading({
      title: '加载中'
    })
  },
  methods: {
    /**
     * 图片加载完成事件
     * @param {event} e
     */
    cropperload(e) {
      console.log('cropper初始化完成')
    },

    /**
     * 图片加载事件
     * @param {*} e
     */
    loadimage(e) {
      console.log('图片加载完成', e.detail)
      uni.hideLoading() // 重置图片角度、缩放、位置

      this.$refs.imageCropperRef.imgReset()
    },

    /**
     * 设置图片旋转
     */
    setAngle() {
      const deg = this.photoDeg + 90
      this.setData({
        photoDeg: deg
      })
      this.$refs.imageCropperRef.setAngle(deg)
    },

    /**
     * 确定
     * 换了新接口，新接口是先由前端上传到文件服务器，然后再把文件名字和appid作为入参调新接口
     * 新解析接口不需要base64图片，所以注释掉了2023年5月17日
     */
    submit() {
      this.$refs.imageCropperRef.getImg(res => {
        console.log('res===>', res)
        // const base64 = uni.getFileSystemManager().readFileSync(res.url, 'base64')
        uni.showLoading({
          title: '加载中...'
        })
        this.upLoadImage(res.url)
        // parseAddressByImage({
        //   image: base64
        // }).then(res => {
        //   uni.hideLoading()
        //   ....赋值逻辑同下
        // })
      })
    },
    async upLoadImage(imgUrl) {
      const that = this
      const tokenRes = await that.getUploadToken()
      if (tokenRes && tokenRes.status) {
        const resp = await that.upLoadFile(tokenRes.result, imgUrl)
        if (resp) {
          parseAddressByImageNew({ appId: this.appId, fileName: resp.fileName }).then(res => {
            uni.hideLoading()
            if (res.status) {
              const lastPage = getCurrentPages()[getCurrentPages().length - 2]
              let regionErrorTip
              const userInfo = {
                name: res.result.name,
                phone: res.result.phone,
                province: res.result.province,
                city: res.result.city,
                district: res.result.district,
                address: res.result.address.slice(0, 50)
              }
              lastPage.setData(
                {
                  nameErrorTip: isBlank(res.result.name) ? '请输入姓名' : null,
                  phoneErrorTip: isBlank(res.result.phone) ? '请输入联系方式' : null,
                  regionErrorTip: (regionErrorTip = validateAddress(
                    res.result.province,
                    res.result.city,
                    res.result.district
                  ))
                    ? `请选择正确的${regionErrorTip}信息`
                    : null,
                  address: lastPage.data.address ? { ...lastPage.data.address, ...userInfo } : null,
                  receiveInfo: lastPage.data.receiveInfo ? { ...lastPage.data.receiveInfo, ...userInfo } : null,
                  regionText:
                    res.result.province && res.result.city && res.result.district
                      ? `${res.result.province}-${res.result.city}-${res.result.district}`
                      : '请选择省-市-区',
                  intellAddress: res.result.ocrResult
                },
                () => {
                  // lastPage.validateCanConfirm()
                }
              )
              if (lastPage.data.stopForm) {
                lastPage.setData({
                  'stopForm.address': lastPage.data.stopForm.address
                    ? `${lastPage.data.stopForm.address};${res.result.ocrResult}`
                    : `${res.result.ocrResult}`
                })
              }
              uni.navigateBack({
                delta: 1
              })
            } else {
              uni.showToast({
                title: res.message,
                icon: 'none',
                mask: true
              })
            }
          })
        } else {
          uni.hideLoading()
          showTip('识别失败,请提升照片清晰度后重试')
        }
      } else {
        uni.hideLoading()
      }
    },

    /**
     * 取消
     */
    cancle() {
      uni.navigateBack({
        delta: 1
      })
    }
  }
}
</script>
<style>
.photoUpdate {
  position: absolute;
  z-index: 9999;
  bottom: 0;
  background: #000000;
  color: #fff;
  font-size: 30rpx;
  display: flex;
  justify-content: space-around;
  align-items: center;
  width: 100%;
}

.btn {
  padding: 20rpx 30rpx;
}
</style>
