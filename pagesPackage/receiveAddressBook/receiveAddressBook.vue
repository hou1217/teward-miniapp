<template>
    <block>
        <!-- 顶部搜索栏 -->
        <search-bar id="search-bar" class="search-bar" @search="searchAddressBook" @cancel="searchAddressBook" :value="nameOrMobileOrAddress" />

        <view class="container pb100">
            <!-- 空白展示视图 -->
            <empty-address v-if="empty" />
            <view @touchmove="handleTouchMove" @touchstart="handleTouchStart" @touchend="handleTouchEnd">
                <!-- 当前选中的收件人姓名 -->
                <view class="checked-bar" :style="spread ? '' : 'height: 94rpx;'" v-if="checkedAddressList.length > 0 && mode == 1">
                    <view class="checked-list">
                        <text class="checked-list-item" v-for="(item, index) in checkedAddressList" :key="index">{{ item.name }}</text>
                    </view>
                    <image src="/static/pages/images/arrow-b.png" class="arrow" :style="spread ? 'transform:rotate(180deg);' : ''" @tap="spread" />
                </view>
                <!-- 当前选中的收件人姓名 -->

                <!-- 地址列表 -->
                <view style="background: #fff" v-for="(item, index) in addressList" :key="index">
                    <i-address
                        :mode="mode === 1 ? 2 : 1"
                        :data="item"
                        :line="index < addressList.length - 1"
                        @check="checkAddress(item, $event)"
                        @delete="deleteAddress(item)"
                        @edit="editAddress(item)"
                        :data-item="item"
                    />
                </view>
                <!-- 地址列表 -->
            </view>

            <!-- 未登录模块 -->
            <view class="noLoginBox" v-if="isLogin">
                <image src="/static/images/login_bck_ico.png" class="loginBckIco"></image>
                <view class="loginText">请登录后查看详情</view>
                <button class="btn240" type="primary" @tap="handleUserAuth">登录</button>
            </view>

            <!-- 同步中通快递公众号地址簿 -->
            <view class="sync-address" @tap.stop.prevent="syncAddress">
                <i-icon type="refresh" :size="46" color="#0659EE" />
                <text>同步中通快递公众号地址簿</text>
            </view>
        </view>

        <!-- 如果用户是第一次勾选收件人项，则显示该提示信息 -->
        <view class="spring spring-tip" v-if="checkedAddressList.length > 0 && isFirst">可添加多个收件人</view>

        <!-- 底部功能按钮 -->
        <view class="new" v-if="mode != 8 && mode != 9">
            <!-- 如果没有勾选的收件人地址，则显示“新建收件人地址”按钮 -->
            <view class="btn new-btn" @tap="newAddress" v-if="checkedAddressList.length <= 0">新建收件人地址</view>
            <!-- 如果有勾选的收件人地址。则显示“确定”按钮 -->
            <view class="btn confirm-btn" @tap="onConfirm" v-else>确定（{{ checkedAddressList.length }}）</view>
        </view>

        <!-- 同步地址薄验证弹框 -->
        <van-popup :show="syncAddressVisible" customClass="sync-popup" custom-class="sync-popup">
            <view class="sync-popup-content">
                <text class="title">同步地址簿</text>
                <view class="cell">
                    <image src="/static/pages/images/mobile.png" />
                    <input type="number" v-model="mobile" placeholder="请输入手机号" placeholder-style="color: #999; font-size: 30rpx;"/>
                    <i-icon v-if="mobile" type="delete_fill" :size="46" color="#d9d9d9" @tap.native.stop.prevent="onClear" />
                </view>
                <view class="cell">
                    <image src="/static/pages/images/captcha.png" />
                    <input v-model="captchaCode" maxlength="6" placeholder="请输入图片验证码" placeholder-style="color: #999; font-size: 30rpx;"/>
                    <image :src="codeImage" class="codeImage" @tap="changeCodeImage"></image>
                </view>
                <view class="cell">
                    <image src="/static/pages/images/captcha.png" />
                    <input type="number" v-model="captcha" maxlength="6" placeholder="请输入验证码" placeholder-style="color: #999; font-size: 30rpx;"/>
                    <view v-if="canGetCaptcha" class="captcha" @tap.stop.prevent="getCaptcha">获取验证码</view>
                    <view v-else class="captcha disable">{{ clock }}s</view>
                </view>
                <view class="opt">
                    <button type="default" @tap.stop.prevent="closeSyncAddress">取消</button>
                    <button v-if="!synching" type="default" style="color: #0659EE" @tap.stop.prevent="confirmSyncAddress">确认</button>
                    <button v-else>
                        <image style="width: 30rpx; height: 30rpx" src="/static/pages/images/loading.gif" />
                    </button>
                </view>
            </view>
        </van-popup>

        <!-- 获取用户信息（微信接口）授权引导弹窗 -->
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
import emptyAddress from '../../components/emptyAddressBook/emptyAddressBook';
import searchBar from '../../components/search/search';
import iAddress from '../../components/address/address';
import iIcon from '../../components/icon/index';
import vanPopup from '../../components/popup/index';
import {
	deleteAddressList,
	pageAddress,
    getReceiverAddess,
    deleteReceiverAddess,
    sendLoginOrRegisterSmsVerifyCode,
    loginOrRegisterBySmsVerifyCode,
    syncWeChatAddress,
    getCaptchaImage,
    wxGetUserInfo,
    setBuriedPoint,
    miniappLogin,
    login,
    wxLogin
} from '../../utils/service.js';
import { isBlank, isMobile, isMobileOrTel, changeTel } from '../../utils/util';
const app = getApp();
export default {
    components: {
        emptyAddress,
        searchBar,
        iAddress,
        iIcon,
        vanPopup
    },
    data() {
        return {
            checkedAddressList: [],

            // 用户选中的收件人地址列表
            addressList: [],

            // 收件人地址列表
            pageNumber: 1,

            pageCount: 1,
            pageSize: 30,

            // 单页加载数据
            nameOrMobileOrAddress: '',

            // 检索关键字

            /**
             * 1-从新建订单进入，2-从我的进入
             */
            mode: 2,

            /**
             * 是否是第一次使用收件人地址簿
             */
            isFirst: true,

            bottomVisible: true,
            lastY: 0,
            currentGesture: 0,

            /**
             * 选中的地址簿，展开还是收缩
             */
            spread: false,

            /**
             * 同步地址簿弹框状态
             */
            syncAddressVisible: false,

            /**
             * 是否正在同步地址簿
             */
            synching: false,

            /**
             * 是否可以获取验证码
             */
            canGetCaptcha: true,

            clock: 59,
            mobile: '',
            captcha: '',
            empty: false,
            codeImage: '',

            // 图片验证
            captchaCode: '',

            // 图片验证码
            captchaCodeId: '',

            // 图片验证码的id
            isLogin: false,

            authVisible: false,
            receiveAddress: '',
            hasReceiveAddress: false,
            receive: ''
        };
    },
    /**
     * 监听页面加载
     */
    onLoad: function (options) {
        console.log(options);
        this.setData({
            isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true,
            isFirst: !uni.getStorageSync('firstReceiveAddressBook'),
            mode: options.mode ? parseInt(options.mode) : 2,
            mobile: app.globalData.mobile ? app.globalData.mobile : ''
        });

        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
            return;
        }

        this.changeCodeImage();
    },
    /**
     * 监听页面显示
     */
    onShow: function () {
        this.onShowClone3389();
    },
    /**
     * 监听用户下拉动作
     */
    onPullDownRefresh: function () {
        uni.stopPullDownRefresh();

        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
            return;
        }

        this.onShowClone3389({});
    },
    /**
     * 页面触底处理事件
     */
    onReachBottom: function () {
        if (this.pageNumber > this.pageCount) {
            return;
        }

        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
            return;
        }

        this.getReceiveAddress();
    },
    methods: {
        /**
         * 监听页面显示
         */
        onShowClone3389: function () {
            // 初始化查询条件
            this.setData(
                {
                    nameOrMobileOrAddress: '',
                    pageNumber: 1,
                    pageCount: 1,
                    pageSize: 30,
                    checkedAddressList: [],
                    addressList: [],
                    isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true
                },
                () => {
                    if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                        return;
                    } // 获取收件人地址簿

                    this.getReceiveAddress();
                }
            );
        },

        /**
         * 搜索地址簿
         */
        searchAddressBook: function (e) {
            this.setData(
                {
                    nameOrMobileOrAddress: e.detail.value,
                    pageNumber: 1,
                    pageCount: 1,
                    pageSize: 30,
                    checkedAddressList: [],
                    addressList: []
                },
                () => {
                    if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                        return;
                    }

                    this.getReceiveAddress();
                }
            );
        },

        /**
         * 获取收件人地址簿
         */
        getReceiveAddress: function () {
            uni.showLoading({
                title: '加载中',
                mask: true
            });
            pageAddress({
				type: 2,
                keyword: this.nameOrMobileOrAddress,
                pageSize: this.pageSize,
                current: this.pageNumber
            })
                .then((res) => {
                    if (res.status) {
                        this.setData(
                            {
                                addressList: this.addressList.concat(
                                    res.list.map((item) => {
                                        return {
                                            id: item.id,
                                            name: item.name,
                                            phone: item.mobile || item.phone,
                                            province: item.province,
                                            city: item.city,
                                            district: item.country,
                                            address: item.detail
                                        };
                                    })
                                ),
                                pageCount: Math.ceil(res.total / this.pageSize),
                                pageNumber: this.pageNumber + 1,
                                empty: res.current == 1 && (res.list == null || res.list.length == 0)
                            },
                            () => {
                                uni.hideLoading();
                            }
                        );
						console.log(this.addressList)
                    } else {
                        uni.hideLoading();
                        uni.showToast({
                            title: res.message,
                            icon: 'none'
                        });
                    }
                })
                .catch((e) => {
                    uni.hideLoading();
                    console.warn('查询收件人地址簿失败：', e);
                });
        },

        /**
         * 处理手指上下滑动操作
         */
        handleTouchMove: function (e) {
            if (this.currentGesture != 0) {
                return;
            }

            const currentY = e.touches[0].pageY;
            const y = currentY - this.lastY;

            if (y < 0) {
                this.setData({
                    currentGesture: 1
                });
                uni.createSelectorQuery()
                    .select('.container')
                    .boundingClientRect()
                    .exec((res) => {
                        if (res[0].height > uni.getSystemInfoSync().windowHeight) {
                            this.setData({
                                bottomVisible: false
                            });
                        }
                    });
            }

            if (y > 0) {
                this.setData({
                    bottomVisible: true,
                    currentGesture: 2
                });
            }

            this.setData({
                lastY: currentY
            });
        },

        handleTouchStart: function (e) {
            this.setData({
                lastY: e.touches[0].pageY
            });
        },

        handleTouchEnd: function (e) {
            this.setData({
                currentGesture: 0
            });
        },

        /**
         * 新建收件人地址
         */
        newAddress: function () {
            getApp().mtj.trackEvent('add_new_recipient');

            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: `/pagesPackage/newAddress/newAddress?mode=5`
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
                console.log('用户拒绝授权');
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

        /**
         * 编辑收件人地址
         */
        editAddress: function (item) {
            if (!this.handleUserAuth()) {
                return;
            }

            // const item = e.currentTarget.dataset.item;
            uni.navigateTo({
                url: `/pagesPackage/newAddress/newAddress?mode=7&address=${encodeURIComponent(JSON.stringify(item))}`
            });
        },

        /**
         * 选中一个收件人地址
         */
        checkAddress: function (item, e) {
            if (!this.handleUserAuth()) {
                return;
            }

            if (this.mode == 2) {
                this.editAddress(item);
                return;
            }

            uni.setStorageSync('firstReceiveAddressBook', 'not');
            const checked = e.detail.checked;
            // const item = e.currentTarget.dataset.item;
            let checkedAddressList = this.checkedAddressList;

            if (this.mode === 8) {
                let lastPage = getCurrentPages()[getCurrentPages().length - 2];
                const receiveAddress = {
                    receiveProv: item.province,
                    receiveCity: item.city,
                    receiveCountry: item.district,
                    receiveAddress: item.address,
                    receiveName: item.name,
                    receiveMobile: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(item.phone) : item.phone
                };
                lastPage.setData({
                    receiveAddress,
                    hasReceiveAddress: true
                });
                uni.navigateBack({
                    delta: 1
                });
                return;
            }
			if (this.mode === 9) {
			    let lastPage = getCurrentPages()[getCurrentPages().length - 2];
			    lastPage.setData({
			        ['address.recMan']: item.name,
			        ['address.recMobile']: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(item.phone) : item.phone,
			        ['address.recProvince']: item.province,
			        ['address.recCity']: item.city,
			        ['address.recCounty']: item.district,
			        ['address.recAddress']: item.address
			    });
			    uni.navigateBack({
			        delta: 1
			    });
			    return;
			}

            if (checked) {
                checkedAddressList.push(item);
            } else {
                for (let i = 0; i < checkedAddressList.length; i++) {
                    if (checkedAddressList[i].id === item.id) {
                        checkedAddressList.splice(i, 1);
                        break;
                    }
                }
            }

            this.setData({
                checkedAddressList: checkedAddressList
            });
        },

        /**
         * 删除收件人地址
         */
        deleteAddress: function (item) {
            if (!this.handleUserAuth()) {
                return;
            }

            // const item = e.currentTarget.dataset.item; // 删除

            deleteAddressList({
				type: 2,
                list: [item.id]
            })
                .then((res) => {
                    if (res.status) {
                        this.onShowClone3389({});
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none'
                        });
                    }
                })
                .catch((e) => {
                    console.warn(`删除收件人地址失败：${e}`);
                });
        },

        /**
         * 确认选中的收件人地址
         */
        onConfirm: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            if (this.mode === 1) {
                uni.showLoading(); // 获取“寄快递”页面的已有收件数量

                let lastPage = getCurrentPages()[getCurrentPages().length - 2];
                let receives = lastPage.data.receive;
                let checkedAddressList = this.checkedAddressList; // 如果已有收件只有一个并且存在无效信息，那么替换信息为当前选中的第一个地址的信息

                if (receives.length === 1 && !this.validateAddress(receives[0])) {
                    const temp = {
                        ...checkedAddressList[0],
                        goodsType: receives[0].goodsType,
                        weight: receives[0].weight,
                        packageCount: receives[0].packageCount,
                        cod: receives[0].cod,
                        remark: receives[0].remark,
						daishouMoney: receives[0].daishouMoney,
						baojiaMoney: receives[0].baojiaMoney,
						daofuMoney: receives[0].daofuMoney
                    };
                    checkedAddressList.splice(0, 1);
                    receives[0] = temp;
                } // 添加收件默认信息，重量、物品类型、数量、备注

                let i = 0;

                while (receives.length < 10 && i < checkedAddressList.length) {
                    let address = checkedAddressList[i++];
                    address.goodsType = '生活用品';
                    address.weight = 1;
                    address.packageCount = 1;
                    address.remark = '';
                    receives.push(address);
                } // 最多只有10条收件信息。判断是否超出，并弹框提示

                if (i < checkedAddressList.length) {
                    uni.hideLoading();
                    uni.showModal({
                        title: '提示',
                        content: '收件人已满10条，添加失败' + (checkedAddressList.length - i) + '条',
                        cancelColor: '#333333',
                        confirmColor: '#0659EE',
                        showCancel: false,
                        success: (res) => {
                            if (res.confirm) {
                                lastPage.setData({
                                    receive: receives
                                });
								uni.setStorageSync('newOrderRecieve', receives)
                                uni.navigateBack({
                                    delta: 1
                                });
                            }
                        }
                    });
                } else {
                    // “寄快递”页面更新收件信息容器
                    lastPage.setData({
                        receive: receives
                    }); // 返回到上一个页面
					uni.setStorageSync('newOrderRecieve', receives)
                    uni.navigateBack({
                        delta: 1
                    });
                }
            }
        },

        /**
         * 展开收缩
         */
        spreadFun: function () {
            this.setData({
                spread: !this.spread
            });
        },

        /**
         * 点击同步地址簿
         */
        syncAddress: function () {
            this.setData({
                syncAddressVisible: true,
                captcha: ''
            });
        },

        /**
         * 监听手机号的输入
         */
        onMobileInput: function (e) {
            this.setData({
                mobile: e.detail.value
            });
        },

        /**
         * 监听验证码的输入
         */
        onCaptchaInput: function (e) {
            this.setData({
                captcha: e.detail.value
            });
        },

        /**
         * 监听图片验证码的输入
         */
        onCaptchaCodeInput: function (e) {
            this.setData({
                captchaCode: e.detail.value
            });
        },

        // 点击更换图片验证码图片
        changeCodeImage: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            getCaptchaImage().then((res) => {
                if (res.status) {
                    this.setData({
                        codeImage: res.result.image,
                        captchaCodeId: res.result.id
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }
            });
        },

        /**
         * 获取验证码
         */
        getCaptcha: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            const mobile = this.mobile;
            const captchaCode = this.captchaCode;
            const captchaCodeId = this.captchaCodeId;

            if (isBlank(mobile)) {
                uni.showToast({
                    title: '请输入手机号',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (!isMobile(mobile)) {
                uni.showToast({
                    title: '手机号格式有误',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (isBlank(captchaCode)) {
                uni.showToast({
                    title: '请输入图片验证码',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            sendLoginOrRegisterSmsVerifyCode(mobile, captchaCodeId, captchaCode)
                .then((res) => {
                    if (res.status) {
                        let time = 59;
                        this.setData({
                            canGetCaptcha: false,
                            clock: time,
                            captcha: ''
                        });
                        var interval = setInterval(() => {
                            this.setData({
                                clock: --time
                            });

                            if (this.clock === 0) {
                                clearInterval(interval);
                                this.setData({
                                    canGetCaptcha: true
                                });
                            }
                        }, 1000);
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    console.warn('获取手机验证码失败：', err);
                });
        },

        /**
         * 确认开始同步地址簿
         */
        confirmSyncAddress: function () {
            if (!this.handleUserAuth()) {
                return;
            } // 手机号

            const mobile = this.mobile; // 短信验证码

            const captcha = this.captcha;

            if (isBlank(mobile)) {
                uni.showToast({
                    title: '请输入手机号',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (!isMobile(mobile)) {
                uni.showToast({
                    title: '手机号格式有误',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (isBlank(captcha)) {
                uni.showToast({
                    title: '请输入验证码',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            loginOrRegisterBySmsVerifyCode(mobile, captcha)
                .then((res) => {
                    if (res.status) {
                        this.setData({
                            synching: true
                        }); // 同步地址簿

                        syncWeChatAddress({
                            request: JSON.stringify({
                                token: res.result.token
                            })
                        })
                            .then((res) => {
                                if (res.status) {
                                    uni.showModal({
                                        title: '提示',
                                        content: `成功同步 ${res.result} 条地址！`,
                                        showCancel: false,
                                        cancelColor: '#333333',
                                        confirmColor: '#0659EE'
                                    }); // 初始化查询条件

                                    this.changeCodeImage();
                                    this.setData(
                                        {
                                            nameOrMobileOrAddress: '',
                                            pageNumber: 1,
                                            pageCount: 1,
                                            pageSize: 30,
                                            checkedAddressList: [],
                                            addressList: [],
                                            syncAddressVisible: false,
                                            synching: false,
                                            captchaCode: '',
                                            // 图片验证码
                                            captchaCodeId: '',
                                            // 图片验证码的id
                                            captcha: '',
                                            mobile: ''
                                        },
                                        () => {
                                            // 获取收件人地址簿
                                            this.getReceiveAddress();
                                        }
                                    );
                                } else {
                                    uni.showToast({
                                        title: res.message,
                                        icon: 'none',
                                        mask: true
                                    });
                                    this.setData({
                                        synching: false
                                    });
                                }
                            })
                            .catch((err) => {
                                this.changeCodeImage();
                                this.setData({
                                    captchaCode: '',
                                    // 图片验证码
                                    captchaCodeId: '',
                                    // 图片验证码的id
                                    captcha: '',
                                    mobile: ''
                                });
                                console.warn('同步地址簿出错', err);
                            });
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    console.warn('登录 C 端失败', err);
                });
        },

        /**
         * 关闭同步地址簿弹框
         */
        closeSyncAddress: function () {
            this.setData({
                syncAddressVisible: false,
                captchaCode: '',
                // 图片验证码
                captchaCodeId: '',
                // 图片验证码的id
                captcha: '',
                mobile: ''
            });

            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                return;
            }

            this.changeCodeImage();
        },

        /**
         * 清空手机号
         */
        onClear: function () {
            this.setData({
                mobile: ''
            });
        },

        /**
         * 校验地址信息
         */
        validateAddress: function (address) {
            if (isBlank(address.name)) {
                return false;
            }

            if (isBlank(address.phone)) {
                return false;
            }

            if (isBlank(address.province) || isBlank(address.city)) {
                return false;
            }

            if (isBlank(address.address)) {
                return false;
            }

            if (!isMobileOrTel(address.phone)) {
                return false;
            }

            return true;
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style scoped>
/* views/receiveAddressBook/receiveAddressBook.wxss */

.search-bar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 10;
    background: #f5f5f5;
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

.container {
    padding-top: 88rpx;
}

.pb100 {
    padding-bottom: 190rpx;
}

.new {
    position: fixed;
    bottom: 0;
    left: 0;
    background: #fff;
    width: 100%;
    height: 100rpx;
    box-shadow: 1px 1px 7rpx #e6e6e6 inset;
    display: flex;
    justify-content: center;
    align-items: center;
	padding: 20rpx 0 70rpx;
}

.btn {
    width: 600rpx;
    height: 88rpx;
    border: 1px solid #0659EE;
    font-size: 32rpx;
    line-height: 80rpx;
    text-align: center;
    vertical-align: middle;
    border-radius: 43rpx;
}

.new-btn {
    color: #fff;
	background: #0659EE;
}

.confirm-btn {
    color: #fff;
    background: #0659EE;
}

.checked-bar {
    width: 100%;
    background: #fff;
    display: flex;
    margin-bottom: 10rpx;
}

.checked-list {
    width: 90%;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    padding-left: 20rpx;
    overflow: hidden;
}

.checked-list-item {
    padding: 10rpx 20rpx;
    border-radius: 24rpx;
    background: #f5f5f5;
    color: #0659EE;
    font-size: 26rpx;
    margin: 20rpx 10rpx;
}

.arrow {
    width: 22rpx;
    height: 12rpx;
    padding: 41rpx 20rpx;
}

.bnt-slide-in {
    height: 80rpx;
    border: 1px solid #0659EE;
    transition: all 0.1s linear;
}

.btn-slide-out {
    height: 0;
    border: none;
    transition: all 0.1s linear;
}

.new-slide-in {
    height: 100rpx;
    transition: all 0.1s linear;
}

.new-slide-out {
    height: 0;
    transition: all 0.1s linear;
}

.spring-tip {
    width: 300rpx;
    height: 80rpx;
    text-align: center;
    line-height: 80rpx;
    background: #fff;
    border-radius: 40rpx;
    box-shadow: 0 10rpx 20rpx 0 rgba(0, 0, 0, 0.25);
    color: #0659EE;
    font-size: 28rpx;
    font-weight: bold;
    position: fixed;
    bottom: 121rpx;
    left: 0;
    right: 0;
    margin: 0 auto;
}

.spring {
    animation: spring 8s forwards;
}

.sync-address {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 28rpx;
    color: #0659EE;
    margin: 100rpx 0;
}

.sync-address text {
    margin-left: 20rpx;
}

.sync-popup {
    width: 560rpx;
    border-radius: 8px;
    top: calc(50% - 220rpx) !important;
}

.sync-popup-content {
    width: 100%;
    height: 100%;
    font-size: 32rpx;
    color: #333;
    display: flex;
    flex-direction: column;
}

.title {
    padding: 50rpx 0 30rpx 0;
    margin: 0 auto;
}

.cell {
    margin: 0 30rpx;
    padding: 24rpx 0;
    border-bottom: 2rpx solid #d9d9d9;
    display: flex;
    align-items: center;
}

.cell image {
    width: 44rpx;
    height: 44rpx;
    margin-right: 24rpx;
}

.cell input {
    flex: 1;
}

.captcha {
    display: flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    width: 180rpx;
    height: 60rpx;
    border-radius: 10rpx;
    border: 2rpx solid #0f92f4;
    color: #0f92f4;
    font-size: 28rpx;
}

.captcha:active {
    background-color: rgba(0, 0, 0, 0.1);
    opacity: 0.7;
}

.disable {
    background-color: rgba(0, 0, 0, 0.1);
    opacity: 0.7;
}

.opt {
    height: 100rpx;
    display: flex;
    border-top: 2rpx solid #d2d3d5;
    box-sizing: border-box;
    margin-top: 54rpx;
}

.opt button {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    border-radius: 0;
    background-color: transparent;
    border-right: 2rpx solid #d2d3d5;
    padding: 0;
    color: #333;
    font-size: 32rpx;
}

.opt button:nth-last-child(1) {
    border-right: none;
}

.opt button::after {
    border: none;
}

@keyframes spring {
    0% {
        transform: translate3d(0, 100rpx, 0) scale(0);
    }

    1% {
        transform: translate3d(0, -41.06rpx, 0) scale(1.4106);
    }

    2% {
        transform: translate3d(0, 16.09rpx, 0) scale(0.8391);
    }

    3% {
        transform: translate3d(0, -6.31rpx, 0) scale(1.0631);
    }

    4% {
        transform: translate3d(0, 2.47rpx, 0) scale(0.9753);
    }

    5% {
        transform: translate3d(0, -0.97rpx, 0) scale(1.0097);
    }

    6% {
        transform: translate3d(0, 0.38rpx, 0) scale(0.9962);
    }

    7% {
        transform: translate3d(0, -0.15rpx, 0) scale(1.0015);
    }

    8% {
        transform: translate3d(0, 0.06rpx, 0) scale(0.9994);
    }

    9% {
        transform: translate3d(0, -0.02rpx, 0) scale(1.0002);
    }

    100% {
        opacity: 0;
        visibility: hidden;
    }
}

.cell .codeImage {
    width: 180rpx;
    height: 60rpx;
    margin: 0;
}

.noLoginBox {
    width: 100%;
    height: 100%;
    padding: 50rpx 30rpx 50rpx;
    text-align: center;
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

.btn240 {
    display: inline-block;
    min-width: 240rpx;
    height: 80rpx;
    line-height: 80rpx;
    font-size: 32rpx;
    margin-right: 16rpx;
    vertical-align: middle;
}

.btn240::after {
    border: none;
    border-radius: 0;
}
</style>
