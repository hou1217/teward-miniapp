<template>
    <block>
        <!-- pages/deployFunctions/queryOrderNum.wxml -->
        <view class="container">
            <view class="imgBox">
                <text class="codeTitle">他人扫码此二维码，绑定收件手机号即 可自动获取订单的物流信息</text>
                <image :src="codeImg" class="dimensionCode"></image>
                <!-- <view class="setPersionMes" bindtap="setSendPersonMes">{{detailAddress ? '寄件信息: ' + detailAddress : '设置寄件人信息生成二维码'}}</view> -->
            </view>
            <view class="btnBox">
                <button class="btn saveImage" @tap="saveImage">保存图片</button>
                <button class="btn shareDimensionCode" open-type="share">分享查件码</button>
            </view>
            <view class="useHelp" @tap="toUseHelp">
                <view class="ico">?</view>
                <text class="helpText">查件码使用帮助</text>
            </view>
        </view>

        <canvasdrawer :painting="painting" @getImage="eventGetImage" />
    </block>
</template>

<script>
import canvasdrawer from '@/components/canvasdrawer/canvasdrawer';
import { getSendingCodeByUser, generateSendingCode, base64src, getSendingCodeInfo, setBuriedPoint } from '../../utils/service';
const app = getApp();
const helpUrl =
    'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247484056&idx=3&sn=ff819d6277b3b352a39f4f275a3a4727&chksm=ebe5da24dc925332c8cf1e8e70214cb68bf957d33da5cc773ce40f002be84e58014b5956bb76&token=274227264&lang=zh_CN#rd';
let timeCompute = 0;
export default {
    components: {
        canvasdrawer
    },
    data() {
        return {
            codeImg: '/static/pages/images/custom/queryCodeImg.jpg',
            painting: '',
            cardImageUrl: '',
            detailAddress: '',
            sendAddressMes: {
                province: '',
                city: '',
                district: '',
                address: '',
                name: '',
                phone: ''
            },
			wxUser: null
        };
    },
	onShareAppMessage:function(){
		return {
		    title: `${this.wxUser.nickName} 邀请您查快件`,
		    imageUrl: '/static/images/share_img.png',
		    path: `/pagesPackage/phoneSearch/index?navSelected=2`
		};
	},
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        let params = {
            eventId: '45004'
        };
        setBuriedPoint(params);
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
		this.wxUser = uni.getStorageSync('shareUserInfo')
	},
    methods: {
        /**
         * custom--保存二维码图片到本地
         */
        saveImage() {
            uni.showLoading();
            let obj = {
                width: 630,
                height: 800,
                views: [
                    {
                        type: 'image',
                        url: 'https://fscdn.zto.com/fs1/M01/00/8D/wKhBFV3TqiOAAf9VAAHKXxZ-E2w191.png',
                        top: 0,
                        left: 0,
                        width: 630,
                        height: 800
                    },
                    {
                        type: 'image',
                        url: this.codeImg,
                        top: 250,
                        left: 75,
                        width: 480,
                        height: 480
                    }
                ]
            };
            this.setData({
                painting: obj
            });
        },

        /**
         * custom--跳转到寄件码使用帮助
         */
        toUseHelp() {
            uni.navigateTo({
                url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
            });
        },

        // 获取画板绘画的图片路径
        eventGetImage: function (url) {
            console.log('执行了');
            let cardImageUrl = url.detail.tempFilePath;
            let that = this;
            if (cardImageUrl) {
                uni.saveImageToPhotosAlbum({
                    filePath: cardImageUrl,

                    success(res) {
                        uni.hideLoading();
                        that.setData({
                            cardImageUrl,
                            painting: {}
                        });
                        uni.showToast({
                            title: '成功',
                            icon: 'success',
                            duration: 2000
                        });
                    },
					fail(res) {
						uni.hideLoading();
					}
                });
            }
        }
    }
};
</script>
<style>
/* pages/deployFunctions/queryOrderNum.wxss */

/*@import "../../style/guide.css";*/

.container {
    color: black;
    width: 630rpx;
    margin: 0 auto;
}
.imgBox {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    background-color: #ffffff;
    border-radius: 20rpx;
    margin-top: 40rpx;
    padding-bottom: 40rpx;
}
.codeTitle {
    width: 406rpx;
    text-align: center;
    font-size: 24rpx;
    margin: 84rpx 0px 30rpx;
    color: #999999;
}
.dimensionCode {
    width: 480rpx;
    height: 480rpx;
    background-color: #ffffff;
}
.setPersionMes {
    width: 630rpx;
    height: 29rpx;
    line-height: 29rpx;
    font-size: 30rpx;
    color: #3b95fa;
    margin: 70rpx 0px 69rpx;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    box-sizing: border-box;
    padding: 0 20rpx;
    text-align: center;
}

.btnBox {
    width: 100%;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    margin-top: 60rpx;
}
.btn {
    width: 260rpx;
    border-radius: 12rpx;
}
.saveImage {
    border: 2rpx solid #0187F8;
	font-size: 36rpx;
	font-weight: 500;
	color: #0187F8;
    background-color: transparent;
}
.shareDimensionCode {
    background-color: #0187F8;
    color: #ffffff;
	font-size: 36rpx;
	font-weight: 500;
}

.useHelp {
    margin: 60rpx 0 61rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}
.helpText {
    font-size: 24rpx;
    color: #999999;
}
.useHelp .ico {
    width: 24rpx;
    height: 24rpx;
    font-size: 22rpx;
    line-height: 26rpx;
    text-align: center;
    border: 1rpx solid #999999;
    border-radius: 50%;
    color: #999999;
    margin-right: 10rpx;
}

.canvas-code {
    position: absolute;
    top: -10000rpx;
}
</style>
