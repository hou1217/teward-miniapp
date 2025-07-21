import { CON_ENV, env } from '@/config/env'
import { ENV_CONFIG, CONTENT_TYPE } from '@/config/system'
import { dto } from '@/utils/userDto.js'
import { request, getUUID } from '@/utils/request'

const { zcat } = require('./zcat.uni.min.js')
import verify from '@/utils/verify'

let tokenUpdateing = false
let needRefreshRequestArray = {}
let XYSDT = ''
if (uni.getStorageSync('x-ys-dt')) {
  const appId = env.env !== 'pro' ? 'f920f8207f424e88a943bbf57466aad9' : 'a92c8046a6284046b1811d125c578520'
  XYSDT = appId + uni.getStorageSync('x-ys-dt')
}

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
        console.log('userDto====>', userDto)
        console.log('err====>', err)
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

/**
 * 刷新token
 * @param params
 * @return {Promise<unknown>}
 */
export const refreshToken = (version = '1') => {
  const userDto = dto.getUserDto
  let xToken = userDto.xToken
  const cToken = getApp().globalData.cToken
  if (cToken) xToken = cToken
  console.log('刷token', xToken)
  const params = {
    data: {
      token: xToken,
      refreshChannel: 'MiniApp'
    }
  }
  // #ifdef MP-ALIPAY
  params.data.refreshChannel = 'ALIPAY'
  // #endif
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/refreshTokenNew`, params, version)
}
export const invokeAuthenticate = (url, params, version) => {
  const userDto = dto.getUserDto
  // #ifdef MP-WEIXIN
  params.data.unionid = userDto.unionid
  // #endif
  params.method = 'POST'

  // #ifdef MP-WEIXIN
  const cToken = getApp().globalData.cToken
  if (cToken || (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined')) {
    params.data.openid = userDto.openid || ''
    // #endif
    params.header = {
      'content-type': CONTENT_TYPE,
      'X-Token': userDto.xToken,
      'x-ys-dt': XYSDT,
      'x-sv-v': '0.22.0',
      // #ifdef MP-WEIXIN
      clientsource: 'miniApp',
      // #endif
      // #ifdef MP-ALIPAY
      clientsource: 'alipay'
      // #endif
    }
    console.log('params.header  ===>', params.header)
    if (env.env === 'test') {
      params.header['x-dubbo-tag'] = ENV_CONFIG.TAG
    } else if (env.env === 'test3') {
      params.header['x-dubbo-tag'] = ENV_CONFIG.TAG
    } else if (env.env === 'pre') {
      params.header['x-dubbo-tag'] = 'pre'
    }
    if (!version) {
      params.header['X-Ca-Version'] = '2'
    } else {
      params.header['X-Ca-Version'] = version
    }
    if (
      url === `${ENV_CONFIG.baseUrl}/bindEorderAccount` ||
      url === `${ENV_CONFIG.baseUrl}/loginWithAlipay` ||
      url === `${ENV_CONFIG.baseUrl}/electronicRecharge/getAlipayWallet` ||
      url === `${ENV_CONFIG.baseUrl}/createRechargeOrder` ||
      url === `${ENV_CONFIG.baseUrl}/electronicRecharge/pageRechargeRecord` ||
      url === `${ENV_CONFIG.baseUrl}/gainWorkOrderList` ||
      url === `${ENV_CONFIG.baseUrl}/showWorkOrderDetail` ||
      url === `${ENV_CONFIG.baseUrl}/workOrderAddComment` ||
      url === `${ENV_CONFIG.baseUrl}/applyGroupManual` ||
      url === `${ENV_CONFIG.baseUrl}/robotRecognizeMessage` ||
      url === `${ENV_CONFIG.baseUrl}/queryShareAccount` ||
      url === `${ENV_CONFIG.baseUrl}/addApplySheet` ||
      url === `${ENV_CONFIG.baseUrl}/queryShareAccountList` ||
      url === `${ENV_CONFIG.baseUrl}/queryMiniShareSheetNum` ||
      url === `${ENV_CONFIG.baseUrl}/pageMiniShareSheetRecord` ||
      url === `${ENV_CONFIG.baseUrl}/getSheetShareInfo` ||
      url === `${ENV_CONFIG.baseUrl}/shareElectronicAccount` ||
      url === `${ENV_CONFIG.baseUrl}/changeShareStatus`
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
  const cToken = getApp().globalData.cToken
  if (cToken || (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined')) {
    params.data.openid = userDto.openid || ''
    // #endif
    params.header = {
      'content-type': 'application/json;charset=UTF-8',
      'X-Token': userDto.xToken,
      'x-ys-dt': XYSDT,
      'x-sv-v': '0.22.0',
      // #ifdef MP-WEIXIN
      clientsource: 'miniApp',
      // #endif
      // #ifdef MP-ALIPAY
      clientsource: 'alipay'
      // #endif
    }
    console.log('params.header===>', params.header)
    if (env.env === 'test') {
      params.header['x-dubbo-tag'] = ENV_CONFIG.TAG
    } else if (env.env === 'test3') {
      params.header['x-dubbo-tag'] = ENV_CONFIG.TAG
    } else if (env.env === 'pre') {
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
      'x-ys-dt': XYSDT,
      'x-sv-v': '0.22.0',
      // #ifdef MP-WEIXIN
      clientsource: 'miniApp',
      // #endif
      // #ifdef MP-ALIPAY
      clientsource: 'alipay'
      // #endif
    }
    if (env.env === 'test') {
      params.header['x-dubbo-tag'] = ENV_CONFIG.TAG
    } else if (env.env === 'test3') {
      params.header['x-dubbo-tag'] = ENV_CONFIG.TAG
    } else if (env.env === 'pre') {
      params.header['x-dubbo-tag'] = 'pre'
    }
    if (version) {
      params.header['X-Ca-Version'] = version
    }
  }
  return invokeAsync(url, params)
}

export const invokePermitNoOpenid = (url, params, _rm, version) => {
  params.method = _rm ? 'GET' : 'POST'
  params.header = {
    'content-type': CONTENT_TYPE,
    clientsource: 'miniApp',
    'x-ys-dt': XYSDT,
    'x-sv-v': '0.22.0'
  }
  if (env.env === 'test') {
    params.header['x-dubbo-tag'] = ENV_CONFIG.TAG
  } else if (env.env === 'test3') {
    params.header['x-dubbo-tag'] = ENV_CONFIG.TAG
  } else if (env.env === 'pre') {
    params.header['x-dubbo-tag'] = 'pre'
  }
  if (version) {
    params.header['X-Ca-Version'] = version
  }
  console.log(url, '3')
  return invokeAsync(url, params)
} // 获取级联数据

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

  const filePath = `${wx.env.USER_DATA_PATH}/${FILE_BASE_NAME}${Math.random()}.${format}` // 字符串转字节流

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

// 获取Ansicode 文件 url
export const queryAnsicodeUrl = params => {
  return invokeAsync(`${ENV_CONFIG.baseUrl}/queryAnsicodeUrl`, { data: params })
} // 获取Unicode 文件 url

export const queryUnicodeUrl = params => {
  return invokeAsync(`${ENV_CONFIG.baseUrl}/queryUnicodeUrl`, { data: params })
}
// 获取各订单状态总数

export const queryOrderStatusTotal = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/order_queryOrderStatusTotal`, { data: params })
} // 获取我的订单列表

export const selectBillList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/orderSelectBillList`, { data: params })
} // 获取异常订单列表

export const exceptionList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/pageReportAbnormal`, { data: params })
} // 获取异常订单订单详情

export const getProblemOrderInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryMiniProblemByProblemId`, { data: params }, '1')
} // 获取订单详情

export const selectOrderInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/orderSelectOrderInfo`, { data: params })
} // 问题件详情接口

export const selectExceptionBillInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/orderSelectExceptionBillInfo`, { data: params })
} // 根据运单号查询问题件

export const queryProblemByBillCode = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryProblemByBillCode`, { data: params }, '1')
} // 问题件列表接口

export const getProblemOrders = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryMiniProblemInfo`, { data: params }, '1')
}
//
export const startLottery = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/startLottery`, { data: params }, '1')
}

// 查询公众号关注状态

export const getWeChatUserInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getWeChatUserInfo`, { data: params }, '1')
} // 查看开关状态

export const getStatus = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getStatus`, { data: params }, '1')
} // 保存用户提醒设置的开关状态

export const saveStatus = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/saveStatus`, { data: params }, '1')
} // 设置问题件提醒开关状态

export const setProblemSwitchStatus = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/setProblemSwitchStatus`, { data: params }, '1')
} // 查询问题件提醒开关状态

export const getProblemSwitchStatus = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getProblemSwitchStatus`, { data: params }, '1')
} // 统计问题件数量

export const countMiniProblemInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/countMiniProblemInfo`, { data: params }, '1')
} // 回复

export const replyProblem = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/miniAnwerProblem`, { data: params }, '1')
} // 订单打印

export const printOrders = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/printMiniOrders`, { data: params }, params.version)
} // 获取待发货订单列表;兼容我寄的查询列表

export const selectPayOrderList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/orderSelectPayOrderList`, { data: params })
} // 修改订单详情

export const updateOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/updateOrder`, { data: params })
} // 获取店铺信息

export const profileGetMiniAppShops = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/profileGetMiniAppShops`, { data: params })
} // 订单发货

export const sendOrders = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/sendOrders`, { data: params })
} // 订单删除

export const deleteOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/deleteOrder`, { data: params })
} // 打印发货配置方法

export const getMiniAppUserDeploy = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/profileGetMiniAppUserDeploy`, { data: params })
} // 打印发货配置方法

export const addOrUpdateAbnormalDeploy = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/profileAddOrUpdateAbnormalDeploy`, { data: params })
} // 获取电子面单方法

export const getElectronicInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/profileGetElectronicInfo`, { data: params })
} // 保存电子面单方法

export const saveorUpdatelectronicInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/profileElectronicInfoMaintain`, { data: params })
} // 保存电子面单方法

export const saveorUpdatelectronicInfoNew = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addOrUpdateElectronic`, { data: params }, '1')
} // 电子面单查网点

export const queryElectronicSiteInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryElectronicSite`, { data: params }, '1')
} // 删除电子面单

export const deleteElectronicInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/deleteElectronicInfo`, { data: params })
} // 删除电子面单

export const deleteElectronicInfoNew = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/delElectronic`, { data: params }, '1')
}
// 删除电子面单
export const unbindElectronicAccount = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/unbindElectronicAccount`, { data: params }, '1')
}
// 运单跟踪接口

export const orderBillCodeTrack = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/orderBillCodeTrack`, { data: params }, '3')
} // 保存用户打印机信息

export const saveUserLastPrinter = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/saveUserLastPrinter`, { data: params })
} // 查询用户最后一次连接配置

export const queryUserLastPrinter = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryUserLastPrinter`, { data: params })
}
// 云打印接口
export const doPrint = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/doPrint`, { data: params }, params.version)
} // 删除用户最后一次连接设备

export const deleteUserLastDevice = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/deleteUserLastDevice`, { data: params })
} // 重新打印

export const reprintOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/reprintOrder`, { data: params })
} // 查询我收的订单列表

export const selectSendToMe = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/selectSendToMe`, { data: params })
} // ------------------------------------------------用户相关 begin---------------------------------------------------------------
// 发短信

export const sendvericode = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/userSendvericode`, { data: params }, '3')
}
// 获取面单模板列表
export const queryMiniTemplates = params => {
  return invokeAsync(`${ENV_CONFIG.baseUrl}/queryMiniTemplates`, { data: params })
} // 获取图形验证图片

export const generateGraphicVerificationCode = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/generateGraphicVerificationCode`, { data: params })
} // 保存用户信息

export const saveUserMiniApp = params => {
  return invokePermit(`${ENV_CONFIG.baseUrl}/userSaveUserMiniApp`, { data: params }, '2')
} // 根据openid获取微信用户信息

export const getOpenIdTokenInfo = params => {
  return invokePermit(`${ENV_CONFIG.baseUrl}/userGetOpenIdTokenInfo`, { data: params }, '2')
} // 待确认订单列表查询

export const searchOrders = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/searchOrders`, { data: params })
} // 取消、确认订单

export const bbk_updateOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/bbk_updateOrder`, { data: params })
} // 我买的商品

export const myGoods = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/myBuyList`, { data: params })
} // 我的商品-(条件)查询

export const bbkQueryProductList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/bbkQueryProductList`, { data: params })
} // 我的商品-新增/编辑

export const bbkAddOrUpdateProduct = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/bbkAddOrUpdateProduct`, { data: params })
} // 我的商品-逻辑删除

export const bbkDeleteProduct = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/bbkDeleteProduct`, { data: params })
}
// 生成分享编号接口
export const generateShevlesNo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/generateShevlesNo`, { data: params })
} // 用户创建分享记录接口

export const addShevles = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addShevles`, { data: params })
} // 分享页信息查询接口
export const searchShevlesNew = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/searchShevlesNew`, { data: params }, '1')
}

export const searchShevles = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/searchShevles`, { data: params })
} // 经纬度获取省市区信息

export const getGPSAddress = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/userGetGPSAddress`, { data: params })
} // 用户在分享页新增订单接口

export const bbk_addOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/bbk_addOrder`, { data: params })
} // 退出帐号

export const cancelUserBind = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/cancelUserBind`, { data: params })
} // 批量下单到中通

export const batchOrderToZto = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/batchOrderToZto`, { data: params })
} // 已取消

export const batchCancelOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/batchCancelOrder`, { data: params })
} // 扫码绑定快递员

export const addOrUpdateSalesMan = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addOrUpdateSalesMan`, { data: params })
} // 获取绑定快递员

export const getSalesMan = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSalesMan`, { data: params })
} // 设备配置的保存更新方法

export const cloudPrintScan = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/saveAndUpdateDeviceDeploy`, { data: params })
} // 查询用户对应的设备信息

export const queryDeviceDeploy = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryDeviceDeploy`, { data: params })
} // 对接实名认证接口

export const userRealName = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/userRealName`, { data: params })
} // 实名认证

export const personalRealName = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/personalRealName`, { data: params })
} // 授权绑定用户接口

export const wechatAuthBind = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/wechatAuthBind`, { data: params })
} // 查询用户偏好设置

export const getUserHobby = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getCustomerPreference`, { data: params || {} }, '3')
} // 设置用户偏好设置

export const setUserHobby = params => {
  const mode = JSON.parse(params.request).mode
  let version = '3'

  if (mode === '0') {
    version = '4'
    params = { preferenceValue: JSON.parse(params.request).preferenceValue }
  }

  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/setCustomerPreference`, { data: params }, version)
} // ------------------------------------------------用户相关 end---------------------------------------------------------------
// ---------------------------------------------------- 新建订单模块 start -----------------------------------------------------
// 获取物品信息列表

export const getFavoriteGood = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getFavoriteGood`, { data: params }, '1')
}
// 保存新增订单
export const addOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addOrder`, { data: params })
} // 智能解析

// export const parseAddress = params => {
//   params.order = 2
//   return invokeAuthenticate(`${baseUrl}/batchAnalysisAddressEnhanced`, { data: params })
// }
// 获取寄件人地址簿

export const getSenderAddess = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSenderAddess`, { data: params })
} // 新增或更新寄件人地址

export const addOrUpdateSenderAddess = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addOrUpdateSenderAddess`, { data: params })
} // 获取收件人地址簿

export const getReceiverAddess = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getReceiverAddess`, { data: params })
} // 新增或更新收件人地址

export const addOrUpdateReceiverAddess = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addOrUpdateReceiverAddess`, { data: params })
} // 删除收件人

export const deleteReceiverAddess = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/deleteReceiverAddess`, { data: params })
} // 获取默认寄件人

export const getDefaultSendAddress = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getDefaultSerderAddress`, { data: params })
} // 寄件模块获取用户的配置信息

export const getEorderSetting = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getEorderSetting`, { data: params }, '1')
} // 获取 C 端验证码

export const sendLoginOrRegisterSmsVerifyCode = (mobile, captchaCodeId, captchaCode) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${ENV_CONFIG.userCenterUrl}/auth_account_sendLoginOrRegisterSmsVerifyCode`,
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
      url: `${ENV_CONFIG.userCenterCaptchaImageUrl}/captcha/image`,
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
      url: `${ENV_CONFIG.userCenterUrl}/auth_account_loginOrRegisterBySmsVerifyCode`,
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
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/syncWeChatAddress`, { data: params })
} // 编辑订单

export const editOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/editOrder`, { data: params })
} // 图片智能解析

export const parseAddressByImage = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/parseAddressByImage`, { data: params })
}
// 图片智能解析new
export const parseAddressByImageNew = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/parseAddressByImageNew`, { data: params }, '1')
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
 * @param {Object} params {code: ''}
 * @param {Promise} req 请求方法, 不传时请求后台接口获取用户信息
 */

export const miniappLogin = (params, req = undefined) => {
  return new Promise((resolve, reject) => {
    if (!req) req = invokePermitNoOpenid(`${ENV_CONFIG.baseUrl}/miniappLogin`, { data: params }, '', '3')
    req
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
            getApp().globalData.store.dispatch('initDiscountBillActivityInfo')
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
    invokePermitNoOpenid(`${ENV_CONFIG.baseUrl}/getTokenInfoByAuthCode`, { data: params }, '', '1')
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
}
// ---------------------------------------------------- 登录模块 end -----------------------------------------------------------
// 绑定的电子面单和协议快递员列表查询接口

export const getProtocolSatffElectronicInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getProtocolSatffElectronicInfo`, { data: params })
} // 绑定的电子面单和协议快递员列表查询接口

export const getProtocolSatffElectronicInfoNew = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryElectronic`, { data: params }, '1')
}
// 统计共享电子面单使用次数
export const queryShareSheetNum = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryShareSheetNum`, { data: params })
}
// 统计共享电子面单使用次数-new
export const queryMiniShareSheetNumApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryMiniShareSheetNum`, { data: params }, '1')
}
// 移除共享账号

export const deleteShareAccount = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/deleteShareAccount`, { data: params })
}
/**
 * 修改面单共享状态
 * @param params
 */
export const changeShareStatusApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/changeShareStatus`, { data: params }, '1')
}
// 修改分享人的备注

export const updateShareUseUserRemark = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/updateShareUseUserRemark`, { data: params })
}
// 修改分享人的备注-new
export const modifyShareRelationApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/modifyShareRelation`, { data: params }, 1)
}
// 查询共享面单使用记录

export const queryShareSheetRecord = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryShareSheetRecord`, { data: params })
}
// 查询共享面单使用记录-new
export const pageMiniShareSheetRecordApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/pageMiniShareSheetRecord`, { data: params }, 1)
}
// 根据分享人id或者使用人id查询共享账号

export const queryShareAccount = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryShareAccount`, { data: params })
}
//根据分享人id查询共享账号-new
export const queryShareAccountListApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryShareAccountList`, { data: params }, '1')
}
// 生成分享面单小程序码

export const generateSheetshareCode = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/generateSheetshareCode`, { data: params }, '1')
}
// 绑定分享面单的关系 addShareAccount
export const addShareAccount = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addShareAccount`, { data: params })
}
// 根据二维码id获取小程序码具体内容
export const getSheetShareInfoApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSheetShareInfo`, { data: params }, '1')
}
// 分享面单关系
export const shareElectronicAccountApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/miniShareElectronicAccount`, { data: params }, '1')
}
// 根据用户ID查询对应的协议详细信息

export const GetProtocolDetailsByUser = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/GetProtocolDetailsByUser`, { data: params })
} // 获取掌中通运单号

export const ZZTOrderNumber = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/ZZTOrderNumber`, { data: params })
} // 获取掌中通运单号

export const zztOrderNumberBat = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/zztOrderNumberBat`, { data: params }, params.version)
} // 拉取运单号

export const getMailNo = params => {
  // let request = JSON.parse(params.request);
  // console.log(request);
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getMailNo`, { data: params }, params.version)
} // 打印记录新增接口

export const AddOrderPrintRecord = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/AddOrderPrintRecord`, { data: params })
} // ------------------------打印机管理 start ---------------------------
// 更新设备名称

export const updateDeviceLabel = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/updateDeviceLabel`, { data: params })
} // 删除设备

export const deleteDeviceDeploy = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/deleteDeviceDeploy`, { data: params })
} // 打印机配置信息

export const getPrinterConfig = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getPrinterConfig`, { data: params })
} // 查询支持的打印机

export const getByBrand = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getByBrand`, { data: params }, '1')
} // 获取支持打印机的品牌

export const getAllBrands = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getAllBrands`, { data: params }, '1')
} // -------------------------打印机 end --------------------------------
// ------------------------------------------------- 协议客户 start -----------------------------------------------------------
// 申请协议

export const applyProtocol = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/applyProtocol`, { data: params })
} // 申请协议关系实名认证 /miniRealName

export const miniRealName = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/miniRealName`, { data: params }, '1')
} // 根据用户 Id 和业务员 Code 查询对应的协议详细信息

export const queryProtocolInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/GetProtocolDetailsByUserAndStaff`, { data: params })
} // 根据用户 Id 和业务员 Code 查询对应的协议详细信息

export const queryProtocolInfoList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/GetProtocolDetailsByUser`, { data: params })
} // 根据业务员 Id 查询业务员信息

export const getStaffInfoByCode = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSalesManBasicInfo`, { data: params })
} // 提醒快递员审核

export const approveRemind = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/approveRemind`, { data: params })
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
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/checkBillCode`, { data: realParam }, '1')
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
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addInterceptors`, { data: realParam }, '1')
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
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/cancelInterceptors`, { data: realParam }, '1')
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
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryInterceptors`, { data: realParam }, '1')
} // ------------------------------------------------- 一键退回 end  -----------------------------------------------------------
// ------------------------------------------------- 绑定店铺 start -----------------------------------------------------------
// 提交卷皮店铺的key

export const setJuanPiKey = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/juanPiAuthorization`, { data: params })
} // ------------------------------------------------- 绑定店铺 end -----------------------------------------------------------
// 获取订单详情

export const selectOrderInfos = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/selectOrderInfos`, { data: params })
}
// ------------------------------------------------- 数据埋点 end -----------------------------------------------------------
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
 * 获取公告信息
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const queryNotice = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryNoticeWithoutRead`, { data: params }, '1')
}
/**
 * 关闭公告（把公告标记已读）
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const recordNotice = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/recordNotice`, { data: params }, '1')
}
/**
 * 用户身份信息保存
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const saveUserTags = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/saveUserTags`, { data: params }, '1')
}
/**
 * 根据用户信息获取寄件码
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const getSendingCodeByUser = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSendingCodeByUser`, { data: params }, '1')
}
/**
 * 如果没有寄件信息，需要调用该方法生成一个
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const generateSendingCode = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/generateSendingCode`, { data: params }, '1')
}
/**
 * 根据寄件码id查询寄件详细寄件信息
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const getSendingCodeForSet = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSendingCodeForSet`, { data: params }, '1')
}
/**
 * 根据寄件码id查询寄件详细寄件信息
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

export const getSendingCodeInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSendingCodeInfo`, { data: params }, '2')
}
/**
 * 寄件码寄件下单
 * @param params
 */

export const addSendingCodeOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/sendCodeOrderAdd`, { data: params }, '1')
}
/**
 * 寄件码寄件下单-开启/关闭
 * @param params
 */

export const sendCodeStatus = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/sendCodeStatus`, { data: params }, '1')
}
/**
 * 订单详情-邀请码订单
 * @param params
 */

export const bbkOrderDetail = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/bbkOrderDetail`, { data: params }, '1')
}

/**
 * 订单详情-邀请下单、寄件码 订单详情,脱敏和解脱敏
 * @param params
 */

export const phoneDesensitization = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/phoneDesensitization`, { data: params }, '1')
}

/**
 * 订单详情-寄件码订单
 * @param params
 */

export const sendCodeOrderDetail = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/sendCodeOrderDetail`, { data: params }, '1')
}

/**
 * 被邀请人-下单
 * @param params
 */
export const bbkAddOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/bbkAddOrder`, { data: params }, '4')
}

/**
 * 从被邀请页-我的订单列表
 * @param params
 */
export const bbkOrderList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/bbkOrderList`, { data: params }, '1')
}

/**
 * 从寄件码-我的订单列表
 * @param params
 */
export const sendCodeOrderList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/sendCodeOrderList`, { data: params }, '1')
}

export const queryBanners = params => {
  return invokeNoAuth(`${ENV_CONFIG.baseUrl}/queryBanners`, { data: params }, '2')
} // 查收寄模块 订单查询

export const pageOrdersWithMobile = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/pageOrdersWithMobile`, { data: params }, '1')
} // ------------------------------------------------- 代理管理 start -----------------------------------------------------------
// 查询我的代理列表

export const getMyAgentList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/miniQueryAgentInfo`, { data: params }, '1')
} // 查询供货商列表

export const querySupplierInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/miniQuerySupplierInfo`, { data: params }, '1')
} // 终止合作  供货商id不传

export const updateSupplierAgentRelationship = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/miniUpdateSupplierAgentRelationship`, { data: params }, '1')
} // 新增代理关系接口

export const addSupplierAgentRelationship = params => {
  return invokeAuthenticate(
    `${ENV_CONFIG.baseUrl}/supplierAgentRelationship/addSupplierAgentRelationship`,
    { data: params },
    '1'
  )
} // 提交代理订单

export const sumbitProxyOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/submitOrder`, { data: params }, '1')
} // 撤回代理订单

export const cancelProxyOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/cancelOrder`, { data: params }, '1')
} // 小程序扫码查询是否已存在代理关系

export const miniVerifyAgentIsExist = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/miniVerifyAgentIsExist`, { data: params }, '1')
} // 修改代理申请信息

export const miniUpdateAgentInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/miniUpdateAgentInfo`, { data: params }, '1')
} // ------------------------------------------------- 代理管理 end-----------------------------------------------------------
// --------------------------------------------------- 拦截件模块 start ---------------------------------------------------
// 查询修改收件人信息的记录列表

export const queryUpdateAddressRecord = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryUpdateAddressRecord`, { data: params }, '1')
} // --------------------------------------------------- 拦截件模块 end ---------------------------------------------------
// ------------------------------------------------- 对账单 start -----------------------------------------------------------
// 查询协议账单

export const pageProtocolStatment = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/pageProtocolStatment`, { data: params }, '1')
} // 协议账单导出

export const exportStatment = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/exportStatment`, { data: params }, '1')
} // 协议账单导出前端轮询接口

export const pollingExportStatus = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/pollingExportStatus`, { data: params }, '1')
} // 查询业务员报价信息接口

export const getPriceSetting = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getPriceSetting`, { data: params }, '1')
} // 提醒业务员设置报价接口

// 优惠寄预估运费
export const getPriceApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/headquartersDiscountOrder/getPrice`, { data: params }, '1')
}

export const setPriceRemind = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/setPriceRemind`, { data: params }, '1')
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
  return invokeAsync(`${ENV_CONFIG.adBaseUrl}/listAdInfo`, pargams)
} // 行为事件上报接口

export const reportAdEvent = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.header = {
    'content-type': 'application/json',
    'x-zop-ns': 'ad-putting'
  }
  pargams.data = param
  return invokeAsync(`${ENV_CONFIG.adBaseUrl}/reportEvent`, pargams)
} // 灰度接口

export const grayApi = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.header = { 'x-zop-ns': 'ad-putting' }
  pargams.data = param
  return invokeAsync(`${ENV_CONFIG.baseUrl}/kdgjxcx/decision`, pargams)
}

// 小程序端：拼多多平台订单收件人姓名解密
export const pddReceiverName = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.data = param
  return invokeAsync(`${ENV_CONFIG.pddUrlDecrypt}/pdd/control/decrypt/v1/receiverName`, pargams)
}
// 小程序端：拼多多平台订单收件人手机号解密
export const pddReceiverPhone = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.data = param
  return invokeAsync(`${ENV_CONFIG.pddUrlDecrypt}/pdd/control/decrypt/v1/receiverPhone`, pargams)
}
// 小程序端：拼多多平台订单收件人地址解密
export const pddReceiverAddress = param => {
  const pargams = {}
  pargams.method = 'POST'
  pargams.data = param
  return invokeAsync(`${ENV_CONFIG.pddUrlDecrypt}/pdd/control/decrypt/v1/address`, pargams)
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
