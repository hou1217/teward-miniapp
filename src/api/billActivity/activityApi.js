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
/**
 * @description: 代客下单-获取订单是否超时
 * @param {*} params
 * @return {*}
 */
export const getOrderOutPickUpStatusApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getOrderOutPickUpStatus`, { data: params }, '1')
}
/**
 * @description: C端来源下单订单-商家确认订单
 * @param {*} params
 * @return {*}
 */
export const orderConfirmApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/orderConfirm`, { data: params }, '1')
}
/**
 * @description: 更新门店定时取订单，取件时间
 * @param {*} params
 * @return {*}
 */
export const updateStoreOrderPreTimeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeOrder/updateStoreOrderPreTime`, { data: params }, '1')
}
/**
 * @description: 代客下单-获取订单是否超时
 * @param {*} params
 * @return {*}
 */
export const getAppointOrderOutPickUpStatusApi = params => {
  return invokeAuthenticateMore(
    `${ENV_CONFIG.baseUrl}/storeOrder/getAppointOrderOutPickUpStatus`,
    { data: params },
    '1'
  )
}
