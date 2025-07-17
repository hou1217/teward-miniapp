<template>
  <view class="container" @tap="blurTooltip">
    <view class="faceAccountList">
      <view v-if="myAccount === 0 && shareAccountCount === 0" class="applyhiswrap"
        ><text class="applyhistory" @tap="onGoHistory">申请记录</text></view
      >
      <view v-if="myAccount === 0 && shareAccountCount === 0" class="no-face-account">您还未添加面单账号 </view>

      <view v-if="myAccount === 0 && shareAccountCount === 0" class="how-add-face-account">
        <view class="title">如何添加面单账号？</view>
        <view class="add-account-text">
          中通协议快递员：点击下方的【添加协议快递员】，扫描中通快递员的专属二维码，提交合作申请，快递员审核通过之后，即可使用。
        </view>
        <view class="add-account-text">快递网点账号：点击下方的【新增网点面单】，输入面单账号和密码即可。</view>
      </view>

      <view v-if="shareAccountCount" class="agreement-courier-list">
        <view class="title">
          <text>共享账号</text>
          <text>（{{ shareAccountCount }}）</text>
          <text class="applyhistory" @tap="onGoHistory">申请记录</text>
        </view>
        <view v-for="(item, index) in otherUserShareList" :key="index" class="listBox">
          <view v-if="item.electronicType === 1" class="list">
            <view class="account-header">
              <view class="account-header-left">
                <image
                  class="account-type-icon"
                  src="https://fscdn.zto.com/fs41/M0A/0D/F9/CgRRbWZrq9OANWjcAAAD25RuTFI752.png"
                >
                </image>
                <view class="account-type-text">普通电子面单</view>
              </view>
              <view class="account-header-right">
                <image
                  v-if="item.shareFrom === 3"
                  class="auth-type-icon"
                  src="https://fscdn.zto.com/fs41/M09/D3/1E/CgRReWPBRFGAZUOKAAANs4uIAcU809.png"
                >
                </image>
              </view>
            </view>
            <view class="account-content-info">
              <image class="account-icon" :src="item.expressIconUrl"></image>
              <view class="account-content">
                <view class="account-company">{{ item.expressName }}</view>
                <view class="account-detail">
                  <view class="account-box">
                    <view class="account-companyId">账号：{{ item.electronicAccount || '无' }}</view>
                    <view v-if="item.electronicStatusStr" class="cooperation">
                      <view class="teamwork" :class="[item.electronicStatusStr === '启用' ? '' : 'forbidden']">
                        {{ item.electronicStatusStr === '启用' ? '启用' : '禁用' }}
                      </view>
                    </view>
                  </view>
                </view>
                <view class="account-count">
                  <span>{{ item.electronicAmountStr }}</span>
                  <zto-tooltip
                    v-if="
                      item.shareFrom === 1 &&
                        item.electronicStatusStr === '启用' &&
                        item.shareStatus !== 2 &&
                        item.authorizeStatus !== 3
                    "
                    ref="tooltip3"
                    class="account-count-wen"
                    :content="item.contentRight"
                    placement="top-start"
                    :visible.sync="item.isShangRight"
                  >
                    <image
                      class="account-count-img"
                      src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
                      mode="aspectFit"
                      @tap.stop="shareTips(item)"
                    ></image>
                  </zto-tooltip>
                </view>
                <view class="account-name">名称：{{ item.shopName || item.customerName || '-' }}</view>
              </view>
            </view>
            <view class="account-bottom">
              <view v-if="item.shareFromUserName" class="account-bottom-left"
                >共享自“{{ item.shareFromUserName }}”的电子面单</view
              >
              <view v-else class="account-bottom-left">共享自他人的电子面单</view>
              <view class="account-bottom-right"></view>
            </view>
          </view>
          <view v-else-if="item.electronicType === 4" class="list">
            <view class="account-header">
              <view class="account-header-left">
                <image
                  class="account-type-icon"
                  src="https://fscdn.zto.com/fs41/M08/7C/55/CgRReWZrq6SATJEWAAAEb0uixtA408.png"
                >
                </image>
                <view class="account-type-text">协议快递员</view>
              </view>
              <view class="account-header-right">
                <image
                  v-if="item.shareFrom === 3"
                  class="auth-type-icon"
                  src="https://fscdn.zto.com/fs41/M09/D3/1E/CgRReWPBRFGAZUOKAAANs4uIAcU809.png"
                >
                </image>
              </view>
            </view>
            <view class="account-content-info">
              <image class="account-icon" :src="item.expressIconUrl"></image>
              <view class="account-content">
                <view class="account-company">{{ item.expressName }}</view>
                <view class="account-detail">
                  <view class="account-box">
                    <view class="account-companyId">账号：{{ item.electronicAccount || '无' }}</view>
                    <view v-if="item.electronicStatusStr" class="cooperation">
                      <view class="teamwork" :class="[item.electronicStatusStr === '合作中' ? '' : 'forbidden']">
                        {{ item.electronicStatusStr === '合作中' ? '合作中' : '终止合作' }}
                      </view>
                    </view>
                  </view>
                </view>
                <view class="account-count">
                  <span>{{ item.electronicAmountStr }}</span>
                  <zto-tooltip
                    v-if="
                      item.shareFrom === 1 &&
                        item.electronicStatusStr === '合作中' &&
                        item.shareStatus !== 2 &&
                        item.authorizeStatus !== 3
                    "
                    ref="tooltip3"
                    class="account-count-wen"
                    :content="item.contentRight"
                    placement="top-start"
                    :visible.sync="item.isShangRight"
                  >
                    <image
                      class="account-count-img"
                      src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
                      mode="aspectFit"
                      @tap.stop="shareTips(item)"
                    ></image>
                  </zto-tooltip>
                </view>
                <view class="account-name">名称：{{ item.shopName || item.customerName || '-' }}</view>
              </view>
            </view>
            <view class="account-bottom">
              <view v-if="item.shareFromUserName" class="account-bottom-left"
                >共享自“{{ item.shareFromUserName }}”的电子面单</view
              >
              <view v-else class="account-bottom-left">共享自他人的电子面单</view>
            </view>
          </view>
          <view v-else class="list">
            <view class="account-header">
              <view class="account-header-left">
                <image class="account-type-icon" :src="item.platformIconUrl"> </image>
                <view class="account-type-text">{{ item.platformName }}</view>
              </view>
              <view class="account-header-right">
                <image
                  v-if="item.shareFrom === 3"
                  class="auth-type-icon"
                  src="https://fscdn.zto.com/fs41/M09/D3/1E/CgRReWPBRFGAZUOKAAANs4uIAcU809.png"
                >
                </image>
              </view>
            </view>
            <view class="account-content-info">
              <image class="account-icon" :src="item.expressIconUrl"></image>
              <view class="account-content">
                <view class="account-company">{{ item.expressName }}</view>
                <view class="account-detail">
                  <view class="account-box">
                    <view class="account-companyId">账号：{{ item.electronicAccount || '无' }}</view>
                    <view v-if="item.electronicStatusStr" class="cooperation">
                      <view class="teamwork" :class="[item.electronicStatusStr === '启用' ? '' : 'forbidden']">
                        {{ item.electronicStatusStr === '启用' ? '启用' : '禁用' }}
                      </view>
                    </view>
                  </view>
                </view>
                <view class="account-count">
                  <span>{{ item.electronicAmountStr }}</span>
                  <zto-tooltip
                    v-if="
                      item.shareFrom === 1 &&
                        item.electronicStatusStr === '启用' &&
                        item.shareStatus !== 2 &&
                        item.authorizeStatus !== 3
                    "
                    ref="tooltip3"
                    class="account-count-wen"
                    :content="item.contentRight"
                    placement="top-start"
                    :visible.sync="item.isShangRight"
                  >
                    <image
                      class="account-count-img"
                      src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
                      mode="aspectFit"
                      @tap.stop="shareTips(item)"
                    ></image>
                  </zto-tooltip>
                </view>
                <view class="account-name">名称：{{ item.shopName || item.customerName || '-' }}</view>
              </view>
            </view>
            <view class="account-bottom">
              <view v-if="item.shareFromUserName" class="account-bottom-left"
                >共享自“{{ item.shareFromUserName }}”的电子面单</view
              >
              <view v-else class="account-bottom-left">共享自他人的电子面单</view>
              <view class="account-bottom-right"></view>
            </view>
          </view>
        </view>
        <view v-if="isShowShareMore" class="has-more" @tap="loadMore('share', '')">
          <p v-if="!isLoad.share" class="has-more-text">查看更多</p>
          <image
            v-if="!isLoad.share"
            class="has-more-image"
            src="https://fscdn.zto.com/fs41/M05/05/F8/CgRRbWTkaLaARRP0AAABvyBbe8Y726.png"
          ></image>
          <uni-icons v-if="isLoad.share" type="loop" size="16" color="#999da3"></uni-icons>
          <p v-if="isLoad.share" class="has-more-text">正在加载中...</p>
        </view>
        <!--        <view v-for="(item, index) in otherUserShareList.protocols" :key="index" class="listBox">-->
        <!--          -->
        <!--        </view>-->
      </view>

      <view v-if="myAccount" class="branch-account-list">
        <view class="title">
          <text>我的账号</text>
          <text>（{{ myAccount }}）</text>
          <text v-if="!shareAccountCount" class="applyhistory" @tap="onGoHistory">申请记录</text>
        </view>
        <view class="mosowe-invented-list">
          <scroll-view scroll-y style="height: calc(100vh - 250rpx)" @scroll="handleScroll">
            <view class="mosowe-invented-wrap" :style="{ height: itemHeight + 'px' }">
              <view class="mosowe-invented-content" :style="{ transform: 'translateY(' + offsetY + 'px)' }">
                <view v-for="(item, index) in showList" :key="index" class="mosowe-invented-item listBox">
                  <view v-if="item.electronicType === 4" class="list">
                    <view class="account-header">
                      <view class="account-header-left">
                        <image
                          class="account-type-icon"
                          src="https://fscdn.zto.com/fs41/M08/7C/55/CgRReWZrq6SATJEWAAAEb0uixtA408.png"
                        ></image>
                        <view class="account-type-text">协议快递员</view>
                      </view>
                      <view class="account-header-right"> </view>
                    </view>
                    <view class="account-content-info">
                      <image class="account-icon" :src="item.expressIconUrl"></image>
                      <view class="account-content">
                        <view class="account-company"
                          >{{ item.expressName }}<text v-if="item.siteName">·{{ item.siteName }}</text></view
                        >
                        <view class="account-detail">
                          <view class="account-box">
                            <view class="account-companyId">账号：{{ item.electronicAccount || '无' }}</view>
                            <view v-if="item.electronicStatusStr" class="cooperation">
                              <view
                                class="teamwork"
                                :class="[item.electronicStatusStr === '合作中' ? '' : 'forbidden']"
                              >
                                {{ item.electronicStatusStr }}
                              </view>
                            </view>
                          </view>
                        </view>
                        <view class="account-count">
                          {{ item.electronicAmountStr }}
                        </view>
                        <view class="account-name">名称：{{ item.shopName || item.customerName || '-' }}</view>
                      </view>
                    </view>
                    <view class="account-bottom">
                      <view class="account-bottom-left"></view>
                      <view class="account-bottom-right">
                        <button
                          class="account-btn"
                          type="default"
                          plain="true"
                          @tap.stop.prevent="toAccountManagement(item)"
                        >
                          共享管理({{ item.shareUserCount || 0 }})
                        </button>
                      </view>
                    </view>
                  </view>
                  <view v-else-if="item.electronicType === 1" class="list" data-type="branchAccount" :data-item="item">
                    <view class="account-header">
                      <view class="account-header-left">
                        <image
                          class="account-type-icon"
                          src="https://fscdn.zto.com/fs41/M0A/0D/F9/CgRRbWZrq9OANWjcAAAD25RuTFI752.png"
                        ></image>
                        <view class="account-type-text">普通电子面单</view>
                      </view>
                      <view class="account-header-right">
                        <image
                          v-if="item.shareFrom === 3"
                          class="auth-type-icon"
                          src="https://fscdn.zto.com/fs41/M09/D3/1E/CgRReWPBRFGAZUOKAAANs4uIAcU809.png"
                        >
                        </image>
                      </view>
                    </view>
                    <view class="account-content-info">
                      <image class="account-icon" :src="item.expressIconUrl"></image>
                      <view class="account-content">
                        <view class="account-company"
                          >{{ item.expressName }}<text v-if="item.siteName">·{{ item.siteName }}</text></view
                        >
                        <view class="account-detail">
                          <view class="account-box">
                            <view class="account-companyId">账号：{{ item.electronicAccount || '无' }}</view>
                            <view v-if="item.electronicStatusStr" class="cooperation">
                              <view class="teamwork" :class="[item.electronicStatusStr === '启用' ? '' : 'forbidden']">
                                {{ item.electronicStatusStr }}
                              </view>
                            </view>
                          </view>
                        </view>
                        <view class="account-count">{{ item.electronicAmountStr }} </view>
                        <view class="account-name">名称：{{ item.shopName || item.customerName || '-' }}</view>
                      </view>
                    </view>
                    <view v-if="item.shareFrom !== 3" class="account-bottom">
                      <view class="account-bottom-left"></view>
                      <view class="account-bottom-right">
                        <button
                          class="account-btn"
                          type="default"
                          plain="true"
                          @tap.stop.prevent="deleteAccount(item, false)"
                        >
                          解绑
                        </button>
                        <button
                          v-if="item.expressCode === 'ZTO' || (item.shareUserCount > 0 && item.expressCode !== 'ZTO')"
                          class="account-btn"
                          type="default"
                          plain="true"
                          @tap.stop.prevent="toAccountManagement(item)"
                        >
                          共享管理({{ item.shareUserCount || 0 }})
                        </button>
                        <button
                          v-if="item.expressCode === 'ZTO' && item.electronicStatusStr === '启用'"
                          class="account-btn"
                          type="default"
                          plain="true"
                          @tap.stop.prevent="toPaySheet(item)"
                        >
                          充值
                        </button>
                      </view>
                    </view>
                  </view>
                  <view v-else class="list" data-type="branchAccount">
                    <view class="account-header">
                      <view class="account-header-left">
                        <view class="account-header-box">
                          <image class="account-type-icon" :src="item.platformIconUrl"> </image>
                          <view class="account-type-text"
                            >{{ item.platformName }}{{ item.shopName ? '·' + item.shopName : '' }}</view
                          >
                        </view>
                      </view>
                      <view class="account-header-right">
                        <image
                          v-if="
                            item.electronicList &&
                              item.electronicList.length > 0 &&
                              item.electronicList[0].shareFrom === 3
                          "
                          class="auth-type-icon"
                          src="https://fscdn.zto.com/fs41/M09/D3/1E/CgRReWPBRFGAZUOKAAANs4uIAcU809.png"
                        >
                        </image>
                      </view>
                    </view>
                    <view
                      v-for="(item2, index2) in item.electronicList"
                      v-if="item.electronicList && item.electronicList.length > 0"
                      :key="index2"
                      class="account-content-info"
                      :class="[
                        index2 === item.electronicList.length - 1 ? 'borderNone' : '',
                        item2.expressCode === 'ZTO' && item2.electronicStatusStr === '启用' ? 'pb' : ''
                      ]"
                    >
                      <image class="account-icon" :src="item2.expressIconUrl"></image>
                      <view class="account-content">
                        <view class="account-company"
                          >{{ item2.expressName }}<text v-if="item2.siteName">·{{ item2.siteName }}</text></view
                        >
                        <view class="account-detail">
                          <view class="account-box">
                            <view class="account-companyId">账号：{{ item2.electronicAccount || '无' }}</view>
                            <view v-if="item2.electronicStatusStr" class="cooperation">
                              <view
                                v-if="
                                  (item2.electronicType === 2 ||
                                    item2.electronicType === 3 ||
                                    item2.electronicType === 5 ||
                                    item2.electronicType === 6 ||
                                    item2.electronicType === 7) &&
                                    item2.electronicStatusStr !== null
                                "
                                class="teamwork"
                                :class="[item2.electronicStatusStr === '启用' ? '' : 'forbidden']"
                              >
                                {{ item2.electronicStatusStr }}
                              </view>
                              <view
                                v-if="
                                  (item2.electronicType === 0 || item2.electronicType === 4) &&
                                    item2.electronicStatusStr !== null
                                "
                                class="teamwork"
                                :class="[item2.electronicStatusStr === '合作中' ? '' : 'forbidden']"
                              >
                                {{ item2.electronicStatusStr }}
                              </view>
                            </view>
                          </view>
                        </view>
                        <view class="account-count">{{ item2.electronicAmountStr }} </view>
                        <view class="account-name">名称：{{ item.shopName || item.customerName || '-' }}</view>
                      </view>
                      <view class="btn-box-right">
                        <button
                          v-if="item2.expressCode === 'ZTO' && item2.electronicStatusStr === '启用'"
                          class="account-btn"
                          type="default"
                          plain="true"
                          @tap.stop.prevent="toPaySheet(item2)"
                        >
                          充值
                        </button>
                        <button
                          v-if="item2.platformId === 'CaiNiaoLink'"
                          class="account-btn"
                          type="default"
                          plain="true"
                          @tap.stop.prevent="deleteAccount(item, false)"
                        >
                          解绑
                        </button>
                      </view>
                    </view>
                    <view
                      v-if="
                        item.electronicList &&
                          item.electronicList.length > 0 &&
                          item.electronicList.length < shopIdTotal[item.shopId]
                      "
                      class="has-more"
                      @tap="loadMore('shop', item, index)"
                    >
                      <p v-if="!isLoad.shop" class="has-more-text">查看更多</p>
                      <image
                        v-if="!isLoad.shop"
                        class="has-more-image"
                        src="https://fscdn.zto.com/fs41/M05/05/F8/CgRRbWTkaLaARRP0AAABvyBbe8Y726.png"
                      ></image>
                      <uni-icons v-if="isLoad.shop" type="loop" size="16" color="#999da3"></uni-icons>
                      <p v-if="isLoad.shop" class="has-more-text">正在加载中...</p>
                    </view>
                  </view>
                </view>
              </view>
            </view>
            <view v-if="isShowAccountMore" class="has-more account-has-more" @tap="loadMore('own', '')">
              <p v-if="!isLoad.own" class="has-more-text">查看更多</p>
              <image
                v-if="!isLoad.own"
                class="has-more-image"
                src="https://fscdn.zto.com/fs41/M05/05/F8/CgRRbWTkaLaARRP0AAABvyBbe8Y726.png"
              ></image>
              <uni-icons v-if="isLoad.own" type="loop" size="16" color="#999da3"></uni-icons>
              <p v-if="isLoad.own" class="has-more-text">正在加载中...</p>
            </view>
          </scroll-view>
        </view>
      </view>
    </view>
    <view class="btnBox">
      <view class="btn-list">
        <!--        <button class="cai-niao-btn" type="default" plain="true" @tap="goCaiNiaoSheet">菜鸟面单授权</button>-->
        <!--        <button class="courier-btn" type="default" plain="true" @tap="bindingAgreementCourier">添加协议快递员</button>-->
        <button class="eface-btn" type="primary" @tap="handleAccountPopup">新增面单账号</button>
      </view>
    </view>

    <!-- 新增面单弹窗 -->
    <van-popup
      :show="accountVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @click-overlay="handleAccountPopup"
    >
      <view class="PrinterTotol">
        <view class="PrinterTotolBtn">
          <text @tap.stop.prevent="efaceFunc">绑定网点面单</text>
          <text @tap.stop.prevent="bindingAgreementCourier">绑定协议快递员面单</text>
          <text @tap.stop.prevent="goCaiNiaoSheet">绑定菜鸟面单(非店铺)</text>
        </view>
        <view class="PrinterTotolCancel">
          <text @tap.stop.prevent="handleAccountPopup">取消</text>
        </view>
      </view>
    </van-popup>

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
    <!-- 手机号验证 -->
    <mobile-verification
      ref="mobilePopup"
      type="sheet"
      :item="hintSheetItem"
      @success="sheetCheckSuccess"
    ></mobile-verification>
    <hint-dialog
      ref="hintDialog"
      :title="title"
      :contentType="contentType"
      :content="content"
      :telPhoneContent="telPhoneContent"
      :btnList="btnList"
      :imgUrl="imgUrl"
      :imgWidth="imgWidth"
      :imgHeight="imgHeight"
      @toRealName="toRealName"
      @reminderSite="reminderSite"
      @contactSite="contactSite"
      @cancel="cancel"
    ></hint-dialog>

    <zto-action-sheet
      ref="actionSheet"
      :show="showActionSheet"
      :tips="tips"
      :item-list="itemList"
      :mask-closable="maskClosable"
      :color="color"
      :size="size"
      :is-cancel="isCancel"
      @click="itemClick"
      @cancel="closeActionSheet"
    ></zto-action-sheet>
  </view>
</template>

<script>
import { mapMutations } from 'vuex'
import { PAY_TYPE } from '@/constants/constants'
import vanPopup from '@/components/popup/index.vue'

import { getElectronicInfo, queryProtocolInfo, getStaffInfoByCode, wxGetUserInfo, login } from '@/utils/service.js'
import { getCustomerUserInfo } from '@/api/userInfo'
import { getPayPrice, queryCurrentUserBindedSheet } from '@/api/buySheet/buySheet'

import { getShareElectronicAccountAmountApi, delElectronicApi } from '@/api/sheetListManage/index'
import hintDialog from '@/components/buysheet/hintDialog.vue'
import mobileVerification from '@/components/buysheet/mobileVerification.vue'
import { showToast, getQueryVariable } from '@/utils/util.js'
import priceHint from '@/utils/mixins/priceHint.js'
import {
  pageOwnElectronicMiniAndAppApi,
  queryElectronicPageFirstApi,
  pageElectronicMiniAndAppApi
} from '@/utils/efaceApi.js'
import { dto } from '@/utils/userDto.js'
import { showTip } from '@/utils/util'
import { getPlatform } from '@/utils/compatible'

const app = getApp()
export default {
  components: {
    vanPopup,
    hintDialog,
    mobileVerification
  },
  mixins: [priceHint],
  props: {
    from: {
      type: String,
      default: ''
    },
    source: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      platfrom: getPlatform(),
      scrollTopPosition: 0,
      lastScrollPosition: 0,
      moreHeight: 0,
      startIndex: 0,
      showList: [], // 展示的数据列表
      boxHeight: 0, // 组件可视区高度
      itemHeights: [],
      itemHeight: 0, // 每条数据高度，计算第一条数据的高度，以第一条数据高度为主
      offsetY: 0,
      cacheNum: 20,
      currentPage: 1,
      isLoad: {
        share: false,
        own: false,
        shop: false
      },
      isFirstClick: true,
      isFirstShareList: [],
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
        JD: 'https://fscdn.zto.com/fs21/M00/FF/5C/CgRRhWO-bPqAM8lIAAA4iD78zQM133.png',
        JT: 'https://fscdn.zto.com/fs21/M02/FF/5C/CgRRhWO-bPKAZ6F7AAAXIqFXmCI936.png',
        TT: 'https://fscdn.zto.com/fs21/M01/C4/10/CgRRhGO-bRaAbnHVAAAgxfKqVlE810.png',
        DBWL: 'https://fscdn.zto.com/fs21/M00/C4/17/CgRRhGO-bpuAQjxeAAAfgT7jrw8553.png',
        DNWL: 'https://fscdn.zto.com/fs21/M01/FF/5B/CgRRhWO-bL-AD1DKAAAgvRNSlWs150.png',
        FWSY: 'https://fscdn.zto.com/fs21/M02/C4/18/CgRRhGO-bumAG9O9AAAo1cDZT6w722.png',
        KYSY: 'https://fscdn.zto.com/fs21/M00/C4/10/CgRRhGO-bQCAAqhbAAAz-48-E6w987.png',
        SNWL: 'https://fscdn.zto.com/fs41/M06/2C/71/CgRReWO-bQ6AerChAAAqwCsYM2c266.png',
        SURE: 'https://fscdn.zto.com/fs41/M0A/2C/67/CgRReWO-bQSAG0IKAAAooaN9ib8531.png',
        XFWL: 'https://fscdn.zto.com/fs21/M02/C4/10/CgRRhGO-bR6AasP6AAAiXduF6Sw366.png',
        YCKY: 'https://fscdn.zto.com/fs41/M05/2C/84/CgRReWO-bSKAJcLWAAAidan5Rgg932.png',
        YSKD: 'https://fscdn.zto.com/fs41/M0A/2C/7C/CgRReWO-bRqAMzLQAAAoyonZTZA004.png',
        ZYKD: 'https://fscdn.zto.com/fs21/M00/FF/5D/CgRRhWO-bTeAZztNAAAwEEpP180600.png',
        ZTOLL: 'https://fscdn.zto.com/fs21/M00/FF/81/CgRRhWO-dbCASRGWAAAqE_uOEOA446.png',
        YZKDBG: 'https://fscdn.zto.com/fs41/M0B/2C/90/CgRReWO-bS6Aa2KCAAAjn84qbPs964.png'
      },
      list: [],
      agreementCourierList: [], // 协议快递员电子面单列表
      branchAccountList: [], // 线下电子面单列表
      accountVisible: false,

      agreementCourierCount: 0, // 协议快递员的数量
      branchAccountCount: 0, // 网点账号的数量
      shareAccountList: [], // 共享电子面单列表
      shareAccountCount: 0,

      faceAccount: {},
      authVisible: false,
      platformElectronicList: [],
      myAccount: 0,
      otherUserShareList: [],
      ownList: [],
      sheetItem: {}, // 需要验证的面单信息
      isPaying: false,
      pageIndex: {
        share: 1,
        own: 1
      },
      shopIdTotal: {},
      myAccountPage: 0,
      isScroll: false,
      timeoutId: null
    }
  },
  computed: {
    isShowAccountMore() {
      return this.ownList.length < this.myAccountPage
    },
    isShowShareMore() {
      return this.otherUserShareList.length < this.shareAccountCount
    },
    pageNum() {
      if (this.boxHeight && this.itemHeight) {
        return Math.ceil(this.boxHeight / this.itemHeight) + this.cacheNum
      }
      return this.cacheNum
    },
    isWeiXin() {
      return this.platfrom === 'weixin'
    }
  },
  /* 就是👇这句 记得加上 ❗️❗️ */
  options: { styleIsolation: 'shared' },
  /**
   * 生命周期函数--监听页面显示
   */
  beforeMount() {},
  mounted() {
    this.onShowClone3389()
  },
  beforeDestroy() {
    clearTimeout(this.timeoutId)
    this.timeoutId = null
  },
  methods: {
    ...mapMutations(['SET_SITE_CHECKED_ACCOUNT', 'SET_SHEET_CHECKED_ACCOUNT', 'SET_PAY_PRICE_SITE']),
    goCaiNiaoSheet() {
      const userDto = dto.getUserDto // 本地Xtoken
      const redirectUrl = encodeURIComponent('https://vip.zto.com/authResultH5?platformId=CaiNiaoLink')
      const url = `https://vip.zto.com/authH5?token=${userDto.xToken}&redirectUrl=${redirectUrl}`
      uni.setClipboardData({
        data: url,
        success: () => {
          uni.showModal({
            title: '复制成功，请将链接粘贴到浏览器打开',
            content: url,
            showCancel: false,
            confirmColor: '#0659EE',
            confirmText: '我知道了'
          })
        }
      })
    },
    getPosition(scrollTop) {},
    async handleScroll(e) {
      const scrollTop = Math.floor(e.detail.scrollTop)
      const startIndex = this.itemHeights.findIndex(e => {
        return e > scrollTop
      })
      this.startIndex = startIndex
      this.lastScrollPosition = scrollTop
      this.setShowList(startIndex)
      await this.$nextTick()
      if (startIndex > 0) {
        this.offsetY = scrollTop - (scrollTop - this.itemHeights[startIndex - 1]) || 0
      } else {
        this.offsetY = 0
      }
    },
    changeItem(item, index) {
      const allListIndex = this.ownList.findIndex(e => e.shopId === item.shopId)
      const originHeight = this.itemHeights[allListIndex] - this.itemHeights[allListIndex - 1]
      this.$nextTick(() => {
        setTimeout(() => {
          const query = uni.createSelectorQuery().in(this)
          query
            .select('.mosowe-invented-list')
            .boundingClientRect(res => {
              this.boxHeight = Math.floor(res?.height) || 0
            })
            .selectAll('.mosowe-invented-item')
            .boundingClientRect(res => {
              const itemHeights = res.map(dom => dom.height + 15)
              const reduceHeight = itemHeights[index] - originHeight
              const newItemHeight = this.itemHeights.map((e, i) => {
                if (i < allListIndex) {
                  return e
                }
                return e + reduceHeight
              })
              this.itemHeight += reduceHeight
              this.itemHeights = Array.from(new Set(newItemHeight))
            })
            .exec()
        }, 100)
      })
    },
    init(flag) {
      this.$nextTick(() => {
        if (flag) {
          this.setShowList(0)
          this.itemHeights = []
          this.scrollTopPosition = 0
          this.offsetY = 0
        } else {
          this.setShowList(this.startIndex)
        }
        let t = setTimeout(() => {
          clearTimeout(t)
          t = null
          const query = uni.createSelectorQuery().in(this)
          query
            .select('.mosowe-invented-list')
            .boundingClientRect(res => {
              this.boxHeight = Math.floor(res?.height) || 0
            })
            .selectAll('.mosowe-invented-item')
            .boundingClientRect(res => {
              const itemHeights = res.map(dom => dom.height + 15)
              this.itemHeight =
                itemHeights.reduce((prev, curr) => {
                  if (flag) {
                    this.itemHeights.push(prev + curr)
                  } else {
                    console.log('this.offsetY', this.offsetY)
                    this.itemHeights.push(this.offsetY + prev + curr)
                  }
                  return prev + curr
                }, 0) + this.offsetY
              this.itemHeights = Array.from(new Set(this.itemHeights))
            })
            .select('.account-has-more')
            .boundingClientRect(res => {
              this.moreHeight += Math.floor(res?.height) || 0
            })
            .exec()
        }, 100)
      })
    },
    // 获取面单账号信息
    async getProtocolSatffElectronicInfo() {
      this.isFirstClick = true
      this.pageIndex = {
        share: 1,
        own: 1
      }
      uni.showLoading({
        title: '加载中'
      })
      await this.getShareOrOnlineList({ current: this.pageIndex.share, pageSize: 10 }, '')
      await this.getOwnList({
        current: this.pageIndex.own,
        pageSize: 10
      })
      uni.hideLoading()
    },
    getShareOrOnlineList(params, item, index) {
      console.log('getShareOrOnlineList==========', params, item, index)
      pageElectronicMiniAndAppApi(params)
        .then(res => {
          if (res.status) {
            if (res.list.length === 0) return
            if (item) {
              let list = []
              if (params.current === 1) {
                list = [...res.list]
              } else {
                list = [...item.electronicList, ...res.list]
              }
              this.$nextTick(() => {
                this.pageIndex[item.shopId]++
                this.$set(item, 'electronicList', list)
                this.changeItem(item, index)
                console.log(item)
                console.log(this.ownList)
              })
            } else {
              this.$nextTick(() => {
                if (params.current !== 1) this.pageIndex.share++
                if (this.isFirstClick) {
                  this.isFirstShareList = res.list || []
                  if (this.isFirstShareList.length > 2) {
                    this.otherUserShareList = this.isFirstShareList.slice(0, 2)
                  } else {
                    this.otherUserShareList = res.list || []
                  }
                } else {
                  this.otherUserShareList = [...this.otherUserShareList, ...res.list]
                }
                this.shareAccountCount = res.total || 0
                console.log(this.otherUserShareList)
                console.log(this.shareAccountCount)
              })
            }
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .finally(() => {
          if (item) {
            this.isLoad.shop = false
          } else {
            this.isLoad.share = false
          }
        })
    },
    getOwnList(params) {
      this.moreClick = true
      pageOwnElectronicMiniAndAppApi(params)
        .then(res => {
          if (res.status) {
            const result = res.result || {}
            this.$nextTick(() => {
              const ownList = result.own || []
              const list = []
              console.log('loadMore ownList=========', ownList)
              ownList.forEach(item => {
                const object = item.offLine || item.online
                list.push(object)
                if (item.online) {
                  this.shopIdTotal[item.online.shopId] = item.online.total
                }
              })
              if (params.current !== 1) {
                this.pageIndex.own++
                this.ownList = [...this.ownList, ...list]
                console.log('this.pageIndex.own', this.pageIndex.own)
                console.log(this.ownList)
                this.init(false)
              } else {
                this.ownList = [...list]
                this.myAccount = result.total || 0
                this.myAccountPage = result.totalPage || 0
                this.init(true)
              }

              // console.log(this.$refs.search)
              // this.$refs.list.initDataSources(this.ownList)
              console.log('this.ownList.length', this.ownList.length)
            })
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .finally(() => {
          this.isLoad.own = false
          setTimeout(() => {
            this.moreClick = false
          }, 1000)
        })
    },
    loadMore(type, item, index) {
      console.log('loadMore(type, item)', type, item)
      const params = {}
      params.pageSize = 10
      if (type === 'own') {
        if (this.isLoad.own) return
        this.isLoad.own = true
        params.current = this.pageIndex.own + 1
        this.getOwnList(params)
      } else {
        if (item) {
          console.log(' this.pageIndex=======', this.pageIndex)
          console.log('item.shopId=======', item.shopId)
          if (this.isLoad.shop) return
          this.isLoad.shop = true
          params.shopId = item.shopId
          if (this.pageIndex[item.shopId] === null || this.pageIndex[item.shopId] === undefined) {
            this.pageIndex[item.shopId] = 0
          }
          params.current = this.pageIndex[item.shopId] + 1
        } else {
          if (this.isFirstClick) {
            this.otherUserShareList = [...this.isFirstShareList]
            this.isFirstClick = false
            return
          }
          if (this.isLoad.share) return
          this.isLoad.share = true
          params.current = this.pageIndex.share + 1
        }
        this.getShareOrOnlineList(params, item, index)
      }
    },

    setShowList(startIndex) {
      this.showList = this.ownList.slice(startIndex, startIndex + this.cacheNum)
    },
    onGoHistory() {
      uni.navigateTo({
        url: '/pagesPackage/applyFaceSheet/applyFaceHistory/applyFaceHistory'
      })
    },
    /**
     * 生命周期函数--监听页面显示
     */
    async onShowClone3389() {
      // this.searchData(app.globalData.eFaceTamp);
      if (!app.globalData.store.getters.mobile) {
        const loginRes = await this.$handleUserLogin()
        if (!loginRes) return
      }

      this.getProtocolSatffElectronicInfo()
      this.init()
      // this.queryShareAccount();
    },

    // 解绑电子面单账号
    deleteAccount(item, isShare) {
      const that = this
      // const item = e.currentTarget.dataset.item;
      // const isShare = e.currentTarget.dataset.share;
      let str = '确定解绑电子面单账号信息吗？'

      if (isShare) {
        str = `确认解绑该共享账号？解绑后，您将无法使用共享账号`
      } else {
        str = `确认解绑网点账号信息？解绑后，他人将无法使用共享账号`
      }

      uni.showModal({
        title: '温馨提示',
        content: str,
        confirmText: '解绑',
        cancelColor: '#333333',
        confirmColor: '#0659EE',

        success(res) {
          if (res.confirm) {
            delElectronicApi({
              vendorCode: item.vendorCode,
              shopId: item.shopCode,
              sheetAccount: item.electronicAccount,
              siteCode: item.siteCode,
              expressCode: item.expressCode
            }).then(res => {
              if (res.status) {
                uni.showToast({
                  title: '解绑成功！',
                  icon: 'none',
                  mask: true
                })
              } else {
                uni.showToast({
                  title: res.message,
                  icon: 'none',
                  mask: true
                })
              }
              clearTimeout(that.timeoutId)
              that.timeoutId = setTimeout(() => {
                that.getProtocolSatffElectronicInfo()
              }, 1500)
            })
          }
        }
      })
    },

    // 选择面单账号
    selectFaceAccount(e) {
      const type = e.currentTarget.dataset.type
      const data = e.currentTarget.dataset.item

      if (this.from === 'newOrder') {
        const lastPage = getCurrentPages()[getCurrentPages().length - 2] // 电子面单账号信息

        const item = e.currentTarget.dataset.item
        lastPage.setData({
          faceAccount: {
            sheetAccount: item.electronicAccount || item.shareSheetAccount,
            sheetCompany: item.electronicName,
            shareId: item.id ? String(item.id) : '',
            electronicType: item.electronicType
          }
        })
        uni.setStorageSync('selectedAccount', {
          sheetAccount: item.electronicAccount || item.shareSheetAccount,
          sheetCompany: item.electronicName,
          shareId: item.id ? String(item.id) : '',
          electronicType: item.electronicType
        })
        uni.navigateBack({
          delta: 1
        })
      } else {
        if (type === 'branchAccount') {
          this.toBranchAccountDetail(data)
        }

        if (type === 'agreementCourier') {
          this.toAgreementCourier(e.currentTarget.dataset.item.electronicAccount)
        }
      }
    },

    // 协议快递员详情
    toAgreementCourier(electronicAccount) {
      uni.navigateTo({
        url: `/pagesPackage/auditingDetail/auditingDetail?staffCode=${electronicAccount}&status=1`
      })
    },

    // 网点账号详情
    toBranchAccountDetail(data) {
      const efaceList = data ? JSON.stringify(data) : ''
      uni.navigateTo({
        url: `../eFace/eFace?eList=${efaceList}`
      })
    },

    // 跳转至共享面单管理页面
    toAccountManagement(item) {
      // let accountItem = e.currentTarget.dataset.item;

      if (this.from === 'newOrder') {
        return
      }

      uni.navigateTo({
        url: `../shareFaceAccount/shareFaceAccount?accountItem=${JSON.stringify(item)}`
      })
    },
    async searchData(eFaceTamp) {
      const param = {}
      uni.showLoading({
        title: '加载中...',
        mask: true
      })

      try {
        // 判断是否调接口查询(有新电子面单绑定时)
        const res = await getElectronicInfo(param)

        if (res !== null && !res.status) {
          uni.hideLoading()
          showToast(
            '获取失败',
            'https://fscdn.zto.com/cloudm/dfs1407360564386406401/5f49cc4e199d4b9aa305731f49e7624e.png'
          )
          return
        } // 置为false,下次进入直接取全局变量值

        app.globalData.eFaceTamp = false
        const electronicInfoGetDTOList = res === null ? app.globalData.electronicInfoGetDTOList : res.result
        app.globalData.electronicInfoGetDTOList = electronicInfoGetDTOList

        if (undefined !== electronicInfoGetDTOList && electronicInfoGetDTOList !== null) {
          const list = this.list || []
          list.forEach((item, i) => {
            electronicInfoGetDTOList.forEach((temp, j) => {
              if (item.ztoExpressNo == temp.ztoExpressNo) {
                this.list[i].interSecrest = '******'
                this.list[i].companyId = temp.companyId
                this.list[i].id = temp.id
                this.list[i].count = temp.count
                this.list[i].isBind = '已绑定'
              }
            })
          })
          uni.hideLoading()
          return
        }

        uni.hideLoading()
        showToast(
          '获取失败',
          'https://fscdn.zto.com/cloudm/dfs1407360564386406401/5f49cc4e199d4b9aa305731f49e7624e.png'
        )
      } catch (e) {
        // console.log('电子面单帐号管理页面加载失败：', e);
      }
    },

    // 快递网点账号绑定
    async efaceFunc() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return
      const efaceList = ''
      // this.handleAccountPopup();
      uni.navigateTo({
        url: `../eFace/eFace?eList=${efaceList}&source=${this.source}`
      })
    },

    // 电子面单新增弹窗控制
    async handleAccountPopup() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return

      this.setData({
        accountVisible: !this.accountVisible
      })
    },

    // 绑定协议快递员
    async bindingAgreementCourier() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return
      // this.handleAccountPopup();
      uni.showModal({
        title: '温馨提示',
        content: '请扫描中通快递员的专属二维码，提交合作申请',
        confirmText: '去扫描',
        cancelColor: '#333333',
        confirmColor: '#0659EE',
        success: res => {
          if (res.confirm) {
            uni.scanCode({
              success: res => {
                if (res.errMsg == 'scanCode:ok') {
                  if (res.result.indexOf('staffCode') != -1) {
                    getApp().globalData.isScan = true
                    this.jumpByStaffCode(getQueryVariable(res.result, 'staffCode'))
                  } else if (res.result.indexOf('expressmanCode') != -1) {
                    getApp().globalData.isScan = true
                    this.jumpByStaffCode(getQueryVariable(res.result, 'expressmanCode'))
                  } else {
                    uni.showToast({
                      title: '目前仅支持扫描中通快递员的专属二维码！',
                      icon: 'none'
                    })
                  }
                }
              }
            })
          } else if (res.cancel) {
            // console.log('用户点击取消');
          }
        }
      })
    },

    // 判断登录授权
    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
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
          this.onShowClone3389({})
        })
        this.closeAuthPopup()
      })
    },

    // 关闭授权弹窗
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },

    jumpByStaffCode(staffCode) {
      queryProtocolInfo({
        staffCode
      }).then(res => {
        if (!res.status) {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        } else if (res.result) {
          // 协议已存在，判断协议的状态，然后跳转页面
          // 0-等待通过（申请中），1-申请成功（已合作），2-终止合作，3-申请失败
          if (res.result.status == 1) {
            app.globalData.query = {}
            uni.navigateTo({
              url: '/pagesPackage/newOrder/newOrder'
            })
          } else {
            app.globalData.query = {}
            uni.navigateTo({
              url: '/pagesPackage/staffList/staffList'
            })
          }
        } else {
          app.globalData.putPreloadData(
            'apply',
            Promise.all([
              getStaffInfoByCode({
                request: JSON.stringify({
                  staffCode
                })
              }),
              getCustomerUserInfo()
            ])
          )
          app.globalData.query = {}
          uni.navigateTo({
            url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${staffCode}&source=${this.source}`
          })
        }
      })
    },

    touchmove() {
      // console.log('占位：函数 touchmove 未声明');
    },
    // 面单充值
    async toPaySheet(sheet) {
      const that = this
      if (that.isPaying) return
      that.isPaying = true
      uni.showLoading()
      const params = {
        sheetAccount: sheet.electronicAccount,
        siteCode: sheet.siteCode,
        pageIndex: 1,
        pageSize: 1
      }
      const res = await queryCurrentUserBindedSheet(params)
      if (res.status && res.list && res.list.length) {
        this.getPrice(res.list[0])
      } else {
        this.getPrice(sheet, 'noQuery')
      }
    },
    // 获取报价
    async getPrice(sheet, type) {
      const filterSheet = sheet
      // 如果是反查面单信息不成功的 则做字段替换
      if (type === 'noQuery') {
        filterSheet.eleNo = filterSheet.electronicAccount
      }
      const params = {
        electronicAccount: filterSheet.eleNo,
        siteCode: filterSheet.siteCode
      }
      const res = await getPayPrice(params)
      this.isPaying = false
      uni.hideLoading()
      if (res.status) {
        if (this.isWeiXin && res.result && res.result.salesmanName) {
          this.showWeixinNotSupport()
          return
        }
        if (
          res &&
          res.result &&
          ((res.result.settlementMode === PAY_TYPE.OFFLINEMONTHLY &&
            (res.result.unitPrice || res.result.unitPrice === 0)) ||
            (res.result.settlementMode === PAY_TYPE.SPOT && res.result.unitPrice))
        ) {
          // 储存选中网点
          // const site = {
          //   siteName: filterSheet.siteName,
          //   siteCode: filterSheet.siteCode
          // }
          // this.SET_SITE_CHECKED_ACCOUNT(site)
          // 储存选中面单
          this.SET_SHEET_CHECKED_ACCOUNT(filterSheet)
          // 储存报价数据
          this.SET_PAY_PRICE_SITE(res.result)
          // console.log('跳转充值页面')
          uni.navigateTo({
            url: `${this.$urls.CREATEORDER}?from=eFaceAccount`
          })
        }
      } else if ((res.statusCode === 210 || res.statusCode === 214) && this.isWeiXin) {
        this.showWeixinNotSupport()
      } else {
        // 处理错误code弹窗（方法在mixins:priceHint）
        this.openDialog(res.statusCode, filterSheet, true, res.message)
      }
    },
    showWeixinNotSupport() {
      showTip('仅支持在快递管家PC、APP、支付宝充值')
    },
    // 面单手机号验证成功
    sheetCheckSuccess() {
      this.toPaySheet(this.hintSheetItem)
    },
    blurTooltip() {
      this.otherUserShareList.forEach(element => {
        this.$set(element, 'isShangRight', false)
      })
    },
    shareTips(item) {
      // const that = this
      if (item.isShangRight) {
        item.isShangRight = false
        return
      }
      this.blurTooltip()
      uni.showLoading()
      const params = {
        electronicAccount: item.electronicAccount || '',
        expressNo: item.expressCode || '',
        siteCode: item.siteCode || '',
        eorderType: item.electronicType,
        vendorCode: item.vendorCode,
        shopId: item.shopCode
      }
      getShareElectronicAccountAmountApi(params)
        .then(res => {
          uni.hideLoading()
          if (res.status && res.result) {
            item.contentRight = res.result.tip || ''
            item.isShangRight = !!item.contentRight
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          uni.hideLoading()
          uni.showToast({
            title: err.message,
            icon: 'none',
            mask: true
          })
        })
    }
  }
}
</script>
<style lang="scss" scoped>
.account-count-wen {
  ::v-deep .zb-tooltip {
    .zb_tooltip__popper {
      width: auto !important;
      font-size: 12px !important;
      width: 250px !important;
      white-space: normal !important;
    }
  }
}
.borderNone {
  border: none !important;
}
.has-more {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-bottom: 30rpx;
  .has-more-text {
    font-size: 28rpx;
    text-align: center;
    color: #999da3;
  }
  .has-more-image {
    width: 32rpx;
    height: 32rpx;
    padding-left: 6rpx;
  }
}
.container {
  position: relative;
  padding-bottom: 140rpx;
}

.no-face-account {
  color: #999999;
  font-size: 30rpx;
  line-height: 300rpx;
  text-align: center;
}

.how-add-face-account {
  color: #999;
  font-size: 30rpx;
  padding: 0 30rpx;
}

.how-add-face-account .title {
  color: #333333;
  font-size: 34rpx;
  margin-bottom: 40rpx;
}

.btnBox {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: #fff;
  padding: 24rpx 0 50rpx;

  .btn-list {
    padding: 0 30rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .cai-niao-btn {
      width: 200rpx;
      height: 80rpx;
      font-size: 28rpx;
      font-weight: 400;
      color: #0659ee;
      padding: 0;
      margin: 0;
      line-height: 74rpx;
      border-radius: 8rpx;
      border: 1rpx solid #0659ee;
    }
    .courier-btn {
      width: 220rpx;
      height: 80rpx;
      font-size: 28rpx;
      font-weight: 400;
      color: #0659ee;
      padding: 0;
      margin: 0;
      line-height: 74rpx;
      border-radius: 8rpx;
      border: 1rpx solid #0659ee;
    }

    .eface-btn {
      width: 650rpx;
      font-size: 32rpx;
      height: 88rpx;
      font-weight: 400;
      color: #ffffff;
      padding: 0;
      margin: 0;
      line-height: 84rpx;
      border-radius: 44rpx;
    }
  }
}

.btn {
  width: 650rpx;
  border: none;
  margin: 0 auto;
  font-size: 32rpx;
}

.space-right-10 {
  margin-right: 15px;
}

.branch-account-list .deleteImage,
.agreement-courier-list .deleteImage {
  position: absolute;
  right: 40rpx;
  top: 30rpx;
  width: 40rpx;
  height: 44rpx;
  z-index: 1;
}
.agreement-courier-list .title,
.branch-account-list .title {
  color: #333333;
  font-size: 28rpx;
  padding: 20rpx 30rpx;
  overflow: hidden;
}
.applyhiswrap {
  overflow: hidden;
  color: #333333;
  font-size: 28rpx;
  padding: 20rpx 30rpx;
}
.applyhistory {
  float: right;
}

.listBox {
  margin-bottom: 30rpx;
  position: relative;
  padding: 0 20rpx;

  .list {
    border-radius: 16rpx;
    position: relative;
    background: #fff;

    .account-bottom {
      display: flex;
      align-items: center;
      padding: 20rpx 30rpx;
      justify-content: space-between;

      .account-bottom-left {
        font-size: 26rpx;
        font-weight: 400;
        color: #333333;
      }

      .account-bottom-right {
        display: flex;
        align-items: center;
        justify-content: flex-end;

        .account-btn {
          min-width: 160rpx;
          font-size: 24rpx;
          font-weight: 400;
          color: #333333;
          margin-left: 20rpx;
          border-radius: 30rpx;
          border: 1rpx solid #e5e5e5;
        }
      }
    }

    .account-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20rpx 30rpx;
      border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);

      .account-header-left {
        display: flex;
        align-items: center;
      }

      .account-header-right {
        .auth-type-icon {
          width: 52rpx;
          height: 30rpx;
          display: block;
        }
      }

      .account-header-box {
        display: flex;
        align-items: center;
      }

      .account-type-icon {
        width: 34rpx;
        height: 34rpx;
      }

      .account-type-text {
        font-size: 26rpx;
        font-weight: 400;
        color: #333333;
        padding-left: 8rpx;
      }
    }

    .account-content-info {
      display: flex;
      align-items: center;
      padding: 20rpx 30rpx;
      border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
      &.pb {
        position: relative;
        padding-bottom: 70rpx;
      }
      .account-icon {
        width: 60rpx;
        height: 60rpx;
      }
      .btn-box-right {
        width: 100%;
        padding: 0 20rpx;
        box-sizing: border-box;
        text-align: right;
        padding-top: 10rpx;
        position: absolute;
        left: 0;
        bottom: 0;
        .account-btn {
          display: inline-block !important;
          width: 100rpx !important;
          font-size: 24rpx !important;
          line-height: 50rpx !important;
          padding: 0 20rpx !important;
          font-weight: 400;
          color: #333333;
          border-radius: 30rpx !important;
          border: 1rpx solid #e5e5e5 !important;
        }
      }
      .account-content {
        padding-left: 20rpx;
        width: calc(100% - 80rpx);

        .account-company {
          font-size: 28rpx;
          font-weight: 500;
          color: #333333;
        }
        .account-companyId {
          font-size: 26rpx;
          font-weight: 400;
          padding-top: 6rpx;
          color: #999999;
        }
        .account-name {
          font-size: 28rpx;
          padding-top: 6rpx;
          color: #333333;
        }
        .account-count {
          font-size: 26rpx;
          font-weight: 400;
          color: #333333;
          padding-top: 6rpx;
          display: flex;
          flex-direction: row;
          align-items: center;
        }

        .account-count-img {
          width: 28rpx;
          height: 28rpx;
          margin-left: 4rpx;
          margin-bottom: -2px;
        }

        .account-box {
          display: flex;
          align-items: center;
        }
        .account-detail {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
      }
    }
  }
}

.shareAccountListBox {
  margin-bottom: 30rpx;
  position: relative;
}

.operationBtn {
  padding: 20rpx 0;
  font-size: 32rpx;
  margin-top: 20rpx;
  border-top: 1rpx solid #e6e6e6;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.operationBtn view {
  display: flex;
  align-items: center;
}

.operationBtn image {
  width: 21rpx;
  height: 36rpx;
  margin-left: 20rpx;
}

.operationBtn text {
  color: #333;
}

.companyName text {
  color: #333;
}

.companyName image {
  width: 50rpx;
  height: 18rpx;
  margin-right: 20rpx;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

.PrinterTotol {
  width: 100%;
  background-color: #f3f3f3;
  border-radius: 20rpx;
  .PrinterTotolBtn {
    margin-bottom: 20rpx;
    background-color: #fff;
  }
  .PrinterTotolCancel {
    background-color: #fff;
  }
  text {
    display: block;
    color: #1f2835;
    border-bottom: 1px solid #d9d9d9;
    padding: 38rpx 0;
    text-align: center;
    font-size: 28rpx;
    &:active {
      opacity: 0.7;
    }
    &:last-child {
      border-bottom: 0px;
    }
  }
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

.cooperation {
  margin-left: 5rpx;
  font-size: 20rpx;

  .teamwork {
    background-color: rgba(82, 196, 26, 0.1);
    padding: 5rpx;
    border-radius: 14rpx 0 14rpx 0;
    color: #52c41a;
  }

  .forbidden {
    background-color: rgba(245, 36, 45, 0.1);
    padding: 5rpx;
    border-radius: 14rpx 0 14rpx 0;
    color: #f5242d;
  }
}
</style>
