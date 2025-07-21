<template>
  <view class="container">
    <view class="edit-info">
      <view class="edit-title">自定义打印项</view>
      <view class="edit-content">
        <view class="edit-text">
          <text v-if="selectList.includes('商品名称')">商品名称</text>
          <text v-if="selectList.includes('商品名称') && selectList.includes('sku编码')"> * </text>
          <text v-if="selectList.includes('sku编码')">sku编码</text>
          <text v-if="selectList.includes('商品名称') && selectList.includes('数量')"> * </text>
          <text v-else-if="selectList.includes('sku编码') && selectList.includes('数量')"> * </text>
          <!-- <text v-if="((selectList.includes('商品名称') || selectList.includes('SKU编码')) && selectList.includes('数量'))"> * </text> -->
          <text v-if="selectList.includes('数量')">数量</text>
        </view>
        <view v-if="selectList.includes('买家备注')" class="edit-text">
          买家备注
        </view>
        <view v-if="selectList.includes('卖家备注')" class="edit-text">
          卖家备注
        </view>
        <view v-if="selectList.includes('店铺名称')" class="edit-text">
          店铺名称
        </view>
        <view v-if="selfText" class="edit-text">
          {{ selfText }}
        </view>
      </view>
      <view class="tips"
        >友情提示：当一个订单有多个商品时，会分别打印多行商品信息，请注意检查打印内容是否超出纸张范围</view
      >
      <view class="edit-select-box">
        <view
          v-for="(item, index) in templateList"
          :key="index"
          class="edit-select-column"
          :class="item.status ? 'selected' : ''"
          @tap.stop="selectColumn(item)"
          >{{ item.chineseName }}</view
        >
        <!-- 				<view class="edit-select-column" :class="selectList.includes('数量') ? 'selected' : ''" @tap.stop="selectColumn('数量')">数量</view>
				<view class="edit-select-column" :class="selectList.includes('SKU编码') ? 'selected' : ''" @tap.stop="selectColumn('SKU编码')">SKU编码</view>
				<view class="edit-select-column" :class="selectList.includes('买家备注') ? 'selected' : ''" @tap.stop="selectColumn('买家备注')">买家备注</view>
				<view class="edit-select-column" :class="selectList.includes('卖家备注') ? 'selected' : ''" @tap.stop="selectColumn('卖家备注')">卖家备注</view>
				<view class="edit-select-column" :class="selectList.includes('店铺名称') ? 'selected' : ''" @tap.stop="selectColumn('店铺名称')">店铺名称</view>
				<view class="edit-select-column" @tap.stop="selectColumn('自定义')">自定义</view> -->
      </view>
      <view v-if="selectList.includes('自定义')" class="self-input">
        <input
          v-model="selfInput"
          type="text"
          maxlength="30"
          class="edit-select-input"
          placeholder="请输入自定义内容"
        />
        <view class="sure-btn" @tap.stop="sureSelfInput">确定</view>
      </view>
      <view class="bottom-box">
        <view class="bottom-list"><button class="bottom-btn" @tap="saveTemplate">保存</button></view>
      </view>
    </view>
  </view>
</template>

<script>
import { getMiniTemplateFields, savaOrUpdateMiniTemplateFields } from '@/api/print/print'

export default {
  data() {
    return {
      selectList: [],
      selfInput: '',
      selfText: '',
      platformId: '',
      templateId: '',
      templateList: [],
      selfJson: {}
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */ onLoad(options) {
    this.platformId = options.platformId
    this.templateId = options.templateId
    this.getTemplateInfo()
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  methods: {
    saveTemplate() {
      uni.showLoading()

      if (this.selfText) {
        this.selfJson.defaultValue = this.selfText
        this.selfJson.status = true
      } else {
        this.selfJson.defaultValue = ''
        this.selfJson.status = false
      }
      console.log(this.selfJson)
      const index = this.templateList.findIndex(item => item.chineseName === '自定义')
      this.templateList[index] = this.selfJson
      console.log(this.templateList)
      savaOrUpdateMiniTemplateFields({
        platformId: this.platformId,
        templateId: this.templateId,
        fieldList: JSON.stringify(this.templateList)
      })
        .then(res => {
          uni.hideLoading()
          if (res.status) {
            uni.showToast({
              title: '自定义模板成功',
              icon: 'none',
              duration: 1000
            })
            setTimeout(() => {
              uni.navigateBack({
                delta: 1
              })
            }, 1000)
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              duration: 1500
            })
          }

          console.log(res)
        })
        .catch(err => {
          uni.hideLoading()
          console.log(err)
        })
    },
    getTemplateInfo() {
      uni.showLoading()
      getMiniTemplateFields({
        platformId: this.platformId,
        templateId: this.templateId
      })
        .then(res => {
          uni.hideLoading()
          if (res.status) {
            this.templateList = res.result
            this.selectList = res.result
              .filter(item => {
                return item.status
              })
              .map(i => i.chineseName)
            const self = res.result.filter(item => {
              return item.chineseName === '自定义'
            })

            this.selfJson = self[0]
            console.log(this.selfJson)
            if (self[0].status) {
              this.selfText = self[0].defaultValue
              this.selfInput = self[0].defaultValue
            } else {
              this.selfText = ''
              this.selfInput = ''
            }
            console.log(this.selectList)
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              duration: 1500
            })
          }

          console.log(res)
        })
        .catch(err => {
          uni.hideLoading()
          console.log(err)
        })
    },
    sureSelfInput() {
      this.selfText = this.selfInput
    },
    selectColumn(data) {
      this.$set(data, 'status', !data.status)
      this.selectList = this.templateList
        .filter(item => {
          return item.status
        })
        .map(i => i.chineseName)
      if (!this.selectList.includes('自定义')) {
        this.selfText = ''
        this.selfInput = ''
      }
      // const index = this.selectList.findIndex(item => item === data.chineseName)
      // console.log(index)
      // if (index === -1) {
      // 	this.selectList.push(data.chineseName)
      // } else {
      // 	this.selectList.splice(data.chineseName, 1)
      // 	if (data.chineseName === '自定义') {
      // 		this.selfText = ''
      // 		this.selfInput = ''
      // 	}
      // }
      console.log(this.selectList)
      console.log(this.templateList)
    }
  }
}
</script>
<style lang="scss" scoped>
.container {
  background-color: #f3f3f3;
  padding: 20rpx;

  .bottom-box {
    position: fixed;
    bottom: 0;
    left: 0;
    background-color: #ffffff;
    width: 100%;
    padding-bottom: env(safe-area-inset-bottom);
    .bottom-list {
      padding: 24rpx 30rpx;
      .bottom-btn {
        width: 100%;
        height: 80rpx;
        background-color: #0659ee;
        border-radius: 8rpx;
        font-size: 34rpx;
        font-weight: 400;
        color: #ffffff;
      }
    }
  }
  .edit-info {
    background-color: #ffffff;
    border-radius: 16rpx;
    padding-bottom: 30rpx;
    .self-input {
      position: relative;
      padding: 0 30rpx;
      .edit-select-input {
        background-color: #f6f6f6;
        border-radius: 32rpx;
        height: 64rpx;
        font-size: 26rpx;
        padding-left: 30rpx;
        padding-right: 120rpx;
      }
      .sure-btn {
        font-size: 26rpx;
        font-weight: 400;
        color: #333333;
        padding: 0 20rpx;
        border-left: 2rpx solid #333333;
        position: absolute;
        right: 40rpx;
        top: 14rpx;
        z-index: 100;
      }
    }
    .edit-select-box {
      padding: 20rpx;
      display: flex;
      align-items: center;
      flex-wrap: wrap;

      .edit-select-column {
        width: 199rpx;
        text-align: center;
        background-color: #f6f6f6;
        border-radius: 32rpx;
        border: 2rpx solid #f6f6f6;
        margin-bottom: 20rpx;
        margin-right: 10rpx;
        margin-left: 10rpx;
        padding: 14rpx 0;
        &.selected {
          background-color: #eef6ff;
          border: 2rpx solid #0659ee;
          color: #0659ee;
        }
      }
    }
    .tips {
      padding: 0 30rpx;
      font-size: 26rpx;
      font-weight: 400;
      color: #999999;
    }
    .edit-content {
      margin: 20rpx 30rpx;
      padding: 30rpx;
      background-color: #f6f6f6;
      border-radius: 10rpx;
      height: 240rpx;
      .edit-text {
        font-size: 26rpx;
        font-weight: 400;
        color: #333333;
        padding-bottom: 14rpx;
      }
    }
    .edit-title {
      padding: 30rpx 30rpx 0 30rpx;
      font-size: 28rpx;
      font-weight: 500;
      color: #333333;
    }
  }
}
</style>
