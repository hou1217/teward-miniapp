<template>
  <view class="discount-activity">
    <view class="page-content">
      <image
        mode="widthFix"
        :show-menu-by-longpress="true"
        :src="bannerUrl || DEFAULT_BANNER"
        class="activity-rule-img"
        @load="onImageLoaded"
      />
      <image
        mode="widthFix"
        src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/665c06abc7044d3d89b43107541c80c4.png"
        class="activity-rule-img"
      />
      <image
        mode="widthFix"
        src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/48cdfdeeee7d4a08a6c9bd17ddcd83c5.png"
        class="activity-info-img"
      />
      <view v-if="showJoinGroupBtn" class="btn-wrap">
        <image
          class="bg"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:1bef82ee1edb43c994bd4fed232146ed.png"
        />
        <cell
          :contactTextBlod="false"
          contactText="点击"
          url="https://work.weixin.qq.com/gm/06af0aa55871d2482c2d25da7b56f57d"
        />
      </view>
    </view>
    <view class="page-footer">
      <view v-if="inDiscountBillActivity" class="not-join" plain @click="onNotJoin">
        <img src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/out-join.png" class="no-login-icon" />
        暂不参与</view
      >
      <view v-if="!inDiscountBillActivity && hasPermission" class="lookPrice" plain @click="onViewPrice">查看报价</view>
      <view
        v-if="!inDiscountBillActivity"
        class="applybtn"
        :class="hasPermission ? '' : 'only-btn'"
        type="primary"
        @click="onApplication"
        >立即参与</view
      >

      <view v-if="inDiscountBillActivity" class="lookBill small" plain @click="onViewOrder">
        <img src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/look-price.png" class="bill-ic" />
        <view>查看账单</view>
      </view>
      <view v-if="inDiscountBillActivity" class="lookPrice has-join small" type="primary" @click="onViewPrice"
        >查看报价</view
      >
      <view v-if="inDiscountBillActivity" class="goOrder small" type="primary" @click="onGoOrder">去下单</view>
    </view>
    <view v-if="visible" class="custom-toast" :class="type">
      <image v-if="icon" :src="icon" class="toast-icon" />
      <text class="toast-text">{{ message }}</text>
    </view>
    <!-- 去下单弹窗 -->

    <zto-dialog
      ref="dialogOrderGuide"
      :maskClick="true"
      :need-top="false"
      :isShowTitle="false"
      @confirm="confirmOrderGuide"
    >
      <view slot="other" class="info">
        <order-guide></order-guide>
      </view>
    </zto-dialog>
  </view>
</template>

<script>
// 逻辑代码
import { mapGetters, mapActions } from 'vuex'
import dayjs from 'dayjs'
import { dto } from '@/utils/userDto.js'
import orderGuide from '../freightRecharge/component/orderGuide.vue'
import {
  getHeadquarterPermissionApi,
  applyDiscountBillActivityApi,
  cancelDiscountBillActivityApi
} from '@/api/discountApi'
import { getPropertiesFromApollo } from '@/api/userInfo'

const DEFAULT_BANNER =
  'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:21f9a9eaf43f4f5f9858b37f32a9379f.png'
export default {
  components: { orderGuide },
  data() {
    return {
      currentScene: null,
      visible: false,
      message: '',
      type: 'info', // 支持 success/error/warning/info
      icon: '',
      hasPermission: false,
      options: {},
      DEFAULT_BANNER,
      isShowOrderGuide: false,
      btnList: [{ text: '我知道了', event: 'confirm' }],
      bannerUrl: DEFAULT_BANNER,
      showJoinGroupBtn: false
      // inDiscountBillActivity: false
    }
  },
  computed: {
    ...mapGetters(['inDiscountBillActivity'])
  },
  onLoad(options) {
    this.options = options
    this.currentScene = getApp().globalData.scene
    let openid = ''
    console.log('options===>', options)
    console.log('options===>', options.channel)
    getApp().globalData.zcatTrack('统计活动页面渠道', options.channel || '')
    this.$nextTick(() => {
      this.handleSceneLogic()
    })
    this.getPropertiesBanner()
    this.$handleUserLogin(true).then(res => {
      if (res) {
        if (dto && dto.userDto && dto.userDto.openid) {
          openid = dto.userDto.openid
        }
        const mobile = getApp().globalData.store.getters.mobile
        const curDate = dayjs().format('YYYY-MM-DD')
        console.log('统计活动页面详情', mobile, options.channel)
        getApp().globalData.zcatTrack('统计活动页面详情', mobile, options.channel)
        getApp().globalData.zcatTrack(openid, mobile, curDate)

        this.initDiscountBillActivityInfo()
        this.getPermission()
      }
    })
  },
  methods: {
    ...mapActions(['initDiscountBillActivityInfo']),
    onImageLoaded() {
      this.showJoinGroupBtn = true
    },
    getPermission() {
      getHeadquarterPermissionApi({
        viewChannel: this.options.channel === 'ZTKDMINI' ? this.options.channel : ''
      }).then(res => {
        if (res.status) {
          this.hasPermission = res.result || false
        } else {
          this.hasPermission = false
        }
      })
    },
    show(message, type = 'info', duration = 2000) {
      this.message = message
      this.type = type
      this.visible = true
      setTimeout(() => {
        this.visible = false
      }, duration)
    },
    handleSceneLogic() {
      const sceneMap = {
        1025: '公众号菜单',
        1044: '图文卡片',
        1043: '模板消息',
        1035: '公众号资料页'
      }
      if (sceneMap[this.currentScene]) {
        getApp().globalData.zcatTrack(`公众号-中通优惠寄次数`, sceneMap[this.currentScene])
      }
      console.log('当前场景:', sceneMap[this.currentScene])
    },
    getPropertiesBanner() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.youhuiBannerUniappUrl'
      }).then(res => {
        if (res.status) {
          this.bannerUrl = res.result
        }
      })
    },
    applyDiscountBillActivity() {
      applyDiscountBillActivityApi({
        viewChannel: this.options.channel === 'ZTKDMINI' ? this.options.channel : ''
      }).then(res => {
        if (res.status) {
          getApp().globalData.zcatTrack(`参与此次活动成功`, this.options.channel || '')
          uni.showToast({
            title: '提交成功',
            icon: 'success',
            mask: true
          })
          const lastPage = getCurrentPages()[getCurrentPages().length - 2]
          lastPage && lastPage.$vm && lastPage.$vm.getDiscountBillActivity && lastPage.$vm.getDiscountBillActivity()
          setTimeout(() => {
            this.initDiscountBillActivityInfo()
          }, 500)
          uni.navigateTo({
            url: '/pagesActivity/freightRecharge/index?from=apply'
          })
        } else {
          getApp().globalData.zcatTrack(`参与此次活动失败`, this.options.channel || '', res.message)
          this.show(res.message, 'error')
        }
      })
    },
    async onNotJoin() {
      try {
        const res = await cancelDiscountBillActivityApi({})
        if (res.status) {
          getApp().globalData.zcatTrack(`取消参与该活动`, this.options.channel || '')
          setTimeout(() => {
            this.initDiscountBillActivityInfo()
            const lastPage = getCurrentPages()[getCurrentPages().length - 2]
            lastPage && lastPage.$vm && lastPage.$vm.getDiscountBillActivity && lastPage.$vm.getDiscountBillActivity()
            this.getPermission()
          }, 500)
          uni.showToast({
            title: '已取消参与该活动',
            icon: 'none',
            mask: true
          })
        }
      } catch (error) {}
    },
    async onApplication() {
      // 查询登陆情况
      const res = await this.$handleUserLogin()
      if (!res) return

      const that = this
      uni.showModal({
        title: '提示',
        content: '确认要参与此次活动吗？',
        cancelColor: '#333333',
        confirmColor: '#006aff',
        success(res) {
          if (res.confirm) {
            // getApp().globalData.zcatTrack(`参与此次活动`, that.options.channel || '')
            that.applyDiscountBillActivity()
          }
        }
      })
    },
    onViewOrder() {
      uni.navigateTo({
        url: '/pagesActivity/discountList/index'
      })
    },
    onViewPrice() {
      uni.navigateTo({
        url: `/pagesActivity/activityQuoteList/index?channel=${this.options.channel || ''}`
      })
    },
    confirmOrderGuide() {
      this.$refs.dialogOrderGuide.close()
    },
    onGoOrder() {
      this.$refs.dialogOrderGuide.open()
    }

    // initDiscountBillActivityInfo() {
    //   getDiscountBillActivityApi({}).then(res => {
    //     console.log(res, '======')
    //     if (res && res.result) {
    //       const obj = res.result
    //       obj.labelToShow = [
    //         obj.customerName,
    //         obj.linkManMobile,
    //         [obj.province, obj.city, obj.district, obj.addressDetail].filter(i => !!i).join('')
    //       ]
    //         .filter(i => !!i)
    //         .join(' ')
    //       console.log(obj, 'pppp')
    //       this.inDiscountBillActivity = true
    //     } else {
    //       this.inDiscountBillActivity = false
    //     }
    //   })
    // }
  }
}
</script>

<style scoped lang="scss">
.discount-activity {
  width: 100%;
  min-height: 100vh;
  .page-content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;

    .activity-rule-img {
      width: 100%;
      height: auto;
    }

    .activity-info-img {
      width: 100%;
      background-size: 100%;
      background-position: center;
      margin-bottom: 200rpx;
      margin-top: 20rpx;
    }

    .btn-wrap {
      position: absolute;
      left: 220rpx;
      top: 430rpx;
      width: 196rpx;
      height: 48rpx;
      image.bg {
        position: absolute;
        left: 0;
        top: 0;
        width: 196rpx;
        height: 48rpx;
      }
      ::v-deep {
        .groupCell--wrapper,
        .groupCell--icon_row.groupCell--group_chat_icon,
        .groupCell--arrow,
        .groupCell--nickname {
          background-color: transparent;
          opacity: 0;
        }
      }
    }
  }

  .page-footer {
    width: 100%;
    position: fixed;
    height: 180rpx;
    background-color: #ffffff;
    bottom: 0;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    padding-top: 20rpx;

    .not-join {
      display: flex;
      flex-direction: column;
      align-items: center;
      color: #1f2835;
      font-size: 24rpx;
    }

    .no-login-icon {
      width: 36rpx;
      height: 36rpx;
    }
    .lookBill {
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 24rpx;
      .bill-ic {
        width: 36rpx;
        height: 36rpx;
      }
    }
    .lookPrice {
      width: 327rpx;
      padding: 25rpx;
      height: 38rpx;
      text-align: center;
      font-size: 32rpx;
      border-radius: 44rpx;
      border: 2rpx solid #006aff;
      line-height: 38rpx;
      color: #006aff;
      &.has-join {
        font-size: 32rpx;
        font-weight: 500;
      }
      &.small {
        width: 170rpx;
      }
    }
    .applybtn {
      width: 327rpx;
      padding: 25rpx 0;
      height: 38rpx;
      line-height: 38rpx;
      text-align: center;
      border-radius: 44rpx;
      border: 0;
      font-size: 32rpx;
      letter-spacing: 0.02em;
      color: #ffffff;
      background: linear-gradient(95deg, #ff912a 3%, #f7ac38 56%, #ff8b20 98%);
      box-shadow: 0px 4rpx 10rpx 0px rgba(223, 73, 10, 0.48), inset 2rpx 2rpx 2rpx 0px rgba(255, 255, 255, 0.45);
      &.small {
        width: 200rpx;
      }
      &.only-btn {
        width: 686rpx;
      }
    }

    .goOrder {
      width: 170rpx;
      padding: 25rpx 0;
      height: 38rpx;
      line-height: 38rpx;
      text-align: center;
      border-radius: 44rpx;
      border: 0;
      font-size: 32rpx;
      letter-spacing: 0.02em;
      color: #ffffff;
      background: linear-gradient(95deg, #ff912a 3%, #f7ac38 56%, #ff8b20 98%);
      box-shadow: 0px 4rpx 10rpx 0px rgba(223, 73, 10, 0.48), inset 2rpx 2rpx 2rpx 0px rgba(255, 255, 255, 0.45);
      &.small {
        width: 200rpx;
      }
    }
  }
}
.custom-toast {
  position: fixed;
  top: 40%;
  left: 50%;
  transform: translateX(-50%);
  padding: 20rpx 40rpx;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  z-index: 9999;
}
.toast-icon {
  width: 40rpx;
  height: 40rpx;
  margin-right: 16rpx;
}

.info {
  ::v-deep {
    .guidewrap {
      padding: 30rpx 32rpx 42rpx 32rpx;
      text-align: center;
    }
  }
}
</style>
