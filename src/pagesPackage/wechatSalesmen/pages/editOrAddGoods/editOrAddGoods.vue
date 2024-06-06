<template>
    <view class="container">
        <view class="content">
            <view class="cell">
                <text class="label">
                    商品名称
                    <text class="must">*</text>
                </text>
                <input class="value" :value="list.description" maxlength="20" placeholder="请输入最多20个字" placeholder-class="placeholder28" id="2" @input="inputFunc" />
            </view>
            <view class="cell">
                <text class="label">
                    商品简称
                    <text class="must">*</text>
                </text>
                <input class="value" :value="list.name" maxlength="6" placeholder="请输入最多6个字" placeholder-class="placeholder28" id="1" @input="inputFunc" />
            </view>
            <view class="cell">
                <text class="label">商品价格</text>
                <input
                    class="value"
                    :value="!list.price ? '' : list.price"
                    type="digit"
                    maxlength="11"
                    placeholder="请输入"
                    placeholder-class="placeholder28"
                    id="3"
                    @blur="blurFunc"
                />
            </view>
            <view class="cell">
                <view class="label">
                    <view>上传照片</view>
                    <view class="tip">点击更改照片</view>
                </view>

                <view class="value">
                    <image class="closeImg" src="/static/pages/images/cancel.png" v-if="list.image" @tap="deleteImage"></image>
                    <image class="img" v-if="list.image" :src="list.image" mode="aspectFit" @tap.stop.prevent="handleChooseImage" />
                    <image class="img" v-if="!list.image" src="/static/pages/images/add_photo.png" mode="aspectFit" @tap.stop.prevent="handleChooseImage" />
                </view>
            </view>
        </view>

        <view class="save">
            <view class="save-btn" @tap.stop.prevent="uploadFile">保存</view>
        </view>
      <privacy-pop></privacy-pop>
    </view>
</template>

<script>
import { ENV_CONFIG } from '@/config/system'
import { bbkAddOrUpdateProduct } from '@/utils/service.js';
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
const utils = require('@/utils/util.js');
export default {
  components: { PrivacyPop },
    data() {
        return {
            list: {
                id: '',
                name: '',
                description: '',
                price: 0,
                image: ''
            },
            uploadImgUrl: '',
            isSave: false,
            tempFilePaths: [] // 相册选择的图片
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {


        if (options.list) {
			uni.setNavigationBarTitle({
			    title: '编辑商品'
			});
            this.setData({
                list: JSON.parse(decodeURIComponent(options.list))
            });
        } else {
			uni.setNavigationBarTitle({
			    title: '新增商品'
			});
		}
    },
    methods: {
        // 删除图片
        deleteImage: function () {
            this.setData({
                tempFilePaths: [],
                'list.image': ''
            });
        },

        /**
         * 输入商品信息
         */
        inputFunc: function (e) {
            const index = parseInt(e.currentTarget.id);
            const value = e.detail.value;
            const len = value.split('').length;

            if (index === 1) {
                this.setData({
                    'list.name': value
                });
            } else if (index === 2) {
                this.setData({
                    'list.description': value,
                    'list.name': value.length >= 6 ? value.substring(0, 6) : value
                });
            }
        },

        /**
         * 输入商品价格失去焦点时 判断信息
         */
        blurFunc: function (e) {
            const that = this;
            var value = e.detail.value;
            this.setData({
                'list.price': value
            });

            if (value && !utils.isDecimal2(value)) {
                uni.showModal({
                    title: '提示',
                    content: '请正确输入价格，小数点后最多保留两位',
                    showCancel: false,
                    confirmText: '确定',
                    cancelColor: '#333333',
                    confirmColor: '#0659EE',
                    success: () => {
                        value = utils.price(value);
                        that.setData({
                            'list.price': value
                        });
                    }
                });
                return;
            }

            if (parseFloat(value) > 99999.99) {
                utils.showModal('金额不能超过99999.99');
                return;
            }
        },

        /**
         * 我的商品-新增/编辑保存
         */
        saveFunc: async function () {
            if (this.isSave) {
                return;
            }

            const array = this.list; // if (!array.name) {
            //   utils.showModal('商品简称必填，不超过6个字')
            //   return
            // }

            if (!array.description) {
                utils.showModal('商品名称必填，不超过20个字');
                return;
            }

            if (array.price && !utils.isDecimal2(array.price)) {
                utils.showModal('请正确输入价格，小数点后最多保留两位');
                return;
            }

            if (parseFloat(array.price) > 99999.99) {
                utils.showModal('金额不能超过99999.99');
                return;
            }

            if (!array.price) {
                array.price = '0.00';
            }

            this.setData({
                isSave: true
            });

            if (array.image === 'null' || !array.image) {
                array.image = '';
            }

            const param = array;
            const res = await bbkAddOrUpdateProduct(param);
            const that = this;

            try {
                if (res.status) {
                    uni.showToast({
                        title: !param.id ? '添加商品成功' : '编辑商品成功',
                        duration: 1000
                    });
                    setTimeout(function () {
                        uni.navigateBack({
                            delta: 1
                        });
                    }, 1000);
                } else {
                    uni.showToast({
                        title: !param.id ? '添加商品失败' : '编辑商品失败',
                        image: '/static/pages/images/info_circle.png',
                        duration: 1000
                    });
                    this.setData({
                        isSave: false
                    });
                }
            } catch (e) {
                console.log('编辑或添加商品catch：', e);
            }
        },

        /**
         * 保存商品
         */
        uploadFile: function () {
            let tempFilePaths = this.tempFilePaths;
            let that = this;
            if (tempFilePaths.length <= 0) {
                that.saveFunc();
                return;
            } // 图片上传

            uni.uploadFile({
                url: `${ENV_CONFIG.uploadUrl}/product/newUploadWechatFile`,
                //仅为示例，非真实的接口地址  这里开发的时候 换成测试环境的地址 http://10.9.15.39:8082/product/newUploadWechatFile
                filePath: tempFilePaths[0],
                name: 'file',
                formData: {
                    appkey: 'yddProduct',
                    time: new Date().getTime()
                },
                success: function (res) {
                  console.log('------uploadFile:',res)
                    //{statusCode: 200, data: "{"statusCode":200,"message":"请求成功","result":"https…KhBFVp7sF6ACGoaAAAth2pm8cY409.png","status":true}", errMsg: "uploadFile:ok"}
                    if (res.data.indexOf('status') < 0) {
                        uni.showModal({
                            title: '上传失败',
                            content: '上传文件失败,请稍后重试',
                            showCancel: false,
                            confirmText: '确定',
                            cancelColor: '#333333',
                            confirmColor: '#0659EE'
                        });
                        return;
                    }

                    const data = JSON.parse(res.data);

                    if (data.status) {
                        console.log('上传文件success', res, res.data);

                        if (res.data.indexOf('5242880') > 0) {
                            uni.showModal({
                                title: '提示',
                                content: '请上传不超过5M的图片',
                                showCancel: false,
                                confirmText: '确定',
                                cancelColor: '#333333',
                                confirmColor: '#0659EE'
                            });
                            return;
                        } //获取当前上传的图片路径

                        let url = JSON.parse(res.data).result;
                        console.log('上传文件的路径', url);
                        that.setData({
                            uploadImgUrl: url,
                            'list.image': url
                        });
                        that.saveFunc(); //do something
                    } else {
                        uni.showModal({
                            title: '上传失败',
                            content: '上传文件失败,请稍后重试',
                            showCancel: false,
                            confirmText: '确定',
                            cancelColor: '#333333',
                            confirmColor: '#0659EE'
                        });
                    }
                },
                fail: function (res) {
                    console.log('上传文件fail', res);
                    uni.showModal({
                        title: '上传失败',
                        content: '上传文件失败,请稍后重试',
                        showCancel: false,
                        confirmText: '确定',
                        cancelColor: '#333333',
                        confirmColor: '#0659EE'
                    });
                },
                complete: function (res) {
                    console.log('上传文件complete', res);
                }
            });
        },

        /**
         * 添加图片
         */
        handleChooseImage: function () {
            if (this.list.image) {
                uni.previewImage({
                    current: this.list.image,
                    // 当前显示图片的http链接
                    urls: [this.list.image] // 需要预览的图片http链接列表
                });
                return;
            }

            const that = this;
            uni.chooseImage({
                count: 1,
                // 默认9
                sizeType: ['original', 'compressed'],
                // 可以指定是原图还是压缩图，默认二者都有
                sourceType: ['album', 'camera'],
                // 可以指定来源是相册还是相机，默认二者都有
                success: function (res) {
                    // 返回选定照片的本地文件路径列表，tempFilePath可以作为img标签的src属性显示图片
                    console.log('接收的文件', res);
                    var tempFilePaths = res.tempFilePaths;
                    that.setData({
                        tempFilePaths,
                        'list.image': tempFilePaths[0]
                    });
                }
            });
        }
    }
};
</script>
<style>
.content {
    width: 100%;
    box-sizing: border-box;
    padding-bottom: 100rpx;
}

.cell {
    display: flex;
    align-items: center;
    padding: 20rpx 30rpx;
    box-sizing: border-box;
    margin-bottom: 2rpx;
    background-color: #fff;
    color: #333;
    font-size: 28rpx;
}

.label {
    width: 200rpx;
    color: #666;
    font-size: 30rpx;
}

.must {
    color: #d90000;
    margin-left: 10rpx;
    font-weight: 500;
    font-size: 26rpx;
}

.tip {
    color: #999;
    font-size: 22rpx;
}

.value {
    flex: 1;
    position: relative;
}

.closeImg {
    width: 44rpx;
    height: 44rpx;
    position: absolute;
    top: -18rpx;
    left: 90rpx;
    z-index: 99;
}

.img {
    width: 120rpx;
    height: 120rpx;
}

.goods-text {
    text-align: center;
    font-size: 28rpx;
    color: #333;
}

.add {
    display: block;
    width: 32rpx;
    height: 32rpx;
    margin: 0 auto 10rpx;
}

.text {
    font-size: 28rpx;
    color: #888;
}

.save {
    height: 100rpx;
    background: #fff;
    position: fixed;
    left: 0;
    bottom: 0;
    right: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 1rpx 1rpx 1rpx 1rpx #e6e6e6 inset;
	padding: 20rpx 0 70rpx;
}

.save-btn {
    width: 600rpx;
    height: 88rpx;
    line-height: 80rpx;
    background: #0659EE;
    border-radius: 43rpx;
    color: #fff;
    font-size: 32rpx;
    text-align: center;
}
</style>
