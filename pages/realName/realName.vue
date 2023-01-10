<template>
    <block>
        <view class="realCount" v-if="realList.length > 0 && from === 'newOrder'">剩余{{ realList.length }}个未实名</view>

        <view class="tip" v-if="!isAuditing">根据国家规定，寄件必须实名认证</view>

        <swiper class="realSwiper" previous-margin="20rpx" next-margin="40rpx">
            <swiper-item class="swiperItem" v-for="(item, index) in realList" :key="index">
                <view class="content">
                    <view class="cell">
                        <view class="field">
                            <text class="label">姓名</text>
                            <input
                                class="input"
                                :disabled="item.isRealName"
                                :data-index="index"
                                maxlength="10"
                                placeholder-class="place-holder"
                                placeholder="请输入真实姓名"
								v-model="item.name"
                            />
                        </view>
                    </view>
                    <view class="x-line" />

                    <block v-if="item.isRealName">
                        <view class="cell">
                            <view class="field">
                                <text class="label">手机号码</text>
                                <input
                                    class="input"
                                    disabled
                                    placeholder-class="place-holder"
                                    :data-index="index"
                                    placeholder="请输入手机号码"
                                    :value="f.encryptMobile(item.mobileNumber)"
                                />
                            </view>
                        </view>
                        <view class="x-line" />
                    </block>

                    <picker
                        mode="selector"
                        :disabled="item.isRealName"
                        :range="papers"
                        :data-index="index"
                        range-key="name"
                        :value="item.papersIndex"
                        @change.stop.prevent="selectPaper"
                    >
                        <view class="cell click">
                            <view class="field">
                                <text class="label">证件类型</text>
                                <input class="input" disabled placeholder-class="place-holder" placeholder="请选择证件类型" :value="papers[item.papersIndex].name" />
                            </view>
                            <image class="arrow" src="/static/pages/images/right-arrow.png" />
                        </view>
                    </picker>
                    <view class="x-line" />

                    <view class="cell">
                        <view class="field">
                            <text class="label">证件号码</text>
                            <input
                                class="input"
                                :disabled="item.isRealName"
                                :data-index="index"
                                type="idcard"
                                maxlength="18"
                                placeholder-class="place-holder"
                                placeholder="请输入证件号码"
								v-model="item.numberOfId"
                            />
                        </view>
                    </view>
                    <view class="x-line" />

                    <view class="cell click" v-if="!isAuditing">
                        <view class="field" @tap.stop.prevent="selectRegion(index)">
                            <text class="label">省-市-区</text>
                            <input class="input" disabled placeholder-class="place-holder" placeholder="请选择省-市-区" :value="item.region" />
                        </view>
                        <image class="location" src="/static/pages/images/position.png" @tap.stop.prevent="location(index)" />
                    </view>
					<view class="cell click" v-else>
						<view class="field">
						    <text class="label">省-市-区</text>
						    <input class="input" disabled placeholder-class="place-holder" placeholder="请选择省-市-区" :value="item.region" />
						</view>
					</view>
                    <view class="x-line" />

                    <view class="cell">
                        <view class="field">
                            <text class="label">详细地址</text>
                            <text class="addressText" v-if="isAuditing">{{ item.address }}</text>
                            <input
                                class="input"
                                placeholder-class="place-holder"
                                v-if="!isAuditing"
                                :data-index="index"
                                maxlength="50"
                                placeholder="请输入详细地址"
								v-model="item.address"
                            />
                        </view>
                    </view>
                    <view class="x-line" />

                    <!-- 同意协议 -->
                    <view class="agreement" @tap.stop.prevent="onAgree" v-if="!isAuditing">
                        <icon v-if="!agree" type="circle" size="15" />
                        <icon v-if="agree" type="success" size="15" color="#0659EE" />
                        <text>我已经阅读并同意</text>
                        <text style="color: #0f92f4" @tap.stop.prevent="openAgreement">《隐私权政策》</text>
                    </view>
                    <!-- 同意协议 -->

                    <!-- 提交 -->
                    <view class="submit click" @tap.stop.prevent="realName(item, index)" v-if="!isAuditing">
                        {{ from === 'newOrder' ? '确认实名' : '保存' }}
                    </view>
                </view>
            </swiper-item>
        </swiper>
        <!-- 提交 -->

        <!-- 省市区选择 -->
        <region ref="regionRef" :region-txt="item.region" @confirmDate="confirmRegion" />
        <!-- 省市区选择 -->
    </block>
</template>
<script module="f" lang="wxs" src="../../utils/filter.wxs"></script>
<script>
import region from '../../components/region/region';
import { getGPSAddress, getCustomerUserInfo, updateCustomerUserInfo, parseAddress, personalRealName } from '../../utils/service';
import { isIdCard } from '../../utils/util.js';
const app = getApp();
export default {
    components: {
        region
    },
    data() {
        return {
            isRealName: false,

            papers: [
                {
                    type: '01',
                    name: '居民身份证'
                },
                {
                    type: '02',
                    name: '临时居民身份证'
                },
                {
                    type: '03',
                    name: '户口簿'
                },
                {
                    type: '04',
                    name: '中国公民护照'
                },
                {
                    type: '05',
                    name: '外国公民护照'
                },
                {
                    type: '06',
                    name: '军人证'
                },
                {
                    type: '07',
                    name: '武装警察证'
                },
                {
                    type: '08',
                    name: '港澳通行证'
                },
                {
                    type: '09',
                    name: '台湾通行证'
                }
            ],

            papersIndex: 0,
            name: '',
            numberOfId: '',
            province: '',
            city: '',
            district: '',
            address: '',
            agree: false,
            isAuditing: false,
            from: '',
            realList: [],
            realListIndex: ''
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        if (options.from === 'auditing') {
            this.setData({
                isAuditing: true,
                from: options.from
            });
            uni.setNavigationBarTitle({
                title: '个人信息'
            });
        } else {
            this.setData({
                isAuditing: false,
                from: options.from
            });
            uni.setNavigationBarTitle({
                title: '实名认证'
            });
        }

        if (options.from === 'newOrder') {
            this.setData({
                realList: JSON.parse(decodeURIComponent(options.realList))
            });
        }

        getCustomerUserInfo()
            .then((res) => {
                if (res.status) {
                    const isRealName = res.result.realName;

                    if (options.from !== 'newOrder') {
                        this.setData({
                            realList: [
                                {
                                    name: res.result.name,
                                    province: res.result.prov,
                                    city: res.result.city,
                                    district: res.result.country,
                                    mobileNumber: app.globalData.store.getters.mobile,
                                    isRealName: isRealName,
                                    address: res.result.address,
                                    region:
                                        res.result.prov && res.result.city && res.result.country ? `${res.result.prov}-${res.result.city}-${res.result.country}` : '请选择省-市-区',
                                    numberOfId: res.result.certificateId,
                                    papersIndex: parseInt(res.result.certificateType) - 1
                                }
                            ]
                        });
						console.log(this.realList)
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
                console.warn('查询用户基础资料失败', err);
            });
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
         * 选择证件类型
         */
        selectPaper: function (e) {
            let realList = this.realList;
            const index = e.currentTarget.dataset.index;
            realList[index].papersIndex = e.detail.value;
            this.setData({
                realList: realList
            });
        },

        /**
         * 选择省市区
         */
        selectRegion: function (index) {
            console.log(index);
            this.setData({
                realListIndex: index
            });

            if (!this.isAuditing) {
                this.$refs.regionRef && this.$refs.regionRef.showRegion();
            }
        },

        /**
         * 确定省市区选择
         */
        confirmRegion: function (e) {
            const region = this.$refs.regionRef ? this.$refs.regionRef.$data : undefined
            if (!region) return
            const province = region.provinceList[region.regionIndex[0]]['text'];
            const city = region.cityList[region.regionIndex[1]]['text'];
            const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';
            let realList = this.realList;
            const index = this.realListIndex;
            realList[index].region = `${province}-${city}-${district}`;
            realList[index].province = province;
            realList[index].city = city;
            realList[index].district = district;
            this.setData(
                {
                    realList: realList
                },
                () => {
                    this.$refs.regionRef && this.$refs.regionRef.hideRegion();
                }
            );
        },

        /**
         * 定位
         */
        location: function (index) {
            let realList = this.realList;
            // const index = e.currentTarget.dataset.index;
            uni.chooseLocation({
                success: (res) => {
                    parseAddress({
                        address: res.address
                    })
                        .then((res) => {
                            const address = res.result[0].address;
                            console.log(address);

                            if (address.province && address.city && address.county) {
                                realList[index].region = `${address.province}-${address.city}-${address.county}`;
                            } else {
                                realList[index].region = '请选择省-市-区';
                            }

                            realList[index].province = address.province;
                            realList[index].city = address.city;
                            realList[index].district = address.county;
                            realList[index].address = address.detail;
                            this.setData({
                                realList: realList
                            });
                        })
                        .catch((err) => {
                            uni.showToast({
                                title: '定位失败，请重试',
                                icon: 'none',
                                mask: true
                            });
                            console.warn('智能解析失败', err);
                        });
                }
            });
        },

        /**
         * 监听用户输入姓名
         */
        listenName: function (e) {
            let realList = this.realList;
            const index = e.currentTarget.dataset.index;
            realList[index].name = e.detail.value;
            this.setData({
                realList: realList
            });
        },

        /**
         * 监听用户输入证件号码
         */
        listenIdNumber: function (e) {
            let realList = this.realList;
            const index = e.currentTarget.dataset.index;
            realList[index].numberOfId = e.detail.value;
            this.setData({
                realList: realList
            });
        },

        /**
         * 监听用户输入详细地址
         */
        listenAddress: function (e) {
            let realList = this.realList;
            const index = e.currentTarget.dataset.index;
            realList[index].address = e.detail.value;
            this.setData({
                realList: realList
            });
        },

        /**
         * 同意用户协议
         */
        onAgree: function () {
            this.setData({
                agree: !this.agree
            });
        },

        /**
         * 打开协议
         */
        openAgreement: function () {
            uni.navigateTo({
                url: './doc/doc'
            });
        },

        /**
         * 实名认证
         */
        realName: function (item, index) {
            // console.log(e.currentTarget.dataset.item);

            if (!this.agree) {
                uni.showToast({
                    title: '请先同意《隐私权政策》',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            // const item = e.currentTarget.dataset.item;
            // const index = e.currentTarget.dataset.index;
            let realList = this.realList;

            if (item.papersIndex == null || item.papersIndex > 8 || item.papersIndex < 0) {
                uni.showToast({
                    title: '请选择证件类型',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (item.papersIndex == 0 && !item.isRealName) {
                if (!isIdCard(item.numberOfId)) {
                    uni.showToast({
                        title: '身份证号码格式有误',
                        icon: 'none',
                        mask: true
                    });
                    return;
                }
            }

            uni.showLoading({
                title: '处理中...',
                mask: true
            });

            if (this.from === 'newOrder') {
                personalRealName({
                    request: JSON.stringify({
                        name: item.name,
                        typeOfId: this.papers[item.papersIndex].type,
                        numberOfId: item.numberOfId,
                        mobileNumber: item.mobileNumber,
                        phone: '',
                        province: item.province,
                        city: item.city,
                        county: item.district,
                        address: item.address
                    })
                })
                    .then((res) => {
                        uni.hideLoading();

                        if (res.status) {
                            if (realList.length > 1) {
                                uni.showToast({
                                    title: res.message,
                                    icon: 'none',
                                    mask: true
                                });
                                realList.splice(index, 1);
                                this.setData({
                                    realList: realList
                                });
                            } else {
                                uni.showModal({
                                    title: '温馨提示',
                                    content: '实名认证完成，是否继续打印订单',
                                    cancelText: '暂不打印',
                                    confirmText: '继续打印',
                                    cancelColor: '#333333',
                                    confirmColor: '#0659EE',
                                    success: function (res) {
                                        uni.hideLoading();

                                        if (res.confirm) {
                                            uni.switchTab({
                                                url: '../printing/printing'
                                            });
                                        } else if (res.cancel) {
                                            uni.switchTab({
                                                url: '../index/index'
                                            });
                                        }
                                    }
                                });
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
                        console.warn('实名认证出错', err);
                    });
                return;
            }

            updateCustomerUserInfo({
                request: JSON.stringify({
                    realName: item.name,
                    certificateType: this.papers[item.papersIndex].type,
                    certificateId: item.isRealName ? null : item.numberOfId,
                    prov: item.province,
                    city: item.city,
                    country: item.district,
                    address: item.address
                })
            })
                .then((res) => {
                    uni.hideLoading();

                    if (res.status) {
                        uni.navigateBack({
                            delta: 1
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
                    console.warn('实名认证出错', err);
                });
        }
    }
};
</script>
<style>
.tip {
    display: flex;
    align-items: center;
    height: 88rpx;
    padding-left: 30rpx;
    color: #ff8a00;
    font-size: 28rpx;
}

.realCount {
    padding-left: 30rpx;
    font-size: 30rpx;
    color: #666;
    margin-top: 40rpx;
}

.content {
    box-shadow: 0 0 8rpx 0 #e6e6e6;
    background: #fff;
    padding-bottom: 30rpx;
    border-radius: 8rpx;
}

.cell {
    padding: 0 30rpx;
    height: 94rpx;
    display: flex;
    align-items: center;
}

.field {
    display: flex;
    align-items: center;
    flex: 1;
}

.label {
    width: 130rpx;
    color: #666;
    font-size: 30rpx;
    margin-right: 60rpx;
    text-align-last: justify;
}

.place-holder {
    color: #999;
    font-size: 28rpx;
}

.input {
    color: #333;
    font-size: 30rpx;
    flex: 1;
}

.agreement {
    margin: 40rpx 0 0 30rpx;
    display: flex;
    align-items: center;
}

.agreement text {
    font-size: 24rpx;
    color: #999;
    margin-left: 12rpx;
}

.submit {
    margin: 40rpx 60rpx 30rpx;
    height: 88rpx;
    line-height: 88rpx;
    text-align: center;
    background: #0f92f4;
    border-radius: 8rpx;
    color: #fff;
    font-size: 32rpx;
}

.arrow {
    width: 14rpx;
    height: 24rpx;
}

.location {
    width: 28rpx;
    height: 36rpx;
    padding: 20rpx 0 20rpx 30rpx;
}

.click:active {
    background-color: rgba(0, 0, 0, 0.1);
    opacity: 0.7;
}

.x-line {
    height: 1px;
    background: #d9d9d9;
    margin: 0 30rpx;
}

.addressText {
    font-size: 30rpx;
}

.realSwiper {
    height: 800rpx;
}

.swiperItem {
    /* max-width: 660rpx; */
    padding: 0 10rpx !important;
}
</style>
