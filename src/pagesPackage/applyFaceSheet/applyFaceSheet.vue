<template>
  <view class="read-name-auth-wrap">
    <view class="classprocess">
      <view class="processline">
        <view class="step stepone activer">
          <view class="blueline"></view>
          <view class="stepimgInner">
            <image class="stepimg" src="https://fscdn.zto.com/fs41/M05/01/7A/CgRReWPt04-AZuDvAAAIXCZtskQ384.png" />
          </view>
          <view class="steptext">提交信息</view>
        </view>
        <view class="step stepscond">
          <view class="stepnum">2</view>
          <view class="steptext">网点审核</view>
        </view>
        <view class="step stepThird">
          <view class="stepnum">3</view>
          <view class="steptext">审核通过</view>
        </view>
      </view>
    </view>
    <view class="content-wrap">
      <view class="group-wrap">
        <view class="item-wrap cell">
          <view class="item-inner-wrap flex">
            <view class="item__label">组织类型</view>
            <view class="item__content cer_type_wrap">
              <view
                v-for="(tab, tIndex) in tapOptions"
                :key="tIndex"
                class="cer_type"
                :class="{ 'is-selected': formModel.qualType === tab.value }"
                @click="onCellClick(tab)"
              >
                {{ tab.label }}
              </view>
            </view>
          </view>
          <view class="adresswrap">
            <view class="adressselect">
              <view class="item-inner-wrap flex select">
                <view class="item__label">发件地址</view>
                <view class="item__content">
                  <input
                    v-model="regionText"
                    disabled
                    class="uni-input"
                    placeholder="选择省市区"
                    @click="getRegionData"
                  />
                </view>
              </view>
              <view class="item-inner-wrap flex">
                <view class="item__label">详细地址</view>
                <view class="item__content">
                  <view class="shopAdress">
                    <textarea
                      v-if="showArea"
                      v-model="formModel.address"
                      class="uni-input"
                      auto-height
                      auto-focus="true"
                      placeholder="请输入详细地址"
                      maxlength="100"
                      @blur="onHiddenArea"
                      @confirm="haddlerQuerySitesNearby"
                    />
                    <view v-else class="textarea" @click="onShowArea">
                      <text v-if="formModel.address" class="areaplacetext">{{ formModel.address }}</text>
                      <text v-else class="areaplacehold">请输入详细地址</text>
                    </view>
                  </view>
                </view>
              </view>
            </view>
            <view class="adressbook">
              <text @click="onSelectAdress">地址薄</text>
            </view>
          </view>

          <view class="item-inner-wrap flex select">
            <view class="item__label">合作网点</view>
            <view class="item__content">
              <input
                v-model="formModel.siteName"
                disabled
                class="uni-input"
                placeholder="请选择合作的网点"
                @click="onChangeNetWork"
              />
            </view>
          </view>
          <view class="item-inner-wrap flex">
            <view class="item__label">联系人姓名</view>
            <view class="item__content">
              <input v-model="formModel.customerName" maxlength="12" class="uni-input" placeholder="请输入联系人姓名" />
            </view>
          </view>

          <view class="item-inner-wrap flex">
            <view class="item__label">手机号</view>
            <view class="item__content">
              <input v-model="formModel.customerMobile" class="uni-input" placeholder="请输入手机号" />
            </view>
          </view>

          <view class="item-inner-wrap flex select">
            <view class="item__label"
              >物品类型<view class="zto-left-tips">
                <view v-if="isAccountTooltips" class="tool-tips">
                  <view class="tool-content">
                    <view class="tool-text"
                      >部分商品类型享有更优惠的报价政策，填写商品类型便于网点为您提供更贴心的服务</view
                    >
                    <view class="tool-close" @tap="onCloseAccountToolTips"></view>
                  </view>
                  <view class="tool-arrow"></view>
                </view>
                <image
                  mode="scaleToFill"
                  class="zto-left-tips-image"
                  src="https://fscdn.zto.com/fs41/M0B/22/66/CgRRbWOz1QKAERjqAAAIFfdEjuM470.png"
                  @tap="onShowAccountToolTips"
                ></image> </view
            ></view>
            <view class="item__content">
              <input
                v-model="goodsTypeStr"
                class="uni-input"
                placeholder="请选择物品类型（选填）"
                disabled
                @click="onSelectGoods"
              />
            </view>
          </view>
          <block v-if="formModel.qualType === CRE_TYPES.PERSONAL.key">
            <view class="item-inner-wrap mt-20">
              <view class="item__label mb-28">
                身份证图片
                <view class="item__label--desc">请确保图片清晰，四角完整</view>
              </view>
              <view class="item__content cer_img_wrap">
                <view class="cer_img_content" @click="onUploadImg('frontUrl')">
                  <view class="cer_img">
                    <image
                      class="cer_img__bg"
                      :src="
                        formModel.frontUrl
                          ? formModel.frontUrl
                          : 'https://fscdn.zto.com/fs41/M0B/0B/A0/CgRRbWZroUSALYKAAAAZ8Jvt9qE057.png'
                      "
                    ></image>
                    <image
                      v-if="!formModel.frontUrl"
                      class="cer_img__fg"
                      src="https://fscdn.zto.com/fs41/M00/79/90/CgRReWZrnkuAanFXAAAT3DcxS4I736.png"
                    />
                    <view v-if="formModel.frontUrl" class="inputagain">重新上传</view>
                  </view>
                  <view class="tips"
                    >身份证
                    <text class="tips-name">人像面</text>
                  </view>
                </view>
                <view class="cer_img_content" @click="onUploadImg('reverseUrl')">
                  <view class="cer_img">
                    <image
                      class="cer_img__bg"
                      :src="
                        formModel.backUrl
                          ? formModel.backUrl
                          : 'https://fscdn.zto.com/fs41/M0B/0B/AE/CgRRbWZroZGARKRyAAAeH_OsS30669.png'
                      "
                    ></image>
                    <image
                      v-if="!formModel.backUrl"
                      class="cer_img__fg"
                      src="https://fscdn.zto.com/fs41/M00/79/90/CgRReWZrnkuAanFXAAAT3DcxS4I736.png"
                    ></image>
                    <view v-if="formModel.backUrl" class="inputagain">重新上传</view>
                  </view>
                  <view class="tips"
                    >身份证
                    <text class="tips-name">国徽面</text>
                  </view>
                </view>
              </view>
            </view>
            <view v-if="formModel.frontUrl" class="item-inner-wrap flex">
              <view class="item__label">身份证姓名</view>
              <view class="item__content">
                <input v-model="formModel.certName" class="uni-input" placeholder="请输入" />
              </view>
            </view>
            <view v-if="formModel.frontUrl" class="item-inner-wrap flex">
              <view class="item__label">身份证号</view>
              <view class="item__content">
                <input v-model="formModel.linkIdCardNumber" class="uni-input" placeholder="请输入身份证号" />
              </view>
            </view>
          </block>
          <block v-if="formModel.qualType === CRE_TYPES.ENTERPRISE.key">
            <view class="item-inner-wrap mt-20">
              <view class="item__label mb-28">
                营业执照
                <view class="item__label--desc">请确保图片清晰，四角完整</view>
              </view>
              <view class="item__content business_license_img_wrap">
                <view class="cer_img_content">
                  <view class="business_license_img_content">
                    <view class="business_license_img" @click="onUploadImg('certUrl')">
                      <image
                        class="business_license_img__bg"
                        :src="
                          formModel.businessLicenseUrl
                            ? formModel.businessLicenseUrl
                            : 'https://fscdn.zto.com/fs41/M02/79/AE/CgRReWZrnxWAUoXJAAA8mAnmqa4269.png'
                        "
                      ></image>
                      <image
                        v-if="!formModel.businessLicenseUrl"
                        class="business_license_img__fg"
                        src="https://fscdn.zto.com/fs41/M00/79/90/CgRReWZrnkuAanFXAAAT3DcxS4I736.png"
                      ></image>
                      <view v-if="formModel.businessLicenseUrl" class="inputagain">重新上传</view>
                    </view>
                  </view>
                </view>
              </view>
            </view>
            <view v-if="formModel.businessLicenseUrl" class="item-inner-wrap flex">
              <view class="item__label">社会统一信用代码</view>
              <view class="item__content">
                <input v-model="formModel.creditCode" class="uni-input" placeholder="请输入社会统一信用代码" />
              </view>
            </view>
          </block>
        </view>
      </view>
      <view class="submitwrap">
        <view class="submit-btn" @click="onSubmitApplyFace">提 交</view>
      </view>
    </view>
    <!-- 省-市-区选择弹框 -->
    <region ref="regionRef" :region-txt="regionText" @confirmDate="confirmRegion" @cancel="cancelRegion"></region>
    <!-- 上传提示说明弹窗 -->
    <upLoadDialogTips
      ref="upLoadDialogTips"
      :btnList="btnList"
      :imageKey="imageKey"
      @onUpLoad="onUpLoad"
      @onPoto="onPoto"
    ></upLoadDialogTips>
  </view>
</template>

<script>
import region from '@/components/region/region'
import upLoadDialogTips from '../components/upLoadDialogTips/upLoadDialogTips'
import { commonMixin } from '@/utils/mixins/commonMixin'
import { imageRecognitionMixin } from '@/utils/mixins/imageRecognitionMixin'
import {
  submitApplyFace,
  querySitesNearby,
  queryApplyFaceDetail,
  getDefaultAddressForMini
} from '@/api/applyFaceSheet/applyFaceSheet.api.js'
import { showTip, isMobileOrTel } from '@/utils/util.js'
import { env } from '@/config/env'

const CRE_TYPES = {
  // 个人
  PERSONAL: {
    key: 10,
    title: '个人'
  },
  // 企业/公司
  ENTERPRISE: {
    key: 20,
    title: '公司/个体'
  }
}
const tapOptions = [
  {
    label: CRE_TYPES.PERSONAL.title,
    value: CRE_TYPES.PERSONAL.key
  },
  {
    label: CRE_TYPES.ENTERPRISE.title,
    value: CRE_TYPES.ENTERPRISE.key
  }
]

// const app = getApp()
export default {
  components: {
    region,
    upLoadDialogTips
  },
  mixins: [commonMixin, imageRecognitionMixin],
  data() {
    return {
      applyAppId: env.env === 'pro' || env.env === 'pre' ? 'DFS1561905123336474625' : 'DFS1440605128109637633',
      regionVisible: false,
      CRE_TYPES,
      formModel: {
        prov: undefined,
        city: undefined,
        dist: undefined,
        provId: undefined,
        cityId: undefined,
        distId: undefined,
        address: undefined,
        siteName: undefined, // 网点名称,不能为空
        sitePhone: undefined, // 网点电话
        siteCode: undefined, // 网点code
        customerName: undefined, // 联系人名称,不能为空
        customerMobile: undefined, // 联系人电话,不能为空
        certName: undefined, // 实名姓名
        linkIdCardNumber: undefined, // 身份证号码
        creditCode: undefined, // 社会信用代码
        qualType: CRE_TYPES.PERSONAL.key, // 资质类型:10-个体,20-公司/企业
        front: undefined, // 身份证正面图片名称
        back: undefined, // 身份证反面图片名称
        frontUrl: undefined,
        backUrl: undefined,
        businessLicense: undefined, // 营业执照图片名称
        businessLicenseUrl: undefined,
        goodsTypeList: []
      },

      showUp: false, // 打开上传图片的示例
      imageKey: undefined, // 图片的类型
      showArea: false,
      tapOptions,
      sendAdress: {},
      regionText: undefined,
      btnList: [
        {
          name: '照片上传',
          event: 'onUpLoad'
        },
        {
          name: '开始拍摄',
          event: 'onPoto',
          active: true
        }
      ],
      recommendSite: [],
      netWork: undefined,
      sheetId: undefined,
      isAccountTooltips: false,
      isLoading: false // 提交中
    }
  },
  computed: {
    goodsTypeStr() {
      if (this.formModel.goodsTypeList?.length > 0) {
        const goodsTypeList = this.formModel.goodsTypeList.join(',')
        if (goodsTypeList.length > 16) {
          return `${goodsTypeList.substring(0, 16)}...`
        }
        return goodsTypeList
      }
      return ''
    }
  },
  watch: {
    netWork(newval) {
      this.formModel.siteName = newval.siteName
      this.formModel.siteCode = newval.siteCode
      this.formModel.sitePhone = newval.sitePhone
    },
    sendAdress(newval) {
      if (newval) {
        const { name, phone, province, city, district, address, provId, cityId, distId } = this.sendAdress
        if (province && city && district) {
          this.formModel.prov = province
          this.formModel.city = city
          this.formModel.dist = district
          this.formModel.address = address
          this.regionText = `${province}-${city}-${district}`
          this.formModel.customerName = name
          this.formModel.customerMobile = phone
          this.formModel.provId = provId
          this.formModel.cityId = cityId
          this.formModel.distId = distId
          this.haddlerQuerySitesNearby()
        }
      }
    }
  },
  onLoad(options) {
    if (options?.sheetId) {
      this.sheetId = options.sheetId
      this.queryApplyFaceDetailByid(options.sheetId)
    } else {
      this.getSendAddess()
    }
  },
  onUnload() {
    uni.setStorageSync('recommendSite', [])
  },
  onShow() {},
  methods: {
    onShowAccountToolTips() {
      this.isAccountTooltips = true
    },
    onCloseAccountToolTips() {
      this.isAccountTooltips = false
    },
    onChangeNetWork() {
      uni.navigateTo({
        url: `/pagesPackage/searchNetwork/searchNetwork?mode=1`
      })
    },
    async onSubmitApplyFace() {
      let params = {}
      const {
        businessLicense,
        businessLicenseUrl,
        back,
        backUrl,
        front,
        frontUrl,
        qualType,
        creditCode,
        linkIdCardNumber,
        certName,
        customerMobile,
        customerName,
        siteName,
        address,
        dist,
        city,
        prov,
        goodsTypeList,
        ...rest
      } = this.formModel
      if (!prov || !dist || !city) {
        showTip('请选择省市区')
        return
      }
      if (!address) {
        showTip('请输入详细地址')
        return
      }
      if (!siteName) {
        showTip('请选择合作网点')
        return
      }
      if (!customerName) {
        showTip('请输入联系人姓名')
        return
      }
      if (!customerMobile) {
        showTip('请输入联系人电话')
        return
      }
      if (!isMobileOrTel(customerMobile)) {
        showTip('联系人电话格式不正确')
        return
      }
      if (qualType === CRE_TYPES.PERSONAL.key) {
        if (!frontUrl) {
          showTip('请上传身份证人像面')
          return
        }
        if (!backUrl) {
          showTip('请上传身份证国徽面')
          return
        }
        params = {
          qualType,
          front,
          back,
          certName,
          linkIdCardNumber,
          customerMobile,
          customerName,
          siteName,
          address,
          dist,
          city,
          prov,
          goodsType: goodsTypeList,
          appId: this.applyAppId,
          ...rest
        }
      } else {
        if (!businessLicenseUrl) {
          showTip('请上传营业执照')
          return
        }
        params = {
          qualType,
          businessLicense,
          creditCode,
          customerMobile,
          customerName,
          siteName,
          address,
          dist,
          city,
          prov,
          goodsType: goodsTypeList,
          appId: this.applyAppId,
          ...rest
        }
      }

      if (this.isLoading) return
      this.isLoading = true
      if (this.sheetId) params.sheetId = this.sheetId
      const { status, result, message } = await submitApplyFace(params)
      const self = this
      if (status) {
        showTip('提交成功，请等待审核')
        uni.navigateTo({
          url: `/pagesPackage/applyFaceSheet/applyFaceDetail/applyFaceDetail?sheetId=${result}`,
          success() {
            self.isLoading = false
          }
        })
      } else {
        this.isLoading = false
        showTip(message)
      }
    },
    onSelectAdress() {
      uni.navigateTo({
        url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=9`
      })
    },
    onShowArea() {
      this.showArea = true
    },
    onHiddenArea() {
      this.showArea = false
      this.haddlerQuerySitesNearby()
    },
    onUploadImg(key) {
      this.imageKey = key
      this.$refs.upLoadDialogTips.open()
    },
    onUpLoad() {
      this.onChooseImage(this.imageKey)
    },
    onPoto() {
      uni.navigateTo({
        url: `/pagesPackage/realNameAuth/openCamera?imageKey=${this.imageKey}`
      })
    },
    onChooseImage(key) {
      const that = this
      uni.chooseImage({
        // 限制上传图片张数
        count: 1,
        sourceType: ['album'],
        // 成功之后的回调函数
        success: res => {
          console.log('-----onChooseImage0:', res)
          let imgSize = 0
          if (res && res.tempFiles && res.tempFiles[0]) {
            imgSize = res.tempFiles[0].size
          }
          if (Number(imgSize) > Number(4194304)) {
            uni.showToast({
              title: '图片大小不能超过4M',
              icon: 'none'
            })
            return
          }
          const imgUrl = res.tempFilePaths[0]
          that.upLoadImage(key, imgUrl)
        },
        fail: err => {
          console.log('-----onChooseImage1:', err)
        }
      })
    },
    async upLoadImage(key, imgUrl) {
      const that = this
      const tokenRes = await that.getUploadToken()
      if (tokenRes && tokenRes.status) {
        const resp = await that.upLoadFile(tokenRes.result, imgUrl)
        if (resp) {
          const parseObj = await that.parseQualification(key, resp.fileName)
          if (parseObj) {
            const { qualificationName, qualificationIDCard, qualificationCreditCode } = parseObj
            if (key === 'certUrl') {
              that.formModel.businessLicense = resp.fileName
              that.formModel.businessLicenseUrl = imgUrl
              that.formModel.creditCode = qualificationCreditCode
            } else if (key === 'frontUrl') {
              that.formModel.front = resp.fileName
              that.formModel.frontUrl = imgUrl
              that.formModel.linkIdCardNumber = qualificationIDCard
              that.formModel.certName = qualificationName
            } else if (key === 'reverseUrl') {
              that.formModel.back = resp.fileName
              that.formModel.backUrl = imgUrl
            }
          }
        } else {
          showTip('识别失败,请提升照片清晰度后重试')
        }
      }
    },
    onCellClick(tab) {
      this.formModel.qualType = tab.value
    },
    onSelectGoods() {
      uni.navigateTo({
        url: '/pagesPackage/realNameAuth/goodsType'
      })
    },
    /**
     * 选择省市区
     */
    getRegionData() {
      if (this.isDianShang) return
      this.$refs.regionRef.showRegion()
      this.regionVisible = true
    },
    /**
     * 确定省市区选择
     */
    confirmRegion() {
      console.log('this.$refs.regionRef.$data', this.$refs.regionRef.$data)
      const region = this.$refs.regionRef.$data
      const province = region.provinceList[region.regionIndex[0]].text
      const provinceCode = region.provinceList[region.regionIndex[0]].value
      const city = region.cityList[region.regionIndex[1]].text
      const cityCode = region.cityList[region.regionIndex[1]].value
      const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]].text : ''
      const districtCode = region.districtList[region.regionIndex[2]]
        ? region.districtList[region.regionIndex[2]].value
        : ''
      this.regionText = `${province}-${city}-${district}`
      this.formModel.prov = province
      this.formModel.city = city
      this.formModel.dist = district
      this.formModel.provId = provinceCode
      this.formModel.cityId = cityCode
      this.formModel.distId = districtCode
      this.$refs.regionRef.hideRegion()
      this.haddlerQuerySitesNearby()
    },

    /**
     * 取消省市区选择
     */
    cancelRegion() {
      setTimeout(() => {
        this.setData({
          regionVisible: false
        })
      }, 100)
    },
    async haddlerQuerySitesNearby() {
      const { prov, city, dist, address } = this.formModel
      if (prov && city && dist && address) {
        const { status, result, message } = await querySitesNearby({
          provinces: prov,
          city,
          district: dist,
          address,
          pageSize: 12,
          current: 1
        })

        if (status) {
          uni.setStorageSync('recommendSite', [])
          if (result?.list?.length > 0) {
            this.recommendSite = result.list
            this.formModel.siteName = result.list[0].siteName
            this.formModel.siteCode = result.list[0].siteCode
            this.formModel.sitePhone = result.list[0].sitePhone
            uni.setStorageSync('recommendSite', result.list)
          }
        } else {
          showTip(message)
        }
      }
    },
    async queryApplyFaceDetailByid(id) {
      const { status, result, message } = await queryApplyFaceDetail({ sheetId: id })
      if (status) {
        const detailInfos = result
        const applyFaceDetail = result.offlineSheet
        const allKeys = { ...detailInfos, ...applyFaceDetail }
        console.log('allKeys', allKeys)
        this.formModel = {
          prov: allKeys?.prov,
          city: allKeys?.city,
          dist: allKeys?.dist,
          provId: allKeys?.provId,
          cityId: allKeys?.cityId,
          distId: allKeys?.distId,
          address: allKeys?.tinyAddress,
          siteName: allKeys?.siteName,
          sitePhone: allKeys?.sitePhone,
          siteCode: allKeys?.siteCode,
          customerName: allKeys?.linkName,
          customerMobile: allKeys?.linkPhone,
          certName: allKeys?.certName,
          linkIdCardNumber: allKeys?.linkIdCardNumber,
          creditCode: allKeys?.creditCode,
          qualType: allKeys?.qualType,
          front: allKeys?.frontFileName,
          back: allKeys?.backFileName,
          frontUrl: allKeys?.front,
          backUrl: allKeys?.back,
          businessLicense: allKeys?.businessLicenseFileName,
          businessLicenseUrl: allKeys?.businessLicense,
          goodsTypeList: allKeys?.goodsType || []
        }
        if (this.applyAppId !== allKeys.appId) {
          this.formModel.front = undefined
          this.formModel.back = undefined
          this.formModel.businessLicense = undefined
          this.formModel.frontUrl = undefined
          this.formModel.backUrl = undefined
          this.formModel.businessLicenseUrl = undefined
        }
        this.regionText = `${allKeys.prov}-${allKeys.city}-${allKeys.dist}`
      } else {
        uni.showToast({
          icon: 'none',
          title: message
        })
      }
    },
    /**
     * 获取寄件人列表
     */
    async getSendAddess() {
      const { status, result } = await getDefaultAddressForMini({})
      if (status && result) {
        const {
          senderProvince,
          senderProvinceId,
          senderCity,
          senderCityId,
          senderCountry,
          senderCountryId,
          senderAddr,
          senderMobilePhone,
          senderName
        } = result
        this.formModel.prov = senderProvince
        this.formModel.city = senderCity
        this.formModel.dist = senderCountry
        this.formModel.provId = senderProvinceId
        this.formModel.cityId = senderCityId
        this.formModel.distId = senderCountryId
        this.formModel.address = senderAddr
        this.formModel.customerName = senderName
        this.formModel.customerMobile = senderMobilePhone
        this.regionText = `${senderProvince}-${senderCity}-${senderCountry}`
        this.haddlerQuerySitesNearby()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.mb-28 {
  margin-bottom: 28rpx;
}

.read-name-auth-wrap {
  padding-bottom: 120rpx;
  .classprocess {
    width: 100%;
    padding: 46rpx 20rpx 80rpx;
    box-sizing: border-box;
    overflow: hidden;
    .processline {
      position: relative;
      width: 626rpx;
      height: 4rpx;
      background: #dedede;
      margin: 0 auto;
      .step {
        position: absolute;
        top: -14rpx;
        background: #f3f3f3;
        width: 32rpx;
        height: 32rpx;
        &.activer {
          width: 40rpx;
          height: 40rpx;
          top: -18rpx;
          .steptext {
            color: #333333;
          }
        }
        .blueline {
          position: absolute;
          left: 40rpx;
          top: 18rpx;
          width: 132rpx;
          background: #0659ee;
          height: 4rpx;
        }
        .stepnum {
          width: 32rpx;
          height: 32rpx;
          font-size: 24rpx;
          color: #999999;
          line-height: 32rpx;
          text-align: center;
          background: #dedede;
          font-weight: lighter;
          border-radius: 16rpx;
        }
        .steptext {
          position: absolute;
          top: 42rpx;
          left: 50%;
          width: 160rpx;
          margin-left: -80rpx;
          color: #999999;
          font-size: 24rpx;
          text-align: center;
        }
        .stepimgInner {
          width: 40rpx;
          height: 40rpx;
          .stepimg {
            width: 40rpx;
            height: 40rpx;
          }
        }
      }
      .stepone {
        left: 0;
      }
      .stepscond {
        left: 50%;
        margin-left: -16rpx;
      }
      .stepThird {
        right: 0;
      }
    }
  }
  .content-wrap {
    width: 100%;
    .group-wrap {
      border-radius: 24rpx;
      .group-title {
        color: #333333;
        line-height: 40rpx;
        height: 40rpx;

        &.mb-36 {
          margin-bottom: 36rpx;
        }
      }

      .item-wrap {
        .flex,
        &.flex {
          display: flex;
          align-items: center;

          .item__label {
            width: 168rpx;
            font-size: 28rpx;
          }

          .item__content {
            width: 446rpx;
            min-height: 56rpx;
            input {
              width: 100%;
              height: 56rpx;
              padding-left: 30rpx;
            }
          }
        }
        .adresswrap {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          position: relative;
          width: 100%;
          padding-right: 20rpx;
          box-sizing: border-box;
          background: #ffffff;
          border-bottom: 2rpx solid #e6e6e6;
          .adressselect {
            width: 600rpx;
            .item-inner-wrap {
              &::after {
                content: ' ';
                position: absolute;
                right: 20rpx !important;
              }
            }
            .item__content {
              width: 360rpx;
            }
          }
          .adressbook {
            position: relative;
            width: 106rpx;
            height: 224rpx;
            line-height: 224rpx;
            font-size: 28rpx;
            color: #333333;
            padding-left: 23rpx;
            box-sizing: border-box;
            &::before {
              content: '';
              position: absolute;
              left: 0;
              top: 50%;
              transform: translateY(-50%);
              width: 1rpx;
              height: 134rpx;
              background: #e6e6e6;
            }
          }
        }
        .item-inner-wrap {
          width: 100%;
          min-height: 112rpx;
          background: #ffffff;
          padding: 28rpx;
          box-sizing: border-box;
          &.mt-20 {
            margin-top: 20rpx;
          }
          &.item-inner-wrap {
            position: relative;

            &:not(:last-child):before {
              content: ' ';
              position: absolute;
              bottom: 0;
              left: 0;
              right: 0;
              background-color: #e6e6e6;
              height: 1rpx;
            }

            &.select:after {
              content: ' ';
              width: 20rpx;
              height: 20rpx;
              border-top: 2rpx solid #999999;
              border-right: 2rpx solid #999999;
              transform: rotate(45deg);
              position: absolute;
              right: 40rpx;
            }
          }
        }

        .item__tips {
          color: #999999;
          font-size: 22rpx;
        }

        &.cell {
          position: relative;

          &:not(:last-child):before {
            content: ' ';
            position: absolute;
            bottom: 0;
            left: -28rpx;
            right: -28rpx;
            background-color: #e6e6e6;
            height: 1rpx;
          }

          &.select:after {
            content: ' ';
            width: 20rpx;
            height: 20rpx;
            border-top: 2rpx solid #999999;
            border-right: 2rpx solid #999999;
            transform: rotate(45deg);
            position: absolute;
            right: 0;
          }
        }

        &.sender-address-wrap,
        &.goods-type-wrap {
          padding-top: 16rpx;
          &.select:after {
            top: 62rpx;
          }

          .flex {
            height: 68rpx;
          }
        }

        &.goods-type-wrap {
          padding-bottom: 20rpx;
        }

        .item__label {
          display: flex;
          align-items: center;
          color: #333333;
          line-height: 40rpx;
          font-weight: 500;
          position: relative;
          font-size: 28rpx;

          &.is-required:before {
            content: '*';
            color: #f5242d;
            font-size: 28rpx;
            position: absolute;
            left: -16rpx;
          }

          .item__label--desc {
            flex-grow: 1;
            text-align: right;
            font-size: 24rpx;
            color: #999999;
          }
        }

        .item__content {
          &.cer_type_wrap {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-left: 30rpx;
            .cer_type {
              width: calc((100% - 54rpx) / 2);
              background-color: #f7f7f7;
              color: #333333;
              height: 64rpx;
              line-height: 64rpx;
              border-radius: 34rpx;
              font-size: 28rpx;
              text-align: center;

              &.is-selected {
                background-color: #eaf4ff;
                color: #0659ee;
              }
            }
          }

          &.cer_img_wrap {
            display: flex;
            justify-content: space-between;

            .cer_img_content {
              background-color: #fff;
              width: calc((100% - 22rpx) / 2);
              display: flex;
              flex-direction: column;

              .tips {
                margin-top: 20rpx;
                font-size: 24rpx;
                color: #666666;
                line-height: 33rpx;
                text-align: center;

                .tips-name {
                  margin-left: 10rpx;
                  color: #404040;
                }
              }

              .cer_img {
                position: relative;
                overflow: hidden;
                height: 200rpx;
                width: 100%;
                box-shadow: 0px 0px 32rpx 0px rgba(54, 78, 88, 0.08);
                border-radius: 16rpx;

                .cer_img__fg {
                  width: 80rpx;
                  height: 80rpx;
                  position: absolute;
                  z-index: 2;
                  top: 50%;
                  left: 50%;
                  margin-top: -40rpx;
                  margin-left: -40rpx;
                }

                .cer_img__bg {
                  position: absolute;
                  width: 100%;
                  height: 200rpx;
                  left: 0;
                  top: 0;
                }
                .inputagain {
                  position: absolute;
                  bottom: 0;
                  left: 0;
                  width: 100%;
                  height: 44rpx;
                  line-height: 44rpx;
                  font-size: 22rpx;
                  text-align: center;
                  color: #ffffff;
                  background: rgba(0, 0, 0, 0.6);
                }
              }
            }
          }

          &.business_license_img_wrap {
            display: flex;
            justify-content: center;

            .business_license_img_content {
              background-color: #fff;
              width: 496rpx;
              display: flex;
              flex-direction: column;

              .business_license_img {
                position: relative;
                overflow: hidden;
                height: 325rpx;
                width: 100%;
                box-shadow: 0px 0px 32rpx 0px rgba(54, 78, 88, 0.08);
                border-radius: 16rpx;

                .business_license_img__fg {
                  width: 80rpx;
                  height: 80rpx;
                  position: absolute;
                  z-index: 2;
                  top: 50%;
                  left: 50%;
                  margin-top: -40rpx;
                  margin-left: -40rpx;
                }

                .business_license_img__bg {
                  position: absolute;
                  width: 100%;
                  height: 325rpx;
                  left: 0;
                  top: 0;
                }
                .inputagain {
                  position: absolute;
                  bottom: 0;
                  left: 0;
                  width: 100%;
                  height: 46rpx;
                  line-height: 46rpx;
                  font-size: 22rpx;
                  text-align: center;
                  color: #ffffff;
                  background: rgba(0, 0, 0, 0.3);
                }
              }
            }
          }

          input {
            font-size: 28rpx;
            color: #333333;
          }
        }
      }
    }
    .submitwrap {
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      background: #ffffff;
      padding: 20rpx 0 30rpx;
      z-index: 88;
    }
    .submit-btn {
      width: 600rpx;
      background-color: #0659ee;
      color: #fff;
      height: 88rpx;
      line-height: 88rpx;
      border-radius: 44rpx;
      text-align: center;
      margin: 0 auto;
    }
  }
}
.adressDetal {
  width: 100%;
  font-size: 28rpx;
  line-height: 42rpx;
  color: #999999;
  padding: 2rpx 10rpx 0 30rpx;
  box-sizing: border-box;
}
.dateSelect {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 28rpx;
  color: #333333;
  padding-left: 30rpx;
  .uni-list-cell-db {
    width: 43%;
    .uni-input {
      width: 100%;
      height: 88rpx;
      line-height: 88rpx;
      font-size: 28rpx;
      color: #333333;
      text-align: center;
    }
    .uni-inputholder {
      width: 100%;
      height: 88rpx;
      line-height: 88rpx;
      text-align: center;
      font-size: 28rpx;
      color: #999999;
    }
  }
}
.shopAdress {
  width: 100%;
  textarea {
    width: 100%;
    min-height: 56rpx;
    padding: 10rpx 0 0 30rpx;
    font-size: 28rpx;
    color: #333333;
    box-sizing: border-box;
  }
}
.textarea {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 56rpx;
  padding-left: 30rpx;
  font-size: 28rpx;
  color: #333333;
  word-break: break-all;
  box-sizing: border-box;
  .areaplacehold {
    font-size: 28rpx;
    color: #808080;
    line-height: 56rpx;
  }
  .areaplacetext {
    line-height: 48rpx;
    color: #333333;
  }
}
.disabled {
  border-radius: 6rpx;
  overflow: hidden;
  input {
    color: #999999 !important;
  }
  textarea {
    color: #999999 !important;
  }
  .textarea {
    color: #999999 !important;
  }
}
.zto-left-tips {
  position: relative;
  .tool-tips {
    position: absolute;
    top: -110rpx;
    left: -40rpx;
    z-index: 666;
    &.mobile-tool-tips {
      top: -90rpx;
    }
    .tool-content {
      width: 492rpx;
      padding: 15rpx 17rpx;
      font-size: 24rpx;
      background: rgba(0, 0, 0, 0.7);
      border-radius: 16rpx;
      font-weight: 400;
      color: #ffffff;
      display: flex;
      align-items: center;
      .tool-text {
        flex: 1;
      }
    }
    .tool-arrow {
      width: 0;
      height: 0;
      border: 10rpx solid transparent;
      border-top-color: rgba(0, 0, 0, 0.75);
      position: absolute;
      left: 50rpx;
    }
    .tool-close {
      width: 24rpx;
      height: 24rpx;
      background: url('https://fscdn.zto.com/fs21/M01/C5/5A/CgRRhWORzr-ADVRcAAACBcIKhHY573.png') no-repeat center;
      background-size: 100% 100%;
    }
  }

  .zto-left-tips-image {
    padding-left: 8rpx;
    width: 26rpx;
    height: 26rpx;
    display: block;
  }
}
</style>
