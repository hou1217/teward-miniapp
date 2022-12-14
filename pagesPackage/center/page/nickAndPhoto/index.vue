<template>
	<view class="nick-and-photo">
		<!-- 头像 -->
		<view class="photo-info">
			<button class="avatar-btn" open-type="chooseAvatar" @chooseavatar="bindchooseavatar">
				<image mode="scaleToFill" :class="wxUser.avatarUrl ? 'avatar' : 'avatar-none'" :src="wxUser.avatarUrl ? wxUser.avatarUrl : 'https://fscdn.zto.com/fs21/M02/49/68/CgRRhGOYLPOAcnGPAAAN75Th1oo411.png'"></image>
			</button>
		</view>
		
		<view class="nickInput">
			<view class="nick-text">昵称</view>
			<input class="nick" v-model="wxUser.nickName" @blur="getNick" @input="getNick" placeholder="请输入昵称" type="nickname" />
		</view>
		
		<view class="save-btn" @tap="save">保存</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				wxUser: {
					avatarUrl: '',
					nickName: ''
				}
			};
		},
		/**
		 * 生命周期函数--监听页面加载
		 */
		onLoad: function(options) {
			
		},
		/**
		 * 生命周期函数--监听页面显示
		 */
		onShow: function() {
			
		},
		methods: {
			getNick(e) {
				this.wxUser.nickName = e.detail.value
				console.log(e)
			},
			bindchooseavatar(e) {
				console.log(e)
				this.wxUser.avatarUrl = e.detail.avatarUrl
			},
			save() {
				if (!this.wxUser.avatarUrl) {
					uni.showToast({
					    title: '请上传头像',
					    icon: 'none',
					    mask: true
					});
					return;
				}
				if (!this.wxUser.nickName) {
					uni.showToast({
					    title: '请输入昵称',
					    icon: 'none',
					    mask: true
					});
					return;
				}
				console.log('wxUser', this.wxUser)
				uni.setStorageSync('shareUserInfo', this.wxUser)
				uni.navigateBack({
					delta: 1
				})
			}
		}
	}
	
</script>

<style scoped lang="scss">
	.nick-and-photo {
		width: 100%;
		height: 100vh;
		background-color: #fff;
	}
	.photo-info {
		padding-top: 76rpx;
		padding-bottom: 44rpx;
	}
	.avatar-btn {
		width: 100rpx;
		height: 100rpx;
		border-radius: 50%;
		padding: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		.avatar {
			width: 100rpx;
			height: 100rpx;
			border-radius: 50%;
		}
		.avatar-none {
			width: 70rpx;
			height: 70rpx;
		}
		&::after {
			border: none;
		}
	}
	.save-btn {
		width: 630rpx;
		height: 88rpx;
		line-height: 88rpx;
		font-size: 32rpx;
		font-weight: 500;
		background: #0659ee;
		border-radius: 41rpx;
		color: #fff;
		text-align: center;
		margin: 120rpx auto;
	}
	.nickInput {
		margin: 0 20rpx;
		padding: 36rpx 28rpx;
		border-bottom: 1rpx solid #E6E6E6;
		display: flex;
		align-items: center;
		.nick-text {
			font-size: 28rpx;
			font-weight: 500;
			color: #333333;
			padding-right: 36rpx;
		}
		.nick {
			
		}
	}
</style>