<template>
    <block>
        <!-- 无协议快递员 -->

        <view v-if="haveCourier === false" class="no-price no-courier">
            <image src="/static/images/noprice.png"></image>
            <view class="des">{{ noCourier.tips }}</view>
            <view class="remind-btn" @tap="jumpPage" :data-url="noCourier.url">{{ noCourier.butcontaint }}</view>
        </view>
        <!-- 有协议快递员 -->
        <view v-if="haveCourier">
            <view class="top">
                <view class="tips" v-if="showTips">
                    账单从2020年4月1日开始统计，每日4点更新
                    <view class="close" @tap="closeTips">x</view>
                </view>
                <searchTime
					ref="searchTimeRef"
                    id="searchTime"
                    :search="false"
                    :time="true"
                    :isBill="true"
                    from="billManagement"
                    normal="输入运单号查询"
                    :shopVisible="false"
                    @timeRange="timeRangeEvent"
                    @searchValue="searchValue"
                    :showRelated="false"
                ></searchTime>
                <view class="face-sheet-check">
                    <view class="bill-code-wap" @tap="changeBillList">
                        <view>{{ currentBill.staffName }} ( {{ currentBill.staffCode }} )</view>
                        <image class="image_arrow" src="/static/pages/images/arrow_down.png"></image>
                    </view>
                    <view v-if="priceSetted === true" class="price-list" @tap="toPriceList">
                        价格表
                        <text class="text">></text>
                    </view>
                </view>
            </view>
            <view v-if="priceSetted === true">
                <view v-if="billInfoList.length">
                    <view :class="'bill-list,' + (showTips ? '' : 'mt202')">
                        <view class="list-item" @tap="toOrderDetail" :data-item="item" v-for="(item, index) in billInfoList" :key="index">
                            <view class="main-left">
                                <view class="show-font"><text>收</text></view>

                                <view class="bill-info">
                                    <view>{{ item.billCode }}</view>
                                    <view>
										<text v-if="item.receiverProv">{{ item.receiverProv }}</text>
                                        <text v-if="item.weight">{{ item.weight }}kg</text>
                                    </view>
                                    <view>{{ filter.formatTimeHan(item.orderDate) }}</view>
                                </view>
                            </view>

                            <view class="bill-price" v-if="item.cost || item.cost === 0">{{ item.cost }}</view>

                            <view class="remind" @tap.stop.prevent="remindCourierThis" v-else>未设置</view>
                        </view>
                        <view class="loadOver" v-if="totalNum > billInfoList.length">上拉加载更多...</view>
                        <view class="loadOver" v-else>数据已加载完全</view>
                    </view>
                    <view class="bottom-wrapper">
                        <view class="total">
                            <view class="weight"><text v-if="totalNum">{{ totalNum }}件</text><text v-if="totalWeight">,{{totalWeight}}kg</text></view>
                           <view class="price" v-if="totalPrice"> ¥ {{ totalPrice }}</view>
                        </view>
                        <view class="download-btn" @tap="downloadBill">下载</view>
                    </view>
                    <view
                        @touchmove.stop.prevent="buttonMove"
                        class="remind-btn-float"
                        @touchstart="buttonStart"
                        @touchend="buttonEnd"
                        :style="'top:' + buttonTop + 'px;'"
                        @tap.stop.prevent="remindCourierThis"
                    >
                        提醒快递员设置报价
                    </view>
                </view>
                <view v-else :class="'bill-list,no-price,' + (showTips ? '' : 'mt202')">
                    <image src="/static/images/noprice.png"></image>
                    <view>暂无相关账单数据</view>
                </view>
            </view>
            <view v-if="priceSetted === false">
                <view :class="'bill-list,no-price,' + (showTips ? '' : 'mt202')">
                    <view v-if="!remindStatus">
                        <image src="/static/images/noprice.png"></image>
                        <view>您绑定的协议快递员未设置报价，</view>
                        <view>无法显示账单数据</view>
                        <view class="remind-btn" @tap="remindCourier">提醒快递员设置报价</view>
                    </view>
                    <view v-else>
                        <image src="/static/images/notice.png"></image>
                        <!-- <view>已提醒，可联系快递员<text class="phone" bindtap="callUp" data-phone="{{staffMobile}}">{{staffMobile}}</text></view> -->
                        <view>已提醒，{{ countDownTime }}后可再次提醒</view>
                        <view>业务员设置报价后次日生效</view>
                    </view>
                </view>
            </view>
        </view>
        <van-popup :show="billListShow" position="bottom" @close="onClose" @click-overlay="closePup">
            <view class="bill-wrapper">
                <view class="bill-item" @tap="onSelectedCourierlist" :data-bill="item" :data-html="true" v-for="(item, index) in staff" :key="index">
                    {{ item.staffName }} ( {{ item.staffCode }} )
                </view>
            </view>
        </van-popup>
    </block>
</template>
<script module="filter" lang="wxs" src="../../utils/filter.wxs"></script>
<script>
import searchTime from '../../pages/components/searchTime/searchTime';
import vanPopup from '../../components/popup/index';
import iPopup from '../../components/popup/index';
// pages/bill-management/bill-management.js
import { GetProtocolDetailsByUser, pageProtocolStatment, exportStatment, pollingExportStatus, setPriceRemind } from '../../utils/service';
import { yearMonthDay, countDown } from '../../utils/util.js';
import { dto } from '../../utils/userDto';
const helpUrl = 'https://mp.weixin.qq.com/s/sh_LZkLbV4UvHR3Ch9xzqQ';
import regeneratorRuntime from '../../libs/regenerator';
var startPoint;
export default {
    components: {
        searchTime,
        vanPopup,
        iPopup
    },
    data() {
        return {
            billListShow: false,
            showTips: false,
            billList: [],

            currentBill: {
                staffName: '',
                staffCode: ''
            },

            totalWeight: 320,
            totalNum: 120,
            totalPrice: 3815.45,
            billInfoList: [],
            searchTimePara: '',
            haveCourier: null,

            noCourier: {
                tips: '',
                butcontaint: '',
                url: ''
            },

            buttonTop: 0,
            buttonLeft: 0,
            windowHeight: '',
            windowWidth: '',
            priceSetted: null,
            billcode: null,
            current: 1,
            pageSize: 10,
            remindStatus: false,
            exportTaskId: '',
            timeOutHandler: '',
            countDownTime: '',
            staffMobile: '',
            oneceTimeHandler: '',
            staff: '',
            before: '',
            after: ''
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        this.initPage()
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
        // this.searchTime = this.$refs.searchTime;
        // this.initPage();
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {},
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {
        clearInterval(this.timeOutHandler);
        clearInterval(this.oneceTimeHandler);
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: async function () {
        this.setData({
            current: 1
        });
        await this.getBillInfoList('refresh');
        uni.stopPullDownRefresh();
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        if (this.current * 10 < this.totalNum) {
            this.setData({
                current: this.current + 1
            });
            this.getBillInfoList();
        }
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
        closeTips() {
            uni.setStorageSync('showTips', false);
            this.setData({
                showTips: false
            });
        },

        onSelectedCourierlist(event) {
            this.setData({
                current: 1,
                totalNum: 0,
                currentBill: event.target.dataset.bill,
                billListShow: false
            });

            if (event.target.dataset.html) {
                this.getBillInfoList('refresh');
            }
        },

        toOrderDetail(event) {
            // console.log(event)
            const item = event.currentTarget.dataset.item;
            uni.navigateTo({
                url: '/pagesPackage/bill-detail/bill-detail?id=' + item.id + '&shopId=' + item.shopId + '&billCode=' + item.billCode
            });
        },

        async downloadBill() {
            var params = {
                startDate: this.before,
                endDate: this.after,
                staffCode: this.currentBill.staffCode,
                billCode: this.billcode,
                current: this.current,
                pageSize: this.pageSize
            };
            const res = await exportStatment({
                request: JSON.stringify(params)
            });

            if (res.status) {
                uni.showLoading({
                    title: '下载中'
                });
                this.checkBillStatus(res.result);
            } else {
                uni.showToast({
                    title: res.message,
                    icon: 'none',
                    duration: 2000
                }); // return
            }

            this.oneceTimeHandler = setTimeout(() => {
                uni.hideLoading();

                if (this.timeOutHandler != '' && typeof this.timeOutHandler === 'number') {
                    clearInterval(this.timeOutHandler);
                    uni.showToast({
                        title: '下载超时，请重试',
                        icon: 'none',
                        mask: true
                    });
                }
            }, 30000);
        },

        checkBillStatus(exportTaskId) {
            this.timeOutHandler = setTimeout(() => {
                var params = {
                    exportTaskId
                };
                pollingExportStatus({
                    request: JSON.stringify(params)
                })
                    .then((res) => {
                        if (res.status) {
                            if (res.result != '') {
                                uni.hideLoading();
                                uni.setClipboardData({
                                    data: res.result + '&token=' + dto.getUserDto.xToken,

                                    success(res) {}
                                });
                                uni.showModal({
                                    title: '对账单地址已复制',
                                    content: '请打开浏览器在地址栏粘贴，\r\n 即可查看或下载对账单',
                                    confirmText: '知道了',
                                    showCancel: false,
                                    confirmColor: '#0659EE',

                                    success(res) {
                                        if (res.confirm) {
                                        } else if (res.cancel) {
                                        }
                                    }
                                });
                                this.timeOutHandler = '';
                            } else {
                                this.checkBillStatus(exportTaskId);
                            }
                        } else {
                            clearInterval(this.oneceTimeHandler);
                            uni.showToast({
                                title: res.message,
                                icon: 'none',
                                duration: 2000
                            });
                        }
                    })
                    .catch((err) => {
                        clearInterval(this.oneceTimeHandler);
                        uni.showToast({
                            title: err.message,
                            icon: 'none',
                            duration: 2000
                        });
                    });
            }, 1000);
        },

        toPriceList() {
            uni.navigateTo({
                url: '/pages/agreement-price/index?staffCode=' + this.currentBill.staffCode
            });
        },

        onClose() {},

        closePup() {
            this.setData({
                billListShow: false
            });
        },

        changeBillList() {
            this.setData({
                billListShow: true
            });
        },

        remindCourierThis() {
            var params = {
                staffCode: this.currentBill.staffCode
            };
            setPriceRemind(params).then((res) => {
                if (res.result && !res.status) {
                    this.setData({
                        countDownTime: countDown(res.result.next)
                    });
                    uni.showModal({
                        content: `已提醒，${this.countDownTime}后可再次提醒,\r\n 业务员设置报价后次日生效`,
                        confirmText: '知道了',
                        showCancel: false,
                        confirmColor: '#0659EE',

                        success(res) {
                            if (res.confirm) {
                            } else if (res.cancel) {
                            }
                        }
                    });
                }

                if (res.status) {
                    uni.showToast({
                        title: '提醒成功',
                        icon: 'none',
                        mask: true
                    });
                }
            });
        },

        remindCourier() {
            var params = {
                staffCode: this.currentBill.staffCode
            };
            setPriceRemind(params).then((res) => {
                if (res.result) {
                    this.setData({
                        remindStatus: true,
                        countDownTime: countDown(res.result.next),
                        staffMobile: res.result.staffMobile
                    });
                }

                if (res.status) {
                    uni.showToast({
                        title: '提醒成功',
                        icon: 'none',
                        mask: true
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        duration: 2000
                    });
                }
            });
        },

        callUp(e) {
            uni.makePhoneCall({
                phoneNumber: e.target.dataset.phone
            });
        },

        async initPage() {
            uni.showLoading();
            var that = this;
            const res = await GetProtocolDetailsByUser({
                isSimplified: false,
                isBill: true
            });
            uni.hideLoading();

            if (res.status) {
                if (res.result.length === 0) {
                    this.setData({
                        haveCourier: false,
                        noCourier: {
                            tips: '你还没有与快递员建立协议关系,暂无对账单，查看操作指南与快递员建立协议关系',
                            butcontaint: '查看操作指南',
                            url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
                        }
                    });
                    return false;
                }

                if (res.result.length >= 1) {
                    if (res.result[0].status === 0) {
                        this.setData({
                            haveCourier: false,
                            noCourier: {
                                tips: '你发起与快递员协议申请正处于审核状态，暂无对账单，可以去提醒快递员审核',
                                butcontaint: '去提醒',
                                url: '/pagesPackage/staffList/staffList'
                            }
                        });
                        return false;
                    } else if (res.result[0].status === 3) {
                        this.setData({
                            haveCourier: false,
                            noCourier: {
                                tips: '你发起与快递员协议申请审核未通过，暂无对账单，可以去查看申请详情',
                                butcontaint: '去查看',
                                url: '/pagesPackage/staffList/staffList'
                            }
                        });
                        return false;
                    }

                    this.setData({
                        haveCourier: true
                    });
                    const courierlist = [];
                    res.result.map((item, index) => {
                        if (item.status === 1 || item.status === 2) {
                            courierlist.push(item);
                        }
                    });
                    this.setData({
                        staff: courierlist
                    });

                    if (courierlist.length > 0) {
                        this.onSelectedCourierlist({
                            target: {
                                dataset: {
                                    bill: courierlist[0]
                                }
                            }
                        });
                    } else {
                    }
                }
            } else {
                uni.showToast({
                    title: res.message,
                    icon: 'none',
                    duration: 2000
                });
                this.setData({
                    haveCourier: false,
                    noCourier: {
                        tips: '你还没有与快递员建立协议关系,暂无对账单，查看操作指南与快递员建立协议关系',
                        butcontaint: '查看操作指南',
                        url: '/pages/index/page/banner/banner'
                    }
                });
                return false;
            }

            this.inpageAfter();
        },

        inpageAfter() {
            this.initDate();
            this.getWindowWtHt();

            if (uni.getStorageSync('showTips') === false) {
                this.setData({
                    showTips: uni.getStorageSync('showTips')
                });
            } else {
                this.setData({
                    showTips: true
                });
            }
			this.$nextTick(() => {
				if (this.searchTimePara) {
				    this.$refs.searchTimeRef.searchBlock(this.searchTimePara);
				}
			})
        },

        initDate() {
            this.setData({
                searchTimePara: {
                    curr: 0,
                    before: '',
                    after: '',
                    shopId: '0',
                    shopName: ''
                }
            });
        },

        timeRangeEvent(event) {
            this.setData({
                current: 1,
                before: event.detail.beforeDate,
                after: event.detail.afterDate
            });
            this.getBillInfoList('refresh');
        },

        searchValue(event) {
            const content = event.detail;
            this.setData({
                current: 1,
                billcode: content
            });
            this.getBillInfoList('refresh'); // this.get
        },

        async getBillInfoList(type) {
            uni.showLoading();
            var params = {
                startDate: this.before,
                endDate: this.after,
                staffCode: this.currentBill.staffCode,
                billCode: this.billcode == '' ? null : this.billcode,
                current: this.current,
                pageSize: this.pageSize
            };

            if (type === 'refresh') {
                this.setData({
                    priceSetted: null
                });
            }

            await pageProtocolStatment({
                request: JSON.stringify(params)
            }).then((res) => {
                uni.hideLoading();

                if (res.status) {
                    res.result.ztoZztStatment = res.result.ztoZztStatment.map((item) => {
                        item.orderDate = item.orderDate.replace(/-/g, '/');
                        return item;
                    });

                    if (type === 'refresh') {
                        this.setData({
                            priceSetted: res.result.priceSetted,
                            billInfoList: res.result.ztoZztStatment,
                            totalNum: res.result.total,
                            totalWeight: res.result.totalWeight,
                            totalPrice: res.result.totalPrice
                        });
                    } else {
                        this.setData({
                            billInfoList: this.billInfoList.concat(res.result.ztoZztStatment)
                        });
                    }
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        duration: 2000
                    });
                }
            });
        },

        getWindowWtHt() {
            var that = this;
            uni.getSystemInfo({
                success: function (res) {
                    console.log(res); // 屏幕宽度、高度

                    console.log('height=' + res.windowHeight);
                    console.log('width=' + res.windowWidth); // 高度,宽度 单位为px

                    that.setData({
                        windowHeight: res.windowHeight,
                        windowWidth: res.windowWidth,
                        buttonTop: 350,
                        buttonLeft: res.windowWidth - 100
                    });
                }
            });
        },

        buttonStart: function (e) {
            startPoint = e.touches[0];
        },

        buttonMove: function (e) {
            var endPoint = e.touches[e.touches.length - 1];
            var translateX = endPoint.clientX - startPoint.clientX;
            var translateY = endPoint.clientY - startPoint.clientY;
            startPoint = endPoint;
            var buttonTop = this.buttonTop + translateY;
            var buttonLeft = this.buttonLeft + translateX; //判断是移动否超出屏幕

            if (buttonLeft + 100 >= this.windowWidth) {
                buttonLeft = this.windowWidth - 100;
            }

            if (buttonLeft <= 0) {
                buttonLeft = 0;
            }

            if (buttonTop <= 133) {
                buttonTop = 133;
            }

            if (buttonTop + 50 >= this.windowHeight - 60) {
                buttonTop = this.windowHeight - 50 - 60;
            }

            this.setData({
                buttonTop: buttonTop,
                buttonLeft: buttonLeft
            });
        },

        buttonEnd: function (e) {},

        jumpPage(e) {
            uni.navigateTo({
                url: e.target.dataset.url
            });
        }
    }
};
</script>
<style>
/* pages/bill-management/bill-management.wxss */
.tips {
    background: #e5f1ff;
    height: 88rpx;
    color: #0659EE;
    font-size: 28rpx;
    line-height: 88rpx;
    padding: 0 30rpx;
    display: flex;
    justify-content: space-between;
}
.close {
    font-size: 32rpx;
    width: 20rpx;
}
.top {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 99;
}
.face-sheet-check {
    display: flex;
    align-items: center;
    height: 88rpx;
    background: #fff;
    padding: 0 30rpx;
    justify-content: space-between;
}
.face-sheet-check .image_arrow {
    width: 16rpx;
    height: 8rpx;
    margin-left: 20rpx;
}
.bill-code-wap {
    display: flex;
    font-size: 28rpx;
    align-items: center;
}
.price-list {
    color: #0659EE;
    font-size: 28rpx;
}
.price-list .text {
    transform: scale(0.5, 1.5);
    display: inline-block;
}

.bill-wrapper {
    padding: 20px;
}

.bill-item {
    text-align: center;
    line-height: 90rpx;
    border-bottom: 1px solid #eee;
    font-size: 32rpx;
    color: #333333;
}

.bottom-wrapper {
    position: fixed;
    /* height: 120rpx; */
    padding: 20rpx;
    bottom: 0;
    width: 100%;
    box-sizing: border-box;
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    z-index: 1;
}

.bottom-wrapper > view {
    /* float: right; */
}

.download-btn {
    width: 280rpx;
    height: 80rpx;
    background: rgba(59, 149, 250, 1);
    border-radius: 8rpx;
    text-align: center;
    line-height: 80rpx;
    font-size: 32rpx;
    color: #fff;
}

.total {
    font-size: 30rpx;
    margin-right: 20rpx;
}

.total .price {
    color: #0659EE;
    font-size: 32rpx;
    font-weight: 600;
}

.bill-list {
    padding-top: 290rpx;
    padding-bottom: 140rpx;
}
.mt202 {
    padding-top: 202rpx;
}

.list-item {
    height: 171rpx;
    /* background:rgba(255,255,255,1); */
    /* box-shadow:0px 1rpx 0px 0px rgba(230,230,230,1); */
    background-color: #fff;
    border-bottom: 1rpx solid #e6e6e6;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 30rpx;
}

.main-left {
    display: flex;
    align-items: center;
}

.show-font {
}

.show-font text {
    width: 40rpx;
    height: 40rpx;
    border-radius: 20rpx;
    background-color: orange;
    text-align: center;
    line-height: 40rpx;
    display: block;
    font-size: 28rpx;
    color: #fff;
}

.bill-price {
    font-weight: 600;
}

.remind {
    font-size: 30rpx;
    color: #0659EE;
}

.bill-info {
    margin-left: 30rpx;
}

.bill-info > view {
    line-height: 40rpx;
    text-align: left;
}

.bill-info > view:first-child {
    font-size: 30rpx;
    color: #333333;
}

.bill-info > view:nth-child(2) {
    font-size: 30rpx;
    color: #333333;
    margin-top: 10rpx;
}

.bill-info > view:last-child {
    font-size: 24rpx;
    color: #999999;
}

.no-price {
    text-align: center;
    color: #999999;
    font-size: 28rpx;
    line-height: 44rpx;
}

.no-price image {
    margin-top: 50rpx;
    width: 280rpx;
    height: 280rpx;
    margin-bottom: 20rpx;
}
.remind-btn {
    margin: 57rpx auto 0;
    width: 360rpx;
    height: 80rpx;
    background: rgba(59, 149, 250, 1);
    border-radius: 8rpx;
    color: #fff;
    line-height: 80rpx;
}

.no-courier {
    margin-top: 50rpx;
}

.no-courier .des {
    width: 80%;
    margin: 0 auto;
}

.remind-btn-float {
    width: 180rpx;
    height: 50px;
    right: 0;
    padding-top: 20rpx;
    padding-right: 26rpx;
    padding-left: 26rpx;
    box-sizing: border-box;
    border-radius: 50px 0 0 50px;
    position: fixed;
    background: rgba(59, 149, 250, 1);
    line-height: 30rpx;
    font-size: 24rpx;
    color: #fff;
    z-index: 99999;
    text-align: right;
}

.phone {
    color: #0659EE;
}
</style>
