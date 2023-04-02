import CryptoJS from 'crypto-js'
import { getToken, getUploadTokenApi, ZFSPARAMS, parseQualification } from '@/utils/service.js'
import { showTip, UUID, picRandomName } from '@/utils/util.js'
import { async } from '../../../dist/dev/mp-weixin/common/vendor'

export const imageRecognitionMixin = {
  data() {
    return {}
  },
  computed: {
    appId() {
      return ZFSPARAMS.SDAppid
    }
  },
  onLoad() {},
  methods: {
    getUploadToken() {
      return new Promise((resolve, reject) => {
        getUploadTokenApi({ fileAppId: ZFSPARAMS.SDAppid })
          .then(res => {
            resolve(res)
          })
          .catch(() => {
            resolve(false)
          })
      })
    },
    parseQualification(key, fileName) {
      return new Promise((resolve, reject) => {
        let parseType = key
        if (key === 'frontUrl') {
          parseType = 'front'
        } else if (key === 'reverseUrl') {
          parseType = 'back'
        } else if (key === 'certUrl') {
          parseType = 'businessLicense'
        }
        parseQualification({ parseType, appId: ZFSPARAMS.SDAppid, fileName })
          .then(res => {
            const { status, result } = res
            if (status) {
              showTip('识别成功')
              resolve(result)
              // eslint-disable-next-line
              return
            }
            showTip(res.message || '网络异常，请稍后重试')
            resolve(false)
          })
          .catch(err => {
            showTip(err.message || '网络异常，请稍后重试')
            resolve(false)
          })
      })
    },
    upLoadFile(token, imgUrl) {
      // const that = this
      // eslint-disable-next-line
      return new Promise(async resolve => {
        uni.showLoading({
          title: '上传中'
        })
        let ext = ''
        const appid = ZFSPARAMS.SDAppid
        const idx = imgUrl.lastIndexOf('.')
        if (idx !== -1 && idx < imgUrl.length - 1) {
          ext = imgUrl.substring(idx + 1, imgUrl.length)
        }
        if (ext !== 'jpeg' && ext !== 'jpg' && ext !== 'png' && ext !== 'image') {
          showTip('只支持上传jpeg/jpg/png图片')
          resolve(false)
          return
        }
        const filename = UUID() + picRandomName(32)
        const upload_token = token
        const nonce = CryptoJS.SHA1(new Date().getTime()).toString()
        const timestamp = (new Date().getTime() / 1000).toFixed(0)
        const signature = CryptoJS.SHA1([nonce, timestamp, upload_token].sort().join(''))
          .toString()
          .toUpperCase()
        const params = {
          ext,
          filename,
          upload_token,
          timestamp,
          nonce,
          signature,
          group: 'private',
          // uploadfile: imgUrl,
          appid
        }
        // console.log('----uploadFile2:', params)
        const url = `${ZFSPARAMS.HostName}/UploadFile`
        const xToken = await getToken()
        const header = {
          'X-Token': xToken
        }
        // // #ifdef MP-ALIPAY
        // header['Content-Type'] = 'application/x-www-form-urlencoded'
        // // #endif
        // // #ifndef MP-ALIPAY
        // header['Content-Type'] = 'multipart/form-data'
        // // #endif
        uni.uploadFile({
          url,
          filePath: imgUrl,
          header,
          name: 'uploadfile',
          fileType: 'image',
          formData: {
            ...params
          },
          success(res) {
            // console.log('----uploadFile0:', res)
            const { status, result } = JSON.parse(res.data)
            if (status) {
              resolve(result)
              // eslint-disable-next-line
              return
            }
            resolve(false)
          },
          fail(err) {
            resolve(false)
          },
          complete() {
            uni.hideLoading()
          }
        })
      })
    }
  }
}
