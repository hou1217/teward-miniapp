<!-- components/audio-player.vue -->
<template>
  <!-- 无UI组件，通过方法调用控制 -->
</template>

<script>
const audioMap = {
  success: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/Right.wav',
  error: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/Wrong.wav',
  repeat: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/Repeat.wav',
  noFind: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/未找到售后单.mp3',
  registered:
    'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/已登记.mp3 这个是已登记的语音.mp3'
  // 更多场景...
}

export default {
  props: {
    scene: {
      // 场景标识
      type: String,
      default: ''
    },
    autoPlay: {
      // 是否自动播放
      type: Boolean,
      default: true
    },
    loop: {
      // 循环播放
      type: Boolean,
      default: false
    }
  },

  data() {
    return {
      innerAudio: null,
      currentUrl: ''
    }
  },

  watch: {
    scene: {
      immediate: true,
      handler(newVal) {
        this.loadAudio(newVal)
      }
    }
  },

  beforeDestroy() {
    this.destroy()
  },

  methods: {
    // 初始化音频实例
    initAudio() {
      this.innerAudio = uni.createInnerAudioContext()
      this.innerAudio.loop = this.loop

      // 事件监听
      this.innerAudio.onPlay(() => {
        this.$emit('play', this.scene)
      })

      this.innerAudio.onEnded(() => {
        this.$emit('end', this.scene)
      })

      this.innerAudio.onError(res => {
        console.error('播放失败:', res)
        this.$emit('error', res)
      })
    },

    // 加载音频资源
    loadAudio(scene) {
      if (!audioMap[scene]) {
        this.$emit('error', '未定义的音频场景')
        return
      }

      this.currentUrl = audioMap[scene]
      if (this.autoPlay) this.play()
    },

    // 公开控制方法
    play() {
      if (!this.innerAudio) this.initAudio()
      console.log(this.currentUrl, '音频资源')
      this.innerAudio.src = this.currentUrl
      this.innerAudio.play()
    },

    pause() {
      this.innerAudio?.pause()
    },

    stop() {
      this.innerAudio?.stop()
      this.destroy()
    },

    // 释放资源
    destroy() {
      this.innerAudio?.destroy()
      this.innerAudio = null
    }
  }
}
</script>
