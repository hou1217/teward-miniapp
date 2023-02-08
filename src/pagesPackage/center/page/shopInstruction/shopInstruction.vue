<template>
    <view class="container">
		<view class="remark">{{getRemark()}}</view>
        <view class="step" :class="shopInfo.jumpPageDesc ? '' : 'flex1'">
            <view class="stepBox">
                <view class="dot">
					<image mode="aspectFit" class="dot-top" src="https://fscdn.zto.com/fs8/M03/8A/A4/CgRRcWOIe8KAUm9HAAABZz1RNW8849.png"></image>
					<view class="dot-middle">
						<view class="dot-point"></view>
						<view class="dot-point"></view>
						<view class="dot-point"></view>
					</view>
				</view>
                <view class="stepTitle">第一步：</view>
                <view class="stepCon">
					<!-- <button class="btn" v-if="item.paltformId==='TaoBao'" @tap="copyLink">请前往网页端https://vip.zto.com授权</button> -->
                    <!-- <button class="btn" v-else @tap="copyLink">点击复制链接，在浏览器中打开</button> -->
					<button class="btn" @tap="copyLink">点击复制链接，在浏览器中打开</button>
					<image class="point-image" src="https://fscdn.zto.com/fs8/M03/D3/71/CgRUnWOJVs6AdsHtAAARMRuqKFE605.png" mode="aspectFill"></image>
                </view>
            </view>

            <view class="stepBox" >
                <view class="dot">
                	<image mode="aspectFit" class="dot-top" src="https://fscdn.zto.com/fs8/M03/8A/A4/CgRRcWOIe8KAUm9HAAABZz1RNW8849.png"></image>
                	<view class="dot-middle" v-if="!shopInfo.jumpPageDesc">
                		<view class="dot-point"></view>
                		<view class="dot-point"></view>
                		<view class="dot-point"></view>
                	</view>
                </view>
                <view class="stepTitle">第二步：</view>
                <view class="stepCon">登录{{ shopInfo.paltformName }}账号授权快递管家</view>
            </view>

            <view class="stepBox" v-if="!shopInfo.jumpPageDesc">
                <view class="dot">
                	<image mode="aspectFit" class="dot-top" src="https://fscdn.zto.com/fs8/M03/8A/A4/CgRRcWOIe8KAUm9HAAABZz1RNW8849.png"></image>
                </view>
                <view class="stepTitle">第三步：</view>
                <view class="stepCon">进入“打单-待打印”列表，同步订单进行打印</view>
            </view>

           <!-- <view class="stepBox" v-if="shopId === 'JuanPi'">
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
            </view> -->
        </view>
		<view class="tips" v-if="shopInfo.jumpPageDesc">
			温馨提示：
			{{shopInfo.jumpPageDesc}}
		</view>
        <!-- <view class="shopKey" v-if="shopId === 'JuanPi'">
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
        </view> -->
    </view>
</template>

<script>
// pagesPackage/center/page/shopInstruction/selfAddShop.js
import { getShopLink, setJuanPiKey, miniPlatformAuthor, getShopsBaseInfoApi } from '../../../../utils/service';
const app = getApp()
export default {
    data() {
        return {
			shopInfo: {},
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
		    shopId: options.paltformId
		});
		uni.setNavigationBarTitle({
		    title: '如何关联' + options.paltformName
		});
		this.getShopList()
        
    },
    methods: {
		getShopList() {
			getShopsBaseInfoApi({}).then(res => {
				if (res.status) {
					const shopInfo = res.result.filter(item =>  item.paltformId === this.shopId )
					this.shopInfo = shopInfo[0]
				} else {
					uni.showToast({
						title: res.message,
						icon: 'none',
						duration: 2000
					});
					return;
				}
			})
		},
		getRemark() {
			if (this.shopInfo.freeDesc === '免费') {
				return `关联${this.shopInfo.paltformName}店铺，可一直免费使用`
			} else {
				return `首次关联${this.shopInfo.paltformName}店铺，可${this.shopInfo.freeDesc}，到期后可续费使用`
			}
		},
        // 复制链接
        copyLink: function () {
            
            console.log('link: ', this.shopInfo.authorizationUrl);
			// const link = this.shopInfo.paltformId==='TaoBao' ? 'https://vip.zto.com' : this.shopInfo.authorizationUrl
            // uni.setClipboardData({
            //     data: this.shopInfo.authorizationUrl
            // });
			uni.setClipboardData({
				data: this.shopInfo.authorizationUrl,
				success: () => {
					uni.showModal({
						title: '温馨提示',
						content: '复制成功，请将链接粘贴到浏览器打开',
						showCancel: false,
						confirmColor: '#0659EE',
						confirmText: '确定'
					});
				}
			})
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
<style scoped lang="scss">
	.container {
		display: flex;
		flex-direction: column;
		height: 100vh;
		.flex1 {
			flex: 1;
		}
	}
	.tips {
		font-size: 24rpx;
		font-weight: 400;
		color: #666666;
		padding: 20rpx;
	}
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
	position: absolute;
    top: 0;
    left: -5rpx;
	height: 100%;
	display: flex;
	align-items: center;
	flex-direction: column;
	justify-content: flex-start;
	.dot-top {
		width: 28rpx;
		height: 28rpx;
	}
	.dot-middle {
		flex: 1;
		    text-align: center;
		    display: flex;
		    flex-direction: column;
		    align-items: center;
		    justify-content: center;
		.dot-point {
			background-color: #D3D3D3;
			width: 10rpx;
			border-radius: 50%;
			height: 10rpx;
			margin-bottom: 20rpx;
		}
	}
}

.stepTitle {
    font-size: 30rpx;
    color: #333333;
    font-weight: 500;
    margin-top: -5rpx;
}

.stepCon {
    padding: 36rpx 0 60rpx;
    font-size: 26rpx;
    color: #666666;
	position: relative;
}
.point-image {
	position: absolute;
	bottom: 20rpx;
	right: 60rpx;
	width: 64rpx;
	height: 74rpx;
}
.stepCon .btn {
    font-size: 32rpx;
    color: #0659EE;
    border: 2rpx solid #CEDFFF;
    background: rgba(6,89,238,0.1);
}

.blueColor {
    color: #0659EE;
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
