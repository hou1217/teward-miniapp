<template>
    <view v-if="flag" class="custom-picker">
        <view @tap="hideRegion" class="gray"></view>
        <view class="box" :animation="animation">
            <view class="title">
                <text class="close" @tap="hideRegion">取消</text>
                <text class="ok" @tap.stop.prevent="confirmDate">确定</text>
            </view>
            <picker-view indicator-style="height: 40px;" :value="regionIndex" @change="changeRegion">
                <picker-view-column>
                    <view class="omit" style="line-height: 40px" v-for="(item, index) in provinceList" :key="index">{{ item.text }}</view>
                </picker-view-column>

                <picker-view-column>
                    <view class="omit" style="line-height: 40px" v-for="(item, index) in cityList" :key="index">{{ item.text }}</view>
                </picker-view-column>

                <picker-view-column>
                    <view class="omit" style="line-height: 40px" v-for="(item, index) in districtList" :key="index">{{ item.text }}</view>
                </picker-view-column>
            </picker-view>
        </view>
    </view>
</template>

<script>
import { getRegionData } from '../../utils/service.js';
export default {
    data() {
        return {
            z: false,
            regionIndex: [],
            provinceList: [],
            cityList: [],
            districtList: [],
            H: '',
            half_H: '',
            regionList: [],
            flag: false,
            animation: '',
			isIpad: false
        };
    },
    props: {
        regionTxt: {
            type: String,
            default: ''
        }
    },
    // 生命周期函数，可以为函数，或一个在methods段中定义的方法名
    beforeMount: function () {
        const regionList = uni.getStorageSync('region');

        if (regionList && regionList.length > 0) {
            this.setData({
                regionList: uni.getStorageSync('region'),
                cityList: regionList[0].children,
                districtList: regionList[0].children[0].children,
                regionIndex: [0, 0, 0]
            });
        }

        uni.getSystemInfo({
            success: (res) => {
                const sys = res.system;
				if (res.model.indexOf('iPad') >= 0) {
					this.half_H = '400rpx'
				} else if (res.model.indexOf('Plus') >= 0 || (sys.indexOf('Android') >= 0 && parseInt(sys.split(' ')[1]) < 7)) {
                    this.setData({
                        H: res.windowHeight * 2 + 'rpx',
                        half_H: res.windowHeight * 2 - 652 + 'rpx'
                    });
                } else {
                    this.setData({
                        H: res.windowHeight * 2 + 'rpx',
                        half_H: res.windowHeight * 2 - 572 + 'rpx'
                    });
                }
            }
        });
    },
    methods: {
		updateRegion: function (e) {
			this.regionList = uni.getStorageSync('region');
		},
        changeRegion: function (e) {
            const regionList = this.regionList;
            const val = e.detail.value;

            if (this.regionIndex[0] !== val[0]) {
                this.setData({
                    cityList: regionList[val[0]].children,
                    districtList: regionList[val[0]].children[0].children,
                    regionIndex: [val[0], 0, 0]
                });
            } else if (this.regionIndex[1] !== val[1]) {
                this.setData({
                    districtList: regionList[val[0]].children[val[1]].children,
                    regionIndex: [val[0], val[1], 0]
                });
            } else {
                this.setData({
                    regionIndex: [val[0], val[1], val[2]]
                });
            }
        },
        confirmDate: function () {
            this.$emit('confirmDate');
        },
        showRegion: function () {
            const regionList = this.regionList;

            if (this.regionTxt === '' || this.regionTxt === '请选择省-市-区') {
                this.setData({
                    flag: true,
                    provinceList: regionList,
                    cityList: regionList[0]['children'],
                    districtList: regionList[0]['children'][0]['children'],
                    regionIndex: [0, 0, 0]
                });
            } else {
                this.initRegion(this.regionTxt);
                this.setData({
                    flag: true,
                    provinceList: regionList
                });
            }

            this.setData({
                animation: this.onAnimationTime(this.half_H)
            });
        },
        hideRegion: function () {
            this.setData({
                animation: this.onAnimationTime(this.H)
            });
            setTimeout(() => {
                this.setData({
                    flag: false
                });
            }, 100);
            this.$emit('cancel');
        },
        initRegion: function (rs) {
            const regionList = this.regionList;
            const curArr = rs.split('-');
            let provinceIndex = 0;
            let cityIndex = 0;
            let districtIndex = 0;

            for (let i = 0, l = regionList.length; i < l; i++) {
                if (~curArr[0].indexOf(regionList[i]['text'])) {
                    provinceIndex = i;
                    this.setData({
                        cityList: regionList[i].children
                    });
                    break;
                }
            }

            for (let i = 0, l = regionList[provinceIndex]['children'].length; i < l; i++) {
                if (~curArr[1].indexOf(regionList[provinceIndex]['children'][i]['text'])) {
                    cityIndex = i;
                    this.setData({
                        districtList: regionList[provinceIndex]['children'][i]['children']
                    });
                    break;
                }
            }

            for (let i = 0, l = regionList[provinceIndex]['children'][cityIndex]['children'].length; i < l; i++) {
                if (~curArr[2].indexOf(regionList[provinceIndex]['children'][cityIndex]['children'][i]['text'])) {
                    districtIndex = i;
                    break;
                }
            }

            this.setData({
                regionIndex: [provinceIndex, cityIndex, districtIndex]
            });
        },
        // 动画
        onAnimationTime: function (top) {
            let animation = uni.createAnimation({
                duration: 100,
                timingFunction: 'ease-in-out'
            });
			animation.top(top).step();
            
            return animation.export();
        }
    }
};
</script>
<style>
.custom-picker {
    width: 100%;
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    z-index: 1000;
}

.custom-picker .gray {
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
}

.custom-picker .box {
    width: 100%;
    position: absolute;
    left: 0;
    top: 100%;
    right: 0;
    bottom: 0;
    background: #fff;
}

.custom-picker .box .title {
    padding: 0 30rpx;
    line-height: 100rpx;
    font-size: 36rpx;
    box-sizing: border-box;
    border-bottom: 1px solid #e6e6e6;
}

.close {
    color: #696969;
}

.ok {
    float: right;
    color: #0aba07;
}

.custom-picker .box picker-view {
    width: 100%;
    height: 450rpx;
    margin-bottom: 20rpx;
}

.custom-picker .box picker-view view {
    text-align: center;
}

.custom-picker .box .btn {
    line-height: 90rpx;
    text-align: center;
    color: #fff;
    background: #0659EE;
}
</style>
