<template>
    <view class="container">
		<view class="remark">{{getRemark()}}</view>
        <view class="step">
            <view class="stepBox">
                <view class="dot"></view>
                <view class="stepTitle">第一步：</view>
                <view class="stepCon">
                    <button class="btn" @tap="copyLink">点击复制链接，在浏览器中打开</button>
                </view>
            </view>

            <view class="stepBox">
                <view class="dot"></view>
                <view class="stepTitle">第二步：</view>
                <view class="stepCon">用{{ shopName }}账号登录对接</view>
            </view>

            <view :class="'stepBox ' + (shopId !== 'JuanPi' ? 'stepBoxLast' : '')" v-if="shopId !== 'JuanPi'">
                <view class="dot"></view>
                <view class="stepTitle">第三步：</view>
                <view class="stepCon">返回小程序，进入“待处理”，刷新后同步{{ shopName }}订单</view>
            </view>

            <view class="stepBox" v-if="shopId === 'JuanPi'">
                <view class="dot"></view>
                <view class="stepTitle">第三步：</view>
                <view class="stepCon">
                    <text>“交易管理——发货管理”中查询电子面单获取密钥。</text>
                    <text class="blueColor" @tap="handlePicture">查看图片</text>
                </view>
            </view>

            <view class="stepBox stepBoxLast" v-if="shopId === 'JuanPi'">
                <view class="dot"></view>
                <view class="stepTitle">第四步：</view>
                <view class="stepCon">返回小程序，输入商家key，点击确定</view>
            </view>
        </view>

        <view class="shopKey" v-if="shopId === 'JuanPi'">
            <text style="color: #666; font-size: 30rpx">商家key</text>
            <input
                placeholder="请输入"
                style="color: #333; font-size: 30rpx"
                placeholder-style="color: #999; font-size: 28rpx;"
                :value="shopKey"
                @blur="onBlurKey"
                data-placeholder="商家key"
            />
        </view>

        <view class="addShop" v-if="shopId === 'JuanPi'">
            <button class="addBtn" type="primary" @tap="submitShopKey">确认</button>
        </view>
    </view>
</template>

<script>
// pagesPackage/center/page/shopInstruction/selfAddShop.js
import { getShopLink, setJuanPiKey, miniPlatformAuthor } from '../../../../utils/service';
const app = getApp()
export default {
    data() {
        return {
            shopId: null,
            shopName: null,
            shopKey: '',
            APPsecret: null,
            lubanShopKey: null,
            lubanShopName: null,
			remark: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        this.setData({
            shopId: options.paltformId,
            shopName: options.shopName,
			remark: options.remark,
        });
    },
    methods: {
		getRemark() {
			if (this.remark === '免费') {
				return `关联${this.shopName}店铺，可一直免费使用`
			} else {
				return `首次关联${this.shopName}店铺，可${this.remark}，到期后可续费使用`
			}
		},
        // 复制链接
        copyLink: function () {
            let link = '';

            if (this.shopId === 'JuanPi') {
                link = 'https://user.juanpi.com/login?returnurl=https://seller.juanpi.com/index/sendmanage';
            } else {
                link = getShopLink(this.shopId, app.globalData.store.getters.userName);
            }

            console.log('link: ', link);
            uni.setClipboardData({
                data: link
            });
        },

        // 设置key以及验证
        onBlurKey: function (e) {
            const placeholder = e.currentTarget.dataset.placeholder;
            console.log(e);

            if (!e.detail.value) {
                uni.showToast({
                    title: `请输入${placeholder}`,
                    icon: 'none',
                    mask: true
                });
            }

            if (e.currentTarget.dataset.luban === 'luban') {
                this.setData({
                    lubanShopName: e.detail.value
                });
            } else if (placeholder === 'Appkey') {
                this.setData({
                    lubanShopKey: e.detail.value
                });
            } else if (placeholder === 'APPsecret') {
                this.setData({
                    APPsecret: e.detail.value
                });
            } else {
                this.setData({
                    shopKey: e.detail.value
                });
            }
        },

        // 查看卷皮的图片
        handlePicture: function () {
            uni.previewImage({
                current: 'https://zpa.zto.com/template/juanpi-prompt.png',
                // 当前显示图片的http链接
                urls: ['https://zpa.zto.com/template/juanpi-prompt.png'] // 需要预览的图片http链接列表
            });
        },

        // 提交商家key
        submitShopKey: function () {
            if (!this.shopKey) {
                uni.showToast({
                    title: '请输入商家key',
                    icon: 'none',
                    mask: true
                });
            } else {
                setJuanPiKey({
                    key: this.shopKey
                })
                    .then((res) => {
                        if (!res.status) {
                            uni.showToast({
                                title: res.message,
                                icon: 'none'
                            });
                            return;
                        }
                    })
                    .catch((err) => {
                        console.warn(err);
                    });
            }
        }
    }
};
</script>
<style scoped>
	.remark {
		padding: 20rpx;
		font-size: 24rpx;
		font-weight: 400;
		color: #666666;
	}
.step {
    background: #fff;
    padding: 50rpx 50rpx 50rpx 50rpx;
}

.stepBox {
    border-left: 2rpx solid #3b95fa;
    position: relative;
    padding: 1px;
    padding-left: 50rpx;
}

.stepBox::after {
    display: block;
    content: '';
    clear: both;
}

.stepBoxLast {
    border: none;
    padding-left: 52rpx;
}

.stepBoxLast .stepCon {
    padding: 30rpx 0 0;
}

.dot {
    width: 28rpx;
    height: 28rpx;
    border-radius: 50%;
    background: #3b95fa;
    box-shadow: 0 0 20rpx #3b95fa;
    position: absolute;
    top: 0;
    left: -16rpx;
}

.stepTitle {
    font-size: 36rpx;
    color: #333333;
    font-weight: 500;
    margin-top: -20rpx;
}

.stepCon {
    padding: 30rpx 0 80rpx;
    font-size: 30rpx;
    color: #666666;
}

.stepCon .btn {
    font-size: 32rpx;
    color: #3b95fa;
    border: 2rpx solid #3b95fa;
    background: #fff;
}

.blueColor {
    color: #3b95fa;
}

.addShop {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 110rpx;
    background: #fff;
}

.addBtn {
    margin: 10rpx 30rpx;
}

.shopKey {
    margin-top: 20rpx;
    background: #fff;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 20rpx 0;
    color: #666666;
    margin-bottom: 150rpx;
}

.shopMesBox {
    background-color: #ffffff;
    margin-top: 20rpx;
}

.messageItem {
    width: 180rpx;
    color: #666;
    font-size: 30rpx;
    display: flex;
    justify-content: flex-start;
    align-items: center;
}

.shopKeyLuban {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    height: 94rpx;
    box-shadow: 0px -1px 0px 0px rgba(230, 230, 230, 1);
    padding-left: 6rpx;
}
</style>
