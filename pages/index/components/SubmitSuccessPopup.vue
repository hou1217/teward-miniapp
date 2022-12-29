<template>
	<van-popup :show="visible" borderStyle="background-color: transparent; border-radius: 15rpx;">
		<view style="position: relative;">
			<image src="https://fscdn.zto.com/fs41/M02/4E/AD/CgRReWOtaFGAFcONAAUqYmc5UvI550.png"
				style="width: 561rpx;height: 447rpx;"></image>
			<image @tap="ensure" src="https://fscdn.zto.com/fs21/M00/69/B2/CgRRhWOgHImAa8ZoAACOyRNmwro324.png"
				class="button"></image>
		</view>
	</van-popup>
</template>

<script>
	import vanPopup from '../../../components/popup/index';
	export default {
		props: {
			visible: {
				type: Boolean,
				default: false
			}
		},
		components: {
			vanPopup
		},
		methods: {
			ensure() {
				this.$emit('ensure')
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
