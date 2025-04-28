import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 根据用户查询优惠寄活动报名信息
 * @param params
 */
export const getDiscountBillActivityApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/activity/getDiscountBillActivity`, { data: params }, '1')
}
/**
 * @description: 获取取件时间区间
 * @param {*} params
 * @return {*}
 */
export const canSupportTwoHourOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeShopOrder/canSupportTwoHourOrder`, { data: params }, '1')
}
/**
 * @description: 提前取号批量接口
 * @param {*} params
 * @return {*}
 */
export const batchPreTakeBillApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/batchPreTakeBill`, { data: params }, '1')
}
/**
 * @description: 提前批量状态查询接口
 * @param {*} params
 * @return {*}
 */
export const batchPreTakeBillResultApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/batchPreTakeBillResult`, { data: params }, '1')
}
/**
 * @description: 分页获取中通优惠寄账单列表
 * @param {*} params
 * @return {*}
 */
export const pageQueryStraightChainReconciliationApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/pageQueryStraightChainReconciliation`, { data: params }, '1')
}
