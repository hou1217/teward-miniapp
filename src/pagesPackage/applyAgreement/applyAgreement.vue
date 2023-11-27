<template>
  <block>
    <view class="container">
      <!-- 协议快递员 -->
      <view class="content">
        <view class="title">
          <view class="tag"></view>
          <text>协议快递员</text>
        </view>
        <view class="cell click" @tap.stop.prevent="toStaffDetail">
          <view class="staff-info">
            <image class="staff-avatar" src="https://fscdn.zto.com/fs41/M09/14/B3/CgRRbWTtSZCADa8wAAAJifr_WB8346.png" />
            <text class="">{{ staffName }}</text>
          </view>
          <image class="arrow" src="/static/pages/images/right-arrow.png" />
        </view>
      </view>
      <!-- 协议快递员 -->

      <!-- 申请人信息（必填） -->
      <view class="content">
        <view class="title">
          <view class="tag"></view>
          <text>申请人信息（必填）</text>
          <text class="must">*</text>
        </view>

        <view class="cell">
          <view class="field">
            <text class="label">姓名</text>
            <input
              v-model="customerName"
              type="text"
              class="input"
              :disabled="options.from === 'realName' ? false : isRealName && !again"
              :maxlength="nameMaxLength"
              placeholder-class="place-holder"
              placeholder="请输入真实姓名"
              @input="listenCustomerName"
            />
          </view>
        </view>

        <view class="x-line"></view>

        <view class="cell">
          <view class="field">
            <text class="label">手机号码</text>
            <input
              v-model="userMobile"
              class="input"
              type="number"
              :disabled="options.from === 'realName' ? false : true"
              maxlength="11"
              placeholder-class="place-holder"
              placeholder="请输入手机号码"
              @input="handlePhone"
            />
          </view>
        </view>

        <view class="x-line"></view>

        <picker
          mode="selector"
          :range="papers"
          :disabled="options.from === 'realName' ? false : isRealName && !again"
          range-key="title"
          :value="papersIndex"
          @change.stop.prevent="selectPaper"
        >
          <view class="cell click">
            <view class="field">
              <text class="label">证件类型</text>
              <input
                class="input"
                disabled
                placeholder-class="place-holder"
                placeholder="请选择证件类型"
                :value="papers[papersIndex].title"
              />
            </view>
            <image class="arrow" src="/static/pages/images/right-arrow.png" />
          </view>
        </picker>

        <view class="x-line"></view>

        <view class="cell">
          <view class="field">
            <text class="label">证件号码</text>
            <input
              class="input"
              type="idcard"
              maxlength="18"
              :value="credentialsNumber"
              :disabled="options.from === 'realName' ? false : isRealName && !again"
              placeholder-class="place-holder"
              placeholder="请输入证件号码"
              @input="listenCredentialsNumber"
              @focus="focusCredentialsNumber"
            />
          </view>
        </view>

        <view class="x-line"></view>

        <view class="cell click">
          <view class="field" @tap.stop.prevent="selectRegion">
            <text class="label">省-市-区</text>
            <input
              class="input"
              disabled
              placeholder-class="place-holder"
              placeholder="请选择省-市-区"
              :value="region"
            />
          </view>
          <image class="location" src="/static/pages/images/position.png" @tap.stop.prevent="location" />
        </view>

        <view class="x-line"></view>

        <view class="cell">
          <view class="field">
            <text class="label">详细地址</text>
            <input
              v-model="address"
              class="input"
              maxlength="96"
              placeholder-class="place-holder"
              placeholder="请输入详细地址"
              @input="listenAddress"
            />
          </view>
        </view>
      </view>
      <!-- 申请人信息（必填） -->

      <!-- 其他信息 -->
      <view v-if="options.from !== 'realName'" class="content">
        <view class="title">
          <view class="tag"></view>
          <text>其他信息</text>
        </view>

        <view class="cell">
          <view class="field">
            <text class="label">名称</text>
            <input
              class="input"
              placeholder-class="place-holder"
              maxlength="25"
              :value="shopName"
              placeholder="请输入公司或店铺名称"
              @input="listenShopName"
            />
          </view>
        </view>

        <view class="x-line"></view>

        <picker
          mode="selector"
          :range="amounts"
          range-key="title"
          :value="amountsIndex"
          @change.stop.prevent="selectAmount"
        >
          <view class="cell click">
            <view class="field">
              <text class="label">日均件量</text>
              <input
                class="input"
                disabled
                placeholder-class="place-holder"
                placeholder="请选择"
                :value="amounts[amountsIndex].title"
              />
            </view>
            <image class="arrow" src="/static/pages/images/right-arrow.png" />
          </view>
        </picker>

        <view class="x-line"></view>

        <picker mode="selector" :range="ways" range-key="title" :value="waysIndex" @change.stop.prevent="selectWay">
          <view class="cell click">
            <view class="field">
              <text class="label">结算方式</text>
              <input
                class="input"
                disabled
                placeholder-class="place-holder"
                placeholder="请选择"
                :value="ways[waysIndex].title"
              />
            </view>
            <image class="arrow" src="/static/pages/images/right-arrow.png" />
          </view>
        </picker>
      </view>
      <!-- 其他信息 -->

      <!-- 同意协议 -->
      <view class="agreement" @tap.stop.prevent="onAgree">
        <icon v-if="!agree" type="circle" size="15" />
        <icon v-if="agree" type="success" size="15" color="#0659EE" />
        <text class="tip">我已经阅读并同意</text>
        <text class="tip" style="color: #0f92f4" @tap.stop.prevent="openAgreement">《中通电子面单服务协议》</text>
      </view>
      <!-- 同意协议 -->

      <!-- 提交 -->
      <!-- <form report-submit bindsubmit="applyProtocol"> -->
      <button class="submit click" @tap="applyProtocol">{{ options.from === 'realName' ? '提交' : '提交申请' }}</button>
      <!-- </form> -->
      <!-- 提交 -->

      <!-- 省市区选择 -->
      <region id="region" ref="regionRef" :region-txt="region" @confirmDate="confirmRegion" />
      <!-- 省市区选择 -->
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
  </block>
</template>
<script module="f" lang="wxs" src="@/utils/filter.wxs"></script>
<script>
import region from '@/components/region/region'
import vanPopup from '@/components/popup/index'
import { parseAddress, applyProtocol, login, wxGetUserInfo, miniRealName } from '@/utils/service'
import { isIdCard, isBlank, showTip, isMobile } from '@/utils/util'
import { filterSpaceAll, chineseDian } from '@/utils/regExps'
import { isEmpty } from '@/utils/lang'
import { queryDocumentConfigInfoApi } from '@/api/sheetRecharge'
const app = getApp()
export default {
  components: {
    region,
    vanPopup
  },
  data() {
    return {
      staffCode: '',
      staffName: '',
      staffMobile: '',
      staffSiteName: '',
      customerName: '',
      credentialsNumber: '',
      region: '',
      province: '',
      city: '',
      district: '',
      address: '',
      shopName: '',

      /**
       * 证件类型
       */
      papers: [
        {
          pattern:
            '(^[1-9]\\d{5}(18|19|([23]\\d))\\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\\d{3}[0-9Xx]$)|(^[1-9]\\d{5}\\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\\d{2}$)',
          value: '01',
          title: '居民身份证'
        },
        {
          pattern:
            '(^[1-9]\\d{5}(18|19|([23]\\d))\\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\\d{3}[0-9Xx]$)|(^[1-9]\\d{5}\\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\\d{2}$)',
          value: '02',
          title: '临时居民身份证'
        },
        {
          pattern: '(^[a-zA-Z0-9]{3,21}$)',
          value: '03',
          title: '户口薄'
        },
        {
          pattern: '(^[EeKkGgDdSsPpHh]\\d{8}$)|(^(([Ee][a-fA-F])|([DdSsPp][Ee])|([Kk][Jj])|([Mm][Aa])|(1[45]))\\d{7}$)',
          value: '04',
          title: '中国公民护照'
        },
        {
          pattern: '(^[a-zA-Z0-9]{2,9}$)',
          value: '05',
          title: '外国公民护照'
        },
        {
          pattern: '(^[\\u4E00-\\u9FA5](字第)([0-9a-zA-Z]{4,8})(号?)$)',
          value: '06',
          title: '中国人民解放军军人身份证件'
        },
        {
          pattern: '(^[\\u4E00-\\u9FA5](字第)([0-9a-zA-Z]{4,8})(号?)$)',
          value: '07',
          title: '中国人民武装警察身份证件'
        },
        {
          pattern: '(^(H|h|M|m)\\d{8,10}$)',
          value: '08',
          title: '港澳居民来往内地通行证'
        },
        {
          pattern: '(^\\d{8}$)',
          value: '09',
          title: '台湾居民来往大陆通行证'
        },
        {
          pattern: '(^8[123]0000(?:19|20)\\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\\d|3[01])\\d{3}[\\dX]$)',
          value: '10',
          title: '港澳台居住证'
        },
        {
          pattern: '(^9(\\d{5})(\\d{4})(\\d{2})(\\d{2})(\\d{3})([0-9]|X|x)$)',
          value: '11',
          title: '外国人永久居留身份证'
        }
      ],

      /**
       * 日均件量，10：0~50件/天，15：50~100件/天，20：100~200件/天，25：200~500件/天，30：大于500件/天
       */
      amounts: [
        {
          title: '0~50 件/天',
          value: 10
        },
        {
          title: '50~100 件/天',
          value: 15
        },
        {
          title: '100~200 件/天',
          value: 20
        },
        {
          title: '200~500 件/天',
          value: 25
        },
        {
          title: '大于 500 件/天',
          value: 30
        }
      ],

      /**
       * 结算方式，10：现结，20：月结
       */
      ways: [
        {
          title: '现结',
          value: 10
        },
        {
          title: '月结',
          value: 20
        }
      ],
      papersIndex: 0,
      amountsIndex: null,
      waysIndex: 1,
      isRealName: false,
      again: false,
      agree: true,
      authVisible: false,
      options: null,
      userMobile: '', // 用户手机号
      source: ''
    }
  },
  computed: {
    nameMaxLength() {
      // const { papersIndex } = this
      // if (papersIndex === 8) {
      //   return 32
      // }
      return 32
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    console.log('打开申请协议页面传递的参数：', options)
    console.log(app.globalData.store.getters)
    this.setData({
      options,
      userMobile: app.globalData.store.getters.mobile
    })
    this.source = options.source || ''
    this.queryDocumentConfigInfo()
    if (options.from === 'realName') {
      uni.setNavigationBarTitle({
        title: '协议关系实名'
      })
    }

    // this.region = this.$mp.page.selectComponent('#region');
  },
  /**
   * 生命周期函数--监听页面显示
   */
  async onShow() {
    const loginRes = await this.$handleUserLogin()
    if (!loginRes) return

    if (this.options) {
      this.init(this.options)
    }
  },
  methods: {
    /**
     * 查询必要数据以及初始化
     */
    init(options) {
      // 获取 region 组件
      // this.region = this.$mp.page.selectComponent('#region');
      const staffCode = options.staffCode
      const again = options.again ? true : false
      if (again) {
        app.globalData.getPreloadData('againApply').then(res => {
          if (!res[0].status) {
            uni.showToast({
              title: res[0].message,
              mask: true,
              icon: 'none'
            })
            return
          }

          if (!res[1].status) {
            uni.showToast({
              title: res[1].message,
              mask: true,
              icon: 'none'
            })
            return
          }

          this.setData({
            staffCode: staffCode,
            again: again,
            staffName: res[0].result.staffName,
            staffMobile: res[0].result.staffMobile,
            staffSiteName: res[0].result.siteName,
            shopName: res[0].result.shopName,
            amountsIndex: parseInt(res[0].result.avgCount) / 5 - 2,
            waysIndex: parseInt(res[0].result.payWay) / 10 - 1,
            customerName: res[1].result.name,
            province: res[1].result.prov,
            city: res[1].result.city,
            district: res[1].result.country,
            address: res[1].result.address,
            region: `${res[1].result.prov}-${res[1].result.city}-${res[1].result.country}`,
            papersIndex: parseInt(res[1].result.certificateType) - 1,
            credentialsNumber: res[1].result.certificateId
          })
        })
      } else {
        let getPreloadData = app.globalData.getPreloadData('apply')

        if (getPreloadData === undefined) {
          return
        }

        getPreloadData.then(res => {
          if (!res[0].status) {
            uni.showToast({
              title: res[0].message,
              mask: true,
              icon: 'none'
            })
            return
          }

          if (!res[1].status) {
            uni.showToast({
              title: res[1].message,
              mask: true,
              icon: 'none'
            })
            return
          }

          console.log(res)

          if (res[1].result.isRealName) {
            this.setData({
              staffCode: staffCode,
              again: again,
              staffName: res[0].result.staffName,
              staffMobile: res[0].result.staffMobille,
              staffSiteName: res[0].result.siteName,
              isRealName: res[1].result.isRealName,
              shopName: res[1].result.shopName,
              customerName: res[1].result.name,
              province: res[1].result.prov,
              city: res[1].result.city,
              district: res[1].result.country,
              address: res[1].result.address,
              region: `${res[1].result.prov}-${res[1].result.city}-${res[1].result.country}`,
              papersIndex: parseInt(res[1].result.certificateType) - 1,
              credentialsNumber: res[1].result.certificateId
            })
          } else if (options.from === 'realName') {
            this.setData({
              staffCode: staffCode,
              again: again,
              staffName: res[0].result.staffName,
              staffMobile: res[0].result.staffMobille,
              staffSiteName: res[0].result.siteName,
              shopName: res[1].result.shopName,
              customerName: res[1].result.name,
              province: res[1].result.prov,
              city: res[1].result.city,
              district: res[1].result.country,
              address: res[1].result.address,
              region: `${res[1].result.prov}-${res[1].result.city}-${res[1].result.country}`,
              papersIndex: parseInt(res[1].result.certificateType) - 1,
              credentialsNumber: ''
            })
          } else {
            this.setData({
              staffCode: staffCode,
              again: again,
              staffName: res[0].result.staffName,
              staffMobile: res[0].result.staffMobille,
              staffSiteName: res[0].result.siteName,
              isRealName: res[1].result.isRealName
            })
          }
        })
      }
    },

    queryDocumentConfigInfo() {
      queryDocumentConfigInfoApi({})
        .then(res => {
          if (res.status) {
            const result = res.result && Array.isArray(res.result) ? res.result : []
            if (result.length > 0) {
              // this.papers = result
            }
          }
        })
        .catch(err => {})
    },

    handlePhone(e) {
      let val = filterSpaceAll(e.detail.value)
      val = val.replace(/[^\d]/g, '')
      this.$nextTick(() => {
        this.userMobile = val
      })
    },
    // 判断登录授权
    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
    },

    getUserInfo: function(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        console.log('用户拒绝授权')
        return
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.init(this.options)
        })
        this.closeAuthPopup()
      })
    },

    // 关闭授权弹窗
    closeAuthPopup: function() {
      this.setData({
        authVisible: false
      })
    },

    /**
     * 跳转到业务员详情页面
     */
    async toStaffDetail() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      uni.navigateTo({
        url: `/my/staffDetail/staffDetail?staffCode=${encodeURIComponent(
          this.staffCode
        )}&staffName=${encodeURIComponent(this.staffName)}&staffMobile=${encodeURIComponent(
          this.staffMobile
        )}&staffSiteName=${encodeURIComponent(this.staffSiteName)}`
      })
    },

    /**
     * 选择证件类型
     */
    selectPaper: function(e) {
      this.setData({
        papersIndex: e.detail.value
      })
    },

    /**
     * 选择省市区
     */
    selectRegion: function() {
      this.$refs.regionRef.showRegion()
    },

    /**
     * 确定省市区选择
     */
    confirmRegion: function() {
      const region = this.$refs.regionRef.$data
      const province = region.provinceList[region.regionIndex[0]]['text']
      const city = region.cityList[region.regionIndex[1]]['text']
      const district = region.districtList[region.regionIndex[2]]
        ? region.districtList[region.regionIndex[2]]['text']
        : ''
      this.setData(
        {
          region: `${province}-${city}-${district}`,
          province: province,
          city: city,
          district: district
        },
        () => {
          this.$refs.regionRef.hideRegion()
        }
      )
    },

    /**
     * 定位
     */
    location: function() {
      uni.chooseLocation({
        success: res => {
          parseAddress({
            address: res.address
          })
            .then(res => {
              const address = res.result[0].address
              this.setData({
                region:
                  address.province && address.city && address.county
                    ? `${address.province}-${address.city}-${address.county}`
                    : '请选择省-市-区',
                province: address.province,
                city: address.city,
                district: address.county,
                address: address.detail
              })
            })
            .catch(err => {
              uni.showToast({
                title: '定位失败，请重试',
                icon: 'none',
                mask: true
              })
              console.warn('智能解析失败', err)
            })
        }
      })
    },

    /**
     * 监听客户姓名输入
     */
    listenCustomerName(e) {
      // console.log('----listenCustomerName:', e.detail.value)
      let val = filterSpaceAll(e.detail.value)
      if (this.papersIndex == 4) {
        // 外国公民护照
      } else if (this.papersIndex == 10) {
        // 外国人永久居留身份证
      } else {
        // 9 港澳台居住证、其他证件类型
        val = val.replace(/[^[\u4e00-\u9fa5.]/g, '')
      }
      this.$nextTick(() => {
        this.customerName = val
      })
    },

    /**
     * 监听证件号码输入
     */
    listenCredentialsNumber: function(e) {
      this.setData({
        credentialsNumber: e.detail.value
      })
    },

    focusCredentialsNumber: function(e) {
      if (e.detail.value.indexOf('*') != -1) {
        this.setData({
          credentialsNumber: ''
        })
      }
    },

    /**
     * 监听详细地址输入
     */
    listenAddress(e) {
      let val = filterSpaceAll(e.detail.value)
      this.$nextTick(() => {
        this.address = val
      })
    },

    /**
     * 监听店铺名称输入
     */
    listenShopName: function(e) {
      this.setData({
        shopName: e.detail.value
      })
    },

    /**
     * 选择日均件量
     */
    selectAmount: function(e) {
      this.setData({
        amountsIndex: e.detail.value
      })
    },

    /**
     * 选择结算方式
     */
    selectWay: function(e) {
      this.setData({
        waysIndex: e.detail.value
      })
    },

    /**
     * 同意用户协议
     */
    onAgree: function() {
      this.setData({
        agree: !this.agree
      })
    },

    /**
     * 打开协议
     */
    openAgreement: function() {
      uni.navigateTo({
        url: './doc/doc'
      })
    },

    /**
     * 申请协议
     */
    async applyProtocol(e) {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      if (!this.agree) {
        showTip('请先同意《中通电子面单服务协议》', '', 2000)
        return
      }
      if (isBlank(this.customerName)) {
        showTip('姓名长度为1~32位', '', 2000)
        return
      }

      if (isEmpty(this.userMobile)) {
        showTip('请输入手机号', '', 2000)
        return
      }

      // 9港澳台居住证、其他证件类型 索引除了7和10
      if ([0, 1, 2, 3, 5, 6, 7, 8, 9].indexOf(Number(this.papersIndex)) !== -1 && !chineseDian(this.customerName)) {
        showTip('姓名仅允许输入“中文”和“ · ”')
        return
      }

      if (!isMobile(this.userMobile)) {
        showTip('请输入正确的手机号码', '', 2000)
        return
      }
      console.log('-----this.papersIndex:', this.papersIndex)

      if (
        this.papersIndex === null ||
        this.papersIndex === '' ||
        this.papersIndex === 'undefined' ||
        this.papersIndex > 10 ||
        this.papersIndex < 0
      ) {
        showTip('请重新选择证件类型', '', 2000)
        return
      }

      if (isEmpty(this.credentialsNumber)) {
        showTip('请输入正确的证件号码', '', 2000)
        return
      }

      const item = this.papers[this.papersIndex]
      if (this.options.from === 'realName') {
        const item = this.papers[this.papersIndex]
        const zes = item.pattern
        const reg = new RegExp(zes, 'gi')
        const credFlag = reg.exec(this.credentialsNumber)
        if (!credFlag) {
          showTip('证件号校验失败', '', 2000)
          return
        }
      } else {
        console.log('------5:')
        if (!(!this.again && this.isRealName)) {
          const item = this.papers[this.papersIndex]
          console.log('------55:', item)
          // // 可以编辑的证件号
          const zes = item.pattern
          console.log('------66:', zes)
          const reg = new RegExp(zes, 'gi')
          console.log('------6:', reg)
          const credFlag = reg.exec(this.credentialsNumber)
          console.log('------666:', credFlag)
          if (!credFlag) {
            console.log('------7:')
            showTip('证件号校验失败', '', 2000)
            return
          }
        }
      }

      if (isEmpty(this.address)) {
        showTip('详细地址长度为1~96位', '', 2000)
        return
      }
      console.log('------8:')
      // if (this.papersIndex == 0 && this.credentialsNumber.indexOf('*') == -1) {
      //   if (!isIdCard(this.credentialsNumber)) {
      //     showTip('身份证号码格式有误', '', 2000)
      //     return
      //   }
      // }

      if (
        (this.amountsIndex == null || this.amountsIndex > 4 || this.amountsIndex < 0) &&
        this.options.from !== 'realName'
      ) {
        showTip('请选择日均件量', '', 2000)
        return
      }

      if ((this.waysIndex == null || this.waysIndex > 1 || this.waysIndex < 0) && this.options.from !== 'realName') {
        showTip('请选择结算方式', '', 2000)
        return
      }

      uni.showLoading({
        title: '处理中...',
        mask: true
      })

      if (this.options.from === 'realName') {
        miniRealName({
          realNameInfoDto: JSON.stringify({
            address: this.address,
            contactCity: this.city,
            contactCounty: this.district,
            contactProvince: this.province,
            idNumber: this.credentialsNumber,
            idType: this.papers[this.papersIndex].value,
            mobile: this.userMobile,
            userName: this.customerName,
            staffCode: this.staffCode
          })
        }).then(res => {
          if (res.status) {
            uni.showToast({
              title: '实名成功',
              icon: 'none',
              mask: true
            })
            uni.navigateBack({
              delta: 1
            })
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        return
      }

      applyProtocol({
        request: JSON.stringify({
          formId: e.detail.formId,
          staffCode: this.staffCode,
          staffName: this.staffName,
          staffMobile: this.staffMobile,
          staffSiteName: this.staffSiteName,
          customerName: this.customerName,
          customerMobile: app.globalData.store.getters.mobile,
          credentialsType: this.papers[this.papersIndex].value,
          credentialsNumber:
            (!this.again && this.isRealName) || this.credentialsNumber.indexOf('*') != -1
              ? null
              : this.credentialsNumber,
          province: this.province,
          city: this.city,
          district: this.district,
          address: this.address,
          shopName: this.shopName,
          avgCount: this.amounts[this.amountsIndex].value,
          payWay: this.ways[this.waysIndex].value,
          source: this.source
        })
      })
        .then(res => {
          uni.hideLoading()
          if (res.status) {
            let that = this

            uni.requestSubscribeMessage({
              tmplIds: ['qZWEs8GIvsozCrgfXfdrKV1EqgWwZuKtbzv3YKXwbi4'],

              success(subRes) {
                console.log('subRes', subRes)
                uni.redirectTo({
                  url: `/my/applyResult/applyResult?staffCode=${that.staffCode}`
                })
              },

              fail(subFailRes) {
                console.log('subFailRes', subFailRes)
                uni.redirectTo({
                  url: `/my/applyResult/applyResult?staffCode=${that.staffCode}`
                })
              }
            })
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          console.warn('调用申请协议接口出错', err)
        })
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    }
  }
}
</script>
<style>
.container {
  display: flex;
  flex-direction: column;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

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

.content {
  background: #fff;
  width: 100%;
  margin-bottom: 20rpx;
}

.title {
  display: flex;
  width: 100%;
  height: 80rpx;
  align-items: center;
  color: #333;
  font-size: 26rpx;
  border-bottom: 1rpx solid #d9d9d9;
}

.title .tag {
  width: 6rpx;
  height: 26rpx;
  background: #0f92f4;
  margin: 2rpx 10rpx 0 30rpx;
}

.title .must {
  color: #d90000;
  margin-top: 10rpx;
}

.cell {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 90rpx;
  padding: 0 30rpx;
}

.staff-info {
  display: flex;
  align-items: center;
}

.staff-avatar {
  width: 72rpx;
  height: 72rpx;
  margin-right: 30rpx;
}

.staff-name {
  font-size: 30rpx;
  color: #333;
}

.field {
  display: flex;
  align-items: center;
  flex: 1;
  height: 100%;
}

.label {
  width: 130rpx;
  color: #666;
  font-size: 30rpx;
  margin-right: 60rpx;
  text-align-last: justify;
}

.place-holder {
  color: #999;
  font-size: 28rpx;
}

.input {
  color: #333;
  font-size: 30rpx;
  flex: 1;
}

.agreement {
  margin: 4rpx 0 40rpx 30rpx;
  padding: 20rpx 0;
  display: flex;
  align-items: center;
}

.agreement .tip {
  font-size: 24rpx;
  color: #999;
  margin-left: 12rpx;
}

.submit {
  margin: 0 auto;
  margin-bottom: 30rpx;
  width: 690rpx;
  height: 88rpx;
  line-height: 88rpx;
  text-align: center;
  background: #0f92f4;
  border-radius: 8rpx;
  color: #fff;
  font-size: 32rpx;
}

.arrow {
  width: 14rpx;
  height: 24rpx;
}

.location {
  width: 28rpx;
  height: 36rpx;
  padding: 20rpx 0 20rpx 30rpx;
}

.click:active {
  background-color: rgba(0, 0, 0, 0.1);
  opacity: 0.7;
}

.x-line {
  width: 720rpx;
  height: 1px;
  background: #d9d9d9;
  margin-left: 30rpx;
}
</style>
