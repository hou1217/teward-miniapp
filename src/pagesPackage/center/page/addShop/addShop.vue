<template>
  <view class="container">
    <view class="info">
      <view>中通快递管家小程序当前支持导入以下电商平台订单。</view>
      <view>
        <text>注：</text>
        <text class="yellowColor">拼多多、抖音、京东、快手、有赞</text>
        <text>电商平台订单获取与打印，请访问中通快递管家网页版(</text>
        <text class="blueColor" @tap="copyLink">https://vip.zto.com</text>
        <text>)</text>
      </view>
    </view>
    <view v-for="(item, index) in shopList" :key="index" class="center2-content" @tap="shopInstruction(item)">
      <view class="shopInfo">
        <image class="shopLogo" :src="item.shopLogoForApp"></image>
        <view class="shopName">{{ item.paltformName }}</view>
      </view>

      <view class="shopInfo-right">
        <view class="status">{{ item.freeDesc }}</view>
        <image class="arrow" src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"> </image>
      </view>
    </view>
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
// pagesPackage/center/page/addShop/addShop.js
import { getShopsBaseInfoApi } from '@/api/print/print'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

export default {
  components: {
    PrivacyPop
  },
  data() {
    return {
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
          src: '../../../images/meilishuo-shop.png',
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
    const loginRes = await this.$handleUserLogin()
    if (!loginRes) return
    this.getShopList()
  },
  methods: {
    getShopList() {
      getShopsBaseInfoApi({}).then(res => {
        if (res.status) {
          this.shopList = res.result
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
    }
  }
}
</script>
<style scoped lang="scss">
.shopInfo-right {
  display: flex;
  align-items: center;
}

.container {
  padding-bottom: 100rpx;
}

.normal-container {
  padding-bottom: 138rpx;
}

.center2-content {
  padding: 30rpx 28rpx;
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

.shopInfo {
  display: flex;
  align-items: center;
}

.shopName {
  font-size: 28rpx;
  color: #333;
  margin-left: 20rpx;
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
  color: #666;
  font-size: 26rpx;
  line-height: 33rpx;
  background-color: #f2f4f7;
}
</style>
