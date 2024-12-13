<template
  ><view class="problem-reply-wrap">
    <view class="problem-reply-content">
      <view v-if="orderInfo.problemNo" class="problem-detail-wrap">
        <view class="bill-code-info">
          <view class="bill-code">{{ orderInfo.billCode }}</view>
          <view class="copy" @tap.stop="copyValue(orderInfo.billCode)">
            <image
              class="copy-info"
              src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"
            ></image>
          </view>
        </view>
        <view class="problem-reason">
          <view class="problem-reason-text">问题：{{ orderInfo.problemTypeName }}</view>
          <view class="problem-reason-text">原因：{{ orderInfo.problemExpressReason.join('/') }}</view>
          <view class="problem-reason-text">登记网点：{{ orderInfo.registerSiteName }}</view>
          <view class="problem-reason-text PB0">登记时间：{{ orderInfo.registerTime }}</view>
        </view>
      </view>
      <view v-if="reasonList && reasonList.length > 0" class="reply-area-wrap">
        <view class="reply-title">请选择处理方式：</view>
        <view class="radio-list">
          <view v-for="(item, index) in reasonList" :key="item.code" class="radio-col">
            <view class="select-radio-area" @tap="changeReason(!item.isChecked, index)">
              <zto-radio :checked="item.isChecked" size="middle" class="radio"> </zto-radio>
              <view class="radio-text">
                {{ item.name }}
              </view>
            </view>
            <view
              v-if="
                item.isChecked &&
                  (showSender || showSenderSiteName || (item.childAttributes && item.childAttributes.length > 0))
              "
              class="input-area"
            >
              <view class="point"></view>
              <template v-if="showSender">
                <view class="input-list">
                  <view class="sender-person">
                    <view class="sender-person-text"> 发件人：{{ senderPerson }} </view>
                    <image
                      class="decrypt"
                      :src="
                        isDecrypt
                          ? 'https://fscdn.zto.com/fs41/M05/AC/8B/CgRRbWasg5eAfojWAAAH8RtWzBA456.png'
                          : 'https://fscdn.zto.com/fs8/M03/8C/CE/CgRUnWasg5eAFaX-AAAGiP6VuNQ445.png'
                      "
                      @tap="decryptSender"
                    />
                  </view>
                </view>
              </template>
              <template v-else-if="showSenderSiteName">
                <view class="input-list">
                  <view class="sender-person">
                    <view class="sender-person-text">
                      发件网点：{{ replyConfig.problemBillExtendDTO.sendSiteName || '' }}
                    </view>
                  </view>
                </view>
              </template>
              <template v-else>
                <view v-for="(item2, index2) in item.childAttributes" :key="index2" class="input-list need-input">
                  <view v-if="item2.required" class="required">*</view>
                  <view class="input-list-col">
                    <input
                      v-if="item2.type === 2 || item2.type === 6"
                      v-model="item2.value"
                      class="child-input"
                      type="text"
                      :placeholder="`请填写${item2.type === 2 ? item2.attributeName : ''}`"
                    />
                    <view v-if="item2.type === 3" class="select-open-area">
                      <uni-datetime-picker
                        :ref="`datetime-${index}`"
                        v-model="item2.value"
                        :placeholder="`请选择${item2.attributeName}`"
                        type="datetime"
                        :start="nowTime"
                        :clearIcon="false"
                      />
                      <view class="right-icon" @tap="showDateTimePicker(index)">
                        <image
                          class="right-image"
                          src="https://fscdn.zto.com/fs41/M05/45/18/CgRReWZpBpmAByNyAAABQ4NgRAw900.png"
                        />
                      </view>
                    </view>

                    <view v-if="item2.type === 1" class="select-open-area" @tap="showSelectPop(item2, index2)">
                      <view
                        class="left-text"
                        :class="item2.selectIndex || item2.selectIndex === 0 ? '' : 'placeholder'"
                        >{{
                          item2.selectIndex || item2.selectIndex === 0
                            ? item2.selectName
                            : `请选择${item2.attributeName}`
                        }}</view
                      >
                      <view class="right-icon">
                        <image
                          class="right-image"
                          src="https://fscdn.zto.com/fs41/M05/45/18/CgRReWZpBpmAByNyAAABQ4NgRAw900.png"
                        />
                      </view>
                    </view>
                    <!--                <view v-if="item2.type === 1" class="select-open-area" v-for="(item2, index2) in item.childAttributes" :key="index2"  @tap="showSelectPop(item2, index2)">-->
                    <!--                  <view class="left-text" :class="item2.selectIndex ? '' : 'placeholder'">{{ item2.selectIndex ? item2.selectName : `请选择${item2.attributeName}` }}</view>-->
                    <!--                  <view class="right-icon">-->
                    <!--                    <image class="right-image" src="https://fscdn.zto.com/fs41/M05/45/18/CgRReWZpBpmAByNyAAABQ4NgRAw900.png" />-->
                    <!--                  </view>-->
                    <!--                </view>-->
                    <view v-if="item2.type === 7" class="select-open-area" @tap="goSelectCity(item2, index2)">
                      <view class="left-text" :class="selectCity ? '' : 'placeholder'">{{
                        selectCity
                          ? `${selectCity.receiverName}${selectCity.receiverMobile}${selectCity.receiveProv}${
                              selectCity.receiveCity
                            }${selectCity.receiveDistrict || ''}${selectCity.receiverAddress}`
                          : `请输入新地址`
                      }}</view>
                      <view class="right-icon">
                        <image
                          class="right-image"
                          src="https://fscdn.zto.com/fs41/M05/45/18/CgRReWZpBpmAByNyAAABQ4NgRAw900.png"
                        />
                      </view>
                    </view>
                  </view>
                </view>
              </template>
            </view>
          </view>
        </view>
      </view>
    </view>
    <view class="bottom">
      <view class="bottom-btn">
        <view class="reply-btn" @tap="submit">提交</view>
      </view>
    </view>
    <privacy-pop></privacy-pop>
    <reply-select
      v-if="showSelectPopVisible"
      :list="selectList"
      :select-index="selectIndex"
      @change="changeSelect"
    ></reply-select>
  </view>
</template>
<script>
import dayjs from 'dayjs'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import utils, { isVirtualTelS } from '@/utils/util'
import {
  problemExpressDetailApi,
  getProblemReplyConfigApi,
  queryFrontConfigApi,
  orderDecryptApi,
  replyProblemByWorkBenchApi
} from '@/api/problem'
import ReplySelect from '@/my/problem-reply/components/reply-select.vue'

export default {
  name: 'problem-reply',
  components: { ReplySelect, PrivacyPop },
  data() {
    return {
      isDecrypt: false,
      decryptSenderPerson: '',
      childIndex: null,
      selectIndex: null,
      problemNo: '',
      problemTypeCode: '',
      orderInfo: {},
      replyConfig: {},
      reasonList: [],
      showSelectPopVisible: false,
      selectList: [],
      selectCity: null,
      isFirstLoad: true,
      apolloConfig: {},
      showSender: false,
      showSenderSiteName: false,
      nowTime: dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')
    }
  },
  computed: {
    senderPerson() {
      if (this.isDecrypt) {
        return this.decryptSenderPerson
      }
      const billInfo = this.replyConfig.problemBillExtendDTO || {}
      return `${billInfo.senderName || ''} ${billInfo.senderMobile || ''} ${billInfo.sendProv ||
        ''}${billInfo.sendCity || ''}${billInfo.sendDistrict || ''}${billInfo.senderAddress || ''}`
    }
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    console.log('onPullDownRefresh=================')
    this.queryFrontConfig()
    this.getDetailInfo()
    this.getProblemReplyConfig()
  },
  onLoad(options) {
    this.problemNo = options.problemNo
    this.problemTypeCode = options.problemTypeCode
    console.log('nowTime===', this.nowTime)
  },
  async onShow() {
    const res = await this.$handleUserLogin()
    if (res && this.isFirstLoad) {
      this.queryFrontConfig()
      this.getDetailInfo()
      this.getProblemReplyConfig()
    }
  },
  methods: {
    showDateTimePicker(index) {
      console.log(this.$refs[`datetime-${index}`][0])
      this.$refs[`datetime-${index}`][0].show()
    },
    submit() {
      getApp().globalData.zcatTrack('问题件回复', '提交')
      let hasError = false
      const params = {}
      const filter = this.reasonList.filter(item => item.isChecked)
      console.log('filter===', filter)
      if (!filter || filter.length <= 0) {
        uni.showToast({
          title: '请先选择处理方式',
          icon: 'none',
          mask: true
        })
        return
      }
      params.problemNo = this.problemNo
      params.problemTypeCode = this.replyConfig.formScriptModeConfigDTO.typeCode
      params.problemTypeName = this.replyConfig.formScriptModeConfigDTO.typeName
      params.replyDetail = []
      for (let j = 0; j < filter.length; j++) {
        const replyDetail = {
          code: this.replyConfig.formScriptModeConfigDTO.formAttribute.attributeCode,
          value: filter[j].code,
          childList: []
        }
        console.log('params===========', params)
        if (filter[j].childAttributes && filter[j].childAttributes.length > 0) {
          for (let i = 0; i < filter[j].childAttributes.length; i++) {
            if (filter[j].childAttributes[i].required) {
              if (
                (filter[j].childAttributes[i].type === 2 ||
                  filter[j].childAttributes[i].type === 6 ||
                  filter[j].childAttributes[i].type === 3) &&
                !filter[j].childAttributes[i].value
              ) {
                hasError = true
                uni.showToast({
                  title: `请填写${
                    filter[j].childAttributes[i].type === 2 ? filter[j].childAttributes[i].attributeName : '内容'
                  }`,
                  icon: 'none',
                  mask: true
                })
                break
              }
              if (
                filter[j].childAttributes[i].type === 2 &&
                filter[j].childAttributes[i].value &&
                filter[j].childAttributes[i].attributeCode === 'hf0014'
              ) {
                if (filter[j].childAttributes[i].value && filter[j].childAttributes[i].value.length > 50) {
                  hasError = true
                  uni.showToast({
                    title: `姓名不能超过50个字`,
                    icon: 'none',
                    mask: true
                  })
                  break
                }
              }
              if (
                filter[j].childAttributes[i].type === 2 &&
                filter[j].childAttributes[i].value &&
                filter[j].childAttributes[i].attributeCode === 'hf0013'
              ) {
                const reg = /^[1][3-9]\d{9}$|^([6|9])\d{7}$|^[0][9]\d{8}$|^[6]([8|6])\d{5}$|^(\d{11})([-*])(\d{4})$|^((\d{7,8})|([0]\d{2,3})(-|\*?)(\d{7,8})|([0]\d{2,3})(-|\*?)(\d{7,8})(-|\*)(\d{1,4})|(\d{7,8})(-|\*)(\d{1,4}))$|^(0\d{2,3})?(-?)400\d{7}$|^(0\d{2,3})?(-?)800\d{7}$/
                if (
                  filter[j].childAttributes[i].value &&
                  !isVirtualTelS(filter[j].childAttributes[i].value) &&
                  !reg.test(filter[j].childAttributes[i].value)
                ) {
                  hasError = true
                  uni.showToast({
                    title: `手机号格式有误`,
                    icon: 'none',
                    mask: true
                  })
                  break
                }
              }
              if (filter[j].childAttributes[i].type === 1 && !filter[j].childAttributes[i].selectValue) {
                hasError = true
                uni.showToast({
                  title: `请选择${filter[j].childAttributes[i].attributeName}`,
                  icon: 'none',
                  mask: true
                })
                break
              }
              if (filter[j].childAttributes[i].type === 7 && !this.selectCity) {
                hasError = true
                uni.showToast({
                  title: `请选择${filter[j].childAttributes[i].attributeName}`,
                  icon: 'none',
                  mask: true
                })
                break
              }
            }
            const obj = {}
            if (
              filter[j].childAttributes[i].type === 2 ||
              filter[j].childAttributes[i].type === 3 ||
              filter[j].childAttributes[i].type === 6
            ) {
              obj.code = filter[j].childAttributes[i].attributeCode
              obj.value = filter[j].childAttributes[i].value
              replyDetail.childList.push(obj)
            } else if (filter[j].childAttributes[i].type === 1) {
              obj.code = filter[j].childAttributes[i].attributeCode
              obj.value = filter[j].childAttributes[i].selectValue
              replyDetail.childList.push(obj)
            } else if (filter[j].childAttributes[i].type === 7) {
              obj.code = filter[j].childAttributes[i].attributeCode
              obj.problemAddress = this.selectCity
              if (!this.selectCity.receiveDistrict) {
                delete obj.problemAddress.receiveDistrict
              }
              if (!this.selectCity.receiveDistrictId) {
                delete obj.problemAddress.receiveDistrictId
              }
              replyDetail.childList.push(obj)
            }
          }
        }
        params.replyDetail.push(replyDetail)
      }
      if (hasError) return
      console.log('no err=====', params)
      uni.showLoading()
      replyProblemByWorkBenchApi(params).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        if (res.status) {
          getApp().globalData.zcatTrack(
            '问题件回复成功',
            `${this.orderInfo.billCode}||${this.problemNo}`,
            dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')
          )
          uni.showToast({
            title: '回复成功',
            icon: 'none',
            mask: true
          })
          const lastPage = getCurrentPages()[getCurrentPages().length - 2]
          console.log(lastPage.$vm)
          lastPage.$vm.isFistLoading = true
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
    },
    decryptSender() {
      if (this.isDecrypt) {
        this.isDecrypt = false
        return
      }
      uni.showLoading()
      orderDecryptApi({
        billCode: this.orderInfo.billCode
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        if (res.status) {
          this.isDecrypt = true
          this.decryptSenderPerson = `${res.result.sendName}${res.result.sendMobile}${res.result.sendAddress}`
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    showSenderInfo(option) {
      const questionReplySpecialCode = this.apolloConfig.questionReplySpecialCode
        ? JSON.parse(this.apolloConfig.questionReplySpecialCode)
        : {}
      const returnToSender = questionReplySpecialCode.returnToSender || []
      const returnToSenderSite = questionReplySpecialCode.returnToSenderSite || []
      console.log('returnToSender', returnToSender)
      console.log('option.code', option.code)
      this.showSender = returnToSender.includes(option.code)
      this.showSenderSiteName = returnToSenderSite.includes(option.code)
      console.log('this.showSender===', this.showSender)
      console.log('this.showSenderSiteName===', this.showSenderSiteName)
    },
    queryFrontConfig() {
      queryFrontConfigApi({}).then(res => {
        if (res.status) {
          this.apolloConfig = res.result
        }
      })
    },
    goSelectCity(item, index) {
      this.childIndex = index
      if (this.selectCity) {
        uni.navigateTo({
          url: `/my/inputNewAddress/index?address=${JSON.stringify(this.selectCity)}`
        })
      } else {
        uni.navigateTo({
          url: `/my/inputNewAddress/index`
        })
      }
    },
    addressSelectChange(e) {
      console.log(e)
      this.selectCity = e
      console.log('this.selectCity =====', this.selectCity)
    },
    changeSelect(e) {
      const filter = this.reasonList.findIndex(item => item.isChecked)
      console.log(filter)
      console.log(this.childIndex)
      this.$nextTick(() => {
        if (filter >= 0) {
          this.reasonList[filter].childAttributes[this.childIndex].selectIndex = e
          this.reasonList[filter].childAttributes[this.childIndex].selectName = this.reasonList[filter].childAttributes[
            this.childIndex
          ].extendEList[e].name
          this.reasonList[filter].childAttributes[this.childIndex].selectValue = this.reasonList[
            filter
          ].childAttributes[this.childIndex].extendEList[e].code
        }
        console.log(this.reasonList[filter].childAttributes[this.childIndex])
        this.showSelectPopVisible = false
      })
    },
    showSelectPop(item, index) {
      this.childIndex = index
      this.selectList = item.extendEList
      console.log('item.selectIndex', item.selectIndex)
      this.selectIndex = item.selectIndex || null
      this.showSelectPopVisible = true
    },
    changeReason(e, index) {
      console.log(e, index)

      this.$nextTick(() => {
        this.reasonList.forEach(i => {
          this.$set(i, 'isChecked', false)
        })
        this.$set(this.reasonList[index], 'isChecked', true)
        this.showSenderInfo(this.reasonList[index])
        console.log(this.reasonList)
      })
    },
    copyValue(value) {
      utils.copyValue(value)
      console.log('占位：函数 copyValue 未声明')
    },
    getProblemReplyConfig() {
      uni.showLoading()
      getProblemReplyConfigApi({
        problemNo: this.problemNo,
        problemTypeCode: this.problemTypeCode
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        uni.stopPullDownRefresh()
        if (res.status) {
          this.isFirstLoad = false
          this.replyConfig = res.result
          this.reasonList =
            (res.result.formScriptModeConfigDTO &&
              res.result.formScriptModeConfigDTO.formAttribute &&
              res.result.formScriptModeConfigDTO.formAttribute.extendEList) ||
            []
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    getDetailInfo() {
      uni.showLoading()
      problemExpressDetailApi({
        problemNo: this.problemNo
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        if (res.status) {
          this.orderInfo = res.result
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.PB0 {
  padding-bottom: 0 !important;
}
.problem-reply-wrap {
  height: 100vh;
  background: #f3f3f3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  .bottom {
    width: 100%;
    background-color: #ffffff;
    padding-bottom: env(safe-area-inset-bottom);
    .bottom-btn {
      padding: 20rpx 75rpx;
      .reply-btn {
        border-radius: 44rpx;
        background: #006aff;
        font-size: 32rpx;
        font-weight: 500;
        color: #ffffff;
        text-align: center;
        padding: 22rpx;
        &.disabled {
          opacity: 0.5;
        }
      }
    }
  }
  .problem-reply-content {
    padding: 20rpx;
    flex: 1;
    overflow-y: auto;
  }
  .reply-area-wrap {
    .reply-title {
      padding: 28rpx 20rpx;
      font-size: 28rpx;
      font-weight: 500;
      color: #232b3a;
    }
    .radio-list {
      background: #ffffff;
      border-radius: 24rpx;
      .radio-col {
        position: relative;
        .select-radio-area {
          padding: 30rpx 28rpx;
          display: flex;
          align-items: center;
          .radio-text {
            font-size: 28rpx;
            padding-left: 20rpx;
            color: #232b3a;
          }
        }
        .input-area {
          background: #f8f9fa;
          position: relative;
          .point {
            border-left: 6px solid transparent;
            border-right: 6px solid transparent;
            border-bottom: 6px solid #f8f9fa;
            position: absolute;
            top: -6px;
            left: 80rpx;
          }
          .select-list {
            padding: 38rpx 28rpx 38rpx 80rpx;
          }
          .input-list {
            padding: 38rpx 28rpx 38rpx 80rpx;
            border-bottom: 1rpx solid #e6e6e6;
            display: flex;
            align-items: center;
            &.need-input {
              padding: 38rpx 28rpx 38rpx 52rpx;
            }
            .required {
              color: red;
              padding-right: 10rpx;
            }
            .input-list-col {
              flex: 1;
              ::v-deep {
                .uni-date-x--border {
                  border: none;
                  .uni-date-x {
                    background-color: transparent;
                    .icon-calendar {
                      display: none;
                    }
                    .uni-date__x-input {
                      line-height: initial;
                      height: auto;
                    }
                  }
                }
              }
            }
            &:last-child {
              border-bottom: none !important;
            }
            .sender-person {
              display: flex;
              align-items: center;
              .sender-person-text {
                font-size: 28rpx;
                color: #232b3a;
                padding-right: 20rpx;
                flex: 1;
              }
              .decrypt {
                width: 32rpx;
                height: 32rpx;
              }
            }
            .child-input {
              font-size: 28rpx;
              color: #232b3a;
            }
            .select-open-area {
              display: flex;
              align-items: center;
              justify-content: space-between;
              .left-text {
                font-size: 28rpx;
                color: #232b3a;
                &.placeholder {
                  color: #8b93a4;
                }
              }
              .right-icon {
                .right-image {
                  width: 36rpx;
                  height: 36rpx;
                }
              }
            }
          }
        }
      }
    }
  }
  .problem-detail-wrap {
    border-radius: 24rpx;
    background: #ffffff;
    padding-bottom: 28rpx;
    .problem-reason {
      margin: 0 24rpx;
      border-radius: 8rpx;
      background-color: rgba(230, 240, 255, 0.5);
      padding: 20rpx;
      .problem-reason-text {
        font-size: 28rpx;
        color: #232b3a;
        padding-bottom: 18rpx;
      }
    }
    .bill-code-info {
      display: flex;
      align-items: center;
      padding: 28rpx;
      .bill-code {
        font-size: 28rpx;
        font-weight: 500;
        color: #006aff;
      }
      .copy {
        padding-left: 20rpx;
        .copy-info {
          width: 32rpx;
          height: 32rpx;
        }
      }
    }
  }
}
</style>
