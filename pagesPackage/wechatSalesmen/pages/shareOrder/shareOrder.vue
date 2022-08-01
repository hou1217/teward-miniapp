<template>
    <view class="container">
        <filter :only-search="true" :normal="normal" bind:searchValue="searchEvent" />
        <view class="content">
            <view class="item" :id="index" @tap.stop.prevent="selectFunc" v-for="(item, index) in list" :key="index">
                <view class="icon-box">
                    <icon class="icon" type="circle" size="15" v-if="item.checked"></icon>
                    <icon class="icon" type="success" size="15" color="#0f92f4" v-if="item.checked"></icon>
                </view>

                <view class="img-box">
                    <image mode="aspectFit" class="img" :id="index" :src="item.image === 'null' || !item.image ? '/static/pages/images/noneImage.jpg' : item.image"></image>
                </view>

                <view class="name-box">
                    <view class="name1">{{ item.description }}</view>
                </view>

                <view class="money">￥{{ item.price }}</view>
            </view>
            <block v-if="list.length >= 0">
                <view class="loadOver" v-if="loadOver">数据已加载完全</view>
                <view class="loadOver" v-if="!loadOver">上拉加载更多...</view>
            </block>
        </view>
        <view class="btn100">
            <view class="select" @tap.stop.prevent="selectAllFunc">
                <view class="icon-box2">
                    <icon class="icon2" type="circle" size="15" v-if="!allGoods"></icon>
                    <icon class="icon2" type="success" size="15" color="#0f92f4" v-else></icon>
                </view>
                <view :class="'noAll ' + (allGoods ? 'isAll' : '')">
                    选择
                    <text v-if="allGoods">({{ allGoods }})</text>
                </view>
            </view>
            <button class="btn50" type="primary" v-if="idList.length === 0 || !hasDefaultSendAddress" @tap.stop.prevent="shareFunc">
                <image class="share" src="/static/pages/images/share2.png"></image>
                确认分享
            </button>
            <button class="btn50" type="primary" open-type="share" v-else>
                <image class="share" src="/static/pages/images/share2.png"></image>
                确认分享
            </button>
        </view>

        <!-- 数据为空时 -->
        <empty :is-empty="isEmpty" :text-top="textTop"></empty>
    </view>
</template>

<script>
import filter from '../../../../pages/components/filter/filter';
import empty from '../../../../pages/components/empty/empty';
import { generateShevlesNo, bbkQueryProductList, addShevles, getDefaultSendAddress } from '../../../../utils/service.js';
import regeneratorRuntime from '../../../../libs/regenerator';
import { dto } from '../../../../utils/userDto';

const utils = require('../../../../utils/util.js');

const app = getApp();
export default {
    components: {
        filter,
        empty
    },
    data() {
        return {
            normal: '输入商品名称或简称',
            shevlesCode: '',
            list: [],
            extention: '',
            pageNumber: 1,
            currentTotal: 0,
            total: 1,
            idList: [],
            all: false,
            allGoods: 0,
            isEmpty: true,
            //列表数据为空时显示提示信息
            textTop: '亲，您的商品记录为空',
            loadOver: false,
            //判断数据是否加载完全
            hasDefaultSendAddress: false
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '选择要分享的商品'
        });
        uni.hideShareMenu();
        this.setData({
            list: [],
            pageNumber: 1,
            currentTotal: 0,
            total: 1
        });
        this.bbkQueryProductList();
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        this.getShareCode();
        this.getDefaultSendAddress();
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        this.reloadData();
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        this.setData({
            pageNumber: this.pageNumber + 1
        });
        this.bbkQueryProductList();
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function (res) {
        addShevles({
            shevlesCode: this.shevlesCode,
            productIds: JSON.stringify(this.idList),
            wechatSellerPhoto: app.globalData.store.getters.userInfo.avatarUrl,
            wechatSellerNick: app.globalData.store.getters.userInfo.nickName
        });
        return {
            title: `来自 ${app.globalData.store.getters.userInfo.nickName} 的分享下单`,
            path: `/pages/index/index?shevlesCode=${this.shevlesCode}`
        };
    },
    methods: {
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
         * 判断有误默认寄件人地址
         */
        getDefaultSendAddress: async function () {
            const res = await getDefaultSendAddress({});

            if (!res.status || !res.result) {
                this.setData({
                    hasDefaultSendAddress: false
                });
            } else {
                this.setData({
                    hasDefaultSendAddress: true
                });
            }
        },

        /**
         * 获取待分享商品列表
         */
        bbkQueryProductList: async function () {
            if (this.currentTotal >= this.total) {
                this.setData({
                    loadOver: true
                });
                return;
            } else {
                this.setData({
                    loadOver: false
                });
            }

            const param = {
                extention: this.extention,
                pageNumber: this.pageNumber,
                pageSize: 10
            };
            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            const res = await bbkQueryProductList(param);

            try {
                if (res.status) {
                    var array = res.list;

                    for (var i = 0; i < array.length; i++) {
                        array.checked = false;
                        var value = array[i].price + '';
                        array[i].price = utils.price(value);
                    }

                    this.setData({
                        list: this.list.concat(array),
                        currentTotal: this.currentTotal + res.list.length,
                        total: res.total,
                        all: false
                    });
                    this.setData({
                        isEmpty: this.total === 0 ? false : true,
                        loadOver: this.currentTotal >= this.total ? true : false
                    });
                }

                uni.hideLoading();
                uni.stopPullDownRefresh();
            } catch (e) {
                console.log(e);
                uni.hideLoading();
            }
        },

        /**
         * 为选择商品不能分享
         */
        shareFunc: function () {
            if (this.idList.length == 0) {
                uni.showModal({
                    title: '提示',
                    content: '请选择需要分享的商品',
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA',
                    showCancel: false
                });
                return;
            }

            if (!this.hasDefaultSendAddress) {
                uni.showModal({
                    title: '提示',
                    content: '您还未设置默认寄件人信息，请设置后再分享。',
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA',
                    success: (res) => {
                        if (res.confirm) {
                            uni.navigateTo({
                                url: '/pagesPackage/sendAddressBook/sendAddressBook'
                            });
                        }
                    }
                });
                return;
            }
        },

        /**
         * 查询
         */
        searchEvent: function (e) {
            this.setData({
                extention: e.detail
            });
            this.reloadData();
        },

        /**
         * 重新加载数据列表
         */
        reloadData: function () {
            this.setData({
                list: [],
                pageNumber: 1,
                currentTotal: 0,
                total: 1,
                idList: [],
                allGoods: 0
            });
            this.bbkQueryProductList();
        },

        /**
         * 全部
         */
        selectAllFunc: function () {
            const array = this.list;
            var temp = [];

            for (var i = 0; i < array.length; i++) {
                this.list[i].checked = !this.all;
                this.setData({
                    allGoods: !this.all ? array.length : 0
                });
                temp.push(array[i].id);
            }

            this.setData({
                idList: !this.all ? temp : [],
                all: !this.all
            });
        },

        /**
         * 选择要分享的商品
         */
        selectFunc: function (e) {
            const that = this;
            const index = parseInt(e.currentTarget.id);
            const array = that.list[index];
            var temp = that.idList;
            that.list[index].checked = !array.checked;

            if (array.checked) {
                temp.push(array.id);
            } else {
                const i = temp.indexOf(array.id);

                if (i >= 0) {
                    temp.splice(i, 1);
                    that.setData({
                        all: false
                    });
                }
            }

            that.setData({
                idList: temp,
                allGoods: temp.length
            });

            if (that.idList.length === that.list.length) {
                that.setData({
                    allGoods: that.list.length,
                    all: !this.all
                });
            }
        }
    }
};
</script>
<style>
.content {
    padding-bottom: 110rpx;
}

.item {
    position: relative;
    width: 100%;
    padding: 20rpx 30rpx;
    font-size: 0;
    box-sizing: border-box;
    background-color: #fff;
    border-bottom: 1px solid #e6e6e6;
}

.img-box {
    display: inline-block;
    position: relative;
    width: 100rpx;
    height: 100rpx;
    margin-left: 50rpx;
    margin-right: 18rpx;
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

.name-box {
    display: inline-block;
    width: calc(100% - 305rpx);
    font-size: 26rpx;
    vertical-align: top;
}

.name2 {
    margin-top: 25rpx;
}

.money {
    display: inline-block;
    width: 135rpx;
    line-height: 100rpx;
    font-size: 26rpx;
    text-align: right;
    color: #0f92f4;
    vertical-align: top;
}

.btn100 {
    font-size: 0;
    border-top: 1rpx solid #e6e6e6;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    background-color: #fff;
}

.btn50 {
    width: 200rpx;
    height: 80rpx;
    line-height: 80rpx;
    border-radius: 10rpx;
    padding: 0;
}

.select {
    display: inline-block;
    width: calc(100% - 224rpx);
    height: 100rpx;
    line-height: 100rpx;
    font-size: 32rpx;
    color: #666;
    padding-left: 75rpx;
    background-color: #fff;
    box-sizing: border-box;
    vertical-align: top;
}

.isAll {
    color: #0f92f4;
}

.icon-box {
    display: inline-block;
    position: absolute;
    top: 20rpx;
    left: 0;
    z-index: 10;
    width: 80rpx;
    height: 100rpx;
    vertical-align: top;
}

.icon-box2 {
    position: absolute;
    top: 0;
    left: 0;
    right: 30rpx;
    z-index: 30;
    width: 190rpx;
    height: 100rpx;
}

.icon,
.icon2 {
    position: absolute;
    left: 30rpx;
    top: 50%;
    margin-top: -15rpx;
}

.icon2 {
    margin-top: -31rpx;
}

.share {
    display: inline-block;
    width: 19rpx;
    height: 25rpx;
    margin-right: 10rpx;
}
</style>
