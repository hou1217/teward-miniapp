<template>
  <view class="container">
    <custom-top ref="customNavBar" title="退货扫描" @clickBackCallFn="onPageBack"></custom-top>
    <!-- 顶部标题 -->

    <!-- 扫码区域 -->
    <view class="scan-area">
      <camera
        device-position="back"
        :flash="flash"
        style="width: 100%; height: 51vh"
        :style="{ border: isScanning ? '3px solid #07c160' : 'none' }"
        mode="scanCode"
        @error="error"
        @scancode="onScanCode"
      ></camera>
      <view class="action-buttons">
        <view class="action-btn" @tap="toggleTorch">
          {{ flash === 'on' ? '关闭手电筒' : '打开手电筒' }}
        </view>
      </view>
      <view class="input-row">
        <input v-model="trackingNumber" placeholder="手动输入退货运单号" />
        <view @tap="handleConfirm">确定</view>
      </view>
    </view>
    <view
      v-if="showModal"
      class="custom-modal"
      :style="{
        transform: `translateY(${translateY})`,
        transition: isDragging ? 'none' : 'transform 0.3s ease',
        top: drawerPosition ? marginTop + 'rpx' : 0,
        height: `${drawerHeight}vh` // 根据抽屉位置动态设置高度
      }"
    >
      <view ref="modalRef" class="modal-container">
        <view class="expend-view" @click="handleOPenview"></view>
        <scroll-view scroll-x class="tab-container">
          <view
            class="tab-view"
            :class="curPlatform === 'all' ? 'active' : ''"
            @click="changePlatform({ platform: 'all' })"
            >全部({{ countData.length || 0 }})</view
          >
          <view
            v-for="(item, index) in list"
            :key="item.platform"
            class="tab-view"
            :class="item.platform === curPlatform ? 'active' : ''"
            @click="changePlatform(item)"
            >{{ item.name }}
          </view>
        </scroll-view>

        <!-- 退货单列表 -->
        <scroll-view scroll-y class="list-container" :style="{ height: contentHeight + 'px' }">
          <checkbox-group @change="checkboxChange">
            <view v-for="(item, index) in returnList" :key="index" class="list-item">
              <label class="checkbox">
                <checkbox :value="item.trackingNumber" :checked="item.checked" />
              </label>
              <view class="item-content">
                <view class="item-header">
                  <text>退货运单号：{{ item.trackingNumber }}--- {{ contentHeight }}</text>
                  <view @tap="deleteItem(index)">删除</view>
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
        </scroll-view>
      </view>
    </view>
    <!-- 底部操作 -->
    <view class="footer">
      <view @tap="clearAll">共{{ returnList.map(item => item.checked).length }}单<view>清空</view></view>
      <button @tap="addRemark">添加入库备注</button>
      <button @tap="batchApprove">同意退款</button>
    </view>
    <good-list ref="goodlist"></good-list>
  </view>
</template>

<script>
import customTop from './components/custom-top'
import goodList from './components/good-list'

export default {
  components: {
    customTop,
    goodList
  },
  data() {
    return {
      contentHeight: 400,
      showModal: true,
      pageName: '退货扫描',
      isScanning: false, // 扫码处理状态锁
      lastScanTime: 0, // 记录最后一次扫码时间
      scanInterval: 3000, // 设置3秒间隔
      torchOn: false,
      marginTop: 128,
      cameraContext: null,
      flash: 'off',
      trackingNumber: '',
      curPlatform: 'all',
      bottom: '128rpx',
      list: [
        {
          platform: 'taobao',
          name: '淘宝',
          data: [
            {
              id: 1,
              checked: false,
              trackingNumber: '78900048622680',
              productName: '夏季圆领印花男装情侣装',
              afterSaleNo: '29621204469',
              status: '待商家确认收货',
              amount: '￥9.00',
              reason: '商品买贵了或降价'
            },
            {
              id: 2,
              checked: false,
              trackingNumber: '78900048622682',
              productName: 'sdsadsafdsadsa',
              afterSaleNo: '29621204469',
              status: '待商家确认收货',
              amount: '￥9.00',
              reason: '商品买贵了或降价'
            }
          ]
        },
        {
          platform: 'pdd',
          name: '拼多多',
          data: [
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
      ],
      touchStartY: 0, // 触摸起始Y坐标
      drawerPosition: 0, // 当前抽屉位置（0=收起状态，1=展开状态）
      translateY: '50vh', // 当前Y轴位移
      drawerHeight: 90 // 抽屉高度，单位vh
    }
  },
  computed: {
    returnList() {
      if (this.curPlatform === 'all') {
        return this.countData
      }
      if (this.list && this.curPlatform) {
        const index = this.list.findIndex(item => item.platform === this.curPlatform)
        if (index !== -1) {
          return this.list[index].data || []
        }
      }
      return []
    },
    countData() {
      let total = []
      for (let i = 0; i < this.list.length; i++) {
        total = [...total, ...this.list[i].data]
      }
      return total
    }
  },
  mounted() {
    this.cameraContext = uni.createCameraContext(this)
    this.calculateContentHeight()
    console.log(this.countData, '=======')
    if (this.$refs.customNavBar) {
      this.marginTop = this.$refs.customNavBar.totalNavHeight || 128
    }
  },
  onLoad() {
    // 启动时尝试加载缓存
    // this.$refs.goodlist.openPopup()
  },
  onShow() {
    this.checkAuth()
    this.getData()
  },
  onHide() {
    this.saveData()
  },
  onUnload() {
    // 页面卸载时清空数据
    this.clearList()
    console.log('页面卸载，已清空数据')
  },
  methods: {
    calculateContentHeight() {
      const systemInfo = uni.getSystemInfoSync()
      const windowHeight = systemInfo.windowHeight
      uni
        .createSelectorQuery()
        .select('.custom-modal')
        .boundingClientRect(headerRect => {
          console.log(headerRect, 'ref======')

          this.contentHeight = headerRect.height - 120
        })
        .exec()
    },
    handleOPenview() {
      if (this.drawerPosition === 0) {
        this.translateY = '0vh'
        this.drawerPosition = 1
        this.drawerHeight = 90
        this.bottom = 0
      } else {
        // 下拉超过阈值，回到半屏状态
        this.translateY = '50vh'
        this.drawerPosition = 0
        this.drawerHeight = 90
        this.bottom = this.marginTop
      }
      setTimeout(() => {
        this.calculateContentHeight()
      }, 0)
    },
    // 触摸开始
    handleTouchStart(e) {
      this.touchStartY = e.touches[0].pageY
      this.isDragging = true
    },

    // 触摸移动
    handleTouchMove(e) {
      if (!this.isDragging) return
      const currentY = e.touches[0].pageY
      const deltaY = currentY - this.touchStartY
      const systemInfo = uni.getSystemInfoSync()
      const windowHeight = systemInfo.windowHeight

      // 将当前的 translateY 从 vh 转换为像素值
      const currentTranslateY = (parseInt(this.translateY.replace('vh', '')) * windowHeight) / 100
      let newTranslateY = currentTranslateY + deltaY

      // 限制 translateY 的范围，10% 屏幕高度（90% 屏状态）到 50% 屏幕高度（半屏状态）
      newTranslateY = Math.min((50 * windowHeight) / 100, Math.max((10 * windowHeight) / 100, newTranslateY))

      // 更新 translateY 和 drawerHeight
      this.translateY = `${(newTranslateY * 100) / windowHeight}vh`
      this.drawerHeight = 100 - (newTranslateY * 100) / windowHeight

      // 更新触摸起始位置
      this.touchStartY = currentY
    },

    // 触摸结束
    handleTouchEnd() {
      this.isDragging = false
      const systemInfo = uni.getSystemInfoSync()
      const windowHeight = systemInfo.windowHeight
      // 将当前的 translateY 从 vh 转换为像素值
      const currentTranslateY = (parseInt(this.translateY.replace('vh', '')) * windowHeight) / 100
      // 设定阈值，用于判断最终状态
      const threshold = ((50 * windowHeight) / 100 - (10 * windowHeight) / 100) / 2 + (10 * windowHeight) / 100

      if (currentTranslateY > threshold) {
        // 下拉超过阈值，回到半屏状态
        this.translateY = '0vh'
        this.drawerPosition = 0
        this.drawerHeight = 50
      } else {
        // 上拉超过阈值，进入 90% 屏状态
        this.translateY = '10vh'
        this.drawerPosition = 1
        this.drawerHeight = 90
      }
    },
    clearList() {
      this.list = []
      uni.removeStorageSync('tempList')
      uni.removeStorageSync('checkedPlatform')
    },
    onPageBack(cb) {
      const that = this
      uni.showModal({
        title: '提示',
        content: '确定要退出吗？退出数据将被清空',
        cancelText: '取消',
        confirmText: '确定',
        success(res) {
          if (res.confirm) {
            that.clearList()
            cb(true)
          }
        }
      })
    },
    checkAuth() {
      const that = this
      uni.getSetting({
        success(res) {
          console.log('getSetting', res)
          if (!res.authSetting['scope.camera']) {
            uni.authorize({
              scope: 'scope.camera',
              success() {
                console.log('authorize,success')
              },
              fail(err) {
                console.log('fail,openSetting', err)
                uni.showModal({
                  title: '温馨提示',
                  content: '相机权限被禁用，请到设置中开启',
                  confirmText: '设置',
                  confirmColor: '#0659EE',
                  showCancel: false,
                  success(res) {
                    if (res.confirm) {
                      uni.openSetting({
                        success(res) {
                          console.log(res.authSetting)
                          if (res.authSetting['scope.camera']) {
                            uni.scanCode()
                          }
                        }
                      })
                    } else if (res.cancel) {
                      //
                    }
                  }
                })
              }
            })
          }
        }
      })
    },
    saveData() {
      // 2. 全局变量
      getApp().globalData.tempList = this.list
      getApp().globalData.checkedPlatform = this.curPlatform
      // 3. 本地存储
      uni.setStorageSync('tempList', this.list)
      uni.setStorageSync('checkedPlatform', this.curPlatform)

      const { currentSize, limitSize } = uni.getStorageInfoSync()
      if (currentSize > limitSize * 0.9) {
        uni.showToast({ title: '存储空间不足，数据可能会丢失', icon: 'none' })
      }
    },
    getData() {
      // let list = getApp().globalData.tempList
      // this.curPlatform = getApp().globalData.checkedPlatform || uni.getStorageSync('checkedPlatform')
      // if (!list) {
      //   list = uni.getStorageSync('tempList')
      // }
      // this.list = list || []
    },
    pauseCamera() {
      this.cameraContext.stop()
    },
    resumeCamera() {
      this.cameraContext.start()
    },
    // 封装带防抖的弹窗方法
    showScanResultModal(code) {
      return new Promise((resolve, reject) => {
        uni.showModal({
          showCancel: false,
          title: '扫描成功',
          content: `运单号：${code}\n请检查设备状态...`,
          success: () => resolve(),
          fail: () => reject()
        })
      })
    },
    async onScanCode(e) {
      console.log(e, '扫码======')
      // 防抖判断（3秒内不重复处理）
      const now = Date.now()
      if (this.isScanning || now - this.lastScanTime < this.scanInterval) {
        return
      }

      // 获取扫描结果
      const code = e.detail.result
      if (!code) {
        uni.showToast({ title: '未识别到有效条码', icon: 'none' })
        return
      }

      try {
        // 上锁防止重复处理
        this.isScanning = true
        this.lastScanTime = now

        const data = this.queryData(code)
        const returnList = this.list.map(item => item.platform === data.platform)
        const isExist = returnList.some(item => item.trackingNumber === code)
        if (isExist) {
          uni.showToast({ title: '运单已存在', icon: 'none' })
          return
        }
        // 显示模态框（带防抖）
        await this.showScanResultModal(code)
        this.addToList(data)
      } catch (err) {
        uni.showToast({ title: '扫码失败', icon: 'none' })
      } finally {
        // 处理完成解锁
        this.isScanning = false
      }
    },
    queryData() {
      return {
        id: 1,
        checked: false,
        trackingNumber: '78900048622680',
        productName: '夏季圆领印花男装情侣装',
        afterSaleNo: '29621204469',
        status: '待商家确认收货',
        amount: '￥9.00',
        reason: '商品买贵了或降价',
        platform: 'pdd'
      }
    },
    changePlatform(item) {
      this.curPlatform = item.platform
    },
    // 手动输入防抖
    handleConfirm() {
      if (!this.trackingNumber) return

      // 复用扫码防抖逻辑
      if (this.isScanning) return
      this.isScanning = true

      this.addToList(this.trackingNumber)
      this.trackingNumber = ''

      setTimeout(() => {
        this.isScanning = false
      }, 1000)
    },

    // 添加数据到列表
    addToList(data) {
      const index = this.list.findIndex(item => item.platform === data.platform)
      if (index !== -1) {
        const newList = [data, ...this.list[index].data]
        this.$set(this.list[index], 'data', newList)
      }
    },

    // 多选处理
    checkboxChange(e) {
      const selectedTrackingNumbers = e.detail.value
      const currentPlatform = this.list.find(item => item.platform === this.curPlatform)
      if (!currentPlatform) return
      const newData = currentPlatform.data.map(item => {
        return {
          ...item,
          // 3. 根据是否在选中数组中更新checked状态
          checked: selectedTrackingNumbers.includes(item.trackingNumber)
        }
      })

      // 4. 使用Vue.set确保响应式更新
      this.$set(currentPlatform, 'data', newData)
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
    }
  }
}
</script>

<style lang="scss">
/* 样式示例 */
.container {
  width: 100%;
  overflow: hidden;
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
  display: flex;
  flex-direction: row;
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
.list-container {
  height: 400rpx;
  margin-bottom: 88rpx;
}

.footer {
  height: 80rpx;
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  padding: 20rpx;
  background: white;
  border-top: 1px solid #eee;
  z-index: 3;
}
.tab-view {
  display: flex;
  flex-direction: row;
  margin-right: 10rpx;
  &.active {
    border: 1rpx solid red;
  }
}
.scan-area {
  position: relative;
  z-index: 1;
}

.custom-modal {
  width: 100%;
  background-color: #ffffff;
  border-top-left-radius: 20rpx;
  border-top-right-radius: 20rpx;
  position: fixed;

  bottom: 0;
  z-index: 2;
}
.modal-container {
  border-top-left-radius: 20rpx;
  border-top-right-radius: 20rpx;
}
.expend-view {
  height: 40rpx;
  background-color: red;
}
.tab-container {
  height: 80rpx;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  padding: 20rpx;
}
.tab-view {
  display: inline;
  padding: 12rpx 20rpx;
  border: 1rpx solid #eee;
  border-radius: 12rpx;
}
</style>
