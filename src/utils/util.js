import { isEmpty } from '@/utils/lang'

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}
const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()
  return `${[year, month, day].map(formatNumber).join('-')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

const formatDate = (date, fomart, d) => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  if (d === 'date') {
    return [year, month, day].map(formatNumber).join(fomart)
  }

  if (d === 'month') {
    return [year, month].map(formatNumber).join(fomart)
  }

  return `${[year, month, day].map(formatNumber).join('-')} ${[hour, minute, second].map(formatNumber).join(':')}`
} // 获取每月的天数

function mGetDate(date) {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const d = new Date(year, month, 0)
  return d.getDate()
} // 获得某月的天数

function getMonthDays(nowYear, myMonth) {
  const monthStartDate = new Date(nowYear, myMonth, 1)
  const monthEndDate = new Date(nowYear, myMonth + 1, 1)
  const days = (monthEndDate - monthStartDate) / (1000 * 60 * 60 * 24)
  return days
} // 商品价格格式

const price = value => {
  let n = value.indexOf('.')

  if (n > 0) {
    if (value.slice(0, n).length > 1 && value.slice(0, 1) === 0) {
      n -= 1
      value = value.slice(1, value.length)
    }

    if (value.slice(n + 1, value.length).length > 2) {
      value = value.slice(0, n + 1) + value.slice(n + 1, n + 3)
    }

    if (value.slice(n + 1, value.length).length === 1) {
      value += '0'
    }
  } else if (value) {
    value += '.00'
  }

  return value
} // 姓名省略

const formatName = name => {
  return name.length > 4
    ? `${name
        .split('')
        .splice(0, 2)
        .join('')}···`
    : name
}
// 日期为个位数时在其前加‘0’
const parseAddAddress = address => {
  const list = uni.getStorageSync('region')
  const proviceIndex = list.findIndex(item => item.text === address.province)
  if (proviceIndex === -1) {
    const proviceJson = {
      text: address.province,
      value: address.provinceId,
      children: [
        {
          text: address.city,
          value: address.cityId,
          children: [
            {
              text: address.district,
              value: address.districtId
            }
          ]
        }
      ]
    }
    list.push(proviceJson)
  } else {
    const cityIndex = list[proviceIndex].children.findIndex(item => item.text === address.city)
    if (cityIndex === -1) {
      const cityJson = {
        text: address.city,
        value: address.cityId,
        children: [
          {
            text: address.county,
            value: address.countyId
          }
        ]
      }
      list[proviceIndex].children.push(cityJson)
    } else {
      const countyIndex = list[proviceIndex].children[cityIndex].children.findIndex(
        item => item.text === address.county
      )
      if (countyIndex === -1) {
        const countyJson = {
          text: address.county,
          value: address.countyId
        }
        list[proviceIndex].children[cityIndex].children.push(countyJson)
      }
    }
  }
  uni.setStorageSync('region', list)
  console.log(list)
  return list
}
const showModal = content => {
  uni.showModal({
    title: '提示',
    content,
    showCancel: false,
    confirmText: '确定',
    cancelColor: '#333333',
    confirmColor: '#0659EE'
  })
}

const showToast = (content, image, duration) => {
  uni.showToast({
    title: content,
    mask: true,
    image,
    duration: duration || 1500
  })
} // 计算滑动角度  start 起点坐标  end 终点坐标

const angle = (start, end) => {
  const _X = end.X - start.X

  const _Y = end.Y - start.Y

  return (360 * Math.atan(_Y / _X)) / (2 * Math.PI) // 返回正切值
} // 处理年月日

const yearMonthDay = date => {
  const year = date.getFullYear()
  let month = date.getMonth() + 1
  let day = date.getDate()

  if (month < 10) {
    month = `0${month}`
  }

  if (day < 10) {
    day = `0${day}`
  }

  return `${year}-${month}-${day}`
}

const countDown = date => {
  const newdate = date.replace(/-/g, '/')
  const nowtime = new Date()
  const endtime = new Date(newdate)
  const lefttime = parseInt((endtime.getTime() - nowtime.getTime()) / 1000)
  const h = parseInt((lefttime / (60 * 60)) % 24)
  const m = parseInt((lefttime / 60) % 60)
  return `${h}小时${m}分`
}

const isBlank = str => {
  if (str == null || typeof str === 'undefined' || str == '' || str.replace(/(^\s*)|(\s*$)/g, '') == '') {
    return true
  }

  return false
}

const isNotBlank = str => {
  return !isBlank(str)
}

const isMobile = str => {
  const tmp = /^[1][3-9]\d{9}$/
  const reg = new RegExp(tmp, 'g')
  return reg.exec(str)
}

// 是否是手机号, 可支持虚拟号
const isMobileOrVirtual = str => {
  const tmp = /^[1][3-9]\d{9}(-\d{4})?$/ // 正则比isMobile里多了(-\d{4})?
  const reg = new RegExp(tmp, 'g')
  return reg.exec(str)
}

const isTelS = str => {
  const tmp = /^0\d{2,3}-?\d{7,8}$/
  const reg = new RegExp(tmp, 'g')
  return reg.exec(str)
}

const isVirtualTelS = str => {
  const tmp = / ^([1][3-9]\\d{9}|(6|9)\\d{7}|[0][9]\\d{8}|[6]([8|6])\\d{5})$|^(\d{11})([-*])(\d{4})$/
  const reg = new RegExp(tmp, 'g')
  return reg.exec(str)
}

// 固话 || 手机 正则
const isMobileOrTelS = str => {
  let res = false
  if (isMobile(str) || isTelS(str)) {
    res = true
  }
  if (isVirtualTelS(str)) {
    res = true
  }
  return res
}

const isMobileOrTel = str => {
  const tmp = /^[1][3-9]\d{9}$|^([6|9])\d{7}$|^[0][9]\d{8}$|^[6]([8|6])\d{5}$|^((\d{7,8})|([0]\d{2,3})(-|\*?)(\d{7,8})|([0]\d{2,3})(-|\*?)(\d{7,8})(-|\*)(\d{1,4})|(\d{7,8})(-|\*)(\d{1,4}))$|^(0\d{2,3})?(-?)400\d{7}$|^(0\d{2,3})?(-?)800\d{7}$/
  const reg = new RegExp(tmp, 'g')
  return reg.exec(str)
}

const isMobileOrTelAndVirtualTel = str => {
  let res = false
  if (isMobileOrTel(str)) {
    res = true
  }
  if (isVirtualTelS(str)) {
    res = true
  }
  return res
}

const changeTel = str => {
  if (!str || str.length < 10) return str
  if (str[0] === '0') {
    if (str[1] === '1' || str[1] === '2') {
      if (str[3] === '-') {
        return str
      }
      return `${str.substring(0, 3)}-${str.substring(3, str.length)}`
    }
    if (str[4] === '-') {
      return str
    }
    return `${str.substring(0, 4)}-${str.substring(4, str.length)}`
  }
  return str
}
const isDecimal2 = str => {
  const tmp = /^([0-9]{1,})(.[0-9]{1,2})?$/
  const reg = new RegExp(tmp, 'g')
  return reg.exec(str)
}

const isNumber = str => {
  const tmp = /^[0-9]*$/
  const reg = new RegExp(tmp, 'g')
  return reg.test(str)
}

const isIdCard = str => {
  const tmp = /(^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$)|(^[1-9]\d{5}\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{2}$)/
  const reg = new RegExp(tmp, 'g')
  return reg.exec(str)
}
const reportEvent = (name, data) => {
  // #ifdef MP-WEIXIN
  if (uni.canIUse('reportEvent')) {
    wx.reportEvent(name, data)
  }
  // #endif
}
/** 解析url中的参数值
 *
 * @example
 * const scene = getQueryVariable('"pages/index/index?scene=id%3AIKXUJa25287%3Btype%3Asendcode', 'scene')
 * console.log(secne) // id%3AIKXUJa25287%3Btype%3Asendcode
 *
 * @param {String} url
 * @param {String} variable
 *
 * @returns url中的参数值
 */

const getQueryVariable = (url, variable) => {
  const i = url.indexOf('?')

  if (i >= 0) {
    const parts = url.substr(i + 1).split('&')
    const parameters = new Object()

    for (let j = 0; j < parts.length; j++) {
      const part = parts[j]

      if (part.length > 0) {
        const x = part.indexOf('=')

        if (x >= 0) {
          parameters[part.substr(0, x)] = part.substr(x + 1)
        }
      }
    }

    console.log(parameters)
    return parameters[variable]
  }
}
/**
 * 根据中通省市区信息校验智能解析的省市区是否正确
 *
 * @param province 省
 * @param city     市
 * @param district 区
 * @return string
 */

const validateAddress = (province, city, district) => {
  let region = uni.getStorageSync('region')
  region = region && Array.isArray(region) ? region : []
  const provinceRes = region.find(item => item.text === province)

  if (!provinceRes) {
    return '省'
  }

  const cityRes = provinceRes.children.find(item => item.text === city)

  if (!cityRes) {
    return '市'
  }
  if (!cityRes.children || cityRes.children.length === 0) {
    return ''
  }
  const districtRes = cityRes.children.find(item => item.text === district)

  if (!districtRes) {
    return '区'
  }

  return ''
}

class Event {
  constructor() {
    this._callbacks = {}
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new Event()
    }

    return this.instance
  }
  /**
   * 监听事件
   */

  on(eventName, callback) {
    const _self = this

    if (!_self._callbacks[eventName]) {
      _self._callbacks[eventName] = []
    }

    _self._callbacks[eventName].push(callback)
  }
  /**
   * 取消监听
   */

  off(eventName, callback) {
    const _self = this

    const callbacks = _self._callbacks[eventName]

    if (!callbacks) {
      return
    }

    let index = -1

    for (let i = 0; i < callbacks.length; i++) {
      if (callbacks[i] === callback) {
        index = i
        break
      }
    }

    if (index < 0) {
      return
    }

    _self._callbacks[eventName].splice(index, 1)
  }
  /**
   * 触发事件
   */

  trigger(eventName) {
    const _self = this

    console.log(`触发事件:${eventName}`)
    const callbacks = _self._callbacks[eventName]

    if (!callbacks || !callbacks.length) {
      return
    }

    const args = Array.prototype.slice.call(arguments, 1)

    for (let i = 0; i < callbacks.length; i++) {
      callbacks[i].apply(this, args)
    }
  }
}

const encryptMobile = function(mobile) {
  if (mobile) {
    return `${mobile.substring(0, 3)}****${mobile.substring(mobile.length - 4)}`
  }
  return ''
}

function copyValue(value) {
  uni.setClipboardData({
    data: value
  })
}

function makePhoneCall(value) {
  console.log(getApp().globalData.userSystem)

  if (getApp().globalData.userSystem.indexOf('IOS') != -1) {
    uni.makePhoneCall({
      phoneNumber: value
    })
  } else {
    uni.showModal({
      title: '',
      content: value,
      confirmText: '拨打',
      cancelColor: '#333333',
      confirmColor: '#0659EE',
      success: res => {
        if (res.confirm) {
          uni.makePhoneCall({
            phoneNumber: value
          })
        }
      }
    })
  }
}
function getClientTitleBarInfo() {
  try {
    const info = uni.getSystemInfoSync()
    const rpxRatio = 750 / info.windowWidth
    const statusBarHeight = parseInt(info.statusBarHeight * rpxRatio)
    const titleBarHeight = parseInt(44 * rpxRatio)
    const totalBarHeight = titleBarHeight + statusBarHeight
    return {
      totalBarHeight,
      statusBarHeight,
      titleBarHeight
    }
  } catch (err) {
    return {
      totalBarHeight: 128,
      statusBarHeight: 40,
      titleBarHeight: 88
    }
  }
}

let systemInfo = {
  mobileType: undefined,
  system: undefined,
  version: undefined
}

function getMobileType() {
  if (systemInfo.mobileType) {
    return systemInfo
  }
  const res = uni.getSystemInfoSync()
  const system = res.system.toLowerCase()
  const mobileType = system.indexOf('ios') > -1 ? 'ios' : 'android'
  systemInfo = {
    mobileType,
    system,
    version: res.version
  }
  return systemInfo
}

// 防抖
const debounce = (fn, delay) => {
  let timer = null
  // eslint-disable-next-line space-before-function-paren
  return function() {
    const context = this
    const args = arguments
    clearTimeout(timer)
    // eslint-disable-next-line space-before-function-paren
    timer = setTimeout(function() {
      fn.apply(context, args)
    }, delay)
  }
}

const showTip = (str, icon, duration) => {
  uni.showToast({
    title: str,
    icon: icon || 'none',
    duration: duration || 1500
  })
}
// 复制 信息
const copyInfo = (str, message) => {
  return new Promise((resolve, reject) => {
    if (str) {
      uni.setClipboardData({
        data: str,
        success(res) {
          if (message) {
            showTip(message)
          } else {
            showTip('复制成功')
          }
          resolve(res)
        },
        fail() {
          showTip('复制失败，请重新尝试！')
        }
      })
    }
  })
}

/**
 * 获取地址文本
 */
const concatAddress = data => {
  if (!data) {
    return ''
  }
  return `${data.province || ''}${data.city || ''}${data.district || ''}${data.address || ''}`
}

/**
 * h5随机数
 */
const h5Count = () => {
  const i = Math.random() * (999999 - 100000) + 100000
  const j = parseInt(i, 15)
  return j
}

const parseScene = function(querystring) {
  const list = querystring.split(';') || []
  const ret = {}

  list.forEach(function(item) {
    const slices = item.split(':')
    const key = slices[0]
    const val = slices[1]

    if (ret[key]) {
      ret[key] = Array.isArray(ret[key]) ? ret[key] : [ret[key]]
      ret[key].push(val)
    } else {
      ret[key] = val
    }
  })

  return ret
}

const UUID = data => {
  return `${Date.now().toString(10)}${Math.random()
    .toString(10)
    .substr(2, 5)}`
}

const picRandomName = count => {
  const str = 'a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,0,1,2,3,4,5,6,7,8,9'
  const arr = str.split(',')
  let rand = ''
  for (let i = 0; i < count; i++) {
    rand += arr[Math.floor(Math.random() * 36)]
  }
  return rand
}

// 营业执照-社会统一信用代码 正则
const icertificateNum = str => {
  if (!str) {
    return false
  }
  const reg = /^[0-9A-HJ-NPQRTUWXY]{2}\d{6}[0-9A-HJ-NPQRTUWXY]{10}$/
  if (reg.test(str)) {
    return true
  }
  return false
}

// 身份证号 正则
const idCardValide = idCard => {
  if (!idCard) {
    return false
  }
  const idVa = /^[1-9][0-9]{5}(19|20)[0-9]{2}((01|03|05|07|08|10|12)(0[1-9]|[1-2][0-9]|3[0-1])|(04|06|09|11)(0[1-9]|[1-2][0-9]|30)|02(0[1-9]|[1-2][0-9]))[0-9]{3}([0-9]|x|X)$/
  if (idVa.test(idCard)) {
    return true
  }
  return false
}

function keepTwoDecimalFull(num) {
  let result = parseFloat(num)
  if (isNaN(result)) {
    return false
  }
  result = Math.round(num * 100) / 100
  let s_x = result.toString() // 将数字转换为字符串
  let pos_decimal = s_x.indexOf('.') // 小数点的索引值
  // 当整数时，pos_decimal=-1 自动补0
  if (pos_decimal < 0) {
    pos_decimal = s_x.length
    s_x += '.'
  }
  // 当数字的长度< 小数点索引+2时，补0
  while (s_x.length <= pos_decimal + 2) {
    s_x += '0'
  }
  return s_x
}

// 验证该地址是否属于港澳台
const checkProvinceGangAoTai = info => {
  if (!info || !info.province) {
    return false
  }

  const list = ['香港', '澳门', '澳門', '台湾', '台灣']
  for (let i = 0; i < list.length; i++) {
    if (info.province.indexOf(list[i]) > -1) {
      return true
    }
  }
  return false
}

// 信息是否有【不校验完整】
const isHasInfo = val => {
  let res = false
  if (!isEmpty(val)) {
    if (val.name || val.phone || val.province || val.city || val.district || val.address) {
      res = true
    }
  }
  return res
}

const LatOrLongToFixed = (point, length) => {
  if (point.latitude && point.longitude) {
    point.latitude = Number(Number(point.latitude).toFixed(length))
    point.longitude = Number(Number(point.longitude).toFixed(length))
  }
  if (point.siteLatitude && point.siteLongitude) {
    point.siteLatitude = Number(point.siteLatitude.toFixed(length))
    point.siteLongitude = Number(point.siteLongitude.toFixed(length))
  }
  if (point.districtLatitude && point.districtLongitude) {
    point.districtLatitude = Number(point.districtLatitude.toFixed(length))
    point.districtLongitude = Number(point.districtLongitude.toFixed(length))
  }
}

const parseUrlParams = url => {
  const params = {}
  const urlParts = url.split('?')

  if (urlParts.length > 1) {
    const queryString = urlParts[1]
    const pairs = queryString.split('&')

    for (let i = 0; i < pairs.length; i++) {
      const pair = pairs[i].split('=')
      const key = decodeURIComponent(pair[0])
      const value = pair.length > 1 ? decodeURIComponent(pair[1]) : ''
      params[key] = value
    }
  }

  return params
}
const getPlatform = () => {
  let res = ''
  // #ifdef MP-WEIXIN
  res = 'weixin'
  // #endif
  // #ifdef MP-BAIDU
  res = 'baidu'
  // #endif
  // #ifdef MP-ALIPAY
  res = 'alipay'
  // #endif
  // #ifdef MP-TOUTIAO
  res = 'toutiao'
  // #endif
  // #ifdef MP-TAOBAO
  res = 'taobao'
  // #endif
  return res
}

const helpUrl =
  'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247485002&idx=1&sn=2bd10ed6bdda6f28a490b09bfa374281&chksm=ebe5def6dc9257e0f626008c2df7050e6f1c98b0659b63daeb7d3e679d76d8cfecc83a8ed7d5&token=1185554619&lang=zh_CN#rd'

module.exports = {
  formatNumber,
  formatTime,
  formatDate,
  price,
  countDown,
  formatName,
  showModal,
  showToast,
  angle,
  yearMonthDay,
  isBlank,
  isNotBlank,
  isMobile,
  isMobileOrVirtual,
  isVirtualTelS,
  isTelS,
  isMobileOrTel,
  isMobileOrTelAndVirtualTel,
  isDecimal2,
  isIdCard,
  getQueryVariable,
  validateAddress,
  event: Event.getInstance(),
  isNumber,
  mGetDate,
  getMonthDays,
  encryptMobile,
  copyValue,
  makePhoneCall,
  getClientTitleBarInfo,
  parseAddAddress,
  changeTel,
  reportEvent,
  getMobileType, // 获取手机系统（ios, android）
  debounce,
  showTip,
  copyInfo,
  concatAddress,
  parseScene,
  h5Count,
  UUID,
  picRandomName,
  icertificateNum,
  idCardValide,
  keepTwoDecimalFull,
  isMobileOrTelS,
  checkProvinceGangAoTai,
  isHasInfo,
  LatOrLongToFixed,
  parseUrlParams,
  helpUrl,
  getPlatform
}
