import dayjs from 'dayjs'
import { exportStraightChainReconciliationApi, pollingExportApi } from '@/api/shareSheet'

const exportExcal = {
  data() {
    return {
      timeOutHandler: null,
      oneceTimeHandler: null,
      title: '',
      startDate: '',
      endDate: ''
    }
  },
  methods: {
    checkBillStatus(fileKey) {
      const that = this
      this.timeOutHandler = setTimeout(() => {
        const params = {
          fileKey
        }
        pollingExportApi(params)
          .then(res => {
            if (res.status) {
              if (res.result) {
                console.log('pollingExportStatus=====', res.result)
                console.log('pollingExportStatus=====', decodeURIComponent(res.result))
                const url = decodeURIComponent(res.result).split('?')[1]
                const query = url.split('&')[0]
                const data = query.split('data=')[1]
                const remoteFileId = JSON.parse(data).remoteFileId
                const file = remoteFileId.split(',')
                let fileEx = ''
                if (file && file.length > 1) {
                  fileEx = file[1].split('.').pop()
                } else {
                  fileEx = file[0].split('.').pop()
                }
                const sDate = this.startDate ? dayjs(this.startDate).format('YYYY.MM.DD') : ''
                const eDate = this.endDate ? dayjs(this.endDate).format('MM.DD') : ''
                const fileName = `${this.title}-${sDate}+${eDate}.${fileEx}`
                uni.hideLoading()
                this.$GDownload
                  .downloadFile({
                    // #ifdef MP-WEIXIN
                    filePath: `${uni.env.USER_DATA_PATH}/${fileName}`,
                    // #endif
                    url: res.result, // 下载url
                    fileName
                  })
                  .then(downloadRes => {
                    console.log('downloadFile downloadRes', downloadRes)
                    // 下载完成后转发
                    uni.showModal({
                      title: '',
                      content: '账单已导出为Excel，可直接分享给对账人',
                      confirmText: '分享',
                      showCancel: true,
                      confirmColor: '#0659EE',
                      success(res) {
                        if (res.confirm) {
                          that.$GShare
                            .shareFile({
                              filePath: downloadRes.filePath || downloadRes.tempFilePath,
                              fileName
                            })
                            .then(res => {
                              console.log('res ===>', res)
                            })
                            .catch(err => {
                              console.log('err ===>', err)
                            })
                        } else if (res.cancel) {
                          console.log('cancel ===>', res)
                        }
                      }
                    })
                  })
                  .catch(err => {
                    console.error(err)
                  })
                this.timeOutHandler = ''
              } else {
                this.checkBillStatus(fileKey)
              }
            } else {
              uni.hideLoading({ noConflict: true })
              clearInterval(this.oneceTimeHandler)
              uni.showToast({
                title: res.message,
                icon: 'none',
                duration: 2000
              })
            }
          })
          .catch(err => {
            uni.hideLoading({ noConflict: true })
            clearInterval(this.oneceTimeHandler)
            uni.showToast({
              title: err.message,
              icon: 'none',
              duration: 2000
            })
          })
      }, 1000)
    },
    async downLoad(params) {
      this.title = params?.title
      this.startDate = params.orderStartDate
      this.endDate = params.orderEndDate
      const exportParams = {
        billCodeList: [],
        orderStartDate: params.orderStartDate,
        orderEndDate: params.orderEndDate,
        settlementEndDate: '',
        settlementStartDate: '',
        settlementStatus: params.settlementStatus
      }
      const res = await exportStraightChainReconciliationApi(exportParams)

      if (res.status) {
        uni.showLoading({
          title: '下载中',
          mask: true
        })
        this.checkBillStatus(res.result)
      } else {
        uni.showToast({
          title: res.message,
          icon: 'none',
          duration: 2000
        }) // return
      }

      this.oneceTimeHandler = setTimeout(() => {
        uni.hideLoading()

        if (this.timeOutHandler !== '' && typeof this.timeOutHandler === 'number') {
          clearInterval(this.timeOutHandler)
          uni.showToast({
            title: '下载超时，请重试',
            icon: 'none',
            mask: true
          })
        }
      }, 30000)
    }
  }
}

export default exportExcal
