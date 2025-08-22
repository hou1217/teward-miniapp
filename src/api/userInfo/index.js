/*
 * @Descripttion: 用户信息
 * @Author: huahongbo
 * @Date: 2023-09-26 18:36:21
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticate, invokeAuthenticateMore } from '@/utils/service'

// 更换手机号
export const switchMobile = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/exchangeUserPhoneNumber`, { data: params })
}
// 使用微信授权手机号更换手机号
export const wechatSwitchMobile = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/wechatAuthChange`, { data: params })
}
// 获取用户基本信息
export const getCustomerUserInfoV2 = () => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/GetCustomerUserInfo`, { data: {} }, '2')
}

// 获取用户基本信息 V3
export const getCustomerUserInfo = () => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/GetCustomerUserInfo`, { data: {} }, '3')
}

// 终止合作
export const terminateRelation = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/terminateRelation`, { data: params }, '1')
}

// 更新用户基本信息
export const updateCustomerUserInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/UpdateCustomerUserInfo`, { data: params })
}

// 更新店铺名称
export const updateCustomerShopInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/UpdateCustomerShopInfo`, { data: params })
}

// 默认店铺信息
export const getDefaultShopInfo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/invite-order/shop-info`, { data: params }, '1')
}

// 获取apollo配置
export const getPropertiesFromApollo = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getPropertiesFromApollo`, { data: params }, '1')
}

/**
 * 黄牛业务判断接口
 * @param params
 */
export const checkScalperApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/scalper/checkScalper`, { data: params }, '1')
}

/**
 * 修改用户头像
 * @param params
 */
export const updateCustomerAvatarGetUrlApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/updateCustomerAvatarGetUrl`, { data: params }, '1')
}

/**
 * 修改用户昵称
 * @param params
 */
export const updateCustomerNicknameApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/updateCustomerNickname`, { data: params }, '1')
}
