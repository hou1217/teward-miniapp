<template>
	<view class="zto-stop-address">
		<view class="tips">以下区域因疫情等因素无法为您提供快递服务，若查询其他区域可使用地址可达性查询，最终请以网点咨询信息为准</view>
		<view class="search">
			<view class="search-area">
				<view class="search-address" @tap="getRegionData">
					<view class="search-address-text">{{ address ? address : '按省市区筛选' }}</view>
					<image src="/pagesPackage/static/image/stopAddress/dropdown.png" class="dropdown-image"></image>
				</view>
				<view class="reset-text" v-if="address" @tap="resetAddress">重置</view>
			</view>
			
<!-- 			<view class="download" @tap="download" v-if="address && resultList && resultList.length > 0">
				<image src="/pagesPackage/static/image/stopAddress/download.png" class="download-image"></image>
				<view class="dowload-text">导出</view>
			</view> -->
		</view>
<!-- 		<view class="updateTime">更新时间：{{ time }}</view> -->
			
		<view class="search-result" v-if="changeList.length > 0">
		<scroll-view style="padding-bottom: 120rpx;" scroll-y="true">
			<view class="search-result-column">
				<uni-collapse ref="collapse" v-model="collapseValue">
					<uni-collapse-item v-for="(item, index) in changeList" :key="index" :border="false" titleBorder="auto" :show-animation="true">
						<template v-slot:title>
							<view class="collapse-title">{{item.label}}<text class="collapse-num">({{item.value.length}})</text></view>
						</template>
						<view class="content">
							<view class="text" v-for="(item2, index2) in item.value" :key="index2">{{ item2.province + ' - ' + item2.city + ' - ' + item2.county }}{{ item2.street ? item2.street : '' }}</view>
						</view>
					</uni-collapse-item>
				</uni-collapse>
				
			</view>
		</scroll-view>
<!-- 			<view class="search-result-column" v-for="(item, index) in changeList" :key="index">
				<uni-collapse >
					<uni-collapse-item :title="item.label" :show-animation="true">
						<view class="content" v-for="(item2, index2) in item.value" :key="index2">
							<text class="text">{{ item2.province + ' - ' + item2.city + ' - ' + item2.county }}{{ item2.street }}</text>
						</view>
					</uni-collapse-item>
				</uni-collapse>
			</view> -->
			
			<!-- <view class="search-result-column" v-for="(item, index) in resultList" :key="index">{{ item.province }}{{ item.city }}{{ item.county }}{{ item.street }}</view> -->
		</view>
		<empty :is-empty="isEmpty" textTop="亲，未查询到停发地址"></empty>
		<view class="fixed-foot">
			<view class="bottom-button">
				<button class="copy-btn" :disabled="canCopy" @tap="copyAddress">一键复制</button>
				<button type="primary" :disabled="canCopy" @tap="downloadNew">生成图片</button>
			</view>
		</view>
		
		<!-- 省-市-区选择弹框 -->
		<region ref="regionRef" :region-txt="regionText" @confirmDate="confirmRegion" @cancel="cancelRegion"></region>
		<xWxmlToCanvas ref="xWxmlToCanvas" :hide="true" :width="375" :height="1000" :xStyle="style" :xWxml="wxml"></xWxmlToCanvas>
<!-- 		<image  class="topImg" :src="imgSrc" mode="widthFix"></image> -->
		
		<canvas canvas-id="myCanvas" style="position: fixed;" :style="{left:leftCanvas,width:canvasWidth,height:canvasHeight}"></canvas>
	</view>
</template>

<script>
import vanPopup from '../../components/popup/index';
import region from '../../components/region/region';
import xWxmlToCanvas from '@/components/x-wxml-to-canvas/x-wxml-to-canvas';
import empty from '../../pages/components/empty/empty';
import { cannotArriveListMini, cannotArriveLimitMini, exportMiniStopArea } from '../../utils/service';
const app = getApp();
const plugin = requirePlugin('WechatSI');
const manager = plugin.getRecordRecognitionManager();
const utils = require('../../utils/util');
const style = resultList => {
	return {
		exportBox: {
			width: 375,
			height: (resultList.length) * 40 + 30 + 187 + 75,
			position: 'relative'
		},
		exportWrap: {
			position: 'relative',
			width: 375,
			height: (resultList.length) * 40 + 30
		},
		table: {
			width: 375,
			height: (resultList.length) * 40 + 30,
			backgroundColor: '#FFFFFF'
		},
		tableTr: {
			display: 'flex',
			alignItems: 'center',
			flexDirection: 'row',
			width: 375,
			height: 40
		},
		topImg: {
			width: 375,
			height: 187,
			display: 'block',
		},
		topTime: {
			position: 'absolute',
			width: 375,
			height: 18,
			top: 75,
			left: 0,
			right: 0,
			color: '#fff',
			fontSize: 10,
			textAlign: 'center',
		},
		bottomImg: {
			width: 375,
			height: 75,
			display: 'block',
		},
		tableTh: {
			width: 375,
			height: 30,
			backgroundColor: '#eceff4',
			display: 'flex',
			flexDirection: 'row',
			alignItems: 'center',
		},
		th: {
			height: 15,
		},
		province: {
			fontSize: 10,
			color: '#333333',
			width: 85,
			height: 30,
			textAlign: 'center'
		},
		city: {
			fontSize: 10,
			color: '#333333',
			width: 50,
			height: 30,
			textAlign: 'center'
		},
		county: {
			fontSize: 10,
			color: '#333333',
			width: 50,
			height: 30,
			textAlign: 'center'
		},
		street: {
			fontSize: 10,
			color: '#333333',
			width: 95,
			height: 30,
			textAlign: 'center'
		},
		reason: {
			fontSize: 10,
			color: '#333333',
			textAlign: 'center',
			width: 95,
			height: 30
		}
	};
};
const wxml = (resultList, time) => {
	let html = `<view class="exportBox">
						<image class="topImg" mode="widthFix" src="/pagesPackage/static/image/stopAddress/top.png" />
						<text class="topTime">（数据来自快递管家：${time}）</text>
						<view class="table"><view class="tableTh">
						<text class="province th">省/自治区/直辖市</text>
						<text class="city th">地级市</text>
						<text class="county th">区/县</text>
						<text class="street th">街道</text>
						<text class="reason th">原因</text>
					</view>`;
	resultList.forEach(item => {
		html += `<view class="tableTr">
										<text class="province">${item.province}</text>
										<text class="city">${item.city}</text>
										<text class="county">${item.county}</text>
										<text class="street">${item.street}</text>
										<text class="reason">${item.reason}</text>
									</view>`;
	});
	html += `</view><image class="bottomImg" mode="widthFix" src="/pagesPackage/static/image/stopAddress/bottom.png" /></view>`;
	return html;
};
export default {
	components: {
		vanPopup,
		region,
		xWxmlToCanvas,
		empty
	},
	data() {
		return {
			canCopy: true,
			collapseValue: ['0', '1'],
			isEmpty: true,
			leftCanvas: '-750rpx',
			canvasWidth: '750rpx',
			canvasHeight: '600rpx',
			time: '2022-06-02 16:08:08',
			imgSrc: '',
			wxml: '',
			style: '',
			placeholderText: '请输入合作网点提供的面单账号',
			address: '',
			regionText: '',
			companyIndex: null,
			allList: [],
			resultList: [],
			changeList: [],
			addressForm: {
				provinceCode: '',
				cityCode: '',
				districtCode: '',
				streetCode: ''
			}
		};
	},
	mounted() {
		this.getList()
	},
	/**
	 * 生命周期函数--监听页面加载
	 */

	onLoad: function(options) {
		this.getList()
		// this.$refs.xWxmlToCanvas.initCanvasBaseInfo();
		// this.resultList = [...this.allList];
	},
	methods: {
		downloadNew() {
			utils.reportEvent('stop_address_download', {})
			uni.showLoading({
			    title: '生成中...',
			    mask: true
			});
			exportMiniStopArea({
				provinceCode: this.addressForm.provinceCode,
				cityCode: this.addressForm.cityCode,
				districtCode: this.addressForm.districtCode,
				streetCode: this.addressForm.streetCode
			}).then(res => {
				uni.hideLoading()
				if (res.status) {
					//获取图片
					uni.downloadFile({
						url: res.result,
						success: downloadRes => {
							const url = downloadRes.tempFilePath;
							uni.saveFile({
								tempFilePath: url,
								success: function(saveRes) {
									uni.showToast({
										title: '导出成功,请去相册查看',
										icon: 'none',
										duration: 2000
									});
								}
							});
						}
					});
				} else {
					uni.showToast({
					    title: res.message,
						icon: 'none',
					    mask: true,
					    duration: 2000
					});
				}
			})
		},
		copyAddress() {
			utils.reportEvent('stop_address_copy', {})
			let value = '';
			this.resultList.forEach(item => {
				value += `${item.province} - ${item.city} - ${item.county}${item.street}\n`
			})
			utils.copyValue(value);
		},
		changeListMethod() {
			console.log(this.resultList)
			let prolist = {}
			// if (!this.resultList || this.resultList.length === 0) {
			// 	this.changeList = []
			// 	this.collapseValue = []
			// 	return false
			// }
			this.resultList.forEach(item => {
				if (item.province) {
					if (prolist[item.province]) {
						prolist[item.province].push(item)
					} else {
						prolist[item.province] = []
						prolist[item.province].push(item)
					}
				}
				
			})
			console.log('prolist', prolist)
			let list = []
			for(let item in prolist) {
				let obj = {
					label: item,
					value: prolist[item]
				}
				list.push(obj)
			}
			console.log('list', list)
			this.changeList = list
			this.canCopy = this.changeList && this.changeList.length > 0 ? false : true
			this.collapseValue = this.changeList.map((item, index) => {
				return index.toString()
			})
			this.$nextTick(() => {
				if (this.changeList && this.changeList.length > 0) {
					this.$refs.collapse.resize()
				}
			})
		},
		resetAddress() {
			this.address = ''
			this.addressForm = {
				provinceCode: '',
				cityCode: '',
				districtCode: '',
				streetCode: ''
			}
			this.getList()
		},
		getList() {
			uni.showLoading({
			    title: '加载中...',
			    mask: true
			});
			cannotArriveListMini({
				provinceCode: this.addressForm.provinceCode,
				cityCode: this.addressForm.cityCode,
				districtCode: this.addressForm.districtCode,
				streetCode: this.addressForm.streetCode
			}).then(res => {
				
				if (res.status) {
					// this.allList = res.result.stopList
					this.resultList = res.result.stopList
					this.time = res.result.dateStr
					this.isEmpty = res.result.stopList && res.result.stopList.length > 0 ? true : false
					this.changeListMethod()
					setTimeout(() => {
						uni.hideLoading()
					}, 2000)
				} else {
					uni.hideLoading()
					uni.showToast({
					    title: res.message,
						icon: 'none',
					    mask: true,
					    duration: 2000
					});
				}
			})
		},
		// 添加图片事件
		btnAddPhoto() {
		  this.photoIndex = 0;
		  let ctx = uni.createCanvasContext('myCanvas');
		  uni.chooseImage({
		    count: 6,
		    sourceType: ['album', 'camera'],
		    success: res => {
				console.log(this.photoArray)
		      this.photoArray = res.tempFilePaths;
			  console.log(this.photoArray)
		      uni.showLoading({
		        title: "图片加载中..."
		      })
		    }
		  })
		},
		async download() {
			const result = await cannotArriveLimitMini({})
			if (!result.status) {
				uni.showToast({
				    title: result.message,
					icon: 'none',
				    mask: true,
				    duration: 2000
				});
				return
			}
			this.wxml = wxml(this.resultList, this.time);
			this.style = style(this.resultList);
			setTimeout(() => {
				this.$refs.xWxmlToCanvas.getCanvasImage().then(res => {
					console.log(res);
					this.imgSrc = res.tempFilePath;
					uni.getImageInfo({
						// 注意此时的地址是正常的图片地址 以下是给图片添加水印返回新的url地址
						src: res,
						success: resImage => {
							console.log(resImage);
							this.canvasWidth = `${resImage.width}rpx`;
							this.canvasHeight = `${resImage.height}rpx`;
							this.leftCanvas = '-' + `${resImage.width}rpx`;
							const width = uni.upx2px(resImage.width)
							const height = uni.upx2px(resImage.height)
							var ctx = uni.createCanvasContext('myCanvas');
							// 在自定义组件内 需要传递第二参数 this canvas才生效
							// var ctx = uni.createCanvasContext('myCanvas', this);
							ctx.clearRect(0, 0, width, height);
							ctx.beginPath();
							ctx.drawImage(res, 0, 0, width, height); // 第一个参数是图片 第二、三是图片在画布位置 第四、五是将图片绘制成多大宽高（不写四五就是原图宽高）
				
							// 为图片添加水印
							ctx.translate(width / 2, height / 2);
							ctx.rotate((-25 * Math.PI) / 180);
				
							//这部分是水印的大小位置和数量
							let horizontal = uni.upx2px(700);
							let vertical = uni.upx2px(400);
							let fonstsize = uni.upx2px(24);
							for (let i = 0; i < 2; i++) {
								for (let j = 0; j <= (height/vertical); j++) {
									ctx.beginPath();
									ctx.setFontSize(fonstsize);
									ctx.setFillStyle('#999999');
						   // ctx.fillText("-仅供保险投保使用-", i * horizontal - res.width / 2, j * vertical - res.height / 2);
									ctx.fillText(
										`停发信息来自快递管家, 更新时间${this.time}`,
										(i * horizontal - width / 2),
										j * vertical - height / 2
									);
								}
							}
				
							// 开始绘制添加水印的图片并显示在页面中
							ctx.draw(false, (() => {
								setTimeout(() => {
								console.log('asdf');
								uni.canvasToTempFilePath({
									canvasId: 'myCanvas',
									success: res => {
										// 注意此时的地址是加了水印的图片地址（直接url输入浏览器也可以查看包含水印）
										console.log('123:', res.tempFilePath);
										this.imgSrc = res.tempFilePath;
										
										this.$refs.xWxmlToCanvas.saveImageToPhotosAlbum(res.tempFilePath)
										uni.showToast({
											title: '导出成功,请去相册查看',
											icon: 'none',
											duration: 2000
										});
									}
								}, this);
								}, 500)
							})());
						}
					});
				
					// this.$refs.xWxmlToCanvas.saveImageToPhotosAlbum(res, fileName)
				});
			}, 1000)
			
			// console.log(this.$refs.xWxmlToCanvas.getCanvasImage())
			//获取图片
			// uni.downloadFile({
			// 	url: '',
			// 	success: res => {
			// 		const url = res.tempFilePath;
			// 		uni.saveFile({
			// 			tempFilePath: url,
			// 			success: function(saveRes) {
			// 				const saveFilePath = saveRes.savedFilePath;
			// 				console.log(saveFilePath);
			// 			}
			// 		});
			// 	}
			// });
		},
		/**
		 * 选择省市区
		 */
		getRegionData: function() {
			this.$refs.regionRef.showRegion();
		},
		/**
		 * 确定省市区选择
		 */
		confirmRegion: function() {
			utils.reportEvent('stop_address_list_change', {})
			const region = this.$refs.regionRef.$data;
			console.log(region)
			const province = region.provinceList[region.regionIndex[0]]['text'];
			const city = region.cityList[region.regionIndex[1]]['text'];
			const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';

			this.address = `${province}${city}${district}`;
			this.$refs.regionRef.hideRegion();
			this.addressForm = {
				provinceCode: region.provinceList[region.regionIndex[0]]['value'],
				cityCode: region.cityList[region.regionIndex[1]]['value'],
				districtCode: region.districtList[region.regionIndex[2]]['value'],
				streetCode: ''
			}
			this.getList()
			// this.resultList = this.allList.filter(item => item.province === province && item.city === city && item.county === district);
			// this.isEmpty = this.resultList && this.resultList.length > 0 ? true : false
			// this.$refs.regionRef.hideRegion();
			// this.changeListMethod()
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
	.fixed-foot {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		background: #FFFFFF;
		box-shadow: 0px -4px 10px 0px rgba(0, 0, 0, 0.08);
		.bottom-button {
			padding: 20rpx 100rpx;
			display: flex;
			align-items: center;
			.copy-btn {
				background-color: #FFFFFF;
				border: 1rpx solid #0792F3;
				color: #0792F3;
				font-size: 34rpx;
			}
			button {
				width: 240rpx;
				height: 80rpx;
				line-height: 80rpx;
			}
		}
	}
	
	.exportBox {
		width: 100%;
		position: relative;
		.watermarkBox {
			position: absolute;
			width: 100%;
			height: 800rpx;
			background-color: transparent;
			display: flex;
			flex-direction: column;
			justify-content: center;
		}
		.watermarkCell {
			background-color: transparent;
			width: 100%;
			opacity: 0.6;
			color: #b7b7b7;
			font-size: 28rpx;
			height: 200rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			transform: rotate(-30deg);
			letter-spacing: 2rpx;
		}
		.tableTr {
			display: flex;
			align-items: center;
			height: 100rpx;
		}
		.tableTh {
			background-color: #eceff4;
			display: flex;
			height: 100rpx;
			align-items: center;
		}
		.province {
			font-size: 20rpx;
			color: #333333;
			height: 70rpx;
			width: 150rpx;
			text-align: center;
		}
		.city {
			font-size: 20rpx;
			color: #333333;
			height: 70rpx;
			width: 80rpx;
			text-align: center;
		}
		.county {
			font-size: 20rpx;
			color: #333333;
			height: 70rpx;
			width: 80rpx;
			text-align: center;
		}
		.street {
			font-size: 20rpx;
			color: #333333;
			height: 70rpx;
			width: 150rpx;
			text-align: center;
		}
		.expressName {
			font-size: 20rpx;
			color: #333333;
			height: 70rpx;
			width: 80rpx;
			text-align: center;
		}
		.arriveFlagStr {
			font-size: 20rpx;
			color: #333333;
			height: 70rpx;
			width: 80rpx;
			text-align: center;
		}
		.reason {
			font-size: 20rpx;
			color: #333333;
			height: 70rpx;
			text-align: center;
			flex: 1;
		}
		.exportWrap {
			position: relative;
			width: 100%;
		}
		.topImg {
			width: 100%;
			display: block;
		}
		.bottomImg {
			width: 100%;
			display: block;
		}
		.topTime {
			position: absolute;
			top: 150rpx;
			left: 0;
			right: 0;
			color: #fff;
			font-size: 24rpx;
			text-align: center;
		}
		.watermarkCell {
			opacity: 0.6;
			color: #b7b7b7;
			font-size: 24rpx;
			height: calc(100% / 3);
			display: flex;
			align-items: center;
			justify-content: center;
			transform: rotate(-30deg);
			letter-spacing: 2rpx;
		}
		.watermarkWrap {
			pointer-events: none;
			position: absolute;
			top: 0;
			right: 0;
			bottom: 0;
			left: 0;
			z-index: 1;
		}
	}
	.search-result {

		
		.search-result-column {
			padding: 20rpx;
			border-radius: 16rpx;
			/deep/ .uni-collapse-item {
				border-radius: 16rpx;
				background-color: #fff;
				margin: 10rpx 0;
			}
			/deep/ .uni-collapse {
				border-radius: 16rpx;
				background-color: transparent;
			}
			/deep/ .uni-collapse-item__title.uni-collapse-item-border {
				border-bottom-color: transparent;
			}
			/deep/ .uni-collapse-item__title.is-open  {
				border-bottom: 1px solid #ebeef5;
			}
			.collapse-title {
				padding: 20rpx;
				font-size: 28rpx;
				font-weight: bold;
				.collapse-num {
					color: #FA5151;
					padding-left: 10rpx;
				}
			}
			.content {
				padding: 10rpx 20rpx;
				.text {
					padding: 10rpx 0;
					font-size: 32rpx;
				}
			}
			font-size: 32rpx;
			color: #333333;
		}
	}
	.updateTime {
		color: #666666;
		font-size: 24rpx;
		padding: 0 24rpx 20rpx 24rpx;
	}
	.tips {
		background-color: #fff3dd;
		padding: 16rpx 32rpx;
		font-size: 24rpx;
		color: #ffa900;
	}
	.search {
		padding: 24rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		.search-area {
			display: flex;
			align-items: center;
			justify-content: space-between;
			width: 100%;
			.reset-text {
				color: #3F98F9;
				font-size: 28rpx;
				padding-left: 30rpx;
			}
		}
		.download {
			display: flex;
			align-items: center;
			.download-image {
				width: 30rpx;
				height: 30rpx;
			}
			.dowload-text {
				color: #666666;
				font-size: 28rpx;
				padding-left: 10rpx;
			}
		}
		.search-address {
			display: flex;
			align-items: center;
			padding: 12rpx 10rpx 12rpx 20rpx;
			border-radius: 8rpx;
			border: 1rpx solid #dbdcdd;
			.search-address-text {
				color: #333333;
				font-size: 28rpx;
				max-width: 380rpx;
				overflow: hidden;
				display: -webkit-box;
				-webkit-box-orient: vertical;
				-webkit-line-clamp: 1;
			}
			.dropdown-image {
				width: 48rpx;
				height: 24rpx;
			}
		}
	}
}
</style>
