<template>
    <!-- pages/reminder-settings/reminder-settings.wxml -->
    <view class="container">
        <view class="settingItem">
            <view>
                <view class="title">问题件提醒</view>
                <view class="prompt">当产生问题件时，通过公众号消息提醒您</view>
            </view>
            <switch :checked="switch1Checked" color="#0659EE" @change="switch1Change" />
        </view>

        <view class="settingItem">
            <view>
                <view class="title">退回提醒</view>
                <view class="prompt">发起退回后，通过公众号消息提醒您退回结果</view>
            </view>
            <switch :checked="sendBackSwitch" color="#0659EE" :data-switchtype="1" @change="handleChangeSwitch" />
        </view>

        <view class="settingItem">
            <view>
                <view class="title">改收件信息提醒</view>
                <view class="prompt">修改收件人信息后，通过公众号消息提醒您修改结果</view>
            </view>
            <switch :checked="fixReceiveSwitch" color="#0659EE" :data-switchtype="2" @change="handleChangeSwitch" />
        </view>

        <view class="setting-des">
            <view>说明：</view>
            <view>1、开启后，当您产生问题件时，中通快递管家将发送公众号消息提醒您；</view>
            <view>2、20点后至第二天早上8点之间产生的问题件，将在8点后推送；</view>
            <view>3、若开启后取消关注公众号，系统将自动关闭提醒开关；</view>
        </view>
    </view>
</template>

<script>
// pages/reminder-settings/reminder-settings.js
import { getWeChatUserInfo, getProblemSwitchStatus, setProblemSwitchStatus, wxLogin, saveStatus, getStatus } from '../../utils/service';
const attentionUrl =
    'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247484113&idx=1&sn=087bdfcddbb7a16f25e42dd80354df14&chksm=ebe5da6ddc92537b167515d87f4e327cca86a0b201cfa3601e6120dfb419587640db5a16da23&token=1781815802&lang=zh_CN#rd';
export default {
    data() {
        return {
            switch1Checked: false,
            // 问题件提醒开关
            sendBackSwitch: false,
            // 退回件提醒开关
            fixReceiveSwitch: false // 改收件信息提醒开关
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        this.getWeChatUserInfo()
            .then((data) => {})
            .catch((err) => {});
        this.getProblemSwitchStatus();
        this.getStatus(1);
        this.getStatus(2);
    },
    methods: {
        switch1Change(e) {
            var switch1Checked = e.detail.value;

            if (switch1Checked) {
                this.getWeChatUserInfo()
                    .then((data) => {
                        setProblemSwitchStatus({
                            status: switch1Checked
                        }).then((data) => {});
                    })
                    .catch((err) => {
                        this.setData({
                            switch1Checked: false
                        });
                    });
            } else {
                setProblemSwitchStatus({
                    status: switch1Checked
                }).then((data) => {});
            }
        },

        // 查看开关状态
        getStatus(type) {
            getStatus({
                userOnOff: JSON.stringify({
                    type: type
                })
            }).then((res) => {
                if (res.status) {
                    let obj = {
                        1: 'sendBackSwitch',
                        2: 'fixReceiveSwitch'
                    };
                    this.setData({
                        [obj[type]]: JSON.parse(res.result)
                    });
                } else {
                    uni.showToast({
                        title: data.message,
                        icon: 'none',
                        mask: true
                    });
                }
            });
        },

        // 修改除问题件以外的开关
        handleChangeSwitch(e) {
            const switchChecked = e.detail.value;
            const type = e.currentTarget.dataset.switchtype;
            if (switchChecked) {
                this.getWeChatUserInfo()
                    .then((data) => {
                        saveStatus({
                            userOnOff: JSON.stringify({
                                type: type,
                                status: switchChecked
                            })
                        }).then((data) => {});
                    })
                    .catch((err) => {
                        this.setData({
                            sendBackSwitch: type === 1 ? false : this.sendBackSwitch,
                            fixReceiveSwitch: type === 2 ? false : this.fixReceiveSwitch
                        });
                    });
            } else {
                saveStatus({
                    userOnOff: JSON.stringify({
                        type: type,
                        status: switchChecked
                    })
                }).then((data) => {});
            }
        },

        getWeChatUserInfo() {
            return new Promise((resolve, reject) => {
                wxLogin()
                    .then((res) =>
                        getWeChatUserInfo({
                            code: res.code
                        })
                    )
                    .then((data) => {
                        if (data.status) {
                            if (!data.result) {
                                uni.showModal({
                                    title: '提示',
                                    content: '关注“中通快递管家”公众号，及时接收消息',
                                    cancelText: '取消',
                                    confirmText: '去关注',

                                    success(res) {
                                        if (res.confirm) {
                                            uni.navigateTo({
                                                url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(attentionUrl)}`
                                            });
                                            resolve();
                                        } else if (res.cancel) {
                                            reject();
                                        }
                                    }
                                });
                            } else {
                                resolve();
                            }
                        } else {
                            reject();
                        }
                    });
            });
        },

        getProblemSwitchStatus() {
            getProblemSwitchStatus({}).then((data) => {
                if (data.status) {
                    this.setData({
                        switch1Checked: JSON.parse(data.result)
                    });
                } else {
                    uni.showToast({
                        title: data.message,
                        icon: 'none',
                        mask: true
                    });
                }
            });
        }
    }
};
</script>
<style>
/* pages/reminder-settings/reminder-settings.wxss */
.title {
    font-size: 32rpx;
    font-weight: 600;
    margin-bottom: 10rpx;
}

.settingItem {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
    padding: 20rpx 30rpx;
    margin-top: 30rpx;
}

.prompt {
    font-size: 24rpx;
    color: #999;
}

.setting-des {
    font-size: 24rpx;
    color: #999999;
    margin-top: 60rpx;
    line-height: 36rpx;
    padding: 0 30rpx;
}
.setting-des view {
    margin-bottom: 10rpx;
}
</style>
