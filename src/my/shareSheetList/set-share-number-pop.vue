<template>
  <send-popup
    ref="setShareNumber"
    class="set-share-number-pop"
    title="共享额度管理"
    :showClose="true"
    :isMh="true"
    :zIndex="1120"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <view class="form">
          <view class="column">
            <view class="column-left">共享方式</view>
            <view class="column-right">
              <view class="select-btn" :class="shareType === 2 ? 'active' : ''" @tap.stop.prevent="choose(2)"
                >无限额</view
              >
              <view class="select-btn" :class="shareType === 1 ? 'active' : ''" @tap.stop.prevent="choose(1)"
                >限定使用额度</view
              >
            </view>
          </view>
          <view v-if="shareType === 1" class="column">
            <view class="column-left">额度数量</view>
            <view class="column-right">
              <input v-model="number" class="number" type="number" placeholder="请输入追加额度数量" />
            </view>
          </view>
        </view>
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
      number: '',
      shareType: 2
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    choose(index) {
      this.shareType = index
    },
    save() {
      if (this.shareType === 1 && (this.number === '' || this.number === 0)) {
        uni.showToast({
          title: '请输入额度数量',
          mask: true,
          icon: 'none'
        })
        return
      }
      uni.showLoading({
        mask: true
      })
      const params = {
        electronicAccount: this.model.electricCode,
        shareAccount: this.model.shareUserName,
        shareAmount: this.shareType === 1 ? this.number : null,
        shareType: this.shareType,
        remark: this.model.remark,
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
            mask: true,
            icon: 'none'
          })
        }
      })
      // this.$emit('success')
      // this.$emit('close')
    },
    open() {
      this.$nextTick(() => {
        // console.log('this.model', this.model)
        // this.shareType = this.model.shareFrom
        this.$refs.setShareNumber.open()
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
  .form {
    .column {
      display: flex;
      align-items: center;
      padding: 20rpx 0;
      .column-left {
        font-size: 28rpx;
        color: #5c626c;
        width: 170rpx;
      }
      .column-right {
        display: flex;
        align-items: center;
        flex: 1;
        .number {
          font-size: 28rpx;
        }
        .select-btn {
          font-size: 28rpx;
          color: #1f2835;
          border-radius: 351rpx;
          padding: 8rpx 32rpx;
          background: #f2f3f5;
          margin-right: 24rpx;
          &.active {
            background: #e6f0ff;
            color: #006aff;
          }
        }
      }
    }
  }
}
</style>
