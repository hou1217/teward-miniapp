<template>
    <block>
        <view class="container">
			<view class="search-zone" v-if="search">
				<view class="search-inner" :class="searchValue ? 'hasInput' : ''">
					<image class="searchImage" src="/static/pages/images/searchImage@3x.png"></image>
					<input type="text" class="searchInput"
							confirm-type="search"
                            placeholder-class="placeholder24"
                            @input="onInput"
                            @confirm="startSearch"
							v-model.trim="searchValue" :placeholder="normal" />
<!-- 					<image mode="widthFix" class="scanImage" @tap.stop="getOrderNumByCode" src="/static/pages/images/boldScan.png"></image> -->
				</view>
				<text class="search-cancel" v-if="searchValue"  @tap="onClearSearch">取消</text>
			</view>
            <view v-if="!focus" class="box1">
<!--                <view class="search_box" v-if="search" @tap="onSearch">
                    <image class="search" src="/static/pages/images/search2.png"></image>
                </view> -->
                <view class="select-btn-list search-header" v-if="curr !== -1 && hidden_time">
                    <!-- <button catchtap="searchBlock" class="day _day {{curr === index ? 'curr' : ''}} {{index === timeBlock.length -1 ? 'last' : ''}}" wx:for="{{timeBlock}}" wx:key="{{index}}" data-ind="{{index}}">{{item}}</button> -->
                    <button
                        @tap.stop.prevent="searchBlock"
                        :class="'searchBtn ' + (curr === index ? 'curr' : '') + ' ' + (index === timeBlock.length - 1 ? 'last' : '')"
                        :data-ind="index"
                        v-for="(item, index) in isBill ? timeBlockForBill : timeBlock"
                        :key="index"
                    >
                        {{ item }}
                    </button>
                </view>
                <view v-if="curr === -1 && hidden_time" class="time_range" @tap.stop.prevent="onTime">{{ start_time }} — {{ end_time }}</view>
                <button @tap.stop.prevent="onTime" class="image">
                    <view class="image_text">筛选</view>
                    <image class="image_arrow" :src="hidden ? '/static/pages/images/arrow_top.png' : '/static/pages/images/arrow_down.png'"></image>
                </button>
            </view>

            <form @reset="formReset" v-if="focus">
                <view :class="'box2 ' + (time ? '_box2' : '')" :animation="animation.b">
                    <view class="box">
                        <input
                            :class="'input ' + (isSearch ? '_input' : '')"
                            :adjust-position="false"
                            :placeholder="normal"
                            :focus="focus"
							v-model.trim="searchValue"
                            confirm-type="search"
                            placeholder-class="placeholder24"
                            @input="onInput"
                            @confirm="startSearch"
                        />
                        <button class="img-box1" @tap.stop.prevent="startSearch">
                            <icon class="img1" type="search" size="18"></icon>
                        </button>
                        <button class="img-box2" v-if="isSearch" formType="reset">
                            <icon class="img2" type="clear" size="18"></icon>
                        </button>
                    </view>
                    <button class="img-box2 cancel" v-if="time" id="1" formType="reset" @tap="onCancelSearch">取消</button>
                </view>
            </form>

            <view v-if="!hidden_time">
                <view :class="search ? 'mask' : 'mask2'" @touchmove.stop.prevent="catchtouchmove" @tap="onClose"></view>
                <view :class="'content ' + (show_time ? 'show_active' : '') + (search ? '' : ' no_search')">
					<view class="shaixuan">
						<button @tap.stop.prevent="onClose" class="shaixuan-image">
						    <view class="image_text">筛选</view>
						    <image class="image_arrow" src="/static/pages/images/arrow_top.png"></image>
						</button>
					</view>
                    <view class="item shopBox">
                        <view class="text">下单时间</view>
						<view class="select-btn-list">
						    <!-- <button catchtap="searchBlock" class="day _day {{curr === index ? 'curr' : ''}} {{index === timeBlock.length -1 ? 'last' : ''}}" wx:for="{{timeBlock}}" wx:key="{{index}}" data-ind="{{index}}">{{item}}</button> -->
						    <button
						        @tap.stop.prevent="searchInlineBlock"
						        :class="'searchBtn ' + (curr === index ? 'curr' : '') + ' ' + (index === timeBlock.length - 1 ? 'last' : '')"
						        :data-id="index"
						        v-for="(item, index) in isBill ? timeBlockForBill : timeBlock"
						        :key="index"
						    >
						        {{ item }}
						    </button>
						</view>
<!--                        <button
                            @tap.stop.prevent="searchInlineBlock"
                            :class="'day1 _day1 ' + (curr === index ? 'curr' : '') + ' ' + (index === timeBlock.length - 1 ? 'last' : '')"
                            :data-id="index"
                            v-for="(item, index) in isBill ? timeBlockForBill : timeBlock"
                            :key="index"
                        >
                            {{ item }}
                        </button> -->

                        <view class="picker_box">
							<uni-calendar ref="calendar" :clearDate="false" class="uni-calendar--hook" :range="true" :startDate="minDate"
				:endDate="maxDate" @change="dateChange" />
                            <!-- <view :class="'picker_time ' + (start_time ? 'blue' : '')" :data-time="true" @tap.stop.prevent="onStart_End('true')">
                                {{ start_time ? start_time : '开始时间' }}
                            </view>
                            <text class="picker_line">—</text>
                            <view :class="'picker_time ' + (end_time ? 'blue' : '')" :data-time="false" @tap.stop.prevent="onStart_End('false')">
                                {{ end_time ? end_time : '结束时间' }}
                            </view> -->
                        </view>
                        <view v-if="shopList.length > 1 && shopVisible">
							<view class="shop-header">
								<view class="text">店铺名称</view>
								<view class="add-shop" @tap="addShop">
									<image mode="aspectFit" class="add-icon" src="https://fscdn.zto.com/fs8/M05/C5/10/CgRUnWOIReeACa4-AAAEhqnyEF8305.png"></image>
									<text>添加店铺</text>
								</view>
							</view>

                            <button
                                :class="'day1 _day1 shopListClass ' + (curr_shop.includes(index) ? 'curr' : '')"
                                style="width: 220rpx; height: 110rpx; line-height: 40rpx"
                                :id="index"
								:disabled="item.disabled"
                                @tap.stop.prevent="searchShop"
                                v-for="(item, index) in shopList"
                                :key="index"
                            >
							<view class="shop-info">
								<image mode="aspectFit" :src="item.shopLogoForApp" class="shop-icon"></image>
								<view class="shop-detail">
									<view class="shopPaltformName">{{ item.paltformName }}</view>
									<view class="shopName">{{ item.shopName }}</view>
								</view>
							</view>

                            </button>
                        </view>

                        <view v-if="showRelated">
                            <view class="text">关联信息</view>
                            <button :class="'day1 _day1 shop ' + (proxyStatus === 0 ? 'curr' : '')" :data-proxy="0" @tap.stop.prevent="searchAgentInfo">无关联信息</button>
                            <button :class="'day1 _day1 shop ' + (proxyStatus === 1 ? 'curr' : '')" :data-proxy="1" @tap.stop.prevent="searchAgentInfo">代理提交的</button>
                            <button :class="'day1 _day1 shop submintSupplier ' + (proxyStatus === 2 ? 'curr' : '')" :data-proxy="2" @tap.stop.prevent="searchAgentInfo">
                                提交给供货商的
                            </button>
                        </view>
                    </view>

                    <view class="bottom">
						<view class="select-date">已选：{{start_time}} ～ {{end_time}}</view>
						<view class="btn">
							<view class="reset" @tap="onReset">重置</view>
							<view class="complete" @tap="onTrue_Filter">完成</view>
						</view>
                    </view>
                </view>
            </view>

            <!-- 日历 -->
            <view v-if="!hidden_calendar" class="dateBox">
                <view class="mask_calendar" @tap.stop.prevent="onClose_Calendar"></view>
                <view :class="'calendar ' + (show_calendar ? 'calendar_active' : '')">
                    <view class="ope">
                        <view class="ope_false" @tap.stop.prevent="onClose_Calendar">取消</view>
                        <view class="time_type">{{ calendar_title ? '选择开始时间' : '选择结束时间' }}</view>
                        <view class="ope_true" @tap.stop.prevent="onTrue_Calendar">确定</view>
                    </view>
                    <view class="week" v-for="(item, index) in weeks" :key="index">{{ item }}</view>
                    <scroll-view :scroll-y="true" class="months_box">
                        <view class="month">
                            <view class="left" @tap.stop.prevent="onLeft">
                                <image class="arrow_l" src="/static/pages/images/larrow.png"></image>
                            </view>
                            {{ year }}年{{ month }}月
                            <view v-if="year === curr_year && month === curr_month" class="right">
                                <image class="arrow_r" src="/static/pages/images/left-arrow.png"></image>
                            </view>
                            <view v-else class="right" @tap.stop.prevent="onRight">
                                <image class="arrow_r" src="/static/pages/images/larrow.png"></image>
                            </view>
                        </view>
                        <block v-for="(item, index) in months" :key="index">
                            <view class="days" :style="index == 0 ? 'margin-left:' + marLet + 'rpx;' : ''" :data-index="item" @tap.stop.prevent="selectDay">
                                <view
                                    :class="
                                        (calendar_title && start_month === month && start === item ? 'start' : '') +
                                        ' ' +
                                        (!calendar_title && end_month === month && end === item ? 'end' : '') +
                                        ' ' +
                                        (year === curr_year && month === curr_month && item === curr_day ? 'curr_day' : '') +
                                        ' ' +
                                        (item > curr_day && year === curr_year && month === curr_month ? 'gray' : '')
                                    "
                                >
                                    {{ year === curr_year && month === curr_month && item === curr_day ? '今天' : item }}
                                </view>
                            </view>
                        </block>
                    </scroll-view>
                </view>
            </view>
        </view>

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
    </block>
</template>

<script>
import vanPopup from '../../../components/popup/index';
import regeneratorRuntime from '../../../libs/regenerator';
import { getShopsData } from '../../../service/interface';
import { wxGetUserInfo, setBuriedPoint, miniappLogin, login, wxLogin, onlineAuthShopApi } from '../../../utils/service';
import { yearMonthDay, getMonthDays, formatDate } from '../../../utils/util';
const app = getApp();
export default {
    components: {
        vanPopup
    },
    data() {
        return {
            focus: false,
            curr: 1,
            curr_shop: [],
            timeBlock: ['昨天', '今天', '近7天', '近1个月'],
            timeBlockForBill: ['昨天', '上周', '上月'],

            date: {
                before: '2016-09-01',
                after: '2017-12-20'
            },

            endTime: '',
            afterStart: '2015-09-01',
            index: 0,
            shopName: [],

            //  被选择的店铺
            shopId: [],

            //  被选择的店铺ID
            shopIdList: [],

            shopList: [],
            select_time: 0,
            start_time: '',
            end_time: '',
            start_month: 0,
            start_year: 0,
            end_month: 0,
            end_year: 0,
            hidden_time: true,
            show_time: false,
            hidden_calendar: true,
            show_calendar: false,
            calendar_title: true,
            weeks: ['日', '一', '二', '三', '四', '五', '六'],
            months: [],
            start: 0,
            end: 0,
            year: 2018,
            month: 9,
            select_month: 0,
            curr_year: 2018,
            curr_month: 9,
            curr_day: 8,
            first_week: 6,
            last_day: 0,

            // 关联信息 0 无关联信息，1：代理提交的，2提交给供货商
            proxyStatus: '',

            animation: {
                a: '',
                b: ''
            },

            authVisible: false,
            isLogin: false,
            marLet: '',
            isSearch: false,
            searchValue: '',
            hidden: false,
			maxDate: formatDate(new Date(), '-', 'date'),
			minDate: '',
			paltformId: ''
        };
    },
    props: {
		inputSearchVisible: {
            type: Boolean,
            default: true
        },
        searchJump: {
            type: Boolean,
            default: false
        },
        search: {
            type: Boolean,
            default: false
        },
        onlySearch: {
            type: Boolean,
            default: false
        },
        value: {
            type: Object,
            default: () => ({})
        },
        normal: {
            type: String,
            default: '输入运单号/订单号/收件人/手机号查询'
        },
        circle: {
            type: String,
            default: '/static/pages/images/info_circle.png'
        },
        time: {
            type: Boolean,
            default: false
        },
        shopVisible: {
            type: Boolean,
            default: true
        },
        showRelated: {
            type: Boolean,
            default: true
        },
        isBill: {
            type: Boolean,
            default: false
        },
        from: {
            type: String,
            default: ''
        } // 来自哪个模块
    },
    // 生命周期函数，可以为函数，或一个在methods段中定义的方法名
    beforeMount: function () {
        const DATE = new Date();
        this.timeRange(DATE, 0, 1); // 默认查当天
    },
    moved: function () {},
    destroyed: function () {},
    methods: {
		// 添加店铺
		addShop: function() {
			if (!this.handleUserAuth()) {
				return;
			}
		
			uni.navigateTo({
				url: '/pagesPackage/center/page/addShop/addShop'
			});
		},
		getMinDate() {
			let time = new Date().getTime() - 24 * 60 * 60 * 1000 * 180;
			return formatDate(new Date(time), '-', 'date')
		},
		dateChange(e) {
			this.start_time = e.range.before || e.fulldate
			let time = new Date(this.start_time).getTime() - 24 * 60 * 60 * 1000 * 30;
			let maxtime = new Date(this.start_time).getTime() + 24 * 60 * 60 * 1000 * 30;
			if (maxtime > new Date().getTime()) {
				this.maxDate = formatDate(new Date(), '-', 'date')
			} else {
				this.maxDate = formatDate(new Date(maxtime), '-', 'date')
			}
			this.minDate = formatDate(new Date(time), '-', 'date')

			this.end_time = e.range.after
			this.date.before = e.range.before || e.fulldate
			this.date.after = e.range.after
		},
        onSearch: function () {
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                return;
            }

            if (this.searchJump) {
                this.$emit('search', {
                    detail: ''
                });
            } else {
                this.setData({
                    focus: true,
                    'animation.a': this.onAnimationTime('88rpx'),
                    'animation.b': this.onAnimationTime('0')
                });
            }
        },

        // 关联信息选择
        searchAgentInfo: function (e) {
            const proxyStatus = e.currentTarget.dataset.proxy;
            this.setData({
                proxyStatus: proxyStatus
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
                        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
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
                                            confirmColor: '#3B95FA',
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
                wxGetUserInfo();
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

        // 开始查询条件选择
        onTime: async function (e) {
            if (!this.handleUserAuth()) {
                return;
            }
			console.log(this.shopVisible)
            if (this.shopList.length === 0) {
                const list = await getShopsData('');
                list.shopList.shift();
                list.shopIdList.shift();
                this.setData({
                    shopList: list.shopList,
                    shopIdList: list.shopIdList
                });
				if (this.paltformId === 'TaoBao') {
					this.$nextTick(() => {
						this.shopList.forEach((item, i) => {
							if (this.shopId[0] !== item.shopId) {
								this.$set(item, 'disabled', true)
							} else {
								this.$set(item, 'disabled', false)
							}
						})
						console.log('this.shopList:', this.shopList)
					})
				}
            }

            if (this.shopList.length === 1) {
                this.setData({
                    shopName: this.shopList[0],
                    shopId: this.shopIdList[0]
                });
            }

            this.handleShop(this.shopId);

            if (this.hidden_time) {
                this.setData({
                    hidden_time: false
                });
                setTimeout(() => {
                    this.setData({
                        show_time: true
                    });
                }, 20);
            } else {
                this.onClose();
            }
        },

        // 选中店铺
        handleShop: function (shopId) {
            if (shopId && shopId.length > 0) {
				this.curr_shop = []
				this.shopName = []
				this.shopId = []
				for (let j = 0; j < shopId.length;j ++) {
					for (let i = 0; i < this.shopIdList.length; i++) {
					    if (this.shopIdList[i] === shopId[j]) {
							this.curr_shop.push(i)
							this.shopName.push(this.shopList[i].shopName)
							this.shopId.push(this.shopIdList[i])
					        // this.setData({
					        //     curr_shop: i,
					        //     shopName: this.shopList[i],
					        //     shopId: this.shopIdList[i]
					        // });
					        break;
					    }
					}
				}
            }
        },

        // 完成
        onTrue_Filter: function () {
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                return;
            }
			if ((this.date.before && (!this.date.after || this.date.after === '0-00-00')) || ((this.date.before === '0-00-00' || !this.date.before) && this.date.after)) {
				uni.showModal({
				    title: '提示',
				    content: '请补全开始时间和结束时间',
				    showCancel: false,
				    cancelColor: '#333333',
				    confirmColor: '#3B95FA'
				});
				return;
			}
            this.$emit('timeRange', {
                detail: {
                    beforeDate: this.date.before,
                    afterDate: this.date.after,
                    shopId: this.shopId,
                    shopName: this.shopName,
					platformId: this.paltformId,
                    curr: this.curr,
                    proxyStatus: this.proxyStatus
                }
            });
            this.onClose();
        },

        // 选择店铺
        searchShop: function (e) {
            const index = parseInt(e.currentTarget.id);

            if (this.curr_shop.includes(index)) {
                //如果已经选中，点击取消选中
				const i = this.curr_shop.findIndex(j => {
					return j === index
					})
					if (this.shopList[index].paltformId === 'TaoBao') {
						this.$nextTick(() => {
							this.shopList.forEach(item => {
								this.$set(item, 'disabled', false)
							})
						})

					}
				console.log('i', i)
				this.curr_shop.splice(i, 1)
				this.shopId.splice(i, 1)
				this.shopName.splice(i, 1)
				this.paltformId = ''
                // this.setData({
                //     curr_shop: -1,
                //     shopName: '',
                //     shopId: 0
                // });
            } else {
                console.log(e); //选中

				if (this.shopList[index].paltformId === 'TaoBao') {
					this.curr_shop = []
					this.paltformId = this.shopList[index].paltformId
					if (this.shopList[index].subscriptionExpireFlag) {
						uni.showModal({
							title: '温馨提示',
							content: `您的店铺【${this.shopList[index].shopName}】订购已过期，为了不影响订单同步等正常操作，请及时在淘宝服务市场续订（复制链接，在浏览器打开）`,
							showCancel: false,
							cancelColor: '#333333',
							cancelText: '我知道了',
							confirmColor: '#0659EE',
							confirmText: '复制授权链接',
							success: async (res) => {
								if (res.confirm) {
									uni.setClipboardData({
										data: this.shopList[index].subscriptionUrl
									});
								} else if (res.cancel) {
									// console.log('用户点击取消')
								}
							}
						});
					} else if (this.shopList[index].authorizationExpireFlag) {
						uni.showModal({
							title: '温馨提示',
							content: `您的店铺【${this.shopList[index].shopName}】授权已过期，为了不影响订单同步等正常操作，请及时授权（复制链接，在浏览器打开）`,
							showCancel: false,
							cancelColor: '#333333',
							cancelText: '我知道了',
							confirmColor: '#0659EE',
							confirmText: '复制授权链接',
							success: async (res) => {
								if (res.confirm) {
									uni.setClipboardData({
										data: this.shopList[index].authorizationUrl
									});
								} else if (res.cancel) {
									// console.log('用户点击取消')
								}
							}
						});
					}
					this.shopName = []
					this.shopId = []
					this.shopName.push(this.shopList[index].shopName)
					this.shopId.push(this.shopIdList[index])
					this.curr_shop.push(index)
					this.$nextTick(() => {
						this.shopList.forEach((item, i) => {
							console.log(item, i)
							if (index !== i) {
								this.$set(item, 'disabled', true)
							}
						})
					})
				} else {
					this.curr_shop.push(index)
					this.shopName.push(this.shopList[index].shopName)
					this.shopId.push(this.shopIdList[index])
				}


                // this.setData({
                //     curr_shop: index,
                //     shopName: this.shopList[index].shopName,
                //     shopId: this.shopIdList[index]
                // });
            }
			console.log('curr_shop:', this.curr_shop)
        },

        // 选择时间按钮
        searchBlock: function (e) {
            let index = 1;

            if (e.detail) {
                if (e.detail && !/^[0,1,2,3]{1}$/.test(e) && e !== -1) {
                    index = parseInt(e.currentTarget.dataset.ind);
                } else {
                    index = e;
                    const temp = uni.getStorageSync('searchTime');
                    this.setData({
                        shopName: temp.shopName
                    });
                }
            } else {
                index = e.curr;
            }
			console.log('paltformId:', uni.getStorageSync('paltformId'))
            if (e.shopId || uni.getStorageSync('shopId')) {
                this.setData({
                    shopId: e.shopId || [uni.getStorageSync('shopId')],
					paltformId: uni.getStorageSync('paltformId') || '',
                });
                uni.removeStorageSync('shopId');
				uni.removeStorageSync('paltformId');
            }

            this.setData({
                curr: index
            });
			
			
            if (e.before) {
                this.setData({
                    start_time: Number(e.before.slice(5, 7)) + '月' + Number(e.before.slice(8, 10)) + '日',
                    end_time: Number(e.after.slice(5, 7)) + '月' + Number(e.after.slice(8, 10)) + '日',
                    start_month: Number(e.before.slice(5, 7)),
                    end_month: Number(e.after.slice(5, 7)),
                    start: Number(e.before.slice(8, 10)),
                    end: Number(e.after.slice(8, 10)),
                    start_year: Number(e.before.slice(0, 4)),
                    end_year: Number(e.after.slice(0, 4)),
                    date: {
                        ...this.date,
                        before: Number(e.before.slice(0, 4)) + '年' + Number(e.before.slice(5, 7)) + '月' + Number(e.before.slice(8, 10)) + '日',
                        after: Number(e.after.slice(0, 4)) + '年' + Number(e.after.slice(5, 7)) + '月' + Number(e.after.slice(8, 10)) + '日'
                    }
                });
            }

            if (this.isBill && index != 0) {
                //对账单上月上周时间处理
                this.timeRangeForBill(index);
            } else {
                const tag = index === 0 ? 1 : index === 1 ? 0 : index === 2 ? 6 : 29;
                this.timeRange(new Date(), tag, index);
            }

            this.$emit('timeRange', {
                detail: {
                    beforeDate: this.date.before,
                    afterDate: this.date.after,
                    shopId: this.shopId,
                    shopName: this.shopName,
					platformId: this.paltformId,
                    curr: this.curr,
                    proxyStatus: this.proxyStatus
                }
            });
        },

        // 选择筛选里面的时间按钮
        searchInlineBlock: function (e) {
            const index = e.currentTarget.dataset.id;
            this.setData({
                curr: index,
                start_time: '',
                end_time: '',
                start_month: 0,
                end_month: 0,
                start: 0,
                end: 0
            });

            if (this.isBill && index != 0) {
                //对账单上月上周时间处理
                this.timeRangeForBill(index);
            } else {
                const tag = index === 0 ? 1 : index === 1 ? 0 : index === 2 ? 6 : 29;
                this.timeRange(new Date(), tag, index);
            }
        },

        // 选择开始、结束时间
        onStart_End: function (time) {
            this.setData({
                hidden_calendar: false,
                calendar_title: time === 'true' ? true : false
            });
            this.dataTime();
            this.judge_last_day_and_first_week(this.year, this.month);
            this.getMonths();
            setTimeout(() => {
                this.setData({
                    show_calendar: true
                });
            }, 20);
        },

        // 选定时间
        onTrue_Calendar: function () {
            if ((this.calendar_title && this.start_month === 0) || (!this.calendar_title && this.end_month === 0)) {
                this.onClose_Calendar();
                return;
            }

            this.setData({
                start_time: this.calendar_title ? this.start_month + '月' + this.start + '日' : this.start_time,
                end_time: !this.calendar_title ? this.end_month + '月' + this.end + '日' : this.end_time,
                date: {
                    before: this.start_year + '-' + (this.start_month < 10 ? '0' + this.start_month : this.start_month) + '-' + (this.start < 10 ? '0' + this.start : this.start),
                    after: this.end_year + '-' + (this.end_month < 10 ? '0' + this.end_month : this.end_month) + '-' + (this.end < 10 ? '0' + this.end : this.end)
                }
            });

            if (this.start_time && this.end_time) {
                this.setData({
                    curr: -1
                });
            }

            this.onClose_Calendar();
        },

        // 选择某一天
        selectDay: function (e) {
            const index = parseInt(e.currentTarget.dataset.index);
            const today = new Date(new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate()).getTime();
            const curr = new Date(this.year, this.month, index).getTime();
            const start = new Date(this.start_year, this.start_month, this.start).getTime();
            const end = new Date(this.end_year, this.end_month, this.end).getTime();

            if (curr - today > 0) {
                return;
            }

            if (this.calendar_title) {
                if (curr - end > 0 && this.end_year) {
                    uni.showModal({
                        title: '提示',
                        content: '开始时间不能超过结束时间',
                        showCancel: false,
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA'
                    });
                    return;
                }

                this.setData({
                    start: index,
                    start_month: this.month,
                    start_year: this.year
                });
            } else {
                if (curr - start < 0 && this.start_year) {
                    uni.showModal({
                        title: '提示',
                        content: '开始时间不能超过结束时间',
                        showCancel: false,
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA'
                    });
                    return;
                }

                this.setData({
                    end: index,
                    end_month: this.month,
                    end_year: this.year
                });
            }

            console.log(this.from);

            if (
                new Date(this.end_year, this.end_month, this.end) - new Date(this.start_year, this.start_month, this.start) - 30 * 24 * 60 * 60 * 1000 > 0 &&
                this.start_year !== 0 &&
                this.from !== 'billManagement'
            ) {
                wx;
                uni.showModal({
                    title: '提示',
                    content: '时间范围超过30天',
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
                return;
            }

            if (
                new Date(this.end_year, this.end_month, this.end) - new Date(this.start_year, this.start_month, this.start) - 90 * 24 * 60 * 60 * 1000 > 0 &&
                this.start_year !== 0 &&
                this.from === 'billManagement'
            ) {
                wx;
                uni.showModal({
                    title: '提示',
                    content: '时间范围超过90天',
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
                return;
            }
        },

        // 点击蒙层关闭
        onClose: function () {
            this.setData({
                show_time: false
            });

            if (this.start_time === '' || this.end_time === '') {
                this.setData({
                    start_time: '',
                    end_time: '',
                    start: 0,
                    start_year: 0,
                    start_month: 0,
                    end: 0,
                    end_year: 0,
                    end_month: 0
                });
            }

            setTimeout(() => {
                this.setData({
                    hidden_time: true
                });
            }, 300);
        },

        // 关闭日历
        onClose_Calendar: function () {
            this.setData({
                show_calendar: false
            });
            setTimeout(() => {
                this.setData({
                    hidden_calendar: true
                });

                if (this.calendar_title) {
                    this.onStart_End({
                        currentTarget: {
                            dataset: {
                                time: 'false'
                            }
                        }
                    });
                }
            }, 300);
        },

        // 取消检索
        onCancelSearch: function (e) {
            this.$emit('cancelSearch');
        },

        // 筛选中的搜索
        onSelectSearch: function () {
            this.onClose();
            this.onSearch();
        },

        // 处理时间范围
        timeRange: function (DATE, day, index) {
            let _before = '';
            let _after = '';
            let date = new Date(DATE.getTime() - day * 24 * 60 * 60 * 1000);
            _before = yearMonthDay(date);

            if (index === 0 || index === 1) {
                _after = yearMonthDay(date);
            } else {
                _after = yearMonthDay(DATE);
            }

            this.setData({
                date: {
                    before: _before,
                    after: _after
                }
            }); // 缓存中的时间

            if (index === -1) {
                const temp = uni.getStorageSync('searchTime');
                this.setData({
                    date: {
                        before: temp.before,
                        after: temp.after
                    }
                });
            }
        },

        //对账单时间处理
        timeRangeForBill(index) {
            var now = new Date(); //当前日期

            var nowDayOfWeek = now.getDay(); //今天本周的第几天

            var nowDay = now.getDate(); //当前日

            var nowMonth = now.getMonth(); //当前月

            var nowYear = now.getYear(); //当前年

            if (nowYear < 2000) {
                nowYear += 1900;
            } else {
                nowYear += 0;
            } //

            var lastMonthDate = new Date(); //上月日期

            lastMonthDate.setDate(1);
            lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);
            var lastYear = lastMonthDate.getYear();
            var lastMonth = lastMonthDate.getMonth();
            var weekStartDate = new Date(nowYear, nowMonth, nowDay - nowDayOfWeek - 7);
            var weekEndDate = new Date(nowYear, nowMonth, nowDay - nowDayOfWeek - 1);
            var lastMonthStartDate = new Date(nowYear, lastMonth, 1);
            var lastMonthEndDate = new Date(nowYear, lastMonth, getMonthDays(nowYear, lastMonth));

            if (index == 1) {
                this.setData({
                    date: {
                        before: yearMonthDay(weekStartDate),
                        after: yearMonthDay(weekEndDate)
                    }
                });
            } else if (index == 2) {
                this.setData({
                    date: {
                        before: yearMonthDay(lastMonthStartDate),
                        after: yearMonthDay(lastMonthEndDate)
                    }
                });
            }
        },

        // 阻止滑动
        catchtouchmove: function () {
            return;
        },

        dataTime: function () {
            const date = new Date(); // 获取现今年份

            let year = date.getFullYear(); // 获取现今月份

            let month = date.getMonth() + 1; // 获取今日日期

            let curr_day = date.getDate();
            this.setData({
                year: year,
                month: month,
                curr_year: year,
                curr_month: month,
                curr_day: curr_day
            });
        },

        judge_last_day_and_first_week: function (year, month) {
            // 最后一天是几号
            let lastDay = new Date(year, month, 0);
            let last_day = lastDay.getDate(); // 第一天是星期几

            let firstDay = new Date(year, month - 1, 1);
            let first_week = firstDay.getDay();
            this.setData({
                last_day: last_day,
                first_week: first_week
            });
        },

        //根据得到今月的最后一天日期遍历 得到所有日期
        getMonths: function () {
            let months = [];

            for (var i = 1; i < this.last_day + 1; i++) {
                months.push(i);
            }

            this.setData({
                months: months,
                marLet: ((uni.getSystemInfoSync().windowWidth * 2) / 7) * this.first_week
            });
        },

        // 前一月
        onLeft: function () {
            this.setData({
                month: this.month === 1 ? 12 : this.month - 1,
                year: this.month === 1 ? this.year - 1 : this.year
            });
            this.judge_last_day_and_first_week(this.year, this.month);
            this.getMonths();
        },

        // 后一月
        onRight: function () {
            this.setData({
                month: this.month === 12 ? 1 : this.month + 1,
                year: this.month === 12 ? this.year + 1 : this.year
            });
            this.judge_last_day_and_first_week(this.year, this.month);
            this.getMonths();
        },

        // 重置
        onReset: function () {
            this.setData({
                start_time: '',
                end_time: '',
                start: 0,
                start_year: 0,
                start_month: 0,
                end: 0,
                end_year: 0,
                end_month: 0,
                curr_shop: [],
                shopName: [],
                shopId: [],
                curr: 1,
                proxyStatus: '',
				maxDate: formatDate(new Date(), '-', 'date'),
				minDate: ''
            });
			this.$nextTick(() => {
				this.shopList.forEach(item => {
					this.$set(item, 'disabled', false)
				})
			})
			this.paltformId = ''

            this.timeRange(new Date(), 0, 1);
			this.$refs.calendar.cale.cleanMultipleStatus()
            uni.removeStorageSync('shopId');
        },

        // 重置搜索信息
        formReset: function (e) {
            this.setData({
                focus: false,
                isSearch: false,
                searchValue: ''
            });

            if (e.detail.target.id === '1') {
                // 取消
                this.setData({
                    'animation.a': this.onAnimationTime('0'),
                    'animation.b': this.onAnimationTime('-92rpx')
                });
            }

            this.$emit('searchValue', {
                detail: this.searchValue
            });
        },

        // 输入搜索信息
        onInput: function (e) {
            this.setData({
                isSearch: e.detail.value ? true : false
            });
        },

        // 点击右下角搜索或者失去焦点时开始查询
        startSearch: function (e) {
			this.onClose();
            this.$emit('searchValue', {
                detail: this.searchValue
            });
        },
		onClearSearch: function (e) {
			this.searchValue = ''
			this.onClose();
            this.$emit('searchValue', {
                detail: this.searchValue
            });
        },
        // 动画
        onAnimationTime: function (top) {
            let animation = uni.createAnimation({
                duration: 300,
                timingFunction: 'ease-in-out'
            });
            animation.top(top).step();
            return animation.export();
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style scoped lang="scss">
	.shop-info {
		display: flex;
		align-items: flex-start;
		padding: 8rpx;
		.shop-icon {
			width: 32rpx;
			height: 32rpx;
			margin-top: 4rpx;
		}
		.shop-detail {
			padding-left: 8rpx;
		}
	}
	.shop-header {
		display: flex;
		align-items: center;
		padding-bottom: 30rpx;
		.text {
			margin: 0;
		}
		.add-shop {
			padding-left: 16rpx;
			font-size: 24rpx;
			color: #0659EE;
			display: flex;
			align-items: center;
			.add-icon {
				width: 24rpx;
				height: 24rpx;
				margin-right: 8rpx;
			}
		}
	}
	.shaixuan {
		text-align: right;
		background-color: #fff;
		height: 88rpx;
		position: relative;
		.shaixuan-image {
			position: absolute;
			width: 110rpx;
			height: 88rpx;
			right: 0;
			top: 0;
			background-color: #fff;
			font-size: 26rpx;
			padding: 0;
			color: #000;
			&::after {
				border: none;
			}
		}
	}
	.select-btn-list {
		display: flex;
		align-items: center;
		width: calc(100% - 100rpx);
		.searchBtn {
			width: 130rpx;
			height: 60rpx;
			line-height: 58rpx;
			text-align: center;
			font-size: 24rpx;
			font-weight: 500;
			color: #333;
			padding: 0;
			border-radius: 30rpx;
			&::after {
				border: none;
			}
			&.curr {
				color: #3B95FA;
				background-color: #EAF4FF;
			}
		}
	}

	.search-zone {
		background-color: #3B95FA;
		padding: 15rpx 20rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		.search-cancel {
			color: white;
		}
		.search-inner {
			position: relative;
			width: 100%;
			&.hasInput {
				width: 87%;
			}
			.searchImage {
				position: absolute;
				top: 20rpx;
				left: 30rpx;
				width: 30rpx;
				height: 30rpx;
			}
			.searchInput {
				border-radius: 36rpx;
				border: 2rpx solid #3b95fa;
				height: 68rpx;
				padding-left: 70rpx;
				font-size: 28rpx;
				background-color: #F7F7F7;
			}
			.scanImage {
				position: absolute;
				top: 6rpx;
				right: 20rpx;
				width: 60rpx;
				z-index: 1000;
			}
		}
	}
	.shopListClass {
		margin-bottom: 10rpx;
	}
.container {
    position: relative;
    z-index: 30;
    background-color: #fff;
    box-sizing: border-box;
    border-bottom: 1px solid #e6e6e6;
}
.shopPaltformName {
    color: #333333;
	font-size: 26rpx;
	font-weight: 500;
	text-align: left;
}
.curr .shopPaltformName {
    color: #3b95fa;
}
.popup {
    background: rgba(0, 0, 0, 0) !important;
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

.box {
    border-radius: 10rpx;
    position: relative;
    background-color: #fff;
}

.box1 {
    z-index: 30;
    height: 88rpx;
    background-color: #fff;
    padding: 12rpx 30rpx 12rpx 30rpx;
    overflow: hidden;
    box-sizing: border-box;
	position: relative;
}

._box1 {
    padding-left: 96rpx;
}

._box2 {
    top: -96rpx;
    padding: 14rpx 100rpx 14rpx 30rpx;
}

.input {
    height: 64rpx;
    line-height: 64rpx;
    font-size: 28rpx;
    padding: 0 0 0 80rpx;
}

._input {
    padding: 0 80rpx;
}

.search_box {
    position: absolute;
}

.search_box {
    position: absolute;
    left: 0;
    top: 0;
    width: 96rpx;
    height: 100%;
    vertical-align: top;
}

.search {
    position: absolute;
    top: 50%;
    left: 50%;
    margin: -20rpx 0 0 -20rpx;
    width: 40rpx;
    height: 40rpx;
}

.dateBox {
    height: 100%;
    position: relative;
    z-index: 99999;
}

.day1,
.day {
    display: inline-block;
    text-align: center;
    margin-right: 16rpx;
    padding-left: 0;
    padding-right: 0;
    font-size: 28rpx;
    color: #ccc;
    border: 1px solid #ccc;
    vertical-align: top;
    background-color: #fff;
}

.day1::after {
    border: none;
}

.day {
    width: 124rpx;
    height: 50rpx;
    line-height: 48rpx;
}

.day1 {
    width: 160rpx;
    height: 60rpx;
    line-height: 58rpx;
}

._day {
    margin-right: 16rpx;
}

._day1 {
    margin-right: 16rpx;
}

.time_range {
    color: #333;
    font-size: 32rpx;
    text-align: center;
    padding-right: 60rpx;
    padding-top: 6rpx;
}

.curr {
    color: #3b95fa;
    border-color: #3b95fa;
    background-color: #d8eafe;
}

.last {
    margin-right: 0;
}

.image {
    position: absolute;
    width: 110rpx;
    height: 88rpx;
    right: 0;
    top: 0;
    background-color: #fff;
    font-size: 26rpx;
    padding: 0;
    color: #000;
}

.day::after,
.image::after {
    border: none;
}

.image_text {
    line-height: 87rpx;
    margin-right: 10rpx;
}

.image_arrow {
    width: 18rpx;
    height: 11rpx;
}

.image_text,
.image_arrow {
    display: inline-block;
    vertical-align: middle;
}

/* 查询 */

.box3 {
    height: 100rpx;
    position: relative;
    margin-bottom: 30rpx;
    border-bottom: 1px solid #e6e6e6;
    box-sizing: border-box;
}

.bottom {
    width: 100%;
    border-top: 1px solid #e6e6e6;
	.select-date {
		text-align: center;
		color: #0659EE;
		font-size: 28rpx;
		padding: 24rpx 0;
	}
	.btn {
		padding: 0 58rpx 24rpx 58rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		.reset {
			color: #0659EE;
			background: #FFFFFF;
			border-radius: 43rpx;
			border: 2rpx solid #0659EE;
			padding: 20rpx 118rpx;
		}
		.complete {
			color: #FFFFFF;
			background: #0659EE;
			border-radius: 43rpx;
			padding: 20rpx 118rpx;
		}
	}
}

.picker_box {
    text-align: center;
    margin: 30rpx 0 50rpx 0;
}

.picker_time {
    width: 260rpx;
    font-size: 32rpx;
    color: #999;
    border-bottom: 1px solid #999;
}

.picker_line {
    font-size: 28rpx;
    color: #000;
    font-weight: bold;
    margin: 0 20rpx;
}

.picker_line,
.picker_time {
    display: inline-block;
    vertical-align: middle;
    line-height: 80rpx;
}

.content {
    position: fixed;
    left: 0;
    right: 0;
    top: 100rpx;
    z-index: 30;
    background-color: #fff;
    transform: translateY(-100%);
    transition: all 0.3s;
}
.no_search {
	top: 0;
}
.show_active {
    transform: translateY(0);
}

.item {
    padding-left: 30rpx;
    margin-bottom: 30rpx;
    font-size: 28rpx;
}

.text {
    margin: 0 0 30rpx 0;
    font-size: 28rpx;
    color: #333333;
    font-weight: bold;
    vertical-align: middle;
}

.current {
    color: #fff;
    background-color: #0f92f4;
    border: 1px solid #0f92f4;
}

.mask,
.mask_calendar {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.3);
}
.mask2 {
	position: fixed;
	right: 0;
	bottom: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background-color: rgba(0, 0, 0, 0.3);
}
.mask {
    top: 90rpx;
    z-index: 10;
}

.mask_calendar {
    top: 0;
    z-index: 20;
}

.calendar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 50;
    background-color: #fff;
    transition: all 0.3s;
    transform: translateY(100%);
}

.calendar_active {
    transform: translateY(0);
}

.ope {
    line-height: 80rpx;
    font-size: 28rpx;
    border-bottom: 1px solid #e6e6e6;
}

.days,
.week,
.time_type,
.ope_true,
.ope_false {
    display: inline-block;
    vertical-align: middle;
    text-align: center;
}

.shopBox {
    max-height: 600rpx;
    overflow: auto;
}

.shop {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    margin-bottom: 40rpx;
    width: 200rpx;
    height: 60rpx;
    line-height: 58rpx;
}
.shopName {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 166rpx;
	padding-top: 8rpx;
}

.ope_true,
.ope_false {
    width: 110rpx;
}

.ope_true {
    color: #3b95fa;
}

.ope_false {
    color: #666;
}

.time_type {
    color: #000;
    width: calc(100% - 220rpx);
}

.days,
.week {
    width: calc(100% / 7);
    color: #333;
    font-size: 22rpx;
    line-height: 60rpx;
}

.months_box {
    height: 422rpx;
}

.month {
    position: relative;
    line-height: 60rpx;
    width: calc(100% - 60rpx);
    margin: 0 30rpx;
    text-align: center;
    border-radius: 8rpx;
    color: #000;
    font-size: 24rpx;
    background-color: #f2f2f2;
}

.left,
.right {
    position: absolute;
    top: 0;
    width: 60rpx;
    height: 60rpx;
}

.left {
    left: 33%;
}

.right {
    right: 33%;
}

.arrow_l,
.arrow_r {
    position: absolute;
    top: 50%;
    left: 50%;
    margin: -15rpx 0 0 -12rpx;
    width: 24rpx;
    height: 30rpx;
}

.arrow_l {
    transform: rotate(180deg);
}

.blue,
.curr_day {
    color: #3b95fa;
}

.start,
.end {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    color: #fff;
    margin: 0 auto;
}

.start {
    background-color: #3b95fa;
}

.end {
    background-color: #ff8a00;
}

.gray {
    color: #ccc;
}

.img-box1,
.img-box2 {
    position: absolute;
    top: 50%;
    margin-top: -30rpx;
    width: 80rpx;
    height: 62rpx;
    border-radius: 30rpx;
    background-color: #fff;
}

.img-box1::after,
.img-box2::after,
.cancel::after {
    border: none;
}

.img-box1 {
    left: 0;
}

.img-box2 {
    right: 0;
}

.img1,
.img2 {
    position: absolute;
    top: 50%;
    left: 50%;
    margin: -18rpx 0 0 -18rpx;
}

.cancel {
    position: absolute;
    top: 50%;
    right: 10rpx;
    margin-top: -35rpx;
    width: 80rpx;
    height: 70rpx;
    line-height: 70rpx;
    text-align: center;
    font-size: 28rpx;
    color: #666;
    padding: 0;
    background-color: #f5f5f5;
}

.box2 {
    position: relative;
    background-color: #f5f5f5;
    height: 92rpx;
    box-sizing: border-box;
    overflow: hidden;
}

.submintSupplier {
    width: 220rpx;
}
</style>
