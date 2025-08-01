<template>
  <view v-if="alertText" class="taobaoDownLine" @click="copyValueFun('https://vip.zto.com')">
    {{ alertText }}
  </view>
</template>

<script>
import { copyValue } from '@/utils/util'
import { getPropertiesFromApollo } from '@/api/userInfo'

export default {
  components: {},
  data() {
    return {
      alertText: ''
    }
  },
  created() {
    this.geOptions()
  },
  methods: {
    copyValueFun(value) {
      copyValue(value)
    },
    geOptions() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.printTips'
      }).then(res => {
        if (res.status) {
          this.alertText = res.result || ''
        } else {
          this.alertText = ''
        }
      })
    }
  }
}
</script>
<style scoped>
.taobaoDownLine {
  font-size: 22rpx;
  color: #ff8c00;
  padding: 12rpx 24rpx;
  box-sizing: border-box;
  background: #fff5e6;
  line-height: 32rpx;
}
</style>
