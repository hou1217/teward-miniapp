<template>
  <view class="read-name-auth-wrap">
    <view class="classprocess">
      <view class="processline">
        <view class="step stepone activer">
          <view class="blueline"></view>
          <view class="stepimgInner">
            <image class="stepimg" src="https://fscdn.zto.com/fs41/M05/01/7A/CgRReWPt04-AZuDvAAAIXCZtskQ384.png" />
          </view>
          <view class="steptext">填写信息</view>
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
                  <input v-model="regionText" class="uni-input" placeholder="选择省市区" @tap="getRegionData" />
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
                      placeholder="请填写详细地址"
                      maxlength="100"
                      @blur="onHiddenArea"
                    />
                    <view v-else class="textarea" @click="onShowArea">
                      <text v-if="formModel.address" class="areaplacetext">{{ formModel.address }}</text>
                      <text v-else class="areaplacehold">请填写详细地址</text>
                    </view>
                  </view>
                </view>
              </view>
            </view>
            <view class="adressbook">
              <text @tap="onSelectAdress">地址薄</text>
            </view>
          </view>

          <view class="item-inner-wrap flex select">
            <view class="item__label">合作网点</view>
            <view class="item__content">
              <input v-model="formModel.mobile" class="uni-input" placeholder="请选择合作的网点" />
            </view>
          </view>
          <view class="item-inner-wrap flex">
            <view class="item__label">联系人姓名</view>
            <view class="item__content">
              <input v-model="formModel.mobile" class="uni-input" placeholder="请填写联系人姓名" />
            </view>
          </view>

          <view class="item-inner-wrap flex">
            <view class="item__label">手机号</view>
            <view class="item__content">
              <input v-model="formModel.name" class="uni-input" placeholder="请填写手机号" />
            </view>
          </view>

          <view class="item-inner-wrap flex select">
            <view class="item__label">物品类型</view>
            <view class="item__content">
              <input
                v-model="goodsTypeStr"
                class="uni-input"
                placeholder="请选择物品类型（选填）"
                @tap="onSelectGoods"
              />
            </view>
          </view>
          <block v-if="formModel.qualType === CRE_TYPES.PERSONAL.key">
            <view class="item-inner-wrap mt-20">
              <view class="item__label mb-28">
                身份证
                <view class="item__label--desc">请确保图片清晰，四角完整</view>
              </view>
              <view class="item__content cer_img_wrap">
                <view class="cer_img_content" @tap="onUploadImg('frontUrl')">
                  <view class="cer_img">
                    <image
                      class="cer_img__bg"
                      :src="formModel.frontUrl ? formModel.frontUrl : '/pagesPackage/static/image/sfz_tx.png'"
                    ></image>
                    <image
                      v-if="!formModel.frontUrl"
                      class="cer_img__fg"
                      src="/pagesPackage/static/image/zxj.png"
                    ></image>
                    <view v-if="formModel.frontUrl" class="inputagain">重新上传</view>
                  </view>
                  <view class="tips"
                    >身份证
                    <text class="tips-name">人面像</text>
                  </view>
                </view>
                <view class="cer_img_content" @tap="onUploadImg('reverseUrl')">
                  <view class="cer_img">
                    <image
                      class="cer_img__bg"
                      :src="formModel.reverseUrl ? formModel.reverseUrl : '/pagesPackage/static/image/sfz_gh.png'"
                    ></image>
                    <image
                      v-if="!formModel.reverseUrl"
                      class="cer_img__fg"
                      src="/pagesPackage/static/image/zxj.png"
                    ></image>
                    <view v-if="formModel.reverseUrl" class="inputagain">重新上传</view>
                  </view>
                  <view class="tips"
                    >身份证
                    <text class="tips-name">国徽面</text>
                  </view>
                </view>
              </view>
            </view>
            <view class="item-inner-wrap flex">
              <view class="item__label">身份证号</view>
              <view class="item__content">
                <input v-model="formModel.name" class="uni-input" placeholder="请输入身份证号" />
              </view>
            </view>
          </block>
          <block v-if="formModel.qualType === CRE_TYPES.ENTERPRISE.key">
            <view class="item-inner-wrap mt-20">
              <view class="item__label mb-28">
                社会统一信用代码
                <view class="item__label--desc">请确保图片清晰，四角完整</view>
              </view>
              <view class="item__content business_license_img_wrap">
                <view class="cer_img_content">
                  <view class="business_license_img_content">
                    <view class="business_license_img" @tap="onUploadImg('certUrl')">
                      <image
                        class="business_license_img__bg"
                        :src="formModel.certUrl ? formModel.certUrl : '/pagesPackage/static/image/yyzz.png'"
                      ></image>
                      <image
                        v-if="!formModel.certUrl"
                        class="business_license_img__fg"
                        src="/pagesPackage/static/image/zxj.png"
                      ></image>
                      <view v-if="formModel.certUrl" class="inputagain">重新上传</view>
                    </view>
                  </view>
                </view>
              </view>
            </view>
            <view class="item-inner-wrap flex">
              <view class="item__label">社会统一信用代码</view>
              <view class="item__content">
                <input v-model="formModel.name" class="uni-input" placeholder="请输入社会统一信用代码" />
              </view>
            </view>
          </block>
        </view>
      </view>
      <view class="submitwrap">
        <view class="submit-btn" @tap="onSubmit">提 交</view>
      </view>
    </view>
    <!-- 省-市-区选择弹框 -->
    <region ref="regionRef" :region-txt="regionText" @confirmDate="confirmRegion" @cancel="cancelRegion"></region>

    <UploadDemo @onChooseImage="onChooseImage" :showUp.sync="showUp" :imageKey="imageKey" />
  </view>
</template>

<script>
import region from '@/components/region/region'
import vanPopup from '@/components/popup/index'
import { dto } from '@/utils/userDto.js'
import UploadDemo from './upLoadDialog'
import { isBlank, isMobile, isIdCard } from '@/utils/util'
import { uploadUrl, wxLogin, login, wxGetUserInfo, miniappLogin, ENV } from '@/utils/service.js'
import {
  queryCertificationInfo,
  saveCertificationInfo,
  queryInfoByCreditCodeOrCompanyName
} from '@/utils/certificationService'

const CRE_TYPES = {
  // 个人
  PERSONAL: {
    key: '10',
    title: '个人'
  },
  // 企业/公司
  ENTERPRISE: {
    key: '20',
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

const app = getApp()
export default {
  components: {
    region,
    UploadDemo
  },
  data() {
    return {
      regionVisible: false,
      CRE_TYPES,
      formModel: {
        qualType: CRE_TYPES.PERSONAL.key, // 资质类型:10-个体,20-公司/企业
        certType: '01', // 01-身份证 02：临时居民身份证 03：户口薄 04：中国人民解放军军人身份证件 05：中国人民武装警察 身份证件
        name: undefined, // 姓名/法人
        certNo: undefined, // 身份证号
        creditCode: undefined, // 社会统一信用代码
        address: undefined, // 住所
        certUrl: undefined, // 营业执照url
        frontUrl: undefined, // 身份证正面url
        reverseUrl: undefined, // 身份证反面url

        contactManMobile: undefined, // 联系手机
        contactMan: undefined, // 联系人
        goodsTypeList: [],

        siteCode: undefined, // 合作网点编号
        siteName: undefined // 合作网点名称
      },

      showUp: false, // 打开上传图片的示例
      imageKey: undefined, // 图片的类型
      submitFlag: true,
      showArea: false,
      tapOptions,
      sendAdress: {},
      regionText: undefined
    }
  },
  computed: {
    goodsTypeStr() {
      if (this.formModel.goodsTypeList?.length > 0) {
        return this.formModel.goodsTypeList.join(',')
      }
      return ''
    }
  },
  onLoad(options) {},
  onShow() {
    const { name, phone, province, city, district, address } = this.sendAdress
    if (province && city && district) {
      this.formModel.province = province
      this.formModel.city = city
      this.formModel.district = district
      this.formModel.address = address
      this.regionText = `${province}-${city}-${district}`
    }
  },
  methods: {
    onSelectAdress() {
      uni.navigateTo({
        url: `/pagesPackage/sendAddressBook/sendAddressBook?mode=9`
      })
    },
    onShowArea() {
      if (this.isDianShang) return
      this.showArea = true
    },
    onHiddenArea() {
      this.showArea = false
    },
    changeProp(prop) {
      this.$set(this.isShowObj, prop, true)
    },
    bindStartChange(e) {
      this.formModel.validStart = e.detail.value
    },
    bindEndChange(e) {
      this.formModel.validEnd = e.detail.value
    },

    // 根据社会统一编码或者企业名称查询资质
    async onQueryInfoByCreditCodeOrCompanyName(cell) {
      if (['creditCode'].includes(cell.prop)) {
        const { qualType, creditCode } = this.formModel
        if (!creditCode) return
        const paramsObj = { qualType, creditCode, shareCode: this.shareCode }
        const params = {}
        for (const key in paramsObj) {
          if (paramsObj[key]) params[key] = paramsObj[key]
        }
        const { status, result, message } = await queryInfoByCreditCodeOrCompanyName(params)
        if (status && result) {
          const { comSocialCreditNo } = result
          this.formModel.creditCode = comSocialCreditNo
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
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
    onUploadImg(key) {
      this.showUp = true
      this.imageKey = key
    },
    onChooseImage(key) {
      const that = this
      uni.chooseImage({
        // 限制上传图片张数
        count: 1,
        sourceType: ['album'],
        // 成功之后的回调函数
        success: res => {
          const imgSize = res.tempFiles[0].size
          if (Number(imgSize) > Number(4194304)) {
            uni.showToast({
              title: '图片大小不能超过4M',
              icon: 'none'
            })
            return
          }
          const imgUrl = res.tempFilePaths[0]
          that.upLoadImage(key, imgUrl)
        }
      })
    },
    upLoadImage(key, imgUrl) {
      uni.showLoading({
        title: '上传中'
      })
      const that = this
      let url = `${uploadUrl}/certificate/parseBusinessLicense`
      if (key === 'frontUrl') {
        url = `${uploadUrl}/certificate/parseFrontIDCard`
      } else if (key === 'reverseUrl') {
        url = `${uploadUrl}/certificate/parseBackIDCard`
      }
      const header = {
        'X-Token': dto.getUserDto.xToken
      }
      if (ENV === 'test2') {
        header['x-dubbo-tag'] = 'fat2'
      }
      uni.uploadFile({
        url,
        filePath: imgUrl,
        name: 'file',
        header,
        formData: {
          appkey: 'yddProduct',
          time: new Date().getTime()
        },
        success: res => {
          const { status, result } = JSON.parse(res.data)
          if (status) {
            that.formModel[key] = imgUrl
            if (key === 'frontUrl') {
              const { qualificationIDCard, qualificationName } = result
              that.formModel.cerNoId = qualificationIDCard
              that.formModel.cerName = qualificationName
              if (!qualificationIDCard || !qualificationName) {
                uni.showModal({
                  title: '部分识别',
                  content: '部分信息无法识别,请重新上传',
                  showCancel: false,
                  confirmText: '确定',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE'
                })
              }
            } else {
              const { qualificationCreditCode } = result
              that.formModel.creditCode = qualificationCreditCode
            }
          } else {
            uni.showModal({
              title: '识别失败',
              content: '识别失败,请提升照片清晰度后重试',
              showCancel: false,
              confirmText: '确定',
              cancelColor: '#333333',
              confirmColor: '#0659EE'
            })
          }
        },
        fail: res => {
          uni.showModal({
            title: '识别失败',
            content: '识别失败,请提升照片清晰度后重试',
            showCancel: false,
            confirmText: '确定',
            cancelColor: '#333333',
            confirmColor: '#0659EE'
          })
        },
        complete: res => {
          uni.hideLoading()
          that.showUp = false
        }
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
      this.formModel.province = province
      this.formModel.city = city
      this.formModel.district = district
      this.formModel.provinceCode = provinceCode
      this.formModel.cityCode = cityCode
      this.formModel.districtCode = districtCode
      this.$refs.regionRef.hideRegion()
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
    // 关闭授权弹窗
    closeAuthPopup() {
      this.authVisible = false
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
    padding: 46rpx 100rpx 98rpx;
    box-sizing: border-box;
    .processline {
      position: relative;
      width: 484rpx;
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
          width: 92rpx;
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
          top: 56rpx;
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
            margin-left: 20rpx;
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
      z-index: 999;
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
</style>
