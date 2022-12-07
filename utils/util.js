const formatTime = (date) => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();
  const minute = date.getMinutes();
  const second = date.getSeconds();
  return [year, month, day].map(formatNumber).join('-') + ' ' + [hour, minute, second].map(formatNumber).join(
    ':');
};

const formatDate = (date, fomart, d) => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();
  const minute = date.getMinutes();
  const second = date.getSeconds();

  if (d === 'date') {
    return [year, month, day].map(formatNumber).join(fomart);
  }

  if (d === 'month') {
    return [year, month].map(formatNumber).join(fomart);
  }

  return [year, month, day].map(formatNumber).join('-') + ' ' + [hour, minute, second].map(formatNumber).join(
    ':');
}; // 获取每月的天数

function mGetDate(date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const d = new Date(year, month, 0);
  return d.getDate();
} //获得某月的天数

function getMonthDays(nowYear, myMonth) {
  var monthStartDate = new Date(nowYear, myMonth, 1);
  var monthEndDate = new Date(nowYear, myMonth + 1, 1);
  var days = (monthEndDate - monthStartDate) / (1000 * 60 * 60 * 24);
  return days;
} //商品价格格式

const price = (value) => {
  var n = value.indexOf('.');

  if (n > 0) {
    if (value.slice(0, n).length > 1 && value.slice(0, 1) === 0) {
      n = n - 1;
      value = value.slice(1, value.length);
    }

    if (value.slice(n + 1, value.length).length > 2) {
      value = value.slice(0, n + 1) + value.slice(n + 1, n + 3);
    }

    if (value.slice(n + 1, value.length).length === 1) {
      value = value + '0';
    }
  } else if (value) {
    value = value + '.00';
  }

  return value;
}; // 姓名省略

const formatName = (name) => {
  return name.length > 4 ? name.split('').splice(0, 2).join('') + '···' : name;
}; // 日期为个位数时在其前加‘0’

const formatNumber = (n) => {
  n = n.toString();
  return n[1] ? n : '0' + n;
};
const parseAddAddress = (address) => {
  const list = uni.getStorageSync('region')
  const proviceIndex = list.findIndex(item => item.text === address.province)
  if (proviceIndex === -1) {
    let proviceJson = {
      text: address.province,
      value: address.provinceId,
      children: [
        {
          text: address.city,
          value: address.cityId,
          children: [
            {
              text: address.county,
              value: address.countyId,
            }
          ]
        }
      ]
    }
    list.push(proviceJson)
  } else {
    const cityIndex = list[proviceIndex].children.findIndex(item => item.text === address.city)
    if (cityIndex === -1) {
      let cityJson = {
        text: address.city,
        value: address.cityId,
        children: [
          {
            text: address.county,
            value: address.countyId,
          }
        ]
      }
      list[proviceIndex].children.push(cityJson)
    } else {
      const countyIndex = list[proviceIndex].children[cityIndex].children.findIndex(item => item.text === address.county)
      if (countyIndex === -1) {
        let countyJson = {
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
};
const showModal = (content) => {
  uni.showModal({
    title: '提示',
    content: content,
    showCancel: false,
    confirmText: '确定',
    cancelColor: '#333333',
    confirmColor: '#3B95FA'
  });
};

const showToast = (content, image) => {
  uni.showToast({
    title: content,
    mask: true,
    image: image,
    duration: 1000
  });
}; //计算滑动角度  start 起点坐标  end 终点坐标

const angle = (start, end) => {
  let _X = end.X - start.X;

  let _Y = end.Y - start.Y;

  return (360 * Math.atan(_Y / _X)) / (2 * Math.PI); //返回正切值
}; // 处理年月日

const yearMonthDay = (date) => {
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  let day = date.getDate();

  if (month < 10) {
    month = '0' + month;
  }

  if (day < 10) {
    day = '0' + day;
  }

  return year + '-' + month + '-' + day;
};

const countDown = (date) => {
  let newdate = date.replace(/-/g, '/');
  let nowtime = new Date();
  let endtime = new Date(newdate);
  let lefttime = parseInt((endtime.getTime() - nowtime.getTime()) / 1000);
  let h = parseInt((lefttime / (60 * 60)) % 24);
  let m = parseInt((lefttime / 60) % 60);
  return h + '小时' + m + '分';
};

const isBlank = (str) => {
  if (str == null || typeof str == 'undefined' || str == '' || str.replace(/(^\s*)|(\s*$)/g, '') == '') {
    return true;
  }

  return false;
};

const isNotBlank = (str) => {
  return !isBlank(str);
};

const isMobile = (str) => {
  var tmp = /^[1][3-9]\d{9}$|^([6|9])\d{7}$|^[0][9]\d{8}$|^[6]([8|6])\d{5}$/;
  var reg = new RegExp(tmp, 'g');
  return reg.exec(str);
};

const isMobileOrTel = (str) => {
  var tmp =
    /^[1][3-9]\d{9}$|^([6|9])\d{7}$|^[0][9]\d{8}$|^[6]([8|6])\d{5}$|^((\d{7,8})|([0]\d{2,3})(-|\*?)(\d{7,8})|([0]\d{2,3})(-|\*?)(\d{7,8})(-|\*)(\d{1,4})|(\d{7,8})(-|\*)(\d{1,4}))$|^(0\d{2,3})?(-?)400\d{7}$|^(0\d{2,3})?(-?)800\d{7}$/;
  var reg = new RegExp(tmp, 'g');
  return reg.exec(str);
};
const changeTel = (str) => {
  if (str.length < 10) return str
  if (str[0] === '0') {
    if (str[1] === '1' || str[1] === '2') {
      if (str[3] === '-') {
        return str
      } else {
        return str.substring(0, 3) + '-' + str.substring(3, str.length)
      }

    } else {
      if (str[4] === '-') {
        return str
      } else {
        return str.substring(0, 4) + '-' + str.substring(4, str.length)
      }

    }
  } else {
    return str
  }
};
const isDecimal2 = (str) => {
  var tmp = /^([0-9]{1,})(.[0-9]{1,2})?$/;
  var reg = new RegExp(tmp, 'g');
  return reg.exec(str);
};

const isNumber = (str) => {
  var tmp = /^[0-9]*$/;
  var reg = new RegExp(tmp, 'g');
  return reg.test(str);
};

const isIdCard = (str) => {
  var tmp =
    /(^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$)|(^[1-9]\d{5}\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{2}$)/;
  var reg = new RegExp(tmp, 'g');
  return reg.exec(str);
};
const reportEvent = (name, data) => {
  // #ifdef MP-WEIXIN
  if (uni.canIUse('reportEvent')) {
    wx.reportEvent(name, data)
  }
  // #endif
};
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
  const i = url.indexOf('?');

  if (i >= 0) {
    const parts = url.substr(i + 1).split('&');
    var parameters = new Object();

    for (var j = 0; j < parts.length; j++) {
      const part = parts[j];

      if (part.length > 0) {
        const x = part.indexOf('=');

        if (x >= 0) {
          parameters[part.substr(0, x)] = part.substr(x + 1);
        }
      }
    }

    console.log(parameters);
    return parameters[variable];
  }
};
/**
 * 根据中通省市区信息校验智能解析的省市区是否正确
 *
 * @param province 省
 * @param city     市
 * @param district 区
 * @return 返回空字符串表示校验通过
 */

const validateAddress = (province, city, district) => {
  const region = uni.getStorageSync('region');
  const provinceRes = region.find((item) => item.text === province);

  if (!provinceRes) {
    return '省';
  }

  const cityRes = provinceRes.children.find((item) => item.text === city);

  if (!cityRes) {
    return '市';
  }

  const districtRes = cityRes.children.find((item) => item.text === district);

  if (!districtRes) {
    return '区';
  }

  return '';
};

class Event {
  constructor() {
    this._callbacks = {};
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new Event();
    }

    return this.instance;
  }
  /**
   * 监听事件
   */

  on(eventName, callback) {
    let _self = this;

    if (!_self._callbacks[eventName]) {
      _self._callbacks[eventName] = [];
    }

    _self._callbacks[eventName].push(callback);
  }
  /**
   * 取消监听
   */

  off(eventName, callback) {
    let _self = this;

    let callbacks = _self._callbacks[eventName];

    if (!callbacks) {
      return;
    }

    let index = -1;

    for (let i = 0; i < callbacks.length; i++) {
      if (callbacks[i] === callback) {
        index = i;
        break;
      }
    }

    if (index < 0) {
      return;
    }

    _self._callbacks[eventName].splice(index, 1);
  }
  /**
   * 触发事件
   */

  trigger(eventName) {
    let _self = this;

    console.log('触发事件:' + eventName);
    let callbacks = _self._callbacks[eventName];

    if (!callbacks || !callbacks.length) {
      return;
    }

    let args = Array.prototype.slice.call(arguments, 1);

    for (let i = 0; i < callbacks.length; i++) {
      callbacks[i].apply(this, args);
    }
  }
}

const encryptMobile = function (mobile) {
  if (mobile) {
    return mobile.substring(0, 3) + '****' + mobile.substring(mobile.length - 4);
  } else {
    return '';
  }
};

function copyValue(value) {
  uni.setClipboardData({
    data: value
  });
};

function makePhoneCall(value) {
  console.log(getApp().globalData.userSystem);

  if (getApp().globalData.userSystem.indexOf('IOS') != -1) {
    uni.makePhoneCall({
      phoneNumber: value
    });
  } else {
    uni.showModal({
      title: '',
      content: value,
      confirmText: '拨打',
      cancelColor: '#333333',
      confirmColor: '#3B95FA',
      success: (res) => {
        if (res.confirm) {
          uni.makePhoneCall({
            phoneNumber: value
          });
        }
      }
    });
  }
};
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
  } else {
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
}

// 防抖
const debounce = (fn, delay) => {
  var timer = null
  // eslint-disable-next-line space-before-function-paren
  return function () {
    var context = this
    var args = arguments
    clearTimeout(timer)
    // eslint-disable-next-line space-before-function-paren
    timer = setTimeout(function () {
      fn.apply(context, args)
    }, delay)
  }
}

// 节流
const throttle = (fn, threshhold) => {
  var last
  var timer
  threshhold || (threshhold = 250)

  // eslint-disable-next-line space-before-function-paren
  return function () {
    var context = this
    var args = arguments

    var now = +new Date()

    if (last && now < last + threshhold) {
      clearTimeout(timer)

      // eslint-disable-next-line space-before-function-paren
      timer = setTimeout(function () {
        last = now
        fn.apply(context, args)
      }, threshhold)
    } else {
      last = now
      fn.apply(context, args)
    }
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
const concatAddress = (data) => {
  if (!data) {
    return ''
  }
  return `${data.province || ''}${data.city || ''}${data.district || ''}${data.address || ''}`
}



module.exports = {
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
  isMobileOrTel,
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
  throttle,
  showTip,
  copyInfo,
  concatAddress
};
