<template>
    <block>
        <view class="container">
            <view class="salesmen" v-if="name">
                <image class="avatar" :src="avatar"></image>
                <view class="nickName">{{ name }}</view>
                <view class="nameprompt">邀请您填写订单信息</view>
            </view>
            <view class="content">
                <view class="noShopData" v-if="list.length <= 0 && addList.length <= 0">暂无商品</view>
                <view class="item" v-for="(item, index) in list" :key="index">
                    <view class="img-box">
                        <image
                            mode="aspectFit"
                            class="img"
                            :id="index"
                            :src="item.productImage === 'null' || !item.productImage ? '/static/pages/images/noneImage.jpg' : item.productImage"
                            :data-src="item.productImage"
                            @tap="showShopImage"
                        ></image>
                    </view>

                    <view class="info">
                        <view class="name">{{ item.productDescription }}</view>
                        <view class="money">
                            <text class="moneyCode">￥</text>
                            {{ item.productPrice }}
                        </view>
                    </view>

                    <view class="add-num1">
                        <view class="circle-box1" v-if="item.num > 0" :animation="boxs[index]" :id="index" :data-type="true" @tap.stop.prevent="reduceGoodsNumFunc">
                            <image class="circle1" src="/static/pages/images/circle1.png"></image>
                        </view>
                        <view class="num" v-if="item.num > 0">{{ item.num }}</view>
                        <view class="circle-box2" :id="index" :data-type="true" @tap.stop.prevent="addGoodsNumFunc">
                            <image class="circle2" src="/static/pages/images/circle2.png"></image>
                        </view>
                    </view>
                </view>

                <!-- 添加新商品 -->
                <view class="temp" v-if="addList.length > 0" v-for="(item, index) in addList" :key="index">
                    <image class="goods" src="/static/pages/images/commodity.png"></image>

                    <input
                        class="add-goods"
                        :value="item.name"
                        placeholder="商品名称，不超过20个字"
                        cursorSpacing="10"
                        maxlength="20"
                        placeholder-class="placeholder26"
                        :id="index"
                        @input="inputFunc"
                    />

                    <view class="add-num2">
                        <view class="circle-box1" :animation="addBoxs[index]" :id="index" :data-type="false" @tap.stop.prevent="reduceGoodsNumFunc">
                            <image class="circle1" src="/static/pages/images/circle1.png"></image>
                        </view>
                        <view class="num">{{ item.num }}</view>
                        <view class="circle-box2" :id="index" :data-type="false" @tap.stop.prevent="addGoodsNumFunc">
                            <image class="circle2" src="/static/pages/images/circle2.png"></image>
                        </view>
                    </view>
                </view>
            </view>
            <view class="addbtn" @tap.stop.prevent="addGoodsFunc">
                <image class="add1" src="/static/pages/images/add2.png"></image>
                <view class="add2">添加商品</view>
            </view>
            <view class="rec-box">
                <i-address-card class="receive" logoText="收" from="viewShare" :address="receive[0]" @info="toEditReceiveInfo" @book="toReceiveAddressBook" @remark="editRemark" />
            </view>
            <view class="propty" v-if="binding">温馨提示：绑定手机号后下单，可以查看跟踪订单信息</view>
            <cover-view class="btn-box" v-if="!authVisible">
                <cover-view class="count">共计 {{ totalNum }} 件</cover-view>
                <button class="btn" type="primary" @tap.stop.prevent="orderFunc">立即下单</button>
            </cover-view>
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
import iAddressCard from '@/components/addressCard/index';
import vanPopup from '../../../../components/popup/index';
import { bbk_addOrder, wxGetUserInfo, wxLogin, miniappLogin, login, setBuriedPoint } from '../../../../utils/service.js';
import regeneratorRuntime from '../../../../libs/regenerator';
import { dto } from '../../../../utils/userDto';

const utils = require('../../../../utils/util.js');

const app = getApp();
export default {
    components: {
        iAddressCard,
        vanPopup
    },
    data() {
        return {
            name: '',
            avatar: '/static/pages/images/avator.jpg',
            autoHeight: true,
            shevlesCode: '',
            isEmpty: true,
            list: [],
            addList: [],

            receive: [
                {
                    goodsType: '生活用品',
                    packageCount: 1,
                    weight: 1,
                    remark: ''
                }
            ],

            addBoxs: [],
            totalNum: 0,
            remark: '',
            android: false,
            newUser: false,

            //新老用户标识
            // 授权弹框
            authVisible: false,

            boxs: '',
            binding: ''
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '中通快递管家分享下单'
        });
        this.setData({
            shevlesCode: options.shevlesCode
        });
        console.log('打开分享下单页面传递的参数', options.shevlesCode);

        if (!this.handleUserAuth()) {
            return;
        }

        this.bindData(this);
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
		let pages = getCurrentPages();
		let currPage = pages[pages.length - 1];
		if (currPage.data.recList == undefined || currPage.data.recList == '') {
		} else {
			this.recList = currPage.data.recList;
			this.isEmpty = currPage.data.isEmpty;
		}
        this.onShowClone3389();
    },
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {
        app.globalData.shareRecList = {};
        app.globalData.goodsNum = [];
        uni.removeStorageSync('shareAddr');
        uni.removeStorageSync('totalNum');
    },
    methods: {
        /**
         * 生命周期函数--监听页面显示
         */
        onShowClone3389: async function () {
            const that = this;
            uni.getSystemInfo({
                success: function (res_p) {
                    if (res_p.system.indexOf('Android') >= 0) {
                        that.setData({
                            android: true
                        });
                    }
                }
            });
        },

        // 预览图片
        showShopImage: function (e) {
            const current = e.currentTarget.dataset.src;
            uni.previewImage({
                current: current,
                // 当前显示图片的http链接
                urls: [current] // 需要预览的图片http链接列表
            });
        },

        // 登录判断
        handleUserAuth: function () {
            if (!app.globalData.store.getters.userInfo) {
                wxGetUserInfo().then((res) => {
                    if (!res) {
                        this.setData({
                            authVisible: true
                        });
                        return false;
                    } else {
                        return true;
                    }
                });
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

            wxGetUserInfo().then(() => {
                this.onShowClone3389({});
            });
            this.bindData(this);
            this.closeAuthPopup();
            let params = {
                eventId: '00002'
            };
            setBuriedPoint(params);
        },

        // 关闭授权弹窗
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        // 修改备注
        editRemark: function (val) {
            console.log(val);
            this.setData({
                receive: [{ ...this.receive[0], remark: val.detail.value }]
            });
        },

        /**
         * 跳转到编辑收件人信息页面
         */
        toEditReceiveInfo: function (e) {
            const index = 0;
            uni.navigateTo({
                url: `/pagesPackage/newAddress/newAddress?mode=2&index=${index}&address=${encodeURIComponent(JSON.stringify(this.receive[index]))}`
            });
        },

        /**
         * 跳转到收件人地址簿页面
         */
        toReceiveAddressBook: function () {
            // if (!this.handleUserAuth()) return
            uni.navigateTo({
                url: '/pages/receiveAddressBook/receiveAddressBook?mode=1'
            });
        },

        bindData: async function (that) {
            // 获取分享的内容
            try {
                const res = await app.globalData.getPreloadData('share');
                const array = res.result.shevlesLineDTOList;
                var temp = [];
                this.setData({
                    shevlesCode: this.shevlesCode,
                    name: res.result.wechatSellerNick,
                    avatar: res.result.wechatSellerPhoto
                });
                var goodsNum = [];

                for (var i = 0; i < array.length; i++) {
                    temp.push({
                        productDescription: array[i].productDescription,
                        productImage: array[i].productImage,
                        productName: array[i].productName,
                        productPrice: utils.price(array[i].productPrice + ''),
                        productId: array[i].productId,
                        shevlesLineid: array[i].shevlesLineid,
                        num: app.globalData.goodsNum.length === 0 ? 0 : app.globalData.goodsNum[i]
                    });

                    if (app.globalData.goodsNum.length === 0) {
                        goodsNum.push(1);
                    }
                }

                if (app.globalData.goodsNum.length === 0) {
                    app.globalData.goodsNum = goodsNum;
                } else {
                    app.globalData.goodsNum = app.globalData.goodsNum;
                }

                this.setData({
                    list: temp,
                    totalNum: 0
                });
                uni.getStorage({
                    key: 'totalNum',
                    success: function (res) {
                        if (res.totalNum) {
                            that.setData({
                                totalNum: res.totalNum
                            });
                        }
                    }
                });
            } catch (e) {
                console.log('获取分享的内容catch：', e);
            }
        },

        /**
         * 添加商品
         */
        addGoodsFunc: function () {
            const array = this.addList;
            array.push({
                name: '',
                num: 1
            });
            const len = array.length - 1;
            this.setData({
                addList: array,
                totalNum: this.totalNum + 1
            });
        },

        /**
         * 输入商品名称
         */
        inputFunc: function (e) {
            const id = parseInt(e.currentTarget.id);
            const value = e.detail.value;
            this.addList[id].name = value;
        },

        /**
         * 编辑收件/已绑手机号展示收件列表
         */
        onEditRec: function () {
            uni.setStorageSync('totalNum', this.totalNum);
            uni.navigateTo({
                url: '/pages/sendAddressBook/sendAddressBook?mode=3'
            });
        },

        /**
         * 下单
         */
        orderFunc: async function () {
            this.handleUserAuth();
            const that = this;
            const recList = that.receive[0];
            const list = that.list;
            const addList = that.addList;
            let array = [];
            let orderLines = [];

            if (!recList.name || !recList.province || !recList.city || !recList.address || !recList.district || !recList.phone) {
                uni.showModal({
                    title: '提示',
                    content: '请完善收件人信息',
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
                return;
            }

            let order = {
                shevlesCode: that.shevlesCode,
                buyerOpenId: dto.getUserDto.openid,
                buyerName: recList.name,
                buyerProvince: recList.province,
                buyerCity: recList.city,
                buyerCountry: recList.district.length === 0 ? ' ' : recList.district,
                buyerAddress: recList.address,
                buyerMobile: recList.phone,
                buyerMessage: recList.remark,
                receiveNickName: that.$store.getters.userInfo.nickName,
                receiveHeadPic: that.$store.getters.userInfo.avatarUrl
            };

            for (let i = 0; i < that.list.length; i++) {
                const temp = that.list[i];

                if (temp.num !== 0) {
                    array.push({
                        productId: temp.productId,
                        productName: temp.productName,
                        status: 1,
                        productDescription: temp.productDescription,
                        price: temp.productPrice,
                        quantity: temp.num,
                        productImage: temp.productImage
                    });
                }
            }

            for (let i = 0; i < that.addList.length; i++) {
                const temp = that.addList[i];

                if (!temp.name) {
                    uni.showModal({
                        title: '提示',
                        content: '添加的商品名称不能为空',
                        showCancel: false,
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA'
                    });
                    return;
                }

                array.push({
                    productName: temp.name,
                    status: 2,
                    productDescription: temp.name,
                    price: 0,
                    quantity: temp.num
                });
            }

            const param = {
                order: JSON.stringify(order),
                orderLines: JSON.stringify(array)
            };
            const res = await bbk_addOrder(param);
            console.log('12313', res);

            try {
                if (res.status) {
                    uni.redirectTo({
                        url: `/pagesPackage/wechatSalesmen/pages/orderSuccess/orderSuccess?orderLines=${encodeURIComponent(
                            JSON.stringify(res.result.orderLines)
                        )}&order=${encodeURIComponent(JSON.stringify(res.result.order))}&shevles=${encodeURIComponent(JSON.stringify(res.result.shevles))}`
                    });
                }
            } catch (e) {
                console.warn('下单catch：', e);
            }
        },

        /**
         * 增加商品数量
         */
        addGoodsNumFunc: function (e) {
            const index = parseInt(e.currentTarget.id);

            const _type = e.currentTarget.dataset.type === 'true' ? true : false;

            if (_type) {
                this.list[index].num = this.list[index].num + 1;
                this.setData({
                    totalNum: this.totalNum + 1
                });
                app.globalData.goodsNum[index] = this.list[index].num;
            } else {
                this.addList[index].num = this.addList[index].num + 1;
                this.setData({
                    totalNum: this.totalNum + 1
                });
            }
        },

        /**
         * 减少商品数量
         */
        reduceGoodsNumFunc: function (e) {
            const array = this.addList;
            const index = parseInt(e.currentTarget.id);

            const _type = e.currentTarget.dataset.type === 'true' ? true : false;

            if (_type) {
                if (this.list[index].num === 0) {
                    return;
                }

                this.list[index].num = this.list[index].num - 1;

                this.setData({
                    totalNum: this.totalNum - 1
                });
                app.globalData.goodsNum[index] = this.list[index].num;
            } else {
                // 减少新添加商品的数量
                if (array[index].num === 1) {
                    array.splice(index, 1);
                    this.setData({
                        addList: array,
                        totalNum: this.totalNum - 1
                    });
                    return;
                }

                this.addList[index].num = this.addList[index].num - 1;

                this.setData({
                    totalNum: this.totalNum - 1
                });
            }
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style scoped>
.container {
    padding-bottom: 110rpx;
    margin-top: 20rpx;
}

.noShopData {
    font-size: 28rpx;
    color: #ccc;
    text-align: center;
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
    position: relative;
    padding: 20rpx 20rpx 0 20rpx;
    margin: 0rpx auto 20rpx;
    padding-top: 20rpx;
    min-height: 80rpx;
}
.content,
.addbtn,
.rec-box {
    width: calc(100% - 60rpx);
    border: 1px solid #e9e9e9;
    border-radius: 10rpx;
    box-sizing: border-box;
    background-color: #fff;
}
.propty {
    width: calc(100% - 60rpx);
    font-size: 22rpx;
    color: #666;
    margin: 0 auto;
}
.salesmen {
    margin: 30rpx auto;
    box-sizing: border-box;
    padding: 0rpx 40rpx;
    display: flex;
    align-items: center;
}
.avatar {
    display: block;
    width: 64rpx;
    height: 64rpx;
    border-radius: 50%;
}
.nickName {
    font-size: 28rpx;
    color: #666;
    text-align: center;
    margin-bottom: 4rpx;
    margin: 0 10rpx;
}
.item {
    position: relative;
    padding: 20rpx 0;
    box-sizing: border-box;
    border-bottom: 1px solid #e6e6e6;
}
.img-box {
    display: inline-block;
    position: relative;
    width: 200rpx;
    height: 200rpx;
    vertical-align: top;
    overflow: hidden;
}
.img {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 100%;
    height: 100%;
    transform: translate(-50%, -50%);
}
.info {
    position: relative;
    display: inline-block;
    width: calc(100% - 200rpx);
    height: 154rpx;
    padding: 10rpx 0 0 18rpx;
    font-size: 28rpx;
    color: #333;
    vertical-align: top;
    box-sizing: border-box;
}
.name {
    line-height: 40rpx;
}
.moneyCode {
    font-size: 24rpx;
}
.money {
    position: absolute;
    bottom: 7rpx;
    left: 26rpx;
    color: #0f92f4;
}
.temp {
    position: relative;
    width: 100%;
    padding: 30rpx 200rpx 30rpx 0;
    box-sizing: border-box;
    border-bottom: 1px solid #e6e6e6;
}
.temp:last-child {
    border: none;
}
.goods {
    display: inline-block;
    width: 50rpx;
    height: 50rpx;
    margin-right: 10rpx;
    vertical-align: middle;
}
.add-goods {
    display: inline-block;
    width: calc(100% - 60rpx);
    font-size: 26rpx;
    color: #666666;
    vertical-align: middle;
}
.add-num1,
.add-num2 {
    position: absolute;
    right: 0;
    bottom: 10rpx;
    z-index: 20;
    width: 188rpx;
    height: 70rpx;
    padding: 0 70rpx;
    box-sizing: border-box;
    font-size: 28rpx;
    color: #666666;
    text-align: right;
}
.add-num2 {
    bottom: 50%;
    margin-bottom: -35rpx;
}
.circle-box1,
.circle-box2 {
    display: inline-block;
    position: absolute;
    top: 0;
    right: 0;
    z-index: 20;
    width: 70rpx;
    height: 70rpx;
    vertical-align: top;
}
.circle1,
.circle2 {
    position: absolute;
    top: 50%;
    left: 50%;
    margin: -27rpx 0 0 -27rpx;
    width: 54rpx;
    height: 54rpx;
    border-radius: 50%;
    overflow: visible;
}
.circle-box1 {
    z-index: 10;
    right: 118rpx;
}
.num {
    display: inline-block;
    width: 50rpx;
    height: 70rpx;
    line-height: 70rpx;
    text-align: center;
    vertical-align: top;
}
.addbtn {
    line-height: 74rpx;
    text-align: center;
    font-size: 28rpx;
    color: #3b95fa;
    margin: 0 auto 40rpx;
}
.add1,
.add2 {
    display: inline-block;
    vertical-align: middle;
}
.add1 {
    width: 28rpx;
    height: 28rpx;
    margin-right: 10rpx;
}
.rec-box {
    width: 710rpx;
    margin: 0 auto;
    box-sizing: border-box;
}
.rec-addr {
    position: relative;
    width: 100%;
    padding: 30rpx;
    box-sizing: border-box;
    border-bottom: 1px solid #e6e6e6;
}
.shou {
    display: inline-block;
    width: 55rpx;
    height: 55rpx;
    margin-right: 18rpx;
    vertical-align: middle;
}
.addr,
.addr-info {
    display: inline-block;
    width: calc(100% - 100rpx);
    font-size: 28rpx;
    vertical-align: middle;
}
.addr {
    color: #999999;
}
.name {
    color: #333333;
    margin-right: 18rpx;
    display: inline-block;
    vertical-align: middle;
}
.mobile {
    color: #555555;
    display: inline-block;
    vertical-align: middle;
}
.address {
    color: #666666;
    margin-top: 10rpx;
}
.arrow {
    display: inline-block;
    width: 24rpx;
    height: 30rpx;
    vertical-align: middle;
}
.remark {
    width: 100%;
    padding: 30rpx;
    box-sizing: border-box;
    font-size: 26rpx;
    color: #333;
    display: flex;
    align-items: center;
}
.remark textarea {
    margin-left: 10rpx;
    margin-top: 4rpx;
    flex: 1;
}
.android1,
.android2,
.text,
.textarea {
    display: inline-block;
    font-size: 26rpx;
    box-sizing: border-box;
}
.text,
.android2 {
    position: absolute;
    top: 16rpx;
    left: 0;
    width: 80rpx;
}
.textarea,
.android1 {
    position: relative;
    width: 100%;
    margin-top: 4rpx;
    line-height: 30rpx;
    padding-left: 80rpx;
}
.android1 {
    margin-top: 12rpx;
}
.android2 {
    top: 0;
}
.btn-box {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 100rpx;
    background-color: #fff;
    z-index: 1;
}
.count,
.bind {
    display: inline-block;
    height: 100rpx;
    line-height: 100rpx;
    font-size: 28rpx;
}
.count {
    width: calc(100% - 250rpx);
    padding-left: 30rpx;
    box-sizing: border-box;
    color: #333;
    vertical-align: top;
}
.bind {
    float: right;
    width: 164rpx;
    text-align: center;
    color: #3b95fa;
}
.totalNum {
    color: #ff8a00;
    font-size: 32rpx;
}
._totalNum {
    color: #333;
    font-size: 32rpx;
}
.btn {
    display: inline-block;
    width: 250rpx;
    height: 100%;
    line-height: 100rpx;
    text-align: center;
    vertical-align: top;
    border-radius: 0;
    font-size: 32rpx;
}
button.btn::after {
    border: none;
    border-radius: 0;
}

.nameprompt {
    font-size: 28rpx;
    color: #666;
}
</style>
