/*
 * @Descripttion: 面单充值
 * @Author: huahongbo
 * @Date: 2023-09-26 18:36:21
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

// 地址解析
export const userSendvericodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/userSendvericode`, { data: params }, '3')
}
// 地址解析
export const loginUserSendVeriCodeMsgApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/loginUserSendVeriCodeMsg`, { data: params }, '1')
}
