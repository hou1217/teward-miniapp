<template>
    <view v-if="flag" class="custom-picker">
        <view @tap="hideRegion" class="gray"></view>
        <view class="box" :animation="animation">
            <view class="title">
                <text class="close" @tap="hideRegion">取消</text>
                <text class="ok" @tap.stop.prevent="confirmDate">确定</text>
            </view>
			<view class="hot">
				<view class="hot-header">
					热门城市
				</view>
				<view class="hot-list">
					<view class="hot-list-column" v-for="(item, index) in hotList" :key="index" @tap="choiceHot(index)">
						<view class="hot-list-column-text" :class="ishot && hotIndex === index ? 'active' : ''">{{item.text}}</view>
					</view>
				</view>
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
			isIpad: false,
			ishot: false,
			hotList: [{
				text: '上海',
				label: '上海',
				provinceCode: 310000,
				cityCode: '',
				districtCode: '',
				streetCode: ''
			}, {
				text: '广州',
				label: '广东省广州市',
				provinceCode: 440000,
				cityCode: 440100,
				districtCode: '',
				streetCode: ''
			}, {
				text: '深圳',
				label: '广东省深圳市',
				provinceCode: 440000,
				cityCode: 440300,
				districtCode: '',
				streetCode: ''
			}, {
				text: '北京',
				label: '北京',
				provinceCode: 110000,
				cityCode: '',
				districtCode: '',
				streetCode: ''
			}, {
				text: '杭州',
				label: '浙江省杭州市',
				provinceCode: 330000,
				cityCode: 330100,
				districtCode: '',
				streetCode: ''
			}, {
				text: '苏州',
				label: '江苏省苏州市',
				provinceCode: 320000,
				cityCode: 320500,
				districtCode: '',
				streetCode: ''
			}, {
				text: '成都',
				label: '四川省成都市',
				provinceCode: 510000,
				cityCode: 510100,
				districtCode: '',
				streetCode: ''
			}, {
				text: '东莞',
				label: '广东省东莞市',
				provinceCode: 440000,
				cityCode: 441900,
				districtCode: '',
				streetCode: ''
			}],
			hotIndex: ''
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
		// const arr = regionList.reduce((total, p) => {
		// 	p.children = [{ fullName: '全部', code: '' }, ...p.children]
		// 	if (p.children) {
		// 		p.children.forEach(c => {
		// 			if (c.code !== p.code) {
		// 				c.children = [{ fullName: '全部', code: '' }, ...c.children]
		// 			}
		// 		})
		// 	}
		// 	total.push(p)
		// 	return total
		// }, [])
		
        if (regionList && regionList.length > 0) {
			regionList.forEach(item => {
				if (item.children.length > 1) {
					item.children = [{ text: '全部', value: '' }, ...item.children]
				}
				item.children.forEach(dis => {
					if (dis.children && dis.children.length > 0) {
						dis.children = [{ text: '全部', value: '' }, ...dis.children]
					}
				})
			})
			console.log('regionList:', regionList)
            this.setData({
                regionList: regionList,
                cityList: regionList[0].children,
                districtList: regionList[0].children[0].children,
                regionIndex: [0, 0, 0]
            });
        }

        uni.getSystemInfo({
            success: (res) => {
                const sys = res.system;
				if (res.model.indexOf('iPad') >= 0) {
					this.half_H = '700rpx'
				} else if (res.model.indexOf('Plus') >= 0 || (sys.indexOf('Android') >= 0 && parseInt(sys.split(' ')[1]) < 7)) {
                    this.setData({
                        H: res.windowHeight * 2 + 'rpx',
                        half_H: res.windowHeight * 2 - 1050 + 'rpx'
                    });
                } else {
                    this.setData({
                        H: res.windowHeight * 2 + 'rpx',
                        half_H: res.windowHeight * 2 - 950 + 'rpx'
                    });
                }
            }
        });
    },
    methods: {
		choiceHot(index) {
			this.ishot = true
			this.hotIndex = index
			 this.$emit('confirmDate');
		},
		updateRegion: function (e) {
			this.regionList = uni.getStorageSync('region');
		},
        changeRegion: function (e) {
            const regionList = this.regionList;
            const val = e.detail.value;

            if (this.regionIndex[0] !== val[0]) {
                this.setData({
                    cityList: regionList[val[0]].children,
                    districtList: regionList[val[0]].children[0].children || [],
                    regionIndex: [val[0], 0, 0]
                });
            } else if (this.regionIndex[1] !== val[1]) {
                this.setData({
                    districtList: regionList[val[0]].children[val[1]].children || [],
                    regionIndex: [val[0], val[1], 0]
                });
            } else {
                this.setData({
                    regionIndex: [val[0], val[1], val[2]]
                });
            }
        },
        confirmDate: function () {
			this.ishot = false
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
<style scoped lang="scss">
	.hot {
		padding: 16rpx 20rpx;
		.hot-header {	
			color: #666666;
			font-size: 28rpx;
			padding: 0 10rpx;
		}
		.hot-list {
			display: flex;
			align-items: center;
			flex-wrap: wrap;
			padding-top: 24rpx;
			.hot-list-column {
				width: 25%;
				.hot-list-column-text {
					background-color: #F7F7F7;
					padding: 8rpx 0;
					text-align: center;
					margin: 10rpx;
					border-radius: 32rpx;
					color: #333333;
					font-size: 28rpx;
					&.active {
						color: #0792F3;
						background-color: rgba(234, 244, 255, 1);
					}
				}
			}
		}
	}
.custom-picker {
    width: 100%;
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    z-index: 99;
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
