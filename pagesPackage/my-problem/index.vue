<template>
    <block>
        <!-- <view class="container"> -->
        <view class="top">
            <!-- 搜索框 + 时间选择 -->
            <searchTime
                id="searchTime"
                :search="true"
                :time="true"
                normal="输入运单号查询"
                :shopVisible="false"
                @timeRange="timeRangeEvent"
                @searchValue="searchValue"
                :showRelated="false"
            ></searchTime>
            <!-- tab功能区域 -->
            <view class="tabs" @tap="handleActive">
                <view :class="'tab-item ' + (activeTab == 0 ? 'active' : '')" data-tab="0">待回复({{ total1 }})</view>
                <view :class="'tab-item ' + (activeTab == 1 ? 'active' : '')" data-tab="1">已回复({{ total2 }})</view>
            </view>
        </view>
        <view class="containt">
            <!-- 待回复列表 -->
            <view v-if="activeTab == 0">
                <view class="problem-wrapper" v-for="(item, index) in toBeAnsweredList" :key="index">
                    <view @tap="toOrderDetail" :data-item="item">
                        <view class="title">
                            {{ item.billCode }}
                            <image src="/static/images/express/copy.png" :data-content="item.billCode" @tap.stop.prevent="copyBillCode" class="copyimg" />
                            <view class="time">{{ filter.formatTime(item.recordTime, 'MM-dd HH:mm:ss') }}</view>
                        </view>
                        <view class="problem-text">问题类型：{{ item.problemTypeName }}</view>
                        <view class="problem-text">问题原因：{{ item.problemReason }}</view>
                    </view>

                    <view class="action-btn">
                        <button @tap="toExpress" :data-id="item.billCode">查看物流</button>
                        <button @tap="problemInfo" :data-item="item">问题信息</button>
                        <button @tap="reply" class="blue" :data-item="item">回复</button>
                    </view>
                </view>
                <view v-if="toBeAnsweredList.length > 0">
                    <view class="loadOver" v-if="!loadOver0">上拉加载更多...</view>
                    <view class="loadOver" v-if="loadOver0">数据已加载完全</view>
                </view>
            </view>

            <!-- 已回复列表 -->
            <view v-else>
                <view class="problem-wrapper" v-for="(item, index) in answeredList" :key="index">
                    <view @tap="toOrderDetail" :data-item="item">
                        <view class="title">
                            {{ item.billCode }}
                            <image :data-content="item.billCode" @tap.stop.prevent="copyBillCode" src="/static/images/express/copy.png" class="copyimg" />
                            <view class="time">{{ filter.formatTime(item.recordTime, 'MM-dd HH:mm:ss') }}</view>
                        </view>
                        <view class="problem-text">问题类型：{{ item.problemTypeName }}</view>
                        <view class="problem-text">问题原因：{{ item.problemReason }}</view>
                    </view>

                    <view class="action-btn">
                        <button @tap="toExpress(item)">查看物流</button>
                        <button @tap="problemInfo" :data-item="item">问题信息</button>
                        <button @tap="reply" class="blue" :data-item="item">再次回复</button>
                    </view>
                </view>
                <view v-if="answeredList.length > 0">
                    <view class="loadOver" v-if="!loadOver1">上拉加载更多...</view>
                    <view class="loadOver" v-if="loadOver1">数据已加载完全</view>
                </view>
            </view>

            <!-- 空白展示 -->
            <empty
                v-if="(activeTab == 0 && toBeAnsweredList.length == 0 && emptyShow0) || (activeTab == 1 && answeredList.length == 0 && emptyShow1)"
                :is-empty="false"
                :text-top="activeTab == 0 ? '您的订单状态良好，暂无问题件～' : '没有已回复数据'"
                text-bottom=" "
            ></empty>
        </view>

        <!-- 回复弹框 -->
        <van-popup :show="showPopup" position="bottom" @close="closePopup">
            <view class="header">
                回复：{{ currentOrder && currentOrder.problemTypeName }}
                <text class="content-count">{{ textareaValue.length }}/500</text>
            </view>
            <textarea
                maxlength="500"
                class="reply-input"
                :value="textareaValue"
                cursor-spacing="260rpx"
                placeholder="请输入内容"
                :focus="showPopup"
                @input="input"
                @confirm="complete"
            ></textarea>
        </van-popup>
    </block>
</template>
<script module="filter" lang="wxs" src="../../utils/filter.wxs"></script>
<script>
import vanPopup from '../../components/popup/index';
import empty from '../../pages/components/empty/empty';
import searchTime from '../../pages/components/searchTime/searchTime';
import { getProblemOrders, selectOrderInfos, replyProblem, countMiniProblemInfo } from '../../utils/service.js';
import { formatDate } from '../../utils/util';
import regeneratorRuntime from '../../libs/regenerator';
export default {
    components: {
        vanPopup,
        empty,
        searchTime
    },
    data() {
        return {
            activeTab: 0,

            // 当前选中索引（0:待回复 1:已回复）
            toBeAnsweredList: [],

            // 待回复列表
            answeredList: [],

            // 已回复列表
            total1: 0,

            // 待回复数量
            total2: 0,

            // 已回复数量
            before: '',

            // 开始日期
            after: '',

            // 结束日期
            isEmpty: false,

            // 数据是否为空
            showPopup: false,

            // 是否显示回复弹框
            pageNum0: 1,

            // 待回复数据当前页
            pageNum1: 1,

            // 已回复数据当前页
            pageSize: 10,

            // 一页数据条数
            searchBillCode: '',

            // 检索的运单号
            currentOrder: null,

            // 正在回复的订单号
            searchTimePara: null,

            // 当前检索日期
            emptyShow0: false,

            // 待回复没有数据时是否显示空白页
            emptyShow1: false,

            // 已回复没有数据时是否显示空白页
            loadOver: false,

            end0: false,

            // 待回复是否已没有更多数据（服务端标识）
            end1: false,

            // 已回复是否已没有更多数据（服务端标识）
            // 回复的文本
            textareaValue: '',

            loadOver0: false,
            loadOver1: false
        };
    },
    onLoad(options) {
        console.log(options);
        const { param, type } = options;

        if (param) {
            const date = JSON.parse(param);
            this.setData({
                activeTab: type,
                before: date.before,
                after: date.after,
                total1: date.noReplyNum,
                total2: date.yesReplyNum
            });
            const searchTime = uni.getStorageSync('searchTime');

            if (searchTime) {
                this.setData({
                    searchTimePara: searchTime
                });
            }
        } else {
            // 默认今天
            const today = formatDate(new Date(), '-', 'date');
            this.setData({
                before: today,
                after: today
            });
            this.getPromblemNum();
            this.getProblemList('refresh');
        }
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
        //获得searchTime组件
        this.searchTime = this.$mp.page.selectComponent('#searchTime');

        if (this.searchTimePara) {
            this.searchTime.$vm.searchBlock(this.searchTimePara);
        } else {
            // this.searchDataMerge(this.current)
        }
    },
    /**
     * 下拉刷新
     */
    onPullDownRefresh() {
        this.getProblemList('refresh');
    },
    onReachBottom() {
        const activeTab = this.activeTab;
        this.pageNumactiveTab = this['pageNum' + activeTab] + 1;
        this.getProblemList();
    },
    methods: {
        /**请求问题件列表
         *
         * @param {String} type  'refresh'：下拉刷新  否则上拉加载更多
         */
        getProblemList(type) {
            // 当前展示项 （0:待回复   1:已回复）
            const reply = this.activeTab; // 如果是下拉刷新，当前刷新页、是否最后一页标识重置

            if (type === 'refresh') {
				this.setData({
				  ['pageNum' + reply]: 1,
				  ['end' + this.activeTab]: false
				})
            } // 如果没有更多数据了，不需要发起请求

            if ((reply == 0 && this.end0) || (reply == 1 && this.end1)) {
                return;
            }

            uni.showLoading({
                mask: true,
                title: '加载中...'
            }); // 当前页

            const pageNum = reply == 0 ? this.pageNum0 : this.pageNum1; // 入参

            const params = {
                reply: reply,
                recordStartTime: this.before + ' 00:00:00',
                recordEndTime: this.after + ' 23:59:59',
                pageNum: pageNum,
                pageSize: this.pageSize,
                billCode: this.searchBillCode
            }; // 发起请求

            getProblemOrders({
                problemDto: JSON.stringify(params)
            })
                .then((res) => {
                    this.setData({
                        [`emptyShow` + reply]: true
                    });
                    uni.hideLoading();
                    uni.stopPullDownRefresh();
                    const { statusCode, list, message, total } = res;

                    if (statusCode === 200) {
                        this.pushList(list, total, type);

                        if (this.activeTab == 0) {
                            // 判断‘待回复’是否还有更多数据
                            if (this.toBeAnsweredList.length >= res.total) {
                                this.setData({
                                    loadOver0: true
                                });
                            } else {
                                this.setData({
                                    loadOver0: false
                                });
                            }
                        } else if (this.activeTab == 1) {
                            // 判断‘已回复’是否还有更多数据
                            if (this.answeredList.length >= res.total) {
                                this.setData({
                                    loadOver1: true
                                });
                            } else {
                                this.setData({
                                    loadOver1: false
                                });
                            }
                        }
                    } else {
                        // 业务层发生错误
                        uni.showToast({
                            title: message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    // 发生错误
                    console.log(err);
                    uni.hideLoading();
                    uni.stopPullDownRefresh();
                });
        },

        pushList(list, total, type) {
            list = list || [];
            total = total || 0;

            if (this.activeTab == 0) {
                // 待回复
                if (type === 'refresh') {
                    this.setData({
                        toBeAnsweredList: list,
                        total1: total
                    });
                } else {
                    this.setData({
                        toBeAnsweredList: this.toBeAnsweredList.concat(list),
                        total1: total
                    });
                }

                if (this.toBeAnsweredList.length >= total) {
                    this.setData({
                        end0: true
                    });
                }
            } else {
                // 已回复
                if (type === 'refresh') {
                    this.setData({
                        answeredList: list,
                        total2: total
                    });
                } else {
                    this.setData({
                        answeredList: this.answeredList.concat(list),
                        total2: total
                    });
                }

                if (this.answeredList.length >= total) {
                    this.setData({
                        end1: true
                    });
                }
            }
        },

        timeRangeEvent(event) {
            this.setData({
                before: event.detail.beforeDate,
                after: event.detail.afterDate
            }); // this.clearList()

            this.getPromblemNum();
            this.getProblemList('refresh');
        },

        searchValue(event) {
            const content = event.detail;
            this.setData({
                searchBillCode: content
            });
            this.getPromblemNum();
            this.getProblemList('refresh'); // this.get
        },

        handleActive(event) {
            console.log(event);
            const activeTab = event.target.dataset.tab;
            this.setData({
                activeTab: activeTab
            }); // if (activeTab == 0 && this.toBeAnsweredList.length <= 0 || activeTab == 1 && this.answeredList.length <= 0) {

            this.getProblemList('refresh'); // }
        },

        toExpress(item) {
            // console.log(event);
            // const billCode = event.currentTarget.dataset.id; //运单号为空不可跳
            // if (info.billCode) {

            uni.navigateTo({
                url: '/pagesPackage/orderWay/index?billCode=' + item.billCode + '&expressNo=' + item.expressNo + '&phone=' + (item.sendMobile || item.recMobile)
            }); // }
            // wx.navigateTo({
            //   url: '/pages/problem-detail/index?type=2&order=' + order
            // })
        },

        problemInfo(event) {
            console.log(event);
            const item = event.currentTarget.dataset.item;
            uni.navigateTo({
                url: '/pagesPackage/problem-detail/index?type=0&tid=' + item.tid + '&shopId=' + item.shopId + '&billCode=' + item.billCode + '&id=' + item.id
            });
        },

        reply(event) {
            console.log(event);
            this.setData({
                showPopup: true,
                currentOrder: event.target.dataset.item
            });
        },

        closePopup() {
            this.setData({
                showPopup: false,
                textareaValue: ''
            });
        },

        toOrderDetail(event) {
            // console.log(event)
            let eventId = this.activeTab == 0 ? 'no_reply_detail' : 'replied_detail';
            getApp().mtj.trackEvent(eventId);
            const item = event.currentTarget.dataset.item; // const res = await selectOrderInfos({
            //   "orderIds": JSON.stringify([order])
            // })

            uni.navigateTo({
                url: '/pagesPackage/problem-detail/index?type=1&tid=' + item.tid + '&shopId=' + item.shopId + '&billCode=' + item.billCode + '&id=' + item.id
            });
        },

        replyProblem(value) {
            uni.showLoading({
                mask: true
            });
            const { problemType, problemId, id, replySite, replySiteCode, replySiteId } = this.currentOrder;
            const params = {
                proTypeCode: problemType,
                // 问题件类型编号
                problemId,
                // 问题件id
                replyContent: value,
                // 回复内容
                replySite,
                // 回复网点名称
                replySiteCode,
                // 回复网点编号
                replySiteId // 回复网点编号ID
            };
            replyProblem({
                problemSvReplyDto: JSON.stringify(params)
            })
                .then((res) => {
                    let message = '';

                    if (res.status && res.success) {
                        this.getPromblemNum();
                        this.getProblemList('refresh');
                        message = '回复成功！';
                    } else {
                        message = res.message;
                    }

                    uni.hideLoading({
                        complete: (complete) => {
                            if (complete.errMsg == 'hideLoading:ok') {
                                uni.showToast({
                                    title: message,
                                    icon: 'none',
                                    mask: true
                                });
                            }
                        }
                    });
                })
                .catch(() => {
                    uni.hideLoading();
                });
        },

        complete(event) {
            const value = event.detail.value;
            console.log(value);
            this.closePopup();

            if (!value || value.length == 0) {
                uni.showToast({
                    title: '请输入回复内容',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            this.replyProblem(value);
        },

        copyBillCode(event) {
            const content = event.target.dataset.content;
            uni.setClipboardData({
                data: content
            });
        },

        scrolltolower() {
            // console.log(2222);
            const activeTab = this.activeTab;
            this.setData({
                ['pageNum' + activeTab]: this['pageNum' + activeTab] + 1
            });
            this.getProblemList();
        },

        /**
         * 请求待回复&已回复数量
         */
        getPromblemNum() {
            var params = {
                problemDto: JSON.stringify({
                    billCode: this.searchBillCode,
                    recordStartTime: this.before + ' 00:00:00',
                    recordEndTime: this.after + ' 23:59:59'
                })
            };
            console.log(params);
            countMiniProblemInfo(params).then((data) => {
                if (data.status) {
                    this.setData({
                        total1: data.result.noReplyNum,
                        total2: data.result.yesReplyNum
                    });
                }
            });
        },

        input(event) {
            this.setData({
                textareaValue: event.detail.value
            });
        }
    }
};
</script>
<style>
.tabs {
    display: flex;
    height: 80rpx;
    line-height: 80rpx;
    background-color: #fff;
}

.tab-item {
    flex: 1;
    height: 100%;
    text-align: center;
    font-size: 28rpx;
    box-sizing: border-box;
}

.active {
    color: #3b95fa;
    border-bottom: 2px solid #3b95fa;
}

.problem-wrapper {
    margin-top: 20rpx;
    padding: 20rpx;
    background-color: #fff;
}

.title {
    color: #333333;
    font-size: 32rpx;
    margin-bottom: 16rpx;
    font-weight: bold;
}

.copyimg {
    /* display: inline-block; */
    /* position: relative; */
    box-sizing: border-box;
    width: 30rpx;
    height: 30rpx;
    margin-left: 0rpx;
    /* margin-right: 10rpx; */
}

.time {
    float: right;
    color: #999999;
    font-weight: normal;
    font-size: 28rpx;
}

.problem-text {
    line-height: 34rpx;
    font-size: 28rpx;
    color: #333333;
    margin-bottom: 10rpx;
}

.report-time {
    line-height: 34rpx;
    font-size: 28rpx;
    color: #999999;
}

.action-btn {
    overflow: hidden;
    padding-top: 20rpx;
    margin-top: 20rpx;
    border-top: 1px solid #e6e6e6;
}

.action-btn button {
    width: 160rpx;
    height: 60rpx;
    line-height: 60rpx;
    padding: 0;
    margin: 0 15rpx;
    font-size: 28rpx;
    border: 1rpx solid #e6e6e6;
    border-radius: 8rpx;
    color: #666666;
    float: right;
    background-color: #fff;
}

.action-btn button::after {
    content: '';
    display: none;
}

.action-btn button.blue {
    color: #3b95fa;
    border-color: #3b95fa;
}

.header {
    position: relative;
    height: 96rpx;
    line-height: 96rpx;
    background-color: #f2f2f2;
    color: #333333;
    font-size: 34rpx;
    font-weight: 600;
    padding-left: 30rpx;
}

.reply-input {
    height: 260rpx;
    padding: 10px;
    font-size: 30rpx;
    width: 100%;
    box-sizing: border-box;
}

.scroll__view {
    /* height: 100%; */
    position: relative;
    box-sizing: border-box;
    /* height: calc(100vh - 180rpx); */
}

.content-count {
    position: absolute;
    right: 29rpx;
    top: 280rpx;
    font-size: 24rpx;
    height: 22rpx;
    color: #cccccc;
}

.top {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2;
}
.containt {
    padding-top: 178rpx;
}
</style>
