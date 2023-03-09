<template>
  <view></view>
</template>

<script>
export default {
  data() {
    return {}
  },
  onLoad() {
    uni.showLoading({ title: '加载中' })
    console.log('跳转')
    uni.redirectTo({
      url: '/pagesPackage/center/page/buySheet/buySheet'
    })
  }
}
</script>
