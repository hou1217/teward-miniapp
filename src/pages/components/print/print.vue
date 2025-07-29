<template>
  <view
    class="hasTotal"
    :class="[
      lists.length > 0 ? 'hasTotal' : '',
      print && printAll >= 1 ? 'container' : '',
      hideHasTol ? 'hideHasTol' : ''
    ]"
  >
    <view v-if="yayunAlertText">
      <yayun-alert></yayun-alert>
    </view>
    <!--    <view class="tips" v-else>淘宝与其他订单不能同时展示，请筛选淘宝店铺</view>-->
    <view class="noLoginBox" v-if="isLogin">
      <image src="https://fscdn.zto.com/fs41/M05/80/F9/CgRReWTr_jKAJHb6AAAQuqV2jTM034.png" class="loginBckIco"></image>
      <view class="loginText">请登录后查看订单详情</view>
      <button class="btn240" type="primary" @tap="handleUserAuth">登录</button>
    </view>
    <view class="listCount" v-if="total > 0">共{{ total }}单</view>
    <view class="info" v-for="(item, index) in lists" :key="index">
      <view v-if="!print && item.printCounts === 0" style="padding-top: 2rpx"></view>
      <view v-if="print || (!print && item.printCounts > 0)" :class="'send_box ' + (!print ? 'print_send_box' : '')">
        <view class="icon-box1" v-if="print" :data-ind="index" @tap.stop.prevent="onSelect(item, index)">
          <icon class="icon" type="circle" size="18" v-if="!checked[index]"></icon>
          <icon class="icon" type="success" size="18" color="#0f92f4" v-if="checked[index]"></icon>
        </view>

        <!-- 待打印 -->
        <view v-if="print" class="order_time">{{ item.platformOrderDate }}</view>
        <!-- 已打印 -->
        <view v-else class="order_time">打印：{{ item.printDate || '' }} ({{ item.printCounts }} 次)</view>

        <view class="send_name" v-if="item.senderNickName && item.plateFormID !== '淘宝订单'">
          <text>来自：</text>
          <image :src="item.sendHeadPic" class="nickNamePic"></image>
          <text>{{ item.senderNickName }}</text>
        </view>
        <view class="plateFormID" v-if="item.plateFormID !== '线下订单'">{{ item.plateFormID }}</view>
        <image
          v-if="item.confirmStatus === 0"
          src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/612e98d3da71438dade6d7746e26334c.png"
          class="wait-image"
        />
        <!-- <view class='send_name' wx:else>寄：{{item.sendMan}}</view> -->
      </view>
      <view
        class="express_billcode"
        v-if="item.billInfo"
        :data-value="item.billInfo.billCode"
        @tap.stop.prevent="copyValue(item.billInfo.billCode)"
      >
        <view class="express_billcode-left">
          <image :src="expressList[item.billInfo.expressNo || 'ZTO']" class="express-image"></image>
          <text :user-select="true">运单号：{{ item.billInfo.billCode }}</text>
          <text class="copy-img"></text>
        </view>
        <view class="express_billcode-right" v-if="print">已取号</view>
        <view class="express_billcode-right" v-if="!print && item.blProb === 1">问题件</view>
        <view
          class="express_billcode-right"
          v-if="!print && item.billInfo && item.billInfo.billStatus === 1 && item.orderStatus === 2"
          >待发货</view
        >
        <view
          class="express_billcode-right"
          v-if="!print && item.billInfo && item.billInfo.billStatus === 1 && item.orderStatus === 3"
          >待揽收</view
        >
        <view class="express_billcode-right" v-if="!print && item.billInfo && item.billInfo.billStatus === 2"
          >运输中</view
        >
        <view class="express_billcode-right" v-if="!print && item.billInfo && item.billInfo.billStatus === 3"
          >已签收</view
        >
      </view>
      <view class="content-box" :data-ind="index" @tap.stop.prevent="onDetail">
        <image
          class="rec_img"
          src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/710feeb0539e4838b73b08b519f2748e.png"
        ></image>
        <view style="padding-left: 20rpx;width: calc(100% - 60rpx);">
          <view class="rec_name">
            <text class="text">{{ !item.receiver.recMan ? '' : item.receiver.recMan }}</text>
            <text>{{
              !item.receiver.recMobile
                ? !item.receiver.recPhone
                  ? ''
                  : item.receiver.recPhone
                : item.receiver.recMobile
            }}</text>
          </view>
          <view class="rec_addr">
            <view
              >{{ item.receiver.recProvince }}-{{ item.receiver.recCity }}-{{ item.receiver.recCounty
              }}{{ item.receiver.recAddress }}</view
            >
          </view>
          <view class="increment-list-wrap">
            <view class="increment-list" v-if="item.billInfo && item.billInfo.billCode">
              <view class="increment-column" v-for="item2 in item.billIncrementInfos" :key="item2.incrementType">{{
                getIncrement(item2)
              }}</view>
            </view>
            <view class="increment-list" v-else>
              <view class="increment-column" v-for="item2 in item.orderIncrementInfos" :key="item2.incrementType">{{
                getIncrement(item2)
              }}</view>
            </view>
            <view v-if="item.downOrderType === 1" class="down-order-type-info"
              >中通优惠寄 | {{ item.pickupTimeTypeDesc }}({{ item.takeParcelTime }})
            </view>
            <view v-else-if="inDiscountBillActivity && item.downOrderType === 2" class="down-order-type-info-offline">
              网点线下
            </view>
            <view
              v-if="!(item.billInfo && item.billInfo.billCode) && item.downOrderType === 1 && item.confirmStatus !== 0"
              class="tips-other"
              >订单未提交给快递员，请点击下方“获取面单”或“直接打印”后，系统会自动提交给快递员</view
            >
            <view v-if="item.confirmStatus === 0" class="tips-other"
              >“邀请下单”的订单，您已关闭“自动确认”功能，需手动点击下方“确认下单”</view
            >
          </view>
          <view v-if="item.pickupCode" class="pickup-code">取件码: {{ item.pickupCode }}</view>
          <view v-if="item.assignEmpName" class="pickup-code">取件快递员：{{ item.assignEmpName }}</view>
          <view
            v-if="item.assignEmpName && item.assignEmpMobile"
            class="pickup-code pickup-code-blue"
            @tap.stop="contactSite(item.assignEmpMobile)"
            >{{ item.assignEmpMobile }}</view
          >
        </view>
        <!-- 已打印 -->
        <!-- 				<block v-if="!print">
					<view class="status-box">
						<view class="status" v-if="item.blProb === 1">问题件</view>
						<view class="status1" v-if="item.billStatus === 1 && item.orderStatus === 2">待发货</view>
						<view class="status2" v-if="item.billStatus === 1 && item.orderStatus === 3">待揽收</view>
						<view class="status2" v-if="item.billStatus === 2">运输中</view>
						<view class="status2" v-if="item.billStatus === 3">已签收</view>
					</view>
				</block> -->
      </view>

      <view class="orderItemBottom">
        <view v-if="print || (!print && !(item.platformId === 'miniapp' && item.platStatus === '0'))" class="rec_more">
          <image
            v-if="item.confirmStatus !== 0"
            class="rec_more_image"
            :data-ind="index"
            :data-submit="item.platStatus === '0' || item.platStatus === '1' || item.platStatus === '88'"
            @tap.stop.prevent="onMore"
            src="https://fscdn.zto.com/fs41/M01/12/BF/CgRRbWTsKayAFszYAAABbZqJufE412.png"
          ></image>
        </view>
        <view v-if="item.confirmStatus === 0" class="orderItemOperation">
          <button
            class="hobbyOperationBtn"
            @tap="cancelAndRecycleBillCode(item)"
            v-if="item.platformId !== 'Vdian' && item.platformId !== 'YouZan'"
          >
            取消订单
          </button>
          <button type="primary" class="orderOperationBtn" @tap="sureOrder(item)">
            确认下单
          </button>
        </view>

        <view v-else class="orderItemOperation">
          <button
            v-if="grayForHeadquarterIntercept && item.billCode && item.downOrderType === 1"
            :class="print ? 'hobbyOperationBtn' : 'shareButton'"
            @tap="createAfterSale(item)"
          >
            售后
          </button>
          <button
            class="hobbyOperationBtn"
            v-if="print && !item.billCode && item.downOrderType === 1 && item.pickupTimeType === 2"
            @tap="showNoBillCodeModifyTime(item, index)"
          >
            更改上门时间
          </button>
          <button
            class="hobbyOperationBtn"
            v-if="
              print &&
                !item.billCode &&
                canShowFaceBtn &&
                item.platStatus !== '0' &&
                item.platStatus != '1' &&
                item.agentStatus !== 1 &&
                item.agentStatus !== 3 &&
                item.agentStatus !== 10 &&
                item.platformId !== 'TaoBao'
            "
            @tap="showGetEface(item, index)"
          >
            获取面单
          </button>
          <button
            class="hobbyOperationBtn"
            v-show="item.downOrderType !== 1"
            v-else-if="
              print &&
                item.platStatus !== '0' &&
                item.platStatus != '1' &&
                item.agentStatus !== 1 &&
                item.agentStatus !== 3 &&
                item.downOrderType !== 1 &&
                item.agentStatus !== 10 &&
                item.platformId !== 'TaoBao'
            "
            @tap="submitCourierPrint(item)"
          >
            提交给快递员
          </button>
          <!-- 待打印 -->
          <view v-if="print && item.platStatus === '0'" class="rec_expressor">已提交给快递员</view>
          <view v-if="print && (item.agentStatus === 1 || item.agentStatus === 3)" class="rec_expressor"
            >已提交给供货商</view
          >
          <view v-if="print && item.agentStatus === 10" class="rec_expressor">{{
            '已被:' + item.proxyName + '撤回'
          }}</view>
          <button
            type="primary"
            v-if="
              print &&
                item.platStatus !== '0' &&
                item.agentStatus !== 1 &&
                item.agentStatus !== 3 &&
                item.agentStatus !== 10
            "
            class="orderOperationBtn"
            :data-ind="index"
            @tap="singlePrint(item, index)"
          >
            直接打印
          </button>
          <button v-if="!print && item.billCode" class="shareButton" open-type="share" :data-text="item">分享</button>
          <view class="look_express" v-if="!print" :data-ind="index" @tap.stop.prevent="onExpress">查看物流</view>
        </view>
      </view>
    </view>
    <view v-if="lists.length !== 0">
      <view class="loadOver" v-if="loadOver">数据已加载完全</view>
      <view class="loadOver" v-if="!loadOver">上拉加载更多...</view>
    </view>

    <view class="btn-bottom" v-if="print && printAll >= 1">
      <view class="all_box">
        <view class="all" @tap="onSelectAll">
          <view class="icon-box2">
            <icon
              class="icon_all"
              type="circle"
              size="18"
              v-if="lists.length == 0 || printAll != lists.length - status"
            ></icon>
            <icon class="icon_all" type="success" size="18" color="#0f92f4" v-else></icon>
          </view>
          <text>全选</text>
        </view>

        <view class="noAll">
          <text class="isAll" v-if="printAll !== 0">({{ printAll }})</text>
        </view>
      </view>

      <view class="hobby">
        <view @tap="openHobby" class="hobbyBox">
          <text>打印设置</text>
          <image
            class="image"
            src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/a1dc7fff75ec4b039035f35fa73d79d8.png"
          ></image>
        </view>
      </view>

      <view v-if="showSubmitCourier === '1'">
        <button class="btn240" type="default" v-if="!printAll" v-show="item.downOrderType !== 1">提交给快递员</button>
        <button
          class="btn240"
          type="primary"
          v-if="printAll"
          @tap="submitCourierPrint('')"
          v-show="item.downOrderType !== 1"
        >
          提交给快递员
        </button>
      </view>

      <view v-if="showSubmitCourier === '0'">
        <button class="btn240" type="default" v-if="!printAll">直接打印</button>
        <button class="btn240" type="primary" v-if="printAll" @tap="handlePrintOrder">直接打印</button>
      </view>

      <view v-if="showSubmitCourier === '3'">
        <button class="btn240" type="default" v-if="!printAll && !isShopVersionOrder" v-show="item.downOrderType !== 1">
          提交给供货商
        </button>
        <button
          class="btn240"
          type="primary"
          v-if="printAll && !isShopVersionOrder"
          v-show="item.downOrderType !== 1"
          @tap="handleSupplierPrintOrder"
        >
          提交给供货商
        </button>
      </view>
      <view v-if="canBatchPreBill && showSubmitCourier === '4'">
        <button class="btn240" type="default" v-if="!printAll">获取面单</button>
        <button class="btn240" type="primary" v-if="printAll" @tap="handleSubmitBillCode">获取面单</button>
      </view>
      <!-- <view class="btnBottomMask" hidden="{{hobbyMaskShow}}"></view> -->
    </view>
    <!-- 偏好设置弹窗 -->
    <van-popup
      :show="hobbyVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeHobby"
      @click-overlay="closeHobby"
    >
      <view class="PrinterTotol">
        <text class="PrinterTotolText" @tap="directPrint">直接打印</text>
        <text class="PrinterTotolText" @tap="submitToCourier" v-show="item.downOrderType !== 1">提交给快递员</text>
        <text
          class="PrinterTotolText"
          v-if="!isShopVersionOrder"
          @tap="submitSupplierHobbySet"
          v-show="item.downOrderType !== 1"
          >提交给供货商</text
        >
        <text v-if="canBatchPreBill" class="PrinterTotolText" @tap="submitBillCode">获取面单</text>
      </view>
      <view class="PrinterTotol"><text class="PrinterTotolText" @tap.stop.prevent="closeHobby">取消</text></view>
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
        <button class="authWxLogin" open-type="getUserInfo" @getuserinfo="getUserInfo" lang="zh_CN">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>

    <!-- 提交给供货商 -->
    <van-popup
      :show="supplierVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeSupplierPopup"
      @click-overlay="closeSupplierPopup"
    >
      <view class="printConfig">
        <view class="title">
          <text>供货商设置</text>
          <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeSupplierPopup" />
        </view>
        <view class="configlist" @tap="selectSupplier">
          <text>供货商</text>
          <view class="printValue">
            <text :class="supplierItem.userName || supplierItem.wxNickname ? 'courierColor' : ''">
              {{
                !supplierItem
                  ? '请选择供货商'
                  : (supplierItem.userName || supplierItem.wxNickname || '') + ' ' + supplierItem.companyName
              }}
            </text>
            <i-icon type="enter" :size="40" color="#999" style="display: flex" />
          </view>
        </view>
        <view class="submit-btn" data-str="courier" @tap="submitSupplierConfig">确定</view>
      </view>
    </van-popup>
  </view>
</template>

<script>
import iIcon from '@/components/icon/index'
import yayunAlert from '@/components/yayunAlert/yayunAlert'
import vanPopup from '@/components/popup/index'
import { safeStateMixin } from '@/utils/mixins/safeStateMixin'
const utils = require('@/utils/util')

import { wxGetUserInfo, login, sumbitProxyOrder } from '@/utils/service'
import { deleteOrderAndRecycleBillCodeApi, getUserElectrialInfoMini } from '@/api/print/print'
import { pageAddress } from '@/api/address'
import { getPropertiesFromApollo, getCustomerUserInfo } from '@/api/userInfo'

import { queryStoreOrderMiniListApi, storeOrderDeleteApi, getBillCodeAheadApi } from '@/api/shortVersion'
import printOrder from '@/service/print'
import { getDiscountBillActivityApi, getOrderOutPickUpStatusApi } from '@/api/billActivity/activityApi'
const helpUrl =
  'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247485002&idx=1&sn=2bd10ed6bdda6f28a490b09bfa374281&chksm=ebe5def6dc9257e0f626008c2df7050e6f1c98b0659b63daeb7d3e679d76d8cfecc83a8ed7d5&token=1185554619&lang=zh_CN#rd'
const app = getApp()
export default {
  components: {
    iIcon,
    vanPopup,
    yayunAlert
  },
  mixins: [safeStateMixin, printOrder],
  data() {
    return {
      inDiscountBillActivity: false,
      canBatchPreBill:
        (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.batchPreTakeBillGray) || false,
      isShopVersionOrder: false,
      empty: 'https://fscdn.zto.com/fs1/M03/F8/64/wKhBFV3TgvWAfBTQAAA_DHcZ_gU690.png',
      printImg: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/891c715a07b0473b9ae9e6ee9042ce94.png',
      time: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/0421130d20284639acdea6b254a3c06b.png',
      circle: '/static/pages/images/info_circle.png',
      isTime: false,
      isPrint: false,
      lists: [],

      //  未打印列表与已打印待发货列表
      status: 0,

      value: '',
      currentPage: 1,

      //当前页
      currentTotal: -1,

      //已展示信息数
      total: 0,

      // 列表的总数
      pageSize: 10,

      //每页显示信息数
      beforeDate: '',

      //查询起始时间
      afterDate: '',

      //查询结束时间
      shopName: [],

      //选择查询的店铺
      shopId: [],

      //选择查询的店铺ID
      shopList: [],
      platformId: '',
      shopIdList: [],
      orderIds: [],

      //选中的要打印订单id
      loadOver: false,

      //判断数据是否加载完全
      length: 0,

      // 已打印中待发货个数
      printAll: 0,

      checked: [],

      // 存储被选中的项true:选中，false:没选中
      isSelect: false,

      //  点击“选择”时，只有本次执行完才能进行下次点击操作
      cancel_show: true,

      current_id: -1,
      express_print: false,
      submit_express: false,
      loadOver: false,
      orderList: true,
      hobbyVisible: false,

      // 偏好设置弹窗开关
      courierVisible: false,

      // 快递员选择的弹窗开关
      authVisible: false,

      isDirectSubmitCourier: false,
      courierIndex: null,
      supplierVisible: false,

      // 供货商弹窗状态控制
      proxyStatus: '',
      downOrderType: '',
      // 关联信息
      orderFromOptions: [
        {
          value: 'TaoBao',
          label: '淘宝'
        },
        {
          value: 'Jd',
          label: '京东'
        },
        {
          value: 'Pdd',
          label: '拼多多'
        },
        {
          value: 'Vdian',
          label: '微店'
        },
        {
          value: 'YouZan',
          label: '有赞'
        },
        {
          value: 'JuanPi',
          label: '卷皮'
        },
        {
          value: 'BeiBei',
          label: '贝贝网'
        },
        {
          value: 'MoGuJie',
          label: '蘑菇街'
        },
        {
          value: 'MeiLiShuo',
          label: '美丽说'
        },
        {
          value: 'Zhe800',
          label: '折800'
        },
        {
          value: 'YouLiang',
          label: '有量'
        },
        {
          value: 'Yhd',
          label: '一号店'
        },
        {
          value: 'Gome',
          label: '国美在线'
        },
        {
          value: 'KuaiShou',
          label: '快手'
        },
        {
          value: 'DangDang',
          label: '当当网'
        },
        {
          value: 'LocalOffline',
          label: '线下'
        }
      ],

      id: '',
      efaceList: [],
      courierList: [],
      efaceShow: false,
      nowPrintShow: false,
      supplierVisible: false,
      privateList: [
        {
          label: '寄件人电话加密',
          value: 1,
          checked: false
        },
        {
          label: '收件人电话加密',
          value: 2,
          checked: false
        },
        {
          label: '寄件人姓名加密',
          value: 3,
          checked: false
        },
        {
          label: '收件人姓名加密',
          value: 4,
          checked: false
        }
      ],
      selectCourier: '',
      selectEface: '',
      incrementList: {
        1: '代收',
        3: '到付',
        6: '保价'
      },
      incrementList2: {
        0: '中通标快',
        1: '优鲜送',
        2: '星联',
        3: '当日达',
        4: '星联同城',
        5: '星联文件',
        7: '冷链尊享',
        8: '冷链优鲜送',
        9: 'VIP尊享',
        10: '中通好快',
        11: '中通飞快',
        12: '代收',
        13: '到付',
        14: '保价',
        15: '签单返还',
        26: '密钥签收'
      },
      getEface: false,
      isPlateForm: false,
      incrementVisible: false,
      incrementPlaceholder: '',
      money: '',
      type: '',
      daishouMoney: '',
      baojiaMoney: '',
      daofuMoney: '',
      state: {},
      selectIndex: '',
      canShowFaceBtn: true,
      efaceTipsVisible: false,
      noClick: true,
      expressList: {
        ZTO: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/7202f4d7445b4a7795f8cc57a681255c.png',
        YD: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/65f7e9e43b5e4a01ad67ea30c7bd5a93.png',
        YUNDA: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/65f7e9e43b5e4a01ad67ea30c7bd5a93.png',
        ST: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/9569770825504f45bae7548839155786.png',
        STO: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/9569770825504f45bae7548839155786.png',
        SF: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/5eae728ee0df4a1d88d2b863512ef7fd.png',
        ZJS: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/6fb66ec075814cc7b722a6b9af862840.png',
        BEST: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/faa186c98afd450691370b25e13693ec.png',
        HTKY: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/faa186c98afd450691370b25e13693ec.png',
        EMS: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/c2a24197533c43deb55911daedccd4d8.png',
        YT: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/ba3a81db1c2643e7b87a6c320d3125af.png',
        YTO: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/ba3a81db1c2643e7b87a6c320d3125af.png',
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
      localIp: '',
      choicePhoneList: [], //已选手机号
      popType: '', //弹框类型
      yayunAlertText: '',
      grayForHeadquarterIntercept:
        app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForHeadquarterIntercept
    }
  },
  props: {
    print: {
      type: Boolean,
      default: true //  true: 待打印；false: 已打印
    },
    hobbyMaskShow: {
      type: Boolean,
      default: false // 偏好设置遮罩层开关
    },
    showSubmitCourier: {
      type: String,
      default: '0'
    },
    list: {
      type: Array,
      default: () => []
    },
    repeat: {
      type: Boolean,
      default: false
    },
    isLogin: {
      type: Boolean,
      default: true
    },
    supplierItem: {
      type: Object,
      default: null
    },
    searchValue: {
      type: String,
      default: ''
    },
    hideHasTol: {
      type: Boolean,
      default: false
    }
  },
  async mounted() {
    const loginRes = await this.$handleUserLogin(false)
    console.log('loginRes===>', loginRes)
    if (loginRes) {
      this.getEfaceList()
    }
    this.state = app.globalData.store.getters
    this.showYayun()
  },
  methods: {
    cancelAndRecycleBillCode(item) {
      uni.showModal({
        title: '提示',
        content: '是否确认取消该订单?',
        success: async res => {
          if (res.confirm) {
            deleteOrderAndRecycleBillCodeApi({
              kdgjOrderIdList: [item.kdgjOrderId],
              platformId: 'LocalStore'
            }).then(res => {
              if (res.status) {
                uni.showToast({
                  title: '取消订单成功',
                  icon: 'none',
                  mask: true
                })
                this.$emit('refresh')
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
      })
    },
    sureOrder(item) {
      console.log('sureOrder====>', item)
      this.$emit('sureOrder', item)
    },
    getDiscountBillActivity() {
      getDiscountBillActivityApi({}).then(res => {
        console.log('getDiscountBillActivityApi ===>', res)
        if (res.status) {
          this.inDiscountBillActivity = !!res.result
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
          this.inDiscountBillActivity = false
        }
      })
    },
    showYayun(value) {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.printTips'
      }).then(res => {
        if (res.status) {
          this.yayunAlertText = res.result || ''
        } else {
          this.yayunAlertText = ''
        }
      })
    },
    showNoBillCodeModifyTime(item, index) {
      this.$emit('showNoBillCodeModifyTime', {
        data: [item]
      })
    },
    showGetEface(item, index) {
      this.$emit('openEface', {
        data: [item],
        isGetMail: true,
        isBatchPrint: false
      })
    },
    getIncrement(item) {
      const incrementType = Number(item.incrementType)
      if (item.incrementValue && incrementType !== 15) {
        return item.incrementName + '¥' + item.incrementValue
      } else {
        return item.incrementName
      }
    },

    /**
     * 查询协议列表
     */
    getEfaceList: async function() {
      const res = await getUserElectrialInfoMini({
        callChannel: 'miniApp'
      })
      uni.hideLoading()
      if (res.status) {
        // const shareFace =  shareFaceList.filter(item => { return item.sheetType === 1}).map(i => {
        // 	return {...i, type: 'puShare'}
        // })
        // const courierShare =  shareFaceList.filter(item => { return item.sheetType !== 1}).map(i => {
        // 	return {...i, type: 'xieShare'}
        // })
        const offlineSheetInfoList = res.result.offlineSheetInfoList.map(item => {
          return { ...item, type: 'pu' }
        })
        const customerProtocolInfos = res.result.customerProtocolInfos.map(item => {
          return { ...item, type: 'xie' }
        })
        const taoBaoSheetInfoResponse = res.result.taoBaoSheetInfoResponse.taoBaoSheetInfo4PrintVOS.map(item => {
          return { ...item, type: 'cainiao' }
        })
        const eface = [...offlineSheetInfoList, ...customerProtocolInfos, ...taoBaoSheetInfoResponse]
        if (eface.length > 0) {
          this.canShowFaceBtn = true
        } else {
          this.canShowFaceBtn = false
        }

        // this.efaceList = [...offlineSheetInfoList, ...customerProtocolInfos, ...taoBaoSheetInfoResponse];
        // this.courierList = [...res.result.customerProtocolInfos];
      }
    },

    // 订单来源
    formatOrder: function(e) {
      let orderFrom = ''

      if (!e) {
        return ''
      }

      this.orderFromOptions.forEach(item => {
        if (item.value === e) {
          orderFrom = item.label + '订单'
        }
      })
      return orderFrom
    },

    // 判断登录授权
    async handleUserAuth() {
      uni.navigateTo({
        url: '/pages/authorization/authorization'
      })
    },

    getUserInfo: function(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        // console.log('用户拒绝授权');
        return
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.$emit('refreshLogin')
        })
        this.closeAuthPopup()
      })
    },

    // 关闭供货商弹窗
    closeSupplierPopup: function() {
      this.setData({
        supplierVisible: false
      })
    },

    // 关闭授权弹窗
    closeAuthPopup: function() {
      this.setData({
        authVisible: false
      })
    },

    //MEIYU
    // 确认提交给供货商
    submitSupplierConfig: async function() {
      if (!this.supplierItem) {
        uni.showToast({
          title: '请选择供货商',
          icon: 'none',
          mask: true
        })
        return
      }

      this.closeSupplierPopup()
      let checkedOrder = []
      let successCount = 0
      let failCount = 0
      let agentOrderCount = 0
      let courierOrderCount = 0
      let that = this
      this.checked.map((item, index) => {
        if (item) {
          if (this.lists[index].agentStatus === 1 || this.lists[index].agentStatus === 3) {
            agentOrderCount++
          } else {
            checkedOrder.push(this.lists[index])
          }

          if (this.lists[index].platStatus === '0') {
            courierOrderCount++
          }
        }
      })
      // console.log(checkedOrder);

      if (courierOrderCount > 0) {
        //提交给快递员的订单不能提交给供货商
        uni.showModal({
          title: '提示',
          content: '选择的订单已提交给快递员，不可提交给供货商',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }

      if (this.printAll === agentOrderCount) {
        //提交给供货商的订单不能提交给供货商
        uni.showModal({
          title: '提示',
          content: '您的订单已提交给供货商，不可再次提交',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }

      const bb = checkedOrder.map(async (item, index) => {
        if (item) {
          await sumbitProxyOrder({
            submitOrderRequest: JSON.stringify({
              id: item.kdgjOrderId,
              relationId: this.supplierItem.id
            })
          }).then(res => {
            if (res.status) {
              // console.log(res);
              successCount += 1
            } else {
              failCount += 1
            }
          })
        }
      })
      await Promise.all(bb)
      this.closeSupplierPopup()
      this.dataInitialization()
      this.selectNoPrintOrderList() //提交成功落地页

      const url = `/my/submitResult/index?navigationTitle=提交给供货商&title=订单已提交到供货商&successNum=${successCount}&failNum=${failCount +
        agentOrderCount}`
      uni.navigateTo({
        url: agentOrderCount > 0 ? url + '&errorMessage=已提交给供货商的订单不可再次提交给供货商' : url
      })
    },

    // 提交给供货商
    handleSupplierPrintOrder: function() {
      const list = []
      this.checked.map((item, index) => {
        if (item) {
          // plate.push(this.lists[index].plateFormID)
          list.push(this.lists[index])
        }
      })
      console.log('list=====', list)
      const downOrderTypeList = list.filter(item => item.downOrderType === 1)
      if (downOrderTypeList && downOrderTypeList.length > 0) {
        uni.showToast({
          title: '"中通优惠寄"订单，暂不支持此功能。',
          icon: 'none',
          mask: true
        })
        return
      }
      this.setData({
        supplierVisible: true
      })
    },

    // 选择供货商
    selectSupplier: function() {
      uni.navigateTo({
        url: `/pagesPackage/agentModel/mySupplier/mySupplier`
      })
    },
    //发起售后
    createAfterSale(item) {
      uni.navigateTo({
        url: `${this.$urls.CREATE_AFTER_SALE}?billCode=${item.billCode}`
      })
    },
    // 提交给快递员打印
    submitCourierPrint(item) {
      // const plate = []
      const list = []
      console.log('submitCourierPrint===>', item)
      if (item) {
        if (item.downOrderType === 1) {
          uni.showToast({
            title: '"中通优惠寄"订单，暂不支持此功能。',
            icon: 'none',
            mask: true
          })
          return
        }
        this.$emit('openEface', {
          data: [item],
          isGetMail: false,
          isBatchPrint: false,
          isCourier: true
        })
      } else {
        this.checked.map((item, index) => {
          if (item) {
            // plate.push(this.lists[index].plateFormID)
            list.push(this.lists[index])
          }
        })
        console.log('list=====', list)
        const downOrderTypeList = list.filter(item => item.downOrderType === 1)
        if (downOrderTypeList && downOrderTypeList.length > 0) {
          uni.showToast({
            title: '"中通优惠寄"订单，暂不支持此功能。',
            icon: 'none',
            mask: true
          })
          return
        }
        this.$emit('openEface', {
          data: list,
          isGetMail: false,
          isBatchPrint: this.checked && this.checked.length > 1,
          isCourier: true
        })
      }
    },
    async singlePrint(item, index) {
      this.selectIndex = index
      // console.log(item)
      if (item.plateFormId === 'TaoBao') {
        const addressRes = await pageAddress({
          type: 1,
          keyword: '',
          pageSize: 10,
          current: 1
        })
        // console.log('addressRes', addressRes)
        if (!addressRes.status) {
          uni.showToast({
            title: addressRes.message,
            icon: 'none',
            mask: true
          })
          return
        }
        if (addressRes.list.length === 0) {
          uni.showModal({
            title: '提示',
            content: '当前账号没有发件人，请先去维护发件人',
            confirmText: '去维护',
            cancelText: '取消',
            cancelColor: '#333333',
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
                uni.navigateTo({
                  url: `/pagesActivity/sendAddressBook/sendAddressBook`
                })
              } else if (res.cancel) {
              }
            }
          })
          return false
        } else if (addressRes.list.length > 1) {
          if (!addressRes.list[0].isdefault) {
            uni.showModal({
              title: '提示',
              content: '当前账号没有默认发件人',
              confirmText: '去设置',
              cancelText: '取消',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                if (res.confirm) {
                  uni.navigateTo({
                    url: `/pagesActivity/sendAddressBook/sendAddressBook`
                  })
                } else if (res.cancel) {
                }
              }
            })
            return false
          }
        }
      }
      this.$emit('openEface', {
        data: [item],
        isGetMail: false,
        isBatchPrint: false
      })
    },
    handleSubmitBillCode: async function(e) {
      this.getEface = false
      let plate = []
      let express = []
      const ids = []
      const printData = []
      let agentOrder = [] // 直接打印
      let courierOrder = []
      let plateFormId = ''
      let platformIdList = []
      let billCodeList = []
      // const incrementList = []
      if (this.printAll > this.batchPrintNum) {
        uni.showModal({
          title: '提示',
          content: `一次最多可批量获取${this.batchPrintNum}单`,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }

      // 到付订单数组
      this.checked.map((item, index) => {
        if (item) {
          plateFormId = this.lists[index].plateFormId
          platformIdList.push(this.lists[index].plateFormId)
          ids.push(this.lists[index].id)
          express.push(this.lists[index].expressNo)
          plate.push(this.lists[index].plateFormID)
          printData.push(this.lists[index])
          if (this.lists[index].agentStatus === 1 || this.lists[index].agentStatus === 3) {
            agentOrder.push(this.lists[index])
          }
          if (this.lists[index].platStatus === '0') {
            courierOrder.push(this.lists[index])
          }
          if (this.lists[index].billCode) {
            billCodeList.push(this.lists[index])
          }
        }
      })
      if (billCodeList.length === printData.length) {
        uni.showModal({
          title: '提示',
          content: '您的订单都已取号，请重新选择订单',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }
      if (courierOrder.length > 0) {
        uni.showModal({
          title: '提示',
          content: '您的订单已提交给快递员，请联系快递员打印',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }
      if (agentOrder.length > 0) {
        uni.showModal({
          title: '提示',
          content: '您的订单已提交给供货商，请联系供货商打印',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }
      this.$emit('openEface', {
        data: printData,
        isGetMail: true,
        isBatchPrint: this.checked && this.checked.length > 1
      })
    },
    // item直接打印
    handlePrintOrder: async function(e) {
      this.getEface = false
      let plate = []
      let express = []
      const ids = []
      const printData = []
      let agentOrder = [] // 直接打印
      let courierOrder = []
      let plateFormId = ''
      let platformIdList = []
      // const incrementList = []
      if (this.printAll > this.batchPrintNum) {
        uni.showModal({
          title: '提示',
          content: `一次最多可批量打印${this.batchPrintNum}单`,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }

      // 到付订单数组
      this.checked.map((item, index) => {
        if (item) {
          plateFormId = this.lists[index].plateFormId
          platformIdList.push(this.lists[index].plateFormId)
          // if (this.lists[index].orderIncrementInfos && this.lists[index].orderIncrementInfos.length > 0) {
          //   incrementList.push(this.lists[index].orderIncrementInfos)
          // }
          ids.push(this.lists[index].id)
          express.push(this.lists[index].expressNo)
          plate.push(this.lists[index].plateFormID)
          printData.push(this.lists[index])
          if (this.lists[index].agentStatus === 1 || this.lists[index].agentStatus === 3) {
            agentOrder.push(this.lists[index])
          }
          if (this.lists[index].platStatus === '0') {
            courierOrder.push(this.lists[index])
          }
        }
      })
      if (courierOrder.length > 0) {
        uni.showModal({
          title: '提示',
          content: '您的订单已提交给快递员，请联系快递员打印',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }
      if (agentOrder.length > 0) {
        uni.showModal({
          title: '提示',
          content: '您的订单已提交给供货商，请联系供货商打印',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }
      this.$emit('openEface', {
        data: printData,
        isGetMail: false,
        isBatchPrint: this.checked && this.checked.length > 1
      })
    },

    // 打开偏好设置弹窗（打印设置事件）
    openHobby: function() {
      const list = []
      this.checked.map((item, index) => {
        if (item) {
          list.push(this.lists[index])
        }
      })
      this.isShopVersionOrder = list.map(i => i.platformId).includes('LocalStore')
      console.log('this.isShopVersionOrder', this.isShopVersionOrder)
      this.setData({
        hobbyVisible: true,
        hobbyMaskShow: true
      })
    },

    /**
     * 关闭偏好设置弹框
     */
    closeHobby: function() {
      this.setData({
        hobbyVisible: false
      })
    },

    // 直接打印
    directPrint: function() {
      var that = this
      that.setData({
        showSubmitCourier: '0'
      })
      that.closeHobby()
    },
    submitBillCode() {
      var that = this
      that.setData({
        showSubmitCourier: '4'
      })
      that.closeHobby()
    },
    // 偏好设置提交给供货商
    submitSupplierHobbySet: function() {
      var that = this
      that.setData({
        showSubmitCourier: '3'
      })
      that.closeHobby()
    },

    // 提交给快递员
    submitToCourier: function() {
      var that = this

      try {
        that.setData({
          showSubmitCourier: '1'
        })
        that.closeHobby()
      } catch (e) {
        // console.warn('获取快递员列表', e);
      }
    },

    // 更多
    onMore: function(e) {
      const val = e.currentTarget.dataset
      const list = this.lists[val.ind]
      this.selectIndex = val.ind
      this.$emit('more', {
        detail: {
          ind: val.ind,
          submit: val.submit,
          eface: list.billCode ? true : false,
          repeat: this.repeat,
          list: list,
          canShowFaceBtn: this.canShowFaceBtn
        }
      })
    },

    //获取打印发货订单列表
    selectNoPrintOrderList: async function() {
      if (!app.globalData.store.getters.mobile) {
        return
      } // 判断数据是否加载完全

      if (this.currentTotal >= this.total) {
        return
      }
      const that = this
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      const param = {
        shopIds: this.shopId,
        platformId: this.platformId,
        miniKeyWord: this.value,
        startDate: this.beforeDate,
        endDate: this.afterDate,
        pageNum: this.currentPage,
        pageSize: 10,
        orderStatus: null,
        printStatus: this.print ? 1 : 3,
        // 待打印 1；已打印 3
        agentType: this.proxyStatus,
        downOrderType: this.downOrderType
      }
      console.log('查询参数param：', param)
      // console.log(this.print);
      // console.log(this.printAll);
      try {
        const res = await queryStoreOrderMiniListApi(param)

        if (res.status) {
          let array = res.result.list
          const shopIds = this.shopIdList
          let len = this.length
          array.forEach((item, i) => {
            array[i].plateFormId = array[i].platformId
            array[i].plateFormID = that.formatOrder(array[i].platformId)
            const j = shopIds.indexOf(item.shopId)
            item.isTouchMove = false

            if (j >= 0) {
              item.shopName = this.shopList[j]
            }

            if (item.billStatus === 1 && item.orderStatus !== 3) {
              len = ++len
            } else {
              len = len
            }
          })
          that.setData({
            length: len,
            currentTotal: this.currentTotal === -1 ? 0 : this.currentTotal
          })
          that.setData({
            total: res.result.total,
            lists: this.currentPage === 1 ? array : this.lists.concat(array),
            currentTotal: this.currentTotal + array.length,
            loadOver: this.currentTotal + array.length >= res.result.total ? true : false
          })
          this.$emit('empty', {
            detail: res.result.total === 0 ? false : true
          })
          uni.hideLoading()
          uni.stopPullDownRefresh()
          return
        }

        uni.hideLoading()
        uni.stopPullDownRefresh()
        uni.showModal({
          title: '提示',
          content: res.message,
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE',
          success: r => {
            if (res.message === '存在无发件人订单，请先设置默认寄件人！') {
              if (r.confirm) {
                uni.navigateTo({
                  url: '/pagesActivity/sendAddressBook/sendAddressBook'
                })
              }
            }
          }
        })
      } catch (e) {
        uni.hideLoading()
        uni.stopPullDownRefresh()
        // console.warn('获取待发货订单列表失败：', e);
      }
    },

    // 时间范围查询
    timeRangeEvent: function(e) {
      const value = e.detail
      // console.log(value);
      this.setData({
        beforeDate: value.beforeDate,
        afterDate: value.afterDate,
        shopId: value.shopId,
        shopName: value.shopName,
        platformId: value.platformId,
        proxyStatus: value.proxyStatus,
        downOrderType: value.cooperationStatus
      })

      if (!value.search) {
        this.dataInitialization()
        this.selectNoPrintOrderList()
      }
    },

    // 取消订单
    deleteEvent: async function(ids) {
      const that = this

      try {
        let res = await storeOrderDeleteApi({
          kdgjOrderIdList: ids
        })

        if (res.status) {
          uni.showToast({
            title: '删除成功!',
            icon: 'none',
            mask: true
          })
          that.dataInitialization()
          setTimeout(() => {
            that.selectNoPrintOrderList()
          }, 1100)
          return
        }

        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
      } catch (e) {
        console.warn('删除失败：', e)
      }
    },

    //页面相关事件处理函数--监听用户下拉动作
    onPullDownRefreshEvent: function() {
      this.dataInitialization()
      this.selectNoPrintOrderList()
    },

    // 页面上拉触底事件的处理函数
    onReachBottomEvent: function() {
      this.setData({
        currentPage: this.currentPage + 1
      })
      this.selectNoPrintOrderList()
    },

    // 查看详情
    onDetail: function(e) {
      this.$emit('detail', {
        detail: {
          list: this.lists[e.currentTarget.dataset.ind]
        }
      })
    },

    // 选择一项
    onSelect: function(item, index) {
      // const index = parseInt(e.currentTarget.dataset.ind);
      const _data = this
      const count = _data.checked[index] ? _data.printAll - 1 : _data.printAll + 1
      this.checked[index] = _data.checked[index] ? false : true

      this.setData({
        printAll: count
      })

      let choiceIndex = []
      if (this.checked && this.checked.length > 0) {
        this.checked.map((item, index) => {
          if (item) {
            choiceIndex.push(index)
          }
        })
      }
      let choicePhoneList = []
      for (let i = 0; i < this.lists.length; i++) {
        for (let j = 0; j < choiceIndex.length; j++) {
          if (i === choiceIndex[j]) {
            choicePhoneList.push(this.lists[i].receiver?.recMobile)
          }
        }
      }
      uni.setStorageSync('choicePhoneList', choicePhoneList)
      console.log(uni.getStorageSync('choicePhoneList'))
    },

    // 全选
    onSelectAll: function() {
      if (this.isSelect) {
        return
      }

      this.setData({
        isSelect: true
      })
      const _data = this
      const array = _data.lists
      let bool = 0

      _data.checked.some((item, i) => {
        if (item) {
          bool++
        }
      })

      let idList = []
      let checkedList = []
      let isCheck = bool === array.length ? false : true
      array.map((item, i) => {
        if (!_data.checked[i]) {
          idList[i] = item.id
        } else {
          idList[i] = ''
        }

        checkedList[i] = isCheck
      })
      this.setData({
        isSelect: false,
        ['id']: idList,
        ['checked']: checkedList,
        printAll: bool === array.length ? 0 : array.length
      })
    },

    // 查看物流
    onExpress: function(e) {
      const index = parseInt(e.currentTarget.dataset.ind)
      const list = this.lists[index]
      const info = {
        tid: list.tid,
        shopId: list.shopId,
        billCode: list.billCode,
        expressNo: list.expressNo,
        expressName: list.expressName
      }
      this.$emit('express', {
        detail: {
          info: list
        }
      })
    },

    //数据初始化
    dataInitialization: function() {
      this.setData({
        length: 0,
        lists: [],
        currentPage: 1,
        total: 0,
        currentTotal: -1,
        checked: [],
        printAll: 0
      })
    },

    // 阻止滑动
    catchtouchmove() {
      return
    },

    copyValue(value) {
      utils.copyValue(value)
      // console.log('占位：函数 copyValue 未声明');
    },

    touchmove() {
      // console.log('占位：函数 touchmove 未声明');
    },
    blurTooltip() {
      this.efaceList.forEach(element => {
        this.$set(element, 'isShangRight', false)
      })
    },
    // 联系网点
    contactSite(tel) {
      if (tel) {
        uni.makePhoneCall({
          phoneNumber: tel
        })
      }
    }
  },
  /* 就是👇这句 记得加上 ❗️❗️ */
  options: { styleIsolation: 'shared' },
  watch: {
    showSubmitCourier: {
      handler: function(newValue, oldValue) {
        this.setData({
          showSubmitCourier: newValue
        })
      },

      immediate: true
    },

    list: {
      handler: function(newValue, oldValue) {
        this.setData({
          list: newValue
        })
      },

      immediate: true,
      deep: true
    },

    repeat: {
      handler: function(newValue, oldValue) {
        this.setData({
          repeat: newValue
        })
      },

      immediate: true
    },

    isLogin: {
      handler: function(newValue, oldValue) {
        this.setData({
          isLogin: newValue
        })
      },

      immediate: true
    },

    supplierItem: {
      handler: function(newValue, oldValue) {
        this.setData({
          supplierItem: newValue
        })
      },

      immediate: true,
      deep: true
    },

    searchValue: {
      handler: function(newValue, oldValue) {
        this.setData({
          value: newValue
        })
      },

      immediate: true
    }
  }
}
</script>
<style scoped lang="scss">
.pickup-code {
  color: #333;
  font-size: 13px;
  wxcs_style_font-size: 26rpx;
  padding-top: 4rpx;
  &.pickup-code-blue {
    color: #006aff !important;
  }
}
.increment-list-wrap {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  .down-order-type-info {
    padding: 0 8rpx;
    border-radius: 8rpx;
    border: 2rpx solid #7433ff;
    font-size: 20rpx;
    font-weight: 500;
    color: #7433ff;
  }
  .down-order-type-info-offline {
    padding: 0 8rpx;
    border-radius: 8rpx;
    border: 2rpx solid #006aff;
    font-size: 20rpx;
    font-weight: 500;
    color: #006aff;
  }
}
.account-count-wen {
  ::v-deep .zb-tooltip {
    .zb_tooltip__popper {
      width: auto !important;
      font-size: 12px !important;
      width: 170px !important;
      white-space: normal !important;
    }
  }
}
.account-count-img {
  width: 28rpx;
  height: 28rpx;
  margin-left: 8rpx;
  margin-bottom: -2px;
}
.tips {
  background-color: rgba(250, 173, 20, 0.1);
  padding: 14rpx 20rpx;
  color: #faad14;
  font-size: 24rpx;
}
.scroll-class {
  height: 700rpx;
}
.tips-other {
  font-size: 22rpx !important;
  font-weight: 400 !important;
  color: #f5242d !important;
  line-height: 37rpx !important;
  margin-top: 10rpx !important;
  background: #fdeaeb !important;
  border: 1rpx solid;
  border-image: linear-gradient(180deg, #ffffff 0%, #ffffff 100%) 1;
  padding: 12rpx 20rpx;
  border-radius: 16rpx;
}
@media only screen and (min-width: 700px) {
  .scroll-class {
    height: 400px;
  }
}
@media only screen and (min-width: 700px) {
  .scroll-class {
    height: 550px;
  }
}
.trangle {
  width: 0px;
  height: 0px;
  border-bottom: 24rpx solid #f7fbff;
  border-left: 22rpx solid transparent;
  border-right: 22rpx solid transparent;
  position: absolute;
  bottom: 0;
  left: 56rpx;
}
.eface-tips {
  .title {
    padding: 37rpx;
    text-align: center;
    position: relative;
    font-size: 32rpx;
    font-weight: 500;
    color: #333333;
    .close {
      position: absolute;
      top: 37rpx;
      left: 37rpx;
    }
  }
  .eface-content {
    padding: 30rpx;
    height: 800rpx;
    overflow-y: auto;
    .eface-scroll {
      height: 800rpx;
    }
    .eface-content-text {
      font-size: 28rpx;
      font-weight: 400;
      color: #333333;
      padding-bottom: 20rpx;
    }
  }
}
.increment-money-pop {
  background: #ffffff;
  border-radius: 16rpx;
  width: 640rpx;
  position: relative;
  .close-btn {
    position: absolute;
    right: 20rpx;
    top: 37rpx;
    width: 34rpx;
    height: 34rpx;
  }
  .increment-money-header {
    padding-top: 30rpx;
    font-size: 34rpx;
    text-align: center;
    font-weight: 500;
    color: #333333;
  }
  .increment-money-input-volumn {
    padding: 60rpx 48rpx;
    border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
    .increment-tips {
      font-size: 26rpx;
      font-weight: 400;
      color: #b3b3b3;
      padding-top: 10rpx;
    }
    .increment-money-box {
      position: relative;
      .increment-money-input {
        font-size: 34rpx;
        font-weight: bold;
        height: 80rpx;
        border-radius: 0;
        border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
        text-align: left;
      }
      .increment-money-unit {
        position: absolute;
        top: 20rpx;
        right: 0;
        font-size: 34rpx;
        font-weight: 400;
        color: #333333;
      }
    }
  }

  .bottom-btn {
    display: flex;
    width: 100%;
    .cancel-btn {
      width: calc(50% - 2rpx);
      font-size: 34rpx;
      font-weight: 500;
      color: #999999;
      text-align: center;
      padding: 30rpx 0;
      border-right: 1rpx solid rgba(0, 0, 0, 0.1);
    }
    .confirm-btn {
      width: 50%;
      font-size: 34rpx;
      font-weight: 500;
      color: #0659ee;
      text-align: center;
      padding: 30rpx 0;
    }
  }
}
.increment-info {
  margin-bottom: 20rpx;
  .label {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    background-color: #ffffff;
    padding: 30rpx;
  }
  .increment-list {
    background: #f7fbff;
    .increment-column {
      padding: 30rpx;
      border-bottom: 1rpx solid #e6e6e6;
      .increment-column-info {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .increment-column-left {
          font-size: 28rpx;
          font-weight: 400;
          color: #333333;
        }
        .increment-column-right {
          font-size: 28rpx;
          font-weight: 400;
          .placeholder {
            color: #b3b3b3;
          }
        }
      }
      .increment-column-tips {
        font-size: 24rpx;
        font-weight: 400;
        color: #f5242d;
      }
    }
  }
}
::v-deep .placeholder32 {
  font-size: 28rpx !important;
  font-weight: normal !important;
  color: #999999 !important;
}
.courierConfig {
  background: #f3f3f3;
  position: relative;
  .bottom-print-btn-box {
    padding: 24rpx 30rpx 50rpx;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    .print-pre-button {
      height: 80rpx;
      width: 330rpx;
      font-size: 34rpx;
      border-radius: 8rpx;
      color: #0659ee;
      border: 2rpx solid #0659ee;
    }
    .print-button {
      height: 80rpx;
      width: 330rpx;
      border-radius: 8rpx;
      font-size: 34rpx;
    }
  }
  .print-box {
    padding-bottom: 20rpx;

    .private-info {
      .private-info-column {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background-color: #f7fbff;
        padding: 20rpx 10rpx 20rpx 30rpx;
        border-bottom: 1rpx solid #e6e6e6;
        .private-info-column-left {
          font-size: 28rpx;
          font-weight: 400;
          color: #333333;
        }
      }
      .private-info-title {
        padding: 30rpx 30rpx 30rpx 30rpx;
        background-color: #ffffff;
        font-size: 28rpx;
        font-weight: 500;
        color: #333333;
        position: relative;
      }
    }
    .print-column {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20rpx 30rpx;
      background-color: #ffffff;
      border-bottom: 1rpx solid #e6e6e6;
      min-height: 60rpx;
      .print-column-left {
        display: flex;
        align-items: center;
        .print-image {
          width: 70rpx;
          height: 70rpx;
          padding-right: 20rpx;
        }
        .print-name {
          font-size: 28rpx;
          font-weight: 400;
          color: #333333;
        }
      }
      .print-column-right {
        display: flex;
        align-items: center;
        font-size: 28rpx;
        font-weight: 500;
        color: #333333;
      }
    }
  }
  .bottom-btn-box {
    padding: 24rpx 30rpx 50rpx 30rpx;
    background-color: #ffffff;
    .next-button {
      height: 80rpx;
      line-height: 75rpx;
    }
    .bottom-button {
      border-radius: 8rpx;
      height: 80rpx;
      font-size: 34rpx;
    }
  }
  .courier-box {
    padding-bottom: 20rpx;
    .courier-list {
      .increment-info {
        .increment-info-column {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: #f7fbff;
          padding: 20rpx 30rpx;
          border-bottom: 1rpx solid #e6e6e6;
          height: 70rpx;
          .increment-info-column-left {
            font-size: 28rpx;
            font-weight: 400;
            color: #333333;
          }
        }
        .increment-info-title {
          padding: 10rpx 30rpx 30rpx 30rpx;
          background-color: #ffffff;
          font-size: 28rpx;
          font-weight: 500;
          color: #333333;
          position: relative;
        }
      }
      .courier-column {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20rpx 30rpx;
        background-color: #ffffff;
        .courier-column-left {
          display: flex;
          align-items: center;
          .courier-iamge {
            width: 64rpx;
            height: 64rpx;
          }
          .courier-info {
            padding-left: 20rpx;
            .courier-name {
              display: flex;
              align-items: center;
              font-size: 28rpx;
              font-weight: 500;
              color: #333333;
              .share-image {
                width: 30rpx;
                height: 30rpx;
              }
            }
            .courier-id {
              font-size: 26rpx;
              padding-top: 8rpx;
              font-weight: 400;
              color: #999999;
            }
            .eface-money {
              font-size: 26rpx;
              font-weight: 400;
              color: #999999;
            }
          }
        }
      }
    }
  }
  .courier-text {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    padding: 0 30rpx 10rpx 30rpx;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    .help-image {
      width: 28rpx;
      height: 28rpx;
      padding-left: 10rpx;
    }
  }
  .title {
    font-size: 32rpx;
    color: #333;
    padding: 37rpx 30rpx;
    text-align: center;
    position: relative;
    background-color: #ffffff;
    .close {
      position: absolute;
      top: 30rpx;
      left: 30rpx;
    }
  }
}
.hasTotal {
  padding-top: 190rpx !important;

  &.hideHasTol {
    padding-top: 0rpx !important;
  }
}
.container {
  padding: 0rpx 0 100rpx 0;
}

.listCount {
  font-size: 28rpx;
  color: #333;
  padding: 20rpx 30rpx;
}

.info {
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  margin: 10rpx 20rpx;
  border-radius: 16rpx;
}

.send_box,
.print_send_box {
  position: relative;
  width: 100%;
  height: 80rpx;
  line-height: 78rpx;
  padding: 0 30rpx 0 90rpx;
  box-sizing: border-box;
  border-bottom: 1rpx solid #e6e6e6;
}
.wait-image {
  position: absolute;
  top: 0;
  right: 0;
  width: 92rpx;
  height: 40rpx;
}

.print_send_box {
  padding-left: 30rpx;
}

.icon-box1 {
  position: absolute;
  left: 0rpx;
  top: 0;
  width: 90rpx;
  height: 78rpx;
}

.icon {
  position: absolute;
  left: 30rpx;
  top: 20%;
}

.order_time {
  display: inline-block;
  color: #666;
  font-size: 26rpx;
  vertical-align: top;
}
.plateFormID {
  float: right;
  color: #222;
  font-size: 28rpx;
  text-align: right;
}
.send_name {
  float: right;
  color: #222;
  font-size: 28rpx;
  text-align: right;
  max-width: 240rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: flex;
  align-items: center;
}

.send_name .nickNamePic {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
}

.nickNamePic {
  margin-right: 10rpx;
}

.rec_img {
  width: 40rpx;
  height: 40rpx;
}

.shareButton {
  width: 154rpx;
  height: 50rpx;
  background: #fff;
  border: 1rpx solid #999;
  border-radius: 12rpx;
  color: #999;
  font-size: 24rpx;
  line-height: 54rpx;
  display: inline-block;
  margin-right: 10rpx;
  line-height: 50rpx;
}

.shareButton::after {
  border: none;
}

.express_billcode {
  padding: 20rpx;
  color: #333;
  font-size: 26rpx;
  background-color: #ebf4ff;
  border-radius: 8rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 20rpx 30rpx 0 30rpx;
  .express_billcode-left {
    display: flex;
    align-items: center;
    .express-image {
      width: 32rpx;
      height: 32rpx;
      margin-right: 10rpx;
    }
  }
  .express_billcode-right {
    font-size: 26rpx;
    font-weight: 500;
    color: #333333;
  }
}

.rec_name {
  line-height: 44rpx;
  display: flex;
  align-items: center;
  color: #333;
  font-size: 28rpx;
  font-weight: 600;
}

.text {
  margin-right: 20rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 310rpx;
  display: inline-block;
}

.rec_addr {
  color: #666;
  font-size: 26rpx;
  line-height: 44rpx;
  word-break: break-all;
}

.rec_more {
  color: #666;
  font-size: 24rpx;
  width: 100rpx;
  display: inline-block;
  padding-left: 30rpx;
}

.rec_more .rec_more_image {
  width: 44rpx;
  height: 44rpx;
}

.orderItemBottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1rpx solid #e6e6e6;
  height: 100rpx;
}

.orderItemOperation {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-right: 30rpx;
  .hobbyOperationBtn {
    height: 60rpx;
    border-radius: 30rpx;
    background-color: #ffffff;
    border: 1rpx solid #e5e5e5;
    font-size: 24rpx;
    display: inline-block;
    padding-left: 20rpx;
    padding-right: 20rpx;
    margin-right: 20rpx;
    &::after {
      border: none;
    }
  }
}

.orderOperationBtn {
  height: 60rpx;
  border-radius: 30rpx;
  font-size: 24rpx;
  display: inline-block;
}

.orderOperationBtn::after {
  border: none;
}

.rec_expressor {
  float: right;
  color: #666;
  font-size: 24rpx;
  padding: 20rpx 30rpx 20rpx 0;
}

.tab {
  position: relative;
  width: 100%;
  height: 88rpx;
  background-color: #fff;
}

.tab-title {
  display: inline-block;
  width: 50%;
  line-height: 88rpx;
  color: #999;
  font-size: 30rpx;
  text-align: center;
  box-sizing: border-box;
}

.tab-title-curr {
  color: #0659ee;
  border-bottom: 4rpx solid #0659ee;
  font-size: 30rpx;
  text-align: center;
  box-sizing: border-box;
}

.loadOver {
  width: 100%;
  height: 70rpx;
  line-height: 70rpx;
  text-align: center;
  color: #999;
  font-size: 24rpx;
  background-color: #f2f4f7;
}

.info-box,
._info-box {
  width: 100%;
  margin-top: 20rpx;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  overflow: hidden;
}

.content-box {
  position: relative;
  width: 100%;
  padding: 20rpx 30rpx;
  line-height: 22px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  .increment-list {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    .increment-column {
      background-color: #fefaf3;
      border-radius: 8rpx;
      padding: 6rpx 8rpx;
      font-size: 24rpx;
      font-weight: 400;
      color: #ff9700;
      margin: 10rpx 20rpx 10rpx 0;
    }
  }
}

.look_express {
  width: 154rpx;
  line-height: 46rpx;
  font-size: 24rpx;
  text-align: center;
  color: #999;
  border: 1rpx solid #999;
  border-radius: 12rpx;
}

.delete,
._delete {
  width: 200rpx;
  line-height: 210rpx;
  text-align: center;
  font-size: 32rpx;
  color: #fff;
  background-color: #f95252;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  -webkit-transform: translateX(200rpx);
  transform: translateX(200rpx);
  -webkit-transition: all 0.4s;
  transition: all 0.4s;
}

.touch-move-active .info,
.touch-move-active .delete,
.touch-move-active ._delete {
  -webkit-transform: translateX(0);
  transform: translateX(0);
}

.status-box {
  position: absolute;
  top: 8rpx;
  right: 30rpx;
}

.status,
.status1,
.status2 {
  display: inline-block;
  height: 50rpx;
  line-height: 50rpx;
  font-size: 28rpx;
  text-align: center;
}

.status {
  color: #fd5454;
}

.status1 {
  color: #5fb8fa;
}

.status2 {
  color: #bebebe;
}

.replay {
  border-radius: 50rpx;
  position: absolute;
  bottom: 20rpx;
  right: 30rpx;
  width: 140rpx;
  height: 50rpx;
  line-height: 50rpx;
  text-align: center;
  border: 1px solid #e6e6e6;
  color: #333;
  font-size: 28rpx;
}

._delete {
  height: 260rpx;
  line-height: 260rpx;
}

.info1,
.info2 {
  display: inline-block;
  font-size: 26rpx;
  box-sizing: border-box;
  vertical-align: middle;
}

.info1 {
  width: 100%;
  padding-left: 48rpx;
}

.info2 {
  width: calc(100% - 120rpx);
  padding-left: 52rpx;
}

.name {
  line-height: 46rpx;
  color: #333;
  font-size: 30rpx;
}

.tid {
  font-size: 28rpx;
}

.addr {
  line-height: 45rpx;
  color: #777;
}

.time {
  line-height: 45rpx;
  color: #777;
}

.icon,
.icon_all {
  position: absolute;
  left: 30rpx;
  top: 26%;
}

.icon_all {
  top: 21%;
}

.img-box1 {
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -65rpx;
  width: 100rpx;
  height: 130rpx;
}

.icon-box2 {
  position: absolute;
  top: 0;
  left: 0;
  right: 30rpx;
  width: 150rpx;
  height: 100rpx;
  line-height: 98rpx;
}

.img-box2 {
  position: absolute;
  right: 0;
  top: 0;
  width: 100rpx;
  height: 90rpx;
}

.btn120 {
  position: absolute;
  right: 30rpx;
  bottom: 30rpx;
  width: 120rpx;
  height: 44rpx;
  line-height: 44rpx;
  text-align: center;
  font-size: 24rpx;
  padding: 0;
}

.btn-bottom {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 20;
  height: 100rpx;
  background-color: #fff;
  border-top: 1rpx solid #d9d9d9;
  box-sizing: border-box;
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.hobby {
  font-size: 28rpx;
  margin: 0 24rpx;
  color: #333333;
  padding: 10rpx 5rpx;
  position: relative;
  z-index: 20;
}

.hobbyGuide {
  width: 100%;
  height: 100%;
  background: #fff;
  position: absolute;
  bottom: 0;
  z-index: 999;
  text-align: center;
  border-radius: 6rpx;
  line-height: 60rpx;
}

.hobbyBox {
  display: flex;
  align-items: center;
}

.image {
  width: 66rpx;
  height: 66rpx;
}

.hobbyGuideCon {
  width: 450rpx;
  height: 250rpx;
  background: #fff;
  position: absolute;
  padding: 40rpx 50rpx 10rpx;
  bottom: 100rpx;
  left: -200rpx;
  z-index: 999;
  border-radius: 6rpx;
  line-height: 60rpx;
}

// .hobbyGuideCon image {
//   width: 238rpx;
//   height: 142rpx;
//   position: absolute;
//   top: -110rpx;
//   left: 20rpx;
//   z-index: 9;
// }

.hobbyGuideCon .arrow {
  width: 200rpx;
  height: 100rpx;
  background: #fff;
  position: absolute;
  transform: rotate(45deg);
  border-radius: 10rpx;
  bottom: 36rpx;
  z-index: -1;
  left: 120rpx;
}

.hobbyGuideConPrompt {
  color: #666666;
}

.iKnow {
  text-align: right;
}

.bodyMask,
.btnBottomMask {
  position: absolute;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 10;
  left: 0;
  top: 0;
}

.btnBottomMask {
  top: -1px;
}

.print-express {
  display: inline-block;
  width: 240rpx;
  height: 100rpx;
  line-height: 90rpx;
  padding: 0 20rpx;
  border-top: 1px solid #d9d9d9;
  border-left: 1px solid #d9d9d9;
  background-color: #fff;
  vertical-align: middle;
  box-sizing: border-box;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

.PrinterTotol {
  width: 90%;
  margin: 10px auto;
  background-color: #fff;
  border-radius: 10px;
}

.PrinterTotol .PrinterTotolText {
  display: block;
  border-bottom: 1px solid #d9d9d9;
  padding: 15px 0;
  text-align: center;
  font-size: 15px;
  &:nth-last-child(1) {
    border-bottom: none !important;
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

.selectExpress {
  position: relative;
  width: 134rpx;
  height: 72rpx;
  display: inline-block;
  vertical-align: middle;
  padding-left: 12rpx;
  border-left: 1px solid #d9d9d9;
  box-sizing: border-box;
}

.express {
  display: inline-block;
  font-size: 28rpx;
  line-height: 70rpx;
  vertical-align: top;
}

.print-img {
  display: inline-block;
  width: 50rpx;
  height: 50rpx;
  margin-right: 12rpx;
  vertical-align: middle;
}

.print-img1 {
  position: absolute;
  top: 50%;
  right: -8rpx;
  margin-top: -8rpx;
  width: 30rpx;
  height: 16rpx;
}

.all {
  display: inline-block;
  vertical-align: middle;
}

.all_box,
._all {
  display: inline-block;
  height: 100%;
  padding-left: 80rpx;
  font-size: 28rpx;
  background-color: #fff;
  vertical-align: middle;
  box-sizing: border-box;
}
.all_box {
  padding-left: 40rpx !important;
}

._all {
  width: calc(100% - 480rpx);
}

.btn240 {
  display: inline-block;
  min-width: 240rpx;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 32rpx;
  margin-right: 16rpx;
  vertical-align: middle;
  background-color: #0659ee;
}

.btn240::after {
  border: none;
  border-radius: 0;
}

.noAll {
  display: inline-block;
  vertical-align: middle;
  height: 98rpx;
  line-height: 98rpx;
  margin-left: 30rpx;
  color: #999;
}

.isAll {
  color: #0f92f4;
}

.isChecked {
  color: #fff;
  border-color: #0659ee;
  background-color: #0659ee;
}

.mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 25;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}

.btn100 {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 30;
  width: 100%;
  height: 100rpx;
  line-height: 100rpx;
  color: #fff;
  border-radius: 0;
}

/* 取消订单 */

.cancel_box {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
  z-index: 30;
}

.cancel_content {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 35;
  padding: 0 20rpx;
  box-sizing: border-box;
  transition: all 0.4s;
  transform: translateY(100%);
}

.cancel_content_active {
  transform: translateY(0);
}

.cancel_cont {
  width: 100%;
  margin-bottom: 20rpx;
  border-radius: 8rpx;
  background-color: #fff;
  overflow: hidden;
}

.cont_box {
  max-height: 350rpx;
}

.white,
.cont {
  width: 100%;
  height: 80rpx;
  line-height: 78rpx;
  color: #000;
  font-size: 32rpx;
  text-align: center;
}

.cont {
  border-bottom: 1px solid #e6e6e6;
}

.cont_title {
  color: #999;
}

.white {
  margin-bottom: 20rpx;
  border-radius: 8rpx;
  background-color: #fff;
}

.copy-img {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 22rpx;
  height: 22rpx;
  margin-left: 20rpx;
  margin-right: 10rpx;
}

.copy-img::before {
  position: absolute;
  content: '';
  top: 0;
  left: 0;
  width: 17rpx;
  height: 17rpx;
  border-top: 2rpx solid #ccc;
  border-left: 2rpx solid #ccc;
}

.copy-img::after {
  position: absolute;
  content: '';
  top: 6rpx;
  left: 6rpx;
  width: 16rpx;
  height: 16rpx;
  border: 2rpx solid #ccc;
}

.noLoginBox {
  width: 100%;
  height: 100%;
  padding: 250rpx 30rpx 50rpx;
  text-align: center;
  box-sizing: border-box;
}

.loginText {
  color: #999999;
  font-size: 30rpx;
  margin-bottom: 70rpx;
}

.loginBckIco {
  width: 350rpx;
  height: 350rpx;
}

.printConfig {
  padding: 10rpx 20rpx;
  background: #fff;
}

.printConfig .title {
  display: flex;
  justify-content: space-between;
  font-size: 32rpx;
  color: #333;
  border-bottom: 1rpx solid #d9d9d9;
  padding: 30rpx 0;
}

.printConfig .configlist {
  display: flex;
  justify-content: space-between;
  font-size: 28rpx;
  color: #333;
  border-bottom: 1rpx solid #d9d9d9;
  padding: 30rpx 0;
  margin-bottom: 100rpx;
}

.printConfig .configlist .printValue {
  display: flex;
  justify-content: space-between;
  color: #b2b2b2;
}

.printConfig .submit-btn {
  margin-top: 30rpx;
}

.printConfig .configlist .printValue .courierColor {
  color: #0659ee;
}

.printConfig .submit-btn {
  min-width: 200rpx;
  height: 80rpx;
  background: #0659ee;
  border-radius: 10rpx;
  color: #fff;
  font-size: 32rpx;
  line-height: 36rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10rpx 30rpx;
}
/* 列表子项的蒙层，用于阻止功能事件 */
.item-mask {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.5);
}
</style>
