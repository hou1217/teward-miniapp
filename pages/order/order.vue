<template>
    <block>
        <!-- order.wxml -->
        <view class="top">
            <searchTime id="searchTime" ref="searchTimeRef" :search="true" :time="true" :circle="circle" :normal="normal" @timeRange="timeRangeEvent" @searchValue="searchEvent"></searchTime>
            <view class="tab">
                <block v-for="(item, index) in tabList" :key="index">
                    <view :class="'tab-title ' + (current === index ? 'tab-title-curr' : '')" v-if="index !== 3" :id="index" @tap.stop.prevent="titleFunc">
                        {{ item.name }}
<!--                        <text v-if="item.count !== 0">({{ item.count }})</text> -->
                    </view>
                </block>
            </view>
        </view>
        <view class="container">
            <!-- 待揽收 -->
            <block v-if="tabList[0].count !== 0 && current === 0">
                <order :list="list[0]" :load-over="loadOver[0]"></order>
            </block>
            <!-- 运输中 -->
            <block v-if="tabList[1].count !== 0 && current === 1">
                <order :list="list[1]" :load-over="loadOver[1]" :isShowTrack="true"></order>
            </block>
            <!-- 已签收 -->
            <block v-if="tabList[2].count !== 0 && current === 2">
                <order :list="list[2]" :load-over="loadOver[2]" :isShowTrack="true"></order>
            </block>
            <!-- 数据为空时 -->
            <empty :is-empty="isEmpty"></empty>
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
import searchTime from '../components/searchTime/searchTime';
import order from '../components/orderList/orderList';
import vanPopup from '../../components/popup/index';
import empty from '../components/empty/empty';
import { searchMini, wxGetUserInfo, login, miniappLogin, setBuriedPoint, wxLogin } from '../../utils/service';
import regeneratorRuntime from '../../libs/regenerator';
const app = getApp();
export default {
    components: {
        searchTime,
        order,
        vanPopup,
        empty
    },
    data() {
        return {
            time: '/static/pages/images/time.png',
            arrow: '/static/pages/images/arrow-b.png',
            print: '/static/pages/images/print.png',
            circle: '/static/pages/images/info_circle.png',
            normal: '输入运单号/订单号/收件人/手机号查询',
            isTime: false,
            isPrint: false,
            current: 0,
            tabList: [
                {
                    name: '待揽收',
                    count: 0
                },
                {
                    name: '运输中',
                    count: 0
                }, // { name: "派送中", count: 0 },
                {
                    name: '已签收',
                    count: 0
                }
            ],
            isEmpty: true,
            //列表数据为空时显示提示信息
            list: [[], [], []],
            // index=0,1,2,3时，分别对应待揽收、运输中、派送中和已签收
            searchValue: '',
            //查询条件
            currentPage: [1, 1, 1],
            //当前页
            currentTotal: [-1, -1, -1],
            //已展示信息数
            pageSize: 10,
            //每页显示信息数
            beforeDate: '',
            //查询起始时间
            afterDate: '',
            //查询结束时间
            shopName: '',
            //选择查询的店铺
            shopId: '',
            //选择查询的店铺ID
            loadOver: [false, false, false, false],
            //判断数据是否加载完全
            searchTimePara: null,
            authVisible: false
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '我的快递'
        });
        this.setData({
            current: options.current ? parseInt(options.current) : 0
        });
        const searchTime = uni.getStorageSync('searchTime');

        if (searchTime) {
            this.setData({
                searchTimePara: searchTime
            });
        }
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
        //获得searchTime组件
        // this.searchTime = this.$mp.page.selectComponent('#searchTime');

        if (this.searchTimePara) {
            this.$refs.searchTimeRef.searchBlock(this.searchTimePara);
        } else {
            this.searchDataMerge(this.current);
        }
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        const index = parseInt(this.current); // 当前tabList项

        this.searchDataMerge(index);
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        const index = parseInt(this.current); //当前tabList项

        if (this.currentTotal[index] >= this.tabList[index].count) {
            this.loadOver[index] = true;
            return;
        } else {
            this.loadOver[index] = false;
        }

        this.currentPage[index] = this.currentPage[index] + 1;
        this.mergeQueryFunc();
    },
    methods: {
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

        getUserInfo: function (e) {
            if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
                uni.hideLoading();
                this.closeAuthPopup();
                console.log('用户拒绝授权');
                return;
            }

            login().then(() => {
                wxGetUserInfo();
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

        //获取订单列表
        selectBillList: async function (param) {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            const index = parseInt(this.current);
            const res = await searchMini(param);

            if (res.status) {
                // var List = 'list[' + index + ']'; //存储当前列表

                const total = res.result.miniTotal;
                this.currentTotal[index] = this.currentTotal[index] === -1 ? 0 : this.currentTotal[index];
                
                this.currentTotal[index] = this.currentTotal[index] + res.result.billMiniDtoList.length;
                this.currentPage[index] = res.current;
				this.tabList[index].count = res.total
				// this.tabList[1].count = total.transTotal
				// this.tabList[2].count = total.signTotal
                // this.setData({
                //     'tabList[0].count': total.recNoTotal,
                //     'tabList[1].count': total.transTotal,
                //     'tabList[3].count': total.dispTotal,
                //     'tabList[2].count': total.signTotal
                // });
				this.$nextTick(() => {
					this.$set(this.list, index, [...this.list[index], ...res.result.billMiniDtoList])
					// this.list[index] = [...this.list[index], ...res.result.billMiniDtoList];
					console.log(this.list[index])
				})
                this.setData({
                    isEmpty: this.tabList[index].count === 0 ? false : true
                });
                uni.hideLoading();
                uni.stopPullDownRefresh();
            } else {
                uni.hideLoading();
                console.log(res.message);
                uni.showToast({
                    title: res.message,
                    mask: true,
                    image: this.circle,
                    duration: 1000
                });
            }

            if (this.currentTotal[index] >= this.tabList[index].count) {
                this.loadOver[index] = true;
                return;
            } else {
                this.loadOver[index] = false;
            }
        },

        // 时间范围的选择
        timeRangeEvent: function () {
            const index = parseInt(this.current); // 当前tabList项

            const param = uni.getStorageSync('searchTime');
            console.log(param);
            const temp = this.$refs.searchTimeRef.$data;
            this.setData({
                beforeDate: param ? param.before : temp.date.before,
                afterDate: param ? param.after : temp.date.after,
                shopId: param ? param.shopId : temp.shopId
            });
            this.searchDataMerge(index);

            if (param) {
                uni.removeStorageSync('searchTime');
            }
        },

        // 根据条件查询
        searchEvent: function (e) {
            const index = parseInt(this.current); //当前tabList项

            this.setData({
                searchValue: e.detail
            });
            this.searchDataMerge(index);
        },

        // 打印组件回调打印
        // 打印一条订单
        printEvent: function (e) {
            this.setData({
                isPrint: e.detail
            });
        },

        // 选择展示顶部tab
        titleFunc: function (e) {
            const index = parseInt(e.currentTarget.id);

            if (index === this.current) {
                return;
            }

            this.setData({
                current: index
            });
            app.globalData.order_id = index;
            this.searchDataMerge(this.current);
        },

        // 非初次加载查询代码合并
        mergeQueryFunc: function () {
            var index = parseInt(this.current); //当前tabList项

            let currentPage_ = this.currentPage[index];
            let param = {
                userId: 1,
                shopIds: JSON.stringify(this.shopId),
                queryParam: this.searchValue,
                startTime: this.beforeDate,
                endTime: this.afterDate,
                pageNumber: currentPage_,
                pageSize: 10,
                status: this.current + 1
            };
            this.selectBillList(param);
        },

        /**
         * 获取数据列表代码合并
         */
        searchDataMerge: function (index) {
            this.tabList[index].count = 0;
            this.list[index] = [];
            this.currentPage[index] = 1;
            this.currentTotal[index] = -1;
            this.mergeQueryFunc();
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style scoped lang="scss">
.top {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2;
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
    padding-top: 280rpx;
}

.tab {
    position: relative;
    width: 100%;
    height: 88rpx;
    background-color: #fff;
}

.tab-title {
    display: inline-block;
    width: calc(100% / 3);
    line-height: 88rpx;
    color: #999;
    font-size: 30rpx;
    text-align: center;
    box-sizing: border-box;
}

.tab-title-curr {
    color: #3b95fa;
    border-bottom: 4rpx solid #3b95fa;
}

.info1 {
    display: inline-block;
    width: calc(100% - 160rpx);
    font-size: 26rpx;
    box-sizing: border-box;
}

.img-again {
    position: absolute;
    right: 30rpx;
    top: 50%;
    margin-top: -22rpx;
    width: 120rpx;
    height: 44rpx;
    line-height: 44rpx;
    text-align: center;
    font-size: 24rpx;
    padding: 0;
}

.btn240::after {
    border: none;
}
</style>
