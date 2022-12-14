<template>
  <view class="zto-stop-address">
    <view class="tips">以下区域因疫情等因素无法为您提供快递服务，若查询其他区域可使用地址可达性查询，最终请以网点咨询信息为准</view>
    <view class="search">
      <view class="search-area">
        <view class="search-address"
              @tap="getRegionData">
          <view class="search-address-text">{{ address ? address : '按省市区筛选' }}</view>
          <image src="/pagesPackage/static/image/stopAddress/dropdown.png"
                 class="dropdown-image"></image>
        </view>
        <view class="reset-text"
              v-if="address"
              @tap="resetAddress">重置</view>
      </view>

      <!-- 			<view class="download" @tap="download" v-if="address && resultList && resultList.length > 0">
				<image src="/pagesPackage/static/image/stopAddress/download.png" class="download-image"></image>
				<view class="dowload-text">导出</view>
			</view> -->
    </view>
    <!-- 		<view class="updateTime">更新时间：{{ time }}</view> -->

    <view class="search-result"
          v-if="changeList.length > 0">
      <scroll-view style="padding-bottom: 120rpx;"
                   scroll-y="true">
        <view class="search-result-column">
          <uni-collapse ref="collapse"
                        v-model="collapseValue">
            <uni-collapse-item v-for="(item, index) in changeList"
                               :key="index"
                               :border="false"
                               titleBorder="auto"
                               :show-animation="true">
              <template v-slot:title>
                <view class="collapse-title">{{item.label}}<text class="collapse-num">({{item.value.length}})</text></view>
              </template>
              <view class="content">
                <view class="text"
                      v-for="(item2, index2) in item.value"
                      :key="index2">{{ item2.province + ' - ' + item2.city + ' - ' + item2.county }}{{ item2.street ? item2.street : '' }}</view>
              </view>
            </uni-collapse-item>
          </uni-collapse>

        </view>
      </scroll-view>
      <!-- 			<view class="search-result-column" v-for="(item, index) in changeList" :key="index">
				<uni-collapse >
					<uni-collapse-item :title="item.label" :show-animation="true">
						<view class="content" v-for="(item2, index2) in item.value" :key="index2">
							<text class="text">{{ item2.province + ' - ' + item2.city + ' - ' + item2.county }}{{ item2.street }}</text>
						</view>
					</uni-collapse-item>
				</uni-collapse>
			</view> -->

      <!-- <view class="search-result-column" v-for="(item, index) in resultList" :key="index">{{ item.province }}{{ item.city }}{{ item.county }}{{ item.street }}</view> -->
    </view>
    <empty :is-empty="isEmpty"
           textTop="亲，未查询到停发地址"></empty>

    <stop-address-bottom :submitDisable="canCopy"
                         @copyAddress="copyAddress"
                         @downloadNew="downloadNew"></stop-address-bottom>

    <!-- 省-市-区选择弹框 -->
    <region-with-hot ref="regionRef"
                     :region-txt="regionText"
                     @confirmDate="confirmRegion"
                     @cancel="cancelRegion"></region-with-hot>
    <!-- 		<image  class="topImg" :src="imgSrc" mode="widthFix"></image> -->

    <!-- 授权弹窗 -->
    <van-popup :show="authVisible"
               custom-class="popup"
               position="bottom"
               @touchmove.native.stop.prevent="touchmove"
               @close="closeAuthPopup"
               @click-overlay="closeAuthPopup">
      <view class="authPrinterTotol">
        <view class="closePopup"
              @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin"
                open-type="getUserInfo"
                @getuserinfo="getUserInfo"
                lang="zh_CN">
          <image src="/static/images/wxIco.png"
                 class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>
  </view>
</template>

<script>
import vanPopup from '../../components/popup/index';
import regionWithHot from '../../components/region/regionWithHot.vue';
import empty from '../../pages/components/empty/empty';
import stopAddressBottom from '../stopAddressBottom/stopAddressBottom';
import {
  cannotArriveListMini, cannotArriveLimitMini, exportMiniStopArea, getMiniFileUrl, wxGetUserInfo, login, setBuriedPoint,
  miniappLogin,
  wxLogin, limitAddressExportMaxCount
} from '../../utils/service';
const app = getApp();
const plugin = requirePlugin('WechatSI');
const manager = plugin.getRecordRecognitionManager();
const utils = require('../../utils/util');
export default {
  components: {
    vanPopup,
    regionWithHot,
    empty,
    stopAddressBottom
  },
  data() {
    return {
      canCopy: true,
      collapseValue: ['0', '1'],
      isEmpty: true,
      leftCanvas: '-750rpx',
      canvasWidth: '750rpx',
      canvasHeight: '600rpx',
      time: '2022-06-02 16:08:08',
      imgSrc: '',
      style: '',
      placeholderText: '请输入合作网点提供的面单账号',
      address: '',
      regionText: '',
      companyIndex: null,
      allList: [],
      resultList: [],
      changeList: [],
      addressForm: {
        provinceCode: '',
        cityCode: '',
        districtCode: '',
        streetCode: ''
      },
      authVisible: false
    };
  },
  mounted() {
    console.log('mounted')
    if (!this.handleUserAuth()) return false
    // console.log('this.handleUserAuth()', this.handleUserAuth())
    this.getList()
  },
  /**
   * 生命周期函数--监听页面加载
   */

  onLoad: function (options) {
    console.log('onLoad')
    this.getList()
  },
  methods: {
    handleUserAuth: function () {
      console.log('app.globalData.store.getters', app.globalData.store.getters)
      if (!app.globalData.store.getters.mobile) {
        wxGetUserInfo().then((res) => {
          if (!res) {
            this.setData({
              authVisible: true
            });
            return false;
          } else {
            wxLogin()
              .then((res) => miniappLogin(res))
              .then((res) => {
                console.log('miniappLogin', res)
                if (!res) {
                  uni.showModal({
                    title: '温馨提示',
                    content: '登录后才可进行更多操作，请登录',
                    cancelText: '暂不登录',
                    confirmText: '立即登录',
                    cancelColor: '#333333',
                    confirmColor: '#0659EE',
                    success: function (res) {
                      uni.hideLoading();

                      if (res.confirm) {
                        uni.navigateTo({
                          url: '/pages/authorization/authorization'
                        });
                      } else if (res.cancel) {
                        //
                      }
                    }
                  });
                  return false;
                }
                this.getList()
                return true;
              });
          }
        });
        return false;
      }

      return true;
    },
    // 关闭授权弹窗
    closeAuthPopup: function () {
      this.authVisible = false
    },
    /**
     * 微信用户信息授权回调
     */
    getUserInfo: function (e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading();
        this.closeAuthPopup();
        console.log('用户拒绝授权');
        return;
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.onShowClone3389({});
        });
        this.closeAuthPopup();
        let params = {
          eventId: '00002'
        };
        setBuriedPoint(params);
      });
    },
    async downloadNew() {
      utils.reportEvent('stop_address_download', {})
      if (!this.handleUserAuth()) return false
      const result = await limitAddressExportMaxCount({})
      if (!result.status) {
        uni.showToast({
          title: result.message,
          icon: 'none',
          duration: 2000
        });
        return false
      }
      if (this.resultList.length > parseInt(result.result)) {
        uni.showToast({
          title: '数据量过大，建议您使用“一键复制”',
          icon: 'none',
          duration: 2000
        });
        return false
      }
      uni.showLoading({
        title: '生成中...',
        mask: true
      });
      exportMiniStopArea({
        provinceCode: this.addressForm.provinceCode,
        cityCode: this.addressForm.cityCode,
        districtCode: this.addressForm.districtCode,
        streetCode: this.addressForm.streetCode
      }).then(res => {
        if (res.status) {
          //获取图片
          this.getPhotoUrl(res.result)

        } else {
          uni.hideLoading()
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true,
            duration: 2000
          });
        }
      })
    },
    getPhotoUrl(data) {
      //获取图片
      getMiniFileUrl({
        fileKey: data
      }).then(resUrl => {
        if (resUrl.status) {
          uni.hideLoading()
          uni.downloadFile({
            url: resUrl.result,
            success: downloadRes => {
              const url = downloadRes.tempFilePath;
              console.log('url', url)
              uni.saveImageToPhotosAlbum({
                filePath: url,
                success: function (saveRes) {
                  console.log('saveRes', saveRes)
                  uni.showToast({
                    title: '导出成功,请去相册查看',
                    icon: 'none',
                    duration: 2000
                  });
                }
              });
            }
          });
        } else {
          setTimeout(() => {
            this.getPhotoUrl(data)
          }, 500)
        }

      })
    },
    copyAddress() {
      utils.reportEvent('stop_address_copy', {})
      let value = '';
      this.resultList.forEach(item => {
        value += `${item.province}\t${item.city}\t${item.county}\t${item.street}\r\n`
      })
      utils.copyValue(value);
    },
    changeListMethod() {
      console.log(this.resultList)
      this.collapseValue = []
      this.changeList = []
      let prolist = {}
      // if (!this.resultList || this.resultList.length === 0) {
      // 	this.changeList = []
      // 	this.collapseValue = []
      // 	return false
      // }
      this.resultList.forEach(item => {
        if (item.province) {
          if (prolist[item.province]) {
            prolist[item.province].push(item)
          } else {
            prolist[item.province] = []
            prolist[item.province].push(item)
          }
        }

      })
      console.log('prolist', prolist)
      let list = []
      for (let item in prolist) {
        let obj = {
          label: item,
          value: prolist[item]
        }
        list.push(obj)
      }
      console.log('list', list)
      this.changeList = list
      this.canCopy = this.changeList && this.changeList.length > 0 ? false : true
      setTimeout(() => {
        this.collapseValue = this.changeList.map((item, index) => {
          return index.toString()
        })
      }, 500)
      this.$nextTick(() => {

        if (this.changeList && this.changeList.length > 0) {
          this.$refs.collapse.resize()
        }
      })
    },
    resetAddress() {
      this.address = ''
      this.addressForm = {
        provinceCode: '',
        cityCode: '',
        districtCode: '',
        streetCode: ''
      }
      this.getList()
    },
    getList() {
      uni.showLoading({
        title: '加载中...',
        mask: true
      });
      console.log('getList')
      cannotArriveListMini({
        provinceCode: this.addressForm.provinceCode,
        cityCode: this.addressForm.cityCode,
        countyCode: this.addressForm.districtCode,
        streetCode: this.addressForm.streetCode
      }).then(res => {

        if (res.status) {
          // this.allList = res.result.stopList
          this.resultList = res.result.stopList
          this.time = res.result.dateStr
          this.isEmpty = res.result.stopList && res.result.stopList.length > 0 ? true : false
          this.changeListMethod()
          setTimeout(() => {
            uni.hideLoading()
          }, 2000)
        } else {
          uni.hideLoading()
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true,
            duration: 2000
          });
        }
      })
    },
    /**
     * 选择省市区
     */
    getRegionData: function () {
      this.$refs.regionRef.showRegion();
    },
    /**
     * 确定省市区选择
     */
    confirmRegion: function () {
      utils.reportEvent('stop_address_list_change', {})
      const region = this.$refs.regionRef.$data;
      console.log(region)
      console.log(region.ishot, region.hotIndex)
      if (region.ishot) {
        this.address = region.hotList[region.hotIndex]['label'];
        this.$refs.regionRef.hideRegion();
        this.addressForm = {
          provinceCode: region.hotList[region.hotIndex].provinceCode,
          cityCode: region.hotList[region.hotIndex].cityCode,
          districtCode: region.hotList[region.hotIndex].districtCode,
          streetCode: region.hotList[region.hotIndex].streetCode
        }
      } else {
        const province = region.provinceList[region.regionIndex[0]]['text'];
        const city = region.cityList[region.regionIndex[1]]['text'];
        const district = region.districtList && region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';

        this.address = `${province}${city}${district}`;
        this.$refs.regionRef.hideRegion();
        this.addressForm = {
          provinceCode: region.provinceList[region.regionIndex[0]]['value'],
          cityCode: region.cityList[region.regionIndex[1]]['value'],
          districtCode: region.districtList && region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['value'] : '',
          streetCode: ''
        }

      }
      this.getList()
      // this.resultList = this.allList.filter(item => item.province === province && item.city === city && item.county === district);
      // this.isEmpty = this.resultList && this.resultList.length > 0 ? true : false
      // this.$refs.regionRef.hideRegion();
      // this.changeListMethod()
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
.authPrinterTotol {
  width: 100%;
  /* margin: 0 auto 10px; */
  background-color: #fff;
  position: relative;
  padding-top: 80rpx;
  text-align: center;
  overflow: hidden;
}

.closePopup {
  position: absolute;
  right: 20rpx;
  top: 20rpx;
  font-size: 60rpx;
  padding: 0 25rpx;
  color: #ccc;
}

.authText {
  font-size: 36rpx;
  color: #333333;
  margin: 30rpx 0;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  background: #00bd64;
  color: #fff;
  margin: 50rpx auto 80rpx;
}

.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}
.zto-stop-address {
  // .fixed-foot {
  //   position: fixed;
  //   bottom: 0;
  //   left: 0;
  //   width: 100%;
  //   background: #ffffff;
  //   box-shadow: 0px -4px 10px 0px rgba(0, 0, 0, 0.08);
  //   .bottom-button {
  //     padding: 20rpx 100rpx 40rpx 100rpx;
  //     display: flex;
  //     align-items: center;
  //     .copy-btn {
  //       background-color: #ffffff;
  //       border: 1rpx solid #0659ee;
  //       color: #0659ee;
  //       font-size: 34rpx;
  //     }
  //     button {
  //       width: 240rpx;
  //       height: 80rpx;
  //       line-height: 80rpx;
  //     }
  //   }
  // }

  .exportBox {
    width: 100%;
    position: relative;
    .watermarkBox {
      position: absolute;
      width: 100%;
      height: 800rpx;
      background-color: transparent;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .watermarkCell {
      background-color: transparent;
      width: 100%;
      opacity: 0.6;
      color: #b7b7b7;
      font-size: 28rpx;
      height: 200rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      transform: rotate(-30deg);
      letter-spacing: 2rpx;
    }
    .tableTr {
      display: flex;
      align-items: center;
      height: 100rpx;
    }
    .tableTh {
      background-color: #eceff4;
      display: flex;
      height: 100rpx;
      align-items: center;
    }
    .province {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 150rpx;
      text-align: center;
    }
    .city {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 80rpx;
      text-align: center;
    }
    .county {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 80rpx;
      text-align: center;
    }
    .street {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 150rpx;
      text-align: center;
    }
    .expressName {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 80rpx;
      text-align: center;
    }
    .arriveFlagStr {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      width: 80rpx;
      text-align: center;
    }
    .reason {
      font-size: 20rpx;
      color: #333333;
      height: 70rpx;
      text-align: center;
      flex: 1;
    }
    .exportWrap {
      position: relative;
      width: 100%;
    }
    .topImg {
      width: 100%;
      display: block;
    }
    .bottomImg {
      width: 100%;
      display: block;
    }
    .topTime {
      position: absolute;
      top: 150rpx;
      left: 0;
      right: 0;
      color: #fff;
      font-size: 24rpx;
      text-align: center;
    }
    .watermarkCell {
      opacity: 0.6;
      color: #b7b7b7;
      font-size: 24rpx;
      height: calc(100% / 3);
      display: flex;
      align-items: center;
      justify-content: center;
      transform: rotate(-30deg);
      letter-spacing: 2rpx;
    }
    .watermarkWrap {
      pointer-events: none;
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: 1;
    }
  }
  .search-result {
    .search-result-column {
      padding: 20rpx;
      border-radius: 16rpx;
      /deep/ .uni-collapse-item {
        border-radius: 16rpx;
        background-color: #fff;
        margin: 10rpx 0;
      }
      /deep/ .uni-collapse {
        border-radius: 16rpx;
        background-color: transparent;
      }
      /deep/ .uni-collapse-item__title.uni-collapse-item-border {
        border-bottom-color: transparent;
      }
      /deep/ .uni-collapse-item__title.is-open {
        border-bottom: 1px solid #ebeef5;
      }
      .collapse-title {
        padding: 20rpx;
        font-size: 28rpx;
        font-weight: bold;
        .collapse-num {
          color: #fa5151;
          padding-left: 10rpx;
        }
      }
      .content {
        padding: 10rpx 20rpx;
        .text {
          padding: 10rpx 0;
          font-size: 32rpx;
        }
      }
      font-size: 32rpx;
      color: #333333;
    }
  }
  .updateTime {
    color: #666666;
    font-size: 24rpx;
    padding: 0 24rpx 20rpx 24rpx;
  }
  .tips {
    background-color: #fff3dd;
    padding: 16rpx 32rpx;
    font-size: 24rpx;
    color: #ffa900;
  }
  .search {
    padding: 24rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .search-area {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      .reset-text {
        color: #3f98f9;
        font-size: 28rpx;
        padding-left: 30rpx;
      }
    }
    .download {
      display: flex;
      align-items: center;
      .download-image {
        width: 30rpx;
        height: 30rpx;
      }
      .dowload-text {
        color: #666666;
        font-size: 28rpx;
        padding-left: 10rpx;
      }
    }
    .search-address {
      display: flex;
      align-items: center;
      padding: 12rpx 10rpx 12rpx 20rpx;
      border-radius: 8rpx;
      border: 1rpx solid #dbdcdd;
      .search-address-text {
        color: #333333;
        font-size: 28rpx;
        max-width: 380rpx;
        overflow: hidden;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 1;
      }
      .dropdown-image {
        width: 48rpx;
        height: 24rpx;
      }
    }
  }
}
</style>
