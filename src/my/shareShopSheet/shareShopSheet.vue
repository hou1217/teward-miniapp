<template>
  <view class="share-shop-list-wrap">
    <view class="share-wrap">
      <view class="share-shop">
        <view class="share-header">选择店铺</view>
        <view class="share-shop-info" @tap.stop.prevent="focusInput">
          <view v-if="!selectShop || !selectShop.shopId" class="share-shop-info-left">
            <view class="share-shop-placeholder">请输入要共享的店铺</view>
          </view>
          <view v-else class="share-shop-info-left">
            <image
              class="share-platform-icon"
              :src="
                `https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/platform-logo/${selectShop.paltformId}-icon.png`
              "
            ></image>
            <!--            <image-->
            <!--              class="share-platform-icon"-->
            <!--              :src="selectShop.shopLogo || 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/shop.png'"-->
            <!--            ></image>-->
            <view class="share-shop-name">{{ selectShop.shopName }}</view>
          </view>
          <view class="share-shop-info-right">
            <image
              class="right-icon"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/right-icon-gray.png"
            ></image>
          </view>
        </view>
      </view>
      <view v-if="selectShop && selectShop.shopId" class="share-shop">
        <view class="share-header">选择该店铺下的电子面单</view>
        <view v-if="!sheetList || sheetList.length === 0" class="empty-info">
          <image class="empty-image" src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/empty.png" />
          <view class="empty-text">暂无电子面单</view>
        </view>
        <view v-else class="share-shop-sheet-list">
          <view
            v-for="(item, index) in sheetList"
            :key="index"
            class="share-shop-sheet-col"
            @tap.stop.prevent="showErrorTips(item)"
          >
            <view class="share-shop-sheet-col-left" :class="item.status === '0' ? 'disabled' : ''">
              <view class="sheet-name">
                <view class="sheet-name-text">
                  <view class="platform-logo" :class="`platform-logo-` + item.eorderType"></view>
                  <view class="sheet-name-text-info"
                    >{{ item.expressName ? item.expressName + '-' : '' }}{{ item.customerName || item.shopName }}-{{
                      item.siteName || item.siteCode
                    }}-{{ item.electronicAccount || item.vendorCode }}</view
                  >
                </view>
                <view v-if="!['ZTO', 'YTO', 'YD', 'YT', 'STO', 'ST', 'JT'].includes(item.expressNo)" class="tag"
                  >不支持共享</view
                >
                <view v-else-if="item.status === '0'" class="tag">禁用</view></view
              >
              <view v-if="item.shipAddress && item.shipAddress.length > 0" class="sheet-number"
                >发货地址：{{ item.shipAddress[0] }}</view
              >
              <view class="sheet-number"
                >面单余额：{{
                  item.sheetAmount === undefined || item.sheetAmount === null ? '-' : item.sheetAmount
                }}</view
              >
            </view>
            <view
              v-if="item.status !== '0' && ['ZTO', 'YTO', 'YD', 'YT', 'STO', 'ST', 'JT'].includes(item.expressNo)"
              class="share-shop-sheet-col-right"
            >
              <radio
                color="#0659EE"
                style="transform:scale(0.7)"
                :checked="item.checked"
                @tap.stop.prevent="changeSelectSheet(item)"
              />
            </view>
          </view>
          <view
            v-if="sheetTotal > 10 && sheetList.length < sheetTotal"
            class="more-btn"
            @tap.stop.prevent="loadMoreSheet"
          >
            <view class="more-text">更多面单</view>
            <image
              class="more-icon"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/arrow-down.png"
            ></image>
          </view>
        </view>
      </view>
    </view>
    <view class="share-wrap">
      <view class="share-shop">
        <view class="share-header">对方店铺</view>
        <view class="share-shop-info" @tap.stop.prevent="focusOtherInput">
          <view v-if="!selectOtherShop || !selectOtherShop.id" class="share-shop-info-left">
            <view class="share-shop-placeholder">请输入要共享的店铺</view>
          </view>
          <view v-else class="share-shop-info-left">
            <image
              class="share-platform-icon"
              :src="
                `https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/platform-logo/${selectOtherShop.platformId}-icon.png`
              "
            ></image>
            <!--            <image class="share-platform-icon" :src="selectOtherShop.platformShopLogo"></image>-->
            <view class="share-shop-name">{{ selectOtherShop.platformShopName }}</view>
          </view>
          <view class="share-shop-info-right">
            <image
              class="right-icon"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/right-icon-gray.png"
            ></image>
          </view>
        </view>
      </view>
      <view v-if="selectOtherShop && selectOtherShop.id" class="share-shop">
        <view class="share-header">选择要共享给的管家账号</view>

        <view class="share-shop-sheet-list">
          <view v-for="(item, index) in otherSheetList" :key="index">
            <view v-if="index < 10 || (!otherShow && index >= 10)" class="share-shop-sheet-col">
              <view class="share-shop-sheet-col-left">
                <view class="sheet-name">
                  <view class="sheet-name-text">{{ item.userName }}-{{ item.maskedMobile }}</view></view
                >
              </view>
              <view class="share-shop-sheet-col-right">
                <radio
                  color="#0659EE"
                  style="transform:scale(0.7)"
                  :checked="item.checked"
                  @tap.stop.prevent="changeSelectAccount(item)"
                />
              </view>
            </view>
          </view>

          <!--          <view class="share-shop-sheet-col">-->
          <!--            <view class="share-shop-sheet-col-left">-->
          <!--              <view class="sheet-name">刘静瑶的小店-上海总部-ZTO888888888</view>-->
          <!--            </view>-->
          <!--            <view class="share-shop-sheet-col-right">-->
          <!--              <radio color="#0659EE" style="transform:scale(0.7)" :checked="checked" />-->
          <!--            </view>-->
          <!--          </view>-->
          <!--          <view class="share-shop-sheet-col">-->
          <!--            <view class="share-shop-sheet-col-left disabled">-->
          <!--              <view class="sheet-name"-->
          <!--                ><view>刘静瑶的小店-上海总部-ZTO888888888</view><view class="tag">禁用</view></view-->
          <!--              >-->
          <!--            </view>-->
          <!--            <view class="share-shop-sheet-col-right"> </view>-->
          <!--          </view>-->
          <view
            v-if="otherSheetList && otherSheetList.length > 10 && otherShow"
            class="more-btn"
            @tap.stop.prevent="hideMore"
          >
            <view class="more-text">更多账号</view>
            <image
              class="more-icon"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/arrow-down.png"
            ></image>
          </view>
        </view>
      </view>
    </view>
    <view class="share-wrap">
      <view class="share-shop">
        <view class="share-header">共享方式</view>
        <view class="share-type-list">
          <view class="share-type-col" :class="shareType === 2 ? 'active' : ''" @tap.stop.prevent="selectType(2)"
            >无限额</view
          >
          <view class="share-type-col" :class="shareType === 1 ? 'active' : ''" @tap.stop.prevent="selectType(1)"
            >限定使用额度</view
          >
        </view>
      </view>
      <view v-if="shareType === 1" class="share-shop">
        <view class="share-header">设置使用额度</view>
        <view class="share-col">
          <input
            v-model="number"
            type="text"
            class="share-input"
            placeholder="请输入要设置的额度"
            @input="handleInput"
          />
        </view>
      </view>
    </view>
    <view class="footer">
      <view class="bottom-list">
        <view class="bottom-primary-btn" @tap.stop.prevent="sureShare">
          确认共享
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import {
  listShopCustomerUserApi,
  pageUserBindElectronicAccountApi,
  batchShareElectronicAccountApi
} from '@/api/shareSheet'

export default {
  name: 'shareSheet',
  components: {},
  data() {
    return {
      selectH: 200,
      searchList: [],
      focus: false,
      selectSheetObj: null,
      search: '',
      shareType: '',
      number: '',
      checked: true,
      sheetList: [],
      otherSheetList: [],
      sheetPageNum: 1,
      otherSheetPageSize: 10,
      otherSheetPageNum: 1,
      sheetPageSize: 10,
      sheetTotal: 0,
      otherSheetTotal: 0,
      otherShow: true,
      selectShop: {},
      selectOtherShop: {}
    }
  },
  computed: {
    isDisabled() {
      return !this.selectShop || !this.shareType || (this.shareType === 1 && !this.number)
    }
  },
  watch: {},
  onLoad(options) {},
  onShow() {},
  methods: {
    handleInput(event) {
      // 使用正则表达式只允许数字输入
      console.log(event)
      this.$nextTick(() => {
        this.number = event.target.value.replace(/\D/g, '')
        console.log('this.number', this.number)
      })
    },
    showErrorTips(item) {
      if (!['ZTO', 'YTO', 'YD', 'YT', 'STO', 'ST', 'JT'].includes(item.expressNo)) {
        uni.showToast({
          title: '当前仅支持中通、圆通、韵达、申通、极兔的面单共享',
          icon: 'none'
        })
      } else if (item.status === '0') {
        uni.showToast({
          title: '该面单已被禁用，不可共享',
          icon: 'none'
        })
      }
    },
    changeSelectAccount(item) {
      console.log(item)
      this.$nextTick(() => {
        this.$set(item, 'checked', !item.checked)
      })
    },
    changeSelectSheet(item) {
      console.log(item)
      this.$nextTick(() => {
        this.$set(item, 'checked', !item.checked)
      })
    },
    hideMore() {
      this.otherShow = false
    },
    shopSelectChange(item) {
      this.selectShop = item
      this.selectOtherShop = null
      this.otherSheetList = []
      this.sheetPageNum = 1
      this.getSheetList()
    },
    otherShopSelectChange(item) {
      this.selectOtherShop = item
      this.getOtherSheetList()
    },
    getOtherSheetList() {
      listShopCustomerUserApi({
        shopId: this.selectOtherShop.id
      }).then(res => {
        if (res.status) {
          this.otherSheetList = res.result.map(item => {
            return {
              ...item,
              checked: true
            }
          })
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    },
    loadMoreSheet() {
      this.sheetPageNum++
      this.getSheetList()
    },
    getSheetList() {
      uni.showLoading({
        mask: true
      })
      pageUserBindElectronicAccountApi({
        shopId: this.selectShop.shopId,
        platformId: this.selectShop.platformId,
        current: this.sheetPageNum,
        pageSize: this.sheetPageSize
      }).then(res => {
        uni.hideLoading({ noConflict: true })
        if (res.status) {
          const list = res.list.map(item => {
            return {
              ...item,
              checked: item.status !== '0' && ['ZTO', 'YTO', 'YD', 'YT', 'STO', 'ST', 'JT'].includes(item.expressNo)
            }
          })
          if (this.sheetPageNum === 1) {
            this.sheetList = list
          } else {
            this.sheetList = this.sheetList.concat(list)
          }
          this.sheetTotal = res.total
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    },
    focusInput(e) {
      console.log(e)
      uni.navigateTo({
        url: '/my/shareSearchShop/shareSearchShop?from=my'
      })
    },
    focusOtherInput(e) {
      console.log(e)
      if (!this.selectShop || !this.selectShop.shopId) {
        uni.showToast({
          title: '请输入要共享的电子面单账号',
          icon: 'none'
        })
        return
      }
      uni.navigateTo({
        url: `/my/shareSearchShop/shareSearchShop?from=other&excludeShopId=${this.selectShop.shopId}&platform=${this.selectShop.paltformId}`
      })
    },
    selectSheet(item) {
      console.log(item)
      this.selectSheetObj = '123123'
    },
    clearSearch() {
      this.search = ''
    },
    searchSheet() {
      console.log('searchSheet=====')
    },
    searchBlur() {
      console.log('searchBlur=====')
      this.focus = false
    },
    selectType(index) {
      this.shareType = index
    },
    sureShare() {
      if (!this.selectShop || !this.selectShop.shopId) {
        uni.showToast({
          title: '请选择要共享的店铺',
          icon: 'none'
        })
        return
      }
      if (this.sheetList.length === 0) {
        uni.showToast({
          title: '此店铺未绑定电子面单，无法共享',
          icon: 'none'
        })
        return
      }
      const canCheckList = this.sheetList.filter(item => item.status !== '0')
      const electronicAccountList = this.sheetList.filter(
        item =>
          item.status !== '0' && ['ZTO', 'YTO', 'YD', 'YT', 'STO', 'ST', 'JT'].includes(item.expressNo) && item.checked
      )
      if (!electronicAccountList || electronicAccountList.length === 0) {
        if (canCheckList.length > 0) {
          uni.showToast({
            title: '请选择需要分享的面单',
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '此店铺面单已被禁用，无法共享',
          icon: 'none'
        })
        return
      }
      if (!this.selectOtherShop || !this.selectOtherShop.id) {
        uni.showToast({
          title: '请点击输入当前平台下正确的店铺名称',
          icon: 'none'
        })
        return
      }
      const userIdList = this.otherSheetList.filter(item => item.checked).map(i => i.userId)
      if (!userIdList || userIdList.length === 0) {
        uni.showToast({
          title: '请选择要共享给的管家账号',
          icon: 'none'
        })
        return
      }
      if (!this.shareType) {
        uni.showToast({
          title: '请选择要共享的共享方式',
          icon: 'none'
        })
        return
      }
      if (this.shareType === 1 && !this.number) {
        uni.showToast({
          title: '请输入要分享的额度',
          icon: 'none'
        })
        return
      }
      uni.showLoading({
        title: '分享中...',
        mask: true
      })
      batchShareElectronicAccountApi({
        useUserShopName: this.selectOtherShop.platformShopName,
        shareAmount: this.shareType === 1 ? this.number : null,
        shareType: this.shareType,
        electronicAccountList,
        userIdList
      }).then(res => {
        uni.hideLoading({ noConflict: true })
        if (res.status) {
          uni.showToast({
            title: '分享成功',
            icon: 'none'
          })
          setTimeout(() => {
            uni.navigateBack({
              delta: 1
            })
          }, 1500)
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    }
  }
}
</script>
<style scoped lang="scss">
.share-shop-list-wrap {
  padding-bottom: 200rpx;
}
.share-wrap {
  margin: 20rpx;
  background-color: #ffffff;
  border-radius: 24rpx;
  .share-shop {
    padding: 32rpx 28rpx;
    border-bottom: 1rpx solid #f5f5f6;
    &:last-child {
      border-bottom: none;
    }
    .share-shop-sheet-list {
      .more-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        .more-text {
          font-size: 24rpx;
          color: #5c626c;
        }
        .more-icon {
          width: 36rpx;
          height: 36rpx;
        }
      }
      .share-shop-sheet-col {
        border-radius: 20rpx;
        background: #f8f9fa;
        padding: 24rpx 28rpx;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20rpx;

        .share-shop-sheet-col-left {
          &.disabled {
            opacity: 0.3;
          }
          .sheet-name {
            font-size: 28rpx;
            color: #1f2835;
            display: flex;
            align-items: center;
            .sheet-name-text {
              flex: 1;
              word-break: break-all;
              display: flex;
              align-items: center;
              .platform-logo {
                width: 40rpx;
                height: 40rpx;
                background-size: 36rpx 36rpx;
              }
              .sheet-name-text-info {
                padding-left: 8rpx;
                flex: 1;
              }
            }
            .tag {
              border-radius: 8rpx;
              background: #c2c4c8;
              border: 1rpx solid #fafafa;
              font-size: 22rpx;
              font-weight: 600;
              color: #ffffff;
              padding: 4rpx 8rpx;
              margin-left: 6rpx;
            }
          }
          .sheet-number {
            font-size: 24rpx;
            padding-top: 16rpx;
            color: #999da3;
          }
        }
      }
    }
    .share-type-list {
      padding-bottom: 8rpx;
      display: flex;
      .share-type-col {
        margin-right: 24rpx;
        padding: 8rpx 32rpx;
        border-radius: 351rpx;
        background: #f2f3f5;
        font-size: 28rpx;
        color: #1f2835;
        &.active {
          background: #e6f0ff;
          color: #006aff;
        }
      }
    }
    .share-shop-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      .share-shop-info-right {
        width: 36rpx;
        height: 36rpx;
        .right-icon {
          width: 36rpx;
          height: 36rpx;
        }
      }
      .share-shop-info-left {
        display: flex;
        align-items: center;
        width: calc(100% - 80rpx);
        .share-shop-placeholder {
          font-size: 32rpx;
          color: #c2c4c8;
        }
        .share-platform-icon {
          width: 42rpx;
          height: 42rpx;
          border-radius: 50%;
        }
        .share-shop-name {
          padding-left: 20rpx;
          font-size: 32rpx;
          font-weight: 600;
          color: #1f2835;
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
          flex: 1;
        }
      }
    }
    .share-col {
      position: relative;
      display: flex;
      align-items: center;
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
    .share-header {
      font-size: 28rpx;
      color: #5c626c;
      padding-bottom: 32rpx;
    }
    .empty-info {
      border-radius: 20rpx;
      background: #f8f9fa;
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
    .share-input {
      font-size: 32rpx;
      height: 68rpx;
      flex: 1;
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
  z-index: 100;
  .bottom-list {
    display: flex;
    align-items: center;
    justify-content: space-evenly;

    padding: 20rpx 32rpx;
    .bottom-default-btn {
      text-align: center;
      border-radius: 44rpx;
      border: 2rpx solid #e0e1e3;
      width: 100%;
      padding: 20rpx 0;
      font-size: 32rpx;
      color: #1f2835;
    }
    .bottom-primary-btn {
      text-align: center;
      border-radius: 44rpx;
      background-color: #006aff;
      padding: 20rpx 0;
      width: 100%;
      font-size: 32rpx;
      color: #ffffff;
      &.disabled {
        opacity: 0.3;
      }
    }
  }
}
.tui-dropdownlist-mask {
  position: fixed;
  top: 208rpx;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 9;
  transition: all 0.2s ease-in-out;
  opacity: 0;
  visibility: hidden;
  overflow: hidden;

  &.tui-mask-show {
    opacity: 1;
    visibility: visible;
  }
}
.tui-dropdownlist {
  width: 100%;
  position: absolute;
  background: #fff;
  overflow: hidden;
  box-sizing: border-box;
  // padding-top: 10rpx;
  // padding-bottom: 26rpx;
  left: 0;
  top: 208rpx;
  visibility: hidden;
  transition: all 0.2s ease-in-out;
  z-index: 101;
  overflow-y: auto;
  &.tui-dropdownlist-show {
    visibility: visible;
  }
  .sheet-item {
    display: flex;
    align-items: center;
    border-bottom: 1rpx solid #ededed;
    padding: 24rpx 36rpx;
    .platform-icon {
      width: 36rpx;
      height: 36rpx;
    }
    .sheet-info {
      padding-left: 12rpx;
      .sheet-name {
        color: #1f2835;
        font-size: 28rpx;
      }
      .sheet-account {
        color: #999da3;
        font-size: 24rpx;
        padding-top: 8rpx;
      }
    }
  }
  .tui-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 112rpx;
    border-bottom: 1rpx solid #ededed;
    padding: 0 40rpx;
    font-size: 28rpx;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #333333;
    line-height: 28rpx;
    &:last-child {
      border-bottom: none;
    }
    .tui-item-txt {
      &.active {
        color: #006aff;
      }
    }
    .tui-item-img {
      width: 32rpx;
      height: 32rpx;
    }
  }

  .uni-date-changed {
    padding-top: 12rpx;
    height: 80rpx;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    .regainPay {
      width: 300rpx;
      height: 80rpx;
      box-sizing: border-box;
      border-radius: 40rpx;
      border: 2rpx solid #0659ee;
      background: #fff;
      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #0659ee;
      line-height: 78rpx;
      text-align: center;
      margin-right: 34rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .uni-datetime-picker--btn {
      width: 300rpx;
      height: 80rpx;
      box-sizing: border-box;
      border-radius: 40rpx;
      background: #0659ee;
      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #fff;
      line-height: 80rpx;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .option-list-inner {
    padding: 10rpx 20rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    overflow: visible;
  }
  .time-type-btn {
    font-size: 24rpx;
    line-height: 60rpx;
    padding: 0rpx 30rpx;
    box-sizing: border-box;
    text-align: center;
    border-radius: 30rpx;
    color: #333;
    background: #f3f3f3;

    &.fromCheck {
      padding: 0;
      margin: 0 5rpx;
      width: 170rpx;
    }

    &.active {
      color: #006aff;
      background: rgb(238, 246, 255);
    }
  }
}
</style>
