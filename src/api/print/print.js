/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2024-05-20 09:14:20
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticate, invokeAuthenticateMore } from '@/utils/service'
import verify from '@/utils/verify'

// 获取线上面单地址
export const queryShopElectronicAccountSendAddressApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryShopElectronicAccountSendAddress`, { data: params }, '1')
}
// 获取线上面单地址
export const getSenderAddressApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/sgAddress/getSenderAddress`, { data: params }, '1')
}
// 保存打印偏好
export const queryUserPrintPreferenceApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryUserPrintPreference`, { data: params }, '1')
}
// 打印菜单下--电子面单查询
export const queryEleNoForPrintApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryEleNoForPrint`, { data: params }, '1')
}
// 平台订单打印-面单增值查询
export const queryServiceForPrintApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryServiceForPrint`, { data: params }, '1')
}
// 获取运单号
export const getBillCodeAheadApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getBillCodeAhead`, { data: params }, '5')
}
// 小程序蓝牙选择打印
export const bluetoothPrintApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/bluetoothPrint`, { data: params }, '1')
}
// 小程序蓝牙原单重打打印
export const bluetoothRePrintApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/bluetoothRePrint`, { data: params }, '1')
}
// 小程序云打印选择打印
export const cloudPrintApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/cloudPrint`, { data: params }, '1')
}
// 小程序云打印原单重打
export const cloudPrintRePrintApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/cloudPrintRePrint`, { data: params }, '1')
}
// 小程序打印寄件码
export const sendingCodePrintApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/sendingCodePrint`, { data: params }, '1')
}
// 门店版订单打印-查询最近使用的面单
export const queryLatestEleNoForPrintApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryLatestEleNoForPrint`, { data: params }, '1')
}

// 查询店铺授权信息
export const getShopsBaseInfoApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getShopsBaseInfo`, { data: params }, '1')
}
// 查收寄模块 订单查询
export const getBills = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getBills`, { data: params }, '1')
}

// 小程序运单轨迹查询

export const getTraceInfo = params => {
  // return invokeAuthenticate(`https://zsmp.dev.ztosys.com/fat/mock/kdgjxcx/getTraceInfo`,
  return verify.requestWithRiskControl(invokeAuthenticate)(`${ENV_CONFIG.baseUrl}/getTraceInfo`, { data: params }, '1')
}

// 小程序打印时电子面单查询
export const getUserElectrialInfoMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getUserElectrialInfoMini`, { data: params }, '1')
}

// 小程序新增订单接口
export const addOrderMiniNew = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addOrderMiniNew`, { data: params }, '1')
}
// 获取小程序打印模板自定义配置
export const getMiniTemplateFields = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getMiniTemplateFields`, { data: params }, '1')
}
// 小程序获取模板列表
export const queryMiniTemplatesNew = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryMiniTemplatesNew`, { data: params }, '1')
}
// 保存模板
export const savaOrUpdateMiniTemplateFields = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/savaOrUpdateMiniTemplateFields`, { data: params }, '1')
}
// 小程序取号接口
export const getBillCodeAhead = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getBillCodeAhead`, { data: params }, '5')
}
// 小程序原单重打接口
export const rePrintMiniAppOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/rePrintMiniAppOrder`, { data: params }, '1')
}

// 订单详情V2
export const selectOrderInfoV2 = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/selectOrderInfoV2`, { data: params }, '1')
}

// 小程序打印效验
export const checkPrintOrderMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/checkPrintOrderMini`, { data: params }, '2')
}

// 小程序订单列表
export const selectOrderList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/selectOrderList`, { data: params }, '1')
}

// 小程序端异常配置查询
export const getAbnormalDeploysMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getAbnormalDeploysMini`, { data: params }, '1')
}

// 小程序端异常配置
export const addOrUpdateAbnormalDeployMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addOrUpdateAbnormalDeployMini`, { data: params }, '1')
}

// 查询异常统计：未揽收、未签收数量
export const findWithCountParamsMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/findWithCountParamsMini`, { data: params }, '1')
}
// 小程序运单跟踪获取：未揽收、运输中、已签收、退件数量
export const queryWayBillCountMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryWayBillCountMini`, { data: params }, '1')
}
// 小程序异常报表查询
export const findWithParamsMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/findWithParamsMini`, { data: params }, '1')
}

// 小程序快件跟踪-我的快递-待揽收、运输中、已签收运单列表查询
export const searchMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/searchMini`, { data: params }, '1')
}

// 小程序端：地址可达性查询
export const canArriveMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/canArriveMini`, { data: params }, '1')
}
// 小程序端：中通停发地址列表查询
export const cannotArriveListMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/cannotArriveListMini`, { data: params }, '1')
}
// 小程序端：中通新增停发地址列表查询
export const queryTodayAddOrRelieveServiceMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryTodayAddOrRelieveService`, { data: params }, '1')
}

// 小程序端：平台订单解密
export const decryptByOldIdMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/decryptByOldIdMini`, { data: params }, '1')
}
// 小程序端：拼多多平台订单解密签名
export const signPddMethodMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/signPddMethodMini`, { data: params }, '1')
}

// 小程序端：京东平台订单解密查找子订单
export const selectOrderByMasterIdForMiniApp = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/selectOrderByMasterIdForMiniApp`, { data: params }, '1')
}
// 取消并回收
export const deleteOrderAndRecycleBillCodeApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/storeOrder/deleteOrderAndRecycleBillCode`, { data: params }, '1')
}
// 小程序端：京东平台订单解密签名
export const getJdSignForMiniApp = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getJdSignForMiniApp`, { data: params }, '1')
}
// 寄件码订单，批量打印
export const printSendCodeOrdersApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/printSendCodeOrders`, { data: params }, '1')
}
// 获取推荐寄件地址
export const senderAddressMatchApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeAddress/senderAddressMatch`, { data: params }, '1')
}
// 取消代理订单
export const cancelProxyOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/order/cancelProxyOrder`, { data: params }, '1')
}
// 提交代理订单
export const submitProxyOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/order/submitProxyOrder`, { data: params }, '1')
}
