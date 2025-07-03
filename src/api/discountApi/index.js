/*
 * @Descripttion: 中通优惠寄
 * @Author: wangtianyun
 * @Date: 2025-04-23 18:36:21
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

// 优惠寄账单查询
export const pageQueryStraightChainReconciliationApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/pageQueryStraightChainReconciliation`, { data: params }, '1')
}

/**
 * 运费钱包充值
 * @param params
 */
export const rechargeBillWalletBalanceApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/wallet/rechargeBillWalletBalance`, { data: params }, '1')
}

/**
 * 根据用户查询优惠寄活动报名信息
 * @param params
 */
export const getDiscountBillActivityApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/activity/getDiscountBillActivity`, { data: params }, '1')
}

export const applyDiscountBillActivityApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/activity/applyDiscountBillActivity`, { data: params }, '1')
}

// 小微商家优惠寄取消活动报名
export const cancelDiscountBillActivityApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/activity/cancelDiscountBillActivity`, { data: params }, '1')
}

// 报价查看权限
export const getHeadquarterPermissionApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/activity/getHeadquarterPermission`, { data: params }, '1')
}

// 导出报价
export const exportDiscountBillPriceApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/activity/exportDiscountBillPrice`, { data: params }, '1')
}