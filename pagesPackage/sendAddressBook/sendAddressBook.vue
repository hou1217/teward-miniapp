<template>
    <block>
        <search-bar id="search-bar" @search="searchAddressBook" @cancel="searchAddressBook" :value="nameOrMobileOrAddress" />

        <view class="container pb100">
            <empty-address v-if="empty" />
            <view style="background: #fff" @touchmove="handleTouchMove" @touchstart="handleTouchStart" @touchend="handleTouchEnd">
                <!-- 当前选中的寄件人 -->
                <i-address
                    :mode="2"
                    :checked="true"
                    v-if="checkedAddress.name && mode === 1"
                    :data="checkedAddress"
                    @check="checkAddress(checkedAddress)"
                    :line="!checkedAddress.isDefault"
                    @delete="deleteCheckedAddress(checkedAddress)"
                    @edit="editAddress(checkedAddress)"
                    :data-item="checkedAddress"
                />
                <!-- 当前选中的寄件人 -->

                <!-- 地址列表 -->
                <block v-for="(outerItem, outerIndex) in addressList" :key="outerIndex">
                    <view class="letter" v-if="outerItem.letter != 'default' && outerItem.list.length > 0">{{ outerItem.letter }}</view>
					<view v-for="(item, index) in outerItem.list" :key="item.id">
						<i-address
						    :mode="1"
						    :data="item"
						    :line="outerItem.list.length - 1 != index"
						    @check="checkAddress(item)"
						    @delete="deleteAddress(item)"
						    @edit="editAddress(item)"
						    :data-outerindex="outerIndex"
						    :data-index="index"
						    :data-item="item"
						></i-address>
					</view>
                    
                </block>
                <!-- 地址列表 -->
            </view>
        </view>

        <!-- 未登录模块 -->
        <view class="noLoginBox" v-if="isLogin">
            <image src="/static/images/login_bck_ico.png" class="loginBckIco"></image>
            <view class="loginText">请登录后查看详情</view>
            <button class="btn240" type="primary" @tap="handleUserAuth">登录</button>
        </view>

        <view class="new">
            <view class="btn" @tap="newAddress">新建寄件人地址</view>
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
import emptyAddress from '../../components/emptyAddressBook/emptyAddressBook';
import searchBar from '../../components/search/search';
import iAddress from '../../components/address/address';
import vanPopup from '../../components/popup/index';
import { getSenderAddess, addOrUpdateSenderAddess, wxGetUserInfo, setBuriedPoint, miniappLogin, login, wxLogin } from '../../utils/service';
import { formatName, changeTel } from '../../utils/util';
const app = getApp();
export default {
    components: {
        emptyAddress,
        searchBar,
        iAddress,
        vanPopup
    },
    data() {
        return {
            address: {
                sendMan: '',
                sendMobile: '',
                sendProvince: '',
                sendCity: '',
                sendCounty: '',
                sendAddress: ''
            },

            checkedAddress: {
                name: '',
                isDefault: ''
            },

            addressList: [],
            bottomVisible: true,
            lastY: 0,
            currentGesture: 0,
            nameOrMobileOrAddress: '',

            /**
             * 1-从新建订单进入，2-从我的进入，3-从分享下单进入, 4-从编辑订单进入, 5-从寄件码寄件进入
             */
            mode: 2,

            empty: false,
            authVisible: false,
            isLogin: false,
            send: '',
            recList: {},
            isEmpty: false,
            setStatus: false,
            sendAddressMes: {},
            hasSendAddress: false,
            sendAddress: {},

            outerItem: {
                outerIndex: '',
                letter: '',
                list: []
            },

            outerIndex: 0
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        console.log(options);
        this.setData({
            isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true,
            address: options.address ? JSON.parse(decodeURIComponent(options.address)) : {},
            mode: options.mode ? parseInt(options.mode) : 2
        });
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        this.onShowClone3389();
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        uni.stopPullDownRefresh();
        this.setData(
            {
                nameOrMobileOrAddress: ''
            },
            () => {
                if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                    return;
                }

                this.getSendAddess().catch(() => {
                    console.warn('刷新寄件人地址簿出错');
                });
            }
        );
    },
    methods: {
        /**
         * 生命周期函数--监听页面显示
         */
        onShowClone3389: function () {
            this.setData(
                {
                    nameOrMobileOrAddress: '',
                    isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true
                },
                () => {
                    if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                        return;
                    }

                    this.getSendAddess().catch(() => {
                        console.warn('查询寄件人地址簿出错');
                    });
                }
            );
        },

        /**
         * 获取寄件人列表
         */
        getSendAddess: function () {
            return new Promise((resolve, reject) => {
                uni.showLoading({
                    title: '加载中',
                    mask: true
                });
                getSenderAddess({
                    nameOrMobileOrAddress: this.nameOrMobileOrAddress
                })
                    .then((res) => {
                        if (res.status && res.result) {
                            let addressList = [];
                            const result = res.result;
                            const keys = Object.keys(result);

                            for (const key of keys) {
                                let list = [];

                                for (const item of result[key]) {
                                    list.push({
                                        id: item.id,
                                        name: item.senderName,
                                        phone: item.senderMobilePhone || item.senderPhone,
                                        province: item.senderProvince,
                                        city: item.senderCity,
                                        district: item.senderCountry,
                                        address: item.senderAddr,
                                        isDefault: item.isDefault == '1'
                                    });
                                }

                                if (key === 'default') {
                                    addressList.splice(0, 0, {
                                        letter: key,
                                        list: list
                                    });
                                } else if (key === '#') {
                                    addressList.splice(1, 0, {
                                        letter: key,
                                        list: list
                                    });
                                } else {
                                    addressList.push({
                                        letter: key,
                                        list: list
                                    });
                                }
                            }

                            this.setData(
                                {
                                    addressList: addressList,
                                    checkedAddress: {},
                                    empty: false
                                },
                                () => {
                                    this.setCheckedAddress();
                                    uni.hideLoading();
                                    resolve(true);
                                }
                            );
                        } else if (!res.status) {
                            uni.showToast({
                                title: res.message,
                                icon: 'none',
                                mask: true
                            });
                            reject(false);
                        } else {
                            uni.hideLoading();
                            this.setData({
                                addressList: [],
                                checkedAddress: {},
                                empty: true
                            });
                            resolve(true);
                        }
                    })
                    .catch((e) => {
                        console.warn(`查询寄件人地址簿失败：${e}`);
                        reject(false);
                    });
            });
        },

        /**
         * 搜索地址簿
         */
        searchAddressBook: function (e) {
            this.setData(
                {
                    nameOrMobileOrAddress: e.detail.value
                },
                () => {
                    if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                        return;
                    }

                    this.getSendAddess().catch(() => {
                        console.warn('搜索寄件人地址簿出错');
                    });
                }
            );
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
         * 新建寄件人地址
         */
        newAddress: function () {
            getApp().mtj.trackEvent('add_new_sender');

            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: `/pagesPackage/newAddress/newAddress?mode=4`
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
         * 编辑寄件人地址
         */
        editAddress: function (item) {
			console.log(this.checkedAddress)
			console.log(item)
            if (!this.handleUserAuth()) {
                return;
            }

            // const item = e.currentTarget.dataset.item;
            uni.navigateTo({
                url: `/pagesPackage/newAddress/newAddress?mode=6&address=${encodeURIComponent(JSON.stringify(item))}`
            });
        },

        /**
         * 选中一个寄件人地址
         */
        checkAddress: function (item) {
            if (!this.handleUserAuth()) {
                return;
            }

            if (this.mode == 2) {
                this.editAddress(item);
                return;
            }

            // const item = e.currentTarget.dataset.item;
            let lastPage = getCurrentPages()[getCurrentPages().length - 2];

            if (this.mode == 1) {
                lastPage.setData({
                    send: item
                });
                uni.setStorageSync('invitationOrderSend', item);
            } else if (this.mode == 3) {
                // const item = e.currentTarget.dataset.item
                // const lastPage = getCurrentPages()[getCurrentPages().length - 2]
                lastPage.setData({
                    recList: {
                        name: formatName(item.name),
                        buyerName: item.name,
                        mobile: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(item.phone) : item.phone,
                        province: item.province,
                        city: item.city,
                        district: item.district,
                        address: item.address
                    },
                    isEmpty: false
                });
            } else if (this.mode === 4) {
                // const item = e.currentTarget.dataset.item
                // const lastPage = getCurrentPages()[getCurrentPages().length - 2]
                lastPage.setData({
                    ['address.sendMan']: item.name,
                    ['address.sendMobile']: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(item.phone) : item.phone,
                    ['address.sendProvince']: item.province,
                    ['address.sendCity']: item.city,
                    ['address.sendCounty']: item.district,
                    ['address.sendAddress']: item.address
                });
				console.log(lastPage.data.address)
            } else if (this.mode === 5) {
                lastPage.setData({
                    setStatus: true,
                    sendAddressMes: {
                        province: item.province,
                        city: item.city,
                        district: item.district,
                        address: item.address,
                        name: item.name,
                        phone: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(item.phone) : item.phone
                    }
                });
            } else if (this.mode === 8) {
                lastPage.setData({
                    hasSendAddress: true,
                    sendAddress: {
                        sendProv: item.province,
                        sendCity: item.city,
                        sendCountry: item.district,
                        sendAddress: item.address,
                        sendName: item.name,
                        sendMobile: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(item.phone) : item.phone
                    }
                });
            }

            uni.navigateBack({
                delta: 1
            });
        },

        /**
         * 删除寄件人地址
         */
        deleteAddress: function (item) {
            if (!this.handleUserAuth()) {
                return;
            }

            // const item = e.currentTarget.dataset.item;

            if (item.isDefault) {
                uni.showToast({
                    title: '默认寄件人不能删除',
                    icon: 'none'
                });
                return;
            } // 删除

            addOrUpdateSenderAddess({
                Id: item.id,
                senderName: item.name,
                senderMobilePhone: item.phone,
                senderProvince: item.province,
                senderCity: item.city,
                senderCountry: item.district,
                senderAddr: item.address,
                isDefault: item.isDefault ? 1 : 0,
                isEffective: 0
            })
                .then((res) => {
                    if (res.status) {
                        this.onShowClone3389({});
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((e) => {
                    console.warn(`删除寄件人地址失败：${e}`);
                });
        },

        /**
         * 删除当前选中地址
         */
        deleteCheckedAddress: function (item) {
            if (!this.handleUserAuth()) {
                return;
            }

            // const item = e.currentTarget.dataset.item;

            if (item.isDefault) {
                uni.showToast({
                    title: '默认寄件人不能删除',
                    icon: 'none'
                });
                return;
            } // 删除

            addOrUpdateSenderAddess({
                Id: item.id,
                senderName: item.name,
                senderMobilePhone: item.phone,
                senderProvince: item.province,
                senderCity: item.city,
                senderCountry: item.district,
                senderAddr: item.address,
                isDefault: item.isDefault ? 1 : 0,
                isEffective: 0
            })
                .then((res) => {
                    if (res.status) {
                        this.onShowClone3389({});
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((e) => {
                    console.warn(`删除寄件人地址失败：${e}`);
                });
        },

        /**
         * 设置默认选中
         */
        setCheckedAddress() {
            if (this.mode === 1 && this.address.id) {
                let addressList = this.addressList;

                for (let i = 0; i < addressList.length; i++) {
                    for (let j = 0; j < addressList[i].list.length; j++) {
                        if (this.address.id == addressList[i].list[j].id) {
                            const checkedAddress = addressList[i].list[j];
                            addressList[i].list.splice(j--, 1);
                            this.setData({
                                checkedAddress: checkedAddress,
                                addressList: addressList
                            });
                            return;
                        }
                    }
                }
            }
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style scoped>
/* views/sendAddressBook/sendAddressBook.wxss */

#search-bar {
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
    padding-bottom: 100rpx;
}

.new {
    box-sizing: border-box;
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
}

.btn {
    width: 690rpx;
    height: 80rpx;
    border: 1px solid #3b95fa;
    color: #3b95fa;
    font-size: 32rpx;
    line-height: 80rpx;
    text-align: center;
    vertical-align: middle;
    border-radius: 10rpx;
    box-sizing: border-box;
}

.letter {
    height: 66rpx;
    background: #f5f5f5;
    padding-left: 30rpx;
    color: #333;
    font-size: 32rpx;
    line-height: 66rpx;
}

.bnt-slide-in {
    height: 80rpx;
    border: 1px solid #3b95fa;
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
