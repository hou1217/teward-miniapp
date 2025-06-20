<template>
  <view class="container">
    <view class="topLines"></view>
    <view class="goods">
      <template v-if="from !== 'viewShare'">
        <view class="goods-title">物品类型</view>
        <goods-type-info
          ref="goodsTypeInfo"
          :currentGoodsType="currentGoodsType"
          :currentGoodsValue="currentGoodsValue"
          :otherGoodsType="otherGoodsType"
          :otherGoodsTypeFocus="otherGoodsTypeFocus"
          :goodsTypeList="goodsTypeList"
          @onChangeGoodsType="onChangeGoodsType"
          @input="onInputOtherGoodsType"
        ></goods-type-info>
      </template>
      <view class="goods-title">物品数量</view>
      <view v-if="from !== 'modifyModel'" class="wcount marginOne">
        <view class="baoguo">包裹数量</view>
        <view v-if="from === 'editExpress'" class="count">1<view class="dan">单</view></view>
        <view v-else class="count">
          <zto-weight-input
            ref="orders"
            v-model="currentPackageCount"
            :max="10"
            :types="'order'"
            @input="handleInput($event, 'order')"
          ></zto-weight-input>
          <view class="dan">单</view>
        </view>
      </view>
      <view class="wcount marginTwo">
        <view class="baoguo">重量</view>
        <view class="count">
          <zto-weight-input
            ref="weight"
            v-model="currentWeight"
            :max="100"
            :min="0"
            @input="handleInput($event, 'weight')"
          ></zto-weight-input>
          <view class="dan">kg</view>
        </view>
      </view>
    </view>
    <view v-if="isShowAddValue" class="valueAdd">
      <view class="valueAdd-title">增值服务</view>
      <view class="warning-tag">中通标快或其他服务在打单环节选择，最终增值以打单时的选择为准</view>
      <view v-if="isShowDaiItem" class="item firstItem">
        <view class="item-wrap">
          <view class="item-title">代收货款</view>
          <view v-if="isShowDaiSwitch" class="item-value">
            <zto-switch :checked="isDaiShou" @change="changeSwitch($event, 'daishou')"></zto-switch>
          </view>
          <view v-else class="item-value-txt">
            代收货款不可与到付同时使用
          </view>
        </view>
        <block v-if="isShowDaiSwitch && isDaiShou">
          <zto-number-input
            v-model="daishouMoney"
            :types="'daishou'"
            :title="'代收金额'"
            :tips="'代收金额最多支持一万元'"
            :errorTips="errorDaiTips"
            :placeholdStr="'1<代收金额(￥)≤10000，小数点后2位'"
            @input="getInput($event, 'daishou')"
          ></zto-number-input>
        </block>
      </view>
      <view v-if="isShowDaoItem" class="item">
        <view class="item-wrap">
          <view class="item-title">到付</view>
          <view v-if="isShowDaoSwitch" class="item-value">
            <zto-switch :checked="isDaoFu" @change="changeSwitch($event, 'daofu')"></zto-switch>
          </view>
          <view v-else class="item-value-txt">
            到付不可与代收货款、保价同时使用
          </view>
        </view>
        <block v-if="isShowDaoSwitch && isDaoFu">
          <zto-number-input
            v-model="daofuMoney"
            :types="'daofu'"
            :title="'到付金额'"
            :tips="'到付金额最多支持200元'"
            :errorTips="errorDaoTips"
            :placeholdStr="'1<到付金额(￥)≤200，小数点后2位'"
            :max="200"
            @input="getInput($event, 'daofu')"
          ></zto-number-input>
        </block>
      </view>
      <view v-if="isShowBaoItem" class="item">
        <view class="item-wrap">
          <view class="item-title">保价</view>
          <view v-if="isShowBaoSwitch" class="item-value">
            <zto-switch :checked="isBaojia" @change="changeSwitch($event, 'baojia')"></zto-switch>
          </view>
          <view v-else class="item-value-txt">
            保价不可与到付同时使用
          </view>
        </view>
        <block v-if="isShowBaoSwitch && isBaojia">
          <zto-number-input
            v-model="baojiaMoney"
            :types="'baojia'"
            :title="'保价金额'"
            :tips="'保价金额最多支持三万元'"
            :errorTips="errorBaoTips"
            :placeholdStr="'1<保价金额(￥)≤30000，仅支持整数'"
            :max="30000"
            @input="getInput($event, 'baojia')"
          ></zto-number-input>
        </block>
      </view>
    </view>
    <view
      v-if="beefAndMuttons.length && (isPrintPackageShow || (isPrintPackageOtherShow && businessGrayBeef))"
      class="packageCarton"
    >
      <view class="packageCarton-title">包装纸箱服务</view>
      <view class="packageCarton-tabs">
        <view class="tab-one">包装名称</view>
        <view class="tab-one">尺寸</view>
        <view class="tab-one">价格</view>
      </view>
      <view class="packageCarton-scroll">
        <view
          v-for="(item, index) in beefAndMuttons"
          :key="index"
          class="packageCarton-item"
          @tap.stop="choiceBeef(index)"
        >
          <view class="courier-column-left"
            ><span>{{ item.name }}</span>
            <span>{{ item.shortName }}</span>
            <span>{{ item.size }}</span>
            <span>{{ item.price }}</span></view
          >
          <view class="courier-column-right">
            <radio style="transform:scale(0.7)" color="#0659EE" :value="index" :checked="index === selectIndex" />
          </view>
        </view>
      </view>
    </view>
    <zto-submit-btn ref="submitSf" :disabled="!isSubmit" @submitBtn="submitBtn"></zto-submit-btn>
  </view>
</template>

<script>
import { getFavoriteGood } from '@/utils/service'
import goodsTypeInfo from '../components/goodsTypeInfo/index.vue'
import { showTip } from '@/utils/util'
import { isEmpty } from '@/utils/lang'
import { queryPackageApi, grayOtherApi } from '@/api/address'

const app = getApp()
export default {
  components: {
    goodsTypeInfo
  },
  data() {
    return {
      from: '',
      index: null,
      address: {},
      currentGoodsType: 0,
      currentGoodsValue: '',
      otherGoodsType: '',
      otherGoodsTypeFocus: false,
      weight: 1,
      goodsTypeList: [
        {
          value: '其他'
        }
      ],
      currentPackageCount: 1,
      currentWeight: 1,
      isDaiShou: false,
      isDaoFu: false,
      isBaojia: false,
      isSubmit: true,
      daishouMoney: '',
      daofuMoney: '',
      baojiaMoney: '',
      errorDaiTips: '',
      errorDaoTips: '',
      errorBaoTips: '',
      beefAndMuttons: [],
      selectIndex: '',
      packageCartonId: '',
      packageCartonTxt: '',
      isLogin: false,
      businessUserId: '',
      businessGrayBeef: false,
      downOrderType: ''
    }
  },
  computed: {
    // 能选择代收
    isShowDaiSwitch() {
      return !this.isDaoFu
    },
    // 能选择到付
    isShowDaoSwitch() {
      return !this.isDaiShou && !this.isBaojia
    },
    // 能选择保价
    isShowBaoSwitch() {
      return !this.isDaoFu
    },
    isShowAddValue() {
      const { from } = this
      if (from === 'editExpress') {
        return (
          (this.address.collectionMoney || this.address.topayMoney || this.address.freightMoney) &&
          this.downOrderType !== 1 &&
          this.downOrderType !== '1'
        )
      }
      console.log('isShowAddValue===>', this.downOrderType)
      if (
        from === 'returnOrder' ||
        from === 'editExpress' ||
        from === 'newOrder' ||
        from === 'viewShare' ||
        from === 'orderToBus' ||
        from === 'modifyModel'
      ) {
        return this.downOrderType !== 1 && this.downOrderType !== '1'
      }
      return true
    },
    isShowDaiItem() {
      const { from } = this
      if (from === 'editExpress') {
        return !!this.address.collectionMoney
      }
      return true
    },
    isShowDaoItem() {
      const { from } = this
      if (from === 'editExpress') {
        return !!this.address.topayMoney
      }

      return true
    },
    isShowBaoItem() {
      const { from } = this
      if (from === 'editExpress') {
        return !!this.address.freightMoney
      }
      return true
    },
    isPrintPackageShow() {
      const { from, businessUserId } = this
      return (
        !businessUserId &&
        app.globalData.store.getters.grayMap &&
        app.globalData.store.getters.grayMap.printPackage &&
        (from === 'editExpress' || from === 'newOrder')
      )
    },
    isPrintPackageOtherShow() {
      const { from, businessUserId } = this
      return businessUserId && (from === 'orderToBus' || from === 'viewShare')
    }
  },
  async onLoad(options) {
    // 查询登陆情况
    console.log('物品信息options', options)
    const res = await this.$handleUserLogin(false)
    this.isLogin = !!res
    this.from = options.from ? options.from : ''
    this.index = options.index ? options.index : null
    this.businessUserId = options.businessUserId || ''
    console.log('options===>', options)
    if (this.from === 'editExpress') {
      const address = options.address ? JSON.parse(decodeURIComponent(options.address)) : {}
      address.goodsType = address.title
      this.address = address
      this.currentPackageCount = 1
      const weight = this.address.weight || 1
      this.currentWeight = weight / 1000 || 1
      this.daishouMoney = this.address.collectionMoney || ''
      this.daofuMoney = this.address.topayMoney || ''
      this.baojiaMoney = this.address.freightMoney || ''
      this.packageCartonId = this.address.packageCartonId || ''
      this.downOrderType = options.downOrderType || ''
      if (this.downOrderType === 1 || this.downOrderType === '1') {
        this.daishouMoney = ''
        this.daofuMoney = ''
        this.baojiaMoney = ''
      }
    } else if (this.from === 'newOrder') {
      const address = options.address ? JSON.parse(decodeURIComponent(options.address)) : {}
      this.address = address
      this.currentPackageCount = this.address.packageCount || 1
      this.currentWeight = this.address.weight || 1
      this.daishouMoney = this.address.daishouMoney || ''
      this.daofuMoney = this.address.daofuMoney || ''
      this.baojiaMoney = this.address.baojiaMoney || ''
      this.packageCartonId = this.address.packageCartonId || ''
      this.downOrderType = options.downOrderType || ''
    } else if (this.from === 'returnOrder') {
      const address = options.address ? JSON.parse(decodeURIComponent(options.address)) : {}
      this.address = address
      this.currentPackageCount = this.address.packageCount || 1
      this.currentWeight = this.address.weight || 1
      this.daishouMoney = this.address.daishouMoney || ''
      this.daofuMoney = this.address.daofuMoney || ''
      this.baojiaMoney = this.address.baojiaMoney || ''
    } else if (this.from === 'modifyModel' || this.from === 'orderToBus' || this.from === 'viewShare') {
      // 寄件码模版新增编辑页OR寄件码下单页进来
      const address = options.goodsInfo ? JSON.parse(decodeURIComponent(options.goodsInfo)) : {}
      this.address = address
      this.currentPackageCount = this.address.packageCount || 1
      this.currentWeight = this.address.weight || 1
      this.daishouMoney = this.address.daishouMoney || ''
      this.daofuMoney = this.address.daofuMoney || ''
      this.baojiaMoney = this.address.baojiaMoney || ''
      this.packageCartonId = this.address.packageCartonId || ''
      this.downOrderType = options.downOrderType || ''
    }

    if (this.daofuMoney) {
      this.isDaiShou = false
      this.isBaojia = false
      this.isDaoFu = true
      this.daishouMoney = ''
      this.baojiaMoney = ''
    }

    if (this.daishouMoney) {
      this.isDaoFu = false
      this.isDaiShou = true
      this.daofuMoney = ''
    }
    if (this.baojiaMoney) {
      this.isDaoFu = false
      this.isBaojia = true
      this.daofuMoney = ''
    }
    console.log('----packageCartonId:', this.packageCartonId)

    this.getGoods()
    if (this.isPrintPackageOtherShow) {
      this.grayOther()
    }
    this.queryPackage()
  },
  onShow() {},
  methods: {
    grayOther() {
      // const app = getApp()
      // const userId = app.globalData.store.getters.userId
      // console.log('-------grayOther:', userId)
      const id = this.businessUserId.toString()
      grayOtherApi({ userIdList: [id], key: 'printPackage' })
        .then(res => {
          console.log('-------grayOtherApi:', res)
          if (res.status && res.result) {
            const result = res.result
            const resultMap = result.resultMap || {}
            this.businessGrayBeef = resultMap[id] || false
          }
        })
        .catch(err => {})
    },
    choiceBeef(index) {
      if (this.selectIndex === index) {
        this.selectIndex = ''
      } else {
        this.selectIndex = index
      }
    },
    // 牛羊肉
    queryPackage() {
      const that = this
      const { from } = that
      queryPackageApi({})
        .then(res => {
          if (res.status && res.result) {
            const result = res.result || {}
            let queryPackageCO = result.queryPackageCO || []
            queryPackageCO = queryPackageCO.map((el, index) => {
              return { ...el, id: index + 1 }
            })
            let remark = ''
            if (from === 'newOrder') {
              remark = that.address.remark
            } else if (from === 'editExpress') {
              remark = that.address.sellerMessage
            } else if (from === 'modifyModel' || from === 'orderToBus' || from === 'viewShare') {
              remark = that.address.remark
            }
            const index = queryPackageCO.findIndex(i => {
              const packageCartonTxt = `${i.name}${i.shortName}`
              if (i.id === that.packageCartonId && remark && remark.indexOf(packageCartonTxt) !== -1) {
                return true
              }
              return false
            })
            if (index !== -1) {
              that.selectIndex = index
            } else {
              const ins = queryPackageCO.findIndex(i => {
                const packageCartonTxt = `${i.name}${i.shortName}`
                if (remark && remark.indexOf(packageCartonTxt) !== -1) {
                  return true
                }
                return false
              })
              if (ins !== -1) {
                that.selectIndex = ins
              } else {
                that.selectIndex = ''
              }
            }
            that.beefAndMuttons = queryPackageCO
            return
          }
          that.beefAndMuttons = []
        })
        .catch(err => {
          that.beefAndMuttons = []
        })
    },
    getGoods() {
      getFavoriteGood({}).then(res => {
        if (res.status) {
          const list = res.result ? res.result : []
          let isOther = false
          list.forEach(element => {
            if (element.value === '其他') {
              isOther = true
            }
          })
          if (!isOther) {
            list.push(this.goodsTypeList[0])
          }
          this.goodsTypeList = list
          let currentGoodsType = -1
          const goodsTypeList = this.goodsTypeList || []
          console.log('goodsTypeList', goodsTypeList, this.address.goodsType)
          goodsTypeList.forEach((item, index) => {
            if (this.address.goodsType === item.value) {
              currentGoodsType = index
            }
          })
          if (currentGoodsType < 0) {
            if (this.address.goodsType) {
              currentGoodsType = goodsTypeList.length - 1
              this.otherGoodsTypeFocus = true
              this.currentGoodsValue = '其他'
            } else {
              currentGoodsType = 0
            }
          }
          this.currentGoodsType = currentGoodsType
          this.otherGoodsType = currentGoodsType === goodsTypeList.length - 1 ? this.address.goodsType : ''
        }
      })
    },
    onChangeGoodsType(e) {
      const index = e.currentTarget.dataset.index
      if (index === this.currentGoodsType) return
      this.currentGoodsType = index
      this.currentGoodsValue = this.goodsTypeList[index].value || ''
      this.otherGoodsType = ''
      this.otherGoodsTypeFocus = true
    },
    onInputOtherGoodsType(e) {
      this.otherGoodsType = e
    },
    handleInput(e, type) {
      if (type === 'order') {
        this.currentPackageCount = e
      } else if (type === 'weight') {
        this.currentWeight = e
      }
    },
    changeSwitch(checked, type) {
      if (type === 'daishou') {
        this.isDaiShou = checked
        if (!checked) {
          this.daishouMoney = ''
          this.errorDaiTips = ''
        }
      } else if (type === 'daofu') {
        this.isDaoFu = checked
        if (!checked) {
          this.daofuMoney = ''
          this.errorDaoTips = ''
        }
      } else if (type === 'baojia') {
        this.isBaojia = checked
        if (!checked) {
          this.baojiaMoney = ''
          this.errorBaoTips = ''
        }
      }
    },
    getInput(e, type) {
      if (type === 'daishou') {
        this.daishouMoney = e
        if (e) {
          this.errorDaiTips = ''
        }
      } else if (type === 'daofu') {
        this.daofuMoney = e
        if (e) {
          this.errorDaoTips = ''
        }
      } else if (type === 'baojia') {
        this.baojiaMoney = e
        if (e) {
          this.errorBaoTips = ''
        }
      }
    },
    submitBtn() {
      const packageCount = this.currentPackageCount
      const weight = this.currentWeight
      const goodsType = this.currentGoodsType
      const otherGoodsType = this.otherGoodsType
      const cod = this.daishouMoney
      const baojiaMoney = this.baojiaMoney
      const daofuMoney = this.daofuMoney
      if (!packageCount || packageCount < 1 || packageCount > 10) {
        showTip('包裹件数需为1~10件', '', 2000)
        return
      }

      if (!weight || weight <= 0 || weight > 100) {
        showTip('重量需为大于0小于等于100kg', '', 2000)
        return
      }

      if (this.isDaiShou && !cod && cod !== 0) {
        this.errorDaiTips = '请填写代收金额'
        if (this.isBaojia && !baojiaMoney && baojiaMoney !== 0) {
          this.errorBaoTips = '请填写保价金额'
        }
        return
      }
      if (this.isDaiShou && (cod || cod === 0) && (cod <= 1 || cod > 10000)) {
        showTip('1<代收金额(￥)≤10000，小数点后2位', '', 2000)
        return
      }

      if (this.isBaojia && !baojiaMoney && baojiaMoney !== 0) {
        this.errorBaoTips = '请填写保价金额'
        return
      }
      if (this.isBaojia && (baojiaMoney || baojiaMoney === 0) && (baojiaMoney <= 1 || baojiaMoney > 30000)) {
        showTip('1<保价金额(￥)≤30000，仅支持整数', '', 2000)
        return
      }

      if (this.isDaoFu && !daofuMoney && daofuMoney !== 0) {
        this.errorDaoTips = '请填写到付金额'
        return
      }
      if (this.isDaoFu && (daofuMoney || daofuMoney === 0) && (daofuMoney <= 1 || daofuMoney > 200)) {
        showTip('1<到付金额(￥)≤200，小数点后2位', '', 2000)
        return
      }

      if (goodsType === this.goodsTypeList.length - 1 && isEmpty(otherGoodsType)) {
        showTip('请输入物品类型', '', 2000)
        return
      }

      if (
        this.from === 'editExpress' &&
        ((this.address.collectionMoney && !cod) ||
          (this.address.freightMoney && !baojiaMoney) ||
          (this.address.topayMoney && !daofuMoney))
      ) {
        showTip('编辑订单不能消除增值服务', '', 2000)
        return
      }
      const item = this.beefAndMuttons.find((i, index) => index === this.selectIndex)
      let packageCartonId = ''
      let packageCartonTxt = ''

      if (item) {
        packageCartonId = item.id
        packageCartonTxt = `${item.name}${item.shortName}`
      }
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      if (lastPage) {
        if (this.from === 'editExpress') {
          const address = {
            weight: weight * 1000,
            daishouMoney: this.daishouMoney,
            baojiaMoney: this.baojiaMoney,
            daofuMoney: this.daofuMoney,
            goodsType:
              goodsType === this.goodsTypeList.length - 1 ? otherGoodsType : this.goodsTypeList[goodsType].value,
            packageCount,
            packageCartonId,
            packageCartonTxt
          }
          lastPage && lastPage.$vm.chooseGoodsInfo(address)
        } else if (this.from === 'returnOrder') {
          const address = {
            weight: weight,
            daishouMoney: this.daishouMoney,
            baojiaMoney: this.baojiaMoney,
            daofuMoney: this.daofuMoney,
            goodsType:
              goodsType === this.goodsTypeList.length - 1 ? otherGoodsType : this.goodsTypeList[goodsType].value,
            packageCount
          }
          lastPage && lastPage.$vm.chooseGoodsInfo(address)
        } else if (this.from === 'newOrder') {
          const address = {
            index: this.index,
            detail: {
              daishouMoney: this.daishouMoney,
              baojiaMoney: this.baojiaMoney,
              daofuMoney: this.daofuMoney,
              packageCount,
              weight,
              cod,
              goodsType:
                goodsType === this.goodsTypeList.length - 1 ? otherGoodsType : this.goodsTypeList[goodsType].value,
              packageCartonId,
              packageCartonTxt
            }
          }
          lastPage && lastPage.$vm.chooseGoodsInfo(address)
        } else if (this.from === 'modifyModel') {
          const address = {
            weight,
            daishouMoney: this.daishouMoney,
            baojiaMoney: this.baojiaMoney,
            daofuMoney: this.daofuMoney,
            goodsType:
              goodsType === this.goodsTypeList.length - 1 ? otherGoodsType : this.goodsTypeList[goodsType].value,
            packageCount,
            packageCartonId,
            packageCartonTxt
          }
          lastPage && lastPage.$vm.chooseGoodsInfo(address)
        } else if (this.from === 'orderToBus' || this.from === 'viewShare') {
          const goodsInfo = {
            weight,
            daishouMoney: this.daishouMoney,
            baojiaMoney: this.baojiaMoney,
            daofuMoney: this.daofuMoney,
            goodsType:
              goodsType === this.goodsTypeList.length - 1 ? otherGoodsType : this.goodsTypeList[goodsType].value,
            packageCount,
            packageCartonId,
            packageCartonTxt
          }
          const getObjectInfo = this.getObjectInfo(goodsInfo, this.from)
          const receives = lastPage.data.receive || []
          receives[this.index].getObjectInfo = getObjectInfo
          receives[this.index].goodsInfo = goodsInfo
          let remark = this.address.remark || ''
          const pinStr = '(纸箱+泡沫箱)'
          if (remark.indexOf(pinStr) !== -1) {
            const jieStr = this.removeBeforeSubstring(remark, pinStr)
            if (packageCartonId) {
              remark = `${packageCartonTxt} ${jieStr}`
            } else {
              remark = jieStr
            }
          } else if (packageCartonId) {
            remark = `${packageCartonTxt} ${remark}`
          }
          receives[this.index].remark = remark
          lastPage.setData({
            receive: receives
          })
        }
      }

      setTimeout(() => {
        uni.navigateBack({
          delta: 1
        })
      }, 600)
    },
    removeBeforeSubstring(str, substr) {
      return str.includes(substr) ? str.slice(str.indexOf(substr) + substr.length) : str
    },
    getObjectInfo(goodsInfo, from) {
      const { packageCount, weight, goodsType, daishouMoney, baojiaMoney, daofuMoney } = goodsInfo
      if (goodsType && weight) {
        let str1 = `${packageCount}单 ${weight}kg ${goodsType}`
        // 邀请下单不需要物品类型
        if (from === 'viewShare') str1 = `${packageCount}单 ${weight}kg`
        const str2 = daishouMoney ? `代收${daishouMoney}元` : ''
        const str3 = baojiaMoney ? `保价${baojiaMoney}元` : ''
        const str4 = daofuMoney ? `到付${daofuMoney}元` : ''
        return `${str1} ${str2} ${str3} ${str4}`
      }
      return `noResult`
    }
  }
}
</script>
<style scoped lang="scss">
@import '@/scss/themeVar.scss';
.container {
  position: relative;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  overflow: hidden;
  background: $--bg-blue;
  padding-bottom: 120rpx;
}
.topLines {
  position: fixed;
  left: 0;
  top: 0;
  width: 750rpx;
  border-top: 1px solid $--color-line-light;
  height: 1px;
  z-index: 999;
}
.goods {
  width: 100%;
  background: $--color-white;
  height: auto;
  padding: 0 32rpx;
  overflow: hidden;
  .goods-title {
    margin-top: 24rpx;
    font-weight: $--font-weight-600;
    height: 40rpx;
    line-height: 40rpx;
    display: flex;
    align-items: center;
    letter-spacing: 0px;
    color: $--color-text-primarys;
  }
  .wcount {
    width: 684rpx;
    height: 112rpx;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .baoguo {
      color: $--color-text-secondarys;
      font-size: 28rpx;
    }
    .count {
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: flex-end;
    }
    .dan {
      font-size: 28rpx;
      color: $--color-text-primarys;
      margin-left: 12rpx;
    }
    &.marginOne {
      margin-top: 24rpx;
      border-bottom: 1rpx solid $--color-line-light;
    }
  }
}

.valueAdd {
  width: 100%;
  height: auto;
  overflow: hidden;
  background: $--color-white;
  padding-top: 24rpx;
  margin-top: 20rpx;
  .valueAdd-title {
    height: 40rpx;
    padding-left: 32rpx;
    font-size: 32rpx;
    font-weight: 600;
    line-height: 40rpx;
    display: flex;
    align-items: center;
    letter-spacing: 0px;
    color: $--color-text-primarys;
  }
  .warning-tag {
    font-size: 24rpx;
    color: #faad14;
    margin-left: 32rpx;
    margin-top: 20rpx;
    box-sizing: border-box;
    background: #ffffff;
    display: inline;
    background-color: rgba(250, 173, 20, 0.1);
  }
  .item {
    width: 100%;
    min-height: 112rpx;
    border-bottom: 1rpx solid $--color-line-light;
    overflow: hidden;
    .item-title {
      font-size: 28rpx;
      color: $--color-text-secondarys;
    }
    .item-wrap {
      width: 100%;
      height: 112rpx;
      font-size: 28rpx;
      box-sizing: border-box;
      padding: 0 32rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  }

  .firstItem {
    margin-top: 20rpx;
  }
  .item-value-txt {
    height: 36rpx;
    opacity: 1;
    font-family: PingFang SC;
    font-size: 28rpx;
    font-weight: normal;
    line-height: 36rpx;
    text-align: right;
    letter-spacing: 0px;
    color: $--color-text-disabled;
  }
}
.packageCarton {
  width: 100%;
  height: auto;
  background: #fff;
  padding-top: 24rpx;
  margin-top: 20rpx;
  padding-bottom: 100rpx;
  .packageCarton-title {
    height: 40rpx;
    padding-left: 32rpx;
    font-size: 32rpx;
    font-weight: 600;
    line-height: 40rpx;
    display: flex;
    align-items: center;
    letter-spacing: 0px;
    color: $--color-text-primarys;
  }
  .packageCarton-tabs {
    width: 100%;
    height: 70rpx;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx 32rpx 0;
    .tab-one {
      height: 100%;
      font-size: 28rpx;
      color: #1f2835;
      font-weight: 600;
    }
  }
  .packageCarton-scroll {
    width: 100%;
    height: auto;
    font-size: 26rpx;
    font-weight: 400;
    .packageCarton-item {
      padding: 20rpx 32rpx;
      display: flex;
      align-items: center;
      position: relative;
      .courier-column-left {
        flex: 1;
      }
      &::after {
        position: absolute;
        content: '';
        left: 32rpx;
        right: 32rpx;
        bottom: 0;
        height: 1rpx;
        border-bottom: 1rpx solid #ededed;
      }
    }
    .packageCarton-item:last-child {
      &::after {
        display: none;
      }
    }
  }
}
</style>
