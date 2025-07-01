<script>
import { dto } from '@/utils/userDto.js'
import { initUserInfoFromApp, handleUserLogin } from '@/utils/userLogin'
import { loadSystemInfo, loadRegionData } from '@/api/address'
import STORAGE_KEY from '@/constants/storageKey'
import { defaultSkinData } from '@/config/defaultSkin'
import { MUTATION_TYPES } from '@/store/basic_modules/basicInfo'
import store from './store/store.js'
import { formatName } from './utils/menu'
import { refreshToken } from './utils/service.js'

const { zcat } = require('./utils/zcat.uni.min.js')
// const query = {
//   sheetList: ['ZTO2511720011482650', 'ZTO2511719980393447'],
//   siteCode: '00007',
//   token: 'h/BdHoFG4B/0KkUrJcxbCHr94u7u7I9q+KVGvxS7ZLY=',
//   source: 'zzt'
// }
export default {
  data() {
    return {}
  },
  onLaunch(obj) {
    console.log('onLaunch0:', obj)
    this.$zcat.trackEvent('冷启动')
    this.globalData.update()
    if (obj && obj.query) {
      console.log('----onLaunch:', obj.query)
      this.globalData.query = obj.query
    }
    // this.globalData.query = query
    this.globalData.scene = obj.scene // 订单信息转指令所需要code
    loadRegionData() // 判断是否支持蓝牙
    loadSystemInfo(this)

    // #ifdef MP-ALIPAY
    if (obj.query?.qrCode) {
      const qrCode = decodeURIComponent(obj.query.qrCode)
      this.globalData.qrCode = qrCode
      this.globalData.zcatTrack('面单充值分享二维码-扫码', '支付宝扫码启动')
    }
    // #endif
    // #ifdef  MP-WEIXIN
    this.loadSkinData()
    // #endif
    // #ifdef H5
    initUserInfoFromApp()
    // #endif

    // 被C端半屏打开传递来的token
    if (obj.referrerInfo && obj.referrerInfo.extraData) {
      console.log('obj.extraData', obj.referrerInfo.extraData)
      const userDto = dto.getUserDto || {}
      dto.setUserDto = {
        ...userDto,
        xToken: obj.referrerInfo.extraData.token
      }
      this.globalData.cToken = obj.referrerInfo.extraData.token
      this.$nextTick(() => {
        console.log('准备刷token')
        this.handleRefreshToken()
      })
    }
  },
  async onShow(options) {
    if (options && options.query) {
      console.log('----onShow:', options)
      this.globalData.query = options.query
    }
    console.log('----options:', options)
    console.log('----this.globalData.cToken:', this.globalData.cToken)
    // 热启动，不是C端打开需要清除cToken,且去除手机号信息，再来一个次静默登录
    if (!options?.referrerInfo?.extraData?.token && this.globalData.cToken) {
      this.globalData.cToken = null
      store.dispatch('setState', {
        userId: null,
        xToken: null,
        mobile: null
      })
      const loginRes = await handleUserLogin(false)
      console.log('apploginRes', loginRes)
    }

    if (options?.referrerInfo?.extraData?.token && this.globalData.cToken !== options.referrerInfo.extraData.token) {
      this.$nextTick(() => {
        console.log('准备刷token')
        this.globalData.cToken = options.referrerInfo.extraData.token
        this.handleRefreshToken()
      })
    }

    // #ifdef  MP-WEIXIN
    this.loadSkinData()
    // #endif
    this.$zcat.trackEvent('热启动')
  },
  methods: {
    handleRefreshToken() {
      refreshToken('2').then(res => {
        if (!res.status || !res.success) {
          // 刷新token未成功, 需要抛异常出去, 弹出重新登录弹框
          console.log('token刷新失败')
        } else {
          const result = res.result || {}
          const userDto = dto.getUserDto || {}
          dto.setUserDto = {
            ...userDto,
            userId: result.userId,
            xToken: result.token,
            mobile: result.mobile,
            openId: result.openId || '',
            username: result.username
          }
          console.log('refreshToken===>  dto.setUserDto', dto.setUserDto)
          store.dispatch('setState', {
            userId: result.userId,
            xToken: result.token,
            mobile: result.mobile,
            openID: result.openId
          })
        }
      })
    },
    loadSkinData() {
      const curSkinData = uni.getStorageSync(STORAGE_KEY.SKIN_DATA)
      const cloneSkinData = JSON.parse(JSON.stringify(defaultSkinData))
      if (!curSkinData || JSON.stringify(cloneSkinData) !== JSON.stringify(curSkinData)) {
        store.commit(MUTATION_TYPES.SET_SKIN_DATA, cloneSkinData)
        uni.setStorageSync(STORAGE_KEY.SKIN_DATA, cloneSkinData)
      }
    }
  },
  globalData: {
    /**
     * 进入小程序时携带的参数，分享下单和申请协议快递员时需要用到
     */
    query: null,

    /**
     * 进入小程序的场景值
     */
    scene: null,

    /**
     * 进入小程序的二维码值
     */
    qrCode: null,

    /**
     * 是否利用扫一扫
     */
    isScan: false,

    /**
     * 当前微信版本是否支持蓝牙 API
     */
    supportBlue: false,

    /**
     * 保存用户所使用的系统，ANDROID 或者 IOS
     */
    userSystem: null,

    /**
     * 当前支持的打印机类型
     */
    supportPrinters: [
      'JLP352',
      'ZTO588',
      'ZTO688',
      'XT423',
      'QR380A',
      'QR-380A',
      'QR386A',
      'QR-386A',
      'HM-A320',
      'MobilePrinter',
      'QR-365',
      'HM-A310',
      'HM-A300',
      'HM-A320',
      'N31BT',
      'HM-A300E',
      'QR-368BT',
      'CX-PP805'
    ],

    /**
     * 保存打开蓝牙搜索到的蓝牙打印机列表
     */
    foundPrinters: [],

    /**
     * 保存用户已绑定的电子面单账号
     */
    electronicInfoGetDTOList: [],

    /**
     * 首页我的订单选项跳转到tab页我的订单
     */
    order_id: 0,

    /**
     * 搜索框内的值，用于编辑保存后显示原来搜索的内容
     */
    searchValue: '',

    /**
     * 新增订单，已选寄件人地址（协议客户之前的版本使用）
     */
    sendInfo: '',

    /**
     * 新增订单，已选收件人地址（协议客户之前的版本使用）
     */
    recInfo: [],

    /**
     * 待发货、问题件订单详情数据存储
     */
    detailInfo: '',

    /**
     * 店铺 Id
     */
    shopId: '',

    /**
     * 店铺名称
     */
    shopName: '',

    /**
     * 未打印订单详情收件人信息
     */
    unPrintRecDetailInfo: null,

    /**
     * 确定打印按钮是否锁定
     */
    isPrintOk: false,

    /**
     * 是否已经在index页面连接过搜索连接过打印机
     */
    printerIsSearch: false,

    /**
     * 买家查看分享页面收件人地址信息
     */
    shareRecList: {},

    /**
     * 分享页面商品各数量
     */
    goodsNum: [],

    /**
     * 每次新增或修改电子面单，状态改为 true，调用查询接口
     */
    // eFaceTamp: false,

    /**
     * 授权跳转页面标识（协议客户之前的版本使用）
     */
    // bindTag: false,

    unicodeChrData: '',
    ansicodeChrData: '',
    eFaceTamp: false,

    // 每次新增或修改电子面单,状态改为true,调用查询接口
    bindTag: false,

    // 授权跳转页面标识
    startPrinting: false,

    // 触发打印
    lastInterval: 0,

    tabbarIndex: 0,

    // 打印列表
    orderList: [],

    store,
    pagePreLoad: new Map(),
    cToken: null, // c端token

    // 检查是否有新版本
    update() {
      const updateManager = uni.getUpdateManager()
      updateManager.onUpdateReady(function() {
        uni.showModal({
          title: '更新提示',
          content: '新版本已经准备好，是否重启应用？',
          cancelColor: '#333333',
          confirmColor: '#3B95FA',
          success(res) {
            if (res.confirm) {
              // 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
              updateManager.applyUpdate()
            }
          }
        })
      })
    },

    /**
     * 用于存储页面跳转时，预请求的Promise实例
     * 该接口应该用于在页面切换时调用，充分利用页面加载过程
     * 这里，只做成单条数据缓存
     *
     * @param {String} key
     * @param {Promise} promise
     */
    putPreloadData(key, promise) {
      this.pagePreLoad.set(key, promise)
    },

    /**
     * 获取页面预请求的Promise实例，用于后续的接口数据处理，
     * 取出后，立即清空
     *
     * @param {String} key
     */
    getPreloadData(key) {
      const temp = this.pagePreLoad.get(key)
      this.pagePreLoad.delete(key)
      return temp
    },
    zcatTrack(tag1, tag2, tag3) {
      const pages = getCurrentPages()
      const currentPage = pages[pages.length - 1]
      const fullName = formatName(currentPage.route)
      console.log('currentPage:fullName', fullName)
      zcat.trackEvent(fullName, tag1, tag2, tag3)
    }
  }
}
</script>
<style lang="scss">
@import 'scss/send.scss';
// @import 'scss/z-zto.scss';
page {
  background: #f5f8fc;
}
switch:disabled {
  border-color: #d1d1d1 !important;
}

.loadOver {
  width: 100%;
  height: 70rpx;
  line-height: 70rpx;
  text-align: center;
  color: #999;
  font-size: 24rpx;
}

.absolute-right30 {
  position: absolute;
  right: 30rpx;
  top: 50%;
  margin-top: -18rpx;
}

.absolute-left30 {
  position: absolute;
  left: 30rpx;
  top: 50%;
  margin-top: -18rpx;
}

.absolute-right20 {
  position: absolute;
  right: 20rpx;
  top: 50%;
}

.absolute-left20 {
  position: absolute;
  left: 20rpx;
  top: 50%;
}

.navigator-hover {
  background-color: #fff;
}

.font-size-16 {
  font-size: 32rpx;
}

.mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  width: 100%;
  height: 100%;
  background-color: #000;
  opacity: 0.5;
}

.btn100 {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 30;
  width: 100%;
  height: 100rpx;
  line-height: 100rpx;
  color: #fff;
  border-radius: 0;
}

.btn50-box {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 20;
  height: 100rpx;
}

.btn50 {
  display: inline-block;
  width: 50%;
  height: 100rpx;
  line-height: 100rpx;
  color: #fff;
  border-radius: 0;
  font-size: 32rpx;
}

.btn50::after,
.btn100::after {
  border: none;
}

button[type='primary'] {
  color: #fff;
  background-color: #0659ee;
}

button[type='_primary'] {
  color: #fff;
  background-color: #ff9515;
}

button[type='__primary'] {
  color: #0659ee;
  border: 1px solid #0659ee;
  background-color: #fff;
}

button[type='primary']::after,
button[type='_primary']::after,
button[type='__primary']::after {
  border: none;
}

button[type='default'] {
  color: #fff;
  background-color: #ccc;
}

button[type='_default'] {
  color: #fff;
  background-color: #bfbfbf;
}

button[type='__default'] {
  color: #999;
  background-color: #fff;
}

.button-hover[type='__default'] {
  color: rgba(153, 153, 153, 0.88);
  background-color: rgba(255, 255, 255, 0.99);
}

.button-hover[type='primary'] {
  color: rgba(255, 255, 255, 0.88);
  background-color: rgba(15, 146, 244, 0.99);
}

.button-hover[type='_primary'] {
  color: rgba(255, 255, 255, 0.88);
  background-color: rgba(255, 149, 21, 0.99);
}

.button-hover[type='__primary'] {
  color: rgba(15, 146, 244, 0.88);
  border: 1px solid rgba(15, 146, 244, 0.88);
  background-color: rgba(255, 255, 255, 0.99);
}

.button-hover[type='default'] {
  color: rgba(255, 255, 255, 0.88);
  background-color: rgba(204, 204, 204, 0.99);
}

.button-hover[type='_default'] {
  color: rgba(255, 255, 255, 0.88);
  background-color: rgba(191, 191, 191, 0.99);
}

.placeholder24 {
  font-size: 24rpx;
  color: #999;
}

.placeholder26 {
  font-size: 26rpx;
  color: #999;
}

.placeholder28 {
  font-size: 28rpx;
  color: #999;
}

.placeholder32 {
  font-size: 32rpx;
  color: #999;
}

icon {
  vertical-align: middle;
}

button.open_type {
  position: relative;
  display: inline-block;
  margin-left: 0;
  margin-right: 0;
  padding-left: 0;
  padding-right: 0;
  box-sizing: border-box;
  font-size: 28rpx;
  text-align: left;
  text-decoration: none;
  line-height: 1;
  border-radius: 0;
  -webkit-tap-highlight-color: transparent;
  overflow: hidden;
  color: #000;
  background-color: #fff;
}

.open_type::after {
  border: none;
}

.open_type.button-hover {
  background-color: #fff;
}

.right-arrow {
  display: inline-block;
  content: '';
  height: 16rpx;
  width: 16rpx;
  border-width: 1px 1px 0 0;
  border-color: #999;
  border-style: solid;
  transform: rotate(45deg);
}

.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.text-ellipsis {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
}

.copy-img {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 22rpx;
  height: 22rpx;
  margin-left: 20rpx;
  margin-right: 10rpx;
}

.copy-img::before {
  position: absolute;
  content: '';
  top: 0;
  left: 0;
  width: 17rpx;
  height: 17rpx;
  border-top: 2rpx solid #ccc;
  border-left: 2rpx solid #ccc;
}

.copy-img::after {
  position: absolute;
  content: '';
  top: 6rpx;
  left: 6rpx;
  width: 16rpx;
  height: 16rpx;
  border: 2rpx solid #ccc;
}
/* 公共按钮样式 */
.opt-btn {
  display: inline-block;
  width: 150rpx;
  height: 60rpx;
  line-height: 60rpx;
  text-align: center;
  border-radius: 60rpx;
  background: #fff;
  color: #333;
  border: 1px solid #e5e5e5;
}
.platform-logo-1 {
  background: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:b3b4c23283d741968e6ba3b4b1ce3c51.png')
    no-repeat no-repeat center;
}
.platform-logo-6 {
  background: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:0fe63b822107455eb329186c839adf87.png')
    no-repeat no-repeat center;
}
.platform-logo-5 {
  background: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:c383010255f34d7db23735c887e3188d.png')
    no-repeat no-repeat center;
}
.platform-logo-3 {
  background: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/electornicType/jd-icon.png') no-repeat
    no-repeat center;
}
.platform-logo-2 {
  background: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:25304e3e662c4025a45f22fe864cb1ee.png')
    no-repeat no-repeat center;
}
.platform-logo-7 {
  background: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:d825c022dfeb485b939d6c99f871582b.png')
    no-repeat no-repeat center;
}
.platform-logo-4 {
  background: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:a49d4b551b414493baed0cfc9147697e.png')
    no-repeat no-repeat center;
}
.platform-logo-8 {
  background: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:04122933646f4e6ba635614ecdbdbe79.png')
    no-repeat no-repeat center;
}
.platform-logo-9 {
  background: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:599f84096d574eeb9ef9fdd3ddd17127.png')
    no-repeat no-repeat center;
}
.expressCompanyLogo-ZTO {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/zto.png');
}
.expressCompanyLogo-YT,
.expressCompanyLogo-YTO {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/yt-icon.png');
}
.expressCompanyLogo-YD,
.expressCompanyLogo-YUNDA {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/yd-icon.png');
}
.expressCompanyLogo-EMS {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/ems.png');
}
.expressCompanyLogo-BEST,
.expressCompanyLogo-HTKY {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/bsht.png');
}
.expressCompanyLogo-SF {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/sf-icon.png');
}
.expressCompanyLogo-ST,
.expressCompanyLogo-STO {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/st-icon.png');
}
.expressCompanyLogo-ZJS {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/zjs.png');
}
.expressCompanyLogo-DBKD {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/zjs.png');
}
.expressCompanyLogo-DBWL {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/DBWL.png');
}
.expressCompanyLogo-DNWL {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/DNWL.png');
}
.expressCompanyLogo-FWSY {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/FWSY.png');
}
.expressCompanyLogo-JD {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/JD-ICON.png');
}
.expressCompanyLogo-JT {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/JT-ICON.png');
}
.expressCompanyLogo-KYSY {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/KYSY.png');
}
.expressCompanyLogo-SNWL {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/SNWL.png');
}
.expressCompanyLogo-SURE {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/SURE.png');
}
.expressCompanyLogo-YSKD {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/YSKD.png');
}
.expressCompanyLogo-XFWL {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/XFWL.png');
}
.expressCompanyLogo-YCKY {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/YCKY.png');
}
.expressCompanyLogo-YZKDBG {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/YZKDBG.png');
}
.expressCompanyLogo-ZYKD {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/ZYKD.png');
}
.expressCompanyLogo-ZTOLL {
  background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/expressCompany/ZTOLL.png');
}
view[class*=' expressCompanyLogo-'],
view[class^='expressCompanyLogo-'] {
  width: 20px;
  height: 20px;
  background-repeat: no-repeat;
  background-position: center center;
  background-size: 100%;
}
</style>
