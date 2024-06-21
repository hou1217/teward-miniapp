<template>
  <view class="read-name-auth-wrap">
    <view class="tip">请上传实名信息，用于电子面单相关服务开通</view>
    <view class="content-wrap">
      <view v-for="(group, gIndex) in configs.groups" :key="gIndex" class="group-wrap">
        <view v-if="group.title" class="group-title" :class="group.titleClasses">{{ group.title }}</view>
        <block v-for="(cell, cIndex) in group.cells" :key="cIndex">
          <view v-if="isShowIuput(cell.prop)" class="item-wrap" :class="cell.wrapClasses">
            <view class="item-inner-wrap" :class="cell.innerWrapClasses">
              <view :class="['item__label', cell.labelClasses, cell.required ? 'is-required' : '']">
                {{ cell.label }}
                <view v-if="cell.desc" class="item__label--desc">{{ cell.desc }}</view>
              </view>
              <view class="item__content" :class="[cell.contentClasses, { disabled: cell.disabled }]">
                <template v-if="cell.type === 'tabs'">
                  <view
                    v-for="(tab, tIndex) in cell.options"
                    :key="tIndex"
                    :class="{ cer_type: true, 'is-selected': formModel.qualType === tab.value }"
                    @click="onCellClick(cell, tab)"
                  >
                    {{ tab.label }}
                  </view>
                </template>
                <input
                  v-else-if="cell.type === 'input'"
                  v-model="formModel[cell.prop]"
                  class="uni-input"
                  :disabled="cell.disabled"
                  :maxlength="cell.maxLen"
                  :placeholder="`请输入${cell.label}`"
                />

                <input
                  v-else-if="cell.type === 'mobileInput' && isShowObj.mobile"
                  v-model="formModel[cell.prop]"
                  class="uni-input"
                  :disabled="cell.disabled"
                  :maxlength="cell.maxLen"
                  placeholder="请输入联系人手机号"
                />
                <input
                  v-else-if="cell.type === 'mobileInput' && !isShowObj.mobile"
                  v-model="mobile"
                  class="uni-input"
                  :disabled="cell.disabled"
                  :maxlength="cell.maxLen"
                  placeholder="请输入联系人手机号"
                  @click="changeProp('mobile')"
                />

                <input
                  v-else-if="cell.type === 'cerNoInput' && isShowObj.cerNo"
                  v-model="formModel[cell.prop]"
                  class="uni-input"
                  :disabled="cell.disabled"
                  :maxlength="cell.maxLen"
                  placeholder="请输入身份证号"
                />
                <input
                  v-else-if="cell.type === 'cerNoInput' && !isShowObj.cerNo"
                  v-model="cerNoCoputed"
                  class="uni-input"
                  :disabled="cell.disabled"
                  :maxlength="cell.maxLen"
                  placeholder="请输入身份证号"
                  @click="changeProp('cerNo')"
                />

                <input
                  v-else-if="cell.type === 'idInput' && isShowObj.idcerNo"
                  v-model="formModel[cell.prop]"
                  class="uni-input"
                  :disabled="cell.disabled"
                  :maxlength="cell.maxLen"
                  placeholder="请输入法人身份证号"
                />
                <input
                  v-else-if="cell.type === 'idInput' && !isShowObj.idcerNo"
                  v-model="idcerNoCoputed"
                  class="uni-input"
                  :disabled="cell.disabled"
                  :maxlength="cell.maxLen"
                  placeholder="请输入法人身份证号"
                  @click="changeProp('idcerNo')"
                />

                <input
                  v-else-if="cell.type === 'select'"
                  v-model="goodsTypeStr"
                  class="uni-input"
                  disabled
                  placeholder="请选择商品类型"
                  @tap="onSelectGoods"
                />
                <view v-else-if="cell.type === 'address'" :class="{ disabled: isDianShang }">
                  <input
                    v-model="formModel['regionText']"
                    class="uni-input"
                    disabled
                    placeholder="请选择省市区"
                    @tap="getRegionData"
                  />
                </view>

                <view v-else-if="cell.type === 'zusuo'" class="adressDetal">{{ formModel[cell.prop] }}</view>
                <input
                  v-else-if="cell.type === 'creditInput'"
                  v-model="formModel[cell.prop]"
                  class="uni-input"
                  maxlength="100"
                  placeholder="请输入社会统一信用代码"
                  @blur="onQueryInfoByCreditCodeOrCompanyName(cell)"
                />

                <view v-else-if="cell.type === 'idValid'" class="dateSelect">
                  <view class="uni-list-cell-db">
                    <picker mode="date" :value="formModel.validStart" @change="bindStartChange">
                      <view v-if="formModel.validStart" class="uni-input">{{ formModel.validStart }}</view>
                      <view v-else class="uni-inputholder">请选择</view>
                    </picker>
                  </view>
                  <text>至</text>
                  <view class="uni-list-cell-db">
                    <picker mode="date" :value="formModel.validEnd" @change="bindEndChange">
                      <view v-if="formModel.validEnd" class="uni-input">{{ formModel.validEnd }}</view>
                      <view v-else class="uni-inputholder">请选择</view>
                    </picker>
                  </view>
                </view>
                <template v-else-if="cell.type === `${CRE_TYPES.PERSONAL.key}-files`">
                  <view class="cer_img_content" @tap="onUploadImg('frontUrl')">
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
                        :src="
                          formModel.reverseUrl
                            ? formModel.reverseUrl
                            : 'https://fscdn.zto.com/fs41/M0B/0B/AE/CgRRbWZroZGARKRyAAAeH_OsS30669.png'
                        "
                      ></image>
                      <image
                        v-if="!formModel.reverseUrl"
                        class="cer_img__fg"
                        src="https://fscdn.zto.com/fs41/M00/79/90/CgRReWZrnkuAanFXAAAT3DcxS4I736.png"
                      ></image>
                      <view v-if="formModel.reverseUrl" class="inputagain">重新上传</view>
                    </view>
                    <view class="tips"
                      >身份证
                      <text class="tips-name">国徽面</text>
                    </view>
                  </view>
                </template>
                <template v-else-if="cell.type === `${CRE_TYPES.INDIVIDUAL.key}-files`">
                  <view class="cer_img_content">
                    <view class="business_license_img_content">
                      <view class="business_license_img" @tap="onUploadImg('certUrl')">
                        <image
                          class="business_license_img__bg"
                          :src="
                            formModel.certUrl
                              ? formModel.certUrl
                              : 'https://fscdn.zto.com/fs41/M02/79/AE/CgRReWZrnxWAUoXJAAA8mAnmqa4269.png'
                          "
                        ></image>
                        <image
                          v-if="!formModel.certUrl"
                          class="business_license_img__fg"
                          src="https://fscdn.zto.com/fs41/M00/79/90/CgRReWZrnkuAanFXAAAT3DcxS4I736.png"
                        ></image>
                        <view v-if="formModel.certUrl" class="inputagain">重新上传</view>
                      </view>
                    </view>
                  </view>
                </template>
              </view>
            </view>
            <view v-if="cell.type === 'address'" class="shopAdress" :class="{ disabled: isDianShang }">
              <textarea
                v-if="showArea"
                v-model="formModel.sendAddress['address']"
                class="uni-input"
                auto-height
                auto-focus="true"
                :style="{ 'padding-left': formModel.sendAddress['address'] ? '10rpx' : '250rpx' }"
                :disabled="isDianShang"
                placeholder="请输入详细地址"
                maxlength="100"
                @blur="onHiddenArea"
              />
              <view
                v-else
                class="textarea"
                :style="{ 'padding-left': formModel.sendAddress['address'] ? '10rpx' : '250rpx' }"
                @click="onShowArea"
              >
                <text v-if="formModel.sendAddress['address']">{{ formModel.sendAddress['address'] }}</text>
                <text v-else class="areaplacehold">请输入详细地址</text>
              </view>
            </view>
            <view v-if="cell.tips" class="item__tips">{{ cell.tips }}</view>
          </view>
        </block>
      </view>
      <view class="submitwrap">
        <view class="submit-btn" @tap="onSubmit">提 交</view>
      </view>
    </view>
    <!-- 省-市-区选择弹框 -->
    <region ref="regionRef" :region-txt="regionText" @confirmDate="confirmRegion" @cancel="cancelRegion"></region>

    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeAuthPopup"
      @click-overlay="closeAuthPopup"
    >
      <view class="PrinterTotol">
        <view class="closePopup" @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin" open-type="getUserInfo" lang="zh_CN" @getuserinfo="getUserInfo">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>

    <UploadDemo :showUp.sync="showUp" :imageKey="imageKey" @onChooseImage="onChooseImage" />
    <RealNameDialog :siteName="formModel.siteName" :errorMessage="errorMessage" />
  </view>
</template>

<script>
import region from '@/components/region/region'
import vanPopup from '@/components/popup/index'
import { dto } from '@/utils/userDto.js'
import UploadDemo from './upLoadDialog'
import RealNameDialog from './realNameDialog'
import { isBlank, isMobile, isIdCard } from '@/utils/util'
import { env } from '@/config/env'
import { ENV_CONFIG } from '@/config/system'
import { login, wxGetUserInfo } from '@/utils/service.js'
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
  // 个体工商户
  INDIVIDUAL: {
    key: '30',
    title: '个体工商户'
  },
  // 企业/公司
  ENTERPRISE: {
    key: '20',
    title: '企业/公司'
  }
}
const FROM_RSOURCE = [
  { detailCode: 'ZTO_WECHAT', detailName: '中通快递公众号' },
  { detailCode: 'KDGJ_WECHAT', detailName: '快递管家公众号' },
  { detailCode: 'DUANLIAN', detailName: '短链' }
]
const app = getApp()
export default {
  components: {
    region,
    vanPopup,
    UploadDemo,
    RealNameDialog
  },
  data() {
    return {
      regionVisible: false,
      CRE_TYPES,
      formModel: {
        sendAddress: {
          province: undefined,
          provinceId: undefined,
          city: undefined,
          cityId: undefined,
          district: undefined,
          districtId: undefined,
          address: undefined,
          cooperateApplyId: undefined
        },
        qualType: CRE_TYPES.PERSONAL.key, // 资质类型:10-个体,20-公司/企业,30-个体工商户
        certType: '01', // 01-身份证 02：临时居民身份证 03：户口薄 04：中国人民解放军军人身份证件 05：中国人民武装警察 身份证件
        name: undefined, // 姓名/法人
        certNo: undefined, // 身份证号
        creditCode: undefined, // 社会统一信用代码
        address: undefined, // 住所
        companyName: undefined, // 公司名称
        validStart: undefined, // 有效期开始时间
        validEnd: undefined, // 有效期结束时间
        certUrl: undefined, // 营业执照url
        frontUrl: undefined, // 身份证正面url
        reverseUrl: undefined, // 身份证反面url

        contactManMobile: undefined, // 联系手机
        contactMan: undefined, // 联系人
        goodsTypeList: [],

        secondChannelId: undefined, // 2级渠道id
        firstChannelId: undefined, // 一级渠道id
        merchantName: undefined, // 店铺名称
        siteCode: undefined, // 合作网点编号
        siteName: undefined, // 合作网点名称
        coopBizCode: undefined, // 面单账号

        // 辅助字段
        cerName: undefined, // 身份证姓名
        cerNoId: undefined, // 身份证上的号码
        cervalidDate: undefined, // 营业时间
        validdate: undefined, // 身份证有效期
        regionText: undefined, // 发货地址
        certValidStart: undefined, // 营业执照有效期开始时间
        certValidEnd: undefined // 营业执照有效期结束时间
      },
      authVisible: false,
      shareCode: '',

      showUp: false, // 打开上传图片的示例
      imageKey: undefined, // 图片的类型
      isShowObj: {
        mobile: false, // 手机号是否加密
        cerNo: true, // 身份证号是否加密
        idcerNo: true // 法人身份证号是否加密
      },
      submitFlag: true,
      errorMessage: '', // 第一次进来错误信息
      showArea: false
    }
  },
  computed: {
    configs() {
      const isDianShang = this.isDianShang
      const [typeGroup, personalGroup, individualGroup, enterpriseGroup, shopGroup, baseGroup] = [
        {
          title: '',
          cells: [
            {
              prop: 'qualType',
              labelClasses: 'mb-28',
              contentClasses: 'cer_type_wrap',
              label: '资质类型',
              required: true,
              type: 'tabs',
              options: [
                {
                  label: CRE_TYPES.PERSONAL.title,
                  value: CRE_TYPES.PERSONAL.key
                },
                {
                  label: CRE_TYPES.INDIVIDUAL.title,
                  value: CRE_TYPES.INDIVIDUAL.key
                },
                {
                  label: CRE_TYPES.ENTERPRISE.title,
                  value: CRE_TYPES.ENTERPRISE.key
                }
              ]
            }
          ]
        },
        {
          title: '资质信息',
          titleClasses: 'mb-36',
          cells: [
            {
              prop: 'frontUrl',
              labelClasses: 'mb-28',
              contentClasses: 'cer_img_wrap',
              label: '身份证图片',
              desc: '请确保图片清晰，四角完整',
              required: true,
              type: `${CRE_TYPES.PERSONAL.key}-files`,
              disabled: false
            },
            {
              prop: 'cerName',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '姓名',
              required: true,
              type: 'input',
              disabled: false,
              maxLen: 12
            },
            {
              prop: 'cerNoId',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '身份证号',
              required: true,
              type: 'cerNoInput',
              disabled: false,
              maxLen: 18
            },
            {
              prop: 'validdate',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '身份证有效期',
              required: true,
              type: 'idValid',
              disabled: false,
              maxLen: 100
            }
          ]
        },
        {
          title: '资质信息',
          titleClasses: 'mb-36',
          cells: [
            {
              prop: 'certUrl',
              labelClasses: 'mb-28',
              wrapClasses: 'mb-28',
              contentClasses: 'business_license_img_wrap',
              label: '营业执照',
              required: true,
              type: `${CRE_TYPES.INDIVIDUAL.key}-files`,
              disabled: false
            },
            {
              prop: 'creditCode',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '社会统一信用代码',
              required: true,
              type: 'creditInput',
              disabled: false,
              maxLen: 100
            },
            {
              prop: 'companyName',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '企业全称/名称',
              required: true,
              type: 'input',
              disabled: false,
              maxLen: 100
            },
            {
              prop: 'name',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '法人/经营者',
              required: true,
              type: 'input',
              disabled: false,
              maxLen: 12
            },
            {
              prop: 'certNo',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '法人身份证号',
              required: true,
              type: 'idInput',
              disabled: false,
              maxLen: 18
            },
            {
              prop: 'address',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '住所',
              required: true,
              type: 'zusuo',
              disabled: true,
              maxLen: 100
            },
            {
              prop: 'cervalidDate',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '营业期限',
              required: true,
              type: 'input',
              disabled: true,
              maxLen: 100
            }
          ]
        },
        {
          title: '资质信息',
          titleClasses: 'mb-36',
          cells: [
            {
              prop: 'certUrl',
              labelClasses: 'mb-28',
              wrapClasses: 'mb-28',
              contentClasses: 'business_license_img_wrap',
              label: '营业执照',
              required: true,
              type: `${CRE_TYPES.INDIVIDUAL.key}-files`,
              disabled: false
            },
            {
              prop: 'creditCode',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '社会统一信用代码',
              required: true,
              type: 'creditInput',
              disabled: false,
              maxLen: 100
            },
            {
              prop: 'companyName',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '企业全称/名称',
              required: true,
              type: 'input',
              disabled: false,
              maxLen: 100
            },
            {
              prop: 'name',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '法人/经营者',
              required: true,
              type: 'input',
              disabled: false,
              maxLen: 12
            },
            {
              prop: 'certNo',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '法人身份证号',
              required: true,
              type: 'idInput',
              disabled: false,
              maxLen: 18
            },
            {
              prop: 'address',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '住所',
              required: true,
              type: 'zusuo',
              disabled: true,
              maxLen: 100
            },
            {
              prop: 'cervalidDate',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '营业期限',
              required: true,
              type: 'input',
              disabled: true,
              maxLen: 100
            }
          ]
        },
        {
          title: '店铺信息',
          cells: [
            {
              prop: 'merchantName',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '店铺名称',
              required: !!isDianShang,
              type: 'input',
              disabled: !!isDianShang
            },
            // {
            // 	prop: 'shopUrl',
            // 	wrapClasses: 'cell',
            // 	innerWrapClasses: 'flex',
            // 	label: '请输入店铺连接',
            // 	required: true,
            // 	type: 'input'
            // },
            {
              prop: 'goodsTypeList',
              wrapClasses: 'select cell goods-type-wrap',
              innerWrapClasses: 'flex',
              label: '商品类型',
              required: true,
              type: 'select',
              tips: '部分商品类型享有更优惠的报价政策，填写商品类型便于网点为您提供更贴心服务'
            },
            {
              prop: 'sendAddress',
              wrapClasses: 'cell select sender-address-wrap',
              innerWrapClasses: 'flex',
              label: '发货地址',
              required: true,
              type: 'address'
            }
          ]
        },
        {
          title: '基础信息',
          cells: [
            {
              prop: 'contactMan',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '姓名',
              required: true,
              type: 'input',
              disabled: false,
              maxLen: 12
            },
            {
              prop: 'contactManMobile',
              wrapClasses: 'cell',
              innerWrapClasses: 'flex',
              label: '手机号',
              required: true,
              type: 'mobileInput',
              disabled: false,
              maxLen: 11
            }
          ]
        }
      ]
      const groups = [typeGroup]
      if (this.formModel.qualType === CRE_TYPES.PERSONAL.key) {
        baseGroup.cells.splice(0, 1)
        groups.push(personalGroup, shopGroup, baseGroup)
      } else if (this.formModel.qualType === CRE_TYPES.INDIVIDUAL.key) {
        groups.push(individualGroup, shopGroup, baseGroup)
      } else if (this.formModel.qualType === CRE_TYPES.ENTERPRISE.key) {
        groups.push(enterpriseGroup, shopGroup, baseGroup)
      }
      return { groups }
    },
    goodsTypeStr() {
      if (this.formModel.goodsTypeList?.length > 0) {
        return this.formModel.goodsTypeList.join(',')
      }
      return ''
    },
    propsList() {
      const groups = this.configs.groups
      const arrays = []
      groups.forEach(ele => {
        arrays.push(...ele.cells)
      })
      return arrays
    },
    // 是否是电商,店铺信息_发货省市区,店铺名称-电商渠道不支持编辑
    isDianShang() {
      return (
        this.formModel.firstChannelId === 3 ||
        (this.formModel.firstChannelId === 2 && this.formModel.secondChannelId === 56)
      )
    },
    /**
     * 未上传身份证人像面时，不显示身份证号，名字输入框；
     * 未上传身份证国徽面时，不显示有效期输入框；
     * 未上传营业执照时，企业信息都不显示；
     * */
    isShowIuput() {
      return function(prop) {
        const showIDIofo =
          ![
            'cerNoId',
            'cerName',
            'certNo',
            'validdate',
            'name',
            'creditCode',
            'address',
            'companyName',
            'cervalidDate'
          ].includes(prop) ||
          (['cerNoId', 'cerName'].includes(prop) && this.formModel.frontUrl) ||
          (prop === 'validdate' && this.formModel.reverseUrl) ||
          (['creditCode', 'address', 'companyName', 'cervalidDate', 'name', 'certNo'].includes(prop) &&
            this.formModel.certUrl)

        return showIDIofo
      }
    },
    mobile() {
      const contactManMobile = this.formModel.contactManMobile
      const reg = /(\d{3})\d{4}(\d{4})/
      let phone = ''
      if (contactManMobile) {
        phone = contactManMobile.replace(reg, '$1****$2')
      }

      return phone
    },
    cerNoCoputed() {
      const cerNos = this.formModel.cerNoId
      const reg = /(\w{6})\w*(\w{4})/
      let cerNo = ''
      if (cerNos) {
        cerNo = cerNos.replace(reg, '$1********$2')
      }

      return cerNo
    },
    idcerNoCoputed() {
      const cerNos = this.formModel.certNo
      const reg = /(\w{6})\w*(\w{4})/
      let cerNo = ''
      if (cerNos) {
        cerNo = cerNos.replace(reg, '$1********$2')
      }

      return cerNo
    }
  },
  async onLoad(options) {
    console.log('options', options)
    if (options?.shareCode) this.shareCode = decodeURIComponent(options.shareCode)
    const loginRes = await this.$handleUserLogin(true, '/pages/index/index')
    if (loginRes) {
      this.getQueryCertificationInfo()
      const phone = app.globalData.store.getters.mobile
      this.$zcat.trackEvent('去实名认证', '认证手机号', phone)
    } else {
      this.errorMessage = '未登录'
    }
  },
  onShow() {},
  methods: {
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
    // 通过shareCode获取部分数据
    async getQueryCertificationInfo() {
      const shareCode = this.shareCode
      const res = await queryCertificationInfo({ shareCode })
      if (!res) return
      const { status, result, message } = res
      if (status) {
        const {
          sendAddress,
          companyAuthentication,
          personalIdentity,
          contactMan,
          contactManMobile,
          contactManPhone,
          coopBizCode,
          firstChannelId,
          goodsTypeList,
          merchantName,
          secondChannelId,
          siteCode,
          siteName
        } = result

        this.formModel.sendAddress = sendAddress
        this.formModel.contactMan = contactMan
        this.formModel.contactManMobile = contactManMobile
        this.formModel.coopBizCode = coopBizCode
        this.formModel.firstChannelId = firstChannelId
        this.formModel.goodsTypeList = goodsTypeList
        this.formModel.merchantName = merchantName
        this.formModel.secondChannelId = secondChannelId
        this.formModel.siteCode = siteCode
        this.formModel.siteName = siteName
        if (sendAddress) {
          const { province, city, district } = sendAddress
          if (province && city && district) {
            this.formModel.regionText = `${province}-${city}-${district}`
          }
        }

        if (companyAuthentication) {
          const {
            idNo,
            businessName,
            comSocialCreditNo,
            businessLicenseUrl,
            comLegalRepresentative,
            address,
            comBusinessBegin,
            comBusinessEnd
          } = companyAuthentication
          this.formModel.creditCode = comSocialCreditNo
          this.formModel.companyName = businessName

          this.formModel.name = comLegalRepresentative
          this.formModel.address = address
          this.formModel.certValidStart = comBusinessBegin
          this.formModel.certValidEnd = comBusinessEnd
          this.formModel.certNo = idNo
          if (comBusinessBegin && comBusinessEnd) {
            this.formModel.cervalidDate = `${comBusinessBegin} 至 ${comBusinessEnd}`
          }

          if (businessLicenseUrl) {
            this.formModel.certUrl = 'https://fscdn.zto.com/fs41/M08/AB/22/CgRReWOqg72AOQ6RAAHKM4LPsVk601.png'
            this.$set(this.isShowObj, 'idcerNo', false)
          }
        }

        if (personalIdentity) {
          const {
            idNoType,
            idFullName,
            idNo,
            idNoPicUrl,
            idNoVersoPicUrl,
            perIdcardValidBegin,
            perIdcardValidEnd
          } = personalIdentity
          this.formModel.certType = idNoType
          this.formModel.cerName = idFullName
          this.formModel.cerNoId = idNo
          this.formModel.validStart = perIdcardValidBegin
          this.formModel.validEnd = perIdcardValidEnd

          if (idNoPicUrl) {
            this.$set(this.isShowObj, 'cerNo', false)
            this.formModel.frontUrl = 'https://fscdn.zto.com/fs21/M02/9F/D1/CgRRhGOqg8-AYhisAADSkmR8YrY655.png'
          }
          if (idNoVersoPicUrl) {
            this.formModel.reverseUrl = 'https://fscdn.zto.com/fs41/M0B/AB/27/CgRReWOqg8uAH-B-AAD3hiOXNjE300.png'
          }
        }
      } else {
        this.errorMessage = message
        uni.showToast({
          title: message,
          icon: 'none'
        })
      }
    },
    async onSubmit() {
      if (!this.submitFlag) return
      const {
        cerNoId,
        cerName,
        qualType,
        certType,
        name,
        creditCode,
        address,
        companyName,
        certNo,
        validStart,
        validEnd,
        certValidStart,
        certValidEnd,
        sendAddress,
        contactManMobile,
        contactMan,
        goodsTypeList,
        merchantName,
        siteCode,
        siteName,
        firstChannelId,
        secondChannelId
      } = this.formModel
      let params = {}
      if (qualType === CRE_TYPES.PERSONAL.key) {
        // 个人
        params = {
          realNameInfo: { qualType, certType, name: cerName, certNo: cerNoId, validStart, validEnd },
          merchantName,
          goodsTypeList,
          sendAddress,
          contactManMobile,
          firstChannelId,
          secondChannelId,
          siteCode,
          siteName
        }
      } else if (qualType === CRE_TYPES.INDIVIDUAL.key) {
        // 个体
        params = {
          realNameInfo: {
            qualType,
            certType,
            companyName,
            name,
            certNo,
            creditCode,
            validStart: certValidStart,
            validEnd: certValidEnd,
            address
          },
          merchantName,
          goodsTypeList,
          sendAddress,
          contactManMobile,
          contactMan,
          firstChannelId,
          secondChannelId,
          siteCode,
          siteName
        }
      } else if (qualType === CRE_TYPES.ENTERPRISE.key) {
        // 公司
        params = {
          realNameInfo: {
            qualType,
            certType,
            companyName,
            name,
            certNo,
            creditCode,
            validStart: certValidStart,
            validEnd: certValidEnd,
            address
          },
          merchantName,
          goodsTypeList,
          sendAddress,
          contactManMobile,
          contactMan,
          firstChannelId,
          secondChannelId,
          siteCode,
          siteName
        }
      }
      const propsList = this.propsList
      const { realNameInfo, sendAddress: checkAdress, goodsTypeList: checkeGoodsTypeList, ...rest } = params
      const checkParams = { ...rest, ...realNameInfo }
      console.log('checkParams', checkParams)
      for (const key in checkParams) {
        // 非电商渠道，店铺名称选填
        if (!checkParams[key] && ((key === 'merchantName' && this.isDianShang) || key !== 'merchantName')) {
          let titles = ''
          const nowItem = propsList.find(ele => ele.prop === key)
          if (nowItem) {
            titles = nowItem?.label
          }
          if (['validStart', 'validEnd'].includes(key)) {
            if (qualType === CRE_TYPES.PERSONAL.key) {
              titles = '身份证照有效期'
            } else {
              titles = '营业执照有效期'
            }
          }
          if (key === 'name' && qualType === CRE_TYPES.PERSONAL.key) {
            titles = '姓名'
          }
          if (key === 'certNo' && qualType === CRE_TYPES.PERSONAL.key) {
            titles = '身份证号'
          }
          if (titles) {
            uni.showToast({
              title: `${titles}不能为空`,
              icon: 'none'
            })
            return
          }
        }
      }
      if (!checkAdress.province || !checkAdress.city || !checkAdress.district || !checkAdress.address) {
        uni.showToast({
          title: `发货地址不完整`,
          icon: 'none'
        })
        return
      }
      if (checkeGoodsTypeList.length <= 0) {
        uni.showToast({
          title: `请选择商品类型`,
          icon: 'none'
        })
        return
      }
      if (!isIdCard(realNameInfo?.certNo)) {
        if (qualType === CRE_TYPES.PERSONAL.key) {
          uni.showToast({
            title: `身份证号不合法`,
            icon: 'none'
          })
        } else {
          uni.showToast({
            title: `法人身份证号不合法`,
            icon: 'none'
          })
        }
        return
      }
      if (!params?.contactManMobile.includes('****') && !isMobile(params?.contactManMobile)) {
        uni.showToast({
          title: '手机号格式有误',
          icon: 'none',
          mask: true
        })
        return
      }
      params.realNameInfo.validStart = `${params.realNameInfo.validStart} 00:00:00`
      params.realNameInfo.validEnd = `${params.realNameInfo.validEnd} 00:00:00`
      params.realNameInfo = JSON.stringify(params.realNameInfo)
      params.sendAddress = JSON.stringify(params.sendAddress)
      params.goodsTypeList = JSON.stringify(params.goodsTypeList)
      params.shareCode = this.shareCode
      console.log('params', params)
      this.submitFlag = false
      const { status, result, message } = await saveCertificationInfo(params)
      if (status) {
        uni.navigateTo({
          url: '/pagesPackage/realNameAuth/realNameSuccess'
        })
      } else {
        uni.showToast({
          title: message,
          icon: 'none'
        })
      }
      this.submitFlag = true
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
          const {
            address,
            comBusinessBegin,
            comBusinessEnd,
            comLegalRepresentative,
            comSocialCreditNo,
            customerName
          } = result
          this.formModel.address = address
          this.formModel.certValidStart = comBusinessBegin
          this.formModel.certValidEnd = comBusinessEnd
          this.formModel.name = comLegalRepresentative
          this.formModel.companyName = customerName
          this.formModel.creditCode = comSocialCreditNo
          this.formModel.cervalidDate = `${comBusinessBegin} 至 ${comBusinessEnd}`
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      }
    },
    onCellClick(cell, params) {
      // 资质信息
      if (cell.prop === 'qualType') {
        this.formModel.qualType = params.value || ''
      }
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
      let url = `${ENV_CONFIG.uploadUrl}/certificate/parseBusinessLicense`
      if (key === 'frontUrl') {
        url = `${ENV_CONFIG.uploadUrl}/certificate/parseFrontIDCard`
      } else if (key === 'reverseUrl') {
        url = `${ENV_CONFIG.uploadUrl}/certificate/parseBackIDCard`
      }
      const header = {
        'X-Token': dto.getUserDto.xToken
      }
      if (env.env === 'test2') {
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
        success(res) {
          const { status, result, message } = JSON.parse(res.data)
          if (status) {
            that.formModel[key] = imgUrl
            if (key === 'frontUrl') {
              const { qualificationIDCard, qualificationName } = result
              that.formModel.cerNoId = qualificationIDCard
              that.formModel.cerName = qualificationName
              that.$set(that.isShowObj, 'cerNo', true)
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
            } else if (key === 'reverseUrl') {
              const { qualificationValidBegin, qualificationValidEnd } = result
              that.formModel.validStart = qualificationValidBegin
              that.formModel.validEnd = qualificationValidEnd
            } else {
              const {
                qualificationAddress,
                qualificationBusinessName,
                qualificationCreditCode,
                qualificationName,
                qualificationValidBegin,
                qualificationValidEnd
              } = result
              that.formModel.address = qualificationAddress
              that.formModel.companyName = qualificationBusinessName
              that.formModel.creditCode = qualificationCreditCode
              that.formModel.name = qualificationName
              that.formModel.certValidStart = qualificationValidBegin
              that.formModel.certValidEnd = qualificationValidEnd
              that.formModel.cervalidDate = `${qualificationValidBegin} 至 ${qualificationValidEnd}`
              that.$set(that.isShowObj, 'idcerNo', true)
              if (
                !qualificationAddress ||
                !qualificationBusinessName ||
                !qualificationCreditCode ||
                !qualificationName ||
                !qualificationValidBegin ||
                !qualificationValidEnd
              ) {
                uni.showModal({
                  title: '部分识别',
                  content: '部分信息无法识别,请重新上传',
                  showCancel: false,
                  confirmText: '确定',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE'
                })
              }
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
        fail(res) {
          uni.showModal({
            title: '识别失败',
            content: '识别失败,请提升照片清晰度后重试',
            showCancel: false,
            confirmText: '确定',
            cancelColor: '#333333',
            confirmColor: '#0659EE'
          })
        },
        complete(res) {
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
      const region = this.$refs.regionRef.$data
      const province = region.provinceList[region.regionIndex[0]].text
      const city = region.cityList[region.regionIndex[1]].text
      const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]].text : ''
      this.formModel.regionText = `${province}-${city}-${district}`
      this.formModel.sendAddress.province = province
      this.formModel.sendAddress.city = city
      this.formModel.sendAddress.district = district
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
    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
    },
    // 关闭授权弹窗
    closeAuthPopup() {
      this.authVisible = false
    },

    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        console.log('用户拒绝授权')
        return
      }
      login().then(() => {
        wxGetUserInfo()
      })
      this.closeAuthPopup()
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
  .tip {
    display: flex;
    align-items: center;
    padding: 14rpx 30rpx;
    box-sizing: border-box;
    height: 60rpx;
    font-size: 24rpx;
    color: #faad14;
    background-color: rgba(250, 173, 20, 0.1);
  }

  .content-wrap {
    width: 100%;
    padding: 20rpx;
    box-sizing: border-box;

    .group-wrap {
      background-color: #fff;
      border-radius: 24rpx;
      padding: 28rpx;
      box-sizing: border-box;

      & + .group-wrap {
        margin-top: 20rpx;
      }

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
            width: 200rpx;
            font-size: 28rpx;
          }

          .item__content {
            width: 412rpx;
            min-height: 88rpx;
            margin-left: 20rpx;
            input {
              width: 100%;
              height: 88rpx;
              padding-left: 30rpx;
            }
          }
        }

        .item-inner-wrap {
          min-height: 112rpx;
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
            height: 2rpx;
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
              width: calc((100% - 54rpx) / 3);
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
  margin-right: 20rpx;
  textarea {
    min-height: 88rpx;
    padding-left: 250rpx;
    font-size: 28rpx;
    color: #333333;
    box-sizing: border-box;
  }
}
.textarea {
  min-height: 88rpx;
  padding-left: 250rpx;
  font-size: 28rpx;
  line-height: 44rpx;
  color: #333333;
  box-sizing: border-box;
  .areaplacehold {
    font-size: 28rpx;
    color: #808080;
    line-height: 44rpx;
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
