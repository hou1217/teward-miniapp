<template>
  <block>
    <view class="content">
      <view class="address" :style="logoText === '收' ? '	background-color: #FEFAF3;' : ''">
        <view class="logo">
          <image
            class="logo-image"
            :src="
              logoText === '寄'
                ? 'https://fscdn.zto.com/fs21/M03/A8/99/CgRRhGL58Y-AeyZ9AAAH96hsSzQ333.png'
                : 'https://fscdn.zto.com/fs41/M04/7C/89/CgRReWZrrIeAYBfpAAADleel4jY505.png'
            "
          ></image>
        </view>
        <view class="info" @tap.stop.prevent="onClickAddress">
          <view class="name ellipsis-1">
            <view v-if="objAddres.name">{{ objAddres.name + ' ' + objAddres.phone }}</view>
            <view v-else class="tip1">{{
              logoText == '寄' ? '填写寄件地址' : isReturn ? '填写退货仓收件地址' : '填写收件地址'
            }}</view>
          </view>
          <view class="province ellipsis-2">
            <view v-if="objAddres && objAddres.province" class="ellipsis-2">{{
              objAddres.province + objAddres.city + objAddres.district + objAddres.address
            }}</view>
            <view v-else class="tip2">{{
              logoText == '寄'
                ? isReturn
                  ? '点击输入您的退货仓收件地址'
                  : '点击输入您的寄件地址'
                : '点击输入/粘贴至智能填写，自动识别'
            }}</view>
          </view>
        </view>
        <view class="y-line"></view>
        <text v-if="logoText === '寄' || logoText === '收'" class="opt" @tap.stop.prevent="onClickAddressBook"
          >地址簿</text
        >
        <i-icon v-else type="trash" :size="46" color="#999" class="opt" @tap.native.stop.prevent="onClickDelete" />
      </view>

      <view v-if="logoText !== '寄'" class="goods">
        <view v-if="from !== 'viewShare'" class="x-line"></view>
        <view v-if="from !== 'viewShare'" class="info" @tap.stop.prevent="showGoods">
          <text class="label">{{ downOrderType === 1 ? '物品信息' : '物品信息及增值服务' }}</text>
          <text class="service serviceAndIncrement ellipsis-1"> {{ getObjectInfo(objAddres) }} </text>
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
            :value="objAddres.remark"
            type="text"
            confirm-type="done"
            @input="onInputRemark"
          />
        </view>
      </view>
    </view>
  </block>
</template>

<script>
import iIcon from '@/components/icon/index'
import iPopup from '@/components/popup/index'

export default {
  components: {
    iIcon,
    iPopup
  },
  /**
   * 组件的属性列表
   */
  props: {
    dataIndex: {
      type: Number,
      default: 0
    },
    logoText: {
      type: String,
      default: '寄'
    },
    address: {
      type: Object,
      default() {
        return {}
      }
    },
    from: {
      type: String,
      default: ''
    },
    downOrderType: {
      type: Number,
      default: 0
    },
    isReturn: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      // goodsTypeList: ['文件', '数码产品', '生活用品', '服饰', '食品', '其他'],
      goodsTypeList: [
        {
          value: '其他'
        }
      ],

      currentPackageCount: 1,
      currentWeight: 1,
      currentCod: null,
      currentGoodsType: '',
      otherGoodsType: '',
      otherGoodsTypeFocus: false,
      goodsVisible: false,
      minCountStatus: 'disabled',
      maxCountStatus: 'normal',
      minWeightStatus: 'disabled',
      maxWeightStatus: 'normal',
      showCodHelpTips: false,
      typelook: '',
      incrementVisible: false,
      incrementPlaceholder: '',
      money: '',
      type: '',
      daishouMoney: '',
      baojiaMoney: '',
      daofuMoney: '',
      objAddres: {}
    }
  },
  computed: {},
  watch: {
    address: {
      handler(newVal) {
        if (!newVal) {
          this.objAddres = {}
          return
        }
        // console.log('-----newVal:', newVal)
        this.objAddres = JSON.parse(JSON.stringify(newVal))
      },
      immediate: true
    },
    logoText: {
      handler(newVal) {
        this.setData({
          logoText: newVal || '寄'
        })
      },

      immediate: true
    }
  },
  created() {},
  mounted() {},
  /**
   * 组件的方法列表
   */
  methods: {
    getObjectInfo(obj) {
      const { packageCount, weight, goodsType, daishouMoney, baojiaMoney, daofuMoney } = obj
      const str1 = `${packageCount}单 ${weight}kg ${goodsType}`
      const str2 = daishouMoney ? `代收${daishouMoney}元` : ''
      const str3 = baojiaMoney ? `保价${baojiaMoney}元` : ''
      const str4 = daofuMoney ? `到付${daofuMoney}元` : ''
      return `${str1} ${str2} ${str3} ${str4}`
    },
    onClickAddress() {
      this.$emit('info', {
        index: this.dataIndex
      })
    },

    onClickAddressBook() {
      this.$emit('book')
    },

    onClickDelete() {
      this.$emit('delete', {
        index: this.dataIndex
      })
    },

    onInputRemark(e) {
      this.$emit('remark', {
        index: this.dataIndex,
        detail: e.detail
      })
    },
    showGoods() {
      this.$emit('showGoods', {
        index: this.dataIndex
      })
    },
    onTouchMove() {}
  }
}
</script>
<style lang="scss" scoped>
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
view {
  box-sizing: border-box;
}
::v-deep .placeholder32 {
  font-size: 28rpx !important;
  font-weight: normal !important;
  color: #999999 !important;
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
      padding: 36rpx 30rpx;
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
.content {
  width: 710rpx;
  border-radius: 24rpx;
  background: #fff;
  margin: auto;
  /* box-shadow: 0 2rpx 10px rgba(0, 0, 0, 0.1); */
  // border: 1rpx solid rgba(0, 0, 0, 0.1);
}

.address {
  height: 150rpx;
  border-radius: 16rpx 16rpx 0 0;
  display: flex;
  align-items: center;
}

.logo {
  margin: 0 28rpx;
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

.address .info {
  flex: 1;
  padding: 30rpx 20rpx 30rpx 0;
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
  font-size: 30rpx;
}

.tip2 {
  color: #ccc;
  font-size: 26rpx;
}

.name {
  color: #000000;
  font-weight: 500;
  font-size: 32rpx;
}

.province {
  color: #333333;
  font-size: 26rpx;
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
  font-size: 26rpx;
}

.opt {
  color: #333333;
  font-size: 24rpx;
  width: 130rpx;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.goods .info {
  padding: 0 30rpx;
  height: 88rpx;
  display: flex;
  align-items: center;
}

.label {
  color: #333;
  font-weight: 500;
  font-size: 28rpx;
}

.service {
  flex: 1;
  text-align: right;
  &.serviceAndIncrement {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
  }
}

.enter {
  display: inline-block;
  content: '';
  height: 16rpx;
  width: 16rpx;
  border-width: 1px 1px 0 0;
  border-color: #999;
  border-style: solid;
  transform: rotate(45deg);
}

.remark {
  color: #333;
  font-size: 28rpx;
  text-align: right;
  flex: 1;
  height: 80rpx;
}

.remark-placeholder {
  color: #ccc;
  font-size: 28rpx;
}

.goods-popup {
  background-color: #f3f3f3;
  border-radius: 16rpx 16rpx 0px 0px;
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
  width: 690rpx;
  height: 2rpx;
  background-color: #d9d9d9;
  margin-left: 30rpx;
}

.cod {
  margin-top: 30rpx;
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
  padding: 24rpx 0 22rpx 0;
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  border-bottom: 2rpx solid #e6e6e6;
}

.goods-type-item {
  width: 210rpx;
  height: 66rpx;
  line-height: 66rpx;
  text-align: center;
  border: 2rpx solid #f6f6f6;
  border-radius: 32rpx;
  background-color: #f6f6f6;
  color: #333;
  font-size: 26rpx;
  margin-bottom: 20rpx;
  margin-right: 20rpx;
}

.goods-type-item-selected {
  width: 210rpx;
  height: 66rpx;
  line-height: 66rpx;
  text-align: center;
  border: 2rpx solid #0659ee;
  background-color: #eef6ff;
  border-radius: 32rpx;
  color: #0659ee;
  font-size: 26rpx;
  margin-bottom: 20rpx;
  margin-right: 20rpx;
}

.goods-type-input {
  height: 80rpx;
  border-bottom: 2rpx solid #d9d9d9;
  color: #333;
  font-size: 28rpx;
}
.confirm-btn {
  width: 100%;
  padding: 24rpx 30rpx 50rpx;
  background-color: #ffffff;
}
.confirm {
  height: 80rpx;
  line-height: 80rpx;
  background-color: #0659ee;
  border-radius: 8rpx;
  color: #fff;
  font-size: 34rpx;
  text-align: center;
}

.confirm:active {
  opacity: 0.7;
}
</style>
