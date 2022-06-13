<template>
    <view class="container">
        <view class="content">
            <view class="line">
                <input class="input" :value="list.name" maxlength="20" placeholder="请输入姓名" placeholder-class="placeholder28" id="0" @input="onInput" />
            </view>
            <view class="line">
                <input
                    class="input"
                    :value="list.mobile"
                    maxlength="12"
                    type="number"
                    placeholder="请输入手机号或0开头的固话"
                    placeholder-class="placeholder28"
                    id="1"
                    @input="onInput"
                />
            </view>
            <view class="line">
                <text :class="!hasAddress ? 'addr1' : 'addr2'" @tap.stop.prevent="getRegionData">{{ region }}</text>
                <view class="addre" @tap.stop.prevent="locationAddress">
                    <image class="img" src="/static/pages/images/location.png"></image>
                </view>
            </view>
            <view class="line">
                <input class="input" :value="list.addr" placeholder="请输入详细地址" placeholder-class="placeholder28" id="2" @input="onInput" />
            </view>
        </view>
        <!-- 保存到常用收件地址 -->
        <view :class="'news-default ' + (list.isDefault ? 'news-default-is' : '')" v-if="defaultRec" @tap="onDefault">
            <icon type="success" size="15" color="#3b95fa" v-if="list.isDefault"></icon>
            <icon type="circle" size="15" v-if="list.isDefault"></icon>
            <view class="default-text">保存到常用收件地址</view>
        </view>
        <!-- 设为默认寄件人 -->
        <view :class="'news-default ' + (list.isDefault ? 'news-default-is' : '')" v-if="defaultSend" @tap="onDefault">
            <icon type="success" size="15" color="#3b95fa" v-if="list.isDefault"></icon>
            <icon type="circle" size="15" v-if="list.isDefault"></icon>
            <view class="default-text">设为默认寄件人</view>
        </view>
        <!-- 订单详情收件人编辑 -->
        <view class="remarks" v-if="isDetail">
            <view class="remarks-title">备注</view>
            <input
                class="remarks-text"
                cursor-spacing="50"
                maxlength="50"
                :value="list.buyerMessage"
                placeholder="给买家留言"
                placeholder-class="placeholder26"
                @input="onRemarks"
            />
        </view>
        <!-- 智能解析 -->
        <intell ref="intellRef" id="intell" @list="listEvent"></intell>

        <button class="btn" type="primary" @tap="onSave">保存</button>

        <region ref="regionRef" id="region" :region-txt="region" @confirmDate="confirmDateEvent"></region>
    </view>
</template>

<script>
import region from '../../../components/region/region';
import intell from '../../components/intellAnalysis/intellAnalysis';
import { addOrUpdateReceiverAddess, addOrUpdateSenderAddess, getGPSAddress, updateOrder } from '../../../utils/service';
import regeneratorRuntime from '../../../libs/regenerator';

const utils = require('../../../utils/util');

const app = getApp();
export default {
    components: {
        region,
        intell
    },
    data() {
        return {
            dot1: '/static/pages/common/news/images/dot1.png',
            dot2: '/static/pages/common/news/images/dot2.png',
            circle: '/static/pages/images/info_circle.png',
            hasAddress: false,
            isDetail: false,

            // 判断是否是订单详情中的编辑
            region: '请选择省-市-区',

            list: {
                country: '',
                addr: '',
                isDefault: false,
                buyerMessage: '',
                province: '',
                city: '',
                name: '',
                mobile: ''
            },

            defaultSend: false,
            isRec: true,

            //标志为发件人列表跳转过来
            isShare: false,

            // 分享下单地址编辑
            isSave: false,

            add: false,
            index: -1,
            defaultRec: false
        };
    },
    onLoad: function (options) {
        let title = '编辑寄件人';

        if (options.editList) {
            title = '编辑收件人';
            let editList = JSON.parse(options.editList);
            const bool = editList.province && editList.city;
            this.setData({
                list: editList,
                'list.country': editList.country ? editList.country : [],
                region: bool ? editList.province + '-' + editList.city + '-' + (editList.country ? editList.country : []) : '请选择省-市-区',
                hasAddress: bool ? true : false,
                isRec: true,
                isDetail: options.detail ? true : false
            });
        }

        if (options.sendList) {
            let sendList = JSON.parse(options.sendList);
            const bool = sendList.province && sendList.city;
            this.setData({
                list: sendList,
                'list.country': sendList.country ? sendList.country : [],
                region: bool ? sendList.province + '-' + sendList.city + '-' + (sendList.country ? sendList.country : []) : '请选择省-市-区',
                hasAddress: bool ? true : false,
                isRec: false
            });
        }

        if (options.share) {
            title = '编辑收件人';
            this.setData({
                isShare: true
            });

            if (options.shareList) {
                let editList = JSON.parse(options.shareList);
                const bool = shareList.province && shareList.city;
                this.setData({
                    list: editList,
                    'list.addr': editList.address,
                    'list.country': editList.district ? editList.district : [],
                    region: bool ? editList.province + '-' + editList.city + '-' + (editList.district ? editList.district : []) : '请选择省-市-区',
                    hasAddress: bool ? true : false,
                    isRec: false
                });
            }
        } //判断是寄件（isRec: false）还是收件（isRec: true）

        if (options.isRec === 'false') {
            this.setData({
                defaultSend: true,
                'list.isDefault': true,
                isRec: false
            });
        }

        if (options.isRec === 'true') {
            title = '编辑收件人';
            this.setData({
                'list.isDefault': true,
                isRec: true
            });
        } // 新增订单中修改已选收件人地址或手写收件人地址

        if (options.index) {
            const index = parseInt(options.index);
            this.setData({
                add: true,
                index: index < 0 ? 0 : index,
                defaultRec: true
            });
        }

        uni.setNavigationBarTitle({
            title: title
        });
    },
    onReady: function () {
        //获得region组件
        // this.region = this.$refs.regionRef; //获得intellAnalysis组件

        // this.intell = this.$refs.intellRef;
    },
    onUnload: function () {
        this.setData({
            isSave: false
        });
    },
    methods: {
        // 编辑与新增
        addOrUpdateAddress: async function () {
            const list = this.list; //判断是否收件人

            if (this.isRec) {
                //给收件人赋值
                let param = {
                    Id: list.id === undefined ? '' : list.id,
                    receiveName: list.name,
                    receiveMobilePhone: list.mobile,
                    receiveProvince: list.province,
                    receivesenderCity: list.city,
                    receivsenderCountry: list.country,
                    receivesenderAddr: list.addr
                }; // 新增订单

                if (this.add) {
                    const _region = this.region.split('-');

                    let param = {
                        Id: this.id,
                        receiveName: list.name,
                        receiveMobilePhone: list.mobile,
                        receiveProvince: list.province,
                        receivesenderCity: list.city,
                        receivsenderCountry: list.country,
                        receivesenderAddr: list.addr,
                        isDefault: list.isDefault ? '1' : '2'
                    };

                    if (list.isDefault === '1') {
                        const res = await addOrUpdateReceiverAddess(param);

                        if (res.status && res.result) {
                            param.Id = res.result.id;
                        }

                        let selectData = {
                            id: param.Id,
                            mobile: param.receiveMobilePhone,
                            name: param.receiveName,
                            province: param.receiveProvince,
                            city: param.receivesenderCity,
                            country: param.receivsenderCountry,
                            addr: param.receivesenderAddr,
                            buyerMessage: param.buyerMessage,
                            isDefault: param.isDefault
                        }; // 保存到全局变量

                        app.globalData.recInfo.splice(this.index, 1, selectData);
                    } else {
                        app.globalData.recInfo[this.index] = list;
                    }

                    return;
                }

                try {
                    const res = await addOrUpdateReceiverAddess(param);

                    if (!res.status) {
                        utils.showToast(res.message, this.circle);
                    }
                } catch (e) {
                    console.warn('收件地址保存失败：', e);
                }
            } else {
                //给发件人赋值
                let param = {
                    Id: list.id === undefined ? '' : list.id,
                    senderName: list.name,
                    senderMobilePhone: list.mobile,
                    senderProvince: list.province,
                    senderCity: list.city,
                    senderCountry: list.country,
                    senderAddr: list.addr,
                    isDefault: this.list.isDefault ? '1' : '2',
                    isEffective: '2' //临时处理
                };

                try {
                    const res = await addOrUpdateSenderAddess(param);

                    if (!res.status) {
                        utils.showToast(res.message, this.circle);
                    }
                } catch (e) {
                    console.warn('新增或更新寄件人信息失败：', e);
                }
            } // 分享下单地址编辑

            if (this.isShare) {
                uni.setStorageSync('shareAddr', list);
            }
        },

        // 输入内容
        onInput: function (e) {
            const value = e.detail.value;
            const index = parseInt(e.currentTarget.id);
            const temp = index === 0 ? 'name' : index === 1 ? 'mobile' : 'addr';
            var item = 'list.' + temp;
            this.list.temp = value;
        },

        // 备注 获取内容
        onRemarks: function (e) {
            this.setData({
                'list.buyerMessage': e.detail.value
            });
        },

        // 智能解析
        listEvent: function () {
            const arr = this.$refs.intellRef.$data.list;
            this.setData({
                list: {
                    name: arr.name,
                    mobile: arr.phone,
                    province: arr.address.province,
                    city: arr.address.city,
                    country: arr.address.county,
                    addr: arr.address.detail
                }
            });

            if (arr.address.province || arr.address.city || arr.address.county) {
                this.setData({
                    hasAddress: true,
                    region: arr.address.province + arr.address.city + arr.address.county
                });
            }
        },

        // 保存
        onSave: async function () {
            if (this.isSave) {
                return;
            }

            const array = this.list; // 判断不能为空

            if (!array.name) {
                utils.showModal('姓名不能为空');
                return;
            }

            if (!array.mobile) {
                utils.showModal('联系电话不能为空');
                return;
            }

            if (!array.province || !array.city || !array.country) {
                utils.showModal('省市区信息不完整');
                return;
            }

            if (!array.addr) {
                utils.showModal('详细地址不能为空');
                return;
            }

            if (!utils.isMobileOrTel(array.mobile)) {
                utils.showModal('联系电话格式有误');
                return;
            }

            if (array.addr.length < 5 || array.addr.length > 50) {
                utils.showModal('详细地址内容最好多余5个字且少于50个字');
                return;
            }

            this.setData({
                isSave: true
            });

            if (this.isDetail) {
                let param = {
                    id: array.id,
                    recMan: array.name,
                    recMobile: array.mobile,
                    recProvince: array.province,
                    recdCity: array.city,
                    recCounty: array.country.length === 0 ? ' ' : array.country,
                    recAddress: array.addr,
                    buyerMessage: array.buyerMessage,
                    isDefault: array.isDefault
                };

                try {
                    const res = await updateOrder({
                        orderVo: JSON.stringify(param)
                    });

                    if (res.status) {
                        var detailInfo = app.globalData.detailInfo;
                        detailInfo.recMan = array.name;
                        detailInfo.recMobile = array.mobile;
                        detailInfo.recProvince = array.province;
                        detailInfo.recCity = array.city;
                        detailInfo.recCounty = array.country;
                        detailInfo.recAddress = array.addr;
                        detailInfo.buyerMessage = array.buyerMessage;
                        detailInfo.isDefault = array.isDefault;
                        app.globalData.detailInfo = detailInfo;
                    }

                    setTimeout(function () {
                        uni.navigateBack({
                            delta: 1
                        });
                    }, 300);
                } catch (e) {
                    console.warn('更新信息失败：', e);
                }

                return;
            }

            this.addOrUpdateAddress();
            setTimeout(function () {
                uni.navigateBack({
                    delta: 1
                });
            }, 300);
        },

        // 选择省市区
        getRegionData: function () {
            this.$refs.regionRef.showRegion();
        },

        // 定位
        locationAddress: function () {
            const that = this;
            uni.getLocation({
                type: 'wgs84',
                success: async function (res) {
                    let param_g = {
                        latLng: res.latitude + ',' + res.longitude
                    };
                    const res_gi = await getGPSAddress(param_g);

                    if (res_gi.status) {
                        const _res = res_gi.result;
                        that.setData({
                            hasAddress: true,
                            region: _res.province + '-' + _res.city + '-' + _res.district,
                            'list.province': _res.province,
                            'list.city': _res.city,
                            'list.country': _res.district,
                            'list.addr': _res.street + _res.street_number
                        });
                    }
                }
            });
        },

        confirmDateEvent: function () {
            const region = this.$refs.regionRef.$data;
            const country = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : [];
            this.setData({
                hasAddress: true,
                region: region.provinceList[region.regionIndex[0]]['text'] + '-' + region.cityList[region.regionIndex[1]]['text'] + '-' + country,
                'list.province': region.provinceList[region.regionIndex[0]]['text'],
                'list.city': region.cityList[region.regionIndex[1]]['text'],
                'list.country': country
            });
            this.$refs.regionRef.hideRegion();
        },

        onDefault: function () {
            this.setData({
                'list.isDefault': !this.list.isDefault
            });
        }
    }
};
</script>
<style>
.content {
    padding-left: 30rpx;
    background-color: #ffffff;
}
.line {
    width: 100%;
    height: 80rpx;
    line-height: 80rpx;
    font-size: 28rpx;
    color: #666666;
    border-top: 1px solid #e6e6e6;
}
.line:nth-child(1) {
    border-top: none;
}
.text {
    display: inline-block;
    color: #333333;
    margin-right: 16rpx;
    vertical-align: middle;
}
.input {
    display: inline-block;
    width: calc(100% - 160rpx);
    height: 80rpx;
    vertical-align: middle;
}
.news-default {
    width: 100%;
    height: 78rpx;
    padding-left: 30rpx;
    background-color: #f2f4f7;
    margin: 0;
    font-size: 28rpx;
    box-sizing: border-box;
}
.default-text {
    display: inline-block;
    height: 100%;
    line-height: 78rpx;
    margin-left: 10rpx;
    vertical-align: middle;
}
.news-default-is {
    color: #3b95fa;
}
.addr-box {
    display: inline-block;
    width: calc(100% - 160rpx);
}
.addr1 {
    color: #cccccc;
}
.addr2 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.addr1,
.addr2 {
    display: inline-block;
    width: calc(100% - 100rpx);
    vertical-align: middle;
}
.btn {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    border-radius: 0;
}
.btn::after {
    border: none;
}

.addre {
    position: relative;
    display: inline-block;
    width: 98rpx;
    height: 88rpx;
    vertical-align: top;
    overflow: hidden;
}
.img {
    position: absolute;
    left: 50%;
    top: 50%;
    margin: -25rpx 0 0 -30rpx;
    width: 60rpx;
    height: 50rpx;
}

.remarks {
    position: relative;
    padding: 20rpx 30rpx;
    margin-top: 20rpx;
    width: 100%;
    font-size: 28rpx;
    box-sizing: border-box;
    background-color: #fff;
}
.remarks-title {
    color: #333;
    display: inline-block;
    vertical-align: middle;
}
.remarks-text {
    display: inline-block;
    width: calc(100% - 60rpx);
    font-size: 26rpx;
    margin-top: 4rpx;
    padding-left: 18rpx;
    box-sizing: border-box;
    vertical-align: middle;
}
</style>
