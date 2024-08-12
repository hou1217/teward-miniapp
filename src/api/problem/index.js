import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 查询问题详情
 * @returns {Promise<unknown>}
 */
export const problemExpressDetailApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/problemExpress/problemExpressDetail`, { data: params }, '1')
}
/**
 * 获取问题件动态话术
 * @returns {Promise<unknown>}
 */
export const getProblemReplyConfigApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getProblemReplyConfig`, { data: params }, '1')
}
/**
 * 批量解析 - 增强版文本解析为地址信息
 * @returns {Promise<unknown>}
 */
export const batchAnalysisAddressEnhancedApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/batchAnalysisAddressEnhanced`, { data: params }, '1')
}
/**
 * 获取阿波罗配置
 * @returns {Promise<unknown>}
 */
export const queryFrontConfigApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryFrontConfig`, { data: params }, '1')
}
/**
 * 解密
 * @returns {Promise<unknown>}
 */
export const orderDecryptApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/orderDecrypt`, { data: params }, '1')
}
/**
 * 售后工作台问题件回复
 * @returns {Promise<unknown>}
 */
export const replyProblemByWorkBenchApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/replyProblemByWorkBench`, { data: params }, '1')
}
