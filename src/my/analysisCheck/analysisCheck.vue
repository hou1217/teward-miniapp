<template>
    <view class="container">
        <view class="title">
            为您解析出
            <text>{{ after.length }}</text>
            条地址信息
        </view>
        <view class="cont">
            <view :class="'box ' + (currentIndex === index ? 'selected' : '') + ' ' + (afterValidate[index] ? '' : 'error')" v-for="(item, index) in after" :key="index">
                <view class="after" :data-index="index" @tap="onClickAddress">
                    <view class="label">{{ index + 1 }}</view>
                    <view class="address">
                        <view class="line">
                            <text>{{ item.name }}</text>
                            <text class="mobile">{{ item.phone }}</text>
                        </view>
                        <view class="line">{{ item.province }}{{ item.city }}{{ item.district }}</view>
                        <view class="line">{{ item.address }}</view>
                    </view>
                    <image src="/static/pages/images/left-arrow.png" class="arrow" />
                </view>

                <view class="x-line"></view>

                <view class="before">
                    <view class="copy">粘贴信息：</view>
                    <text>{{ before[index] }}</text>
                </view>

                <view class="x-line"></view>

                <view class="opt">
                    <view class="save" :data-index="index" @tap="onSave">
                        <icon type="success" size="15" color="#0659EE" v-if="item.isDefault"></icon>
                        <icon type="circle" size="15" v-else></icon>
                        <text>保存到地址簿</text>
                    </view>
                    <image src="/static/pages/images/delete1.png" class="delete" :data-index="index" @tap="onDelete" />
                </view>
            </view>
        </view>

        <view class="submit-bar">
            <view class="btn submit-btn" v-if="after.length > 0" @tap.stop.prevent="onConfirm">确认</view>
            <view class="btn disable" v-else>确认</view>
        </view>
    </view>
</template>

<script>
import { addOrUpdateReceiverAddess } from '@/utils/service';
import { isBlank, isMobileOrTelAndVirtualTel, validateAddress } from '@/utils/util';
const app = getApp();
export default {
    data() {
        return {
            before: [],
            after: [],
            afterValidate: [],
            currentIndex: -1,
            receive: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        this.setData({
            before: JSON.parse(decodeURIComponent(options.before)),
            after: JSON.parse(decodeURIComponent(options.after))
        });
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
		let pages = getCurrentPages();
		    let currPage = pages[pages.length-1];
		    if(currPage.data.after == undefined || currPage.data.after == ''){
				
		    }else{
		        this.after = currPage.data.after
		    }
			if(currPage.data.before == undefined || currPage.data.before == ''){
				
			}else{
			    this.before = currPage.data.before
			}
        this.validateIntellResult();
    },
    methods: {
        /**
         * 点击地址进行修改
         */
        onClickAddress: function (e) {
            const currentIndex = e.currentTarget.dataset.index;
            this.setData({
                currentIndex: currentIndex
            });
            uni.navigateTo({
                url: `/pagesPackage/newAddress/newAddress?mode=8&index=${currentIndex}&address=${encodeURIComponent(
                    JSON.stringify(this.after[currentIndex])
                )}&intellAddress=${encodeURIComponent(JSON.stringify(this.before[currentIndex]))}`
            });
        },

        /**
         * 选择是否保存到地址簿
         */
        onSave: function (e) {
            const index = e.currentTarget.dataset.index;
            this.after[index].isDefault = !this.after[index].isDefault;
        },

        /**
         * 删除
         */
        onDelete: function (e) {
            const index = e.currentTarget.dataset.index;
            let before = this.before;
            let after = this.after;
            before.splice(index, 1);
            after.splice(index, 1);
            this.setData(
                {
                    before: before,
                    after: after,
                    currentIndex: -1
                },
                () => {
                    this.validateIntellResult();
                }
            );
        },

        /**
         * 点击确认
         */
        onConfirm: function () {
            let errorList = []; // 地址编号为 1, 2, 3, 4, 5 的地址信息有误

            for (let i = 0; i < this.afterValidate.length; i++) {
                if (!this.afterValidate[i]) {
                    errorList.push(i + 1);
                }
            }

            if (errorList.length > 0) {
                uni.showToast({
                    title: `地址编号为 ${errorList.join(', ')} 的地址信息有误`,
                    icon: 'none',
                    mask: true
                });
                return;
            }

            let newPage = getCurrentPages()[getCurrentPages().length - 3];
            let receive = this.validateNull(newPage.data.receive);
            let i = 0;

            while (receive.length < 10 && i < this.after.length) {
                let address = this.after[i++];
                address.goodsType = '生活用品';
                address.weight = 1;
                address.packageCount = 1;
                address.remark = '';
                receive.push(address); // 保存到地址簿

                if (address.isDefault) {
                    this.saveReceiveAddress(address);
                }
            }

            if (i < this.after.length) {
                uni.showModal({
                    title: '提示',
                    content: '收件人已满10条，添加失败' + (this.after.length - i) + '条',
                    cancelColor: '#333333',
                    confirmColor: '#0659EE',
                    showCancel: false,
                    success: (res) => {
                        if (res.confirm) {
                            newPage.setData({
                                receive: receive
                            });
                            uni.navigateBack({
                                delta: 2
                            });
                        }
                    }
                });
            } else {
                newPage.setData({
                    receive: receive
                });
                uni.navigateBack({
                    delta: 2
                });
            }
        },

        /**
         * 保存地址到收件人地址簿
         */
        saveReceiveAddress: function (address) {
            const param = {
                receiveName: address.name,
                receiveMobilePhone: address.phone,
                receiveProvince: address.province,
                receivesenderCity: address.city,
                receivsenderCountry: address.district,
                receivesenderAddr: address.address
            };
            addOrUpdateReceiverAddess(param)
                .then((res) => {
                    if (!res.status) {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((e) => {
                    uni.showToast({
                        title: '保存失败',
                        icon: 'none',
                        mask: true
                    });
                    console.warn(`保存收件人地址失败：${e}`);
                });
        },

        /**
         * 校验地址信息
         */
        validateAddress: function (address) {
            if (
                isBlank(address.name) ||
                isBlank(address.phone) ||
                isBlank(address.province) ||
                isBlank(address.city) ||
                isBlank(address.address) ||
                address.address.length < 5 ||
                address.address.length > 50
            ) {
                return false;
            }

            if (!isMobileOrTelAndVirtualTel(address.phone)) {
                return false;
            }

            return true;
        },

        /**
         * 校验解析后的地址
         */
        validateIntellResult: function () {
            const after = this.after;
            let afterValidate = [];

            for (let i = 0; i < after.length; i++) {
                afterValidate.push(this.validateAddress(after[i]));
            }

            this.setData({
                afterValidate: afterValidate
            });
        },

        /**
         * 去除收件人中格式不正确的信息
         */
        validateNull: function (receive) {
            for (let i = 0; i < receive.length; i++) {
                const flag = this.validateAddress(receive[i]);

                if (!flag) {
                    receive.splice(i--, 1);
                }
            }

            return receive;
        }
    }
};
</script>
<style>
.title {
    width: 100%;
    height: 80rpx;
    line-height: 80rpx;
    text-align: center;
    font-size: 26rpx;
    color: #666;
    background-color: #fff;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 10;
}

.title text {
    color: #ff8a00;
}

.cont {
    width: 100%;
    box-sizing: border-box;
    padding: 100rpx 0 110rpx 0;
    position: absolute;
    overflow: auto;
}

.box {
    width: 710rpx;
    margin: 20rpx;
    border-radius: 10rpx;
    background-color: #fff;
    box-sizing: border-box;
}

.after {
    display: flex;
    align-items: center;
    font-size: 28rpx;
    color: #333;
    line-height: 40rpx;
    padding: 40rpx 0 30rpx 0;
}

.label {
    width: 36rpx;
    height: 36rpx;
    line-height: 36rpx;
    text-align: center;
    font-size: 26rpx;
    color: #fff;
    border-radius: 50%;
    background-color: #ff8a00;
    margin: 29rpx;
}

.address {
    display: flex;
    flex-direction: column;
    flex: 1;
}

.line {
    margin: 4rpx 0;
}

.arrow {
    width: 20rpx;
    height: 26rpx;
    padding: 30rpx;
}

.mobile {
    margin-left: 20rpx;
}

.x-line {
    width: 541rpx;
    height: 1px;
    background: #d9d9d9;
    margin: 0 75rpx 0 94rpx;
}

.before {
    margin: 30rpx 75rpx 36rpx 94rpx;
    font-size: 28rpx;
    line-height: 40rpx;
    color: #999;
    text-align: justify;
}

.copy {
    font-size: 24rpx;
    line-height: 36rpx;
    margin-bottom: 20rpx;
}

.opt {
    display: flex;
    align-items: center;
    height: 80rpx;
}

.save {
    flex: 1;
    margin-left: 94rpx;
    font-size: 26rpx;
    color: #999;
}

.save icon {
    margin-right: 10rpx;
    margin-bottom: 4rpx;
}

.delete {
    width: 26rpx;
    height: 28rpx;
    padding: 24rpx;
}

.submit-bar {
    width: 100%;
    height: 100rpx;
    background: #fff;
    position: fixed;
    left: 0;
    bottom: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0 0 8rpx 0 #e6e6e6;
}

.btn {
    width: 690rpx;
    height: 80rpx;
    border-radius: 10rpx;
    color: #fff;
    font-size: 32rpx;
    line-height: 36rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.submit-btn {
    background: #0659EE;
}

.disable {
    background: #ccc;
}

.selected {
    border: 1px solid #0659EE;
}

.error {
    box-shadow: 0 2rpx 10px rgba(245, 108, 108, 1);
}
</style>
