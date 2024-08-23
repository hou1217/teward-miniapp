<template>
  <view class="container">
    <view class="send-main-container">
      <view v-if="operateType === 'restart'" class="panel">
        <view class="yun">
          <view v-if="salesDetail.billCode" class="code">
            <view class="billCode-left">运单号</view>
            <view class="billCode-right">{{ salesDetail.billCode }}</view>
          </view>
          <view v-if="salesDetail.orderTypeName" class="type">
            <view class="type-left">售后类型</view>
            <view class="type-right">{{ salesDetail.orderTypeName }}</view>
          </view>
        </view>
      </view>
      <view class="panel">
        <view class="sp-input-wrap">
          <textarea
            v-model="formData.remark"
            name="remark"
            class="sp-textarea"
            :placeholder="placeholder"
            placeholder-class="textarea-place-holder"
            placeholder-style="color: #ccc;"
            :show-count="false"
            :maxlength="100"
            @input="inputTextarea"
          >
          </textarea>
          <text class="currentWordNumber"
            ><text class="fl">{{ currentWordNumber || 0 }} </text><text class="ri"> / 100</text></text
          >
        </view>
      </view>
      <view class="panel">
        <view class="pic">
          <view class="pic-title">
            <span>图片</span>
            <view class="addsy" @tap.stop="addPic">
              <image
                class="addsy-img"
                src="https://fscdn.zto.com/fs41/M09/70/D3/CgRRbWSREamAOypoAAADPK53gic869.png"
                mode=""
              />
            </view>
          </view>
          <view v-if="pictureList.length" class="pic-list">
            <view
              v-for="(item, index) in pictureList"
              :key="index"
              class="pic-list-item"
              @tap.stop="prePic(item, index)"
            >
              <image class="pic-img" :src="item.path" mode="" />
              <view class="pic-shan" @tap.stop="clearPic(index)">
                <image
                  class="pic-clear"
                  src="https://fscdn.zto.com/fs41/M0B/70/D3/CgRRbWSREamAL2syAAACuWYajZw949.png"
                  mode=""
                />
              </view>
            </view>
          </view>
        </view>
      </view>

      <view class="panel">
        <view class="pic">
          <view class="pic-title">
            <span>视频</span>
            <view class="addsy" @tap.stop="addVideo">
              <image
                class="addsy-img"
                src="https://fscdn.zto.com/fs41/M09/70/D3/CgRRbWSREamAOypoAAADPK53gic869.png"
                mode=""
              />
            </view>
          </view>
          <view v-if="videoList.length" class="media-list">
            <view
              v-for="(item, index) in videoList"
              :key="index"
              class="media-list-item"
              @tap.stop="preVideo(item, index)"
            >
              <image
                class="play-img"
                src="https://fscdn.zto.com/fs41/M07/DF/D2/CgRReWSREaiAatNqAAAG_ivNGRA744.png"
                mode=""
              />
              <view class="content">
                <view class="content-one">{{ `文件${index + 1}.${item.ext}` }}</view>
                <view class="content-two">{{ item.size }}MB</view>
              </view>
              <view class="media-shan" @tap.stop="clearVideo(index)">
                <image
                  class="pic-clear"
                  src="https://fscdn.zto.com/fs41/M0B/70/D3/CgRRbWSREamAL2syAAACuWYajZw949.png"
                  mode=""
                />
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
    <footer-submit ref="footerSubmit" @submit="submit"></footer-submit>
    <!-- 授权弹窗 -->
    <zto-wx-auth
      :authVisible="authVisible"
      :canIUseGetUserProfile="canIUseGetUserProfile"
      @onCloseAuthPopup="onCloseAuthPopup"
      @getUserProfile="getUserProfile"
      @getUserInfo="getUserInfo"
    ></zto-wx-auth>
    <privacy-pop></privacy-pop>
  </view>
</template>
<script>
import { mapState } from 'vuex'
import footerSubmit from './components/footerSubmit/index'
import { showTip, keepTwoDecimalFull, copyInfo } from '@/utils/util'
import { commonMixin } from '@/utils/mixins/commonMixin'
import { imageRecognitionMixin } from '@/utils/mixins/imageRecognitionMixin'
import { createWorkOrderApi, workOrderAddCommentApi, robotRecognizeMessageApi } from '@/utils/afterSaleApi'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

export default {
  components: {
    PrivacyPop,
    footerSubmit
  },
  mixins: [commonMixin, imageRecognitionMixin],
  data() {
    return {
      currentWordNumber: 0,
      placeholder: '请输入回复网点的内容 （必填）...',
      formData: {
        remark: ''
      },
      pictureList: [],
      audioList: [],
      videoList: [],
      workCode: '',
      isLogin: false,
      operateType: 'append', // append 回复网点 restart 重新激活
      upExts: ['jpg', 'jpeg', 'png', 'image'],
      uploadErr: false,
      isLoading: false,
      isLoadingTwo: false
    }
  },
  computed: {
    ...mapState({
      salesDetail: state => state.afterSales.salesDetail
    })
  },
  onLoad(options) {
    this.workCode = options.workCode || ''
    this.operateType = options.operateType || 'append'
    if (this.operateType === 'restart') {
      uni.setNavigationBarTitle({
        title: '重新激活'
      })
      this.placeholder = `请输入重新激活的内容 （必填）...`
    }
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    // if (this.isLogin) {}
  },
  methods: {
    addVideo() {
      const that = this
      if (that.videoList.length >= 4) {
        showTip('最多支持4张视频', '', 2000)
        return
      }
      that.uploadErr = false
      uni.chooseVideo({
        sourceType: ['album', 'camera'],
        maxDuration: 60,
        camera: ['front', 'back'],
        success(res) {
          // console.log('----res1:', res)
          if (!res.tempFilePath) {
            showTip('选取音视频失败')
            return
          }
          const ext = res.tempFilePath.split('.')[1].toLowerCase()
          if (['mp3', 'mp4', 'audio', 'video'].indexOf(ext) < 0) {
            showTip('音视频格式不正确，请重新上传')
            // 上传出错
            that.uploadErr = true
            return
          }
          if (res.size > 10 * 1024 * 1024) {
            showTip(`音视频大小不能超过10M，请重新上传`)
            // 上传出错
            that.uploadErr = true
            return
          }
          const mediaUrl = res.tempFilePath
          let size = res.size / (1024 * 1024)
          size = keepTwoDecimalFull(size)
          that.upLoadMedia(ext, mediaUrl, size)
        }
      })
    },
    addPic() {
      const that = this
      if (that.pictureList.length >= 4) {
        showTip('最多支持4张图片', '', 2000)
        return
      }
      that.uploadErr = false
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        success: res => {
          // console.log('----res1:', res)
          if (!res.tempFiles || res.tempFiles < 1) {
            showTip('选取图片失败')
            return
          }
          for (let i = 0; i < res.tempFiles.length; i++) {
            const fileData = {
              path: res.tempFiles[i].path,
              size: res.tempFiles[i].size
            }
            if (that.upExts.indexOf(fileData.path.split('.')[1].toLowerCase()) < 0) {
              showTip('图片格式不正确，请重新上传')
              // 上传出错
              that.uploadErr = true
              break
            }
            if (fileData.size > 4 * 1024 * 1024) {
              showTip(`图片大小不能超过4M，请重新上传`)
              // 上传出错
              that.uploadErr = true
              break
            }
            const imgUrl = res.tempFilePaths[0]
            that.upLoadImage('', imgUrl)
          }
        },
        fail: () => {}
      })
    },
    async upLoadMedia(ext, mediaUrl, size) {
      const that = this
      const tokenRes = await that.getUploadToken()
      if (tokenRes && tokenRes.status) {
        const resp = await that.upLoadFileMedia(tokenRes.result, mediaUrl)
        if (resp.fileName) {
          const desp = await that.getPrivateFile({ file_name: resp.fileName })
          // console.log('-----resp-media:', desp)
          if (desp.status && desp.result) {
            that.videoList.push({
              name: resp.fileName,
              tempPath: mediaUrl,
              path: desp.result,
              ext,
              size
            })
          }
        } else {
          showTip('上传失败，请重新上传')
        }
      }
    },
    async upLoadImage(key, imgUrl) {
      const that = this
      const tokenRes = await that.getUploadToken()
      if (tokenRes && tokenRes.status) {
        const resp = await that.upLoadFile(tokenRes.result, imgUrl)
        // console.log('-----resp:', resp)
        if (resp.fileName) {
          const desp = await that.getPrivateFile({ file_name: resp.fileName })
          if (desp.status && desp.result) {
            this.pictureList.push({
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
    prePic(item, idex) {
      if (item.path) {
        let imgArr = JSON.parse(JSON.stringify(this.pictureList))
        imgArr = imgArr.filter(item => !!item.path).map(el => el.path)
        uni.previewImage({
          current: idex,
          urls: imgArr,
          loop: false
        })
      }
    },
    clearPic(idex) {
      if (idex < this.pictureList.length) {
        const pictureList = this.pictureList
        pictureList.splice(idex, 1)
        this.pictureList = pictureList
      }
    },
    preVideo(item, idex) {
      if (item.path) {
        copyInfo(item.path, '复制链接成功，请去浏览器打开视频').then(res => {
          uni.setStorageSync('clipboardSuccess', true)
        })
        // uni.navigateTo({
        //   url: `${this.$urls.MEDIA_PLAY}?src=${encodeURIComponent(item.path)}`
        // })
      }
    },
    clearVideo(idex) {
      if (idex < this.videoList.length) {
        const videoList = this.videoList
        videoList.splice(idex, 1)
        this.videoList = videoList
      }
    },
    inputTextarea(e) {
      const str = e.detail.value
      this.currentWordNumber = str.length
    },
    async submit() {
      if (!this.formData.remark) {
        showTip('请输入回复网点的内容', '', 2000)
        return
      }
      if (this.isLoading) return
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      this.isLoading = true
      const { result: data } = await this.robotRecognizeMessage()
      if (data && data.length > 0) {
        const item = data.find(v => v.orderTypeCode)
        if (item && this.salesDetail.orderType !== item.orderTypeCode) {
          uni.hideLoading()
          this.isLoading = false
          this.showModal(item)
        } else {
          this.comment()
        }
      } else {
        this.comment()
      }
    },
    showModal(item) {
      const msg = `根据您的描述，您是否要发起【${item.orderTypeName}】，这与原本的类型不一致，请确认是否发起新的售后？`
      uni.showModal({
        title: '类型确认',
        content: msg,
        confirmText: '是',
        cancelText: '否',
        cancelColor: '#333333',
        confirmColor: '#006aff',
        success: async res => {
          if (res.confirm) {
            if (this.isLoadingTwo) return
            this.isLoadingTwo = true
            try {
              await this.createWorkOrder(item)
              showTip('提交成功', '', 2000)
              this.isLoadingTwo = false
              this.back()
            } catch (error) {
              this.isLoadingTwo = false
              showTip(error.message || '网络异常，请稍后重试', '', 2000)
            }
          } else {
            if (this.isLoadingTwo) return
            this.isLoadingTwo = true
            try {
              await this.workOrderAddComment()
              showTip('提交成功', '', 2000)
              this.back()
            } catch (error) {
              this.isLoadingTwo = false
              showTip(error.message || '网络异常，请稍后重试', '', 2000)
            }
          }
        }
      })
    },
    async comment() {
      try {
        await this.workOrderAddComment()
        showTip('提交成功', '', 2000)
        uni.hideLoading()
        this.isLoading = false
        this.back()
      } catch (error) {
        uni.hideLoading()
        this.isLoading = false
        showTip(error.message || '网络异常，请稍后重试', '', 2000)
      }
    },
    // 智能解析
    robotRecognizeMessage() {
      return new Promise((resolve, reject) => {
        robotRecognizeMessageApi({ message: `${this.salesDetail.billCode} ${this.formData.remark}` })
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            resolve(true)
          })
      })
    },
    // 发起新的售后
    createWorkOrder(item) {
      return new Promise((resolve, reject) => {
        createWorkOrderApi({
          billCode: this.salesDetail.billCode,
          orderType: item.orderTypeCode,
          description: this.formData.remark,
          linkMan: this.salesDetail.linkMan,
          linkManPhone: this.salesDetail.linkManPhone
        })
          .then(res => {
            if (res.status) {
              resolve(res)
              return
            }
            reject(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    // 发起新的售后
    workOrderAddComment() {
      return new Promise((resolve, reject) => {
        workOrderAddCommentApi({
          operateType: this.operateType,
          workCode: this.workCode,
          incidentId: this.salesDetail.incidentId,
          description: this.formData.remark,
          pictureList: (this.pictureList || []).map(v => v.name),
          audioList: (this.audioList || []).map(v => v.name),
          videoList: (this.videoList || []).map(v => v.name)
        })
          .then(res => {
            if (res.status) {
              resolve(res)
              return
            }
            reject(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    back() {
      setTimeout(() => {
        uni.navigateBack({
          delta: 1
        })
      }, 600)
    }
  }
}
</script>
<style lang="scss" scoped>
.yun {
  background: #fff;
  border-radius: 20rpx;
  .code,
  .type {
    height: 110rpx;
    color: #333;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 28rpx;
    padding: 0 20rpx;
  }
  .code {
    border-bottom: 1rpx solid #ededed;
  }
}
.sp-input-wrap {
  padding: 20rpx;
  border-radius: 20rpx;
  height: 168rpx;
  box-sizing: border-box;
  background: #fff;
  position: relative;

  .currentWordNumber {
    font-size: 28rpx;
    color: #333;
    position: absolute;
    right: 20rpx;
    bottom: 10rpx;
    font-family: PingFangSC-Regular, PingFang SC;

    .fl {
      color: #333;
    }

    .ri {
      color: #999;
    }
  }
  .sp-textarea {
    font-weight: 400;
    color: #333;
    line-height: 36rpx;
    font-size: 28rpx;
    font-family: PingFangSC-Regular, PingFang SC;
    width: 100%;
    height: 100%;
  }
}

.pic {
  background: #fff;
  border-radius: 24rpx;
  padding: 24rpx 0;
  .pic-title {
    font-size: 28rpx;
    height: 40rpx;
    line-height: 30rpx;
    padding: 0 30rpx;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #333;
    position: relative;
    &::before {
      position: absolute;
      content: '';
      width: 3px;
      height: 25rpx;
      left: 10rpx;
      top: 50%;
      transform: translateY(-50%);
      background: #006aff;
    }
    .addsy {
      width: 100rpx;
      height: 30rpx;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      .addsy-img {
        width: 32rpx;
        height: 32rpx;
      }
    }
  }
  .pic-list {
    padding: 20rpx 20rpx 10rpx;
    display: flex;
    align-items: center;
    .pic-list-item {
      width: 100rpx;
      height: 100rpx;
      position: relative;
      &:not(:nth-child(1)) {
        margin-left: 20rpx;
      }
      .pic-img {
        width: 100%;
        height: 100%;
        border-radius: 3rpx;
        position: absolute;
        left: 0;
        top: 0;
        z-index: 1;
      }
      .pic-shan {
        width: 36rpx;
        height: 36rpx;
        position: absolute;
        right: 0;
        top: 0;
        z-index: 3;
        display: flex;
        align-items: center;
        justify-items: center;
        .pic-clear {
          width: 36rpx;
          height: 36rpx;
        }
      }
    }
  }

  .media-list {
    padding: 0 20rpx;
    .media-list-item {
      height: 80rpx;
      margin-top: 20rpx;
      padding-left: 10rpx;
      display: flex;
      align-items: center;
      &:not(:nth-child(1)) {
        margin-top: 0;
      }
    }
    .play-img {
      width: 42rpx;
      height: 53rpx;
      margin-right: 10rpx;
    }
    .content {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      font-size: 28rpx;
      .content-one {
        height: 30rpx;
        line-height: 30rpx;
        color: #333;
      }
      .content-two {
        height: 30rpx;
        line-height: 30rpx;
        color: #999;
        margin-top: 4rpx;
      }
    }
    .media-shan {
      width: 45rpx;
      height: 40rpx;
      display: flex;
      align-items: center;
      justify-items: center;
      .pic-clear {
        width: 36rpx;
        height: 36rpx;
      }
    }
  }
}
</style>
