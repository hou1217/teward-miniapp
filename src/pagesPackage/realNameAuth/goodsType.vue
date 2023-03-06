<template>
  <view class="goodstypewrap">
    <checkbox-group @change="checkboxChange">
      <label v-for="(item, index) in typeList" :key="index" class="radio">
        <view class="typeone">
          <checkbox :checked="item.checked" :value="item.value" style="transform:scale(0.7)" /><text>{{
            item.value
          }}</text>
        </view>
      </label>
    </checkbox-group>
    <view class="opt">
      <button type="default" @tap.stop.prevent="onConfirm">确认</button>
    </view>
  </view>
</template>

<script>
import { queryGoodsType } from '@/utils/certificationService'

export default {
  data() {
    return {
      typeList: [],
      selectList: [],
      goodsTypeList: []
    }
  },
  onLoad() {},
  onShow() {
    const pages = getCurrentPages()
    const prevPage = pages[pages.length - 2]
    const goodsTypeList = prevPage.$vm.formModel.goodsTypeList
    this.goodsTypeList = goodsTypeList
    this.selectList = [...goodsTypeList]
    this.getQueryGoodsType()
  },
  methods: {
    async getQueryGoodsType() {
      const that = this
      const { status, result } = await queryGoodsType({})
      if (status) {
        if (result?.length > 0) {
          uni.setStorageSync('typeList', result)
        }
      }
      let typeList = uni.getStorageSync('typeList') || []
      if (typeList?.length > 0) {
        typeList = typeList.map(ele => {
          return {
            checked: !!that.goodsTypeList.includes(ele.value),
            value: ele.value
          }
        })
      }
      this.typeList = typeList
    },
    onConfirm(e) {
      const pages = getCurrentPages()
      const prevPage = pages[pages.length - 2]
      prevPage.$vm.formModel.goodsTypeList = [...this.selectList]
      uni.navigateBack()
    },
    checkboxChange(e) {
      const item = e.detail.value
      this.selectList = item
    }
  }
}
</script>

<style lang="scss">
page {
  background: #ffffff;
}
.goodstypewrap {
  padding: 30rpx;
  box-sizing: border-box;
  .typeone {
    margin-bottom: 20rpx;
    color: #333333;
    font-size: 28rpx;
    checkbox .wx-checkbox-input {
      border-radius: 50%; /* 圆角 */
      width: 46rpx; /* 背景的宽 */
      height: 46rpx; /* 背景的高 */
    }
    /* 选中后的 背景样式*/
    checkbox .wx-checkbox-input.wx-checkbox-input-checked {
      border: 1rpx solid #0659ee;
      background: #0659ee;
    }

    checkbox .wx-checkbox-input.wx-checkbox-input-checked::before {
      border-radius: 50%; /* 圆角 */
      width: 40rpx; /* 选中后对勾大小，不要超过背景的尺寸 */
      height: 40rpx; /* 选中后对勾大小，不要超过背景的尺寸 */
      line-height: 40rpx;
      text-align: center;
      font-size: 30rpx; /* 对勾大小 30rpx */
      color: #fff; /* 对勾颜色 白色 */
      background: transparent;
      transform: translate(-50%, -50%) scale(1);
      -webkit-transform: translate(-50%, -50%) scale(1);
    }
  }
  .opt {
    position: fixed;
    bottom: 20rpx;
    left: 0;
    width: 100%;
    padding: 0 30rpx;
    box-sizing: border-box;
    z-index: 999;
  }

  .opt button {
    width: 100%;
    border-radius: 44rpx;
    height: 88rpx;
    line-height: 88rpx;
    background-color: #0659ee;
    padding: 0;
    color: #ffffff;
    font-size: 32rpx;
  }
  .opt button::after {
    border: none;
  }
}
</style>
