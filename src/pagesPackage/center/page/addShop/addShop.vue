<template>
  <view class="container">
    <view class="bg-view"></view>
    <view class="content">
      <view class="info">
        <view
          >中通快递管家支持十几家电商平台，店铺授权后自动同步订单，打单更高效！我们支持：多店合并打单、批量打印发货、智能拆合单、面单共享、分销代发、高效筛单、物流预警、快递对账、退款提醒、自主充单号、自动售后等功能，助您高效打单发货，提升店铺运营效率！快来试试吧</view
        >
      </view>
      <view v-for="(item, index) in extendShop" :key="index" class="center2-content" @tap="shopInstruction(item)">
        <view class="shopInfo">
          <image class="shopLogo" :src="item.shopLogoForApp"></image>
          <view class="shopDetail">
            <view class="shopName">{{ item.paltformName }}</view>
            <view
              ><text v-if="!!item.renewDiscountDesc" class="tag red">{{ item.renewDiscountDesc }}</text
              ><text v-if="!!item.subscriptionDesc" class="tag yellow">{{ item.subscriptionDesc }}</text></view
            >
          </view>
        </view>

        <view class="shopInfo-right">
          <view class="status">绑定店铺</view>
          <image class="arrow" src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"> </image>
        </view>
      </view>
      <view v-if="hideShop.length" class="expand-arrow" @tap="handlerExpandShop"
        >更多平台
        <image
          src="https://fscdn.zto.com/fs41/M01/A8/64/CgRReWc9nHmAcTSNAAABVzU4zcA189.png"
          :class="['arrow', show ? 'transform' : '']"
      /></view>
      <view v-if="!show" class="hideShopLogo" @tap="handlerExpandShop">
        <image v-for="(item, index) in hideShop" :key="index" class="shopLogo" :src="item.shopLogoForApp"></image>
      </view>
      <view v-if="show">
        <view v-for="(item, index) in hideShop" :key="index" class="center2-content" @tap="shopInstruction(item)">
          <view class="shopInfo">
            <image class="shopLogo" :src="item.shopLogoForApp"></image>
            <view class="shopDetail">
              <view class="shopName">{{ item.paltformName }}</view>
              <view
                ><text v-if="!!item.renewDiscountDesc" class="tag red">{{ item.renewDiscountDesc }}</text
                ><text v-if="!!item.subscriptionDesc" class="tag yellow">{{ item.subscriptionDesc }}</text
                ><text
                  v-if="!!item.freeDesc && (item.freeDesc.length <= 2 || item.paltformId === 'TaoBaoAgent')"
                  :class="['tag', item.paltformId === 'TaoBaoAgent' ? 'yellow' : 'blue']"
                  >{{ item.freeDesc }}</text
                ></view
              >
            </view>
          </view>

          <view class="shopInfo-right">
            <view class="status">绑定店铺</view>
            <image class="arrow" src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"> </image>
          </view>
        </view>
      </view>
    </view>
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
// pagesPackage/center/page/addShop/addShop.js
import { getShopsBaseInfoApi } from '@/api/print/print'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

const EXPANDED_SHOP = ['TaoBao', 'Pdd', 'LuBan', 'Jd', 'KuaiShou', 'ShiPinHao', 'YouZan', 'ALi1688']
const app = getApp()

export default {
  components: {
    PrivacyPop
  },
  data() {
    return {
      extendShop: [],
      hideShop: [],
      show: false,
      shopList: [
        {
          name: '淘宝/天猫',
          paltformId: 'TaoBao',
          src: 'https://fscdn.zto.com/fs8/M01/A2/70/CgRUnWOGx0aAbk4rAAAVRG6OXTk053.png',
          remark: '免费试用15天'
        },
        {
          name: '拼多多',
          paltformId: 'Pdd',
          src: 'https://fscdn.zto.com/fs8/M03/DC/43/CgRfYWMr0DGAMW0lAAATNhYyHTY978.png',
          remark: '免费试用15天'
        },
        {
          name: '抖音',
          paltformId: 'LuBan',
          src: 'https://fscdn.zto.com/fs21/M00/0E/20/CgRRhWMr0DGAduieAAANt8VlYo8109.png',
          remark: '免费试用7天'
        },
        {
          name: '京东',
          paltformId: 'Jd',
          src: 'https://fscdn.zto.com/fs21/M01/0E/20/CgRRhWMr0DGAU_BxAAAKsPaHXgM403.png',
          remark: '免费试用15天'
        },
        {
          name: '快手',
          paltformId: 'KuaiShou',
          src: 'https://fscdn.zto.com/fs8/M05/46/AB/CgRRcWMr0DCASbstAAAM5ny-e7M204.png',
          remark: '免费试用7天'
        },
        {
          name: '有赞',
          paltformId: 'YouZan',
          src: 'https://fscdn.zto.com/fs8/M02/1F/3C/CgRfYWOGx0aAE3NmAAAR5PGqkKE207.png',
          remark: '免费试用7天'
        },
        {
          name: '微店',
          paltformId: 'Vdian',
          src: 'https://fscdn.zto.com/fs8/M01/1F/3C/CgRfYWOGx0aAYVCkAAAUK-8hw2c757.png',
          remark: '免费'
        },
        {
          name: '国美在线',
          paltformId: 'Gome',
          src: 'https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0aAV0WzAAAvhjMF1wo303.png',
          remark: '免费'
        },
        {
          name: '卷皮',
          paltformId: 'JuanPi',
          src: 'https://fscdn.zto.com/fs8/M04/1F/3C/CgRfYWOGx0WAOQ15AAAszEFt-6I059.png',
          remark: '免费'
        },
        {
          name: '蘑菇街',
          paltformId: 'MoGuJie',
          src: 'https://fscdn.zto.com/fs41/M01/14/AD/CgRRbWTtRsSAM7TqAAAI8UKMJuM960.png',
          remark: '免费'
        },
        {
          name: '美丽说',
          paltformId: 'MeiLiShuo',
          src: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/333d2dd9d3504723ac4c4e7d0e43790b.png',
          remark: '免费'
        },
        {
          name: '有量',
          paltformId: 'YouLiang',
          src: 'https://fscdn.zto.com/fs41/M01/14/B6/CgRRbWTtSryAJoN8AAAJwjXGEp0418.png',
          remark: '免费'
        },
        {
          name: '贝贝网',
          paltformId: 'BeiBei',
          src: 'https://fscdn.zto.com/fs21/M00/AC/8C/CgRRhWOGx0WASNEgAAA0VtrR5Z8381.png',
          remark: '免费'
        },
        {
          name: '折800',
          paltformId: 'Zhe800',
          src: 'https://fscdn.zto.com/fs41/M09/83/50/CgRReWTtSvuAXqryAAAJ85jGbAY654.png'
        }
      ]
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    console.log('添加店铺onLoad======', options)

    this.getShopList()
    if (options && options.scene === 'shortLink') {
      this.$nextTick(() => {
        app.globalData.zcatTrack(options.type, options.mobile)
      }, 300)
    }
  },
  methods: {
    onPullDownRefresh() {
      this.getShopList()
    },
    getShopList() {
      getShopsBaseInfoApi({}).then(res => {
        if (res.status) {
          this.shopList = res.result
          if (res.result && res.result.length) {
            this.extendShop = []
            this.hideShop = []
            res.result.forEach(item => {
              if (EXPANDED_SHOP.find(i => i === item.paltformId)) {
                this.extendShop.push(item)
              } else {
                this.hideShop.push(item)
              }
            })
          }
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            duration: 2000
          })
        }
      })
    },
    // 复制链接
    copyLink() {
      uni.setClipboardData({
        data: 'https://vip.zto.com'
      })
    },

    // 如何对接
    shopInstruction(item) {
      const url = `/pagesPackage/center/page/shopInstruction/shopInstruction?paltformId=${item.paltformId}&paltformName=${item.paltformName}`
      console.log('url: ', url)
      uni.navigateTo({
        url
      })
    },
    handlerExpandShop() {
      this.show = !this.show
    }
  }
}
</script>
<style scoped lang="scss">
.shopInfo-right {
  display: flex;
  align-items: center;
}

.bg-view {
  height: 631rpx;
  background: linear-gradient(248deg, #f8ecec 0%, #e9f8ff 67%);
}

.container {
  position: relative;
}

.content {
  position: absolute;
  top: 32rpx;
  padding-bottom: 100rpx;
}

.normal-container {
  padding-bottom: 138rpx;
}

.center2-content {
  height: 112rpx;
  padding: 0rpx 28rpx;
  margin: 0 20rpx 20rpx;
  border-radius: 24rpx;
  background-color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.shopLogo {
  width: 52rpx;
  height: 52rpx;
  display: inline-block;
}
.tag {
  font-size: 22rpx;
  padding: 4rpx 14rpx;
  border-radius: 8rpx;
  margin-right: 15rpx;

  &.red {
    background-color: #fdeaeb;
    color: #eb2a33;
  }

  &.yellow {
    background-color: #fff5e6;
    color: #ff9900;
  }

  &.blue {
    background-color: #e6f0ff;
    color: #006aff;
  }
}

.shopInfo {
  display: flex;
  align-items: center;
}

.shopDetail {
  padding-left: 20rpx;
}

.shopName {
  font-size: 28rpx;
  color: #333;

  font-weight: 500;
}

.status {
  font-size: 28rpx;
  color: #333;
}

.arrow {
  width: 36rpx;
  height: 36rpx;
}

.yellowColor {
  color: #ff9515;
}

.blueColor {
  color: #0659ee;
}

.info {
  padding: 20rpx;
  color: #232b3a;
  font-size: 28rpx;
  line-height: 33rpx;
  background-color: #ffffff;
  margin: 0rpx 20rpx 20rpx 20rpx;
  border-radius: 24rpx;
  padding: 24rpx 20rpx;
}
.expand-arrow {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 28rpx;
  color: #333333;
  margin: 32rpx 0;

  .transform {
    -webkit-transform: rotate(180deg); /* Safari/旧版Chrome */
    -ms-transform: rotate(180deg); /* IE9 */
    transform: rotate(180deg);
  }
}
.hideShopLogo {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;

  .shopLogo {
    margin-left: -6rpx;
    margin-bottom: 10rpx;
  }
}
</style>
