/*
 * @Descripttion: 面单充值
 * @Author: huahongbo
 * @Date: 2023-09-26 18:36:21
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

// 获取用户最近充值过的、已绑定电子面单
export const queryRechargeElectronicAccountListApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/pageRechargeElectronicAccount`, { data: params }, '1')
}
// 证件配置信息下发
export const queryDocumentConfigInfoApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryDocumentConfigInfo`, { data: params }, '1')
}
// 获取活动基本信息
export const getActivityBaseApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/activity/getActivityBase`, { data: params }, '1')
}

// 获取电子面单充值单费用列表
export const listPayFeeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/electronicRecharge/listPayFee`, { data: params }, '1')
}

// 批量创建业务订单
export const batchCreateRechargeOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/batchCreateRechargeOrder`, { data: params }, '1')
}

// 查询电子面单充值明细
export const listOrderDetailApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/electronicRecharge/listOrderDetail`, { data: params }, '1')
}
