/*
 * @Descripttion:
 * @Author: wangtianyun
 * @Date: 2025-08-05 09:36:28
 */

import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

// 分页获取小微商家订单
export const pageSmbOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/scalper/pageSmbOrder`, { data: params }, '1')
}

// 获取小微商家订单统计
export const getSmbOrderStatApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/scalper/getSmbOrderStat`, { data: params }, '1')
}
