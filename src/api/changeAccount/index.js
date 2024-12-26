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
export const mobileTerminalUpdatePhonegApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/mobileTerminalUpdatePhone`, { data: params }, '1')
}
export const loginUserSendVeriCodeMsgApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/loginUserSendVeriCodeMsg`, { data: params }, '1')
}
export const generateGraphicVerificationCodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/generateGraphicVerificationCode`, { data: params }, '2')
}
export const getGraphicVerificationCodeCommonApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getGraphicVerificationCodeCommon`, { data: params }, '1')
}
