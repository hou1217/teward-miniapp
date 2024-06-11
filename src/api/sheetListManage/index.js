/*
 * @Descripttion: 面单充值
 * @Author: huahongbo
 * @Date: 2023-09-26 18:36:21
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

// 指定使用人和面单，单条查询分享关系、余额、以及面单余额
export const getShareElectronicAccountAmountApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getShareElectronicAccountAmount`, { data: params }, '1')
}

// 修改小程序分享备注
export const modifyMiniShareRemarkApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/modifyMiniShareRemark`, { data: params }, '1')
}
// 解绑
export const delElectronicApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/delElectronic`, { data: params }, '1')
}

// 手机号绑定电子面单账号和客户编码
export const confirmPhoneBatchApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/confirmPhoneBatch`, { data: params }, '1')
}

// 根据非当前登录用户手机号查询可以绑定的电子面单账号列表
export const changePhoneBindingElectronicApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/changePhoneBindingElectronic`, { data: params }, '1')
}

// 根据登录用户手机号查询可以绑定的电子面单账号列表
export const estimateBindingElectronicPatternApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/estimateBindingElectronicPattern`, { data: params }, '1')
}

// 根据登录用户手机号查询可以绑定的电子面单账号列表
export const queryUnboundEorderAccountApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryUnboundEorderAccount`, { data: params }, '1')
}
