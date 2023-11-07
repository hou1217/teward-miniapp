<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-11-07 10:09:06
-->
<template>
  <block>
    <view v-if="Number(sheetList.length)" class="result-list">
      <block v-for="(item, index) in sheetList" :key="index">
        <sheet-item ref="sheetItem" :item="item" @checkSheetOther="checkSheetOther"></sheet-item>
      </block>
      <view v-if="dataType === 'query' && notMore" class="not-more">
        <view>没找到你的面单？</view>
        <view> 请检查店铺名称/电子面单账号/手机号是否正确，若仍无法查询请联系合作网点咨询具体信息</view>
      </view>
      <view v-if="dataType === 'user' && notMore" class="not-more">
        <view>-暂无更多-</view>
      </view>
    </view>
    <!-- 搜索未匹配 -->
    <view v-if="firstLoad === false && dataType === 'query' && Number(sheetList.length) === 0" class="result-list">
      <zto-list-empty
        :bgColor="'#fff'"
        :titleColor="'#1F2835'"
        emptyText="未找到匹配结果"
        detailEmptyText="请检查店铺名称/电子面单账号/手机号是否正确，若仍无法查询请联系合作网点咨询具体信息"
      ></zto-list-empty>
    </view>
    <!-- 没有绑定面单、没有充值过新手指引 -->
    <view v-if="firstLoad === false && dataType === 'user' && Number(sheetList.length) === 0" class="result-list">
      <guide-con ref="guideCon"></guide-con>
    </view>
  </block>
</template>

<script>
import guideCon from './guideCon'
import sheetItem from './sheetItem'

export default {
  name: 'sheetList',
  components: { guideCon, sheetItem },
  props: {
    sheetList: {
      type: Array,
      default: () => []
    },
    firstLoad: {
      type: Boolean,
      default: true
    },
    dataType: {
      type: String,
      default: ''
    },
    notMore: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {}
  },
  onLoad() {},
  onShow() {},
  methods: {
    checkSheetOther(item) {
      this.$emit('checkSheetOther', item)
    }
  }
}
</script>
<style lang="scss" scoped>
.result-list {
  background: #fff;
  margin-bottom: calc(env(safe-area-inset-bottom));
  .not-more {
    width: 616rpx;
    margin: 0 auto;
    padding: 32rpx 0 0;
    text-align: center;
    line-height: 36rpx;
    color: #999;
    font-family: PingFang SC;
    font-size: 24rpx;
    color: #999da3;
  }
}
</style>
