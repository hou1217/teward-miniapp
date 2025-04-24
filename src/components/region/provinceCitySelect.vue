<template>
  <send-popup ref="popup" :bgColor="bgColor" :isMh="true" title="选择省市">
    <template slot="content">
      <view class="content">
        <view class="content-box">
          <view class="select_top">
            <view
              v-for="(item, index) in dataList"
              ref="select_top_item"
              :key="index"
              class="select_top_item"
              @click="select_top_item_click(index)"
            >
              <text class="address_value">{{ item }}</text>
            </view>
            <view ref="indicator" class="indicator" :style="{ left: indicatorStyleLeft + 'rpx' }"></view>
          </view>

          <view class="box-di">
            <swiper class="swiper" :current="currentIndex" @change="swiperChange">
              <swiper-item
                v-for="(swiper_item, swiper_index) in dataList.slice(0, depth)"
                :key="swiper_index"
                :disable-touch="true"
                catchtouchmove="stopTouchMove"
              >
                <view class="swiper-item">
                  <scroll-view
                    class="scroll-view-item"
                    :class="'scroll-view-item' + swiper_index"
                    scroll-y="true"
                    :scroll-top="scrollTop"
                    :scroll-into-view="currentScrollIntoView"
                    @scroll="scroll"
                  >
                    <view v-if="swiper_index === 0 && hotList && hotList.length > 0" class="hot">
                      <view class="hot-title">热门城市</view>
                      <view class="hot-list">
                        <view
                          v-for="(subitem, subIndex) in hotList"
                          :key="subIndex"
                          class="hot-list-item"
                          :class="hotSelectIndex === subIndex && !codeList.length ? 'hot-list-item-active' : ''"
                          @tap="choiceHotCity(subIndex)"
                          >{{ subitem.text }}</view
                        >
                      </view>
                    </view>
                    <view
                      v-if="isShowAll && swiper_index !== 0"
                      class="address_all_item"
                      @click="address_item_click0(swiper_index, '', '')"
                      >全部</view
                    >
                    <view v-for="(item, index) in cityAreaArray[swiper_index]" :key="index" class="address_item">
                      <view
                        v-for="(subitem, idex) in item.data"
                        :key="idex"
                        class="address_item_sub"
                        @click="address_item_click0(swiper_index, index, idex)"
                      >
                        <view v-if="idex === 0" class="zimu">{{ subitem.pinyin }}</view>
                        <view
                          class="address_item_sub_txt"
                          :class="
                            selectIndexArr.length - 1 >= swiper_index &&
                            selectIndexArr[swiper_index][0] === index &&
                            selectIndexArr[swiper_index][1] === idex
                              ? 'address_item_sub_txt_active'
                              : ''
                          "
                          >{{ subitem.text }}</view
                        >
                      </view>
                    </view>
                  </scroll-view>
                </view>
              </swiper-item>
            </swiper>
            <view class="indexBox" @touchend="touchend" @touchstart="touchstart" @touchmove="touchmove">
              <view
                v-for="(item, index) in cityAreaArray[currentIndex]"
                :key="index"
                class="index"
                :style="currentIdex === index ? `background:${indexActiveColor};color:white` : ''"
                @tap="goIndexView(index)"
              >
                {{ item.name }}
              </view>
            </view>
          </view>
        </view>
      </view>
    </template>
  </send-popup>
</template>

<script>
import { debounce } from '@/utils/util'
import { convertPinyin } from '@/utils/pinyin'

export default {
  props: {
    // 索引字母选中后背景色
    indexActiveColor: {
      type: String,
      default: '#5993f7'
    },
    hotList: {
      type: Array,
      default: () => {
        return []
      }
    },
    isShowAll: {
      type: Boolean,
      default: false
    },
    depth: {
      type: Number,
      default: 3
    }
  },
  data() {
    return {
      dataList: ['请选择'],
      codeList: [],
      currentIndex: 0,
      cityData: {},
      cityAreaArray: [],
      selectIndexArr: [],
      indicatorStyleLeft: 76,
      hotSelectIndex: undefined,
      currentIdex: null, // 当前索引
      currentScrollIntoView: '', // 位移元素(由于跳转元素不在一个页面中，再加上uni不能动态slot) 故用scrollTop替代
      scrollTop: 0,
      indexList: [], // 数据
      isTouch: false, // 是否为手指滑动期间，滑动期间不处理滚动事件
      oldScrollTop: 0,

      indexBoxInfo: {
        height: 0, // 高度
        childHeight: 0, // 单个子节点高度,
        top: 0, // 距离顶部的高度 ， 手指移入实践是从最顶部开始计算的
        moveBoxHeight: 0 // 移动盒子的高度
      },
      timeoutId: null,
      timeoutIdTwo: null,
      timeoutIdThree: null,
      timeoutIdFour: null,
      timeoutIdFive: null,
      timeoutIdSix: null
      // hotList: [
      //   {
      //     name: '上海市'
      //   },
      //   {
      //     name: '广州市'
      //   },
      //   {
      //     name: '深圳市'
      //   },
      //   {
      //     name: '北京市'
      //   },
      //   {
      //     name: '杭州市'
      //   },
      //   {
      //     name: '苏州市'
      //   },
      //   {
      //     name: '成都市'
      //   },
      //   {
      //     name: '重庆市'
      //   }
      // ]
    }
  },
  computed: {},
  created() {
    const regionList = uni.getStorageSync('region')
    // if (regionList && regionList.length > 0) {
    //   regionList.forEach(item => {
    //     if (item.children.length > 1) {
    //       item.children = [{ text: '全部', value: '' }, ...item.children]
    //     }
    //     item.children.forEach(dis => {
    //       if (dis.children && dis.children.length > 0) {
    //         dis.children = [{ text: '全部', value: '' }, ...dis.children]
    //       }
    //     })
    //   })
    //   console.log('regionList:', regionList)
    // }
    this.cityData = regionList
    const arr = this.generateArray(regionList)
    this.indexList = arr
    this.cityAreaArray.push(arr)
    console.log('this.cityAreaArray========', this.cityAreaArray)
  },
  options: {
    styleIsolation: 'shared',
    virtualHost: true
  },
  mounted() {},
  beforeDestroy() {
    clearTimeout(this.timeoutId)
    clearTimeout(this.timeoutIdTwo)
    clearTimeout(this.timeoutIdThree)
    clearTimeout(this.timeoutIdFour)
    clearTimeout(this.timeoutIdFive)
    clearTimeout(this.timeoutIdSix)
  },
  methods: {
    selectEasy(e) {
      this.currentIdex = e
    },
    open() {
      this.$nextTick(() => {
        this.$refs.popup.open()
      })
      this.getIndexBoxInfo()
    },
    close() {
      this.$nextTick(() => {
        this.$refs.popup.close()
      })
    },
    triggerEvent(item) {
      this.close()
      if (item && item.event) {
        this.$emit(item.event)
      }
    },
    choiceHotCity(subIndex) {
      this.$emit('selectHotCity', subIndex)
      this.close()
      this.hotSelectIndex = subIndex
      this.selectIndexArr = []
      this.dataList = ['请选择']
      this.codeList = []
      // const cityObj = this.hotList[subIndex]
      // // console.log('--cityObj:', cityObj)
      // this.findProviceCity(cityObj)
      // clearTimeout(this.timeoutId)
      // this.timeoutId = setTimeout(() => {
      //   this.findProviceCity(cityObj)
      // }, 200)
    },
    stopTouchMove() {
      // console.log('--stopTouchMove:')
      return false
    },
    touchstart(e) {
      this.isTouch = true
      // console.log('-----touchstart-pageY:', e.changedTouches[0].pageY)
      // 只处理单个手指触摸
      this.touchElements(e.changedTouches[0].pageY)
    },

    touchElements(e) {
      // console.log('-----touchElements:', Math.floor((e - this.indexBoxInfo.top) / this.indexBoxInfo.childHeight))
      this.goIndexView(Math.floor((e - this.indexBoxInfo.top) / this.indexBoxInfo.childHeight))
    },

    touchmove(e) {
      this.isTouch = true
      this.touchElements(e.changedTouches[0].pageY)
    },

    touchend() {
      // 防止动画消失太快
      clearTimeout(this.timeoutIdTwo)
      this.timeoutIdTwo = setTimeout(() => {
        this.isTouch = false
      }, 300)
    },
    async goIndexView(index) {
      if (index === this.currentIdex) return
      index =
        index > this.cityAreaArray[this.currentIndex].length - 1
          ? this.cityAreaArray[this.currentIndex].length - 1
          : index
      index = index < 0 ? 0 : index
      this.currentIdex = index
      let height = 0

      const classStr = `.content .content-box .swiper-item .scroll-view-item${this.currentIndex} .address_item`
      const res = await this.getDomInfo(classStr, true)
      const arr0 = res && Array.isArray(res) ? res : []
      if (arr0) {
        arr0.forEach((item, i) => {
          if (i <= index - 1) {
            height += item.height
          }
        })
        console.log('-----height:', height)
        this.goTop()
        if (this.currentIndex === 0) {
          height += this.indexBoxInfo.hotHeight
        }
        this.$nextTick(function() {
          this.scrollTop = height
        })
      }
    },
    getDomInfo(selector, all) {
      // 可一次查多个元素selectAll
      return new Promise(resolve => {
        uni
          .createSelectorQuery()
          .in(this)
          [all ? 'selectAll' : 'select'](selector)
          .boundingClientRect(rect => {
            if (all && Array.isArray(rect) && rect.length) {
              resolve(rect)
            }
            if (!all && rect) {
              resolve(rect)
            }
          })
          .exec()
      })
    },
    goTop() {
      // 解决view层不同步的问题
      this.scrollTop = this.oldScrollTop
      this.$nextTick(function() {
        this.scrollTop = 0
      })
    },
    // eslint-disable-next-line space-before-function-paren
    scroll: debounce(async function(e) {
      // console.log('----scroll:', e.detail.scrollTop)
      this.oldScrollTop = e.detail.scrollTop
      if (this.isTouch) return
      let height = 0
      let indexs = 0
      const classStr = `.content .content-box .box-di .swiper .swiper-item .scroll-view-item${this.currentIndex} .address_item`
      const res = await this.getDomInfo(classStr, true)
      const arr0 = res && Array.isArray(res) ? res : []
      if (arr0) {
        arr0.forEach((item, index) => {
          height += item.height
          if (this.currentIndex === 0 && e.detail.scrollTop - this.indexBoxInfo.hotHeight >= height) {
            indexs = index + 1
          } else if (this.currentIndex !== 0 && e.detail.scrollTop >= height) {
            indexs = index + 1
          }
        })
        this.currentIdex = indexs
      }
    }, 0),
    select_top_item_click(index) {
      // console.log('select_top_item_click')
      this.currentIndex = index
      this.currentIdex = 0
      this.goTop()
      this.$nextTick(() => {
        this.changeIndicator(index)
      })
    },
    swiperChange(event) {
      const index = event.detail.current
      this.currentIndex = index
      this.currentIdex = 0
      this.goTop()
      this.changeIndicator(index)
    },
    changeIndicator(index) {
      const indicatorWidth = this.rpxToPx(82)
      const query = uni.createSelectorQuery().in(this)
      const arr = query.selectAll('.select_top_item .address_value')
      arr
        .fields(
          {
            size: true,
            scrollOffset: false
          },
          data => {
            // console.log('changeIndicator1',data)
            const width0 = this.rpxToPx(160)
            const start0 = this.rpxToPx(76)
            const itemWidth = data[index].width
            const itemCenterX = start0 + index * width0 + itemWidth / 2
            const left = itemCenterX - indicatorWidth / 2
            this.indicatorStyleLeft = this.pxToRpx(left)
          }
        )
        .exec()
    },

    // rpx转px
    rpxToPx(rpx) {
      return uni.upx2px(rpx)
    },
    // px转rpx
    pxToRpx(px) {
      // 计算比例
      const scale = uni.upx2px(100) / 100
      return px / scale
    },
    address_item_click0(swiper_index, index, idex) {
      console.log('address_item_click0====', swiper_index, index, idex)
      this.selectIndexArr.splice(swiper_index, 5, [index, idex])

      this.hotSelectIndex = undefined

      // 判断当前是否为最下一级
      if (swiper_index === 0) {
        // 第一级
        console.log('address_item_click0 this.cityAreaArray=====', this.cityAreaArray)
        const swiperObj = this.cityAreaArray[swiper_index]
        const curObj = swiperObj[index]
        const currentObj = curObj.data[idex]
        const city = currentObj.text

        this.dataList.splice(swiper_index, 5, city)
        this.codeList.splice(swiper_index, 5, currentObj.value)
        this.dataList.splice(swiper_index + 1, 0, '请选择')
        this.codeList.splice(swiper_index + 1, 0, null)
        console.log('address_item_click0 this.dataList=====', this.dataList)
        console.log('address_item_click0 this.codeList=====', this.codeList)
        const arr = this.generateArray(currentObj.children)
        this.cityAreaArray.splice(swiper_index + 1, 1, arr)
        // 刷新索引位置信息
        this.getIndexBoxInfo()
        clearTimeout(this.timeoutIdThree)
        this.timeoutIdThree = setTimeout(() => {
          this.currentIndex = 1
          this.changeIndicator(1)
        }, 50)
        if (this.depth <= 1) {
          this.$emit('selectAddress', { text: this.dataList, code: this.codeList })
          this.close()
        }
      } else {
        if (index === '') {
          this.dataList.splice(swiper_index, 5, '全部')
          this.codeList.splice(swiper_index, 5, '')
          this.dataList.splice(swiper_index + 1, 0, '')
          this.codeList.splice(swiper_index + 1, 0, '')
          console.log('address_item_click0 全部 this.dataList=====', this.dataList)
          console.log('address_item_click0 全部 this.codeList=====', this.codeList)
          // 选择成功返回数据
          this.$emit('selectAddress', { text: this.dataList, code: this.codeList })

          this.$nextTick(() => {
            this.changeIndicator(swiper_index)
          })
          clearTimeout(this.timeoutIdFive)
          this.timeoutIdFive = setTimeout(() => {
            this.close()
          }, 200)
        } else {
          const swiperObj = this.cityAreaArray[swiper_index]
          const curObj = swiperObj[index]
          const currentObj = curObj.data[idex]

          // 无论是否有子项都直接返回
          this.dataList.splice(swiper_index, 1, currentObj.text)
          this.codeList.splice(swiper_index, 1, currentObj.value)
          this.$emit('selectAddress', { text: this.dataList, code: this.codeList })
          this.close()
          return
        }
        const swiperObj = this.cityAreaArray[swiper_index]
        const curObj = swiperObj[index]
        const currentObj = curObj.data[idex]
        const area = currentObj.children
        if (area !== undefined && area && area.length > 0) {
          const city = currentObj.text

          this.dataList.splice(swiper_index, 5, city)
          this.codeList.splice(swiper_index, 5, currentObj.value)
          this.dataList.splice(swiper_index + 1, 0, '请选择')
          this.codeList.splice(swiper_index + 1, 0, null)
          console.log('address_item_click0 this.dataList=====', this.dataList)
          console.log('address_item_click0 this.codeList=====', this.codeList)
          const arr = this.generateArray(area)
          this.cityAreaArray.splice(swiper_index + 1, 1, arr)
          // 刷新索引位置信息
          this.getIndexBoxInfo()
          clearTimeout(this.timeoutIdFour)
          this.timeoutIdFour = setTimeout(() => {
            this.currentIndex = swiper_index + 1
            this.changeIndicator(swiper_index + 1)
          }, 50)
        } else {
          const city = currentObj.text
          this.dataList.splice(swiper_index, 1, city)
          this.codeList.splice(swiper_index, 1, currentObj.value)
          // 选择成功返回数据
          this.$emit('selectAddress', { text: this.dataList, code: this.codeList })

          this.$nextTick(() => {
            this.changeIndicator(swiper_index)
          })
          clearTimeout(this.timeoutIdFive)
          this.timeoutIdFive = setTimeout(() => {
            this.close()
          }, 200)
        }
      }
    },
    getIndexBoxInfo() {
      this.$nextTick(() => {
        clearTimeout(this.timeoutIdSix)
        this.timeoutIdSix = setTimeout(async () => {
          const hotStr = '.content .content-box  .box-di .swiper .swiper-item .scroll-view-item0 .hot'
          const indexBoxHotDomInfo = await this.getDomInfo(hotStr)
          const indexBoxDiDomInfo = await this.getDomInfo('.content .content-box .box-di')
          const indexBoxDomInfo = await this.getDomInfo('.content .content-box .box-di .indexBox')

          indexBoxDomInfo.hotHeight = indexBoxHotDomInfo.height
          indexBoxDomInfo.childHeight = indexBoxDomInfo.height / this.cityAreaArray[this.currentIndex].length
          indexBoxDomInfo.relativeTop = indexBoxDomInfo.top - indexBoxDiDomInfo.top
          indexBoxDomInfo.parentsNodeTop = indexBoxDiDomInfo.top
          this.indexBoxInfo = indexBoxDomInfo
          // console.log('----indexBoxDomInfo:',indexBoxDomInfo)
        })
      })
    },
    generateArray(arr) {
      let array = JSON.parse(JSON.stringify(arr))
      array = array.map((item, index) => {
        // item.name = item.name
        item.pinyin = convertPinyin(item.text, 1)
        return item
      })
      const arrGenerate = []
      for (var i = 0; i < 26; i++) {
        var letter = String.fromCharCode(65 + i)
        const obj = {
          name: letter,
          data: []
        }
        array.forEach((item, index) => {
          if (item.pinyin === letter || item.pinyin === letter.toLowerCase()) obj.data.push(item)
        })
        if (obj.data.length > 0) {
          arrGenerate.push(obj)
        }
      }
      return arrGenerate
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
@mixin no-wrap() {
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}
.content {
  width: 100%;
  height: auto;
  position: relative;
  overflow: hidden;
  border-radius: 0;
  border-top: 1rpx solid #ededed;
  padding: 0;
  .content-box {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 808rpx;
  }
  .select_top {
    width: 100%;
    height: 80rpx;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding: 20rpx 20rpx 20rpx 80rpx;
    position: relative;
    box-sizing: border-box;
    .select_top_item {
      width: 160rpx;
      font-size: 28rpx;
      @include no-wrap();
    }
    .indicator {
      position: absolute;
      width: 82rpx;
      height: 6rpx;
      left: 76rpx;
      bottom: 0;
      transition: left 0.5s ease;
      background-image: url(https://fscdn.zto.com/fs41/M0B/E3/A7/CgRRbWVUm6KAEYwHAAAAv0iej8I717.png);
      background-size: 100% 100%;
      background-repeat: no-repeat;
      // background-position: center center;
    }
  }
  .box-di {
    width: 750rpx;
    height: 718rpx;
    box-sizing: border-box;
    position: relative;
    // left: 0;
    // top: 0;
    // bottom: 0;
    // right: 0;
    .indexBox {
      z-index: 999;
      top: 50%;
      transform: translate(0, -50%);
      display: flex;
      position: absolute;
      flex-direction: column;
      right: 0;
      gap: 5rpx;

      .index {
        width: 35rpx;
        height: 35rpx;
        font-size: 22rpx;
        font-weight: 400;
        color: #c2c4c8;
        display: flex;
        align-items: center;
        border-radius: 50%;
        justify-content: center;
      }
    }

    .moveBox {
      z-index: 9999;
      width: 100rpx;
      height: 100rpx;
      background: white;
      position: fixed;
      right: 60rpx;
      top: 0;
      transform: rotate(-45deg);
      border-radius: 100px 100px 0 100px;
      transition: all 0.2s;
      opacity: 0;
      display: flex;
      align-items: center;
      justify-content: center;

      .text {
        transform: rotate(45deg);
        // color: white;
        font-size: 30rpx;
      }
    }
    .noShow {
    }

    .show {
      opacity: 1;
    }
  }
  .swiper {
    height: 100%;
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    right: 0;
    .swiper-item {
      height: 100%;

      .hot {
        padding: 10rpx;
        .hot-title {
          color: #999da3;
          font-family: PingFang SC;
          font-size: 28rpx;
          font-weight: 400;
          line-height: 36rpx;
          height: 36rpx;
          margin-top: 20rpx;
        }
        .hot-list {
          padding: 20rpx 0;
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          .hot-list-item {
            width: 158rpx;
            height: 52rpx;
            line-height: 52rpx;
            border-radius: 32rpx;
            background: #f2f3f5;
            text-align: center;
            color: #5c626c;
            font-size: 26rpx;
          }
          .hot-list-item-active {
            background: #e6f0ff;
            color: #006aff;
          }
          .hot-list-item:nth-child(4n + 1),
          .hot-list-item:nth-child(4n + 2),
          .hot-list-item:nth-child(4n + 3) {
            margin-right: 19rpx;
          }
          .hot-list-item:nth-child(n + 5) {
            margin-top: 20rpx;
          }
        }
      }
      .scroll-view-item {
        height: 100%;
        padding: 0 20rpx;
        .address_all_item {
          padding-left: 80rpx;
          height: 68rpx;
          font-size: 28rpx;
          line-height: 68rpx;
        }
        .address_item {
          .address_item_sub {
            padding: 16rpx 0 16rpx 80rpx;
            font-size: 28rpx;
            position: relative;
            .zimu {
              position: absolute;
              left: 20rpx;
              top: 50%;
              transform: translateY(-50%);
              color: #c2c4c8;
            }
            .address_item_sub_txt {
              color: #1f2835;
              &.address_item_sub_txt_active {
                color: #006aff;
              }
            }
          }
        }
      }
    }
  }
}
</style>
