/**
 * @Description: 申请面单功能相关接口
 * @Author wangtianyun666
 * Created on 2024/3/14 09: 15
 */

import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 从被邀请页-我的订单列表-极速版
 * @param params
 */
export const queryInviteOrderListApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryInviteOrderList`, { data: params }, '1')
}

/**
 * 订单详情-寄件码订单-极速版
 * @param params
 */
export const sendCodeOrderInfoApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/sendCodeOrderInfo`, { data: params }, '1')
}

/**
 * 订单详情-邀请码订单-极速版
 * @param params
 */
export const inviteOrdersInfoApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/inviteOrdersInfo`, { data: params }, '1')
}

/**
 * 订单详情-邀请下单、寄件码 订单详情,脱敏和解脱敏-极速版
 * @param params
 */

export const phoneEncryptOrDecryptApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/phoneEncryptOrDecrypt`, { data: params }, '1')
}

// 小程序订单列表-极速版
export const queryStoreOrderMiniListApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryStoreOrderMiniList`, { data: params }, '1')
}

// 小程序订单编辑-极速版
export const storeOrderUpdateApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeOrder/update`, { data: params }, '1')
}

// 小程序订单删除-极速版
export const storeOrderDeleteApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeOrder/delete`, { data: params }, '1')
}

// 拉取运单号-极速版
export const getBillCodeAheadApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getBillCodeAhead`, { data: params }, '5')
}
