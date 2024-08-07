<template>
  <view class="zto-stop-address">
    <view class="tips"
      >以下区域因疫情等因素无法为您提供快递服务，若查询其他区域可使用地址可达性查询，最终请以网点咨询信息为准</view
    >
    <view class="search">
      <view class="search-area">
        <view class="search-area-left">
          <view class="search-address" :class="address ? 'active' : ''" @tap="getRegionData">
            <view class="search-address-text">{{ address ? address : '按省市区筛选' }}</view>
            <!--          <image-->
            <!--            src="https://fscdn.zto.com/fs41/M08/0E/70/CgRRbWZrreWAQTMkAAABDBrjrV8967.png"-->
            <!--            class="dropdown-image"-->
            <!--          ></image>-->
          </view>
          <view
            class="search-address"
            :class="selectIndex !== '' && selectIndex !== 0 ? 'active' : ''"
            @tap="showStatusPop"
          >
            <view class="search-address-text">{{
              selectIndex !== '' && selectIndex !== 0 ? list[selectIndex] : '按状态筛选'
            }}</view>
          </view>
        </view>

        <view v-if="address || (selectIndex !== '' && selectIndex !== 0)" class="reset-text" @tap="resetAddress"
          >重置</view
        >
      </view>
    </view>

    <view v-if="changeList.length > 0" class="search-result">
      <scroll-view scroll-y class="search-province">
        <view v-for="item in changeList" :key="item.label"
          ><view
            class="province-name"
            :class="selectProvince.label === item.label ? 'select' : ''"
            @tap="changeProvince(item)"
            >{{ item.label }}({{ item.value.length }})</view
          ></view
        >
      </scroll-view>
      <scroll-view scroll-y :scroll-top="scrollTop" class="search-address-info">
        <view class="search-address-info-header">{{ selectProvince.label }}（{{ selectProvince.value.length }}）</view>
        <view class="search-address-info-list">
          <view v-for="(item2, index2) in selectProvince.value" :key="index2" class="search-address-info-col">
            {{ item2.province + ' - ' + item2.city + ' - ' + item2.county }}{{ item2.street ? item2.street : '' }}
          </view>
        </view>
      </scroll-view>
    </view>
    <empty
      :is-empty="isEmpty"
      empty-image="https://fscdn.zto.com/fs41/M08/6F/4B/CgRRbWajLf2ALnJqAACo-fakc_g711.png"
      text-top="目前暂无停发区域哦~"
      :text-bottom="textBottom"
    ></empty>
    <view v-if="isEmpty" class="fixed-foot">
      <view class="bottom-button">
        <button class="copy-btn" :disabled="canCopy" @tap="copyAddress">一键复制</button>
        <!--        <button type="primary" :disabled="canCopy" @tap="downloadNew">生成图片</button>-->
      </view>
    </view>
    <select-status
      v-if="selectStatusPopVisible"
      ref="selectStatusPop"
      :list="list"
      :selectIndex="selectIndex"
      @change="confirmStatus"
      @close="closeStatusPop"
    ></select-status>
    <!-- 省-市-区选择弹框 -->
    <region-with-hot
      ref="regionRef"
      :region-txt="regionText"
      @confirmDate="confirmRegion"
      @cancel="cancelRegion"
    ></region-with-hot>
    <!-- 		<image  class="topImg" :src="imgSrc" mode="widthFix"></image> -->

    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeAuthPopup"
      @click-overlay="closeAuthPopup"
    >
      <view class="authPrinterTotol">
        <view class="closePopup" @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin" open-type="getUserInfo" lang="zh_CN" @getuserinfo="getUserInfo">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>
    <zto-choice-address
      ref="choiceAddress"
      :hotList="hotList"
      :isShowAll="true"
      @selectHotCity="selectHotCity"
      @selectAddress="selectAddress"
    ></zto-choice-address>
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
import vanPopup from '@/components/popup/index'
import regionWithHot from '../../components/region/regionWithHot.vue'
import SelectStatus from '@/pagesPackage/stopAddress/select-status.vue'
import empty from '@/components/empty/empty'
import { wxGetUserInfo, login } from '../../utils/service'
import { cannotArriveListMini, queryTodayAddOrRelieveServiceMini } from '@/api/print/print'
import { exportMiniStopArea, getMiniFileUrl, limitAddressExportMaxCount } from '@/api/address'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import selectSheetPop from '@/components/print-pop/select-sheet-pop.vue'
import ZtoChoiceAddress from '@/components/zto-choice-address/zto-choice-address.vue'

const app = getApp()

const utils = require('../../utils/util')

export default {
  components: {
    ZtoChoiceAddress,
    selectSheetPop,
    PrivacyPop,
    vanPopup,
    regionWithHot,
    empty,
    SelectStatus
  },
  data() {
    return {
      textBottom: '',
      showChoiceAddressVisible: false,
      list: ['全部', '今日新增', '今日解除'],
      hotList: [
        {
          text: '上海',
          label: '上海',
          provinceCode: 310000,
          cityCode: '',
          districtCode: '',
          streetCode: ''
        },
        {
          text: '广州',
          label: '广东省广州市',
          provinceCode: 440000,
          cityCode: 440100,
          districtCode: '',
          streetCode: ''
        },
        {
          text: '深圳',
          label: '广东省深圳市',
          provinceCode: 440000,
          cityCode: 440300,
          districtCode: '',
          streetCode: ''
        },
        {
          text: '北京',
          label: '北京',
          provinceCode: 110000,
          cityCode: '',
          districtCode: '',
          streetCode: ''
        },
        {
          text: '杭州',
          label: '浙江省杭州市',
          provinceCode: 330000,
          cityCode: 330100,
          districtCode: '',
          streetCode: ''
        },
        {
          text: '苏州',
          label: '江苏省苏州市',
          provinceCode: 320000,
          cityCode: 320500,
          districtCode: '',
          streetCode: ''
        },
        {
          text: '成都',
          label: '四川省成都市',
          provinceCode: 510000,
          cityCode: 510100,
          districtCode: '',
          streetCode: ''
        },
        {
          text: '东莞',
          label: '广东省东莞市',
          provinceCode: 440000,
          cityCode: 441900,
          districtCode: '',
          streetCode: ''
        }
      ],
      selectIndex: '',
      selectStatusPopVisible: false,
      scrollTop: 0.01,
      selectProvince: {},
      canCopy: true,
      collapseValue: ['0', '1'],
      isEmpty: false,
      leftCanvas: '-750rpx',
      canvasWidth: '750rpx',
      canvasHeight: '600rpx',
      time: '2022-06-02 16:08:08',
      imgSrc: '',
      style: '',
      placeholderText: '请输入合作网点提供的面单账号',
      address: '',
      type: '',
      regionText: '',
      companyIndex: null,
      allList: [],
      resultList: [],
      changeList: [],
      addressForm: {
        provinceCode: '',
        cityCode: '',
        districtCode: '',
        streetCode: ''
      },
      authVisible: false
    }
  },
  async mounted() {
    const loginRes = await this.$handleUserLogin()
    if (!loginRes) return
    this.getList()
    // console.log('this.handleUserAuth()', this.handleUserAuth())
  },
  /**
   * 生命周期函数--监听页面加载
   */

  onLoad(options) {
    console.log('onLoad')
    this.getList()
  },
  methods: {
    closeStatusPop() {
      this.selectStatusPopVisible = false
    },
    confirmStatus(e) {
      console.log(e)
      this.selectIndex = e
      this.address = ''
      this.addressForm = {
        provinceCode: '',
        cityCode: '',
        districtCode: '',
        streetCode: ''
      }
      this.closeStatusPop()
      if (this.selectIndex === '' || this.selectIndex === 0) {
        this.getList()
      } else {
        this.queryTodayAddOrRelieveService()
      }
    },
    showStatusPop() {
      this.selectStatusPopVisible = true
    },
    changeProvince(item) {
      if (this.selectProvince.label === item.label) return
      this.selectProvince = item
      this.$nextTick(() => {
        this.scrollTop += 0.00001
      })
    },
    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
    },
    // 关闭授权弹窗
    closeAuthPopup() {
      this.authVisible = false
    },
    /**
     * 微信用户信息授权回调
     */
    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        console.log('用户拒绝授权')
        return
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.onShowClone3389({})
        })
        this.closeAuthPopup()
      })
    },
    async downloadNew() {
      utils.reportEvent('stop_address_download', {})
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return
      const result = await limitAddressExportMaxCount({})
      if (!result.status) {
        uni.showToast({
          title: result.message,
          icon: 'none',
          duration: 2000
        })
        return false
      }
      if (this.resultList.length > parseInt(result.result)) {
        uni.showToast({
          title: '数据量过大，建议您使用“一键复制”',
          icon: 'none',
          duration: 2000
        })
        return false
      }
      uni.showLoading({
        title: '生成中...',
        mask: true
      })
      exportMiniStopArea({
        provinceCode: this.addressForm.provinceCode,
        cityCode: this.addressForm.cityCode,
        districtCode: this.addressForm.districtCode,
        streetCode: this.addressForm.streetCode
      }).then(res => {
        if (res.status) {
          // 获取图片
          this.getPhotoUrl(res.result)
        } else {
          uni.hideLoading()
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true,
            duration: 2000
          })
        }
      })
    },
    getPhotoUrl(data) {
      // 获取图片
      getMiniFileUrl({
        fileKey: data
      }).then(resUrl => {
        if (resUrl.status) {
          uni.hideLoading()
          uni.downloadFile({
            url: resUrl.result,
            success: downloadRes => {
              const url = downloadRes.tempFilePath
              console.log('url', url)
              uni.saveImageToPhotosAlbum({
                filePath: url,
                success(saveRes) {
                  console.log('saveRes', saveRes)
                  uni.showToast({
                    title: '导出成功,请去相册查看',
                    icon: 'none',
                    duration: 2000
                  })
                }
              })
            }
          })
        } else {
          setTimeout(() => {
            this.getPhotoUrl(data)
          }, 500)
        }
      })
    },
    copyAddress() {
      utils.reportEvent('stop_address_copy', {})
      let value = ''
      const resultList = this.resultList || []
      resultList.forEach(item => {
        value += `${item.province}\t${item.city || ''}\t${item.county || ''}\t${item.street || ''}\r\n`
      })
      utils.copyValue(value)
    },
    changeListMethod() {
      console.log(this.resultList)
      this.collapseValue = []
      this.changeList = []
      const prolist = {}
      // if (!this.resultList || this.resultList.length === 0) {
      // 	this.changeList = []
      // 	this.collapseValue = []
      // 	return false
      // }
      const resultList = this.resultList || []
      resultList.forEach(item => {
        if (item.province) {
          if (prolist[item.province]) {
            prolist[item.province].push(item)
          } else {
            prolist[item.province] = []
            prolist[item.province].push(item)
          }
        }
      })
      console.log('prolist', prolist)
      const list = []
      for (const item in prolist) {
        const obj = {
          label: item,
          value: prolist[item]
        }
        list.push(obj)
      }
      console.log('list', list)
      this.changeList = list.sort((a, b) => {
        if (a.label < b.label) return -1
        if (a.label > b.label) return 1
        return 0
      })
      this.canCopy = !(this.changeList && this.changeList.length > 0)
      this.selectProvince = this.changeList && this.changeList.length > 0 ? list[0] : {}
      // setTimeout(() => {
      //   this.collapseValue = this.changeList.map((item, index) => {
      //     return index.toString()
      //   })
      // }, 500)
      // this.$nextTick(() => {
      //   if (this.changeList && this.changeList.length > 0) {
      //     this.$refs.collapse.resize()
      //   }
      // })
    },
    resetAddress() {
      this.address = ''
      this.selectIndex = ''
      this.addressForm = {
        provinceCode: '',
        cityCode: '',
        districtCode: '',
        streetCode: ''
      }
      this.getList()
    },
    queryTodayAddOrRelieveService() {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      queryTodayAddOrRelieveServiceMini({
        queryType: this.list[this.selectIndex] === '今日新增' ? 'addAbnormalArea' : 'relieveAbnormalArea'
      }).then(res => {
        if (res.status) {
          uni.hideLoading()
          const list = res.result.todayAddOrRelieveRestrictedAddressInfoCOList || []
          list.forEach(item => {
            item.county = item.area
            item.street = item.district
          })
          this.resultList = list
          this.isEmpty = !!(
            res.result.todayAddOrRelieveRestrictedAddressInfoCOList &&
            res.result.todayAddOrRelieveRestrictedAddressInfoCOList.length > 0
          )
          this.changeListMethod()
        } else {
          uni.hideLoading()
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true,
            duration: 2000
          })
        }
      })
    },
    getList() {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      console.log('getList')
      cannotArriveListMini({
        provinceCode: this.addressForm.provinceCode,
        cityCode: this.addressForm.cityCode,
        countyCode: this.addressForm.districtCode,
        streetCode: this.addressForm.streetCode
      }).then(res => {
        if (res.status) {
          // this.allList = res.result.stopList
          uni.hideLoading()
          this.resultList = res.result.stopList
          this.time = res.result.dateStr
          this.isEmpty = !!(res.result.stopList && res.result.stopList.length > 0)
          this.changeListMethod()
        } else {
          uni.hideLoading()
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true,
            duration: 2000
          })
        }
      })
    },
    /**
     * 选择省市区
     */
    getRegionData() {
      const regionList = uni.getStorageSync('region')
      console.log('regionList=======', regionList)
      this.$refs.choiceAddress.open()
      // this.$refs.regionRef.showRegion()
    },
    selectAddress(e) {
      console.log(e)
      this.address = e.text.join('')
      const code = e.code
      this.selectIndex = ''
      this.addressForm = {
        provinceCode: code[0] || '',
        cityCode: code[1] || '',
        districtCode: code[2] || '',
        streetCode: code[3] || ''
      }
      this.getList()
    },
    selectHotCity(e) {
      this.address = this.hotList[e].label
      this.selectIndex = ''
      this.addressForm = {
        provinceCode: this.hotList[e].provinceCode,
        cityCode: this.hotList[e].cityCode,
        districtCode: this.hotList[e].districtCode,
        streetCode: this.hotList[e].streetCode
      }
      this.getList()
    },
    /**
     * 确定省市区选择
     */
    confirmRegion() {
      utils.reportEvent('stop_address_list_change', {})
      const region = this.$refs.regionRef.$data
      console.log(region)
      console.log(region.ishot, region.hotIndex)
      if (region.ishot) {
        this.address = region.hotList[region.hotIndex].label
        this.$refs.regionRef.hideRegion()
        this.addressForm = {
          provinceCode: region.hotList[region.hotIndex].provinceCode,
          cityCode: region.hotList[region.hotIndex].cityCode,
          districtCode: region.hotList[region.hotIndex].districtCode,
          streetCode: region.hotList[region.hotIndex].streetCode
        }
      } else {
        const province = region.provinceList[region.regionIndex[0]].text
        const city = region.cityList[region.regionIndex[1]].text
        const district =
          region.districtList && region.districtList[region.regionIndex[2]]
            ? region.districtList[region.regionIndex[2]].text
            : ''

        this.address = `${province}${city}${district}`
        this.$refs.regionRef.hideRegion()
        this.addressForm = {
          provinceCode: region.provinceList[region.regionIndex[0]].value,
          cityCode: region.cityList[region.regionIndex[1]].value,
          districtCode:
            region.districtList && region.districtList[region.regionIndex[2]]
              ? region.districtList[region.regionIndex[2]].value
              : '',
          streetCode: ''
        }
      }
      this.getList()
      // this.resultList = this.allList.filter(item => item.province === province && item.city === city && item.county === district);
      // this.isEmpty = this.resultList && this.resultList.length > 0 ? true : false
      // this.$refs.regionRef.hideRegion();
      // this.changeListMethod()
    },

    /**
     * 取消省市区选择
     */
    cancelRegion() {
      // setTimeout(() => {
      // 	this.setData({
      // 		regionVisible: false
      // 	});
      // }, 100);
    }
  }
}
</script>

<style scoped lang="scss">
.authPrinterTotol {
  width: 100%;
  /* margin: 0 auto 10px; */
  background-color: #fff;
  position: relative;
  padding-top: 80rpx;
  text-align: center;
  overflow: hidden;
}

.closePopup {
  position: absolute;
  right: 20rpx;
  top: 20rpx;
  font-size: 60rpx;
  padding: 0 25rpx;
  color: #ccc;
}

.authText {
  font-size: 36rpx;
  color: #333333;
  margin: 30rpx 0;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  background: #00bd64;
  color: #fff;
  margin: 50rpx auto 80rpx;
}

.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}
.zto-stop-address {
  display: flex;
  flex-direction: column;
  height: 100%;
  .fixed-foot {
    width: 100%;
    background: #ffffff;
    box-shadow: 0px -4px 10px 0px rgba(0, 0, 0, 0.08);
    padding-bottom: env(safe-area-inset-bottom);
    .bottom-button {
      padding: 20rpx 32rpx;
      display: flex;
      align-items: center;
      .copy-btn {
        border-radius: 44rpx;
        background-color: #ffffff;
        border: 1rpx solid #e0e1e3;
        color: #1f2835;
        font-size: 32rpx;
        &:after {
          border: none;
        }
      }
      button {
        width: 100%;
        height: 80rpx;
        line-height: 80rpx;
      }
    }
  }

  .exportBox {
    width: 100%;
    position: relative;
    .watermarkBox {
      position: absolute;
      width: 100%;
      height: 800rpx;
      background-color: transparent;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .watermarkCell {
      background-color: transparent;
      width: 100%;
      opacity: 0.6;
      color: #b7b7b7;
      font-size: 28rpx;
      height: 200rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      transform: rotate(-30deg);
      letter-spacing: 2rpx;
    }
    .tableTr {
      display: flex;
      align-items: center;
      height: 100rpx;
    }
    .tableTh {
      background-color: #eceff4;
      display: flex;
      height: 100rpx;
      align-items: center;
    }
    .province {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 150rpx;
      text-align: center;
    }
    .city {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 80rpx;
      text-align: center;
    }
    .county {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 80rpx;
      text-align: center;
    }
    .street {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 150rpx;
      text-align: center;
    }
    .expressName {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 80rpx;
      text-align: center;
    }
    .arriveFlagStr {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 80rpx;
      text-align: center;
    }
    .reason {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      text-align: center;
      flex: 1;
    }
    .exportWrap {
      position: relative;
      width: 100%;
    }
    .topImg {
      width: 100%;
      display: block;
    }
    .bottomImg {
      width: 100%;
      display: block;
    }
    .topTime {
      position: absolute;
      top: 150rpx;
      left: 0;
      right: 0;
      color: #fff;
      font-size: 24rpx;
      text-align: center;
    }
    .watermarkCell {
      opacity: 0.6;
      color: #b7b7b7;
      font-size: 24rpx;
      height: calc(100% / 3);
      display: flex;
      align-items: center;
      justify-content: center;
      transform: rotate(-30deg);
      letter-spacing: 2rpx;
    }
    .watermarkWrap {
      pointer-events: none;
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: 1;
    }
  }
  .search-result {
    display: flex;
    flex: 1;
    overflow: hidden;
    .search-address-info {
      flex: 1;
      background-color: #ffffff;
      .search-address-info-header {
        padding: 29rpx 32rpx 0 32rpx;
        font-size: 32rpx;
        font-weight: 600;
        color: #1f2835;
      }
      .search-address-info-list {
        .search-address-info-col {
          padding: 36rpx 32rpx;
          border-bottom: 1rpx solid #f5f5f6;
          font-size: 28rpx;
          color: #1f2835;
        }
      }
    }
    .search-province {
      width: 234rpx;
      background-color: #f5f8fc;
      .province-name {
        padding: 38rpx 32rpx;
        font-size: 28rpx;
        color: #5c626c;
        border-bottom: 1rpx solid #f5f5f6;
        &.select {
          background-color: #ffffff;
        }
      }
    }
    .search-address {
      flex: 1;
      overflow-y: auto;
      background-color: #ffffff;
    }
    .search-result-column {
      padding: 20rpx;
      border-radius: 16rpx;
      ::v-deep .uni-collapse-item {
        border-radius: 16rpx;
        background-color: #fff;
        margin: 10rpx 0;
      }
      ::v-deep .uni-collapse {
        border-radius: 16rpx;
        background-color: transparent;
      }
      ::v-deep .uni-collapse-item__title.uni-collapse-item-border {
        border-bottom-color: transparent;
      }
      ::v-deep .uni-collapse-item__title.is-open {
        border-bottom: 1px solid #ebeef5;
      }
      .collapse-title {
        padding: 20rpx;
        font-size: 28rpx;
        font-weight: bold;
        .collapse-num {
          color: #fa5151;
          padding-left: 10rpx;
        }
      }
      .content {
        padding: 10rpx 20rpx;
        .text {
          padding: 10rpx 0;
          font-size: 32rpx;
        }
      }
      font-size: 32rpx;
      color: #333333;
    }
  }
  .updateTime {
    color: #666666;
    font-size: 24rpx;
    padding: 0 24rpx 20rpx 24rpx;
  }
  .tips {
    background-color: #fff5e6;
    padding: 20rpx 28rpx;
    font-size: 24rpx;
    color: #ff9900;
  }
  .search {
    padding: 19rpx 30rpx;
    background-color: #ffffff;
    border-bottom: 1rpx solid #e4e7ed;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .search-area {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      .search-area-left {
        display: flex;
        align-items: center;
      }
      .reset-text {
        color: #3f98f9;
        font-size: 28rpx;
        padding-left: 30rpx;
      }
    }
    .download {
      display: flex;
      align-items: center;
      .download-image {
        width: 30rpx;
        height: 30rpx;
      }
      .dowload-text {
        color: #666666;
        font-size: 28rpx;
        padding-left: 10rpx;
      }
    }
    .search-address {
      padding: 6rpx 24rpx;
      border-radius: 24rpx;
      background-color: #f2f3f5;
      margin-right: 24rpx;
      border: 1rpx solid #f2f3f5;
      &.active {
        background: #e6f0ff;
        border: 1rpx solid #006aff;
        .search-address-text {
          color: #006aff;
        }
      }
      .search-address-text {
        color: #5c626c;
        font-size: 26rpx;
        max-width: 250rpx;
        overflow: hidden;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 1;
      }
      .dropdown-image {
        width: 48rpx;
        height: 24rpx;
      }
    }
  }
}
</style>
