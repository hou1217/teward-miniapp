<template>
    <view class="container">
        <view style="background-color: #ffffff; padding: 30rpx; width: 100%">
            <view class="title">快递单号</view>
            <view class="inputBox">
                <!-- 输入框 -->
                <input
                    type="text"
                    placeholder="请输入或扫描运单号"
                    @input="bindInputValue"
                    :value="inputValue"
                    placeholder-style="font-size: 36rpx; color:#cccccc;"
                    style="width: 650rpx; padding: 30rpx 0; margin-top: 24rpx"
                />
                <!-- 扫描图片 -->
                <image v-if="!inputValue" class="QRImg" src="/static/pages/images/center7.png" @tap="getOrderNumByCode"></image>
                <!-- 清除输入图片 -->
                <image v-else src="/static/pages/images/cancel.png" class="QRImg" @tap="clearInput"></image>
            </view>
            <!-- 分割线 -->
            <view class="rowLine"></view>
            <!-- 提示，仅支查询中通快递 -->
            <view style="color: #999999; font-size: 28rpx; margin: 49rpx 0 0 9rpx">目前仅支持查询中通快递</view>
        </view>
        <!-- 底部‘查询’按钮 -->
        <button class="queryBtn" @tap="imediateOrder">查询</button>

        <!-- 查询历史 -->
        <view class="queryHistory" v-if="historyList && historyList.length > 0">
            <view class="historyTitle">查询历史</view>
            <!-- 历史单号列表 -->
            <scroll-view class="historyBox" :scroll-y="true" @scrolltoupper="upper" @scrolltolower="lower" @scroll="scroll" :scroll-into-view="toView" :scroll-top="scrollTop">
                <view class="scrollItem" @tap="selectCurrent" :data-ordernum="item" v-for="(item, index) in historyList" :key="index">
                    <view>{{ item }}</view>

                    <image class="historyArrow" src="/static/pages/images/custom/arrowLine.png" @tap="selectCurrent" :data-ordernum="item"></image>
                </view>
            </scroll-view>
            <!-- 清空查询历史 -->
            <view class="scrollItem clearHistory">
                <image class="deleteImg" src="/static/pages/images/delete1.png"></image>
                <view style="margin-left: 10rpx" @tap="clearHistory">清空查询历史</view>
            </view>
        </view>
    </view>
</template>

<script>
// pages/deployFunctions/queryOrderNum.js
import { isNumber } from '../../utils/util.js';
import { setBuriedPoint } from '../../utils/service.js';
export default {
    data() {
        return {
            historyList: [],

            // 单号查询历史
            // 输入框中的当前值
            inputValue: '',

            toView: '',
            scrollTop: 0
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        // 如果是从其它页面进入页面，获取传入的单号参数
        let billCode = options.billCode;

        if (billCode) {
            this.setData({
                inputValue: billCode
            });
        } // 埋点

        let params = {
            eventId: '45005'
        };
        setBuriedPoint(params);
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        const that = this;

        try {
            // 加载磁盘中存储的单号查询历史列表
            uni.getStorage({
                key: 'historyList',

                success(res) {
                    const historyList = res.data;
                    that.setData({
                        historyList
                    });
                }
            });
        } catch (e) {
            this.setData({
                historyList: []
            });
        }
    },
    methods: {
        /**
         * 绑定输入的input值
         * @param e
         */
        bindInputValue(e) {
            if (!e.detail.value) {
                return;
            }

            this.setData({
                inputValue: e.detail.value
            });
        },

        /**
         *  清空输入的单号
         */
        clearInput() {
            this.setData({
                inputValue: ''
            });
        },

        /**
         * 立即下单
         */
        imediateOrder() {
            // 将当前搜索记录存入缓存
            const { inputValue } = { ...this };
            const self = this; // 校验运单号是否符合规则

            const inputValid = this.validBillCode({
                code: inputValue
            }); // 不符合规则

            if (!inputValid) {
                uni.showToast({
                    title: '请输入正确的运单号',
                    icon: 'none',
                    duration: 1500
                });
                return;
            } // 跳转到‘订单轨迹’页面

            uni.navigateTo({
                url: `/pages/orderWay/index?billCode=${inputValue}`,

                success(res) {
                    const historyList = self.historyList;
                    console.log(historyList.indexOf(inputValue)); // 如果列表中已经存在，删除旧值，重新插入容器顶部

                    if (historyList.indexOf(inputValue) !== -1) {
                        historyList.splice(historyList.indexOf(inputValue), 1);
                    }

                    historyList.unshift(self.inputValue); // 最多保存4条检索记录

                    if (historyList.length > 4) {
                        historyList.splice(historyList.length - 1, 1);
                    } // 保存到磁盘

                    uni.setStorage({
                        key: 'historyList',
                        data: historyList
                    });
                }
            }); // 埋点

            let params = {
                eventId: '45006'
            };
            setBuriedPoint(params);
        },

        /**
         * 简单校验运单号是否符合规则
         * 长度为 5～14 位的字符串
         * @param {String} param0
         */
        validBillCode({ code = '' }) {
            return code && code.length > 4 && code.length <= 14;
        },

        /**
         * 当前历史记录查询 点击 跳转到轨迹页面
         */
        currentNumQuery(e) {
            uni.navigateTo({
                url: `/pages/orderWay/index?billCode=${e.currentTarget.dataset.number}`
            });
        },

        /**
         * 清楚历史记录
         */
        clearHistory() {
            try {
                this.setData({
                    historyList: []
                });
                uni.removeStorageSync('historyList');
            } catch (e) {}
        },

        /**
         * 选择当前记录
         * @param e
         */
        selectCurrent(e) {
            console.log(e.currentTarget.dataset.ordernum);
            this.setData({
                inputValue: e.currentTarget.dataset.ordernum
            });
        },

        /**
         * 通过扫一扫获取运单号
         */
        getOrderNumByCode() {
            const self = this;
            uni.scanCode({
                success(res) {
                    console.log(res);

                    if (isNumber(res.result)) {
                        self.setData({
                            inputValue: res.result
                        });
                    } else {
                        uni.showToast({
                            title: '未识别到运单号',
                            icon: 'none'
                        });
                    }
                }
            });
        },

        upper() {
            console.log('占位：函数 upper 未声明');
        },

        lower() {
            console.log('占位：函数 lower 未声明');
        },

        scroll() {
            console.log('占位：函数 scroll 未声明');
        }
    }
};
</script>
<style>
.title {
    font-size: 30rpx;
    color: #333333;
}
.inputBox {
    display: flex;
    justify-content: flex-start;
    align-items: center;
}
.QRImg {
    width: 40rpx;
    height: 40rpx;
    margin-top: 30rpx;
}

.rowLine {
    width: 690rpx;
    border-bottom: 1px solid #e6e6e6;
}

.queryBtn {
    width: 690rpx;
    height: 80rpx;
    line-height: 80rpx;
    color: #ffffff;
    margin: 10rpx auto;
    background-color: #3b95fa;
    margin-top: 60rpx;
    font-size: 32rpx;
}

.queryHistory {
    position: fixed;
    bottom: 0;
    left: 0;
}

.historyTitle {
    font-size: 30rpx;
    color: #999999;
    padding: 20rpx 30rpx;
}

.historyBox {
    background-color: #fff;
    height: 480rpx;
}
.scrollItem {
    width: 690rpx;
    height: 96rpx;
    line-height: 96rpx;
    color: #999999;
    font-size: 30rpx;
    box-shadow: 0px -1px 0px 0px rgba(230, 230, 230, 1);
    padding: 0 30rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.historyArrow {
    width: 30rpx;
    height: 30rpx;
}

.deleteImg {
    width: 26rpx;
    height: 30rpx;
}
.clearHistory {
    text-align: center;
    background-color: #ffffff;
    justify-content: center;
}
</style>
