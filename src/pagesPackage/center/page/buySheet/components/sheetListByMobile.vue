<template>
  <view>
    <uni-popup ref="sheetPopup" type="bottom" :mask-click="true">
      <view class="sheet-popup">
        <view class="sheet-popup-close" @tap="close"></view>
        <view class="sheet-popup-header">请选择要充值的面单号</view>
        <view class="sheet-popup-list">
          <view
            v-for="(item, index) in sheetList"
            :key="index"
            class="sheet-popup-item"
            :class="{ checked: sheetChecked.eleNo === item.eleNo }"
            @tap="checkSheet(item)"
            >{{ item.eleNo }}
          </view>
        </view>
      </view>
    </uni-popup>
    <hint-dialog
      ref="hintDialog"
      :dialogSwitch="dialogSwitch"
      :title="title"
      :content="content"
      :imgUrl="imgUrl"
      :imgWidth="imgWidth"
      :imgHeight="imgHeight"
      :btnList="btnList"
      @toRealName="toRealName"
      @reminderSite="reminderSite"
      @cancel="cancel"
    ></hint-dialog>
  </view>
</template>
<script>
import { mapMutations } from 'vuex'
import uniPopup from '@/components/uni-popup/uni-popup'
import hintDialog from './hintDialog'
import priceHint from '../mixins/priceHint.js'
import { getPayPrice } from '../../../../../utils/service'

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
    }
  },
  data() {
    return {}
  },
  methods: {
    ...mapMutations(['SET_SHEET_CHECKED_BY_MOBILE']),
    checkSheet(item) {
      // 储存面单数据
      this.SET_SHEET_CHECKED_BY_MOBILE(item)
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
        if (res && res.result && res.result.unitPrice) {
          this.SET_PAY_PRICE(res.result)
          this.close()
          console.log(res.result, '报价')
        }
      } else {
        // 处理错误code弹窗（方法在mixins:priceHint）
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
    color: #333;
    text-align: center;
    border-bottom: 1px solid #eee;
  }
  .sheet-popup-list {
    height: 600rpx;
    overflow: auto;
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
  }
}
</style>
