<template>
  <view v-if="alertText" class="taobaoDownLine" @click="copyValueFun('https://vip.zto.com')">
    {{ alertText }}
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
import { copyValue } from '@/utils/util'
import { getPropertiesFromApollo } from '@/utils/service'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

export default {
  components: { PrivacyPop },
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
  font-size: 24rpx;
  color: #faad14;
  padding: 20rpx;
  box-sizing: border-box;
  background: #ffffff;
  line-height: 32rpx;
  background-color: rgba(250, 173, 20, 0.1);
}
</style>
