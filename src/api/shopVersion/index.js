/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2024-03-14 12:57:28
 */

import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

// 获取已绑定的门店列表
export const listBoundStoreApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeBinding/listBoundStore`, { data: params }, '1')
}

// 绑单图形验证码
export const getGraphicCodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getGraphicCode`, { data: params }, '1')
}

// 根据门店编码获取门店列表
export const listStoreByStoreCodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeQuery/listStoreByStoreCode`, { data: params }, '1')
}

// 绑定门店
export const bindStoreApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeBinding/bindStore`, { data: params }, '1')
}

// 绑定门店手机号查询
export const phoneQueryApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeBinding/phoneQuery`, { data: params }, '1')
}

// 换绑门店
export const rebindStoreApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeBinding/rebindStore`, { data: params }, '1')
}

// 发送绑定短信验证码
export const sendBindingSmsCodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeBinding/sendBindingSmsCode`, { data: params }, '1')
}

// 解绑门店
export const unbindStoreApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/storeBinding/unbindStore`, { data: params }, '1')
}
