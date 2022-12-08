<template>
  <block>
    <view class="wrapper">
      <view class="content">
        <!-- 寄/收件人姓名和电话 -->
        <view class="name-phone">
          <!-- 寄/收件人姓名 -->
          <view class="name">
            <text v-if="nameErrorTip"
                  class="error-label">{{ nameErrorTip }}</text>
            <text v-else-if="address.name || nameLabel"
                  class="float-label">{{ mode == 1 || mode == 4 || mode == 6 ? '寄件人姓名' : '收件人姓名' }}</text>
            <input :value="address.name"
                   :placeholder="mode == 1 || mode == 4 || mode == 6 ? '寄件人姓名' : '收件人姓名'"
                   maxlength="16"
                   placeholder-class="input-place-holder"
                   @input="listenName"
                   type="text"
                   confirm-type="done" />
          </view>
          <!-- 分割线 -->
          <view class="vertical-line"></view>
          <!-- 电话 -->
          <view class="phoneBox">
            <view class="phone">
              <text v-if="phoneErrorTip"
                    class="error-label">{{ phoneErrorTip }}</text>
              <text v-else-if="address.phone || phoneLabel"
                    class="float-label">手机或者0开头的固话</text>
              <input type="text"
                     placeholder="手机或者0开头的固话"
                     :value="address.phone"
                     placeholder-class="input-place-holder"
                     @input="listenPhone"
                     @blur="onBlurPhone"
                     confirm-type="done" />
            </view>
            <!-- 获取通讯录图标 -->
            <view @tap="getWxAddress">
              <image src="/static/pages/images/look.png"
                     class="wxAddress"></image>
            </view>
          </view>
        </view>
        <!-- 寄件人姓名和电话 -->

        <!-- 水平居右分割线 -->
        <view class="horizontal-line"></view>
        <!-- 水平居右分割线 -->

        <!-- 省市区选择 -->
        <view class="location">
          <view class="address"
                @tap="getRegionData">
            <text v-if="regionErrorTip"
                  class="error-label">{{ regionErrorTip }}</text>
            <text v-else-if="address.province && address.city && address.district"
                  class="float-label">省-市-区</text>
            <text :class="address.province && address.city && address.district ? '' : 'input-place-holder'">{{ regionText }}</text>
          </view>
          <!-- 打开地图选择位置图标 -->
          <view class="gps"
                @tap="locationAddress">
            <image src="/static/pages/images/position.png" />
          </view>
        </view>
        <!-- 省市区选择 -->

        <!-- 水平居右分割线 -->
        <view class="horizontal-line"></view>
        <!-- 水平居右分割线 -->

        <!-- 详细地址 -->
        <view class="full-address">
          <view>
            <text v-if="address.address || addressLabel"
                  class="float-label">详细地址</text>
            <textarea placeholder="详细地址"
                      v-model="address.address"
                      maxlength="50"
                      @input="listenAddress"
                      placeholder-class="input-place-holder"
                      type="text"
                      style="height: 120rpx !important;"
                      confirm-type="done" />
          </view>
        </view>
        <!-- 详细地址 -->

        <!-- 水平居右分割线 -->
        <view class="horizontal-line"
              v-if="mode == 1 || mode == 2 || mode == 3 || mode == 4 || mode == 6"></view>
        <!-- 水平居右分割线 -->

        <!-- 是否保存到地址簿 -->
        <view class="save-address"
              :style="'justify-content: ' + (!isLogin ? 'flex-end' : 'space-between')"
              v-if="mode == 1 || mode == 2 || mode == 3 || mode == 4 || mode == 6">
          <view @tap="changeSaveAddressStatus"
                v-if="isLogin">
            <radio :checked="saveAddress"
                   color="#3b95fa"
                   style="transform: scale(0.6)"></radio>
            <text>{{ (mode == 1 && !isFirst) || mode == 2 || mode == 3 ? '保存到地址簿' : '设为默认寄件人' }}</text>
          </view>
          <text class="clear-data"
                @tap="clearData">清空当前信息</text>
        </view>
        <!-- 是否保存到地址簿 -->
      </view>

      <!-- 智能填写 -->
      <view class="intelligent-fill">
        <!-- 没有待解析文本时的UI -->
        <view class="block">
          <view class="photoUpdateBox"
                v-if="!intellAddress"
                @tap="photoUpload">
            <image class="photoUpdate"
                   src="/static/pages/images/photoUpdate.png"></image>
            <view>图片解析</view>
          </view>
          <textarea :style="'width: ' + (intellAddress ? 650 : 500) + 'rpx;'"
                    v-model="intellAddress"
                    class="address"
                    placeholder="请粘贴文本，如：张三，15312345688，湖北省武汉市汉江区新区123号"
                    placeholder-class="address-place-holder"
                    cursor-spacing="130"
                    :show-confirm-bar="false"
                    maxlength="-1"
                    v-if="!(explainVisible || regionVisible)"
                    show-confirm-bar />
          <view v-else
                :style="'width: ' + (intellAddress ? 555 : 628) + 'rpx;'"
                class="address"></view>
        </view>
        <!-- 有待解析文本时的UI -->
        <block v-if="intellAddress">
          <view class="jieXiBottom">
            <image class="photoUpdate"
                   src="/static/pages/images/photoUpdate.png"
                   @tap="photoUpload"></image>
            <view>
              <text @tap="clearIntellAddress"
                    class="clear">清空</text>
              <view class="jieXiBtn"
                    @tap="intellAnalysis">解析</view>
            </view>
          </view>
        </block>
      </view>
      <!-- 智能填写 -->

      <!-- 智能填写说明 -->
      <view class="intelligent-fill-explain"
            @tap="openExplain">
        <i-icon type="feedback"
                :size="34"
                color="#999999"
                style="display: flex" />
        <text>地址识别说明和示例</text>
      </view>
      <!-- 智能填写说明 -->

      <!-- 底部固定确认栏 -->
      <view class="submit-bar">
        <view v-if="canConfirm"
              class="submit-btn"
              @tap="confirmAddress">确认</view>
        <view v-else
              class="disable submit-btn">确认</view>
      </view>
      <!-- 底部固定确认栏 -->

      <!-- 省-市-区选择弹框 -->
      <region ref="regionRef"
              :region-txt="regionText"
              @confirmDate="confirmRegion"
              @cancel="cancelRegion"></region>
      <!-- 省市区选择 -->

      <!-- 地址解析说明弹框 -->
      <van-popup :show="explainVisible"
                 @close="closeExplain"
                 @touchmove.native.stop.prevent="touchmove"
                 custom-class="explain-popup-root">
        <view class="explain-popup">
          <text class="title">地址识别说明和示例</text>
          <image src="/static/pages/images/close1.png"
                 class="close"
                 @tap="closeExplain" />
          <view class="explain-info">
            <text class="label">1</text>
            <text class="text">复制地址信息到系统粘贴板中</text>
          </view>
          <image src="https://fscdn.zto.com/fs1/M01/F8/64/wKhBFV3TgvWAB66RAABInz_tfzA531.png"
                 class="address-explain" />
          <view class="explain-info"
                style="margin-bottom: 55rpx">
            <text class="label">2</text>
            <text class="text">打开中通快递管家小程序，在寄快递和新建地址时，粘贴到输入框会自动识别地址，无需再手动输入。</text>
          </view>
          <view class="explain-info">
            <text class="label">3</text>
            <text class="text">输入多个地址需要使用分号“；”隔开。</text>
          </view>
        </view>
      </van-popup>
      <!-- 地址解析说明弹框 -->
    </view>

    <!-- 引导用户给予微信用户信息授权弹窗 -->
    <van-popup :show="authVisible"
               custom-class="popup"
               position="bottom"
               @touchmove.native.stop.prevent="touchmove"
               @close="closeAuthPopup"
               @click-overlay="closeAuthPopup">
      <view class="PrinterTotol">
        <view class="closePopup"
              @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin"
                open-type="getUserInfo"
                @getuserinfo="getUserInfo"
                lang="zh_CN">
          <image src="/static/images/wxIco.png"
                 class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>
  </block>
</template>

<script>
import vanPopup from '../../components/popup/index';
import region from '../../components/region/region';
import iIcon from '@/components/icon/index';
import regeneratorRuntime from '../../libs/regenerator';
import { addOrUpdateAddress, getGPSAddress, parseAddress, addOrUpdateSenderAddess, addOrUpdateReceiverAddess, setBuriedPoint, login, miniappLogin, wxGetUserInfo } from '../../utils/service';
import { isBlank, isMobileOrTel, isMobile, validateAddress, parseAddAddress, changeTel } from '../../utils/util';
const app = getApp()
export default {
  components: {
    vanPopup,
    region,
    iIcon
  },
  data() {
    return {
      /**
       * 页面模式：
       * 1-编辑寄件人，2-编辑收件人，3-添加收件人，
       * 4-新建寄件人地址簿，5-新建收件人地址簿，6-编辑寄件人地址簿，
       * 7-编辑收件人地址簿，8-智能填写编辑，9-从编辑订单过来编辑寄件人
       */
      mode: null,

      /**
       * 2-编辑收件人->收件人的索引，6-编辑寄件人地址簿 -> map的key + value数组的索引，
       * 7-编辑收件人地址簿 -> map的key + value数组的索引
       */
      index: null,

      /**
       * 传递过来的地址信息
       */
      address: {
        name: '',
        phone: '',
        province: '',
        city: '',
        district: '',
        address: '',
        sendAddress: '',
        sendCity: '',
        sendCounty: '',
        sendMan: '',
        sendMobile: '',
        sendProvince: ''
      },

      /**
       * 省市区选择器的值
       */
      regionText: '请选择省-市-区',

      /**
       * 用户输入的智能填写
       */
      intellAddress: '',

      /**
       * 地址识别说明是否可见
       */
      explainVisible: false,

      /**
       * 省市区选择是否可见
       */
      regionVisible: false,

      /**
       * 是否可以确认
       */
      canConfirm: false,

      /**
       * 是否保存到地址簿
       */
      saveAddress: false,

      /**
       * 是否第一次填写寄件人地址
       */
      isFirst: false,

      /**
       * 姓名错误提示
       */
      nameErrorTip: null,

      /**
       * 手机号错误提示
       */
      phoneErrorTip: null,

      /**
       * 省市区错误提示
       */
      regionErrorTip: null,

      // 授权弹窗
      authVisible: false,

      // 是否登录授权
      isLogin: false,

      // 寄件码下单地址类型 1 是添加寄件地址 2 是编辑寄件地址 3是添加收件地址 4是编辑收件地址
      addressType: null,

      hasSendAddress: false,
      sendAddress: {},
      hasReceiveAddress: false,
      receiveAddress: {},
      send: '',
      receive: '',
      nameLabel: '',
      phoneLabel: '',
      addressLabel: ''
    };
  },
  /**
   * 生命周期函数--监听页面加载了
   */
  onLoad: function (options) {
    console.log(options)
    this.setData(
      {
        mode: parseInt(options.mode),
        index: options.index ? options.index : null,
        address: options.address ? JSON.parse(decodeURIComponent(options.address)) : {},
        intellAddress: options.intellAddress ? JSON.parse(decodeURIComponent(options.intellAddress)) : '',
        isFirst: !uni.getStorageSync('firstNewAddress'),
        addressType: parseInt(options.addressType)
      },
      () => {
        const mode = this.mode;
        console.log(this.mode)
        const address = this.address; // 设置标题

        switch (mode) {
          case 1:
            uni.setNavigationBarTitle({
              title: '填写寄件人'
            });
            this.setData({
              saveAddress: this.isFirst
            });
            break;

          case 2:
            uni.setNavigationBarTitle({
              title: '编辑收件人'
            });
            break;

          case 3:
            uni.setNavigationBarTitle({
              title: '添加收件人'
            });

            if (this.intellAddress) {
              this.intellAnalysis();
            }

            break;

          case 4:
            uni.setNavigationBarTitle({
              title: '新建寄件人地址'
            });
            break;

          case 5:
            uni.setNavigationBarTitle({
              title: '新建收件人地址'
            });
            break;

          case 6:
            uni.setNavigationBarTitle({
              title: '编辑寄件人地址'
            });
            this.setData({
              saveAddress: this.address.isDefault
            });
            break;

          case 7:
            uni.setNavigationBarTitle({
              title: '编辑收件人地址'
            });
            break;

          case 8:
            uni.setNavigationBarTitle({
              title: '核对地址'
            });

            if (this.intellAddress) {
              this.intellAnalysis();
            }

            break;

          case 9:
            uni.setNavigationBarTitle({
              title: '编辑寄件人地址'
            });
            break;

          default:
            break;
        } // 获取 region 组件

        // this.region = this.$mp.page.selectComponent('#region'); // 初始化 regionText 的值

        this.setData({
          regionText: address.province && address.city && address.district ? `${address.province}-${address.city}-${address.district}` : '请选择省-市-区'
        });
		console.log(this.isLogin)
    },
    methods: {
        /**
         * 图片解析
         */
        photoUpload: function () {
            uni.chooseImage({
                count: 1,
                // 默认9
                sizeType: ['compressed'],
                // 可以指定是原图还是压缩图，默认二者都有
                sourceType: ['album', 'camera'],

                // 可以指定来源是相册还是相机，默认二者都有
                success(res) {
                    const src = res.tempFilePaths[0];
                    uni.navigateTo({
                        url: '/pages/components/photoUpdate/photoUpdate?src=' + src
                    });
                }
            });
        },

        /**
         * 获取微信用户收获地址
         */
        getWxAddress: function () {
            var that = this; //小程序自带收货地址

            uni.chooseAddress({
                success: function (res) {
                    let data = res;

                    if (data.provinceName === '上海市' || data.provinceName === '北京市' || data.provinceName === '天津市' || data.provinceName === '重庆市') {
                        data.provinceName = data.provinceName.substring(0, 2);
                    }

                    console.log(data); //定义地址信息

                    var addressInfo = {
                        name: data.userName,
                        phone: data.telNumber,
                        province: data.provinceName,
                        city: data.cityName,
                        district: data.countyName,
                        address: data.detailInfo
                    }; //setData一下地址

                    that.setData({
                        address: addressInfo,
                        regionText: data.provinceName + '-' + data.cityName + '-' + data.countyName
                    });
                }
            });
        },

        /**
         * 监听姓名输入
         */
        listenName: function (e) {
            this.setData(
                {
                    ['address.name']: e.detail.value,
                    nameErrorTip: !isBlank(e.detail.value) ? null : this.nameErrorTip
                },
                () => {
                    this.validateCanConfirm();
                }
            );
        },

        /**
         * 监听电话输入
         */
        listenPhone: function (e) {
            var tmp = e.detail.value.replace(/[^0-9-\*]/g, '');
            this.setData(
                {
                    ['address.phone']: tmp,
                    phoneErrorTip: !isBlank(tmp) ? null : this.phoneErrorTip
                },
                () => {
                    this.validateCanConfirm();
					this.setData({
						['address.phone']: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(tmp) : tmp,
					})
					
                }
            );
        },

        /**
         * 手机/电话输入完成框失去焦点后的回调
         */
        onBlurPhone: function (e) {
            var phone = e.detail.value.replace(/\D/g, '');
            var tmp = /^[1][3-9]\d{9}$/;
            var reg = new RegExp(tmp, 'g');

            if (reg.exec(phone)) {
                this.setData({
                    ['address.phone']: phone
                });
            }
        },

        /**
         * 选择省市区
         */
        getRegionData: function () {
            this.$refs.regionRef.showRegion();
            this.setData({
                regionVisible: true
            });
        },

        /**
         * 确定省市区选择
         */
        confirmRegion: function () {
            const region = this.$refs.regionRef.$data;
            const province = region.provinceList[region.regionIndex[0]]['text'];
            const city = region.cityList[region.regionIndex[1]]['text'];
            const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';
            this.setData(
                {
                    regionText: `${province}-${city}-${district}`,
                    ['address.province']: province,
                    ['address.city']: city,
                    ['address.district']: district,
                    regionErrorTip: null
                },
                () => {
                    this.$refs.regionRef.hideRegion();
                    this.validateCanConfirm();
                }
            );
        },

        /**
         * 取消省市区选择
         */
        cancelRegion: function () {
            setTimeout(() => {
                this.setData({
                    regionVisible: false
                });
            }, 100);
        },

        /**
         * 打开地图选择位置x
         */
        locationAddress: function () {
            uni.chooseLocation({
                success: (res) => {
                    parseAddress({
                        address: res.address
                    })
                        .then((res) => {
                            const address = res.result[0].address;
							parseAddAddress(address)
							this.$refs.regionRef.updateRegion()
							// this.$nextTick(() => {
							// 	let regionErrorTip;
							// 		this.regionErrorTip = (regionErrorTip = validateAddress(address.province, address.city, address.county)) ? `请选择正确的${regionErrorTip}信息` : null;
							// 		this.regionText = address.province && address.city && address.county ? `${address.province}-${address.city}-${address.county}` : '请选择省-市-区'
							// 		this.address.province = address.province
							// 		this.address.city = address.city
							// 		this.address.district = address.county
							// 		this.address.address = address.detail
							// 		this.validateCanConfirm();
							// 		this.$forceUpdate()
							// })
							let regionErrorTip;
                            this.setData(
                                {
                                    regionErrorTip: (regionErrorTip = validateAddress(address.province, address.city, address.county)) ? `请选择正确的${regionErrorTip}信息` : null,
                                    regionText: address.province && address.city && address.county ? `${address.province}-${address.city}-${address.county}` : '请选择省-市-区',
                                    ['address.province']: address.province,
                                    ['address.city']: address.city,
                                    ['address.district']: address.county,
                                    ['address.address']: address.detail
                                },
                                () => {
                                    this.validateCanConfirm();

                                }
                            );
                        })
                        .catch((err) => {
                            uni.showToast({
                                title: '定位失败，请重试',
                                icon: 'none',
                                mask: true
                            });
                            console.warn('智能解析失败', err);
                        });
                }
            });
        },

        /**
         * 监听详细地址输入
         */
        listenAddress: function (e) {
            this.setData(
                {
                    ['address.address']: e.detail.value
                },
                () => {
                    this.validateCanConfirm();
                }
            );
        },

        /**
         * 监听智能解析输入
         */
        listenIntellAddress: function (e) {
            this.setData({
                intellAddress: e.detail.value
            });
        },

        /**
         * 清空智能填写
         */
        clearIntellAddress: function () {
            this.setData({
                intellAddress: ''
            });
			this.$forceUpdate()
			console.log(this.intellAddress)
        },

        /**
         * 智能解析
         */
        intellAnalysis: function () {
            const reg = /[\;\；]/g;
            let before = this.intellAddress.split(reg);

            for (let i = 0; i < before.length; i++) {
                if (isBlank(before[i])) {
                    before.splice(i--, 1);
                }
            }

            const param = {
                address: before.join(';')
            };
            parseAddress(param)
                .then((res) => {
                    if (res.status) {
                        const temp = res.result[0];
						parseAddAddress(temp.address)
						this.$refs.regionRef.updateRegion()
                        let address = this.address;
                        address.name = temp.name || address.name;
                        address.phone = temp.phone || address.phone;
                        address.province = temp.address && temp.address.province ? temp.address.province : address.province;
                        address.city = temp.address && temp.address.city ? temp.address.city : address.city;
                        address.district = temp.address && temp.address.county ? temp.address.county : address.district;
                        address.address = temp.address && temp.address.detail ? temp.address.detail.slice(0, 50) : address.address;
						
                        let regionErrorTip;
						this.setData(
                            {
                                nameErrorTip: isBlank(address.name) ? '请输入姓名' : null,
                                phoneErrorTip: isBlank(address.phone) ? '请输入联系方式' : null,
                                regionErrorTip: (regionErrorTip = validateAddress(address.province, address.city, address.district)) ? `请选择正确的${regionErrorTip}信息` : null,
                                address: address,
                                regionText: address.province && address.city && address.district ? `${address.province}-${address.city}-${address.district}` : '请选择省-市-区'
                            },
                            () => {
                                this.validateCanConfirm();
                            }
                        );
                    } else {
                        uni.showToast({
                            title: '智能解析失败，请重试',
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((e) => {
                    console.warn(`智能解析失败：${e}`);
                });
        },

        /**
         * 打开地址解析说明
         */
        openExplain: function () {
            this.setData({
                explainVisible: true
            });
        },

        /**
         * 关闭地址解析说明
         */
        closeExplain: function () {
            this.setData({
                explainVisible: false
            });
        },

        /**
         * 切换是否保存地址簿
         */
        changeSaveAddressStatus: function () {
            // 如果是第一次填写寄件人地址，强制设置为默认寄件地址
            if (this.mode == 1 && this.isFirst) {
                return;
            }
			// 如果已经是默认寄件人，则不能取消默认状态，只能由另一个寄件人地址覆盖

            // if (this.mode == 6 && this.address.isDefault) {
            //     return;
            // }

            this.setData({
                saveAddress: !this.saveAddress
            });
        },

        /**
         * 获取微信用户授权后的回调
         */
        getUserInfo: function (e) {
            if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
                uni.hideLoading();
                this.closeAuthPopup();
                console.log('用户拒绝授权');
                return;
            }

            let params = {
                eventId: '00002'
            };
            setBuriedPoint(params);
            login();
            this.closeAuthPopup();
        },

        // 关闭授权弹窗
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        /**
         * 确认地址信息
         */
        confirmAddress: function () {
            if (!app.globalData.store.getters || !app.globalData.store.getters.userInfo) {
                wxGetUserInfo().then((res) => {
                    if (!res) {
                        this.setData({
                            authVisible: true
                        });
                        return;
                    } else {
                        miniappLogin().then((res) => {
                            if (!res) {
                                uni.showModal({
                                    title: '温馨提示',
                                    content: '登录后才可进行更多操作，请登录',
                                    cancelText: '暂不登录',
                                    confirmText: '立即登录',
                                    cancelColor: '#333333',
                                    confirmColor: '#3B95FA',
                                    success: function (res) {
                                        uni.hideLoading();

                                        if (res.confirm) {
                                            uni.navigateTo({
                                                url: '/pages/authorization/authorization'
                                            });
                                        } else if (res.cancel) {
                                            //
                                        }
                                    }
                                });
                                return;
                            }
                        });
                    }
                });
            }

            if (!this.validateAddressConfirm(this.address)) {
                return;
            }

            const validateRes = validateAddress(this.address.province, this.address.city, this.address.district);

            if (validateRes !== '') {
                uni.showToast({
                    title: `请选择正确的${validateRes}信息`,
                    icon: 'none'
                });
                return;
            }

            uni.showLoading();

            if (this.addressType) {
                this.sendCodeAddress(this.addressType);
            } else {
                switch (this.mode) {
                    case 1:
                        this.mode1();
                        break;

                    case 2:
                        this.mode2();
                        break;

                    case 3:
                        this.mode3();
                        break;

                    case 4:
                        this.mode4();
                        break;

                    case 5:
                        this.mode5();
                        break;

                    case 6:
                        this.mode6();
                        break;

                    case 7:
                        this.mode7();
                        break;

                    case 8:
                        this.mode8();
                        break;

                    case 9:
                        this.mode9();
                        break;
					case 10:
                        this.mode10();
                        break;
                    default:
                        break;
                }
            }
        },

        /**
         * 寄件码地址处理
         */
        sendCodeAddress(addressType) {
            let lastPage = getCurrentPages()[getCurrentPages().length - 2];
            console.log(this.address);
            const { province, city, district, address, name, phone } = { ...this.address };

            if (addressType === 1 || addressType === 2) {
                lastPage.setData({
                    hasSendAddress: true,
                    sendAddress: {
                        sendProv: province,
                        sendCity: city,
                        sendCountry: district,
                        sendAddress: address,
                        sendName: name,
                        sendMobile: phone
                    }
                });
            }

            if (addressType === 3 || addressType === 4) {
                lastPage.setData({
                    hasReceiveAddress: true,
                    receiveAddress: {
                        receiveProv: province,
                        receiveCity: city,
                        receiveCountry: district,
                        receiveAddress: address,
                        receiveName: name,
                        receiveMobile: phone
                    }
                });
            }
						
						// 寄件地址多选
						if (addressType === 5) {
							let receive = lastPage.data.receive
							const {index,...adressRest} = this.address
							receive[index] = adressRest
						    lastPage.setData({
						        receive: receive
						    })
						}

            uni.navigateBack({
                delta: 1
            });
        },

        /**
         * 编辑寄件人
         */
        async mode1() {
            let lastPage = getCurrentPages()[getCurrentPages().length - 2];

            if (this.address.id) {
                delete this.address.id;
            }

            if (this.saveAddress) {
                const res = await this.saveSendAddress(this.isFirst ? this.saveAddress : false);

                if (!res) {
                    return;
                }
            }

            lastPage.setData({
                send: this.address
            });
            uni.setStorageSync('invitationOrderSend', this.address);
            uni.setStorageSync('firstNewAddress', 'not');
            uni.navigateBack({
                delta: 1
            });
        },

        /**
         * 编辑订单中的编辑寄件人
         */
        async mode10() {
            let lastPage = getCurrentPages()[getCurrentPages().length - 2];

            if (this.address.id) {
                delete this.address.id;
            }

            if (this.saveAddress) {
                const res = await this.saveReceiveAddress();

                if (!res) {
                    return;
                }
            }

            lastPage.setData({
                ['address.recAddress']: this.address.address,
                ['address.recCity']: this.address.city,
                ['address.recCounty']: this.address.district,
                ['address.recMan']: this.address.name,
                ['address.recMobile']: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.address.phone) : this.address.phone,
                ['address.recProvince']: this.address.province
            });
            uni.navigateBack({
                delta: 1
            });
        },
/**
         * 编辑订单中的编辑寄件人
         */
        async mode9() {
            let lastPage = getCurrentPages()[getCurrentPages().length - 2];

            if (this.address.id) {
                delete this.address.id;
            }

            if (this.saveAddress) {
                const res = await this.saveSendAddress(this.isFirst ? this.saveAddress : false);

                if (!res) {
                    return;
                }
            }

            lastPage.setData({
                ['address.sendAddress']: this.address.address,
                ['address.sendCity']: this.address.city,
                ['address.sendCounty']: this.address.district,
                ['address.sendMan']: this.address.name,
                ['address.sendMobile']: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.address.phone) : this.address.phone,
                ['address.sendProvince']: this.address.province
            });
            uni.setStorageSync('firstNewAddress', 'not');
            uni.navigateBack({
                delta: 1
            });
        },
        // 清空当前信息
        clearData() {
            this.setData({
                address: {}
            });
        },

        /**
         * 编辑收件人
         */
        async mode2() {
            let lastPage = getCurrentPages()[getCurrentPages().length - 2];

            if (this.address.id) {
                delete this.address.id;
            }

            if (this.saveAddress) {
                const res = await this.saveReceiveAddress();

                if (!res) {
                    return;
                }
            }

            if (this.index === 'copy') {
                let receive = lastPage.data.receive;
                const data = { ...this.address, goodsType: '生活用品', packageCount: 1, weight: 1, remark: '' };

                if (receive[0].name) {
                    receive.push(data);
                } else {
                    receive = [data];
                }

                lastPage.setData({
                    receive: receive
                });
				uni.setStorageSync('newOrderRecieve', receive)
            } else {
                let lastReceive = lastPage.data.receive;
				lastPage.setData({
				  ['receive[' + this.index + ']']: {
				    ...this.address,
				    goodsType: lastReceive.goodsType || '生活用品',
				    packageCount: lastReceive.packageCount || 1,
				    weight: lastReceive.weight || 1,
				    remark: lastReceive.remark || '',
				  }
				})
                // lastReceive[this.index] = {
                //     ...this.address,
                //     goodsType: lastReceive.goodsType || '生活用品',
                //     packageCount: lastReceive.packageCount || 1,
                //     weight: lastReceive.weight || 1,
                //     remark: lastReceive.remark || ''
                // };
				uni.setStorageSync('newOrderRecieve', lastReceive)
            }

            uni.navigateBack({
                delta: 1
            });
        },

        /**
         * 添加收件人
         */
        async mode3() {
            let lastPage = getCurrentPages()[getCurrentPages().length - 2];
            let address = this.address;
            address.goodsType = '生活用品';
            address.weight = 1;
            address.packageCount = 1;
            address.remark = ''; // 保存到收件人地址簿

            if (this.saveAddress) {
                const res = await this.saveReceiveAddress();

                if (!res) {
                    return;
                }
            }

            let receive = lastPage.data.receive;
            receive = this.validateNull(receive);
            receive.push(address);
            lastPage.setData({
                receive: receive
            });
			uni.setStorageSync('newOrderRecieve', receive)
            uni.navigateBack({
                delta: 1
            });
        },

        /**
         * 新建寄件人地址簿
         */
        async mode4() {
            const res = await this.saveSendAddress(this.saveAddress);

            if (!res) {
                return;
            }

            uni.navigateBack({
                delta: 1
            });
        },

        /**
         * 新建收件人地址簿
         */
        async mode5() {
            const res = await this.saveReceiveAddress();

            if (!res) {
                return;
            }

            uni.navigateBack({
                delta: 1
            });
        },

        /**
         * 编辑寄件人地址簿
         */
        async mode6() {
            const res = await this.updateSendAddress();

            if (!res) {
                return;
            }

            uni.navigateBack({
                delta: 1
            });
        },

        /**
         * 编辑收件人地址簿
         */
        async mode7() {
            const res = await this.updateReceiveAddress();

            if (!res) {
                return;
            }

            uni.navigateBack({
                delta: 1
            });
        },

        /**
         * 智能填写编辑
         */
        mode8() {
            let lastPage = getCurrentPages()[getCurrentPages().length - 2];
			lastPage.setData({
			  ['before[' + this.index + ']']: this.intellAddress,
			  ['after[' + this.index + ']']: this.address
			})
            uni.navigateBack({
                delta: 1
            });
        },

        /**
         * 保存地址到寄件人地址簿
         */
        saveSendAddress: async function (isDefault) {
            const res = await addOrUpdateAddress({
				type: 1,
                name: this.address.name,
				phone: isMobile(this.address.phone) ? '' : changeTel(this.address.phone),
                mobile: isMobile(this.address.phone) ? this.address.phone : '',
                province: this.address.province,
                city: this.address.city,
                country: this.address.district,
                detail: this.address.address,
                isdefault: isDefault ? 1 : 0,
                isEffective: 1
            });

            if (!res.status) {
                uni.showToast({
                    title: res.message,
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            return true;
        },

        /**
         * 保存地址到收件人地址簿
         */
        saveReceiveAddress: async function () {
            const res = await addOrUpdateAddress({
				type: 2,
				name: this.address.name,
				phone: isMobile(this.address.phone) ? '' : changeTel(this.address.phone),
				mobile: isMobile(this.address.phone) ? this.address.phone : '',
				province: this.address.province,
				city: this.address.city,
				country: this.address.district,
				detail: this.address.address,
				isdefault: 0,
				// isdefault: isDefault ? 1 : 0,
                // receiveName: this.address.name,
                // receiveMobilePhone: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.address.phone) : this.address.phone,
                // receiveProvince: this.address.province,
                // receivesenderCity: this.address.city,
                // receivsenderCountry: this.address.district,
                // receivesenderAddr: this.address.address
            });

            if (!res.status) {
                uni.showToast({
                    title: res.message,
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            return true;
        },

        /**
         * 更新寄件人地址簿
         */
        updateSendAddress: async function () {
            const res = await addOrUpdateAddress({
                id: this.address.id,
				type: 1,
				name: this.address.name,
				phone: isMobile(this.address.phone) ? '' : changeTel(this.address.phone),
				mobile: isMobile(this.address.phone) ? this.address.phone : '',
				province: this.address.province,
				city: this.address.city,
				country: this.address.district,
				detail: this.address.address,
				isdefault: this.saveAddress ? 1 : 0
                // senderName: this.address.name,
                // senderMobilePhone: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.address.phone) : this.address.phone,
                // senderProvince: this.address.province,
                // senderCity: this.address.city,
                // senderCountry: this.address.district,
                // senderAddr: this.address.address,
                // isDefault: this.saveAddress ? 1 : 0,
                // isEffective: 1
            });

            if (!res.status) {
                uni.showToast({
                    title: res.message,
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            return true;
        },

        /**
         * 更新收件人地址簿
         */
        updateReceiveAddress: async function () {
            const res = await addOrUpdateAddress({
                id: this.address.id,
				type: 2,
				name: this.address.name,
				phone: isMobile(this.address.phone) ? '' : changeTel(this.address.phone),
				mobile: isMobile(this.address.phone) ? this.address.phone : '',
				province: this.address.province,
				city: this.address.city,
				country: this.address.district,
				detail: this.address.address,
				isdefault: 0,
                // receiveName: this.address.name,
                // receiveMobilePhone: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.address.phone) : this.address.phone,
                // receiveProvince: this.address.province,
                // receivesenderCity: this.address.city,
                // receivsenderCountry: this.address.district,
                // receivesenderAddr: this.address.address
            });

            if (!res.status) {
                uni.showToast({
                    title: res.message,
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            return true;
        },

        /**
         * 提交时校验地址信息
         */
        validateAddressConfirm: function (address) {
            if (isBlank(address.name)) {
                uni.showToast({
                    title: '姓名不能为空',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            if (isBlank(address.phone)) {
                uni.showToast({
                    title: '联系电话不能为空',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            if (isBlank(address.province) || isBlank(address.city) || isBlank(address.district)) {
                uni.showToast({
                    title: '省市区信息不完整',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            if (isBlank(address.address)) {
                uni.showToast({
                    title: '详细地址不能为空',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            if (!isMobileOrTel(address.phone)) {
                uni.showToast({
                    title: '联系电话格式有误',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            if (address.address.length < 4 || address.address.length > 50) {
                console.log(address.address.length);
                uni.showToast({
                    title: '详细地址必须在4-50个汉字之间',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            return true;
        },

        /**
         * 输入时动态校验
         */
        validateAddress: function (address) {
            if (isBlank(address.name)) {
                return false;
            }

            if (isBlank(address.phone)) {
                return false;
            }

            if (isBlank(address.province) || isBlank(address.city) || isBlank(address.district)) {
                return false;
            }

            if (isBlank(address.address)) {
                return false;
            }

            return true;
        },

        /**
         * 校验是否可以确认
         */
        validateCanConfirm: function () {
			this.$forceUpdate()
            if (this.validateAddress(this.address)) {
                this.setData({
                    canConfirm: true
                });
            } else {
                this.setData({
                    canConfirm: false
                });
            }
        },

        validateNull: function (receive) {
            for (let i = 0; i < receive.length; i++) {
                const flag = this.validateAddress(receive[i]);

                if (!flag) {
                    receive.splice(i--, 1);
                }
            }

            return receive;
        },

        touchmove: function () {}
    }
    if (currPage.data.regionText == undefined || currPage.data.regionText == '') {
    } else {
      this.regionText = currPage.data.regionText
    }
    if (currPage.data.intellAddress == undefined || currPage.data.intellAddress == '') {
    } else {
      this.intellAddress = currPage.data.intellAddress
    }
    if (currPage.data.address.name == undefined || currPage.data.address.name == '') {
    } else {
      this.address = { ...currPage.data.address }
    }
    if (currPage.data.nameErrorTip == undefined || currPage.data.nameErrorTip == '') {
    } else {
      this.nameErrorTip = currPage.data.nameErrorTip
    }
    if (currPage.data.phoneErrorTip == undefined || currPage.data.phoneErrorTip == '') {
    } else {
      this.phoneErrorTip = currPage.data.phoneErrorTip
    }
    if (currPage.data.regionErrorTip == undefined || currPage.data.regionErrorTip == '') {
    } else {
      this.regionErrorTip = currPage.data.regionErrorTip
    }
    this.validateCanConfirm();
    this.setData({
      isLogin: !app.globalData.store.getters.userInfo ? false : app.globalData.store.getters.mobile ? true : false
    });
    console.log(this.isLogin)
  },
  methods: {
    /**
     * 图片解析
     */
    photoUpload: function () {
      uni.chooseImage({
        count: 1,
        // 默认9
        sizeType: ['compressed'],
        // 可以指定是原图还是压缩图，默认二者都有
        sourceType: ['album', 'camera'],

        // 可以指定来源是相册还是相机，默认二者都有
        success(res) {
          const src = res.tempFilePaths[0];
          uni.navigateTo({
            url: '/pages/components/photoUpdate/photoUpdate?src=' + src
          });
        }
      });
    },

    /**
     * 获取微信用户收获地址
     */
    getWxAddress: function () {
      var that = this; //小程序自带收货地址

      uni.chooseAddress({
        success: function (res) {
          let data = res;

          if (data.provinceName === '上海市' || data.provinceName === '北京市' || data.provinceName === '天津市' || data.provinceName === '重庆市') {
            data.provinceName = data.provinceName.substring(0, 2);
          }

          console.log(data); //定义地址信息

          var addressInfo = {
            name: data.userName,
            phone: data.telNumber,
            province: data.provinceName,
            city: data.cityName,
            district: data.countyName,
            address: data.detailInfo
          }; //setData一下地址

          that.setData({
            address: addressInfo,
            regionText: data.provinceName + '-' + data.cityName + '-' + data.countyName
          });
        }
      });
    },

    /**
     * 监听姓名输入
     */
    listenName: function (e) {
      this.setData(
        {
          ['address.name']: e.detail.value,
          nameErrorTip: !isBlank(e.detail.value) ? null : this.nameErrorTip
        },
        () => {
          this.validateCanConfirm();
        }
      );
    },

    /**
     * 监听电话输入
     */
    listenPhone: function (e) {
      var tmp = e.detail.value.replace(/[^0-9-\*]/g, '');
      this.setData(
        {
          ['address.phone']: tmp,
          phoneErrorTip: !isBlank(tmp) ? null : this.phoneErrorTip
        },
        () => {
          this.validateCanConfirm();
          this.setData({
            ['address.phone']: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(tmp) : tmp,
          })

        }
      );
    },

    /**
     * 手机/电话输入完成框失去焦点后的回调
     */
    onBlurPhone: function (e) {
      var phone = e.detail.value.replace(/\D/g, '');
      var tmp = /^[1][3-9]\d{9}$/;
      var reg = new RegExp(tmp, 'g');

      if (reg.exec(phone)) {
        this.setData({
          ['address.phone']: phone
        });
      }
    },

    /**
     * 选择省市区
     */
    getRegionData: function () {
      this.$refs.regionRef.showRegion();
      this.setData({
        regionVisible: true
      });
    },

    /**
     * 确定省市区选择
     */
    confirmRegion: function () {
      const region = this.$refs.regionRef.$data;
      const province = region.provinceList[region.regionIndex[0]]['text'];
      const city = region.cityList[region.regionIndex[1]]['text'];
      const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';
      this.setData(
        {
          regionText: `${province}-${city}-${district}`,
          ['address.province']: province,
          ['address.city']: city,
          ['address.district']: district,
          regionErrorTip: null
        },
        () => {
          this.$refs.regionRef.hideRegion();
          this.validateCanConfirm();
        }
      );
    },

    /**
     * 取消省市区选择
     */
    cancelRegion: function () {
      setTimeout(() => {
        this.setData({
          regionVisible: false
        });
      }, 100);
    },

    /**
     * 打开地图选择位置x
     */
    locationAddress: function () {
      uni.chooseLocation({
        success: (res) => {
          parseAddress({
            address: res.address
          })
            .then((res) => {
              const address = res.result[0].address;
              parseAddAddress(address)
              this.$refs.regionRef.updateRegion()
              // this.$nextTick(() => {
              // 	let regionErrorTip;
              // 		this.regionErrorTip = (regionErrorTip = validateAddress(address.province, address.city, address.county)) ? `请选择正确的${regionErrorTip}信息` : null;
              // 		this.regionText = address.province && address.city && address.county ? `${address.province}-${address.city}-${address.county}` : '请选择省-市-区'
              // 		this.address.province = address.province
              // 		this.address.city = address.city
              // 		this.address.district = address.county
              // 		this.address.address = address.detail
              // 		this.validateCanConfirm();
              // 		this.$forceUpdate()
              // })
              let regionErrorTip;
              this.setData(
                {
                  regionErrorTip: (regionErrorTip = validateAddress(address.province, address.city, address.county)) ? `请选择正确的${regionErrorTip}信息` : null,
                  regionText: address.province && address.city && address.county ? `${address.province}-${address.city}-${address.county}` : '请选择省-市-区',
                  ['address.province']: address.province,
                  ['address.city']: address.city,
                  ['address.district']: address.county,
                  ['address.address']: address.detail
                },
                () => {
                  this.validateCanConfirm();

                }
              );
            })
            .catch((err) => {
              uni.showToast({
                title: '定位失败，请重试',
                icon: 'none',
                mask: true
              });
              console.warn('智能解析失败', err);
            });
        }
      });
    },

    /**
     * 监听详细地址输入
     */
    listenAddress: function (e) {
      this.setData(
        {
          ['address.address']: e.detail.value
        },
        () => {
          this.validateCanConfirm();
        }
      );
    },

    /**
     * 监听智能解析输入
     */
    listenIntellAddress: function (e) {
      this.setData({
        intellAddress: e.detail.value
      });
    },

    /**
     * 清空智能填写
     */
    clearIntellAddress: function () {
      this.setData({
        intellAddress: ''
      });
      this.$forceUpdate()
      console.log(this.intellAddress)
    },

    /**
     * 智能解析
     */
    intellAnalysis: function () {
      const reg = /[\;\；]/g;
      let before = this.intellAddress.split(reg);

      for (let i = 0; i < before.length; i++) {
        if (isBlank(before[i])) {
          before.splice(i--, 1);
        }
      }

      const param = {
        address: before.join(';')
      };
      parseAddress(param)
        .then((res) => {
          if (res.status) {
            const temp = res.result[0];
            parseAddAddress(temp.address)
            this.$refs.regionRef.updateRegion()
            let address = this.address;
            address.name = temp.name || address.name;
            address.phone = temp.phone || address.phone;
            address.province = temp.address && temp.address.province ? temp.address.province : address.province;
            address.city = temp.address && temp.address.city ? temp.address.city : address.city;
            address.district = temp.address && temp.address.county ? temp.address.county : address.district;
            address.address = temp.address && temp.address.detail ? temp.address.detail.slice(0, 50) : address.address;

            let regionErrorTip;
            this.setData(
              {
                nameErrorTip: isBlank(address.name) ? '请输入姓名' : null,
                phoneErrorTip: isBlank(address.phone) ? '请输入联系方式' : null,
                regionErrorTip: (regionErrorTip = validateAddress(address.province, address.city, address.district)) ? `请选择正确的${regionErrorTip}信息` : null,
                address: address,
                regionText: address.province && address.city && address.district ? `${address.province}-${address.city}-${address.district}` : '请选择省-市-区'
              },
              () => {
                this.validateCanConfirm();
              }
            );
          } else {
            uni.showToast({
              title: '智能解析失败，请重试',
              icon: 'none',
              mask: true
            });
          }
        })
        .catch((e) => {
          console.warn(`智能解析失败：${e}`);
        });
    },

    /**
     * 打开地址解析说明
     */
    openExplain: function () {
      this.setData({
        explainVisible: true
      });
    },

    /**
     * 关闭地址解析说明
     */
    closeExplain: function () {
      this.setData({
        explainVisible: false
      });
    },

    /**
     * 切换是否保存地址簿
     */
    changeSaveAddressStatus: function () {
      // 如果是第一次填写寄件人地址，强制设置为默认寄件地址
      if (this.mode == 1 && this.isFirst) {
        return;
      }
      // 如果已经是默认寄件人，则不能取消默认状态，只能由另一个寄件人地址覆盖

      // if (this.mode == 6 && this.address.isDefault) {
      //     return;
      // }

      this.setData({
        saveAddress: !this.saveAddress
      });
    },

    /**
     * 获取微信用户授权后的回调
     */
    getUserInfo: function (e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading();
        this.closeAuthPopup();
        console.log('用户拒绝授权');
        return;
      }

      let params = {
        eventId: '00002'
      };
      setBuriedPoint(params);
      login();
      this.closeAuthPopup();
    },

    // 关闭授权弹窗
    closeAuthPopup: function () {
      this.setData({
        authVisible: false
      });
    },

    /**
     * 确认地址信息
     */
    confirmAddress: function () {
      if (!app.globalData.store.getters || !app.globalData.store.getters.userInfo) {
        wxGetUserInfo().then((res) => {
          if (!res) {
            this.setData({
              authVisible: true
            });
            return;
          } else {
            miniappLogin().then((res) => {
              if (!res) {
                uni.showModal({
                  title: '温馨提示',
                  content: '登录后才可进行更多操作，请登录',
                  cancelText: '暂不登录',
                  confirmText: '立即登录',
                  cancelColor: '#333333',
                  confirmColor: '#3B95FA',
                  success: function (res) {
                    uni.hideLoading();

                    if (res.confirm) {
                      uni.navigateTo({
                        url: '/pages/authorization/authorization'
                      });
                    } else if (res.cancel) {
                      //
                    }
                  }
                });
                return;
              }
            });
          }
        });
      }

      if (!this.validateAddressConfirm(this.address)) {
        return;
      }

      const validateRes = validateAddress(this.address.province, this.address.city, this.address.district);

      if (validateRes !== '') {
        uni.showToast({
          title: `请选择正确的${validateRes}信息`,
          icon: 'none'
        });
        return;
      }

      uni.showLoading();

      if (this.addressType) {
        this.sendCodeAddress(this.addressType);
      } else {
        switch (this.mode) {
          case 1:
            this.mode1();
            break;

          case 2:
            this.mode2();
            break;

          case 3:
            this.mode3();
            break;

          case 4:
            this.mode4();
            break;

          case 5:
            this.mode5();
            break;

          case 6:
            this.mode6();
            break;

          case 7:
            this.mode7();
            break;

          case 8:
            this.mode8();
            break;

          case 9:
            this.mode9();
            break;
          case 10:
            this.mode10();
            break;
          default:
            break;
        }
      }
    },

    /**
     * 寄件码地址处理
     */
    sendCodeAddress(addressType) {
      let lastPage = getCurrentPages()[getCurrentPages().length - 2];
      console.log(this.address);
      const { province, city, district, address, name, phone } = { ...this.address };

      if (addressType === 1 || addressType === 2) {
        lastPage.setData({
          hasSendAddress: true,
          sendAddress: {
            sendProv: province,
            sendCity: city,
            sendCountry: district,
            sendAddress: address,
            sendName: name,
            sendMobile: phone
          }
        });
      }

      if (addressType === 3 || addressType === 4) {
        lastPage.setData({
          hasReceiveAddress: true,
          receiveAddress: {
            receiveProv: province,
            receiveCity: city,
            receiveCountry: district,
            receiveAddress: address,
            receiveName: name,
            receiveMobile: phone
          }
        });
      }

      uni.navigateBack({
        delta: 1
      });
    },

    /**
     * 编辑寄件人
     */
    async mode1() {
      let lastPage = getCurrentPages()[getCurrentPages().length - 2];

      if (this.address.id) {
        delete this.address.id;
      }

      if (this.saveAddress) {
        const res = await this.saveSendAddress(this.isFirst ? this.saveAddress : false);

        if (!res) {
          return;
        }
      }

      lastPage.setData({
        send: this.address
      });
      uni.setStorageSync('invitationOrderSend', this.address);
      uni.setStorageSync('firstNewAddress', 'not');
      uni.navigateBack({
        delta: 1
      });
    },

    /**
     * 编辑订单中的编辑寄件人
     */
    async mode10() {
      let lastPage = getCurrentPages()[getCurrentPages().length - 2];

      if (this.address.id) {
        delete this.address.id;
      }

      if (this.saveAddress) {
        const res = await this.saveReceiveAddress();

        if (!res) {
          return;
        }
      }

      lastPage.setData({
        ['address.recAddress']: this.address.address,
        ['address.recCity']: this.address.city,
        ['address.recCounty']: this.address.district,
        ['address.recMan']: this.address.name,
        ['address.recMobile']: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.address.phone) : this.address.phone,
        ['address.recProvince']: this.address.province
      });
      uni.navigateBack({
        delta: 1
      });
    },
    /**
             * 编辑订单中的编辑寄件人
             */
    async mode9() {
      let lastPage = getCurrentPages()[getCurrentPages().length - 2];

      if (this.address.id) {
        delete this.address.id;
      }

      if (this.saveAddress) {
        const res = await this.saveSendAddress(this.isFirst ? this.saveAddress : false);

        if (!res) {
          return;
        }
      }

      lastPage.setData({
        ['address.sendAddress']: this.address.address,
        ['address.sendCity']: this.address.city,
        ['address.sendCounty']: this.address.district,
        ['address.sendMan']: this.address.name,
        ['address.sendMobile']: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.address.phone) : this.address.phone,
        ['address.sendProvince']: this.address.province
      });
      uni.setStorageSync('firstNewAddress', 'not');
      uni.navigateBack({
        delta: 1
      });
    },
    // 清空当前信息
    clearData() {
      this.setData({
        address: {}
      });
    },

    /**
     * 编辑收件人
     */
    async mode2() {
      let lastPage = getCurrentPages()[getCurrentPages().length - 2];

      if (this.address.id) {
        delete this.address.id;
      }

      if (this.saveAddress) {
        const res = await this.saveReceiveAddress();

        if (!res) {
          return;
        }
      }

      if (this.index === 'copy') {
        let receive = lastPage.data.receive;
        const data = { ...this.address, goodsType: '生活用品', packageCount: 1, weight: 1, remark: '' };

        if (receive[0].name) {
          receive.push(data);
        } else {
          receive = [data];
        }

        lastPage.setData({
          receive: receive
        });
        uni.setStorageSync('newOrderRecieve', receive)
      } else {
        let lastReceive = lastPage.data.receive;
        lastPage.setData({
          ['receive[' + this.index + ']']: {
            ...this.address,
            goodsType: lastReceive.goodsType || '生活用品',
            packageCount: lastReceive.packageCount || 1,
            weight: lastReceive.weight || 1,
            remark: lastReceive.remark || '',
          }
        })
        // lastReceive[this.index] = {
        //     ...this.address,
        //     goodsType: lastReceive.goodsType || '生活用品',
        //     packageCount: lastReceive.packageCount || 1,
        //     weight: lastReceive.weight || 1,
        //     remark: lastReceive.remark || ''
        // };
        uni.setStorageSync('newOrderRecieve', lastReceive)
      }

      uni.navigateBack({
        delta: 1
      });
    },

    /**
     * 添加收件人
     */
    async mode3() {
      let lastPage = getCurrentPages()[getCurrentPages().length - 2];
      let address = this.address;
      address.goodsType = '生活用品';
      address.weight = 1;
      address.packageCount = 1;
      address.remark = ''; // 保存到收件人地址簿

      if (this.saveAddress) {
        const res = await this.saveReceiveAddress();

        if (!res) {
          return;
        }
      }

      let receive = lastPage.data.receive;
      if (receive.length === 1) {
        const remark = receive[0].remark
        receive = this.validateNull(receive)
        if (receive.length === 0 && remark) {
          address.remark = remark
        }
      } else {
        receive = this.validateNull(receive)
      }
      receive.push(address)
      lastPage.setData({
        receive: receive
      });
      uni.setStorageSync('newOrderRecieve', receive)
      uni.navigateBack({
        delta: 1
      });
    },

    /**
     * 新建寄件人地址簿
     */
    async mode4() {
      const res = await this.saveSendAddress(this.saveAddress);

      if (!res) {
        return;
      }

      uni.navigateBack({
        delta: 1
      });
    },

    /**
     * 新建收件人地址簿
     */
    async mode5() {
      const res = await this.saveReceiveAddress();

      if (!res) {
        return;
      }

      uni.navigateBack({
        delta: 1
      });
    },

    /**
     * 编辑寄件人地址簿
     */
    async mode6() {
      const res = await this.updateSendAddress();

      if (!res) {
        return;
      }

      uni.navigateBack({
        delta: 1
      });
    },

    /**
     * 编辑收件人地址簿
     */
    async mode7() {
      const res = await this.updateReceiveAddress();

      if (!res) {
        return;
      }

      uni.navigateBack({
        delta: 1
      });
    },

    /**
     * 智能填写编辑
     */
    mode8() {
      let lastPage = getCurrentPages()[getCurrentPages().length - 2];
      lastPage.setData({
        ['before[' + this.index + ']']: this.intellAddress,
        ['after[' + this.index + ']']: this.address
      })
      uni.navigateBack({
        delta: 1
      });
    },

    /**
     * 保存地址到寄件人地址簿
     */
    saveSendAddress: async function (isDefault) {
      const res = await addOrUpdateAddress({
        type: 1,
        name: this.address.name,
        phone: isMobile(this.address.phone) ? '' : changeTel(this.address.phone),
        mobile: isMobile(this.address.phone) ? this.address.phone : '',
        province: this.address.province,
        city: this.address.city,
        country: this.address.district,
        detail: this.address.address,
        isdefault: isDefault ? 1 : 0,
        isEffective: 1
      });

      if (!res.status) {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        });
        return false;
      }

      return true;
    },

    /**
     * 保存地址到收件人地址簿
     */
    saveReceiveAddress: async function () {
      const res = await addOrUpdateAddress({
        type: 2,
        name: this.address.name,
        phone: isMobile(this.address.phone) ? '' : changeTel(this.address.phone),
        mobile: isMobile(this.address.phone) ? this.address.phone : '',
        province: this.address.province,
        city: this.address.city,
        country: this.address.district,
        detail: this.address.address,
        isdefault: 0,
        // isdefault: isDefault ? 1 : 0,
        // receiveName: this.address.name,
        // receiveMobilePhone: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.address.phone) : this.address.phone,
        // receiveProvince: this.address.province,
        // receivesenderCity: this.address.city,
        // receivsenderCountry: this.address.district,
        // receivesenderAddr: this.address.address
      });

      if (!res.status) {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        });
        return false;
      }

      return true;
    },

    /**
     * 更新寄件人地址簿
     */
    updateSendAddress: async function () {
      const res = await addOrUpdateAddress({
        id: this.address.id,
        type: 1,
        name: this.address.name,
        phone: isMobile(this.address.phone) ? '' : changeTel(this.address.phone),
        mobile: isMobile(this.address.phone) ? this.address.phone : '',
        province: this.address.province,
        city: this.address.city,
        country: this.address.district,
        detail: this.address.address,
        isdefault: this.saveAddress ? 1 : 0
        // senderName: this.address.name,
        // senderMobilePhone: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.address.phone) : this.address.phone,
        // senderProvince: this.address.province,
        // senderCity: this.address.city,
        // senderCountry: this.address.district,
        // senderAddr: this.address.address,
        // isDefault: this.saveAddress ? 1 : 0,
        // isEffective: 1
      });

      if (!res.status) {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        });
        return false;
      }

      return true;
    },

    /**
     * 更新收件人地址簿
     */
    updateReceiveAddress: async function () {
      const res = await addOrUpdateAddress({
        id: this.address.id,
        type: 2,
        name: this.address.name,
        phone: isMobile(this.address.phone) ? '' : changeTel(this.address.phone),
        mobile: isMobile(this.address.phone) ? this.address.phone : '',
        province: this.address.province,
        city: this.address.city,
        country: this.address.district,
        detail: this.address.address,
        isdefault: 0,
        // receiveName: this.address.name,
        // receiveMobilePhone: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.address.phone) : this.address.phone,
        // receiveProvince: this.address.province,
        // receivesenderCity: this.address.city,
        // receivsenderCountry: this.address.district,
        // receivesenderAddr: this.address.address
      });

      if (!res.status) {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        });
        return false;
      }

      return true;
    },

    /**
     * 提交时校验地址信息
     */
    validateAddressConfirm: function (address) {
      if (isBlank(address.name)) {
        uni.showToast({
          title: '姓名不能为空',
          icon: 'none',
          mask: true
        });
        return false;
      }

      if (isBlank(address.phone)) {
        uni.showToast({
          title: '联系电话不能为空',
          icon: 'none',
          mask: true
        });
        return false;
      }

      if (isBlank(address.province) || isBlank(address.city) || isBlank(address.district)) {
        uni.showToast({
          title: '省市区信息不完整',
          icon: 'none',
          mask: true
        });
        return false;
      }

      if (isBlank(address.address)) {
        uni.showToast({
          title: '详细地址不能为空',
          icon: 'none',
          mask: true
        });
        return false;
      }

      if (!isMobileOrTel(address.phone)) {
        uni.showToast({
          title: '联系电话格式有误',
          icon: 'none',
          mask: true
        });
        return false;
      }

      if (address.address.length < 4 || address.address.length > 50) {
        console.log(address.address.length);
        uni.showToast({
          title: '详细地址必须在4-50个汉字之间',
          icon: 'none',
          mask: true
        });
        return false;
      }

      return true;
    },

    /**
     * 输入时动态校验
     */
    validateAddress: function (address) {
      if (isBlank(address.name)) {
        return false;
      }

      if (isBlank(address.phone)) {
        return false;
      }

      if (isBlank(address.province) || isBlank(address.city) || isBlank(address.district)) {
        return false;
      }

      if (isBlank(address.address)) {
        return false;
      }

      return true;
    },

    /**
     * 校验是否可以确认
     */
    validateCanConfirm: function () {
      this.$forceUpdate()
      if (this.validateAddress(this.address)) {
        this.setData({
          canConfirm: true
        });
      } else {
        this.setData({
          canConfirm: false
        });
      }
    },

    validateNull: function (receive) {
      for (let i = 0; i < receive.length; i++) {
        const flag = this.validateAddress(receive[i]);

        if (!flag) {
          receive.splice(i--, 1);
        }
      }

      return receive;
    },

    touchmove: function () { }
  }
};
</script>
<style scoped lang="scss">
.wrapper {
  font-family: PingFang-SC-Medium;
  color: #333;
  font-size: 28rpx;
  line-height: 40rpx;
}

.phoneBox {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-right: 20rpx;
}

.wxAddress {
  width: 44rpx;
  height: 44rpx;
  margin-top: 10rpx;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

.PrinterTotol {
  width: 100%;
  /* margin: 0 auto 10px; */
  background-color: #fff;
  position: relative;
  padding-top: 80rpx;
  text-align: center;
  overflow: hidden;
}

.closePopup {
  position: absolute;
  right: 20rpx;
  top: 20rpx;
  font-size: 60rpx;
  padding: 0 25rpx;
  color: #ccc;
}

.authText {
  font-size: 36rpx;
  color: #333333;
  margin: 30rpx 0;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  background: #00bd64;
  color: #fff;
  margin: 50rpx auto 80rpx;
}

.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}

.content {
  background: #fff;
  width: 100%;
  margin-top: 10rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.content input {
  color: #333;
  font-size: 28rpx;
  line-height: 40rpx;
}

.float-label {
  font-size: 22rpx;
  color: #ccc;
}

.error-label {
  font-size: 22rpx;
  color: #ff8a00;
}

.input-place-holder {
  font-size: 28rpx;
  color: #ccc;
  line-height: 40rpx;
}

.name-phone {
  width: 100%;
  height: 110rpx;
  background: #fff;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: center;
}

.name-phone .name {
  width: 45%;
  margin-left: 30rpx;
}

.name-phone .vertical-line {
  width: 1px;
  height: 70rpx;
  background: #e6e6e6;
}

.name-phone .phone {
  /* width: 45%; */
  margin: 0 30rpx;
}

.location {
  width: 100%;
  height: 110rpx;
  background: #fff;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
}

.location .address {
  height: 100%;
  width: 85%;
  margin-left: 30rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.location .gps {
  width: 15%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.location .gps image {
  width: 28rpx;
  height: 36rpx;
}

.full-address {
  width: 100%;
  height: 160rpx;
  background: #fff;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: center;
}

.full-address view {
  margin-left: 30rpx;
  width: 100%;
}

.horizontal-line {
  width: 720rpx;
  height: 1px;
  background: #e6e6e6;
  align-self: flex-end;
}

.intelligent-fill {
  background: #fff;
  width: 710rpx;
  margin: 60rpx 20rpx 0 20rpx;
  border-radius: 10rpx;
  box-shadow: 0 2rpx 10px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  min-height: 200rpx;
  max-height: 347rpx;
}

.intelligent-fill .title {
  font-size: 26rpx;
  line-height: 32rpx;
  color: #666;
  margin: 27rpx 0 24rpx 27rpx;
}

.intelligent-fill .horizontal-line {
  width: 650rpx;
  height: 1px;
  background: #d9d9d9;
}

.intelligent-fill .address-place-holder {
  color: #ccc;
  font-size: 28rpx;
  line-height: 40rpx;
  text-align: justify;
}

.intelligent-fill .block {
  display: flex;
  flex-direction: row;
}

.block .photoUpdateBox {
  margin: 40rpx 30rpx;
  text-align: center;
}

.intelligent-fill .address {
  height: 130rpx;
  margin-left: 30rpx;
  margin-top: 50rpx;
  font-size: 28rpx;
  line-height: 40rpx;
  color: #666;
  text-align: justify;
}

.intelligent-fill-explain {
  font-size: 24rpx;
  color: #999999;
  margin-top: 30rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.intelligent-fill-explain .feedback {
  width: 26rpx;
  height: 26rpx;
  margin-right: 10rpx;
}

.photoUpdate {
  width: 62rpx;
  height: 62rpx;
}

.jieXiBottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 35rpx;
}

.jieXiBottom .clear {
  color: #333333;
  font-size: 26rpx;
  line-height: 32rpx;
}

.jieXiBtn {
  display: inline-block;
  background: #3b95fa;
  border-radius: 10rpx;
  color: #fff;
  font-size: 28rpx;
  line-height: 36rpx;
  padding: 10rpx 40rpx;
  margin-left: 40rpx;
}

.save-address {
  margin: 20rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-right: 40rpx;
}

.save-address .clear-data {
  color: #3b95fa;
}

.save-address text {
  font-size: 26rpx;
  color: #999;
}

.submit-bar {
  width: 750rpx;
  height: 100rpx;
  background: #fff;
  position: fixed;
  left: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 1px 1px 7rpx #e6e6e6 inset;
}

.submit-bar .submit-btn {
  width: 690rpx;
  height: 80rpx;
  background: #3b95fa;
  border-radius: 10rpx;
  color: #fff;
  font-size: 32rpx;
  line-height: 36rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.submit-bar .disable {
  background: #ccc;
}

.explain-popup-root {
  border-radius: 10rpx;
}

.explain-popup {
  width: 540rpx;
  height: 707.8rpx;
  display: flex;
  flex-direction: column;
}

.explain-popup .title {
  font-size: 32rpx;
  line-height: 32rpx;
  color: #333;
  margin-top: 39rpx;
  margin-bottom: 63rpx;
  margin-left: 127rpx;
  margin-right: 127rpx;
}

.explain-popup .close {
  width: 24rpx;
  height: 24rpx;
  position: absolute;
  right: 38rpx;
  top: 39rpx;
}

.explain-popup .explain-info {
  font-size: 28rpx;
  line-height: 32rpx;
  color: #333;
  display: flex;
  flex-direction: row;
}

.explain-popup .explain-info .label {
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #3b95fa;
  margin-left: 40rpx;
  margin-right: 20rpx;
  color: #fff;
  font-size: 22rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.explain-popup .explain-info .text {
  width: 389rpx;
  text-align: justify;
}

.explain-popup .address-explain {
  width: 448rpx;
  height: 168rpx;
  margin: 30rpx 40rpx;
}
</style>
