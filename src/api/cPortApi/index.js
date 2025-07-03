/**
 * @Description: c端交互接口
 * @Author wangtianyun666
 * Created on 2025/6/23 09: 49
 */

import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 根据模板生成寄件码-C端
 * @returns {Promise<unknown>}
 *
 */
export const shippingCodeCreateOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/cTerminal/shippingCodeCreateOrder`, { data: params }, '1')
}

/**
 * 分页查询C端地址簿-C端
 * @returns {Promise<unknown>}
 *
 */
export const pageTocAddressApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/pageTocAddress`, { data: params }, '1')
}
