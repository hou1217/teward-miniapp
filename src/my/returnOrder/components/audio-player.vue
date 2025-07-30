<!-- eslint-disable vue/valid-template-root -->
<template> </template>
<script>
const audioMap = {
  success: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/登记成功.mp3',
  error: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/Wrong.wav',
  repeat: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/Repeat.wav',
  noFind: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/未找到售后单.mp3',
  registered: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/已登记.mp3',
  noGoods: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/未匹配到商品.mp3',
  verifyGoods: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/语音文件/请核验商品.mp3'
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
      tempFilePathMap: null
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
  },
  created() {
    this.initAudio()
    const savedTempFiles = uni.getStorageSync('tempfileMap')

    if (savedTempFiles && typeof savedTempFiles === 'object' && Object.keys(savedTempFiles).length != 0) {
      this.getSavedFileSuccess(savedTempFiles).then(res => {
        if (res) {
          this.tempFilePathMap = savedTempFiles
        } else {
          this.downLoadFile()
        }
      })
    } else {
      this.downLoadFile()
    }
  },
  methods: {
    async getSavedFileSuccess(tempFilePathMap) {
      const sourceKey = Object.keys(audioMap)
      let successNum = 0
      for (const item of sourceKey) {
        try {
          // eslint-disable-next-line no-await-in-loop
          const downRes = await new Promise((resolve, reject) => {
            uni.getFileSystemManager().getFileInfo({
              filePath: tempFilePathMap[item],
              success: resolve,
              fail: reject
            })
          })
          if (downRes) {
            successNum += 1
          }
          console.log(downRes, '查询保存')
        } catch (error) {
          console.error('下载或保存失败:', item)
        }
      }
      return successNum === 7
    },
    async downLoadFile() {
      const sourceKey = Object.keys(audioMap)
      const tempFilePathMap = {}

      for (const item of sourceKey) {
        try {
          // eslint-disable-next-line no-await-in-loop
          const downloadRes = await new Promise((resolve, reject) => {
            uni.downloadFile({
              url: audioMap[item],
              success: resolve,
              fail: reject
            })
          })

          if (downloadRes.statusCode === 200) {
            // eslint-disable-next-line no-await-in-loop
            const saveRes = await new Promise((resolve, reject) => {
              uni.getFileSystemManager().saveFile({
                tempFilePath: downloadRes.tempFilePath,
                success: resolve,
                fail: reject
              })
            })

            tempFilePathMap[item] = saveRes.savedFilePath
            console.log('文件已保存:', saveRes.savedFilePath)
          }
        } catch (error) {
          console.error('下载或保存失败:', item, error)
        }
      }

      uni.setStorageSync('tempfileMap', tempFilePathMap)
      this.tempFilePathMap = tempFilePathMap
      console.log('所有文件保存完成:', this.tempFilePathMap)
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

      this.currentUrl =
        this.tempFilePathMap && this.tempFilePathMap[scene] ? this.tempFilePathMap[scene] : audioMap[scene]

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
