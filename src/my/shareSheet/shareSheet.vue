<template>
  <view class="share-sheet-list-wrap">
    <view class="share-wrap">
      <view v-if="!selectSheetObj || focus" class="share-sheet">
        <view class="share-header">电子面单</view>
        <view class="share-col">
          <input
            v-model="search"
            type="text"
            class="share-input"
            :focus="focus"
            placeholder="请输入要共享的电子面单账号"
            @focus="focusInput"
            @confirm="confirmSearch"
          />
          <view v-if="search" class="cancel-wrap" @tap.stop.prevent="clearSearch">
            <image
              class="close-img"
              src="https://fscdn.zto.com/fs41/M0B/89/19/CgRRbWSbgd6ABgZDAAACtC9SMbY631.png"
              mode="aspectFit"
            />
          </view>
        </view>
      </view>
      <view v-else class="share-sheet">
        <view class="share-header">电子面单</view>
        <view class="share-sheet-info" @tap.stop.prevent="focusInput">
          <view class="platform-logo2" :class="`platform-logo-` + selectSheetObj.eorderType"></view>
          <view class="share-sheet-detail">
            <view class="share-sheet-name">
              {{ selectSheetObj.expressName ? `${selectSheetObj.expressName}-` : ''
              }}{{ selectSheetObj.shopName ? `${selectSheetObj.shopName}-` : ''
              }}{{ selectSheetObj.siteName || '' }}</view
            >
            <view class="share-sheet-account">{{ selectSheetObj.electronicAccount }} </view>
          </view>
        </view>
      </view>
      <view class="share-sheet">
        <view class="share-header">共享方式</view>
        <view class="share-type-list">
          <view class="share-type-col" :class="shareType === 2 ? 'active' : ''" @tap.stop.prevent="selectType(2)"
            >无限额</view
          >
          <view
            v-if="!selectSheetObj || !(selectSheetObj.eorderType === 1 && selectSheetObj.expressNo !== 'ZTO')"
            class="share-type-col"
            :class="shareType === 1 ? 'active' : ''"
            @tap.stop.prevent="selectType(1)"
            >限定使用额度</view
          >
        </view>
      </view>
      <view v-if="shareType === 1" class="share-sheet">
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
        <view class="bottom-primary-btn" :class="isDisabled ? 'disabled' : ''" @tap.stop.prevent="sureShare">
          确认共享
        </view>
      </view>
    </view>
    <view
      class="tui-dropdownlist"
      :class="[selectH > 0 ? 'tui-dropdownlist-show' : '']"
      :style="{ height: selectH + 'rpx' }"
    >
      <mescroll-uni
        ref="mescrollRef"
        :page="pageName"
        :up="upOptions"
        :down="downOptions"
        :top="topH"
        :safearea="true"
        :showEmpty="false"
        :bottom="isBottom"
        @init="initData"
        @up="upCallback"
        @down="downCallback"
      >
        <view
          v-for="(item, index) in searchList"
          :key="index"
          class="sheet-item"
          :class="
            item.status !== '1'
              ? 'disabled'
              : item.eorderType !== 4 && item.eorderType !== 1 && !item.shopId
              ? 'disabled'
              : item.eorderType !== 4 && item.eorderType !== 1 && item.authorizeStatus === 3
              ? 'disabled'
              : ![1, 2, 4, 5, 6, 7].includes(item.eorderType) ||
                (item.eorderType === 1 && !['ZTO', 'YTO', 'YD', 'YT', 'STO', 'ST', 'JT'].includes(item.expressNo))
              ? 'disabled'
              : ''
          "
          :data-index="index"
          @tap.stop="selectSheet(item)"
        >
          <view class="platform-logo" :class="`platform-logo-` + item.eorderType"></view>
          <view class="sheet-info">
            <view class="sheet-name">
              <view class="sheet-name-text"
                >{{ item.expressName ? `${item.expressName}-` : '' }}{{ item.shopName ? `${item.shopName}-` : ''
                }}{{ item.siteName || '' }}</view
              >
              <view v-if="item.status !== '1' && item.eorderType !== 4" class="tag">禁用</view>
              <view v-else-if="item.status !== '1' && item.eorderType === 4" class="tag">终止合作</view>
              <view v-else-if="item.eorderType !== 4 && item.eorderType !== 1 && !item.shopId" class="tag">未授权</view
              ><view
                v-else-if="item.eorderType !== 4 && item.eorderType !== 1 && item.authorizeStatus === 3"
                class="tag"
                >授权过期</view
              ><view
                v-else-if="
                  ![1, 2, 4, 5, 6, 7].includes(item.eorderType) ||
                    (item.eorderType === 1 && !['ZTO', 'YTO', 'YD', 'YT', 'STO', 'ST', 'JT'].includes(item.expressNo))
                "
                class="tag"
                >无法分享</view
              ></view
            >
            <view class="sheet-account">{{ item.electronicAccount }} </view>
          </view>
        </view>
      </mescroll-uni>
    </view>
    <view class="tui-dropdownlist-mask" :class="selectH ? 'tui-mask-show' : ''" @tap.stop.prevent="hideMask"></view>
  </view>
</template>
<script>
import { generateSheetshareCodeApi, pageUserBindElectronicAccountApi, querySheetListApi } from '@/api/shareSheet/index'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'

const app = getApp()
export default {
  name: 'shareSheet',
  components: { MescrollUni },
  data() {
    return {
      selectH: 0,
      searchList: [],
      searchTotalList: [],
      focus: false,
      selectSheetObj: null,
      search: '',
      shareType: '',
      number: '',
      wxUser: null,
      pageName: 'shareSheet',
      mescroll: null,
      pageNum: 1,
      pageSize: 10,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 6 }, // 默认值
        noMoreSize: 2, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
        // 列表第一页无任何数据时,显示的空布局

        toTop: {
          // 回到顶部按钮,需配置src才显示
          bottom: 200, // 到底部的距离
          safearea: false
        },
        empty: {
          use: false // 是否启用
        }
      },
      downOptions: {
        auto: false
      },
      isBottom: 600,
      topH: 210
    }
  },
  computed: {
    isDisabled() {
      return !this.selectSheetObj || !this.shareType || (this.shareType === 1 && !this.number)
    }
  },
  onLoad(options) {
    this.wxUser = uni.getStorageSync('shareUserInfo')
    // this.getTotalList()
  },
  methods: {
    // 初始方法
    initData(meScroll) {
      this.mescroll = meScroll
    },
    // 上拉加载回调
    upCallback(page) {
      this.pageNum = page.num
      this.pageSize = page.size
      this.searchBlur()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    handleInput(event) {
      // 使用正则表达式只允许数字输入
      console.log(event)
      this.$nextTick(() => {
        this.number = event.target.value.replace(/\D/g, '')
        console.log('this.number', this.number)
      })
    },
    hideMask() {
      this.focus = false
      this.selectH = 0
    },
    getTotalList() {
      querySheetListApi({}).then(res => {
        if (res.status) {
          this.searchTotalList = res.result
          this.searchList = res.result
          if (this.searchList.length >= 5) {
            this.selectH = 128 * 5
          } else {
            this.selectH = 128 * this.searchList.length
          }
        }
      })
    },
    focusInput(e) {
      console.log(e)
      this.focus = true

      if (this.search) {
        setTimeout(() => {
          this.mescroll && this.mescroll.scrollTo(0)
          this.mescroll && this.mescroll.triggerDownScroll()
          this.focus = true
        }, 500)
      } else {
        setTimeout(() => {
          this.mescroll && this.mescroll.scrollTo(0)
          this.mescroll && this.mescroll.triggerDownScroll()
        }, 500)
        this.pageNum = 1
        this.searchBlur()
      }
    },
    confirmSearch() {
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 500)
      this.pageNum = 1
      this.searchBlur()
    },
    selectSheet(item) {
      console.log(item)
      if (item.status !== '1' && item.eorderType !== 4) {
        uni.showToast({
          title: '该面单已禁用，请选择可分享的面单',
          icon: 'none'
        })
        return
      }
      if (item.status !== '1' && item.eorderType === 4) {
        uni.showToast({
          title: '该面单已终止合作，请选择可分享的面单',
          icon: 'none'
        })
        return
      }
      if (item.eorderType !== 4 && item.eorderType !== 1 && !item.shopId) {
        uni.showToast({
          title: '该面单未授权，请选择可分享的面单',
          icon: 'none'
        })
        return
      }
      if (item.eorderType !== 4 && item.eorderType !== 1 && item.authorizeStatus === 3) {
        uni.showToast({
          title: '该面单授权过期，请选择可分享的面单',
          icon: 'none'
        })
        return
      }
      if (![1, 2, 4, 5, 6, 7].includes(item.eorderType)) {
        uni.showToast({
          title: '当前仅支持淘宝、抖音、拼多多、快手的面单共享',
          icon: 'none'
        })
        return
      }
      if (item.eorderType === 1 && !['ZTO', 'YTO', 'YD', 'YT', 'STO', 'ST', 'JT'].includes(item.expressNo)) {
        uni.showToast({
          title: '当前仅支持中通、圆通、韵达、申通、极兔的面单共享',
          icon: 'none'
        })
        return
      }
      this.search = item.electronicAccount
      this.selectSheetObj = item
      this.shareType = ''
      this.number = ''
      this.focus = false
      this.selectH = 0
    },
    clearSearch() {
      this.search = ''
      this.selectSheetObj = null
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 500)
      this.pageNum = 1
      this.searchBlur()
      // this.searchList = []
      // console.log('clear', this.selectSheetObj)
      // if (this.searchList.length >= 5) {
      //   this.selectH = 128 * 5
      // } else {
      //   this.selectH = 128 * this.searchList.length
      // }
    },
    searchSheet() {
      console.log('searchSheet=====')
      if (this.search.length > 2) {
        console.log(this.searchTotalList.filter(item => item.eleNo && item.eleNo.includes(this.search)))
        this.searchList = this.searchTotalList.filter(
          item =>
            (item.eleNo && item.eleNo.includes(this.search)) ||
            (item.vendorCode && item.vendorCode.includes(this.search))
        )
        console.log('this.searchList====', this.searchList)
      } else {
        this.searchList = [...this.searchTotalList]
      }
      if (this.searchList.length >= 5) {
        this.selectH = 128 * 5
      } else {
        this.selectH = 128 * this.searchList.length
      }
    },
    searchBlur() {
      console.log('searchBlur=====')
      this.focus = false
      pageUserBindElectronicAccountApi({
        electronicAccount: this.search,
        current: this.pageNum,
        pageSize: this.pageSize
      }).then(res => {
        if (res.status) {
          if (this.pageNum === 1) {
            this.searchList = res.list || []
          } else {
            this.searchList = this.searchList.concat(res.list || [])
          }
          const isArr = this.searchList && Array.isArray(this.searchList)
          console.log('this.searchList====', this.searchList)
          if (this.searchList.length >= 5) {
            this.selectH = 128 * 5
          } else {
            this.selectH = 128 * this.searchList.length
          }
          setTimeout(() => {
            this.mescroll.endByPage(isArr ? this.searchList.length : 0, res.total)
          }, 500)
          if (this.searchList.length === 0) {
            this.selectSheetObj = null
            uni.showToast({
              title: '未查询到该电子面单',
              icon: 'none'
            })
          }
        } else {
          this.selectSheetObj = null
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    },
    selectType(index) {
      this.shareType = index
    },
    sureShare() {
      if (!this.selectSheetObj) {
        uni.showToast({
          title: '请输入要共享的电子面单账号',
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
          title: '请输入要设置的额度',
          icon: 'none'
        })
        return
      }
      uni.showLoading({
        mask: true
      })
      console.log(this.wxUser)
      if (!this.wxUser) {
        uni.setStorageSync('shareUserInfo', {
          avatarUrl: 'https://fscdn.zto.com/fs21/M02/49/68/CgRRhGOYLPOAcnGPAAAN75Th1oo411.png',
          nickName: '微信用户'
        })
        this.wxUser = {
          avatarUrl: 'https://fscdn.zto.com/fs21/M02/49/68/CgRRhGOYLPOAcnGPAAAN75Th1oo411.png',
          nickName: '微信用户'
        }
      }
      generateSheetshareCodeApi({
        electronicType: this.selectSheetObj.electronicType,
        vendorCode: this.selectSheetObj.vendorCode,
        shopId: this.selectSheetObj.shopId,
        expressNo: this.selectSheetObj.expressNo,
        siteName: this.selectSheetObj.siteName,
        siteCode: this.selectSheetObj.siteCode,
        sheetType: this.selectSheetObj.eorderType === 4 ? '0' : this.selectSheetObj.eorderType.toString(),
        sheetId: this.selectSheetObj.electronicAccount,
        sheetCode: this.selectSheetObj.electronicAccount,
        shareUserID: app.globalData.store.getters.userId.toString(),
        shareNickName: this.wxUser.nickName,
        sharePhotoUrl: this.wxUser.avatarUrl,
        shareAmount: this.number,
        shareType: this.shareType
        // shareUserID: query.userId,
        // shareNickName: query.nickName,
        // sharePhotoUrl: query.avatarUrl
      }).then(res => {
        uni.hideLoading({ noConflict: true })
        if (res.status) {
          uni.setStorageSync('SHARE_QRCODE_BASE64_KEY', res.result.wechatCode)
          uni.navigateTo({
            url: `/my/shareSheetQrcode/shareSheetQrcode?expireDate=${res.result.expireDate}&url=${encodeURIComponent(
              res.result.pathQuery
            )}`
          })
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            duration: 2000
          })
        }

        // if (this.$route.query.source === '2' || this.$route.query.source === 2) {
        //   jsBridge.goToMiniProgram({
        //     url: `/my/shareSheetQrcode/shareSheetQrcode?`
        //     // url: `/pagesPackage/orderWay/index?billCode=${item.billCode}&expressNo=${item.expressNo ||
        //     //   ''}&phone=${item.sendMobile || item.recMobile}`
        //   })
        // } else {
        //   console.log('share-sheet/share-sheet-qrcode===')
        //   this.$router.push({
        //     path: '/share-sheet/share-sheet-qrcode',
        //     query: {
        //       ...this.$route.query,
        //       wechatCode: res.result.wechatCode,
        //       expireDate: res.result.expireDate,
        //       url: res.result.url
        //     }
        //   })
        // }
      })
    }
  }
}
</script>
<style scoped lang="scss">
.platform-logo {
  width: 36rpx;
  height: 36rpx;
  background-size: 36rpx 36rpx;
}
.platform-logo2 {
  width: 42rpx;
  height: 42rpx;
  background-size: 42rpx 42rpx;
}
.share-sheet-list-wrap {
  padding: 20rpx;
}
.share-wrap {
  background-color: #ffffff;
  border-radius: 24rpx;
  .share-sheet {
    padding: 32rpx 28rpx;
    border-bottom: 1rpx solid #f5f5f6;
    &:last-child {
      border-bottom: none;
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
    .share-sheet-info {
      display: flex;
      align-items: center;
      .share-platform-icon {
        width: 42rpx;
        height: 42rpx;
      }
      .share-sheet-detail {
        padding-left: 20rpx;
        .share-sheet-name {
          font-size: 32rpx;
          font-weight: 600;
          color: #1f2835;
        }
        .share-sheet-account {
          font-size: 28rpx;
          padding-top: 20rpx;
          color: #999da3;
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
    &.disabled {
      opacity: 0.7;
    }
    .platform-icon {
      width: 36rpx;
      height: 36rpx;
    }
    .sheet-info {
      padding-left: 12rpx;
      .sheet-name {
        color: #1f2835;
        font-size: 28rpx;
        display: flex;
        align-items: center;
        .sheet-name-text {
          flex: 1;
          word-break: break-all;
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
