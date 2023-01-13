<template>
    <view class="container">
        <!-- <view class="foot">提示：顺丰和EMS普通客户无需维护账户，可直接打单，如果是顺丰月结或者EMS大客户需要绑定账号</view> -->
        <!-- <view class="item" wx:for="{{list}}" wx:key="{{index}}" id='{{index}}' bindtap="efaceFunc">
    <image class="img" src="../../../images/express{{index}}.jpg"></image>
    <text class="text">{{item.ztoExpressName}}</text>
    <view class="money"><text wx:if="{{item.count}}">余额：{{item.count}}</text></view>
    <text class="bind {{ item.isBind === '未绑定' ? 'unBind' : ''}}">{{item.isBind}}</text>
  </view> -->


        <view class="faceAccountList">
            <view class="no-face-account" v-if="agreementCourierCount === 0 && branchAccountCount === 0 && shareAccountCount === 0">您还未添加面单账号</view>

            <view class="how-add-face-account" v-if="agreementCourierCount === 0 && branchAccountCount === 0 && shareAccountCount === 0">
                <view class="title">如何添加面单账号？</view>
                <view class="add-account-text">
                    中通协议快递员：点击下方的【添加协议快递员】，扫描中通快递员的专属二维码，提交合作申请，快递员审核通过之后，即可使用。
                </view>
                <view class="add-account-text">快递网点账号：点击下方的【新增网点面单】，输入面单账号和密码即可。</view>
            </view>

            <view class="agreement-courier-list" v-if="shareAccountCount">
                <view class="title">
                    <text>共享账号</text>
                    <text>（{{ shareAccountCount }}）</text>
                </view>
                <view class="listBox" v-for="(item, index) in shareAccountList" :key="index">
                    <view class="list" @tap="selectFaceAccount" :data-item="item">
                        <!-- <image
                            src="/static/pages/images/delete1.png"
                            class="deleteImage"
                            v-if="from !== 'newOrder'"
                            :data-item="item"
                            :data-share="true"
                            @tap="deleteAccount"
                        ></image>

                        <view class="companyName">
                            <image
                                src="https://fscdn.zto.com/fs8/M01/E6/81/wKhBEF4YJu2Ad32XAAAEgL6FXCc794.png"
                                v-if="item.expressCode === 'ZTO' || item.expressName === '中通' || item.expressName === '中通快递'"
                            ></image>
                            <text v-else>快递公司：</text>
                            <text>{{ item.expressName || '无' }}</text>
                        </view>

                        <view>
                            <text v-if="item.sheetType === 1">网点账号：</text>
                            <text v-if="item.sheetType === 0">协议快递员：</text>
                            <text>{{ item.shareSheetAccount || '无' }}</text>
                        </view>

                        <view class="operationBtn">
                            <text>共享自“{{ item.shareNickName }}”的电子面单</text>
                        </view> -->
						<view class="account-header">
							<image class="account-type-icon" :src="item.electronicType === 1 ? '/pagesPackage/static/image/eface/pu.png' : '/pagesPackage/static/image/eface/xie.png'"></image>
							<view class="account-type-text">{{item.electronicType === 1 ? '普通电子面单' : '协议快递员'}}</view>
						</view>
						<view class="account-content-info">
							<image class="account-icon" :src="expressList[item.expressCode]"></image>
							<view class="account-content">
								<view class="account-company">{{item.expressName}}</view>
<!-- 								<view class="account-company" v-if="item.sheetType === 0">{{item.expressName}}·{{item.electronicName}}</view>
								<view class="account-company" v-if="item.sheetType === 1">{{item.expressName}}·{{item.siteName}}</view> -->
								<view class="account-detail">
                  <view class="account-box">
                    <view class="account-companyId">账号：{{item.electronicAccount || '无'}}</view>
                    <view class="cooperation">
                      <view class="teamwork" v-if="item.electronicType === 1 && item.eorderStatus!==null" :class="[item.eorderStatus==='1'?'':'forbidden']">
                        {{item.eorderStatus==='1'?'启用':'禁用'}}
                      </view>
                      <view class="teamwork" v-if="(item.electronicType === 0 || item.electronicType === 4) && item.eorderStatus!==null" :class="[item.eorderStatus==='1'?'':'forbidden']">
                        {{item.eorderStatus==='1'?'合作中':'终止合作'}}
                      </view>
                    </view>
                  </view>

									<view class="account-count" v-if="item.electronicType === 1">余额
                  <view>{{item.sheetCount===null || item.sheetCount===undefined || item.sheetCount==='' ? '-' : item.sheetCount}}</view>
                  </view>
									<view class="account-count" v-else>
                    <view>每日额度</view>
                  <view>{{ item.dayLimitCount === -1 ? '无限额' : (item.dayLimitCount || 0) + ' (剩余 ：' + (item.dayAvailableCount || 0) + ')' }}</view>

                  </view>

								</view>
							</view>
						</view>
						<view class="account-bottom">
							<view class="account-bottom-left">共享自“{{ item.shareNickName }}”的电子面单</view>
							<view class="account-bottom-right">
								<button v-if="item.sheetType === 1" class="account-btn" type="default" plain="true" @tap.stop.prevent="deleteAccount(item, true)">解绑</button>
							</view>
						</view>
                    </view>
                </view>
            </view>

            <view class="branch-account-list" v-if="agreementCourierList && agreementCourierList.length > 0">
                <view class="title">
                    <text>我的账号</text>
                    <text>({{myAccount}})</text>
                </view>
				<view class="listBox" v-for="(item, index) in agreementCourierList" :key="index">
					<view class="list" @tap.stop.prevent="selectFaceAccount" data-type="agreementCourier" :data-item="item">
							<view class="account-header">
					        	<image class="account-type-icon" src="/pagesPackage/static/image/eface/xie.png"></image>
					        	<view class="account-type-text">协议快递员</view>
					        </view>
					        <view class="account-content-info">
					        	<image class="account-icon" :src="expressList[item.expressCode]"></image>
					        	<view class="account-content">
					        		<view class="account-company">{{expressNameList[item.expressCode]}}<text v-if="item.electronicName">·{{item.electronicName}}</text></view>
									<view class="account-detail">
                    <view class="account-box">
                      <view class="account-companyId">账号：{{item.electronicAccount || '无'}}</view>
                      <view class="cooperation">
                        <view class="teamwork" v-if="item.electronicType === 1 && item.eorderStatus!==null" :class="[item.eorderStatus==='1'?'':'forbidden']">
                          {{item.eorderStatus==='1'?'启用':'禁用'}}
                        </view>
                        <view class="teamwork" v-if="(item.electronicType === 0 || item.electronicType === 4) && item.eorderStatus!==null" :class="[item.eorderStatus==='1'?'':'forbidden']">
                          {{item.eorderStatus==='1'?'合作中':'终止合作'}}
                        </view>
                      </view>
                    </view>
										<view class="account-count">
                      <view>每日额度</view>
                    <view>{{ item.dayLimitCount === -1 ? '无限额' : (item.dayLimitCount || 0) + ' (剩余 ：' + (item.dayAvailableCount || 0) + ')' }}</view>
                    </view>
									</view>
					        	</view>
					        </view>
					        <view class="account-bottom">
								<view class="account-bottom-left"></view>
								<view class="account-bottom-right">
									<button class="account-btn" type="default" plain="true" @tap.stop.prevent="toAccountManagement(item)">共享管理({{item.countShartUser}})</button>
								</view>
					        </view>
					</view>
				</view>

                <view class="listBox" v-for="(item, index) in branchAccountList" :key="index">
                    <view class="list" @tap.stop.prevent="selectFaceAccount" data-type="branchAccount" :data-item="item">
                        <view class="account-header">
                        	<image class="account-type-icon" src="/pagesPackage/static/image/eface/pu.png"></image>
                        	<view class="account-type-text">普通电子面单</view>
                        </view>
                        <view class="account-content-info">
                        	<image class="account-icon" :src="expressList[item.expressCode]"></image>
                        	<view class="account-content">
                        		<view class="account-company">{{item.companyName}}<text v-if="item.siteName">·{{item.siteName}}</text></view>
								<view class="account-detail">
                  <view class="account-box">
									<view class="account-companyId">账号：{{item.electronicAccount || '无'}}</view>
                    <view class="cooperation">
                      <view class="teamwork" v-if="item.electronicType === 1 && item.eorderStatus!==null" :class="[item.eorderStatus==='1'?'':'forbidden']">
                        {{item.eorderStatus==='1'?'启用':'禁用'}}
                      </view>
                      <view class="teamwork" v-if="(item.electronicType === 0 || item.electronicType === 4) && item.eorderStatus!==null" :class="[item.eorderStatus==='1'?'':'forbidden']">
                        {{item.eorderStatus==='1'?'合作中':'终止合作'}}
                      </view>
                    </view>
                  </view>
									<view class="account-count">余额
                  <view>{{item.sheetCount===null || item.sheetCount==='' ? '-' : item.sheetCount}}</view>
                  </view>

								</view>
                        	</view>
                        </view>
                        <view class="account-bottom">
							<view class="account-bottom-left"></view>
							<view class="account-bottom-right">
								<button class="account-btn" type="default" plain="true" @tap.stop.prevent="deleteAccount(item, false)">解绑</button>
								<button class="account-btn" v-if="item.expressCode==='ZTO' || (item.countShartUser > 0 && item.expressCode!=='ZTO')" type="default" plain="true" @tap.stop.prevent="toAccountManagement(item)">共享管理({{item.countShartUser}})</button>
							</view>
                        </view>
                    </view>
                </view>
				<view class="listBox" v-for="(item, index) in platformElectronicList" :key="index">
				    <view class="list" @tap.stop.prevent="selectFaceAccount" data-type="branchAccount" :data-item="item">

				        <view class="account-header">
                  <view v-if="item.sheetType===2" class="account-header-box">
                    <image class="account-type-icon" src="/pagesPackage/static/image/cainiao.png"></image>
                    <view class="account-type-text">菜鸟电子面单 {{item.shopName?'·'+item.shopName:''}}</view>
                  </view>
                  <view v-else-if="item.sheetType===3" class="account-header-box">
                    <image class="account-type-icon" src="https://fscdn.zto.com/fs41/M07/38/5D/CgRReWO6bfyACEr9AAAHjeFxMmo992.png"></image>
                    <view class="account-type-text">京东电子面单{{item.shopName?'·'+item.shopName:''}}</view>
                  </view>
                  <view v-else-if="item.sheetType===5" class="account-header-box">
                    <image class="account-type-icon" src="https://fscdn.zto.com/fs21/M03/BA/CA/CgRRhGO6bgCAXl89AAALuq4LwLo574.png"></image>
                    <view class="account-type-text">拼多多电子面单{{item.shopName?'·'+item.shopName:''}}</view>
                  </view>
                  <view v-else-if="item.sheetType===6" class="account-header-box">
                    <image class="account-type-icon" src="https://fscdn.zto.com/fs41/M07/E4/01/CgRRbWO6bfGAUGFgAAAJvISLvrg831.png"></image>
                    <view class="account-type-text">抖店电子面单{{item.shopName?'·'+item.shopName:''}}</view>
                  </view>
                  <view v-else-if="item.sheetType===7" class="account-header-box">
                    <image class="account-type-icon" src="https://fscdn.zto.com/fs41/M05/E4/05/CgRRbWO6bfiALro7AAAJphtv5EE421.png"></image>
                    <view class="account-type-text">快手电子面单{{item.shopName?'·'+item.shopName:''}}</view>
                  </view>

				        </view>
				        <view class="account-content-info" v-for="(item2, index2) in item.electronicList" :key="index2">
				        	<image class="account-icon" :src="expressList[item2.expressCode]"></image>
				        	<view class="account-content">
				        		<view class="account-company">{{item2.companyName}}·{{item2.siteName}}</view>
								<view class="account-detail">
                  <view class="account-box">
									<view class="account-companyId">账号：{{item2.electronicAccount || '无'}}</view>
                  <view class="cooperation">
                    <view class="teamwork" v-if="(item2.electronicType === 2 ||item2.electronicType === 3 ||item2.electronicType === 5 || item2.electronicType === 6 || item2.electronicType === 7) && item2.eorderStatus!==null" :class="[item2.eorderStatus==='1'?'':'forbidden']">
                      {{item2.eorderStatus==='1'?'启用':'禁用'}}
                    </view>
                    <view class="teamwork" v-if="(item2.electronicType === 0 || item2.electronicType === 4) && item2.eorderStatus!==null" :class="[item2.eorderStatus==='1'?'':'forbidden']">
                      {{item2.eorderStatus==='1'?'合作中':'终止合作'}}
                    </view>
                  </view>
                </view>
									<view class="account-count">余额
                  <view>{{item2.sheetCount===null ||  item2.sheetCount===''  ? '-' : item2.sheetCount}}</view>
                  </view>
								</view>
				        	</view>
				        </view>
				    </view>
				</view>
            </view>
        </view>

        <view class="btnBox">
			<view class="btn-list">
				<button class="courier-btn" type="default" plain="true" @tap="bindingAgreementCourier">添加协议快递员</button>
				<button class="eface-btn" type="primary" @tap="efaceFunc">新增网点面单</button>
			</view>

        </view>
<!--        <view class="face-account-list-foot">
            <button @tap="handleAccountPopup"></button>
        </view> -->

        <!-- 新增面单弹窗 -->
        <van-popup :show="accountVisible" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @click-overlay="handleAccountPopup">
            <view class="PrinterTotol">
                <text @tap.stop.prevent="bindingAgreementCourier">协议快递员</text>
                <text @tap.stop.prevent="efaceFunc">快递网点账号</text>
            </view>
            <view class="PrinterTotol">
                <text @tap.stop.prevent="handleAccountPopup">取消</text>
            </view>
        </van-popup>

        <!-- 授权弹窗 -->
        <van-popup :show="authVisible" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeAuthPopup" @click-overlay="closeAuthPopup">
            <view class="authPrinterTotol">
                <view class="closePopup" @tap="closeAuthPopup">x</view>
                <view class="authText">欢迎使用中通快递管家</view>
                <button class="authWxLogin" open-type="getUserInfo" @getuserinfo="getUserInfo" lang="zh_CN">
                    <image src="/static/images/wxIco.png" class="wxIco"></image>
                    <view>微信授权</view>
                </button>
            </view>
        </van-popup>
    </view>
</template>

<script>
import vanPopup from '../../../../components/popup/index';
import {
    getElectronicInfo,
    getProtocolSatffElectronicInfo,
    getProtocolSatffElectronicInfoNew,
	queryElectronicMini,
    queryProtocolInfo,
    getStaffInfoByCode,
    getCustomerUserInfo,
    deleteElectronicInfo,
    deleteElectronicInfoNew,
    wxGetUserInfo,
    setBuriedPoint,
    miniappLogin,
    login,
    wxLogin,
    queryShareAccount,
    deleteShareAccount
} from '../../../../utils/service.js';
import regeneratorRuntime from '../../../../libs/regenerator';
import { showToast, showModal, getQueryVariable } from '../../../../utils/util.js'; // import { list } from '../../../../service/data.js'

const app = getApp();
export default {
    components: {
        vanPopup
    },
    data() {
        return {
			expressNameList:{
        JD:'京东快递',
        JT:'极兔速递',
        SF:'顺丰快递',
        ST:'申通快递',
        TT:'天天快递',
        YD:'韵达快递',
        YT:'圆通快递',
        EMS:'EMS',
        GTO:'国通快递',
        STO:'申通快递',
        YTO:'圆通快递',
        ZJS:'宅急送',
        ZTO:'中通快递',
        BEST:'百世快递',
        DBWL:'德邦快递',
        DNWL:'丹鸟物流',
        FWSY:'丰网速运',
        KYSY:'跨越速运',
        SNWL:'苏宁物流',
        SURE:'速尔快递',
        XFWL:'信丰物流',
        YCKY:'远成快运',
        YSKD:'优速快递',
        ZYKD:'众邮快递',
        ZTOLL:'中通冷链',
        YZKDBG:'邮政快递包裹'
			},
			expressList:{
				ZTO: '/pagesPackage/static/image/eface/icon_zt@2x.png',
				YD: '/pagesPackage/static/image/eface/icon_yd@2x.png',
				YUNDA: '/pagesPackage/static/image/eface/icon_yd@2x.png',
				ST: '/pagesPackage/static/image/eface/icon_st@2x.png',
				STO: '/pagesPackage/static/image/eface/icon_st@2x.png',
				SF: '/pagesPackage/static/image/eface/icon_sf@2x.png',
				ZJS: '/pagesPackage/static/image/eface/icon_zjs@2x.png',
				BEST: '/pagesPackage/static/image/eface/icon_bsht@2x.png',
				HTKY: '/pagesPackage/static/image/eface/icon_bsht@2x.png',
				EMS: '/pagesPackage/static/image/eface/icon_ems@2x.png',
				YT: '/pagesPackage/static/image/eface/icon_yt@2x.png',
				YTO: '/pagesPackage/static/image/eface/icon_yt@2x.png',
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
            list: [],
            agreementCourierList: [],

            // 协议快递员电子面单列表
            branchAccountList: [],

            // 线下电子面单列表
            accountVisible: false,

            agreementCourierCount: 0,

            // 协议快递员的数量
            branchAccountCount: 0,

            // 网点账号的数量
            from: '',

            shareAccountList: [],

            // 共享电子面单列表
            shareAccountCount: 0,

            faceAccount: {},
            authVisible: false,
			platformElectronicList: [],
			source: '',
          myAccount:0
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '电子面单账号管理'
        });

        if (options.from) {
            this.setData({
                from: options.from
            });
        }
		this.source = options.source || ''

        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
            return;
        }

        // this.getProtocolSatffElectronicInfo();
        // this.queryShareAccount();
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
            return;
        }

        this.getProtocolSatffElectronicInfo();
        // this.queryShareAccount();
        uni.stopPullDownRefresh();
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        this.onShowClone3389();
    },
    methods: {
        /**
         * 生命周期函数--监听页面显示
         */
        onShowClone3389: function () {
            // this.searchData(app.globalData.eFaceTamp);
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                return;
            }

            this.getProtocolSatffElectronicInfo();
            // this.queryShareAccount();
        },

        // 根据分享人id或者使用人id查询共享账号
        queryShareAccount: function () {
            let params = {
                useUserId: app.globalData.store.getters.userId
            };
            queryShareAccount({
                shareSheetUseDto: JSON.stringify(params)
            }).then((res) => {
                if (res.status) {
                    this.setData({
                        shareAccountList: res.result,
                        shareAccountCount: res.result.length
                    });
                }
            });
        },

        // 解绑电子面单账号
        deleteAccount: function (item, isShare) {
            const that = this;
            // const item = e.currentTarget.dataset.item;
            // const isShare = e.currentTarget.dataset.share;
            let str = '确定解绑电子面单账号信息吗？';

            if (isShare) {
                str = `确认解绑该共享账号？解绑后，\r\n您将无法使用共享账号`;
            } else {
                str = `确认解绑账号网点账号信息？解绑\r\n后，他人将无法使用共享账号`;
            }

            uni.showModal({
                title: '温馨提示',
                content: str,
                confirmText: '解绑',
                cancelColor: '#333333',
                confirmColor: '#0659EE',

                success(res) {
                    if (res.confirm) {
                        if (item.id) {
                            deleteShareAccount({
                                shareSheetUseDto: JSON.stringify({
                                    id: item.id.toString()
                                })
                            }).then((res) => {
                                if (res.status) {
                                    uni.showToast({
                                        title: '解绑成功！',
                                        icon: 'none',
                                        mask: true
                                    });
                                } else {
                                    uni.showToast({
                                        title: res.message,
                                        icon: 'none',
                                        mask: true
                                    });
                                }

                                that.getProtocolSatffElectronicInfo();
                            });
                        } else {
                            if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.miniElectronic) {
                                deleteElectronicInfoNew({
                                    sheetAccount: item.electronicAccount,
                                    expressCode: item.expressCode
                                }).then((res) => {
                                    if (res.status) {
                                        uni.showToast({
                                            title: '解绑成功！',
                                            icon: 'none',
                                            mask: true
                                        });
                                    } else {
                                        uni.showToast({
                                            title: res.message,
                                            icon: 'none',
                                            mask: true
                                        });
                                    }

                                    that.getProtocolSatffElectronicInfo();
                                });
                            } else {
                                deleteElectronicInfo({
                                    sheetAccount: item.electronicAccount,
                                    expressCode: item.expressCode
                                }).then((res) => {
                                    if (res.status) {
                                        uni.showToast({
                                            title: '解绑成功！',
                                            icon: 'none',
                                            mask: true
                                        });
                                    } else {
                                        uni.showToast({
                                            title: res.message,
                                            icon: 'none',
                                            mask: true
                                        });
                                    }

                                    that.getProtocolSatffElectronicInfo();
                                });
                            }
                        }
                    } else if (res.cancel) {
                    }
                }
            });
        },

        // 选择面单账号
        selectFaceAccount: function (e) {
            let type = e.currentTarget.dataset.type;
            let data = e.currentTarget.dataset.item;

            if (this.from === 'newOrder') {
                let lastPage = getCurrentPages()[getCurrentPages().length - 2]; // 电子面单账号信息

                const item = e.currentTarget.dataset.item;
                lastPage.setData({
                    faceAccount: {
                        sheetAccount: item.electronicAccount || item.shareSheetAccount,
                        sheetCompany: item.electronicName,
                        shareId: item.id ? String(item.id) : '',
                        electronicType: item.electronicType
                    }
                });
				uni.setStorageSync('selectedAccount', {
                        sheetAccount: item.electronicAccount || item.shareSheetAccount,
                        sheetCompany: item.electronicName,
                        shareId: item.id ? String(item.id) : '',
                        electronicType: item.electronicType
                    })
                uni.navigateBack({
                    delta: 1
                });
            } else {
                if (type === 'branchAccount') {
                    this.toBranchAccountDetail(data);
                }

                if (type === 'agreementCourier') {
                    this.toAgreementCourier(e.currentTarget.dataset.item.electronicAccount);
                }
            }

            return;
        },

        // 协议快递员详情
        toAgreementCourier(electronicAccount) {
            uni.navigateTo({
                url: `/pagesPackage/auditingDetail/auditingDetail?staffCode=${electronicAccount}&status=1`
            });
        },

        // 网点账号详情
        toBranchAccountDetail(data) {
            let efaceList = data ? JSON.stringify(data) : '';
            uni.navigateTo({
                url: '../eFace/eFace?eList=' + efaceList
            });
        },

        // 跳转至共享面单管理页面
        toAccountManagement: function (item) {
            // let accountItem = e.currentTarget.dataset.item;

            if (this.from === 'newOrder') {
                return;
            }

            uni.navigateTo({
                url: '../shareFaceAccount/shareFaceAccount?accountItem=' + JSON.stringify(item)
            });
        },

        // 获取面单账号信息
        getProtocolSatffElectronicInfo: function () {
            let that = this;

                queryElectronicMini({
					callChannel: 'miniApp'
				}).then(function (data) {
                    if (data.status) {
                        let agreementCourierCount = 0;
                        const agreementCourierList = [];
                        const branchAccountList = [];
						const shareAccountList = []
						let shareAccountCount = 0
                        let branchAccountCount = 0;
						if (data.result.sheetInfoResponseList && data.result.sheetInfoResponseList.length > 0) {
							data.result.sheetInfoResponseList.map(function (item) {
								if (item.shareFrom) {
									shareAccountCount += 1;
									shareAccountList.push(item)
								} else {
									if (item.electronicType === 0 || item.electronicType === 4) {
									    agreementCourierCount += 1;
									    agreementCourierList.push(item);
									}

									if (item.electronicType === 1) {
									    branchAccountCount += 1;
									    branchAccountList.push(item);
									}
								}
							});
						}

            console.log(data.result.platformElectronic,"data.result.platformElectronic")
                        that.setData({
                            list: data.result.sheetInfoResponseList,
							platformElectronicList: data.result.platformElectronic || [],
                            branchAccountCount: branchAccountCount,
                            agreementCourierCount: agreementCourierCount,
                            agreementCourierList: agreementCourierList,
                            branchAccountList: branchAccountList,
							shareAccountList: shareAccountList,
							shareAccountCount: shareAccountCount
                        });
                      let agreeLength=agreementCourierList && agreementCourierList.length>0?agreementCourierList.length:0
                      let branchLength=branchAccountList && branchAccountList.length>0?branchAccountList.length:0
                      let platLength=that.platformElectronicList && that.platformElectronicList.length>0?that.platformElectronicList.length:0
                      that.myAccount=agreeLength+branchLength+platLength
                    }
                });


        },

        searchData: async function (eFaceTamp) {
            let param = {};
            uni.showLoading({
                title: '加载中...',
                mask: true
            });

            try {
                //判断是否调接口查询(有新电子面单绑定时)
                const res = await getElectronicInfo(param);

                if (null !== res && !res.status) {
                    uni.hideLoading();
                    showToast('获取失败', '/static/pages/images/info_circle.png');
                    return;
                } //置为false,下次进入直接取全局变量值

                app.globalData.eFaceTamp = false;
                const electronicInfoGetDTOList = null === res ? app.globalData.electronicInfoGetDTOList : res.result;
                app.globalData.electronicInfoGetDTOList = electronicInfoGetDTOList;

                if (undefined !== electronicInfoGetDTOList && null !== electronicInfoGetDTOList) {
                    const list = this.list;
                    list.forEach((item, i) => {
                        electronicInfoGetDTOList.forEach((temp, j) => {
                            if (item.ztoExpressNo == temp.ztoExpressNo) {
                                this.list[i].interSecrest = '******';
                                this.list[i].companyId = temp.companyId;
                                this.list[i].id = temp.id;
                                this.list[i].count = temp.count;
                                this.list[i].isBind = '已绑定';
                            }
                        });
                    });
                    uni.hideLoading();
                    return;
                }

                uni.hideLoading();
                showToast('获取失败', '/static/pages/images/info_circle.png');
            } catch (e) {
                // console.log('电子面单帐号管理页面加载失败：', e);
            }
        },

        // 快递网点账号绑定
        efaceFunc: function () {
            let efaceList = '';
            // this.handleAccountPopup();
            uni.navigateTo({
                url: '../eFace/eFace?eList=' + efaceList + '&source=' + this.source
            });
        },

        // 电子面单新增弹窗控制
        handleAccountPopup: function () {
            getApp().mtj.trackEvent('add_surface_sheet');

            if (!this.handleUserAuth()) {
                return;
            }

            this.setData({
                accountVisible: !this.accountVisible
            });
        },

        // 绑定协议快递员
        bindingAgreementCourier: function () {
            // this.handleAccountPopup();
            uni.showModal({
                title: '温馨提示',
                content: '请扫描中通快递员的专属二维码，提交合作申请',
                confirmText: '去扫描',
                cancelColor: '#333333',
                confirmColor: '#0659EE',
                success: (res) => {
                    if (res.confirm) {
                        uni.scanCode({
                            success: (res) => {
                                if (res.errMsg == 'scanCode:ok') {
                                    if (res.result.indexOf('staffCode') != -1) {
                                        getApp().globalData.isScan = true;
                                        this.jumpByStaffCode(getQueryVariable(res.result, 'staffCode'));
                                    } else if (res.result.indexOf('expressmanCode') != -1) {
                                        getApp().globalData.isScan = true;
                                        this.jumpByStaffCode(getQueryVariable(res.result, 'expressmanCode'));
                                    } else {
                                        uni.showToast({
                                            title: '目前仅支持扫描中通快递员的专属二维码！',
                                            icon: 'none'
                                        });
                                    }
                                }
                            }
                        });
                    } else if (res.cancel) {
                        // console.log('用户点击取消');
                    }
                }
            });
        },

        // 判断登录授权
        handleUserAuth: function () {
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                wxGetUserInfo().then((res) => {
                    if (!res) {
                        this.setData({
                            authVisible: true
                        });
                        return false;
                    } else {
                        wxLogin()
                            .then((res) => miniappLogin(res))
                            .then((res) => {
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
                                }

                                return true;
                            });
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
                // console.log('用户拒绝授权');
                return;
            }

            login().then(() => {
                wxGetUserInfo().then(() => {
                    this.onShowClone3389({});
                });
                this.closeAuthPopup();
                let params = {
                    eventId: '00002'
                };
                setBuriedPoint(params);
            });
        },

        // 关闭授权弹窗
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        jumpByStaffCode(staffCode) {
            queryProtocolInfo({
                staffCode: staffCode
            }).then((res) => {
                if (!res.status) {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                } else if (res.result) {
                    // 协议已存在，判断协议的状态，然后跳转页面
                    // 0-等待通过（申请中），1-申请成功（已合作），2-终止合作，3-申请失败
                    if (res.result.status == 1) {
                        app.globalData.query = {};
                        uni.navigateTo({
                            url: '/pagesPackage/newOrder/newOrder'
                        });
                    } else {
                        app.globalData.query = {};
                        uni.navigateTo({
                            url: '/pagesPackage/staffList/staffList'
                        });
                    }
                } else {
                    app.globalData.putPreloadData(
                        'apply',
                        Promise.all([
                            getStaffInfoByCode({
                                request: JSON.stringify({
                                    staffCode: staffCode
                                })
                            }),
                            getCustomerUserInfo()
                        ])
                    );
                    app.globalData.query = {};
                    uni.navigateTo({
                        url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${staffCode}&source=${this.source}`
                    });
                }
            });
        },

        touchmove() {
            // console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style lang="scss" scoped>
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
		.courier-btn {
			width: 335rpx;
			height: 80rpx;
			font-size: 34rpx;
			font-weight: 400;
			color: #0659EE;
			padding: 0;
			margin: 0;
			line-height: 74rpx;
			border-radius: 8rpx;
			border: 1rpx solid #0659EE;
		}
		.eface-btn {
			width: 335rpx;
			font-size: 34rpx;
			height: 80rpx;
			font-weight: 400;
			color: #FFFFFF;
			padding: 0;
			margin: 0;
			line-height: 74rpx;
			border-radius: 8rpx;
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
					border: 1rpx solid #E5E5E5;
				}
			}
		}
		.account-header {
			display: flex;
			align-items: center;
			padding: 20rpx 30rpx;
			border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
      .account-header-box{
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
			.account-icon {
				width: 60rpx;
				height: 60rpx;
			}
			.account-content {
				padding-left: 20rpx;
				width: calc(100% - 80rpx);
				.account-company {
					font-size: 28rpx;
					font-weight: 500;
					color: #333333;
				}
				.account-detail {
					display: flex;
					align-items: center;
					justify-content: space-between;
					.account-companyId {
						font-size: 26rpx;
						font-weight: 400;
						color: #999999;
					}
					.account-count {
						font-size: 26rpx;
						font-weight: 400;
						color: #333333;
            display: flex;
            flex-direction: column;
            align-items: center;
					}
          .account-box{
            display: flex;
            align-items: center;
          }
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
    width: 90%;
    margin: 10px auto;
    background-color: #fff;
    border-radius: 10px;
}

.PrinterTotol > text {
    display: block;
    border-bottom: 1px solid #d9d9d9;
    padding: 15px 0;
    text-align: center;
    font-size: 15px;
}

.PrinterTotol > text:active {
    opacity: 0.7;
}

.PrinterTotol > text:last-child {
    border-bottom: 0px;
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
.cooperation{
  margin-left: 5rpx;
  font-size:20rpx;
    .teamwork{
      background-color: rgba(82, 196, 26, 0.1);
      padding:5rpx;
      border-radius: 14rpx 0 14rpx 0;
      color: #52C41A;

    }
  .forbidden{
    background-color: rgba(245, 36, 45, 0.1);
    padding:5rpx;
    border-radius: 14rpx 0 14rpx 0;
    color: #F5242D;
  }
}
</style>
