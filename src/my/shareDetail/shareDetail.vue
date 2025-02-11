<template>
  <view class="share-detail-wrap">
    <view class="share-detail-tips"
      >当前页面支持2025-02-13之后的“已回收”数量汇总，但导出共享明细则可查看全部使用记录（包括已回收数据）</view
    >
    <view class="share-detail-sheet-info">
      <view class="share-sheet-info-left">
        <view class="platform-logo" :class="`platform-logo-` + account.eleSheetType"></view>
      </view>
      <view class="share-sheet-info-right">
        <view class="share-sheet-Info"
          >{{ account.shopName ? account.shopName + '-' : '' }}{{ account.expressName ? account.expressName + '-' : ''
          }}{{ account.siteName || account.siteCode }}-{{ account.electricCode || account.vendorCode }}</view
        >
        <view class="share-sheet-account"
          >对方账号：{{ account.useRemark || account.shareUserName }} {{ account.mobile }}</view
        >
      </view>
    </view>
    <view class="search-wrap">
      <view class="search-header">
        <view class="search-header-title">明细</view>
        <view class="search-area-wrap">
          <view class="search-time-wrap" @tap="showSelectTime">
            <view class="search-time">{{ range[0] }} 至 {{ range[1] }}</view>
            <view class="search-icon-down">
              <image
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:a9fd3e0e4a94407a8de65e85c9e68fdb.png"
                class="search-icon-down-icon"
              />
            </view>
          </view>
          <view class="search-total-info">累计共获取单号 {{ sumCount }} 次</view>
        </view>
      </view>
      <view class="search-table-wrap">
        <view class="search-table-header">
          <view class="search-table-header-col col-200">时间</view>
          <view class="search-table-header-col flex">获取单号次数</view>
        </view>
        <view
          v-for="(item, index) in list"
          :key="index"
          class="search-table-list"
          :class="index % 2 === 0 ? 'dan' : ''"
        >
          <view class="search-table-list-col col-200">{{ item.takeBillDate }}</view>
          <view class="search-table-list-col flex"
            >{{ item.takeBillCodeCount + item.recycleBillCodeCount }}（已使用{{ item.takeBillCodeCount }}，已回收{{
              item.recycleBillCodeCount
            }})</view
          >
        </view>
        <!--        <view class="search-table-list">-->
        <!--          <view class="search-table-list-col col-200">2024-11-20</view>-->
        <!--          <view class="search-table-list-col flex">20（已使用10，已回收10)</view>-->
        <!--        </view>-->
      </view>
    </view>
    <view class="footer">
      <view class="bottom-list">
        <view class="bottom-primary-btn" @tap.stop.prevent="downLoad">
          导出面单共享明细
        </view>
      </view>
    </view>
    <set-time-pop
      v-if="setTimeVisible"
      @reset="resetTime"
      @refreshFilterTime="refreshFilterTime"
      @switchTypeByUser="switchTypeByUser"
      @close="closeTimePop"
    />
  </view>
</template>
<script>
import dayjs from 'dayjs'
import SetTimePop from './set-time-pop.vue'
import {
  shareAccountUserStatisticApi,
  pageShareAccountUserDetailNewExportApi,
  pollingExportApi
} from '@/api/shareSheet'

export default {
  name: 'shareDetail',
  components: { SetTimePop },
  data() {
    return {
      timeOutHandler: '',
      list: [],
      account: {},
      options: {},
      setTimeVisible: false,
      range: [
        dayjs(new Date())
          .add(-6, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ]
    }
  },
  onLoad(options) {
    this.options = options
    console.log(' this.options', this.options)
    this.account = JSON.parse(options.sheet)
    console.log(' this.account', this.account)
    this.handleSearch()
  },
  computed: {
    sumCount() {
      return this.list.reduce((pre, cur) => {
        const count = +cur.takeBillCodeCount
        if (Number.isNaN(count)) {
          return pre
        }
        return pre + count
      }, 0)
    }
  },
  methods: {
    showSelectTime() {
      this.setTimeVisible = true
    },
    // 自定义-重置
    resetTime() {
      this.dateType = 'last_week'
      this.range = [
        dayjs(new Date())
          .add(-6, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ]
      this.setTimeVisible = false
      this.handleSearch()
    },
    refreshFilterTime(val) {
      console.log('refreshFilterTime====', val)
      this.range = val.e
      this.setTimeVisible = false
      this.handleSearch()
    },
    closeTimePop() {
      this.setTimeVisible = false
    },
    switchTypeByUser(val) {
      console.log('switchTypeByUser==', val)
      this.range = val.date
      this.setTimeVisible = false
      this.handleSearch()
    },
    handleSearch() {
      shareAccountUserStatisticApi({
        startTime: `${this.range[0]} 00:00:00`,
        endTime: `${this.range[1]} 23:59:59`,
        useUserId: this.account.shareUserId,
        electronicAccount: this.account.electricCode,
        siteCode: this.account.siteCode,
        vendorCode: this.account.vendorCode,
        expressNo: this.account.expressNo,
        shopId: this.account.shopId
      }).then(res => {
        if (res.status) {
          this.list = res.result || []
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    async downLoad() {
      const params = {
        startTime: `${this.range[0]} 00:00:00`,
        endTime: `${this.range[1]} 23:59:59`,
        shareAccount: this.account.shareUserName,
        electronicAccount: this.account.electricCode,
        siteCode: this.account.siteCode,
        vendorCode: this.account.vendorCode,
        expressNo: this.account.expressNo,
        shopId: this.account.shopId
      }
      const res = await pageShareAccountUserDetailNewExportApi(params)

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
    },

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
                const fileName = `共享面单明细-${new Date().getTime()}.${fileEx}`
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
    }
  }
}
</script>
<style scoped lang="scss">
.share-detail-wrap {
  .search-wrap {
    margin-top: 30rpx;
    background-color: #ffffff;
    padding-bottom: 200rpx;
    .search-table-wrap {
      .col-200 {
        width: 200rpx;
        flex-shrink: 0;
      }
      .flex {
        flex: 1;
      }
      .search-table-list {
        display: flex;
        align-items: center;
        &.dan {
          background-color: #f5faff;
        }
        .search-table-list-col {
          padding: 38rpx;
          font-size: 28rpx;
          color: rgba(0, 0, 0, 0.64);
        }
      }
      .search-table-header {
        display: flex;
        align-items: center;
        .search-table-header-col {
          padding: 38rpx;
          font-size: 28rpx;
          color: rgba(0, 0, 0, 0.4);
        }
      }
    }
    .search-header {
      padding: 32rpx;
      border-bottom: 1rpx solid #ebeced;
      .search-header-title {
        font-size: 28rpx;
        font-weight: 600;
        color: #1f2835;
      }
      .search-area-wrap {
        padding-top: 16rpx;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .search-total-info {
          font-size: 24rpx;
          color: #232b3a;
        }
        .search-time-wrap {
          display: flex;
          align-items: center;
          padding: 10rpx 28rpx;
          border-radius: 350rpx;
          background: #f2f3f5;
          .search-time {
            font-size: 28rpx;
            color: #1f2835;
          }
          .search-icon-down {
            display: flex;
            align-items: center;
            padding-left: 8rpx;
            .search-icon-down-icon {
              width: 18rpx;
              height: 18rpx;
            }
          }
        }
      }
    }
  }
  .share-detail-tips {
    padding: 16rpx 28rpx;
    background: #e6f0ff;
    font-size: 26rpx;
    color: #006aff;
  }
  .share-detail-sheet-info {
    padding: 32rpx;
    background-color: #ffffff;
    border-radius: 0 0 20rpx 20rpx;
    display: flex;
    align-items: center;
    .share-sheet-info-left {
      .platform-logo {
        width: 40rpx;
        height: 40rpx;
        background-size: 36rpx 36rpx;
      }
    }
    .share-sheet-info-right {
      padding-left: 12rpx;
      .share-sheet-Info {
        font-size: 28rpx;
        font-weight: 600;
        color: #1f2835;
      }
      .share-sheet-account {
        font-size: 24rpx;
        padding-top: 16rpx;
        color: #5c626c;
      }
    }
  }
}
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  padding-bottom: env(safe-area-inset-bottom);
  background-color: #ffffff;
  .bottom-list {
    display: flex;
    align-items: center;
    justify-content: space-evenly;

    padding: 20rpx 32rpx;
    .bottom-primary-btn {
      text-align: center;
      border-radius: 44rpx;
      background-color: #006aff;
      padding: 20rpx 0;
      width: 100%;
      font-size: 32rpx;
      color: #ffffff;
    }
  }
}
</style>
