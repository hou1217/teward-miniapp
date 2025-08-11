<template>
  <view class="activityQuoteList">
    <view class="warnTip"
      ><p>根据您每日同一地址+取件类型产生的寄件数量（以当天业务员实际揽收的包裹数量为准），匹配对应单量梯队价格</p>
      <p>
        以下报价为首重1KG，续重0.5KG。计费重量进位规则：首重不足1KG，按1KG计算；续重以0.5KG为计费单位，不足0.5KG，按0.5KG计算
      </p></view
    >
    <view :class="['page-container', !inDiscountBillActivity && 'paddingBottom']">
      <view class="headerwap">
        <view class="city-select" @click="onChooseRegion"
          ><view class="select-text">{{ address || '请选择发货地' }}</view
          ><span :class="'triangle'"></span
        ></view>
        <view class="importBtn" @click="onExcel">下载报价表</view>
      </view>

      <view class="page-tab-view">
        <view class="page-tab" :class="pickUptype === 1 && 'active'" @click="onChangeTab(1)">
          <img
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/1656491531393-数字体验@2x@3x.png"
            class="icon"
          />
          <view>
            <view class="page-tab_title" :class="pickUptype === 1 && 'blue'">当日取报价</view>
            <view class="tab-discrib">下单当天完成上门取件</view>
          </view>
        </view>
        <view class="page-tab" :class="pickUptype === 2 && 'active'" @click="onChangeTab(2)">
          <img src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/image@3x.png" class="icon" />
          <view>
            <view class="page-tab_title" :class="pickUptype === 2 && 'blue'">定时取报价</view>
            <view class="tab-discrib">按预约时间上门取件 </view>
          </view>
        </view>
      </view>
      <view v-if="list.length" scroll-x="true" class="table-container">
        <view class="fixed-view">
          <view class="table-col-left h148 bgColor">目的省市</view>
          <view
            v-for="(item, index) in list"
            :key="index"
            class="table-col-left"
            :class="{ bgColor: index % 2 === 1 }"
            :style="{ '--label-length': item.label.length }"
          >
            {{ item.label }}
          </view>
        </view>
        <scroll-view scroll-x="true">
          <view class="table-header">
            <!-- <view class="table-header-left boldTxt"></view> -->
            <view class="table-header-left boldTxt" style="display: none;">目的省市</view>
            <view class="table-header-right">
              <view style="text-align: center;font-weight: bold;white-space: wrap"
                >首重报价（每天票数阶梯报价如下，单位元）</view
              >
              <view class="table-header-row">
                <view v-for="(item, index) in priceGradeList" :key="index" class="table-header-col boldTxt">{{
                  item
                }}</view>
              </view>
            </view>
            <view class="table-header-right" style="width: 104rpx">
              <view class="table-header-col boldTxt" style="flex-grow: 0;">续重<br />报价</view>
            </view>
          </view>
          <view v-if="list.length > 0" class="table-content">
            <!-- <view class="table-col chooseAddrPicker"></view> -->
            <view style="width: 100%;">
              <view v-for="(item, index) in list" :key="index" class="table-row">
                <view
                  v-if="priceGradeList.length > 0"
                  class="table-col"
                  :class="{ bgColor: index % 2 === 1 }"
                  :style="{ '--label-length': item.label.length }"
                  >{{ item.firstPiecePrice || item.fifthPiecePrice !== null ? item.firstPiecePrice : '' }}</view
                >
                <view
                  v-if="priceGradeList.length > 1"
                  class="table-col"
                  :class="{ bgColor: index % 2 === 1 }"
                  :style="{ '--label-length': item.label.length }"
                  >{{ item.secondPiecePrice || item.secondPiecePrice !== null ? item.secondPiecePrice : '' }}</view
                >
                <view
                  v-if="priceGradeList.length > 2"
                  class="table-col"
                  :class="{ bgColor: index % 2 === 1 }"
                  :style="{ '--label-length': item.label.length }"
                  >{{ item.thirdPiecePrice || item.thirdPiecePrice !== null ? item.thirdPiecePrice : '' }}</view
                >
                <view
                  v-if="priceGradeList.length > 3"
                  class="table-col"
                  :class="{ bgColor: index % 2 === 1 }"
                  :style="{ '--label-length': item.label.length }"
                  >{{ item.forthPiecePrice || item.forthPiecePrice !== null ? item.forthPiecePrice : '' }}</view
                >
                <view
                  v-if="priceGradeList.length > 4"
                  class="table-col"
                  :class="{ bgColor: index % 2 === 1 }"
                  :style="{ '--label-length': item.label.length }"
                  >{{ item.fifthPiecePrice || item.fifthPiecePrice !== null ? item.fifthPiecePrice : '' }}</view
                >
                <view
                  v-if="priceGradeList.length > 5"
                  class="table-col"
                  :class="{ bgColor: index % 2 === 1 }"
                  :style="{ '--label-length': item.label.length }"
                  >{{ item.sixthPiecePrice || item.sixthPiecePrice !== null ? item.sixthPiecePrice : '' }}</view
                >
                <view
                  v-if="item.continuedPrice !== null"
                  class="table-col"
                  :class="{ bgColor: index % 2 === 1 }"
                  :style="{ '--label-length': item.label.length }"
                  >{{ item.continuedPrice }}</view
                >
              </view>
            </view>
          </view>
        </scroll-view>
      </view>
      <view v-else class="empty-view">
        <zto-list-empty :emptyText="address ? '无相关数据' : '请先选择发货地'"></zto-list-empty>
      </view>
    </view>
    <view v-if="!inDiscountBillActivity" class="page-footer" @click="onopenModal">
      <view class="signbtn">立即参与</view>
    </view>
    <van-popup
      :show="popupVisible"
      custom-class="popup"
      position="center"
      @close="onCloseAuthPopup"
      @click-overlay="onCloseAuthPopup"
    >
      <view class="popUp-container">
        <view class="popUp-title">推荐人工号</view>
        <view class="popUp-content"
          >确定参加“中通优惠寄活动”若有推荐人，可填写推荐人的中通工号；若无，可不填直接参与活动</view
        >
        <input v-model="number" class="uni-input" placeholder="输入推荐人工号，如无可不填" />
        <view v-if="!inDiscountBillActivity" class="popUp-btn" @click="onSignUp">立即参与</view>
        <view v-if="inDiscountBillActivity" class="popUp-btn" @click="onSignUp">查看报价</view>
      </view>
    </van-popup>
    <province-city-select
      ref="choiceAddress"
      :hotList="hotList"
      :depth="2"
      @selectHotCity="selectHotCity"
      @selectAddress="selectAddress"
    ></province-city-select>
  </view>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import vanPopup from '@/components/popup/index'
import provinceCitySelect from '@/components/region/provinceCitySelect'
import { cannotArriveListMini } from '@/api/print/print'
import { getDiscountBillPriceApi } from '@/api/activity/index'
import { applyDiscountBillActivityApi, exportDiscountBillPriceApi } from '@/api/discountApi'
// 逻辑代码
export default {
  name: 'activityQuoteList',
  components: {
    vanPopup,
    provinceCitySelect
  },

  data() {
    return {
      options: {},
      pickUptype: 1, // 1.当日， 2.定时
      showBtn: true,
      popupVisible: false,
      number: '',
      resultList: [],
      address: '',
      selectIndex: '',
      addressForm: {
        provinceCode: '',
        cityCode: '',
        districtCode: '',
        streetCode: ''
      },
      hotList: [
        {
          text: '上海',
          label: '上海',
          city: '上海',
          province: '上海',
          provinceCode: '310000',
          cityCode: '310100'
        },
        {
          text: '广州',
          label: '广东省 广州市',
          province: '广东省',
          city: '广州',
          provinceCode: '440000',
          cityCode: '440100'
        },
        {
          text: '深圳',
          label: '广东省 深圳市',
          province: '广东省',
          city: '深圳市',
          provinceCode: '440000',
          cityCode: '440300'
        },
        {
          text: '北京',
          label: '北京',
          province: '北京',
          city: '北京',
          provinceCode: '110000',
          cityCode: '110100'
        },
        {
          text: '杭州',
          label: '浙江省 杭州市',
          province: '浙江省',
          city: '杭州市',
          provinceCode: '330000',
          cityCode: '330100'
        },
        {
          text: '苏州',
          label: '江苏省 苏州市',
          province: '江苏省',
          city: '苏州市',
          provinceCode: '320000',
          cityCode: '320500'
        },
        {
          text: '成都',
          label: '四川省 成都市',
          province: '四川省',
          city: '成都市',
          provinceCode: '510000',
          cityCode: '510100'
        },
        {
          text: '东莞',
          label: '广东省 东莞市',
          province: '广东省',
          city: '东莞市',
          provinceCode: '440000',
          cityCode: '441900'
        }
      ],
      screenW: 750,
      priceGradeList: [],
      dayPickUpPriceList: [], // 当日取报价
      timedPickUpPriceList: [] // 定时取报价
    }
  },
  computed: {
    ...mapGetters(['inDiscountBillActivity']),
    list() {
      if (this.pickUptype === 1) return this.dayPickUpPriceList
      if (this.pickUptype === 2) return this.timedPickUpPriceList
      return []
    }
  },
  onLoad(options) {
    this.options = options
    this.$handleUserLogin(true).then(res => {
      this.initDiscountBillActivityInfo()
      // this.getTableData()
    })
    const systemInfo = uni.getSystemInfoSync()
    this.setData({
      screenW: systemInfo.screenWidth
    })
  },
  methods: {
    ...mapActions(['initDiscountBillActivityInfo']),
    async getTableData() {
      const params = {
        ...this.addressForm,
        viewChannel: this.options.channel === 'ZTKDMINI' ? this.options.channel : ''
      }
      uni.showLoading()
      const res = await getDiscountBillPriceApi(params)
      if (res && res.status) {
        this.dayPickUpPriceList =
          res.result?.dayPickUpPriceList?.map(item => {
            item.label = `${item?.provinceEnd}` || `${item?.cityEnd}` || ''
            return item
          }) || []
        this.priceGradeList = res.result?.priceGradeList || []
        this.timedPickUpPriceList =
          res.result?.timedPickUpPriceList?.map(item => {
            item.label = `${item?.provinceEnd}` || `${item?.cityEnd}` || ''
            return item
          }) || []
      }
      uni.hideLoading()
      console.log(res, 'table data====')
    },
    onChangeTab(index) {
      this.pickUptype = index
      // this.getTableData()
    },
    onCloseAuthPopup() {
      this.popupVisible = false
      this.number = ''
    },
    onSignUp() {},
    applyDiscountBillActivity() {
      applyDiscountBillActivityApi({
        viewChannel: this.options.channel === 'ZTKDMINI' ? this.options.channel : ''
      }).then(res => {
        if (res.status) {
          uni.showToast({
            title: '提交成功',
            icon: 'success',
            mask: true
          })
          setTimeout(() => {
            this.initDiscountBillActivityInfo()
          }, 500)
          const lastPage = getCurrentPages()[getCurrentPages().length - 3]
          lastPage && lastPage.$vm.getDiscountBillActivity && lastPage.$vm.getDiscountBillActivity()
          uni.navigateTo({
            url: '/pagesActivity/freightRecharge/index?from=apply'
          })
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    onApplication() {
      const that = this
      uni.showModal({
        title: '提示',
        content: '确认要参与此次活动吗？',
        cancelColor: '#333333',
        confirmColor: '#006aff',
        success(res) {
          if (res.confirm) {
            that.applyDiscountBillActivity()
          }
        }
      })
    },
    async onopenModal() {
      // 查询登陆情况
      const res = await this.$handleUserLogin()
      if (!res) return
      if (!this.inDiscountBillActivity) {
        this.onApplication()
        return
      }
      uni.navigateTo({
        url: '/pagesActivity/discountList/index'
      })
    },
    async onChooseRegion() {
      // 查询登陆情况
      const res = await this.$handleUserLogin()
      if (!res) return
      this.$refs.choiceAddress.open()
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
        streetCode: this.addressForm.streetCode,
        viewChannel: this.options.channel === 'ZTKDMINI' ? this.options.channel : ''
      }).then(res => {
        if (res.status) {
          // this.allList = res.result.stopList
          uni.hideLoading()
          this.resultList = res.result.stopList
          this.time = res.result.dateStr
          this.isEmpty = !!(res.result.stopList && res.result.stopList.length > 0)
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
    // eslint-disable-next-line no-dupe-keys, vue/no-dupe-keys
    selectHotCity(e) {
      this.address = this.hotList[e].label
      this.selectIndex = ''
      this.addressForm = {
        provinceCode: this.hotList[e].provinceCode,
        cityCode: this.hotList[e].cityCode,
        city: this.hotList[e].city,
        province: this.hotList[e].province
      }
      console.log('热门城市', this.addressForm)
      this.getList()
      this.getTableData()
    },
    selectAddress(e) {
      console.log(e)
      this.address = e.text.join(' ')
      const code = e.code
      const text = e.text
      this.selectIndex = ''
      this.addressForm = {
        provinceCode: code[0] || '',
        cityCode: code[1] || '',
        province: text[0] || '',
        city: text[1] || ''
      }
      this.getList()
      this.getTableData()
    },
    // 导出报价表
    async onExcel() {
      const that = this
      const { provinceCode, cityCode, city, province } = this.addressForm
      if (!provinceCode || !cityCode) {
        uni.showToast({
          title: '请选择发货地',
          icon: 'none',
          mask: true
        })
        return
      }
      const params = {
        provinceCode: String(provinceCode),
        cityCode: String(cityCode),
        city: String(city),
        province: String(province)
      }
      try {
        const { status, message, result } = await exportDiscountBillPriceApi(params)
        if (status && result) {
          const url = decodeURIComponent(result).split('?')[1]
          const query = url.split('&')[1]
          const data = query.split('data=')[1]
          const remoteFileId = JSON.parse(data).remoteFileId
          const file = remoteFileId.split(',')
          let fileEx = ''
          if (file && file.length > 1) {
            fileEx = file[1].split('.').pop()
          } else {
            fileEx = file[0].split('.').pop()
          }
          const fileName = `活动报价-${new Date().getTime()}.${fileEx}`
          uni.hideLoading()
          this.$GDownload
            .downloadFile({
              // #ifdef MP-WEIXIN
              filePath: `${uni.env.USER_DATA_PATH}/${fileName}`,
              // #endif
              url: result, // 下载url
              fileName
            })
            .then(downloadRes => {
              console.log('downloadFile downloadRes', downloadRes)
              // 下载完成后转发
              uni.showModal({
                title: '',
                content: '报价表已导出到excel表格，可分享后查看',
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
          uni.showToast({
            title: message,
            icon: 'none',
            mask: true
          })
        }
      } catch (error) {
        console.log(error)
      }
    }
  }
}
</script>

<style scoped lang="scss">
.activityQuoteList {
  background-color: #ffffff;
  overflow-x: hidden;

  .boldTxt {
    font-weight: bold;
  }
  .warnTip {
    font-size: 24rpx;
    color: #ff9900;
    padding: 20rpx;
    box-sizing: border-box;
    background: #fff5e6;
    line-height: 32rpx;
    background-color: rgba(250, 173, 20, 0.1);
  }
  .headerwap {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding-right: 24rpx;
    box-sizing: border-box;
    margin-top: 24rpx;
    .importBtn {
      font-size: 24rpx;
      font-weight: 600;
      color: #006aff;
    }
  }
  .city-select {
    display: flex;
    align-items: center;
    flex-grow: 1;
    margin: 24rpx 0rpx 0rpx 24rpx;
  }
  .select-text {
    font-size: 28rpx;
    color: #333333;
  }
  .triangle {
    width: 0;
    height: 0;
    border-left: 10rpx solid transparent;
    border-right: 10rpx solid transparent;
    border-top: 12rpx solid #333333;
    border-bottom: 0;
    margin-left: 12rpx;
  }

  .triangle-down {
    width: 0;
    height: 0;
    border-left: 10rpx solid transparent;
    border-right: 10rpx solid transparent;
    border-top: 12rpx solid #333333;
  }

  .page-tab-view {
    margin: 32rpx 24rpx;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }

  .page-tab {
    width: 335rpx;
    height: 106rpx;
    padding: 15rpx 28rpx;
    border-radius: 20rpx;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    background-color: #f8f9fa;
  }

  .active {
    background-color: #e6f0ff;
  }

  .icon {
    width: 46rpx;
    height: 46rpx;
    margin-right: 10rpx;
  }
  .page-tab_title {
    font-size: 28rpx;
    font-weight: 500;
    color: #1f2835;

    &.blue {
      color: #006aff;
    }
  }
  .tab-discrib {
    font-size: 22rpx;
    color: #999da3;
  }
  .table-container {
    margin-bottom: 200rpx;
    display: flex;
    flex-direction: row;
    justify-content: center;
  }
  .table-header {
    height: 148rpx;
    background-color: #f9fafb;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    color: #4b5563;
    font-size: 24rpx;
    flex-shrink: 1;
    flex-grow: 0;
  }
  .fixed-view {
    border: 1rpx solid #f5f5f6;
  }
  .table-header-left {
    width: 165rpx;

    text-align: center;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-top: 1rpx solid #f5f5f6;
  }
  .h148 {
    height: 148rpx;
  }
  .table-header-right {
    background-color: #f9fafb;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    flex-grow: 0;
  }
  .table-header-col {
    min-width: 104rpx;
    text-align: center;
    flex-grow: 1;
  }
  .table-header-row {
    display: flex;
    flex-direction: row;
    align-items: center;
  }
  .table-col-left {
    width: 125rpx;
    height: calc(80rpx + (var(--label-length) / 7) * 1em);
    // min-height: 94rpx;
    display: flex;
    white-space: wrap;
    justify-content: center;
    border-right: 1rpx solid #f5f5f6;
    color: #000000;
    font-size: 23rpx;
    align-items: center;
    flex-grow: 1;
    &.h148 {
      height: 148rpx;
    }
  }
  .table-col {
    min-width: 102rpx;
    height: calc(80rpx + (var(--label-length) / 7) * 1em);
    display: flex;
    white-space: wrap;
    justify-content: center;
    border-right: 1rpx solid #f5f5f6;
    color: #000000;
    font-size: 23rpx;
    align-items: center;
    flex-grow: 1;
  }
  .table-row {
    display: flex;
    flex-direction: row;

    > .table-col:first-child {
      // width: 165rpx;
      flex-grow: 0;
    }
  }
  .table-row:last-child {
    border-bottom: 1rpx solid #f5f5f6;
  }
  .table-content {
    display: flex;
    flex-direction: row;
  }

  .chooseAddrPicker {
    width: 165rpx;
    height: auto;
    display: flex;
    justify-content: center;
    align-items: center;
    border-bottom: 1rpx solid #f5f5f6;
  }

  .bgColor {
    background-color: #f9fafb;
  }

  .page-footer {
    width: 100%;
    height: 158rpx;
    position: fixed;
    bottom: 0;
    background-color: #ffffff;
    display: flex;
    justify-content: center;
  }
  .paddingbottom {
    padding-bottom: 158rpx;
  }
  .signbtn {
    width: 686rpx;
    height: 88rpx;
    border-radius: 453rpx;
    background: linear-gradient(92deg, #ff912a 3%, #f7ac38 57%, #ff8b20 99%);
    box-sizing: border-box;
    border: 1rpx solid;
    border-image: linear-gradient(175deg, rgba(255, 255, 255, 0) 44%, #ffda60 79%);
    box-shadow: 0px 4rpx 10rpx 0rpx rgba(223, 73, 10, 0.48), inset 2rpx 2rpx 2rpx 0rpx rgba(255, 255, 255, 0.45);
    color: #ffffff;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 88rpx;
    text-align: center;
    margin-top: 19rpx;
  }
  .popUp-container {
    width: 630rpx;
    height: 540rpx;
    background-color: #ffffff;
    border-radius: 16rpx;
    padding: 40rpx 60rpx;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .popUp-title {
    color: #1f2835;
    font-size: 32rpx;
    font-weight: 500;
  }
  .popUp-content {
    margin: 30rpx 0;
    color: #1f2835;
    font-size: 30rpx;
    text-align: center;
  }
  .uni-input {
    width: 538rpx;
    height: 112rpx;
    background-color: #f2f3f5;
    border-radius: 20rpx;
    text-align: center;
  }
  .popUp-btn {
    width: 418rpx;
    height: 84rpx;
    border: 2rpx solid #006aff;
    border-radius: 44rpx;
    font-family: PingFang SC;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 38px;
    text-align: center;
    letter-spacing: normal;
    color: #006aff;
    margin-top: 37rpx;
  }
}
.empty-view {
  padding-bottom: 200rpx;
}
</style>
