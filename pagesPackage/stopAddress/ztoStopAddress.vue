<template>
	<view class="zto-stop-address">
		<view class="tips">以下地区将暂时无法为您提供快递服务，最终以当地网点信息为准</view>
		<view class="search">
			<view class="search-address" @tap="getRegionData">
				<view class="search-address-text">{{address ? address : '按省市区筛选'}}</view>
				<image src="/pagesPackage/static/image/stopAddress/dropdown.png" class="dropdown-image"></image>
			</view>
			<view class="download" @tap="download">
				<image src="/pagesPackage/static/image/stopAddress/download.png" class="download-image"></image>
				<view class="dowload-text">导出</view>
			</view>
		</view>
		<view class="updateTime">更新时间：2022-06-02 16:08:08</view>
		<view class="search-result">
			<view class="search-result-column">
				云南省-德宏傣族景颇族自治州-瑞丽市
			</view>
			<view class="search-result-column">
				云南省-德宏傣族景颇族自治州-瑞丽市
			</view>
		</view>
		<!-- 省-市-区选择弹框 -->
		<region ref="regionRef" :region-txt="regionText" @confirmDate="confirmRegion" @cancel="cancelRegion"></region>
	</view>
</template>

<script>
import vanPopup from '../../components/popup/index';
import region from '../../components/region/region';
const app = getApp();
const plugin = requirePlugin('WechatSI');
const manager = plugin.getRecordRecognitionManager();
export default {
	components: {
		vanPopup,
		region
	},
	data() {
		return {
			placeholderText: '请输入合作网点提供的面单账号',
			address: '',
			regionText: '',
			companyIndex: null
		};
	},
	/**
	 * 生命周期函数--监听页面加载
	 */ 
	onLoad: function(options) {
	},
	methods: {
		download() {
			uni.downloadFile({
				url: '',
				success: (res) => {
					const url = res.tempFilePath
					uni.saveFile({
						tempFilePath: url,
						success:function(saveRes){
							const saveFilePath = saveRes.savedFilePath
							console.log(saveFilePath)
						}
					})
				}
			})
		},
		/**
		 * 选择省市区
		 */
		getRegionData: function () {
		    this.$refs.regionRef.showRegion();
		},
		/**
		 * 确定省市区选择
		 */
		confirmRegion: function() {
			const region = this.$refs.regionRef.$data;
			const province = region.provinceList[region.regionIndex[0]]['text'];
			const city = region.cityList[region.regionIndex[1]]['text'];
			const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';
			this.setData(
				{
					address: `${province}${city}${district}`
				},
				() => {
					this.$refs.regionRef.hideRegion();
				}
			);
		},

		/**
		 * 取消省市区选择
		 */
		cancelRegion: function() {
			// setTimeout(() => {
			// 	this.setData({
			// 		regionVisible: false
			// 	});
			// }, 100);
		}
	}
};
</script>

<style scoped lang="scss">
.zto-stop-address {
	.search-result {
		background-color: #ffffff;
		.search-result-column {
			&:last-child {
				border-bottom: none;
			}
			padding: 32rpx;
			font-size: 32rpx;
			color: #333333;
			border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
		}
	}
	.updateTime {
		color: #666666;
		font-size: 24rpx;
		padding: 0 24rpx 20rpx 24rpx;
	}
	.tips {
		background-color: #FFF3DD;
		padding: 16rpx 32rpx;
		font-size: 24rpx;
		color: #FFA900;
	}
	.search {
		padding: 24rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		.download {
			display: flex;
			align-items: center;
			.download-image {
				width: 40rpx;
				height: 40rpx;
			}
			.dowload-text {
				color: #666666;
				font-size: 28rpx;
			}
		}
		.search-address {
			display: flex;
			align-items: center;
			padding: 12rpx 20rpx;
			border-radius: 8rpx;
			border: 1rpx solid #DBDCDD;
			.search-address-text {
				color: #333333;
				font-size: 28rpx;
			}
			.dropdown-image {
				width: 48rpx;
				height: 24rpx;
			}
		}
	}
}
</style>
