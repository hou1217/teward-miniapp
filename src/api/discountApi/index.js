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
