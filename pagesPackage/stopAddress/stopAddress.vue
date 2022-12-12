<template>
  <view class="stop-page">
    <view class="tab-zone">
      <view class="tab"
            @tap.native.stop="onTab(1)">
        <text :class="navSelected === 1 ? 'active' : ''">停发区域列表</text>
        <view :class="navSelected === 1 ? 'line active' : 'line'"></view>
      </view>
      <view class="tab"
            @tap.native.stop="onTab(2)">
        <text :class="navSelected === 2 ? 'active' : ''">地址可达性查询</text>
        <view class="line"
              :class="navSelected === 2 ? 'line active' : 'line'"></view>
      </view>
    </view>
    <view class="zto-stop-address"
          v-if="navSelected === 1">
      <zto-stop-address></zto-stop-address>
    </view>
    <view class="stop-address"
          v-if="navSelected === 2">

      <view class="info">
        <text class="lable">快递公司</text>
        <view class="info-right">
          <picker @change="bindPickerChange"
                  class="companyPicker"
                  range-key="expressName"
                  :value="companyIndex"
                  :range="companyList">
            <view class="right-content">
              <view class="picker"
                    :class="stopForm.expressName ? '' : 'placeholder32'">{{ stopForm.expressName ? stopForm.expressName : '请选择快递公司' }}</view>
              <image class="right-icon"
                     src="/pagesPackage/static/image/icn_dropdown.png"></image>
            </view>
          </picker>
        </view>
      </view>
      <view class="address-detail">
        <textarea class="address-input"
                  placeholder="请输入或粘贴地址信息，必须包含省市区和详细地址，多个地址用；或换行隔开（单次最多查询20条）"
                  v-model="stopForm.address"
                  maxlength="-1"
                  placeholder-class="placeholder32"
                  type="text"
                  style="height: 320rpx !important;" />
        <image v-if="stopForm.address"
               src="/pagesPackage/static/image/stopAddress/clear.png"
               class="clear-address"
               @tap="clearAddress"></image>
        <view class="func-list">
          <view class="func-column"
                @tap="getRegionData">
            <image class="func-image"
                   src="/pagesPackage/static/image/stopAddress/address.png"></image>
            <view class="func-text">选地址</view>
          </view>
          <view class="lineY"></view>
          <view class="func-column"
                @tap="photoUpload">
            <image class="func-image"
                   src="/pagesPackage/static/image/stopAddress/tupian.png"></image>
            <view class="func-text">图片识别</view>
          </view>
          <view class="lineY"></view>
          <view class="func-column"
                @tap="showVideo">
            <image class="func-image"
                   src="/pagesPackage/static/image/stopAddress/yuyin.png"></image>
            <view class="func-text">语音识别</view>
          </view>
        </view>
      </view>
      <view class="search-btn-area"><button type="primary"
                class="search-btn"
                @tap="searchSop">查询</button></view>
      <view class="search-result"
            v-if="showResult">
        <view class="search-result-title">查询结果</view>
        <view class="search-result-list">
          <view class="search-result-list-column"
                v-for="(item, index) in resultList"
                :key="index">
            <view class="search-result-list-column-header">
              <view class="search-result-status"
                    :class="item.arriveFlag === 1 ? 'arrive' : ''">
                {{ item.arriveFlag === 0 ? '查询失败' : item.arriveFlag === 1 ? '可达' : item.arriveFlag === 2 ? '不可达' : '' }}
              </view>
              <view class="search-result-pro">{{ item.province }}{{ item.city }}{{ item.county }}</view>
              <image class="copy-image"
                     @tap="copyPro(item)"
                     src="/pagesPackage/static/image/stopAddress/copy.png"></image>
            </view>
            <view class="search-result-address">详细地址：{{ item.detailAddress }}</view>
            <view class="search-result-reason"
                  v-if="item.reason">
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
      <region ref="regionRef"
              :region-txt="regionText"
              @confirmDate="confirmRegion"
              @cancel="cancelRegion"></region>
      <!-- 打印确认弹框 -->
      <van-popup borderStyle="border-radius: 22rpx 22rpx 0 0"
                 :show="videoShow"
                 position="bottom"
                 @close="closeVideoShow"
                 @touchmove.native.stop.prevent="catchtouchmove"
                 custom-class="explain-popup-root">
        <view class="video-pop">
          <view class="title">语音识别</view>
          <view class="content-wrap">
            <view v-if="step === 1"
                  class="say-wrap">
              <view class="icon-wrap">
                <view class="progress-wrap">
                  <view class="icon-address-lines"></view>
                </view>
              </view>
              <view class="text">请依次说出姓名、手机号、省市区详细地址信息</view>
              <view class="text text2">单条语音最长支持60s</view>
            </view>
            <view v-if="step === 2"
                  class="say-wrap">
              <view class="icon-wrap">
                <view class="progress-wrap">
                  <view class="progress"></view>
                  <view class="icon-address-lines"></view>
                </view>
              </view>
              <view class="text">请依次说出姓名、手机号、省市区详细地址信息</view>
              <view class="text text2">单条语音最长支持60s</view>
            </view>
            <view v-if="step === 3"
                  class="analysising-wrap">
              <view class="icon-wrap">
                <view class="progress-wrap">
                  <view class="progress"></view>
                  <view class="icon-address-cloud"></view>
                </view>
              </view>
              <view class="text">正在解析中</view>
            </view>
            <view v-if="step === 4"
                  class="success-wrap">
              <view class="icon-wrap">
                <view class="icon-success"></view>
              </view>
              <view class="text">解析成功</view>
            </view>
            <view v-if="step === 5"
                  class="error-wrap">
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
            <button type="primary"
                    class="bottom-btn"
                    v-if="step === 1"
                    @tap="touchVoiceStart">开始说</button>
            <button type="primary"
                    class="bottom-btn"
                    v-if="step === 2"
                    @tap="touchVoiceEnd">说完了</button>
            <button type="primary"
                    class="bottom-btn"
                    v-if="step === 5"
                    @tap="touchVoiceStart">重新说</button>
          </view>
        </view>
      </van-popup>
    </view>
  </view>

</template>

<script>
import vanPopup from '../../components/popup/index';
import region from '../../components/region/region';
import { list } from '../../service/data.js';
import { canArriveMini } from '../../utils/service';
// import ztoStopAddress from './ztoStopAddress'
const app = getApp();
const plugin = requirePlugin('WechatSI');
const manager = plugin.getRecordRecognitionManager();
const utils = require('../../utils/util');
export default {
  components: {
    vanPopup,
    region
    // ztoStopAddress
  },
  data() {
    return {
      navSelected: 1,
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
    };
  },
  /**
   * 生命周期函数--监听页面加载
   */

  onLoad: function (options) {
    this.initRecord();
  },
  onShow: function () {
    let pages = getCurrentPages();
    let currPage = pages[pages.length - 1];
    if (currPage.data.stopForm.address == undefined || currPage.data.stopForm.address == '') {
    } else {
      this.stopForm.address = currPage.data.stopForm.address;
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
      this.stopForm.address = '';
    },
    showVideo() {
      utils.reportEvent('address_can_receive_select_video', {})
      const that = this;
      uni.getSetting({
        success(res) {
          console.log('getSetting', res)
          if (!res.authSetting['scope.record']) {
            uni.authorize({
              scope: 'scope.record',
              success() {
                console.log('authorize,success')
                that.videoShow = true;
                clearInterval(that.timer);
                that.step = 1;
                that.time = 0;
              },
              fail(err) {
                console.log('fail,openSetting', err)
                uni.showModal({
                  title: '温馨提示',
                  content: '授权使用你的麦克风',
                  cancelText: '拒绝',
                  confirmText: '允许',
                  cancelColor: '#333333',
                  confirmColor: '#3B95FA',
                  success: function (res) {
                    if (res.confirm) {
                      uni.openSetting({
                        success(res) {
                          console.log(res.authSetting);
                          if (res.authSetting['scope.record']) {
                            res.authSetting['scope.record'] = true;
                            that.videoShow = true;
                            clearInterval(that.timer);
                            that.step = 1;
                            that.time = 0;
                          }
                        }
                      });
                    } else if (res.cancel) {
                      //
                    }
                  }
                });
              }
            });
          } else {
            that.videoShow = true;
            clearInterval(that.timer);
            that.step = 1;
            that.time = 0;
          }
        }
      });
    },
    closeVideoShow() {
      this.videoShow = false;
    },
    // 阻止滑动
    catchtouchmove: function () {
      return;
    },
    copyPro(item) {
      const value = `快递公司：${item.expressName}\n省市区：${item.province}${item.city}${item.county}\n详细地址：${item.detailAddress}\n可达情况：${item.arriveFlag === 0 ? '查询失败' : item.arriveFlag === 1 ? '可达' : item.arriveFlag === 2 ? '不可达' : ''
        }\n原因：${item.reason ? item.reason : ''}`;
      utils.copyValue(value);
      console.log('占位：函数 copyValue 未声明');
    },
    dealWidthBillCodes(billCodes) {
      if (!billCodes.trim().length) return [];
      const reg = /[;；\n]/g;
      return billCodes.split(reg).filter(item => item !== '');
    },
    async searchSop() {
      if (!this.stopForm.expressNo) {
        uni.showToast({
          title: '请选择快递公司',
          icon: 'none',
          duration: 2000
        });
        return;
      }
      if (!this.stopForm.address) {
        uni.showToast({
          title: '请输入地址信息',
          icon: 'none',
          duration: 2000
        });
        return;
      }
      utils.reportEvent('address_can_receive_search', {})
      const params = {
        expressCode: this.stopForm.expressNo,
        expressName: this.stopForm.expressName,
        multiLineAddress: JSON.stringify(this.dealWidthBillCodes(this.stopForm.address))
      };
      uni.showLoading({
        title: '加载中...',
        mask: true
      });
      const res = await canArriveMini(params);
      uni.hideLoading();
      console.log(res);
      if (res.status) {
        if (res.message !== '成功' && res.message !== '请求成功') {
          uni.showToast({
            title: res.message,
            mask: true,
            icon: 'none',
            duration: 2000
          });
        } else {
          uni.showToast({
            title: '查询成功',
            mask: true,
            icon: 'none',
            duration: 2000
          });
        }

        this.showResult = true;
        this.resultList = res.result;
      } else {
        uni.showToast({
          title: res.message,
          mask: true,
          icon: 'none',
          duration: 2500
        });
      }
    },
    goZtoStop() {
      uni.navigateTo({
        url: `/pagesPackage/stopAddress/ztoStopAddress`
      });
    },
    /**
     * 语音解析
     */
    touchVoiceStart: function () {
      manager.start({
        duration: 60000,
        lang: 'zh_CN'
      });
      this.timer = setInterval(() => {
        this.time++;
        if (this.time === 60) {
          clearInterval(this.timer);
          this.time = 0;
          this.step = 3;
          manager.stop();
        }
      }, 1000);

      this.step = 2;
    },
    touchVoiceEnd: function () {
      clearInterval(this.timer);
      this.step = 3;
      manager.stop();
    },
    /**
     * 初始化语音识别回调
     * 绑定语音播放开始事件
     */

    initRecord: function () {
      manager.onStart = function (res) {
        console.log('onStart', res);
      };
      //有新的识别内容返回，则会调用此事件
      manager.onRecognize = res => {
        console.log('onRecognize', res);
      };

      // 识别结束事件
      manager.onStop = res => {
        console.log('onStop', res);
        if (res.result) {
          setTimeout(() => {
            this.step = 4;
            if (!this.stopForm.address) {
              this.stopForm.address = `${res.result}`;
            } else {
              this.stopForm.address = `${this.stopForm.address};${res.result}`;
            }
            this.videoShow = false;
            // this.form.address = res.result;
          }, 1000);
        } else {
          setTimeout(() => {
            this.step = 5;
          }, 1000);
        }
      };

      // 识别错误事件
      manager.onError = res => {
        this.voiceState = 'onError' + res.msg;
      };
    },
    /**
     * 图片解析
     */
    photoUpload: function () {
      utils.reportEvent('address_can_receive_select_photo', {})
      uni.chooseImage({
        count: 1,
        // 默认9
        sizeType: ['compressed'],
        // 可以指定是原图还是压缩图，默认二者都有
        sourceType: ['album', 'camera'],

        // 可以指定来源是相册还是相机，默认二者都有
        success(res) {
          const src = res.tempFilePaths[0];
          uni.navigateTo({
            url: '/pages/components/photoUpdate/photoUpdate?src=' + src
          });
        }
      });
    },
    // 选择快递公司
    bindPickerChange: function (e) {
      console.log('picker发送选择改变，携带值为', e.detail.value);
      if (e.detail.value !== 0) {
        utils.reportEvent('address_can_receive_company_change', {})
      }
      this.setData({
        companyIndex: e.detail.value,
        'stopForm.expressNo': this.companyList[e.detail.value].expressNo,
        'stopForm.expressName': this.companyList[e.detail.value].expressName
      });
    },
    /**
     * 选择省市区
     */
    getRegionData: function () {
      utils.reportEvent('address_can_receive_select_address', {})
      this.$refs.regionRef.showRegion();
    },
    /**
     * 确定省市区选择
     */
    confirmRegion: function () {
      const region = this.$refs.regionRef.$data;
      const province = region.provinceList[region.regionIndex[0]]['text'];
      const city = region.cityList[region.regionIndex[1]]['text'];
      const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';
      if (!this.stopForm.address) {
        this.stopForm.address = `${province}${city}${district}`;
      } else {
        this.stopForm.address = `${this.stopForm.address};${province}${city}${district}`;
      }
      this.$refs.regionRef.hideRegion();
    },

    /**
     * 取消省市区选择
     */
    cancelRegion: function () {
      // setTimeout(() => {
      // 	this.setData({
      // 		regionVisible: false
      // 	});
      // }, 100);
    }
  }
};
</script>

<style scoped lang="scss">
.tab-zone {
  display: flex;
  background: #3b95fa;
}
.tab {
  width: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.tab text {
  display: block;
  padding: 0.6rem 0;
  font-size: 32rpx;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.8);
}
.tab text.active {
  font-weight: 600;
  color: #ffffff;
}
.tab .line {
  width: 30%;
  height: 0.2rem;
  background: transparent;
  border-radius: 0.2rem;
}
.tab .line.active {
  background: #ffffff;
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
          background: url("/pagesPackage/static/image/stopAddress/lines.png")
            center center no-repeat;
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
          background: url("/pagesPackage/static/image/stopAddress/cloud.png")
            center center no-repeat;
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
        background: url(https://fscdn.zto.com/fs21/M00/89/28/CgRRhWHT2-CALVHfAAAhWxzRxOA134.png)
          center center no-repeat;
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
        background: url(https://fscdn.zto.com/fs21/M03/B3/11/CgRRhGHT3ACAFwWnAAAPlMB96dk560.png)
          center center no-repeat;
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
        background: url(https://fscdn.zto.com/fs21/M00/93/33/CgRRhWHT8HuAb7joAAAb0ItUnU0625.png)
          center center no-repeat;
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
.stop-address {
  .search-result {
    .search-result-title {
      padding: 0 32rpx 24rpx 32rpx;
      font-size: 32rpx;
      color: #333333;
    }
    .search-result-list {
      padding: 0 20rpx 140rpx 20rpx;
      .search-result-list-column {
        padding: 32rpx;
        background-color: #ffffff;
        margin-bottom: 20rpx;
        border-radius: 8rpx;
        .search-result-address {
          padding-top: 32rpx;
          color: #666666;
          font-size: 32rpx;
        }
        .search-result-reason {
          padding-top: 24rpx;
          color: #666666;
          font-size: 32rpx;
          text {
            color: #333333;
            font-size: 32rpx;
          }
        }
        .search-result-list-column-header {
          display: flex;
          align-items: center;
          .search-result-status {
            padding: 10rpx 0;
            width: 152rpx;
            text-align: center;
            background-color: rgba(250, 81, 81, 0.1);
            border-radius: 8rpx;
            color: #fa5151;
            &.arrive {
              color: #07c160;
              background-color: rgba(7, 193, 96, 0.1);
            }
          }
          .search-result-pro {
            padding: 0 16rpx 0 24rpx;
            font-size: 32rpx;
            font-weight: 600;
            color: #333333;
          }
          .copy-image {
            width: 32rpx;
            height: 32rpx;
          }
        }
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
    padding: 40rpx 20rpx;
    .search-btn {
      background-color: #0792f3;
      border-radius: 8rpx;
      font-size: 34rpx;
      color: #ffffff;
    }
  }
  .address-detail {
    padding: 0 20rpx;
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
      width: 608rpx;
      border-radius: 8rpx;
      background-color: #fff;
      padding: 24rpx 70rpx 100rpx 32rpx;
    }
    .func-list {
      position: absolute;
      left: 20rpx;
      width: 710rpx;
      bottom: 0;
      display: flex;
      align-items: center;
      .lineY {
        width: 2rpx;
        height: 40rpx;
        background-color: #dcdcdc;
      }
      .func-column {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        padding-bottom: 34rpx;
        padding-top: 34rpx;
        &:last-child {
          border: none;
        }
        .func-image {
          width: 40rpx;
          height: 40rpx;
        }
        .func-text {
          padding-left: 16rpx;
          font-size: 28rpx;
          color: #333333;
        }
      }
    }
  }
  .info {
    margin: 20rpx;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 32rpx 40rpx;
    border-radius: 8rpx;
    background-color: #fff;
    .lable {
      font-size: 32rpx;
      color: #333333;
    }
    .info-right {
      display: flex;
      align-items: center;
      .right-content {
        display: flex;
        align-items: center;
      }

      .picker {
        font-size: 32rpx;
        font-weight: bold;
        color: #333333;
      }
      .right-icon {
        width: 36rpx;
        height: 36rpx;
      }
    }
  }
}
/deep/.placeholder32 {
  font-size: 28rpx !important;
  font-weight: normal !important;
  color: #999999 !important;
}
</style>
