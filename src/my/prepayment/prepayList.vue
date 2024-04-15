<template>
  <view class="prewrap">
    <view class="preList">
      <view class="preone">
        <view class="pretitle">客户姓名（网点名）</view>
        <view class="premount">
          <text>￥789</text>
        </view>
        <view class="preStatus">
          <view class="status"
            ><text>扫描状态</text>启用<zto-tooltip v-if="!item.bindEleNo" :visible.sync="item.showTips">
              <image
                class="account-count-img"
                src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
                mode="aspectFit"
                @tap.stop="changeTips"
              ></image>
              <view slot="content" class="contentty">Hi好和快快快</view>
            </zto-tooltip></view
          >
          <view class="wran"><text>警戒金额</text>100</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
const app = getApp()
export default {
  mixins: [],
  data() {
    return {}
  },
  onLoad(query) {},
  onShow() {},

  methods: {}
}
</script>
<style lang="scss"></style>
