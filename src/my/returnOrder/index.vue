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
      <cover-view class="action-buttons">
        <view class="act-btn-view"
          ><img
            class="act-btn"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:fdd9c7b3ac084e4f94e8814d02d63758.png"
        /></view>
        <view class="act-btn-view" @tap="toggleTorch">
          <img
            class="act-btn"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:816e86b2a1eb4825acef21cd37ffcdd6.png"
          />
        </view>
      </cover-view>
      <view class="input-row">
        <input v-model="aftersaleId" placeholder="手动输入退货运单号" />
        <view @tap="handleConfirm">确定</view>
      </view>
    </view>
    <view
      v-if="showModal"
      class="custom-modal"
      :style="{
        transform: `translateY(${translateY})`,
        transition: 'transform 0.3s ease',
        top: drawerPosition ? marginTop + 'rpx' : 0,
        height: `${drawerHeight}vh` // 根据抽屉位置动态设置高度
      }"
    >
      <empty v-if="isBindShop && list.length == 0"></empty>
      <bind-shop v-if="!isBindShop" @scanSuccess="scanSuccess"></bind-shop>
      <view v-else ref="modalRef" class="modal-container">
        <view class="expend-view" :style="{ height: EXPAND_HEIGHT + 'rpx' }" @click="handleOPenview"></view>
        <scroll-view scroll-x class="tab-container" :style="{ height: TAB_HEIGHT + 'rpx' }">
          <text
            class="tab-view"
            :class="curPlatform === 'all' ? 'active' : ''"
            @click="changePlatform({ platformId: 'all' })"
            >全部({{ allList.length || 0 }})</text
          >
          <view
            v-for="(item, index) in list"
            :key="item.platformId"
            class="tab-view"
            :class="item.platformId === curPlatform ? 'active' : ''"
            @click="changePlatform(item)"
          >
            <img
              src="https://fscdn.zto.com/cloudm/ztdchntwy3vxqdrs5kuzmjgg/1f4b97c507c04d81846712eb1a329c8d.png"
              class="platformLogo"
            />
            <text>{{ item.platformName }}</text>
          </view>
        </scroll-view>

        <!-- 退货单列表 -->
        <scroll-view scroll-y class="list-container" :style="{ height: contentHeight + 'px' }">
          <view class="card-view">
            <view v-for="(item, index) in returnList" :key="index" class="list-item">
              <view>
                <img
                  class="checked-icon"
                  :src="
                    item.checked
                      ? 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:30822eb4483b4dbeafe91a879051f8a7.png'
                      : 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:de1eb5b074ae46a68d7175fb3b9d3a4d.png'
                  "
                  @click="checkboxChange(item)"
                />
              </view>
              <view class="item-content">
                <view class="item-header">
                  <text>{{ index }}退货运单号：{{ item.aftersaleId }}--- {{ curPlatform }}</text>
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
          </view>
        </scroll-view>
      </view>
    </view>
    <!-- 底部操作 -->
    <view v-if="list.length" class="footer">
      <view @tap="clearAll">共{{ returnList.map(item => item.checked).length }}单<view>清空</view></view>
      <button @tap="addRemark">添加入库备注</button>
      <button @tap="batchApprove">同意退款</button>
    </view>
    <good-list ref="goodlist"></good-list>
  </view>
</template>

<script>
import { saveOrderApi } from '@/api/orderWay/orderWay'
import customTop from './components/custom-top'
import goodList from './components/good-list'
import empty from './components/empty'
import bindShop from './components/bindShop'
import { PLATFORM_BTN_OPTIONS } from './constant'

const EXPAND_HEIGHT = 48
const TAB_HEIGHT = 88

export default {
  components: {
    customTop,
    goodList,
    empty,
    bindShop
  },
  data() {
    return {
      EXPAND_HEIGHT,
      TAB_HEIGHT,
      PLATFORM_BTN_OPTIONS,
      from: null,
      isBindShop: true,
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
      aftersaleId: '',
      curPlatform: 'all',
      bottom: '128rpx',
      list: [],
      allList: [],
      touchStartY: 0, // 触摸起始Y坐标
      drawerPosition: 0, // 当前抽屉位置（0=收起状态，1=展开状态）
      translateY: '50vh', // 当前Y轴位移
      drawerHeight: 50 // 抽屉高度，单位vh
    }
  },
  computed: {
    returnList() {
      if (this.curPlatform === 'all') {
        return this.allList
      }
      if (this.list && this.curPlatform) {
        const index = this.list.findIndex(item => item.platformId === this.curPlatform)
        if (index !== -1) {
          return this.list[index].data || []
        }
      }
      return []
    }
  },
  mounted() {
    this.cameraContext = uni.createCameraContext(this)
    this.calculateContentHeight()
    if (this.$refs.customNavBar) {
      this.marginTop = this.$refs.customNavBar.totalNavHeight || 128
    }
  },
  onLoad(options) {
    // 启动时尝试加载缓存
    this.queryBindShop()
    const param = {
      id: 1,
      checked: false,
      platformId: 'taobao',
      platformName: '淘宝',
      aftersaleId: '78900048622680',
      productName: '夏季圆领印花男装情侣装',
      afterSaleNo: '29621204469',
      status: '待商家确认收货',
      amount: '￥9.00',
      reason: '商品买贵了或降价',
      platform: 'pdd',
      isNew: true
    }
    this.addToList(param)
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
    async queryData() {
      const res = await saveOrderApi({})
      if (res && res.status) {
      }
      return {
        id: 1,
        checked: false,
        platformId: 'taobao',
        platformName: '淘宝',
        aftersaleId: '78900048622680',
        productName: '夏季圆领印花男装情侣装',
        afterSaleNo: '29621204469',
        status: '待商家确认收货',
        amount: '￥9.00',
        reason: '商品买贵了或降价',
        platform: 'pdd',
        isNew: true
      }
    },
    queryBindShop() {
      this.isBindShop = true
      if (!this.isBindShop) {
        this.handleOPenview()
      }
    },
    expandModal() {
      this.translateY = '0vh'
      this.drawerPosition = 1
      this.drawerHeight = 90
      //  this.bottom = 0
    },
    closeModal() {
      // 下拉超过阈值，回到半屏状态
      this.translateY = '50vh'
      this.drawerPosition = 0
      this.drawerHeight = 50
      // this.bottom = this.marginTop
    },
    countData() {
      let total = []
      for (let i = 0; i < this.list.length; i++) {
        if (this.list[i] && this.list[i].data) {
          total = [...total, ...this.list[i].data]
        }
      }
      return total
    },
    checkedAll(data) {
      const selectedaftersaleIds = data.aftersaleId
      const newData = this.allList.map(item => {
        return {
          ...item,

          // 3. 根据是否在选中数组中更新checked状态
          checked: selectedaftersaleIds === item.aftersaleId ? !item.checked : item.checked
        }
      })
      this.allList = newData
    },
    // 多选处理
    checkboxChange(data) {
      if (this.curPlatform === 'all') {
        this.checkedAll(data)
        return
      }
      const selectedaftersaleIds = data.aftersaleId
      const currentPlatform = this.list.find(item => item.platformId === this.curPlatform)

      if (!currentPlatform) return
      const newData = currentPlatform.data.map(item => {
        return {
          ...item,

          // 3. 根据是否在选中数组中更新checked状态
          checked: selectedaftersaleIds === item.aftersaleId ? !item.checked : item.checked
        }
      })
      // 4. 使用Vue.set确保响应式更新

      this.$set(currentPlatform, 'data', newData)
    },
    scanSuccess() {
      this.isBindShop = true
      this.closeModal()
    },

    // 批量同意退款
    batchApprove() {
      const selectedItems = this.returnList.filter(item => item.checked)
      uni.showModal({
        title: '确认处理',
        content: `确定要处理选中的${selectedItems.length}个退款单吗？`
      })
    },
    // 添加数据到列表
    addToList(data) {
      const index = this.list.findIndex(item => item.platformId === data.platformId)
      if (index === -1) {
        const newPlatfm = {
          platformId: data.platformId,
          platformName: data.platformName,
          platformLogo:
            data.platformLogo ||
            'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:d4cd107c24b94a829a53277fac252679.png',
          data: [data]
        }
        this.list.push(newPlatfm)
        this.allList.push(data)
      } else {
        const newList = [data, ...this.list[index].data]
        this.allList.push(data)
        this.$set(this.list[index], 'data', newList)
      }
    },

    async onScanCode(e) {
      console.log(e, '扫码======')
      if (this.drawerPosition === 1) return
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
        const returnList = this.list.map(item => item.platformId === data.platformId)
        const isExist = returnList.some(item => item.aftersaleId === code)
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
    // 切换tabtabtab----tab
    changePlatform(item) {
      this.curPlatform = item.platformId
    },
    clearList() {
      this.list = []

      uni.removeStorageSync('tempList')
      uni.removeStorageSync('checkedPlatform')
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
      this.allList = this.countData()
    },
    calculateContentHeight() {
      const systemInfo = uni.getSystemInfoSync()
      const windowHeight = systemInfo.windowHeight
      uni
        .createSelectorQuery()
        .select('.custom-modal')
        .boundingClientRect(headerRect => {
          this.contentHeight = headerRect.height - (EXPAND_HEIGHT + TAB_HEIGHT)
        })
        .exec()
    },
    handleOPenview() {
      if (this.drawerPosition === 0) {
        this.expandModal()
      } else {
        this.closeModal()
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

    // 手动输入防抖
    handleConfirm() {
      if (!this.aftersaleId) return

      // 复用扫码防抖逻辑
      if (this.isScanning) return
      this.isScanning = true

      this.addToList(this.aftersaleId)
      this.aftersaleId = ''

      setTimeout(() => {
        this.isScanning = false
      }, 1000)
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
  width: 100%;
  display: flex;
  justify-content: space-between;
  position: absolute;
  padding: 0 30rpx;
  bottom: 5vh;
  box-sizing: border-box;
}
.action-btn {
  color: red;
  z-index: 2;
}

.input-row {
  display: flex;
  flex-direction: row;
}

.checked-icon {
  width: 40rpx;
  height: 40rpx;
}

.checkbox {
  margin-right: 20rpx;
}
.list-container {
  height: 400rpx;
  margin-bottom: 88rpx;

  .card-view {
    background-color: #ffffff;
    padding: 16rpx 24rpx;
    border-radius: 24rpx;
    margin: 16rpx 24rpx;
    display: flex;
    flex-direction: column;
  }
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

.scan-area {
  position: relative;
  z-index: 1;
}

.custom-modal {
  width: 100%;
  background-color: #f2f3f5;
  border-top-left-radius: 24rpx;
  border-top-right-radius: 24rpx;
  position: fixed;

  bottom: 0;
  z-index: 2;
}
.modal-container {
  border-top-left-radius: 24rpx;
  border-top-right-radius: 24rpx;
}
.expend-view {
  height: 48rpx;
  background-color: red;
}
.tab-container {
  height: 80rpx;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  padding: 0 24rpx;
  .tab-view {
    height: 64rpx;
    line-height: 42rpx;
    padding: 2rpx 28rpx;
    display: inline;
    flex-direction: row;
    align-items: center;
    margin-right: 10rpx;
    font-size: 28rpx;
    color: rgba(0, 0, 0, 0.88);
    border-radius: 32rpx;
    border: 2rpx solid #e0e1e3;
    position: relative;

    &.active {
      border: 2rpx solid #006aff;
      color: #006aff;
    }
    .platformLogo {
      width: 34rpx;
      height: 34rpx;
      border-radius: 17rpx;
      margin-right: 4rpx;
      transform: translate(0, 4rpx);
    }
  }
}

.act-btn-view {
  z-index: 4;
  padding: 4rpx;
  border-radius: 28rpx;
  background-color: rgba(51, 51, 51, 1);
}
.act-btn {
  width: 48rpx;
  height: 48rpx;

  line-height: 48rpx;
  text-align: center;
  background-repeat: no-repeat;
  background-position: center;
}
</style>
