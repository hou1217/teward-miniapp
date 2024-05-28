/**
 * @Description: 极速理赔相关接口
 * @Author wangtianyun666
 * Created on 2024/3/31 15: 15
 */

import { baseUrl, invokeAuthenticateMore } from '@/utils/service'

/**
 * 极速理赔创建工单
 * @returns {Promise<unknown>}
 */
export const createOnlineClaimsApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/createOnlineClaims`, { data: params }, '1')
}
/**
 * 极速理赔创建工单
 * @returns {Promise<unknown>}
 */
export const createWorkOrderApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/createWorkOrder`, { data: params }, '1')
}

// 查询订单物品信息
export const fetchGoodsNameAndMoneyApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/fetchGoodsNameAndMoney`, { data: params }, '1')
}
// 极速理赔金额上限
export const getFastClaimQuotaApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/getFastClaimQuota`, { data: params }, '1')
}
// 查询收款账户
export const checkCollectionAccountApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/checkCollectionAccount`, { data: params }, '1')
}
// 催处理
export const urgentWorkOrderApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/urgentWorkOrder`, { data: params }, '1')
}
// 催处理
export const siteSiteInfoApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/site/siteInfo`, { data: params }, '1')
}
// 根据roomid查询是否绑定昵称接口
export const getWxRoomBoundUserInfoApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/getWxRoomBoundUserInfo`, { data: params }, '1')
}
// 授权昵称上报接口
export const updateWxRoomUserNickNameApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/updateWxRoomUserNickName`, { data: params }, '1')
}
