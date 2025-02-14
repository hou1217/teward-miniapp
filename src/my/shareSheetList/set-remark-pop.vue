<template>
  <send-popup
    ref="setRemark"
    class="set-remark-pop"
    title="添加备注"
    :showClose="true"
    :isMh="true"
    :zIndex="1120"
    :bottom="keyboardHeight"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <textarea v-model="remark" class="text-area-class" maxlength="15" placeholder="请输入备注信息"> </textarea>
        <view class="number">{{ remark.length }}/15</view>
      </view>
      <view class="footer">
        <view class="pop-footer-default-btn" @tap.stop.prevent="close">取消</view>
        <view class="pop-footer-primary-btn" @tap.stop.prevent="save">保存</view>
      </view>
    </template>
  </send-popup>
</template>
<script>
import { modifyShareRelationApi } from '@/api/shareSheet/index'

export default {
  props: {
    model: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      remark: '',
      keyboardHeight: 0
    }
  },
  computed: {},
  mounted() {
    this.open()
    this.initKeyboardHeight()
  },
  methods: {
    initKeyboardHeight() {
      uni.onKeyboardHeightChange(res => {
        this.keyboardHeight = res.height / 2 // 更新键盘高度
        console.log('res.height===>', res.height)
      })
    },
    save() {
      uni.showLoading({
        mask: true
      })
      const params = {
        electronicAccount: this.model.electricCode,
        shareAccount: this.model.shareUserName,
        shareAmount: 0,
        shareType: this.model.shareFrom,
        remark: this.remark,
        // 电子面单带出的信息, 页面上不显示
        vendorCode: this.model.vendorCode,
        expressNo: this.model.expressNo,
        expressName: this.model.expressName,
        shopId: this.model.shopId,
        siteCode: this.model.siteCode,
        siteName: this.model.siteName,
        eorderType: this.model.eleSheetType,
        originalShareType: this.model.shareFrom
      }
      console.log('params ====>', params)
      modifyShareRelationApi(params).then(res => {
        uni.hideLoading({ noConflict: true })
        if (res.status) {
          uni.showToast({
            title: '更新成功',
            icon: 'none'
          })
          this.$emit('success')
          this.$emit('close')
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    },
    open() {
      this.$nextTick(() => {
        this.remark = this.model.useRemark || ''
        this.$refs.setRemark.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    }
  }
}
</script>

<style scoped lang="scss">
.footer {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  padding: 20rpx 0;
  .pop-footer-default-btn {
    border-radius: 44rpx;
    width: 327rpx;
    border: 2rpx solid #e0e1e3;
    font-size: 32rpx;
    font-weight: 600;
    color: #1f2835;
    text-align: center;
    padding: 20rpx 0;
  }
  .pop-footer-primary-btn {
    border-radius: 44rpx;
    width: 327rpx;
    font-size: 32rpx;
    font-weight: 600;
    color: #ffffff;
    padding: 20rpx 0;
    background-color: #006aff;
    text-align: center;
  }
}
.content {
  padding: 28rpx 28rpx 93rpx 28rpx;
  border-bottom: 1rpx solid #ebeced;
  position: relative;
  .number {
    position: absolute;
    right: 50rpx;
    bottom: 110rpx;
    font-size: 28rpx;
    color: #999da3;
  }
  .text-area-class {
    border-radius: 16rpx;
    border: 1rpx solid #e0e1e3;
    width: calc(100% - 56rpx);
    font-size: 28rpx;
    padding: 32rpx 28rpx;
    height: 190rpx;
  }
}
</style>
