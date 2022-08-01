<template>
    <block>
        <view class="agentManagement">
            <!-- nav -->
            <view class="agentNav">
                <view :class="'nav ' + (selectedNav === 1 ? 'selectedNav' : '')" @tap="handleSelectedNav" :data-index="1">我的代理</view>
                <view :class="'nav ' + (selectedNav === 2 ? 'selectedNav' : '')" @tap="handleSelectedNav" :data-index="2">我的供货商</view>
            </view>
            <!-- nav -->

            <view class="addAgent" v-if="selectedNav === 1 && !QRCode && !listLoading">
                <view class="addAgentPrompt wordWrap">他人扫码即可加入代理，可提交订单给你打印发货</view>
                <image src="https://fscdn.zto.com/fs8/M05/D1/96/wKhBD14XJ-CAeIVSAABcZLkltVk690.png"></image>
                <view class="noSettingPrompt">暂未设置，请去中通快递管家网页版</view>
                <view class="website">yundadan.zto.com</view>
            </view>

            <view class="QRCodeBox" v-if="QRCode && selectedNav === 1 && myAgentList.length === 0 && !listLoading">
                <view class="addAgentPrompt wordWrap">他人扫码即可加入代理，可提交订单给你打印发货</view>
                <image :src="'data:image/jpeg;base64,' + QRCode"></image>
                <button class="invitationAgent" @tap.stop.prevent="handleInvitationAgent">邀请代理</button>
            </view>

            <!-- 暂无供货商信息 -->
            <view class="QRCodeBox" v-if="selectedNav === 2 && mySupplierList.length === 0 && !listLoading">
                <view class="addAgentPrompt wordWrap">扫码加入他人的代理，可共享对方的商品并可提交订单给他</view>
                <image src="https://fscdn.zto.com/fs8/M05/D1/96/wKhBD14XJ-CAeIVSAABcZLkltVk690.png"></image>
                <view>暂无供货商</view>
            </view>

            <!-- 我的代理列表 -->
            <view class="myAgentList" v-if="selectedNav === 1 && myAgentList.length > 0">
                <view class="myAgentItem" v-for="(item, index) in myAgentList" :key="index">
                    <view class="itemCon" :data-item="item" @tap="handleToDetail">
                        <view :class="'userAgentCon ' + (item.status === 0 ? 'greyColor' : '')">
                            <image :src="item.agentWxAvatar" class="userImage"></image>
                            <view class="agentCon">
                                <view class="userName">{{ item.agentName }}</view>
                                <view class="companyName">{{ item.agentCompanyName }}</view>
                                <view class="agentDate">{{ item.cooperationTime }}</view>
                            </view>
                        </view>
                        <view class="agentState" v-if="item.status === 1">已合作</view>
                        <view class="agentState" v-if="item.status === 0">已终止</view>
                    </view>

                    <view class="operation" v-if="item.status === 1">
                        <button class="breakUpPartnership" :data-item="item" @tap.stop.prevent="breakUpPartnership">终止合作</button>
                    </view>

                    <view class="operation" v-if="item.status === 0">
                        <button class="breakUpPartnership" :data-item="item" @tap.stop.prevent="handleRecooperate">重新合作</button>
                    </view>
                </view>

                <view v-if="myAgentList.length !== 0">
                    <view class="loadOver" v-if="allData">数据已加载完全</view>
                    <view class="loadOver" v-if="!allData">上拉加载更多...</view>
                </view>
            </view>

            <!-- 我的供货商列表 -->
            <view class="mySupplierList" v-if="selectedNav === 2">
                <view class="mySupplierItem" v-for="(item, index) in mySupplierList" :key="index">
                    <view class="itemCon" :data-item="item" @tap="toSupplierDetail">
                        <view class="userAgentCon">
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
                <view v-if="mySupplierList.length !== 0">
                    <view class="loadOver" v-if="allData">数据已加载完全</view>
                    <view class="loadOver" v-if="!allData">上拉加载更多...</view>
                </view>
            </view>

            <view class="invitationAgentBox" v-if="selectedNav === 1 && myAgentList.length > 0">
                <button class="invitationAgentBtn" @tap="handleInvitationAgent">邀请代理</button>
            </view>
        </view>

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
                        <view class="invitationTotolText">分享海报</view>
                    </button>

                    <button open-type="share" class="shareBtn">
                        <image src="/static/images/invatationLink.png" class="poster"></image>
                        <view class="invitationTotolText">分享链接</view>
                    </button>
                </view>
            </view>
        </van-popup>

        <canvasdrawer :painting="painting" @getImage="eventGetImage" />

        <canvas class="canvas-code" canvas-id="myQrcode" style="background: #fff; width: 200px; height: 200px" />

        <!-- 海报弹窗 -->
        <van-popup :show="posterVisible" custom-class="popup" @touchmove.native.stop.prevent="touchmove" @close="cancelPoster" @click-overlay="cancelPoster">
            <view class="posterPrinterTotol">
                <view class="posterImageBox">
                    <image :src="cardImageUrl" class="posterImage"></image>
                </view>
                <view class="buttonBox">
                    <view class="savePoster" @tap="savePoster">保存</view>
                </view>
            </view>
            <image class="cancelPoster" @tap="cancelPoster" src="https://fscdn.zto.com/fs8/M03/51/63/wKhBEF5NP32AQ2IJAAALYQRvuPQ804.png"></image>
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
    </block>
</template>

<script>
import canvasdrawer from '@/components/canvasdrawer/canvasdrawer';
import vanPopup from '../../../components/popup/index';
// pages/agent/agent.js
import { wxGetUserInfo, wxLogin, miniappLogin, login, setBuriedPoint, base64src, getMyAgentList, querySupplierInfo, updateSupplierAgentRelationship } from '../../../utils/service';
import regeneratorRuntime from '../../../libs/regenerator';
const app = getApp();
export default {
    components: {
        canvasdrawer,
        vanPopup
    },
    data() {
        return {
            selectedNav: 1,

            // 导航菜单，1：我的代理，2：我的供货商
            isSetting: false,

            invitationVisible: false,

            // 邀请弹窗
            authVisible: false,

            // 授权弹窗
            mySupplierList: [],

            // 我的供货商列表数据
            myAgentList: [],

            // 我的代理列表数据
            listLoading: true,

            // 我的代理列表加载状态
            QRCode: null,

            // 我的代理 二维码数据
            painting: null,

            // 画图数据
            cardImageUrl: '',

            // 海报路径
            qrCodeCode: null,

            // 扫描后二维码中的code
            pageNum: 1,

            // 当前页码
            allData: false,

            // 数据是否加载完成
            // 数据总条数
            total: 0,

            posterVisible: false
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        if (!this.handleUserAuth()) {
            return;
        }

        this.setData({
            mySupplierList: [],
            // 我的供货商列表数据
            myAgentList: [],
            // 我的代理列表数据
            listLoading: true,
            pageNum: 1,
            total: 0
        });

        if (this.selectedNav === 1) {
            this.getMyAgentList();
        }

        if (this.selectedNav === 2) {
            this.querySupplierInfo();
        }
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        this.setData({
            mySupplierList: [],
            // 我的供货商列表数据
            myAgentList: [],
            // 我的代理列表数据
            listLoading: true,
            pageNum: 1,
            total: 0
        });

        if (this.selectedNav === 1) {
            this.getMyAgentList();
        }

        if (this.selectedNav === 2) {
            this.querySupplierInfo();
        }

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
            this.setData({
                pageNum: pageNum,
                allData: pageNum === Math.ceil(total / 10)
            });

            if (this.selectedNav === 1) {
                this.getMyAgentList();
            }

            if (this.selectedNav === 2) {
                this.querySupplierInfo();
            }
        } else {
            this.setData({
                allData: true
            });
        }
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {
        return {
            title: `${app.globalData.store.getters.userInfo.nickName}邀请你加入代理，订单可提交他`,
            imageUrl: this.QRCode,
            path: `/pages/index/index?scene=code:${this.qrCodeCode};type:2`
        };
    },
    methods: {
        // 终止合作
        breakUpPartnership: function (e) {
            let item = e.currentTarget.dataset.item;
            let that = this;
            uni.showModal({
                title: '提示',
                content: '确认终止合作？终止合作后，代理将无法提交订单给你',
                confirmText: '终止合作',
                cancelColor: '#333333',
                confirmColor: '#3B95FA',

                success(res) {
                    if (res.confirm) {
                        updateSupplierAgentRelationship({
                            supplierAgentRelationDto: JSON.stringify({
                                id: item.id,
                                status: 0
                            })
                        }).then((res) => {
                            if (res.status) {
                                uni.showToast({
                                    title: '合作已终止',
                                    icon: 'none',
                                    mask: true
                                });
                                that.setData({
                                    myAgentList: [],
                                    listLoading: true
                                });
                                that.getMyAgentList();
                            } else {
                                if (res.statusCode === 201) {
                                    uni.showModal({
                                        title: '终止失败',
                                        content: '亲，终止合作前请先把该代理提交的订单处理完成',
                                        showCancel: false,
                                        confirmText: '知道了',
                                        confirmColor: '#3B95FA',
                                        success: (res) => {}
                                    });
                                } else {
                                    uni.showToast({
                                        title: res.message,
                                        icon: 'none',
                                        mask: true
                                    });
                                }
                            }
                        });
                    } else if (res.cancel) {
                    }
                }
            });
        },

        // 重新合作
        handleRecooperate: function (e) {
            let item = e.currentTarget.dataset.item;
            let that = this;
            uni.showModal({
                title: '提示',
                content: '确认重新合作？重新合作后，该代理将可以重新提交订单给您',
                confirmText: '重新合作',
                cancelColor: '#333333',
                confirmColor: '#3B95FA',

                success(res) {
                    if (res.confirm) {
                        updateSupplierAgentRelationship({
                            supplierAgentRelationDto: JSON.stringify({
                                id: item.id,
                                status: 1
                            })
                        }).then((res) => {
                            if (res.status) {
                                uni.showToast({
                                    title: '已重新合作',
                                    icon: 'none',
                                    mask: true
                                });
                                that.setData({
                                    myAgentList: [],
                                    listLoading: true
                                });
                                that.getMyAgentList();
                            } else {
                                uni.showToast({
                                    title: res.message,
                                    icon: 'none',
                                    mask: true
                                });
                            }
                        });
                    } else if (res.cancel) {
                    }
                }
            });
        },

        // 关闭授权弹窗
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        // 邀请下单 打开邀请弹窗
        handleInvitationAgent() {
            this.setData({
                invitationVisible: true
            });
        },

        // 关闭邀请弹窗
        closeInvitationPopup: function () {
            this.setData({
                invitationVisible: false
            });
        },

        // 分享海报
        sharePoster: async function () {
            if (!this.handleUserAuth()) {
                return;
            }

            const that = this;
            base64src('data:image/jpeg;base64,' + this.QRCode, (filePath) => {
                let obj = {
                    width: 280,
                    height: 320,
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
                            top: 20,
                            left: 20,
                            width: 44,
                            height: 44
                        },
                        {
                            type: 'text',
                            content: app.globalData.store.getters.userInfo.nickName + '(微信昵称)',
                            fontSize: 14,
                            color: '#333',
                            textAlign: 'left',
                            top: 20,
                            left: 75
                        },
                        {
                            type: 'text',
                            content: '邀请你加入代理',
                            fontSize: 14,
                            color: '#333',
                            textAlign: 'left',
                            top: 40,
                            left: 75
                        },
                        {
                            type: 'image',
                            url: filePath,
                            top: 65,
                            left: 40,
                            width: 190,
                            height: 175
                        },
                        {
                            type: 'text',
                            content: '扫码加入他人代理，可共享对方',
                            fontSize: 14,
                            color: '#666',
                            textAlign: 'left',
                            width: 300,
                            top: 260,
                            left: 40
                        },
                        {
                            type: 'text',
                            content: '的商品并可提交订单给他',
                            fontSize: 14,
                            color: '#666',
                            textAlign: 'left',
                            width: 300,
                            top: 280,
                            left: 60
                        }
                    ]
                };
                console.log(obj);
                that.setData({
                    painting: obj
                });
            });
        },

        // 获取画板绘画的图片路径
        eventGetImage: function (url) {
            let cardImageUrl = url.detail.tempFilePath;

            if (cardImageUrl) {
                this.setData({
                    cardImageUrl,
                    painting: {},
                    posterVisible: true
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

        // 登录判断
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
                    this.closeAuthPopup();
                    let params = {
                        eventId: '00002'
                    };
                    setBuriedPoint(params);
                });
            });
        },

        // 导航菜单选择 1：我的代理，2：我的供货商
        handleSelectedNav(e) {
            const index = e.currentTarget.dataset.index;

            if (index === 1) {
                this.setData({
                    myAgentList: []
                });
                this.getMyAgentList();
            }

            if (index === 2) {
                this.setData({
                    mySupplierList: []
                });
                this.querySupplierInfo();
            }

            this.setData({
                selectedNav: index
            });
        },

        // 我的供应商详情
        toSupplierDetail(e) {
            const item = e.currentTarget.dataset.item;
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
                    contactCounty: item.contactCounty,
                    remark: item.remark
                },
                supplierInfoVo: {
                    companyName: item.companyName,
                    wxAvatar: item.wxAvatar,
                    wxNickname: item.wxNickname
                },
                relationId: item.id,
                // 关系id
                status: item.status,
                endCooperationTime: item.endTime
            });
            uni.navigateTo({
                url: `/pagesPackage/agentModel/supplierDetail/supplierDetail?supplierItem=${supplierItem}`
            });
        },

        // 代理详情
        handleToDetail(e) {
            let agentItem = JSON.stringify(e.currentTarget.dataset.item);
            uni.navigateTo({
                url: `/pagesPackage/agentModel/agentDetail/agentDetail?agentItem=${agentItem}`
            });
        },

        // 获取我的代理列表
        getMyAgentList() {
            uni.showLoading({
                title: '加载数据中...',
                mask: true
            });
            let myAgentList = this.myAgentList;
            getMyAgentList({
                supplierAgentRelationshipDto: JSON.stringify({
                    pageSize: 10,
                    pageNum: this.pageNum
                })
            }).then((res) => {
                if (res.status) {
                    myAgentList = [...myAgentList, ...res.result.agentRelationshipVos];
                    let array;
                    let base64;
                    if (res.result.code) {
                        array = uni.base64ToArrayBuffer(res.result.code.replace(/[\r\n]/g, ''));
                        base64 = uni.arrayBufferToBase64(array);
                    }

                    console.log(Math.ceil(res.result.total / 10));
                    this.setData({
                        myAgentList: myAgentList,
                        QRCode: base64 || null,
                        qrCodeCode: res.result.qrCodeCode,
                        total: res.result.total,
                        listLoading: false,
                        allData: this.pageNum === Math.ceil(res.result.total / 10)
                    });
                } else {
                    this.setData({
                        listLoading: false
                    });
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }

                uni.hideLoading();
            });
        },

        // 获取供货商列表
        querySupplierInfo() {
            uni.showLoading({
                title: '加载数据中...',
                mask: true
            });
            let mySupplierList = this.mySupplierList;
            querySupplierInfo({
                supplierAgentRelationshipDto: JSON.stringify({
                    pageSize: 10,
                    pageNum: this.pageNum
                })
            }).then((res) => {
                if (res.status) {
                    mySupplierList = [...mySupplierList, ...res.list];
                    this.setData({
                        mySupplierList: mySupplierList,
                        total: res.total,
                        listLoading: false,
                        allData: this.pageNum === Math.ceil(res.total / 10)
                    });
                } else {
                    this.setData({
                        listLoading: false
                    });
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }

                uni.hideLoading();
            });
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
/* pages/agent/agent.wxss */

.agentNav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
}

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

.nav {
    width: 50%;
    padding: 20rpx 0;
    font-size: 30rpx;
    color: #333333;
    border-bottom: 4rpx solid #fff;
    text-align: center;
}

.selectedNav {
    color: #3b95fa;
    border-bottom: 4rpx solid #3b95fa;
}

.addAgent,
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

.addAgent image {
    width: 280rpx;
    height: 280rpx;
    margin-bottom: 150rpx;
}

.noSettingPrompt {
    margin-bottom: 14rpx;
}

.website {
    color: #3b95fa;
}

.QRCodeBox image {
    width: 400rpx;
    height: 400rpx;
    margin-bottom: 50rpx;
}

.invitationAgent {
    width: 400rpx;
    height: 88rpx;
    font-size: 32rpx;
    background: #3b95fa;
    color: #fff;
    line-height: 88rpx;
}

.myAgentList {
    padding: 20rpx 30rpx 100rpx;
    box-sizing: border-box;
}

.myAgentItem {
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

.greyColor {
    color: #999 !important;
}

.operation {
    padding: 10rpx 30rpx;
}

.breakUpPartnership {
    width: 200rpx;
    height: 60rpx;
    background: #fff;
    border: 2rpx solid #3b95fa;
    color: #3b95fa;
    font-size: 30rpx;
    line-height: 60rpx;
    margin-right: 0;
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

.mySupplierItem .itemCon {
    border-bottom: none;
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

/* 邀请弹窗 */
.popup {
    background: rgba(0, 0, 0, 0) !important;
    position: relative;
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

.buttonBox {
    display: flex;
    border: 2rpx solid #ccc;
    align-items: center;
    justify-content: space-between;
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

.posterPrinterTotol {
    width: 290px;
    height: 465px;
    border-radius: 20rpx;
    overflow: hidden;
    background: #fff;
    margin-top: 200rpx;
}

.posterImageBox {
    padding: 10px 0 0 10px;
}

.posterImage {
    width: 280px;
    height: 410px;
}

.cancelPoster {
    width: 60rpx;
    height: 60rpx;
    position: absolute;
    right: 0rpx;
    top: 120rpx;
}

.savePoster {
    width: 100%;
    padding: 20rpx 30rpx;
    text-align: center;
    font-size: 30rpx;
    color: #3b95fa;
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
</style>
