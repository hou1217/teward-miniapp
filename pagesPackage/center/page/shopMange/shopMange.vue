<template>
    <block>
        <view class="container">
            <view class="info">
                <view>对接电商平台后，可在【待打印】中查看到平台订单。</view>
                <view>注：小程序上，电商订单打印后会自动设置为发货状态。</view>
            </view>

            <view class="center2-content" :data-item="item" @tap="handleShop" v-for="(item, index) in list" :key="index">
                <view class="shopInfo">
                    <image class="shopLogo" :src="item.shopLogo"></image>
					<view>
						<view class="shopName">{{ item.shopName }}</view>
						<!-- <view :class="'status ' + (item.isEffective === '过期' ? 'yellowColor' : '') + ' ' + (item.isEffective === '已停用' ? 'grayColor' : '')">
						    {{ item.isEffective }}
						</view> -->
					</view>
                    
                </view>

                <view @tap="goLookOrder(item)">
                    <view class="status" v-if="item.paltformId === 'Pdd' || item.paltformId === 'LuBan' || item.paltformId === 'Jd' || item.paltformId === 'KuaiShou' || item.paltformId === 'YouZan'">电脑端查看</view>
                    <view class="status" v-else>查看订单</view>
					<view class="arrow">></view>
                </view>
            </view>

            <view class="instructions" @tap="linkToImportOrder">
                <view class="ico">?</view>
                <view>电商平台导入订单说明</view>
            </view>

            <view class="addShop" v-if="state.bindShopSwitch">
                <button class="addBtn" type="primary" @tap="addShop">添加电商平台店铺</button>
            </view>

            <van-popup :show="shopAuth" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeShopAuth" @click-overlay="closeShopAuth">
                <view class="PrinterTotol">
                    <text @tap.stop.prevent="againAuth">再次授权</text>
                </view>
                <view class="PrinterTotol">
                    <text @tap.stop.prevent="closeShopAuth">取消</text>
                </view>
            </van-popup>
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
import vanPopup from '../../../../components/popup/index';
import { profileGetMiniAppShops, wxGetUserInfo, setBuriedPoint, login, miniappLogin, wxLogin } from '../../../../utils/service';
import regeneratorRuntime from '../../../../libs/regenerator';
import { showToast } from '../../../../utils/util';
const app = getApp();
const helpUrl =
    'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247484001&idx=1&sn=86e5b07af6d27f14492bc38cd9b1299f&chksm=ebe5dadddc9253cb06e181d8bcf4e719b597aff3ede5a69c8b151145851be7759a98eafb94df&token=607191495&lang=zh_CN#rd';
export default {
    components: {
        vanPopup
    },
    data() {
        return {
            normal: '请输入店铺名称',

            //搜索框placeholder的值
            list: [],

            shopName: '',
            current: 1,
            total: 1,
            currentTotal: 0,
            shopAuth: false,

            shopLogo: {
                LocalOffline: '/static/pages/images/local-shop.png',
                Jd: '/static/pages/images/jingdong-shop.png',
                TaoBao: '/static/pages/images/taobao-shop.png',
                Tmall: '/static/pages/images/tianmao-shop.png',
                Vdian: '/static/pages/images/weidian-shop.png',
                Pdd: '/static/pages/images/pinduoduo-shop.png',
                YouZan: '/static/pages/images/youzan-shop.png',
                Gome: '/static/pages/images/guomei-shop.png',
                Yhd: '/static/pages/images/yihaodian-shop.png',
                JuanPi: '/static/pages/images/juanpi-shop.png',
                MoGuJie: '/static/pages/images/mogujie-shop.png',
                MeiLiShuo: '/static/pages/images/meilishuo-shop.png',
                YouLiang: '/static/pages/images/youliang-shop.png',
                Zhe800: '/static/pages/images/zhe800-shop.png',
                BeiBei: '/static/pages/images/beibei-shop.png',
                DangDang: '/static/pages/images/dangdang-shop.png',
                OpenKDGJ: '/static/pages/images/kaifang-shop.png',
                selfAdd: '/static/pages/images/kaifang-shop.png',
                LuBan: '/static/pages/images/custom/luban.png',
                KuaiShou: '/static/pages/images/kuaishou.png'
            },

            authVisible: false,
            shopItem: '',

            state: {
                bindShopSwitch: ''
            }
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '电商店铺'
        });
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
		this.state.bindShopSwitch = app.globalData.store.getters.bindShopSwitch
        this.onShowClone3389();
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        this.searchDataMerge();
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        this.setData({
            current: this.current + 1
        });
        this.searchData();
    },
    methods: {
        /**
         * 生命周期函数--监听页面显示
         */
        onShowClone3389: function () {
            this.searchDataMerge();
        },

        // 判断授权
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
         * 搜索店铺列表
         */
        searchData: async function () {
            if (!this.handleUserAuth()) {
                return;
            }

            if (this.currentTotal >= this.total) {
                return;
            }

            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            let param = {
                shopName: this.shopName,
                pageSize: 10,
                pageNumber: this.current,
                isEffective: 1
            };
            const res = await profileGetMiniAppShops(param);

            try {
                if (res.status) {
                    let list = res.list;
                    list.forEach((item, index) => {
                        const nowDate = Date.parse(new Date());
                        const overDate = Date.parse(item.overDate ? new Date(item.overDate.replace(/-/g, '/')) : null);

                        if (nowDate > overDate) {
                            // item.isEffective = '过期';
							item.isOver = true
                        } else {
							item.isOver = false
                            if (item.isEffective == '1') {
                                if (item.paltformId == 'Pdd' || item.paltformId == 'LuBan' || item.paltformId == 'JD' || item.paltformId == 'KuaiShou' || item.paltformId == 'YouZan') {
                                    item.isEffective = '电脑端处理';
                                } else {
                                    item.isEffective = '查看订单';
                                }
                            } else {
                                item.isEffective = '已停用';
                            }
                        }
                    });
                    this.setData({
                        list: this.list.concat(list),
                        current: res.current,
                        total: res.total,
                        currentTotal: this.currentTotal + list.length
                    });
                    uni.hideLoading();
                    uni.stopPullDownRefresh();
                    return;
                }

                uni.hideLoading();
                showToast(res.message, '/static/pages/images/info_circle.png');
            } catch (e) {
                console.log('搜索店铺失败：', e);
            }
        },

        /**
         * 根据条件查询店铺
         */
        searchEvent: function (e) {
            this.setData({
                shopName: e.detail
            });
            this.searchDataMerge();
        },

        /**
         * 加载列表数据代码重构
         */
        searchDataMerge: function () {
            this.setData({
                current: 1,
                list: [],
                currentTotal: 0
            });
            this.searchData();
        },

        // 添加店铺
        addShop: function () {
            getApp().mtj.trackEvent('add_platform_store');

            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: '/pagesPackage/center/page/addShop/addShop'
            });
        },

        // 操作店铺
        handleShop: function (e) {
            const item = e.currentTarget.dataset.item;

            if (item.isEffective === '电脑端处理') {
                uni.showModal({
                    title: '提示',
                    content: '小程序不支持淘宝、天猫电商平台订单操作，请通过电脑端访问中通快递管家网页版进行订单获取与打印操作(https://yundadan.zto.com)',
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
            } else if (item.isEffective === '查看订单') {
                //如果是拼多多
                if (item.paltformId == 'Pdd') {
                    uni.showModal({
                        title: '提示',
                        content: '小程序不支持查看2020年8月27号以后的拼多多电商平台订单，请通过电脑端访问中通快递管家网页版进行订单获取与打印操作(https://www.yundadan.zto.com)',
                        showCancel: false,
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA',
                        success: async (res) => {
                            if (res.confirm) {
                                uni.setStorageSync('shopId', item.shopId);
                                uni.switchTab({
                                    url: '/pages/printing/printing'
                                });
                            } else if (res.cancel) {
                                // console.log('用户点击取消')
                            }
                        }
                    });
                } else if (item.paltformId == 'Jd') {
                    //如果是京东
                    uni.showModal({
                        title: '提示',
                        content: '小程序不支持查看2020年09月25号以后的京东平台订单，请通过电脑端访问中通快递管家网网页版本进行订单获取与打印操作(https://www.yundadan.zto.com)',
                        showCancel: false,
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA',
                        success: async (res) => {
                            if (res.confirm) {
                                uni.setStorageSync('shopId', item.shopId);
                                uni.switchTab({
                                    url: '/pages/printing/printing'
                                });
                            } else if (res.cancel) {
                                // console.log('用户点击取消')
                            }
                        }
                    });
                } else {
                    uni.setStorageSync('shopId', item.shopId);
                    uni.switchTab({
                        url: '/pages/printing/printing'
                    });
                }
            } else if (item.isEffective === '过期') {
                if (item.paltformId == 'TaoBao' || item.paltformId == 'Tmall') {
                    uni.showModal({
                        title: '提示',
                        content: '若你的 淘宝、天猫的电商店铺已过期，请访问中通快递管家网页版进行再次授权操作(https://yundadan.zto.com/)。',
                        confirmText: '复制链接',
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA',
                        success: async (res) => {
                            if (res.confirm) {
                                uni.setClipboardData({
                                    data: 'https://yundadan.zto.com/'
                                });
                            } else if (res.cancel) {
                                // console.log('用户点击取消')
                            }
                        }
                    });
                } else {
                    this.openShopAuth();
                    this.setData({
                        shopItem: item
                    });
                }
            } else if (item.isEffective === '已停用') {
                return;
            }
        },

        //关闭商铺授权
        openShopAuth: function () {
            this.setData({
                shopAuth: true
            });
        },

        //关闭商铺授权
        closeShopAuth: function () {
            this.setData({
                shopAuth: false
            });
        },

        // 再次授权
        againAuth: function () {
            this.closeShopAuth();
            uni.navigateTo({
                url: '/pagesPackage/center/page/shopInstruction/shopInstruction?paltformId=' + this.shopItem.paltformId + '&shopName=' + this.shopItem.paltformName
            });
        },

        // 导入订单说明跳转
        linkToImportOrder: function () {
            uni.navigateTo({
                url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
            });
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
.container {
    padding-bottom: 100rpx;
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

.normal-container {
    padding-bottom: 138rpx;
}

.center2-content {
    padding: 18rpx 30rpx;
    margin: 0 20rpx 20rpx 20rpx;
	border-radius: 24rpx;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.shopLogo {
    width: 88rpx;
    height: 88rpx;
    display: inline-block;
}

.shopInfo {
    display: flex;
    align-items: center;
}

.shopName {
    width: 300rpx;
    line-height: 46rpx;
    font-size: 28rpx;
    color: #666;
    margin-left: 20rpx;
}

.status {
    font-size: 28rpx;
    color: #666666;
    display: inline-block;
}

.arrow {
    color: #999999;
    display: inline-block;
    margin-left: 10rpx;
}

.instructions {
    font-size: 30rpx;
    color: #ff9515;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 50rpx 0 110rpx;
}

.instructions .ico {
    width: 26rpx;
    height: 26rpx;
    margin-right: 10rpx;
    font-size: 24rpx;
    line-height: 26rpx;
    text-align: center;
    border: 1rpx solid #ff9515;
    border-radius: 50%;
}

.yellowColor {
    color: #FAAD14;
}

.grayColor {
    color: #cccccc;
}

.addShop {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    background: #fff;
}

.addBtn {
    margin: 30rpx 75rpx 50rpx 75rpx;
	background: #0659EE;
	border-radius: 41rpx;
}

.info {
    padding: 30rpx;
    color: #666;
    font-size: 26rpx;
    line-height: 40rpx;
    background-color: #f2f4f7;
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
</style>
