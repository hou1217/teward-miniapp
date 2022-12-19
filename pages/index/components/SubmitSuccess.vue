<template>
	<view style="position: relative;">
		<image src="https://fscdn.zto.com/fs21/M02/69/83/CgRRhWOgG7yAPEKhAAV6PIM77sU813.png"
			style="width: 561rpx;height: 447rpx;"></image>
		<image @tap="ensure" src="https://fscdn.zto.com/fs21/M00/69/B2/CgRRhWOgHImAa8ZoAACOyRNmwro324.png" class="button"></image>
	</view>
</template>

<script>
	export default {
		methods: {
			ensure() {
				this.$emit('close')
			}
		}
	}
</script>

<style scoped lang="scss">
	.button {
		width: 292rpx;
		height: 68rpx;
		position: relative;
		top: -120rpx;
		left: 135rpx;
	}
</style>
