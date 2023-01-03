<template>
	<view class="realnametywrap" v-if="isShowUper">
		<view class="realblacklank"></view>
		<view class="realnameDemoinner">
			<view class="realclosed" @tap="onClosedDemo">×</view>
			<view class="idcardwrap">
				<view class="realtips" style="margin-top: 20rpx;">
					<view class="tipone">亲爱的用户：</view>
					<view class="tipone">中通快递合作网点<text v-if="siteName">【{{siteName}}】</text>邀请您进行电子面单信息填写，用于电子面单账号相关服务开通，请您配合完成信息登记。根据国家邮政局要求，请您配合完成实名登记。中通快递已通过公安部三级等保认证，将依法保护您的隐私与信息安全~</view>
				</view>
			</view>
			<view class="btnwraps">
				<view v-if="siteName" class="btnssa" @tap="onConfirm">立即认证</view>
				<view v-else class="btnssatext">{{errorMessage}}</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props:{
			siteName: {
				type: String,
				default: ''
			},
			errorMessage:{
				type: String,
				default: ''
			}
		},
		data () {
			return {
				isShowUper: true
			}
		},
		onLoad(){},
		methods:{
			onConfirm(){
				this.isShowUper = false
			},
			onClosedDemo(){
				uni.showModal({
					title: '温馨提示',
					content: '确定要放弃实名认证吗？',
					cancelText: '取消',
					confirmText: '确认',
					cancelColor: '#333333',
					confirmColor: '#0659EE',
					success: function (res) {
							
						if (res.confirm) {
							uni.switchTab({
								url: '/pages/index/index'
							})
						} else if (res.cancel) {
							//
						}
					}
				})
				this.isShowUper =  true
			}
		}
	}
</script>

<style lang="scss">
.realnametywrap{
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background: url('https://fscdn.zto.com/fs41/M05/D2/5E/CgRRbWOtctyAKhgvAAMi-3IOWSw12.jpeg') no-repeat;
	background-position: 50% 0;
	background-size: 100%;
	background-attachment: fixed;
	z-index: 999;
	.realblacklank{
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: rgba(0, 0, 0, 0.6);
		z-index: 20;
	}
	.realnameDemoinner{
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		background: #ffffff;
		border-radius: 24rpx 24rpx 0 0;
		overflow: hidden;
		padding: 56rpx 30rpx 70rpx;
		box-sizing: border-box;
		z-index: 30;
		.realclosed{
			position: absolute;
			top: 20rpx;
			right: 20rpx;
			width: 56rpx;
			height: 56rpx;
			line-height: 56rpx;
			text-align: center;
			font-size: 48rpx;
			color: #999999;
			font-weight: lighter;
		}
		
		.realtips {
			width: 100%;
			margin-top: 32rpx;
			.tipone{
				font-size: 28rpx;
				font-weight: 400;
				color: #666666;
				line-height: 48rpx;
			}
		}
		.btnwraps{
			display: flex;
			justify-content: space-between;
			align-items: center;
			width: 100%;
			margin-top: 66rpx;
			.btnssa{
				width: 600rpx;
				height: 88rpx;
				line-height: 88rpx;
				background: #0659EE;
				border-radius: 44rpx;
				text-align: center;
				font-size: 32rpx;
				color: #ffffff;
				margin: 0 auto;
				&:active{
					opacity: 0.7;
				}
			}
			.btnssatext{
				width: 600rpx;
				height: 88rpx;
				line-height: 88rpx;
				background: #f4f4f4;
				border-radius: 44rpx;
				text-align: center;
				font-size: 32rpx;
				color: #999999;
				margin: 0 auto;
			}
		}
		
	}
}
</style>