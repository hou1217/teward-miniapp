<template>
  <view class="container">
    <view class="title">选择默认尺寸</view>
    <view class="tips">根据选择的尺寸，打印不同快递公司模板。如果快递公司没有该尺寸的模板，则选择其他尺寸模板</view>
    <view class="tab-list">
      <view
        v-for="(item, index) in templateArray"
        :key="item.sheetMode"
        class="tab-column"
        :class="active === index ? 'active' : ''"
        @tap.stop="choiceTab(item, index)"
      >
        <view class="tab-text">{{ item.sheetModeChinese }}</view>
      </view>
    </view>
    <yayun-alert></yayun-alert>
    <view class="title">快递模板</view>
    <view class="templateBox">
      <view class="template-list">
        <view v-for="(item2, index2) in templateList" :key="item2.templateId" class="template-list-column">
          <view class="template-list-column-left" @tap.stop="previewImage(item2.urlImage)">
            <image
              class="template-image"
              :src="
                item2.templateType === 3
                  ? 'https://fscdn.zto.com/fs41/M04/0C/D2/CgRRbWZrpleAdVChAAAMPSqNeRQ987.png'
                  : expressList[item2.expressCd]
              "
            ></image>
            <view class="template-content">
              <view class="template-name">{{ item2.templateName }}</view>
              <view class="template-num">尺寸（宽*高）：{{ item2.width }}*{{ item2.length }}</view>
              <view class="template-company">物流公司：{{ item2.expressName }}</view>
            </view>
          </view>
          <view class="template-list-column-right" @tap.stop="goEdit(item2)">
            <image
              class="template-image"
              src="https://fscdn.zto.com/fs41/M01/0C/F7/CgRRbWZrpxCAINqaAAACEsjxuQc764.png"
            ></image>
          </view>
        </view>
        <!-- <view class="template-list-column">
					<view class="template-list-column-left">
						<image class="template-image" src="/pagesPackage/static/image/cainiao.png"></image>
						<view class="template-content">
							<view class="template-name">中通100*180两联（菜鸟）</view>
							<view class="template-num">尺寸（宽*高）：100*180</view>
							<view class="template-company">物流公司：中通快递</view>
						</view>
					</view>
					<view class="template-list-column-right">
						<image class="template-image" src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/0535d9b7e7404ee295506a4c12fdca20.png"></image>
					</view>
				</view> -->
      </view>
    </view>
    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeAuthPopup"
      @click-overlay="closeAuthPopup"
    >
      <view class="authPrinterTotol">
        <view class="closePopup" @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin" open-type="getUserInfo" lang="zh_CN" @getuserinfo="getUserInfo">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
import yayunAlert from '@/components/yayunAlert/yayunAlert'
import vanPopup from '@/components/popup/index'
import { wxGetUserInfo, login } from '../../utils/service'
import { queryMiniTemplatesNew } from '@/api/print/print'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

const app = getApp()
export default {
  components: {
    vanPopup,
    yayunAlert,
    PrivacyPop
  },
  data() {
    return {
      authVisible: false,
      templateArray: [
        {
          sheetModeChinese: '76*130 一联单',
          list: []
        },
        {
          sheetModeChinese: '100*180 二联单',
          list: []
        },
        {
          sheetModeChinese: '76*180 三联单',
          list: []
        },
        {
          sheetModeChinese: '100*180三联单',
          list: []
        }
      ],
      index: 0,
      active: 0,
      templateList: [],
      imageList: [],
      from: '',
      show: true,
      expressList: {
        ZTO: 'https://fscdn.zto.com/fs41/M0B/79/4D/CgRReWZrnG2AFowzAAAjx1W65n0687.png',
        YD: 'https://fscdn.zto.com/fs41/M05/0A/91/CgRRbWZrmdmADIfRAAAgZVcmS3I130.png',
        YUNDA: 'https://fscdn.zto.com/fs41/M05/0A/91/CgRRbWZrmdmADIfRAAAgZVcmS3I130.png',
        ST: 'https://fscdn.zto.com/fs41/M07/79/56/CgRReWZrnLCAXA4XAAAXyVWuEqc960.png',
        STO: 'https://fscdn.zto.com/fs41/M07/79/56/CgRReWZrnLCAXA4XAAAXyVWuEqc960.png',
        SF: 'https://fscdn.zto.com/fs41/M05/0B/05/CgRRbWZrnUqAA4lBAAAYzF-Gljw406.png',
        ZJS: 'https://fscdn.zto.com/fs41/M03/79/3A/CgRReWZrm92AOogcAAAjlA-vcKI230.png',
        BEST: 'https://fscdn.zto.com/fs41/M00/7B/4A/CgRReWZrpqyAWTv9AAAbcOQK618614.png',
        HTKY: 'https://fscdn.zto.com/fs41/M00/7B/4A/CgRReWZrpqyAWTv9AAAbcOQK618614.png',
        EMS: 'https://fscdn.zto.com/fs41/M03/7A/8B/CgRReWZrpB2AadfhAAAaIty66a0225.png',
        YT: 'https://fscdn.zto.com/fs41/M01/0A/C0/CgRRbWZrm1KAAdbhAAAbuawV_rw321.png',
        YTO: 'https://fscdn.zto.com/fs41/M01/0A/C0/CgRRbWZrm1KAAdbhAAAbuawV_rw321.png',
        JD: 'https://fscdn.zto.com/fs21/M00/FF/5C/CgRRhWO-bPqAM8lIAAA4iD78zQM133.png',
        JT: 'https://fscdn.zto.com/fs21/M02/FF/5C/CgRRhWO-bPKAZ6F7AAAXIqFXmCI936.png',
        TT: 'https://fscdn.zto.com/fs21/M01/C4/10/CgRRhGO-bRaAbnHVAAAgxfKqVlE810.png',
        DBWL: 'https://fscdn.zto.com/fs21/M00/C4/17/CgRRhGO-bpuAQjxeAAAfgT7jrw8553.png',
        DNWL: 'https://fscdn.zto.com/fs21/M01/FF/5B/CgRRhWO-bL-AD1DKAAAgvRNSlWs150.png',
        FWSY: 'https://fscdn.zto.com/fs21/M02/C4/18/CgRRhGO-bumAG9O9AAAo1cDZT6w722.png',
        KYSY: 'https://fscdn.zto.com/fs21/M00/C4/10/CgRRhGO-bQCAAqhbAAAz-48-E6w987.png',
        SNWL: 'https://fscdn.zto.com/fs41/M06/2C/71/CgRReWO-bQ6AerChAAAqwCsYM2c266.png',
        SURE: 'https://fscdn.zto.com/fs41/M0A/2C/67/CgRReWO-bQSAG0IKAAAooaN9ib8531.png',
        XFWL: 'https://fscdn.zto.com/fs21/M02/C4/10/CgRRhGO-bR6AasP6AAAiXduF6Sw366.png',
        YCKY: 'https://fscdn.zto.com/fs41/M05/2C/84/CgRReWO-bSKAJcLWAAAidan5Rgg932.png',
        YSKD: 'https://fscdn.zto.com/fs41/M0A/2C/7C/CgRReWO-bRqAMzLQAAAoyonZTZA004.png',
        ZYKD: 'https://fscdn.zto.com/fs21/M00/FF/5D/CgRRhWO-bTeAZztNAAAwEEpP180600.png',
        ZTOLL: 'https://fscdn.zto.com/fs21/M00/FF/81/CgRRhWO-dbCASRGWAAAqE_uOEOA446.png',
        YZKDBG: 'https://fscdn.zto.com/fs41/M0B/2C/90/CgRReWO-bS6Aa2KCAAAjn84qbPs964.png'
      }
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */ onLoad(options) {
    // this.getTemplate();
    this.from = options.from
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    console.log(this.show)
    if (this.show) {
      this.getTemplate()
    } else {
      this.show = true
    }
  },
  methods: {
    // 判断登录授权
    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
    },

    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        console.log('用户拒绝授权')
        return
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.searchOrderList()
          this.setData({
            isLogin: false
          })
        })
        this.closeAuthPopup()
      })
    },
    // 关闭授权弹窗
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },
    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    },
    async goEdit(item) {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return
      uni.navigateTo({
        url: `/pagesPackage/editTemplate/editTemplate?templateId=${item.templateId}&platformId=MiniApp`
      })
    },
    previewImage(image) {
      const that = this
      uni.previewImage({
        current: image,
        indicator: 'default',
        urls: this.imageList,
        success(data) {
          that.show = false
        },
        fail(err) {
          console.log(err.errMsg)
        },
        complete(e) {
          console.log(e)
        }
      })
    },
    choiceTab(item, index) {
      app.globalData.store.dispatch('setState', {
        printTemplate: item
      })
      uni.setStorageSync('selectedTemplate', item)
      if (this.from === 'print') {
        const lastPage = getCurrentPages()[getCurrentPages().length - 2]
        lastPage.setData({
          refreshFlag: true
        })
        uni.navigateBack({
          delta: 1
        })
      } else {
        this.active = index
        this.templateList = this.templateArray[index].miniAppTemplateResponseList
        this.imageList = this.templateArray[index].miniAppTemplateResponseList
          ? this.templateArray[index].miniAppTemplateResponseList.map(i => i.urlImage)
          : []
      }
    },
    getImageList(data) {
      const list = data.map(item => item.urlImage)
      return list
    },
    /**
     * 跳转到个人信息
     */
    toUserInfo() {},

    /**
     * picker选择器
     * @param e
     */
    bindPickerChange(e) {
      const printTemplate = this.templateArray[e.detail.value]
      uni.setStorageSync('printTemplate', printTemplate)
      this.setData({
        index: e.detail.value
      })
    },

    getTemplate() {
      queryMiniTemplatesNew({
        callChannel: 'miniApp'
      })
        .then(res => {
          if (res.status) {
            this.setData({
              templateArray: res.result
            })
            const printTemplate = app.globalData.store.getters.printTemplate
            if (!printTemplate) {
              this.active = 0
              this.templateList = res.result[0].miniAppTemplateResponseList
              this.imageList = res.result[0].miniAppTemplateResponseList
                ? res.result[0].miniAppTemplateResponseList.map(i => i.urlImage)
                : []
            }
            for (let i = 0; i < res.result.length; i++) {
              if (printTemplate && res.result[i].sheetMode === printTemplate.sheetMode) {
                this.active = i
                this.templateList = res.result[i].miniAppTemplateResponseList
                this.imageList = res.result[i].miniAppTemplateResponseList
                  ? res.result[i].miniAppTemplateResponseList.map(i => i.urlImage)
                  : []
              }
            }
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              duration: 1500
            })
          }

          console.log(res)
        })
        .catch(err => {
          console.log(err)
        })
    }
  }
}
</script>
<style lang="scss" scoped>
.templateBox {
  padding: 20rpx;
  .template-list {
    .template-list-column {
      background-color: #ffffff;
      border-radius: 16rpx;
      margin-bottom: 20rpx;
      padding: 20rpx 40rpx 20rpx 20rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .template-list-column-right {
        .template-image {
          width: 28rpx;
          height: 28rpx;
        }
      }
      .template-list-column-left {
        display: flex;
        align-items: center;
        .template-image {
          width: 64rpx;
          height: 64rpx;
        }
        .template-content {
          padding-left: 20rpx;
          .template-name {
            font-size: 28rpx;
            font-weight: 500;
            color: #333333;
          }
          .template-num {
            font-size: 26rpx;
            font-weight: 400;
            color: #999999;
            padding-top: 14rpx;
          }
          .template-company {
            font-size: 26rpx;
            font-weight: 400;
            color: #999999;
            padding-top: 14rpx;
          }
        }
      }
    }
  }
}
.title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333333;
  padding: 20rpx 20rpx 0 20rpx;
}
.tips {
  padding: 0 20rpx 14rpx 20rpx;
  font-size: 26rpx;
  font-weight: 400;
  color: #999999;
}
.tab-list {
  margin: 20rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 12rpx 30rpx;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  .tab-column {
    width: 310rpx;
    margin: 12rpx 0;
    background: #f6f6f6;
    border-radius: 32rpx;
    border: 2rpx solid #f6f6f6;
    &.active {
      background-color: #eef6ff;
      border: 2rpx solid #0659ee;
      .tab-text {
        color: #0659ee;
      }
    }
    .tab-text {
      padding: 14rpx 0;
      text-align: center;
      font-size: 26rpx;
      font-weight: 400;
      color: #333333;
    }
  }
}
.picker {
  background-color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 30rpx;
  font-weight: 400;
  box-sizing: border-box;
  padding: 0 33rpx;
  height: 96rpx;
}

.valueContainer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.arrowImg {
  width: 46rpx;
  height: 46rpx;
}

.templateImg {
  display: block;
  width: 537rpx;
  margin: 20rpx auto;
}
.template-notice {
  color: #ff9515;
  font-size: 24rpx;
  margin: 20rpx 33rpx;
}
</style>
