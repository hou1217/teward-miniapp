<template>
  <block>
    <van-popup :show="visible" borderStyle="background-color: transparent; border-radius: 15rpx;">
      <view class="title">填写收件地址</view>
      <form>
        <view class="form-wrapper">
          <view class="form-item">
            <text class="form-title">姓名</text>
            <input v-model="form.name" maxlength="50" class="form-input" />
          </view>
          <view class="form-item">
            <text class="form-title">电话</text>
            <input v-model="form.phone" class="form-input" />
          </view>
          <view class="form-item">
            <text class="form-title">省市区</text>
            <input
              disabled
              placeholder-class="place-holder"
              placeholder="请选择省-市-区"
              :value="region"
              class="form-input"
              @tap.stop.prevent="selectRegion"
            />
          </view>
          <view class="form-item">
            <text class="form-title">详细地址</text>
            <textarea v-model="form.detail" class="form-input-multi" />
          </view>
          <view class="form-buttons">
            <image
              src="https://fscdn.zto.com/fs21/M03/65/7D/CgRRhWOgCIGAVks7AABjnvZcmNQ359.png"
              style="width: 191rpx;height: 68rpx;"
              @tap="close"
            ></image>
            <image
              src="https://fscdn.zto.com/fs21/M01/65/7D/CgRRhWOgCIKAaayBAABfugFVFm4763.png"
              style="width: 191rpx;height: 68rpx;"
              @tap="formSubmit"
            ></image>
          </view>
        </view>
      </form>
    </van-popup>
    <region ref="regionRef" class="region" :region-txt="region" @confirmDate="confirmRegion" />
  </block>
</template>

<script>
import region from '@/components/region/region'
import vanPopup from '@/components/popup/index'
import { addAddressApi } from '@/api/address'

const app = getApp()
export default {
  components: {
    region,
    vanPopup
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      form: {
        name: '',
        phone: '',
        province: '',
        city: '',
        country: '',
        detail: ''
      }
    }
  },
  computed: {
    region() {
      const { province, city, country } = this.form
      if (!province || !city || !country) return ''
      return `${province}-${city}-${country}`
    }
  },
  methods: {
    async formSubmit(e) {
      if (!this.validateSubmit()) return

      try {
        app.globalData.zcatTrack('弹窗-提交地址-点击')
        const res = await addAddressApi(this.form)
        console.log(this.form, res)
        const { status, message: title } = res ?? {}
        if (status) {
          this.close()
          this.$emit('success')
        } else {
          uni.showToast({
            title,
            icon: 'none',
            mask: true
          })
        }
      } catch (e) {
        uni.showToast({
          title: '网络失败',
          icon: 'none',
          mask: true
        })
      }
    },
    selectRegion() {
      this.$refs.regionRef.showRegion()
    },
    confirmRegion() {
      const region = this.$refs.regionRef.$data
      const province = region.provinceList[region.regionIndex[0]].text
      const city = region.cityList[region.regionIndex[1]].text
      const country = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]].text : ''
      this.form = {
        ...this.form,
        province,
        city,
        country
      }
      this.$refs.regionRef.hideRegion()
    },

    close() {
      console.log('update v false')
      this.$emit('update:visible', false)
    },
    validateSubmit() {
      const { name, phone, detail } = this.form ?? {}
      if (!name?.length) {
        uni.showToast({
          title: '姓名不能为空',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (!phone?.length) {
        uni.showToast({
          title: '电话不能为空',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (!this.region?.length) {
        uni.showToast({
          title: '省市区不能为空',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (!detail?.length) {
        uni.showToast({
          title: '详细地址不能为空',
          icon: 'none',
          mask: true
        })
        return false
      }
      return true
    }
  }
}
</script>

<style scoped lang="scss">
.region {
  ::v-deep .custom-picker {
    z-index: 1000;
  }
}

.title {
  width: 561rpx;
  text-align: center;
  padding: 30rpx 0;
  background: -webkit-linear-gradient(top, #ff7808, #fd5420);
  color: white;
}

.form {
  &-wrapper {
    background-color: #fdf6da;
  }

  &-item {
    display: flex;
    padding: 20rpx 69rpx 0rpx 69rpx;
  }

  &-title {
    color: black;
    font-size: 25rpx;
    margin-right: 15rpx;
    width: 100rpx;
    text-align: right;
    line-height: 50rpx;
  }

  &-input {
    border: 1rpx solid #333;
    flex: 1;

    &-multi {
      border: 1rpx solid #333;
      height: 100rpx;
      flex: 1;
      width: 100%;
    }
  }

  &-buttons {
    padding: 40rpx;
    justify-content: space-evenly;
    display: flex;
  }
}
</style>
