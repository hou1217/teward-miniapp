<template>
    <!-- pages/center/page/cloud/identity.wxml -->
    <view class="container">
        <view class="notice">中通快递管家知道您的身份，可以更好的为您服务</view>
        <view class="labelBox">
            <view :class="item.isActive ? 'labelItem labelItemActive' : 'labelItem'" @tap="selectLabel" :data-index="index" v-for="(item, index) in identityLabel" :key="index">
                {{ item.label }}
            </view>
        </view>
        <button class="saveIdentity" @tap="saveIdentity">保存</button>
    </view>
</template>

<script>
import { getCustomerUserInfo, saveUserTags } from '../../../../utils/service';
const IDENTIFYlIST = {
    微商: 0,
    电商: 1,
    线下店铺: 2,
    公司员工: 3,
    快递员: 4,
    网点: 5,
    承包区: 6
};
export default {
    data() {
        return {
            identityLabel: [
                {
                    label: '微商',
                    id: 0,
                    isActive: false
                },
                {
                    label: '电商',
                    id: 1,
                    isActive: false
                },
                {
                    label: '线下店铺',
                    id: 2,
                    isActive: false
                },
                {
                    label: '公司员工',
                    id: 3,
                    isActive: false
                },
                {
                    label: '快递员',
                    id: 4,
                    isActive: false
                },
                {
                    label: '网点',
                    id: 5,
                    isActive: false
                },
                {
                    label: '承包区',
                    id: 6,
                    isActive: false
                }
            ],

            activeTag: '',
            userId: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        getCustomerUserInfo()
            .then((res) => {
                if (res.status) {
                    const index = IDENTIFYlIST[res.result.tags];
                    const { identityLabel } = { ...this };
                    identityLabel[index].isActive = true;
                    this.setData({
                        identityLabel
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }
            })
            .catch((err) => {
                console.warn('查询用户基础资料失败', err);
            });
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        this.setData({
            userId: app.globalData.store.getters.userId
        });
    },
    methods: {
        /**
         * 选中的额身份标签
         * @param index
         */
        selectLabel(e) {
            const { identityLabel } = { ...this };
            identityLabel.forEach(function (item, index, arr) {
                item.isActive = false;
            });
            identityLabel[e.currentTarget.dataset.index].isActive = true;
            this.setData({
                identityLabel,
                activeTag: identityLabel[e.currentTarget.dataset.index].id
            });
        },

        /**
         * 将选中的身份信息发送给后台
         */
        saveIdentity() {
            saveUserTags({
                request: JSON.stringify({
                    tags: `${this.activeTag}`
                })
            })
                .then((res) => {
                    if (res.result) {
                        uni.showToast({
                            title: '保存成功',
                            icon: 'success',
                            duration: 1500
                        });
                        uni.navigateBack({
                            delta: 1
                        });
                    }
                })
                .catch((err) => {
                    console.warn('保存是失败', err);
                });
        }
    }
};
</script>
<style>
.notice {
    width: 750rpx;
    height: 80rpx;
    line-height: 80rpx;
    background: rgba(254, 249, 232, 1);
    font-size: 26rpx;
    font-weight: 400;
    color: rgba(51, 51, 51, 1);
    padding-left: 28rpx;
}

.labelBox {
    font-size: 30rpx;
    font-weight: 400;
    background-color: #ffffff;
    color: rgba(153, 153, 153, 1);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    box-sizing: border-box;
    padding: 40rpx 30rpx 12rpx;
}

.labelItem {
    width: 210rpx;
    height: 66rpx;
    line-height: 64rpx;
    text-align: center;
    border: 1px solid #999999;
    border-radius: 10rpx;
    color: #999999;
    font-size: 30rpx;
    margin-bottom: 28rpx;
}

.labelItemActive {
    color: #3b95fa;
    border-color: #3b95fa;
    background-color: rgba(216, 234, 254, 1);
}

.saveIdentity {
    display: block;
    width: 690rpx;
    height: 88rpx;
    line-height: 88rpx;
    text-align: center;
    color: #ffffff;
    background-color: #3b95fa;
    border-radius: 10rpx;
    margin: 0 auto;
    margin-top: 60rpx;
}
</style>
