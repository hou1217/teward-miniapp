/**
 * @Description: 申请面单功能相关接口
 * @Author wangtianyun666
 * Created on 2024/3/14 09: 15
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 到店寄-寄件码核销
 * @param params
 */
export const confirmSendCodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeShopOrder/confirmSendCode`, { data: params }, '1')
}
/**
 * 到店寄-称重/举证上传
 * @param params
 */
export const weightOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeShopOrder/weightOrder`, { data: params }, '1')
}
/**
 * 到店寄-取消订单
 * @param params
 */
export const cancelOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeShopOrder/cancelOrder`, { data: params }, '1')
}
/**
 * 到店寄-订单列表查询
 * @param params
 */
export const queryListApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeShopOrder/queryList`, { data: params }, '1')
}
/**
 * 到店寄-订单详情
 * @param params
 */
export const queryOrderDetailApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeShopOrder/queryOrderDetail`, { data: params }, '1')
}
/**
 * 到店寄-订单实名制
 * @param params
 */
export const registerRealNameApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeShopOrder/registerRealName`, { data: params }, '1')
}
/**
 * 图形验证码通用（带渠道）
 * @param params
 */
export const getGraphicVerificationCodeCommonApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getGraphicVerificationCodeCommon`, { data: params }, '1')
}
/**
 * 绑定交件网点
 * @param params
 */
export const bindDeliverSiteApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeBinding/bindDeliverSite`, { data: params }, '1')
}
/**
 * 绑定交件网点发送短信
 * @param params
 */
export const sendBindDeliverSiteSmsApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeBinding/sendBindDeliverSiteSms`, { data: params }, '1')
}
/**
 * 获取已绑定交件网点
 * @param params
 */
export const listDeliverSiteApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeBinding/listDeliverSite`, { data: params }, '1')
}
/**
 * querySitesByFullName
 * @param params
 */
export const querySitesByFullNameApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/querySitesByFullName`, { data: params }, '1')
}
/**
 * 解绑交件网点
 * @param params
 */
export const unbindDeliverSiteApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeBinding/unbindDeliverSite`, { data: params }, '1')
}
