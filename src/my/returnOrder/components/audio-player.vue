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
      isPlaying: false,
      tempFilePathMap: null,
      lowIos: false
    }
  },

  watch: {
    scene: {
      immediate: true,
      handler(newVal) {
        // this.loadAudio(newVal)
      }
    }
  },

  beforeDestroy() {
    this.destroyAudio()
    uni.removeStorageSync('tempfileMap')
  },
  created() {
    this.initAudio()
    const savedTempFiles = uni.getStorageSync('tempfileMap')
    if (savedTempFiles) {
      this.tempFilePathMap = savedTempFiles
      this.lowIos = true
    } else {
      this.downLoadFile()
    }
  },
  methods: {
    downLoadFile() {
      const sourceKey = Object.keys(audioMap)
      const tempFilePathMap = {}
      let isSaved = false
      sourceKey.forEach(item => {
        uni.downloadFile({
          url: audioMap[item],
          success: res => {
            if (res.statusCode === 200) {
              const tempFilePath = res.tempFilePath
              // 将临时文件转存到应用持久化目录
              uni.getFileSystemManager().saveFile({
                tempFilePath,
                success: savedRes => {
                  const savedFilePath = savedRes.savedFilePath // 持久化路径
                  isSaved = !!savedFilePath
                  console.log('下载临时问价', savedFilePath)
                  tempFilePathMap[item] = savedFilePath
                }
              })
            }
          }
        })
      })
      if (!isSaved) return
      uni.setStorageSync('tempfileMap', tempFilePathMap)
      this.tempFilePathMap = tempFilePathMap
    },

    destroyAudio() {
      if (this.innerAudio) {
        this.innerAudio.stop()
        this.innerAudio.destroy()
        this.innerAudio = null
      }
      this.isPlaying = false
    },

    // 初始化音频实例
    initAudio() {
      this.innerAudio = uni.createInnerAudioContext()
      this.innerAudio.loop = this.loop

      // 事件监听
      this.innerAudio.onPlay(() => {
        this.isPlaying = true
        this.$emit('play', this.scene)
      })

      this.innerAudio.onEnded(() => {
        this.isPlaying = false
        this.$emit('end', this.scene)
      })

      this.innerAudio.onStop(() => {
        this.isPlaying = false
      })
      this.innerAudio.onEnded(() => {
        this.isPlaying = false
      })

      this.innerAudio.onError(res => {
        console.error('播放失败:', res)
        this.isPlaying = false

        this.$emit('error', res)
      })
    },

    // 加载音频资源
    loadAudio(scene) {
      if (!audioMap[scene]) {
        this.$emit('error', '未定义的音频场景')
        return
      }

      this.currentUrl = this.tempFilePathMap ? this.tempFilePathMap[scene] : audioMap[scene]

      if (this.autoPlay && !!this.currentUrl) this.play()
    },

    // 公开控制方法
    play() {
      if (!this.innerAudio) this.initAudio()
      this.innerAudio.src = this.currentUrl

      if (!this.innerAudio.paused || this.isPlaying) {
        this.innerAudio.stop() // 停止播放
        // 若需无缝重启，可先 seek(0) 再 play()
        this.innerAudio.seek(0) // 定位到开头
      }
      this.innerAudio.play()
    },

    pause() {
      if (this.innerAudio) {
        this.innerAudio.pause()
      }
    },

    stop() {
      if (this.innerAudio) {
        this.innerAudio.stop()
        this.destroy()
      }
    },

    // 释放资源
    destroy() {
      if (this.innerAudio) {
        this.innerAudio.destroy()
        this.innerAudio = null
      }
    }
  }
}
</script>
