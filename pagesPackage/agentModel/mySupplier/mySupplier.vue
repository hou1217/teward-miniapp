<template>
    <!-- pagesPackage/agentModel/mySupplier/mySupplier.wxml -->
    <view class="mySupplier">
        <!-- 暂无供货商信息 -->
        <view class="QRCodeBox" v-if="supplierList.length === 0">
            <view class="addAgentPrompt wordWrap">扫码加入他人的代理，可共享对方的商品并可提交订单给他</view>
            <image src="https://fscdn.zto.com/fs8/M05/D1/96/wKhBD14XJ-CAeIVSAABcZLkltVk690.png"></image>
            <view>暂无供货商</view>
        </view>

        <!-- 我的供货商列表 -->
        <view class="mySupplierList" v-if="supplierList.length > 0">
            <view
                :class="'mySupplierItem ' + (supplierItem.id === item.id ? 'borderStyle' : '')"
                @tap.stop.prevent="selectedSupplier"
                :data-item="item"
                v-for="(item, index) in supplierList"
                :key="index"
            >
                <view class="itemCon" :data-item="item">
                    <view :class="'userAgentCon ' + (item.status === 0 ? 'greyColor' : '')">
                        <image :src="item.wxAvatar" class="userImage"></image>
                        <view class="agentCon">
                            <view class="userName">{{ item.wxNickname }}</view>
                            <view class="companyName">{{ item.companyName }}</view>
                            <view class="agentDate" v-if="item.status === 1">{{ item.cooperationTime }}</view>
                            <view class="agentDate" v-if="item.status === 0">{{ item.endTime }}</view>
                        </view>
                    </view>
                    <view class="agentState" v-if="item.status === 1">已合作</view>
                    <view class="agentState" v-if="item.status === 0">已终止</view>
                </view>
            </view>
            <view v-if="supplierList.length !== 0">
                <view class="loadOver" v-if="!allData">数据已加载完全</view>
                <view class="loadOver" v-if="allData">上拉加载更多...</view>
            </view>
        </view>

        <view class="invitationAgentBox" v-if="supplierList.length !== 0">
            <button class="invitationAgentBtn" @tap.stop.prevent="submitSelected">确定</button>
        </view>
    </view>
</template>

<script>
// pagesPackage/agentModel/mySupplier/mySupplier.js
import { querySupplierInfo } from '../../../utils/service';
export default {
    data() {
        return {
            supplierList: [],

            // 供货商列表
            pageNum: 1,

            // 当前页码
            allData: false,

            // 数据是否加载完成
            total: 0,

            // 数据总条数
            // 单个供货商信息
            supplierItem: null,

            refreshFlag: false
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        this.setData({
            supplierList: [],
            pageNum: 1
        });
        this.querySupplierInfo();
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        this.setData({
            supplierList: [],
            pageNum: 1
        });
        this.querySupplierInfo();
        uni.stopPullDownRefresh();
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        let pageNum = this.pageNum;
        let total = this.total;
        pageNum++;

        if (pageNum <= Math.ceil(total / 10)) {
            this.querySupplierInfo();
        } else {
            this.setData({
                allData: true
            });
        }
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
        // 选择供货商
        selectedSupplier: function (e) {
            let item = e.currentTarget.dataset.item;
            this.setData({
                supplierItem: item
            });
        },

        // 确定选择供货商
        submitSelected: function () {
            let item = this.supplierItem;

            if (!item) {
                uni.showToast({
                    title: '请选择供货商',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (item.status === 1) {
                let lastPage = getCurrentPages()[getCurrentPages().length - 2];
                lastPage.setData({
                    supplierItem: item,
                    refreshFlag: true
                });
				uni.setStorageSync('selectedSupplier', item)
                uni.navigateBack({
                    delta: 1
                });
            }

            if (item.status === 0) {
                uni.showModal({
                    title: '暂无供货商',
                    content: '您与供货商关系已终止合作，不可以继续提交',
                    cancelText: '取消',
                    confirmText: '查看详情',
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA',
                    success: function (res) {
                        if (res.confirm) {
                            const supplierItem = JSON.stringify({
                                agentInfoVo: {
                                    userName: item.agentName,
                                    companyName: item.agentCompanyName,
                                    companyMobile: item.agentCompanyMobile,
                                    cooperationTime: item.applyDate,
                                    mobile: item.mobile,
                                    address: item.address,
                                    idType: item.idType,
                                    idNumber: item.idNumber,
                                    contactProvince: item.contactProvince,
                                    contactCity: item.contactCity,
                                    contactCounty: item.contactCounty
                                },
                                supplierInfoVo: {
                                    companyName: item.companyName,
                                    wxAvatar: item.wxAvatar,
                                    wxNickname: item.wxNickname
                                },
                                status: item.status,
                                endCooperationTime: item.endTime
                            });
                            uni.navigateTo({
                                url: `/pagesPackage/agentModel/supplierDetail/supplierDetail?supplierItem=${supplierItem}`
                            });
                        } else if (res.cancel) {
                        }
                    }
                });
            }
        },

        // 获取供货商列表
        querySupplierInfo() {
            uni.showLoading({
                title: '加载数据中...',
                mask: true
            });
            let mySupplierList = this.supplierList;
            querySupplierInfo({
                supplierAgentRelationshipDto: JSON.stringify({
                    pageSize: 10,
                    pageNum: this.pageNum
                })
            }).then((res) => {
                if (res.status) {
                    mySupplierList = [...mySupplierList, ...res.list];
                    this.setData({
                        supplierList: mySupplierList,
                        total: res.total,
                        allData: this.pageNum === Math.ceil(res.total / 10)
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }

                uni.hideLoading();
            });
        }
    }
};
</script>
<style>
/* pagesPackage/agentModel/mySupplier/mySupplier.wxss */

/* 省略号 */
.ellipsis {
    text-overflow: ellipsis;
    overflow: hidden;
    word-wrap: break-word;
}

/* 换行 */
.wordWrap {
    word-wrap: break-word;
    word-break: break-all;
    overflow: hidden;
}

.QRCodeBox {
    text-align: center;
    padding: 200rpx 150rpx 0;
    font-size: 30rpx;
    color: #333;
}

.addAgentPrompt {
    color: #999999;
    margin-bottom: 20rpx;
}

.QRCodeBox image {
    width: 400rpx;
    height: 400rpx;
    margin-bottom: 50rpx;
}

.mySupplierList {
    padding: 20rpx 30rpx 100rpx;
    box-sizing: border-box;
}

.mySupplierItem {
    background: #fff;
    border-radius: 20rpx;
    overflow: hidden;
    margin-bottom: 20rpx;
}

.itemCon {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    font-size: 30rpx;
    border-bottom: 2rpx solid #e6e6e6;
    padding: 20rpx 30rpx;
}

.mySupplierItem .itemCon {
    border-bottom: none;
}

.userAgentCon {
    width: 500rpx;
    display: flex;
    align-items: flex-start;
}

.userImage {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    margin-right: 20rpx;
}

.companyName,
.userName {
    margin-bottom: 14rpx;
}

.agentDate {
    color: #999999;
}

.invitationAgentBox {
    padding: 10rpx 20rpx;
    width: 100%;
    position: fixed;
    bottom: 0;
    background: #fff;
    box-sizing: border-box;
}

.invitationAgentBtn {
    height: 88rpx;
    font-size: 32rpx;
    background: #3b95fa;
    color: #fff;
    line-height: 88rpx;
}

.loadOver {
    width: 100%;
    height: 70rpx;
    line-height: 70rpx;
    text-align: center;
    color: #999;
    font-size: 24rpx;
    background-color: #f2f4f7;
}

.borderStyle {
    border: 2rpx solid #3b95fa;
}

.greyColor {
    color: #999 !important;
}
</style>
