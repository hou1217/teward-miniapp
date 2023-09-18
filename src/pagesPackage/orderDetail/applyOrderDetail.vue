<template>
	<view class="orderdetailwrap">
		<view class="orderstatus">
			<view class="orderstatusname">{{localOrderDetail.statusRemark}}</view>
			<view v-if="localOrderDetail.billCode" class="ordernum">
				<image class="expresslogo" :src="expressLogo" mode="widthFix"></image>
				<text class="expressnum">{{localOrderDetail.billCode}}</text>
				<image class="expresscopy" @tap.stop.prevent="copyValue(localOrderDetail.billCode)" src="https://fscdn.zto.com/fs21/M01/46/5B/CgRRhGOYIn2ANx-jAAADkNNmrKY596.png" mode="widthFix"></image>
			</view>
			<view class="statuscontent" v-else>
				您的订单正在处理中…
			</view>
			<view v-if="localOrderDetail.billCode" class="lookview" @click="onViewwaybill()">
				<text>查看</text>
				<view class="editicon"></view>
			</view>
		</view>
		<view class="orderlist">
			<view class="orderone">
				<view class="ordersend">
					<view class="ordersendtext">寄</view>
					<view class="orderinfo">
						<view class="ordername">
							<text class="receivename">{{localOrderDetail.sendMan}}</text>
							<text class="receivephone">{{localOrderDetail.sendMobile}}</text>
							<view class="eyeicon eyeoff" v-if="localOrderDetail.sendMobile.includes('****')" @click="onPhoneDesensitization(2,1)"></view>
							<view class="eyeicon eyeon" v-else @click="onPhoneDesensitization(1,1)"></view>
							<image class="expresscopy" @tap.stop.prevent="copyValue(localOrderDetail.sendMobile)" src="https://fscdn.zto.com/fs21/M01/46/5B/CgRRhGOYIn2ANx-jAAADkNNmrKY596.png" mode="widthFix"></image>
						</view>
						<view class="recieveadress">
							{{localOrderDetail.sendProvince}}{{localOrderDetail.sendCity}}{{localOrderDetail.sendCounty}}{{localOrderDetail.sendTown || ''}}{{localOrderDetail.sendAddress}}
						</view>
					</view>
				</view>
				<view class="ordersend receiveorder">
					<view class="ordersendtext">收</view>
					<view class="orderinfo">
						<view class="ordername">
							<text class="receivename">{{localOrderDetail.recMan}}</text>
							<text class="receivephone">{{localOrderDetail.recMobile}}</text>
							<view class="eyeicon eyeoff" v-if="localOrderDetail.recMobile.includes('****')" @click="onPhoneDesensitization(2,2)"></view>
							<view class="eyeicon eyeon" v-else @click="onPhoneDesensitization(1,2)"></view>
							
							<image class="expresscopy"  @tap.stop.prevent="copyValue(localOrderDetail.recMobile)" src="https://fscdn.zto.com/fs21/M01/46/5B/CgRRhGOYIn2ANx-jAAADkNNmrKY596.png" mode="widthFix"></image>
						</view>
						<view class="recieveadress">
							{{localOrderDetail.recProvince}}{{localOrderDetail.recCity}}{{localOrderDetail.recCounty}}{{localOrderDetail.recTown || ''}}{{localOrderDetail.recAddress}}
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="diviceLine"></view>
		<view class="applyname">
			<view v-if="localOrderDetail.goodInfoList && localOrderDetail.goodInfoList.length>0" class="goodswraps">
				<view class="goodsinfo" v-for="(goods,index) in localOrderDetail.goodInfoList" :key="index">
					<view class="goodswrap">
						<image class="goodsimg" :src="goods.picPath?goods.picPath:'https://fscdn.zto.com/fs21/M01/6F/D4/CgRRhWOX1_KAIo3SAAAj7Stq35g783.png'" mode="widthFix"></image>
						<view class="goodstitle">
							<view class="titlesf">{{goods.title}}</view>
							<view class="goodsnum">X{{goods.num}}</view>
						</view>
					</view>
					<view class="goodsporice">￥{{goods.payment}}</view>
				</view>
			</view>
			<view class="applytext">邀请人：{{localOrderDetail.buyerNickName}}</view>
			<view class="applytext">备注：{{localOrderDetail.remark || '无'}}</view>
			<view class="applytext">提交时间：{{localOrderDetail.orderDate | dateFormatter('YYYY-MM-DD HH:mm:ss')}}</view>
		</view>
    <privacy-pop></privacy-pop>
	</view>
</template>

<script>
	import { copyValue } from'../../utils/util'
	import { expressList } from '@/constants/constants.js'
  import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
	export default {
    components: { PrivacyPop },
		props:{
			orderDetail:{
				type: Object,
				default: () => {}
			}
		},
		data() {
			return {
				localOrderDetail: this.orderDetail
			}
		},
		computed:  {
				expressLogo() {
					if(this.localOrderDetail?.expressNo){
						return expressList[this.localOrderDetail.expressNo]
					} else {
						return undefined
					}
				}
		},
		watch:{
			orderDetail(val) {
				this.localOrderDetail = this.orderDetail
			}
		},
		methods:{
			copyValue(value) {
				copyValue(value);
				console.log('占位：函数 copyValue 未声明');
			},
			onViewwaybill(waybill){
				const { billCode, expressNo, recMobile } = this.orderDetail
				uni.navigateTo({
					url: `/pagesPackage/orderWay/index?billCode=${billCode}&expressNo=${expressNo}&phone=${recMobile}`
				})
			},
			onPhoneDesensitization(operateType, phoneType){
				console.log(operateType,phoneType)
				this.$emit('phoneDesensitization',{apiType:1, operateType, phoneType})
			}
		}
	}
</script>

<style lang="scss">
.orderdetailwrap{
	width: 100%;
	padding: 20rpx;
	box-sizing: border-box;
	.orderstatus{
		width: 100%;
		background: #FFFFFF;
		border-radius: 24rpx;
		padding: 24rpx 28rpx 28rpx;
		box-sizing: border-box;
		position: relative;
		margin-bottom: 20rpx;
		.orderstatusname{
			width: 100%;
			font-size: 32rpx;
			font-weight: bold;
			color: #333333;
			line-height: 48rpx;
		}
		.statuscontent{
			width: 100%;
			font-size: 26rpx;
			color: #333333;
			line-height: 34rpx;
			margin-top: 12rpx;
		}
		.ordernum{
			display: flex;
			justify-content: flex-start;
			align-items: center;
			margin-top: 12rpx;
			.expresslogo{
				width: 32rpx;
				height: 32rpx;
			}
			.expressnum{
				font-size: 26rpx;
				color: #333333;
				margin: 0 12rpx;
			}
			.expresscopy{
				width: 24rpx;
				height: 24rpx;
			}
		}
		.lookview{
			display: flex;
			justify-content: flex-end;
			align-items: center;
			position: absolute;
			right: 20rpx;
			top: 50%;
			margin-top: -18rpx;
			font-size: 28rpx;
			color: #333333;
			.editicon{
				width: 36rpx;
				height: 36rpx;
				background: url('https://fscdn.zto.com/fs8/M02/25/C4/CgRUnWONUB2AeevgAAAB6kj8HL0390.png') no-repeat;
				background-size: 100% 100%;
				margin-top: 2rpx;
			}
		}
	}
	.orderlist{
		width: 100%;
		background: #FFFFFF;
		border-radius: 24rpx 24rpx 0 0;
		padding: 36rpx 28rpx;
		box-sizing: border-box;
		.orderone{
			width: 100%;
			.ordersend{
				display: flex;
				justify-content: flex-start;
				align-items: center;
				width: 100%;
				.ordersendtext{
					width: 46rpx;
					height: 46rpx;
					line-height: 46rpx;
					background: #0659EE;
					border-radius: 8rpx;
					text-align: center;
					font-size: 24rpx;
					color: #ffffff;
					margin-right: 24rpx;
				}
				.orderinfo{
					width: 520rpx;
					.ordername{
						display: flex;
						justify-content: flex-start;
						align-items: center;
						width: 100%;
						.receivename{
							font-size: 28rpx;
							font-weight: bold;
							color: #000000;
						}
						.receivephone{
							height: 38rpx;
							font-size: 28rpx;
							color: #999999;
							line-height: 38rpx;
							margin: 0 15rpx 0 12rpx;
						}
						.eyeicon{
							width: 26rpx;
							height: 26rpx;
							margin-right: 12rpx;
						}
						.eyeon{
							background: url('https://fscdn.zto.com/fs8/M00/5F/EE/CgRRcWOGxHSAAFmiAAAGvo-gYvs067.png') no-repeat;
							background-size: 100% 100%;
						}
						.eyeoff{
							background: url('https://fscdn.zto.com/fs8/M03/3D/A8/CgRUnWOWkCCAP-sCAAAF2Pr_uoM882.png') no-repeat;
							background-size: 100% 100%;
						}
						.expresscopy{
							width: 24rpx;
							height: 24rpx;
						}
					}
					.recieveadress{
						width: 100%;
						margin-top: 10rpx;
						font-size: 26rpx;
						color: #999999;
						line-height: 34rpx;
					}
				}
			}
			.receiveorder{
				margin-top: 36rpx;
				.ordersendtext{
					background: #FF9700;
				}
			}
		}
	}
	.applyname{
		width: 100%;
		background: #ffffff;
		border-radius: 0 0 24rpx 24rpx;
		padding: 22rpx 28rpx;
		box-sizing: border-box;
		.goodsinfo{
			width: 100%;
			padding-bottom: 24rpx;
			margin-bottom: 24rpx;
			border-bottom: 1rpx solid #E6E6E6;
			box-sizing: border-box;
			.goodswrap{
				width: 80%;
				display: flex;
				justify-content: flex-start;
				align-items: center;
				.goodsimg{
					width: 112rpx;
					height: 112rpx;
				}
				.goodstitle{
					width: 456rpx;
					margin-left: 12rpx;
					.titlesf{
						width: 100%;
						font-size: 28rpx;
						color: #666666;
						line-height: 38rpx;
					}
					.goodsnum{
						width: 100%;
						font-size: 28rpx;
						color: #666666;
						line-height: 38rpx;
					}
				}
			}
		}
		.applytext{
			width: 100%;
			font-size: 28rpx;
			color: #666666;
			line-height: 38rpx;
			margin-bottom: 16rpx;
		}
	}
	.diviceLine{
		display: block;
		width: 710rpx;
		height: 48rpx;
		background-image: url('https://fscdn.zto.com/fs21/M00/1B/04/CgRRhGOW1iSAOIh5AAAICBhsTys050.png');
		background-size: 100% 100%;
		background-position: 100% 100%;
		background-repeat: no-repeat;
		margin: 0 auto;
		margin-top: -2rpx;
		margin-bottom: -2rpx;
	}
}
</style>