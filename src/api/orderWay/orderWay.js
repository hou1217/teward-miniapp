import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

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
