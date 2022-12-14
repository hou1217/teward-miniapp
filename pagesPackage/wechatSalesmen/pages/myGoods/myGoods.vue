<template>
    <block>
        <view class="container">
            <!-- 搜索框 -->
            <filter :only-search="true" :normal="normal" @searchValue="searchEvent" />

            <!-- 商品列表 -->
            <view class="content">
                <view class="item" v-for="(item, index) in list" :key="index">
                    <view class="icon-box" @tap.stop.prevent="selectFunc" :id="index" v-if="whereFrom === 'invitation'">
                        <!-- 勾选/非勾选图标 -->
                        <icon type="circle" size="15" v-if="!item.checked"></icon>
                        <icon type="success" size="15" color="#0659EE" v-if="item.checked"></icon>
                    </view>

                    <!-- 商品图片 -->

                    <image
                        class="img"
                        mode="aspectFit"
                        :id="index"
                        :src="item.image === 'null' || !item.image ? 'https://fscdn.zto.com/fs21/M01/6F/D4/CgRRhWOX1_KAIo3SAAAj7Stq35g783.png' : item.image"
                        @tap.stop.prevent="selectFunc"
                    />

                    <!-- 商品描述和价格 -->

                    <view class="item-box" @tap.stop.prevent="selectFunc" :id="index">
                        <text>{{ item.description }}</text>
						<view class="operation">
							<text class="money">￥{{ item.price }}</text>
							<view style="display: flex;">
								<image @tap.stop.prevent="editFunc" class="icon" mode="aspectFit" src="https://fscdn.zto.com/fs8/M02/62/4F/CgRUnWOX2zqAYiOoAAAEUwu5okw859.png"></image>
								<image @tap.stop.prevent="deleteFunc" class="icon" mode="aspectFit" src="https://fscdn.zto.com/fs21/M03/35/35/CgRRhGOX2zqAAFHlAAAG3440C_c430.png"></image>								
							</view>
						</view>
                        
                    </view>
                </view>
            </view>

            <!-- 底部功能区域 -->
            <view class="new" :style="'justify-content: ' + (whereFrom === 'invitation' ? 'space-between' : 'center')">
                <view :class="'new-btn ' + (whereFrom === 'invitation' ? 'add_new_btn' : 'only-new-btn')" @tap.stop.prevent="addFunc">添加新商品</view>
                <view class="new-btn" v-if="whereFrom === 'invitation'" @tap.stop.prevent="handleSubmitShop">确定</view>
            </view>

            <!-- 数据为空时 -->
            <empty :is-empty="isEmpty" :text-top="textTop"></empty>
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
import filter from '../../../../pages/components/filter/filter';
import empty from '../../../../pages/components/empty/empty';
import vanPopup from '../../../../components/popup/index';
import { bbkQueryProductList, bbkAddOrUpdateProduct, bbkDeleteProduct, wxGetUserInfo, miniappLogin, login, setBuriedPoint, wxLogin } from '../../../../utils/service.js';
import regeneratorRuntime from '../../../../libs/regenerator';

const utils = require('../../../../utils/util.js');
const app = getApp()
export default {
    components: {
        filter,
        empty,
        vanPopup
    },
    data() {
        return {
            normal: '输入商品名称或简称',
            list: [],
            extention: '',
            pageNumber: 1,
            currentTotal: 0,
            total: 1,
            isEmpty: true,
            //列表数据为空时显示提示信息
            textTop: '亲，您的商品记录为空',
            shopList: [],
            // 商品列表
            whereFrom: '',
            // 来自哪个页面
            authVisible: false
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '我的商品'
        });

        if (options.whereFrom) {
            this.setData({
                whereFrom: options.whereFrom
            });
        }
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
        if (!this.handleUserAuth()) {
            return;
        }

        this.reloadData();
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        this.setData({
            pageNumber: this.pageNumber + 1
        });

        if (!this.handleUserAuth()) {
            return;
        }

        this.bbkQueryProductList();
    },
    methods: {
        /**
         * 生命周期函数--监听页面显示
         */
        onShowClone3389: function () {
            this.setData({
                list: [],
                pageNumber: 1,
                currentTotal: 0,
                total: 1
            });

            if (!app.globalData.store.getters || !app.globalData.store.getters.userInfo) {
                return;
            }

            this.bbkQueryProductList();
        },

        // 判断登录授权
        handleUserAuth: function () {
            if (!app.globalData.store.getters || !app.globalData.store.getters.userInfo) {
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

        // 确认添加商品
        handleSubmitShop: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            if (this.whereFrom === 'invitation') {
                const lastPage = getCurrentPages()[getCurrentPages().length - 2];
                let shopList = lastPage.data.shopList;
                lastPage.setData({
                    shopList: shopList.concat(this.shopList)
                });
				// uni.setStorageSync('invitationOrderSendGoods', shopList.concat(this.shopList))
                uni.navigateBack({
                    delta: 1
                });
            }
        },

        /**
         * 选择要分享的商品
         */
        selectFunc: function (e) {
            if (this.whereFrom !== 'invitation') {
                return;
            }

            const that = this;
            const index = parseInt(e.currentTarget.id);
            const array = that.list[index];
            var temp = that.shopList;
            that.list[index].checked = !array.checked;

            if (array.checked) {
                temp.push(array);
            } else {
                for (let i = 0; i < temp.length; i++) {
                    if (temp[i].id === array.id) {
                        temp.splice(i, 1);
                    }
                }
            }

            that.setData({
                shopList: temp
            });
        },

        /**
         * 加载我的商品列表接口
         */
        bbkQueryProductList: async function () {
            if (this.currentTotal >= this.total) {
                return;
            }

            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            const param = {
                extention: this.extention,
                pageNumber: this.pageNumber,
                pageSize: 10
            };
            const res = await bbkQueryProductList(param);

            try {
                if (res.status) {
                    const array = res.list;

                    for (var i = 0; i < array.length; i++) {
                        array.checked = false;
                        var value = array[i].price + '';
                        array[i].price = utils.price(value);
                    }

                    this.setData({
                        list: this.list.concat(array),
                        currentTotal: this.currentTotal + array.length,
                        total: res.total
                    });
                    this.setData({
                        isEmpty: this.list.length === 0 ? false : true
                    });
                }

                uni.hideLoading();
                uni.stopPullDownRefresh();
            } catch (e) {
                uni.hideLoading();
                console.log('加载我的商品列表catch：', e);
            }
        },

        /**
         * 查询
         */
        searchEvent: function (e) {
            if (!this.handleUserAuth()) {
                return;
            }
            this.setData({
                extention: e.detail
            });
            this.reloadData();
        },

        /**
         * 我的商品-编辑
         */
        editFunc: function (e) {
            const i = parseInt(e.currentTarget.id);
            const array = this.list;
            var list = {
                id: array[i].id,
                price: String(array[i].price),
                name: array[i].name,
                description: array[i].description,
                image: array[i].image
            };
            list = JSON.stringify(list);
            setTimeout(function () {
                uni.navigateTo({
                    url: '../editOrAddGoods/editOrAddGoods?list=' + encodeURIComponent(list)
                });
            }, 100);
        },

        /**
         * 我的商品-新增/编辑
         */
        addFunc: function (e) {
            getApp().mtj.trackEvent('add_new_goods');

            if (!this.handleUserAuth()) {
                return;
            }

            setTimeout(function () {
                uni.navigateTo({
                    url: '../editOrAddGoods/editOrAddGoods'
                });
            }, 100);
        },

        /**
         * 我的商品-逻辑删除
         */
        deleteFunc: function (e) {
            const that = this;
            uni.showModal({
                title: '提示',
                content: '确认要删除该商品吗？',
                cancelColor: '#333333',
                confirmColor: '#0659EE',
                success: async function (res_s) {
                    if (res_s.confirm) {
                        const id = parseInt(e.currentTarget.id);
                        const param = {
                            productId: that.list[id].id
                        }; // 调用删除接口

                        const res = await bbkDeleteProduct(param);

                        try {
                            if (res.status) {
                                uni.showToast({
                                    title: '删除成功',
                                    duration: 1000
                                });
                                that.reloadData();
                            } else {
                                uni.showToast({
                                    title: '删除失败',
                                    image: '/static/pages/images/info_circle.png',
                                    duration: 1000
                                });
                            }
                        } catch (e) {
                            console.log('删除我的商品catch：', e);
                        }
                    } else if (res_s.cancel) {
                        console.log('用户点击取消');
                    }
                }
            });
        },

        /**
         * 重新加载数据列表
         */
        reloadData: function () {
            this.setData({
                list: [],
                pageNumber: 1,
                currentTotal: 0,
                total: 1
            });
            this.bbkQueryProductList();
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
filter {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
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

.content {
    padding-top: 88rpx;
    padding-bottom: 100rpx;
}

.item {
    padding: 28rpx;
    box-sizing: border-box;
    background-color: #fff;
	border-radius: 24rpx;
    margin: 20rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.img {
    display: inline-block;
    width: 132rpx;
    height: 132rpx;
}

.item-box {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding-left: 24rpx;
    color: #333;
    font-size: 32rpx;
}

.money {
	color: #666666;
}

.operation {
	padding-top: 20rpx;
    display: flex;
    align-items: center;
	justify-content: space-between;
}

.y-line {
    width: 2rpx;
    height: 90rpx;
    background-color: #d9d9d9;
}

.icon {
    width: 36rpx;
    height: 36rpx;
	padding-left: 20rpx;
}

.new {
    height: 100rpx;
    background: #fff;
    position: fixed;
    left: 0;
    bottom: 0;
    right: 0;
    display: flex;
    align-items: center;
    padding: 20rpx 30rpx 60rpx 30rpx;
}

.new-btn {
    min-width: 330rpx;
    background: #0659EE;
    padding: 22rpx 0;
    color: #ffffff;
    font-size: 32rpx;
	font-weight: 500;
    text-align: center;
	border-radius: 43px;
}
.only-new-btn {
	width: 600rpx
}
.add_new_btn {
    min-width: 330rpx;
    background: #ffffff;
    padding: 22rpx 0;
    color: #0659EE;
    font-size: 32rpx;
    font-weight: 500;
    text-align: center;
    border-radius: 43px;
    border: 2rpx solid #0659EE;
}

.icon-box {
    padding-right: 28rpx;
    text-align: center;
}
</style>
