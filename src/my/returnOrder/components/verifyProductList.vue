<!-- eslint-disable array-callback-return -->
<!-- eslint-disable vue/require-default-prop -->
<template>
  <view class="verify-goods">
    <view class="flexRowBetween mrHor28 billInfo">
      <view
        ><text>运单号:{{ value.returnBillCode }}</text>
        <image :src="value.platformLogo" class="platformLogo" />
      </view>
      <view v-if="value.aftersaleId" class="order-view">售后编号:{{ value.aftersaleId }}</view>
      <view v-else class="order-view">订单编号:{{ value.orderId }}</view>
    </view>
    <scroll-view
      ref="scrollView"
      :style="{ height: expend ? '90vh' : '40vh' }"
      scroll-y
      :scroll-into-view="innerTarget"
      :scroll-with-animation="true"
    >
      <view style="padding-bottom: 300rpx">
        <view v-for="(item, index) in goodList" :key="index" class="after-sale-card">
          <!-- 头部信息 -->

          <!-- 商品信息区 -->
          <view :id="'item_' + index" :ref="`item_${index}`" class="product-info">
            <!-- 商品图片 -->
            <view class="picture-container" @click="previewImage(index)">
              <image :src="item.picPath || defaultImg" class="product-thumb" mode="aspectFill" />
            </view>

            <!-- 文字信息 -->
            <view class="text-info" :class="item.countClass">
              <view class="product-name">{{ item.title | goodName }}</view>
              <view class="meta-info">
                <view class="flexRow">
                  <view v-if="item.skuPropertiesName" class="spec">{{ item.skuPropertiesName || '' }} </view
                  ><text class="spec">x{{ item.num }}</text>
                </view>

                <view class="flexRowBetween flex-end">
                  <view class="flexCol">
                    <view v-if="item.shopOwnerSkuCode" class="after-sale-no"
                      >商品编码：{{ item.shopOwnerSkuCode || '' }}</view
                    >
                    <view v-if="item.specCode" class="after-sale-no">货品规格编码：{{ item.specCode || '' }}</view>
                    <view v-if="item.specBarcode" class="after-sale-no">规格条码：{{ item.specBarcode || '' }}</view>
                  </view>
                </view>
              </view>
            </view>
          </view>

          <!-- 底部操作栏 -->
          <view class="action-bar">
            <view class="flexRowBetween">
              <text class="input-txt">收货商品数量</text
              ><number-counter
                :max="value.returnGoodsLimit || 1000"
                :inputClass="item.countClass"
                :value="item.returnGoodsNum"
                @change="val => onGoodNumChange(val, index)"
              ></number-counter>
            </view>
            <view class="flexRowBetween">
              <text class="input-txt">次品数量</text
              ><number-counter
                :max="value.defectiveGoodsLimit || 100"
                :value="item.defectiveGoodsNum"
                @change="val => onDefNumChange(val, index)"
              ></number-counter>
            </view>
          </view>
          <view v-if="item.defectiveGoodsNum > item.returnGoodsNum" class="defec-errTip"
            >次品数量超出收货商品总数量，请检查</view
          >
        </view>
      </view>
    </scroll-view>
    <view class="footer">
      <view class="btn remark-btn wt200 mr32" @click="onCancel">取消</view>
      <view class="btn refund-btn" @click="onfinish">验货完成</view>
    </view>
    <multi-product-popup
      ref="productPop"
      :scanCode="scanCode"
      :scanTypeDesc="scanTypeDesc"
      :list="isMulitProdct"
      @openModal="openModal"
      @onConfirm="onMultConfirm"
      @closeModal="closeModal"
    ></multi-product-popup>
    <zto-toast ref="toast"></zto-toast>
    <preview-media v-model="isShowCustom" :sources="imgList" :current="curIdx" @input="handlePrev" />
  </view>
</template>
<script>
import numberCounter from './numberCounter.vue'
import multiProductPopup from './multiProductPopup.vue'
import { completeVerifyGoodsApi } from '@/api/orderWay/orderWay'
import ztoToast from '@/components/zto-toast/zto-toast'
import { PreviewMedia } from '@/components/preview-media/preview-media'

export default {
  components: {
    numberCounter,
    multiProductPopup,
    ztoToast,
    PreviewMedia
  },
  filters: {
    goodName(val) {
      if (val && val.length) {
        return val && val.length > 17 ? `${val.slice(0, 17)}...` : val
      }
      return ''
    }
  },
  props: {
    expend: {
      type: Boolean,
      default: false
    },
    scanType: {
      type: String,
      default: 'shopOwnerSkuCode'
    },
    scanTypeDesc: {
      type: String,
      default: ''
    },
    value: {
      type: Object,
      default: () => {}
    },
    BILL_CODE_REG: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      isShowCustom: false,
      scanCode: '',
      defaultImg:
        'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:65e94107535c45568a9a573b6cea1a62.png',
      isMulitProdct: [],
      RETURN_NUM: 'returnGoodsNum',
      DEF_NUM: 'defectiveGoodsNum',
      goodList: [],
      innerTarget: null,
      curIdx: 0
    }
  },
  computed: {
    imgList() {
      return (
        this.goodList.map(item => {
          return { url: item.picPath, type: 'image' }
        }) || []
      )
    },
    isAllEmpty() {
      const that = this
      const validNull = that.goodList.length
        ? that.goodList.every(item => {
            return !item[that.RETURN_NUM]
          })
        : false
      return validNull
    }
  },
  watch: {
    isShowCustom(val) {
      this.emitStopScan(val)
    }
  },

  mounted() {},
  methods: {
    // 预览示例图片
    previewImage(index) {
      if (!this.imgList.length || !this.imgList[index]) return
      this.isShowCustom = true
      this.curIdx = index
      // this.$emit('onPreview', this.imgList, index)
    },
    handlePrev(open) {
      this.isShowCustom = open
    },
    openModal() {
      this.$emit('multiPopChange', true)
    },
    closeModal() {
      this.$emit('multiPopChange', false)
    },
    scrollTo(id) {
      this.innerTarget = ''
      this.$nextTick(() => {
        this.innerTarget = `item_${id}`
      })
    },
    onMultConfirm(selected) {
      const targetIndex = this.goodList.findIndex(item => item.verifyGoodsId === selected.verifyGoodsId)
      const returnGoodsNum =
        this.goodList[targetIndex] && this.goodList[targetIndex].returnGoodsNum
          ? this.goodList[targetIndex].returnGoodsNum
          : 0
      this.$set(this.goodList[targetIndex], 'returnGoodsNum', returnGoodsNum + 1)
      this.scrollTo(targetIndex)
    },
    validBillCode(code) {
      if (!code || !this.BILL_CODE_REG.length) return false
      const codeStr = code.toString()
      const matchedRule = this.BILL_CODE_REG.find(item => {
        if (item.ruleType === 2) {
          const reg = new RegExp(item.billRule)
          return reg.test(codeStr)
        }
        return codeStr.startsWith(item.billRule)
      })

      return !!matchedRule
    },
    setScanCode(code) {
      console.log('查询商品码', code)
      if (!code) return
      this.scanCode = code

      this.isMulitProdct = this.goodList.filter(item => item[this.scanType] === code)
      if (this.isMulitProdct.length === 0) {
        if (this.validBillCode(code)) {
          uni.showToast({
            title: '当前正在核验商品，请扫描商品编码，而非运单号',
            icon: 'none'
          })
        } else {
          uni.showToast({
            title: '未匹配到商品，请核对编码是否正确',
            icon: 'none'
          })
        }
        this.$emit('onAudioPlay', 'noGoods')
      } else if (this.isMulitProdct.length > 1) {
        this.$nextTick(() => {
          this.$refs.productPop.open()
        })
      } else {
        const targetIndex = this.goodList.findIndex(item => item[this.scanType] === code)
        this.scrollTo(targetIndex)
        const returnGoodsNum =
          this.goodList[targetIndex] && this.goodList[targetIndex].returnGoodsNum
            ? this.goodList[targetIndex].returnGoodsNum
            : 0
        this.$set(this.goodList[targetIndex], 'returnGoodsNum', returnGoodsNum + 1)
      }
    },

    onSetGoodList(list = []) {
      if (!list.length) {
        uni.showToast({
          title: '商品为空',
          icon: 'none'
        })
        return
      }
      this.goodList = JSON.parse(JSON.stringify(list))

      this.goodList.forEach((item, index) => {
        const countClass = this.onCalcSty(item.num, item.returnGoodsNum)
        this.$set(this.goodList[index], 'countClass', countClass)
      })
    },
    onCancel() {
      const self = this
      this.emitStopScan(true)
      uni.showModal({
        content: '商品正在验货中，取消将会自动结束当前验货，是否继续?',
        cancelText: '取消',
        confirmText: '确定',
        confirmColor: '#006AFF',
        success: res => {
          if (res.confirm) {
            self.$emit('cancel')
          }
          this.emitStopScan(false)
        }
      })
    },
    onGoodNumChange(num, index) {
      let returnGoodsNum = 0
      if (!this.goodList[index].returnGoodsNum || !this.goodList[index]) {
        this.$set(this.goodList[index], this.RETURN_NUM, 0)
        returnGoodsNum = 0
      }

      returnGoodsNum = num

      const countClass = this.onCalcSty(this.goodList[index].num, returnGoodsNum)
      this.$set(this.goodList[index], 'returnGoodsNum', returnGoodsNum)
      this.$set(this.goodList[index], 'countClass', countClass)
    },
    onDefNumChange(num, index) {
      if (!this.goodList[index].defectiveGoodsNum) {
        this.goodList[index].defectiveGoodsNum = 0
      }
      this.$set(this.goodList[index], this.DEF_NUM, num)
    },
    emitStopScan(status) {
      this.$emit('stopScan', status)
    },

    onCalcSty(num, returnGoodsNum) {
      if (num == returnGoodsNum && !!num) {
        return 'success'
      }
      if (num < returnGoodsNum || (!num && returnGoodsNum > 0)) {
        return 'error'
      }
      return ''
    },
    // 全部为0
    setCountNumErr() {
      this.goodList = this.goodList.map(item => {
        item.countClass = 'error'
        return item
      })
    },
    async onfinish() {
      if (this.isAllEmpty) {
        uni.showModal({
          title: '提示',
          content: '收货商品数量必须大于0',
          showCancel: false,
          confirmText: '我知道了'
        })
        return
      }
      this.emitStopScan(true)
      try {
        const that = this
        const verifyGoodsList = []
        let returnGoodsNumTotal = 0
        let defectiveGoodsNumTotal = 0
        this.goodList.forEach(item => {
          if (item.returnGoodsNum > 0) {
            verifyGoodsList.push({
              verifyGoodsId: item.verifyGoodsId,
              returnGoodsNum: item.returnGoodsNum || 0,
              defectiveGoodsNum: item.defectiveGoodsNum || 0
            })
          }
          returnGoodsNumTotal += item.returnGoodsNum
          defectiveGoodsNumTotal += item.defectiveGoodsNum
        })
        const params = {
          rsOrderId: this.value.rsOrderId,
          verifyGoodsList
        }
        console.log(params, '参数====')
        const res = await completeVerifyGoodsApi(params)
        if (res && res.status) {
          uni.showToast({
            title: '验收成功',
            icon: 'success'
          })
          const newVal = {
            ...this.value,
            aftersaleGoodsList: this.goodList,
            verifyGoodsStatus: 1,
            returnGoodsNum: returnGoodsNumTotal,
            defectiveGoodsNum: defectiveGoodsNumTotal
          }
          that.$emit('success', [newVal])
        } else {
          that.$refs.toast.show(res.message)
        }
      } finally {
        this.emitStopScan(false)
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.verify-goods {
  .mrHor28 {
    margin-inline: 28rpx;
  }
  .billInfo {
    color: #1f2835;
    font-size: 24rpx;
    margin-bottom: 16rpx;
    white-space: nowrap;
  }
  .platformLogo {
    width: 34rpx;
    height: 34rpx;
    border-radius: 17rpx;
    margin-left: 4rpx;
    position: absolute;
    transform: translate(0, 0rpx);
  }
  .order-view {
    white-space: nowrap;
    /* 2. 超出容器部分隐藏 */
    overflow: hidden;
    /* 3. 超出部分用...代替 */
    text-overflow: ellipsis;
    margin-left: 40rpx;
  }
  .flexRowBetween {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  .flex-end {
    align-items: flex-end;
  }
  .flexCol {
    display: flex;
    flex-direction: column;
  }
  .flexRow {
    display: flex;
    flex-direction: row;
  }
  .after-sale-card {
    background: #ffffff;
    border-radius: 24rpx;
    padding: 16rpx 24rpx;
    margin: 0 20rpx 16rpx 20rpx;

    .product-info {
      display: flex;
      margin-bottom: 16rpx;
      align-items: center;

      .picture-container {
        width: 126rpx;
        height: 126rpx;
        position: relative;
        display: flex;
        justify-content: center;
        margin-right: 16rpx;
      }

      .product-thumb {
        width: 126rpx;
        height: 126rpx;
        border-radius: 20rpx;
      }

      .text-info {
        flex: 1;
        box-sizing: border-box;
        background-color: #f2f3f5;
        padding: 20rpx;
        border-radius: 20rpx;
        position: relative;
        border: 1px solid #e0e1e3;
        &.error {
          border: 1px solid #f16a70;
        }
        &.success {
          border: 1px solid #73d45f;
        }
        .product-name {
          font-size: 28rpx;
          font-weight: bold;
          color: #1f2835;
          line-height: 1.4;
          display: -webkit-box;
        }

        .meta-info {
          margin-top: 10rpx;
          display: flex;
          flex-direction: column;
          .spec {
            color: #1f2835;
            font-size: 24rpx;
            margin-bottom: 6rpx;
          }
          .expend-txt {
            color: #999da3;
            font-size: 24rpx;
          }
          .arrow-ic {
            width: 20rpx;
            height: 10rpx;
            margin-left: 10rpx;
            &.up {
              transform: rotate(180deg);
            }
          }
          .after-sale-no {
            margin-block: 6rpx;
            color: #999da3;
            font-size: 24rpx;
            margin-right: 16rpx;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            width: 420rpx;
          }
        }
      }
    }

    .action-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .input-txt {
        color: #1f2835;
        font-size: 24rpx;
        margin-right: 12rpx;
      }
    }
    .defec-errTip {
      font-size: 24rpx;
      color: red;
      text-align: right;
      margin-top: 14rpx;
    }
  }
  .footer {
    justify-content: flex-end;
    .wt200 {
      width: 200rpx;
    }
    .mr32 {
      margin-right: 32rpx;
    }
  }
  .gray {
    background-color: red;
  }
}
</style>
