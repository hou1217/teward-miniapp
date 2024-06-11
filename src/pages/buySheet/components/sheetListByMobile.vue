<template>
  <view>
    <uni-popup ref="sheetPopup" type="bottom" :mask-click="true" @touchmove.stop.prevent="clear">
      <view class="sheet-popup">
        <view class="sheet-popup-close" @tap="close"></view>
        <view class="sheet-popup-header">请选择要充值的面单号</view>
        <scroll-view
          :scroll-y="true"
          :scroll-top="scrollTop"
          class="query-result"
          @scrolltolower="searchSheetNext"
          @scroll="scroll"
        >
          <view class="sheet-popup-list">
            <view
              v-for="(item, index) in sheetList"
              :key="index"
              class="sheet-popup-item"
              :class="{ checked: sheetChecked.eleNo === item.eleNo }"
              @tap="checkSheet(item)"
              >{{ `${item.shopName || ''}-${item.desc || ''}-${item.eleNo || ''}-${item.siteName || ''}` }}
            </view>
            <view v-if="notMore" class="not-more">{{ !sheetList.length ? '暂无匹配的面单账号' : '没有更多了' }}</view>
          </view>
        </scroll-view>
      </view>
    </uni-popup>
    <!-- 提示类弹窗 -->
    <hint-dialog
      ref="hintDialog"
      :dialogSwitch="dialogSwitch"
      :title="title"
      :contentType="contentType"
      :content="content"
      :telPhoneContent="telPhoneContent"
      :imgUrl="imgUrl"
      :imgWidth="imgWidth"
      :imgHeight="imgHeight"
      :btnList="btnList"
      @toRealName="toRealName"
      @reminderSite="reminderSite"
      @contactSite="contactSite"
      @cancel="cancel"
    ></hint-dialog>
  </view>
</template>
<script>
import { mapMutations } from 'vuex'
import { PAY_TYPE } from '@/constants/constants'
import uniPopup from '@/components/uni-popup/uni-popup'
import hintDialog from './hintDialog'
import priceHint from '@/utils/mixins/priceHint.js'
import {
  getPayPrice
} from '@/api/buySheet/buySheet'

export default {
  components: {
    uniPopup,
    hintDialog
  },
  mixins: [priceHint],
  props: {
    sheetList: {
      type: Array,
      default: () => []
    },
    sheetChecked: {
      type: Object,
      default: () => {}
    },
    pageIndex: {
      type: Number,
      default: 1
    },
    pageSize: {
      type: Number,
      default: 50
    },
    pageTotal: {
      type: Number,
      default: 0
    },
    notMore: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      oldScrollTop: 0,
      scrollTop: 0 // 滚动条位置
    }
  },
  methods: {
    ...mapMutations(['SET_SHEET_CHECKED_BY_MOBILE', 'SET_PAY_PRICE_MOBILE']),
    checkSheet(item) {
      // 触发获取报价
      this.getPrice(item)
    },
    // 获取报价
    async getPrice(sheet) {
      const params = {
        electronicAccount: sheet.eleNo,
        siteCode: sheet.siteCode
      }
      const res = await getPayPrice(params)
      if (res.status) {
        if (
          res &&
          res.result &&
          ((res.result.settlementMode === PAY_TYPE.OFFLINEMONTHLY &&
            (res.result.unitPrice || res.result.unitPrice === 0)) ||
            (res.result.settlementMode === PAY_TYPE.SPOT && res.result.unitPrice))
        ) {
          // 储存面单数据
          this.SET_SHEET_CHECKED_BY_MOBILE(sheet)
          // 储存报价数据
          this.SET_PAY_PRICE_MOBILE(res.result)
          this.$emit('updateContractSubject')
          // 通知页面清空应付金额和数量
          this.$emit('clearNumAndPrice')
          this.close()
        }
      } else if (res.statusCode === 116) {
        // 手机号认证有效期已过3分钟
        this.close()
        this.$emit('checkPhone')
      } else {
        // 处理面单其他错误code弹窗（方法在mixins:priceHint）
        this.openDialog(res.statusCode, sheet)
      }
    },
    // 打开弹框
    open() {
      this.$refs.sheetPopup.open()
    },
    // 关闭弹框
    close() {
      this.$refs.sheetPopup.close()
    },
    // 模糊查询合作网点 - 触底加载
    searchSheetNext() {
      this.$emit('searchSheetNext')
    },
    scroll(e) {
      this.oldScrollTop = e.detail.scrollTop
    },
    goTop() {
      // 解决view层不同步的问题
      this.scrollTop = this.oldScrollTop
      this.$nextTick(function() {
        this.scrollTop = 0
      })
    },
    clear(e) {
      // TODO nvue 取消冒泡
      e.stopPropagation()
    }
  }
}
</script>
<style scoped lang="scss">
.sheet-popup {
  position: relative;
  background: #fff;
  border-top-left-radius: 24rpx;
  border-top-right-radius: 24rpx;
  .sheet-popup-close {
    width: 28rpx;
    height: 28rpx;
    background: url('https://fscdn.zto.com/fs41/M08/8F/B4/CgRReWQSfXiASxhRAAACRPMyPPk730.png') no-repeat;
    background-size: 100%;
    position: absolute;
    right: 30rpx;
    top: 30rpx;
  }
  .sheet-popup-header {
    line-height: 90rpx;
    font-size: 32rpx;
    font-weight: 500;
    color: #333;
    text-align: center;
    border-bottom: 1px solid #eee;
  }
  .query-result {
    width: 100%;
    height: 510rpx;
    overflow: hidden;
  }
  .sheet-popup-list {
    .sheet-popup-item {
      padding: 35rpx 28rpx;
      font-size: 28rpx;
      line-height: 42rpx;
      color: #333;
      border-bottom: 1px solid #eee;
      &.checked {
        color: #0659ee;
        background: url('https://fscdn.zto.com/fs41/M0B/17/9E/CgRRbWQO7zeAcb3nAAAHI10q32Y347.png') no-repeat right 40rpx
          center;
        background-size: 32rpx;
      }
      &:last-child {
        border: 0;
        margin-bottom: calc(env(safe-area-inset-bottom));
      }
    }
    .not-more {
      padding: 20rpx 0;
      text-align: center;
      font-size: 24rpx;
      line-height: 40rpx;
      color: #999;
    }
  }
}
</style>
