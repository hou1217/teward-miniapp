/**
 * @Description: 小微优化版本
 * @Author wangtianyun666
 * Created on 2024/7/10 09: 49
 */

import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 绑单引导
 * @returns {Promise<unknown>}
 * loginGuideFlag true，首页，false,其它
 */
export const eaccountBindGuideApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/eaccountBindGuide`, { data: params }, '1')
}

/**
 * 创建寄件码模板
 * @returns {Promise<unknown>}
 *
 */
export const createSendingCodeTemplateApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/createSendingCodeTemplate`, { data: params }, '1')
}

/**
 * 查询寄件码模版列表
 * @returns {Promise<unknown>}
 *
 */
export const querySendCodeListApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/querySendCodeList`, { data: params }, '1')
}
/**
 * 修改模版
 * @returns {Promise<unknown>}
 *
 */
export const updateSendingCodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/updateSendingCode`, { data: params }, '1')
}

/**
 * 模版详情
 * @returns {Promise<unknown>}
 *
 */
export const getSendingCodeInfoApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getSendingCodeInfo`, { data: params }, '2')
}

/**
 * 保存打印设置
 * @returns {Promise<unknown>}
 *
 */
export const changeSendingCodePrintStatusApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/changeSendingCodePrintStatus`, { data: params }, '1')
}

/**
 * 根据模板生成寄件码-C端
 * @returns {Promise<unknown>}
 *
 */
export const generateSendingCodeByTemplateApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/generateSendingCodeByTemplate`, { data: params }, '1')
}

/**
 * 根据模板生成寄件码-C端
 * @returns {Promise<unknown>}
 *
 */
export const shippingCodeCreateOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/shippingCodeCreateOrder`, { data: params }, '1')
}
