import { dto } from '@/utils/userDto.js'
import utils from '@/utils/util'
import { request, getUUID } from '@/utils/request'

const { zcat } = require('./zcat.uni.min.js')

const CONTENT_TYPE = 'application/x-www-form-urlencoded; charset=UTF-8'

export const ENV = 'test'
export const version = 'V3.453.0'

const TAG = uni.getStorageSync('TAGValue') || 'kdgjv34530dev'

export const pageUrl = {
  dev: 'https://base-exsteward-dme.test.ztosys.com',
  // test: 'https://kdgj2.test.ztosys.com',
  test: 'https://base-exsteward-dme.test.ztosys.com',
  pro: 'https://vip.zto.com'
}[ENV]
export const baseUrl = {
  dev: 'https://kdgjxcx.gw-dev.ztosys.com',
  // test: 'https://kdgj2.test.ztosys.com',
  test: 'https://kdgjxcx.gw-test.ztosys.com',
  base: 'https://kdgjxcx.gw-test.ztosys.com',
  test2: 'https://kdgjxcx.gw-test.ztosys.com',
  test3: 'https://kdgjfat2-test.zto.com',
  pro: 'https://yddapp.zto.com',
  mock: '',
  pre: 'https://yddapp.zto.com'
}[ENV]
const userCenterCaptchaImageUrl = {
  dev: 'https://mapi-test.zt-express.com',
  test: 'https://mapi-test.zt-express.com',
  base: 'https://mapi-test.zt-express.com',
  test2: 'https://mapi-test.zt-express.com',
  pro: 'https://mapi.zto.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334',
  pre: 'https://mapi.zto.com'
}[ENV]
const userCenterUrl = {
  dev: 'https://collapsar-test.zt-express.com',
  test: 'https://collapsar-test.zt-express.com',
  base: 'https://collapsar-test.zt-express.com',
  test2: 'https://collapsar-test.zt-express.com',
  test3: 'https://collapsar-test.zt-express.com',
  pro: 'https://hdgateway.zto.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334',
  pre: 'https://hdgateway.zto.com'
}[ENV]
const buriedPointUrl = {
  dev: 'http://10.9.44.74:8080',
  test: 'http://10.9.44.74:8080',
  base: 'http://10.9.44.74:8080',
  test2: 'http://10.9.44.74:8080',
  test3: 'http://10.9.44.74:8080',
  pro: 'https://bpgateway.zto.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334',
  pre: 'https://bpgateway.zto.com'
}[ENV]
export const wayBillUrl = {
  // dev: 'http://10.10.129.116:8080/index.html',//本地测试
  dev: 'https://eprint.zto.com/billTrack/index.html',
  pro: 'https://eprint.zto.com/billTrack/index.html',
  test: 'https://eprint.zto.com/billTrack/index.html',
  base: 'https://eprint.zto.com/billTrack/index.html',
  test2: 'https://eprint.zto.com/billTrack/index.html',
  test3: 'https://eprint.zto.com/billTrack/index.html',
  mock: 'http://yapi.dev.ztosys.com/mock/2334',
  pre: 'https://eprint.zto.com/billTrack/index.html'
}[ENV]
export const uploadUrl = {
  dev: 'https://keeper.zto.com',
  pro: 'https://keeper.zto.com',
  // test: 'https://kdgj-fat1.zto.com',
  base: 'https://ksgj.test.ztosys.com',
  test: 'https://ydd-web-new-base-kdgj.test.ztosys.com',
  test2: 'https://kdgj2.test.ztosys.com',
  test3: 'https://kdgj-fat2.zto.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334',
  pre: 'https://keeper.zto.com'
}[ENV] // 广告中心接口域名

export const adBaseUrl = {
  pro: 'https://ad-putting.gw.zt-express.com',
  base: 'https://ad-putting.gw-test.ztosys.com',
  test: 'https://ad-putting.gw-test.ztosys.com',
  test2: 'https://ad-putting.gw-test.ztosys.com',
  test3: 'https://ad-putting.gw-test.ztosys.com',
  dev: 'https://ad-putting.gw-test.ztosys.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334',
  pre: 'https://ad-putting.gw.zt-express.com'
}[ENV] // 年度账单H5域名

export const newBillOrigin = {
  pro: 'https://steward-new-bill.zto.com',
  base: 'https://steward-new-bill.test.ztosys.com',
  test: 'https://steward-new-bill.test.ztosys.com',
  test2: 'https://steward-new-bill.test.ztosys.com',
  test3: 'https://steward-new-bill.test.ztosys.com',
  // test: 'http://10.10.137.83:8080',
  dev: 'https://steward-new-bill.kf.ztosys.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334',
  pre: 'https://steward-new-bill.zto.com'
}[ENV] // 获取店铺的对接链接
export const pddUrlDecrypt = {
  pro: 'https://kdgjpdd.zt-express.com',
  // test: 'https://ksgj.test.ztosys.com',
  base: 'https://kdgjpdd.zt-express.com',
  test: 'https://kdgjpdd.zt-express.com',
  test2: 'https://kdgjpdd.zt-express.com',
  test3: 'https://kdgjpdd.zt-express.com',
  dev: 'https://kdgjpdd.zt-express.com',
  mock: 'https://kdgjpdd.zt-express.com',
  pre: 'https://kdgjpdd.zt-express.com'
}[ENV]
export const alipaySecretUrl = {
  pro: 'https://honest.zt-express.com/zfbUser',
  base: 'https://contract-approval-h5.test.ztosys.com/zfbUser',
  test: 'https://contract-approval-h5.test.ztosys.com/zfbUser',
  test2: 'https://contract-approval-h5.test.ztosys.com/zfbUser',
  test3: 'https://contract-approval-h5.test.ztosys.com/zfbUser',
  dev: 'https://contract-approval-h5.test.ztosys.com/zfbUser',
  mock: 'https://contract-approval-h5.test.ztosys.com/zfbUser',
  pre: 'https://contract-approval-h5.test.ztosys.com/zfbUser'
}[ENV]

export const yearShareUrl = {
  pro: 'https://yundadan-im-extend.zto.com/business-festival/index',
  base: `https://${TAG}-exsteward-im-extend-dme.test.ztosys.com/business-festival/index`,
  test: `https://${TAG}-exsteward-im-extend-dme.test.ztosys.com/business-festival/index`,
  test2: `https://${TAG}-exsteward-im-extend-dme.test.ztosys.com/business-festival/index`,
  test3: `https://${TAG}-exsteward-im-extend-dme.test.ztosys.com/business-festival/index`,
  dev: `https://${TAG}-exsteward-im-extend-dme.test.ztosys.com/business-festival/index`,
  mock: `https://${TAG}-exsteward-im-extend-dme.test.ztosys.com/business-festival/index`,
  pre: 'https://yundadan-im-extend.zto.com/business-festival/index'
}[ENV]

// 年度账单H5域名

export const ZFSPARAMS = {
  pro: {
    Appid: 'ztZRRCgPS_XuCOjRFVv5D6zA',
    SDAppid: 'zt5KKDQDIuWUyBDHxk1J2MbQ',
    HostName: 'https://fs.zto.com',
    printEnv: 'prod',
    isvCode: 'sjfwpt20220117085743742770'
  },
  pre: {
    Appid: 'ztZRRCgPS_XuCOjRFVv5D6zA',
    SDAppid: 'zt5KKDQDIuWUyBDHxk1J2MbQ',
    HostName: 'https://fs.zto.com',
    printEnv: 'prod',
    isvCode: 'sjfwpt20220117085743742770'
  },
  test: {
    Appid: 'DFS1432154593317392385',
    SDAppid: 'DFS1402447223386099713',
    HostName: 'https://fs.test.ztosys.com',
    printEnv: 'test',
    isvCode: 'sjfwpt20220117085817975816'
  },
  test2: {
    Appid: 'DFS1432154593317392385',
    SDAppid: 'DFS1402447223386099713',
    HostName: 'https://fs.test.ztosys.com',
    printEnv: 'test',
    isvCode: 'sjfwpt20220117085817975816'
  },
  test3: {
    Appid: 'DFS1432154593317392385',
    SDAppid: 'DFS1402447223386099713',
    HostName: 'https://fs.test.ztosys.com',
    printEnv: 'test',
    isvCode: 'sjfwpt20220117085817975816'
  },
  dev: {
    Appid: 'DFS1432154593317392385',
    SDAppid: 'DFS1402447223386099713',
    HostName: 'https://fs.test.ztosys.com',
    printEnv: 'test',
    isvCode: 'sjfwpt20220117085817975816'
  },
  mock: {
    Appid: 'DFS1432154593317392385',
    SDAppid: 'DFS1402447223386099713',
    HostName: 'https://fs.test.ztosys.com',
    printEnv: 'test',
    isvCode: 'sjfwpt20220117085817975816'
  }
}[ENV]

// 获取店铺的对接链接
export const pcHost = {
  pro: 'https://yundadan.zto.com',
  test: 'https://yundadan.test.ztosys.com',
  test2: 'https://yundadan2.test.ztosys.com/',
  test3: 'https://yundadan2.test.ztosys.com',
  pre: 'https://yundadan.zto.com'
}[ENV]
let tokenUpdateing = false
let needRefreshRequestArray = {}
function invokeAsync(url, params) {
  return new Promise((resolve, reject) => {
    request(url, params)
      .then(res => {
        resolve(res.data)
      })
      .catch(err => {
        const isRefrehToken = url.endsWith('/refreshTokenNew') // 是刷新token
        const isReRquest = (params.header || {})['origin-request-unique-identification'] // 是重新请求
        const questToken = (params.header || {})['X-Token']
        const userDto = dto.getUserDto // 本地Xtoken

        if ((err.statusCode === 401 || err.status === 401) && !isRefrehToken && !isReRquest) {
          // 当前请求token和本地存储的token不一致时，说明是token已经刷新过了，可直接再次补发请求
          if (questToken !== userDto.xToken) {
            if (!params.header) item.params.header = {}
            params.header['origin-request-unique-identification'] = getUUID()
            params.header['X-Token'] = userDto.xToken
            return invokeAsync(url, params)
          }
          if (tokenUpdateing) {
            // token 正在刷新，存到请求队列中
            const key = getUUID()
            needRefreshRequestArray[key] = { resolve, reject, url, params }
          } else {
            tokenUpdateing = true
            refreshToken()
              .then(res2 => {
                if (!res2.status || !res2.success) {
                  // 刷新token未成功, 需要抛异常出去, 弹出重新登录弹框
                  throw new Error(res2)
                } else {
                  const result = res2.result || {}
                  const userDto = dto.getUserDto || {}
                  dto.setUserDto = {
                    ...userDto,
                    xToken: result.token
                  }

                  // 请求中有待重新请求的，遍历请求且清除请求队列
                  setTimeout(() => {
                    if (Object.keys(needRefreshRequestArray).length > 0) {
                      Object.keys(needRefreshRequestArray).forEach(key => {
                        const item = needRefreshRequestArray[key] || {}
                        const { url, params, resolve, reject } = item
                        const nowParams = params
                        if (!nowParams.header) nowParams.header = {}
                        nowParams.header['origin-request-unique-identification'] = getUUID()
                        nowParams.header['X-Token'] = result.token
                        invokeAsync(url, nowParams)
                          .then(resolve)
                          .catch(reject)
                      })
                    }
                    needRefreshRequestArray = {}
                    tokenUpdateing = false
                  }, 200)

                  if (!params.header) params.header = {}
                  params.header['origin-request-unique-identification'] = getUUID()
                  params.header['X-Token'] = result.token
                  return invokeAsync(url, params)
                }
              })
              .then(res2 => {
                resolve(res2)
              })
              .catch(err => {
                uni.hideLoading()
                uni.showModal({
                  title: '温馨提示',
                  content: '登录后才可进行更多操作，请登录',
                  cancelText: '暂不登录',
                  confirmText: '立即登录',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    if (res.confirm) {
                      uni.navigateTo({ url: '/pages/authorization/authorization' })
                    }
                  }
                })
              })
          }
        } else {
          reject(err)
        }
      })
  })
}
const repeatRequest = (url, params) => {
  return invokeAsync(url, params)
}
export const invokeAuthenticate = (url, params, version) => {
  const userDto = dto.getUserDto
  // #ifdef MP-WEIXIN
  params.data.unionid = userDto.unionid
  // #endif
  params.method = 'POST'

  // #ifdef MP-WEIXIN
  if (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined') {
    params.data.openid = userDto.openid
    // #endif
    params.header = {
      'content-type': CONTENT_TYPE,
      'X-Token': userDto.xToken,
      // #ifdef MP-WEIXIN
      clientsource: 'miniApp',
      // #endif
      // #ifdef MP-ALIPAY
      clientsource: 'alipay'
      // #endif
    }
    if (ENV === 'test') {
      params.header['x-dubbo-tag'] = TAG
    } else if (ENV === 'test3') {
      params.header['x-dubbo-tag'] = TAG
    } else if (ENV === 'pre') {
      params.header['x-dubbo-tag'] = 'pre'
    }
    if (!version) {
      params.header['X-Ca-Version'] = '2'
    } else {
      params.header['X-Ca-Version'] = version
    }
    if (
      url === `${baseUrl}/bindEorderAccount` ||
      url === `${baseUrl}/loginWithAlipay` ||
      url === `${baseUrl}/electronicRecharge/getAlipayWallet` ||
      url === `${baseUrl}/createRechargeOrder` ||
      url === `${baseUrl}/electronicRecharge/pageRechargeRecord` ||
      url === `${baseUrl}/gainWorkOrderList` ||
      url === `${baseUrl}/showWorkOrderDetail` ||
      url === `${baseUrl}/workOrderAddComment` ||
      url === `${baseUrl}/applyGroupManual` ||
      url === `${baseUrl}/robotRecognizeMessage` ||
      url === `${baseUrl}/queryShareAccount` ||
      url === `${baseUrl}/addApplySheet` ||
      url === `${baseUrl}/queryShareAccountList` ||
      url === `${baseUrl}/queryMiniShareSheetNum` ||
      url === `${baseUrl}/pageMiniShareSheetRecord` ||
      url === `${baseUrl}/getSheetShareInfo` ||
      url === `${baseUrl}/shareElectronicAccount` ||
      url === `${baseUrl}/changeShareStatus`
    ) {
      params.header['content-type'] = 'application/json;charset=UTF-8'
    }
    // #ifdef MP-WEIXIN
  }
  // #endif
  return invokeAsync(url, params)
}

// 设置content-type: 'application/json;charset=UTF-8' 默认
export const invokeAuthenticateMore = (url, params, version) => {
  const userDto = dto.getUserDto
  // #ifdef MP-WEIXIN
  params.data.unionid = userDto.unionid
  // #endif
  params.method = 'POST'

  // #ifdef MP-WEIXIN
  if (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined') {
    params.data.openid = userDto.openid
    // #endif
    params.header = {
      'content-type': 'application/json;charset=UTF-8',
      'X-Token': userDto.xToken,
      // #ifdef MP-WEIXIN
      clientsource: 'miniApp',
      // #endif
      // #ifdef MP-ALIPAY
      clientsource: 'alipay'
      // #endif
    }
    if (ENV === 'test') {
      params.header['x-dubbo-tag'] = TAG
    } else if (ENV === 'test3') {
      params.header['x-dubbo-tag'] = TAG
    } else if (ENV === 'pre') {
      params.header['x-dubbo-tag'] = 'pre'
    }
    if (!version) {
      params.header['X-Ca-Version'] = '2'
    } else {
      params.header['X-Ca-Version'] = version
    }
    // #ifdef MP-WEIXIN
  }
  // #endif
  return invokeAsync(url, params)
}

function invokePermit(url, params, version) {
  const userDto = dto.getUserDto

  if (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined') {
    params.data.openid = userDto.openid
    params.data.unionid = userDto.unionid
    params.method = 'POST'
    params.header = {
      'content-type': CONTENT_TYPE,
      // #ifdef MP-WEIXIN
      clientsource: 'miniApp',
      // #endif
      // #ifdef MP-ALIPAY
      clientsource: 'alipay'
      // #endif
    }
    if (ENV === 'test') {
      params.header['x-dubbo-tag'] = TAG
    } else if (ENV === 'test3') {
      params.header['x-dubbo-tag'] = TAG
    } else if (ENV === 'pre') {
      params.header['x-dubbo-tag'] = 'pre'
    }
    if (version) {
      params.header['X-Ca-Version'] = version
    }
  }
  return invokeAsync(url, params)
}

function invokePermitNoOpenid(url, params, _rm, version) {
  params.method = _rm ? 'GET' : 'POST'
  params.header = {
    'content-type': CONTENT_TYPE,
    clientsource: 'miniApp'
  }
  if (ENV === 'test') {
    params.header['x-dubbo-tag'] = TAG
  } else if (ENV === 'test3') {
    params.header['x-dubbo-tag'] = TAG
  } else if (ENV === 'pre') {
    params.header['x-dubbo-tag'] = 'pre'
  }
  if (version) {
    params.header['X-Ca-Version'] = version
  }
  console.log(url, '3')
  return invokeAsync(url, params)
} // 获取级联数据

export const loadRegionData = () => {
  invokePermitNoOpenid('https://platformapi.zto.com/get/basearea', { data: {} }, 'get')
    .then(res => {
      handleRegionData(res.result)
    })
    .catch(err => {
      invokePermitNoOpenid('https://platform.zto.com/get/basearea', { data: {} }, 'get').then(res => {
        handleRegionData(res.result)
      })
    })
}
export const getToken = (url, params) => {
  const userDto = dto.getUserDto

  if (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined') {
    return userDto.xToken
  }

  return null
}
export const getUnionid = (url, params) => {
  const userDto = dto.getUserDto
  if (userDto && userDto.unionid && userDto.unionid != undefined && userDto.unionid != 'undefined') {
    return userDto.unionid
  }
  return null
}
// #ifdef MP
const fsm = uni.getFileSystemManager()
// #endif
const FILE_BASE_NAME = 'tmp_base64src' // 自定义文件名

/** base64字符串图片数据处理
 *
 * @param {String} base64data
 * @param {Function} cb
 */

export const base64src = function(base64data, cb) {
  // 变量的解构赋值。正则表达式获取数据、格式
  const [, format, bodyData] = /data:image\/(\w+);base64,(.*)/.exec(base64data) || []

  if (!format) {
    return new Error('ERROR_BASE64SRC_PARSE')
  } // 文件存储路径

  const filePath = `${wx.env.USER_DATA_PATH}/${FILE_BASE_NAME}.${format}` // 字符串转字节流

  const buffer = uni.base64ToArrayBuffer(bodyData) // 写入磁盘

  fsm.writeFile({
    filePath,
    data: buffer,
    encoding: 'binary',

    success() {
      cb(filePath)
    },

    fail() {
      return new Error('ERROR_BASE64SRC_WRITE')
    }
  })
}
export const handleRegionData = data => {
  data.forEach((item, i) => {
    if (item.text == '海外') {
      data.splice(i, 1)
    }

    if (item.text == '澳门特别行政区') {
      data[i] = {
        largeArea: '港澳台',
        children: [
          {
            text: '澳门半岛',
            value: 820100,
            children: [
              {
                text: '澳门半岛',
                value: 820100,
                children: []
              }
            ]
          },
          {
            text: '离岛',
            value: 820200,
            children: [
              {
                text: '离岛',
                value: 820200,
                children: []
              }
            ]
          }
        ],
        text: '澳门特别行政区',
        value: 820000
      }
    }
  })
  uni.setStorageSync('region', data)
} // 加载远端 Unicode

export const loadUnicodeChr = index => {
  if (index > 10) {
    return
  }

  queryUnicodeUrl()
    .then(res => {
      uni.request({
        url: res || '',
        success: res => {
          // console.log('加载远端UnicodeChr成功:', res)
          getApp().globalData.unicodeChrData = res.data
        },
        fail: res => {
          setTimeout(() => {
            loadUnicodeChr(++index)
          }, 300)
        }
      })
    })
    .catch(err => {
      setTimeout(() => {
        loadUnicodeChr(++index)
      }, 300)
    })
} // 加载远端 Ascii

export const loadAnsicodeChr = index => {
  if (index > 10) {
    return
  }

  queryAnsicodeUrl()
    .then(res => {
      uni.request({
        url: res || '',
        success: res => {
          // console.log('加载远端AnsicodeChr成功:', res)
          getApp().globalData.ansicodeChrData = res.data
        },
        fail: res => {
          setTimeout(() => {
            loadAnsicodeChr(++index)
          }, 300)
        }
      })
    })
    .catch(err => {
      setTimeout(() => {
        loadAnsicodeChr(++index)
      }, 300)
    })
} // 获取Ansicode 文件 url

export const queryAnsicodeUrl = params => {
  return invokeAsync(`${baseUrl}/queryAnsicodeUrl`, { data: params })
} // 获取Unicode 文件 url

export const queryUnicodeUrl = params => {
  return invokeAsync(`${baseUrl}/queryUnicodeUrl`, { data: params })
} // 获取系统信息，判断是否支持蓝牙

export const loadSystemInfo = app => {
  uni.getSystemInfo({
    success: res => {
      // console.log('获取系统信息成功', res)
      const system = res.system.toUpperCase()
      app.globalData.userSystem = system
      app.globalData.supportBlue = uni.canIUse('openBluetoothAdapter')
    }
  })
} // 获取各订单状态总数

export const queryOrderStatusTotal = params => {
  return invokeAuthenticate(`${baseUrl}/order_queryOrderStatusTotal`, { data: params })
} // 获取我的订单列表

export const selectBillList = params => {
  return invokeAuthenticate(`${baseUrl}/orderSelectBillList`, { data: params })
} // 获取异常订单列表

export const exceptionList = params => {
  return invokeAuthenticate(`${baseUrl}/pageReportAbnormal`, { data: params })
} // 获取异常订单订单详情

export const getProblemOrderInfo = params => {
  return invokeAuthenticate(`${baseUrl}/queryMiniProblemByProblemId`, { data: params }, '1')
} // 获取订单详情

export const selectOrderInfo = params => {
  return invokeAuthenticate(`${baseUrl}/orderSelectOrderInfo`, { data: params })
} // 问题件详情接口

export const selectExceptionBillInfo = params => {
  return invokeAuthenticate(`${baseUrl}/orderSelectExceptionBillInfo`, { data: params })
} // 根据运单号查询问题件

export const queryProblemByBillCode = params => {
  return invokeAuthenticate(`${baseUrl}/queryProblemByBillCode`, { data: params }, '1')
} // 问题件列表接口

export const getProblemOrders = params => {
  return invokeAuthenticate(`${baseUrl}/queryMiniProblemInfo`, { data: params }, '1')
}
//
export const startLottery = params => {
  return invokeAuthenticate(`${baseUrl}/startLottery`, { data: params }, '1')
}

// 查询公众号关注状态

export const getWeChatUserInfo = params => {
  return invokeAuthenticate(`${baseUrl}/getWeChatUserInfo`, { data: params }, '1')
} // 查看开关状态

export const getStatus = params => {
  return invokeAuthenticate(`${baseUrl}/getStatus`, { data: params }, '1')
} // 保存用户提醒设置的开关状态

export const saveStatus = params => {
  return invokeAuthenticate(`${baseUrl}/saveStatus`, { data: params }, '1')
} // 设置问题件提醒开关状态

export const setProblemSwitchStatus = params => {
  return invokeAuthenticate(`${baseUrl}/setProblemSwitchStatus`, { data: params }, '1')
} // 查询问题件提醒开关状态

export const getProblemSwitchStatus = params => {
  return invokeAuthenticate(`${baseUrl}/getProblemSwitchStatus`, { data: params }, '1')
} // 统计问题件数量

export const countMiniProblemInfo = params => {
  return invokeAuthenticate(`${baseUrl}/countMiniProblemInfo`, { data: params }, '1')
} // 回复

export const replyProblem = params => {
  return invokeAuthenticate(`${baseUrl}/miniAnwerProblem`, { data: params }, '1')
} // 订单打印

export const printOrders = params => {
  return invokeAuthenticate(`${baseUrl}/printMiniOrders`, { data: params }, params.version)
} // 获取待发货订单列表;兼容我寄的查询列表

export const selectPayOrderList = params => {
  return invokeAuthenticate(`${baseUrl}/orderSelectPayOrderList`, { data: params })
} // 修改订单详情

export const updateOrder = params => {
  return invokeAuthenticate(`${baseUrl}/updateOrder`, { data: params })
} // 获取店铺信息

export const profileGetMiniAppShops = params => {
  return invokeAuthenticate(`${baseUrl}/profileGetMiniAppShops`, { data: params })
} // 订单发货

export const sendOrders = params => {
  return invokeAuthenticate(`${baseUrl}/sendOrders`, { data: params })
} // 订单删除

export const deleteOrder = params => {
  return invokeAuthenticate(`${baseUrl}/deleteOrder`, { data: params })
} // 打印发货配置方法

export const getMiniAppUserDeploy = params => {
  return invokeAuthenticate(`${baseUrl}/profileGetMiniAppUserDeploy`, { data: params })
} // 打印发货配置方法

export const addOrUpdateAbnormalDeploy = params => {
  return invokeAuthenticate(`${baseUrl}/profileAddOrUpdateAbnormalDeploy`, { data: params })
} // 获取电子面单方法

export const getElectronicInfo = params => {
  return invokeAuthenticate(`${baseUrl}/profileGetElectronicInfo`, { data: params })
} // 保存电子面单方法

export const saveorUpdatelectronicInfo = params => {
  return invokeAuthenticate(`${baseUrl}/profileElectronicInfoMaintain`, { data: params })
} // 保存电子面单方法

export const saveorUpdatelectronicInfoNew = params => {
  return invokeAuthenticate(`${baseUrl}/addOrUpdateElectronic`, { data: params }, '1')
} // 电子面单查网点

export const queryElectronicSiteInfo = params => {
  return invokeAuthenticate(`${baseUrl}/queryElectronicSite`, { data: params }, '1')
} // 删除电子面单

export const deleteElectronicInfo = params => {
  return invokeAuthenticate(`${baseUrl}/deleteElectronicInfo`, { data: params })
} // 删除电子面单

export const deleteElectronicInfoNew = params => {
  return invokeAuthenticate(`${baseUrl}/delElectronic`, { data: params }, '1')
}
// 删除电子面单
export const unbindElectronicAccount = params => {
  return invokeAuthenticate(`${baseUrl}/unbindElectronicAccount`, { data: params }, '1')
}
// 运单跟踪接口

export const orderBillCodeTrack = params => {
  return invokeAuthenticate(`${baseUrl}/orderBillCodeTrack`, { data: params }, '3')
} // 保存用户打印机信息

export const saveUserLastPrinter = params => {
  return invokeAuthenticate(`${baseUrl}/saveUserLastPrinter`, { data: params })
} // 查询用户最后一次连接配置

export const queryUserLastPrinter = params => {
  return invokeAuthenticate(`${baseUrl}/queryUserLastPrinter`, { data: params })
}
/** 云打印接口
 *
 * @example
 *
 * const result = await doPrint({
 * orderIds: ["0_LocalOffline_20200608110131427_GJ20072017583249764000010035"],
 * expressNo: 00006.670,
 * expressName: 中通快递,
 * deviceId: ZC86971503379811,
 * pFlag: 1,
 * qrcodeId:'',
 *  repeat: false,
 * userNickName: GJ13122718991_5558,
 * templateId: 221,
 * printerName: ceshi
 * shareId: null })
 *
 * @param {Object} params 待打印信息
 *
 */

export const doPrint = params => {
  return invokeAuthenticate(`${baseUrl}/doPrint`, { data: params }, params.version)
} // 删除用户最后一次连接设备

export const deleteUserLastDevice = params => {
  return invokeAuthenticate(`${baseUrl}/deleteUserLastDevice`, { data: params })
} // 重新打印

export const reprintOrder = params => {
  return invokeAuthenticate(`${baseUrl}/reprintOrder`, { data: params })
} // 查询我收的订单列表

export const selectSendToMe = params => {
  return invokeAuthenticate(`${baseUrl}/selectSendToMe`, { data: params })
} // ------------------------------------------------用户相关 begin---------------------------------------------------------------
// 发短信

export const sendvericode = params => {
  return invokeAuthenticate(`${baseUrl}/userSendvericode`, { data: params }, '3')
}
/**
 * 获取面单模板列表
 *
 * @example
 * const result = await queryMiniTemplates()
 * console.debug(result)
 * {
   result: [{
    systemDefault: false
    expressName: "中通快递"
    templateName: "76*180三联（蓝牙版）"
    expressCd: "ZTO"
    urlTemplate: "http://cloudprint.cainiao.com/template/standard/278404/3"
    templateId: 277
    urlImage: "https://fscdn.zto.com/fs1/M03/EC/DE/wKhBFl3KR12AXZyBAAJFzZQIhH8907.jpg"
   }]
 }
 *
 * @param {{}} params 空对象
 */

export const queryMiniTemplates = params => {
  return invokeAsync(`${baseUrl}/queryMiniTemplates`, { data: params })
} // 获取图形验证图片

export const generateGraphicVerificationCode = params => {
  return invokeAuthenticate(`${baseUrl}/generateGraphicVerificationCode`, { data: params })
} // 保存用户信息

export const saveUserMiniApp = params => {
  return invokePermit(`${baseUrl}/userSaveUserMiniApp`, { data: params }, '2')
} // 根据openid获取微信用户信息

export const getOpenIdTokenInfo = params => {
  return invokePermit(`${baseUrl}/userGetOpenIdTokenInfo`, { data: params }, '2')
} // 待确认订单列表查询

export const searchOrders = params => {
  return invokeAuthenticate(`${baseUrl}/searchOrders`, { data: params })
} // 取消、确认订单

export const bbk_updateOrder = params => {
  return invokeAuthenticate(`${baseUrl}/bbk_updateOrder`, { data: params })
} // 我买的商品

export const myGoods = params => {
  return invokeAuthenticate(`${baseUrl}/myBuyList`, { data: params })
} // 我的商品-(条件)查询

export const bbkQueryProductList = params => {
  return invokeAuthenticate(`${baseUrl}/bbkQueryProductList`, { data: params })
} // 我的商品-新增/编辑

export const bbkAddOrUpdateProduct = params => {
  return invokeAuthenticate(`${baseUrl}/bbkAddOrUpdateProduct`, { data: params })
} // 我的商品-逻辑删除

export const bbkDeleteProduct = params => {
  return invokeAuthenticate(`${baseUrl}/bbkDeleteProduct`, { data: params })
}
/** 生成分享编号接口
 *
 * @example
 *
 * const res = await generateShevlesNo({})
 * const num = res.result // 编号
 * console.log(num)
 *
 * @param {Object} params 空对象
 */

export const generateShevlesNo = params => {
  return invokeAuthenticate(`${baseUrl}/generateShevlesNo`, { data: params })
} // 用户创建分享记录接口

export const addShevles = params => {
  return invokeAuthenticate(`${baseUrl}/addShevles`, { data: params })
} // 分享页信息查询接口
export const searchShevlesNew = params => {
  return invokeAuthenticate(`${baseUrl}/searchShevlesNew`, { data: params }, '1')
}

export const searchShevles = params => {
  return invokeAuthenticate(`${baseUrl}/searchShevles`, { data: params })
} // 经纬度获取省市区信息

export const getGPSAddress = params => {
  return invokeAuthenticate(`${baseUrl}/userGetGPSAddress`, { data: params })
} // 用户在分享页新增订单接口

export const bbk_addOrder = params => {
  return invokeAuthenticate(`${baseUrl}/bbk_addOrder`, { data: params })
} // 退出帐号

export const cancelUserBind = params => {
  return invokeAuthenticate(`${baseUrl}/cancelUserBind`, { data: params })
} // 批量下单到中通

export const batchOrderToZto = params => {
  return invokeAuthenticate(`${baseUrl}/batchOrderToZto`, { data: params })
} // 已取消

export const batchCancelOrder = params => {
  return invokeAuthenticate(`${baseUrl}/batchCancelOrder`, { data: params })
} // 扫码绑定快递员

export const addOrUpdateSalesMan = params => {
  return invokeAuthenticate(`${baseUrl}/addOrUpdateSalesMan`, { data: params })
} // 获取绑定快递员

export const getSalesMan = params => {
  return invokeAuthenticate(`${baseUrl}/getSalesMan`, { data: params })
} // 设备配置的保存更新方法

export const cloudPrintScan = params => {
  return invokeAuthenticate(`${baseUrl}/saveAndUpdateDeviceDeploy`, { data: params })
} // 查询用户对应的设备信息

export const queryDeviceDeploy = params => {
  return invokeAuthenticate(`${baseUrl}/queryDeviceDeploy`, { data: params })
} // 对接实名认证接口

export const userRealName = params => {
  return invokeAuthenticate(`${baseUrl}/userRealName`, { data: params })
} // 实名认证

export const personalRealName = params => {
  return invokeAuthenticate(`${baseUrl}/personalRealName`, { data: params })
} // 授权绑定用户接口

export const wechatAuthBind = params => {
  return invokeAuthenticate(`${baseUrl}/wechatAuthBind`, { data: params })
} // 查询用户偏好设置

export const getUserHobby = params => {
  return invokeAuthenticate(`${baseUrl}/getCustomerPreference`, { data: params || {} }, '3')
} // 设置用户偏好设置

export const setUserHobby = params => {
  const mode = JSON.parse(params.request).mode
  let version = '3'

  if (mode === '0') {
    version = '4'
    params = { preferenceValue: JSON.parse(params.request).preferenceValue }
  }

  return invokeAuthenticate(`${baseUrl}/setCustomerPreference`, { data: params }, version)
} // ------------------------------------------------用户相关 end---------------------------------------------------------------
// ---------------------------------------------------- 新建订单模块 start -----------------------------------------------------
// 获取物品信息列表

export const getFavoriteGood = params => {
  return invokeAuthenticate(`${baseUrl}/getFavoriteGood`, { data: params }, '1')
}
/** 保存新增订单
 *
 * @example
 * const result = await addOrder({senderInfo: {"sendMan":"","sendMobile":"","sendProvince":"","sendCity":"","sendCounty":"","sendAddress":""}, recInfoList: [{"recMan":"Lu","recMobile":"13122718991","recProvince":"北京","recCity":"北京市","recCounty":"东城区","recAddress":"华南路1685号","goodsType":"生活用品","packageTotal":1,"buyerMessage":"","weight":1}]})
 * console.log(result) // {"result":[{"orderId":"0_LocalOffline_20200703142417326_GJ2007201339469839236891272","orderCode":"GJ2007201339469839236891272"}],"success":true,"message":"成功","status":true,"statusCode":200}
 *
 * @param {Object} params
 * 收、寄件人参数
 */

export const addOrder = params => {
  return invokeAuthenticate(`${baseUrl}/addOrder`, { data: params })
} // 智能解析

// export const parseAddress = params => {
//   params.order = 2
//   return invokeAuthenticate(`${baseUrl}/batchAnalysisAddressEnhanced`, { data: params })
// }
// 获取寄件人地址簿

export const getSenderAddess = params => {
  return invokeAuthenticate(`${baseUrl}/getSenderAddess`, { data: params })
} // 新增或更新寄件人地址

export const addOrUpdateSenderAddess = params => {
  return invokeAuthenticate(`${baseUrl}/addOrUpdateSenderAddess`, { data: params })
} // 获取收件人地址簿

export const getReceiverAddess = params => {
  return invokeAuthenticate(`${baseUrl}/getReceiverAddess`, { data: params })
} // 新增或更新收件人地址

export const addOrUpdateReceiverAddess = params => {
  return invokeAuthenticate(`${baseUrl}/addOrUpdateReceiverAddess`, { data: params })
} // 删除收件人

export const deleteReceiverAddess = params => {
  return invokeAuthenticate(`${baseUrl}/deleteReceiverAddess`, { data: params })
} // 获取默认寄件人

export const getDefaultSendAddress = params => {
  return invokeAuthenticate(`${baseUrl}/getDefaultSerderAddress`, { data: params })
} // 寄件模块获取用户的配置信息

export const getEorderSetting = params => {
  return invokeAuthenticate(`${baseUrl}/getEorderSetting`, { data: params }, '1')
} // 获取 C 端验证码

export const sendLoginOrRegisterSmsVerifyCode = (mobile, captchaCodeId, captchaCode) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${userCenterUrl}/auth_account_sendLoginOrRegisterSmsVerifyCode`,
      header: {
        'x-captcha-id': captchaCodeId,
        'x-captcha-code': captchaCode
      },
      data: { mobile },
      method: 'POST',
      success(res) {
        resolve(res.data)
      },
      fail(err) {
        reject(err)
      }
    })
  })
} // 获取 C 端 图片验证码的图片

export const getCaptchaImage = () => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${userCenterCaptchaImageUrl}/captcha/image`,
      data: {},
      method: 'POST',
      success(res) {
        resolve(res.data)
      },
      fail(err) {
        reject(err)
      }
    })
  })
} // 获取 C 端 Token

export const loginOrRegisterBySmsVerifyCode = (mobile, captcha) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${userCenterUrl}/auth_account_loginOrRegisterBySmsVerifyCode`,
      data: {
        mobile,
        verifyCode: captcha,
        isAgainBind: false
      },
      method: 'POST',
      success(res) {
        resolve(res.data)
      },
      fail(err) {
        reject(err)
      }
    })
  })
} // 同步微信地址簿

export const syncWeChatAddress = params => {
  return invokeAuthenticate(`${baseUrl}/syncWeChatAddress`, { data: params })
} // 编辑订单

export const editOrder = params => {
  return invokeAuthenticate(`${baseUrl}/editOrder`, { data: params })
} // 图片智能解析

export const parseAddressByImage = params => {
  return invokeAuthenticate(`${baseUrl}/parseAddressByImage`, { data: params })
}
// 图片智能解析new
export const parseAddressByImageNew = params => {
  return invokeAuthenticate(`${baseUrl}/parseAddressByImageNew`, { data: params }, '1')
}
// -------------------------------------------------- 新建订单模块 end ---------------------------------------------------
// --------------------------------------------------- 登录模块 start ---------------------------------------------------
// 获取微信用户信息

export const wxGetUserInfo = () => {
  return new Promise((resolve, reject) => {
    // 获取用户授权列表
    uni.getSetting({
      success: res => {
        console.log(res, '用户授权列表')
        // 判断是否已经授权获取用户信息
        let userInfoAuth = false
        // #ifdef MP-WEIXIN
        userInfoAuth = res.authSetting['scope.userInfo']
        // #endif
        // #ifdef MP-ALIPAY
        userInfoAuth = res.authSetting['phoneNumber']
        // #endif
        console.log('userInfoAuth', userInfoAuth)
        if (userInfoAuth) {
          // 获取用户信息
          resolve(true)
        } else {
          console.log('无权获取用户信息，跳转到授权页面', res)
          resolve(false)
        }
      },
      fail: err => {
        console.log('获取用户权限失败，跳转到授权页面', err)
        resolve(false)
      }
    })
  })
}

// 获取微信/支付宝登录凭证
export const wxLogin = () => {
  return new Promise((resolve, reject) => {
    uni.login({
      scopes: 'auth_user',
      success: res => {
        console.log('获取登录凭证成功', res)
        resolve(res)
      },
      fail: err => {
        // console.log('获取登录凭证失败', err)
        reject(false)
      }
    })
  })
}
/** 微信 - 登录获取用户信息
 *
 * @param {Object} params {code: ''}
 */

export const miniappLogin = params => {
  return new Promise((resolve, reject) => {
    invokePermitNoOpenid(`${baseUrl}/miniappLogin`, { data: params }, '', '3')
      .then(async res => {
        console.log(res, '微信用户信息')
        if (res.status) {
          zcat.setUserInfo({
            userId: res.result.userId, // 用户唯一标识
            userName: res.result.username, // 用户名
            map: {
              /**
               * 如果还有关于用户的其他信息可以依次以KV形式填入，例如
               * a: '1',
               * b: '2'
               * 不支持多层级形式的填入，例如
               * a: { b: '1'}
               * 多层级的数据或者值为非string类型恐无法使用metabase进行查询！
               * 此处的内容将与extra属性中的map合并，具体可以在控制台-网络-其他 查看具体的上报信息格式
               * */
            }
          })
          if (!res.result.mobile) {
            dto.setUserDto = {
              openid: res.result.openid,
              unionid: res.result.unionid,
              xToken: res.result.token
            }
            console.log(getApp().globalData.store)
            getApp().globalData.store.dispatch('setState', {
              sessionKey: '',
              openID: res.result.openid,
              unionID: res.result.unionid,
              bindShopSwitch: res.result.bindShopSwitch
            })

            resolve(false)
          } else {
            dto.setUserDto = {
              openid: res.result.openid,
              unionid: res.result.unionid,
              xToken: res.result.token
            }
            console.log('getApp()', getApp()) // 灰度接口依赖用户信息，所以在接口成功逻辑里调用

            const resGrayMap = await grayApi({
              FuncNames: ['all'],
              userId: res.result.userId,
              userName: res.result.username
            }) //  获取灰度值

            let grayMap = {}

            if (resGrayMap.status) {
              if (resGrayMap.result && resGrayMap.result.grayMap) {
                grayMap = resGrayMap.result.grayMap
              }
            }
            getApp().globalData.store.dispatch('setState', {
              grayMap,
              sessionKey: '',
              openID: res.result.openid,
              unionID: res.result.unionid,
              mobile: res.result.mobile,
              userName: res.result.username,
              userId: res.result.userId,
              bindShopSwitch: res.result.bindShopSwitch,
              xToken: res.result.token
            })

            if (getApp().globalData) {
              getApp().globalData.supportPrinters = res.result.supportPrinterList
            } // 保存手机号到缓存

            let accountList = uni.getStorageSync('accountList')

            if (!accountList) {
              accountList = [res.result.mobile]
            } else if (accountList && accountList.indexOf(res.result.mobile) === -1) {
              accountList.push(res.result.mobile)
            }

            uni.setStorageSync('accountList', accountList)
            uni.setStorageSync('loginInfos', res.result)
            resolve(true)
          }
        } else {
          console.log('获取微信用户信息失败', res)
          reject(false)
        }
      })
      .catch(err => {
        console.log('获取微信用户信息失败', err)
        reject(false)
      })
  })
} // 登录

/** 支付宝 - 登录获取用户信息
 *
 * @param {Object} params {code: ''}
 */

export const alipayLogin = params => {
  return new Promise((resolve, reject) => {
    invokePermitNoOpenid(`${baseUrl}/getTokenInfoByAuthCode`, { data: params }, '', '1')
      .then(async res => {
        console.log(res, '支付宝用户信息')
        if (res.status) {
          // 判断是否有手机号 并储存信息
          if (!res.result.phone) {
            dto.setUserDto = {
              userId: res.result.userId,
              xToken: res.result.xToken,
              alipayUserInfo: res.result.alipayUserInfo
            }
            getApp().globalData.store.dispatch('setState', {
              userId: res.result.userId,
              xToken: res.result.xToken,
              alipayUserInfo: res.result.alipayUserInfo,
              authCode: params && params.authCode ? params.authCode : ''
            })
            resolve(false)
          } else {
            dto.setUserDto = {
              userId: res.result.userId,
              xToken: res.result.xToken,
              alipayUserInfo: res.result.alipayUserInfo,
              mobile: res.result.phone
            }
            // 灰度机制
            const resGrayMap = await grayApi({
              FuncNames: ['all'],
              userId: res.result.userId,
              userName: res.result.username
            })
            let grayMap = {}
            if (resGrayMap.status) {
              if (resGrayMap.result && resGrayMap.result.grayMap) {
                grayMap = resGrayMap.result.grayMap
              }
            }
            getApp().globalData.store.dispatch('setState', {
              grayMap,
              userId: res.result.userId,
              xToken: res.result.xToken,
              alipayUserInfo: res.result.alipayUserInfo,
              mobile: res.result.phone,
              authCode: params && params.authCode ? params.authCode : ''
            })
            // 手机号缓存
            let accountList = uni.getStorageSync('accountList')
            if (!accountList) {
              accountList = [res.result.phone]
            } else if (accountList && accountList.indexOf(res.result.phone) === -1) {
              accountList.push(res.result.phone)
            }
            uni.setStorageSync('accountList', accountList)
            resolve(true)
          }
        } else {
          console.log('获取支付宝用户信息失败', res)
          reject(false)
        }
      })
      .catch(err => {
        console.log('获取支付宝用户信息失败', err)
        reject(false)
      })
  })
} // 登录

export const login = () => {
  return new Promise((resolve, reject) => {
    // #ifdef MP-WEIXIN
    wxLogin()
      .then(res => miniappLogin(res))
      .then(res => {
        if (!res) {
          resolve()
        }
        resolve(res)
      })
    // #endif
    // #ifdef MP-ALIPAY
    wxLogin()
      .then(res => alipayLogin(res))
      .then(res => {
        if (!res) {
          resolve()
        }
        resolve(res)
      })
    // #endif
  })
} // 更换手机号

export const switchMobile = params => {
  return invokeAuthenticate(`${baseUrl}/exchangeUserPhoneNumber`, { data: params })
} // 使用微信授权手机号更换手机号

export const wechatSwitchMobile = params => {
  return invokeAuthenticate(`${baseUrl}/wechatAuthChange`, { data: params })
} // 获取用户基本信息

export const getCustomerUserInfoV2 = () => {
  return invokeAuthenticate(`${baseUrl}/GetCustomerUserInfo`, { data: {} }, '2')
}
// 获取用户基本信息 V3
export const getCustomerUserInfo = () => {
  return invokeAuthenticate(`${baseUrl}/GetCustomerUserInfo`, { data: {} }, '3')
}
// 终止合作
export const terminateRelation = params => {
  return invokeAuthenticate(`${baseUrl}/terminateRelation`, { data: params }, '1')
}
// 更新用户基本信息

export const updateCustomerUserInfo = params => {
  return invokeAuthenticate(`${baseUrl}/UpdateCustomerUserInfo`, { data: params })
} // 更新店铺名称

export const updateCustomerShopInfo = params => {
  return invokeAuthenticate(`${baseUrl}/UpdateCustomerShopInfo`, { data: params })
} // ---------------------------------------------------- 登录模块 end -----------------------------------------------------------
// 绑定的电子面单和协议快递员列表查询接口

export const getProtocolSatffElectronicInfo = params => {
  return invokeAuthenticate(`${baseUrl}/getProtocolSatffElectronicInfo`, { data: params })
} // 绑定的电子面单和协议快递员列表查询接口

export const getProtocolSatffElectronicInfoNew = params => {
  return invokeAuthenticate(`${baseUrl}/queryElectronic`, { data: params }, '1')
}
// 统计共享电子面单使用次数
export const queryShareSheetNum = params => {
  return invokeAuthenticate(`${baseUrl}/queryShareSheetNum`, { data: params })
}
// 统计共享电子面单使用次数-new
export const queryMiniShareSheetNumApi = params => {
  return invokeAuthenticate(`${baseUrl}/queryMiniShareSheetNum`, { data: params }, '1')
}
// 移除共享账号

export const deleteShareAccount = params => {
  return invokeAuthenticate(`${baseUrl}/deleteShareAccount`, { data: params })
}
/**
 * 修改面单共享状态
 * @param params
 */
export const changeShareStatusApi = params => {
  return invokeAuthenticate(`${baseUrl}/changeShareStatus`, { data: params }, '1')
}
// 修改分享人的备注

export const updateShareUseUserRemark = params => {
  return invokeAuthenticate(`${baseUrl}/updateShareUseUserRemark`, { data: params })
}
// 修改分享人的备注-new
export const modifyShareRelationApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/modifyShareRelation`, { data: params }, 1)
}
// 查询共享面单使用记录

export const queryShareSheetRecord = params => {
  return invokeAuthenticate(`${baseUrl}/queryShareSheetRecord`, { data: params })
}
// 查询共享面单使用记录-new
export const pageMiniShareSheetRecordApi = params => {
  return invokeAuthenticate(`${baseUrl}/pageMiniShareSheetRecord`, { data: params }, 1)
}
// 根据分享人id或者使用人id查询共享账号

export const queryShareAccount = params => {
  return invokeAuthenticate(`${baseUrl}/queryShareAccount`, { data: params })
}
//根据分享人id查询共享账号-new
export const queryShareAccountListApi = params => {
  return invokeAuthenticate(`${baseUrl}/queryShareAccountList`, { data: params }, '1')
}
// 生成分享面单小程序码

export const generateSheetshareCode = params => {
  return invokeAuthenticateMore(`${baseUrl}/generateSheetshareCode`, { data: params }, '1')
}
// 绑定分享面单的关系 addShareAccount
export const addShareAccount = params => {
  return invokeAuthenticate(`${baseUrl}/addShareAccount`, { data: params })
}
// 根据二维码id获取小程序码具体内容
export const getSheetShareInfoApi = params => {
  return invokeAuthenticate(`${baseUrl}/getSheetShareInfo`, { data: params }, '1')
}
// 分享面单关系
export const shareElectronicAccountApi = params => {
  return invokeAuthenticate(`${baseUrl}/miniShareElectronicAccount`, { data: params }, '1')
}
// 根据用户ID查询对应的协议详细信息

export const GetProtocolDetailsByUser = params => {
  return invokeAuthenticate(`${baseUrl}/GetProtocolDetailsByUser`, { data: params })
} // 获取掌中通运单号

export const ZZTOrderNumber = params => {
  return invokeAuthenticate(`${baseUrl}/ZZTOrderNumber`, { data: params })
} // 获取掌中通运单号

export const zztOrderNumberBat = params => {
  return invokeAuthenticate(`${baseUrl}/zztOrderNumberBat`, { data: params }, params.version)
} // 拉取运单号

export const getMailNo = params => {
  // let request = JSON.parse(params.request);
  // console.log(request);
  return invokeAuthenticate(`${baseUrl}/getMailNo`, { data: params }, params.version)
} // 打印记录新增接口

export const AddOrderPrintRecord = params => {
  return invokeAuthenticate(`${baseUrl}/AddOrderPrintRecord`, { data: params })
} // ------------------------打印机管理 start ---------------------------
// 更新设备名称

export const updateDeviceLabel = params => {
  return invokeAuthenticate(`${baseUrl}/updateDeviceLabel`, { data: params })
} // 删除设备

export const deleteDeviceDeploy = params => {
  return invokeAuthenticate(`${baseUrl}/deleteDeviceDeploy`, { data: params })
} // 打印机配置信息

export const getPrinterConfig = params => {
  return invokeAuthenticate(`${baseUrl}/getPrinterConfig`, { data: params })
} // 查询支持的打印机

export const getByBrand = params => {
  return invokeAuthenticate(`${baseUrl}/getByBrand`, { data: params }, '1')
} // 获取支持打印机的品牌

export const getAllBrands = params => {
  return invokeAuthenticate(`${baseUrl}/getAllBrands`, { data: params }, '1')
} // -------------------------打印机 end --------------------------------
// ------------------------------------------------- 协议客户 start -----------------------------------------------------------
// 申请协议

export const applyProtocol = params => {
  return invokeAuthenticate(`${baseUrl}/applyProtocol`, { data: params })
} // 申请协议关系实名认证 /miniRealName

export const miniRealName = params => {
  return invokeAuthenticate(`${baseUrl}/miniRealName`, { data: params }, '1')
} // 根据用户 Id 和业务员 Code 查询对应的协议详细信息

export const queryProtocolInfo = params => {
  return invokeAuthenticate(`${baseUrl}/GetProtocolDetailsByUserAndStaff`, { data: params })
} // 根据用户 Id 和业务员 Code 查询对应的协议详细信息

export const queryProtocolInfoList = params => {
  return invokeAuthenticate(`${baseUrl}/GetProtocolDetailsByUser`, { data: params })
} // 根据业务员 Id 查询业务员信息

export const getStaffInfoByCode = params => {
  return invokeAuthenticate(`${baseUrl}/getSalesManBasicInfo`, { data: params })
} // 提醒快递员审核

export const approveRemind = params => {
  return invokeAuthenticate(`${baseUrl}/approveRemind`, { data: params })
} // ------------------------------------------------- 协议客户 end -----------------------------------------------------------
// ------------------------------------------------- 一键退回 begin  -----------------------------------------------------------

/** 订单号校验
 *
 * @param {*} params
 格式如下：
 {
   billCode:string // 订单号
 }
 */

export const checkBillCode = params => {
  // 该接口又多加了一层
  const realParam = { interceptorsRecordDto: JSON.stringify(params) }
  return invokeAuthenticate(`${baseUrl}/checkBillCode`, { data: realParam }, '1')
}
/** 发起拦截件
 *
 * @param {*} params
 格式如下：
 {
   billCode:string, // 订单号
   interceptorsType: int, // 退回类型:1.返回收件网点 2.返回寄件人地址
   remark: string // 备注
 }
 */

export const addInterceptors = params => {
  // 该接口又多加了一层
  const realParam = { interceptorsRecordDto: JSON.stringify(params) }
  return invokeAuthenticate(`${baseUrl}/addInterceptors`, { data: realParam }, '1')
}
/** 取消拦截
 *
 * @param {*} params
 格式如下：
 {
   billCode:string, // 订单号
 }
 */

export const cancelInterceptors = params => {
  // 该接口又多加了一层
  const realParam = { interceptorsRecordDto: JSON.stringify(params) }
  return invokeAuthenticate(`${baseUrl}/cancelInterceptors`, { data: realParam }, '1')
}
/** 查询拦截件记录
 *
 * @param {*} params
 格式如下：
 {
   startTime: string, // * 开始时间（格式：2020-06-15 00:00:00）
   endTime: string, // * 结束时间（格式：2020-06-15 23:59:59）
   pageNum: int, // * 页码
   pageSize: int, // * 每页大小
   billCode: string // 运单号
 }
 */

export const queryInterceptors = params => {
  // 该接口又多加了一层
  const realParam = { interceptorsRecordDto: JSON.stringify(params) }
  return invokeAuthenticate(`${baseUrl}/queryInterceptors`, { data: realParam }, '1')
} // ------------------------------------------------- 一键退回 end  -----------------------------------------------------------
// ------------------------------------------------- 绑定店铺 start -----------------------------------------------------------
// 提交卷皮店铺的key

export const setJuanPiKey = params => {
  return invokeAuthenticate(`${baseUrl}/juanPiAuthorization`, { data: params })
} // ------------------------------------------------- 绑定店铺 end -----------------------------------------------------------
// 获取订单详情

export const selectOrderInfos = params => {
  return invokeAuthenticate(`${baseUrl}/selectOrderInfos`, { data: params })
} // 获取埋点渠道

const getChannelId = () => {
  // 场景值
  const scene = getApp().globalData.scene
  const isScan = getApp().globalData.isScan // console.log("======>", scene)
  // 搜索栏

  const regSearch = new RegExp(/^(1005|1027|1042|1053|1054|1068)$/, 'g') // 发现栏

  const regFound = new RegExp(/^(1001|1006|1023|1026|1090|1103)$/, 'g') // 分享

  const regShare = new RegExp(/^(1007|1008|1022|1024|1036|1044|1045|1046|1073|1081|1084|1089|1096|1104)$/, 'g') // 公众号

  const regWPA = new RegExp(/^(1020|1035|1043|1074|1082|1102)$/, 'g') // 公众号文章

  const regWPAA = new RegExp(/^(1058|1067|1091)$/, 'g') // 二维码

  const regQR = new RegExp(/^(1011|1012|1013|1072)$/, 'g') // 小程序码

  const regWSPC = new RegExp(/^(1047|1048|1049)$/, 'g') // 小程序

  const regWSP = new RegExp(/^(1037|1038)$/, 'g')

  if (regSearch.exec(scene)) {
    return '010'
  }

  if (regFound.exec(scene)) {
    return '020'
  }

  if (regShare.exec(scene)) {
    return '030'
  }

  if (regWPA.exec(scene)) {
    return '040'
  }

  if (regWPAA.exec(scene)) {
    return '050'
  }

  if (regQR.exec(scene)) {
    if (isScan) {
      return '070'
    }

    return '080'
  }

  if (regWSPC.exec(scene)) {
    return '080'
  }

  if (regWSP.exec(scene)) {
    return '090'
  } // 未归类

  return '999'
} // ------------------------------------------------- 数据埋点 end -----------------------------------------------------------
// 2.17.0版本

function invokeNoAuth(url, params, version) {
  params.method = 'POST'
  params.header = { 'content-type': CONTENT_TYPE }

  if (!version) {
    params.header['X-Ca-Version'] = '2'
  } else {
    params.header['X-Ca-Version'] = version
  }

  return invokeAsync(url, params)
}
/**
 * 添加头条店铺
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

// export const miniPlatformAuthor = params => {
//   return invokeAuthenticate(`${baseUrl}/miniPlatformAuthor`, { data: params })
// }
/**
 * 获取公告信息
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const queryNotice = params => {
  return invokeAuthenticate(`${baseUrl}/queryNoticeWithoutRead`, { data: params }, '1')
}
/**
 * 关闭公告（把公告标记已读）
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const recordNotice = params => {
  return invokeAuthenticate(`${baseUrl}/recordNotice`, { data: params }, '1')
}
/**
 * 用户身份信息保存
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const saveUserTags = params => {
  return invokeAuthenticate(`${baseUrl}/saveUserTags`, { data: params }, '1')
}
/**
 * 根据用户信息获取寄件码
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const getSendingCodeByUser = params => {
  return invokeAuthenticate(`${baseUrl}/getSendingCodeByUser`, { data: params }, '1')
}
/**
 * 如果没有寄件信息，需要调用该方法生成一个
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const generateSendingCode = params => {
  return invokeAuthenticate(`${baseUrl}/generateSendingCode`, { data: params }, '1')
}
/**
 * 根据寄件码id查询寄件详细寄件信息
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const getSendingCodeForSet = params => {
  return invokeAuthenticate(`${baseUrl}/getSendingCodeForSet`, { data: params }, '1')
}
/**
 * 根据寄件码id查询寄件详细寄件信息
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const getSendingCodeInfo = params => {
  return invokeAuthenticate(`${baseUrl}/getSendingCodeInfo`, { data: params }, '2')
}
/**
 * 寄件码寄件下单
 * @param params
 */

export const addSendingCodeOrder = params => {
  return invokeAuthenticate(`${baseUrl}/sendCodeOrderAdd`, { data: params }, '1')
}
/**
 * 寄件码寄件下单-开启/关闭
 * @param params
 */

export const sendCodeStatus = params => {
  return invokeAuthenticate(`${baseUrl}/sendCodeStatus`, { data: params }, '1')
}
/**
 * 订单详情-邀请码订单
 * @param params
 */

export const bbkOrderDetail = params => {
  return invokeAuthenticate(`${baseUrl}/bbkOrderDetail`, { data: params }, '1')
}

/**
 * 订单详情-邀请下单、寄件码 订单详情,脱敏和解脱敏
 * @param params
 */

export const phoneDesensitization = params => {
  return invokeAuthenticate(`${baseUrl}/phoneDesensitization`, { data: params }, '1')
}

/**
 * 订单详情-寄件码订单
 * @param params
 */

export const sendCodeOrderDetail = params => {
  return invokeAuthenticate(`${baseUrl}/sendCodeOrderDetail`, { data: params }, '1')
}

/**
 * 被邀请人-下单
 * @param params
 */
export const bbkAddOrder = params => {
  return invokeAuthenticate(`${baseUrl}/bbkAddOrder`, { data: params }, '3')
}

/**
 * 从被邀请页-我的订单列表
 * @param params
 */
export const bbkOrderList = params => {
  return invokeAuthenticate(`${baseUrl}/bbkOrderList`, { data: params }, '1')
}

/**
 * 从寄件码-我的订单列表
 * @param params
 */
export const sendCodeOrderList = params => {
  return invokeAuthenticate(`${baseUrl}/sendCodeOrderList`, { data: params }, '1')
}

export const queryBanners = params => {
  return invokeNoAuth(`${baseUrl}/queryBanners`, { data: params }, '2')
} // 查收寄模块 订单查询

export const pageOrdersWithMobile = params => {
  return invokeAuthenticate(`${baseUrl}/pageOrdersWithMobile`, { data: params }, '1')
} // ------------------------------------------------- 代理管理 start -----------------------------------------------------------
// 查询我的代理列表

export const getMyAgentList = params => {
  return invokeAuthenticate(`${baseUrl}/miniQueryAgentInfo`, { data: params }, '1')
} // 查询供货商列表

export const querySupplierInfo = params => {
  return invokeAuthenticate(`${baseUrl}/miniQuerySupplierInfo`, { data: params }, '1')
} // 终止合作  供货商id不传

export const updateSupplierAgentRelationship = params => {
  return invokeAuthenticate(`${baseUrl}/miniUpdateSupplierAgentRelationship`, { data: params }, '1')
} // 新增代理关系接口

export const addSupplierAgentRelationship = params => {
  return invokeAuthenticate(`${baseUrl}/supplierAgentRelationship/addSupplierAgentRelationship`, { data: params }, '1')
} // 提交代理订单

export const sumbitProxyOrder = params => {
  return invokeAuthenticate(`${baseUrl}/submitOrder`, { data: params }, '1')
} // 撤回代理订单

export const cancelProxyOrder = params => {
  return invokeAuthenticate(`${baseUrl}/cancelOrder`, { data: params }, '1')
} // 小程序扫码查询是否已存在代理关系

export const miniVerifyAgentIsExist = params => {
  return invokeAuthenticate(`${baseUrl}/miniVerifyAgentIsExist`, { data: params }, '1')
} // 修改代理申请信息

export const miniUpdateAgentInfo = params => {
  return invokeAuthenticate(`${baseUrl}/miniUpdateAgentInfo`, { data: params }, '1')
} // ------------------------------------------------- 代理管理 end-----------------------------------------------------------
// --------------------------------------------------- 拦截件模块 start ---------------------------------------------------
// 查询修改收件人信息的记录列表

export const queryUpdateAddressRecord = params => {
  return invokeAuthenticate(`${baseUrl}/queryUpdateAddressRecord`, { data: params }, '1')
} // --------------------------------------------------- 拦截件模块 end ---------------------------------------------------
// ------------------------------------------------- 对账单 start -----------------------------------------------------------
// 查询协议账单

export const pageProtocolStatment = params => {
  return invokeAuthenticate(`${baseUrl}/pageProtocolStatment`, { data: params }, '1')
} // 协议账单导出

export const exportStatment = params => {
  return invokeAuthenticate(`${baseUrl}/exportStatment`, { data: params }, '1')
} // 协议账单导出前端轮询接口

export const pollingExportStatus = params => {
  return invokeAuthenticate(`${baseUrl}/pollingExportStatus`, { data: params }, '1')
} // 查询业务员报价信息接口

export const getPriceSetting = params => {
  return invokeAuthenticate(`${baseUrl}/getPriceSetting`, { data: params }, '1')
} // 提醒业务员设置报价接口

export const setPriceRemind = params => {
  return invokeAuthenticate(`${baseUrl}/setPriceRemind`, { data: params }, '1')
} // ------------------------------------------------- 对账单 end -----------------------------------------------------------
// --------------------------------------------------- 广告中心 start ---------------------------------------------------
// 广告批量获取接口

export const queryListAdInfo = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.header = {
    'content-type': 'application/json',
    'x-zop-ns': 'ad-putting'
  }
  pargams.data = param
  return invokeAsync(`${adBaseUrl}/listAdInfo`, pargams)
} // 行为事件上报接口

export const reportAdEvent = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.header = {
    'content-type': 'application/json',
    'x-zop-ns': 'ad-putting'
  }
  pargams.data = param
  return invokeAsync(`${adBaseUrl}/reportEvent`, pargams)
} // 灰度接口

export const grayApi = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.header = { 'x-zop-ns': 'ad-putting' }
  pargams.data = param
  return invokeAsync(`${baseUrl}/kdgjxcx/decision`, pargams)
} // --------------------------------------------------- 广告中心 end ---------------------------------------------------
// 获取面单列表

export const getSheetListApi = params => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/getSheetInfo`, {
  return invokeAuthenticate(`${baseUrl}/getSheetInfo`, { data: params }, '1')
} // 小程序充值计价

export const getPayPriceApi = params => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/getPayPrice`, {
  return invokeAuthenticate(`${baseUrl}/getPayPrice`, { data: params }, '1')
} // 小程序唤起支付

export const createMiniOrderApi = params => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/createMiniOrder`, {
  return invokeAuthenticate(`${baseUrl}/createMiniOrder`, { data: params }, '1')
} // 小程序唤起支付

export const toPayApi = params => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/toPay`, {
  return invokeAuthenticate(`${baseUrl}/toPay`, { data: params }, '1')
} // 小程序充值记录

export const chargeHistoryApi = params => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/list`, {
  return invokeAuthenticate(`${baseUrl}/list`, { data: params }, '1')
} // 小程序取消订单

export const cancelOrderApi = params => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/cancelMiniOrder`, {
  return invokeAuthenticate(`${baseUrl}/cancelMiniOrder`, { data: params }, '1')
}

export const cancelTradeOrderApi = params => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/cancelMiniOrder`, {
  return invokeAuthenticate(`${baseUrl}/cancelTradeOrder`, { data: params }, '1')
}

// 查收寄模块 订单查询

export const getBills = params => {
  return invokeAuthenticate(`${baseUrl}/getBills`, { data: params }, '1')
}
// 小程序运单轨迹查询

export const getTraceInfo = params => {
  // return invokeAuthenticate(`https://zsmp.dev.ztosys.com/fat/mock/kdgjxcx/getTraceInfo`,
  return invokeAuthenticate(`${baseUrl}/getTraceInfo`, { data: params }, '1')
}
// 小程序打印时电子面单查询

export const getUserElectrialInfoMini = params => {
  return invokeAuthenticate(`${baseUrl}/getUserElectrialInfoMini`, { data: params }, '1')
}

// 小程序提交给快递员
export const zztOrderNumberBatWithIncrements = params => {
  return invokeAuthenticate(`${baseUrl}/zztOrderNumberBatWithIncrements`, { data: params }, '1')
}
// 小程序新增订单接口
export const addOrderMiniNew = params => {
  return invokeAuthenticate(`${baseUrl}/addOrderMiniNew`, { data: params }, '1')
}
// 获取小程序打印模板自定义配置
export const getMiniTemplateFields = params => {
  return invokeAuthenticate(`${baseUrl}/getMiniTemplateFields`, { data: params }, '1')
}
// 小程序获取模板列表
export const queryMiniTemplatesNew = params => {
  return invokeAuthenticate(`${baseUrl}/queryMiniTemplatesNew`, { data: params }, '1')
}
// 保存模板
export const savaOrUpdateMiniTemplateFields = params => {
  return invokeAuthenticate(`${baseUrl}/savaOrUpdateMiniTemplateFields`, { data: params }, '1')
}
// 小程序取号接口
export const getBillCodeAhead = params => {
  return invokeAuthenticate(`${baseUrl}/getBillCodeAhead`, { data: params }, '5')
}
// 小程序电子面单
export const queryElectronicMini = params => {
  return invokeAuthenticate(`${baseUrl}/queryElectronicMini`, { data: params }, '1')
}
// 小程序原单重打接口
export const rePrintMiniAppOrder = params => {
  return invokeAuthenticate(`${baseUrl}/rePrintMiniAppOrder`, { data: params }, '1')
}
// 订单详情V2
export const selectOrderInfoV2 = params => {
  return invokeAuthenticate(`${baseUrl}/selectOrderInfoV2`, { data: params }, '1')
}
// 小程序打印效验
export const checkPrintOrderMini = params => {
  return invokeAuthenticate(`${baseUrl}/checkPrintOrderMini`, { data: params }, '2')
}

// 活动查询
export const judgeActivityValidity = params => {
  return invokeAuthenticate(`${baseUrl}/judgeActivityValidity`, { data: params }, '1')
}

// 用户面单绑定情况查询接口
export const querySheetListByScene = params => {
  return invokeAuthenticate(`${baseUrl}/querySheetListByScene`, { data: params }, '1')
}

// 小程序订单编辑
export const editMiniOrder = params => {
  return invokeAuthenticate(`${baseUrl}/editMiniOrder`, { data: params }, '1')
}
// 小程序订单列表
export const selectOrderList = params => {
  return invokeAuthenticate(`${baseUrl}/selectOrderList`, { data: params }, '1')
}
// 小程序端异常配置查询
export const getAbnormalDeploysMini = params => {
  return invokeAuthenticate(`${baseUrl}/getAbnormalDeploysMini`, { data: params }, '1')
}
// 小程序端异常配置
export const addOrUpdateAbnormalDeployMini = params => {
  return invokeAuthenticate(`${baseUrl}/addOrUpdateAbnormalDeployMini`, { data: params }, '1')
}
// 查询异常统计：未揽收、未签收数量
export const findWithCountParamsMini = params => {
  return invokeAuthenticate(`${baseUrl}/findWithCountParamsMini`, { data: params }, '1')
}
// 小程序运单跟踪获取：未揽收、运输中、已签收、退件数量
export const queryWayBillCountMini = params => {
  return invokeAuthenticate(`${baseUrl}/queryWayBillCountMini`, { data: params }, '1')
}
// 小程序异常报表查询
export const findWithParamsMini = params => {
  return invokeAuthenticate(`${baseUrl}/findWithParamsMini`, { data: params }, '1')
}
// 小程序快件跟踪-我的快递-待揽收、运输中、已签收运单列表查询
export const searchMini = params => {
  return invokeAuthenticate(`${baseUrl}/searchMini`, { data: params }, '1')
}
// 小程序端：地址可达性查询
export const canArriveMini = params => {
  return invokeAuthenticate(`${baseUrl}/canArriveMini`, { data: params }, '1')
}
// 小程序端：中通停发地址列表查询
export const cannotArriveListMini = params => {
  return invokeAuthenticate(`${baseUrl}/cannotArriveListMini`, { data: params }, '1')
}
// 小程序端：平台订单解密
export const decryptByOldIdMini = params => {
  return invokeAuthenticate(`${baseUrl}/decryptByOldIdMini`, { data: params }, '1')
}
// 小程序端：拼多多平台订单解密签名
export const signPddMethodMini = params => {
  return invokeAuthenticate(`${baseUrl}/signPddMethodMini`, { data: params }, '1')
}
// 小程序端：京东平台订单解密查找子订单
export const selectOrderByMasterIdForMiniApp = params => {
  return invokeAuthenticate(`${baseUrl}/selectOrderByMasterIdForMiniApp`, { data: params }, '1')
}
// 小程序端：京东平台订单解密签名
export const getJdSignForMiniApp = params => {
  return invokeAuthenticate(`${baseUrl}/getJdSignForMiniApp`, { data: params }, '1')
}
// 小程序端：拼多多平台订单收件人姓名解密
export const pddReceiverName = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.data = param
  return invokeAsync(`${pddUrlDecrypt}/pdd/control/decrypt/v1/receiverName`, pargams)
}
// 小程序端：拼多多平台订单收件人手机号解密
export const pddReceiverPhone = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.data = param
  return invokeAsync(`${pddUrlDecrypt}/pdd/control/decrypt/v1/receiverPhone`, pargams)
}
// 小程序端：拼多多平台订单收件人地址解密
export const pddReceiverAddress = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.data = param
  return invokeAsync(`${pddUrlDecrypt}/pdd/control/decrypt/v1/address`, pargams)
}
// 小程序端：京东平台订单解密
export const getJdOrderData = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.header = {
    'content-type': 'application/json',
    'x-jdcloud-date': param.date,
    'x-jdcloud-nonce': param.nonce,
    Authorization: param.Authorization
  }
  pargams.data = param.zBody
  return invokeAsync(`${param.url}`, pargams)
}
// 小程序pc分享面单解绑
export const deleteFaceShare = params => {
  return invokeAuthenticate(`${baseUrl}/deleteFaceShare`, { data: params }, '1')
}
// 小程序pc分享面单备注
export const updateRemark = params => {
  return invokeAuthenticate(`${baseUrl}/updateRemark`, { data: params }, '1')
}
// 小程序中通停发导出效验
export const cannotArriveLimitMini = params => {
  return invokeAuthenticate(`${baseUrl}/cannotArriveLimitMini`, { data: params }, '1')
}
// 小程序中通停发导出图片
export const exportMiniStopArea = params => {
  return invokeAuthenticate(`${baseUrl}/exportMiniStopArea`, { data: params }, '1')
}
// 小程序停发地址图片url获取
export const getMiniFileUrl = params => {
  return invokeAuthenticate(`${baseUrl}/getMiniFileUrl`, { data: params }, '1')
}
// 小程序停发地址最大导出数量
export const limitAddressExportMaxCount = params => {
  return invokeAuthenticate(`${baseUrl}/limitAddressExportMaxCount`, { data: params }, '1')
}
// 地址簿翻页
export const pageAddress = params => {
  return invokeAuthenticate(`${baseUrl}/pageAddress`, { data: params }, '1')
}
// 地址簿批量删除
export const deleteAddressList = params => {
  return invokeAuthenticate(`${baseUrl}/deleteAddressList`, { data: params }, '1')
}
// 地址簿添加/修改
export const addOrUpdateAddress = params => {
  return invokeAuthenticate(`${baseUrl}/addOrUpdateAddress`, { data: params }, '1')
}
// 默认店铺信息
export const getDefaultShopInfo = params => {
  return invokeAuthenticate(`${baseUrl}/invite-order/shop-info`, { data: params }, '1')
}
// 获取apollo配置
export const getPropertiesFromApollo = params => {
  return invokeAuthenticate(`${baseUrl}/getPropertiesFromApollo`, { data: params }, '1')
}
// 查询店铺授权信息
export const getShopsBaseInfoApi = params => {
  return invokeAuthenticate(`${baseUrl}/getShopsBaseInfo`, { data: params }, '1')
}
// 判断线上店铺是否在有效期内
export const onlineAuthShopApi = params => {
  return invokeAuthenticate(`${baseUrl}/onlineAuthShop`, { data: params }, '1')
}
// 获取淘宝签名
export const taobaoSignApi = params => {
  return invokeAuthenticate(`${baseUrl}/taobaoSign`, { data: params }, '1')
}
// 获取淘宝topToken
export const taoBaoToptokenApi = params => {
  return invokeAuthenticate(`${baseUrl}/taoBaoToptoken`, { data: params }, '1')
}
// 小程序端：拼多多平台订单收件人姓名解密
export const getSecTokenByBX = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.data = param
  return invokeAsync('https://eco-gw.alibaba.com/verify/getSecTokenByBX', pargams)
}

// 填写收件地址
export const addAddressApi = params => {
  return invokeAuthenticate(`${baseUrl}/addOrUpdateActivityAddress`, { data: params }, '1')
}
// 抽奖状态查询
export const activityDetailApi = params => {
  return invokeAuthenticate(`${baseUrl}/activityDetail`, { data: params }, '1')
}
// 抽奖助力
export const lotteryHelpApi = params => {
  return invokeAuthenticate(`${baseUrl}/lotteryHelp`, { data: params }, '1')
}
// 活动有效期判断
export const judgeActivityValidityApi = params => {
  return invokeAuthenticate(`${baseUrl}/judgeActivityValidity`, { data: params }, '1')
}
// 记录运营活动入口渠道
export const recordActivitySourceApi = params => {
  return invokeAuthenticate(`${baseUrl}/recordActivitySource`, { data: params }, '1')
}
// 已中奖的礼品详细
export const giftDetailsApi = params => {
  return invokeAuthenticate(`${baseUrl}/giftDetails`, { data: params }, '1')
}
// querySheetListByScene
export const querySheetListBySceneApi = params => {
  return invokeAuthenticate(`${baseUrl}/querySheetListByScene`, { data: params }, '1')
}
// 中奖弹幕
export const lotteryUserList = params => {
  return invokeAuthenticate(`${baseUrl}/lotteryUserList`, { data: params }, '1')
}

export const scanQrcode = params => {
  return invokePermitNoOpenid(`${baseUrl}/scanQrcode`, { data: params }, '', '1')
} // 开放平台二维码-扫码回传

export const authQrcode = params => {
  return invokeAuthenticate(`${baseUrl}/authQrcode`, { data: params }, '1')
} // 开放平台二维码-授权回传
// 根据面单账号或客户编码查询未绑定面单信息
// export const queryUnboundEorderAccountApi = params => {
//   return invokeAuthenticate(`${baseUrl}/queryUnboundEorderAccount`, { data: params }, '1')
// }
// 根据当前手机号判断手动绑单模式
// export const estimateBindingElectronicPatternApi = params => {
//   return invokeAuthenticate(`${baseUrl}/estimateBindingElectronicPattern`, { data: params }, '1')
// }
// 绑定电子面单
// export const confirmPhoneBatchApi = params => {
//   return invokeAuthenticate(`${baseUrl}/confirmPhoneBatch`, { data: params }, '1')
// }
// 更换其他手机号绑单
// export const changePhoneBindingElectronicApi = params => {
//   return invokeAuthenticate(`${baseUrl}/changePhoneBindingElectronic`, { data: params }, '1')
// }
// 账号绑单发送手机验证码
export const smsCodeApi = params => {
  return invokeAuthenticate(`${baseUrl}/electronicSet/smsCode`, { data: params }, '1')
}
// 手机绑单图片验证码
export const getGraphicVerificationCodeCommonApi = params => {
  return invokeAuthenticate(`${baseUrl}/getGraphicVerificationCodeCommon`, { data: params }, '1')
}
// 更换手机号验证码
export const getSmsCodeCommonApi = params => {
  return invokeAuthenticate(`${baseUrl}/getSmsCodeCommon`, { data: params }, '1')
}
// 获取当前用户获取短信验证码
export const getSmsCodeCommonCurrentApi = params => {
  return invokeAuthenticate(`${baseUrl}/getSmsCodeCommonCurrent`, { data: params }, '1')
}
// 账号绑单
export const bindEorderAccountApi = params => {
  return invokeAuthenticate(`${baseUrl}/bindEorderAccount`, { data: params }, '2')
}
// 账号绑单发送短信验证码
export const sendElectronicBindingSmsApi = params => {
  return invokeAuthenticate(`${baseUrl}/sendElectronicBindingSms`, { data: params }, '1')
}
// 当前手机号绑单发送验证码
export const getSelfBindingElectronicSmsCodeApi = params => {
  return invokeAuthenticate(`${baseUrl}/getSelfBindingElectronicSmsCode`, { data: params }, '1')
}
// 绑单图形验证码
export const getGraphicCodeApi = params => {
  return invokeAuthenticate(`${baseUrl}/getGraphicCode`, { data: params }, '1')
}
// 电子面单列表
export const queryElectronicMiniAndAppApi = params => {
  return invokeAuthenticate(`${baseUrl}/queryElectronicMiniAndApp`, { data: params }, '1')
}

export const getUploadTokenApi = params => {
  return invokeAuthenticate(`${baseUrl}/getUploadToken`, { data: params }, '1')
}

export const parseQualification = params => {
  return invokeAuthenticate(`${baseUrl}/parseQualification`, { data: params }, '1')
}

export const newRealNameCust = params => {
  return invokeAuthenticate(`${baseUrl}/newRealName`, { data: params }, '1')
}

// 钱包开通查询
export const walletRegisterQueryApi = params => {
  return invokeAuthenticate(`${baseUrl}/wallet/moveRegisterQuery`, { data: params }, '1')
}
// 钱包明细分页查询
export const walletDetailQueryApi = params => {
  return invokeAuthenticate(`${baseUrl}/wallet/detailQuery`, { data: params }, '1')
}
// ------ 面单充值新增接口 ------- //
// 查询用户已绑定面单
export const queryCurrentUserBindedSheet = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/queryCurrentUserBindedSheet`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/queryCurrentUserBindedSheet`, { data: params }, '1')
}
// 网点模糊查询
export const querySitesByName = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/querySitesByName`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/querySitesByName`, { data: params }, '1')
}
// 面单权限认证
export const electronicAccountAuth = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/electronicAccountAuth`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/electronicAccountAuth`, { data: params }, '1')
}
// 手机号权限认证
export const phoneAuth = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/phoneAuth`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/phoneAuth`, { data: params }, '1')
}
// 手机号查询面单
export const querySheetByMobile = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/querySheetByMobile`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/querySheetByMobile`, { data: params }, '1')
}
// 报价查询
export const getPayPrice = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/electronicRecharge/getPayPrice`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/electronicRecharge/getPayPrice`, { data: params }, '1')
}
// 获取应付金额
export const getPayFee = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/electronicRecharge/getPayFee`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/electronicRecharge/getPayFee`, { data: params }, '1')
}
// 图片验证码
export const getGraphicVerificationCodeCommon = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/getGraphicVerificationCodeCommon`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/getGraphicVerificationCodeCommon`, { data: params }, '1')
}
// 获取短信验证码 - 输入手机号认证
export const getSmsCodeCommon = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/getSmsCodeCommon`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/getSmsCodeCommon`, { data: params }, '1')
}
// 获取短信验证码 - 面单手机号认证
export const sendSmsByEOrder = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/sendSmsByEOrder`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/sendSmsByEOrder`, { data: params }, '1')
}
// 手机号提交验证 - 输入手机号认证
export const smsCheck = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/smsCheck`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/smsCheck`, { data: params }, '1')
}
// 手机号提交验证 - 面单手机号认证
export const checkSmsByEOrder = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/checkSmsByEOrder`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/checkSmsByEOrder`, { data: params }, '1')
}
// 提醒网点配置报价
export const remindConfigurePrice = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/electronicRecharge/remindConfigurePrice`, { data: params }, '1')
  return invokeAuthenticate(`${baseUrl}/electronicRecharge/remindConfigurePrice`, { data: params }, '1')
}
// 创建交易单 - 支付宝
export const createAliPayOrder = params => {
  return invokeAuthenticate(`${baseUrl}/createAliPayOrder`, { data: params }, '1')
}
// 授权签约查询 - 支付宝
export const getAlipayWallet = params => {
  return invokeAuthenticate(`${baseUrl}/electronicRecharge/getAlipayWallet`, { data: params }, '1')
}
// 获取支付记录
export const pageRechargeRecordApi = params => {
  return invokeAuthenticate(`${baseUrl}/electronicRecharge/pageRechargeRecord`, { data: params }, '1')
}
// 登录 - 支付宝
export const loginWithAlipay = params => {
  return invokeAuthenticate(`${baseUrl}/loginWithAlipay`, { data: params }, '1')
}
// 获取token/userID - 支付宝
export const getTokenInfoByAuthCode = params => {
  return invokeAuthenticate(`${baseUrl}/getTokenInfoByAuthCode`, { data: params }, '1')
}
// 下单并创建交易单 - 微信
export const createMiniOrder = params => {
  return invokeAuthenticate(`${baseUrl}/createMiniOrder`, { data: params }, '1')
}
// 下单并创建交易单 - 支付宝
export const createAppOrAliPayOrder = params => {
  return invokeAuthenticate(`${baseUrl}/createAppOrAliPayOrder`, { data: params }, '1')
}
// 下单并创建交易单 - 移动端通用
export const createRechargeAppOrder = params => {
  return invokeAuthenticate(`${baseUrl}/createRechargeOrder`, { data: params }, '1')
}
// 根据单号获取支付信息
export const toAppPay = params => {
  return invokeAuthenticate(`${baseUrl}/electronicRecharge/toPay`, { data: params }, '1')
}
// 查询电子面单充值详情 - 微信、支付宝
export const electronicRechargeOrderDetailApi = params => {
  return invokeAuthenticate(`${baseUrl}/electronicRecharge/orderDetail`, { data: params }, '1')
}

// 获取默认电子面单-充值场景
export const getDefaultElectronicAccountRechargeScene = params => {
  return invokeAuthenticate(`${baseUrl}/getDefaultElectronicAccountRechargeScene`, { data: params }, '1')
}

// 查询用户已充值过的面单和已绑定面单对应的所有网点，查询面单下全网网点
export const querySiteRechargedScene = params => {
  return invokeAuthenticate(`${baseUrl}/querySiteRechargedScene`, { data: params }, '1')
}

// 分页查询用户电子面单账号-充值场景
export const querySheetRechargeScene = params => {
  return invokeAuthenticate(`${baseUrl}/querySheetRechargeScene`, { data: params }, '1')
}

// 获取售后类型枚举
export const getMerchantEnumMapApi = params => {
  return invokeAuthenticate(`${baseUrl}/getMerchantEnumMap`, { data: params }, '1')
}

// 获取售后列表
export const gainWorkOrderListApi = params => {
  return invokeAuthenticate(`${baseUrl}/gainWorkOrderList`, { data: params }, '1')
}

// 创建售后
export const createWorkOrderApi = params => {
  return invokeAuthenticate(`${baseUrl}/createWorkOrder`, { data: params }, '1')
}

// 售后详情
export const showWorkOrderDetailApi = params => {
  return invokeAuthenticate(`${baseUrl}/showWorkOrderDetail`, { data: params }, '1')
}

// 售后追加评论
export const workOrderAddCommentApi = params => {
  return invokeAuthenticate(`${baseUrl}/workOrderAddComment`, { data: params }, '1')
}

// 智能解析
export const robotRecognizeMessageApi = params => {
  return invokeAuthenticate(`${baseUrl}/robotRecognizeMessage`, { data: params }, '1')
}
// 图片根据私有后缀名称转公有链接
export const getPrivateFileApi = params => {
  return invokeAuthenticate(`${baseUrl}/getPrivateFile`, { data: params }, '1')
}
// 查询进入售后客服前的电子面单列表
export const getElectronicList = params => {
  return invokeAuthenticate(`${baseUrl}/getElectronicList`, { data: params }, '1')
}
// 申请售后客服前的电子面单列表
export const applyGroupManual = params => {
  return invokeAuthenticate(`${baseUrl}/applyGroupManual`, { data: params }, '1')
}
// 客服签名获取
export const getWxKfLinkApi = params => {
  return invokeAuthenticate(`${baseUrl}/wxCom/getWxKfLink`, { data: params }, '1')
}

// 小程序功能引导
export const guideListMiniApi = params => {
  return invokeAuthenticate(`${baseUrl}/guideListMini`, { data: params }, '1')
}

// 小程序功能引导保存
export const guideSaveMiniApi = params => {
  return invokeAuthenticate(`${baseUrl}/guideSaveMini`, { data: params }, '1')
}

export const queryNoticeUnreadApi = params => {
  return invokeAuthenticate(`${baseUrl}/queryNoticeUnread`, { data: params }, '1')
}
// 获取隐私协议配置
export const queryUserPrintPrivacySettingApi = params => {
  return invokeAuthenticate(`${baseUrl}/queryUserPrintPrivacySetting`, { data: params }, '1')
}
// 保存隐私协议配置
export const setOrUpdateUserPrintPrivacySettingApi = params => {
  return invokeAuthenticate(`${baseUrl}/saveOrUpdateUserPrintPrivacySetting`, { data: params }, '1')
}

/**
 * 刷新token
 * @param params
 * @return {Promise<unknown>}
 */
export const refreshToken = () => {
  const userDto = dto.getUserDto
  const params = {
    data: {
      token: userDto.xToken,
      refreshChannel: 'MiniApp'
    }
  }
  // #ifdef MP-ALIPAY
  params.data.refreshChannel = 'ALIPAY'
  // #endif
  return invokeAuthenticate(`${baseUrl}/refreshTokenNew`, params, '1')
}
