/**
 * @Description: 极速理赔相关接口
 * @Author wangtianyun666
 * Created on 2024/3/31 15: 15
 */

import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 极速理赔创建工单
 * @returns {Promise<unknown>}
 */
export const createOnlineClaimsApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/createOnlineClaims`, { data: params }, '1')
}
/**
 * 极速理赔创建工单
 * @returns {Promise<unknown>}
 */
export const createWorkOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/createWorkOrder`, { data: params }, '1')
}

// 查询订单物品信息
export const fetchGoodsNameAndMoneyApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/fetchGoodsNameAndMoney`, { data: params }, '1')
}
// 极速理赔金额上限
export const getFastClaimQuotaApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getFastClaimQuota`, { data: params }, '1')
}
// 查询收款账户
export const checkCollectionAccountApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/checkCollectionAccount`, { data: params }, '1')
}
// 催处理
export const urgentWorkOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/urgentWorkOrder`, { data: params }, '1')
}
// 催处理
export const siteSiteInfoApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/site/siteInfo`, { data: params }, '1')
}
// 根据roomid查询是否绑定昵称接口
export const getWxRoomBoundUserInfoApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getWxRoomBoundUserInfo`, { data: params }, '1')
}
// 授权昵称上报接口
export const updateWxRoomUserNickNameApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/updateWxRoomUserNickName`, { data: params }, '1')
}
// 查询理赔举证详情接口
export const queryClaimProofDetailApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryClaimProofDetail`, { data: params }, '1')
}
// 理赔上传理赔举证
export const submitClaimProofApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/submitClaimProof`, { data: params }, '1')
}
// 价值证明orc识别接口
export const claimsOcrApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/claimsOcr`, { data: params }, '1')
}
