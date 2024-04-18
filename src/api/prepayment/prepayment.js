/**
 * @Description: 极速理赔相关接口
 * @Author wangtianyun666
 * Created on 2024/4/17 15: 15
 */

import { baseUrl, invokeAuthenticateMore } from '@/utils/service'

/**
 * 极速理赔创建工单
 * @returns {Promise<unknown>}
 */
export const prePayWalletQueryList = params => {
  return invokeAuthenticateMore(`${baseUrl}/prePayWallet/queryList`, { data: params }, '1')
}
// 发送绑定短信验证码
export const sendBindingSmsCodeApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/prePayWallet/checkSms`, { data: params }, '1')
}
