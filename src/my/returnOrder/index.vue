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
      <!-- cover-view覆盖层 -->
      <cover-view v-if="!isScanning" class="cover-container">
        <!-- 提示消息框 -->
        <cover-view class="message-box">
          <cover-view class="message-content">扫描过程中请勿退出小程序，以免数据丢失</cover-view>
          <cover-view class="close-btn" @click="closeMessage">×</cover-view>
        </cover-view>
      </cover-view>
      <cover-view v-if="!searchModalVisible" class="action-buttons">
        <cover-view class="act-btn-view" @tap="searchModalVisible = true"
          ><cover-image
            class="act-btn"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:fdd9c7b3ac084e4f94e8814d02d63758.png"
        /></cover-view>
        <cover-view class="act-btn-view" @tap="toggleTorch">
          <cover-image
            class="act-btn"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:816e86b2a1eb4825acef21cd37ffcdd6.png"
          />
        </cover-view>
      </cover-view>
    </view>
    <view
      v-if="showOrderModal"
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
          <view style="padding-bottom: 180rpx">
            <item-view
              v-for="(item, index) in returnList"
              :key="index"
              :item="item"
              :curPlatform="curPlatform"
              @onChecked="onCheckboxChange"
            ></item-view>
          </view>
        </scroll-view>
        <!-- 底部操作 -->
        <view v-if="footerBtns.includes('clear')" class="bottom-action-bar" :style="{ height: CLEAR_HEIGHT + 'rpx' }">
          <!-- 扫描状态文字 -->
          <text class="scan-text">正在扫描125****3453账号下的退货单</text>

          <!-- 清空按钮 -->
          <view class="clear-btn" @click="handleClearAllData">
            <text>清空</text>
          </view>
        </view>
        <view v-if="list.length" class="footer">
          <view class="checked-all" @click="onCheckedAll(item)">
            <img
              class="checked-icon"
              :src="
                checkedAll
                  ? 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:30822eb4483b4dbeafe91a879051f8a7.png'
                  : 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:de1eb5b074ae46a68d7175fb3b9d3a4d.png'
              "
            />全选({{ checkedNum }})
          </view>
          <view class="btn-container">
            <view v-if="footerBtns.includes('toOperate')" class="btn toOperate-btn"
              >因平台功能限制 请前往商家后台退款</view
            >
            <view v-if="footerBtns.includes('remark')" class="btn remark-btn">入库备注</view>
            <view v-if="footerBtns.includes('refund')" class="btn refund-btn" @click="batchApprove">同意退款</view>
          </view>
        </view>
      </view>
    </view>

    <cutom-modal ref="customModal" :modalContent="modalContent" @cancel="onCancel"></cutom-modal>
    <search-order-modal
      ref="searchOrderModal"
      :visible="searchModalVisible"
      @confirm="onsearchConfirm"
      @cancel="onsearchCancel"
    ></search-order-modal>
    <audio-player ref="AudioPlayer"></audio-player>
    <privacy-pop></privacy-pop>
    <good-list-modal :visible="goodModalVisible"></good-list-modal>
  </view>
</template>

<script>
import { saveOrderApi, bindQrApi, getBindQrApi } from '@/api/orderWay/orderWay'
import customTop from './components/custom-top'
import empty from './components/empty'
import bindShop from './components/bindShop'
import { PLATFORM_BTN_OPTIONS } from './constant'
import itemView from './components/itemView'
import audioPlayer from './components/audio-player'
import cutomModal from './components/customModal.vue'
import searchOrderModal from './components/searchOrderModal.vue'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import goodListModal from './components/goodListModal.vue'

const EXPAND_HEIGHT = 48
const TAB_HEIGHT = 88
const CLEAR_HEIGHT = 64
const SHOW_HEIGHT = 90
const HIDE_HEIGHT = 50
const ORDER_REGEX = /^[A-Za-z0-9]{10,20}$/

export default {
  components: {
    customTop,
    empty,
    bindShop,
    itemView,
    audioPlayer,
    cutomModal,
    searchOrderModal,
    PrivacyPop,
    goodListModal
  },
  data() {
    return {
      EXPAND_HEIGHT,
      TAB_HEIGHT,
      CLEAR_HEIGHT,
      PLATFORM_BTN_OPTIONS,
      HIDE_HEIGHT,
      SHOW_HEIGHT,
      ORDER_REGEX,
      from: null,
      stopScan: false,
      searchModalVisible: false,
      goodModalVisible: false,
      checkedAll: false,
      isBindShop: true,
      contentHeight: 400,
      modalContent: '',
      cachedCheckedNum: 0,
      showOrderModal: true,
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
      list: [
        {
          platformId: 'KuaiShou',
          platformName: '快手',
          data: [
            {
              id: 1,
              checked: false,
              platformId: 'KuaiShou',
              platformName: '淘宝',
              aftersaleId: '78900048622680',
              productName: '夏季圆领印花男装情侣装',
              afterSaleNo: '29621204469',
              status: '待商家确认收货',
              amount: '￥9.00',
              reason: '商品买贵了或降价',
              platform: 'pdd',
              isNew: true
            },
            {
              id: 1,
              checked: false,
              platformId: 'KuaiShou',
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
          ]
        },
        {
          platformId: '32321321',
          platformName: 'dds',
          data: [
            {
              id: 1,
              checked: false,
              rsOrderId: 1,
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
            },
            {
              id: 1,
              checked: false,
              rsOrderId: 2,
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
          ]
        }
      ],
      allList: [],
      touchStartY: 0, // 触摸起始Y坐标
      drawerPosition: 0, // 当前抽屉位置（0=收起状态，1=展开状态）
      translateY: `${HIDE_HEIGHT}vh`, // 当前Y轴位移
      drawerHeight: HIDE_HEIGHT, // 抽屉高度，单位vh
      qrUrl: '',
      scanUser: {}
    }
  },
  computed: {
    //
    // checkedAll() {
    //   if (!this.returnList.length) return false
    //   return this.returnList.every(item => item.checked)
    // },
    checkedNum() {
      // 使用缓存优化计算性能
      if (!this.returnList || this.returnList.length === 0) return 0

      // 使用reduce替代map+filter提升性能
      return this.returnList.reduce((count, item) => {
        return item.checked ? count + 1 : count
      }, 0)
    },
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
    },

    footerBtns() {
      const btns = this.PLATFORM_BTN_OPTIONS.find(item => item.platform === this.curPlatform)
      if (btns) {
        return btns.footerBtns
      }
      return []
    }
  },
  watch: {
    searchModalVisible(val) {
      if (val) {
        this.stopRecord()
        this.stopScan = true
      } else {
        this.stopScan = false
        this.startRecord()
      }
    },
    drawerPosition(val) {
      if (val == 0) {
        this.stopScan = true
      } else {
        this.stopScan = false
      }
    },
    list: {
      handler(val) {
        if (val.length === 0) {
        }
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.initCamera()
    console.log(this.cameraContext, '====')
    this.calculateContentHeight()
    if (this.$refs.customNavBar) {
      this.marginTop = this.$refs.customNavBar.totalNavHeight || 128
    }
  },
  onLoad(options) {
    // 启动时尝试加载缓存
    console.log(options, '=退货扫描========')
    if (getApp().globalData.scene == '1011') {
      this.qrUrl = options.qrUrl
    }

    const param = {
      id: 1,
      checked: false,
      platformId: 'TaoBao',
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
  async onShow() {
    // 检查相机权限
    this.checkAuth()
    /// mock
    this.getCacheData()
    const res = await this.$handleUserLogin(false)
    this.isLogin = !!res
    if (this.isLogin) {
      // this.queryBindShop()
    }
  },
  onHide() {
    this.saveData()
  },
  onUnload() {
    // 页面卸载时清空数据
    this.destoryList()
    console.log('页面卸载，已清空数据')
  },
  methods: {
    async queryData(code) {
      const res = await saveOrderApi({ searchType: 2, returnBillCode: code })
      console.log('接口saveOrderApi==》', res)
      if (res && res.status) {
        // isNew if (data.isNew) {
        const scene = res.result.isNew ? 'success' : 'registered'
        this.onAudioPlay(scene)
        // 播报已登记；扫描失败提示音使用收件扫描的提示音 registered
      } else {
        // 播报未查询到售后单的提示音：未找到售后单 noFind
        this.onAudioPlay('noFind')
      }
      return {
        id: 1,
        checked: false,
        rsOrderId: 3,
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
    // 获取绑定
    async queryBindShop() {
      const res1 = await getBindQrApi({ searchType: 2 })
      if (res1 && res1.status) {
        this.isBindShop = !!res1.result && !!res1.result.scanMan
        if (!this.isBindShop && this.qrUrl) {
          const res2 = await bindQrApi({ qrUrl: this.qrUrl })
          if (res2 && res2.result && res2.result.scanMan) {
            this.scanUser = res2.result.scanMan
            this.isBindShop = true
            this.closeModal()
          }
          return
        }
        if (!this.isBindShop && !this.qrUrl) {
          this.expandModal()
        }
        this.scanUser = res1.result.scanMan
      } else {
        // 接口报错
        uni.showToast({
          title: res1.message,
          icon: 'none'
        })
      }
    },
    //  清空
    handleClearAllData() {
      const that = this
      uni.showModal({
        content: '清空全部退货单不可恢复，确认清空吗？',
        cancelText: '取消',
        confirmText: '清空',
        success(res) {
          if (res.confirm) {
            that.destoryList()
          }
        }
      })
    },
    // 批量同意退款
    batchApprove() {
      const selectedItems = this.getSelectedList()
      if (!selectedItems.length) return
      uni.showModal({
        title: '确认处理',
        content: `确定要处理选中的${selectedItems.length}个退款单吗？`
      })
      const filterPlat = ['KuaiShou', 'TaoBao', 'ALi1688']
      const selectedItemsNew =
        selectedItems.filter(item => {
          if (item.platformId && !filterPlat.includes(item.platformId) && item.aftersaleStatus == 5) {
            return item
          }
        }) || []

      if (filterPlat.includes(this.curPlatform) || selectedItems.length == selectedItemsNew.length) {
        uni.showModal({
          title: '提示',
          constnet: '当前勾选的订单来自淘宝、1688、快手或不符合退款条件，暂不支持批量同意退款操作',
          confirmText: '我知道了',
          showCancel: false,
          success(res) {}
        })
        return
      }
      if (selectedItemsNew.length > 20) {
        uni.showToast({
          title: '批量同意退款最多支持20单',
          icon: 'none'
        })
        return
      }
      uni.showModal({
        title: '提示',
        constnet: `系统已过滤淘宝、1688、快手平台以及售后状态不支持同意退款售后单，已剔除${selectedItems.length -
          selectedItemsNew.length}单，剩余${selectedItemsNew.length}单`,
        cancelText: '取消',
        confirmText: '继续处理',
        success(res) {
          if (res.confirm) {
            // 弹出批量同意退款弹窗
          }
        }
      })
    },

    removeItemsByRsOrderId(ids) {
      // 1. 将目标ID数组转为Set提高查询效率
      const targetIds = new Set(ids)

      // 2. 创建新数组避免直接修改原数据
      this.list.forEach(platform => {
        // 3. 过滤当前平台的数据
        const filteredData = platform.data.filter(item => {
          // 4. 只处理包含rsOrderId的项
          if ('rsOrderId' in item) {
            return !targetIds.has(item.rsOrderId)
          }
          return true // 保留没有rsOrderId的项
        })

        // 5. 返回更新后的平台数据
        this.$set(this.list, 'data', filteredData)
      })

      // return newList
    },
    handlePlay(scene) {
      console.log('开始播放:', scene)
    },
    handleEnd(scene) {
      console.log('播放结束:', scene)
    },
    expandModal() {
      this.translateY = '0vh'
      this.drawerPosition = 1
      this.drawerHeight = this.SHOW_HEIGHT
    },
    closeModal() {
      // 下拉超过阈值，回到半屏状态
      this.translateY = `${this.HIDE_HEIGHT}vh`
      this.drawerPosition = 0
      this.drawerHeight = this.HIDE_HEIGHT
    },

    // 全选/反选方法
    onCheckedAll() {
      const isAllChecked = !this.checkedAll

      // 根据当前平台模式处理数据
      if (this.curPlatform === 'all') {
        // 处理全部平台数据
        this.allList = this.allList.map(item => ({
          ...item,
          isAllChecked,
          checked: isAllChecked
        }))
      } else {
        // 处理当前选中平台数据
        const platformIndex = this.list.findIndex(item => item.platformId === this.curPlatform)
        if (platformIndex !== -1) {
          const newData = this.list[platformIndex].data.map(item => ({
            ...item,
            checked: isAllChecked
          }))
          this.$set(this.list, platformIndex, {
            ...this.list[platformIndex],
            isAllChecked,
            data: newData
          })
        }
      }

      // 更新全选状态
      this.checkedAll = isAllChecked

      // 同步全局数据
    },

    // 数据同步方法计算allList
    syncAllListData() {
      this.allList = this.list.reduce((acc, cur) => {
        return [...acc, ...cur.data]
      }, [])
    },
    checkedAllPlatData(data) {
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
    onCheckboxChange(data) {
      if (this.curPlatform === 'all') {
        this.checkedAllPlatData(data)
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

    // 获取选中数据方法
    getSelectedList() {
      // 1. 过滤出已选中的退货单
      const selectedItems = this.returnList.filter(item => item.checked) || []

      // 2. 有效性检查
      if (selectedItems.length === 0) {
        uni.showToast({
          title: '请先选择要处理的退货单',
          icon: 'none'
        })
        return []
      }
      console.log('选中的售后单数据==>', selectedItems)
      // 3. 提取关键业务数据
      return selectedItems
    },
    scanSuccess() {
      this.isBindShop = true
      this.closeModal()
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
      } else {
        const newList = [data, ...this.list[index].data]
        this.$set(this.list[index], 'data', newList)
      }
      this.syncAllListData()
    },

    async onScanCode(e) {
      console.log(e, '扫码======')
      if (this.stopScan) return
      if (this.drawerPosition === 1) return
      // 防抖判断（3秒内不重复处理）
      const now = Date.now()
      if (this.isScanning || now - this.lastScanTime < this.scanInterval) {
        return
      }

      // 获取扫描结果
      const code = e.detail.result
      if (!code || !this.ORDER_REGEX.test(code)) {
        uni.showToast({ title: '未识别到有效条码', icon: 'none' })
      }

      try {
        // 上锁防止重复处理
        this.isScanning = true
        this.lastScanTime = now

        const isExist = this.allList.find(item => item.returnBillCode === code)
        if (isExist) {
          // 播报重复语音播报 repeat
          this.onAudioPlay('repeat')
          return
        }
        const data = await this.queryData(code)
        if (!data) {
          // 播报未查询到售后单的提示音：未找到售后单 noFind
          this.onAudioPlay('noFind')
          uni.showModal({
            title: '未查询到关联的售后单',
            content: '请核对退货快递单号或买家核对',
            showCancel: false,
            confirmText: '我知道了',
            success() {}
          })
          return
        }

        this.addToList(data)
        if (data.platformId !== this.curPlatform) {
          this.changePlatform('all')
        }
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
      this.checkedAll = false
    },
    destoryList() {
      this.list = []

      uni.removeStorageSync('tempList')
      uni.removeStorageSync('checkedPlatform')
    },
    // 数据持久化====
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
    getCacheData() {
      // let list = getApp().globalData.tempList
      // this.curPlatform = getApp().globalData.checkedPlatform || uni.getStorageSync('checkedPlatform')
      // if (!list) {
      //   list = uni.getStorageSync('tempList')
      // }
      // this.list = list || []
      this.syncAllListData()
    },
    calculateContentHeight() {
      const systemInfo = uni.getSystemInfoSync()
      const sHeight = systemInfo.screenHeight || 812
      const clearBtn = this.footerBtns.includes('clear') ? CLEAR_HEIGHT : 0
      const safeAreaHeight = systemInfo.safeAreaInsets.bottom
      const percent = this.drawerPosition ? this.SHOW_HEIGHT / 100 : this.HIDE_HEIGHT / 100
      this.contentHeight = sHeight * percent - (EXPAND_HEIGHT + TAB_HEIGHT + clearBtn)
      console.log(this.contentHeight, 'systemInfo=====')
      //   uni
      //     .createSelectorQuery()
      //     .select('.custom-modal')
      //     .boundingClientRect(headerRect => {
      //       const clearBtn = this.footerBtns.includes('clear') ? CLEAR_HEIGHT : 0
      //       this.contentHeight = headerRect.height - (EXPAND_HEIGHT + TAB_HEIGHT + clearBtn + safeAreaHeight + 120)
      //     })
      //     .exec()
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
    onsearchCancel() {
      this.searchModalVisible = false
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
            that.destoryList()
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
    onAudioPlay(scene) {
      this.$refs.AudioPlayer.loadAudio(scene)
    },
    initCamera() {
      this.cameraContext = uni.createCameraContext(this)
    },
    // 开始扫码
    startScan() {
      this.isScanning = true
      // 启动扫码监听
      this.cameraContext.startScan({
        onlyFromCamera: true, // 仅相机扫码
        success: () => console.log('扫码已启动'),
        fail: err => console.error('启动失败:', err)
      })
    },

    // 停止扫码
    stopScan() {
      this.isScanning = false
      // 停止扫码监听
      this.cameraContext.stopScan({
        success: () => console.log('扫码已停止'),
        fail: err => console.error('停止失败:', err)
      })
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
    onsearchConfirm(orderCode) {
      if (!this.orderCode) return

      // 复用扫码防抖逻辑
      if (this.isScanning) return
      this.isScanning = true

      this.queryData(orderCode)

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
  padding-bottom: calc(env(safe-area-inset-bottom) + 120rpx);

  .card-view {
    background-color: #ffffff;
    padding: 16rpx 24rpx;
    border-radius: 24rpx;
    margin: 16rpx 24rpx;
    display: flex;
    flex-direction: column;
  }
}
.bottom-action-bar {
  /* 固定定位 */
  height: 64rpx;
  position: fixed;
  z-index: 999;
  bottom: calc(env(safe-area-inset-bottom) + 120rpx);
  left: 0;
  right: 0;

  /* 布局样式 */
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0rpx 48rpx;

  /* 视觉样式 */
  background: #ffffff;
  box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.06);

  /* 文字样式 */
  .scan-text {
    font-size: 24rpx;
    color: #999da3;
  }

  /* 清空按钮 */
  .clear-btn {
    padding: 8rpx 16rpx;
    border-radius: 24rpx;
    transition: all 0.3s;

    text {
      font-size: 24rpx;
      color: #1f2835;
    }

    /* 点击反馈 */
    &:active {
      background: #f5f5f5;
      opacity: 0.8;
    }
  }
}

.footer {
  height: calc(env(safe-area-inset-bottom) + 120rpx);
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  padding: 20rpx;
  box-sizing: border-box;
  background: white;
  border-top: 1px solid #eee;
  z-index: 3;
  padding-bottom: constant(safe-area-inset-bottom); /* 兼容 iOS < 11.2 */
  padding-bottom: env(safe-area-inset-bottom);

  .btn-container {
    display: flex;
    flex-direction: row;
  }
  .btn {
    height: 88rpx;
    padding: 0rpx 36rpx;
    border-radius: 50rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 32rpx;
    border: 2rpx solid #e0e1e3;
    box-sizing: border-box;

    // 点击态效果
    &:active {
      opacity: 0.8;
      transform: scale(0.98);
    }
  }
  .remark-btn {
    border: 2rpx solid #e0e1e3; // 浅灰边框
    background: #ffffff;
    color: #1f2835;
    margin-right: 32rpx;
  }

  .refund-btn {
    background: #006aff; // 品牌蓝色
    color: #ffffff;
    border: none;
  }

  .toOperate-btn {
    width: 208rpx;
    color: #ff9900;
    font-size: 20rpx;
    text-align: center;
    margin-right: 32rpx;
  }

  .checked-all {
    display: flex;
    flex-direction: row;
    align-items: center;
    color: #1f2835;
    font-size: 34rpx;
  }
}

.scan-area {
  position: relative;
  z-index: 1;
}

.cover-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.message-box {
  background-color: #e6f0ff;
  border-radius: 40rpx;
  padding: 8rpx 20rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 80%;
  margin: 0 auto;
  margin-top: 180rpx;
}

.message-content {
  font-size: 28rpx;
  color: #006aff;
}

.close-btn {
  font-size: 40rpx;
  color: #999;
  padding: 5rpx;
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
}
.tab-container {
  width: 100vw;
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
