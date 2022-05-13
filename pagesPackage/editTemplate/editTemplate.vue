<template>
    <view class="container">
        <view class="edit-info">
			<view class="edit-title">自定义打印项</view>
			<view class="edit-content">
				<view class="edit-text">
					<text v-if="selectList.includes('商品名称')">商品名称</text>
					<text v-if="selectList.includes('商品名称') && selectList.includes('SKU编码')"> * </text>
					<text v-if="selectList.includes('SKU编码')">SKU</text>
					<text v-if="selectList.includes('商品名称') && selectList.includes('数量')"> * </text>
					<text v-else-if="selectList.includes('SKU编码') && selectList.includes('数量')"> * </text>
					<!-- <text v-if="((selectList.includes('商品名称') || selectList.includes('SKU编码')) && selectList.includes('数量'))"> * </text> -->
					<text v-if="selectList.includes('数量')">数量</text>
				</view>
				<view class="edit-text" v-if="selectList.includes('买家备注')">
					买家备注
				</view>
				<view class="edit-text" v-if="selectList.includes('卖家备注')">
					卖家备注
				</view>
				<view class="edit-text" v-if="selectList.includes('店铺名称')">
					店铺名称
				</view>
				<view class="edit-text" v-if="selfText">
					{{selfText}}
				</view>
			</view>
			<view class="tips">友情提示：当一个订单有多个商品时，会分别打印多行商品信息，请注意检查打印内容是否超出纸张范围</view>
			<view class="edit-select-box">
				<view class="edit-select-column" :class="selectList.includes('商品名称') ? 'selected' : ''" @tap.stop="selectColumn('商品名称')">商品名称</view>
				<view class="edit-select-column" :class="selectList.includes('数量') ? 'selected' : ''" @tap.stop="selectColumn('数量')">数量</view>
				<view class="edit-select-column" :class="selectList.includes('SKU编码') ? 'selected' : ''" @tap.stop="selectColumn('SKU编码')">SKU编码</view>
				<view class="edit-select-column" :class="selectList.includes('买家备注') ? 'selected' : ''" @tap.stop="selectColumn('买家备注')">买家备注</view>
				<view class="edit-select-column" :class="selectList.includes('卖家备注') ? 'selected' : ''" @tap.stop="selectColumn('卖家备注')">卖家备注</view>
				<view class="edit-select-column" :class="selectList.includes('店铺名称') ? 'selected' : ''" @tap.stop="selectColumn('店铺名称')">店铺名称</view>
				<view class="edit-select-column" @tap.stop="selectColumn('自定义')">自定义</view>

			</view>
			<view v-if="selectList.includes('自定义')" class="self-input">
				<input type="text" v-model="selfInput" class="edit-select-input" placeholder="请输入自定义内容"/>
				<view class="sure-btn" @tap.stop="sureSelfInput">确定</view>
			</view>
			<view class="bottom-box">
				<view class="bottom-list"><button class="bottom-btn">保存</button></view>
				
			</view>
		</view>
    </view>
</template>

<script>
import { queryMiniTemplates, getCustomerUserInfo, wxGetUserInfo, setBuriedPoint, miniappLogin, login, wxLogin } from '../../utils/service';
const app = getApp();
export default {
    data() {
        return {
            selectList: [],
			selfInput: '',
			selfText: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        // this.getTemplate();
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {
		sureSelfInput() {
			this.selfText = this.selfInput
		},
		selectColumn(text) {
			const index = this.selectList.findIndex(item => item === text)
			console.log(index)
			if (index === -1) {
				this.selectList.push(text)
			} else {
				this.selectList.splice(index, 1)
				if (text === '自定义') {
					this.selfText = ''
					this.selfInput = ''
				}
			}
			console.log(this.selectList)
		}
    }
};
</script>
<style lang="scss" scoped>
	.container {
		background-color: #F3F3F3;
		padding: 20rpx;
		
		.bottom-box {
			position: fixed;
			bottom: 0;
			left: 0;
			background-color: #FFFFFF;
			width: 100%;
			.bottom-list {
				padding: 24rpx 30rpx;
				.bottom-btn {
					width: 100%;
					height: 80rpx;
					background-color: #3B95FA;
					border-radius: 8rpx;
					font-size: 34rpx;
					font-weight: 400;
					color: #FFFFFF;
				}
			}
		}
		.edit-info {
			background-color: #FFFFFF;
			border-radius: 16rpx;
			padding-bottom: 30rpx;
			.self-input {
				position: relative;
				padding: 0 30rpx;
				.edit-select-input {
					background-color: #F6F6F6;
					border-radius: 32rpx;
					height: 64rpx;
					font-size: 26rpx;
					padding-left: 30rpx;
				}
				.sure-btn {
					font-size: 26rpx;
					font-weight: 400;
					color: #333333;
					padding: 0 20rpx;
					border-left: 2rpx solid #333333;
					position: absolute;
					right: 40rpx;
					top: 14rpx;
					z-index: 100;
				}
			}
			.edit-select-box {
				padding: 20rpx;
				display: flex;
				align-items: center;
				flex-wrap: wrap;
				
				.edit-select-column {
					width: 199rpx;
					text-align: center;
					background-color: #F6F6F6;
					border-radius: 32rpx;
					border: 2rpx solid #F6F6F6;
					margin-bottom: 20rpx;
					margin-right: 10rpx;
					margin-left: 10rpx;
					padding: 14rpx 0;
					&.selected {
						background-color: #EEF6FF;
						border: 2rpx solid #3B95FA;
						color: #3B95FA;
					}
				}
			}
			.tips {
				padding:0 30rpx;
				font-size: 26rpx;
				font-weight: 400;
				color: #999999;
			}
			.edit-content {
				margin: 20rpx 30rpx;
				padding: 30rpx;
				background-color: #F6F6F6;
				border-radius: 10rpx;
				height: 240rpx;
				.edit-text {
					font-size: 26rpx;
					font-weight: 400;
					color: #333333;
					padding-bottom: 14rpx;
				}
			}
			.edit-title {
				padding: 30rpx 30rpx 0 30rpx;
				font-size: 28rpx;
				font-weight: 500;
				color: #333333;
			}
		}
	}
</style>
