<template>
  <view class="z-zto-form" :style="{backgroundColor: backgroundColor}">
	  <slot></slot>
  </view>
</template>

<script>
export default {
  name: 'zZtoForm',
  props: {
    backgroundColor: {
      type: String,
      default: '#ffffff'
    }
  },
  data() {
    return {
      
    }
  },
  watch: {
    
  },
  created() {
    
  },
  methods: {
    
  }
}
</script>
<style lang="scss" scoped>
	.z-zto-form {
		margin: 20rpx;
		border-radius: 24rpx;
	}
</style>
