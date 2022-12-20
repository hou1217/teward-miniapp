<template>
	<block>
		<view class="title">填写收件地址</view>
		<form>
			<view class="form-wrapper">
				<view class="form-item">
					<text class="form-title">姓名</text>
					<input v-model="form.name" class="form-input" />
				</view>
				<view class="form-item">
					<text class="form-title">电话</text>
					<input v-model="form.phone" class="form-input" />
				</view>
				<view class="form-item">
					<text class="form-title">省市区</text>
					<input v-model="form.province" class="form-input" />
				</view>
				<view class="form-item">
					<text class="form-title">详细地址</text>
					<input v-model="form.detail" class="form-input-multi" />
				</view>
				<view class="form-buttons">
					<image src="https://fscdn.zto.com/fs21/M03/65/7D/CgRRhWOgCIGAVks7AABjnvZcmNQ359.png"
						style="width: 191rpx;height: 68rpx;"></image>
					<image @tap="formSubmit"
						src="https://fscdn.zto.com/fs21/M01/65/7D/CgRRhWOgCIKAaayBAABfugFVFm4763.png"
						style="width: 191rpx;height: 68rpx;"></image>
				</view>
			</view>
		</form>
	</block>
</template>

<script>
	export default {
		data() {
			return {
				form: {
					name: '',
					phone: '',
					province: '',
					detail: ''
				}
			}
		},
		methods: {
			async formSubmit(e) {
				if (!this.validateSubmit()) return

				try {
					console.log(this.form)
				} catch (e) {
					//TODO handle the exception
				}

			},
			validateSubmit() {
				const {
					name,
					phone,
					province,
					detail
				} = this.form ?? {}
				if (!name?.length) {
					uni.showToast({
						title: '姓名不能为空',
						icon: 'none',
						mask: true
					});
					return false
				}
				if (!phone?.length) {
					uni.showToast({
						title: '电话不能为空',
						icon: 'none',
						mask: true
					});
					return false
				}
				if (!province?.length) {
					uni.showToast({
						title: '省市区不能为空',
						icon: 'none',
						mask: true
					});
					return false
				}
				if (!detail?.length) {
					uni.showToast({
						title: '详细地址不能为空',
						icon: 'none',
						mask: true
					});
					return false
				}
				return true
			}
		}
	}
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
