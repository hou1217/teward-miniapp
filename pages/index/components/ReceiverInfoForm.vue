<template>
	<block>
		<view class="title">填写收件地址</view>
		<form>
			<view class="form-wrapper">
				<view class="form-item">
					<text class="form-title">姓名</text>
					<input class="form-input" />
				</view>
				<view class="form-item">
					<text class="form-title">电话</text>
					<input class="form-input" />
				</view>
				<view class="form-item">
					<text class="form-title">省市区</text>
					<input class="form-input" />
				</view>
				<view class="form-item">
					<text class="form-title">详细地址</text>
					<input class="form-input-multi" />
				</view>
				<view class="form-buttons">
					<image src="https://fscdn.zto.com/fs21/M03/65/7D/CgRRhWOgCIGAVks7AABjnvZcmNQ359.png"
						style="width: 191rpx;height: 68rpx;"></image>
					<image src="https://fscdn.zto.com/fs21/M01/65/7D/CgRRhWOgCIKAaayBAABfugFVFm4763.png"
						style="width: 191rpx;height: 68rpx;"></image>
				</view>
			</view>
		</form>
	</block>
</template>

<script>
</script>

<style scoped lang="scss">
	.title {
		width: 561rpx;
		text-align: center;
		padding: 30rpx 0;
		background: -webkit-linear-gradient(top, #ff7808, #fd5420);
		color: white;
	}

	.form {
		&-wrapper {
			background-color: #fdf6da;
		}

		&-item {
			display: flex;
			padding: 20rpx 69rpx 0rpx 69rpx;
		}

		&-title {
			color: black;
			font-size: 25rpx;
			margin-right: 15rpx;
			width: 96rpx;
			text-align: right;
			line-height: 50rpx;
		}

		&-input {
			border: 1rpx solid #333;
			flex: 1;
			&-multi {
				border: 1rpx solid #333;
				height: 100rpx;
				flex: 1
			}
		}

		&-buttons {
			padding: 40rpx;
			justify-content: space-evenly;
			display: flex;
		}
	}
</style>
