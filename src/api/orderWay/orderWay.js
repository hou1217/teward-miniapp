import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 根据运单号获取运单节点信息
 * @returns {Promise<unknown>}
 */
export const getTrackNodeByBillCodeList = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getTrackNodeByBillCode`, { data: params }, '1')
}
/**
 * 根据详细地址获取经纬度
 * @returns {Promise<unknown>}
 */
export const getCoordinateByAddressList = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getCoordinateByAddress`, { data: params }, '1')
}
