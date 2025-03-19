<template>
  <send-popup
    ref="selectSheet"
    class="select-sheet-pop"
    :title="isCourier ? '选择业务员' : '选择电子面单'"
    :showClose="true"
    :isMh="true"
    :zIndex="1120"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <scroll-view scroll-y="true" class="scroll-class" @scrolltoupper="refreshList" @scrolltolower="loadMore">
          <view class="courier-list">
            <radio-group>
              <view v-for="(item, index) in efaceList" :key="index">
                <view
                  class="courier-column"
                  :class="isNormalSheet(item) ? '' : 'isForbidden'"
                  @tap="radioChange(index, item)"
                >
                  <view class="courier-column-left">
                    <image
                      v-if="item.platformType === 2 && (!item.shopId || item.shopId.indexOf('CaiNiaoLink') <= -1)"
                      class="courier-iamge"
                      src="https://fscdn.zto.com/fs41/M04/41/96/CgRReWYKJaiANzRmAAAcz2T-l9A018.png"
                    ></image>
                    <image
                      v-if="item.platformType === 2 && item.shopId && item.shopId.indexOf('CaiNiaoLink') > -1"
                      class="courier-iamge"
                      src="https://fscdn.zto.com/fs41/M0A/D3/34/CgRRbWYKJbuAaR5lAAATTywLJoU372.png"
                    ></image>
                    <image
                      v-else-if="item.platformType === 4"
                      class="courier-iamge"
                      src="https://fscdn.zto.com/fs8/M02/91/FC/CgRUnWYKJemAYgHYAAASdIp-Do8205.png"
                    ></image>
                    <image
                      v-else-if="item.platformType === 5"
                      class="courier-iamge"
                      src="https://fscdn.zto.com/fs41/M00/D3/31/CgRRbWYKJa-ABrcbAAAt3lOnHjg518.png"
                    ></image>
                    <image
                      v-else-if="item.platformType === 1"
                      class="courier-iamge"
                      src="https://fscdn.zto.com/fs41/M0A/41/7F/CgRReWYKJUqABTDAAAAQFtlAo3k341.png"
                    ></image>
                    <image
                      v-else-if="item.platformType === 6"
                      class="courier-iamge"
                      src="https://fscdn.zto.com/fs41/M06/FA/8E/CgRRbWZqlfOAdOuLAAAbw7G8i6o005.png"
                    ></image>
                    <view class="courier-info">
                      <view class="courier-name">
                        <text class="eface-name"
                          >{{ item.expressName }}<text v-if="item.siteName">-{{ item.siteName }}</text></text
                        >
                        <!--                        <text class="eface-name" v-if="item.type === 'xie'"-->
                        <!--                          >{{ item.staffName }}<text v-if="item.staffSitename">-{{ item.staffSitename }}</text></text-->
                        <!--                        >-->
                        <image
                          v-if="item.shareFrom === 2 || item.shareFrom === 1"
                          class="share-image"
                          src="https://fscdn.zto.com/fs8/M01/91/F8/CgRUnWYKJcGACFhkAAAEVXYC0Zw866.png"
                        ></image>
                      </view>
                      <view v-if="item.platformType === 1" class="courier-id">{{ item.electronicAccount }}</view>
                      <view v-else-if="item.platformType === 4" class="courier-id"
                        >{{ item.electronicAccount }} - {{ item.staffName }}</view
                      >
                      <view
                        v-else-if="item.platformType === 2 || item.platformType === 5 || item.platformType === 6"
                        class="courier-id"
                        >{{ item.shopName || item.electronicAccount }}</view
                      >
                      <view class="money-and-tips">
                        <view v-if="item.shareFrom === 2" class="eface-money">无限额</view>
                        <view
                          v-else-if="
                            item.shareFrom !== 2 &&
                              (item.platformType === 1 ||
                                item.platformType === 2 ||
                                item.platformType === 5 ||
                                item.platformType === 6)
                          "
                          class="eface-money"
                          >{{ getSheetAmount(item) }}</view
                        >
                        <!--                      <view class="eface-money" v-else-if="item.shareFrom !== 2 && item.platformType === 1"-->
                        <!--                        >余额：-->
                        <!--                        {{-->
                        <!--                          item.electronicCount === null || item.electronicCount === undefined-->
                        <!--                            ? '-'-->
                        <!--                            : item.electronicCount-->
                        <!--                        }}-->
                        <!--                      </view>-->
                        <view v-else-if="item.shareFrom !== 2 && item.platformType === 4" class="eface-money"
                          >每日额度：
                          {{
                            item.dayLimitCount === -1
                              ? '无限额'
                              : (item.dayLimitCount || 0) + ' (剩余 : ' + (item.dayAvailableCount || 0) + ')'
                          }}
                        </view>
                        <zto-tooltip
                          v-if="item.shareFrom === 1 || item.shareFrom === 2"
                          ref="tooltip3"
                          class="account-count-wen-pop"
                          :content="item.contentRight"
                          :placement="index === 0 || index === 1 ? 'bottom' : 'top'"
                          :visible.sync="item.isShangRight"
                        >
                          <image
                            class="account-count-img"
                            src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
                            mode="aspectFit"
                            @tap.stop="shareTips(item)"
                          ></image>
                        </zto-tooltip>
                      </view>
                    </view>
                  </view>
                  <view class="courier-column-right">
                    <p v-if="!isNormalSheet(item)" class="forbidden-text">
                      {{ getMarkStatusText(item) }}
                    </p>
                    <view v-else-if="showCharge(item)" class="chargeBtn" @tap.native.stop.prevent="onCharge(item)"
                      ><text>面单充值</text></view
                    >
                    <radio
                      v-else
                      style="transform:scale(0.8)"
                      color="#0659EE"
                      :value="index"
                      :checked="index === selectEface"
                    />
                  </view>
                </view>
              </view>
            </radio-group>
          </view>
        </scroll-view>
      </view>
    </template>
  </send-popup>
</template>
<script>
// import { checkPrintOrderMini, getUserElectrialInfoMini } from '@/utils/service'
import { getShareElectronicAccountAmountApi } from '@/api/sheetListManage'
import { queryEleNoForPrintApi } from '@/api/print/print'
import { showTip, helpUrl } from '@/utils/util'

export default {
  props: {
    platformId: {
      type: String,
      default: 'LocalStoreApp'
    },
    pro: {
      type: String,
      default: ''
    },
    isCourier: {
      type: Boolean,
      default: false
    },
    printData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      selectEface: '',
      efaceList: [],
      pageSize: 10,
      current: 1,
      total: 0
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    onCharge(item) {
      this.$emit('closeAll')
      uni.navigateTo({
        url: `/pages/buySheet/buySheet?keyword=${item.electronicAccount}`
      })
    },
    isNormalSheet(item) {
      if (
        item.markStatus === 3 ||
        item.markStatus === 4 ||
        item.markStatus === 5 ||
        item.markStatus === 6 ||
        item.markStatus === 2
      ) {
        return false
      }
      return true
    },
    getMarkStatusText(item) {
      let text = ''
      if (!this.isNormalSheet(item)) {
        switch (item.markStatus) {
          case 2:
            text = '禁用'
            break
          case 3:
            text = '终止合作'
            break
          case 4:
            text = '未授权'
            break
          case 5:
            text = '授权过期'
            break
          case 6:
            text = '停止共享'
            break
          default:
            text = ''
            break
        }
      }
      return text
    },
    getSheetAmount(item) {
      const segmentInfo = item.segmentInfos?.find(i => i.sheetType === 'NORMAL')
      return `余额：${segmentInfo && segmentInfo.sheetAmount ? segmentInfo.sheetAmount : '-'}`
    },
    // 余额不足显示曲充值
    showCharge(item) {
      if (
        item &&
        item.expressNo === 'ZTO' &&
        item.platformType !== 0 &&
        item.platformType !== 4 &&
        item.markStatus === 1 &&
        (!item.shareFrom || item.shareFrom === 3)
      ) {
        const segmentInfo = item.segmentInfos?.find(i => i.sheetType === 'NORMAL')
        const num = `${segmentInfo && segmentInfo.sheetAmount ? segmentInfo.sheetAmount : '-'}`
        if (num !== '-') {
          return Number(num) <= 0
        }
      }
      return false
    },
    blurTooltip() {
      this.efaceList.forEach(element => {
        this.$set(element, 'isShangRight', false)
      })
    },
    shareTips(item) {
      // const that = this
      if (item.isShangRight) {
        item.isShangRight = false
        return
      }
      this.blurTooltip()
      if (item.shareFrom !== 1 && item.shareFrom !== 2) {
        return
      }
      uni.showLoading()
      const params = {
        electronicAccount: item.electronicAccount,
        expressNo: item.expressNo,
        siteCode: item.siteCode,
        eorderType: item.platformType,
        vendorCode: item.vendorCode,
        shopId: item.shopId
      }
      getShareElectronicAccountAmountApi(params)
        .then(res => {
          uni.hideLoading()
          if (res.status && res.result) {
            item.contentRight = res.result.tip || ''
            item.isShangRight = !!item.contentRight
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          uni.hideLoading()
          uni.showToast({
            title: err.message,
            icon: 'none',
            mask: true
          })
        })
    },
    open() {
      console.log('this.printData=======', this.printData)
      this.$nextTick(() => {
        this.getEfaceList()
        this.$refs.selectSheet.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    },
    async radioChange(index, item) {
      const isShowToast = await this.showCharge(item)
      if (isShowToast) {
        uni.showToast({
          title: '面单余额不足，请充值或更换面单',
          icon: 'none'
        })
        return
      }
      if (item.markStatus === 2) {
        showTip('该面单已被网点禁用，请联系网点开启')
        return false
      }
      if (item.markStatus === 3) {
        showTip('该协议面单已被终止合作，可联系快递员再次开启')
        return false
      }
      if (item.markStatus === 4) {
        showTip('该面单未授权，请授权后使用')
        return false
      }
      if (item.markStatus === 5) {
        showTip('该面单授权已过期，请授权后使用')
        return false
      }
      if (item.markStatus === 6) {
        showTip('该面单已被停止共享，可联系共享人开启')
        return false
      }
      this.selectEface = index
      const selectEface = this.efaceList[this.selectEface]
      this.$emit('change', selectEface)
      this.close()
      // this.privateList = [
      //   {
      //     label: '寄件人电话加密',
      //     value: 1,
      //     checked: false
      //   },
      //   {
      //     label: '收件人电话加密',
      //     value: 2,
      //     checked: false
      //   },
      //   {
      //     label: '寄件人姓名加密',
      //     value: 3,
      //     checked: false
      //   },
      //   {
      //     label: '收件人姓名加密',
      //     value: 4,
      //     checked: false
      //   }
      // ]
    },
    // 下拉刷新
    refreshList() {
      this.current = 1
      this.getEfaceList()
    },
    loadMore() {
      if (this.efaceList.length >= this.total) return
      this.current++
      this.getEfaceList()
    },
    /**
     * 查询协议列表
     */
    async getEfaceList() {
      uni.showLoading()
      const res = await queryEleNoForPrintApi({
        pageSize: this.pageSize,
        current: this.current,
        platformType: this.isCourier ? 4 : null,
        excludeShare: this.isCourier,
        platformId: this.platformId
      })
      uni.hideLoading()
      if (res.status) {
        this.total = res.total
        if (this.current === 1) {
          this.efaceList = res.list || []
        } else {
          this.efaceList = this.efaceList.concat(res.list || [])
        }
        this.efaceList.forEach(item => {
          this.$set(item, 'electronicAccountType', item.platformType)
          this.$set(item, 'electronicAccountId', item.electronicAccount)
          this.$set(item, 'sheetType', 'NORMAL')
        })
        console.log('this.efaceList=====', this.efaceList)
        if ((!this.efaceList || this.efaceList.length === 0) && this.current === 1) {
          this.close()
          if (!this.isCourier) {
            uni.showModal({
              title: '提示',
              content: '您还没有可以使用的中通快递电子面单账号，请先设置电子面单账号',
              confirmText: '新增网点',
              cancelText: '添快递员',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                if (res.confirm) {
                  uni.navigateTo({
                    url: `/pagesPackage/center/page/eFaceAccount/eFaceAccount`
                  })
                } else if (res.cancel) {
                  uni.navigateTo({
                    url: `/pagesPackage/staffList/staffList`
                  })
                }
              }
            })
          } else {
            uni.showModal({
              title: '提示',
              content: '你还没有与快递员建立协议关系，无法进行【提交给快递员】设置。如何与快递员建立协议关系？',
              confirmText: '操作指南',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                if (res.confirm) {
                  uni.navigateTo({
                    url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
                  })
                }
              }
            })
          }
          return false
        }
        if (this.current * this.pageSize < this.total && this.efaceList.length <= 5) {
          this.current++
          await this.getEfaceList()
        }
      } else {
        if (this.current !== 1) {
          this.current--
        }
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
      }
    }
  }
}
</script>
<style scoped lang="scss">
.account-count-wen {
  margin-left: 10rpx;
  ::v-deep .zb-tooltip {
    .zb_tooltip__popper {
      width: auto !important;
      font-size: 12px !important;
      width: 170px !important;
      white-space: normal !important;
    }
  }
}
.account-count-img {
  width: 28rpx;
  height: 28rpx;
  margin-left: 8rpx;
  margin-bottom: -2px;
}
.tips {
  background-color: rgba(250, 173, 20, 0.1);
  padding: 14rpx 20rpx;
  color: #faad14;
  font-size: 24rpx;
}
.scroll-class {
  height: 50vh;
}

.courier-list {
  .courier-column {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx 30rpx;
    background-color: #ffffff;
    border-bottom: 1rpx solid #ebeced;
    &.isForbidden {
      background-color: #fafafa;
      .courier-name {
        color: #1f2835;
      }
    }
    .courier-column-right {
      .forbidden-text {
        color: #c2c4c8;
        font-size: 28rpx;
      }
    }
    .courier-column-left {
      display: flex;
      align-items: flex-start;
      .courier-iamge {
        width: 64rpx;
        height: 64rpx;
      }
      .courier-info {
        padding-left: 20rpx;
        .courier-name {
          display: flex;
          align-items: center;
          font-size: 28rpx;
          font-weight: 500;
          color: #333333;
          .share-image {
            margin-left: 14rpx;
            width: 30rpx;
            height: 30rpx;
          }
        }
        .courier-id {
          font-size: 26rpx;
          padding-top: 14rpx;
          font-weight: 400;
          color: #999da3;
        }
        .money-and-tips {
          display: flex;
          align-items: center;
          padding-top: 14rpx;
        }
        .eface-money {
          font-size: 26rpx;
          font-weight: 400;
          color: #999da3;
        }
      }
    }
  }
  .chargeBtn {
    width: 150rpx;
    height: 90rpx;
    padding-top: 15rpx;
    text {
      display: inline-block;
      width: 100%;
      max-width: 150rpx;
      height: 60rpx;
      line-height: 60rpx;
      border-radius: 30rpx;
      text-align: center;
      background: #0659ee;
      font-size: 24rpx;
      color: #ffffff;
    }
  }
}
</style>
