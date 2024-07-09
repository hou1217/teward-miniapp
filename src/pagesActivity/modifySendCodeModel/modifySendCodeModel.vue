<template>
  <view class="container">
    <view class="edit-address">
      <view class="edit-address-content">
        <view class="form-items-wrap">
          <view class="itemWrap">
            <view class="itemTitle">模版名称<text class="requred">*</text></view>
            <zto-name-input
              ref="ztoNameInput"
              class="modelName"
              v-model="modifyForm.modelName"
              :isFocusName="fouceObj.modelName"
              :title="null"
              :lableWidth="0"
              :maxlength="10"
              :inputType="'text'"
              :placeholdStr="'请输模版名称，最多10个字符'"
              :errName="errMsgObj.modelName"
              @tapInputName="tapmodelName('modelName')"
              @clearName="clearModelName('modelName')"
              @input="inputModelName"
              @blur="blurName"
            ></zto-name-input>
          </view>
          <view class="itemWrap">
            <view class="itemTitle">寄件信息</view>
            <view class="address-wrap">
              <view class="address-left">
                <view class="form-item">
                  <view class="item-wrap">
                    <view class="label">省市区</view>
                    <view :class="['ibox', { 'ibox-err': errMsgObj.errRegion }]" @tap="showRegion">
                      <view class="ibox-cont regionW">
                        <view
                          v-if="modifyForm.province || modifyForm.city || modifyForm.district"
                          name="editArea"
                          class="picker"
                          >{{ modifyForm.province ? modifyForm.province : '请选择省' }}-{{
                            modifyForm.city ? modifyForm.city : '市'
                          }}-{{ SAddress.modifyForm ? SAddress.modifyForm : '区' }}
                        </view>
                        <view v-else name="editArea" class="picker placeholder">请选择省市区 </view>
                      </view>
                    </view>
                  </view>
                  <view v-if="errMsgObj.errRegion" name="errArea" class="err-message">{{ errMsgObj.errRegion }}</view>
                </view>
              </view>
            </view>
            <view>
              <zto-name-input
                ref="ztoNameInput"
                v-model="modifyForm.address"
                :isFocusName="fouceObj.address"
                :title="'详细地址'"
                :maxlength="50"
                :placeholdStr="'请输入详细地址'"
                :errName="errMsgObj.errAddress"
                @tapInputName="tapmodelName('address')"
                @clearName="clearModelName('address')"
                @input="inputAddress"
                @blur="blurAddress"
                >
              </zto-name-input>
            </view>
          </view>
        </view>
      </view>
    </view>
    <zto-submit-btn ref="submitBtns" :disabled="false" @submitBtn="submitBtn"></zto-submit-btn>
    <!-- 省-市-区选择弹框 -->
    <region ref="regionRef" :region-txt="regionText" @confirmDate="confirmRegion" @cancel="cancelRegion"></region>
  </view>
</template>
<script>
import region from '@/components/region/region'
import { commonMixin } from '@/utils/mixins/commonMixin'
import { locationCommon } from '@/pagesPackage/common/mixins/locationCommon'
import {
  debounce,
  validateAddress,
  parseAddAddress,
  isHasInfo,
  showTip
} from '@/utils/util'
import { batchAnalysisAddressEnhancedApi } from '@/api/address'

import { filterSpace, filterSpaceAll, filterEmoji } from '@/utils/regExps'
import { isAllFullS } from '@/utils/validateInfo'

export default {
  name: 'AddModel',
  components: { region },
  mixins: [commonMixin, locationCommon],
  data() {
    return {
      isFocusName: false, // 是否聚焦 模版名
      isFocusAddress: false, // 是否聚焦 地址
      modifyForm:{
        modelName: null,
        address: null,
        province: null,
        city: null,
        district: null
      },
      fouceObj:{
        modelName: false,
        address: false
      },
      errMsgObj: {
        errName: '',
        errRegion: '',
        errAddress: ''
      },
      cityIds: [], // 选中的省市区id
      mode: 'add',
      regionText: '请选择省-市-区', // 用户输入的智能填写
      isLogin: false,
      isFirstSure: true
    }
  },
  computed: {},
  watch: {},
  onLoad(options) {
    this.setNaviTitle()
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res

    this.getCurrentData() // 检验
    if (isHasInfo(this.address)) {
      this.validateForm()
    }
  },
  onUnload() {},
  methods: {
    setNaviTitle(){
        const title = this.mode === 'edit' ? '编辑模版' : '新增模版'
        uni.setNavigationBarTitle({
          title
        })
    },
    getCurrentData() {
      const pages = getCurrentPages()
      const currPage = pages[pages.length - 1]
      if (currPage && currPage.data) {
        console.log(currPage.data)
      }
    },
    // 打开地图选择位置x
    locationAddress() {
      uni.chooseLocation({
        success: res => {
          batchAnalysisAddressEnhancedApi({
            text: res.address
          })
            .then(res => {
              if (res.status && res.result && Array.isArray(res.result) && res.result.length > 0) {
                const temp = res.result[0]
                parseAddAddress(temp)
                this.$refs.regionRef.updateRegion()
                this.address = {
                  ...this.address,
                  province: temp.province,
                  city: temp.city,
                  district: temp.district,
                  address: temp.address
                }
                this.regionText =
                  temp.province && temp.city && temp.district
                    ? `${temp.province}-${temp.city}-${temp.district}`
                    : '请选择省-市-区'
                this.validateForm()
              }
            })
            .catch(err => {
              showTip('定位失败，请重试', '', 2000)
            })
        }
      })
    },
    confirmRegion() {
      const region = this.$refs.regionRef.$data
      const province = region.provinceList[region.regionIndex[0]].text
      const city = region.cityList[region.regionIndex[1]].text
      const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]].text : ''
      this.regionText = `${province}-${city}-${district}`
      this.$set(this.modifyForm, 'province', province)
      this.$set(this.modifyForm, 'city', city)
      this.$set(this.modifyForm, 'district', district)
      this.$refs.regionRef.hideRegion()
      this.validateRegion()
    },
    // 取消省市区选择
    cancelRegion() {
      setTimeout(() => {
        this.regionVisible = false
      }, 100)
    }, 
    // 切换模版名字
    tapmodelName(key) {
      this.$set(this.fouceObj, key, true)
    },
    blurName(){
      this.$set(this.fouceObj, 'modelName', false)
      this.validateName()
    },
     // 清空模版名
    clearModelName(key) {
      this.$set(this.modifyForm, key, null)
    },
    inputModelName(e) {
      let val = filterEmoji(e.trim())
      if (val && val.length > 10) {
        val = val.slice(0, 10)
      }
      this.$set(this.modifyForm, 'modelName', val)
      this.validateName()
    },
    validateName(){
      const { modelName } = this.modifyForm
      if(!modelName){
        this.$set(this.errMsgObj, 'modelName', '请填写模版名称')
        return false
      } 
      this.$set(this.errMsgObj, 'modelName', null)
      return true
    },
    // 校验表单-省市区
    validateRegion() {
      const { province, city, district } = this.modifyForm
      let errRegion = null
      if (!province || !city || !district) {
        errRegion = '请选择省市区'
      } else {
        const validateRes = validateAddress(province, city, district)
        if (validateRes) {
          errRegion = `请选择正确的${validateRes}信息`
        }
      }
      if(errRegion) {
        this.$set(this.errMsgObj, 'errRegion', errRegion)
        return false
      }
      this.$set(this.errMsgObj, 'errRegion', null)
      return true
    },
    // 清空 信息
    clearData() {
      this.address = {
        name: '',
        phone: '',
        province: '',
        city: '',
        district: '',
        address: '',
        sendAddress: '',
        sendCity: '',
        sendCounty: '',
        sendMan: '',
        sendMobile: '',
        sendProvince: ''
      }
      this.errMsgObj = {
        errName: '',
        errTel: '',
        errRegion: '',
        errAddress: ''
      }
    }, // 切换 地址 view / input
    tapInputAddress() {
      this.validateName()
      this.validateRegion()
    },
    inputAddress(e) {
      let val = e
      if (val && val.length > 50) {
        val = val.slice(0, 50)
      }
      val = filterSpace(filterEmoji(val))
      this.$set(this.modifyForm, 'address', val)
      this.validateDetailAddress()
    },
    blurAddress() {
      this.validateDetailAddress()
      this.$set(this.fouceObj, 'address', false)
    },
    // 校验表单-地址详情
    validateDetailAddress() {
      const { address } = this.modifyForm
      let errAddress = null
      if (!address) {
        errAddress = '请填写详细地址'
      } else if (!address || !address.match(/[\u2E80-\uFE4F]/g) || address.match(/[\u2E80-\uFE4F]/g).length < 4) {
        errAddress = '详细地址至少输入4个汉字'
      } else if (address && address.match(/[\u2E80-\uFE4F]/g).length > 50) {
        errAddress = '详细地址不能超过50位字符'
      }
      if(errAddress) {
         this.$set(this.errMsgObj, 'errAddress', errAddress)
         return false
      }
      this.$set(this.errMsgObj, 'errAddress', null)
      return true
    },
    showRegion() {
      this.$refs.regionRef.showRegion()
    },
    // 校验表单
    async validateForm() {
      const modelName = await this.validateName()
      const address = await this.validateDetailAddress()
      const proviceCity = await thisd.validateRegion()
      if(modelName && address && proviceCity){
        return true
      }
      return false
    },
    getCutPicInfo(e) {
      this.address = {
        ...this.address,
        ...e.userInfo
      }
      this.regionText = e.regionText
      this.intellAddress = e.intellAddress
    },
    getReceiverInfo(e) {
      this.address = {
        ...this.address,
        ...e
      }
    },
    submitBtn() {
      if(this.validateForm()){
        this.submitInfo()
      }
    },
    submitInfo() {}, 
    // 寄件码地址处理
    sendCodeAddress(addressType) {
      const pages = getCurrentPages()
      const lastPage = pages[pages.length - 2]

      if (lastPage) {
        const { province, city, district, address, name, phone } = { ...this.address }
      }
      uni.navigateBack({
        delta: 1
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import './newAddress.scss';

.ibox {
  &.disabled {
    .ibox-cont {
      color: #999;
    }
  }
}

.sender-virtual-content {
  font-size: 30rpx;
  line-height: 40rpx;
  color: #333;
  padding: 0 54rpx 45rpx;
  text-align: center;
}

.receiver-virtual-content {
  font-size: 30rpx;
  line-height: 40rpx;
  color: #333;
  padding: 10rpx 14rpx 20rpx;
  text-align: center;
}
</style>
<style lang="scss">
.modelName {
  width: 100%;
  .item-wrap {
    width: 100%;
    .name-box{
      width: 100%!important;
      .ibox-cont{
        width: 100%;
      }
    }
  }
}
</style>
