<template>
    <view class="sendBack">
        <!-- 顶部导航栏 -->
        <view class="sendBackNav">
            <view :class="'navItem ' + (navSelected === item.type && 'navItemSelected')" :data-type="item.type" @tap="handleNav" v-for="(item, index) in navData" :key="index">
                {{ item.name }}
            </view>
        </view>

        <!-- 发起退回 UI -->
        <view class="back-container" v-if="navSelected === 1">
            <!-- 运单号输入、扫描 -->
            <orderBill :inputValue="billCode" @handleScanBillCode="onHandleScanBillCode" />

            <!-- 返回类型选择 -->
            <view class="back-select-type">
                <view>退回类型</view>
                <view class="select-item" @tap="onSendBackNet">
                    <radio :checked="backNetSelect" color="#3b95fa" />
                    退回寄件网点
                </view>
                <view class="select-item" @tap="onSendBackSender">
                    <radio :checked="backSenderSelect" color="#3b95fa" />
                    退回寄件人
                </view>
            </view>

            <!-- 备注 -->
            <view class="mark-container">
                <view class="mark-tip">备注</view>
                <!-- 输入框 + 实时显示输入的字数 -->
                <view class="input-container">
                    <textarea class="mark-input" :maxlength="200" :value="markInputValue" :auto-height="true" @input="onMarkInputChange"></textarea>
                    <view class="number-tip">{{ currentInput }}/{{ maxInput }}</view>
                </view>
            </view>

            <!-- 提交按钮 -->
            <button class="submit-button" type="primary" :disabled="submitDisabled" @tap="onSubmit">提交</button>
        </view>

        <!-- 退回记录UI -->
        <view v-if="navSelected === 2" class="record-list-container">
            <searchTime
                id="searchTime"
                normal="请输入运单号"
                :searchJump="false"
                :shopVisible="false"
                :showRelated="false"
                :search="true"
                :time="true"
                @timeRange="timeRangeEvent"
                @searchValue="searchEvent"
                @cancelSearch="onCancelSearch"
            ></searchTime>
            <!-- 退回记录为空 -->
            <empty v-if="!recordList || recordList.length === 0" :is-empty="false" textTop="亲，您的退回记录为空"></empty>
            <!-- 退回记录不为空 -->
            <view v-else>
                <view class="record-item" v-for="(item, index) in recordList" :key="index">
                    <backInfo
						:item="item"
                        :code="item.billCode"
                        :backTypeDesc="item.interceptorsType == 1 ? '退回寄件网点' : '退回寄件人'"
                        :mark="item.remark"
                        :beginTime="item.gmtCreate"
                        :status="item.interceptorsStatus"
                        :cancelInterceptors="item.cancelInterceptors"
                        @checkExpressInfo="onCheckExpressInfo"
                        @cancleBack="onCancleBack"
                    ></backInfo>
                </view>
                <view class="data-loading">
                    {{ loading ? '加载中...' : hasNextPage ? '上拉加载更多数据' : '没有更多数据了' }}
                </view>
            </view>
        </view>
    </view>
</template>

<script>
import orderBill from '@/pages/components/billCode/index';
import searchTime from '../../pages/components/searchTime/searchTime';
import empty from '../../pages/components/empty/empty';
import backInfo from '../../pages/components/backInfo/index';
import { checkBillCode, addInterceptors, queryInterceptors, cancelInterceptors } from '../../utils/service';
import { yearMonthDay } from '../../utils/util';
import regeneratorRuntime from '../../libs/regenerator';
export default {
    components: {
        orderBill,
        searchTime,
        empty,
        backInfo
    },
    // 触发下拉刷新
    data() {
        return {
            // === 导航状态 =====
            navData: [
                {
                    type: 1,
                    name: '发起退回'
                },
                {
                    type: 2,
                    name: '退回记录'
                }
            ],
            navSelected: 1,
            // 导航栏默认选中
            // === 发起退回 数据&&状态 =====
            billCode: '',
            // 运单号
            backNetSelect: true,
            // 退回网点是否选中（默认选中）
            backSenderSelect: false,
            // 退回寄件人是否选中
            markInputValue: '此件请退回至寄件网点',
            // 输入框输入
            submitDisabled: true,
            // “提交”按钮禁用
            maxInput: 200,
            // 最大可输入数
            currentInput: 0,
            // 当前输入数字
            // === 退回记录 数据&&状态 =====
            recordList: [],
            // 退件记录
            searchBillCode: '',
            //检索运单号
            pageNum: 1,
            // 当前页码
            pageSize: 10,
            // 每页大小
            startTime: '',
            // 开始时间
            endTime: '',
            // 结束时间
            hasNextPage: false,
            // 是否还有更多数据
            // === 数据加载状态
            loading: false // 是否加载中
        };
    },
    onPullDownRefresh(e) {
        // 如果不是退回记录，则不能刷新
        if (this.navSelected != 2) {
            uni.stopPullDownRefresh();
            return;
        }

        console.log('onPullDownRefresh', e);
        this.refreshRequest();
    },
    // 触发上拉加载
    onReachBottom(e) {
        // 如果不是退回记录，则不能上拉
        if (this.navSelected != 2) {
            return;
        } // 是否有更多数据

        if (!this.hasNextPage) {
            return;
        }

        console.log('onReachBottom', e);
        const startTime = this.startTime;
        const endTime = this.endTime;
        const billCode = this.billCode;
        const pageNum = this.pageNum + 1;

        this._queryInterceptors(startTime, endTime, billCode, pageNum, false);
    },
    methods: {
        /**
         * 刷新请求
         */
        refreshRequest() {
            // 年-月-日
            const startDate = !this.startTime ? yearMonthDay(new Date()) : this.startTime;
            const endDate = !this.endTime ? startDate : this.endTime;
            console.log('startDate: ', startDate);

            this._queryInterceptors(startDate, endDate, this.searchBillCode, 1, true);
        },

        // 加载退件记录
        async _queryInterceptors(startTime, endTime, billCode, pageNum, isRefresh) {
            // 防止多次请求
            if (this.loading) {
                uni.stopPullDownRefresh();
                return;
            }

            this.setData({
                loading: true
            }); // 如果是上拉加载并且没有更多数据了

            if (!isRefresh && !this.hasMore) {
                return;
            }

            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            const that = this;

            try {
                // 查询退件记录
                const pageSize = this.pageSize;
                const response = await queryInterceptors({
                    startTime: startTime,
                    endTime: endTime,
                    searchBillCode: billCode,
                    pageNum: pageNum,
                    pageSize: pageSize
                });
                console.log('queryInterceptors', response);
                uni.hideLoading();
                const status = response.status;

                if (!(status === true)) {
                    // 失败
                    const message = response.message;
                    uni.showToast({
                        title: message,
                        icon: 'none'
                    });
                    return;
                } // 列表

                const interceptorsRecord = response.result.list; // 是否存在下一页数据

                const hasNextPage = response.result.hasNextPage;
                console.log('列表', interceptorsRecord);
                console.log('是否存在下一页数据', hasNextPage);

                if (isRefresh === true) {
                    // 下拉刷新处理
                    this.setData({
                        recordList: interceptorsRecord,
                        startTime: startTime,
                        endTime: endTime,
                        pageNum: pageNum,
                        loading: false,
                        hasNextPage: hasNextPage,
                        searchBillCode: billCode
                    });
                } else {
                    // 数组增加
                    const nowList = this.recordList.concat(interceptorsRecord);
                    this.setData({
                        recordList: nowList,
                        startTime: startTime,
                        endTime: endTime,
                        pageNum: pageNum,
                        searchBillCode: billCode,
                        loading: false,
                        hasNextPage: hasNextPage
                    });
                }
            } catch (error) {
                console.log('onPullDownRefresh', error);
                uni.showToast({
                    title: '出错了',
                    icon: 'none'
                });
            } finally {
                that.setData({
                    loading: false
                });

                if (isRefresh) {
                    // 停止下拉刷新
                    uni.stopPullDownRefresh();
                }
            }
        },

        // 更改运单号
        async onHandleScanBillCode(billCode) {
            getApp().mtj.trackEvent('back_bill_scan'); // 输入或者扫描运单号发生变化

            const code = billCode.detail;

            if (!code || !code.length) {
                return;
            } // 调用订单号校验接口

            let valid = false;

            try {
                let response = await checkBillCode({
                    billCode: code
                });
                console.log('调用订单号校验接口成功', response); // 状态

                const status = response.status;

                if (status === true) {
                    // 成功
                    valid = true;
                } else {
                    // 失败
                    const message = response.message;
                    uni.showToast({
                        title: message,
                        icon: 'none',
                        duration: 3000
                    });
                }
            } catch (error) {
                console.log('onHandleScanBillCode', error);
                uni.showToast({
                    title: '出错了',
                    icon: 'none'
                });
            } // 刷新UI

            this.setData({
                billCode: code,
                submitDisabled: !valid
            });
        },

        // 导航栏改变
        handleNav(e) {
            const type = e.currentTarget.dataset.type;
            this.setData({
                navSelected: type
            }); // 检索条件重置

            this.setData({
                searchBillCode: '',
                startTime: null,
                endTime: null
            }); // 如果不是退回记录

            if (this.navSelected != 2) {
                return;
            }

            this.refreshRequest();
        },

        // 退回网点
        onSendBackNet(e) {
            const inputValue = '此件请退回至寄件网点';
            this.setData({
                backNetSelect: true,
                backSenderSelect: false,
                markInputValue: inputValue,
                currentInput: inputValue.length
            });
        },

        // 退回寄件人
        onSendBackSender(e) {
            const inputValue = '此件请退回至寄件人';
            this.setData({
                backNetSelect: false,
                backSenderSelect: true,
                markInputValue: inputValue,
                currentInput: inputValue.length
            });
        },

        // 备注输入框输入改变
        onMarkInputChange(e) {
            const value = e.detail.value;
            this.setData({
                currentInput: value.length
            });
        },

        // 提交
        async onSubmit(e) {
            getApp().mtj.trackEvent('back_submit'); // 订单号

            const billCode = this.billCode; // 退回类型

            const interceptorsType = this.backNetSelect ? 1 : 2; // 备注

            const markInputValue = this.markInputValue;
            uni.showLoading({
                title: '处理中...',
                mask: true
            });

            try {
                let response = await addInterceptors({
                    billCode: billCode,
                    interceptorsType: interceptorsType,
                    remark: markInputValue
                });
                console.log('调用订单号校验接口成功', response);
                uni.hideLoading(); // 状态

                const status = response.status;

                if (status === true) {
                    uni.showToast({
                        title: '提交成功',
                        icon: 'success'
                    }); // 切到“退回记录”

                    this.setData({
                        navSelected: 2,
                        billCode: '',
                        submitDisabled: true
                    }); // 刷新请求

                    this.refreshRequest();
                } else {
                    // 失败
                    const message = response.message;
                    uni.showToast({
                        title: message,
                        icon: 'none'
                    });
                }
            } catch (error) {
                console.log('onSubmit', error);
                uni.showToast({
                    title: '出错了',
                    icon: 'none'
                });
            }
        },

        // 检索日期发生变化
        timeRangeEvent(e) {
            console.log(e); // 下单时间：开始日期、结束日期

            const beforeDate = e.detail.beforeDate;
            const afterDate = e.detail.afterDate;

            this._queryInterceptors(beforeDate, afterDate, this.billCode, 1, true);
        },

        // 检索
        async searchEvent(e) {
            console.log(e); // 检索值

            const billCode = e.detail;

            if (!billCode || billCode.length == 0) {
                return;
            }

            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            const startTime = this.startTime;
            const endTime = this.endTime;

            this._queryInterceptors(startTime, endTime, billCode, 1, true);
        },

        // 取消拦截
        cancelInterceptors(e) {
            cancelInterceptors({
                billCode: e
            })
                .then((res) => {
                    if (res.status) {
                        this.refreshRequest();
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    console.error(err);
                });
        },

        // 取消检索
        onCancelSearch(e) {
            const startTime = this.startTime;
            const endTime = this.endTime;
            const billCode = '';

            this._queryInterceptors(startTime, endTime, billCode, 1, true);
        },

        // 查看物流
        onCheckExpressInfo(e) {
            console.log(e);
            const item = e.detail.item;

            if (!item.code || item.code.length == 0) {
                console.log('运单号不存在');
                return;
            } // 进入订单轨迹页面

            uni.navigateTo({
				url: '/pagesPackage/orderWay/index?billCode=' + item.billCode + '&expressNo=' + item.expressNo + '&phone=' + (item.sendMobile || item.recMobile)
                // url: '/pages/orderWay/index?billCode=' + code
            });
        },

        //取消拦截
        onCancleBack(e) {
            console.log(e);
            const billCode = e.detail.code;
            const that = this;
            uni.showModal({
                title: '温馨提示',
                content: '您正在发起 取消拦截',
                cancelText: '取消',
                confirmText: '确定',
                cancelColor: '#333333',
                confirmColor: '#3B95FA',
                success: function (res) {
                    if (res.confirm) {
                        that.cancelInterceptors(billCode);
                    } else if (res.cancel) {
                    }
                }
            });
        }
    }
};
</script>
<style>
/* pages/sendBack/index.wxss */

.sendBackNav {
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    height: 44px;
    display: flex;
    align-items: center;
    background: #fff;
    font-size: 28rpx;
    border-bottom: 2rpx solid #cccccc;
    background-color: #fff;
}

.navItem {
    width: 50%;
    text-align: center;
    line-height: 50rpx;
    padding: 16rpx 0;
    border-bottom: 4rpx solid #fff;
    color: #999999;
}

.navItemSelected {
    color: #3b95fa;
    border-bottom: 4rpx solid #3b95fa;
}

.back-container {
    margin-top: 54px;
}

.back-select-type {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
    padding: 20rpx 30rpx;
    font-size: 30rpx;
    color: #333;
    border-top: 1rpx solid #cccccc;
    margin-bottom: 20rpx;
}

.select-item {
    align-items: center;
}

.select-item radio {
    transform: scale(0.6);
    padding-left: 20rpx;
}

.mark-container {
    background-color: #fff;
    padding: 30rpx 28rpx;
}

.mark-tip {
    color: #333;
    font-size: 30rpx;
}

.input-container {
    margin-top: 20rpx;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    padding: 20rpx 20rpx 10rpx 20rpx;
    border: 1rpx solid #cccccc;
    width: 100%;
}

.mark-input {
    min-height: 180rpx;
    width: 100%;
    font-size: 30rpx;
    color: #333;
}

.number-tip {
    align-self: flex-end;
    color: #999999;
    font-size: 24rpx;
}

.submit-button {
    margin: 60rpx 30rpx;
    height: 88rpx;
    font-size: 32rpx;
    background-color: #3b95fa !important;
}

.submit-button[disabled] {
    opacity: 0.5 !important;
}

.record-list-container {
    margin-top: 44px;
}

.record-item {
    margin-top: 20rpx !important;
}

.data-loading {
    margin-top: 10rpx;
    color: #666666;
    font-size: 28rpx;
    text-align: center;
}
</style>
