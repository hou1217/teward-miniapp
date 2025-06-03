<template>
  <block>
    <view v-if="realList.length > 0 && from === 'newOrder'" class="realCount">剩余{{ realList.length }}个未实名</view>

    <view v-if="!isAuditing" class="tip">根据国家规定，寄件必须实名认证</view>

    <swiper class="realSwiper" previous-margin="20rpx" next-margin="40rpx">
      <swiper-item v-for="(item, index) in realList" :key="index" class="swiperItem">
        <view class="content">
          <view class="cell">
            <view class="field">
              <text class="label">姓名</text>
              <input
                v-model="item.name"
                class="input"
                :disabled="item.isRealName"
                :data-index="index"
                maxlength="32"
                placeholder-class="place-holder"
                placeholder="请输入真实姓名"
              />
            </view>
          </view>
          <view class="x-line" />

          <block v-if="item.isRealName">
            <view class="cell">
              <view class="field">
                <text class="label">手机号码</text>
                <input
                  class="input"
                  disabled
                  placeholder-class="place-holder"
                  :data-index="index"
                  placeholder="请输入手机号码"
                  :value="f.encryptMobile(item.mobileNumber)"
                />
              </view>
            </view>
            <view class="x-line" />
          </block>

          <picker
            mode="selector"
            :disabled="item.isRealName"
            :range="papers"
            :data-index="index"
            range-key="title"
            :value="item.papersIndex"
            @change.stop.prevent="selectPaper"
          >
            <view class="cell click">
              <view class="field">
                <text class="label">证件类型</text>
                <input
                  class="input"
                  disabled
                  placeholder-class="place-holder"
                  placeholder="请选择证件类型"
                  :value="papers[item.papersIndex].title"
                />
              </view>
              <image class="arrow" src="/static/pages/images/right-arrow.png" />
            </view>
          </picker>
          <view class="x-line" />

          <view class="cell">
            <view class="field">
              <text class="label">证件号码</text>
              <input
                v-model="item.numberOfId"
                class="input"
                :disabled="item.isRealName"
                :data-index="index"
                type="text"
                maxlength="32"
                placeholder-class="place-holder"
                placeholder="请输入证件号码"
              />
            </view>
          </view>
          <view class="x-line" />

          <view v-if="!isAuditing" class="cell click">
            <view class="field" @tap.stop.prevent="selectRegion(index)">
              <text class="label">省-市-区</text>
              <input
                class="input"
                disabled
                placeholder-class="place-holder"
                placeholder="请选择省-市-区"
                :value="item.region"
              />
            </view>
            <image
              class="location"
              src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/f63206c47bf54075bb9c68032aecf5f7.png"
              @tap.stop.prevent="location(index)"
            />
          </view>
          <view v-else class="cell click">
            <view class="field">
              <text class="label">省-市-区</text>
              <input
                class="input"
                disabled
                placeholder-class="place-holder"
                placeholder="请选择省-市-区"
                :value="item.region"
              />
            </view>
          </view>
          <view class="x-line" />

          <view class="cell">
            <view class="field">
              <text class="label">详细地址</text>
              <text v-if="isAuditing" class="addressText">{{ item.address }}</text>
              <input
                v-if="!isAuditing"
                v-model="item.address"
                class="input"
                placeholder-class="place-holder"
                :data-index="index"
                maxlength="96"
                placeholder="请输入详细地址"
              />
            </view>
          </view>
          <view class="x-line" />

          <!-- 同意协议 -->
          <view v-if="!isAuditing" class="agreement" @tap.stop.prevent="onAgree">
            <icon v-if="!agree" type="circle" size="15" />
            <icon v-if="agree" type="success" size="15" color="#0659EE" />
            <text>我已经阅读并同意</text>
            <text style="color: #0f92f4" @tap.stop.prevent="openAgreement">《隐私权政策》</text>
          </view>
          <!-- 同意协议 -->

          <!-- 提交 -->
          <view v-if="!isAuditing" class="submit click" @tap.stop.prevent="realName(item, index)">
            {{ from === 'newOrder' ? '确认实名' : '保存' }}
          </view>
        </view>
      </swiper-item>
    </swiper>
    <!-- 提交 -->

    <!-- 省市区选择 -->
    <region ref="regionRef" :region-txt="item.region" @confirmDate="confirmRegion" />
    <privacy-pop></privacy-pop>
    <!-- 省市区选择 -->
  </block>
</template>
<script module="f" lang="wxs" src="@/utils/filter.wxs"></script>
<script>
import region from '@/components/region/region'
import { queryDocumentConfigInfoApi } from '@/api/sheetRecharge'
import { personalRealName } from '@/utils/service'
import { updateCustomerUserInfo, getCustomerUserInfo } from '@/api/userInfo'
import { batchAnalysisAddressEnhancedApi } from '@/api/address'
import { isBlank, showTip } from '@/utils/util.js'
import { isEmpty } from '@/utils/lang'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

const app = getApp()
export default {
  components: {
    PrivacyPop,
    region
  },
  data() {
    return {
      isRealName: false,

      papers: [
        {
          pattern: '(^\\d{15}$)|(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)',
          value: '01',
          title: '居民身份证'
        },
        {
          pattern: '(^\\d{15}$)|(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)',
          value: '02',
          title: '临时居民身份证'
        },
        {
          pattern: '(^\\d{15}$)|(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)',
          value: '03',
          title: '户口薄'
        },
        {
          pattern: '(^\\d{15}$)|(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)',
          value: '04',
          title: '中国人民解放军军人身份证件'
        },
        {
          pattern: '(^\\d{15}$)|(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)',
          value: '05',
          title: '中国人民武装警察身份证件'
        },
        {
          pattern: '^(H|h|M|m)\\d{8,10}$',
          value: '06',
          title: '港澳居民来往内地通行证'
        },
        {
          pattern: '^\\d{8}$',
          value: '07',
          title: '台湾居民来往大陆通行证'
        },
        {
          pattern: '^[a-zA-Z0-9]{2,9}$',
          value: '08',
          title: '外国公民护照'
        },
        {
          pattern: '^[a-zA-Z]\\d{7,8}$',
          value: '09',
          title: '中国公民护照'
        },
        {
          pattern: '(^\\d{15}$)|(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)',
          value: '10',
          title: '港澳台居住证'
        },
        {
          pattern: '9(\\d{5})(\\d{4})(\\d{2})(\\d{2})(\\d{3})([0-9]|X|x)',
          value: '11',
          title: '外国人永久居留身份证'
        }
      ],

      papersIndex: 0,
      name: '',
      numberOfId: '',
      province: '',
      city: '',
      district: '',
      address: '',
      agree: false,
      isAuditing: false,
      from: '',
      realList: [],
      realListIndex: ''
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    if (options.from === 'auditing') {
      this.setData({
        isAuditing: true,
        from: options.from
      })
      uni.setNavigationBarTitle({
        title: '个人信息'
      })
    } else {
      this.setData({
        isAuditing: false,
        from: options.from
      })
      uni.setNavigationBarTitle({
        title: '实名认证'
      })
    }
    this.queryDocumentConfigInfo()

    if (options.from === 'newOrder') {
      this.setData({
        realList: JSON.parse(decodeURIComponent(options.realList))
      })
    }

    getCustomerUserInfo()
      .then(res => {
        if (res.status) {
          const isRealName = res.result.realName

          if (options.from !== 'newOrder') {
            this.setData({
              realList: [
                {
                  name: res.result.name,
                  province: res.result.prov,
                  city: res.result.city,
                  district: res.result.country,
                  mobileNumber: app.globalData.store.getters.mobile,
                  isRealName: isRealName,
                  address: res.result.address,
                  region:
                    res.result.prov && res.result.city && res.result.country
                      ? `${res.result.prov}-${res.result.city}-${res.result.country}`
                      : '请选择省-市-区',
                  numberOfId: res.result.certificateId,
                  papersIndex: parseInt(res.result.certificateType) - 1
                }
              ]
            })
            console.log(this.realList)
          }
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
      .catch(err => {
        console.warn('查询用户基础资料失败', err)
      })
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function() {},
  methods: {
    queryDocumentConfigInfo() {
      queryDocumentConfigInfoApi({})
        .then(res => {
          if (res.status) {
            const result = res.result && Array.isArray(res.result) ? res.result : []
            if (result.length > 0) {
              this.papers = result
            }
          }
        })
        .catch(err => {})
    },
    /**
     * 选择证件类型
     */
    selectPaper: function(e) {
      console.log('selectPaper', e)
      let realList = this.realList
      const index = e.currentTarget.dataset.index
      realList[index].papersIndex = e.detail.value
      this.setData({
        realList: realList
      })
    },

    /**
     * 选择省市区
     */
    selectRegion: function(index) {
      console.log(index)
      this.setData({
        realListIndex: index
      })

      if (!this.isAuditing) {
        this.$refs.regionRef && this.$refs.regionRef.showRegion()
      }
    },

    /**
     * 确定省市区选择
     */
    confirmRegion: function(e) {
      const region = this.$refs.regionRef ? this.$refs.regionRef.$data : undefined
      if (!region) return
      const province = region.provinceList[region.regionIndex[0]]['text']
      const city = region.cityList[region.regionIndex[1]]['text']
      const district = region.districtList[region.regionIndex[2]]
        ? region.districtList[region.regionIndex[2]]['text']
        : ''
      let realList = this.realList
      const index = this.realListIndex
      realList[index].region = `${province}-${city}-${district}`
      realList[index].province = province
      realList[index].city = city
      realList[index].district = district
      this.setData(
        {
          realList: realList
        },
        () => {
          this.$refs.regionRef && this.$refs.regionRef.hideRegion()
        }
      )
    },

    /**
     * 定位
     */
    location: function(index) {
      let realList = this.realList
      // const index = e.currentTarget.dataset.index;
      uni.chooseLocation({
        success: res => {
          batchAnalysisAddressEnhancedApi({
            text: res.address
          })
            .then(res => {
              if (res.status && res.result && Array.isArray(res.result) && res.result.length > 0) {
                const temp = res.result[0]
                console.log(temp)

                if (temp.province && temp.city && temp.district) {
                  realList[index].region = `${temp.province}-${temp.city}-${temp.district}`
                } else {
                  realList[index].region = '请选择省-市-区'
                }

                realList[index].province = temp.province
                realList[index].city = temp.city
                realList[index].district = temp.district
                realList[index].address = temp.address
                this.setData({
                  realList: realList
                })
              }
            })
            .catch(err => {
              uni.showToast({
                title: '定位失败，请重试',
                icon: 'none',
                mask: true
              })
              console.warn('智能解析失败', err)
            })
        }
      })
    },

    /**
     * 监听用户输入姓名
     */
    listenName: function(e) {
      let realList = this.realList
      const index = e.currentTarget.dataset.index
      realList[index].name = e.detail.value
      this.setData({
        realList: realList
      })
    },

    /**
     * 监听用户输入证件号码
     */
    listenIdNumber: function(e) {
      let realList = this.realList
      const index = e.currentTarget.dataset.index
      realList[index].numberOfId = e.detail.value
      this.setData({
        realList: realList
      })
    },

    /**
     * 监听用户输入详细地址
     */
    listenAddress: function(e) {
      let realList = this.realList
      const index = e.currentTarget.dataset.index
      realList[index].address = e.detail.value
      this.setData({
        realList: realList
      })
    },

    /**
     * 同意用户协议
     */
    onAgree: function() {
      this.setData({
        agree: !this.agree
      })
    },

    /**
     * 打开协议
     */
    openAgreement: function() {
      uni.navigateTo({
        url: './doc/doc'
      })
    },

    /**
     * 实名认证
     */
    realName: function(item, index) {
      // console.log(e.currentTarget.dataset.item);

      if (!this.agree) {
        showTip('请先同意《隐私权政策》', '', 2000)
        return
      }
      if (isBlank(item.name)) {
        showTip('姓名长度为1~32位', '', 2000)
        return
      }
      let realList = this.realList

      if (
        item.papersIndex == null ||
        item.papersIndex === '' ||
        item.papersIndex === 'undefined' ||
        item.papersIndex > 10 ||
        item.papersIndex < 0
      ) {
        showTip('请选择证件类型', '', 2000)
        return
      }
      console.log('papersIndex===>', item.papersIndex)
      const cardItem = this.papers[item.papersIndex]
      console.log('cardItem===>', cardItem)
      const zes = cardItem.pattern
      const reg = new RegExp(zes, 'gi')
      const credFlag = reg.exec(item.numberOfId)
      if (!credFlag) {
        showTip('证件号校验失败', '', 2000)
        return
      }

      if (isEmpty(item.address)) {
        showTip('详细地址长度为1~96位', '', 2000)
        return
      }

      // if (item.papersIndex == 0 && !item.isRealName) {
      //   if (!isIdCard(item.numberOfId)) {
      //     uni.showToast({
      //       title: '身份证号码格式有误',
      //       icon: 'none',
      //       mask: true
      //     })
      //     return
      //   }
      // }

      uni.showLoading({
        title: '处理中...',
        mask: true
      })

      if (this.from === 'newOrder') {
        personalRealName({
          request: JSON.stringify({
            name: item.name,
            typeOfId: this.papers[item.papersIndex]?.value,
            numberOfId: item.numberOfId,
            mobileNumber: item.mobileNumber,
            phone: '',
            province: item.province,
            city: item.city,
            county: item.district,
            address: item.address
          })
        })
          .then(res => {
            uni.hideLoading()

            if (res.status) {
              if (realList.length > 1) {
                uni.showToast({
                  title: res.message,
                  icon: 'none',
                  mask: true
                })
                realList.splice(index, 1)
                this.setData({
                  realList: realList
                })
              } else {
                uni.showModal({
                  title: '温馨提示',
                  content: '实名认证完成，是否继续打印订单',
                  cancelText: '暂不打印',
                  confirmText: '继续打印',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success: function(res) {
                    uni.hideLoading()

                    if (res.confirm) {
                      uni.switchTab({
                        url: '/pages/printing/printing'
                      })
                    } else if (res.cancel) {
                      uni.switchTab({
                        url: '/pages/index/index'
                      })
                    }
                  }
                })
              }
            } else {
              uni.showToast({
                title: res.message,
                icon: 'none',
                mask: true
              })
            }
          })
          .catch(err => {
            console.warn('实名认证出错', err)
          })
        return
      }

      updateCustomerUserInfo({
        request: JSON.stringify({
          realName: item.name,
          certificateType: this.papers[item.papersIndex]?.value,
          certificateId: item.isRealName ? null : item.numberOfId,
          prov: item.province,
          city: item.city,
          country: item.district,
          address: item.address
        })
      })
        .then(res => {
          uni.hideLoading()

          if (res.status) {
            uni.navigateBack({
              delta: 1
            })
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          console.warn('实名认证出错', err)
        })
    }
  }
}
</script>
<style>
.tip {
  display: flex;
  align-items: center;
  height: 88rpx;
  padding-left: 30rpx;
  color: #ff8a00;
  font-size: 28rpx;
}

.realCount {
  padding-left: 30rpx;
  font-size: 30rpx;
  color: #666;
  margin-top: 40rpx;
}

.content {
  box-shadow: 0 0 8rpx 0 #e6e6e6;
  background: #fff;
  padding-bottom: 30rpx;
  border-radius: 8rpx;
}

.cell {
  padding: 0 30rpx;
  height: 94rpx;
  display: flex;
  align-items: center;
}

.field {
  display: flex;
  align-items: center;
  flex: 1;
}

.label {
  width: 130rpx;
  color: #666;
  font-size: 30rpx;
  margin-right: 60rpx;
  text-align-last: justify;
}

.place-holder {
  color: #999;
  font-size: 28rpx;
}

.input {
  color: #333;
  font-size: 30rpx;
  flex: 1;
}

.agreement {
  margin: 40rpx 0 0 30rpx;
  display: flex;
  align-items: center;
}

.agreement text {
  font-size: 24rpx;
  color: #999;
  margin-left: 12rpx;
}

.submit {
  margin: 40rpx 60rpx 30rpx;
  height: 88rpx;
  line-height: 88rpx;
  text-align: center;
  background: #0f92f4;
  border-radius: 8rpx;
  color: #fff;
  font-size: 32rpx;
}

.arrow {
  width: 14rpx;
  height: 24rpx;
}

.location {
  width: 28rpx;
  height: 36rpx;
  padding: 20rpx 0 20rpx 30rpx;
}

.click:active {
  background-color: rgba(0, 0, 0, 0.1);
  opacity: 0.7;
}

.x-line {
  height: 1px;
  background: #d9d9d9;
  margin: 0 30rpx;
}

.addressText {
  font-size: 30rpx;
}

.realSwiper {
  height: 800rpx;
}

.swiperItem {
  /* max-width: 660rpx; */
  padding: 0 10rpx !important;
}
</style>
