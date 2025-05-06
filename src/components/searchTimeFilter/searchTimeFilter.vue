<template>
  <view class="topBox">
    <view class="search-wrap" :class="{ isFocus: filterObj.isFocus }">
      <view class="search-input-wrap">
        <view class="search">
          <image
            class="search-img"
            src="https://fscdn.zto.com/fs41/M04/86/FF/CgRRbWUnqWSAGUK7AAAC0Kz3MAc392.png"
            mode="aspectFit"
          />
        </view>
        <input
          v-model="filterObj.search"
          class="search-input"
          :focus="filterObj.isFocus"
          maxlength="50"
          confirm-type="search"
          :placeholder="normal"
          :enableNative="false"
          placeholder-style="color: #B3B3B3;"
          @input="validateSearch"
          @confirm="handleSearch"
          @focus="focus"
        />
        <view v-if="filterObj.search" class="cancel-wrap" @tap="clearWaybill">
          <image
            class="close-img"
            src="https://fscdn.zto.com/fs41/M02/E4/72/CgRReWPthl-ALSTGAAABK0V0xqc245.png"
            mode="aspectFit"
          />
        </view>
      </view>
      <view v-if="filterObj.isFocus && filterObj.search.length" class="focus-btn" @tap="handleSearch">
        <text>查询</text>
      </view>
      <view v-if="filterObj.isFocus && !filterObj.search.length" class="focus-btn" @tap="cancelSearch">
        <text>取消</text>
      </view>
    </view>

    <view class="tab">
      <view
        v-for="item in dateTypeList"
        :key="item.type"
        class="time-type-btn"
        :class="{ active: item.selected, fromCheck: true }"
        :style="{ width: item.width }"
        @click="switchTypeByUser(item.type)"
      >
        <view class="time-type-btn-txt ellipsis">{{ item.name }}</view>
        <image
          v-if="item.type === DATA_TYPE.CUSTOMER"
          class="image_cu"
          :src="
            filterObj.selectH === 436 * 2
              ? 'https://fscdn.zto.com/fs41/M04/88/BC/CgRRbWUon3GABgf4AAABInUpzbg235.png'
              : 'https://fscdn.zto.com/fs41/M05/88/BC/CgRRbWUon3GAK4NHAAABQU5Ga_U136.png'
          "
        ></image>
      </view>

      <view class="filter" @tap="filterChoice">
        <view class="image_text" :class="curr_shop.length > 0 || proxyStatus !== '' ? 'image_text_active' : ''"
          >筛选</view
        >
        <image
          class="image_arrow"
          :src="
            curr_shop.length > 0 || proxyStatus !== ''
              ? 'https://fscdn.zto.com/fs41/M03/F7/4F/CgRReWUonIGASdMhAAABjcc0Cao205.png'
              : 'https://fscdn.zto.com/fs41/M06/88/B6/CgRRbWUonIGANt0AAAAByuOLzbc638.png'
          "
        ></image>
      </view>
      <view
        class="tui-dropdownlist"
        :class="[filterObj.selectH > 0 ? 'tui-dropdownlist-show' : '']"
        :style="{ height: filterObj.selectH + 'rpx' }"
      >
        <block v-if="activeIndex === 1">
          <block v-if="dateType === DATA_TYPE.CUSTOMER">
            <datetime-picker
              v-model="rangeValue"
              type="daterange"
              :dateType="dateType"
              @maskClick="maskClick"
              @input="refreshFilterTime"
              @reset="reset"
            />
          </block>
        </block>
        <block v-if="activeIndex === 2">
          <view class="filter-dianpu">
            <view class="dianpu">合作模式</view>
            <view class="cooperation-list">
              <view
                v-for="(item, index) in cooperationList"
                :key="index"
                class="cooperation-item"
                :class="cooperationStatus === item.value ? 'cooperation-item-cur' : ''"
                @tap.stop.prevent="selectCooperation(item)"
              >
                <span>{{ item.label }}</span>
              </view>
            </view>
            <view class="dianpu">店铺</view>
            <view class="dianpu-list">
              <view
                v-for="(item, index) in shopList"
                :id="index"
                :key="index"
                class="dianpu-item"
                :class="curr_shop.includes(index) ? 'dianpu-item-curr' : ''"
                @tap.stop.prevent="searchShop"
              >
                <image
                  v-if="item.paltformId === 'LocalOffline'"
                  style="width:32rpx;height:32rpx;"
                  mode="aspectFit"
                  src="https://fscdn.zto.com/fs21/M03/A4/9F/CgRRhGOJWxaAMZVrAAAOpe0JM74458.png"
                  class="shop-icon"
                ></image>
                <image
                  v-else-if="item.paltformId === 'OpenKDGJ'"
                  style="width:32rpx;height:32rpx;"
                  mode="aspectFit"
                  src="https://fscdn.zto.com/fs41/M0A/14/A8/CgRRbWTtRCiAcLLoAAAJ7paixo0047.png"
                  class="shop-icon"
                ></image>
                <image
                  v-else-if="!item.shopLogoForApp"
                  mode="aspectFit"
                  style="width:32rpx;height:32rpx;"
                  src="https://fscdn.zto.com/fs21/M03/A4/9F/CgRRhGOJWxaAMZVrAAAOpe0JM74458.png"
                  class="shop-icon"
                ></image>
                <image
                  v-else
                  mode="aspectFit"
                  style="width:32rpx;height:32rpx;"
                  :src="item.shopLogoForApp"
                  class="shop-icon"
                ></image>
                <view class="shopName ellipsis">{{ item.shopName }}</view>
              </view>
              <view class="dianpu-item dianpu-item-add" @tap="addShop">
                <image
                  style="width:32rpx;height:32rpx;"
                  mode="aspectFit"
                  src="https://fscdn.zto.com/fs41/M03/89/C4/CgRRbWUpCEeAZnP2AAAECSR8M_M108.png"
                  class="add-icon"
                ></image>
                <view>添加店铺</view>
              </view>
            </view>
            <view class="dianpu">关联信息</view>
            <view class="relate-list">
              <view
                v-for="(item, index) in relateList"
                :key="index"
                :data-proxy="index"
                class="relate-item"
                :class="proxyStatus === index ? 'relate-item-cur' : ''"
                @tap.stop.prevent="searchAgentInfo"
              >
                <span>{{ item }}</span>
              </view>
            </view>

            <view class="space-empty"></view>
            <view class="filter-bottom">
              <view class="concel-btn" @tap="concelFilter"><span>重置</span></view>
              <view class="sure-btn" @tap="sureFilter"><span>确认</span></view>
            </view>
          </view>
        </block>
      </view>
    </view>
    <view
      class="tui-dropdownlist-mask"
      :class="[selectH > 0 ? 'tui-mask-show' : '']"
      @tap.stop="hideDropdownList"
      @touchmove.stop.prevent="clear"
    ></view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import datetimePicker from '@/components/kdgj-date-time-picker/datetime-picker/datetime-picker'
import { getShopsData } from '@/service/interface'
import { filterEmoji, filterSpace } from '@/utils/regExps'

const DATA_TYPE = {
  TODAY: 'today',
  LAST_WEEK: 'last_week',
  LAST_MONTH: 'last_month',
  CUSTOMER: 'custom',
  PAST_THIRTY_DAY: 'past_thirty_day',
  SEARCHER_ORDER: 'searcher_order'
}
export default {
  components: {
    datetimePicker
  },
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    // eslint-disable-next-line
    value: {
      type: Object,
      default() {
        return {}
      }
    },
    normal: {
      type: String,
      default: '输入运单号/订单号/收件人/手机号查询'
    }
  },
  data() {
    return {
      rangeValue: [],
      dateType: '',
      selectH: 0,
      activeIndex: 1,
      btnText: '近31天',
      DATA_TYPE,
      filterObj: {
        isFocus: false,
        search: '',
        range: [],
        dateType: '',
        selectH: 0,
        activeIndex: 1
      },
      dateTypeList: [
        {
          type: DATA_TYPE.TODAY,
          name: '今天',
          selected: false,
          width: '92rpx'
        },
        {
          type: DATA_TYPE.LAST_WEEK,
          name: '近7天',
          selected: false,
          width: '107rpx'
        },
        {
          type: DATA_TYPE.LAST_MONTH,
          name: '近31天',
          selected: false,
          width: '129rpx'
        },
        {
          type: DATA_TYPE.CUSTOMER,
          name: '自定义',
          selected: false,
          width: '150rpx'
        }
      ],
      shopName: [],
      //  被选择的店铺
      shopId: [],
      //  被选择的店铺ID
      shopIdList: [],
      shopList: [],
      curr_shop: [],
      paltformId: '',
      cooperationList: [
        {
          label: '中通优惠寄',
          value: 1
        },
        {
          label: '网点线下',
          value: 2
        }
      ],
      cooperationStatus: '',
      relateList: ['无关联信息', '代理提交的', '提交给供货商的'],
      // 关联信息 0 无关联信息，1：代理提交的，2提交给供货商
      proxyStatus: ''
    }
  },
  computed: {
    timeName() {
      return this.btnText
    }
  },
  watch: {
    value: {
      handler(val) {
        this.$nextTick(() => {
          // console.log('-----val:', val)
          const filterObj = {
            ...this.filterObj,
            ...val
          }
          this.rangeValue = JSON.parse(JSON.stringify(filterObj.range))

          if (this.dateType !== filterObj.dateType) {
            const arr = this.dateTypeList
            for (let i = 0; i < arr.length; i++) {
              const obj = arr[i]
              if (obj.type === filterObj.dateType) {
                obj.selected = true
              } else {
                obj.selected = false
              }
            }
            this.dateType = filterObj.dateType
            this.dateTypeList = JSON.parse(JSON.stringify(arr))
          }
          if (this.selectH !== filterObj.selectH) {
            this.selectH = filterObj.selectH
          }
          if (this.btnText !== filterObj.btnText) {
            this.btnText = filterObj.btnText
          }
          if (this.activeIndex !== filterObj.activeIndex) {
            this.activeIndex = filterObj.activeIndex
          }
          this.filterObj = JSON.parse(JSON.stringify(filterObj))
        })
      },
      immediate: true,
      deep: true
    }
  },
  // 生命周期函数，可以为函数，或一个在methods段中定义的方法名
  beforeMount() {},
  moved() {},
  destroyed() {},
  methods: {
    selectCooperation(item) {
      this.$nextTick(() => {
        this.cooperationStatus = item.value
        console.log(this.cooperationStatus)
      })
    },
    clear(e) {
      // TODO nvue 取消冒泡
      e.stopPropagation()
    },
    validateSearch(e) {
      const val = e.detail.value
      // 表情空格过滤
      const search = filterEmoji(filterSpace(val))
      const filterObj = this.filterObj
      filterObj.search = search
      setTimeout(() => {
        this.$emit('input', filterObj)
      }, 0)
    },
    focus() {
      const filterObj = this.filterObj
      filterObj.isFocus = true
      this.$emit('input', filterObj)
    },
    // 清空搜索运单条件
    clearWaybill() {
      const filterObj = this.filterObj
      filterObj.search = ''
      this.$emit('input', filterObj)
      this.handleSearch()
    },
    // 取消搜索
    cancelSearch() {
      const filterObj = this.filterObj
      const search = filterObj.search
      filterObj.search = ''
      filterObj.isFocus = false
      this.$emit('input', filterObj)
      if (search) {
        this.handleSearch()
      }
    },
    handleSearch() {
      this.$emit('handleSearch')
    },

    switchTypeByUser(e) {
      if (this.activeIndex === 1 && e !== DATA_TYPE.CUSTOMER && e === this.dateType) return
      const obj = this.typeFilter(e, this.rangeValue, this.selectH)
      console.log('-----switchTypeByUser:', obj)
      const date = JSON.parse(JSON.stringify(obj.date))
      const filterObj = this.filterObj
      filterObj.preDateType = filterObj.dateType
      filterObj.dateType = e

      filterObj.range = date
      filterObj.selectH = obj.selectH
      filterObj.btnText = obj.text
      filterObj.activeIndex = 1
      this.$emit('input', filterObj)
      if (e !== DATA_TYPE.CUSTOMER) {
        this.timeChuan(obj)
      }
    },
    typeFilter(type, range, h) {
      const format = 'YYYY-MM-DD'
      const today = new Date()
      let date = JSON.parse(JSON.stringify(range))
      let selectH = h
      let text
      switch (type) {
        case 'today':
          {
            selectH = 0
            text = '今天'
            const temp = dayjs(today).format(format)
            date = [temp, temp]
          }
          break
        case 'last_week':
          selectH = 0
          text = '近7天'
          date = [
            dayjs(new Date())
              .add(-6, 'day')
              .format(format),
            dayjs(new Date())
              .add(-1)
              .format(format)
          ]
          break
        case 'last_month':
          selectH = 0
          text = '近31天'
          date = [
            dayjs(new Date())
              .add(-30, 'day')
              .format(format),
            dayjs(today).format(format)
          ]
          break
        case 'custom':
          selectH = 436 * 2
          if (date[0] && date[1]) {
            const start = date[0].split('-')
            const end = date[1].split('-')
            text = `${start[1]}.${start[2]}-${end[1]}.${end[2]}`
          } else if (date[0] && !date[1]) {
            const start = date[0].split('-')
            text = `${start[1]}.${start[2]}-${start[1]}.${start[2]}`
          } else {
            text = '自定义'
          }
          break
        default:
          {
            selectH = 0
            text = '今天'
            const temp = dayjs(today).format(format)
            date = [temp, temp]
          }
          break
      }
      return { text, date, selectH }
    },
    maskClick(e) {
      // console.log('----maskClick事件:', e)
    },
    refreshFilterTime(e) {
      // console.log('----refreshFilterTime:', e)
      if (!e) {
        return
      }

      const obj = this.typeFilter(this.dateType, e, this.selectH)
      // console.log('-----refreshFilterTime:', obj)
      const date = JSON.parse(JSON.stringify(obj.date))
      const filterObj = this.filterObj
      filterObj.dateType = DATA_TYPE.CUSTOMER
      filterObj.range = date
      filterObj.selectH = 0
      filterObj.btnText = obj.text
      filterObj.activeIndex = 1
      this.$emit('input', filterObj)
      this.timeChuan(obj)
    },
    reset() {
      const today = new Date()
      const date = [
        dayjs(today)
          .add(-30, 'day')
          .format('YYYY-MM-DD'),
        dayjs(today).format('YYYY-MM-DD')
      ]
      const filterObj = this.filterObj
      filterObj.dateType = 'last_month'
      filterObj.range = date
      filterObj.selectH = 0
      filterObj.btnText = '近31天'
      filterObj.activeIndex = 1
      this.$emit('input', filterObj)
      this.timeChuan({ date })
    },
    async filterChoice() {
      getApp().globalData.zcatTrack('待打印', '筛选')
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return
      const list = await getShopsData('')
      this.shopList = list.shopList
      this.shopIdList = list.shopIdList

      const filterObj = this.filterObj
      filterObj.selectH = 397 * 2
      filterObj.activeIndex = 2
      this.$emit('input', filterObj)
    },
    // 添加店铺
    async addShop() {
      getApp().globalData.zcatTrack('待打印', '添加店铺')
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      uni.navigateTo({
        url: '/pagesPackage/center/page/addShop/addShop'
      })
    },
    // 选择店铺
    searchShop(e) {
      const index = parseInt(e.currentTarget.id)

      if (this.curr_shop.includes(index)) {
        // 如果已经选中，点击取消选中
        const i = this.curr_shop.findIndex(j => {
          return j === index
        })
        // console.log('i', i)
        this.curr_shop.splice(i, 1)
        this.shopId.splice(i, 1)
        this.shopName.splice(i, 1)
        this.paltformId = ''
      } else {
        // console.log(e) // 选中
        this.curr_shop.push(index)
        this.shopName.push(this.shopList[index].shopName)
        this.shopId.push(this.shopIdList[index])
      }
      // console.log('curr_shop:', this.curr_shop)
      // console.log('shopId:', this.shopId)
      // console.log('shopName:', this.shopName)
    },

    // 关联信息选择
    searchAgentInfo(e) {
      // console.log('----searchAgentInfo:', e)
      const proxyStatus = e.currentTarget.dataset.proxy
      this.$nextTick(() => {
        this.proxyStatus = proxyStatus
      })
    },
    concelFilter() {
      this.$nextTick(() => {
        this.shopId = []
        this.shopName = []
        this.curr_shop = []
        this.paltformId = ''
        this.proxyStatus = ''
        this.cooperationStatus = ''
        const obj = this.typeFilter(this.dateType, this.rangeValue, this.selectH)
        const filterObj = this.filterObj
        filterObj.selectH = 0
        this.$emit('input', filterObj)
        this.timeChuan(obj)
      })
    },
    sureFilter() {
      const obj = this.typeFilter(this.dateType, this.rangeValue, this.selectH)
      const filterObj = this.filterObj
      filterObj.selectH = 0
      this.$emit('input', filterObj)
      this.timeChuan(obj)
    },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      const filterObj = this.filterObj
      if (this.activeIndex === 1) {
        const obj = this.typeFilter(filterObj.preDateType, this.rangeValue, this.selectH)
        const date = JSON.parse(JSON.stringify(obj.date))
        switch (filterObj.preDateType) {
          case DATA_TYPE.TODAY:
            filterObj.dateType = DATA_TYPE.TODAY
            filterObj.range = date
            filterObj.selectH = 0
            filterObj.btnText = obj.text
            break
          case DATA_TYPE.LAST_WEEK:
            filterObj.dateType = DATA_TYPE.LAST_WEEK
            filterObj.range = date
            filterObj.selectH = 0
            filterObj.btnText = obj.text
            break
          case DATA_TYPE.LAST_MONTH:
            filterObj.dateType = DATA_TYPE.LAST_MONTH
            filterObj.range = date
            filterObj.selectH = 0
            filterObj.btnText = obj.text
            break
          case DATA_TYPE.CUSTOMER:
            filterObj.dateType = DATA_TYPE.CUSTOMER
            filterObj.selectH = 0
            filterObj.btnText = obj.text
            break
        }
        filterObj.activeIndex = 1
      }
      filterObj.selectH = 0
      // console.log('---filterObj:', filterObj)
      this.$emit('input', filterObj)
    },
    timeChuan(obj) {
      this.$emit('timeRange', {
        detail: {
          beforeDate: obj.date[0],
          afterDate: obj.date[1],
          shopId: this.shopId,
          shopName: this.shopName,
          platformId: this.paltformId,
          proxyStatus: this.proxyStatus,
          cooperationStatus: this.cooperationStatus
        }
      })
    }
  }
}
</script>
<style scoped lang="scss">
.topBox {
  position: fixed;
  left: 0;
  top: 0;
  width: 750rpx;
  background: #fff;
  height: 184rpx;
  z-index: 999;
}
.search-wrap {
  position: relative;
  width: 750rpx;
  height: 100rpx;
  box-sizing: border-box;
  background: #006aff;
  padding: 16rpx 16rpx;
  display: flex;
  z-index: 10;
  .search-input-wrap {
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
    height: 68rpx;
    border-radius: 33rpx;
    background-color: #fff;
    overflow: hidden;

    .search {
      margin-left: 28rpx;
      width: 32rpx;
      height: 32rpx;
      position: relative;

      .search-img {
        position: absolute;
        width: 32rpx;
        height: 32rpx;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 1;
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
    }

    .cancel-wrap {
      position: relative;
      width: 68rpx;
      height: 68rpx;

      .close-img {
        position: absolute;
        width: 20rpx;
        height: 20rpx;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
      }
    }
  }

  .scan-wrap,
  .focus-btn {
    width: 80rpx;
    height: 68rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28rpx;
    color: #fff;
    margin-left: 10rpx;
  }
}

.tab {
  position: relative;
  width: 750rpx;
  height: 84rpx;
  box-sizing: border-box;
  padding: 19rpx 20rpx;
  display: flex;
  align-items: center;
  background: #fff;
  z-index: 10;
  .time-type-btn {
    font-size: 24rpx;
    line-height: 60rpx;
    // padding: 0rpx 30rpx;
    box-sizing: border-box;
    text-align: center;
    border-radius: 30rpx;
    color: #333;
    background: #f3f3f3;
    display: flex;
    align-items: center;
    justify-content: center;
    &.fromCheck {
      padding: 0;
      margin: 0;
      margin-right: 20rpx;
    }

    &.active {
      color: #006aff;
      background: rgb(238, 246, 255);
    }
    .image_cu {
      width: 28rpx;
      height: 28rpx;
    }
    .time-type-btn-txt {
      max-width: 100rpx;
    }
  }

  .filter {
    flex: 1;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    font-size: 26rpx;
    color: #576176;
    padding-right: 7rpx;
    position: relative;
    margin-left: 20rpx;
    &::before {
      content: '';
      position: absolute;
      width: 1rpx;
      height: 20rpx;
      left: 2rpx;
      z-index: 1;
      background-color: #ebeef5;
    }
    .image_text {
      margin-right: 10rpx;
      &.image_text_active {
        color: #006aff;
      }
    }

    .image_arrow {
      width: 31rpx;
      height: 32rpx;
    }
  }
}

.tui-dropdownlist {
  width: 100%;
  position: absolute;
  background: #fff;
  overflow: hidden;
  box-sizing: border-box;
  left: 0;
  top: 84rpx;
  visibility: hidden;
  transition: all 0.2s ease-in-out;
  z-index: 998;
  &.tui-dropdownlist-show {
    visibility: visible;
  }
}

.filter-dianpu {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  overflow-y: auto;
  .dianpu {
    height: 36rpx;
    margin-top: 20rpx;
    font-family: PingFang SC;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 36rpx;
    color: #232b3a;
    padding-left: 32rpx;
  }
  .dianpu-list {
    display: flex;
    flex-wrap: wrap;
    padding: 24rpx 32rpx 0;
    .dianpu-item {
      width: 331rpx;
      height: 62rpx;
      box-sizing: border-box;
      padding: 0 25rpx;
      border-radius: 351rpx;
      background: #f2f3f5;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      font-size: 26rpx;
      color: #232b3a;
      margin-bottom: 24rpx;
      .shop-icon {
        width: 32rpx;
        height: 32rpx;
      }
      .shopName {
        flex: 1;
        margin-left: 10rpx;
      }
      &.dianpu-item-add {
        color: #576176;
        font-size: 26rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        .add-icon {
          margin-right: 10rpx;
        }
      }
      &.dianpu-item-curr {
        background: #e6f0ff;
        color: #006aff;
      }
    }
    .dianpu-item:nth-child(2n) {
      margin-left: 23rpx;
    }
  }
  .cooperation-list {
    display: flex;
    padding: 24rpx 32rpx 32rpx;
    font-size: 26rpx;
    .cooperation-item {
      width: 212rpx;
      height: 62rpx;
      border-radius: 351rpx;
      opacity: 1;
      background: #f2f3f5;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 24rpx;
      &.cooperation-item-cur {
        background: #e6f0ff;
        color: #006aff;
      }
    }
  }
  .relate-list {
    display: flex;
    padding: 24rpx 32rpx 32rpx;
    justify-content: space-between;
    font-family: PingFang SC;
    font-size: 26rpx;
    .relate-item {
      width: 212rpx;
      height: 62rpx;
      border-radius: 351rpx;
      opacity: 1;
      background: #f2f3f5;
      display: flex;
      align-items: center;
      justify-content: center;
      &.relate-item-cur {
        background: #e6f0ff;
        color: #006aff;
      }
    }
  }

  .space-empty {
    height: 128rpx;
  }

  .filter-bottom {
    background: #fff;
    position: absolute;
    width: 100%;
    height: 128rpx;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    bottom: 0;
    z-index: 999;
    padding: 0 32rpx;
    font-size: 32rpx;
    font-weight: 500;
    .concel-btn {
      width: 330rpx;
      height: 88rpx;
      border-radius: 44rpx;
      box-sizing: border-box;
      border: 2rpx solid #dcdfe6;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #232b3a;
    }
    .sure-btn {
      width: 330rpx;
      height: 88rpx;
      border-radius: 44rpx;
      background: #006aff;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}

.ellipsis {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.tui-dropdownlist-mask {
  position: fixed;
  top: 0;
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
</style>
