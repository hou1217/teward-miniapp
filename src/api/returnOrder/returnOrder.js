import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 获取用户代客下单二维码信息
 * @returns {Promise<unknown>}
 */
export const getProxyCustomerOrderQRCodeInfoApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getProxyCustomerOrderQRCodeInfo`, { data: params }, '1')
}

/**
 * 查询退货订单信息
 * @returns {Promise<unknown>}
 */
export const queryRecInfoByBillCodeOrOrderIdApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryRecInfoByBillCodeOrOrderId`, { data: params }, '1')
}
/**
 * 代客下单-下单并取号接口
 * @returns {Promise<unknown>}
 */
export const proxyCustomerCreateOrderAndTakeBillApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/proxyCustomerCreateOrderAndTakeBill`, { data: params }, '1')
}
/**
 * 寄件退回
 * @returns {Promise<unknown>}
 */
export const returnShipmentCreateOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/cTerminal/returnShipmentCreateOrder`, { data: params }, '1')
}
/**
 * 获取收/寄件人地址详情
 * @returns {Promise<unknown>}
 */
export const getAddressDetailApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeAddress/getAddressDetail`, { data: params }, '1')
}
