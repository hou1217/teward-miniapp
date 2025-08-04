<!-- eslint-disable prettier/prettier -->
<!-- eslint-disable vue/no-parsing-error -->
<template>
  <view class="container">
    <custom-top ref="customNavBar" :title="isGoodChecking?'核验商品':'退货扫描'" @clickBackCallFn="onPageBack"></custom-top>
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
         <cover-view v-if="isGoodChecking" class="action-btn-container">
          <cover-view class="act-btn-view" @click="() => (searchGoodVisible = true)"
            ><cover-image
              class="act-btn"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:fdd9c7b3ac084e4f94e8814d02d63758.png"
            />
          </cover-view>
          <cover-view class="action-text">手动核验</cover-view>
        </cover-view>
        <cover-view v-else class="action-btn-container">
          <cover-view class="act-btn-view" @click="() => (searchModalVisible = true)"
            ><cover-image
              class="act-btn"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:fdd9c7b3ac084e4f94e8814d02d63758.png"
            />
          </cover-view>
          <cover-view class="action-text">手输运单</cover-view>
        </cover-view>
        <cover-view v-if="isGoodChecking" class="flexRowCenter">
          <cover-view class="goodScanType" :class="scanType === 'shopOwnerSkuCode' &&'active'" @click="scanType = 'shopOwnerSkuCode'">商品编码</cover-view>
          <cover-view class="goodScanType mrLR24" :class="scanType === 'specCode' &&'active'" @click="scanType = 'specCode'">货品规格编码</cover-view>
          <cover-view class="goodScanType" :class="scanType === 'specBarcode' &&'active'" @click="scanType = 'specBarcode'">规格条码</cover-view>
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
      v-if="!isFirstLoad"
      class="custom-modal"
     
      :style="{ top: showOrderModal ? marginTop + 'rpx' : '50%' }"
    > 
      <empty v-if="isBindShop && allList.length == 0" :scanMan="scanUser"></empty>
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
        <verify-product-list v-if="isGoodChecking" ref="verifyGoodRef" :scanTypeDesc="calcGoodModalType" :expend="showOrderModal"  :value="verifyGoodData" :scanType="scanType" :BILL_CODE_REG="BILL_CODE_REG" @cancel="onCancelGoodsCheck" @success="onRefreshList" @stopScan="onStopScan" @multiPopChange="onStopScan" @onAudioPlay="onAudioPlay"></verify-product-list>
      
        <view v-else>
          <view v-if="!!allList.length" class="bottom-action-bar" :style="{ minHeight: CLEAR_HEIGHT + 'rpx' }">
            <!-- 扫描状态文字 -->
            <text class="scan-text"
              >绑定扫描人：<text v-if="scanUser" style="font-weight: 600;">{{ scanUser.length < 21 ? scanUser : scanUser.slice(0,20) + '...' || '' }}</text></text
            >
            <view class="flexRowCenter">
              <zto-tooltip ref="tooltip"  :visible="tipVisible" >
               <text slot="content" class="inner-tip">{{ TIP }}</text>
              </zto-tooltip>
              <switch :checked="goodCheckSwitch" class="switch-view" color="#006AFF" @change="onSwitchChange"/>
              <text class="scan-text">自动商品验货</text>
              <image src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:1b1d792a16264488a64699290f7bd6eb.png" class="que-ic" 
              @touchstart.stop.prevent="handelTouch"
              />
              
            </view>
            <!-- <text v-if="showOperatBtn" class="scan-tip">(以下包裹已登记)</text> -->
          </view>
          <scroll-view scroll-x class="tab-container" :style="{ height: TAB_HEIGHT + 'rpx' }">
            <view
              class="tab-view"
              :class="curPlatform === 'all' ? 'active' : ''"
              @click="changePlatform({ platformId: 'all' })"
              >全部({{ allList.length || 0 }})</view
            >
            <view
              v-for="(item) in list"
              :key="item.platformId"
              class="tab-view"
              :class="item.platformId === curPlatform ? 'active' : ''"
              @click="changePlatform(item)"
            >
              <image :src="item.platformLogo" class="platformLogo" />
              <text class="tab-text">{{ item.platformName }}({{ item.data ? item.data.length : 0 }})</text>
            </view>
          </scroll-view>

          <!-- 退货单列表 -->
          <scroll-view scroll-y class="list-container" :style="{ height: showOrderModal ? '90vh' : '40vh' }">
            <view style="padding-bottom: 430rpx" class="order-list-view">
              <item-view
                v-for="(item) in returnList"
                :key="item.rsOrderId"
                :item="item"
                :curPlatform="curPlatform"
                :showOperatBtn="showOperatBtn"
                :goodCheckSwitch="goodCheckSwitch"
                @onClickCheck="onCheckGoods"
                @onChecked="onCheckboxChange"
                @onClickRefund="onClickRefund"
                @onClickReject="onClickReject"
                @onOpenGoodListModal="onOpenGoodListModal"
                @onDelete="onDelete"
              ></item-view>
            </view>
          </scroll-view>
          <!-- 底部操作 -->

          <view v-if="allList.length" class="footer">
            <view v-if="showOperatBtn" class="checked-all" @click="onCheckedAll(item)">
              <image
                class="checked-icon"
                :src="
                  checkedAll
                    ? 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:30822eb4483b4dbeafe91a879051f8a7.png'
                    : 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:de1eb5b074ae46a68d7175fb3b9d3a4d.png'
                "
              />全选({{ checkedNum }})
            </view>
            <view v-else class="scan-tip-small">
              <view>以上包裹已登记，</view>
              <view>如有需要可继续处理退款或备注</view>
            </view>
            <view v-if="showOperatBtn" class="btn-container">
              <view v-if="footerBtns.includes('toOperate')" class="toOperate-btn">因平台功能限制</br>请前往商家后台退款</view>
              <view v-if="footerBtns.includes('toOperate2')" class="toOperate-btn">因平台功能限制</br>不支持批量退款</view>
              <view class="flexCol" @click="onHidOperatBtn">
                <image
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:fde0013317c8471e923bc8476a7d64e4.png"
                  class="icon"
                />
                <text>返回</text>
              </view>
              <view class="flexCol" @click="handleClearAllData">
                <image
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:4b443edc26bd4474a0f35e682cecadaf.png"
                  class="icon"
                />
                <text>删除</text>
              </view>
              <view v-if="footerBtns.includes('remark')" class="flexCol" @click="batchRemark">
                <image
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:004c7c46f95e49049c3da02d5ebb1d0a.png"
                  class="icon"
                />
                <text>入库备注</text>
              </view>
              <view v-if="footerBtns.includes('refund')" class="btn remark-btn" @click="batchApprove">同意退款</view>
            </view>
            <view v-else class="btn-empty-container">
              <view style="display:flex;flex-direction: row;align-items: center;">
                <view class="" @click="onClickShowBtn">去处理</view>
                <image
                  src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:dd06f19cd39741a49f7b8e84cc443393.png"
                  class="toExpand-icon"
                />
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
    <search-good-modal ref="searchGoodModal" :visible="searchGoodVisible"
      :type="calcGoodModalType"
      @confirm="onsearchConfirm"
      @cancel="onsearchCancel"></search-good-modal>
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
     <multi-product-popup ref="productPop"></multi-product-popup>
     <duplicate-goods-modal :visible="duplicateModalVisible"></duplicate-goods-modal>
  </view>
</template>

<script>
import { saveOrderApi, bindQrApi, getBindQrApi, getBillRuleApi } from '@/api/orderWay/orderWay'
import customTop from './components/custom-top'
import empty from './components/empty'
import bindShop from './components/bind-shop'
import { PLATFORM_BTN_OPTIONS, PLATFORM_LOGO_OPTIONS } from './constant'
import itemView from './components/itemView'
import audioPlayer from './components/audio-player'
import verifyProductList from './components/verifyProductList.vue'
import searchOrderModal from './components/searchOrderModal.vue'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import goodListModal from './components/goodListModal.vue'
import AgreeRefund from '@/my/components/returnScan/agree-refund.vue'
import RemarkInfo from '@/my/components/returnScan/remark-info.vue'
import RejectRefund from '@/my/components/returnScan/reject-refund.vue'
import FailedList from '@/my/components/returnScan/failed-list.vue'
import duplicateGoodsModal from './components/duplicate-goods-modal.vue'
import OperatePop from './components/operate-pop.vue'
import searchGoodModal from './components/searchGoodModal.vue'
import { filterEmoji } from '@/utils/regExps'
import { getPropertiesFromApollo } from '@/api/userInfo'
import ztoTooltip from '@/components/zto-tooltip/zto-tooltip.vue'
import {AFTERSALE_LIST_MOCK, RESULT_MOCK} from './mock.js'

const EXPAND_HEIGHT = 68
const TAB_HEIGHT = 68
const CLEAR_HEIGHT = 64
const SHOW_HEIGHT = 90
const HIDE_HEIGHT = 50
const ORDER_REGEX = /^[a-zA-Z0-9]{10,20}$/
const QRURL = 'https://yundadan-im-extend.zto.com/toScan'
const TIP = '扫描运单号识别到商品后系\n统自动跳转至商品验货界面'

export default {
  onBackPress(options) {
    // options.from 可区分返回来源：'backbutton' 是物理返回键，'navigateBack' 是导航栏返回
   
      uni.showModal({
        title: '提示',
        content: '确定要返回吗？',
        success: (res) => {
          if (res.confirm) {
            // 确认返回，调用导航返回方法
            uni.navigateBack();
          }
          // 取消返回则不做操作
        }
      });
      // 返回 true 表示拦截默认返回行为
      return true;
    
  },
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
    searchOrderModal,
    PrivacyPop,
    goodListModal,
    OperatePop,
    verifyProductList,
    searchGoodModal,
    ztoTooltip,
    duplicateGoodsModal
  },
  data() {
    return {
      AFTERSALE_LIST_MOCK,
      RESULT_MOCK,
      TIP,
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
      tipVisible: false,
      searchGoodVisible: false,
      searchModalVisible: false,
      goodModalVisible: false,
      rejectModalVisible: false,
      refundModalVisible: false,
      remarkModalVisible: false,
      failedListVisible: false,
      duplicateModalVisible: false,
      showUniModal: false,
      checkedAll: false,
      isBindShop: false,
      contentHeight: 400,
      modalContent: '',
      cachedCheckedNum: 0,
      showOrderModal: true,
      showOperatBtn: false,
      pageName: '退货扫描',
      isScanning: false, // 扫码处理状态锁
      lastScanTime: 0, // 记录最后一次扫码时间
      scanInterval: 2000, // 设置1.8秒间隔
      torchOn: false,
      marginTop: 128,
      cameraContext: null,
      flash: 'off',
      rsOrderId: '',
      curPlatform: 'all',
      bottom: '128rpx',
      goods: {},
      list: [],
      allList: [],
      rejectList: [], // 拒绝列表
      refundList: [], // 同意列表
      remarkList: [], // 备注列表
      touchStartY: 0, // 触摸起始Y坐标
    
      translateY: `${HIDE_HEIGHT}vh`, // 当前Y轴位移
     
      qrUrl: '',
      scanUser: '',
      startY: '',
      successList: [],
      failedList: [],
      defaultLimit: 50,
      isFirstLoad: true,
      isGoodChecking: false, // 是否校验商品
      scanType: 'shopOwnerSkuCode',
      goodCheckSwitch: false,
      changeScan: false,
      verifyGoodData: {},
      BILL_CODE_REG: [],
      timer: null,
      playAudioTimer: null
    }
  },
  computed: {
    showCoverView() {
      if (
        this.searchGoodVisible || 
        this.searchModalVisible ||
        this.goodModalVisible ||
        this.rejectModalVisible ||
        this.refundModalVisible ||
        this.remarkModalVisible ||
        this.showOrderModal ||
        this.failedListVisible || this.changeScan
      ) {
        return false
      }
      return true
    },
    stopScan: {
      get() {
        if (
          this.searchGoodVisible || 
          this.searchModalVisible ||
          this.goodModalVisible ||
          this.rejectModalVisible ||
          this.refundModalVisible ||
          this.remarkModalVisible ||
          this.showOrderModal ||
          this.failedListVisible ||
          this.showUniModal || this.changeScan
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
    },
    calcGoodModalType() {
      if (this.scanType === 'shopOwnerSkuCode') return '商品编码' 
      if (this.scanType === 'specCode') return '货品规格编码'
      if (this.scanType === 'specBarcode') return '规格条码'
      return ''
    }
  },
  watch: {
    scanType(val) {
      uni.setStorageSync('scanType', val)
    },
    returnList(val) {
      const checkedList = val.filter(item => item.checked === true)
      this.checkedAll = checkedList.length === val.length
    },
    allList: {
      handler(val) {
        if (val.length === 0 && !this.isFirstLoad) {
          this.showOrderModal = false
        }
      },
      immediate: true,
      deep: true
    }
  },
  
  mounted() {
    // this.initCamera()
    const scanType = uni.getStorageSync('scanType') || 'shopOwnerSkuCode'
    const goodCheckSwitch = uni.getStorageSync('goodCheckSwitch') || false
    this.scanType = scanType
    this.goodCheckSwitch = goodCheckSwitch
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
    this.handleBackEvent()
  },
  onUnload() {
    // 关闭拦截（可选）
    wx.disableAlertBeforeUnload();
  },
  async onShow() {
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
        this.isFirstLoad = false
        return
      }
      const success = await this.queryBindShop()
      this.showOrderModal = !success  
      await this.getBillReg()
    }
    this.isFirstLoad = false
  },
  onHide() {
    // this.saveData()
  },
 
  methods: {
    error(err) {
      console.log('相机调用失败', err)
    },
    handelTouch() {
      this.tipVisible = true
      if (this.timer) {
        clearTimeout(this.timer)
      }
      this.timer = setTimeout(() => {
        this.tipVisible = false
      }, 2000)
      
    },
    handleBackEvent() {
      wx.enableAlertBeforeUnload({
        message: '返回后将清空已扫描列表，确认返回吗？',
        success: () => {
          console.log('开启成功');
        }
      });
    },
    onSwitchChange(e) {
      const checked = e?.detail.value
      this.goodCheckSwitch = checked
      uni.setStorageSync('goodCheckSwitch', checked)
    },
    // 校验商品时需要禁止相机的情况
    onStopScan(status) {
      this.changeScan = status
    },
    
    onCancelGoodsCheck() {
      this.isGoodChecking = false
    },
    onRefreshList(item) {
      this.isGoodChecking = false
      this.unDateItemsByRsOrderId(item)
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
    onClickShowBtn() {
      this.showOperatBtn = true
      this.showOrderModal = true
    },
    async saveOrder(code) {
      const res = await saveOrderApi({ searchType: 2, returnBillCode: code })
      return res
    },
    // 自动验货开关打开
    onAutoCHeckGoods(list = []) {
      // 找第一条未审核
      if (list.length) list = list.reverse()
      const curOrder = list.find(item => !item.verifyGoodsStatus&&(!!item.aftersaleId || !!item.orderId))
      if (!curOrder) return
      curOrder.platformLogo = curOrder.platformId ? this.PLATFORM_LOGO_OPTIONS[curOrder.platformId] : null
      if (curOrder && curOrder.aftersaleGoodsList && curOrder.aftersaleGoodsList.length) {
        this.onCheckGoods(curOrder)
      }
      if (this.playAudioTimer) clearTimeout(this.playAudioTimer)
      this.playAudioTimer = setTimeout(() => {
          this.onAudioPlay("verifyGoods")
      }, 1000)   
    },
    // 不同售后单下不同平台的相同商品异常 提示弹窗
    isShowDuplModal(list = []) {
      if (!list.length) return
      const ids = new Set(list.map(item => item.platformId));
      const isSame = ids.size === list.length;
      if (!isSame) {
        this.duplicateModalVisible = true
      }
    },
    async queryData(code) {
     const res = await this.saveOrder(code)
    // const res = this.RESULT_MOCK
      console.log('退货单号', code, '接口saveOrderApi==》', res)
      if (res && res.status) {
        const list = res.result && res.result.length > 0 ? res.result.reverse() : null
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
        if (this.goodCheckSwitch) {
           this.onAutoCHeckGoods(list)
        }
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
    async getBillReg() {
      const res = await getBillRuleApi({})
      if (res && res.result && res.result.length) {
        this.BILL_CODE_REG = res.result || [];
      }
      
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
    },
    refreshRemarkInfo(data) {
      this.remarkModalVisible = false
      this.unDateItemsByRsOrderId(data)
    },
    refreshRefundList(data) {
      this.rejectModalVisible = false
      this.removeItemsByRsOrderId(data)
    },
    refreshAgreeRefundList(data) {
      this.removeItemsByRsOrderId(data)
    },
    // 点击备注操作---打开弹窗
    onClickRemark(list) {
      this.remarkList = list
      this.remarkModalVisible = true
    },
    onHidOperatBtn() {
      this.showOperatBtn = false
      this.showOrderModal = false
      this.changePlatform({ platformId: 'all' })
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
        // eslint-disable-next-line array-callback-return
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
        const modalRes = await uni.showModal({
          title: '提示',
          content: `系统已过滤淘宝、1688、快手平台以及售后状态不支持同意退款售后单，已剔除${selectedItems.length -
            selectedItemsNew.length}单，剩余${selectedItemsNew.length}单`,
          cancelText: '取消',
          confirmText: '继续处理'
        })
        if (modalRes && modalRes[1] && modalRes[1].confirm) {
          this.onClickRefund(selectedItemsNew)
        } else {
          this.refundList = []
          this.refundModalVisible = false
        }
        this.showUniModal = false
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
      this.list.forEach((platform) => {
        // 3. 过滤当前平台的数据

        // eslint-disable-next-line array-callback-return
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
      // eslint-disable-next-line array-callback-return
      this.allList = this.allList.filter(item => {
        if (!targetIds.includes(item.rsOrderId)) {
          return item
        }
      })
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

    checkedAllPlatData(data) {
      const selectedrsOrderIds = data.rsOrderId
      const newData = this.allList.map(item => {
        return {
          ...item,

          // 3. 根据是否在选中数组中更新checked状态
          checked: selectedrsOrderIds === item.rsOrderId ? !item.checked : item.checked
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
      const selectedrsOrderIds = data.rsOrderId
      const currentPlatform = this.list.find(item => item.platformId === this.curPlatform)

      if (!currentPlatform) return
      const newData = currentPlatform.data.map(item => {
        return {
          ...item,
          checked: selectedrsOrderIds === item.rsOrderId ? !item.checked : item.checked
        }
      })

      this.$set(currentPlatform, 'data', newData)
    },

    // 获取选中数据方法
    getSelectedList() {
      // 1. 过滤出已选中的退货单
      const selectedItems = this.returnList.filter(item => item.checked) || []

      if (selectedItems.length === 0) {
        uni.showToast({
          title: '请先选择要处理的退货单',
          icon: 'none'
        })
        return []
      }

      return selectedItems
    },
    scanSuccess(res) {
      this.qrUrl = res
      this.bindQrCode()
    },

    // 添加数据到列表
    addToList(data) {
      const index = this.list.findIndex(item => item.platformId === data.platformId)
      const platformLogo = this.PLATFORM_LOGO_OPTIONS[data.platformId]
      data.platformLogo = platformLogo
      if (data.platformId) {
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
      } else {
        this.changePlatform({ platformId: 'all' })
        this.allList.unshift(data)
      }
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
    validateGood(code) {
      if (!code.trim('')) {
         uni.showToast({
          title: `内容不能为空`,
          icon: 'none'
        })
        return
      }
      const newCode = filterEmoji(code)
      if (code.length !== newCode.length) {
        uni.showToast({
          title: `未匹配到商品，请核对编码是否正确`,
          icon: 'none'
        })
        return false
      }
      return true
    },
    async onScanCode(e) {
      console.log(this.stopScan, this.isLogin, '===')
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
        console.log(code,"扫码值========")
        if (this.isGoodChecking) {
          if (!this.validateGood(code)) return
          this.ScanGoodCode(code)
        } else {
          if (!this.validateCode(code)) return
          this.queryData(code)
        }
      } catch (err) {
        console.log(err, '失败')
        uni.showToast({ title: '扫码失败', icon: 'none' })
      } finally {
        // 处理完成解锁
        this.isScanning = false
      }
    },
    ScanGoodCode(code) {
      this.$refs.verifyGoodRef && this.$refs.verifyGoodRef.setScanCode(code)
    },
    // 去验货
    onCheckGoods(item) {   
      this.isGoodChecking = true  
      this.verifyGoodData = item
      this.$nextTick(() => { 
       this.$refs && this.$refs.verifyGoodRef && this.$refs.verifyGoodRef.onSetGoodList(item.aftersaleGoodsList)
       //  this.$refs && this.$refs.verifyGoodRef && this.$refs.verifyGoodRef.onSetGoodList(this.AFTERSALE_LIST_MOCK)
      })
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
      if(this.isGoodChecking) {
        this.searchGoodVisible = false
      } else {
        this.searchModalVisible = false
      }
    },
    onPageBack(cb) {
      const that = this
      if (this.allList.length) {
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

    // 手动输入防抖
    onsearchConfirm(orderCode) {
      if ( !this.isGoodChecking && !this.validateCode(orderCode)) return
      if (this.isGoodChecking && !this.validateGood(orderCode)) return
      // 复用扫码防抖逻辑
      if (this.isScanning) return
      this.isScanning = true
      if (this.isGoodChecking) {
        this.ScanGoodCode(orderCode)
        this.searchGoodVisible = false
      } else {
        this.queryData(orderCode)
        this.searchModalVisible = false
      }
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
  top: 41vh;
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
.flexRowCenter {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
}
.goodScanType {
  font-size: 20rpx;
  color: #1F2835;
  line-height: 36rpx;
  padding: 5rpx 16rpx;
  border-radius: 125rpx;
  background-color: #ffffff;
  &.active {
    background-color: #006AFF;
    color: #ffffff;
  }
}
.mrLR24 {
  margin: 0 24rpx;
}
.bottom-action-bar {
  /* 固定定位 */
  min-height: 64rpx;

  z-index: 999;

  left: 0;
  right: 0;

  /* 布局样式 */
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0rpx 24rpx;

  /* 视觉样式 */

  /* 文字样式 */
  .scan-text {
    font-size: 24rpx;
    color: #1f2835;
  }
  .switch-view {
    transform:scale(0.55);
    margin-right: -26rpx;
    margin-top: 8rpx
  }
     
  
  .que-ic {
    width: 28rpx;
    height: 28rpx;
    margin-left: 8rpx;
  }
  .scan-tip {
    font-size: 24rpx;
    color: #ff9900;
    white-space: nowrap;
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
  padding: 20rpx 32rpx 20rpx 32rpx;
  box-sizing: border-box;
  background: white;
  z-index: 3;
  padding-bottom: constant(safe-area-inset-bottom); /* 兼容 iOS < 11.2 */
  padding-bottom: env(safe-area-inset-bottom);
  .scan-tip-small {
    color: #ff9900;
    font-size: 22rpx;
  }
  .btn-empty-container {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    color: #5c626c;
    font-size: 32rpx;
    .arrow {
      width: 30rpx;
      height: 20rpx;
      margin-left: 10rpx;
    }
    .toExpand-icon {
      width: 32rpx;
      height: 32rpx;
      margin-left: 12rpx;
    }
  }
  .btn-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    .flexCol {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin-right: 22rpx;

      .icon {
        width: 36rpx;
        height: 36rpx;
      }
      text {
        font-size: 24rpx;
        color: #1f2835;
      }
    }
  }
  .warn {
    font-size: 24rpx;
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
  }

  .refund-btn {
    background: #006aff; // 品牌蓝色
    color: #ffffff;
    border: none;
  }

  .toOperate-btn {
    width: 198rpx;
    color: #ff9900;
    font-size: 20rpx;
    text-align: center;
    margin-right: 22rpx;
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
  top: 10%;
  width: 100%;
  background-color: #f2f3f5;
  border-top-left-radius: 24rpx;
  border-top-right-radius: 24rpx;
  transition: top 200ms ease-in-out;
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
