<template>
	<view class="stop-address">
		<view class="info">
			<text class="lable">快递公司</text>
			<view class="info-right">
				<picker @change="bindPickerChange" class="companyPicker" range-key="expressName" :value="companyIndex" :range="companyList">
					<view class="right-content">
						<view class="picker" :class="form.expressName ? '' : 'placeholder32'">{{ form.expressName ? form.expressName : '请选择快递公司' }}</view>
						<image class="right-icon" src="/pagesPackage/static/image/icn_dropdown.png"></image>
					</view>
				</picker>
			</view>
		</view>
		<view class="address-detail">
			<textarea
				class="address-input"
				placeholder="请输入或粘贴地址信息，必须包含省市区和详细地址，多个地址用；或换行隔开（单次最多查询20条）"
				v-model="form.address"
				maxlength="-1"
				placeholder-class="placeholder32"
				type="text"
				style="height: 320rpx !important;"
			/>
			<view class="func-list">
				<view class="func-column" @tap="getRegionData">
					<image class="func-image" src="/pagesPackage/static/image/stopAddress/address.png"></image>
					<view class="func-text">选地址</view>
				</view>
				<view class="func-column" @tap="photoUpload">
					<image class="func-image" src="/pagesPackage/static/image/stopAddress/tupian.png"></image>
					<view class="func-text">图片识别</view>
				</view>
				<view class="func-column" @touchstart="touchVoiceStart" @touchend="touchVoiceEnd">
					<image class="func-image" src="/pagesPackage/static/image/stopAddress/yuyin.png"></image>
					<view class="func-text">语音识别</view>
				</view>
			</view>
		</view>
		<view class="search-btn-area">
			<button type="primary" class="search-btn">查询</button>
		</view>
		<view class="search-result">
			<view class="search-result-title">
				查询结果
			</view>
			<view class="search-result-list">
				<view class="search-result-list-column">
					<view class="search-result-list-column-header">
						<view class="search-result-status">不可达</view>
						<view class="search-result-pro">上海上海市青浦区</view>
						<image class="copy-image" src="/pagesPackage/static/image/stopAddress/copy.png"></image>
					</view>
					<view class="search-result-address">牛华镇中通快递666号</view>
					<view class="search-result-reason">原因：<text>疫情管控</text></view>
				</view>
				<view class="search-result-list-column">
					<view class="search-result-list-column-header">
						<view class="search-result-status">不可达</view>
						<view class="search-result-pro">上海上海市青浦区</view>
						<image class="copy-image" src="/pagesPackage/static/image/stopAddress/copy.png"></image>
					</view>
					<view class="search-result-address">牛华镇中通快递666号</view>
					<view class="search-result-reason">原因：<text>疫情管控</text></view>
				</view>
			</view>
		</view>
		<view class="all-stop-address-info">
			<view class="all-info-left">
				<image class="location-image" src="/pagesPackage/static/image/stopAddress/location.png"></image>
				<view class="all-info-left-text">中通停发地址信息</view>
			</view>
			<view class="all-info-right" @tap="goZtoStop">立即查看</view>
		</view>
		<!-- 省-市-区选择弹框 -->
		<region ref="regionRef" :region-txt="regionText" @confirmDate="confirmRegion" @cancel="cancelRegion"></region>
	</view>
</template>

<script>
import vanPopup from '../../components/popup/index';
import region from '../../components/region/region';
import { list } from '../../service/data.js';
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
			companyList: list,
			placeholderText: '请输入合作网点提供的面单账号',
			form: {
				expressNo: '',
				expressName: '',
				address: ''
			},
			regionText: '',
			companyIndex: null
		};
	},
	/**
	 * 生命周期函数--监听页面加载
	 */ 
	onLoad: function(options) {
		this.initRecord()
	},
	methods: {
		goZtoStop(){
			uni.navigateTo({
				url: `/pagesPackage/stopAddress/ztoStopAddress`
			})
		},
		/**
		 * 语音解析
		 */
		touchVoiceStart: function() {
			manager.start({
				duration: 60000,
				lang: 'zh_CN'
			});
		},
		touchVoiceEnd: function() {
			uni.showToast();
			manager.stop();
		},
		/**
		 * 初始化语音识别回调
		 * 绑定语音播放开始事件
		 */

		initRecord: function() {
			manager.onStart = function(res) {
				console.log('onStart', res);
			};
			//有新的识别内容返回，则会调用此事件
			manager.onRecognize = res => {
				console.log('onRecognize', res);
			};

			// 识别结束事件
			manager.onStop = res => {
				console.log('onStop', res);
				this.form.address = res.result;
			};

			// 识别错误事件
			manager.onError = res => {
				this.voiceState = 'onError' + res.msg;
			};
		},
		/**
		 * 图片解析
		 */
		photoUpload: function() {
			uni.chooseImage({
				count: 1,
				// 默认9
				sizeType: ['compressed'],
				// 可以指定是原图还是压缩图，默认二者都有
				sourceType: ['album', 'camera'],

				// 可以指定来源是相册还是相机，默认二者都有
				success(res) {
					const src = res.tempFilePaths[0];
					uni.navigateTo({
						url: '/pages/components/photoUpdate/photoUpdate?src=' + src
					});
				}
			});
		},
		// 选择快递公司
		bindPickerChange: function(e) {
			console.log('picker发送选择改变，携带值为', e.detail.value);
			this.setData({
				companyIndex: e.detail.value,
				'form.expressNo': this.companyList[e.detail.value].expressNo,
				'form.expressName': this.companyList[e.detail.value].expressName
			});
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
					["form.address"]: `${province}${city}${district}`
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
.stop-address {
	.search-result {
		.search-result-title {
			padding: 0 32rpx 24rpx 32rpx;
			font-size: 32rpx;
			color: #333333;
		}
		.search-result-list {
			padding: 0 20rpx;
			.search-result-list-column {
				padding: 32rpx;
				background-color: #ffffff;
				margin-bottom: 20rpx;
				border-radius: 8rpx;
				.search-result-address {
					padding-top: 32rpx;
					color: #666666;
					font-size: 32rpx;
				}
				.search-result-reason {
					padding-top: 24rpx;
					color: #666666;
					font-size: 32rpx;
					text {
						color: #333333;
						font-size: 32rpx;
					}
				}
				.search-result-list-column-header {
					display: flex;
					align-items: center;
					.search-result-status {
						padding: 10rpx 0;
						width: 152rpx;
						text-align: center;
						background-color: rgba(250, 81, 81, .1);
						border-radius: 8rpx;
						color: #FA5151;
					}
					.search-result-pro {
						padding: 0 16rpx 0 24rpx;
						font-size: 32rpx;
						font-weight: 600;
						color: #333333;
					}
					.copy-image {
						width: 32rpx;
						height: 32rpx;
					}
				}
			}
		}
	}
	.all-stop-address-info {
		position: fixed;
		left: 20rpx;
		bottom: 60rpx;
		width: 642rpx;
		padding: 30rpx 34rpx;
		background-color: rgba(255, 235, 235, .8);
		border-radius: 100rpx;
		box-shadow: 0px 4rpx 20rpx 0px rgba(0, 0, 0, 0.14);
		display: flex;
		align-items: center;
		justify-content: space-between;
		.all-info-right {
			color: #0792F3;
			font-size: 28rpx;
		}
		.all-info-left {
			display: flex;
			align-items: center;
			.location-image {
				width: 60rpx;
				height: 60rpx;
			}
			.all-info-left-text {
				font-size: 32rpx;
				color: #333333;
				padding-left: 8rpx;
			}
		}
	}
	.search-btn-area {
		padding: 40rpx 20rpx;
		.search-btn {
			background-color: #0792F3;
			border-radius: 8rpx;
			font-size: 34rpx;
			color: #ffffff;
		}
	}
	.address-detail {
		padding: 0 20rpx;
		position: relative;
		.address-input {
			width: 646rpx;
			border-radius: 8rpx;
			background-color: #fff;
			padding: 24rpx 32rpx 80rpx 32rpx;
		}
		.func-list {
			position: absolute;
			left: 20rpx;
			width: 710rpx;
			bottom: 0;
			display: flex;
			align-items: center;
			padding-bottom: 34rpx;
			.func-column {
				flex: 1;
				display: flex;
				align-items: center;
				justify-content: center;
				border-right: 1rpx solid #dcdcdc;
				&:last-child {
					border: none;
				}
				.func-image {
					width: 40rpx;
					height: 40rpx;
				}
				.func-text {
					padding-left: 16rpx;
					font-size: 28rpx;
					color: #333333;
				}
			}
		}
	}
	.info {
		margin: 20rpx;
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 32rpx 40rpx;
		border-radius: 8rpx;
		background-color: #fff;
		.lable {
			font-size: 32rpx;
			color: #333333;
		}
		.info-right {
			display: flex;
			align-items: center;
			.right-content {
				display: flex;
				align-items: center;
			}

			.picker {
				font-size: 32rpx;
				font-weight: bold;
				color: #333333;
			}
			.right-icon {
				width: 36rpx;
				height: 36rpx;
			}
		}
	}
}
/deep/.placeholder32 {
	font-size: 28rpx !important;
	font-weight: normal !important;
	color: #999999 !important;
}
</style>
