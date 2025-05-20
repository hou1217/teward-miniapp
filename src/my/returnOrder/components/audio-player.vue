<!-- components/audio-player.vue -->
<template>
  <!-- 无UI组件，通过方法调用控制 -->
</template>

<script>
const audioMap = {
  success: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/登记成功.mp3',
  error: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/Wrong.wav',
  repeat: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/Repeat.wav',
  noFind: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/未找到售后单.mp3',
  registered: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/已登记.mp3'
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
      currentUrl: '',
      tempFilePathMap: null,
      lowIos: false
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
    this.destroyAudio()
  },
  created() {
    const savedTempFiles = uni.getStorageSync('tempfileMap')
    if (savedTempFiles) {
      this.tempFilePathMap = savedTempFiles
      this.lowIos = true
    }
  },
  methods: {
    destroyAudio() {
      if (this.innerAudio) {
        this.innerAudio.stop()
        this.innerAudio.destroy()
        this.innerAudio = null
      }
    },

    // 初始化音频实例
    initAudio() {
      this.destroyAudio()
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
        console.error('播放失败:')
        if (res.errCode === -1) {
          this.lowIos = true
          const sourceKey = Object.keys(audioMap)
          const tempFilePathMap = {}
          sourceKey.forEach(item => {
            uni.downloadFile({
              url: audioMap[item],
              success: ({ tempFilePath }) => {
                console.log('下载临时问价', tempFilePath)
                tempFilePathMap[item] = tempFilePath
              }
            })
          })
          uni.setStorageSync('tempfileMap', tempFilePathMap)
          this.tempFilePathMap = tempFilePathMap
        }
        this.$emit('error', res)
      })
    },

    // 加载音频资源
    loadAudio(scene) {
      if (!audioMap[scene]) {
        this.$emit('error', '未定义的音频场景')
        return
      }
      if (this.lowIos) {
        this.currentUrl = this.tempFilePathMap[scene]
      } else {
        this.currentUrl = audioMap[scene]
      }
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
