import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore, invokeAuthenticate, invokeAsync } from '@/utils/service'

/**
 * 根据运单号获取运单节点信息
 * @returns {Promise<unknown>}
 */
export const getTrackNodeByBillCodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getTrackNodeByBillCode`, { data: params }, '1')
}
/**
 * 根据详细地址获取经纬度
 * @returns {Promise<unknown>}
 */
export const getCoordinateByAddressApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getCoordinateByAddress`, { data: params }, '1')
}
/**
 * 百度路线规划
 * @returns {Promise<unknown>}
 */
export const baiDuDirectionApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/baiDuDirection`, { data: params }, '1')
}

// 退货扫描 rs/saveOrder

// 保存退货扫描订单接口
export const saveOrderApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/rs/saveOrder`, { data: params }, '1')
}

// 绑定扫描二维码接口
export const bindQrApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/rs/bindQr`, { data: params }, '1')
}

// 获取绑定扫描二维码接口
export const getBindQrApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/rs/getBindQr`, { data: params }, '1')
}

// 同意退款
export const approveRefundApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/rs/approveRefund`, { data: params }, '1')
}

// 拒绝退款
export const rejectRefundApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/rs/rejectRefund`, { data: params }, '1')
}
// 获取运单规则接口
export const getBillRuleApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getBillRuleConfig`, { data: params }, '1')
}

// 完成验货
export const completeVerifyGoodsApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/rs/completeVerifyGoods`, { data: params }, '1')
}
