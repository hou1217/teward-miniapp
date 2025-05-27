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
      <cover-view v-if="!showOrderModal && showTip" class="cover-container">
        <!-- 提示消息框 -->
        <cover-view class="message-box">
          <cover-view class="message-content">扫描过程中请勿退出小程序，以免数据丢失</cover-view>
          <cover-view class="close-btn" @click="showTip = false">×</cover-view>
        </cover-view>
      </cover-view>
      <cover-view v-if="showCoverView" class="action-buttons">
        <cover-view class="action-btn-container">
          <cover-view class="act-btn-view" @click="() => (searchModalVisible = true)"
            ><cover-image
              class="act-btn"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:fdd9c7b3ac084e4f94e8814d02d63758.png"
            />
          </cover-view>
          <cover-view class="action-text">手输运单</cover-view>
        </cover-view>
        <cover-view class="action-btn-container">
          <cover-view
            class="act-btn-view"
            :style="{ backgroundColor: flash === 'off' ? ' rgba(0, 0, 0, 0.5)' : '#ffffff' }"
            @tap="toggleTorch"
          >
            <cover-image
              class="act-btn"
              :src="
                flash == 'on'
                  ? 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:0eab51a009cb4e598dce301494d5bde7.png'
                  : 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:816e86b2a1eb4825acef21cd37ffcdd6.png'
              "
            />
          </cover-view>
          <cover-view class="action-text">手电筒</cover-view>
        </cover-view>
      </cover-view>
    </view>
    <view
      class="custom-modal"
      :class="showOrderModal ? 'all' : ''"
      :style="{ top: showOrderModal ? marginTop + 'rpx' : '50%' }"
    >
      <empty v-if="isBindShop && list.length == 0" :scanMan="scanUser"></empty>
      <bind-shop v-if="!isBindShop" @scanSuccess="scanSuccess"></bind-shop>
      <view v-else ref="modalRef" class="modal-container">
        <view class="expend-view" :style="{ height: EXPAND_HEIGHT + 'rpx' }" @click="onClickExpend">
          <image
            :src="
              showOrderModal
                ? 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/商家营销管理/close-view.png'
                : 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/商家营销管理/open-view.png'
            "
            class="expend-icon"
          />
        </view>
        <scroll-view scroll-x class="tab-container" :style="{ height: TAB_HEIGHT + 'rpx' }">
          <view
            class="tab-view"
            :class="curPlatform === 'all' ? 'active' : ''"
            @click="changePlatform({ platformId: 'all' })"
            >全部({{ allList.length || 0 }})</view
          >
          <view
            v-for="(item, index) in list"
            :key="item.platformId"
            class="tab-view"
            :class="item.platformId === curPlatform ? 'active' : ''"
            @click="changePlatform(item)"
          >
            <image :src="item.platformLogo" class="platformLogo" />
            <text class="tab-text">{{ item.platformName }}({{ item.data ? item.data.length : 0 }})</text>
          </view>
        </scroll-view>
        <view class="tip">退货包裹已登记，可处理退款或备注</view>
        <!-- 退货单列表 -->
        <scroll-view scroll-y class="list-container" :style="{ height: showOrderModal ? '90vh' : '40vh' }">
          <view style="padding-bottom: 420rpx" class="order-list-view">
            <item-view
              v-for="(item, index) in returnList"
              :key="index"
              :item="item"
              :curPlatform="curPlatform"
              @onChecked="onCheckboxChange"
              @onClickRefund="onClickRefund"
              @onClickReject="onClickReject"
              @onOpenGoodListModal="onOpenGoodListModal"
              @onDelete="onDelete"
            ></item-view>
          </view>
        </scroll-view>
        <!-- 底部操作 -->
        <view
          v-if="footerBtns.includes('clear') && !!list.length"
          class="bottom-action-bar"
          :style="{ height: CLEAR_HEIGHT + 'rpx' }"
        >
          <!-- 扫描状态文字 -->
          <text class="scan-text"
            >绑定扫描人：<text style="font-weight: 600;">{{ scanUser || '' }}</text></text
          >

          <!-- 清空按钮 -->
          <view class="clear-btn" @click="handleClearAllData">
            <text>删除</text>
          </view>
        </view>
        <view v-if="list.length" class="footer">
          <view class="checked-all" @click="onCheckedAll(item)">
            <image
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
            <view v-if="footerBtns.includes('remark')" class="btn remark-btn" @click="batchRemark">入库备注</view>
            <view v-if="footerBtns.includes('refund')" class="btn refund-btn" @click="batchApprove">同意退款</view>
          </view>
        </view>
      </view>
    </view>

    <search-order-modal
      ref="searchOrderModal"
      :visible="searchModalVisible"
      @confirm="onsearchConfirm"
      @cancel="onsearchCancel"
    ></search-order-modal>
    <audio-player ref="AudioPlayer"></audio-player>
    <privacy-pop></privacy-pop>
    <good-list-modal
      :visible="goodModalVisible"
      :goods="goods"
      @handlerRemark="onClickRemark"
      @handleReject="onClickReject"
      @handleRefund="onClickRefund"
      @close="onCloseGoodModal"
    ></good-list-modal>
    <agree-refund
      v-if="refundModalVisible"
      :refundData="refundList"
      @closed="closeAgreeRefund"
      @success="refreshAgreeRefundList"
      @showFailed="showFailedList"
    ></agree-refund>
    <remark-info
      v-if="remarkModalVisible"
      ref="remarkModal"
      :refund-data="remarkList"
      @closed="closeRemarkInfo"
      @confirm="refreshRemarkInfo"
    />
    <reject-refund
      v-if="rejectModalVisible"
      :refund-data="rejectList"
      @closed="closeRejectRefund"
      @success="refreshRefundList"
    />
    <failed-list
      v-if="failedListVisible"
      :success-list="successList"
      :failed-list="failedList"
      @closed="closeFailedList"
    />
  </view>
</template>

<script>
import { saveOrderApi, bindQrApi, getBindQrApi, approveRefundApi, rejectRefundApi } from '@/api/orderWay/orderWay'
import customTop from './components/custom-top'
import empty from './components/empty'
import bindShop from './components/bindShop'
import { PLATFORM_BTN_OPTIONS, PLATFORM_LOGO_OPTIONS } from './constant'
import itemView from './components/itemView'
import audioPlayer from './components/audio-player'
import cutomModal from './components/customModal.vue'
import searchOrderModal from './components/searchOrderModal.vue'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import goodListModal from './components/goodListModal.vue'
import AgreeRefund from '@/components/returnScan/agree-refund.vue'
import RemarkInfo from '@/components/returnScan/remark-info.vue'
import RejectRefund from '@/components/returnScan/reject-refund.vue'
import FailedList from '@/components/returnScan/failed-list.vue'
import { getPropertiesFromApollo } from '@/api/userInfo'

const EXPAND_HEIGHT = 68
const TAB_HEIGHT = 68
const CLEAR_HEIGHT = 64
const SHOW_HEIGHT = 90
const HIDE_HEIGHT = 50
const ORDER_REGEX = /^[a-zA-Z0-9]{10,20}$/
const QRURL = 'https://yundadan-im-extend.zto.com/toScan'

export default {
  components: {
    FailedList,
    AgreeRefund,
    RemarkInfo,
    RejectRefund,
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
      PLATFORM_LOGO_OPTIONS,
      HIDE_HEIGHT,
      SHOW_HEIGHT,
      ORDER_REGEX,
      QRURL,
      from: null,
      showTip: true,

      isLogin: false,
      searchModalVisible: false,
      goodModalVisible: false,
      rejectModalVisible: false,
      refundModalVisible: false,
      remarkModalVisible: false,
      failedListVisible: false,
      showUniModal: false,
      checkedAll: false,
      isBindShop: false,
      contentHeight: 400,
      modalContent: '',
      cachedCheckedNum: 0,
      showOrderModal: true,
      pageName: '退货扫描',
      isScanning: false, // 扫码处理状态锁
      lastScanTime: 0, // 记录最后一次扫码时间
      scanInterval: 1000, // 设置1.8秒间隔
      torchOn: false,
      marginTop: 128,
      cameraContext: null,
      flash: 'off',
      aftersaleId: '',
      curPlatform: 'all',
      bottom: '128rpx',
      goods: {},
      list: [],
      allList: [],
      rejectList: [], // 拒绝列表
      refundList: [], // 同意列表
      remarkList: [], // 备注列表
      touchStartY: 0, // 触摸起始Y坐标
      drawerPosition: 0, // 当前抽屉位置（0=收起状态，1=展开状态）
      translateY: `${HIDE_HEIGHT}vh`, // 当前Y轴位移
      drawerHeight: HIDE_HEIGHT, // 抽屉高度，单位vh
      qrUrl: '',
      scanUser: '',
      startY: '',
      successList: [],
      failedList: [],
      defaultLimit: 50
    }
  },
  computed: {
    showCoverView() {
      if (
        this.searchModalVisible ||
        this.goodModalVisible ||
        this.rejectModalVisible ||
        this.refundModalVisible ||
        this.remarkModalVisible ||
        this.showOrderModal ||
        this.failedListVisible
      ) {
        return false
      }
      return true
    },
    stopScan: {
      get() {
        if (
          this.searchModalVisible ||
          this.goodModalVisible ||
          this.rejectModalVisible ||
          this.refundModalVisible ||
          this.remarkModalVisible ||
          this.showOrderModal ||
          this.failedListVisible ||
          this.showUniModal
        ) {
          return true
        }
        return false
      },
      set(newVal) {
        return newVal
      }
    },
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
    returnList(val) {
      const checkedList = val.filter(item => item.checked === true)
      this.checkedAll = checkedList.length === val.length
    },
    list: {
      handler(val) {
        if (val.length === 0) {
          this.showOrderModal = false
        }
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    // this.initCamera()
    console.log(this.cameraContext, '====')
    this.calculateContentHeight()
    if (this.$refs.customNavBar) {
      this.marginTop = this.$refs.customNavBar.totalNavHeight || 128
    }
  },
  onLoad(options) {
    // 启动时尝试加载缓存
    console.log(options, getApp().globalData.scene, '=退货扫描========')
    const query = options || {}
    this.qrUrl = query.q
    this.getProperties()
  },
  async onShow() {
    console.log('onShow======', getApp().globalData.query)
    // 检查相机权限
    this.checkAuth()

    const loginRes = await this.$handleUserLogin(false)
    console.log('login res', loginRes)
    this.isLogin = !!loginRes
    if (!loginRes) {
      uni.navigateTo({
        url: `/pages/authorization/authorization${this.qrUrl ? `?q=${this.qrUrl}` : ''}`
      })
    }
    if (this.isLogin) {
      if (this.qrUrl) {
        this.bindQrCode()
        return
      }
      const success = await this.queryBindShop()
      this.showOrderModal = !success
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
    error(err) {
      console.log('相机调用失败', err)
    },
    getProperties() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.approveMaxCountApolloKey'
      }).then(res => {
        if (res.status) {
          this.defaultLimit = res.result ? Number(res.result) : 50
        }
      })
    },
    touchmove(e) {},
    detailScroll(e) {},
    closeRemarkInfo() {
      this.remarkModalVisible = false
    },
    closeFailedList() {
      this.failedListVisible = false
    },
    closeRejectRefund() {
      this.rejectModalVisible = false
      this.rejectList = []
      console.log('closeAgreeRefund ===>', this.rejectModalVisible)
    },
    closeAgreeRefund() {
      this.refundModalVisible = false
      this.refundList = []
      console.log('closeAgreeRefund ===>', this.refundModalVisible)
    },
    onClickExpend() {
      this.showOrderModal = !this.showOrderModal
    },
    moveStart(e) {
      this.startY = e.changedTouches[0].clientY
    },
    moveEnd(e) {
      if (!this.list.length) return
      if (this.startY - e.changedTouches[0].clientY > 20) {
        //    this.showOrderModal = true
      } else if (e.changedTouches[0].clientY - this.startY > 20) {
        const systemInfo = uni.getSystemInfoSync()
        const sHeight = systemInfo.screenHeight
        uni
          .createSelectorQuery()
          .in(this)
          .select('.custom-modal')
          .boundingClientRect(data => {
            console.log(`得到布局位置信息${JSON.stringify(data)}`, this.startY)
            console.log(`节点离页面顶部的距离为${data.top}`, sHeight * 0.1)
            if (data.top === this.marginTop / 2) {
              //   this.showOrderModal = false
            }
          })
          .exec()
      }
    },
    detailLower(e) {
      console.log('lower')
      console.log(e)
    },
    hiddenMoreDetail(e) {
      console.log('hidden')
      console.log(e)
      this.showOrderModal = false
    },

    async queryData(code) {
      const res = await saveOrderApi({ searchType: 2, returnBillCode: code })
      console.log('退货单号', code, '接口saveOrderApi==》', res)
      if (res && res.status) {
        // isNew if (data.isNew) {
        const list = res.result && res.result.length > 0 ? res.result : null
        console.log(list, 'data=========')
        let isExist = false
        let isNew = false
        let scene = 'success'
        list.forEach(data => {
          if (data) {
            // 重复， 已登记， 成功
            // 播报已登记；扫描失败提示音使用收件扫描的提示音 registered
            if (!this.isExistFn(data.rsOrderId)) {
              this.addToList(data)
            } else {
              isExist = true
            }
            isNew = data.isNew
            if (data.platformId !== this.curPlatform) {
              this.changePlatform({ platformId: 'all' })
            }
          }
        })
        if (isExist) {
          scene = isExist
        } else {
          scene = isNew ? 'success' : 'registered'
        }
        console.log(scene, '语音=========')
        this.onAudioPlay(scene)
      } else if (res.statusCode == 505) {
        // 播报未查询到售后单的提示音：未找到售后单 noFind
        this.onAudioPlay('noFind')
        const that = this
        this.showUniModal = true
        uni.showModal({
          title: '未查询到关联的售后单',
          content: '请核对退货单号或买家核对',
          showCancel: false,
          confirmColor: '#0659EE',
          confirmText: '我知道了',
          success() {
            that.showUniModal = false
          },
          complete() {
            that.showUniModal = false
          }
        })
      } else {
        uni.showToast({
          title: res.message,
          icon: 'none'
        })
      }
    },
    // 绑定二维码
    async bindQrCode() {
      const url = this.qrUrl ? decodeURIComponent(this.qrUrl) : ''
      const res = await bindQrApi({
        qrUrl: url
      })
      if (res && res.status) {
        this.isBindShop = true
        const success = await this.queryBindShop()
        if (success) {
          this.qrUrl = null
          uni.showToast({
            title: '绑定成功',
            icon: 'none'
          })
        }
        this.showOrderModal = !success
      } else {
        uni.showModal({
          title: '提示',
          content: res.message || '绑定失败',
          showCancel: false,
          confirmText: '我知道了',
          success(res) {
            if (res.confirm) {
              uni.switchTab({
                url: '/pages/index/index'
              })
            }
          }
        })
      }
      console.log('绑定扫描人接口===》', res, url)
    },
    // 获取绑定人
    async queryBindShop() {
      const res = await getBindQrApi({ searchType: 2 })
      console.log('查询扫描人接口===》', res)
      if (res && res.status && res.result.scanMan) {
        this.isBindShop = true
        this.scanUser = res.result.scanMan
        return true
      }
      return false
      // 接口报错
    },
    onOpenGoodListModal(order) {
      this.goodModalVisible = true
      this.goods = order || []
    },
    // 删除单个order
    onDelete(list) {
      const that = this
      this.showUniModal = true
      uni.showModal({
        content: '删除不可恢复，确认删除吗？',
        confirmText: '删除',
        success(res) {
          if (res.confirm) {
            that.removeItemsByRsOrderId(list)
          }
          that.showUniModal = false
        }
      })
    },
    showFailedList(e) {
      console.log(e)
      this.successList = e.successList
      this.failedList = e.failedList
      this.failedListVisible = true
    },
    // 点击拒绝退款--->打开弹窗
    onClickReject(list) {
      this.rejectModalVisible = true
      this.rejectList = list
      console.log('选中的拒绝退款==>', list)
    },
    // 点击同意退款---打开弹窗
    onClickRefund(list) {
      this.refundList = list
      this.refundModalVisible = true
      console.log('选中的同意退款==>', list)
    },
    refreshRemarkInfo(data) {
      console.log('refreshRemarkInfo====>', data)
      this.remarkModalVisible = false
      this.unDateItemsByRsOrderId(data)
    },
    refreshRefundList(data) {
      this.rejectModalVisible = false
      this.removeItemsByRsOrderId(data)
    },
    refreshAgreeRefundList(data) {
      console.log('refreshAgreeRefundList====>', data)
      this.removeItemsByRsOrderId(data)
    },
    // 点击备注操作---打开弹窗
    onClickRemark(list) {
      this.remarkList = list
      this.remarkModalVisible = true
      console.log('选中的备注==>', list)
    },
    //  清空
    handleClearAllData() {
      const that = this
      const selectList = this.getSelectedList()
      if (!selectList.length) {
        uni.showToast({
          title: '请选择需要清空的记录',
          icon: 'none'
        })
        return
      }
      this.showUniModal = true
      uni.showModal({
        content: '删除不可恢复，确认删除吗？',
        cancelText: '取消',
        confirmText: '删除',
        confirmColor: '#006AFF',
        success(res) {
          if (res.confirm) {
            that.removeItemsByRsOrderId(selectList)
          }
          that.showUniModal = false
        }
      })
    },
    // 批量备注
    batchRemark() {
      const selectedItems = this.getSelectedList()
      if (!selectedItems.length) return
      this.onClickRemark(selectedItems)
    },
    // 批量同意退款
    async batchApprove() {
      const selectedItems = this.getSelectedList()

      if (!selectedItems.length) return

      const that = this
      const filterPlat = ['KuaiShou', 'TaoBao', 'ALi1688']
      let selectedItemsNew =
        selectedItems.filter(item => {
          if (item.platformId && !filterPlat.includes(item.platformId) && item.aftersaleStatus === 5) {
            return item
          }
        }) || []
      this.showUniModal = true
      if (filterPlat.includes(this.curPlatform) || selectedItemsNew.length === 0) {
        uni.showModal({
          title: '提示',
          content: '当前勾选的订单来自淘宝、1688、快手或不符合退款条件，暂不支持批量同意退款操作',
          confirmText: '我知道了',
          showCancel: false,
          success(res) {
            that.showUniModal = false
          }
        })
        return
      }
      let showFlag = true

      if (selectedItemsNew.length > this.defaultLimit) {
        showFlag = await uni.showModal({
          title: '提示',
          content: `批量同意退款最多支持${this.defaultLimit}单，且默认选中前${this.defaultLimit}单，超出部分不选中`,
          confirmText: '继续'
        })
        selectedItemsNew = selectedItemsNew.slice(0, this.defaultLimit)
        showFlag = showFlag[1].confirm
      }
      if (!showFlag) {
        this.showUniModal = false
        return
      }
      if (selectedItems.length > selectedItemsNew.length) {
        uni.showModal({
          title: '提示',
          content: `系统已过滤淘宝、1688、快手平台以及售后状态不支持同意退款售后单，已剔除${selectedItems.length -
            selectedItemsNew.length}单，剩余${selectedItemsNew.length}单`,
          cancelText: '取消',
          confirmText: '继续处理',
          success(res) {
            if (res.confirm) {
              // 弹出批量同意退款弹窗
              that.onClickRefund(selectedItemsNew)
            } else {
              that.refundList = []
              that.refundModalVisible = false
            }
            that.showUniModal = false
          }
        })
      } else {
        this.onClickRefund(selectedItemsNew)
        this.showUniModal = false
      }
    },
    // 根据rsOrderId 修改数据
    unDateItemsByRsOrderId(newData) {
      if (!newData || newData.length === 0) {
        uni.showToast({
          title: '请选择数据',
          icon: 'none'
        })
        return
      }

      // 2. 创建新数组避免直接修改原数r
      this.list.forEach((platform, listIndex) => {
        // 3. 过滤当前平台的数据

        const filteredData = platform.data.map(item => {
          const findData = newData.find(n => n.rsOrderId === item.rsOrderId)
          if (findData) {
            return findData
          }
          return item
        })

        this.$set(platform, 'data', filteredData)
      })
      this.allList = this.allList.map(item => {
        const updateData = newData.find(obj => obj.rsOrderId === item.rsOrderId)
        if (updateData) {
          return updateData
        }
        return item
      })
    },
    // 根据rsOrderId 移除数据
    removeItemsByRsOrderId(newData) {
      // 1. 将目标ID数组转为Set提高查询效率
      if (!newData || newData.length === 0) {
        uni.showToast({
          title: '请先选择要处理的退货单',
          icon: 'none'
        })
        return
      }
      const targetIds = newData.map(item => item.rsOrderId)

      // 2. 创建新数组避免直接修改原数据
      this.list.forEach((platform, listIndex) => {
        // 3. 过滤当前平台的数据

        const filteredData = platform.data.filter(item => {
          if (!targetIds.find(i => i === item.rsOrderId)) {
            return item
          }
        })

        this.$set(platform, 'data', filteredData)
        if (!filteredData.length) {
          this.changePlatform({ platformId: 'all' })
        }
      })
      this.list = this.list.filter(item => item.data.length > 0)
      this.allList = this.allList.filter(item => {
        if (!targetIds.includes(item.rsOrderId)) {
          return item
        }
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
      const newList = this.list.length ? this.list.reverse() : []
      this.allList = newList.reduce((acc, cur) => {
        return [...acc, ...cur.data].reverse()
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

      // 3. 提取关键业务数据
      return selectedItems
    },
    scanSuccess(res) {
      this.qrUrl = res
      this.bindQrCode()
    },

    // 添加数据到列表
    addToList(data) {
      const index = this.list.findIndex(item => item.platformId === data.platformId)
      const platformLogo =
        this.PLATFORM_LOGO_OPTIONS[data.platformId] ||
        'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:d4cd107c24b94a829a53277fac252679.png'
      data.platformLogo = platformLogo
      if (index === -1) {
        const newPlatfm = {
          platformId: data.platformId,
          platformName: data.platformName,
          platformLogo,
          data: [data]
        }
        this.list.push(newPlatfm)
      } else {
        const newList = [data, ...this.list[index].data]
        this.$set(this.list[index], 'data', newList)
      }
      this.allList.unshift(data)
    },
    isExistFn(code) {
      const isExist = this.allList.find(item => item.rsOrderId === code)
      if (isExist) {
        // 播报重复语音播报 repeat
        this.onAudioPlay('repeat')
        return true
      }
      return false
    },
    validateCode(code) {
      if (!code || !this.ORDER_REGEX.test(code)) {
        this.onAudioPlay('error')
        uni.showToast({
          title: '运单有误,请检查',
          icon: 'none'
        })
        return false
      }
      return true
    },
    async onScanCode(e) {
      console.log(this.stopScan, this.drawerPosition, this.isLogin, '===')
      if (!this.isLogin) {
        const isLogin = await this.$handleUserLogin(false)
        if (!isLogin) return
        this.isLogin = isLogin
      }
      if (this.stopScan) return
      if (!this.isLogin) return
      // 防抖判断（3秒内不重复处理）
      const now = Date.now()
      if (this.isScanning || now - this.lastScanTime < this.scanInterval) {
        return
      }
      // 上锁防止重复处理
      this.isScanning = true
      this.lastScanTime = now
      try {
        // 获取扫描结果
        const code = e.detail.result
        if (!this.validateCode(code)) return
        this.queryData(code)
      } catch (err) {
        console.log(err, '失败')
        uni.showToast({ title: '扫码失败', icon: 'none' })
      } finally {
        // 处理完成解锁
        this.isScanning = false
      }
    },
    // 切换tabtabtab----tab
    changePlatform(item) {
      const platformIndex = this.list.findIndex(item => item.platformId === this.curPlatform)
      if (platformIndex !== -1) {
        const newData = this.list[platformIndex].data.map(item => ({
          ...item,
          checked: false
        }))
        this.$set(this.list, platformIndex, {
          ...this.list[platformIndex],
          isAllChecked: false,
          data: newData
        })
      }
      this.allList.forEach(item => {
        item.checked = false
      })
      this.curPlatform = item.platformId
      this.checkedAll = false
    },

    destoryList() {
      this.list = []
      this.allList = []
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
      const percent = this.showOrderModal ? this.SHOW_HEIGHT / 100 : this.HIDE_HEIGHT / 100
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

    onCloseGoodModal() {
      this.goodModalVisible = false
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
      if (this.list.length) {
        uni.showModal({
          title: '提示',
          content: '返回后将清空已扫描列表，确认返回吗？',
          cancelText: '取消',
          confirmText: '确定',
          success(res) {
            if (res.confirm) {
              that.destoryList()
              cb(true)
            }
          }
        })
      } else {
        cb(true)
      }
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
                  title: '权限',
                  content: '相机权限被禁用，请前往设置 → 微信 → 相机中开启',
                  confirmText: '前往设置',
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

    // 手动输入防抖
    onsearchConfirm(orderCode) {
      if (!this.validateCode(orderCode)) return
      // 复用扫码防抖逻辑
      if (this.isScanning) return
      this.isScanning = true
      this.queryData(orderCode)
      this.searchModalVisible = false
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
  //  position: fixed;
  z-index: 1;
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
  bottom: 24rpx;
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
  margin-right: 12rpx;
}

.checkbox {
  margin-right: 20rpx;
}
.tip {
  color: #1f2835;
  font-size: 24rpx;
  padding-left: 24rpx;
  margin-top: 24rpx;
}
.list-container {
  height: 400rpx;
  padding-bottom: calc(env(safe-area-inset-bottom) + 300rpx);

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
  padding: 0rpx 24rpx;

  /* 视觉样式 */
  background: #fff5e6;
  box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.06);

  /* 文字样式 */
  .scan-text {
    font-size: 24rpx;
    color: #1f2835;
  }

  /* 清空按钮 */
  .clear-btn {
    padding: 8rpx 16rpx;
    border-radius: 24rpx;
    transition: all 0.3s;
    white-space: nowrap;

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
  padding: 20rpx 20rpx 20rpx 44rpx;
  box-sizing: border-box;
  background: white;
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
  padding: 8rpx 30rpx;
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
  flex: 1;
}

.close-btn {
  font-size: 40rpx;
  color: #006aff;
  padding: 5rpx;
}

.custom-modal {
  height: 90vh;
  position: fixed;
  top: 50%;
  width: 100%;
  background-color: #f2f3f5;
  border-top-left-radius: 24rpx;
  border-top-right-radius: 24rpx;
  transition: top 500ms ease-in-out;
  z-index: 888;
  &.all {
    top: 10%;
    left: 0;
    width: 100%;
  }

  .list-container {
    height: 100vh;
    margin-top: 16rpx;
  }
}
.modal-container {
  border-top-left-radius: 24rpx;
  border-top-right-radius: 24rpx;
}
.expend-view {
  height: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  .expend-icon {
    width: 128rpx;
    height: 16rpx;
  }
}
.tab-container {
  width: 100%;
  height: 80rpx;
  box-sizing: border-box;
  white-space: nowrap;
  padding: 0 24rpx;
  .tab-view {
    height: 64rpx;
    padding: 0rpx 28rpx;
    display: inline-flex;
    flex-direction: row;
    align-items: center;
    margin-right: 10rpx;
    font-size: 28rpx;
    color: rgba(0, 0, 0, 0.88);
    border-radius: 32rpx;
    border: 2rpx solid #e0e1e3;
    position: relative;
    box-sizing: border-box;

    &.active {
      border: 2rpx solid #006aff;
      color: #006aff;
      background-color: #e6f0ff;
    }
    .platformLogo {
      width: 34rpx;
      height: 34rpx;
      border-radius: 17rpx;
      margin-right: 4rpx;
      position: absolute;
      transform: translate(0, 0rpx);
    }
  }
  .tab-text {
    margin-left: 41rpx;
  }
}
.action-btn-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.act-btn-view {
  z-index: 4;
  padding: 8rpx;
  border-radius: 38rpx;
  background-color: rgb(0, 0, 0, 0.5);
}
.action-text {
  color: #ffffff;
  font-size: 24rpx;
  margin-top: 8rpx;
}
.act-btn {
  width: 48rpx;
  height: 48rpx;

  line-height: 78rpx;
  text-align: center;
  background-repeat: no-repeat;
  background-position: center;
}
</style>
