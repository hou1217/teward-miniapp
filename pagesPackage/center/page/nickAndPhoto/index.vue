<template>
	<view class="nick-and-photo">
		<!-- 头像 -->
		<button class="avatar-btn" open-type="chooseAvatar" @chooseavatar="bindchooseavatar">
			<image mode="scaleToFill" class="avatar" :src="wxUser.avatarUrl"></image>
		</button>
		<input v-model="wxUser.nickName" @blur="getNick" @input="getNick" placeholder="请输入昵称" type="nickname" />
		<view @tap="save">保存</view>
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
	.avatar-btn {
		width: 100rpx;
		height: 100rpx;
		border-radius: 50%;
		padding: 0;
		.avatar {
			width: 100rpx;
			height: 100rpx;
			border-radius: 50%;
		}
	}
</style>