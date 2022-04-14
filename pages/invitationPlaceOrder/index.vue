<template>
    <block>
        <view class="wrapper">
            <!-- 寄件信息编辑 -->
            <i-address-card class="send" :address="send" @info="toEditSendInfo" @book="toSendAddressBook" />

            <view class="shopList">
                <view class="shopListTitle">
                    <view class="shopPromptText">商品信息</view>
                    <view class="addShopBtn" @tap="addMyShop">添加我的商品</view>
                </view>

                <!-- 商品列表 -->
                <view class="shopBox" v-for="(item, index) in shopList" :key="index">
                    <view class="shopConBox">
                        <image :src="item.image ? item.image : '/static/pages/images/noneImage.jpg'" class="shopImage"></image>
                        <view class="shopName">
                            <view class="shopNameText">{{ item.description }}</view>
                            <view class="shopPrice">￥{{ item.price }}</view>
                        </view>
                    </view>

                    <!-- 删除按钮 -->

                    <image src="/static/images/delete_btn.png" @tap="handleDeleteShop(index)" class="deleteBtn"></image>
                </view>

                <view class="shopNameBox">
                    <image src="/static/images/shop_name.png" class="shopNameIco"></image>
                    <input placeholder="商品名称，不超过20个字" :value="shopName" @input="inputFunc" maxlength="20" class="shopNameInput" />
                    <image :src="shopName ? '/static/pages/images/cancel.png' : ''" @tap="handleDeleteInput" class="shopNameIco"></image>
                </view>
            </view>

            <!-- 底部‘邀请客户填写地址’项 -->
            <button class="authWxLogin invitationBtn" @tap="handleInvitationUser">
                <image src="/static/images/wxIco.png" class="wxIco"></image>
                <view>邀请客户填写地址</view>
            </button>
        </view>

        <!-- 授权弹窗 -->
        <van-popup
            :show="authVisible"
            custom-class="popup"
            position="bottom"
            @touchmove.native.stop.prevent="closeAuthPopup"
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

        <!-- 海报弹窗 -->
        <van-popup :show="posterVisible" custom-class="popup" @touchmove.native.stop.prevent="touchmove" @close="cancelPoster" @click-overlay="cancelPoster">
            <view class="posterPrinterTotol">
                <view class="posterImageBox">
                    <image :src="cardImageUrl" class="posterImage"></image>
                </view>
                <view class="buttonBox">
                    <view class="cancelPoster" @tap="cancelPoster">取消</view>
                    <view class="savePoster" @tap="savePoster">保存</view>
                </view>
            </view>
        </van-popup>

        <canvasdrawer :painting="painting" @getImage="eventGetImage" />

        <canvas class="canvas-code" canvas-id="myQrcode" style="background: #fff; width: 200px; height: 200px" />

        <!-- 分享弹窗 -->
        <van-popup
            :show="invitationVisible"
            custom-class="popup"
            position="bottom"
            @touchmove.native.stop.prevent="touchmove"
            @close="closeInvitationPopup"
            @click-overlay="closeInvitationPopup"
        >
            <view class="invitationPrinterTotol">
                <view class="invitationPrinterTotolTitle">选择邀请方式</view>
                <view class="invatationBox">
                    <button class="shareBtn" @tap="sharePoster">
                        <image src="/static/images/poster.png" class="poster"></image>
                        <view class="invitationTotolText">分享海报邀请</view>
                    </button>

                    <button open-type="share" class="shareBtn">
                        <image src="/static/images/invatationLink.png" class="poster"></image>
                        <view class="invitationTotolText">分享链接邀请</view>
                    </button>
                </view>
            </view>
        </van-popup>
    </block>
</template>

<script>
import iAddressCard from '@/components/addressCard/index';
import vanPopup from '../../components/popup/index';
import canvasdrawer from '@/components/canvasdrawer/canvasdrawer';
// pages/invitationPlaceOrder/index.js
import {
    getDefaultSendAddress,
    wxGetUserInfo,
    wxLogin,
    miniappLogin,
    login,
    setBuriedPoint,
    generateShevlesNo,
    addShevles,
    base64src,
    bbkAddOrUpdateProduct
} from '../../utils/service';
import regeneratorRuntime from '../../libs/regenerator';
const app = getApp()
const utils = require('../../utils/util');

export default {
    components: {
        iAddressCard,
        vanPopup,
        canvasdrawer
    },
    data() {
        return {
            send: {},
            authVisible: false,

            // 授权弹窗
            invitationVisible: false,

            // 分享弹窗
            shopList: [],

            // 商品列表
            shopName: '',

            // 商品名称
            shevlesCode: '',

            // 商品货架编号
            cardImageUrl: '',

            // 海报路径
            painting: {},

            // 画图
            posterVisible: false,

            receive: '',
            isSave: false,
			userInfo: null
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        if (!app.globalData.store.getters || !app.globalData.store.getters.userInfo) {
            return;
        }

        let sendAddress = uni.getStorageSync('invitationOrderSend');

        if (sendAddress) {
            this.setData({
                send: sendAddress
            });
        } else {
            // 获取默认寄件人
            this.getDefaultSendAddress();
        }
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
        // 加载未打单的订单数据（‘寄快递’页面的数据）
        const orderData = uni.getStorageSync('orderData');

        if (orderData.send) {
            this.setData({
                send: orderData.send,
                receive: orderData.receive
            });
        }
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        this.onShowClone3389();
		let pages = getCurrentPages();
		    let currPage = pages[pages.length-1];
			if(currPage.data.shopList == undefined || currPage.data.shopList == ''){
				
			}else{
				this.shopList = currPage.data.shopList
				console.log(this.shopList)
				// console.log(this.receive)
				// this.$nextTick(() => {
				// 	this.setData({
				// 		this.shopList: currPage.data.shopList
				// 	})
				// 	// this.receive = currPage.data.receive
				// 	console.log(this.shopList)
				// })
			}
		let sendAddress = uni.getStorageSync('invitationOrderSend');
		// this.shopList = uni.getStorageSync('invitationOrderSendGoods');
		if (sendAddress) {
		    this.setData({
		        send: sendAddress
		    });
		} else {
		    // 获取默认寄件人
		    this.getDefaultSendAddress();
		}
    },
    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {},
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {},
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {},
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {},
    /**
     * 分享 --- 用户点击右上角触发或者open-type="share"的button被点击触发
     */
    onShareAppMessage: function (e) {
		console.log(e)
		let idList = [];
		let shopList = this.shopList;
		let value = this.shopName;
		let that = this;
		for (let i = 0; i < shopList.length; i++) {
		    idList.push(shopList[i].id);
		}
		if (value) {
		    bbkAddOrUpdateProduct({
		        price: '0.00',
		        image: '',
		        description: value,
		        name: value.length >= 6 ? value.substring(0, 6) : value
		    }).then((res) => {
		        if (res.status) {
		            idList.push(res.result);
		            addShevles({
		                shevlesCode: that.shevlesCode,
		                productIds: '[' + idList + ']',
		                wechatSellerPhoto: that.userInfo.avatarUrl,
		                wechatSellerNick: that.userInfo.nickName,
		                senderName: that.send.name,
		                senderMobile: that.send.phone,
		                senderProv: that.send.province,
		                senderCity: that.send.city,
		                senderCountry: that.send.district,
		                senderAddress: that.send.address
		            });
		        }
		    });
		} else {
		    addShevles({
		        shevlesCode: that.shevlesCode,
		        productIds: '[' + idList + ']',
		        wechatSellerPhoto: that.userInfo.avatarUrl,
		        wechatSellerNick: that.userInfo.nickName,
		        senderName: that.send.name,
		        senderMobile: that.send.phone,
		        senderProv: that.send.province,
		        senderCity: that.send.city,
		        senderCountry: that.send.district,
		        senderAddress: that.send.address
		    });
		}
		
		this.setData({
		    invitationVisible: false
		});
		return {
		    title: `来自 ${this.userInfo.nickName} 的分享下单`,
		    imageUrl: '/static/images/share_img.png',
		    path: `/pages/index/index?shevlesCode=${this.shevlesCode}`
		};
        
    },
    methods: {
        /**
         * 生命周期函数--监听页面显示
         */
        onShowClone3389: function () {
            this.getShareCode();
			this.userInfo = uni.getStorageSync('shareUserInfo')
        },

        // 分享海报邀请
        sharePoster: async function () {
            if (!this.handleUserAuth()) {
                return;
            }

            let idList = [];
            let shopList = this.shopList;
            let that = this;
            let value = this.shopName; // 商品id列表
            for (let i = 0; i < shopList.length; i++) {
                idList.push(shopList[i].id);
            }

            uni.showLoading({
                title: '海报正在生成中...',
                mask: true
            }); // 商品名称

            if (value) {
                const shopData = await bbkAddOrUpdateProduct({
                    price: '0.00',
                    image: '',
                    description: value,
                    name: value.length >= 6 ? value.substring(0, 6) : value
                });

                if (shopData.status) {
                    idList.push(shopData.result);
                }
            } // 发送用户创建分享记录

            addShevles({
                shevlesCode: that.shevlesCode,
                productIds: '[' + idList + ']',
                wechatSellerPhoto: app.globalData.store.getters.userInfo.avatarUrl,
                wechatSellerNick: app.globalData.store.getters.userInfo.nickName,
                senderName: that.send.name,
                senderMobile: that.send.phone,
                senderProv: that.send.province,
                senderCity: that.send.city,
                senderCountry: that.send.district,
                senderAddress: that.send.address
            })
                .then((shevlesRes) => {
                    if (shevlesRes.status) {
                        const base64Data = 'data:image/png;base64,' + shevlesRes.result;
                        base64src(base64Data, (filePath) => {
                            console.log(shopList);
                            let obj = {
                                width: 300,
                                height: 420,
                                views: [
                                    {
                                        type: 'image',
                                        url: '/static/images/poster_bck.png',
                                        top: 0,
                                        left: 0,
                                        width: 300,
                                        height: 420
                                    },
                                    {
                                        type: 'image',
                                        url: app.globalData.store.getters.userInfo.avatarUrl,
                                        top: 10,
                                        left: 10,
                                        width: 44,
                                        height: 44
                                    },
                                    {
                                        type: 'text',
                                        content: app.globalData.store.getters.userInfo.nickName + '邀请您下单',
                                        fontSize: 14,
                                        color: '#333',
                                        textAlign: 'left',
                                        top: 20,
                                        left: 65
                                    },
                                    {
                                        type: 'image',
                                        url: shopList.length > 0 ? (shopList[0].image ? shopList[0].image : '/static/images/share_img.png') : '/static/images/share_img.png',
                                        top: 65,
                                        left: 10,
                                        width: 280,
                                        height: 223
                                    },
                                    {
                                        type: 'text',
                                        content: shopList.length > 0 ? shopList[0].name : value ? (value.length >= 6 ? value.substring(0, 6) : value) : '暂无商品名称',
                                        fontSize: 14,
                                        color: '#333',
                                        textAlign: 'left',
                                        top: 300,
                                        left: 10
                                    },
                                    {
                                        type: 'image',
                                        url: filePath,
                                        top: 300,
                                        left: 170,
                                        width: 105,
                                        height: 100
                                    },
                                    {
                                        type: 'text',
                                        content: shopList.length > 0 ? (shopList[0].price ? shopList[0].price : '') : '',
                                        fontSize: 14,
                                        color: '#333',
                                        textAlign: 'left',
                                        top: 380,
                                        left: 10
                                    }
                                ]
                            };
                            that.setData({
                                painting: obj
                            });
                            that.getShareCode();
                        });
                    }
                })
                .catch((err) => {
                    console.log('err: ', err);
                })
                .then(() => {
                    uni.hideLoading();
                });
        },

        // 获取画板绘画的图片路径
        eventGetImage: function (url) {
            let cardImageUrl = url.detail.tempFilePath;

            if (cardImageUrl) {
                this.setData({
                    cardImageUrl,
                    painting: {},
                    posterVisible: true,
                    invitationVisible: false
                });
                uni.hideLoading();
            }
        },

        // 取消海报分享
        cancelPoster: function () {
            this.setData({
                posterVisible: false
            });
        },

        // 保存海报分享
        savePoster: function () {
            let that = this;
            uni.saveImageToPhotosAlbum({
                filePath: that.cardImageUrl,

                success(res) {
                    uni.showToast({
                        title: '海报保存成功',
                        icon: 'none'
                    });
                    that.cancelPoster();
                }
            });
        },

        // 清除输入框
        handleDeleteInput: function () {
            if (this.shopName) {
                this.setData({
                    shopName: ''
                });
            }
        },

        // 邀请客户填写地址被点击
        handleInvitationUser: function () {
            if (!this.handleUserAuth()) {
                return;
            }
			if (!this.send.name) {
			    uni.showToast({
			        title: '请填写寄件地址',
			        icon: 'none'
			    });
			    return;
			}
			if (!this.userInfo) {
				uni.getUserProfile({
					desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
					success: (res) => {
						console.log(res)
						this.setData({
							userInfo: res.userInfo,
						    invitationVisible: true
						});
						uni.setStorageSync('shareUserInfo', res.userInfo)
					},
					fail: (res) => {
						console.log(res)
					}
				})
			} else {
				this.setData({
				    invitationVisible: true
				});
			}
        },

        // 商品名修改
        inputFunc: function (e) {
            const value = e.detail.value;
            this.setData({
                shopName: value
            });
        },

        // 添加我的商品
        addMyShop: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: '/pagesPackage/wechatSalesmen/pages/myGoods/myGoods?whereFrom=invitation'
            });
        },

        // 删除商品
        handleDeleteShop: function (index) {
            let shopList = [...this.shopList];
            shopList.splice(index, 1);
            this.setData({
                shopList
            });
			// uni.setStorageSync('invitationOrderSendGoods', this.shopList)
        },

        /**
         * 获取默认寄件人地址
         */
        getDefaultSendAddress: async function () {
            const res = await getDefaultSendAddress({});

            if (res.status) {
                this.setData({
                    send: {
                        id: res.result.id,
                        name: res.result.senderName,
                        phone: res.result.senderPhone || res.result.senderMobilePhone,
                        province: res.result.senderProvince,
                        city: res.result.senderCity,
                        district: res.result.senderCountry,
                        address: res.result.senderAddr,
                        isDefault: res.result.isDefault === '1'
                    }
                });
            }
        },

        /**
         * 跳转到编辑寄件人信息页面
         */
        toEditSendInfo: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: `/pagesPackage/newAddress/newAddress?mode=1&address=${encodeURIComponent(JSON.stringify(this.send))}`
            });
        },

        /**
         * 跳转到寄件人地址簿页面
         */
        toSendAddressBook: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: `/pages/sendAddressBook/sendAddressBook?mode=1&address=${encodeURIComponent(JSON.stringify(this.send))}`
            });
        },

        // 关闭分享弹窗
        closeInvitationPopup: function () {
            this.setData({
                invitationVisible: false
            });
        },

        // 登录判断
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

        /**
         * 微信用户信息授权处理
         */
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
                this.getDefaultSendAddress();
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
         * 获取分享编号
         */
        getShareCode: async function () {
            const res = await generateShevlesNo({});

            if (res.status) {
                this.setData({
                    shevlesCode: res.result
                });
            }
        },

        /**
         * 我的商品-新增/编辑保存
         */
        saveFunc: async function () {
            if (this.isSave) {
                return;
            }

            const array = this.list; // if (!array.name) {
            //   utils.showModal('商品简称必填，不超过6个字')
            //   return
            // }

            if (!array.description) {
                utils.showModal('商品名称必填，不超过20个字');
                return;
            }

            if (!array.price) {
                array.price = '0.00';
            }

            this.setData({
                isSave: true
            });
            const param = array;
            const res = await bbkAddOrUpdateProduct(param);
            const that = this;

            try {
                if (res.status) {
                    uni.showToast({
                        title: !param.id ? '添加商品成功' : '编辑商品成功',
                        duration: 1000
                    });
                    setTimeout(function () {
                        uni.navigateBack({
                            delta: 1
                        });
                    }, 1000);
                } else {
                }
            } catch (e) {
                console.log('编辑或添加商品catch：', e);
            }
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
.wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30rpx 0;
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

.posterPrinterTotol {
    width: 300px;
    height: 465px;
    border-radius: 20rpx;
    overflow: hidden;
    background: #fff;
    margin-top: 100rpx;
}

.posterImageBox {
    padding: 10px 0 0 10px;
}

.posterImage {
    width: 280px;
    height: 410px;
}

.buttonBox {
    display: flex;
    border: 2rpx solid #ccc;
    align-items: center;
    justify-content: space-between;
}

.cancelPoster {
    width: 49%;
    padding: 20rpx 30rpx;
    text-align: center;
    font-size: 30rpx;
    color: #ccc;
    border-right: 2rpx solid #ccc;
}

.savePoster {
    width: 49%;
    padding: 20rpx 30rpx;
    text-align: center;
    font-size: 30rpx;
    color: #3b95fa;
}

.canvas-code {
    position: absolute;
    top: -10000rpx;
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

.invitationPrinterTotol {
    width: 100%;
    /* margin: 0 auto 10px; */
    background-color: #fff;
    position: relative;
    padding: 30rpx 120rpx 80rpx;
    text-align: center;
    overflow: hidden;
}

.invitationPrinterTotolTitle {
    font-size: 34rpx;
    color: #333333;
    font-weight: 600;
    margin-bottom: 80rpx;
}

.invitationTotolText {
    font-size: 28rpx;
    color: #666666;
}

.shareBtn {
    background: transparent;
    border: none;
    margin: 0;
    padding: 0;
}

.shareBtn::after {
    border: none;
}

.invatationBox {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.poster,
.invatationLink {
    width: 120rpx;
    height: 120rpx;
}

.shopList {
    width: 710rpx;
    background: #fff;
    border-radius: 10rpx;
    margin-top: 30rpx;
    border: 1rpx solid rgba(0, 0, 0, 0.1);
}

.shopListTitle {
    display: flex;
    padding: 20rpx 30rpx;
    align-items: center;
    justify-content: space-between;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.1);
}

.shopPromptText {
    font-size: 34rpx;
    color: #333333;
    font-weight: 600;
}

.addShopBtn {
    font-size: 24rpx;
    color: #3b95fa;
}

.shopNameBox {
    padding: 20rpx 30rpx;
    height: 100rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.shopBox {
    padding: 10rpx 30rpx;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.shopConBox {
    display: flex;
    align-items: center;
    justify-content: flex-start;
}

.shopImage {
    width: 120rpx;
    height: 120rpx;
    margin-right: 10rpx;
}

.shopNameText,
.shopPrice {
    font-size: 28rpx;
    color: #333333;
}

.shopNameText {
    margin-bottom: 20rpx;
}

.deleteBtn {
    width: 44rpx;
    height: 44rpx;
}

.shopNameIco {
    width: 44rpx;
    height: 44rpx;
}

.shopNameInput {
    width: 500rpx;
    font-size: 30rpx;
    margin-left: 10rpx;
}

.invitationBtn {
    margin-top: 100rpx;
}
</style>
