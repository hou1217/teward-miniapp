<template>
  <view class="container">
    <!-- 顶部标题 -->
    <view class="header">
      <text class="title">退货单扫描</text>
      <text class="sub-title">当前扫描的是136****4010账号下的退货单</text>
    </view>

    <!-- 扫码区域 -->
    <view class="scan-area">
      <view class="scan-tip">请扫描退货包裹上的条形码</view>
      <camera
        device-position="back"
        :flash="flash"
        style="width: 100%; height: 300px;"
        mode="scanCode"
        @error="error"
        @scancode="onScanCode"
      ></camera>
      <view class="action-buttons">
        <view class="action-btn" @tap="toggleTorch">
          {{ flash === 'on' ? '关闭手电筒' : '打开手电筒' }}
        </view>
        <view class="action-btn" @tap="chooseImage">从相册选择</view>
      </view>
      <view class="input-row">
        <input v-model="trackingNumber" placeholder="手动输入退货运单号" />
        <button @tap="handleConfirm">确定</button>
      </view>
    </view>

    <!-- 退货单列表 -->
    <view class="list-container">
      <checkbox-group @change="checkboxChange">
        <view v-for="(item, index) in returnList" :key="index" class="list-item">
          <label class="checkbox">
            <checkbox :value="item.id" :checked="item.checked" />
          </label>
          <view class="item-content">
            <view class="item-header">
              <text>退货运单号：{{ item.trackingNumber }}</text>
              <button @tap="deleteItem(index)">删除</button>
            </view>
            <text class="product-name">{{ item.productName }}</text>
            <view class="detail-row">
              <text>售后编号：{{ item.afterSaleNo }}</text>
              <text>售后状态：{{ item.status }}</text>
            </view>
            <view class="detail-row">
              <text>售后金额：{{ item.amount }}</text>
              <text>售后原因：{{ item.reason }}</text>
            </view>
          </view>
        </view>
      </checkbox-group>
    </view>

    <!-- 底部操作 -->
    <view class="footer">
      <button @tap="clearAll">共{{ returnList.length }}单清空</button>
      <button @tap="addRemark">添加入库备注</button>
      <button @tap="batchApprove">同意退款</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      torchOn: false,
      flash: 'off',
      trackingNumber: '',
      returnList: [
        // 示例数据
        {
          id: 1,
          checked: false,
          trackingNumber: '78900048622680',
          productName: '夏季圆领印花男装情侣装',
          afterSaleNo: '29621204469',
          status: '待商家确认收货',
          amount: '￥9.00',
          reason: '商品买贵了或降价'
        }
      ]
    }
  },
  mounted() {},
  methods: {
    onScanCode(e) {
      console.log(e, '扫码======')
    },

    // 添加数据到列表
    addToList(code) {
      this.returnList.unshift({
        id: Date.now(),
        checked: false,
        trackingNumber: code,
        productName: '扫描商品',
        afterSaleNo: '自动生成编号',
        status: '待处理',
        amount: '待确认',
        reason: '扫码添加'
      })
    },

    // 多选处理
    checkboxChange(e) {
      const values = e.detail.value
      this.returnList = this.returnList.map(item => {
        return { ...item, checked: values.includes(item.id) }
      })
    },

    // 批量同意退款
    batchApprove() {
      const selectedItems = this.returnList.filter(item => item.checked)
      uni.showModal({
        title: '确认处理',
        content: `确定要处理选中的${selectedItems.length}个退款单吗？`
      })
    },

    // 手电筒开关
    toggleTorch() {
      if (this.flash === 'off') {
        this.flash = 'on'
      } else {
        this.flash = 'off'
      }
      // 实际手电筒控制需要调用设备API
    }

    // 其他方法...
  }
}
</script>

<style>
/* 样式示例 */
.container {
  padding: 20rpx 0;
}

.header {
  padding: 20rpx;
  border-bottom: 1px solid #eee;
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: -50rpx;
  padding: 0 30rpx;
}
.action-btn {
  color: red;
  z-index: 2;
}

.input-row {
}

.scan-area {
  margin: 30rpx 0;
  position: relative;
}

.list-item {
  display: flex;
  align-items: center;
  padding: 20rpx;
  border-bottom: 1px solid #eee;
}

.checkbox {
  margin-right: 20rpx;
}

.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  padding: 20rpx;
  background: white;
  border-top: 1px solid #eee;
}
</style>
