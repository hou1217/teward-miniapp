<template>
  <view class="container">
    <view v-if="!onlySearch" :class="'box1 ' + (search ? '_box1' : '')" :animation="animation.a">
      <view v-if="search" class="search_box" @tap="onSearch">
        <image
          class="search"
          src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/08a729f21d8f4bf386d434018efd155b.png"
        ></image>
      </view>
      <button
        v-for="(item, index) in timeBlock"
        :id="index"
        :key="index"
        :class="'day ' + (curr === index ? 'curr' : '') + ' ' + (search ? '' : '_day')"
        @tap.stop.prevent="searchBlock"
      >
        {{ item }}
      </button>
      <button class="image" @tap.stop.prevent="onTime">
        <image
          class="time"
          src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/0421130d20284639acdea6b254a3c06b.png"
        ></image>
      </button>
    </view>

    <form v-if="search || onlySearch" @reset="formReset">
      <view :class="'box2 ' + (time ? '_box2' : '')" :animation="animation.b">
        <view class="box">
          <input
            :class="'input ' + (isSearch ? '_input' : '')"
            :placeholder="normal"
            :focus="focus"
            confirm-type="search"
            placeholder-class="placeholder24"
            @input="onInput"
            @confirm="startSearch"
          />
          <button class="img-box1" @tap.stop.prevent="startSearch">
            <icon class="img1" type="search" size="18"></icon>
          </button>
          <button v-if="isSearch" class="img-box2" formType="reset">
            <icon class="img2" type="clear" size="18"></icon>
          </button>
        </view>
        <button v-if="time" id="1" class="img-box2 cancel" formType="reset">取消</button>
      </view>
    </form>

    <view v-if="isTime" class="box" @touchmove.stop.prevent="catchtouchmove">
      <view class="mask" @tap="onClose"></view>
      <view class="content" :animation="animation.c">
        <view class="item">
          <text class="text">下单时间</text>
          <picker id="1" class="picker1" mode="date" :value="date.before" :end="endTime" @change="bindDateChange">
            <view class="range">
              {{ date.before }}
              <image class="arrow1" :src="arrow"></image>
            </view>
          </picker>
          <text class="text">至</text>
          <picker id="2" class="picker1" mode="date" :value="date.after" :end="endTime" @change="bindDateChange">
            <view class="range">
              {{ date.after }}
              <image class="arrow1" :src="arrow"></image>
            </view>
          </picker>
        </view>
        <view class="select">
          <text class="text">选择店铺</text>
          <picker id="2" class="picker2" mode="selector" :value="index" :range="shopList" @change="onSelectShop">
            <view v-if="!shopName" class="input1">默认选择全部</view>
            <view v-else class="input2">{{ shopName ? shopName : '' }}</view>
          </picker>
        </view>
      </view>
      <button class="btn100" type="primary" @tap.stop.prevent="onQuery">查 询</button>
    </view>
  </view>
</template>

<script>
import { getShopsData } from '@/service/interface'
import { yearMonthDay } from '@/utils/util'

export default {
  props: {
    search: {
      type: Boolean,
      default: false
    },
    onlySearch: {
      type: Boolean,
      default: false
    },
    value: {
      type: Object,
      default: () => ({})
    },
    normal: {
      type: String,
      default: '输入运单号/订单号/收件人/手机号查询'
    },
    circle: {
      type: String,
      default: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/5f49cc4e199d4b9aa305731f49e7624e.png'
    },
    time: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      curr: 1,
      isTime: false,
      timeBlock: ['昨天', '今天', '近7天', '近1个月'],
      arrow: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/7549f16aaf1b4342abcd4c7c86769b69.png',
      date: {
        before: '2016-09-01',
        after: '2017-12-20'
      },
      endTime: '',
      afterStart: '2015-09-01',
      index: 0,
      shopName: '',
      //  被选择的店铺
      shopId: '0',
      //  被选择的店铺ID
      shopList: [],
      shopIdList: [],
      animation: {
        a: {},
        b: {},
        c: {}
      },
      H: 0,
      // 屏幕高度
      half_H: 0,
      focus: false,
      isSearch: false,
      searchValue: ''
    }
  },
  // 生命周期函数，可以为函数，或一个在methods段中定义的方法名
  beforeMount() {
    const DATE = new Date()
    this.timeRange(DATE, 0, 1) // 默认查当天

    this.setData({
      afterStart: this.date.before,
      endTime: this.date.after
    })
    uni.getSystemInfo({
      success: res => {
        this.setData({
          H: `${res.windowHeight * 2}rpx`,
          half_H: `${res.windowHeight - 100}rpx`
        })
      }
    })
  },
  moved() {},
  destroyed() {},
  methods: {
    onSearch() {
      this.setData({
        'animation.a': this.onAnimationTime('88rpx'),
        'animation.b': this.onAnimationTime('0')
      })
      setTimeout(() => {
        this.setData({
          focus: true
        })
      }, 400)
    },
    // 开始查询条件选择
    async onTime(e) {
      if (this.shopList.length === 0) {
        const list = await getShopsData('')
        this.setData({
          shopList: list.shopList,
          shopIdList: list.shopIdList
        })
      }

      this.setData({
        isTime: true
      })
      setTimeout(() => {
        this.setData({
          'animation.c': this.onAnimationTime(this.half_H)
        })
      }, 10)
    },
    // 输入搜索信息
    onInput(e) {
      this.setData({
        searchValue: e.detail.value,
        isSearch: !!e.detail.value
      })
    },
    // 重置搜索信息
    formReset(e) {
      if (e.detail.target.id === '1') {
        // 取消
        this.setData({
          'animation.a': this.onAnimationTime('0'),
          'animation.b': this.onAnimationTime('-92rpx')
        })
      }

      this.setData({
        isSearch: false,
        searchValue: ''
      })
      this.$emit('searchValue', {
        detail: this.searchValue
      })
    },
    // 点击右下角搜索或者失去焦点时开始查询
    startSearch(e) {
      this.$emit('searchValue', {
        detail: this.searchValue
      })
    },
    // 选择店铺
    onSelectShop(e) {
      const index = e.detail.value
      this.setData({
        shopId: this.shopIdList[index],
        shopName: this.shopList[index]
      })
    },
    // 选择下单时间
    bindDateChange(e) {
      const index = parseInt(e.currentTarget.id)
      const value = e.detail.value
      const _before = this.date.before
      const _after = this.date.after
      this.setData({
        'date.before': index === 1 ? value : _before,
        'date.after': !(index === 1) ? value : _after
      })

      if (_before !== this.date.before || _after !== this.date.after) {
        this.setData({
          curr: -1
        })
      }
    },
    // 确定时间和店铺选择
    onQuery() {
      const beforeTime = new Date(this.date.before).getTime()
      const afterTime = new Date(this.date.after).getTime()
      const tempTime = afterTime - beforeTime + 24 * 60 * 60 * 1000 - 1000

      if (tempTime < 0) {
        uni.showToast({
          title: '查询区间错误',
          mask: true,
          image: this.circle,
          duration: 2000
        })
      } else if (tempTime - 31 * 24 * 60 * 60 * 1000 > 0) {
        uni.showToast({
          title: '查询超过31天',
          mask: true,
          image: this.circle,
          duration: 2000
        })
      } else {
        this.$emit('timeRange', {
          detail: {
            beforeDate: this.date.before,
            afterDate: this.date.after,
            shopId: this.shopId,
            shopName: this.shopName,
            curr: this.curr
          }
        })
        this.setData({
          isTime: false
        })
      }
    },
    // 选择时间按钮
    searchBlock(e) {
      let index = 1
      const DATE = new Date()

      if (!/^[0,1,2,3]{1}$/.test(e) && e !== -1) {
        index = parseInt(e.currentTarget.id)
      } else {
        index = e
        const temp = uni.getStorageSync('searchTime')
        this.setData({
          shopName: temp.shopName
        })
      }

      this.setData({
        curr: index
      })
      const tag = index === 0 ? 1 : index === 1 ? 0 : index === 2 ? 6 : 29
      this.timeRange(DATE, tag, index)
      this.onQuery()
    },
    // 点击蒙层关闭
    onClose() {
      this.setData({
        'animation.c': this.onAnimationTime(this.H)
      })
      setTimeout(() => {
        this.setData({
          isTime: false
        })
      }, 310)
    },
    // 处理时间范围
    timeRange(DATE, day, index) {
      let _before = ''
      let _after = ''
      const date = new Date(DATE.getTime() - day * 24 * 60 * 60 * 1000)
      _before = yearMonthDay(date)

      if (index === 0 || index === 1) {
        _after = yearMonthDay(date)
      } else {
        _after = yearMonthDay(DATE)
      }

      this.setData({
        'date.before': _before,
        'date.after': _after
      })

      if (index === -1) {
        const temp = uni.getStorageSync('searchTime')
        this.setData({
          'date.before': temp.before,
          'date.after': temp.after
        })
      }
    },
    // 阻止滑动
    catchtouchmove() {},
    // 动画
    onAnimationTime(top) {
      const animation = uni.createAnimation({
        duration: 300,
        timingFunction: 'ease-in-out'
      })
      animation.top(top).step()
      return animation.export()
    }
  }
}
</script>
<style>
.container {
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  height: 88rpx;
  overflow: hidden;
}

.box1,
.box2 {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
}

.box1 {
  padding: 20rpx 30rpx;
  overflow: hidden;
}

._box1 {
  padding-left: 96rpx;
}

.search_box {
  position: absolute;
}

.search_box {
  position: absolute;
  left: 0;
  top: 0;
  width: 96rpx;
  height: 100%;
  vertical-align: top;
}

.search {
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -20rpx 0 0 -20rpx;
  width: 40rpx;
  height: 40rpx;
}

.day {
  display: inline-block;
  width: 120rpx;
  height: 48rpx;
  line-height: 48rpx;
  text-align: center;
  margin-right: 20rpx;
  padding-left: 0;
  padding-right: 0;
  font-size: 26rpx;
  color: #ccc;
  border-radius: 10rpx;
  border: 1px solid #ccc;
  background-color: #fff;
}

._day {
  margin-right: 36rpx;
}

.curr {
  color: #0659ee;
  border-color: #0659ee;
  background-color: #d8eafe;
}

.image {
  position: absolute;
  width: 88rpx;
  height: 100%;
  right: 0;
  top: 0;
  background-color: #fff;
}

.day::after,
.image::after {
  border: none;
}

.time {
  position: absolute;
  left: 50%;
  top: 50%;
  margin: -17rpx 0 0 -19rpx;
  width: 38rpx;
  height: 35rpx;
}

/* 查询 */

.box2 {
  position: relative;
  padding: 10rpx 20rpx;
  background-color: #fff;
  height: 92rpx;
  box-sizing: border-box;
  overflow: hidden;
}

._box2 {
  top: -96rpx;
  padding: 14rpx 100rpx 14rpx 30rpx;
}

.box {
  border-radius: 33rpx;
  position: relative;
  background-color: #f3f3f3;
}

.input {
  height: 64rpx;
  line-height: 64rpx;
  font-size: 28rpx;
  padding: 0 80rpx;
}

._input {
  padding: 0 80rpx;
}

.img-box1,
.img-box2 {
  position: absolute;
  top: 50%;
  margin-top: -30rpx;
  width: 80rpx;
  height: 62rpx;
  border-radius: 30rpx;
  background-color: transparent;
}

.img-box1::after,
.img-box2::after,
.cancel::after {
  border: none;
}

.img-box1 {
  left: 0;
}

.img-box2 {
  right: 0;
}

.img1,
.img2 {
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -18rpx 0 0 -18rpx;
}

.cancel {
  position: absolute;
  top: 50%;
  right: 10rpx;
  margin-top: -35rpx;
  width: 80rpx;
  height: 70rpx;
  line-height: 70rpx;
  text-align: center;
  font-size: 28rpx;
  color: #666;
  padding: 0;
  background-color: #f5f5f5;
}

.content {
  position: fixed;
  left: 0;
  right: 0;
  top: 100%;
  bottom: 100rpx;
  width: 100%;
  z-index: 30;
  padding-top: 40rpx;
  background-color: #fff;
}

.item {
  padding-left: 30rpx;
  margin-bottom: 30rpx;
  font-size: 28rpx;
}

.picker1,
.picker2 {
  display: inline-block;
  height: 60rpx;
  vertical-align: middle;
}

.picker2 {
  height: 100%;
  width: calc(100% - 145rpx);
  vertical-align: top;
}

.range {
  position: relative;
  display: inline-block;
  width: 244rpx;
  height: 60rpx;
  line-height: 60rpx;
  margin: 0 20rpx;
  padding: 0 24rpx;
  color: #0659ee;
  border-radius: 10rpx;
  border: 1px solid #ccc;
  box-sizing: border-box;
}

.text {
  font-size: 28rpx;
  color: #666;
}

.select {
  position: relative;
  height: 100rpx;
  line-height: 100rpx;
  padding: 0 30rpx;
  border: 1px solid #e6e6e6;
  border-left: none;
  border-right: none;
}

.input1,
.input2 {
  display: inline-block;
  width: calc(100% - 50rpx);
  font-size: 28rpx;
  margin-left: 30rpx;
  vertical-align: middle;
}

.input1 {
  color: #ccc;
}

.arrow1 {
  position: absolute;
  top: 50%;
}

.arrow1 {
  right: 16rpx;
  margin-top: -7rpx;
  width: 24rpx;
  height: 14rpx;
}

.current {
  color: #fff;
  background-color: #0f92f4;
  border: 1px solid #0f92f4;
}

.mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.3);
}

.btn100 {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 30;
  width: 100%;
  height: 100rpx;
  line-height: 100rpx;
  font-size: 32rpx;
  color: #fff;
  border-radius: 0;
}

.placeholder26 {
  font-size: 26rpx;
  color: #ccc;
}
</style>
