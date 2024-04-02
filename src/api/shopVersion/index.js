/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2024-03-14 12:57:28
 */

import { baseUrl, invokeAuthenticateMore } from '@/utils/service'

// 获取已绑定的门店列表
export const listBoundStoreApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/storeBinding/listBoundStore`, { data: params }, '1')
}

// 绑单图形验证码
export const getGraphicCodeApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/getGraphicCode`, { data: params }, '1')
}

// 根据门店编码获取门店列表
export const listStoreByStoreCodeApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/storeQuery/listStoreByStoreCode`, { data: params }, '1')
}

// 绑定门店
export const bindStoreApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/storeBinding/bindStore`, { data: params }, '1')
}

// 绑定门店手机号查询
export const phoneQueryApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/storeBinding/phoneQuery`, { data: params }, '1')
}

// 换绑门店
export const rebindStoreApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/storeBinding/rebindStore`, { data: params }, '1')
}

// 发送绑定短信验证码
export const sendBindingSmsCodeApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/storeBinding/sendBindingSmsCode`, { data: params }, '1')
}

// 解绑门店
export const unbindStoreApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/storeBinding/unbindStore`, { data: params }, '1')
}
