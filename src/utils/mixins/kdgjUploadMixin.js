import CryptoJS from 'crypto-js'
import { getToken } from '@/utils/service.js'
import { ENV_CONFIG } from '@/config/system'
import { getPublicUploadTokenApi, getUploadTokenApi } from '@/api/upload/index'
import { showTip, UUID, picRandomName } from '@/utils/util.js'

export const kdgjUploadMixin = {
  data() {
    return {}
  },
  computed: {
    appId() {
      return ENV_CONFIG.ZFSPARAMS.kdgjAppid
    }
  },
  onLoad() {},
  methods: {
    getUploadToken() {
      return new Promise((resolve, reject) => {
        getUploadTokenApi({ appId: ENV_CONFIG.ZFSPARAMS.kdgjAppid })
          .then(res => {
            resolve(res)
          })
          .catch(() => {
            resolve(false)
          })
      })
    },
    getPublicUploadToken() {
      return new Promise((resolve, reject) => {
        getPublicUploadTokenApi({ appId: ENV_CONFIG.ZFSPARAMS.kdgjPublicAppid })
          .then(res => {
            resolve(res)
          })
          .catch(() => {
            resolve(false)
          })
      })
    },
    uploadPublicFile(token, imgUrl) {
      // const that = this
      // eslint-disable-next-line
      return new Promise(async resolve => {
        uni.showLoading({
          title: '上传中'
        })
        let ext = ''
        const appid = ENV_CONFIG.ZFSPARAMS.kdgjPublicAppid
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
          group: 'public',
          // uploadfile: imgUrl,
          appid
        }
        // console.log('----uploadFile2:', params)
        const url = `${ENV_CONFIG.ZFSPARAMS.HostName}/UploadFile`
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
    },
    uploadPrivateFile(token, imgUrl) {
      // const that = this
      // eslint-disable-next-line
      return new Promise(async resolve => {
        uni.showLoading({
          title: '上传中'
        })
        let ext = ''
        const appid = ENV_CONFIG.ZFSPARAMS.kdgjAppid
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
        console.log('----uploadFile2:', params)
        const url = `${ENV_CONFIG.ZFSPARAMS.HostName}/UploadFile`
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
            console.log('----uploadFile0:', res)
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
