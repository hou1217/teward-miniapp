<template>
	<view class="realnameSucesswrap">
		<view class="ikonowmodern">
			<image class="realicons" src="https://fscdn.zto.com/fs41/M04/36/60/CgRRbWOqnZeAdp0rAAAQDmOdJmc649.png" mode="widthFix"></image>
			<view class="realtext">
				<text>提交成功，等待快递公司审核，可咨询
				网点了解审核进度</text>
			</view>
			<view class="btnssa" @tap="goHome">我知道了</view>
		</view>
	</view>
</template>

<script>
	export default {
		data () {
			return {}
		},
		onLoad(){},
		methods:{
			goHome(){
				uni.switchTab({
					url: '/pages/index/index'
				})
			}
		}
	}
</script>

<style lang="scss">
	page{
		width: 100%;
		min-height: 100%;
		background: url('https://fscdn.zto.com/fs21/M00/DB/61/CgRRhWOqnZeAMdvOAAEh2ZknFv0649.png') no-repeat;
		background-size: 100%;
		background-position: 50% 0;
		background-attachment: fixed;
		
	}
.realnameSucesswrap{
	width: 100%;
	padding-top: 65rpx;
	.ikonowmodern{
		width: 678rpx;
		height: 292rpx;
		background: url('https://fscdn.zto.com/fs41/M09/B7/BB/CgRReWOqoZeAGt4KAAEHrRcT1Iw537.png') no-repeat;
		background-size: 100%;
		background-position: 50% 0;
		padding: 33rpx 0;
		box-sizing: border-box;
		margin: 0 auto;
		.realicons{
			display: block;
			width: 65rpx;
			height: 50rpx;
			margin: 0 auto;
		}
		.realtext{
			width: 100%;
			font-size: 26rpx;
			line-height: 44rpx;
			margin-top: 20rpx;
			text-align: center;
			font-weight: 400;
			color: #666666;
		}
	}
	.btnssa{
		width: 330rpx;
		height: 88rpx;
		line-height: 88rpx;
		background: #0659EE;
		border-radius: 44rpx;
		margin: 100rpx auto 0;
		text-align: center;
		font-size: 32rpx;
		color: #ffffff;
		&:active{
			opacity: 0.7;
		}
	}
}
</style>