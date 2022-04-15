<template>
    <block>
        <!-- pages/deployFunctions/queryOrderNum.wxml -->
        <view class="container">
            <view class="imgBox">
                <text class="codeTitle">他人扫此二维码，可以下单提交给你</text>
                <image :src="codeImg" class="dimensionCode"></image>
                <view class="setPersionMes" @tap="setSendPersonMes">
                    {{
                        detailAddress
                            ? '寄件信息: ' + sendAddressMes.name + ' ' + sendAddressMes.province + sendAddressMes.city + sendAddressMes.district
                            : '设置寄件人信息生成二维码'
                    }}
                </view>
            </view>
            <view class="btnBox">
                <button class="btn saveImage" @tap="saveImage">保存图片</button>
				
                <button class="btn shareDimensionCode" v-if="wxUer" open-type="share">分享寄件码</button>
				<button class="btn shareDimensionCode" v-else @click="getShareUserInfo">分享寄件码</button>
            </view>
            <view class="useHelp" @tap="toUseHelp">
                <view class="ico">?</view>
                <text class="helpText">寄件码使用帮助</text>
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
    'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247484056&idx=2&sn=1b170ca2b9e7298ea0a9dcaf7b88398b&chksm=ebe5da24dc9253325ab774f0fd26f240c33ea030da107b928da5e3b4536f72a9fe7c2f8bc0f4&token=274227264&lang=zh_CN#rd';
let timeCompute = 0;
export default {
    components: {
        canvasdrawer
    },
    data() {
        return {
            codeImg: '',
            base64Data: '',
            painting: '',
            cardImageUrl: '',
            detailAddress: '',
            sendCodeType: '',
            sendCodeId: '',
            setStatus: false,
            sendAddressMes: {
                province: null,
                city: null,
                district: null,
                address: null,
                name: null,
                phone: null
            },
			wxUer: null
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        this.getSendingCodeByUser();
        let params = {
            eventId: '45003'
        };
        setBuriedPoint(params);
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
		this.wxUer = uni.getStorageSync('shareUserInfo')
        const firstSetSendCode = uni.getStorageSync('firstSetSendCode');
        const that = this;
        const { avatarUrl, nickName } = { ...this.wxUer.userInfo };
		let pages = getCurrentPages();
		let currPage = pages[pages.length - 1];
		if (currPage.data.sendAddressMes == undefined || currPage.data.sendAddressMes == '') {
		} else {
			this.$nextTick(() => {
				this.sendAddressMes = currPage.data.sendAddressMes;
				this.setStatus = currPage.data.setStatus;
				console.log(this.sendAddressMes);
			});
		}
        if (!firstSetSendCode) {
            uni.showModal({
                title: '提示',
                content: '暂未设置寄件信息，他人扫码后可以自己填写寄件信息',
                showCancel: true,
                cancelText: '暂不设置',
                cancelColor: '#666666',
                confirmText: '立即设置',
                confirmColor: '#333333',

                success(res) {
                    uni.setStorage({
                        key: 'firstSetSendCode',
                        data: 'true'
                    });

                    if (res.cancel) {
                        // 选择暂不设置 生成一个不包含 寄件信息的二维码
                        const { avatarUrl, nickName } = { ...that.wxUer.userInfo };
                        uni.showLoading();
                        that.generateSendingCode({
                            request: JSON.stringify({
                                creatorHeadAddress: avatarUrl,
                                creatorNickName: nickName
                            })
                        });
                    }

                    if (res.confirm) {
                        // 选择立即设置 进入寄件码地址薄
                        that.setSendMes();
                    }
                }
            });
        } else {
            this.firstCreateSendCode();
        }
    },
    /**
     * 分享寄件码 - 链接
     * @returns {{path: string, imageUrl: string, title: string}}
     */
    onShareAppMessage() {
        return {
            title: `来自 ${this.wxUer.nickName} 的分享下单`,
            imageUrl: this.cardImageUrl,
            path: `/pages/index/index?scene=id:${this.sendCodeId};type:${this.sendCodeType}`
        };
    },
    methods: {
		getShareUserInfo() {
			uni.getUserProfile({
				desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
				success: (res) => {
					console.log(res)
					this.wxUer = res.userInfo
					uni.setStorageSync('shareUserInfo', res.userInfo)
				},
				fail: (res) => {
					console.log(res)
				}
			})
		},
        /**
         * 进入页面 获取 寄件码
         */
        firstCreateSendCode() {
            if (this.setStatus) {
                uni.showLoading();
                const { province, city, district, address, name, phone } = { ...this.sendAddressMes };
                const { avatarUrl, nickName } = { ...this.wxUer.userInfo };
                let params = {
                    creatorNickName: nickName,
                    creatorHeadAddress: avatarUrl,
                    sendProv: province,
                    sendCity: city,
                    sendCountry: district,
                    sendAddress: address,
                    sendName: name,
                    sendMobile: phone
                };
                this.setData({
                    detailAddress: `${province}${city}${district}${address}`
                });
                this.generateSendingCode({
                    request: JSON.stringify(params)
                });
            }
        },

        /**
         * custom--保存二维码图片到本地
         */
        saveImage() {
            let that = this; // base64src(this.base64Data, filePath => {

            uni.showLoading();
            base64src(this.codeImg, (filePath) => {
                let obj = {
                    width: 630,
                    height: 800,
                    views: [
                        {
                            type: 'image',
                            url: '/static/pages/images/custom/orderBg.png',
                            top: 0,
                            left: 0,
                            width: 630,
                            height: 800
                        },
                        {
                            type: 'image',
                            url: filePath,
                            top: 250,
                            left: 75,
                            width: 480,
                            height: 480
                        }
                    ]
                };
                that.setData({
                    painting: obj
                });
            }); // })
        },

        /**
         * custom--跳转到寄件码使用帮助
         */
        toUseHelp() {
            uni.navigateTo({
                url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
            });
        },

        /**
         * 设置寄件信息
         */
        setSendPersonMes() {
            const current = Date.now();
            const self = this;

            if (current - timeCompute < 60000) {
                uni.showToast({
                    title: '请一分钟后再修改寄件信息',
                    icon: 'none',
                    duration: 1500
                });
            } else {
                uni.showActionSheet({
                    itemList: ['更改寄件信息', '清空寄件信息'],
                    itemColor: '#333',

                    success(res) {
                        timeCompute = Date.now();

                        if (res.tapIndex === 0) {
                            self.setSendMes();
                        }

                        if (res.tapIndex === 1) {
                            self.setData({
                                detailAddress: '',
                                sendAddressMes: {
                                    province: null,
                                    city: null,
                                    district: null,
                                    address: null,
                                    name: null,
                                    phone: null
                                }
                            });
                            const { avatarUrl, nickName } = { ...self.wxUer.userInfo };
                            uni.showLoading();
                            self.generateSendingCode({
                                request: JSON.stringify({
                                    creatorHeadAddress: avatarUrl,
                                    creatorNickName: nickName
                                })
                            });
                        }
                    }
                });
            }
        },

        /**
         * 获取默认二维码信息
         */
        getSendingCodeByUser() {
            uni.showLoading({
                title: '加载中',
                mask: true
            });
            getSendingCodeByUser({})
                .then((res) => {
                    console.log(res);

                    if (res.status) {
                        if (!res.result) {
                            const { avatarUrl, nickName } = { ...this.wxUer.userInfo };
                            this.generateSendingCode({
                                request: JSON.stringify({
                                    creatorHeadAddress: avatarUrl,
                                    creatorNickName: nickName
                                })
                            });
                        } else {
                            this.dealwithCodeImg(res.result);
                        }
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    console.error(err);
                });
        },

        /**
         * 生成寄件码信息
         */
        generateSendingCode(params) {
            generateSendingCode(params)
                .then((res) => {
                    if (res.status) {
                        if (res.result) {
                            this.dealwithCodeImg(res.result);
                        }
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    console.error(err);
                });
        },

        /**
         * 获取二维码数据后处理
         */
        dealwithCodeImg(data) {
            const that = this;
            const base64Data = `data:image/png;base64,${data.wechatCode}`;
            const codeImg = base64Data.replace(/[\r\n]/g, '');
            const sendCodeId = data.info.split(';')[0].split(':')[1];
            const sendCodeType = data.info.split(';')[1].split(':')[1];
            this.setData({
                codeImg,
                sendCodeType,
                sendCodeId
            });
            uni.hideLoading();

            if (sendCodeId && sendCodeId !== 'null' && sendCodeId !== 'undefined') {
                this.getSendingCodeInfo(sendCodeId);
            }
        },

        /**
         * 获取寄件码信息
         * @param sendCodeId
         */
        getSendingCodeInfo(sendCodeId) {
            getSendingCodeInfo({
                request: JSON.stringify({
                    encryptId: `${sendCodeId}`
                })
            })
                .then((res) => {
                    console.log(res);

                    if (res.status) {
                        if (res.result) {
                            const { sendProv, sendCity, sendCountry, sendAddress, sendName, sendMobile } = { ...res.result };

                            if (sendAddress) {
                                this.setData({
                                    sendAddressMes: {
                                        province: sendProv,
                                        city: sendCity,
                                        district: sendCountry,
                                        address: sendAddress,
                                        name: sendName,
                                        phone: sendMobile
                                    },
                                    detailAddress: `${sendProv}${sendCity}${sendCountry}${sendAddress}`
                                });
                            }
                        }
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((err) => {
                    console.error(err);
                });
        },

        /**
         * 跳转到 寄件码地址薄页面
         */
        setSendMes() {
            uni.navigateTo({
                url: `/pages/sendAddressBook/sendAddressBook?mode=5&address=${encodeURIComponent(JSON.stringify(this.sendAddressMes))}`
            });
        },

        // 获取画板绘画的图片路径
        eventGetImage: function (url) {
            let cardImageUrl = url.detail.tempFilePath;
            let that = this;
            if (cardImageUrl) {
                uni.saveImageToPhotosAlbum({
                    filePath: cardImageUrl,

                    success(res) {
                        that.setData({
                            cardImageUrl,
                            painting: {}
                        });
                        uni.hideLoading();
                        uni.showToast({
                            title: '成功',
                            icon: 'success',
                            duration: 2000
                        });
                    }
                });
                uni.hideLoading();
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
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    background-color: #ffffff;
    border-radius: 20rpx;
    margin-top: 40rpx;
}
.codeTitle {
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
    justify-content: space-between;
    align-items: center;
    margin-top: 60rpx;
}
.btn {
    width: 302rpx;
    height: 88rpx;
    line-height: 84rpx;
    font-size: 32rpx;
    border-radius: 10rpx;
}
.saveImage {
    border: 2rpx solid #3b95fa;
    color: #3b95fa;
    background-color: transparent;
}
.shareDimensionCode {
    background-color: #3b95fa;
    color: #ffffff;
}

.useHelp {
    margin: 130rpx 0 61rpx;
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
