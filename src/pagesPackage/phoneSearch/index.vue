<template>
  <block>
    <!-- pages/phoneSearch/index.wxml -->
    <view class="phoneSearch">
      <!--           <view class="pagePrompt flexBetween" v-if="isShowPrompt">
                <view>以快递发货时间，查询当前登录手机号寄出或者收到的快递</view>
                <image src="/static/pages/images/close1.png" class="closeIcon" @tap="closePrompt"></image>
            </view>

            <view class="nav flexBetween">
                <view :class="'navItem ' + (navSelected === item.type && 'navItemSelected')" :data-type="item.type" @tap="handleNav" v-for="(item, index) in navData" :key="index">
                    {{ item.name }}
                </view>
            </view> -->
      <view class="search-area">
        <view class="search-zone">
          <view class="search-inner">
            <image class="searchImage"
                   src="/static/pages/images/searchImage@3x.png"></image>
            <input type="text"
                   class="searchInput"
                   :focus="focusInput"
                   v-model.trim="inputValue"
                   placeholder="请输入运单号，支持多家快递公司查件" />

            <image class="clearImage"
                   v-if="inputValue"
                   @tap.stop="clearInput"
                   src="https://fscdn.zto.com/fs41/M04/73/11/CgRReWOpSWeAE-hPAAAFszMVGsw806.png"></image>
            <image class="scanImage"
                   @tap.stop="getOrderNumByCode"
                   src="https://fscdn.zto.com/fs21/M02/BC/A1/CgRRhWOZqJaAc732AAAGwGbWk44414.png"></image>
          </view>
          <view class="search-Btn"
                v-if="inputValue"
                @tap.stop="imediateOrder">搜索</view>
        </view>
        <view class="search-tips">支持查询中通、圆通、申通、韵达、顺丰、宅急送、百世、EMS</view>
        <view v-if="inputValue"
              class="queryHistory">
          <view class="history-header"
                v-if="historyList.length > 0">
            <view class="historyTitle">查询历史</view>
            <image class="history-header-delete"
                   src="https://fscdn.zto.com/fs41/M01/FD/97/CgRRbWOpX6iAWBuqAAAGr0BWEAY448.png"
                   @tap.stop="clearHistory"></image>
          </view>
          <view class="history-list"
                v-if="historyList.length > 0">
            <view class="history-box">
              <view class="scrollItem"
                    @tap="selectCurrent(item)"
                    v-for="(item, index) in historyList"
                    :key="index">
                <view class="history-num">{{ item.text }}</view>
                <image class="delete-icon"
                       src="https://fscdn.zto.com/fs41/M04/73/11/CgRReWOpSWeAE-hPAAAFszMVGsw806.png"
                       @tap.stop="deleteHistory(index)"></image>
              </view>
            </view>
          </view>
        </view>
        <view class="tab-zone">
          <view class="tab"
                @tap.native.stop="onTab(1)">
            <text :class="navSelected === 1 ? 'active' : ''">我寄出的</text>
            <view :class="navSelected === 1 ? 'line active' : 'line'"></view>
          </view>
          <view class="tab"
                @tap.native.stop="onTab(2)">
            <text :class="navSelected === 2 ? 'active' : ''">我收到的</text>
            <view class="line"
                  :class="navSelected === 2 ? 'line active' : 'line'"></view>
          </view>
        </view>
        <view class="date-zone">
          <view @tap="onDateChange(1)"
                :class="dateType === 1 ? 'active' : ''">今天</view>
          <view @tap="onDateChange(2)"
                :class="dateType === 2 ? 'active' : ''">近7天</view>
          <view @tap="onDateChange(3)"
                :class="dateType === 3 ? 'active' : ''">近1个月</view>
          <view @tap="onDateChange(4)"
                :class="dateType === 4 ? 'active' : ''">自定义</view>
        </view>
        <view class="tips">根据当前登录手机号查询您的快递（仅限管家件和中通件）</view>
      </view>
      <uni-calendar ref="calendar"
                    :range="true"
                    :startDate="minDate"
                    :endDate="maxDate"
                    :insert="false"
                    @confirm="confirmDate"></uni-calendar>
      <!-- 			<view class="searchBox flexBetween">
				<view class="billCodeBox flexBetween" v-if="isSearch">
					<image class="searchIco" src="/static/pages/images/search.png"></image>
					<input type="text" class="billCodeInput" confirm-type="search" placeholder="请输入运单号快速查找" @blur="billCodeBlur" v-model.trim="billCode" />
				</view>
				<view class="searchType" v-if="!isSearch">
					<text :class="queryDateType === 2 && 'selectedDateType'" @tap="handleDateType" :data-type="2">按月</text>
					<text :class="queryDateType === 1 && 'selectedDateType'" @tap="handleDateType" :data-type="1">按天</text>
				</view>
				<view class="searchDate flexBetween" v-if="!isSearch">
					<image
						:src="
							isSelectedDate === 'left'
								? 'https://fscdn.zto.com/fs8/M02/B4/EE/wKhBEF4WiGqAKGsIAAAGwYHfw0M742.png'
								: 'https://fscdn.zto.com/fs8/M04/D0/E6/wKhBEF4XGoWAUtEjAAAGOgnqB-w157.png'
						"
						data-type="left"
						@tap="handleDateBtn"
					></image>
					<picker mode="date" :value="date" :fields="queryDateType === 2 ? 'month' : 'day'" @change="bindDateChange">
						<view class="picker">{{ date }}</view>
					</picker>
					<image
						:src="
							isSelectedDate === 'right'
								? 'https://fscdn.zto.com/fs8/M03/D0/E4/wKhBD14XGmSAaQL8AAAG6cJluxs015.png'
								: 'https://fscdn.zto.com/fs8/M02/B4/FB/wKhBD14WiLWAWvYwAAAGZAWaEfw260.png'
						"
						data-type="right"
						@tap="handleDateBtn"
					></image>
				</view>
				<view class="searchQuery" @tap="handleSearchBtn">{{ isSearch ? '取消' : '搜索' }}</view>
			</view> -->
      <view class="content-list">
        <scroll-view class="scroll-view"
                     :scroll-y="true">
          <view class="orderItem"
                v-for="(item, index) in orderList"
                :key="index">
            <view class="orderTitle flexBetween">
              <view>打印时间：{{ item.orderDate }}</view>
              <!-- 							<view class="fromText ellipsis" v-if="item.createUsername">来自：{{ item.createUsername }}</view> -->
            </view>

            <view class="orderCon">
              <!-- 							<view class="orderSendType">
								<view class="send" v-if="navSelected === 1">寄</view>
								<view class="receipt" v-if="navSelected === 2">收</view>
							</view> -->
              <view class="orderDetail">
                <view class="flexBetween">
                  <view class="billCode flexBetween"
                        @tap.stop.prevent="copyValue(item.billCode)">
                    <image class="ztoLogo"
                           :src="getExpressImage(item.expressNo)"></image>
                    <!-- 									<text v-if="item.expressNo != 'ZTO'" style="width: 150rpx">{{ item.expressName }}</text> -->
                    <text class="billCode-num">{{ item.billCode }}</text>
                    <image class="copy"
                           src="/static/images/express/copy.png"></image>
                  </view>
                  <view class="state">{{item.statusName}}</view>
                  <!-- 									<view class="state" v-if="item.status === 2">运输中</view>
									<view class="state" v-if="item.status === 3">已签收</view> -->
                </view>

                <view class="userInfo ellipsis">
                  <text class="name">{{ item.address.linkman }}</text>
                  <text class="phone">{{ item.address.telnumber }}</text>
                </view>
                <view class="address">
                  {{ item.address.prov }}{{ item.address.city }}{{ item.address.area }}{{ item.address.address }}
                </view>
                <!-- 								<view class="addressDetail ellipsis">{{ navSelected === 1 ? item.sendAddress : item.recAddress }}</view>
 -->
              </view>
              <view class="orderState">
                <view class="operationBtn">
                  <button class="share-btn"
                          open-type="share"
                          :data-item="item">分享</button>
                  <view class="seeLogistics"
                        @tap="onExpress(item)">查看物流</view>
                </view>
              </view>
            </view>
          </view>
          <view class="noData"
                v-if="orderList.length === 0 && !isLogin">
            <image src="https://fscdn.zto.com/fs8/M05/D1/96/wKhBD14XJ-CAeIVSAABcZLkltVk690.png"></image>
            <view>亲，您查询的结果为空</view>
            <view>换个条件试试</view>
          </view>
        </scroll-view>
        <view v-if="orderList.length !== 0">
          <view class="loadOver"
                v-if="loadOver">数据已加载完全</view>
          <view class="loadOver"
                v-if="!loadOver">上拉加载更多...</view>
        </view>

        <view class="noLoginBox"
              v-if="isLogin">
          <image src="/static/images/login_bck_ico.png"
                 class="loginBckIco"></image>
          <view class="loginText">请登录后查看订单详情</view>
          <button class="btn240"
                  type="primary"
                  @tap="handleToLogin">登录</button>
        </view>
      </view>
      <!-- 			<view class="lookDetail">
				<view class="look-column" @tap.stop="goShopOrder">
					<view class="look-column-left">
						<image src="../static/image/icon_cj@2x.png" class="look-column-left-image"></image>
						<view class="look-column-left-text">前往快件跟踪查看详情</view>
					</view>
					<view class="look-column-right">
						<image src="../static/image/jinru@2x.png" class="look-column-right-image"></image>
					</view>
				</view>

			</view> -->
    </view>

    <!-- 授权弹窗 -->
    <van-popup :show="authVisible"
               custom-class="popup"
               position="bottom"
               @touchmove.native.stop.prevent="touchmove"
               @close="closeAuthPopup"
               @click-overlay="closeAuthPopup">
      <view class="authPrinterTotol">
        <view class="closePopup"
              @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin"
                open-type="getUserInfo"
                @getuserinfo="getUserInfo"
                lang="zh_CN">
          <image src="/static/images/wxIco.png"
                 class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>
    <van-popup :show="showDatePicker"
               custom-class="datePicker"
               position="top"
               @touchmove.native.stop.prevent="touchmove"
               @close="closeDatePicker"
               @click-overlay="closeDatePicker">
      <view>
        <time-picker ref="timePickerRef"
                     checkType='dateRange'
                     :maxDate="maxDate"
                     v-model="timeRange"
                     @search='searchTimePicker'
                     @clear="clearDateRange"></time-picker>
      </view>
    </van-popup>

    <!-- 手机号验证 -->
    <van-popup :show="phoneVisible"
               custom-class="popup"
               position="center"
               @touchmove.native.stop.prevent="touchmove"
               @click-overlay="onClosePhone">
      <view class="phone-box">
        <view class="phone-header">身份验证</view>
        <image class="close-btn"
               @tap.stop="onClosePhone"
               src="/pagesPackage/static/image/shanchu@2x.png"></image>
        <view class="phone-input-volumn"><input class="phone-input"
                 type="number"
                 maxlength="11"
                 v-model.trim="phone"
                 placeholder="请输入寄件人或收件人的手机号再次确认" /></view>
        <view class="bottom-btn">
          <view class="cancel-btn"
                @tap="onClosePhone">取消</view>
          <view class="confirm-btn"
                @tap="phoneSearch">确认</view>
        </view>
      </view>
    </van-popup>
  </block>
</template>

<script>
import vanPopup from '../../components/popup/index';
import timePicker from '../../components/time-picker/index'
import { queryOrderNumMixin } from '@/pagesPackage/mixins/queryOrderNumMixin'
import { getBills, login, wxGetUserInfo, setBuriedPoint, wxLogin, miniappLogin } from '../../utils/service';
import { formatDate, mGetDate, isNumber } from '../../utils/util';
const utils = require('../../utils/util');
const app = getApp();
export default {
  components: {
    timePicker,
    vanPopup
  },
  mixins: [
    queryOrderNumMixin
  ],
  data() {
    return {
      expressList: {
        ZTO: '/pagesPackage/static/image/zto@2x.png',
        YD: '/pagesPackage/static/image/yd@2x.png',
        ST: '/pagesPackage/static/image/st@2x.png',
        SF: '/pagesPackage/static/image/sf@2x.png',
        ZJS: '/pagesPackage/static/image/zjs@2x.png',
        BEST: '/pagesPackage/static/image/bs.png',
        EMS: '/pagesPackage/static/image/ems.png',
        YT: '/pagesPackage/static/image/yt@2x.png',
        JD:'https://fscdn.zto.com/fs21/M00/FF/5C/CgRRhWO-bPqAM8lIAAA4iD78zQM133.png',
        JT:'https://fscdn.zto.com/fs21/M02/FF/5C/CgRRhWO-bPKAZ6F7AAAXIqFXmCI936.png',
        TT:'https://fscdn.zto.com/fs21/M01/C4/10/CgRRhGO-bRaAbnHVAAAgxfKqVlE810.png',
        DBWL:'https://fscdn.zto.com/fs21/M00/C4/17/CgRRhGO-bpuAQjxeAAAfgT7jrw8553.png',
        DNWL:'https://fscdn.zto.com/fs21/M01/FF/5B/CgRRhWO-bL-AD1DKAAAgvRNSlWs150.png',
        FWSY:'https://fscdn.zto.com/fs21/M02/C4/18/CgRRhGO-bumAG9O9AAAo1cDZT6w722.png',
        KYSY:'https://fscdn.zto.com/fs21/M00/C4/10/CgRRhGO-bQCAAqhbAAAz-48-E6w987.png',
        SNWL:'https://fscdn.zto.com/fs41/M06/2C/71/CgRReWO-bQ6AerChAAAqwCsYM2c266.png',
        SURE:'https://fscdn.zto.com/fs41/M0A/2C/67/CgRReWO-bQSAG0IKAAAooaN9ib8531.png',
        XFWL:'https://fscdn.zto.com/fs21/M02/C4/10/CgRRhGO-bR6AasP6AAAiXduF6Sw366.png',
        YCKY:'https://fscdn.zto.com/fs41/M05/2C/84/CgRReWO-bSKAJcLWAAAidan5Rgg932.png',
        YSKD:'https://fscdn.zto.com/fs41/M0A/2C/7C/CgRReWO-bRqAMzLQAAAoyonZTZA004.png',
        ZYKD:'https://fscdn.zto.com/fs21/M00/FF/5D/CgRRhWO-bTeAZztNAAAwEEpP180600.png',
        ZTOLL:'https://fscdn.zto.com/fs21/M00/FF/81/CgRRhWO-dbCASRGWAAAqE_uOEOA446.png',
        YZKDBG:'https://fscdn.zto.com/fs41/M0B/2C/90/CgRReWO-bS6Aa2KCAAAjn84qbPs964.png'
      },
      minDate: this.getMinDate(),
      maxDate: formatDate(new Date(), '-', 'date'),
      timeRange: [formatDate(new Date(), '-', 'date'), formatDate(new Date(), '-', 'date')],
      showDatePicker: false,
      dateType: 1,
      isShowPrompt: true,
      dateFrom: formatDate(new Date(), '-', 'date') + ' 00:00:00',
      dateTo: formatDate(new Date(), '-', 'date') + ' 23:59:59',
      // 是否显示提示语
      navData: [
        {
          name: '我寄出的',
          type: 1
        },
        {
          name: '我收到的',
          type: 2
        }
      ],
      // 导航栏
      isSelectedDate: '',
      // 是否点击日期左右按钮
      navSelected: 1,
      // 导航栏默认选中
      date: '2020-22-22',
      // 日期
      billCode: '',
      // 运单号
      queryDateType: 2,
      // 查询日期类型 1：按天；2：按月
      isSearch: false,
      // 是否搜索
      orderList: [],
      // 订单列表
      current: 1,
      otherCurrent: 1,
      // 当前页数
      total: 0,
      // 数据总条数
      isLogin: true,
      // 是否登录 true: 没有登录， false 登录
      authVisible: false,
      // 授权弹窗
      loadOver: false, // 数据是否全部加载
    };
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    // 如果是从其它页面进入页面，获取传入的单号参数
    let billCode = options.billCode || '';
    if (billCode) {
      this.setData({
        inputValue: billCode
      });
      this.imediateOrder()
    }

    let isShowPrompt = uni.getStorageSync('isShowPrompt');
    this.setData({
      isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true,
      date: formatDate(new Date(), '-', 'month'),
      isShowPrompt: isShowPrompt ? false : true
    });
    this.navSelected = options.navSelected ? JSON.parse(options.navSelected) : 1
    setTimeout(() => {
      if (this.navSelected === 1) {
        this.dateType = 1
        this.onDateChange(1)
      } else {
        this.dateType = 3
        this.onDateChange(3)
      }
    }, 500)
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    const that = this;
    that.phone = ''
    this.focusInput = true
    this.openId = getApp().globalData.store.getters ? getApp().globalData.store.getters.mobile : null
    console.log(getApp().globalData.store.getters)
    try {
      // 加载磁盘中存储的单号查询历史列表
      console.log(uni.getStorageSync('historyList'))
      this.allHistoryList = uni.getStorageSync('historyList') || {}

      that.setData({
        isLogin: !getApp().globalData.store.getters.userInfo ? true : getApp().globalData.store.getters.mobile ? false : true,
        historyList: this.allHistoryList[this.openId] || []
      });
    } catch (e) {
      that.setData({
        historyList: []
      });
    }
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {
    this.setData({
      // 是否搜索
      orderList: [],
      // 订单列表
      current: 1,
      otherCurrent: 1,
      // 当前页数
      total: 0,
      // 数据总条数
      loadOver: false
    });
    this.searchOrderList();
    uni.stopPullDownRefresh();
  },
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {
    if (this.loadOver) return false
    this.searchOrderList();
  },
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function (e) {
    if (e.from === 'button') {
      let item = e.target.dataset.item;
      return {
        title: `运单号：${item.billCode}`,
        path: '/pagesPackage/orderWay/index?billCode=' + item.billCode + '&expressNo=' + item.expressNo + '&phone=' + item.address.telnumber,
        imageUrl: 'https://fscdn.zto.com/fs21/M00/8D/21/CgRRhWOYR36ANdBgAALfPM5H5Xc441.png',
        success: function (res) {
          console.log('res', res);
        }
      };
    }
  },
  methods: {
    clearInput() {
      this.$nextTick(() => {
        this.inputValue = ''
      })
    },
    confirmDate(e) {
      console.log(e);
      // this.timeRange = [e.range.before, e.range.after]

      let time = new Date().getTime() - 24 * 60 * 60 * 1000 * 180;
      if (e.range.before && e.range.after) {
        const start = new Date(e.range.before).getTime()
        const end = new Date(e.range.after).getTime()
        if (start > end) {
          if (start - end > 24 * 60 * 60 * 1000 * 31) {
            uni.showToast({
              title: '最大时间间隔1个月',
              icon: 'none'
            });
            return
          }
          this.dateTo = e.range.before + ' 00:00:00'
          this.dateFrom = e.range.after + ' 23:59:59'
        } else {
          if (end - start > 24 * 60 * 60 * 1000 * 31) {
            uni.showToast({
              title: '最大时间间隔1个月',
              icon: 'none'
            });
            return
          }
          this.dateFrom = e.range.before + ' 00:00:00'
          this.dateTo = e.range.after + ' 23:59:59'
        }

        this.searchOrderList()
      }
    },
    getExpressImage(expressNo) {
      return this.expressList[expressNo]
    },
    goShopOrder() {
      uni.navigateTo({
        url: '/pagesPackage/shopOrder/shopOrder'
      })
    },
    handleToLogin() {
      if (this.handleUserAuth()) {
        this.isLogin = !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true
        this.searchOrderList()
      }
    },
    searchTimePicker(date) {
      this.showDatePicker = false
      this.timeRange = date
      this.dateFrom = date[0] + ' 00:00:00'
      this.dateTo = date[1] + ' 23:59:59'
      this.searchOrderList()
    },
    closeDatePicker() {
      this.showDatePicker = false
    },
    clearDateRange(start, end) {
      this.timeRange = []
      this.dateFrom = formatDate(new Date(), '-', 'date') + ' 00:00:00'
      this.dateTo = formatDate(new Date(), '-', 'date') + ' 23:59:59'
    },
    goQueryOrder() {
      uni.navigateTo({
        url: '/pagesPackage/queryOrderNum/queryOrderNum'
      });
    },
    /**
     * 通过扫一扫获取运单号
     */
    getOrderNumByCode() {
      const self = this;
      uni.scanCode({
        success(res) {
          if (isNumber(res.result)) {
            uni.navigateTo({
              url: '/pagesPackage/queryOrderNum/queryOrderNum?billCode=' + res.result
            });
          } else {
            uni.showToast({
              title: '未识别到运单号',
              icon: 'none'
            });
          }
        }
      });
    },
    getMinDate() {
      let time = new Date().getTime() - 24 * 60 * 60 * 1000 * 180;
      return formatDate(new Date(time), '-', 'date')
    },
    // 根据类型生成时间区间
    getDateSection(type) {
      if (type === 1) {
        return {
          dateFrom: formatDate(new Date(), '-', 'date') + ' 00:00:00',
          dateTo: formatDate(new Date(), '-', 'date') + ' 23:59:59'
        };
      } else if (type === 2) {
        let time = new Date().getTime() - 24 * 60 * 60 * 1000 * 6;
        return {
          dateFrom: formatDate(new Date(time), '-', 'date') + ' 00:00:00',
          dateTo: formatDate(new Date(), '-', 'date') + ' 23:59:59'
        };
      } else if (type === 3) {
        let time = new Date().getTime() - 24 * 60 * 60 * 1000 * 30;
        return {
          dateFrom: formatDate(new Date(time), '-', 'date') + ' 00:00:00',
          dateTo: formatDate(new Date(), '-', 'date') + ' 23:59:59'
        };
      }
    },
    // 输入运单号查询
    inputSearchEvent() {
      uni.navigateTo({
        url: '/pagesPackage/queryOrderNum/queryOrderNum?billCode=' + this.billCode
      });
    },
    // 日期选择事件
    onDateChange(type) {
      this.setData({
        dateType: type,
        orderList: [],
        current: 1,
        otherCurrent: 1,
      }); // 生成时间区间

      if (type === 1 || type === 2 || type === 3) {
        const dateSection = this.getDateSection(type); // 时间赋值
        this.showDatePicker = false
        this.setData({
          'dateFrom': dateSection.dateFrom,
          'dateTo': dateSection.dateTo
        }); // 查询

        this.searchOrderList();
      } else {
        // 自定义时间逻辑
        // this.showDatePicker = true
        this.$refs.calendar.open()
        // this.$refs.timePickerRef.getSixDateList()
      }
    },
    onTab(index) {
      this.navSelected = index
      this.timeRange = [formatDate(new Date(), '-', 'date'), formatDate(new Date(), '-', 'date')]
      this.current = 1
      this.otherCurrent = 1
      if (index === 1) {
        this.dateType = 1
        this.onDateChange(1)
      } else {
        this.dateType = 3
        this.onDateChange(3)
      }

    },
    // 关闭页面提示信息
    closePrompt() {
      uni.setStorageSync('isShowPrompt', 'close');
      this.setData({
        isShowPrompt: false
      });
    },

    // 查看物流
    onExpress: function (item) {
      // const list = e.currentTarget.dataset.item;
      // const info = {
      // 	tid: list.tid,
      // 	shopId: list.shopId,
      // 	billCode: list.billCode,
      // 	expressNo: list.expressNo,
      // 	expressName: list.expressName
      // };

      if (item.billCode) {
        uni.navigateTo({
          url: '/pagesPackage/orderWay/index?billCode=' + item.billCode + '&expressNo=' + item.expressNo + '&phone=' + item.address.telnumber
        });
      }
    },

    // 运单号查询失去焦点
    billCodeBlur() {
      this.setData({
        current: 1,
        otherCurrent: 1,
        orderList: [],
        loadOver: false
      });
      this.searchOrderList();
    },

    // 日期选择
    bindDateChange(e) {
      this.setData({
        current: 1,
        otherCurrent: 1,
        date: e.detail.value,
        isSelectedDate: '',
        orderList: [],
        loadOver: false
      });
      this.searchOrderList();
    },

    // 点击日期选择按钮
    handleDateBtn(e) {
      let type = e.currentTarget.dataset.type;
      let obj = {
        left: () => {
          let date = new Date(this.date).getTime() - 1000 * 60 * 60 * 24;

          if (this.queryDateType === 2) {
            return formatDate(new Date(date), '-', 'month');
          } else {
            return formatDate(new Date(date), '-', 'date');
          }
        },
        right: () => {
          let date = new Date(this.date);

          if (this.queryDateType === 2) {
            date = date.getTime() + 1000 * 60 * 60 * 24 * mGetDate(date);
            return formatDate(new Date(date), '-', 'month');
          } else {
            date = date.getTime() + 1000 * 60 * 60 * 24;
            return formatDate(new Date(date), '-', 'date');
          }
        }
      };
      this.setData({
        current: 1,
        otherCurrent: 1,
        isSelectedDate: type,
        date: obj[type](),
        orderList: [],
        loadOver: false
      });
      this.searchOrderList();
    },

    // 是否搜索
    handleSearchBtn() {
      this.setData({
        isSearch: !this.isSearch,
        billCode: ''
      });
    },

    // 查询日期类型
    handleDateType(e) {
      let obj = {
        1: () => {
          let date = this.date;
          return formatDate(new Date(), '-', 'date');
        },
        2: () => {
          let date = this.date;
          return formatDate(new Date(date), '-', 'month');
        }
      };
      this.setData({
        current: 1,
        otherCurrent: 1,
        queryDateType: e.currentTarget.dataset.type,
        date: obj[e.currentTarget.dataset.type](),
        orderList: [],
        loadOver: false
      });
      this.searchOrderList();
    },

    // 查询订单
    searchOrderList() {
      if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
        return;
      }
      // if (!this.handleUserAuth()) {
      // 	return;
      // }

      uni.showLoading();
      let params = {
        dateFrom: this.dateFrom,
        dateTo: this.dateTo,
        pageNum: this.current,
        pageSize: 5,
        type: this.navSelected,
        expressNo: 'ZTO'
      };
      getBills(params).then(res => {
        if (res.status) {
          if (res.list && res.list.length >= 5) {
            uni.hideLoading();
            const arr = [...this.orderList, ...res.list];
            this.current++
            this.setData({
              orderList: arr,
              loadOver: false
            });
          } else {
            if (res.list && res.list.length >= 0) {
              this.current++
            }
            getBills({
              dateFrom: this.dateFrom,
              dateTo: this.dateTo,
              pageNum: this.otherCurrent,
              pageSize: 5,
              type: this.navSelected,
              expressNo: 'other'
            }).then(resOther => {
              if (resOther.status) {
                if (resOther.list && resOther.list.length > 0) {
                  const arrOther = [...this.orderList, ...res.list, ...resOther.list];
                  if (resOther.list.length < 5) {
                    this.setData({
                      orderList: arrOther,
                      loadOver: true
                    });
                  } else {
                    this.setData({
                      orderList: arrOther,
                      loadOver: false
                    });
                  }

                  this.otherCurrent++
                } else {
                  const arrOther = [...this.orderList, ...res.list];
                  this.setData({
                    orderList: arrOther,
                    loadOver: true
                  });
                }
              } else {
                uni.showToast({
                  title: resOther.message,
                  icon: 'none'
                });
              }
              uni.hideLoading();
            });
          }

        } else {
          uni.hideLoading();
          uni.showToast({
            title: res.message,
            icon: 'none'
          });
        }
      });
    },

    // 运单号查询
    bindBillCodeValue(e) {
      this.setData({
        billCode: e.detail.value
      });
    },

    // 导航栏改变
    handleNav(e) {
      this.setData({
        navSelected: e.currentTarget.dataset.type
      });
      this.initData();
      this.searchOrderList();
    },

    // 初始化数据
    initData() {
      this.setData({
        isSelectedDate: '',
        // 是否点击日期左右按钮
        date: formatDate(new Date(), '-', 'month'),
        // 日期
        billCode: '',
        // 运单号
        queryDateType: 2,
        // 查询日期类型 1：按天；2：按月
        isSearch: false,
        // 是否搜索
        orderList: [],
        otherCurrent: 1,
        // 订单列表
        current: 1,
        // 当前页数
        total: 0,
        // 数据总条数
        loadOver: false
      });
    },

    // 关闭授权弹窗
    closeAuthPopup: function () {
      this.setData({
        authVisible: false
      });
    },

    // 判断登录授权
    handleUserAuth: function () {
      if (!app.globalData.store.getters || !app.globalData.store.getters.mobile) {
        wxGetUserInfo().then(res => {
          if (!res) {
            this.setData({
              authVisible: true
            });
            return false;
          } else {
            if (!app.globalData.store.getters.mobile) {
              wxLogin()
                .then(res => miniappLogin(res))
                .then(res => {
                  if (!res) {
                    uni.showModal({
                      title: '温馨提示',
                      content: '登录后才可进行更多操作，请登录',
                      cancelText: '暂不登录',
                      confirmText: '立即登录',
                      cancelColor: '#333333',
                      confirmColor: '#0659EE',
                      success: function (res) {
                        uni.hideLoading();

                        if (res.confirm) {
                          uni.navigateTo({
                            url: '/pages/authorization/authorization'
                          });
                        } else if (res.cancel) {
                          //
                        }
                      }
                    });
                    return false;
                  } else {
                    this.setData({
                      isLogin: true
                    });
                    return true;
                  }
                });
            } else {
              return true;
            }
          }
        });
        return false;
      }

      return true;
    },

    getUserInfo: function (e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading();
        this.closeAuthPopup();
        console.log('用户拒绝授权');
        return;
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.searchOrderList();
          this.setData({
            isLogin: false
          });
        });
        this.closeAuthPopup();
        let params = {
          eventId: '00002'
        };
        setBuriedPoint(params);
      });
    },

    copyValue(value) {
      utils.copyValue(value);
      console.log('占位：函数 copyValue 未声明');
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明');
    }
  }
};
</script>
<style lang="scss" scoped>
@import "./style.scss";
</style>
