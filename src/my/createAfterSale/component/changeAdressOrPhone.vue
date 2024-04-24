<template>
  <view class="checkwrapcontent">
    <view v-if="returnTypeList.length > 0" class="typewraps">
      <view class="typetitle">
        <view class="typeinline"></view>
        <text>退回类型</text>
      </view>
      <view class="typelist">
        <text
          v-for="item in returnTypeList"
          :key="item.id"
          :class="curReturnType === item.enumKey ? 'typeactive' : ''"
          @click="onChangeReturnType(item)"
          >{{ item.enumValue }}</text
        >
      </view>
    </view>
    <view class="checkwrap">
      <view class="typewraps">
        <view v-if="curReturnType === editChildren.edit_delivery_address.enumKey" class="checkadress">
          <textarea
            v-model="analisisText"
            placeholder-class="placeHolderclass"
            placeholder="输入或粘贴需要修改的地址信息，示例：张三 18790498302 上海市青浦区华新镇华南路33号"
            maxlength="500"
          ></textarea>
          <view class="checkbtn" @click="analysisAddress">
            <text v-if="analisisText" class="active">识别</text>
            <text v-else>识别</text>
          </view>
        </view>
        <view class="checkform">
          <view class="checkitem">
            <view class="checklabel">运单号</view>
            <view class="checkinput">
              <input
                v-model="subForm.billCode"
                type="text"
                maxlength="25"
                placeholder="请输入运单号(仅支持单个运单号）"
                placeholder-class="placeHolderclass"
                @blur="onChangeBill"
              />
            </view>
          </view>
          <view class="checkitem">
            <view class="checklabel">收件人</view>
            <view class="checkinput">
              <input
                v-model="subForm.newReceiverName"
                placeholder-class="placeHolderclass"
                type="text"
                placeholder="请输入新的收件人姓名（非必填） "
                maxlength="50"
                @blur="newReceiverNameChange"
              />
            </view>
          </view>
          <view class="checkitem">
            <view class="checklabel">收件人手机</view>
            <view class="checkinput">
              <input
                v-model="subForm.newReceiverPhone"
                placeholder-class="placeHolderclass"
                type="text"
                maxlength="20"
                placeholder="请输入新的收件人手机号"
                @blur="newReceiverPhoneChange"
              />
            </view>
          </view>
          <view v-if="curReturnType === editChildren.edit_delivery_address.enumKey" class="checkitem">
            <view class="checklabel">省市区</view>
            <view class="checkinput">
              <picker :value="regioner" mode="region" @change="onAdressChange">
                <view v-if="regioner" class="provincecity">{{ regioner }}</view>
                <view v-else class="placeHolderclass" style="line-height: 48rpx">请选择省市区</view>
              </picker>
              <image
                class="righticon"
                src="https://fscdn.zto.com/fs41/M00/8C/B8/CgRRbWSc7fiALv_8AAABX9Pv6AQ376.png"
              ></image>
            </view>
          </view>
          <view v-if="curReturnType === editChildren.edit_delivery_address.enumKey" class="checkitem">
            <view class="checklabel">详细地址</view>
            <view class="checkinput">
              <input
                v-model="subForm.newReceiverAddress"
                placeholder-class="placeHolderclass"
                type="text"
                placeholder="请输入新的收件人详细地址"
                maxlength="300"
                @blur="newReceiverAddressChange"
              />
            </view>
          </view>
          <!--          <view class="checkitem">-->
          <!--            <view class="checklabel">发起人电话</view>-->
          <!--            <view class="checkinput">-->
          <!--              <input-->
          <!--                v-model="subForm.linkManPhone"-->
          <!--                placeholder-class="placeHolderclass"-->
          <!--                type="text"-->
          <!--                maxlength="20"-->
          <!--                placeholder="请输入发起人电话"-->
          <!--                @blur="linkManPhoneChange"-->
          <!--              />-->
          <!--            </view>-->
          <!--          </view>-->
          <view class="checkitemtext">
            <view class="checktitler">问题描述<text>（非必填）</text></view>
            <view class="checkinput">
              <textarea
                v-model="subForm.description"
                placeholder-class="placeHolderclass"
                type="text"
                placeholder="请输入问题描述"
                maxlength="500"
                @input="descriptionChange"
              />
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { analysisAddressApi, checkMerchantBillCodeWithBillInfoApi, validPhoneApi } from '@/utils/afterSaleApi'
import { editChildren } from '../orderTypeMap'
import { isMobile } from '@/utils/util'

export default {
  name: 'changeAdressOrPhone',
  props: {
    curType: {
      type: String,
      default: ''
    },
    returnTypeList: {
      type: Array,
      default: () => []
    },
    commonData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      analisisText: '',
      editChildren,
      subForm: {
        billCode: undefined,
        description: undefined,
        newReceiverProvince: undefined,
        newReceiverCity: undefined,
        newReceiverCounty: undefined,
        newReceiverAddress: undefined,
        newReceiverName: undefined,
        newReceiverPhone: undefined
      },
      curReturnType: undefined
    }
  },
  computed: {
    regioner() {
      if (this.subForm.newReceiverProvince) {
        return `${this.subForm.newReceiverProvince},${this.subForm.newReceiverCity},${this.subForm.newReceiverCounty}`
      }
      return undefined
    }
  },
  watch: {
    curType: {
      handler(val) {
        this.curReturnType = val
      },
      immediate: true
    },
    commonData: {
      handler(val, older) {
        if (val) {
          for (const key in val) {
            this.subForm[key] = val[key]
          }
          if (val?.billCode !== older?.billCode) {
            this.subForm.billCode = val.billCode
            this.onChangeBill()
          }
        }
      },
      immediate: true
    }
  },
  methods: {
    // 选择售后回退类型
    onChangeReturnType(item) {
      const { enumKey } = item
      this.curReturnType = enumKey
      if (this.subForm?.billCode) {
        this.onChangeBill()
      }
    },
    // 解析地址
    async analysisAddress() {
      if (!this.analisisText) {
        uni.showToast({
          title: '请输入需要解析的内容',
          icon: 'none'
        })
        return
      }
      try {
        const { status, message, result } = await analysisAddressApi({ text: this.analisisText })
        if (status && result && Array.isArray(result) && result.length > 0) {
          const temp = result[0] ? result[0] : {}
          const { name, phone, province, city, district, address } = temp
          this.subForm.newReceiverName = name
          this.subForm.newReceiverPhone = phone
          this.subForm.newReceiverProvince = province
          this.subForm.newReceiverCity = city
          this.subForm.newReceiverCounty = district
          this.subForm.newReceiverAddress = address
          if (phone) {
            this.queryValidPhone(phone)
          }
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (error) {}
    },
    // 选择省市区
    onAdressChange(e) {
      const [province, city, country] = e.detail.value
      this.subForm.newReceiverProvince = province
      this.subForm.newReceiverCity = city
      this.subForm.newReceiverCounty = country

      this.$emit('upDateCommonData', {
        newReceiverProvince: province,
        newReceiverCity: city,
        newReceiverCounty: country
      })
    },
    onChangeBill() {
      if (!this.subForm?.billCode) {
        return
      }
      const { billCode } = this.subForm
      if (this.curReturnType === editChildren.edit_delivery_address.enumKey) {
        this.checkMerchantBillCodeWithBillInfo({ billCode })
      }
      this.billCodeChange(billCode)
    },
    async checkMerchantBillCodeWithBillInfo(params) {
      const { status, result, message, statusCode } = await checkMerchantBillCodeWithBillInfoApi(params)
      if (status) {
        const { receiveName, receiveMobile } = result
        this.subForm.newReceiverName = receiveName || ''
        this.subForm.newReceiverPhone = receiveMobile || ''
        this.$emit('upDateCommonData', { newReceiverName: receiveName || '', newReceiverPhone: receiveMobile || '' })
      } else if (!status && statusCode === 502) {
        uni.showModal({
          title: '当前运单对应的电子面单号暂未绑定，请绑定后重试',
          cancelText: '取消',
          confirmText: '去绑单',
          success: res => {
            if (res.confirm) {
              uni.navigateTo({
                url: `/pagesPackage/center/page/eFace/eFace?companyId=${result.elecId}`
              })
            } else {
              console.log('用户取消了绑单')
            }
          }
        })
      } else {
        this.subForm.newReceiverName = ''
        this.subForm.newReceiverPhone = ''
        this.$emit('upDateCommonData', { newReceiverName: '', receiveMobile: '' })
        uni.showToast({
          title: message,
          icon: 'none'
        })
      }
    },
    init() {
      this.subForm = {
        billCode: undefined,
        description: undefined,
        newReceiverProvince: undefined,
        newReceiverCity: undefined,
        newReceiverCounty: undefined,
        newReceiverAddress: undefined,
        newReceiverName: undefined,
        newReceiverPhone: undefined
      }
    },
    newReceiverNameChange(e) {
      this.$emit('upDateCommonData', { newReceiverName: e.detail.value })
    },
    newReceiverPhoneChange(e) {
      const newReceiverPhone = e.detail.value
      this.$emit('upDateCommonData', { newReceiverPhone })
      this.queryValidPhone(newReceiverPhone)
    },
    queryValidPhone(newReceiverPhone) {
      if (isMobile(newReceiverPhone)) {
        // 如果是手机号, 需要调用后台接口判断是否为虚拟号
        validPhoneApi({ phone: newReceiverPhone })
          .then(res => {
            if (!res.status) {
              uni.showToast({
                title: res.message || '手机号验证失败',
                icon: 'none',
                duration: 3000
              })
            }
          })
          .catch(err => {
            uni.hideLoading()
          })
      }
    },
    newReceiverAddressChange(e) {
      this.$emit('upDateCommonData', { newReceiverAddress: e.detail.value })
    },
    billCodeChange(billCode) {
      this.$emit('upDateCommonData', { billCode })
    },
    descriptionChange(e) {
      this.$emit('upDateCommonData', { description: e.detail.value })
    }
  }
}
</script>

<style lang="scss" scoped>
.checkwrapcontent {
  .typetitle {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    .typeinline {
      width: 8rpx;
      height: 32rpx;
      background: #006aff;
      margin-right: 20rpx;
    }
    text {
      font-size: 28rpx;
      line-height: 40rpx;
      color: #232b3a;
      font-weight: bold;
    }
  }
  .typelist {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    margin-top: 24rpx;
    text {
      display: inline-block;
      width: auto;
      min-width: 180rpx;
      padding: 0 20rpx;
      line-height: 64rpx;
      height: 64rpx;
      border-radius: 32rpx;
      text-align: center;
      background: #f2f3f5;
      font-size: 26rpx;
      color: #232b3a;
      margin-bottom: 28rpx;
      margin-left: 28rpx;
      box-sizing: border-box;
      &:nth-child(3n) {
        margin-right: 0;
      }
      &:nth-last-child(1) {
        margin-bottom: 0;
      }
      &:nth-last-child(2) {
        margin-bottom: 0;
      }
      &:nth-last-child(3) {
        margin-bottom: 0;
      }
    }
    .typeactive {
      background: #e6f0ff;
      color: #006aff;
    }
  }
}
.checkwrap {
  width: 100%;
  .typewraps {
    width: 100%;
    border-radius: 24rpx;
    background: #ffffff;
    padding: 24rpx 28rpx;
    margin-bottom: 20rpx;
    box-sizing: border-box;
    .checkadress {
      width: 100%;
      height: 238rpx;
      background: #f2f3f5;
      border-radius: 20rpx;
      padding: 24rpx;
      box-sizing: border-box;
      textarea {
        width: 100%;
        height: 126rpx;
        padding: 0;
      }
      .adressplaceholder {
        font-size: 28rpx;
        font-weight: normal;
        line-height: 42rpx;
        color: #8b93a4;
      }
      .checkbtn {
        width: 100%;
        text-align: right;
        margin-top: 2rpx;
        text {
          display: inline-block;
          width: 140rpx;
          height: 54rpx;
          line-height: 54rpx;
          border-radius: 27rpx;
          background: #99c3ff;
          color: #ffffff;
          font-size: 28rpx;
          text-align: center;
        }
        .active {
          background: #006aff;
        }
      }
    }
    .checkform {
      width: 100%;
      .checkitem {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        height: 112rpx;
        border-bottom: 1rpx solid #e6e6e6;
        .checklabel {
          width: 172rpx;
          font-size: 28rpx;
          line-height: 48rpx;
          color: #232b3a;
        }
        .checkinput {
          position: relative;
          width: auto;
          height: 48rpx;
          flex: 1 auto;
          input {
            display: inline-block;
            width: 100%;
            height: 48rpx;
            line-height: 48rpx;
            font-size: 28rpx;
            color: #232b3a;
            border: 0;
            outline: 0;
            padding: 0;
          }
          .provincecity {
            display: inline-block;
            width: 100%;
            height: 38rpx;
            line-height: 38rpx;
            font-size: 28rpx;
            color: #232b3a;
          }
          .righticon {
            position: absolute;
            right: 0;
            top: 6rpx;
            width: 36rpx;
            height: 36rpx;
          }
        }
      }
      .checkitemtext {
        padding-top: 32rpx;
        .checktitler {
          width: 100%;
          font-size: 28rpx;
          line-height: 38rpx;
          color: #232b3a;
          margin-bottom: 16rpx;
          text {
            color: #8b93a4;
          }
        }
        .checkinput {
          width: 100%;
          textarea {
            width: 100%;
            height: 160rpx;
            padding: 0;
          }
        }
      }
    }
  }
}
</style>
