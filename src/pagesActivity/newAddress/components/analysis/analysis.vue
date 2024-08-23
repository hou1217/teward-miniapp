<template>
  <block>
    <!-- 地址解析 -->
    <view class="analysis">
      <view class="analysis-wrap">
        <view class="analysis-wrap-cont">
          <view class="analysis-wrap-text" @tap.stop>
            <view
              v-if="!isFocus"
              name="textAnalysis"
              :class="[analysisAddress ? 'analysis-wrap-textarea' : 'placeholder']"
              @tap="foucsTextarea"
              >{{ analysisAddress ? analysisAddress : placeholderTxtStr }}
            </view>
            <textarea
              v-else
              v-model="analysisAddress"
              name="textareaAnalysis"
              placeholder-class="placeholder"
              placeholder-style="color:#C2C4C8;"
              class="analysis-wrap-textarea"
              :placeholder="placeholderTxtStr"
              :show-confirm-bar="false"
              :focus="isFocus"
              :show-count="false"
              adjust-position="true"
              cursor-spacing="40"
              @input="inputTextarea"
              @blur="blurTextarea"
            ></textarea>
          </view>
        </view>
        <view class="analysis-wrap-operation">
          <view class="btn-left">
            <view name="btnPicAnalysis" class="btn-img" @tap="picAnalysis">
              <image
                class="btn-img-icon"
                src="https://fscdn.zto.com/fs41/M05/67/D6/CgRReWTcfZGAItAEAAALaoXwMPs988.png"
                mode=""
              />
              <text>图片识别</text>
            </view>
            <view name="btnAnalysis" class="analysis-btn" @tap="pasteAndAnalysis">
              <text>粘贴并识别</text>
            </view>
          </view>
          <view v-if="analysisAddress" class="btn-right">
            <view class="inner-wrap" @tap.stop="clearInput">清空</view>
            <view
              name="btnAnalysis"
              :class="['analysis-btn', { 'analysis-btn-active': analysisAddress }]"
              @tap="handleAnalysis"
              >解析</view
            >
          </view>
        </view>
      </view>
    </view>
  </block>
</template>
<script>
import { getPlatform } from '@/utils/compatible'
import { batchAnalysisAddressEnhancedApi } from '@/api/address'

export default {
  name: 'analysis',
  components: {},
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    // eslint-disable-next-line
    value: {
      type: [String, Number]
    },
    isSender: {
      type: Boolean,
      default: false
    }
  },
  data() {
    const platform = getPlatform()
    return {
      placeholderTxt: '',
      isFocus: false, // 切换(tx)
      recorder: null,
      platform,
      analysisAddress: ''
    }
  },
  computed: {
    placeholderTxtStr() {
      return this.isSender ? '请粘贴整段文字，自动识别寄件人信息' : '请粘贴整段文字，自动识别收件人信息'
    }
  },
  watch: {
    value: {
      handler(val) {
        this.$nextTick(() => {
          this.analysisAddress = val
        })
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {},

  methods: {
    pasteAndAnalysis() {
      uni.getClipboardData({
        success: copyText => {
          console.log('copyText', copyText)
          this.analysisAddress = copyText.data
          this.$emit('input', copyText.data)
          this.handleAnalysis()
        },
        fail: err => {
          console.log(err)
        }
      })
    },
    // 清除 缓存中 图片识别解析出来的地址信息
    clearSimgAnsAddress() {
      this.clearInput()
    },
    // 失去焦点
    blurTextarea(e) {
      var val = e.detail.value
      // 排除 清空 时触发此事件
      if (this.isFocus) {
        this.isFocus = false
        this.analysisAddress = val
        this.$emit('input', val)
      }
    },
    foucsTextarea() {
      setTimeout(() => {
        this.isFocus = true
      }, 300)
    },
    // 输入
    inputTextarea(e) {
      var val = e.detail.value
      setTimeout(() => {
        this.analysisAddress = val
      }, 0)
      this.$emit('input', val)
    },

    // 清空 地址解析 输入框
    clearInput() {
      if (this.analysisAddress) {
        this.isFocus = false
        this.analysisAddress = ''
      }
    },
    picAnalysis() {
      this.$emit('picAnalysis')
    },
    handleAnalysis() {
      this.$emit('handleAnalysis')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';

.analysis {
  position: relative;
  height: auto;
  margin-bottom: 20rpx;
  width: 100%;
  box-sizing: border-box;

  .analysis-tip {
    height: 70rpx;
    background: #469dfe;
    border-radius: 0;
    border-top-left-radius: 20rpx;
    border-top-right-radius: 20rpx;
    padding-bottom: 20rpx;
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 22rpx;
    color: #fff;
  }

  .analysis-wrap {
    background: #fff;
    padding: 20rpx 0;
    width: 100%;
    box-sizing: border-box;
    // box-shadow: 0 4rpx 12rpx 0 rgba(0, 0, 0, 0.08);
    border-radius: 20rpx;

    .analysis-wrap-cont {
      display: flex;
      align-items: flex-start;
    }

    .analysis-wrap-text {
      flex: 1;
      padding: 0 28rpx;
    }

    /* textarea */
    .analysis-wrap-textarea {
      width: 100%;
      height: 180rpx;
      box-sizing: border-box;
      font-size: 28rpx;
      line-height: 36rpx;
      font-weight: normal;
      color: $--color-button-weak !important;
      padding: 0;
      word-break: break-all;
      border: none;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }

    .placeholder {
      height: 180rpx;
      color: $--color-text-disabled !important;
      font-size: 28rpx;
      line-height: 36rpx;
    }

    /* 按钮 */
    .analysis-wrap-operation {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 15rpx;
      padding: 0 28rpx 0 28rpx;
      height: 54rpx;
      box-sizing: border-box;

      /* 图片识别 */
      .btn-left {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        .analysis-btn {
          height: 56rpx;
          font-size: 28rpx;
          box-sizing: border-box;
          border: 2rpx solid $--color-border-light;
          color: $--color-button-weak;
          text-align: center;
          line-height: 52rpx;
          border-radius: 44rpx;
          box-sizing: border-box;
          padding: 0 20rpx;
        }
        .btn-img {
          width: 160rpx;
          height: 50rpx;
          box-sizing: border-box;
          font-size: 28rpx;
          color: $--color-text-secondarys;
          display: flex;
          align-items: center;

          .btn-img-icon {
            width: 28rpx;
            height: 28rpx;
            margin-right: 8rpx;
          }

          &.btn-audio {
            margin-left: 20rpx;
          }
        }
      }

      /* 识别解析 */
      .btn-right {
        font-size: 28rpx;
        display: flex;
        justify-content: space-between;
        align-items: center;
        .inner-wrap {
          width: 131rpx;
          height: 56rpx;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 28rpx;
          color: $--color-primary;
        }
        .analysis-btn {
          width: 152rpx;
          height: 56rpx;
          font-size: 28rpx;
          box-sizing: border-box;
          border: 2rpx solid $--color-border-light;
          color: $--color-button-weak;
          text-align: center;
          line-height: 52rpx;
          border-radius: 44rpx;
          box-sizing: border-box;
          padding: 0 20rpx;

          &.analysis-btn-active {
            opacity: 1;
          }
        }
      }
    }
  }
}

.dialog-guide-content {
  padding: 30rpx 40rpx;
  font-weight: bold;
  font-size: 32rpx;
  line-height: 46rpx;
  color: #333;
  text-align: center;
}
</style>
