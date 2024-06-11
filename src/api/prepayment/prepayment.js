/**
 * @Description: 极速理赔相关接口
 * @Author wangtianyun666
 * Created on 2024/4/17 15: 15
 */

import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 极速理赔创建工单
 * @returns {Promise<unknown>}
 */
export const prePayWalletQueryList = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/prePayWallet/queryList`, { data: params }, '1')
}
// 发送绑定短信验证码
export const sendBindingSmsCodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/prePayWallet/sendBindingSms`, { data: params }, '1')
}
// 手机绑单图片验证码
export const getGraphicVerificationCodeCommonApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getGraphicVerificationCodeCommon`, { data: params }, '1')
}

// 预付款钱包流水分页查询
export const pageQueryTransactionFlowApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/prePayWallet/pageQueryTransactionFlow`, { data: params }, '1')
}
// 预付款钱包绑定客户码
export const prePayWalletBindApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/prePayWallet/bind`, { data: params }, '1')
}
// 查询客户码手机号
export const prePayWalletQueryMobileApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/prePayWallet/checkBindingWithMobile`, { data: params }, '1')
}
// 根据客户编码查询面单
export const querySheetByCustomerCodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/querySheetByCustomerCode`, { data: params }, '1')
}

// 根据客户编码查询客户的预付款钱包
export const findPrePayWalletApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/prePayWallet/findPrePayWallet`, { data: params }, '1')
}
// 校验短信验证码
export const checkSmsApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/prePayWallet/checkSms`, { data: params }, '1')
}
