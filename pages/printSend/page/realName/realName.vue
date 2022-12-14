<template>
    <view class="container">
        <scroll-view :scroll-y="true" class="box" :style="'height: ' + H + ';'">
            <view :class="list.length > 1 ? '_item' : 'item'" v-for="(item, idx) in list" :key="item.idx">
                <view class="icon-box" v-if="list.length > 1" :id="idx" @tap.stop.prevent="onSelected">
                    <icon class="icon" type="circle" size="15" v-if="!selected[idx]"></icon>
                    <icon class="icon" type="success" size="15" color="#0f92f4" v-else></icon>
                </view>

                <view class="temp">
                    <text class="label">寄件电话</text>
                    <view class="cont">{{ mobile[idx] }}</view>
                </view>

                <view class="temp">
                    <text class="label">证件类型</text>
                    <picker class="_cont" mode="selector" :range="idType" range-key="idea" :value="index" :id="idx" @change="onIdTypeChange">
                        <text class="text">{{ idValue[idx] }}</text>
                    </picker>
                    <image class="image" src="/static/pages/images/arrow-b.png"></image>
                </view>

                <view class="temp">
                    <text class="label">证件号码</text>
                    <input class="cont" :value="item.numberOfId" placeholder="请输入证件号码" placeholder-class="placeholder28" :id="idx" @input="onCode" @blur="onBlurCode" />
                </view>

                <view class="temp">
                    <text class="label">姓 名</text>
                    <input class="cont" :value="item.name" placeholder="证件上的有效姓名" placeholder-class="placeholder28" :id="idx" @input="onName" @blur="onBlurCode" />
                </view>

                <view class="temp">
                    <text class="label">寄件地址</text>
                    <region-picker class="cont" :value="regionArray[idx]" @change="onAddressChange">
                        <text class="text">{{ regionArray[idx][0] }}-{{ regionArray[idx][1] }}-{{ regionArray[idx][2] }}</text>
                    </region-picker>
                </view>

                <view class="temp">
                    <text class="label">详细地址</text>
                    <input class="cont" :value="item.address" placeholder="乡镇、街道、门牌" placeholder-class="placeholder28" :id="idx" @input="onAddress" @blur="onBlurAddress" />
                </view>
            </view>
        </scroll-view>
        <view class="btn_box">
            <view class="all" v-if="list.length > 1" @tap.stop.prevent="onSelectAll">
                <icon class="icon" type="circle" size="15" v-if="!selectedAll"></icon>
                <icon class="icon" type="success" size="15" color="#0f92f4" v-else></icon>
                <view class="noAl">全选</view>
            </view>
            <view :class="list.length > 1 ? '_btn1' : 'btn1'" @tap.stop.prevent="onBack">返回</view>
            <view :class="list.length > 1 ? '_btn2' : 'btn2'" @tap.stop.prevent="onSubmit">提交</view>
        </view>
    </view>
</template>

<script>
import { userRealName } from '../../../../utils/service';
import regeneratorRuntime from '../../../../libs/regenerator';
import { showModal, showToast } from '../../../../utils/util';
export default {
    data() {
        return {
            circle: '/static/pages/images/info_circle.png',
            selected: [],
            selectedAll: false,
            H: 200,
            submitList: [],
            list: [],
            idValue: [],
            region: ['上海市', '上海', '青浦区'],
            regionArray: [],
            mobile: [],
            idType: [
                {
                    id: '01',
                    idea: '居民身份证'
                },
                {
                    id: '02',
                    idea: '临时居民身份证'
                },
                {
                    id: '03',
                    idea: '户口薄'
                },
                {
                    id: '04',
                    idea: '中国人民解放军军人身份证件 '
                },
                {
                    id: '05',
                    idea: '中国人民武装警察身份证件'
                },
                {
                    id: '06',
                    idea: '港澳居民来往内地通行证'
                },
                {
                    id: '07',
                    idea: '台湾居民来往大陆通行证'
                },
                {
                    id: '08',
                    idea: '外国公民护照'
                },
                {
                    id: '09',
                    idea: '中国公民护照'
                }
            ],
            idTypeArray: []
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        const that = this;

        if (options.realName) {
            let list = JSON.parse(options.realName);
            that.setData({
                list: list,
                submitList: list
            });
            list.forEach((item, index) => {
                const bool = item.province && item.city && item.county;
                that.mobile[index] = item.mobileNumber ? item.mobileNumber : item.phone;
                that.submitList[index].typeOfId = '01';
                that.list[index].typeOfId = '01';
                that.regionArray[index] = bool ? [item.province, item.city, item.county] : that.region;
                that.idTypeArray[index] = that.idType;
                that.idValue[index] = '居民身份证';
                that.selected[index] = '';
                that.list[index].numberOfId = '';
            });
        }

        uni.getSystemInfo({
            success: (res) => {
                that.setData({
                    H: res.screenHeight - 110 + 'px'
                });
            }
        });
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function (options) {},
    methods: {
        onCode: function (e) {
            const value = e.detail.value;
            const id = parseInt(e.currentTarget.id);
            this.submitList[id].numberOfId = value;
            this.list[id].numberOfId = value;
        },

        onBlurCode: function (e) {
            const value = e.detail.value;

            if (!value) {
                showToast('不能为空', this.circle);
                return;
            }
        },

        onName: function (e) {
            const value = e.detail.value;
            const id = parseInt(e.currentTarget.id);
            this.submitList[id].name = value;
            this.list[id].name = value;
        },

        onBlurName: function (e) {
            const value = e.detail.value;

            if (!value) {
                showToast('不能为空', this.circle);
                return;
            }
        },

        onAddress: function (e) {
            const value = e.detail.value;
            const id = parseInt(e.currentTarget.id);
            this.submitList[id].address = value;
            this.list[id].address = value;
        },

        onBlurAddress: function (e) {
            const value = e.detail.value;

            if (!value) {
                showToast('不能为空', this.circle);
                return;
            }

            if (value.split('').length < 5) {
                showModal('详细地址字数不能少于5个字符');
                return;
            }
        },

        onIdTypeChange: function (e) {
            const id = parseInt(e.currentTarget.id);
            const idType = this.idType[e.detail.value];
            this.submitList[id].typeOfId = idType.id;
            this.list[id].typeOfId = idType.id;
            this.idValue[id] = idType.idea;
        },

        onAddressChange: function (e) {
            const index = parseInt(e.currentTarget.id);
            const value = e.detail.value;
            this.submitList[index].county = value[2];
            this.submitList[index].city = value[1];
            this.submitList[index].province = value[0];
            this.list[index].county = value[2];
            this.list[index].city = value[1];
            this.list[index].province = value[0];
            this.regionArray[index] = value;
            this.addrEmpty[index] = false;
        },

        onSelected: function (e) {
            const that = this;
            const index = parseInt(e.currentTarget.id);
            const bool = that.selected[index];
            let submitList = that.submitList;
            that.submitList[index] = !bool ? that.list[index] : '';
            that.selected[index] = !bool;
            let flag = true;
            that.selected.forEach((item, index) => {
                if (!item) {
                    flag = false;
                    that.setData({
                        selectedAll: false
                    });
                }
            });
            that.setData({
                selectedAll: flag
            });
        },

        onSelectAll: function () {
            const that = this;
            const current = that.selectedAll;
            that.setData({
                selectedAll: !current,
                submitList: !current ? this.list : []
            });
            that.selected.forEach((item, index) => {
                this.selected[index] = !current;
            });
        },

        onBack: function () {
            uni.navigateBack({
                delta: 1
            });
        },

        onSubmit: async function () {
            const data = this;
            const submitList = data.submitList;
            const selected = data.selected;

            if (selected.length > 1) {
                let flag = 0;
                selected.forEach((item, index) => {
                    if (item) {
                        flag = ++flag;
                    } else {
                        flag = flag;
                    }
                });

                if (flag === 0) {
                    showModal('请选择要提交的项');
                    return;
                }
            }

            let array = [];
            let flag = false;
            submitList.forEach((item, index) => {
                if (selected[index] || selected.length === 1) {
                    if (!item.name || !item.address || !item.numberOfId) {
                        showModal('还有信息未填写，请检查');
                        flag = true;
                        return;
                    }

                    if (item.address && item.address.split('').length < 5) {
                        showModal('详细地址字数不能少于5个字符');
                        flag = true;
                        return;
                    }

                    this.submitList[index].province = item.province;
                    array.push(item);
                }
            });

            if (flag) {
                return;
            }

            const param = {
                json: JSON.stringify(array)
            };
            const res = await userRealName(param);

            try {
                const result = res.result;

                if (!res.status && result !== null) {
                    let cont = '';
                    result.forEach((item, index) => {
                        const _cont = item.name + '：' + item.errorMsg;

                        if (result.length - 1 === index) {
                            cont += _cont + '。';
                        } else {
                            cont += _cont + '；';
                        }
                    });

                    wx: uni.showModal({
                        title: '存在实名失败信息',
                        content: cont,
                        showCancel: false,
                        cancelText: '确定',
                        cancelColor: '#333333',
                        confirmColor: '#0699EE'
                    });
                }

                if (res.status) {
                    showToast('提交成功');
                    setTimeout((_res) => {
                        wx: uni.navigateBack({
                            delta: 1
                        });
                    });
                }
            } catch (e) {
                console.log('提交失败：', e);
            }
        }
    }
};
</script>
<style>
.container {
    padding-bottom: 110rpx;
}
.box {
    width: 100%;
    box-sizing: border-box;
}
.item,
._item {
    position: relative;
    border: 1px solid #e6e6e6;
    padding: 10rpx 0 10rpx 30rpx;
    background-color: #fff;
    border-radius: 16rpx;
    margin: 30rpx;
    box-sizing: border-box;
}
._item {
    padding-left: 60rpx;
}
.icon-box {
    position: absolute;
    height: 80rpx;
    width: 80rpx;
    top: 50%;
    margin-top: -15rpx;
    left: 10rpx;
}
.temp {
    position: relative;
    border-bottom: 1px solid #e6e6e6;
}
.temp:last-child {
    border-bottom: none;
}
.label {
    display: inline-block;
    height: 90rpx;
    line-height: 90rpx;
    font-size: 28rpx;
    margin-right: 20rpx;
    vertical-align: top;
    text-align: justify;
}
.cont,
._cont {
    height: 90rpx;
    line-height: 90rpx;
    display: inline-block;
    vertical-align: top;
    font-size: 28rpx;
}
.cont {
    width: calc(100% - 140rpx);
}
._cont {
    width: calc(100% - 212rpx);
}
.text {
    display: inline-block;
    height: 90rpx;
    line-height: 90rpx;
    font-size: 28rpx;
    vertical-align: top;
}
.image {
    position: absolute;
    width: 30rpx;
    height: 16rpx;
    right: 30rpx;
    top: 50%;
    margin-top: -8rpx;
}

.btn_box {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #fff;
}
.all {
    display: inline-block;
    width: 20%;
    height: 90rpx;
    text-align: center;
    vertical-align: top;
    font-size: 26rpx;
    color: #666;
}
.icon {
    margin: 10rpx 0 6rpx 0;
}
.btn1,
.btn2,
._btn1,
._btn2 {
    display: inline-block;
    line-height: 90rpx;
    text-align: center;
    vertical-align: top;
    font-size: 32rpx;
    color: #fff;
}
.btn1,
._btn1 {
    background-color: #ff9515;
}
.btn2,
._btn2 {
    background-color: #1c8cfc;
}
.btn1,
.btn2 {
    width: 50%;
}
._btn1,
._btn2 {
    width: 40%;
}
</style>
