<template>
  <view class="container">
    <view class="container-top">
      <view class="step">
        <view v-for="(item, index) in taskSteps" :key="index" class="step-item">
          <view v-if="index !== 0" class="step-line"></view>
          <view class="item-active">
            <view class="item-dot" :class="item.status ? 'item-dot-active' : ''"></view>
            <view class="step-txt" :class="item.status ? 'step-txt-active' : ''">{{ item.taskName }}</view>
          </view>
        </view>
      </view>

      <view class="panel">
        <view class="afterSalesInfo">
          <view class="sales-type"
            >售后类型：{{ afterSalesDetail.orderTypeName ? afterSalesDetail.orderTypeName : '-'
            }}<text v-if="afterSalesDetail.fastClaimFlag" class="quickLabel">极速理赔</text></view
          >
          <view class="info">
            <view class="item">
              <view class="item-name">运单号:</view>
              <view class="item-txt" @tap.stop="copyCode(afterSalesDetail.billCode)">
                <view class="item-txt-code">{{ afterSalesDetail.billCode ? afterSalesDetail.billCode : '-' }}</view>
                <image
                  v-if="afterSalesDetail.billCode"
                  class="copy-info"
                  src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"
                ></image>
              </view>
            </view>
            <view class="item itemTop">
              <view class="item-name">发起时间:</view>
              <view class="item-txt">{{ afterSalesDetail.createTime ? afterSalesDetail.createTime : '-' }}</view>
            </view>
            <view class="item itemTop">
              <view class="item-name">发起人:</view>
              <view class="item-txt">{{ afterSalesDetail.linkMan ? afterSalesDetail.linkMan : '-' }}</view>
            </view>

            <view class="item itemTop">
              <view class="item-name">受理网点:</view>
              <view class="item-txt">{{ afterSalesDetail.acceptSite ? afterSalesDetail.acceptSite : '-' }}</view>
            </view>
            <view
              v-if="
                ['check_goods_weight'].includes(afterSalesDetail.orderType) &&
                  ((afterSalesDetail.goodsWightPicStatus &&
                    [1, 2, 3, 4, 5, 6, 7].includes(afterSalesDetail.goodsWightPicStatus)) ||
                    afterSalesDetail.goodsWightPicStatus === 0)
              "
              class="item itemTop"
            >
              <view class="item-name item-name-black">重量截图:</view>
              <!-- :class="[2, 3, 4, 5].includes(afterSalesDetail.goodsWightPicStatus) ? 'item-txt-gray' : ''" -->
              <view class="item-txt item-txt-blue" @tap="onWeightPicClick(afterSalesDetail)">查看</view>
            </view>
          </view>
        </view>
      </view>
      <view class="panel">
        <view class="afterSalesInfo">
          <view class="sales-type">处理过程</view>
          <view class="info">
            <block v-if="processingList && processingList.length > 0">
              <view v-for="(item, index) in processingList" :key="index" class="list">
                <view v-if="index === 0" class="now">
                  <image
                    class="now-img"
                    src="https://fscdn.zto.com/fs41/M03/5C/57/CgRRbWSJUJSARXWqAAAEspj3g6c017.png"
                    mode=""
                  />
                </view>
                <view v-else class="dot">
                  <image
                    class="dot-img"
                    src="https://fscdn.zto.com/fs41/M07/CB/55/CgRReWSJUJSAYsL6AAAEcnq5pcs665.png"
                    mode=""
                  />
                </view>
                <!-- v-if="index !== processingList.length - 1" -->
                <view class="linkLine"></view>
                <view v-if="index !== 0" class="topLine"></view>
                <view class="information" :class="index === 0 ? 'information-active' : ''">
                  <view class="txt"
                    ><view v-if="item.handleNodeName" class="flag">{{ item.handleNodeName }}</view
                    >{{ item.handlingSpeech }}</view
                  >
                  <view class="time">{{ item.processingTime }}</view>
                  <view v-if="item.pictureShowList && item.pictureShowList.length > 0" class="picture">
                    <view
                      v-for="(subitem, idex) in item.pictureShowList"
                      :key="idex"
                      class="pic-item"
                      @tap.stop="skanPic(item.pictureShowList, idex)"
                    >
                      <image class="pic-item-img" :src="subitem" mode="" />
                    </view>
                  </view>
                  <view v-if="Number(item.docCount) > 0" class="doc" @tap.stop="skanAudioOrVideo(item)">
                    <image
                      class="doc-left"
                      src="https://fscdn.zto.com/fs41/M02/CB/D4/CgRReWSJctCABBHlAAANdLHSbIM205.png"
                      mode=""
                    />
                    <view class="content">文件</view>
                    <view class="doc-right">
                      <span>{{ item.docCount }}</span>
                      <image
                        class="doc-arrow"
                        src="https://fscdn.zto.com/fs41/M02/5C/DD/CgRRbWSJdEGAOz2kAAACX-R8BCg005.png"
                        mode=""
                      />
                    </view>
                  </view>
                </view>
              </view>
            </block>
          </view>
        </view>
      </view>
    </view>
    <footer-btns
      ref="footerBtns"
      :afterSalesDetail="afterSalesDetail"
      @concelBack="concelBack"
      @replySite="replySite"
      @regainActive="regainActive"
      @goUploadClaim="goUploadClaim"
    ></footer-btns>
    <!-- 授权弹窗 -->
    <zto-wx-auth
      :authVisible="authVisible"
      :canIUseGetUserProfile="canIUseGetUserProfile"
      @onCloseAuthPopup="onCloseAuthPopup"
      @getUserProfile="getUserProfile"
      @getUserInfo="getUserInfo"
    ></zto-wx-auth>
    <privacy-pop></privacy-pop>
  </view>
</template>
<script>
import dayjs from 'dayjs'
import { mapMutations } from 'vuex'
import footerBtns from './components/footerBtns/index'
import { copyInfo, showTip } from '@/utils/util'
import { commonMixin } from '@/utils/mixins/commonMixin'
import { imageRecognitionMixin } from '@/utils/mixins/imageRecognitionMixin'
import { createWorkOrderApi, showWorkOrderDetailApi, queryGoodsWeightPicApi } from '@/utils/afterSaleApi'
import { TASKSTEPS } from '@/constants/constants'
import { afterSalesCommon } from '@/my/mixins/afterSalesCommon'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

export default {
  components: {
    PrivacyPop,
    footerBtns
  },
  mixins: [commonMixin, afterSalesCommon, imageRecognitionMixin],
  data() {
    return {
      processingList: [],
      taskSteps: TASKSTEPS,
      billCode: '',
      workCode: '',
      action: '',
      isLogin: false,
      afterSalesDetail: {},
      isLoading: false,
      timeoutId: null,

      timeId: null,
      clockTime: 0,
      isCircleQueryWeightScreenshot: false
    }
  },
  onBackPress(options) {
    if (options.from === 'backbutton') {
      // 来自导航条返回按钮或者系统返回按钮的事件
      console.log('返回按钮被点击')
      if (this.action) {
        uni.redirectTo({
          url: `/my/afterSalesList/index`
        })
        return true
      }
      // 在这里执行你的逻辑，比如提示用户是否真的要返回
      // 返回 true 表示拦截，不再继续返回操作
      // 返回 false 或不返回表示不拦截，继续执行返回操作
    }
    // 如果不是返回操作，则不拦截
    return false
  },
  onLoad(options) {
    console.log('options', options)
    this.billCode = options.billCode || ''
    this.workCode = options.workCode || ''
    this.action = options.action || ''
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (this.isLogin) {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      await this.initDictData()
      await this.handleMediaQuery()
    }
  },
  beforeDestroy() {
    clearTimeout(this.timeoutId)
    this.timeoutId = null
  },
  methods: {
    ...mapMutations(['SET_SALES_DETAIL', 'SET_PROCESSING_ITEM']),
    goUploadClaim() {
      uni.navigateTo({
        url: `/my/uploadClaimCertificate/index?workCode=${this.workCode}&billCode=${this.billCode}&from=detail`
      })
    },
    // 获取字典相关数据
    initDictData() {
      const that = this
      return new Promise((resolve, reject) => {
        showWorkOrderDetailApi({ workCode: that.workCode, billCode: that.billCode })
          .then(res => {
            if (res.status) {
              const result = res.result || {}
              const status = ['third_created', 'third_processing', 'third_finished']
              const idex = status.findIndex(item => item === result.orderStatusCode)
              let taskSteps = that.taskSteps
              taskSteps = taskSteps.map((element, index) => {
                let status
                if (index <= idex) {
                  status = 1
                } else {
                  status = 0
                }

                return { ...element, status }
              })
              that.taskSteps = JSON.parse(JSON.stringify(taskSteps))

              if (result.createTime) {
                result.createTime = dayjs(result.createTime).format('YYYY-MM-DD HH:mm:ss')
              }
              let proList = result.processingProgressInfoList || []
              proList = proList.map(item => {
                item.processingTime = dayjs(item.processingTime).format('YYYY-MM-DD HH:mm:ss')
                item.audioList = item.audioList || []
                item.videoList = item.videoList || []
                item.pictureList = item.pictureList || []
                const pictureShowList = item.pictureList.filter(el => !!el)
                const docCount = Number(item.audioList.length) + Number(item.videoList.length)

                return { ...item, pictureShowList, docCount }
              })
              this.processingList = proList
              result.orderTypeCode = result.orderType
              this.afterSalesDetail = result
              uni.hideLoading()
              resolve(true)
            } else {
              uni.hideLoading()
              if (res.statusCode === -1) {
                uni.showModal({
                  title: '提示',
                  content: '您无查看此工单的权限，可跳转到“我的售后”查看其它工单',
                  cancelText: '取消',
                  confirmText: '确认',
                  confirmColor: '#0659EE',
                  cancelColor: '#999',
                  success: res => {
                    if (res.confirm) {
                      uni.navigateTo({
                        url: `/my/afterSalesList/index`
                      })
                    }
                  }
                })
                return
              }
              showTip(res.message || '网络异常，请稍后重试', '', 2000)
            }
            resolve(true)
          })
          .catch(err => {
            uni.hideLoading()
            resolve(true)
          })
      })
    },
    async handleMediaQuery() {
      const that = this
      const proList = this.processingList
      const proListPromises = proList.map(async item => {
        const files = item.pictureList.filter(el => !!el)
        // 根据临时路径名字请求图片https
        const promises = files.map(async els => {
          const desp = await that.getPrivateFile({ file_name: els })
          return desp.result ? desp.result : ''
        })
        const resp = await Promise.all(promises)

        const pictureShowList = (resp || []).filter(el => !!el)

        return { ...item, pictureShowList }
      })

      const proListResp = await Promise.all(proListPromises)
      // console.log('------proList:', proListResp)
      this.processingList = proListResp
    },
    concelBack() {
      uni.showModal({
        title: '',
        content: `您确定要取消该运单的${this.afterSalesDetail.orderTypeName || ''}吗?`,
        confirmText: '确认',
        cancelText: '取消',
        cancelColor: '#999',
        confirmColor: '#006aff',
        success: async res => {
          if (res.confirm) {
            if (this.isLoading) return
            this.isLoading = true
            const flag = await this.getNetWork()
            if (flag) {
              this.createWorkOrder(this.afterSalesDetail)
            } else {
              this.isLoading = false
              this.showModal({})
            }
          }
        }
      })
    },
    getNetWork() {
      return new Promise((resolve, reject) => {
        uni.getNetworkType({
          success(res) {
            if (res.networkType !== 'none') {
              resolve(true)
              return
            }
            resolve(false)
          },
          fail(err) {
            resolve(false)
          }
        })
      })
    },
    createWorkOrder(row) {
      createWorkOrderApi({
        billCode: row.billCode,
        orderType: row.orderTypeCode,
        cancelStatus: 1,
        workCode: this.workCode
      })
        .then(res => {
          this.isLoading = false
          if (res.status) {
            showTip('取消成功', '', 2000)
            clearTimeout(this.timeoutId)
            this.timeoutId = setTimeout(async () => {
              await this.initDictData()
              await this.handleMediaQuery()
            }, 2000)
            return
          }
          this.showModal(res)
        })
        .catch(err => {
          this.isLoading = false
          this.showModal(err)
        })
    },
    showModal(err) {
      const msg = err.message || '网络异常，请稍后重试'
      const titleMsg = this.cancelText(this.afterSalesDetail)
      uni.showModal({
        title: `${titleMsg}工单创建失败`,
        content: msg,
        showCancel: false,
        confirmText: '我知道了',
        confirmColor: '#006aff',
        success: res => {}
      })
    },
    replySite() {
      if (!(this.afterSalesDetail.billCode && this.workCode)) return
      const detail = JSON.parse(JSON.stringify(this.afterSalesDetail))
      this.SET_SALES_DETAIL(detail)
      uni.navigateTo({
        url: `${this.$urls.REPLYSITE}?workCode=${this.workCode}&operateType=append`
      })
    },
    regainActive() {
      if (!(this.afterSalesDetail.billCode && this.workCode)) return
      const detail = JSON.parse(JSON.stringify(this.afterSalesDetail))
      this.SET_SALES_DETAIL(detail)
      uni.navigateTo({
        url: `${this.$urls.REPLYSITE}?workCode=${this.workCode}&operateType=restart`
      })
    },
    // 复制单号
    copyCode(waybill) {
      if (!waybill) return
      copyInfo(waybill).then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
    },
    skanPic(arr, index) {
      if (arr[index]) {
        const imgArr = JSON.parse(JSON.stringify(arr))
        uni.previewImage({
          current: index,
          urls: imgArr,
          loop: false
        })
      }
    },
    skanAudioOrVideo(item) {
      this.SET_PROCESSING_ITEM(JSON.parse(JSON.stringify(item)))
      uni.navigateTo({
        url: this.$urls.PREVIEWMEDIA
      })
    },
    destroyed() {
      const that = this
      clearInterval(that.timeId)
      that.timeId = null
    },
    // 查重截图预览
    onWeightPicClick(row) {
      if (
        row.goodsWightPicStatus === 2 &&
        row.goodsWightPicStatus === 3 &&
        row.goodsWightPicStatus === 4 &&
        row.goodsWightPicStatus === 5 &&
        row.goodsWightPicStatus === 6 &&
        row.goodsWightPicStatus === 7
      ) {
        showTip(row.goodsWeightPicStatusDesc, '', 2000)
        return
      }

      if (this.isCircleQueryWeightScreenshot) return
      uni.showLoading()
      this.isCircleQueryWeightScreenshot = true
      this.clockTime = 30
      this.timeQueryCircleWeightPic(row)
    },
    queryGoodsWeightPic(row) {
      return new Promise((resolve, reject) => {
        queryGoodsWeightPicApi({
          billCode: row.billCode || '',
          workCode: row.workCode || ''
        })
          .then(data => {
            resolve(data)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    // 轮询查重截图
    timeQueryCircleWeightPic(row) {
      const that = this
      clearInterval(that.timeId)
      let time = that.clockTime
      that.clockTime = --time
      that.timeId = setInterval(async () => {
        console.log('-----clockTime0:', that.clockTime)
        const temp = {
          billCode: row.billCode,
          workCode: row.workCode || row.workOderCode
        }
        console.log('-----tempRow:', temp)
        try {
          const { message, result, status } = await that.queryGoodsWeightPic(temp)
          if (status) {
            if (result) {
              const { goodsWeightPicUrl, goodsWightPicStatus, goodsWeightPicStatusDesc } = result
              if (goodsWightPicStatus === 1) {
                clearInterval(that.timeId)
                that.timeId = null
                that.clockTime = 0
                uni.hideLoading()
                that.isCircleQueryWeightScreenshot = false
                that.previewPic(goodsWeightPicUrl)
                const newItem = {
                  ...row,
                  ...result
                }
                this.$set(this, 'afterSalesDetail', newItem)
                return
              }
              if (goodsWightPicStatus === 0) {
                if (this.clockTime <= 0) {
                  that.handleErrorMsg('')
                } else {
                  that.timeQueryCircleWeightPic(row)
                }
                return
              }
              const newItem = {
                ...row,
                ...result
              }
              this.$set(this, 'afterSalesDetail', newItem)
              that.handleErrorMsg(goodsWeightPicStatusDesc)
              return
            }
            that.handleErrorMsg('')
            return
          }
          that.handleErrorMsg(message)
        } catch (error) {
          that.handleErrorMsg(error.message)
        }
      }, 1000)
    },
    handleErrorMsg(message) {
      const that = this
      clearInterval(that.timeId)
      that.timeId = null
      that.clockTime = 0
      uni.hideLoading()
      that.isCircleQueryWeightScreenshot = false
      showTip(message || '系统繁忙，请稍后重试', '', 2000)
    },
    previewPic(e) {
      uni.hideLoading()
      if (e) {
        const arr = [e]
        const imgArr = JSON.parse(JSON.stringify(arr))
        uni.previewImage({
          current: 0,
          urls: imgArr,
          loop: false
        })
      }
    }
  }
}
</script>
<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
@import './style.scss';
</style>
