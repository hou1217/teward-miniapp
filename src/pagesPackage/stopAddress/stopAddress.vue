<template>
  <view class="stop-page">
    <view class="top-tab">
      <view class="top-tab-col" :class="navSelected === 2 ? 'active' : ''" @tap="onTab(2)"
        >地址可达性查询<view v-if="navSelected === 2" class="border"></view
      ></view>
      <view class="top-tab-col" :class="navSelected === 1 ? 'active' : ''" @tap="onTab(1)"
        >停发区域列表 <view v-if="navSelected === 1" class="border"></view
      ></view>
    </view>
    <!--    <view class="tab-zone">-->
    <!--      <view class="tab" @tap.native.stop="onTab(1)">-->
    <!--        <text :class="navSelected === 1 ? 'active' : ''">停发区域列表</text>-->
    <!--        <view :class="navSelected === 1 ? 'line active' : 'line'"></view>-->
    <!--      </view>-->
    <!--      <view class="tab" @tap.native.stop="onTab(2)">-->
    <!--        <text :class="navSelected === 2 ? 'active' : ''">地址可达性查询</text>-->
    <!--        <view class="line" :class="navSelected === 2 ? 'line active' : 'line'"></view>-->
    <!--      </view>-->
    <!--    </view>-->
    <view v-if="navSelected === 1" class="zto-stop-address">
      <cus-stop-address></cus-stop-address>
    </view>
    <view v-if="navSelected === 2" class="stop-address">
      <view class="info">
        <text class="lable">快递公司</text>
        <view class="info-right">
          <picker
            class="companyPicker"
            range-key="expressName"
            :value="companyIndex"
            :range="companyList"
            @change="bindPickerChange"
          >
            <view class="right-content">
              <view class="picker" :class="stopForm.expressName ? '' : 'placeholder32'">{{
                stopForm.expressName ? stopForm.expressName : '请选择快递公司'
              }}</view>
              <image
                class="right-icon"
                src="https://fscdn.zto.com/fs41/M06/7A/76/CgRReWZro62AHW4iAAABTxUvRJM441.png"
              ></image>
            </view>
          </picker>
        </view>
      </view>
      <view class="search-area">
        <view class="address-detail">
          <textarea
            v-model="stopForm.address"
            class="address-input"
            placeholder="请输入或粘贴地址信息，必须包含省市区和详细地址，多个地址用；或换行隔开（单次最多查询20条）"
            maxlength="-1"
            placeholder-class="placeholder32"
            type="text"
            style="height: 320rpx !important;"
          />
          <image
            v-if="stopForm.address"
            src="https://fscdn.zto.com/fs41/M00/7C/A9/CgRReWZrrRiAIjHOAAACkPadLhQ309.png"
            class="clear-address"
            @tap="clearAddress"
          ></image>
          <view class="func-list">
            <view class="func-column" @tap="getRegionData">
              <image
                class="func-image"
                src="https://fscdn.zto.com/fs41/M00/0E/3B/CgRRbWZrrPaALtBpAAAEg2wwJqM873.png"
              ></image>
              <view class="func-text">选地址</view>
            </view>
            <view class="func-column" @tap="photoUpload">
              <image
                class="func-image"
                src="https://fscdn.zto.com/fs41/M03/0E/86/CgRRbWZrrkKANciMAAADPEYALN8489.png"
              ></image>
              <view class="func-text">图片识别</view>
            </view>
            <view class="func-column" @tap="showVideo">
              <image
                class="func-image"
                src="https://fscdn.zto.com/fs41/M03/7C/F2/CgRReWZrrlyAezZSAAAE_DGVaKA597.png"
              ></image>
              <view class="func-text">语音识别</view>
            </view>
          </view>
        </view>
        <view class="address-line">
          <image
            class="left-icon-line"
            src="https://fscdn.zto.com/fs8/M05/5E/6B/CgRUnWahqrKAbI9NAAAB4UELTto558.png"
          ></image>
          <view class="dotted"></view>
          <image
            class="left-icon-line"
            src="https://fscdn.zto.com/fs41/M03/D5/D3/CgRReWahq5yAQnv3AAAB671usi0254.png"
          ></image>
        </view>
        <view class="search-btn-area"><button type="primary" class="search-btn" @tap="searchSop">查 询</button></view>
      </view>

      <view v-if="showResult" class="search-result">
        <view class="search-result-title">查询结果</view>
        <view class="search-result-list">
          <view v-for="(item, index) in resultList" :key="index" class="search-result-list-column">
            <view class="search-result-list-column-header">
              <view class="search-result-status" :class="item.arriveFlag === 1 ? 'arrive' : ''">
                {{
                  item.arriveFlag === 0
                    ? '查询失败'
                    : item.arriveFlag === 1
                    ? '可达'
                    : item.arriveFlag === 2
                    ? '不可达'
                    : ''
                }}
              </view>
              <view class="search-result-pro">{{ item.province }}{{ item.city }}{{ item.county }}</view>
              <image
                class="copy-image"
                src="https://fscdn.zto.com/fs41/M03/0E/53/CgRRbWZrrWOABpK1AAABht5MBKQ458.png"
                @tap="copyPro(item)"
              ></image>
            </view>
            <view class="search-result-address">详细地址：{{ item.detailAddress }}</view>
            <view v-if="!item.reason" class="search-result-reason">
              原因：-
            </view>
            <view v-if="item.reason" class="search-result-reason">
              原因：
              <text>{{ item.reason }}</text>
            </view>
          </view>
          <!-- 				<view class="search-result-list-column">
						<view class="search-result-list-column-header">
							<view class="search-result-status">不可达</view>
							<view class="search-result-pro">上海上海市青浦区</view>
							<image class="copy-image" src="/pagesPackage/static/image/stopAddress/copy.png"></image>
						</view>
						<view class="search-result-address">牛华镇中通快递666号</view>
						<view class="search-result-reason">原因：<text>疫情管控</text></view>
					</view> -->
        </view>
      </view>
      <!-- 			<view class="all-stop-address-info">
				<view class="all-info-left">
					<image class="location-image" src="/pagesPackage/static/image/stopAddress/location.png"></image>
					<view class="all-info-left-text">中通停发地址信息</view>
				</view>
				<view class="all-info-right" @tap="goZtoStop">立即查看</view>
			</view> -->
      <!-- 省-市-区选择弹框 -->
      <region ref="regionRef" :region-txt="regionText" @confirmDate="confirmRegion" @cancel="cancelRegion"></region>
      <!-- 打印确认弹框 -->
      <van-popup
        borderStyle="border-radius: 22rpx 22rpx 0 0"
        :show="videoShow"
        position="bottom"
        custom-class="explain-popup-root"
        @close="closeVideoShow"
        @touchmove.native.stop.prevent="catchtouchmove"
      >
        <view class="video-pop">
          <view class="title">语音识别</view>
          <view class="content-wrap">
            <view v-if="step === 1" class="say-wrap">
              <view class="icon-wrap">
                <view class="progress-wrap">
                  <view class="icon-address-lines"></view>
                </view>
              </view>
              <view class="text">请依次说出姓名、手机号、省市区详细地址信息</view>
              <view class="text text2">单条语音最长支持60s</view>
            </view>
            <view v-if="step === 2" class="say-wrap">
              <view class="icon-wrap">
                <view class="progress-wrap">
                  <view class="progress"></view>
                  <view class="icon-address-lines"></view>
                </view>
              </view>
              <view class="text">请依次说出姓名、手机号、省市区详细地址信息</view>
              <view class="text text2">单条语音最长支持60s</view>
            </view>
            <view v-if="step === 3" class="analysising-wrap">
              <view class="icon-wrap">
                <view class="progress-wrap">
                  <view class="progress"></view>
                  <view class="icon-address-cloud"></view>
                </view>
              </view>
              <view class="text">正在解析中</view>
            </view>
            <view v-if="step === 4" class="success-wrap">
              <view class="icon-wrap">
                <view class="icon-success"></view>
              </view>
              <view class="text">解析成功</view>
            </view>
            <view v-if="step === 5" class="error-wrap">
              <view class="icon-wrap">
                <view class="icon-error"></view>
              </view>
              <view class="text">声音过于神秘，解析失败了</view>
            </view>
          </view>
          <!-- 				<view class="circle">
						<circle-progress ref="circleRef"></circle-progress>
					</view>
					<view class="tips1">请依此说出省、市、区和详细地址信息</view>
					<view class="tips2">单条语音最长支持60s</view> -->
          <view class="bottom">
            <button v-if="step === 1" type="primary" class="bottom-btn" @tap="touchVoiceStart">开始说</button>
            <button v-if="step === 2" type="primary" class="bottom-btn" @tap="touchVoiceEnd">说完了</button>
            <button v-if="step === 5" type="primary" class="bottom-btn" @tap="touchVoiceStart">重新说</button>
          </view>
        </view>
      </van-popup>
    </view>
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
import vanPopup from '@/components/popup/index'
import region from '../../components/region/region'
import { list } from '../../service/data.js'
import { canArriveMini } from '@/api/print/print'
import cusStopAddress from './cusStopAddress'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

const app = getApp()
// #ifdef MP-WEIXIN
const plugin = requirePlugin('WechatSI')
const manager = plugin.getRecordRecognitionManager()
// #endif
const utils = require('../../utils/util')

export default {
  components: {
    PrivacyPop,
    vanPopup,
    region,
    cusStopAddress
  },
  data() {
    return {
      navSelected: 2,
      step: 1,
      companyList: list,
      placeholderText: '请输入合作网点提供的面单账号',
      stopForm: {
        expressNo: 'ZTO',
        expressName: '中通快递',
        address: ''
      },
      regionText: '',
      companyIndex: 0,
      showResult: false,
      resultList: [],
      videoShow: false,
      timer: null,
      time: 0
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */

  onLoad(options) {
    this.initRecord()
  },
  onShow() {
    const pages = getCurrentPages()
    const currPage = pages[pages.length - 1]
    if (currPage.data.stopForm.address == undefined || currPage.data.stopForm.address == '') {
    } else {
      this.stopForm.address = currPage.data.stopForm.address
    }
  },
  methods: {
    onTab(active) {
      this.navSelected = active
      if (active === 1) {
        utils.reportEvent('address_change_tab', {
          name: '停发区域列表'
        })
      } else if (active === 2) {
        utils.reportEvent('address_change_tab', {
          name: '地址可达性查询'
        })
      }
    },
    clearAddress() {
      this.stopForm.address = ''
    },
    showVideo() {
      utils.reportEvent('address_can_receive_select_video', {})
      const that = this
      uni.getSetting({
        success(res) {
          console.log('getSetting', res)
          if (!res.authSetting['scope.record']) {
            uni.authorize({
              scope: 'scope.record',
              success() {
                console.log('authorize,success')
                that.videoShow = true
                clearInterval(that.timer)
                that.step = 1
                that.time = 0
              },
              fail(err) {
                console.log('fail,openSetting', err)
                uni.showModal({
                  title: '温馨提示',
                  content: '授权使用你的麦克风',
                  cancelText: '拒绝',
                  confirmText: '允许',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    if (res.confirm) {
                      uni.openSetting({
                        success(res) {
                          console.log(res.authSetting)
                          if (res.authSetting['scope.record']) {
                            res.authSetting['scope.record'] = true
                            that.videoShow = true
                            clearInterval(that.timer)
                            that.step = 1
                            that.time = 0
                          }
                        }
                      })
                    } else if (res.cancel) {
                      //
                    }
                  }
                })
              }
            })
          } else {
            that.videoShow = true
            clearInterval(that.timer)
            that.step = 1
            that.time = 0
          }
        }
      })
    },
    closeVideoShow() {
      this.videoShow = false
    },
    // 阻止滑动
    catchtouchmove() {},
    copyPro(item) {
      const value = `快递公司：${item.expressName}\n省市区：${item.province}${item.city}${item.county}\n详细地址：${
        item.detailAddress
      }\n可达情况：${
        item.arriveFlag === 0 ? '查询失败' : item.arriveFlag === 1 ? '可达' : item.arriveFlag === 2 ? '不可达' : ''
      }\n原因：${item.reason ? item.reason : ''}`
      utils.copyValue(value)
      console.log('占位：函数 copyValue 未声明')
    },
    dealWidthBillCodes(billCodes) {
      if (!billCodes.trim().length) return []
      const reg = /[;；\n]/g
      return billCodes.split(reg).filter(item => item !== '')
    },
    async searchSop() {
      if (!this.stopForm.expressNo) {
        uni.showToast({
          title: '请选择快递公司',
          icon: 'none',
          duration: 2000
        })
        return
      }
      if (!this.stopForm.address) {
        uni.showToast({
          title: '请输入地址信息',
          icon: 'none',
          duration: 2000
        })
        return
      }
      utils.reportEvent('address_can_receive_search', {})
      const params = {
        expressCode: this.stopForm.expressNo,
        expressName: this.stopForm.expressName,
        multiLineAddress: JSON.stringify(this.dealWidthBillCodes(this.stopForm.address))
      }
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      const res = await canArriveMini(params)
      uni.hideLoading()
      console.log(res)
      if (res.status) {
        if (res.message !== '成功' && res.message !== '请求成功') {
          uni.showToast({
            title: res.message,
            mask: true,
            icon: 'none',
            duration: 2000
          })
        } else {
          uni.showToast({
            title: '查询成功',
            mask: true,
            icon: 'none',
            duration: 2000
          })
        }

        this.showResult = true
        this.resultList = res.result
      } else {
        uni.showToast({
          title: res.message,
          mask: true,
          icon: 'none',
          duration: 2500
        })
      }
    },
    goZtoStop() {
      uni.navigateTo({
        url: `/pagesPackage/stopAddress/cusStopAddress`
      })
    },
    /**
     * 语音解析
     */
    touchVoiceStart() {
      manager.start({
        duration: 60000,
        lang: 'zh_CN'
      })
      this.timer = setInterval(() => {
        this.time++
        if (this.time === 60) {
          clearInterval(this.timer)
          this.time = 0
          this.step = 3
          manager.stop()
        }
      }, 1000)

      this.step = 2
    },
    touchVoiceEnd() {
      clearInterval(this.timer)
      this.step = 3
      manager.stop()
    },
    /**
     * 初始化语音识别回调
     * 绑定语音播放开始事件
     */

    initRecord() {
      manager.onStart = function(res) {
        console.log('onStart', res)
      }
      // 有新的识别内容返回，则会调用此事件
      manager.onRecognize = res => {
        console.log('onRecognize', res)
      }

      // 识别结束事件
      manager.onStop = res => {
        console.log('onStop', res)
        if (res.result) {
          setTimeout(() => {
            this.step = 4
            if (!this.stopForm.address) {
              this.stopForm.address = `${res.result}`
            } else {
              this.stopForm.address = `${this.stopForm.address};${res.result}`
            }
            this.videoShow = false
            // this.form.address = res.result;
          }, 1000)
        } else {
          setTimeout(() => {
            this.step = 5
          }, 1000)
        }
      }

      // 识别错误事件
      manager.onError = res => {
        this.voiceState = `onError${res.msg}`
      }
    },
    /**
     * 图片解析
     */
    photoUpload() {
      utils.reportEvent('address_can_receive_select_photo', {})
      uni.chooseImage({
        count: 1,
        // 默认9
        sizeType: ['compressed'],
        // 可以指定是原图还是压缩图，默认二者都有
        sourceType: ['album', 'camera'],

        // 可以指定来源是相册还是相机，默认二者都有
        success(res) {
          const src = res.tempFilePaths[0]
          uni.navigateTo({
            url: `/pages/components/photoUpdate/photoUpdate?src=${src}`
          })
        }
      })
    },
    // 选择快递公司
    bindPickerChange(e) {
      console.log('picker发送选择改变，携带值为', e.detail.value)
      if (e.detail.value !== 0) {
        utils.reportEvent('address_can_receive_company_change', {})
      }
      this.setData({
        companyIndex: e.detail.value,
        'stopForm.expressNo': this.companyList[e.detail.value].expressNo,
        'stopForm.expressName': this.companyList[e.detail.value].expressName
      })
    },
    /**
     * 选择省市区
     */
    getRegionData() {
      utils.reportEvent('address_can_receive_select_address', {})
      this.$refs.regionRef.showRegion()
    },
    /**
     * 确定省市区选择
     */
    confirmRegion() {
      const region = this.$refs.regionRef.$data
      const province = region.provinceList[region.regionIndex[0]].text
      const city = region.cityList[region.regionIndex[1]].text
      const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]].text : ''
      if (!this.stopForm.address) {
        this.stopForm.address = `${province}${city}${district}`
      } else {
        this.stopForm.address = `${this.stopForm.address};${province}${city}${district}`
      }
      this.$refs.regionRef.hideRegion()
    },

    /**
     * 取消省市区选择
     */
    cancelRegion() {
      // setTimeout(() => {
      // 	this.setData({
      // 		regionVisible: false
      // 	});
      // }, 100);
    }
  }
}
</script>

<style scoped lang="scss">
.stop-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f8fc;
}
.top-tab {
  display: flex;
  align-items: center;
  background-color: #ffffff;
  .top-tab-col {
    width: 50%;
    font-size: 28rpx;
    color: #1f2835;
    text-align: center;
    padding: 22rpx 0;
    position: relative;
    .border {
      position: absolute;
      bottom: 0;
      left: calc(50% - 41rpx);
      width: 82rpx;
      height: 6rpx;
      background: #006aff;
      transform: skewX(-25deg);
      transition: all 500ms ease-in-out;
    }
    &.active {
      font-size: 28rpx;
      font-weight: 600;
      color: #006aff;
    }
  }
}
@keyframes spinning {
  0% {
    transform: rotate(0);
  }

  100% {
    transform: rotate(360deg);
  }
}
.video-pop {
  .content-wrap {
    height: 380rpx;
    display: flex;
    justify-content: center;
    align-items: flex-start;

    .icon-wrap {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .text {
      font-size: 34rpx;
      color: #333;
      text-align: center;
      height: 50rpx;
      line-height: 50rpx;
    }

    .say-wrap {
      .progress-wrap {
        margin-top: 38rpx;
        .icon-address-lines {
          width: 60rpx;
          height: 60rpx;
          background: url('https://fscdn.zto.com/fs41/M0A/7C/DD/CgRReWZrrgCAQw-9AAAB6WfeAy8058.png') center center
            no-repeat;
          background-size: 100% 100%;
        }
      }

      .text {
        margin-top: 55rpx;
        height: 38rpx;
        line-height: 38rpx;
        color: #666;
        font-size: 24rpx;
        text-align: center;

        &.text2 {
          margin-top: 0;
          color: #999;
        }
      }
    }

    .analysising-wrap {
      .progress-wrap {
        margin-top: 38rpx;
        .icon-address-cloud {
          width: 60rpx;
          height: 60rpx;
          background: url('https://fscdn.zto.com/fs41/M02/0E/4B/CgRRbWZrrTyABsD-AAAHDO-Frcw754.png') center center
            no-repeat;
          background-size: 100% 100%;
        }
      }

      .text {
        margin-top: 55rpx;
      }
    }

    .error-wrap {
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;

      .icon-error {
        width: 200rpx;
        height: 140rpx;
        background: url(https://fscdn.zto.com/fs21/M00/89/28/CgRRhWHT2-CALVHfAAAhWxzRxOA134.png) center center no-repeat;
        background-size: 100% 100%;
        margin-top: 60rpx;
      }

      .text {
        margin-top: 70rpx;
      }
    }

    .success-wrap {
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;

      .icon-success {
        width: 150rpx;
        height: 150rpx;
        background: url(https://fscdn.zto.com/fs21/M03/B3/11/CgRRhGHT3ACAFwWnAAAPlMB96dk560.png) center center no-repeat;
        background-size: 100% 100%;
        margin-top: 50rpx;
      }

      .text {
        margin-top: 65rpx;
        color: #0279ff;
      }
    }

    .progress-wrap {
      background: #f8f8f8;
      width: 180rpx;
      height: 180rpx;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      position: relative;

      .progress {
        width: 180rpx;
        height: 180rpx;
        background: url(https://fscdn.zto.com/fs21/M00/93/33/CgRRhWHT8HuAb7joAAAb0ItUnU0625.png) center center no-repeat;
        background-size: 180rpx 180rpx;
        position: absolute;
        left: 0;
        top: 0;
        z-index: 100;
        transform-origin: center center;
        animation: spinning 1s linear infinite;
      }
    }
  }
  .title {
    font-size: 30rpx;
    color: #000000;
    padding: 24rpx;
    text-align: center;
  }
  .circle {
    padding: 24rpx;
    text-align: center;
  }
  .tips1 {
    font-size: 24rpx;
    font-weight: 600;
    color: #000000;
    text-align: center;
  }
  .tips2 {
    font-size: 24rpx;
    color: #999999;
    padding-top: 20rpx;
    text-align: center;
  }
  .bottom {
    padding: 50rpx 46rpx;
    .bottom-btn {
      font-size: 34rpx;
      border-radius: 8rpx;
    }
  }
}
.zto-stop-address {
  height: calc(100vh - 90rpx);
}
.stop-address {
  flex: 1;
  .search-result {
    padding: 20rpx;
    .search-result-title {
      height: 150rpx;
      border-top-left-radius: 24rpx;
      border-top-right-radius: 24rpx;
      padding: 12rpx 28rpx;
      font-size: 28rpx;
      color: #1f2835;
      background: linear-gradient(261deg, #e3f1fb 43%, #ffffff 98%);
    }
    .search-result-list {
      position: relative;
      top: -110rpx;
      .search-result-list-column {
        padding: 32rpx 28rpx;
        background-color: #ffffff;
        margin-bottom: 20rpx;
        border-radius: 24rpx;
        .search-result-address {
          padding-top: 16rpx;
          color: #999da3;
          font-size: 26rpx;
        }
        .search-result-reason {
          padding-top: 16rpx;
          color: #999da3;
          font-size: 26rpx;
          text {
            color: #1f2835;
            font-size: 26rpx;
          }
        }
        .search-result-list-column-header {
          display: flex;
          align-items: center;
          .search-result-status {
            padding: 5rpx 14rpx;
            text-align: center;
            background-color: #fdeaeb;
            border-radius: 4rpx;
            color: #eb2a33;
            font-size: 24rpx;
            &.arrive {
              color: #37c21b;
              background-color: #ebf9e8;
            }
          }
          .search-result-pro {
            padding: 0 8rpx 0 16rpx;
            font-size: 28rpx;
            font-weight: 600;
            color: #1f2835;
          }
          .copy-image {
            width: 28rpx;
            height: 28rpx;
          }
        }
      }
    }
  }
  .search-area {
    background-color: #ffffff;
    margin: 0 20rpx;
    border-radius: 20rpx;
    .address-line {
      display: flex;
      align-items: center;
      .left-icon-line {
        width: 11rpx;
        height: 22rpx;
      }
      .dotted {
        flex: 1;
        height: 2rpx;
        border-bottom: 2rpx dotted #e6e6e6;
      }
    }
  }
  .all-stop-address-info {
    position: fixed;
    left: 20rpx;
    bottom: 60rpx;
    width: 642rpx;
    padding: 30rpx 34rpx;
    background-color: rgba(255, 235, 235, 0.8);
    border-radius: 100rpx;
    box-shadow: 0px 4rpx 20rpx 0px rgba(0, 0, 0, 0.14);
    display: flex;
    align-items: center;
    justify-content: space-between;
    .all-info-right {
      color: #0792f3;
      font-size: 28rpx;
    }
    .all-info-left {
      display: flex;
      align-items: center;
      .location-image {
        width: 60rpx;
        height: 60rpx;
      }
      .all-info-left-text {
        font-size: 32rpx;
        color: #333333;
        padding-left: 8rpx;
      }
    }
  }
  .search-btn-area {
    padding: 28rpx 55rpx;
    .search-btn {
      background-color: #006aff;
      border-radius: 40rpx;
      font-size: 32rpx;
      color: #ffffff;
    }
  }
  .address-detail {
    position: relative;
    .clear-address {
      position: absolute;
      z-index: 99;
      top: 20rpx;
      right: 40rpx;
      width: 40rpx;
      height: 40rpx;
    }
    .address-input {
      width: 650rpx;
      border-radius: 8rpx;
      background-color: #fff;
      padding: 24rpx 32rpx 80rpx 32rpx;
    }
    .func-list {
      position: absolute;
      right: 24rpx;
      width: 686rpx;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      .lineY {
        width: 2rpx;
        height: 40rpx;
        background-color: #dcdcdc;
      }
      .func-column {
        padding-left: 28rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        padding-bottom: 10rpx;
        padding-top: 32rpx;
        &:last-child {
          border: none;
        }
        .func-image {
          width: 28rpx;
          height: 28rpx;
        }
        .func-text {
          padding-left: 8rpx;
          font-size: 28rpx;
          color: #5c626c;
        }
      }
    }
  }
  .info {
    margin: 20rpx 24rpx;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 38rpx 24rpx;
    border-radius: 20rpx;
    background-color: #fff;
    .lable {
      font-size: 28rpx;
      color: #5c626c;
      width: 180rpx;
    }
    .info-right {
      display: flex;
      align-items: center;
      flex: 1;
      .companyPicker {
        width: 100%;
      }
      .right-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .picker {
        font-size: 28rpx;
        color: #1f2835;
        width: 100%;
      }
      .right-icon {
        width: 36rpx;
        height: 36rpx;
      }
    }
  }
}
::v-deep .placeholder32 {
  font-size: 28rpx !important;
  font-weight: normal !important;
  color: #999999 !important;
}
</style>
