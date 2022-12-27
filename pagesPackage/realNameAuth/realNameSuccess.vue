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
		<view class="ztologo">
			<image class="ztoicon" src="https://fscdn.zto.com/fs21/M03/A0/4D/CgRRhGOqr0OAdSOFAATN7vDmJko863.png" mode="widthFix"></image>
		</view>
		<view class="cardmodern">
			<view class="moderntitle">
				<text>网址：vip.zto.com   热线：021-60775577</text>
			</view>
			<view class="moderntext">
				<view class="modernalert">
					<view class="moderntip">
						快递管家
					</view>
					<text class="tiptext">推荐电商、微商、代理/供货商等使用</text>
				</view>
				<view class="textconts">
					<text>1、网页、APP、小程序全端覆盖、高效协
					 2、15家电商平台秒级拉单不漏单、批量打单不卡单
					 3、拦截、催件、理赔、查重等数十类售后服务线上发起，24h全天候智能处理
					 4、面单申请、充值、分享、回收全面支持
					</text>
				</view>
				<image class="yuansu" src="https://fscdn.zto.com/fs21/M00/A0/17/CgRRhGOqnaqAbT3pAAADzn7b_VM581.png" mode="widthFix"></image>
			</view>
		</view>
		
		<view class="cardmodern">
			<view class="moderntitle">
				<text>网址：open.zto.com   热线：021-60775577</text>
			</view>
			<view class="moderntext">
				<view class="modernalert">
					<view class="moderntip">
						开放平台
					</view>
					<text class="tiptext">推荐有自研能力的商家或服务商使用</text>
				</view>
				<view class="textconts">
					<text>1、拦截退改等售后服务线上发起，等售后服务线上发起，进度实时跟进
					 2、停发区域实时获取，保障时效避免损失
					 3、订单物流轨迹实时跟踪查询
					 4、服务商系统接入后，商家快速授权启用（已合作服务商：聚水潭、旺店通等）
					</text>
				</view>
				<image class="yuansu" src="https://fscdn.zto.com/fs21/M00/A0/17/CgRRhGOqnaqAbT3pAAADzn7b_VM581.png" mode="widthFix"></image>
			</view>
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
	padding: 20rpx 0 30rpx;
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
		.btnssa{
			width: 289rpx;
			height: 74rpx;
			line-height: 74rpx;
			background: linear-gradient(90deg, #F7F058 0%, #00FBD7 100%);
			border-radius: 38rpx;
			margin: 12rpx auto 0;
			text-align: center;
			font-size: 28rpx;
			color: #16286A;
			font-weight: bold;
			&:active{
				opacity: 0.7;
			}
		}
	}
	.ztologo{
		width: 100%;
		margin: 30rpx 0 88rpx;
		.ztoicon{
			display: block;
			width: 660rpx;
			height: 137rpx;
			margin: 0 auto;
		}
	}
	.cardmodern{
		width: 686rpx;
		margin: 0 auto;
		position: relative;
		margin-bottom: 80rpx;
		.moderntitle{
			position: absolute;
			top: -60rpx;
			left: -2rpx;
			width: 100%;
			height: 222rpx;
			background: linear-gradient(90deg, rgba(137,251,249,0) 0%, #89FFFA 100%);
			border-radius: 24rpx;
			font-size: 24rpx;
			font-weight: 600;
			color: #0684FA;
			line-height: 33rpx;
			text-align: right;
			padding: 12rpx 20rpx 0;
			opacity: 0.9;
			z-index: 2;
			box-sizing: border-box;
		}
		.moderntext{
			position: relative;
			width: 100%;
			height: 360rpx;
			background: url('https://fscdn.zto.com/fs41/M01/36/69/CgRRbWOqnaqAEK12AAAwIqlWCHE932.png') no-repeat;
			background-size: 100% 100%;
			padding: 0 27rpx 30rpx 0;
			box-sizing: border-box;
			z-index: 6;
			.yuansu{
				position: absolute;
				left: 0;
				top: 143rpx;
				width: 8rpx;
				height: 122rpx;
			}
			.modernalert{
				width: 100%;
				display: flex;
				justify-content: flex-start;
				align-items: center;
				.moderntip{
					width: 185rpx;
					height: 77rpx;
					line-height: 56rpx;
					background: url('https://fscdn.zto.com/fs41/M0B/36/69/CgRRbWOqnaqAHUwuAAAPvUghOYY474.png') no-repeat;
					background-size: 100% 100%;
					background-position: 50% 0;
					font-size: 30rpx;
					font-weight: bolder;
					color: #FFFFFF;
					text-align: center;
					margin-top: -6rpx;
				}
				.tiptext{
					font-size: 26rpx;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					color: #FF9500;
					line-height: 36rpx;
					padding-left: 12rpx;
				}
			}
			.textconts{
				width: 100%;
				font-size: 26rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #001334;
				line-height: 40rpx;
				padding: 0 27rpx;
				margin-top: 20rpx;
			}
		}
	}
	
}
</style>