<template>
    <block>
        <!-- 通过外链h5页面方式 -->
        <web-view :src="url" @message="bindmessage"></web-view>
    </block>
</template>

<script>
import { getToken, wayBillUrl } from '../../utils/service';
export default {
    data() {
        return {
            baseURL: wayBillUrl,
            //本机环境
            uniqueId: '',
            billCode: '',
            url: '',
            isShareAgain: false
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        console.log('------orderWay options------', options);
        let jumpURL = this.baseURL + '?billCode=' + options.billCode + '&isShareAgain=' + options.isShareAgain + '&token=' + getToken();
        console.log('------jumpURL------', jumpURL);
        this.setData({
            billCode: options.billCode || '',
            url: jumpURL
        });
    },
    onShareAppMessage(ops) {
        if (ops.from === 'button' || ops.from === 'menu') {
            // 来自页面内转发按钮
            console.log('ops.target', ops.target);
            this.setData({
                isShareAgain: true
            });
        } else {
            this.setData({
                isShareAgain: false
            });
        }

        let url = '/pages/index/index?billCode=' + this.billCode + '&isShareAgain=true' + '&token=' + getToken();
        return {
            title: `运单号：${this.billCode}的物流信息`,
            path: url,
            imageUrl: '/static/images/icon_shareWaybill.png',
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
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {},
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {},
    methods: {
        bindmessage() {
            console.log('占位：函数 bindmessage 未声明');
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
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
}

.orderway {
    text-align: center;
    margin: 0 23rpx;
    height: 1165rpx;
}

/* 头部 */
.orderway-header {
    width: 100%;
    height: 212rpx;
}

.orderway-header .address {
    margin-top: 15rpx;
}

.orderway-header .address .address-text {
    height: 42rpx;
    font-size: 30rpx;
    font-weight: 800;
    color: rgba(182, 229, 255, 1);
    line-height: 42rpx;
}

.orderway-header .address .status-text {
    height: 81rpx;
    font-size: 58rpx;
    font-weight: 800;
    color: white;
    line-height: 81rpx;
}

.orderway-header .address .address-line {
    width: 37rpx;
    height: 4rpx;
    background: rgba(182, 229, 255, 1);
}

.orderway-header .lookinfo {
    margin-top: 17rpx;
    font-size: 28rpx;
    font-weight: 800;
    color: white;
    background-repeat: no-repeat;
    border: none;
    width: 198rpx;
    height: 64rpx;
    background: linear-gradient(90deg, rgba(40, 196, 255, 1) 0%, rgba(52, 237, 203, 1) 100%);
    border-radius: 32rpx;
}

.storeinfo {
    position: relative;
    box-shadow: 0px 10px 10px 0px rgba(113, 180, 255, 0.09);
}

.storeinfo .line {
    display: flex;
    flex-direction: row;
    align-items: center;
}

.storeinfo .line .centerinfo {
    margin-left: 27rpx;
    flex: 0 0 463rpx;
}

.storeinfo .line .centerinfo .smallinfo {
    text-align: left;
    height: 28rpx;
    font-size: 24rpx;
    font-weight: 500;
    color: rgba(153, 153, 153, 1);
    line-height: 28rpx;
}

.storeinfo .line .centerinfo .biginfo {
    text-align: left;
    height: 40rpx;
    font-size: 28rpx;
    font-weight: bold;
    color: rgba(51, 51, 51, 1);
    line-height: 40rpx;
}

.storeinfo .line0 {
    position: absolute;
    left: 50%;
    top: 20rpx;
    transform: translateX(-50%);
    width: 97rpx;
    height: 7rpx;
    background: rgba(221, 221, 221, 1);
    border-radius: 4rpx;
}

.storeinfo .line1 {
    padding: 64rpx 51rpx 24rpx 33rpx;
    height: 167rpx;
    background: white;
    border-radius: 12rpx 12rpx 0rpx 0rpx;
}

.storeinfo .line2 {
    height: 53rpx;
    background: rgba(248, 248, 248, 1);
    border-radius: 0rpx 0rpx 12rpx 12rpx;
}

.wayinfo {
    margin-top: 24rpx;
    height: 524rpx;
    background: white;
    box-shadow: 0rpx 10rpx 10rpx 0rpx rgba(113, 180, 255, 0.09);
    border-radius: 12rpx;
}

.order_process {
    display: flex;
    flex-wrap: nowrap;
    padding: 10rpx 10rpx 20rpx 10rpx;
    background-color: #fff;
}

.process_wrap {
    display: flex;
    flex-direction: column;
    flex: 1;
    align-items: center;
}

.process {
    display: flex;
    align-items: center;
    width: 100%;
}

.process_icon {
    width: 50rpx;
    height: 50rpx;
}

.process_line {
    background: #eff3f6;
    flex: 1;
    height: 5rpx;
}

.process_name {
    font-size: 24rpx;
}
</style>
