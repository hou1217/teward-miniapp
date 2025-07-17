<template>
  <view class="record-item" :class="{ bgwhite: itemIndex % 2 === 0 }" @click="onGoDetail(item)">
    <view
      class="topView"
      :class="item.cancelStatus === 2 && item.frozenStatus !== 2 && item.predictUnfreezeDate ? 'topView-H' : ''"
    >
      <view class="topView-left">
        <view class="item">
          <view class="item-txt">
            <view class="item-txt-wrap">
              <view class="item-txt-code">{{ item.billCode ? item.billCode : '-' }}</view>
              <view class="copy" @tap.stop="copyCode(item.billCode)">
                <image
                  class="copy-info"
                  src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"
                ></image>
              </view>
            </view>
            <view v-if="item.cancelStatus === 2" class="order-tag cancel">已取消</view>
            <view v-if="item.cancelStatus !== 2 && item.logistics && item.logistics.billStatusDesc" class="order-tag">{{
              item.logistics.billStatusDesc
            }}</view>
            <view v-if="[1, 2, 3, 4].includes(item.interceptStatus)" class="order-tag intercept">
              {{ getInterceptStatusText(item.interceptStatus) }}
            </view>
          </view>
          <view class="jiesuan1">
            <view class="moneynum">{{ getSettlementText(item.settlementType) }}</view>
            <view
              v-if="
                item.cancelStatus === 2 || (item.cancelStatus !== 2 && item.logistics && item.logistics.billStatusDesc)
              "
              class="empty"
            ></view>
          </view>
          <view class="jiesuan2">
            <view class="moneynum">{{ item.settlementAmount }}</view>
            <view
              v-if="
                item.cancelStatus === 2 || (item.cancelStatus !== 2 && item.logistics && item.logistics.billStatusDesc)
              "
              class="empty"
            ></view>
          </view>
        </view>
      </view>
      <view
        v-if="[0, 1, 2].includes(item.settlementStatus)"
        class="topView-right"
        :class="item.cancelStatus === 2 && item.frozenStatus !== 2 && item.predictUnfreezeDate ? 'topView-right-H' : ''"
      >
        <view
          class="topView-right-status"
          :class="{
            hasOver: item.settlementStatus === 1,
            noOver: item.settlementStatus === 0 || item.settlementStatus === 2
          }"
        >
          <view>{{ item.settlementStatus | settlementStatusFilter }}</view>

          <view v-if="item.cancelStatus === 2" class="frozen-tag-other"
            >{{ item.frozenStatus === 2 ? '已解冻' : '未解冻' }}
            <span v-if="item.frozenStatus !== 2 && item.predictUnfreezeDate">
              | 预计{{ item.predictUnfreezeDate }}解冻</span
            ></view
          >
        </view>
        <view class="topView-right-arrow"></view>
      </view>
    </view>
  </view>
</template>
<script>
import { copyInfo } from '@/utils/util'
import { settlementStatusArray } from '../../emnu.js'

export default {
  name: 'discountItem',
  filters: {
    settlementStatusFilter(val) {
      const settlementStatus = settlementStatusArray.find(ele => ele.channel === val)
      if (settlementStatus) return settlementStatus.name
      return '-'
    }
  },
  props: {
    item: {
      type: Object,
      default() {
        return {}
      }
    },
    // tab切换 0 我邀请的 1 邀请我的
    index: {
      type: Number,
      default: 0
    },
    itemIndex: {
      type: Number,
      default: 0
    },
    range: {
      type: Array,
      default: () => []
    },
    orderType: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {}
  },
  methods: {
    goDetail(item) {
      if (item.billCode) {
        uni.navigateTo({
          url: `/pagesPackage/orderWay/index?billCode=${item.billCode}&expressNo=${item.expressNo ||
            'ZTO'}&phone=${item.sendMobile || item.recMobile}`
        })
      }
    },
    // 复制单号
    copyCode(waybill) {
      if (!waybill) return
      copyInfo(waybill).then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
    },
    onGoDetail(item) {
      this.$emit('toDetailEvent', item)
    },
    // 拦截状态
    getInterceptStatusText(status) {
      if (status === 1) return '拦截中\u3000'
      if (status === 2) return '拦截成功'
      if (status === 3) return '拦截失败'
      if (status === 4) return '拦截取消'
      return ''
    },
    // 费用类型
    getSettlementText(type) {
      if (type === 1) return '运费'
      if (type === 2) return '拦截费'
      return ''
    }
  }
}
</script>
<style lang="scss" scoped>
@import './chargeItem.scss';
</style>
