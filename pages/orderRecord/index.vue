<template>
    <view>
        <view class="order_submit">
            <view class="order_submit_head1">
                <view class="submitSuccessText">打印成功</view>
                <view class="submitSuccessPrompt">赶快分享物流给朋友吧！</view>
            </view>
            <view class="order_submit_head2">
                <image src="/static/images/print_success.png"></image>
            </view>
        </view>
        <scroll-view class="scroll-view" scroll-y @scrolltoupper="upper" @scrolltolower="lower" @scroll="scroll" :scroll-into-view="toView" :scroll-top="scrollTop">
            <view class="scroll-view-item bc_white" :data-text="orderIndex" v-for="(orderItem, orderIndex) in orderList" :key="orderIndex">
                <view class="left-view" @tap="toBillWay(orderItem)">
                    <view class="left-view-up">
                        <text class="billtxt-up">{{ orderItem.sendCity }}-{{ orderItem.sendMan }}</text>
                        <image class="arrow-icon" src="/static/images/express/arrow.png" />
                        <text class="billtxt-up">{{ orderItem.recCity }}-{{ orderItem.recMan }}</text>
                    </view>
                    <view class="left-view-down">
                        <text class="billtxt">运单号：</text>
                        <text class="billno billtxt">{{ orderItem.billCode || '暂无运单' }}</text>
                        <image class="billno-img" src="/static/images/express/copy.png" @tap.stop.prevent="copyBillNo" :data-text="orderItem.billCode" v-if="orderItem.billCode" />
                    </view>
                </view>

                <view class="right-view" v-if="orderItem.billCode">
                    <button open-type="share" class="share-icon" plain="" role="button" aria-label="" :aria-disabled="false" :data-text="orderItem">
                        分享物流
                        <!-- <image src="../../images/express/share.png" style="border:none;width: 56rpx;height: 56rpx;background-size: 100%;background-color: #fff;"  /> -->
                    </button>
                    <!-- <image class="share-icon" src="../../images/express/share.png" bindtap="onShareAppMessage"/> -->
                </view>
            </view>
        </scroll-view>

        <!-- 底部按钮区 -->
        <view class="btn_bottom_fixed">
            <button @tap.stop.prevent="alreadyPrint">查看订单</button>
            <button @tap.stop.prevent="againSend">继续寄件</button>
        </view>
    </view>
</template>

<script>
//global数据
const app = getApp();
import { getToken, selectOrderInfos } from '../../utils/service';
import regeneratorRuntime from '../../libs/regenerator';
export default {
    data() {
        return {
            toView: 'red',
            scrollTop: 100,

            //orderIds: ["0_LocalOffline_20190416200003942_GJ2019041720505382-395419611"],
            orderIds: [],

            orderList: [{}],
            isShareAgain: false,
            orderIndex: 0,

            orderItem: {
                orderIndex: '',
                sendCity: '',
                sendMan: '',
                recCity: '',
                recMan: '',
                billCode: ''
            }
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        console.log('------orderRecord options------', options);

        if (options.orderIds) {
            this.setData({
                orderIds: JSON.parse(options.orderIds)
            });
        }

        this.getSelectOrderInfos();
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function (ops) {
        //运单号为空不可跳
        let url = '';

        if (ops.from === 'button') {
            let item = ops.target.dataset.text; // 来自页面内转发按钮

            console.log('ops.target', ops.target);
            this.setData({
                isShareAgain: true
            });
			
            url = '/pagesPackage/orderWay/index?billCode=' + item.billCode + '&expressNo=' + (item.expressNo || '') + '&phone=' + (item.sendMobile || item.recMobile || '')
        }

        return {
            title: '转发',
            path: url,
            imageUrl: '/static/images/logistics_trajectory.png',
            success: function (res) {
                console.log('res', res);
            }
        };
    },
    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {},
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {},
    methods: {
        upper(e) {
            console.log(e);
        },

        lower(e) {
            console.log(e);
        },

        scroll(e) {
            console.log(e);
        },

        //物流轨迹页
        toBillWay(item) {
            // let index = e.currentTarget.dataset.text; //运单号为空不可跳
			console.log(item)
            if (item.billCode) {
                uni.navigateTo({
					url: '/pagesPackage/orderWay/index?billCode=' + item.billCode + '&expressNo=' + (item.expressNo || '') + '&phone=' + (item.sendMobile || item.recMobile || '')
                    // url: '/pages/orderWay/index?billCode=' + this.orderList[index].billCode
                });
            }
        },

        // 已打印列表
        alreadyPrint() {
            uni.switchTab({
                url: '/pages/printed/printed'
            });
        },

        // 再寄一单
        againSend() {
            uni.navigateTo({
                url: '/pagesPackage/newOrder/newOrder'
            });
        },

        //复制粘贴板
        copyBillNo(e) {
            console.log(e);
            uni.setClipboardData({
                data: e.currentTarget.dataset.text,
                success: function (res) {
                    uni.getClipboardData({
                        success: function (res) {
                            uni.showToast({
                                title: '复制成功'
                            });
                        }
                    });
                }
            });
        },

        getSelectOrderInfos: async function () {
            try {
                const res = await selectOrderInfos({
                    orderIds: JSON.stringify(this.orderIds)
                });
                console.log('------selectOrderInfos------', res);
                this.setData({
                    orderList: res.result
                });
            } catch (err) {
                console.warn('订单详情', err);
            }
        }
    }
};
</script>
<style>
page::before {
    content: '';
    position: fixed;
    left: 0;
    top: 0;
    display: block;
    width: 100%;
    background-size: 100% auto;
}

page > view {
    position: relative;
    /* top: 0;
    left: 0;
    right: 0;
    bottom: 0;*/
}

.order_submit {
    background: white;
    box-shadow: 0px -1px 0px 0px rgba(230, 230, 230, 1);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30rpx;
    box-sizing: border-box;
}

.submitSuccessText {
    font-size: 34rpx;
    color: #333;
    margin-bottom: 10rpx;
}

.submitSuccessPrompt {
    font-size: 28rpx;
    color: #999;
}

.order_submit_head2 image {
    width: 240rpx;
    height: 160rpx;
}

.order-record {
    text-align: center;
    margin-top: 20rpx;
}

.scroll-view-item {
    display: flex;
    background: white;
    width: 100%;
    padding: 30rpx;
    justify-content: center;
    align-items: flex-end;
    border-bottom: 1px solid #e6e6e6;
    box-sizing: border-box;
}

.left-view {
    flex: 4;
    margin-bottom: 60rpx;
}

.right-view {
    flex: 1;
}

.scroll-view {
    margin-top: 20rpx;
}

.arrow-icon {
    width: 72rpx;
    height: 16rpx;
    margin-left: 9px;
    margin-right: 9px;
}

.billno-img {
    margin-left: 10rpx;
    width: 25rpx;
    height: 25rpx;
}

.billtxt {
    height: 11.5px;
    font-size: 12px;
    font-weight: 400;
    color: rgba(51, 51, 51, 1);
}

.left-view-down {
    margin-top: 20rpx;
}

.billtxt-up {
    height: 14px;
    font-size: 15px;
}

.share-icon {
    line-height: 1;
    background-color: #ffffff;
    width: 200rpx;
    font-size: 28rpx;
    border: 2rpx solid #999999;
    padding: 10rpx 0;
    color: #999999;
}

.share-icon::after {
    border: none;
}

.btn_bottom_fixed {
    position: fixed;
    bottom: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #fff;
    border-top: 1px solid #d9d9d9;
    width: 100%;
    height: 100rpx;
}

.btn_bottom_fixed > button {
    width: 336rpx;
    height: 80rpx;
    line-height: 80rpx;
    border: 0;
    background-color: none;
    border-radius: 10rpx;
    font-size: 32rpx;
}

.btn_bottom_fixed > button:after {
    border: none;
}

.btn_bottom_fixed > button:nth-child(1) {
    background: #fff;
    color: #3b95fa;
    border: 1px solid #3b95fa;
}

.btn_bottom_fixed > button:nth-child(2) {
    background-color: #3b95fa;
    color: #fff;
}
</style>
