<template>
  <view class="search-share-sheet">
    <view class="search-wrap">
      <view class="search-input-wrap">
        <view class="search">
          <image
            class="search-img"
            src="https://fscdn.zto.com/fs41/M02/8A/25/CgRReWQQQK6AS0KrAAAFsPKuo5s995.png"
            mode="aspectFit"
          />
        </view>
        <input
          v-model="search"
          class="search-input"
          maxlength="500"
          confirm-type="search"
          placeholder="请输入运单号"
          placeholder-style="color: #B3B3B3;"
          @confirm="confirmSearch"
          @input="inputSearch"
        />
        <view v-if="search" class="cancel-wrap" @tap="clearSearch">
          <image
            class="close-img"
            src="https://fscdn.zto.com/fs41/M0B/89/19/CgRRbWSbgd6ABgZDAAACtC9SMbY631.png"
            mode="aspectFit"
          />
        </view>
        <view class="flexCenter" @tap="onCodeScan">
          <image
            mode="widthFix"
            class="scanImage"
            src="https://fscdn.zto.com/fs21/M02/C6/24/CgRRhWOIFOuAVYJNAAAGwGbWk44107.png"
          ></image>
        </view>
      </view>
    </view>
    <view v-if="showTips" class="tips">
      <view class="tips-text">规则：支持共享面单中获取的运单号查询</view>
      <image
        src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:bd27a20c0e1149999bd2112b73c7e4da.png"
        class="close-tips-icon"
        @tap.stop.prevent="closeTips"
      />
    </view>
    <view class="search-list">
      <view v-if="!list || list.length === 0" class="empty-info">
        <image class="empty-image" src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/empty.png" />
        <view class="empty-text">未查询到订单，请核实输入正确的共享面单的运单号</view>
      </view>
      <view v-else>
        <view v-for="(item, index) in list" :key="index" class="items_card">
          <view class="share-info">
            <view class="share-sheet-info">
              <view class="share-sheet-info-wrap">
                <view class="platform-logo" :class="'expressCompanyLogo-' + item.expressNo"></view>
                <view class="share-sheet-detail">
                  <view class="share-sheet-name"
                    ><view>{{ item.billCode }}</view
                    ><view class="share-sheet-status">{{ item.recyleStatusDesc }}</view></view
                  >
                </view>
              </view>
            </view>
            <view class="share-sheet-text">
              <view class="share-sheet-text-left">电子面单：</view>
              <view class="share-sheet-account-info">
                <view class="platform-logo" :class="`platform-logo-` + item.eorderType"></view>
                <view class="share-sheet-account-info-text"
                  >{{ item.shopName ? item.shopName + '-' : '' }}{{ item.customerName ? item.customerName + '-' : ''
                  }}{{ item.expressName ? item.expressName + '-' : '' }}{{ item.siteName || item.siteCode || '' }}-{{
                    item.eAccountId
                  }}</view
                >
              </view>
            </view>
            <view class="share-sheet-text">取号时间：{{ item.takeBillTime }}</view>
            <view class="share-sheet-text"
              >取号人账户：{{ item.useRemark || item.useAccount }}（{{ item.mobile }}）</view
            >
          </view>
          <view class="btn-list">
            <view class="default-btn" @tap.stop.prevent="goLogitics(item)">查看物流</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
// #ifdef H5
import { ZLink } from '@zto/zmini-sdk'
// #endif
import { debounce, isNumber } from '@/utils/util'
import { filterEmoji, filterSpace } from '@/utils/regExps'
import { pageShareAccountUserDetailNewApi } from '@/api/shareSheet'

export default {
  name: 'searchShareSheet',
  data() {
    return {
      search: '',
      showTips: true,
      list: []
    }
  },
  onLoad(options) {},
  methods: {
    getEorderName(item) {
      let name = ''
      switch (item.eorderType) {
        case 0:
          name = '线下'
          break
        case 2:
          if (item.eAccountId.indexOf('CaiNiao') > -1) {
            name = '菜鸟'
          } else {
            name = '淘宝'
          }
          break
        case 3:
          name = '京东无界'
          break
        case 4:
          name = '协议快递员'
          break
        case 5:
          name = '拼多多'
          break
        case 6:
          name = '抖音'
          break
        case 7:
          name = '快手'
          break
        case 8:
          name = '微信小店'
          break
        case 9:
          name = '小红书'
          break
        default:
          name = ''
          break
      }
      return name
    },
    inputSearch: debounce(function() {
      if (!this.search) {
        this.list = []
        return
      }
      uni.showLoading({
        title: '查询中...',
        mask: true
      })
      pageShareAccountUserDetailNewApi({
        current: 1,
        pageSize: 100,
        billCode: this.search
      }).then(res => {
        uni.hideLoading()
        if (res.status) {
          this.list = res.list || []
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
          this.list = []
        }
      })
    }, 500),
    confirmSearch() {
      if (!this.search) {
        uni.showToast({
          title: '请输入运单号查询',
          icon: 'none',
          duration: 2000
        })
        return
      }
      uni.showLoading({
        title: '查询中...',
        mask: true
      })
      pageShareAccountUserDetailNewApi({
        current: 1,
        pageSize: 100,
        billCode: this.search
      }).then(res => {
        uni.hideLoading()
        if (res.status) {
          this.list = res.list || []
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
          this.list = []
        }
      })
    },
    goLogitics(item) {
      // #ifdef MP-WEIXIN
      uni.navigateTo({
        url: `/pagesPackage/orderWay/index?billCode=${item.billCode}&expressNo=${item.expressNo ||
          ''}&phone=${item.sendMobile || item.recMobile}`
      })
      // #endif
      // #ifdef H5
      console.log('H5 goLogitics ====>')
      ZLink.open({
        url: `https://zrn.zto.com/kdgj-search-bill/index.html?moduleName=billDetail&hideNav=false&navTitle=运单详情&billCode=${
          item.billCode
        }&expressNo=${item.expressNo || ''}&phone=${item.sendMobile || item.recMobile}`
      })
      // #endif
    },
    closeTips() {
      this.showTips = false
    },
    clearSearch() {
      this.search = ''
    },
    // 扫一扫
    onCodeScan() {
      this.$GScan
        .scanCode({ type: 2 })
        .then(res => {
          console.log('res: ', res)
          if (res.errMsg !== 'scanCode:ok') {
            return
          }

          const url = res.path || res.result
          if (url && isNumber(url)) {
            // 扫描运单条形码
            this.$nextTick(() => {
              // 表情空格过滤
              this.search = filterEmoji(filterSpace(url))
              this.confirmSearch()
            })
          } else {
            uni.showModal({
              title: '提示',
              content: `无法识别扫描内容`,
              showCancel: false,
              confirmText: '我知道了',
              confirmColor: '#006aff',
              success(res) {}
            })
          }
        })
        .catch(err => {
          console.log('err: ', err)
        })
    }
  }
}
</script>
<style scoped lang="scss">
.empty-info {
  padding-top: 100rpx;
  text-align: center;
  .empty-image {
    width: 220rpx;
    height: 220rpx;
    padding: 24rpx 0;
  }
  .empty-text {
    font-size: 24rpx;
    padding-bottom: 40rpx;
    color: #1f2835;
  }
}
.search-list {
  padding: 20rpx;
  .items_card {
    margin-bottom: 20rpx;
    background-color: #ffffff;
    border-radius: 20rpx;
    .btn-list {
      padding: 20rpx 28rpx;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      .default-btn {
        padding: 12rpx 28rpx;
        margin-left: 24rpx;
        border-radius: 44rpx;
        border: 1rpx solid #e0e1e3;
        font-size: 24rpx;
        color: #1f2835;
      }
    }
    .share-info {
      padding-bottom: 12rpx;
      border-bottom: 1rpx solid #ebeced;
      .share-sheet-text {
        padding: 0 28rpx 12rpx 28rpx;
        font-size: 24rpx;
        color: #5c626c;
        display: flex;
        align-items: center;
        .share-sheet-text-left {
          width: 130rpx;
        }
        .share-sheet-account-info {
          display: flex;
          align-items: center;
          flex: 1;
          .share-sheet-account-info-text {
            word-break: break-all;
            padding-left: 8rpx;
            flex: 1;
          }
        }
        .platform-logo {
          width: 40rpx;
          height: 40rpx;
          background-size: 36rpx 36rpx;
        }
      }
      .share-sheet-info {
        padding: 34rpx 28rpx 24rpx 28rpx;
        .share-sheet-status {
          border-radius: 8rpx;
          border: 1rpx solid #e0e1e3;
          padding: 2rpx 8rpx;
          font-size: 22rpx;
          font-weight: 600;
          color: #999da3;
        }
        .share-sheet-info-wrap {
          display: flex;
          align-items: center;
          .platform-logo {
            width: 36rpx;
            height: 36rpx;
          }
          .share-sheet-detail {
            padding-left: 10rpx;
            width: 100%;
            .share-sheet-name {
              font-size: 28rpx;
              font-weight: 600;
              color: #1f2835;
              display: flex;
              justify-content: space-between;
            }
            .share-sheet-account {
              font-size: 24rpx;
              padding-top: 4px;
              color: #999da3;
            }
          }
        }
      }
    }
  }
}
.tips {
  padding: 24rpx 28rpx;
  background: #e6f0ff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .tips-text {
    font-size: 26rpx;
    color: #006aff;
  }
  .close-tips-icon {
    width: 32rpx;
    height: 32rpx;
  }
}
.search-wrap {
  width: 750rpx;
  height: 90rpx;
  box-sizing: border-box;
  padding: 11rpx 20rpx;
  display: flex;
  background-color: #ffffff;
  .search-input-wrap {
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
    height: 68rpx;
    border-radius: 33rpx;
    background: #f3f3f3;
    overflow: hidden;
    padding: 0 28rpx;
    .search {
      width: 32rpx;
      height: 32rpx;
      // #ifdef MP-WEIXIN
      margin-bottom: 7rpx;
      // #endif

      .search-img {
        width: 100%;
        height: 100%;
      }
    }

    .search-input {
      flex: 1;
      height: 68rpx;
      line-height: 68rpx;
      margin-left: 20rpx;
      box-sizing: border-box;
      font-size: 28rpx;
      color: #333;
      background: transparent;
      margin-right: 30rpx;
    }

    .cancel-wrap {
      position: relative;
      width: 48rpx;
      height: 68rpx;

      .close-img {
        position: absolute;
        width: 32rpx;
        height: 32rpx;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
      }
    }

    .flexCenter {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .scanImage {
      width: 32rpx;
      height: 32rpx;
    }
  }
  .shaixuan-img {
    width: 36rpx;
    height: 36rpx;
  }
  .scan-wrap,
  .focus-btn {
    width: 80rpx;
    height: 68rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28rpx;
    color: #333;
    margin-left: 10rpx;
  }
}
</style>
