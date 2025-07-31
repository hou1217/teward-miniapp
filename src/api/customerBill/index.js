/*
 * @Descripttion: 中通优惠寄
 * @Author: wangtianyun
 * @Date: 2025-04-23 18:36:21
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

// 优惠寄账单查询
export const pageScalperCustomerApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/scalper/pageScalperCustomer`, { data: params }, '1')
}
