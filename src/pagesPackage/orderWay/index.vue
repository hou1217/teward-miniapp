<template>
  <view class="express-detail">
    <map
      style="width: 750rpx; height: 50vh;"
      :latitude="latitude"
      :longitude="longitude"
      :scale="scale"
      :markers="markers"
      :include-points="points"
      :polyline="polyline"
      :rotate="0"
    >
    </map>
    <view v-if="expressInfo" class="express-company">
      <view class="express-company-column">
        <view class="express-company-column-left">
          <image :src="expressList[options.expressNo]" class="express-company-image"></image>
          <view class="express-status-info">
            <view v-if="!expressNull" class="express-status hasExpress">{{ expressInfo.traces[0].scanType }}</view>
            <view v-else class="express-status"
              ><text style="color: #0659EE;padding-right: 20rpx;">待揽收</text>暂无物流详情</view
            >
            <view class="express-name">快递公司：{{ expressNameList[options.expressNo] || '' }}</view>
          </view>
        </view>
        <view class="express-company-column-right">
          <button class="share-btn" :plain="true" open-type="share">
            <image
              src="https://fscdn.zto.com/fs41/M00/0B/7B/CgRRbWZroGOASaDnAAAD4m_ffa0158.png"
              class="share-image"
            ></image>
            <text class="share-text">分享</text>
          </button>
        </view>
      </view>
    </view>
    <view
      v-if="expressInfo"
      class="express-info"
      :class="showMore ? 'all' : ''"
      @touchend="moveEnd"
      @touchstart="moveStart"
    >
      <view v-if="!showMore" class="express-info-header">
        <view class="express-info-expressNo" @tap.stop="copyValue(options.billCode)">
          <text class="expressNo">运单号：{{ options.billCode || '' }}</text>
          <image class="copy" src="https://fscdn.zto.com/fs41/M03/0E/53/CgRRbWZrrWOABpK1AAABht5MBKQ458.png"></image>
        </view>
      </view>
      <view v-if="!showMore && expressInfo.receiverAddress && expressInfo.senderAddress" class="express-address">
        <text class="express-address-text">{{ expressInfo.senderAddress.city }}</text>
        <image
          class="express-address-image"
          src="https://fscdn.zto.com/fs41/M07/7B/6D/CgRReWZrp1qAWFHAAAADT3c-k2w226.png"
        ></image>
        <text class="express-address-text">{{ expressInfo.receiverAddress.city }}</text>
      </view>
      <scroll-view
        class="scroll-detail"
        :scroll-y="true"
        :upper-threshold="0"
        @scroll.stop="detailScroll"
        @scrolltolower.stop="detailLower"
        @scrolltoupper.stop="hiddenMoreDetail"
      >
        <view ref="expressInfoDetail" class="express-info-detail">
          <view v-if="expressNull" class="express-info-detail-null">
            <image
              class="null-image"
              src="https://fscdn.zto.com/fs41/M00/7A/3A/CgRReWZrol6AZFGbAABDulVVt50987.png"
            ></image>
            <view class="null-text">暂无物流详情</view>
          </view>
          <view
            v-for="(item, index) in expressInfo.traces"
            v-else
            :key="index"
            class="express-info-detail-column"
            :class="index === 0 ? 'active' : ''"
          >
            <view class="express-info-detail-time">{{ item.scanDate }}</view>
            <view class="express-info-detail-content">
              <view class="express-info-detail-icon">
                <image
                  v-if="getExpressImage(item, index)"
                  class="express-info-detail-image"
                  :src="getExpressImage(item, index)"
                ></image>
                <view v-else class="point" :class="index === 0 ? 'active' : ''"></view>
              </view>
              <view class="express-info-detail-content">
                <view class="express-info-detail-status">{{ item.scanType }}</view>
                <view class="express-info-detail-desc">{{ item.desc }}</view>
              </view>
            </view>
          </view>
        </view>
      </scroll-view>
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
import vanPopup from '@/components/popup/index'
import { wxGetUserInfo, login } from '../../utils/service'
import { getTraceInfo } from '@/api/print/print'
import { getTrackNodeByBillCodeList } from '@/api/orderWay/orderWay'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

const utils = require('../../utils/util')
const QQMapWX = require('../../utils/qqmap-wx-jssdk.min.js')

// 地图自动缩放
const autoScale = mapData => {
  console.log(mapData)
  var retScale = 10
  var distance = mapData.result.routes[0].distance
  if (distance > 2400 * 1000) {
    retScale = 3
  } else if (distance > 1000 * 1000 && distance <= 2400 * 1000) {
    retScale = 4
  } else if (distance > 200 * 1000 && distance <= 1000 * 1000) {
    retScale = 5
  } else if (distance > 100 * 1000 && distance <= 200 * 1000) {
    retScale = 6
  } else if (distance > 50 * 1000 && distance <= 100 * 1000) {
    retScale = 7
  } else if (distance > 30 * 1000 && distance <= 50 * 1000) {
    retScale = 8
  } else if (distance > 20 * 1000 && distance <= 30 * 1000) {
    retScale = 9
  } else if (distance > 10 * 1000 && distance <= 20 * 1000) {
    retScale = 10
  } else if (distance > 5 * 1000 && distance <= 10 * 1000) {
    retScale = 11
  } else if (distance > 2 * 1000 && distance <= 5 * 1000) {
    retScale = 12
  } else if (distance > 1000 && distance <= 2 * 1000) {
    retScale = 13
  } else if (distance > 500 && distance <= 1000) {
    retScale = 14
  } else if (distance > 200 && distance <= 500) {
    retScale = 15
  } else if (distance > 100 && distance <= 200) {
    retScale = 16
  } else if (distance > 50 && distance <= 100) {
    retScale = 17
  } else if (distance > 25 && distance <= 50) {
    retScale = 18
  }
  return retScale
}
export default {
  components: {
    PrivacyPop,
    vanPopup
  },
  data() {
    return {
      authVisible: false,
      expressList: {
        ZTO: 'https://fscdn.zto.com/fs41/M07/7C/3F/CgRReWZrqz2AXLMuAAA0GOrnxCU490.png',
        YD: 'https://fscdn.zto.com/fs41/M00/0D/B0/CgRRbWZrqoOAYWGBAAAs7UsFRzw254.png',
        YUNDA: 'https://fscdn.zto.com/fs41/M00/0D/B0/CgRRbWZrqoOAYWGBAAAs7UsFRzw254.png',
        ST: 'https://fscdn.zto.com/fs41/M08/7C/09/CgRReWZrqkOAPV_oAAAf8i5h0xQ302.png',
        STO: 'https://fscdn.zto.com/fs41/M08/7C/09/CgRReWZrqkOAPV_oAAAf8i5h0xQ302.png',
        SF: 'https://fscdn.zto.com/fs41/M06/0D/95/CgRRbWZrqgGAMVxIAAAi8ybglKA725.png',
        ZJS: 'https://fscdn.zto.com/fs41/M00/0D/D0/CgRRbWZrqxSARRZKAAA15Kupx_w832.png',
        BEST: 'https://fscdn.zto.com/fs41/M02/0D/50/CgRRbWZrqL6AcYAVAAAxOVonvOc982.png',
        HTKY: 'https://fscdn.zto.com/fs41/M02/0D/50/CgRRbWZrqL6AcYAVAAAxOVonvOc982.png',
        EMS: 'https://fscdn.zto.com/fs41/M0B/7B/F1/CgRReWZrqdGAXe5SAAAg2jrUGOU705.png',
        YT: 'https://fscdn.zto.com/fs41/M06/7C/27/CgRReWZrqs2AfSvoAAAwS_7V6Bo533.png',
        YTO: 'https://fscdn.zto.com/fs41/M06/7C/27/CgRReWZrqs2AfSvoAAAwS_7V6Bo533.png',
        JD: 'https://fscdn.zto.com/fs21/M03/FF/36/CgRRhWO-YtWAJTq8AAAyq2q__GI624.png',
        JT: 'https://fscdn.zto.com/fs41/M07/26/2C/CgRReWO-Yw-AY9OYAAAWxVFmVeA333.png',
        TT: 'https://fscdn.zto.com/fs41/M04/26/3B/CgRReWO-Yy6AH5hVAAAfFYCjO-U850.png',
        DBWL: 'https://fscdn.zto.com/fs41/M0A/D1/CA/CgRRbWO-YvaALLnSAAAecV8tTKo253.png',
        DNWL: 'https://fscdn.zto.com/fs21/M01/C3/EA/CgRRhGO-Yv-AKCFNAAAg3o9xPcI151.png',
        FWSY: 'https://fscdn.zto.com/fs21/M00/C3/EA/CgRRhGO-YweANyrOAAAivnHwCqs091.png',
        KYSY: 'https://fscdn.zto.com/fs41/M06/D1/DA/CgRRbWO-YxaAJ-KGAAAnaa6WAf4254.png',
        SNWL: 'https://fscdn.zto.com/fs21/M03/C3/EA/CgRRhGO-YyaAPThcAAAqSzk7MMc002.png',
        SURE: 'https://fscdn.zto.com/fs41/M06/D1/DE/CgRRbWO-Yx-ACKQqAAAm81NpJcE148.png',
        XFWL: 'https://fscdn.zto.com/fs21/M01/C3/EA/CgRRhGO-YzeACjCGAAAfdkWt0UY148.png',
        YCKY: 'https://fscdn.zto.com/fs21/M00/C3/EA/CgRRhGO-Yz-ALmhKAAAeVmDe1oc180.png',
        YSKD: 'https://fscdn.zto.com/fs41/M00/26/46/CgRReWO-Y0eALPTDAAAqg2-NGx4601.png',
        ZYKD: 'https://fscdn.zto.com/fs21/M01/FF/37/CgRRhWO-Y1yAH_ohAAAnKPBBBMI352.png',
        ZTOLL: 'https://fscdn.zto.com/fs21/M02/FF/37/CgRRhWO-Y1aAXeu_AAAoX-Z3kUQ320.png',
        YZKDBG: 'https://fscdn.zto.com/fs41/M0A/D1/F4/CgRRbWO-Y06AEyT9AAAkypJ5Uts092.png'
      },
      expressNameList: {
        JD: '京东快递',
        JT: '极兔速递',
        SF: '顺丰快递',
        ST: '申通快递',
        TT: '天天快递',
        YD: '韵达快递',
        YT: '圆通快递',
        EMS: 'EMS',
        GTO: '国通快递',
        STO: '申通快递',
        YTO: '圆通快递',
        ZJS: '宅急送',
        ZTO: '中通快递',
        BEST: '百世快递',
        DBWL: '德邦快递',
        DNWL: '丹鸟物流',
        FWSY: '丰网速运',
        KYSY: '跨越速运',
        SNWL: '苏宁物流',
        SURE: '速尔快递',
        XFWL: '信丰物流',
        YCKY: '远成快运',
        YSKD: '优速快递',
        ZYKD: '众邮快递',
        ZTOLL: '中通冷链',
        YZKDBG: '邮政快递包裹'
      },
      // 本机环境
      uniqueId: '',
      billCode: '',
      url: '',
      isShareAgain: false,
      markers: [],
      polyline: [],
      points: [],
      options: {},
      showMore: false,
      expressNull: true,
      expressInfo: {},
      startPoint: {},
      endPoint: {},
      startPoint2: {},
      endPoint2: {},
      scale: 4,
      latitude: '',
      longitude: '',
      startY: ''
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.options = options
    console.log('------orderWay options------', options)
    // this.buildMakerAndLine({
    // 	receiverAddress: {
    // 	    area: "昆山市",
    // 	    address: "花桥镇远国路88号",
    // 	    city: "苏州市",
    // 	    telnumber: "",
    // 	    prov: "江苏省",
    // 	    linkman: ""
    // 	},
    // 	senderAddress: {
    // 	    area: "宝山区",
    // 	    address: "祁连山路122号",
    // 	    city: "上海市",
    // 	    telnumber: "",
    // 	    prov: "上海",
    // 	    linkman: ""
    // 	},
    // 	expressNo: "",
    // 	traces: [
    // 	    {
    // 			scanType: "",
    // 	        desc: "",
    // 	        scanDate: ""
    // 		}
    // 	],
    // 	billCode: ""
    // })
  },
  async onShow() {
    const loginRes = await this.$handleUserLogin()
    if (!loginRes) return
    this.getTrace()
  },
  onShareAppMessage(ops) {
    const url = `/pagesPackage/orderWay/index?billCode=${this.options.billCode}&expressNo=${this.options.expressNo}&phone=${this.options.phone}`
    return {
      title: `运单号：${this.options.billCode}`,
      path: url,
      imageUrl: 'https://fscdn.zto.com/fs8/M01/65/A7/CgRUnWOX7fOAUDk-AAoVvl2Kyn8844.png',
      success(res) {
        console.log('res', res)
      }
    }
  },
  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {},
  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {},
  methods: {
    touchmove(e) {},
    detailScroll(e) {},
    moveStart(e) {
      this.startY = e.changedTouches[0].clientY
    },
    moveEnd(e) {
      if (this.expressNull) return
      if (this.startY - e.changedTouches[0].clientY > 20) {
        this.showMore = true
      } else if (e.changedTouches[0].clientY - this.startY > 20) {
        uni
          .createSelectorQuery()
          .in(this)
          .select('.express-info-detail')
          .boundingClientRect(data => {
            console.log(`得到布局位置信息${JSON.stringify(data)}`)
            console.log(`节点离页面顶部的距离为${data.top}`)
            if (data.top === 1) {
              this.showMore = false
            }
          })
          .exec()
      }
    },

    /**
     * 获取用户信息
     */
    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        console.log('用户拒绝授权')
        return
      } // 登录

      login().then(() => {
        this.onShowClone3389({})
        wxGetUserInfo().then(() => {
          this.onShowClone3389({})
        })
        this.closeAuthPopup() // 数据埋点
      })
    },

    /**
     * 关闭授权弹窗
     */
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },
    getExpressImage(item, index) {
      if (item.scanType === '待揽收') {
        if (index === 0) {
          return 'https://fscdn.zto.com/fs41/M08/7A/4D/CgRReWZros2AJXyUAAAFsnEOL4c153.png'
        }
        return 'https://fscdn.zto.com/fs41/M08/79/16/CgRReWZrmtSAMN-OAAAFTmSz8fc731.png'
      }
      if (item.scanType === '运输中' || item.scanType === '退件-运输中') {
        if (index === 0) {
          return 'https://fscdn.zto.com/fs41/M0B/0B/DB/CgRRbWZroouATeGyAAAD7VhQB_s473.png'
        }
        return 'https://fscdn.zto.com/fs41/M0B/7A/57/CgRReWZrowKADkHVAAAEgaut7y8807.png'
      }
      if (item.scanType === '派件中') {
        if (index === 0) {
          return 'https://fscdn.zto.com/fs41/M05/79/86/CgRReWZrngaAWFQyAAAEmrLZ4Hg380.png'
        }
        return 'https://fscdn.zto.com/fs41/M00/7A/60/CgRReWZrozWAVOkOAAAFHzX4y1I109.png'
      }
      if (item.scanType === '待取件') {
        if (index === 0) {
          return 'https://fscdn.zto.com/fs41/M0A/0C/C6/CgRRbWZrphuAPmJzAAADpBQRqhg248.png'
        }
        return 'https://fscdn.zto.com/fs41/M07/7B/1F/CgRReWZrpdaAK4gQAAAEJSPZEaU302.png'
      }
      if (item.scanType === '已签收' || item.scanType === '退件-已签收') {
        if (index === 0) {
          return 'https://fscdn.zto.com/fs41/M05/79/20/CgRReWZrmx2AZeD-AAAD6kTfWnI302.png'
        }
        return 'https://fscdn.zto.com/fs41/M08/79/C1/CgRReWZrn5mALG9dAAAEWahD7Yo902.png'
      }
      return false
    },
    async getTrace() {
      uni.showLoading()
      const res = await getTraceInfo({
        billCode: this.options.billCode,
        expressNo: this.options.expressNo,
        phone: this.options.phone
      })
      uni.hideLoading()
      if (res.status) {
        const express = { ...res.result }

        if (!res.result.traces || (res.result.traces && res.result.traces.length === 0)) {
          this.expressNull = true
          this.buildMakerAndLine(res.result)
        } else {
          this.expressNull = false
          if (res.result.traces[0].scanType === '运输中') {
            this.buildMakerAndLine2(res.result)
          } else {
            this.buildMakerAndLine(res.result)
          }
          // if (express.expressNo === 'SF') {
          // 	express.traces = express.traces.reverse()
          // }
        }
        this.expressInfo = express
      } else {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
      }
    },
    detailLower(e) {
      console.log('lower')
      console.log(e)
    },
    hiddenMoreDetail(e) {
      console.log('hidden')
      console.log(e)
      this.showMore = false
    },
    showMoreDetail(e) {
      console.log('show')
      console.log(e)
      if (this.expressNull) return
      if (e.target.offsetTop > 25) {
        this.showMore = true
      } else {
        this.showMore = false
      }
    },
    copyValue(value) {
      utils.copyValue(value)
      console.log('占位：函数 copyValue 未声明')
    },
    buildMakerAndLine2(mapData) {
      if (!mapData.senderAddress) return
      var senderAddress = mapData.senderAddress.prov + mapData.senderAddress.city + mapData.senderAddress.area

      var markers = []

      // // 实例化API核心类
      // var qqmapsdk = new QQMapWX({
      //   key: 'PXRBZ-7OARQ-Y7X54-GTARQ-DBCDS-WLFP3' // 必填
      // })

      var that = this
      getTrackNodeByBillCodeList({
        billCode: mapData.billCode
      }).then(res => {
        console.log('getTrackNodeByBillCodeList====', res)
        if (res.status) {
          const sender = res.result.filter(item => item.nodeType === 1)
          const receiver = res.result.filter(item => item.nodeType === 2)
          that.setData({
            // 获取返回结果，放到markers及poi中，并在地图展示
            startPoint: {
              latitude: sender[0].lat,
              longitude: sender[0].lng
            }
          })
          markers.push({
            id: 0,
            title: '1',
            latitude: sender[0].lat,
            longitude: sender[0].lng,
            iconPath: 'https://libs.zto.cn/app/ztzs/imgs/smApp-img/icon_wd.png', // 图标路径
            width: 29,
            height: 29,
            callout: {
              // 可根据需求是否展示经纬度
              content: mapData.senderAddress.city,
              fontSize: 14,
              color: '#ffffff',
              bgColor: '#0659EE',
              padding: 4,
              borderRadius: 4,
              display: 'ALWAYS'
            }
          })
          if (receiver && receiver.length > 0) {
            // 根据地址解析在地图上标记解析地址位置
            that.setData({
              // 获取返回结果，放到markers及poi中，并在地图展示
              endPoint: {
                latitude: receiver[0].lat,
                longitude: receiver[0].lng
              }
            })
            markers.push({
              id: 1,
              title: '2',
              latitude: receiver[0].lat,
              longitude: receiver[0].lng,
              iconPath: 'https://libs.zto.cn/app/ztzs/imgs/smApp-img/icon_wd.png', // 图标路径
              width: 29,
              height: 29,
              callout: {
                // 可根据需求是否展示经纬度
                content: mapData.receiverAddress.city,
                fontSize: 14,
                color: '#ffffff',
                bgColor: '#0659EE',
                padding: 4,
                borderRadius: 4,
                display: 'ALWAYS'
              }
            })
          }
        }
      })
      // 调用地址解析接口
      // qqmapsdk.geocoder({
      //   // 获取表单传入地址
      //   address: senderAddress, // 地址参数，例：固定地址，address: '北京市海淀区彩和坊路海淀西大街74号'
      //   success(res) {
      //     // 成功后的回调
      //     var res = res.result
      //     var latitude = res.location.lat
      //     var longitude = res.location.lng
      //
      //     // 根据地址解析在地图上标记解析地址位置
      //     that.setData({
      //       // 获取返回结果，放到markers及poi中，并在地图展示
      //       startPoint: {
      //         latitude,
      //         longitude
      //       }
      //     })
      //     markers.push({
      //       id: 0,
      //       title: res.title,
      //       latitude,
      //       longitude,
      //       iconPath: 'https://libs.zto.cn/app/ztzs/imgs/smApp-img/icon_wd.png', // 图标路径
      //       width: 29,
      //       height: 29,
      //       callout: {
      //         // 可根据需求是否展示经纬度
      //         content: mapData.senderAddress.city,
      //         fontSize: 14,
      //         color: '#ffffff',
      //         bgColor: '#0659EE',
      //         padding: 4,
      //         borderRadius: 4,
      //         display: 'ALWAYS'
      //       }
      //     })
      //     var nowAddress =
      //       mapData.traces[0].address.prov + mapData.traces[0].address.city + mapData.traces[0].address.area
      //     var receiverAddress = mapData.receiverAddress
      //       ? mapData.receiverAddress.prov + mapData.receiverAddress.city + mapData.receiverAddress.area
      //       : ''
      //     if (
      //       !mapData.traces[0].address.prov ||
      //       !mapData.traces[0].address.city ||
      //       nowAddress === senderAddress ||
      //       nowAddress === receiverAddress
      //     ) {
      //       if (!mapData.receiverAddress) {
      //         that.setData({
      //           latitude,
      //           longitude,
      //           markers
      //         })
      //         return false
      //       }
      //       // 调用地址解析接口
      //       qqmapsdk.geocoder({
      //         // 获取表单传入地址
      //         address: receiverAddress, // 地址参数，例：固定地址，address: '北京市海淀区彩和坊路海淀西大街74号'
      //         success(resp) {
      //           // 成功后的回调
      //           var resp = resp.result
      //           var latitude = resp.location.lat
      //           var longitude = resp.location.lng
      //
      //           // 根据地址解析在地图上标记解析地址位置
      //           that.setData({
      //             // 获取返回结果，放到markers及poi中，并在地图展示
      //             endPoint: {
      //               latitude,
      //               longitude
      //             }
      //           })
      //           markers.push({
      //             id: 1,
      //             title: resp.title,
      //             latitude,
      //             longitude,
      //             iconPath: 'https://libs.zto.cn/app/ztzs/imgs/smApp-img/icon_wd.png', // 图标路径
      //             width: 29,
      //             height: 29,
      //             callout: {
      //               // 可根据需求是否展示经纬度
      //               content: mapData.receiverAddress.city,
      //               fontSize: 14,
      //               color: '#ffffff',
      //               bgColor: '#0659EE',
      //               padding: 4,
      //               borderRadius: 4,
      //               display: 'ALWAYS'
      //             }
      //           })
      //           qqmapsdk.direction({
      //             mode: 'driving', // 可选值：'driving'（驾车）、'walking'（步行）、'bicycling'（骑行），不填默认：'driving',可不填
      //             // from参数不填默认当前地址
      //             from: {
      //               latitude: that.startPoint.latitude,
      //               longitude: that.startPoint.longitude
      //             },
      //             to: {
      //               latitude: that.endPoint.latitude,
      //               longitude: that.endPoint.longitude
      //             },
      //             success(response) {
      //               var ret = response
      //               console.log(ret.result.routes[0].polyline)
      //               var coors = ret.result.routes[0].polyline
      //               var pl = []
      //               // 坐标解压（返回的点串坐标，通过前向差分进行压缩）
      //               var kr = 1000000
      //               for (var i = 2; i < coors.length; i++) {
      //                 coors[i] = Number(coors[i - 2]) + Number(coors[i]) / kr
      //               }
      //               // 将解压后的坐标放入点串数组pl中
      //               for (var i = 0; i < coors.length; i += 2) {
      //                 pl.push({
      //                   latitude: coors[i],
      //                   longitude: coors[i + 1]
      //                 })
      //               }
      //               // 设置polyline属性，将路线显示出来,将解压坐标第一个数据作为起点
      //               that.setData({
      //                 latitude: pl[0].latitude,
      //                 longitude: pl[0].longitude,
      //                 polyline: [
      //                   {
      //                     points: pl,
      //                     color:
      //                       !mapData.traces[0].address.prov ||
      //                       !mapData.traces[0].address.city ||
      //                       nowAddress === senderAddress
      //                         ? '#BDBDBD'
      //                         : '#027AFF',
      //                     width: 4
      //                   }
      //                 ],
      //                 startPoint: that.startPoint,
      //                 endPoint: that.endPoint,
      //                 // includePoints: {
      //                 //   padding: [100],
      //                 //   points: pl
      //                 // },
      //                 markers,
      //                 scale: autoScale(response)
      //               })
      //             }
      //           })
      //         }
      //       })
      //     } else {
      //       // 调用地址解析接口
      //       qqmapsdk.geocoder({
      //         // 获取表单传入地址
      //         address: nowAddress, // 地址参数，例：固定地址，address: '北京市海淀区彩和坊路海淀西大街74号'
      //         success(resp) {
      //           // 成功后的回调
      //           var resp = resp.result
      //           var latitude = resp.location.lat
      //           var longitude = resp.location.lng
      //
      //           // 根据地址解析在地图上标记解析地址位置
      //           that.setData({
      //             // 获取返回结果，放到markers及poi中，并在地图展示
      //             endPoint: {
      //               latitude,
      //               longitude
      //             },
      //             startPoint2: {
      //               latitude,
      //               longitude
      //             }
      //           })
      //           markers.push({
      //             id: 1,
      //             title: resp.title,
      //             latitude,
      //             longitude,
      //             iconPath: 'https://libs.zto.cn/app/ztzs/imgs/smApp-img/icon_wd.png', // 图标路径
      //             width: 29,
      //             height: 29,
      //             callout: {
      //               // 可根据需求是否展示经纬度
      //               content: mapData.traces[0].address.city,
      //               fontSize: 14,
      //               color: '#ffffff',
      //               bgColor: '#0659EE',
      //               padding: 4,
      //               borderRadius: 4,
      //               display: 'ALWAYS'
      //             }
      //           })
      //           qqmapsdk.direction({
      //             mode: 'driving', // 可选值：'driving'（驾车）、'walking'（步行）、'bicycling'（骑行），不填默认：'driving',可不填
      //             // from参数不填默认当前地址
      //             from: {
      //               latitude: that.startPoint.latitude,
      //               longitude: that.startPoint.longitude
      //             },
      //             to: {
      //               latitude: that.endPoint.latitude,
      //               longitude: that.endPoint.longitude
      //             },
      //             success(response) {
      //               var ret = response
      //               var coors = ret.result.routes[0].polyline
      //               var pl = []
      //               // 坐标解压（返回的点串坐标，通过前向差分进行压缩）
      //               var kr = 1000000
      //               for (var i = 2; i < coors.length; i++) {
      //                 coors[i] = Number(coors[i - 2]) + Number(coors[i]) / kr
      //               }
      //               // 将解压后的坐标放入点串数组pl中
      //               for (var i = 0; i < coors.length; i += 2) {
      //                 pl.push({
      //                   latitude: coors[i],
      //                   longitude: coors[i + 1]
      //                 })
      //               }
      //
      //               // 设置polyline属性，将路线显示出来,将解压坐标第一个数据作为起点
      //               that.setData({
      //                 latitude: pl[0].latitude,
      //                 longitude: pl[0].longitude,
      //                 polyline: [
      //                   {
      //                     points: pl,
      //                     color: '#027AFF',
      //                     width: 4
      //                   }
      //                 ],
      //                 startPoint: that.startPoint,
      //                 endPoint: that.endPoint,
      //                 // includePoints: {
      //                 //   padding: [100],
      //                 //   points: pl
      //                 // },
      //                 markers,
      //                 scale: autoScale(response)
      //               })
      //               if (!mapData.receiverAddress) {
      //                 return
      //               }
      //               // 调用地址解析接口
      //               qqmapsdk.geocoder({
      //                 // 获取表单传入地址
      //                 address: receiverAddress, // 地址参数，例：固定地址，address: '北京市海淀区彩和坊路海淀西大街74号'
      //                 success(resp) {
      //                   // 成功后的回调
      //                   var resp = resp.result
      //                   var latitude = resp.location.lat
      //                   var longitude = resp.location.lng
      //
      //                   // 根据地址解析在地图上标记解析地址位置
      //                   that.setData({
      //                     // 获取返回结果，放到markers及poi中，并在地图展示
      //                     endPoint2: {
      //                       latitude,
      //                       longitude
      //                     }
      //                   })
      //                   markers.push({
      //                     id: 2,
      //                     title: resp.title,
      //                     latitude,
      //                     longitude,
      //                     iconPath: 'https://libs.zto.cn/app/ztzs/imgs/smApp-img/icon_wd.png', // 图标路径
      //                     width: 29,
      //                     height: 29,
      //                     callout: {
      //                       // 可根据需求是否展示经纬度
      //                       content: mapData.receiverAddress.city,
      //                       fontSize: 14,
      //                       color: '#ffffff',
      //                       bgColor: '#0659EE',
      //                       padding: 4,
      //                       borderRadius: 4,
      //                       display: 'ALWAYS'
      //                     }
      //                   })
      //                   qqmapsdk.direction({
      //                     mode: 'driving', // 可选值：'driving'（驾车）、'walking'（步行）、'bicycling'（骑行），不填默认：'driving',可不填
      //                     // from参数不填默认当前地址
      //                     from: {
      //                       latitude: that.startPoint2.latitude,
      //                       longitude: that.startPoint2.longitude
      //                     },
      //                     to: {
      //                       latitude: that.endPoint2.latitude,
      //                       longitude: that.endPoint2.longitude
      //                     },
      //                     success(response) {
      //                       var ret = response
      //                       var coors = ret.result.routes[0].polyline
      //                       var pl = []
      //                       // 坐标解压（返回的点串坐标，通过前向差分进行压缩）
      //                       var kr = 1000000
      //                       for (var i = 2; i < coors.length; i++) {
      //                         coors[i] = Number(coors[i - 2]) + Number(coors[i]) / kr
      //                       }
      //                       // 将解压后的坐标放入点串数组pl中
      //                       for (var i = 0; i < coors.length; i += 2) {
      //                         pl.push({
      //                           latitude: coors[i],
      //                           longitude: coors[i + 1]
      //                         })
      //                       }
      //                       that.polyline.push({
      //                         points: pl,
      //                         color: '#BDBDBD',
      //                         width: 4
      //                       })
      //                       // 设置polyline属性，将路线显示出来,将解压坐标第一个数据作为起点
      //                       that.setData({
      //                         latitude: pl[0].latitude,
      //                         longitude: pl[0].longitude,
      //                         polyline: that.polyline,
      //                         startPoint2: that.startPoint2,
      //                         endPoint2: that.endPoint2,
      //                         // includePoints: {
      //                         //   padding: [100],
      //                         //   points: pl
      //                         // },
      //                         markers,
      //                         scale: autoScale(response)
      //                       })
      //                     }
      //                   })
      //                 }
      //               })
      //             }
      //           })
      //         }
      //       })
      //     }
      //   }
      // })
    },
    buildMakerAndLine(mapData) {
      if (!mapData.senderAddress) return
      var senderAddress = mapData.senderAddress.prov + mapData.senderAddress.city + mapData.senderAddress.area

      var markers = []

      // 实例化API核心类
      var qqmapsdk = new QQMapWX({
        key: 'PXRBZ-7OARQ-Y7X54-GTARQ-DBCDS-WLFP3' // 必填
      })

      var that = this
      // 调用地址解析接口
      qqmapsdk.geocoder({
        // 获取表单传入地址
        address: senderAddress, // 地址参数，例：固定地址，address: '北京市海淀区彩和坊路海淀西大街74号'
        success(res) {
          // 成功后的回调
          var res = res.result
          var latitude = res.location.lat
          var longitude = res.location.lng

          // 根据地址解析在地图上标记解析地址位置
          that.setData({
            // 获取返回结果，放到markers及poi中，并在地图展示
            startPoint: {
              latitude,
              longitude
            }
          })
          markers.push({
            id: 0,
            title: res.title,
            latitude,
            longitude,
            iconPath: 'https://libs.zto.cn/app/ztzs/imgs/smApp-img/icon_wd.png', // 图标路径
            width: 29,
            height: 29,
            callout: {
              // 可根据需求是否展示经纬度
              content: mapData.senderAddress.city,
              fontSize: 14,
              color: '#ffffff',
              bgColor: '#0659EE',
              padding: 4,
              borderRadius: 4,
              display: 'ALWAYS'
            }
          })
          if (!mapData.receiverAddress) {
            that.setData({
              latitude,
              longitude,
              markers
            })
            return false
          }
          var receiverAddress =
            mapData.receiverAddress.prov + mapData.receiverAddress.city + mapData.receiverAddress.area

          // 调用地址解析接口
          qqmapsdk.geocoder({
            // 获取表单传入地址
            address: receiverAddress, // 地址参数，例：固定地址，address: '北京市海淀区彩和坊路海淀西大街74号'
            success(resp) {
              // 成功后的回调
              var resp = resp.result
              var latitude = resp.location.lat
              var longitude = resp.location.lng

              // 根据地址解析在地图上标记解析地址位置
              that.setData({
                // 获取返回结果，放到markers及poi中，并在地图展示
                endPoint: {
                  latitude,
                  longitude
                }
              })
              markers.push({
                id: 1,
                title: resp.title,
                latitude,
                longitude,
                iconPath: 'https://libs.zto.cn/app/ztzs/imgs/smApp-img/icon_wd.png', // 图标路径
                width: 29,
                height: 29,
                callout: {
                  // 可根据需求是否展示经纬度
                  content: mapData.receiverAddress.city,
                  fontSize: 14,
                  color: '#ffffff',
                  bgColor: '#0659EE',
                  padding: 4,
                  borderRadius: 4,
                  display: 'ALWAYS'
                }
              })
              qqmapsdk.direction({
                mode: 'driving', // 可选值：'driving'（驾车）、'walking'（步行）、'bicycling'（骑行），不填默认：'driving',可不填
                // from参数不填默认当前地址
                from: {
                  latitude: that.startPoint.latitude,
                  longitude: that.startPoint.longitude
                },
                to: {
                  latitude: that.endPoint.latitude,
                  longitude: that.endPoint.longitude
                },
                success(response) {
                  var ret = response
                  var coors = ret.result.routes[0].polyline
                  var pl = []
                  // 坐标解压（返回的点串坐标，通过前向差分进行压缩）
                  var kr = 1000000
                  for (var i = 2; i < coors.length; i++) {
                    coors[i] = Number(coors[i - 2]) + Number(coors[i]) / kr
                  }
                  // 将解压后的坐标放入点串数组pl中
                  for (var i = 0; i < coors.length; i += 2) {
                    pl.push({
                      latitude: coors[i],
                      longitude: coors[i + 1]
                    })
                  }
                  // 设置polyline属性，将路线显示出来,将解压坐标第一个数据作为起点
                  that.setData({
                    latitude: pl[0].latitude,
                    longitude: pl[0].longitude,
                    polyline: [
                      {
                        points: pl,
                        color: mapData.traces && mapData.traces[0].scanType === '已签收' ? '#027AFF' : '#BDBDBD',
                        width: 4
                      }
                    ],
                    startPoint: that.startPoint,
                    endPoint: that.endPoint,
                    // includePoints: {
                    //   padding: [100],
                    //   points: pl
                    // },
                    markers,
                    scale: autoScale(response)
                  })
                }
              })
            }
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.express-info {
  position: fixed;
  top: 50%;
  left: 20rpx;
  width: 710rpx;
  height: 100vh;
  background-color: #ffffff;
  box-shadow: 0px 4rpx 14rpx 0px rgba(0, 0, 0, 0.04);
  border: 2rpx solid #e6e6e6;
  border-radius: 16rpx;
  transition: top 500ms ease-in-out;
  &.all {
    top: 0;
    left: 0;
    width: 100%;
    .express-info-detail-time {
      width: 140rpx;
    }
    .express-info-detail-content {
      width: 570rpx !important;
    }
  }
  .scroll-detail {
    height: 100vh;
  }
  .express-info-detail {
    padding: 38rpx 0;
    .express-info-detail-null {
      text-align: center;
      padding-top: 60rpx;
      .null-image {
        width: 280rpx;
        height: 185rpx;
      }
      .null-text {
        font-size: 26rpx;
        padding-top: 20rpx;
        font-weight: 400;
        color: #9b9b9b;
      }
    }
    .express-info-detail-column {
      display: flex;
      align-items: flex-start;
      &.active {
        .express-info-detail-time {
          color: #333333;
        }
        .express-info-detail-content {
          width: 530rpx;
          position: relative;
          .express-info-detail-content {
            .express-info-detail-status {
              color: #333333;
            }
            .express-info-detail-desc {
              color: #333333;
            }
          }
        }
      }
      .express-info-detail-time {
        width: 140rpx;
        font-size: 22rpx;
        color: #999999;
        padding: 0 20rpx;
      }
      .express-info-detail-content {
        width: 530rpx;
        position: relative;

        .express-info-detail-icon {
          position: absolute;
          left: -23rpx;
          top: -5rpx;
          z-index: 100;
          .point {
            width: 12rpx;
            height: 12rpx;
            background-color: #bdbdbd;
            border-radius: 50%;
            &.active {
              background-color: #0659ee;
            }
          }
          .express-info-detail-image {
            width: 46rpx;
            height: 46rpx;
          }
        }
        .express-info-detail-content {
          .express-info-detail-status {
            padding-left: 40rpx;
            padding-bottom: 7rpx;
            font-size: 28rpx;
            font-weight: 400;
            color: #999999;
          }
          .express-info-detail-desc {
            padding: 0 40rpx 20rpx 40rpx;
            margin-top: 10rpx;
            margin-bottom: 10rpx;
            border-left: 2rpx dashed #cecece;
            font-size: 24rpx;
            font-weight: 400;
            color: #999999;
            word-break: break-all;
          }
        }
      }
    }
  }
  .express-address {
    padding: 48rpx 40rpx;
    display: flex;
    align-items: center;
    border-bottom: 7rpx dashed #f4f4f4;
    .express-address-text {
      font-size: 36rpx;
      font-weight: 500;
      color: #333333;
    }
    .express-address-image {
      width: 120rpx;
      height: 20rpx;
      margin: 0 60rpx;
    }
  }
  .express-info-header {
    width: 710rpx;
    .express-info-expressNo {
      display: flex;
      align-items: center;
      padding: 30rpx 40rpx;
      background: linear-gradient(275deg, rgba(168, 210, 242, 0.32) 0%, rgba(255, 255, 255, 0.3) 100%);
      .expressNo {
        font-size: 24rpx;
        font-weight: 400;
        color: #666666;
        padding-right: 12rpx;
      }
      .copy {
        width: 22rpx;
        height: 22rpx;
      }
    }
  }
}
.express-company {
  position: fixed;
  top: 20rpx;
  left: 20rpx;
  width: 710rpx;
  .express-company-column {
    width: 670rpx;
    padding: 25rpx 20rpx;
    background-color: #ffffff;
    border-radius: 20rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .express-company-column-right {
      .share-btn {
        display: flex;
        align-items: center;
        border: none;
        .share-image {
          width: 28rpx;
          height: 28rpx;
        }
        .share-text {
          padding-left: 14rpx;
          font-size: 28rpx;
          font-weight: 400;
          color: #333333;
        }
      }
    }
    .express-company-column-left {
      display: flex;
      align-items: center;
      .express-company-image {
        width: 82rpx;
        height: 82rpx;
      }
      .express-status-info {
        padding-left: 20rpx;
        .express-status {
          font-size: 28rpx;
          font-weight: 500;
          color: #333333;
          &.hasExpress {
            color: #0659ee;
          }
        }
        .express-name {
          font-size: 24rpx;
          font-weight: 400;
          padding-top: 14rpx;
          color: #666666;
        }
      }
    }
  }
}
</style>
