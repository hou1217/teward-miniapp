<template>
  <block>
    <view class="container">
      <view class="data" @tap="checkAddress">
        <radio v-if="mode == 2" :checked="checked" color="#0659EE" style="transform: scale(0.6); padding-left: 20rpx" />

        <view class="address" :style="mode == 1 ? 'padding-left: 30rpx;' : ''">
          <view class="info1">
            <text class="name">{{ data.name }}</text>
            <text class="ml20">{{ data.phone }}</text>
            <text v-if="data.isDefault" class="default ml20">默认</text>
          </view>
          <text class="info2">{{ data.province }}{{ data.city }}{{ data.district }}{{ data.address }}</text>
        </view>
      </view>

      <view v-if="deleteVisible" class="del-btn" @tap="deleteAddress">确认删除</view>
      <view v-else class="opt">
        <image
          src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/382bb8dbb5c24345b07fb5b3d7601ef9.png"
          class="icon"
          @tap="editAddress"
        />
        <view class="y-line"></view>
        <image
          src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/b7a97cf3c77e4ba48c8c4712f206b2f8.png"
          class="icon"
          @tap="showDelete"
        />
      </view>
    </view>
    <view v-if="line" class="x-line"></view>
  </block>
</template>

<script>
export default {
  /**
   * 组件的属性列表
   */
  props: {
    /**
     * 1-寄件人地址，2-收件人地址
     */
    mode: {
      type: Number,
      default: 1
    },

    /**
     * 收件人模式，是否选中
     */
    checked: {
      type: Boolean,
      default: false
    },

    /**
     * 地址数据
     */
    data: {
      type: Object,
      default: null
    },
    line: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      deleteVisible: false
    }
  },
  /**
   * 组件的方法列表
   */
  methods: {
    /**
     * 点击地址
     */
    checkAddress() {
      if (this.deleteVisible) {
        this.setData({
          deleteVisible: false
        })
        return
      }

      const checked = !this.checked
      console.log(this.checked)
      console.log(checked)
      this.setData({
        checked
      })
      this.$forceUpdate()
      this.$emit('check', {
        detail: {
          checked
        }
      })
    },

    /**
     * 显示确认删除按钮
     */
    showDelete() {
      this.setData({
        deleteVisible: true
      })
    },

    /**
     * 点击确认删除
     */
    deleteAddress() {
      this.setData({
        deleteVisible: false
      })
      this.$emit('delete')
    },

    /**
     * 点击编辑按钮
     */
    editAddress() {
      this.$emit('edit')
    }
  }
}
</script>
<style scoped>
/* components/address/address.wxss */

.container {
  box-sizing: border-box;
  height: 150rpx;
  display: flex;
  align-items: center;
  background: #fff;
  justify-content: space-between;
}

.data {
  width: 550rpx;
  display: flex;
}

.data radio {
  display: flex;
  align-items: center;
}

.data radio::after {
  margin: 0;
}

.address {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.info1 {
  color: #333;
  font-size: 28rpx;
  line-height: 32rpx;
  margin-bottom: 18rpx;
  display: flex;
  flex-direction: row;
  align-items: center;
}

.name {
  max-width: 200rpx;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
}

.ml20 {
  margin-left: 20rpx;
}

.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.info2 {
  color: #999;
  font-size: 24rpx;
  line-height: 32rpx;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.default {
  padding: 2rpx 12rpx;
  color: #0659ee;
  font-size: 22rpx;
  line-height: 32rpx;
  border: 1px solid #0659ee;
}

.del-btn {
  width: 200rpx;
  height: 100%;
  background: #ec5454;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  font-size: 32rpx;
  line-height: 32rpx;
  animation: slide 0.2s ease;
}

@keyframes slide {
  from {
    transform: translate(200rpx, 0);
  }

  to {
    transform: translate(0, 0);
  }
}

.opt {
  width: 174rpx;
  display: flex;
  align-items: center;
}

.y-line {
  width: 1px;
  height: 90rpx;
  background: #d9d9d9;
}

.icon {
  width: 26rpx;
  height: 28rpx;
  padding: 30rpx;
}

.x-line {
  width: 720rpx;
  height: 1px;
  background: #d9d9d9;
  margin-left: 30rpx;
}
</style>
