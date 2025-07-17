<template>
  <view class="container">
    <view v-if="!shortLinkCode && isShowTab" class="eface-tab">
      <view class="eface-tab-col" :class="active === 1 ? 'active' : ''" @tap="choiceTab(1)">
        <view class="eface-tab-text">账号绑定</view>
        <view class="eface-tab-line"></view>
      </view>
      <view class="eface-tab-col" :class="active === 2 ? 'active' : ''" @tap="choiceTab(2)">
        <view class="eface-tab-text">手机号绑定</view>
        <view class="eface-tab-line"></view>
      </view>
    </view>
    <view v-if="active === 2" class="content-area">
      <view class="mobile-tips">手机号绑单方式只适用于中通电子面单</view>
      <view class="content">
        <view class="info">
          <text class="lable">当前手机号</text>
          <view class="info-right" flex-end>
            <view class="mobile">{{ changeMobile || mobile }}</view>
            <view class="change-mobile" @tap="showChangePop">
              <view class="change-mobile-text">更换</view>
              <image
                class="right-icon"
                src="https://fscdn.zto.com/fs41/M06/7A/76/CgRReWZro62AHW4iAAABTxUvRJM441.png"
              ></image>
            </view>
          </view>
        </view>
        <!-- <template v-if="!changeMobile && mobileEfaceList && mobileEfaceList.length > 0">
          <view class="info">
            <text class="lable">图形验证码</text>
            <view class="info-right">
              <input
                v-model="mobileBindForm.verImage"
                class="input"
                placeholder="请输入"
                placeholder-class="placeholder32"
              />
            </view>
            <view class="ver-pic">
              <image
                mode="scaleToFill"
                class="ver-pic-image"
                :src="mobileBindForm.mobilePic"
                @tap="getMobilePic"
              ></image>
            </view>
          </view>
          <view class="info">
            <text class="lable">短信验证码</text>
            <view class="info-right">
              <input
                v-model="mobileBindForm.code"
                class="input"
                placeholder="请输入"
                placeholder-class="placeholder32"
              />
            </view>
            <view v-if="time === 60" class="ver-message" @tap="getSelfMessage">
              获取验证码
            </view>
            <view v-else class="ver-has-message"> {{ time }}s </view>
          </view>
        </template> -->
      </view>
      <view v-if="!mobileEfaceList || mobileEfaceList.length === 0" class="content flex1" style="margin-bottom: 20rpx;">
        <view class="mobile-list-null">
          <image
            class="mobile-list-null-image"
            src="https://fscdn.zto.com/fs41/M08/8D/DE/CgRRbWO1H7qALJKDAADMEzcNPEc048.png"
          ></image>
          <view class="mobile-list-null-text">未查询到可绑定的电子面单账号</view>
          <view class="mobile-list-null-text">请更换其他手机号尝试</view>
        </view>
      </view>
      <view v-else class="content" :class="changeMobile ? 'change-mobile' : 'self-mobile'">
        <view class="mobile-eface-header">
          <view class="mobile-eface-header-text">根据手机号查询到以下可绑定的电子面单</view>
          <view class="mobile-all-btn" @tap="mobileAllChange">{{ mobileEfaceAllSelected ? '取消全选' : '全选' }}</view>
        </view>
        <view class="mobile-eface-list">
          <view
            v-for="(item, index) in mobileEfaceList"
            :key="index"
            class="mobile-eface-col"
            @tap="changeMobileEface(item, index)"
          >
            <view class="mobile-eface-col-left">
              <image
                v-if="!item.customerCode"
                mode="scaleToFill"
                :src="item.icon"
                class="mobile-eface-col-left-image"
              ></image>
              <image
                v-if="item.customerCode"
                mode="scaleToFill"
                src="https://fscdn.zto.com/fs41/M02/92/A9/CgRRbWYTpNuAB6rOAAAHOkvnPTc238.png"
                class="mobile-eface-col-left-image"
              ></image>
              <view v-if="!item.customerCode" class="mobile-eface-col-left-info">
                <view class="mobile-eface-account">{{ item.electronic }}</view>
                <view class="mobile-eface-shop-name">店铺名称：{{ item.shopName }}</view>
                <view class="mobile-eface-shop-name">网点名称：{{ item.siteName }}</view>
              </view>
              <view v-else class="mobile-eface-col-left-info">
                <view class="mobile-eface-account">客户编码 {{ item.customerCode }}</view>
                <view class="mobile-eface-shop-name">合作网点：{{ item.siteName }}</view>
                <view class="mobile-eface-shop-eco" @tap.stop="skanEco(item)"
                  >电子面单：{{ item.electronicAccountList.length }}个
                  <image
                    class="arrow"
                    src="https://fscdn.zto.com/fs41/M06/92/CE/CgRRbWYTpcSAG1zyAAABeh-ebtg728.png"
                    mode=""
                  />
                </view>
              </view>
            </view>
            <view class="mobile-eface-col-right">
              <radio color="#0659EE" style="transform:scale(0.7)" :checked="item.checked" :disabled="item.bound" />
            </view>
          </view>
        </view>
      </view>
    </view>
    <view v-if="active === 1" class="content-area">
      <view class="content">
        <view class="info" :class="options.companyId ? 'disabled' : ''">
          <text class="lable">快递公司</text>
          <view class="info-right">
            <picker
              :disabled="options.companyId || shortLinkCode"
              class="companyPicker"
              range-key="expressName"
              :value="companyIndex"
              :range="companyList"
              @change="bindPickerChange"
            >
              <view class="right-content">
                <view class="picker" :class="form.expressName ? '' : 'placeholder32'">
                  {{ form.expressName ? form.expressName : '请选择快递公司' }}</view
                >
                <image
                  v-if="!shortLinkCode"
                  class="right-icon"
                  src="https://fscdn.zto.com/fs41/M06/7A/76/CgRReWZro62AHW4iAAABTxUvRJM441.png"
                ></image>
              </view>
            </picker>
          </view>

          <!--                <input class="input" placeholder="请输入快递公司" placeholder-class="placeholder32" :value="list.expressName" disabled />
			 -->
        </view>
        <view v-if="form.expressNo === 'SF'" class="info" :class="options.companyId ? 'disabled' : ''">
          <text class="lable">月结号</text>
          <view class="info-right">
            <input
              v-model="form.companyId"
              :password="true"
              class="input"
              :disabled="options.companyId"
              placeholder="请输入顺丰月结号"
              placeholder-class="placeholder32"
            />
          </view>
        </view>
        <view v-else-if="form.expressNo === 'ZTO'" class="info" :class="options.companyId ? 'disabled' : ''">
          <view class="zto-left">
            <view class="zto-left-text">账号</view>
            <view class="zto-left-tips">
              <view v-if="isAccountTooltips" class="tool-tips">
                <view class="tool-content">
                  <view class="tool-text">面单账号或客户编码不是您的手机号，是网点提供给您的一串字母或数字的组合</view>
                  <view class="tool-close" @tap="closeAccountToolTips"></view>
                </view>
                <view class="tool-arrow"></view>
              </view>
              <image
                mode="scaleToFill"
                class="zto-left-tips-image"
                src="https://fscdn.zto.com/fs41/M0B/22/66/CgRRbWOz1QKAERjqAAAIFfdEjuM470.png"
                @tap="showAccountToolTips"
              ></image>
            </view>
          </view>
          <view class="info-right">
            <input
              v-model="form.companyId"
              class="input"
              :disabled="options.companyId || shortLinkCode"
              placeholder="请输入面单账号或客户编码"
              placeholder-class="placeholder32"
              confirm-type="done"
              @confirm="checkAccount"
              @blur="checkAccount"
            />
          </view>
        </view>
        <view v-else class="info" :class="options.companyId ? 'disabled' : ''">
          <text class="lable">面单账号</text>
          <view class="info-right">
            <input
              v-model="form.companyId"
              class="input"
              :disabled="options.companyId"
              :placeholder="placeholderText"
              placeholder-class="placeholder32"
            />
          </view>
        </view>
        <view v-if="form.expressNo === 'ZTO'" class="info">
          <text class="lable">网 点</text>
          <view class="info-right" flex-end @tap="showSite">
            <view
              :disabled="oldList && oldList.electronicAccount ? true : false"
              :class="'sitePicker ' + (siteName ? '' : 'placeholder32')"
            >
              {{ siteName ? siteName + '(' + siteCode + ')' : '请先填写账号' }}
            </view>
            <image
              class="right-icon"
              src="https://fscdn.zto.com/fs41/M06/7A/76/CgRReWZro62AHW4iAAABTxUvRJM441.png"
            ></image>
          </view>

          <!-- <picker bindchange="bindPickerChange" class="sitePicker" range-key="siteName" value="{{siteIndex}}" range="{{siteList}}">
			        <view class="picker {{siteIndex!==null ? '' : 'placeholder32'}}">{{siteIndex!==null ? siteList[siteIndex].siteName + '(' + siteList[siteIndex].siteCode + ')' : '请选择网点'}}</view>
			      </picker> -->
        </view>
        <view v-if="form.expressNo === 'ST'" class="info">
          <text class="lable">网 点</text>
          <view class="info-right flex-end">
            <input
              v-model="form.siteName"
              class="input"
              :disabled="oldList && oldList.electronicAccount ? true : false"
              placeholder="请输入网点"
              placeholder-class="placeholder32"
            />
          </view>
        </view>
        <view
          v-if="
            form.expressNo !== 'ZJS' && form.expressNo !== 'EMS' && form.expressNo !== 'SF' && form.expressNo !== 'ZTO'
          "
          class="info"
        >
          <text class="lable">账号密码</text>
          <view class="info-right">
            <input
              v-model="form.interSecrest"
              class="input"
              :password="true"
              :disabled="oldList && oldList.electronicAccount ? true : false"
              placeholder="请输入面单账号密码"
              placeholder-class="placeholder32"
            />
          </view>
        </view>
        <view v-if="isCustomer && form.expressNo === 'ZTO'" class="info">
          <text class="lable">电子面单</text>
          <view class="info-right" flex-end @tap="showEfacePop">
            <view
              :disabled="oldList && oldList.electronicAccount.length > 0 ? true : false"
              class="sitePicker"
              :class="hasEfaceClass ? '' : 'placeholder32'"
            >
              {{
                sureSelectedList && sureSelectedList.length > 0
                  ? sureSelectedList.length === 1
                    ? sureSelectedList[0]
                    : sureSelectedList[0] + '…等' + sureSelectedList.length + '个面单'
                  : '请选择要绑定的电子面单'
              }}
            </view>
            <image
              class="right-icon"
              src="https://fscdn.zto.com/fs41/M06/7A/76/CgRReWZro62AHW4iAAABTxUvRJM441.png"
            ></image>
          </view>
        </view>
      </view>
      <view v-if="(!form.expressNo || form.expressNo === 'ZTO') && !shortLinkCode" class="content">
        <view class="ver-type-tab">
          <view class="ver-type-tab-message" :class="typeActive === 1 ? 'typeActive' : ''" @tap="choiceVerTab(1)">
            <view class="ver-type-tab-message-text">短信验证</view>
          </view>
          <view class="ver-type-tab-password" :class="typeActive === 2 ? 'typeActive' : ''" @tap="choiceVerTab(2)">
            <view class="ver-type-tab-password-text">密钥验证</view>
          </view>
        </view>
        <template v-if="typeActive === 2">
          <view class="info borderNone">
            <text class="lable">账号密码</text>
            <view class="info-right">
              <input
                v-model="form.interSecrest"
                class="input"
                placeholder="请输入面单账号密码"
                placeholder-class="placeholder32"
              />
            </view>
          </view>
        </template>
        <template v-if="typeActive === 1">
          <view class="info borderNone">
            <view class="zto-left">
              <view class="zto-left-text">手机号</view>
              <view class="zto-left-tips">
                <view v-if="isMobileTooltips" class="tool-tips mobile-tool-tips">
                  <view class="tool-content">
                    <view class="tool-text">此手机号是您预留合作网点的联系方式</view>
                    <view class="tool-close" @tap="closeMobileToolTips"></view>
                  </view>
                  <view class="tool-arrow"></view>
                </view>
                <image
                  mode="scaleToFill"
                  class="zto-left-tips-image"
                  src="https://fscdn.zto.com/fs41/M0B/22/66/CgRRbWOz1QKAERjqAAAIFfdEjuM470.png"
                  @tap="showMobileToolTips"
                ></image>
              </view>
            </view>
            <view class="info-right">
              <input
                v-model="form.mobile"
                class="input"
                maxlength="11"
                disabled
                placeholder="请先填写面单账号"
                placeholder-class="placeholder32"
              />
            </view>
          </view>
          <view class="info">
            <text class="lable">图形验证码</text>
            <view class="info-right">
              <input v-model="form.verImage" class="input" placeholder="请输入" placeholder-class="placeholder32" />
            </view>
            <view class="ver-pic">
              <image mode="scaleToFill" class="ver-pic-image" :src="form.accountPic" @tap="getAccountPic"></image>
            </view>
          </view>
          <view class="info">
            <text class="lable">短信验证码</text>
            <view class="info-right">
              <input v-model="form.code" class="input" placeholder="请输入" placeholder-class="placeholder32" />
            </view>
            <view v-if="time === 60" class="ver-message" @tap="getMessage">
              获取验证码
            </view>
            <view v-else class="ver-has-message"> {{ time }}s </view>
          </view>
        </template>
      </view>
      <view v-if="form.expressNo !== 'ZTO'" class="prompt">
        <view>温馨提示：</view>
        <view>1.如果您是普通散户，就不需要维护账号可直接打单。</view>
        <view>2.如果您是大客户，需要维护电子面单账号，账号名称就是大客户号。</view>
        <view
          >3.快递管家无法验证除中通外其他物流公司账号密码的正确性，建议保存后，使用该账号打印一个快递单进行验证。</view
        >
      </view>
    </view>

    <view class="btnBox">
      <button class="apply-btn" type="default" @tap="applyData">没有面单，去申请</button>
      <button class="save-btn" type="primary" @tap="saveData">提交</button>
    </view>
    <uni-popup ref="efacePopup" type="bottom" background-color="#fff">
      <view class="eface-popup-content">
        <view class="eface-popup-content-header">
          <view class="eface-popup-content-header-title">选择要绑定的面单账号</view>
          <image
            mode="scaleToFill"
            class="close-btn"
            src="https://fscdn.zto.com/fs41/M03/47/B0/CgRRbWO0EOqAGDXNAAACRPMyPPk949.png"
            @tap="closeEface"
          ></image>
        </view>
        <view class="eface-popup-num">共查询到{{ efaceList.length }}个面单</view>
        <scroll-view class="eface-popup-list" scroll-y="true">
          <view v-for="item in efaceList" :key="item.companyId" class="eface-popup-col">
            <view class="eface-popup-col-left">
              <image mode="scaleToFill" :src="item.platformIcon" class="eface-popup-col-left-image"></image>
              <view class="eface-popup-col-left-info">
                <view class="eface-popup-account">{{ item.companyId }}</view>
                <view class="eface-popup-shop-name">店铺名称：{{ item.shopName }}</view>
              </view>
            </view>
            <view v-if="item.bound" class="eface-popup-col-right">
              <!-- <radio
                color="#0659EE"
                style="transform:scale(0.7)"
                :value="item.companyId"
                :checked="item.checked"
                @tap="changeEface(item)"
              /> -->
              已绑定
            </view>
          </view>
        </scroll-view>
        <view class="eface-bottom">
          <!-- <button class="all-option-btn" type="default" @tap="allOption">
            {{ efaceAllSelected ? '取消全选' : '全选' }}
          </button> -->
          <!-- <text v-if="hasSelectedList.length > 0">（{{ hasSelectedList.length }})</text> -->
          <button class="sure-eface-btn" type="primary" @tap="sureEface">
            确定
          </button>
        </view>
      </view>
    </uni-popup>
    <view v-if="showTk" class="mask" @tap="closeTk"></view>
    <view v-if="showTk" class="mask_model">
      <view class="mask_tit">
        <view class="calcelBtn" @tap="closeTk">取消</view>
        <view class="confirmBtn" @tap="confirmSite">确定</view>
      </view>
      <view class="mask_content">
        <picker-view
          indicator-style="height: 50px;"
          style="width: 100%; height: 200px"
          :value="value"
          @change="bindChange"
        >
          <picker-view-column>
            <view v-for="(item, index) in siteList" :key="item.siteList" style="line-height: 50px; text-align: center"
              >{{ item.siteName }}({{ item.siteCode }}) <span v-if="item.bound">--已绑</span></view
            >
          </picker-view-column>
        </picker-view>
      </view>
    </view>
    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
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
    <skan-eco-list ref="skanEcoList" :selectList="curElectronicAccountList" :btnList="buttonList"></skan-eco-list>
  </view>
</template>

<script>
import { queryElectronicSiteInfo, saveorUpdatelectronicInfoNew, wxGetUserInfo, login } from '@/utils/service.js'
import { getGraphicCodeApi } from '@/api/shopVersion/index'
import { sendElectronicBindingSmsApi, bindEorderAccountApi, getSmsCodeCommonCurrentApi } from '@/api/buySheet/buySheet'

import { getGraphicVerificationCodeCommonApi } from '@/api/prepayment/prepayment'
import { getWxKfLinkApi } from '@/utils/afterSaleApi'

import {
  estimateBindingElectronicPatternApi,
  queryUnboundEorderAccountApi,
  confirmPhoneBatchApi
} from '@/api/sheetListManage/index'
import { list } from '@/service/data.js'
import vanPopup from '@/components/popup/index.vue'
import skanEcoList from '../../../components/skanEcoList/index.vue'

const app = getApp()
export default {
  components: { vanPopup, skanEcoList },
  data() {
    return {
      hasEfaceClass: false,
      changeMobileForm: {
        mobile: '',
        verImage: '',
        code: '',
        codeImage: '',
        captchaCodeId: ''
      },
      mobile: app.globalData.store.getters.mobile,
      changeMobile: '',
      isMobileTooltips: false,
      isAccountTooltips: false,
      hasSelectedList: [],
      sureSelectedList: [],
      mobileHasSelectedList: [],
      mobileEfaceAllSelected: false,
      efaceList: [],
      mobileEfaceList: [],
      efaceAllSelected: false,
      isCustomer: false,
      timer2: null,
      time2: 60,
      timer: null,
      time: 60,
      typeActive: 1,
      active: 1,
      companyList: list,
      placeholderText: '请输入合作网点提供的面单账号',
      form: {
        expressNo: 'ZTO',
        expressName: '中通快递',
        interSecrest: '',
        companyId: '',
        siteCode: '',
        orderType: 1,
        source: '',
        electronic: '',
        electronicAccount: [],
        code: '',
        accountPic: '',
        picId: '',
        online: false,
        bound: false
      },
      mobileBindForm: {
        verImage: '',
        code: '',
        mobilePic: '',
        picId: ''
      },
      oldList: {
        electronicAccount: ''
      },

      circle: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/5f49cc4e199d4b9aa305731f49e7624e.png',
      siteIndex: null,
      siteList: [],
      itemShow: false,
      showTk: false,
      changeSite: [0],
      siteName: '',
      siteCode: '',
      value: '',
      companyIndex: null,
      source: '',
      crmCustomerCode: undefined, // 客户编码
      shortLinkCode: undefined, // 短链分享码
      isShowTab: false,
      authVisible: false,
      options: {},
      curElectronicAccountList: [],
      buttonList: [
        {
          name: '确定'
        }
      ],
      isFirstLoaded: false,
      isSaveLoading: false
    }
  },
  watch: {
    mobileEfaceList: {
      deep: true,
      handler(val, oldval) {
        console.log('watch', val, oldval)
      }
    }
  },
  onUnload() {
    console.log('onUnload')
    this.timer && clearInterval(this.timer)
    this.timer3 && clearInterval(this.timer3)
  },
  /**
   * 生命周期函数--监听页面加载
   */

  onLoad(options) {
    uni.setNavigationBarTitle({
      title: '绑定面单账号'
    })
    console.log(options)
    this.options = options
    this.source = options.source || ''
  },
  /**
   * 生命周期函数--监听页面显示
   */
  async onShow() {
    const res = await this.$handleUserLogin()
    console.log('denglu=========', res)
    if (!res) return
    if (!this.isFirstLoaded && app.globalData.store.getters.mobile) {
      await this.loadPage()
    }
    const pages = getCurrentPages()
    const currPage = pages[pages.length - 1]
    if (currPage.data.changeMobile == undefined || currPage.data.changeMobile === '') {
    } else {
      this.changeMobile = currPage.data.changeMobile
      console.log('this.changeMobile', this.changeMobile)
    }
    console.log('currPage.data.mobileEfaceList2', currPage.data.mobileEfaceList)
    console.log('this.mobileEfaceList', this.mobileEfaceList)
    if (currPage.data.mobileEfaceList2 == undefined || currPage.data.mobileEfaceList2 === '') {
      console.log('mobileEfaceList =============')
    } else {
      // this.mobileEfaceList.splice(0, this.mobileEfaceList.length, ...currPage.data.mobileEfaceList)
      // this.$set(this, 'mobileEfaceList', [...currPage.data.mobileEfaceList2])
      this.mobileEfaceList = [...currPage.data.mobileEfaceList2]
    }
    if (currPage.data.mobileEfaceAllSelected == undefined || currPage.data.mobileEfaceAllSelected === '') {
    } else {
      this.mobileEfaceAllSelected = currPage.data.mobileEfaceAllSelected
    }
    if (currPage.data.mobileHasSelectedList == undefined || currPage.data.mobileHasSelectedList === '') {
    } else {
      this.mobileHasSelectedList = [...currPage.data.mobileHasSelectedList]
    }
  },
  methods: {
    async loadPage() {
      this.isFirstLoaded = true
      this.getAccountPic()
      this.getMobilePic()
      this.mobile = app.globalData.store.getters.mobile
      if (this.options.companyId) {
        this.form.companyId = this.options?.companyId
        await this.getSiteInfo()
      }
      /**
       * 客户编码落地页shortLinkCode：短链code，crmCustomerCode：客户编码
       */
      this.shortLinkCode = this.options?.shortLinkCode
      if (this.options?.crmCustomerCode) {
        this.form.companyId = this.options?.crmCustomerCode
        await this.checkAccount()
      }
      if (!this.options?.shortLinkCode) {
        this.getElectronicPatternApi()
      }
      this.isShowTab = true
    },
    // 关闭授权弹窗
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },
    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        // console.log('用户拒绝授权');
        return
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.loadPage()
        })
        this.closeAuthPopup()
      })
    },
    // 判断登录授权
    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
    },
    async getMobilePic() {
      const res = await getGraphicVerificationCodeCommonApi({
        type: 6
      })
      if (!res.status) {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
        return
      }
      this.$nextTick(() => {
        this.mobileBindForm.mobilePic = res.result.image
        this.mobileBindForm.picId = res.result.picId
      })
    },
    async getAccountPic() {
      const res = await getGraphicCodeApi({
        type: 1
      })
      if (!res.status) {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
        return
      }
      this.form.accountPic = res.result.image
      this.form.picId = res.result.picId
    },
    async getElectronicPatternApi() {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      const res = await estimateBindingElectronicPatternApi({})
      uni.hideLoading()
      if (res.status) {
        if (res.result && res.result.length > 0) {
          if (this.options.companyId) {
            this.active = 1
          } else {
            this.active = 2
          }
          res.result.forEach(item => {
            this.$set(item, 'checked', true)
          })
          this.mobileEfaceAllSelected = true
          this.mobileEfaceList = [...res.result]
          this.mobileHasSelectedList = [...this.mobileEfaceList]
        } else {
          this.active = 1
          this.mobileEfaceList = []
        }
      }
    },
    // 从其他页面带入网点code，查询网点并选择
    async getSiteInfo() {
      uni.showLoading({
        title: '查询中...',
        mask: true
      })
      const params = {
        keyword: this.form.companyId
      }
      if (this.shortLinkCode) params.weakCheckMode = true
      const res = await queryUnboundEorderAccountApi(params)
      uni.hideLoading()
      this.form.verImage = ''
      this.form.code = ''
      if (!res.status || res.message !== '成功') {
        this.isCustomer = false
        this.online = false
        this.siteCode = ''
        this.siteName = ''
        this.form.siteCode = ''
        this.form.siteName = ''
        this.form.mobile = ''
        this.form.bound = false
        this.siteIndex = 0
        this.siteList = []
        this.efaceList = []
        setTimeout(() => {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true,
            duration: 3000
          })
          console.log(res.message, 'message')
        }, 1000)
        return
      }

      if (!res.result) {
        this.isCustomer = false
        this.online = false
        this.siteCode = ''
        this.siteName = ''
        this.form.siteCode = ''
        this.form.siteName = ''
        this.form.mobile = ''
        this.form.bound = false
        this.siteIndex = 0
        this.siteList = []
        this.efaceList = []
        return
      }
      this.isCustomer = !res.result.canSecretKeyAuth
      this.online = res.result.online
      this.typeActive = 1
      const result = res.result || {}
      if (result.canSecretKeyAuth) {
        this.$nextTick(() => {
          this.setData({
            siteList: res.result.siteInfoCOList || [],
            siteIndex: null,
            efaceList: res.result.sheetCoList || []
          })
          if (this.options.siteCode) {
            const siteInfo = this.siteList.filter(item => {
              return item.siteCode === this.options.siteCode
            })
            this.setData({
              siteName: siteInfo[0].siteName,
              siteCode: siteInfo[0].siteCode,
              'form.mobile': siteInfo[0].contactNumber,
              'form.siteCode': siteInfo[0].siteCode,
              'form.siteName': siteInfo[0].siteName,
              'form.bound': siteInfo[0].bound
            })
          }
        })
      } else {
        this.$nextTick(() => {
          const sheetCoList = result.sheetCoList || []
          sheetCoList.forEach(i => {
            this.$set(i, 'checked', true)
          })
          this.efaceAllSelected = true
          this.hasSelectedList = sheetCoList.filter(i => i.checked)
          this.sureSelectedList = this.hasSelectedList.map(item => {
            return item.companyId
          })
          this.setData({
            siteList: result.siteInfoCOList || [],
            efaceList: sheetCoList
          })
          if (this.options.siteCode) {
            const siteInfo = this.siteList.filter(item => {
              return item.siteCode === this.options.siteCode
            })
            const siteIndex = this.siteList.findIndex(item => {
              return item.siteCode === this.options.siteCode
            })
            this.setData({
              siteIndex,
              siteName: siteInfo[0].siteName,
              siteCode: siteInfo[0].siteCode,
              'form.siteCode': siteInfo[0].siteCode,
              'form.siteName': siteInfo[0].siteName,
              'form.bound': siteInfo[0].bound,
              'form.mobile': siteInfo[0].contactNumber
            })
          }
        })
        this.$refs.efacePopup.open()
      }
    },
    async checkAccount() {
      if (!this.form.companyId) {
        this.form.verImage = ''
        this.form.code = ''
        this.isCustomer = false
        this.online = false
        this.siteCode = ''
        this.siteName = ''
        this.form.siteCode = ''
        this.form.siteName = ''
        this.form.mobile = ''
        this.form.bound = false
        this.siteIndex = 0
        this.siteList = []
        this.efaceList = []
        return false
      }
      uni.showLoading({
        title: '查询中...',
        mask: true
      })
      const params = {
        keyword: this.form.companyId
      }
      if (this.shortLinkCode) params.weakCheckMode = true
      const res = await queryUnboundEorderAccountApi(params)
      uni.hideLoading()
      this.form.verImage = ''
      this.form.code = ''
      if (!res.status || res.message !== '成功') {
        this.isCustomer = false
        this.online = false
        this.siteCode = ''
        this.siteName = ''
        this.form.siteCode = ''
        this.form.siteName = ''
        this.form.mobile = ''
        this.form.bound = false
        this.siteIndex = 0
        this.siteList = []
        this.efaceList = []
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
        return
      }

      if (!res.result) {
        this.isCustomer = false
        this.online = false
        this.siteCode = ''
        this.siteName = ''
        this.form.siteCode = ''
        this.form.siteName = ''
        this.form.mobile = ''
        this.form.bound = false
        this.siteIndex = 0
        this.siteList = []
        this.efaceList = []
        return
      }

      this.isCustomer = !res.result.canSecretKeyAuth
      this.online = res.result.online
      this.typeActive = 1
      const result = res.result || {}
      if (result.canSecretKeyAuth) {
        this.$nextTick(() => {
          this.setData({
            siteList: result.siteInfoCOList || [],
            siteIndex: null,
            siteName: '',
            siteCode: '',
            'form.siteCode': '',
            'form.siteName': '',
            'form.mobile': '',
            'form.bound': false,
            efaceList: result.sheetCoList || []
          })
        })
        this.showTk = true
      } else {
        this.$nextTick(() => {
          const sheetCoList = result.sheetCoList || []
          sheetCoList.forEach(i => {
            this.$set(i, 'checked', true)
          })
          this.efaceAllSelected = true
          this.hasSelectedList = sheetCoList.filter(i => i.checked)
          this.sureSelectedList = this.hasSelectedList.map(item => {
            return item.companyId
          })
          this.setData({
            siteList: res.result.siteInfoCOList || [],
            siteIndex: 0,
            siteName: result.siteInfoCOList[0].siteName,
            siteCode: result.siteInfoCOList[0].siteCode,
            'form.siteCode': result.siteInfoCOList[0].siteCode,
            'form.mobile': result.siteInfoCOList[0].contactNumber,
            'form.siteName': result.siteInfoCOList[0].siteName,
            'form.bound': result.siteInfoCOList[0].bound,
            efaceList: result.sheetCoList
          })
        })
        this.$refs.efacePopup.open()
      }
    },
    showEfacePop() {
      this.$refs.efacePopup.open()
    },
    showChangePop() {
      uni.navigateTo({
        url: '/pagesPackage/center/page/changeMobile/changeMobile'
      })
    },

    showMobileToolTips() {
      this.isMobileTooltips = true
    },
    closeMobileToolTips() {
      this.isMobileTooltips = false
    },
    showAccountToolTips() {
      this.isAccountTooltips = true
    },
    closeAccountToolTips() {
      this.isAccountTooltips = false
    },

    closeEface() {
      this.$refs.efacePopup.close()
    },
    sureEface() {
      this.$nextTick(() => {
        this.sureSelectedList = this.hasSelectedList.map(item => {
          return item.companyId
        })
        // this.$set()
        if (this.sureSelectedList && this.sureSelectedList.length > 0) {
          this.hasEfaceClass = true
        } else {
          this.hasEfaceClass = false
        }
        console.log('this.sureSelectedList', this.sureSelectedList)
      })
      this.$refs.efacePopup.close()
    },
    allOption() {
      const efaceList = this.efaceList || []
      if (this.efaceAllSelected) {
        this.hasSelectedList = []
        efaceList.forEach(item => {
          item.checked = false
        })
      } else {
        efaceList.forEach(item => {
          item.checked = true
        })
        this.hasSelectedList = [...efaceList]
      }
      this.efaceAllSelected = !this.efaceAllSelected
      console.log('this.efaceList', efaceList)
      console.log('this.hasSelectedList', this.hasSelectedList)
    },
    mobileAllChange() {
      const mobileEfaceList = this.mobileEfaceList || []
      this.$nextTick(() => {
        if (this.mobileEfaceAllSelected) {
          this.mobileHasSelectedList = []
          mobileEfaceList.forEach(item => {
            this.$set(item, 'checked', false)
            // item.checked = false
          })
        } else {
          mobileEfaceList.forEach(item => {
            this.$set(item, 'checked', true)
            // item.checked = true
          })
          this.mobileHasSelectedList = [...mobileEfaceList]
        }
        this.mobileEfaceAllSelected = !this.mobileEfaceAllSelected
        console.log('this.mobileEfaceList', mobileEfaceList)
        console.log('this.mobileHasSelectedList', this.mobileHasSelectedList)
        this.$forceUpdate()
      })
    },
    changeMobileEface(item, index) {
      if (item.bound) return
      this.$nextTick(() => {
        const checked = !item.checked
        this.mobileEfaceList[index].checked = checked
        // this.$set(item, 'checked', checked)
        // this.$set(item, 'shopName', '123')

        console.log(item.checked)
        console.log('this.mobileEfaceList', this.mobileEfaceList)
        this.mobileHasSelectedList = this.mobileEfaceList.filter(i => i.checked)
        if (this.mobileEfaceList.length === this.mobileHasSelectedList.length) {
          this.mobileEfaceAllSelected = true
        } else {
          this.mobileEfaceAllSelected = false
        }
        console.log(this.mobileHasSelectedList)
        this.$forceUpdate()
      })
    },
    changeEface(item) {
      item.checked = !item.checked
      console.log(item.checked)
      this.hasSelectedList = this.efaceList.filter(i => i.checked)
      if (this.efaceList.length === this.hasSelectedList.length) {
        this.efaceAllSelected = true
      } else {
        this.efaceAllSelected = false
      }
      console.log(this.hasSelectedList)
    },

    async getSelfMessage() {
      if (!this.mobileBindForm.verImage) {
        uni.showToast({
          title: '请输入图片验证码',
          icon: 'none',
          mask: true
        })
        return
      }
      const res = await getSmsCodeCommonCurrentApi({
        mobile: app.globalData.store.getters.mobile,
        picId: this.mobileBindForm.picId,
        picCode: this.mobileBindForm.verImage,
        codeType: 6
      })
      if (!res.status) {
        this.getMobilePic()
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
        return
      }
      this.time = 59
      this.timer = setInterval(() => {
        if (this.time > 0) {
          this.time--
        } else {
          this.time = 60
          clearInterval(this.timer)
        }
      }, 1000)
    },
    async getMessage() {
      if (!this.form.expressNo) {
        uni.showToast({
          title: '请选择快递公司',
          icon: 'none',
          mask: true
        })
        return
      }
      if (!this.form.companyId) {
        uni.showToast({
          title: '请输入账号',
          icon: 'none',
          mask: true
        })
        return
      }
      if (!this.form.siteCode) {
        uni.showToast({
          title: '请选择网点',
          icon: 'none',
          mask: true
        })
        return
      }
      // if (this.isCustomer) {
      //   if (!this.hasSelectedList || this.hasSelectedList.length === 0) {
      //     uni.showToast({
      //       title: '请选择网点',
      //       icon: 'none',
      //       mask: true
      //     })
      //     return
      //   }
      // }
      if (!this.form.verImage) {
        uni.showToast({
          title: '请输入图片验证码',
          icon: 'none',
          mask: true
        })
        return
      }

      const res = await sendElectronicBindingSmsApi({
        electronic: this.form.companyId,
        siteCode: this.siteCode,
        picId: this.form.picId,
        code: this.form.verImage,
        type: 1
      })
      if (!res.status) {
        this.getAccountPic()
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
        return
      }
      this.time = 59
      this.timer = setInterval(() => {
        if (this.time > 0) {
          this.time--
        } else {
          this.time = 60
          clearInterval(this.timer)
        }
      }, 1000)
    },
    choiceVerTab(index) {
      if (this.online && index === 2) {
        uni.showToast({
          title: '线上面单暂不支持密钥验证',
          icon: 'none',
          mask: true
        })
        return
      }
      if (this.isCustomer && index === 2) {
        uni.showToast({
          title: '客户编码暂不支持密钥验证',
          icon: 'none',
          mask: true
        })
        return
      }
      if (this.typeActive !== index) {
        this.typeActive = index
      }
    },
    choiceTab(index) {
      if (this.active !== index) {
        this.active = index
      }
    },
    showSite() {
      if (this.siteList && this.siteList.length > 0) {
        this.showTk = true
      } else {
        uni.showToast({
          title: '请先填写账号',
          icon: 'none',
          mask: true
        })
      }
    },

    closeTk() {
      this.showTk = false
    },

    bindChange(e) {
      const val = e.detail.value
      console.log(val)
      this.setData({
        changeSite: val
      })
    },

    confirmSite() {
      console.log(this.changeSite)
      const siteList = this.siteList
      const index = this.changeSite[0]
      this.setData({
        'form.siteCode': siteList.length > 0 ? this.siteList[index].siteCode : '',
        'form.siteName': siteList.length > 0 ? this.siteList[index].siteName : '',
        'form.mobile': siteList.length > 0 ? this.siteList[index].contactNumber : '',
        'form.bound': siteList.length > 0 ? this.siteList[index].bound : false,
        siteName: siteList.length > 0 ? this.siteList[index].siteName : '',
        siteCode: siteList.length > 0 ? this.siteList[index].siteCode : '',
        showTk: false
      })
      console.log(this.form)
    },

    applyData() {
      uni.navigateTo({
        url: '/pagesPackage/applyFaceSheet/applyFaceSheet'
      })
    },

    async saveData() {
      if (this.isSaveLoading) return
      this.isSaveLoading = true
      if (this.oldList && this.oldList.electronicAccount) {
        uni.navigateBack({
          delta: 1
        })
        return
      }
      const list = this.form
      if (this.active === 2) {
        if (this.mobileHasSelectedList.length === 0) {
          uni.showToast({
            title: '请选择需要绑定的面单',
            icon: 'none',
            mask: true
          })
          this.isSaveLoading = false
          return
        }
        // if (!this.changeMobile) {
        //   if (!this.mobileBindForm.code) {
        //     uni.showToast({
        //       title: '请输入短信验证码',
        //       icon: 'none',
        //       mask: true
        //     })
        //     return
        //   }
        // }
        const list = this.mobileHasSelectedList.map(element => {
          let electronic = null
          let siteCode = null
          let customerCode = null
          if (element.customerCode) {
            customerCode = element.customerCode
          } else {
            electronic = element.electronic
            siteCode = element.siteCode
          }
          return { electronic, siteCode, customerCode }
        })
        const res = await confirmPhoneBatchApi({
          phone: this.changeMobile ? this.changeMobile : app.globalData.store.getters.mobile,
          list
        })

        if (res.status) {
          if (this.changeMobile) {
            app.globalData.zcatTrack('绑定电子面单账号', '手机号绑定-更换手机号绑定')
          } else {
            app.globalData.zcatTrack('绑定电子面单账号', '手机号绑定-登录手机号绑定')
          }

          app.globalData.eFaceTamp = true
          uni.showToast({
            title: res.result,
            icon: 'none',
            mask: true,
            duration: 2000
          })
          setTimeout(() => {
            this.isSaveLoading = false
            if (this.options?.fromPage === 'BATCH_SALE') {
              // 批量售后需要跳转到发起页面
              uni.navigateBack({
                delta: 2
              })
            } else if (this.options?.fromPage === 'serviceWork') {
              // 微信群聊绑单过来的需要返回到客服窗口
              this.openKefu()
            } else if (this.shortLinkCode) {
              // 客户编码落地页来的，绑定成功后跳转首页
              uni.switchTab({
                url: '/pages/index/index'
              })
            } else if (this.options?.fromPage === 'afterSale') {
              const pages = getCurrentPages()
              const prevPage = pages[pages.length - 2]
              prevPage.$vm.channelName = '全部'
              prevPage.$vm.channelType = null
              uni.navigateBack({
                delta: 1
              })
            } else {
              uni.navigateBack({
                delta: 1
              })
            }
          }, 2000)
        } else {
          this.isSaveLoading = false
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true,
            duration: 2000
          })
        }
      } else if (this.active === 1) {
        if (!list.companyId) {
          if (list.expressNo === 'SF') {
            uni.showToast({
              title: '请输入顺丰月结号',
              icon: 'none',
              mask: true
            })
            this.isSaveLoading = false
            return
          }
          if (list.expressNo === 'ZJS') {
            uni.showToast({
              title: '请输入EMS大客户号',
              icon: 'none',
              mask: true
            })
            this.isSaveLoading = false
            return
          }
          if (list.expressNo === 'ZTO') {
            uni.showToast({
              title: '请输入面单账号或客户编码',
              icon: 'none',
              mask: true
            })
            this.isSaveLoading = false
            return
          }
          uni.showToast({
            title: '请输入电子面单账号',
            icon: 'none',
            mask: true
          })
          return
        }
        // if (
        //  list.expressNo === 'ZTO' &&
        //  this.isCustomer &&
        //  (!this.sureSelectedList || this.sureSelectedList.length === 0)
        // ) {
        //  uni.showToast({
        //    title: '请选择要绑定的电子面单',
        //    icon: 'none',
        //    mask: true
        //  })
        //  return
        // }
        if (list.expressNo === 'ZTO' && !list.siteCode) {
          uni.showToast({
            title: '请选择合作网点',
            icon: 'none',
            mask: true
          })
          this.isSaveLoading = false
          return
        }
        if (list.expressNo === 'ST' && !list.siteName) {
          uni.showToast({
            title: '请输入合作网点',
            icon: 'none',
            mask: true
          })
          this.isSaveLoading = false
          return
        }
        if (list.bound) {
          uni.showToast({
            title: '账号已绑定，请勿重复绑定',
            icon: 'none',
            mask: true
          })
          this.isSaveLoading = false
          return
        }
        if (
          list.expressNo !== 'ZTO' &&
          list.expressNo !== 'SF' &&
          list.expressNo !== 'ZJS' &&
          list.expressNo !== 'EMS' &&
          !list.interSecrest
        ) {
          uni.showToast({
            title: '请输入账号密码',
            icon: 'none',
            mask: true
          })
          this.isSaveLoading = false
          return
        }
        if (list.expressNo === 'ZTO' && this.typeActive === 2 && !list.interSecrest) {
          uni.showToast({
            title: '请输入账号密码',
            icon: 'none',
            mask: true
          })
          this.isSaveLoading = false
          return
        }
        if (list.expressNo === 'ZTO' && this.typeActive === 1 && !list.code && !this.shortLinkCode) {
          uni.showToast({
            title: '请输入短信验证码',
            icon: 'none',
            mask: true
          })
          this.isSaveLoading = false
          return
        }

        if (list.expressNo === 'SF') {
          this.form.interSecrest = list.companyId
        }

        this.form.source = this.source

        if (this.form.expressNo === 'ZTO') {
          if (this.typeActive === 1) {
            const res = await bindEorderAccountApi({
              authCode: list.code,
              canSecretKeyAuth: !this.isCustomer,
              keyword: list.companyId,
              siteName: this.siteName,
              siteCode: this.siteCode,
              crmCustomerCode: this.isCustomer ? list.companyId : '',
              // sheetCoList: this.isCustomer ? this.hasSelectedList : [],
              sheetCoList: [],
              shortLinkCode: this.shortLinkCode ? this.shortLinkCode : ''
            })
            if (!res.status) {
              this.isSaveLoading = false
              uni.showToast({
                title: res.message,
                icon: 'none',
                mask: true
              })
              return false
            }
            if (this.isCustomer) {
              app.globalData.zcatTrack('绑定客户编码', '账号绑定-短信验证', '绑定成功')
            } else {
              app.globalData.zcatTrack('绑定电子面单账号', '账号绑定-短信验证', '绑定成功')
            }

            app.globalData.eFaceTamp = true
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true,
              duration: 3000
            })
            setTimeout(() => {
              this.isSaveLoading = false
              if (this.options?.fromPage === 'BATCH_SALE') {
                // 批量售后需要跳转到发起页面
                uni.navigateBack({
                  delta: 2
                })
              } else if (this.options?.fromPage === 'serviceWork') {
                // 微信群聊绑单过来的需要返回到客服窗口
                this.openKefu()
              } else if (this.shortLinkCode) {
                // 客户编码落地页来的，绑定成功后跳转首页
                uni.switchTab({
                  url: '/pages/index/index'
                })
              } else if (this.options?.fromPage === 'afterSale') {
                const pages = getCurrentPages()
                const prevPage = pages[pages.length - 2]
                prevPage.$vm.channelName = '全部'
                prevPage.$vm.channelType = null
                uni.navigateBack({
                  delta: 1
                })
              } else {
                uni.navigateBack({
                  delta: 1
                })
              }
            }, 2000)
          } else {
            this.addFace(this.form)
          }
        } else {
          this.addFace(this.form)
        }
      }

      // if (list.expressName !== '顺丰' && !list.companyId) {
      //     showToast('请输入电子面单账号', this.circle);
      //     return;
      // }

      // if (list.expressName !== '顺丰' && !list.siteCode) {
      //     showToast('请选择合作网点', this.circle);
      //     return;
      // }

      // if (list.expressName !== '顺丰' && !list.interSecrest) {
      //     showToast('请输入账号密码', this.circle);
      //     return;
      // }

      // if (list.expressName === '顺丰' && !list.interSecrest) {
      //     showToast('请输入账号密码', this.circle);
      //     return;
      // }

      // let param = list;
      // list;
      // param.expressName === '宅急送' || list;

      // if (param.expressName === 'EMS') {
      //     list;
      //     param.expressName += '快递';
      // }

      // param.id = this.oldList.sheetId || list.id;
      // if (this.oldList.expressCode) {
      //   if (list.interSecrest === '********') {
      //     wx.navigateBack({
      //       delta: 1,
      //     });
      //     return
      //   }
      //   wx.showModal({
      //     title: '温馨提示',
      //     content: '您已有该快递公司的普通电子面单，是否替换原有的电子面单账号？',
      //     cancelColor: "#333333",
      //     confirmColor: "#0659EE",
      //     success: (res) => {
      //       if (res.confirm) {
      //         this.addFace(param)
      //       } else if (res.cancel) {
      //         // console.log('用户点击取消')
      //       }
      //     }
      //   })
      // } else {
      //   this.addFace(param)
      // }
    },

    // 新增面单账号
    async addFace(param) {
      uni.showLoading()
      const res = await saveorUpdatelectronicInfoNew(param)
      uni.hideLoading()
      // if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.miniElectronic) {
      //     res = await saveorUpdatelectronicInfoNew(param);
      // } else {
      //     res = await saveorUpdatelectronicInfo(param);
      // }

      try {
        if (res.status) {
          app.globalData.zcatTrack('绑定客户编码', '账号绑定-密钥验证', '绑定成功')
          app.globalData.eFaceTamp = true
          uni.showToast({
            title: '绑定成功',
            icon: 'none',
            duration: 2000
          })
          setTimeout(() => {
            this.isSaveLoading = false
            if (this.options?.fromPage === 'BATCH_SALE') {
              // 批量售后需要跳转到发起页面
              uni.navigateBack({
                delta: 2
              })
            } else if (this.options?.fromPage === 'serviceWork') {
              // 微信群聊绑单过来的需要返回到客服窗口
              this.openKefu()
            } else if (this.shortLinkCode) {
              // 客户编码落地页来的，绑定成功后跳转首页
              uni.switchTab({
                url: '/pages/index/index'
              })
            } else if (this.options?.fromPage === 'afterSale') {
              const pages = getCurrentPages()
              const prevPage = pages[pages.length - 2]
              prevPage.$vm.channelName = '全部'
              prevPage.$vm.channelType = null
              uni.navigateBack({
                delta: 1
              })
            } else {
              uni.navigateBack({
                delta: 1
              })
            }
          }, 2000)

          return
        }
        this.isSaveLoading = false
        uni.showModal({
          title: '',
          content: res.message,
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
      } catch (e) {
        this.isSaveLoading = false
        console.log('获取电子面单页面失败：', e)
      }
    },

    selectPicker(e) {
      console.log('selectPicker')
      this.findSite()
    },

    // 查询网点
    async findSite(e) {
      console.log(e)
      if (!this.form.companyId) {
        uni.showToast({
          title: '请先填写电子面单',
          icon: 'none',
          mask: true
        })
        return
      }
      if (this.form.expressNo !== 'ZTO' && this.form.expressNo !== 'ST') return
      if (this.oldList && this.oldList.electronicAccount) {
        return
      }

      const res = await queryElectronicSiteInfo({
        companyId: this.form.companyId
      })
      console.log(res)
      try {
        if (res.status) {
          this.$nextTick(() => {
            this.setData({
              siteList: res.result || [],
              siteIndex: null,
              siteName: '',
              siteCode: '',
              'form.siteCode': '',
              'form.siteName': '',
              'form.bound': false
            })
            this.showTk = true
            console.log(this.siteList)
            console.log(this.showTk)
          })
          return
        }

        uni.showModal({
          title: '',
          content: res.message,
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
      } catch (e) {
        console.log('获取电子面单网点失败：', e)
      }
    },

    // 选择快递公司
    bindPickerChange(e) {
      console.log('picker发送选择改变，携带值为', e.detail.value)
      this.setData({
        companyIndex: e.detail.value,
        'form.expressNo': this.companyList[e.detail.value].expressNo,
        'form.expressName': this.companyList[e.detail.value].expressName
      })
      if (this.companyList[e.detail.value].expressNo === 'EMS') {
        this.placeholderText = '请输入EMS大客户号'
      } else if (this.companyList[e.detail.value].expressNo === 'ZJS') {
        this.placeholderText = '请输入合作网点提供的大客户号'
      } else {
        this.placeholderText = '请输入合作网点提供的面单账号'
      }
      this.form.interSecrest = ''
      this.form.companyId = ''
      this.form.siteCode = ''
      this.form.siteName = ''
      this.form.bound = false
    },

    /**
     * 获取输入的帐号值或月结号值
     */
    inputcompanyId(e) {
      this.setData({
        'list.companyId': e.detail.value
      })
    },

    /**
     * 获取输入的密码值
     */
    inputinterSecret(e) {
      this.setData({
        'list.interSecrest': e.detail.value
      })
    },
    openKefu() {
      const that = this
      uni.showModal({
        title: '提示',
        content: `绑定成功，去继续发起售后吧`,
        showCancel: false,
        confirmText: '我知道了',
        confirmColor: '#006aff',
        success(res) {
          if (res.confirm) {
            that.openKefuApis()
          } else {
            console.log('用户取消了绑单')
          }
        }
      })
    },
    async openKefuApis() {
      let servicePath = uni.getStorageSync('servicePath')
      try {
        const { status, message, result } = await getWxKfLinkApi({})
        if (status && result) {
          servicePath = result
          uni.setStorageSync('servicePath', result)
          uni.openCustomerServiceChat({
            // 客服信息
            extInfo: {
              url: servicePath // 客服链接 https://work.weixin.qq.com/xxxxxxxx
            },
            corpId: 'wwa73698b4cab77c40', // 企业ID wwed1ca4d3597eXXXX
            showMessageCard: false, // 是否发送小程序气泡消息
            sendMessageTitle: '查快递', // 气泡消息标题
            sendMessagePath: 'pages/index/index.html', // 气泡消息小程序路径（一定要在小程序路径后面加上“.html”，如：pages/index/index.html）
            sendMessageImg: '', // 气泡消息图片
            success(res) {
              console.log('success', JSON.stringify(res))
            },
            fail(err) {
              console.log('-----err', JSON.stringify(err))
              uni.showToast({
                title: err.errMsg,
                icon: 'none'
              })
            }
          })
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (error) {}
    },
    skanEco(item) {
      // console.log('----skanEco:', item)
      // if (!item.customerCode || !item.electronicAccountList || item.electronicAccountList.length === 0) return
      // console.log('----skanEco1:', item)
      this.curElectronicAccountList = item.electronicAccountList || []
      this.$refs.skanEcoList.open()
    }
  }
}
</script>
<style lang="scss" scoped>
.flex {
  display: flex;
  flex-direction: column;
  flex: 1;
}
.change-popup-content {
  height: 100vh;
  background: linear-gradient(180deg, #e3f2ff 0%, #f3f3f3 100%);
  position: relative;
  .change-bottom {
    padding: 0 75rpx;
    .sure-change-btn {
      border-radius: 41rpx;
      background-color: #0659ee;
      font-size: 32rpx;
      font-weight: 500;
      color: #ffffff;
      opacity: 1;
      &[disabled] {
        opacity: 0.5;
      }
    }
  }
  .change-form {
    padding: 0 40rpx 100rpx 40rpx;
    .change-form-col {
      position: relative;
      padding-top: 56rpx;
      padding-bottom: 16rpx;
      border-bottom: 1rpx solid #d4d4d4;
      .change-form-input {
        font-size: 28rpx;
        font-weight: 400;
        color: #333333;
      }
      .change-form-input-image {
        position: absolute;
        bottom: 16rpx;
        right: 0;
        width: 130rpx;
        height: 48rpx;
        z-index: 100;
      }
      .change-form-get-code {
        width: 140rpx;
        text-align: center;
        position: absolute;
        bottom: 16rpx;
        right: 0;
        font-size: 28rpx;
        font-weight: 400;
        color: #0659ee;
        z-index: 100;
        &.hasSend {
          color: #999999;
        }
      }
    }
  }
  .close-btn {
    width: 44rpx;
    height: 44rpx;
    position: absolute;
    top: 22rpx;
    left: 22rpx;
  }
  .change-popup-content-header {
    padding: 120rpx 40rpx 0;
    .change-popup-content-header-title {
      font-size: 52rpx;
      font-weight: 600;
      color: #01112e;
    }
  }
  .change-popup-tips {
    padding: 18rpx 40rpx;
    font-size: 28rpx;
    font-weight: 400;
    color: #333333;
  }
}

.container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  .content-area {
    display: flex;
    flex-direction: column;
    height: calc(100vh - 240rpx);
    .mobile-list-null {
      padding: 120rpx 0;
      text-align: center;
      .mobile-list-null-image {
        width: 260rpx;
        height: 260rpx;
        padding-bottom: 32rpx;
      }
      .mobile-list-null-text {
        font-size: 28rpx;
        font-weight: 400;
        color: #666666;
      }
    }
  }
}
.mobile-tips {
  padding: 20rpx 20rpx 0 20rpx;
  font-size: 26rpx;
  font-weight: 400;
  color: #999999;
}
.mobile-eface-header {
  padding: 24rpx 28rpx 8rpx 24rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .mobile-eface-header-text {
    font-size: 26rpx;
    font-weight: 400;
    color: #999999;
  }
  .mobile-all-btn {
    font-size: 26rpx;
    font-weight: 400;
    color: #0659ee;
  }
}
.mobile-eface-list {
  overflow-y: auto;
  height: calc(100% - 80rpx);
  // &.change-mobile {
  // 	height: 880rpx !important;
  // }
  .mobile-eface-col {
    padding: 24rpx 28rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1rpx solid #f3f3f3;
    &:last-child {
      border-bottom: none;
    }
    .mobile-eface-col-left {
      display: flex;
      align-items: flex-start;
      .mobile-eface-col-left-image {
        width: 40rpx;
        height: 40rpx;
      }
      .arrow {
        width: 9.5rpx;
        height: 15.5rpx;
        margin-left: 16rpx;
      }
      .mobile-eface-col-left-info {
        padding-left: 12rpx;
        flex: 1;
        .mobile-eface-account {
          font-size: 28rpx;
          font-weight: 400;
          color: #333333;
        }
        .mobile-eface-shop-name {
          font-size: 24rpx;
          padding-top: 6rpx;
          font-weight: 400;
          color: #999999;
        }
        .mobile-eface-shop-eco {
          font-size: 24rpx;
          padding-top: 6rpx;
          font-weight: 400;
          color: #999999;
          display: flex;
          align-items: center;
        }
      }
    }
  }
}
.eface-popup-content {
  border-radius: 24rpx 24rpx 0px 0px;
  background-color: #ffffff;
  .eface-bottom {
    width: 100%;
    background: #fff;
    padding: 20rpx 0 40rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0rpx 1rpx 4rpx 0rpx rgba(0, 0, 0, 0.5);
    .all-option-btn {
      width: 330rpx;
      height: 88rpx;
      line-height: 88rpx;
      font-size: 32rpx;
      font-weight: 500;
      color: #0659ee;
      background: #ffffff;
      border-radius: 44px;
      border: 1rpx solid #0659ee;
    }
    .sure-eface-btn {
      width: 686rpx;
      height: 88rpx;
      line-height: 88rpx;
      font-size: 32rpx;
      border: none;
      color: #ffffff;
      background: #0659ee;
      border-radius: 44px;
    }
  }

  .eface-popup-list {
    height: 600rpx;
    .eface-popup-col {
      padding: 32rpx 20rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1rpx solid #e6e6e6;
      .eface-popup-col-left {
        display: flex;
        align-items: flex-start;
        width: 600rpx;
        .eface-popup-col-left-image {
          width: 36rpx;
          height: 36rpx;
          flex: 1 auto;
        }
        .eface-popup-col-left-info {
          width: 596rpx;
          padding-left: 12rpx;
          box-sizing: border-box;
          .eface-popup-account {
            font-size: 26rpx;
            font-weight: 400;
            color: #333333;
          }
          .eface-popup-shop-name {
            font-size: 26rpx;
            padding-top: 6rpx;
            font-weight: 400;
            color: #999999;
            font-size: 24rpx;
          }
        }
      }
      .eface-popup-col-right {
        flex-shrink: 0;
        padding-right: 24rpx;
        color: #999999;
      }
    }
  }
  .eface-popup-num {
    padding: 20rpx 30rpx;
    background-color: #f3f3f3;
    font-size: 26rpx;
    font-weight: 400;
    color: #999999;
  }
  .eface-popup-content-header {
    position: relative;
    padding: 30rpx;
    text-align: center;
    .eface-popup-content-header-title {
      font-size: 32rpx;
      font-weight: 500;
      color: #333333;
    }
    .close-btn {
      width: 28rpx;
      height: 28rpx;
      position: absolute;
      top: 38rpx;
      right: 30rpx;
    }
  }
}
.ver-message {
  border-radius: 33rpx;
  font-size: 24rpx;
  font-weight: 400;
  color: #0659ee;
  padding: 12rpx 36rpx;
  border: 1rpx solid #0659ee;
}
.ver-has-message {
  border-radius: 33rpx;
  font-size: 24rpx;
  font-weight: 400;
  color: #999999;
  padding: 12rpx 36rpx;
  border: 1rpx solid #999999;
}
.ver-pic-image {
  width: 120rpx;
  height: 48rpx;
}
.ver-type-tab {
  display: flex;
  align-items: center;
  width: 100%;
  .ver-type-tab-message {
    &.typeActive {
      background: #eaf1fb;
      .ver-type-tab-message-text {
        border-radius: 24rpx 24rpx 0rpx 0rpx;
        background: #ffffff;
        color: #0659ee;
      }
    }
    width: 50%;
    background: #ffffff;
    border-radius: 24rpx 0 0 0;
    .ver-type-tab-message-text {
      border-radius: 24rpx 0 24rpx 0rpx;
      font-size: 28rpx;
      font-weight: 500;
      color: #666666;
      background: #eaf1fb;
      padding: 26rpx 0;
      text-align: center;
    }
  }
  .ver-type-tab-password {
    border-radius: 0 24rpx 0 0;
    width: 50%;
    background-color: #ffffff;
    &.typeActive {
      background: #eaf1fb;
      .ver-type-tab-password-text {
        border-radius: 24rpx 24rpx 0 0;
        background: #ffffff;
        color: #0659ee;
      }
    }
    .ver-type-tab-password-text {
      font-size: 28rpx;
      font-weight: 500;
      color: #666666;
      border-radius: 0rpx 24rpx 0rpx 24rpx;
      background: #eaf1fb;
      padding: 26rpx 0;
      text-align: center;
    }
  }
}
.eface-tab {
  display: flex;
  align-items: center;
  background-color: #fff;
  width: 100%;

  .eface-tab-col {
    width: 50%;
    text-align: center;
    position: relative;
    padding: 30rpx 0 24rpx;

    .eface-tab-tips {
      background: #fef6e7;
      border-radius: 18rpx 0px 18rpx 0px;
      font-size: 24rpx;
      font-weight: 400;
      color: #faad14;
      padding: 1rpx 12rpx;
      position: absolute;
      top: 0;
      right: 38rpx;
    }

    &.active {
      .eface-tab-text {
        font-weight: 500;
        color: #0659ee;
      }

      .eface-tab-line {
        width: 96rpx;
        height: 4rpx;
        background: #0659ee;
        border-radius: 4rpx;
        position: absolute;
        bottom: 0;
        left: 140rpx;
      }
    }

    .eface-tab-text {
      font-size: 28rpx;
      font-weight: 400;
      color: #999999;
    }
  }
}

.logo {
  display: block;
  width: 132rpx;
  height: 132rpx;
  margin: 65rpx auto 20rpx;
}
.borderNone {
  border: none !important;
}
.sitePicker {
  font-size: 28rpx;
  font-weight: 500;
  color: #333333;
  box-sizing: border-box;
  display: inline-block;
  vertical-align: middle;
}

.title {
  font-size: 24rpx;
  color: #333333;
  padding: 20rpx;
}

.content {
  margin: 20rpx 20rpx 0 20rpx;
  background-color: #ffffff;
  border-radius: 24rpx;
  &.self-mobile {
    height: calc(100% - 230rpx);
    margin-bottom: 20rpx;
  }
  &.change-mobile {
    height: calc(100% - 230rpx);
    margin-bottom: 20rpx;
  }
  &.flex1 {
    flex: 1;
  }
}

.info {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 37rpx 30rpx;
  border-top: 1rpx solid #d9d9d9;

  .zto-left {
    display: flex;
    align-items: center;
    width: 160rpx;

    .zto-left-text {
      font-size: 28rpx;
      color: #333333;
      font-weight: 500;
    }

    .zto-left-tips {
      position: relative;
      .tool-tips {
        position: absolute;
        top: -110rpx;
        left: -40rpx;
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
  }
}
.info.disabled {
  background-color: #e1e1e1;
}
.info:nth-child(1) {
  border-top: none;
  border-radius: 24rpx 24rpx 0 0;
}

::v-deep .placeholder32 {
  font-size: 28rpx !important;
  font-weight: normal !important;
  color: #999999 !important;
}

.info-right {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  .mobile {
    font-size: 28rpx;
    font-weight: 400;
    color: #333333;
  }
  .change-mobile {
    display: flex;
    align-items: center;
    .change-mobile-text {
      font-size: 28rpx;
      font-weight: 400;
      color: #999999;
    }
  }
  .right-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .companyPicker {
    width: 100%;
  }

  .picker {
    font-size: 28rpx;
    font-weight: 400;
    color: #333333;
  }

  .right-icon {
    width: 36rpx;
    height: 36rpx;
  }
}

.input {
  flex: 1;
  height: 100%;
  font-size: 28rpx;
  box-sizing: border-box;
  display: inline-block;
  vertical-align: middle;
  font-weight: 400;
}

.lable {
  font-size: 28rpx;
  font-weight: 500;
  color: #333333;
  vertical-align: middle;
  width: 160rpx;
}

.text {
  height: 60rpx;
  line-height: 60rpx;
  padding-left: 48rpx;
  font-size: 28rpx;
  color: #ff9515;
}

.btnBox {
  width: 100%;
  background: #fff;
  padding: 20rpx 0 40rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.apply-btn {
  width: 330rpx;
  height: 88rpx;
  line-height: 88rpx;
  font-size: 32rpx;
  font-weight: 500;
  color: #0659ee;
  background: #ffffff;
  border-radius: 44px;
  border: 1rpx solid #0659ee;
}
.save-btn {
  width: 330rpx;
  height: 88rpx;
  line-height: 88rpx;
  font-size: 32rpx;
  border: none;
  color: #ffffff;
  background: #0659ee;
  border-radius: 44px;
}
.btn {
  width: 330rpx;
  border: none;
  margin: 0 auto;
  height: 80rpx;
  line-height: 80rpx;
}

.prompt {
  font-size: 24rpx;
  color: #999;
  margin-top: 26rpx;
  padding: 0 20rpx 20rpx;
  line-height: 32rpx;
}

/* 蒙层 */
.mask {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  z-index: 100;
}

.mask_model {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 50%;
  margin: auto;
  background: #fff;
  z-index: 101;
  box-sizing: border-box;
}

.mask_tit {
  height: 60rpx;
  display: flex;
  padding: 10rpx 20rpx;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
  font-size: 32rpx;
}

.mask_tit .cancelBtn {
  color: #adafaf;
  padding: 10rpx;
}

.mask_tit .confirmBtn {
  color: #0ec365;
  padding: 10rpx;
}

.mask_content {
  color: #666;
  line-height: 38rpx;
  font-size: 26rpx;
  text-align: center;
  padding: 0 35rpx;
}

.mask_content input {
  width: 580rpx;
  height: 88rpx;
  text-align: center;
  border-radius: 10rpx;
  border: 1rpx solid #d7d7d7;
}

.btn_save {
  width: 220rpx;
  height: 66rpx;
  background: rgba(252, 192, 46, 1);
  border-radius: 33rpx;
  text-align: center;
  line-height: 66rpx;
  color: #fff;
  margin: 28rpx auto 0;
  font-size: 30rpx;
}
</style>
