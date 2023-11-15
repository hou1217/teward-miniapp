<template>
  <block>
    <view v-if="orderDetail && orderDetail.status === 1 && daoTime" class="count-time">
      <text>{{ daoTime }}</text>
      <text>后订单自动关闭</text>
    </view>
  </block>
</template>
<script>
import dayjs from 'dayjs'

export default {
  name: 'headTime',
  props: {
    orderDetail: {
      type: Object,
      default() {
        return {}
      }
    },
    // eslint-disable-next-line
    isSwitch: { type: String | Object }
  },
  data() {
    return {
      timer: null,
      daoTime: null
    }
  },
  computed: {},
  watch: {
    orderDetail(newVal, oldVal) {
      // console.log('---newVal.status:', newVal.status)
      if (newVal.status !== 1) {
        this.timeUp()
      }
    }
  },
  beforeDestroy() {
    // console.log('-----beforeDestroy0:')
    clearInterval(this.timer)
  },
  methods: {
    startTimeData() {
      const that = this
      clearInterval(this.timer)
      that.timer = setInterval(() => {
        if (this.daoTime === '') {
          that.timeUp()
          this.$emit('reloadData')
          return
        }
        that.countDown()
      }, 1000)
    },
    timeUp() {
      clearInterval(this.timer)
      this.daoTime = ''
    },
    countDown() {
      const lastTime = this.orderDetail.lastTime || 0
      const lastDate = new Date(lastTime.replace(/-/g, '/')).getTime()
      const currentDate = new Date().getTime()
      let chaTime = lastDate - currentDate || 0
      // console.log('-----33:', chaTime)
      if (chaTime > 0) {
        if (chaTime > 15 * 60 * 1000) {
          chaTime = 15 * 60 * 1000
        }
        this.daoTime = this.formatDuring(chaTime)
      } else {
        this.timeUp()
        this.startTimeData()
      }
    },
    formatDuring(mss) {
      // var days = parseInt(mss / (1000 * 60 * 60 * 24))
      let hours = parseInt((mss % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      if (hours < 10) {
        hours = `0${hours}`
      }
      let minutes = parseInt((mss % (1000 * 60 * 60)) / (1000 * 60))
      if (minutes < 10) {
        minutes = `0${minutes}`
      }
      let seconds = parseInt((mss % (1000 * 60)) / 1000)
      if (seconds < 10) {
        seconds = `0${seconds}`
      }
      const time = `${hours}:${minutes}:${seconds}`
      return time
    }
  }
}
</script>

<style lang="scss" scoped>
.count-time {
  width: 750rpx;
  height: 60rpx;
  background: #fdeaeb;
  font-family: PingFang SC;
  font-size: 28rpx;
  line-height: 60rpx;
  text-align: center;
  color: #1f2835;
  animation: animate-stripes 0.25s linear 0s 1;
}
@keyframes animate-stripes {
  0% {
    height: 0;
  }
  25% {
    height: 15rpx;
  }
  50% {
    height: 30rpx;
  }
  75% {
    height: 45rpx;
  }
  100% {
    height: 60rpx;
  }
}
</style>
