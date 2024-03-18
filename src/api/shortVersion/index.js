/**
 * @Description: 申请面单功能相关接口
 * @Author wangtianyun666
 * Created on 2024/3/14 09: 15
 */

import { baseUrl, invokeAuthenticateMore } from '@/utils/service'

/**
 * 从被邀请页-我的订单列表-极速版
 * @param params
 */
export const queryInviteOrderListApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/queryInviteOrderList`, { data: params }, '1')
}

/**
 * 订单详情-寄件码订单-极速版
 * @param params
 */
export const sendCodeOrderInfoApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/sendCodeOrderInfo`, { data: params }, '1')
}

/**
 * 订单详情-邀请码订单-极速版
 * @param params
 */
export const inviteOrdersInfoApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/inviteOrdersInfo`, { data: params }, '1')
}

/**
 * 订单详情-邀请下单、寄件码 订单详情,脱敏和解脱敏-极速版
 * @param params
 */

export const phoneEncryptOrDecryptApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/phoneEncryptOrDecrypt`, { data: params }, '1')
}

// 小程序订单列表-极速版
export const queryStoreOrderMiniListApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/queryStoreOrderMiniList`, { data: params }, '1')
}

// 小程序订单编辑-极速版
export const storeOrderUpdateApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/storeOrder/update`, { data: params }, '1')
}

// 小程序订单删除-极速版
export const storeOrderDeleteApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/storeOrder/delete`, { data: params }, '1')
}

// 拉取运单号-极速版
export const getBillCodeAheadApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/getBillCodeAhead`, { data: params }, '5')
}
