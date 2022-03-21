<template>
    <view class="container">
        <view class="title">蓝牙设备模板</view>
        <view>
            <!-- <view class="section__title">当前选择</view> -->
            <picker :value="index" :range="templateArray" range-key="templateName" @change="bindPickerChange">
                <view class="picker">
                    <text style="color: #333333">当前使用模板</text>
                    <view class="valueContainer">
                        <text style="color: #3b95fa; margin-right: 20rpx">{{ templateArray[index].templateName }}</text>
                        <image class="arrowImg" src="/static/pages/images/custom/arrow_left.png"></image>
                    </view>
                </view>
            </picker>
        </view>
        <view class="template-notice" v-if="templateArray[index].templateType === 74">
            <text>星联件将按标快业务运输，中通标快产品使用后会收取额外费用，请与合作网点确认收费标准。</text>
        </view>
        <image class="templateImg" :src="templateArray[index].urlImage" mode="widthFix"></image>
    </view>
</template>

<script>
import { queryMiniTemplates, getCustomerUserInfo, wxGetUserInfo, setBuriedPoint, miniappLogin, login, wxLogin } from '../../utils/service';
const app = getApp();
export default {
    data() {
        return {
            templateArray: [],
            index: 0
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        this.getTemplate();
        let params = {
            eventId: '45001'
        };
        setBuriedPoint(params);
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {
        /**
         * 跳转到个人信息
         */
        toUserInfo: function () {},

        /**
         * picker选择器
         * @param e
         */
        bindPickerChange(e) {
            let printTemplate = this.templateArray[e.detail.value];

            if (printTemplate.templateName.indexOf('一联单') !== -1) {
                let params = {
                    eventId: '45002'
                };
                setBuriedPoint(params);
            }

            uni.setStorageSync('printTemplate', printTemplate);
            this.setData({
                index: e.detail.value
            });
        },

        getTemplate() {
            queryMiniTemplates({})
                .then((res) => {
                    if (res.status) {
                        this.setData({
                            templateArray: res.result
                        });
                        const printTemplate = uni.getStorageSync('printTemplate');

                        for (let i = 0; i < res.result.length; i++) {
                            if ((printTemplate && res.result[i].templateId === printTemplate.templateId) || (!printTemplate && res.result[i].systemDefault)) {
                                this.setData({
                                    index: i
                                });
                            }
                        }
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'error',
                            duration: 1500
                        });
                    }

                    console.log(res);
                })
                .catch((err) => {
                    console.log(err);
                });
        }
    }
};
</script>
<style>
.title {
    font-size: 24rpx;
    color: #666666;
    padding: 30rpx 0 20rpx 30rpx;
}

.picker {
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 30rpx;
    font-weight: 400;
    box-sizing: border-box;
    padding: 0 33rpx;
    height: 96rpx;
}

.valueContainer {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.arrowImg {
    width: 46rpx;
    height: 46rpx;
}

.templateImg {
    display: block;
    width: 537rpx;
    margin: 20rpx auto;
}
.template-notice {
    color: #ff9515;
    font-size: 24rpx;
    margin: 20rpx 33rpx;
}
</style>
