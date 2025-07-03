<template>
  <view class="box">
    <!--#ifdef MP-WEIXIN -->
    <view class="imgIcon"></view>
    <view class="tips">请点击按钮完成操作验证</view>
    <basic
      :captchaReload="captchaReload"
      :captchaShow="captchaShow"
      :options="options"
      @success="captchaSuccess"
      @hide="captchaHide"
    />
    <view class="btn" @tap="sendMessage">安全验证</view>
    <!--#endif -->
  </view>
</template>

<script>
// import api from '@/api/index'
import WxmpRsa from 'wxmp-rsa'
import { mapState } from 'vuex'
import { showTip, getPlatform } from '@/utils/util'
import { env } from '@/config/env'

const rsa = new WxmpRsa()

export default {
  data() {
    return {
      platform: getPlatform(),
      options: {
        appId: 'c32aafe803e3ae5bddf0533c83e16645',
        style: 'popup'
      },
      captchaReload: false,
      captchaShow: false,
      verify_id: 0,
      trigger: ''
    }
  },
  computed: {
    ...mapState({
      challengeData: state => state.basicInfo.challengeData
    })
  },
  onReady() {
    // this.sendMessage();
  },
  onLoad(query) {
    const trigger = query.trigger
    console.log(trigger)
    if (trigger === 'manual') {
      // 主动触发
      this.trigger = 'manual'
    } else {
      // 非主动触发
    }
  },
  methods: {
    // 验证码成功回调
    captchaSuccess(data) {
      const _this = this
      const { platform, verify_id } = this
      const pubKey =
        '-----BEGIN PUBLIC KEY-----\n' +
        'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDLR0yk+V/HBBr8RXfENrwI17YX\n' +
        'xG0ZRjkDU8Es8I57vBbnkETp2/NwfO5KFhbHzLPKyYQkeFOiKVKt9+6SyQz/KpI2\n' +
        '4TIRQRuB0qO6gm4GG5zmnehewgXoLYM9UFMzSj4PYefUDcTPnpKQjaGYFZ+owlTN\n' +
        'uJ6sbCDmWKoKgb+KpwIDAQAB\n' +
        '-----END PUBLIC KEY-----\n'
      const timestamp = Date.now()
      rsa.setPublicKey(pubKey)
      const sign = encodeURIComponent(rsa.encryptLong(`event_type=login&timestamp=${timestamp}&verify_id=${verify_id}`))
      console.log(verify_id, sign)
      let query = `?verify_id=${verify_id}&sign=${sign}`
      query += `&dx_token=${encodeURIComponent(platform === 'weixin' ? data.detail : data.detail.__args__[0])}`

      uni.request({
        url: `https://riskctrl.zto.com//verify-api/v1/verify${query}`,
        method: 'GET',
        success: res => {
          if (res.data.verify_result === 'success') {
            // 风控校验的接口
            _this.captchaShow = false
            _this.captchaReload = false
            if (this.trigger === 'manual') {
              console.log('主动')
              uni.$emit('getVerifyId', {
                result: 'success',
                verify_id,
                msg: '验证成功'
              })
            } else {
              _this.submit()
            }
          } else {
            uni.$emit('getVerifyId', {
              result: 'failed',
              msg: '验证失败'
            })
          }
        }
      })
    },

    submit() {
      const { verify_id, challengeData } = this
      uni.request({
        url:
          env.env !== 'pro' && env.env !== 'pre'
            ? 'https://euas.test.ztosys.com/euas/v1/gateway/submit'
            : 'https://euas.zto.com/euas/v1/gateway/submit',
        method: 'POST',
        data: {
          risk_ticket: challengeData.risk_ticket,
          challenge: challengeData.challenge_type,
          ticket: `${challengeData.challenge_type}:${verify_id}`
        },
        success: res => {
          if (res.data.code === 'S200') {
            uni.navigateBack()
            uni.$emit('submitStatus', true)
          } else {
            showTip('验证失败')
            setTimeout(() => {
              uni.navigateBack()
            }, 1500)
          }
        },
        fail: res => {
          if (res.code === 'S200') {
            uni.navigateBack()
            uni.$emit('submitStatus', true)
          } else {
            showTip('验证失败')
            setTimeout(() => {
              uni.navigateBack()
            }, 1500)
          }
        }
      })
      // api
      //   .verifyGet({
      //     data: {
      //       risk_ticket: challengeData.risk_ticket,
      //       challenge: challengeData.challenge_type,
      //       ticket: `${challengeData.challenge_type}:${verify_id}`,
      //     },
      //   })
      //   .then((res) => {
      //     if (res.code === "S200") {
      //       uni.navigateBack();
      //       uni.$emit("submitStatus", true);
      //     } else {
      //       showTip("验证失败");
      //       setTimeout(() => {
      //         uni.navigateBack();
      //       }, 1500);
      //     }
      //   })
      //   .catch((res) => {
      //     if (res.code === "S200") {
      //       uni.navigateBack();
      //       uni.$emit("submitStatus", true);
      //     } else {
      //       showTip("验证失败");
      //       setTimeout(() => {
      //         uni.navigateBack();
      //       }, 1500);
      //     }
      //   });
    },

    // 验证码关闭回调
    captchaHide() {
      this.captchaShow = false
      this.captchaReload = false
    },
    // 点击发送验证码按钮
    sendMessage() {
      const _this = this
      uni.request({
        url: 'https://riskctrl.zto.com//verify-api/v1/pre-verify',
        method: 'GET',
        success: res => {
          if (res.data.verify.need_verify === 1) {
            _this.verify_id = res.data.verify.verify_id
            _this.captchaReload = true
            _this.captchaShow = true
            // uni.$emit('submitStatus', true)
          } else {
            // 暂无需做任何动作
            // console.log('不需要滑块验证，直接调用短信验证码接口')
          }
        }
      })
      // api
      //   .verifyCheck({
      //     data: {
      //       appid: "wxd77bbc8611e5c9ca", // 安全风控微信小程序appid
      //       event_type: "login",
      //     },
      //   })
      //   .then((res) => {
      //     // 需要滑块验证
      //     if (res.verify.need_verify === 1) {
      //       _this.verify_id = res.verify.verify_id;
      //       _this.captchaReload = true;
      //       _this.captchaShow = true;
      //       uni.$emit("submitStatus", true);
      //     } else {
      //       // 暂无需做任何动作
      //       // console.log('不需要滑块验证，直接调用短信验证码接口')
      //     }
      //   });
    }
  }
}
</script>

<style scoped>
.box {
  background: #f1f3f7;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.tips {
  color: #666;
  font-size: 26rpx;
  margin-bottom: 50rpx;
}

.imgIcon {
  width: 750rpx;
  height: 505rpx;
  background: url('https://fscdn.zto.com/fs8/M03/26/BA/CgRUnWVujrmABPCLAAGH4bICkuM474.png');
  background-size: 100%;
  margin-bottom: 50rpx;
}

.btn {
  margin: 0 auto;
  width: 500rpx;
  height: 96rpx;
  line-height: 96rpx;
  text-align: center;
  color: #fff;
  font-size: 34rpx;
  background: linear-gradient(90deg, #3b95fa 0%, #0279ff 100%);
  border-radius: 48px;
}
</style>
