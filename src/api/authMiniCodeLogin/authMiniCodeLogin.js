import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 扫码猴拳登录
 * @returns {Promise<unknown>}
 *
 */
export const loginApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/login`, { data: params }, '1')
}
