<template>
  <block>
    <view class="edit-express">
      <!-- 寄件人模块 -->
      <view class="content">
        <view class="address">
          <view class="logo"
            ><image
              class="logo-image"
              src="https://fscdn.zto.com/fs41/M01/12/5F/CgRRbWTr_deAXtQIAAABX6-InYA256.png"
            ></image
          ></view>
          <view class="address-info" @tap.stop.prevent="toEditSend">
            <view class="name ellipsis-1">
              <view v-if="address.sendMan">{{
                address.sendMan + ' ' + (address.sendMobile || address.sendPhone)
              }}</view>
              <view v-else class="tip1">填写寄件地址</view>
            </view>
            <view class="province ellipsis-2">
              <view v-if="address.sendProvince" class="ellipsis-2">{{
                address.sendProvince + address.sendCity + address.sendCounty + address.sendAddress
              }}</view>
              <view v-else class="tip2">点击输入您的寄件地址</view>
            </view>
          </view>
          <view class="y-line"></view>
          <text class="opt" @tap.stop.prevent="toAddressBook">地址簿</text>
        </view>
      </view>
      <!--      <view class="order-type-col">-->
      <!--        <text class="label">合作模式</text>-->
      <!--        <view class="btn-list">-->
      <!--          <view class="btn-list-col" :class="downOrderType === 1 ? 'active' : ''" @tap="choiceOrderType(1)"-->
      <!--            >中通优惠寄</view-->
      <!--          >-->
      <!--          <view class="btn-list-col" :class="downOrderType === 2 ? 'active' : ''" @tap="choiceOrderType(2)"-->
      <!--            >网点线下</view-->
      <!--          >-->
      <!--        </view>-->
      <!--      </view>-->
      <view class="content">
        <view class="address" style="background-color: #FEFAF3;">
          <view class="logo"
            ><image
              class="logo-image"
              src="https://fscdn.zto.com/fs41/M02/12/85/CgRRbWTsDhSATnP_AAADleel4jY168.png"
            ></image
          ></view>
          <view class="address-info" @tap.stop.prevent="onEditRecAddress">
            <view class="name ellipsis-1">
              <view v-if="address.recMan">{{ address.recMan + ' ' + (address.recMobile || address.recPhone) }}</view>
              <view v-else class="tip1">填写收件地址</view>
            </view>
            <view class="province ellipsis-2">
              <view v-if="address.recProvince" class="ellipsis-2">{{
                address.recProvince + address.recCity + address.recCounty + address.recAddress
              }}</view>
              <view v-else class="tip2">点击输入/粘贴至智能填写，自动识别</view>
            </view>
          </view>
          <view class="y-line"></view>
          <text class="opt" @tap.stop.prevent="toReceiveAddressBook">地址簿</text>
        </view>
        <!-- 物品信息及备注 -->
        <view class="remark-box">
          <view class="x-line"></view>
          <view class="info" @tap.stop.prevent="showGoods">
            <text class="label">物品信息及增值服务</text>
            <text class="service name ellipsis-1">
              {{ '1件' }} {{ address.weight / 1000 + 'kg' }} {{ address.title || '' }}
              {{ address.collectionMoney ? '代收' + address.collectionMoney + '元' : '' }}
              {{ address.freightMoney ? '保价' + address.freightMoney + '元' : '' }}
              {{ address.topayMoney ? '到付' + address.topayMoney + '元' : '' }}
            </text>
            <i-icon type="enter" :size="40" color="#999" style="display: flex" />
          </view>
          <view class="x-line"></view>
          <view class="info">
            <text class="label">备注</text>
            <input
              class="remark"
              placeholder="请输入卖家备注"
              placeholder-class="remark-placeholder"
              maxlength="200"
              :value="address.sellerMessage"
              type="text"
              confirm-type="done"
              @input="onInputRemark"
            />
          </view>
        </view>
      </view>
      <view v-if="downOrderType === 1" class="range-type-wrap">
        <text class="label">取件类型</text>
        <view class="range-type-list">
          <view
            class="range-type-col"
            :class="schedulePickUpTimeRangeType === 1 ? 'active' : ''"
            @tap="selectRangeType(1)"
          >
            <view class="range-type-col-title">当日取</view>
            <view class="range-type-col-sub">下单后业务员联系您预约取件时间</view>
            <image
              class="select-top-right-arrow"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/select-top-right-arrow.png"
            />
          </view>
          <view
            class="range-type-col"
            :class="schedulePickUpTimeRangeType > 1 ? 'active' : ''"
            @tap="selectRangeType(2)"
          >
            <view class="range-type-col-title">定时取</view>
            <view class="range-type-col-sub">
              <view>{{ labelText || '请选择上门时间' }}</view>
              <image
                v-if="schedulePickUpTimeRangeType === 2"
                class="right-arrow-icon"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/blue-right-arrow.png"
              />
              <image
                v-else
                class="right-arrow-icon"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/black-right-arrow.png"
              />
            </view>
            <image
              class="select-top-right-arrow"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/select-top-right-arrow.png"
            />
          </view>
        </view>
      </view>
      <!-- 底部固定确认栏 -->
      <view class="submit-bar"><view class="submit-btn" @tap="submitOrder">确认</view></view>
    </view>

    <!-- 省市区选择 -->
    <region
      id="region"
      ref="regionRef"
      :region-txt="region"
      @confirmDate="confirmRegion"
      @cancel="cancelRegion"
    ></region>
    <i-popup
      :show="incrementVisible"
      borderClass="pop-border-radius"
      customClass="pop-important"
      position="center"
      @touchmove.native.stop.prevent="onTouchMove"
      @close="closeIncrementPop"
    >
      <view class="increment-money-pop">
        <view class="increment-money-header">{{
          type === 'daishou' ? '代收' : type === 'baojia' ? '保价' : type === 'daofu' ? '到付' : ''
        }}</view>
        <view class="increment-money-input-volumn">
          <view class="increment-money-box">
            <input
              v-model.trim="money"
              class="increment-money-input"
              placeholder-class="placeholder32"
              type="digit"
              :placeholder="incrementPlaceholder"
            />
            <view class="increment-money-unit">元</view>
          </view>
          <view class="increment-tips">
            {{
              type === 'daishou'
                ? '代收金额最多支持一万元'
                : type === 'baojia'
                ? '保价金额最多支持三万元'
                : type === 'daofu'
                ? '到付金额最多支持200元'
                : ''
            }}
          </view>
        </view>

        <view class="bottom-btn">
          <view class="cancel-btn" @tap="closeIncrementPop">取消</view>
          <view class="confirm-btn" @tap="sureIncrementPop">确认</view>
        </view>
      </view>
    </i-popup>
    <i-popup
      borderStyle="border-radius: 16rpx 16rpx 0 0"
      :show="goodsVisible"
      position="bottom"
      @touchmove.native.stop.prevent="onTouchMove"
      @close="closeGoods"
    >
      <view class="goods-popup">
        <view class="title">
          <text>物品信息及增值服务</text>
          <i-icon class="close-btn" type="close" color="#333" :size="40" @tap.native.stop.prevent="closeGoods" />
        </view>
        <view class="goods-type">
          <view class="label">物品信息</view>
          <view class="goods-type-list">
            <view
              v-for="(item, index) in goodsTypeList"
              :key="index"
              :class="currentGoodsType === index ? 'goods-type-item-selected' : 'goods-type-item'"
              :data-index="index"
              @tap.stop.prevent="onChangeGoodsType"
            >
              {{ item }}
            </view>
          </view>
          <input
            v-if="currentGoodsType === 5"
            class="goods-type-input"
            maxlength="25"
            placeholder="请输入物品类型"
            placeholder-class="tip1"
            :focus="otherGoodsTypeFocus"
            :value="address.title"
            type="text"
            confirm-type="done"
            @blur="onBlurOtherGoodsType"
          />
        </view>
        <view style="background-color: #fff">
          <view class="input">
            <text class="label">包裹（订单数量）</text>
            <view><text style="width: 30rpx">1件</text></view>
          </view>

          <view class="input">
            <text class="label">重量</text>
            <view class="value">
              <view v-if="!typelook" class="stepper">
                <text :class="minWeightStatus" data-type="weight" @tap="bindMinus">-</text>
                <input
                  placeholder="请输入"
                  placeholder-class="remark-placeholder"
                  type="digit"
                  maxlength="6"
                  :value="changeAddress.weight / 1000"
                  @blur="onBlurWeight"
                />
                <!-- <input type="number" bindchange="bindManual" value="{{nums}}"/> -->
                <text :class="maxWeightStatus" data-type="weight" @tap="bindPlus">+</text>
              </view>
              <text style="width: 30rpx">kg</text>
            </view>
          </view>
          <view class="x-line"></view>
        </view>
        <view v-if="daishouMoney || baojiaMoney || daofuMoney" class="increment-info">
          <view class="label">增值服务<view class="trangle"></view></view>
          <view class="increment-list">
            <view v-if="daishouMoney" class="increment-column" @tap.stop="showPop('daishou')">
              <view class="increment-column-info">
                <view class="increment-column-left">代收货款</view>
                <view class="increment-column-right">
                  <text :class="daofuMoney ? 'placeholder' : daishouMoney ? '' : 'placeholder'">
                    {{ daofuMoney ? '不可选' : daishouMoney ? daishouMoney : '代收货款金额' }}
                  </text>
                  <uni-icons type="right" color="#999999" size="15"></uni-icons>
                </view>
              </view>
              <view v-if="daofuMoney" class="increment-column-tips">代收货款与到付不能同时存在</view>
            </view>
            <view v-if="daofuMoney" class="increment-column" @tap.stop="showPop('daofu')">
              <view class="increment-column-info">
                <view class="increment-column-left">到付</view>
                <view class="increment-column-right">
                  <text :class="daishouMoney || baojiaMoney ? 'placeholder' : daofuMoney ? '' : 'placeholder'">
                    {{ daishouMoney || baojiaMoney ? '不可选' : daofuMoney ? daofuMoney : '到付金额' }}
                  </text>
                  <!-- <text>{{daofuMoney ? daofuMoney : '到付金额'}}</text> -->
                  <uni-icons type="right" color="#999999" size="15"></uni-icons>
                </view>
              </view>
              <view v-if="daishouMoney || baojiaMoney" class="increment-column-tips"
                >到付与代收货款、保价不能同时存在</view
              >
            </view>
            <view v-if="baojiaMoney" class="increment-column" @tap.stop="showPop('baojia')">
              <view class="increment-column-info">
                <view class="increment-column-left">保价</view>
                <view class="increment-column-right">
                  <text :class="daofuMoney ? 'placeholder' : baojiaMoney ? '' : 'placeholder'">
                    {{ daofuMoney ? '不可选' : baojiaMoney ? baojiaMoney : '代收货款金额' }}
                  </text>
                  <!-- <text>保价金额</text> -->
                  <uni-icons type="right" color="#999999" size="15"></uni-icons>
                </view>
              </view>
              <view v-if="daofuMoney" class="increment-column-tips">保价与到付不能同时存在</view>
            </view>
          </view>
        </view>
        <view class="confirm-btn"><view class="confirm" @tap.stop.prevent="onConfirm">确认</view></view>
      </view>
    </i-popup>
    <zto-time-picker
      v-if="timePickerVisible"
      :list="timeList"
      :default="defaultTime"
      @timeSelect="timeSelect"
      @close="closeTimePicker"
    ></zto-time-picker>
  </block>
</template>

<script>
import dayjs from 'dayjs'
import iIcon from '@/components/icon/index'
import iPopup from '@/components/popup/index'
import region from '@/components/region/region'
import { isBlank, isMobileOrTelAndVirtualTel, validateAddress, changeTel } from '@/utils/util'
import { selectOrderInfoV2 } from '@/api/print/print'
import { batchAnalysisAddressEnhancedApi } from '@/api/address'
import { storeOrderUpdateApi } from '@/api/shortVersion'
import ZtoTimePicker from '@/components/zto-time-picker/zto-time-picker.vue'
import {
  canSupportTwoHourOrderApi,
  getDiscountBillActivityApi,
  batchPreTakeBillApi,
  batchPreTakeBillResultApi
} from '@/api/billActivity/activityApi'

const app = getApp()
const DAILY_ENUMS = {
  TODAY: 1, // 今天
  TOMORROW: 2 // 定时取
}
export default {
  components: {
    ZtoTimePicker,
    iIcon,
    iPopup,
    region
  },
  data() {
    return {
      goodsTypeList: ['文件', '数码产品', '生活用品', '服饰', '食品', '其他'],
      currentGoodsType: 2,
      otherGoodsType: '',
      otherGoodsTypeFocus: false,
      regionErrorTip: false,

      /**
       * 传递过来的地址信息
       */
      address: {
        weight: '',
        recProvince: '',
        recCity: '',
        recCounty: '',
        recAddress: '',
        recMan: '',
        recMobile: '',
        collectionMoney: '',
        title: '',
        sellerMessage: '',
        sendMan: '',
        sendMobile: '',
        sendPhone: '',
        sendProvince: '',
        sendCity: '',
        sendCounty: '',
        sendAddress: '',
        recPhone: ''
      },

      /**
              /**
               * 省市区选择器的值
               */
      region: '请选择省-市-区',

      /**
       * 省市区选择是否可见
       */
      regionVisible: false,

      /**
       * 是否可以确认
       */
      canConfirm: false,

      /**
       * 是否打开物品信息弹窗
       * * */
      goodsVisible: false,

      /**
       * 是否展示文案‘请确保已在网点开通此服务’
       * * */
      showCodHelpTips: false,

      nameErrorTip: '',
      phoneErrorTip: '',
      minWeightStatus: '',
      maxWeightStatus: '',
      nameLabel: '',
      addressLabel: '',
      typelook: '',
      changeAddress: {},
      daishouMoney: '',
      baojiaMoney: '',
      daofuMoney: '',
      money: '',
      incrementVisible: false,
      type: '',
      incrementPlaceholder: '',
      listItem: {},
      downOrderType: '',
      schedulePickUpTimeRangeType: '',
      pickupOptionDateType: '',
      timeRangeList: [],
      timeList: [],
      days: [
        {
          value: DAILY_ENUMS.TODAY,
          label: '今天'
        },
        {
          value: DAILY_ENUMS.TOMORROW,
          label: '明天'
        }
      ],
      defaultTime: [],
      labelText: '',
      timePickerVisible: false,
      inDiscountBillActivity: false
    }
  },
  computed: {
    calTimes() {
      return this.timeRangeList
        .filter(item => ![1, 2].includes(item.rangeCode))
        .map(item => {
          const strs = item.rangeDesc.split('-')
          return {
            min: strs[0],
            max: strs[1],
            label: item.rangeDesc,
            value: item.rangeCode
          }
        })
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // console.log('options.list', options.list)
    const address = JSON.parse(options.list) // 获取 region 组件
    this.listItem = address
    this.getDiscountBillActivity()
    // this.region = this.$mp.page.selectComponent('#region');
    this.getOrderDetail(address)
  },
  onShow() {
    const pages = getCurrentPages()
    const currPage = pages[pages.length - 1]
    if (currPage.data.address == undefined || currPage.data.address == '') {
    } else {
      this.address = { ...currPage.data.address }
      this.changeAddress = { ...currPage.data.address }
      console.log(this.address)
      this.canSupportTwoHourOrder()
    }
  },
  methods: {
    closeTimePicker() {
      this.timePickerVisible = false
    },
    getTimeText() {
      console.log('getTimeText====>', this.timeList)
      console.log('getTimeText====>', this.defaultTime)
      if (this.defaultTime && this.defaultTime.length > 0) {
        const dayLabel = this.timeList.find(item => item.value === this.defaultTime[0])
        const timeLabel = dayLabel.children.find(i => i.value === this.defaultTime[1])
        return `${dayLabel.label}${timeLabel.label}`
      }
      return ''
    },
    selectRangeType(index) {
      this.schedulePickUpTimeRangeType = index
      if (index !== 2) return
      this.timePickerVisible = true
    },
    choiceOrderType(index) {
      if (this.downOrderType === index) return
      this.downOrderType = index
      if (index === 1) {
        this.$nextTick(() => {
          this.$set(this.address, 'daishouMoney', '')
          this.$set(this.address, 'baojiaMoney', '')
          this.$set(this.address, 'daofuMoney', '')
          this.$forceUpdate()
        })
      }
    },
    timeSelect(e) {
      console.log(e)
      this.$nextTick(() => {
        this.defaultTime = e
        this.pickupOptionDateType = e[0]
        this.schedulePickUpTimeRangeType = e[1].split('-')[1]
        this.labelText = this.getTimeText()
        this.timePickerVisible = false
      })
    },
    canSupportTwoHourOrder() {
      canSupportTwoHourOrderApi({
        receiveList: [],
        sender: {
          name: this.address.sendMan,
          phone: this.address.sendMobile || this.address.sendPhone,
          province: this.address.sendProvince,
          city: this.address.sendCity,
          district: this.address.sendCounty,
          address: this.address.sendAddress
        }
      }).then(res => {
        if (res.status) {
          const result = res.result || {}
          this.timeRangeList = result.twoHourRangeList || []
          this.timeList = []
          const today = dayjs(new Date()).format('YYYY-MM-DD')
          const tomorrow = dayjs(new Date())
            .add(1, 'd')
            .format('YYYY-MM-DD')
          const rt = this.days.map(item => {
            const prefix = item.value === DAILY_ENUMS.TODAY ? today : tomorrow
            const children = this.calTimes.filter(t => {
              const now = dayjs(new Date())
              const start = dayjs(`${prefix} ${t.min}:00`, 'YYYY-MM-DD HH:mm:ss')
              return now.isBefore(start)
            })
            if (children.length > 0 && item.value === DAILY_ENUMS.TODAY)
              children.unshift({ label: '2小时内', value: 2 })
            return {
              ...item,
              children: children.map($0 => ({
                ...$0,
                value: `${item.value}-${$0.value}`
              }))
            }
          })
          this.timeList = rt
          console.log(' this.timeList===>', this.timeList)
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    getDiscountBillActivity() {
      getDiscountBillActivityApi({}).then(res => {
        console.log('getDiscountBillActivityApi ===>', res)
        if (res.status) {
          this.inDiscountBillActivity = !!res.result
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
          this.inDiscountBillActivity = false
        }
      })
    },
    onEditRecAddress() {
      const rec = {
        address: this.address.recAddress,
        city: this.address.recCity,
        district: this.address.recCounty,
        name: this.address.recMan,
        phone: this.address.recMobile || this.address.recPhone,
        province: this.address.recProvince
      }
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=10&address=${encodeURIComponent(JSON.stringify(rec))}`
      })
    },
    /**
     * 跳转到收件人地址簿页面
     */
    toReceiveAddressBook() {
      uni.navigateTo({
        url: '/pagesActivity/receiveAddressBook/receiveAddressBook?mode=9'
      })
    },
    clearIncrementPop() {
      if (this.type === 'daishou') {
        this.daishouMoney = ''
      } else if (this.type === 'daofu') {
        this.daofuMoney = ''
      } else if (this.type === 'baojia') {
        this.baojiaMoney = ''
      }
      this.closeIncrementPop()
    },
    sureIncrementPop() {
      if (this.type === 'daishou') {
        if (!this.money || parseFloat(this.money) < 1 || parseFloat(this.money) > 10000) {
          uni.showToast({
            title: '代收金额需为1~10000元',
            icon: 'none',
            mask: true
          })
          return
        }
        this.daishouMoney = this.money
      } else if (this.type === 'daofu') {
        if (!this.money || parseFloat(this.money) < 1 || parseFloat(this.money) > 200) {
          uni.showToast({
            title: '到付金额需为1~200元',
            icon: 'none',
            mask: true
          })
          return
        }
        this.daofuMoney = this.money
      } else if (this.type === 'baojia') {
        if (!this.money || parseFloat(this.money) < 1 || parseFloat(this.money) > 30000) {
          uni.showToast({
            title: '保价金额需为1~30000元',
            icon: 'none',
            mask: true
          })
          return
        }
        this.baojiaMoney = this.money
      }
      this.closeIncrementPop()
    },
    showPop(type) {
      this.type = type
      if (
        ((type === 'daishou' || type === 'baojia') && this.daofuMoney) ||
        (type === 'daofu' && (this.daishouMoney || this.baojiaMoney))
      ) {
        return
      }
      if (type === 'daishou') {
        this.money = this.daishouMoney
        this.incrementPlaceholder = '请输入1-10000（仅保留2位小数）'
      } else if (type === 'daofu') {
        this.money = this.daofuMoney
        this.incrementPlaceholder = '请输入1-200（仅保留2位小数）'
      } else if (type === 'baojia') {
        this.money = this.baojiaMoney
        this.incrementPlaceholder = '请输入1-30000之间的整数'
      }
      this.incrementVisible = true
    },
    closeIncrementPop() {
      this.money = ''
      this.incrementVisible = false
    },
    // 获取订单详情
    async getOrderDetail(list) {
      try {
        const res = await selectOrderInfoV2({
          id: list.kdgjOrderId,
          shopId: list.shopId
        })

        if (res.status) {
          const address = res.result.orderInfo
          this.setData({
            address: { ...res.result.goodsInfo[0], ...res.result.orderInfo },
            region:
              address.recProvince && address.recCity && address.recCounty
                ? `${address.recProvince}-${address.recCity}-${address.recCounty}`
                : '请选择省-市-区'
          })
          console.log(this.address)
          this.setData({
            'address.weight': this.address.weight > 0 ? parseFloat(this.address.weight) : 1000,
            'address.collectionMoney': this.address.collectionMoney ? this.address.collectionMoney : null,
            'address.freightMoney': this.address.freightMoney ? this.address.freightMoney : null,
            'address.topayMoney': this.address.topayMoney ? this.address.topayMoney : null
          })
          console.log(this.address.collectionMoney)
          console.log(this.address.freightMoney)
          console.log(this.address.topayMoney)
          this.downOrderType = this.address.downOrderType
          this.schedulePickUpTimeRangeType = this.address.pickupTimeType
          if (this.address.pickupTimeType > 2) {
            this.defaultTime = []
          }
          this.pickupOptionDateType = this.address.pickupOptionDateType
          this.canSupportTwoHourOrder()
        }
      } catch (err) {
        console.warn('订单详情', err)
      }
    },

    /**
     * 选择省市区
     */
    getRegionData() {
      this.$refs.regionRef.showRegion()
      this.setData({
        regionVisible: true
      })
    },

    /**
     * 取消省市区选择
     */
    cancelRegion() {
      setTimeout(() => {
        this.setData({
          regionVisible: false
        })
      }, 100)
    },

    /**
     * 确定省市区选择
     */
    confirmRegion() {
      const region = this.$refs.regionRef.$data
      const province = region.provinceList[region.regionIndex[0]].text
      const city = region.cityList[region.regionIndex[1]].text
      const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]].text : ''
      this.setData(
        {
          region: `${province}-${city}-${district}`,
          'address.recProvince': province,
          'address.recCity': city,
          'address.recCounty': district,
          regionErrorTip: null
        },
        () => {
          this.$refs.regionRef.hideRegion()
          this.validateCanConfirm()
        }
      )
    },

    /**
     * 定位
     */
    locationAddress() {
      uni.chooseLocation({
        success: res => {
          batchAnalysisAddressEnhancedApi({
            text: res.address
          })
            .then(res => {
              if (res.status && res.result && Array.isArray(res.result) && res.result.length > 0) {
                const temp = res.result[0]
                let regionErrorTip
                this.setData(
                  {
                    regionErrorTip: (regionErrorTip = validateAddress(temp.province, temp.city, temp.district))
                      ? `请选择正确的${regionErrorTip}信息`
                      : null,
                    region:
                      temp.province && temp.city && temp.district
                        ? `${temp.province}-${temp.city}-${temp.district}`
                        : '请选择省-市-区',
                    'address.recProvince': temp.province,
                    'address.recCity': temp.city,
                    'address.recCounty': temp.district,
                    'address.recAddress': temp.address
                  },
                  () => {
                    this.validateCanConfirm()
                  }
                )
              }
            })
            .catch(err => {
              uni.showToast({
                title: '定位失败，请重试',
                icon: 'none',
                mask: true
              })
              console.warn('智能解析失败', err)
            })
        }
      })
    },

    /**
     * 校验是否可以确认
     */
    validateCanConfirm() {
      if (this.validateAddress(this.address)) {
        this.setData({
          canConfirm: true
        })
      } else {
        this.setData({
          canConfirm: false
        })
      }
    },

    /**
     * 输入时动态校验
     */
    validateAddress(address) {
      if (isBlank(address.recMan)) {
        return false
      }

      if (isBlank(address.recMobile)) {
        return false
      }

      if (isBlank(address.recProvince) || isBlank(address.recCity) || isBlank(address.recCounty)) {
        return false
      }

      if (isBlank(address.recAddress)) {
        return false
      }

      return true
    },

    /**
     * 监听详细地址输入
     */
    listenAddress(e) {
      this.setData(
        {
          'address.recAddress': e.detail.value
        },
        () => {
          this.validateCanConfirm()
        }
      )
    },

    /**
     * 监听姓名输入
     */
    listenName(e) {
      this.setData(
        {
          'address.recMan': e.detail.value,
          nameErrorTip: !isBlank(e.detail.value) ? null : '请输入姓名'
        },
        () => {
          this.validateCanConfirm()
        }
      )
    },

    /**
     * 监听电话输入
     */
    listenPhone(e) {
      var tmp = e.detail.value.replace(/[^0-9-\*]/g, '')
      this.setData(
        {
          'address.recMobile':
            app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit
              ? changeTel(tmp)
              : tmp,
          phoneErrorTip: !isBlank(tmp) ? null : '请输入手机号'
        },
        () => {
          this.validateCanConfirm()
        }
      )
    },

    onBlurPhone(e) {
      var phone = e.detail.value.replace(/\D/g, '')
      var tmp = /^[1][3-9]\d{9}$/
      var reg = new RegExp(tmp, 'g')

      if (reg.exec(phone)) {
        this.setData({
          'address.recMobile': phone,
          phoneErrorTip: null
        })
      }
    },

    // 打开物品信息弹窗
    showGoods() {
      uni.navigateTo({
        url: `/pagesPackage/objectInfo/objectInfo?from=editExpress&downOrderType=${
          this.downOrderType
        }&address=${encodeURIComponent(JSON.stringify(this.address))}`
      })
    },

    // 关闭物品信息弹窗
    closeGoods() {
      console.log(this.address)
      console.log(this.changeAddress)
      this.setData({
        goodsVisible: false
      })
    },

    // 包裹件数，重量减
    bindMinus(e) {
      var type = e.currentTarget.dataset.type
      var nums = this.changeAddress.weight / 1000

      if (nums > 1) {
        nums--
      } else {
        return
      }

      this.setNumsData(nums, type)
    },

    // 包裹件数,重量加
    bindPlus(e) {
      var type = e.currentTarget.dataset.type
      var nums = this.changeAddress.weight / 1000

      if (nums < 100) {
        nums++
      } else {
        return
      }

      this.setNumsData(nums, type)
    },

    // 数量改变设置
    setNumsData(nums, text) {
      var minStatus = 'normal'
      var maxStatus = 'normal'

      if (nums <= 1) {
        nums = 1
        minStatus = 'disabled'
      }

      if (text === 'weight') {
        if (nums >= 100) {
          nums = 100
          maxStatus = 'disabled'
        }
        this.$nextTick(() => {
          this.setData({
            'changeAddress.weight': nums * 1000,
            minWeightStatus: minStatus,
            maxWeightStatus: maxStatus
          })
        })
      }
    },

    onBlurWeight(e) {
      console.log(e)
      let weight

      if (/^[0-9]{0,}(.[0-9]{1})$/g.test(e.detail.value)) {
        weight = +parseFloat(e.detail.value).toFixed(1)
      } else if (/^[0-9]{0,}(.[0-9]{2,})$/g.test(e.detail.value)) {
        weight = +parseFloat(e.detail.value).toFixed(2)
      } else {
        weight = parseInt(e.detail.value)
      }

      if (weight == null || weight <= 0 || weight > 100) {
        uni.showToast({
          title: '重量需为1~100kg',
          icon: 'none',
          mask: true
        })
      }

      this.setData({
        'changeAddress.weight': weight * 1000 || 1000
      })
    },

    codHelp(e) {
      uni.showToast({
        title: '此服务需先由网点为您开通，具体请咨询对应网点',
        icon: 'none',
        mask: true
      })
    },

    // 代收金额输入时触发,如果有值就展示代收货款提示文案
    onInputCod(e) {
      const showCodHelpTips = e.detail.value.length > 0

      if (showCodHelpTips != this.showCodHelpTips) {
        this.setData({
          showCodHelpTips
        })
      }
    },

    onBlurCod(e) {
      let cod

      if (/^[0-9]{0,}(.[0-9]{1,})$/g.test(e.detail.value)) {
        cod = +parseFloat(e.detail.value).toFixed(1)
      } else {
        cod = parseInt(e.detail.value)
      }

      if (cod != null && (cod <= 0 || cod > 10000)) {
        uni.showToast({
          title: '代收金额需为1~10000元',
          icon: 'none',
          mask: true
        })
      }

      this.setData({
        'changeAddress.collectionMoney': cod || null
      })
    },

    onBlurOtherGoodsType(e) {
      this.setData({
        'changeAddress.title': e.detail.value
      })
    },

    onChangeGoodsType(e) {
      const index = e.currentTarget.dataset.index
      this.setData({
        currentGoodsType: index,
        'changeAddress.title': index === 5 ? '' : this.goodsTypeList[index],
        otherGoodsTypeFocus: true
      })
    },
    /**
     * 选择物品信息
     */
    chooseGoodsInfo(e) {
      const address = this.address
      address.title = e.goodsType
      address.weight = e.weight
      address.goodsType = e.goodsType
      address.packageCount = e.packageCount

      address.collectionMoney = e.daishouMoney
      address.freightMoney = e.baojiaMoney
      address.topayMoney = e.daofuMoney
      address.packageCartonId = e.packageCartonId
      address.packageCartonTxt = e.packageCartonTxt
      let remark = address.sellerMessage || ''
      const pinStr = '(纸箱+泡沫箱)'
      if (remark.indexOf(pinStr) !== -1) {
        const jieStr = this.removeBeforeSubstring(remark, pinStr)
        if (e.packageCartonId) {
          remark = `${e.packageCartonTxt} ${jieStr}`
        } else {
          remark = jieStr
        }
      } else if (e.packageCartonId) {
        remark = `${e.packageCartonTxt} ${remark}`
      }
      address.sellerMessage = remark

      this.$nextTick(() => {
        this.setData({
          address
        })
      })
    },
    removeBeforeSubstring(str, substr) {
      return str.includes(substr) ? str.slice(str.indexOf(substr) + substr.length) : str
    },
    // 物品信息提交
    onConfirm() {
      const weight = this.changeAddress.weight / 1000
      const cod = this.changeAddress.collectionMoney
      const goodsType = this.currentGoodsType
      this.changeAddress.collectionMoney = this.daishouMoney
      this.changeAddress.freightMoney = this.baojiaMoney
      this.changeAddress.topayMoney = this.daofuMoney
      if (weight == null || weight <= 0 || weight > 100) {
        uni.showToast({
          title: '重量需为1~100kg',
          icon: 'none',
          mask: true
        })
        return
      }

      if (
        (this.address.collectionMoney && !this.daishouMoney) ||
        (this.address.freightMoney && !this.baojiaMoney) ||
        (this.address.topayMoney && !this.daofuMoney)
      ) {
        uni.showToast({
          title: '编辑订单不能消除增值服务',
          icon: 'none',
          mask: true
        })
        return
      }

      if (goodsType === 5 && isBlank(this.changeAddress.title)) {
        uni.showToast({
          title: '物品类型不能为空',
          icon: 'none',
          mask: true
        })
        return
      }
      console.log(this.address)
      console.log(this.changeAddress)
      this.setData({
        address: this.changeAddress
      })
      console.log(this.address)
      this.closeGoods()
    },

    // 填写寄件人
    toEditSend() {
      const send = {
        address: this.address.sendAddress,
        city: this.address.sendCity,
        district: this.address.sendCounty,
        isDefault: false,
        name: this.address.sendMan,
        phone: this.address.sendMobile || this.address.sendPhone,
        province: this.address.sendProvince
      }
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=9&address=${encodeURIComponent(JSON.stringify(send))}`
      })
    },

    // 跳转到寄件人地址簿
    toAddressBook() {
      uni.navigateTo({
        url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=4`
      })
    },

    /**
     * 绑定用户输入的备注
     */
    onInputRemark(e) {
      this.setData({
        'address.sellerMessage': e.detail.value
      })
    },

    // 编辑订单提交
    async submitOrder() {
      const address = this.address
      console.log(address)

      if (this.nameErrorTip) {
        uni.showToast({
          title: '请核对收件人姓名',
          icon: 'none',
          mask: true
        })
        return
      }

      if (this.phoneErrorTip || !isMobileOrTelAndVirtualTel(address.recMobile || address.recPhone)) {
        uni.showToast({
          title: '请核对收件人手机号',
          icon: 'none',
          mask: true
        })
        return
      }

      if (!address.recAddress) {
        uni.showToast({
          title: '请输入收件人的详细地址',
          icon: 'none',
          mask: true
        })
        return
      }

      if (address.recAddress.length < 4) {
        uni.showToast({
          title: '详细地址必须在4-50个汉字之间',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (this.downOrderType === 1 && !this.schedulePickUpTimeRangeType) {
        uni.showToast({
          title: '"中通优惠寄"订单请选择取件类型',
          icon: 'none',
          mask: true
        })
        return
      }
      if (this.downOrderType === 1 && this.schedulePickUpTimeRangeType === 2 && !this.pickupOptionDateType) {
        uni.showToast({
          title: '"中通优惠寄"订单定时取，请选择时间。',
          icon: 'none',
          mask: true
        })
        return
      }
      const increment = {
        collectionMoney: address.collectionMoney ? address.collectionMoney.toString() : null, // 代收金额
        topayMoney: address.topayMoney ? address.topayMoney.toString() : null, // 到付金额
        freightMoney: address.freightMoney ? address.freightMoney.toString() : null // 报价金额
      }
      const receiveObj = {
        receiver: {
          name: address.recMan,
          phone: address.recMobile || address.recPhone,
          province: address.recProvince,
          city: address.recCity,
          district: address.recCounty,
          address: address.recAddress
        },
        remark: address.sellerMessage,
        weight: address.weight / 1000,
        goodsList: [
          {
            name: address.title,
            detail: this.listItem.goodInfos?.[0]?.skuPropertiesName,
            num: address.num
          }
        ],
        increment
      }
      const senderObj = {
        name: address.sendMan,
        phone: address.sendMobile || address.sendPhone,
        province: address.sendProvince,
        city: address.sendCity,
        district: address.sendCounty,
        address: address.sendAddress
      }
      const params = {
        receive: receiveObj,
        sender: senderObj,
        kdgjOrderId: address.orderId,
        downOrderType: this.downOrderType,
        schedulePickUpTimeRangeType: this.schedulePickUpTimeRangeType,
        pickupOptionDateType: this.pickupOptionDateType
      }
      uni.showLoading({
        title: '保存订单',
        mask: true
      })
      const res = await storeOrderUpdateApi(params)
      console.log('storeOrderUpdateApi===>', res)
      if (res.status) {
        if (this.downOrderType === 1) {
          try {
            const billResult = await this.batchPreTakeBill()
            if (billResult) {
              uni.hideLoading({ noConflict: true })
              const errorList = billResult?.errorList || []
              const errMsgList = errorList.filter(item => item.message.indexOf('预充运费余额不足') > -1)
              console.log(errMsgList)
              if (errMsgList && errMsgList.length > 0) {
                uni.showModal({
                  title: '“管家钱包-预充运费”余额不足',
                  content: '当前参与的“中通优惠寄”活动，需钱包“预充运费”余额充足才可打单发货，现在去充值？',
                  cancelText: '取消',
                  confirmText: '去充值',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success: res => {
                    if (res.confirm) {
                      //
                      uni.navigateTo({
                        url: '/pagesActivity/freightRecharge/index'
                      })
                    } else if (res.cancel) {
                    }
                  }
                })
                return
              }
              if (errorList.length > 0) {
                uni.showToast({
                  title: '取号失败',
                  icon: 'none',
                  mask: true
                })
                return
              }
            } else {
              uni.hideLoading({ noConflict: true })
              uni.showToast({
                title: '取号失败',
                icon: 'none',
                mask: true
              })
              return
            }
          } catch (e) {
            uni.hideLoading({ noConflict: true })
            uni.showToast({
              title: '取号失败',
              icon: 'none',
              mask: true
            })
            return
          }
        }
        uni.hideLoading({ noConflict: true })
        const pages = getCurrentPages()
        const prevPage = pages[pages.length - 2]
        prevPage.$vm.refreshData()
        uni.navigateBack({
          delta: 1
        })
      } else {
        uni.hideLoading({ noConflict: true })
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
      }
    },
    /**
     * 优惠寄提前取号
     * @param
     */
    async batchPreTakeBill() {
      let taskCode
      const res = await batchPreTakeBillApi({
        headQuarterPrint: true,
        takeBillType: 1,
        orderPlatformId: 'LocalStore',
        orderIds: [this.address.orderId]
      })
      if (res.status) {
        taskCode = res.result.taskCode
      } else if (e.statusCode === 802 || e.statusCode === '802') {
        uni.showModal({
          title: '“管家钱包-预充运费”余额不足',
          content: '当前参与的“中通优惠寄”活动，需钱包“预充运费”余额充足才可打单发货，现在去充值？',
          cancelText: '取消',
          confirmText: '立即充值',
          cancelColor: '#999DA3',
          confirmColor: '#006AFF',
          success: res => {
            if (res.confirm) {
              // 跳转充值
            } else if (res.cancel) {
            }
          }
        })
        return
      }
      if (!taskCode) return
      return await new Promise((resolve, reject) => {
        let times = 1
        const interval = setInterval(() => {
          if (times > 60) {
            clearInterval(interval)
            resolve()
          }
          batchPreTakeBillResultApi({ taskCode, times })
            .then(printRes => {
              if (printRes.result) {
                clearInterval(interval)
                resolve(printRes.result)
              }
            })
            .catch(err => {
              if (!err) return
              // 监控1分钟
              if ([16006, 16003].includes(err.statusCode)) {
                clearInterval(interval)
                resolve()
              }
            })
          times += 1
        }, 1000)
      })
    },
    onTouchMove() {}
  }
}
</script>
<style lang="scss" scoped>
.range-type-wrap {
  padding: 30rpx;
  border-radius: 20rpx;
  background: #ffffff;
  margin-top: 20rpx;
  width: 650rpx;
  margin: auto;
  .range-type-list {
    padding-top: 6rpx;
    .range-type-col {
      padding: 23rpx 32rpx;
      border-radius: 20rpx;
      border: 2rpx solid #d8e0e7;
      margin-top: 18rpx;
      position: relative;
      display: flex;
      align-items: center;
      &.active {
        background-color: #f4faff;
        border: 2rpx solid #006aff;
        .range-type-col-title {
          color: #006aff;
        }
        .range-type-col-sub {
          color: #006aff;
        }
        .select-top-right-arrow {
          display: block;
        }
      }
      .select-top-right-arrow {
        position: absolute;
        top: 0;
        right: 0;
        width: 50rpx;
        height: 42rpx;
        display: none;
      }
      .range-type-col-title {
        font-size: 28rpx;
        font-weight: 600;
        color: #1f2835;
        padding-right: 40rpx;
      }
      .range-type-col-sub {
        font-size: 28rpx;
        color: #7f8a96;
        flex: 1;
        display: flex;
        align-items: center;
        .right-arrow-icon {
          width: 20rpx;
          height: 20rpx;
        }
      }
    }
  }
}
.order-type-col {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 650rpx;
  margin: 0 0 20rpx 0;
  margin: auto;
  padding: 30rpx;
  border-radius: 20rpx;
  background: #ffffff;
  .label {
    color: #333;
    font-size: 28rpx;
  }
}
.btn-list {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  .btn-list-col {
    padding: 8rpx 32rpx;
    font-size: 24rpx;
    color: #1f2835;
    border-radius: 351px;
    background: #f2f3f5;
    margin-left: 20rpx;
    &.active {
      background: #e6f0ff;
      font-size: 24rpx;
      font-weight: 500;
      color: #006aff;
    }
  }
}
.trangle {
  width: 0px;
  height: 0px;
  border-bottom: 24rpx solid #f7fbff;
  border-left: 22rpx solid transparent;
  border-right: 22rpx solid transparent;
  position: absolute;
  bottom: 0;
  left: 56rpx;
}
::v-deep .placeholder32 {
  font-size: 28rpx !important;
  font-weight: normal !important;
  color: #999999 !important;
}
.content {
  width: 710rpx;
  border-radius: 16rpx;
  background: #fff;
  margin: 20rpx;
}

.address {
  height: 150rpx;
  display: flex;
  align-items: center;
}

.logo {
  border-radius: 50%;
  margin: 0 30rpx;
  color: #fff;
  font-size: 22rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  .logo-image {
    width: 46rpx;
    height: 46rpx;
  }
}

.address .address-info {
  flex: 1;
  padding: 30rpx 0;
}

.x-line {
  width: 710rpx;
  height: 1rpx;
  background-color: #e6e6e6;
}

.y-line {
  width: 1rpx;
  height: 45rpx;
  background-color: #e6e6e6;
}

.tip1 {
  color: #999;
  font-size: 28rpx;
}

.tip2 {
  color: #ccc;
  font-size: 24rpx;
}

.name {
  color: #333;
  font-weight: 500;
  font-size: 28rpx;
}

.province {
  color: #999;
  font-size: 24rpx;
  margin-top: 14rpx;
}

.ellipsis-1 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
}

.ellipsis-2 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  word-break: break-all;
}

.opt {
  color: #0659ee;
  font-size: 24rpx;
  width: 130rpx;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.increment-money-pop {
  background: #ffffff;
  border-radius: 16rpx;
  width: 640rpx;
  position: relative;
  .close-btn {
    position: absolute;
    right: 20rpx;
    top: 37rpx;
    width: 34rpx;
    height: 34rpx;
  }
  .increment-money-header {
    padding-top: 30rpx;
    font-size: 34rpx;
    text-align: center;
    font-weight: 500;
    color: #333333;
  }
  .increment-money-input-volumn {
    padding: 60rpx 48rpx;
    border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
    .increment-tips {
      font-size: 26rpx;
      font-weight: 400;
      color: #b3b3b3;
      padding-top: 10rpx;
    }
    .increment-money-box {
      position: relative;
      .increment-money-input {
        font-size: 34rpx;
        font-weight: bold;
        height: 80rpx;
        border-radius: 0;
        border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
        text-align: left;
      }
      .increment-money-unit {
        position: absolute;
        top: 20rpx;
        right: 0;
        font-size: 34rpx;
        font-weight: 400;
        color: #333333;
      }
    }
  }

  .bottom-btn {
    display: flex;
    width: 100%;
    .cancel-btn {
      width: calc(50% - 2rpx);
      font-size: 34rpx;
      font-weight: 500;
      color: #999999;
      text-align: center;
      padding: 30rpx 0;
      border-right: 2rpx solid rgba(0, 0, 0, 0.1);
    }
    .confirm-btn {
      width: 50%;
      font-size: 34rpx;
      font-weight: 500;
      color: #0659ee;
      text-align: center;
      padding: 30rpx 0;
    }
  }
}
.increment-info {
  margin-bottom: 20rpx;
  .label {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    background-color: #ffffff;
    padding: 30rpx;
    position: relative;
  }
  .increment-list {
    background: #f7fbff;
    .increment-column {
      padding: 30rpx;
      border-bottom: 1rpx solid #e6e6e6;
      .increment-column-info {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .increment-column-left {
          font-size: 28rpx;
          font-weight: 400;
          color: #333333;
        }
        .increment-column-right {
          font-size: 28rpx;
          font-weight: 400;
          .placeholder {
            color: #b3b3b3;
          }
        }
      }
      .increment-column-tips {
        font-size: 24rpx;
        font-weight: 400;
        color: #f5242d;
      }
    }
  }
}
.confirm-btn {
  width: 100%;
  padding: 24rpx 30rpx 50rpx;
  background-color: #ffffff;
}
.send {
  margin-bottom: 20rpx;
}

.send-header,
.receive-header {
  height: 76rpx;
  border-bottom: 1rpx solid #e6e6e6;
  padding: 0 30rpx;
  display: flex;
  justify-content: space-between;
  line-height: 76rpx;
  font-size: 28rpx;
  background: #fff;
  align-items: center;
}

.send-ico {
  display: inline-block;
  width: 42rpx;
  height: 42rpx;
  border-radius: 50%;
  text-align: center;
  margin-right: 20rpx;
  background: #0659ee;
  color: #fff;
  line-height: 42rpx;
}

.send-con {
  height: 162rpx;
  padding: 20rpx 30rpx 0;
  background: #fff;
  position: relative;
}

.rec_name {
  color: #333;
  font-size: 28rpx;
  font-weight: bold;
  line-height: 44rpx;
  display: flex;
  align-items: center;
}

.text {
  margin-right: 20rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 310rpx;
  display: inline-block;
}

.rec_addr {
  color: #444;
  font-size: 26rpx;
  line-height: 44rpx;
}

.arrow-ico {
  position: absolute;
  top: 50rpx;
  right: 32rpx;
  font-size: 40rpx;
  color: #999999;
}

.receive {
  margin-bottom: 20rpx;
}

.receive-ico {
  display: inline-block;
  width: 42rpx;
  height: 42rpx;
  border-radius: 50%;
  text-align: center;
  margin-right: 20rpx;
  background: #ff8a00;
  color: #fff;
  line-height: 42rpx;
}

.sendAddress {
  width: 500rpx;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
  word-break: break-all;
}

.name-phone {
  width: 100%;
  height: 110rpx;
  background: #fff;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: center;
}

.name-phone .name {
  width: 45%;
  margin-left: 30rpx;
}

.name-phone .vertical-line {
  width: 1px;
  height: 70rpx;
  background: #e6e6e6;
}

.name-phone .phone {
  width: 45%;
  margin-left: 30rpx;
  font-size: 28rpx;
}

.error-label {
  font-size: 22rpx;
  color: #ff8a00;
}

.float-label {
  font-size: 22rpx;
  color: #ccc;
}

.input-place-holder {
  font-size: 28rpx;
  color: #ccc;
  line-height: 40rpx;
}

.horizontal-line {
  width: 720rpx;
  height: 1px;
  background: #e6e6e6;
  align-self: flex-end;
}

.location {
  width: 100%;
  height: 110rpx;
  background: #fff;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
}

.location .address {
  height: 100%;
  width: 85%;
  margin-left: 30rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  font-size: 28rpx;
}

.location .gps {
  width: 15%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.location .gps image {
  width: 28rpx;
  height: 36rpx;
}

.full-address {
  width: 100%;
  height: 110rpx;
  background: #fff;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: center;
  font-size: 28rpx;
}

.full-address view {
  margin-left: 30rpx;
  width: 100%;
}

.remark-box {
  background: #fff;
  text-align: right;
}
.info {
  height: 88rpx;
  display: flex;
  align-items: center;
  padding: 0 30rpx;
}
.label {
  color: #666;
  font-size: 28rpx;
}

.service {
  flex: 1;
  margin: 0 30rpx;
  text-align: right;
}

.name {
  color: #333;
  font-size: 28rpx;
}

.ellipsis-1 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
}

.x-line {
  width: 100%;
  height: 1px;
  background-color: #d9d9d9;
}

.remark {
  color: #333;
  font-size: 28rpx;
  margin-left: 30rpx;
  flex: 1;
}

.remark-placeholder {
  color: #ccc;
  font-size: 28rpx;
}

.goods-popup {
  background-color: #f2f2f2;
}

.title {
  color: #333;
  font-size: 32rpx;
  font-weight: 500;
  text-align: center;
  padding: 37rpx 0;
  background-color: #fff;
  position: relative;
  border-radius: 16rpx 16rpx 0px 0px;
  .close-btn {
    position: absolute;
    top: 30rpx;
    left: 30rpx;
  }
}

.input {
  height: 112rpx;
  padding: 10rpx 30rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #333;
  font-size: 28rpx;
  background-color: #fff;
}

.value {
  display: flex;
  align-items: center;
}

.stepper {
  margin: 0 auto;
  display: inline-block;
  margin-right: 10rpx;
  vertical-align: middle;
}

.stepper text {
  width: 46rpx;
  height: 46rpx;
  line-height: 43rpx;
  text-align: center;
  float: left;
  color: #333333;
  font-size: 40rpx;
  background-color: #f6f6f6;
  border-radius: 8rpx;
}

.stepper input {
  width: 120rpx;
  height: 52rpx;
  float: left;
  font-weight: 600;
  margin: 0 auto;
  text-align: center;
  font-size: 28rpx;
}

.stepper .normal {
  color: #333333;
}

.stepper .disabled {
  color: #b3b3b3;
}

.goods-popup .x-line {
  width: 720rpx;
  height: 1px;
  background-color: #d9d9d9;
  margin-left: 30rpx;
}

.cod {
  margin-top: 50rpx;
}

.cod-tip {
  padding: 12rpx 30rpx 32rpx 30rpx;
  color: #666;
  font-size: 24rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.tip-message {
  height: 38rpx;
  display: flex;
  align-items: center;
  line-height: 1;
}

.icon {
  width: 22rpx;
  height: 22rpx;
  padding: 8rpx;
  vertical-align: middle;
}

.goods-type {
  padding: 0 30rpx 0 30rpx;
  background-color: #fff;
}

.goods-type-list {
  padding: 40rpx 0 22rpx 0;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.goods-type-item {
  width: 210rpx;
  height: 66rpx;
  line-height: 66rpx;
  text-align: center;
  border: 2rpx solid #999;
  border-radius: 10rpx;
  color: #999;
  font-size: 28rpx;
  margin-bottom: 28rpx;
}

.goods-type-item-selected {
  width: 210rpx;
  height: 66rpx;
  line-height: 66rpx;
  text-align: center;
  border: 2rpx solid #0659ee;
  background-color: #d8eafe;
  border-radius: 10rpx;
  color: #0659ee;
  font-size: 28rpx;
  margin-bottom: 28rpx;
}

.goods-type-input {
  padding-bottom: 10rpx;
  border-bottom: 2rpx solid #d9d9d9;
  color: #333;
  font-size: 28rpx;
}

.confirm {
  width: 690rpx;
  height: 80rpx;
  line-height: 80rpx;
  background-color: #0659ee;
  border-radius: 10rpx;
  color: #fff;
  font-size: 32rpx;
  text-align: center;
}

.confirm:active {
  opacity: 0.7;
}

.submit-bar {
  width: 750rpx;
  height: 130rpx;
  background: #fff;
  position: fixed;
  left: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 1px 1px 7rpx #e6e6e6 inset;
}

.submit-bar .submit-btn {
  width: 690rpx;
  height: 80rpx;
  background: #0659ee;
  border-radius: 10rpx;
  color: #fff;
  font-size: 32rpx;
  line-height: 36rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
