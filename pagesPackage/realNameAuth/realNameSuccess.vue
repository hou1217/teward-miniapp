<template>
	<view class="realnameSucesswrap">
		<image class="realicons" src="https://fscdn.zto.com/fs21/M03/CF/76/CgRRhWOjw32AIGjAAAFLY-lTUWk903.png" mode="widthFix"></image>
		<view class="realtext">
			<text>提交成功，等待快递公司审核，
			可咨询网点了解审核进度</text>
		</view>
		<view class="btnssa" @tap="goHome">我知道了</view>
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
.realnameSucesswrap{
	width: 100%;
	padding-top: 65rpx;
	.realicons{
		display: block;
		width: 392rpx;
		height: 392rpx;
		margin: 0 auto;
	}
	.realtext{
		width: 100%;
		font-size: 32rpx;
		color: #333333;
		line-height: 44rpx;
		margin-top: 8rpx;
		text-align: center;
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