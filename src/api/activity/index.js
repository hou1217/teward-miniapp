/*
 * @Descripttion: 活动、抽奖
 * @Author: huahongbo
 * @Date: 2023-09-26 18:36:21
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticate } from '@/utils/service'

// 抽奖状态查询
export const activityDetailApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/activityDetail`, { data: params }, '1')
}

// 抽奖助力
export const lotteryHelpApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/lotteryHelp`, { data: params }, '1')
}

// 活动有效期判断
export const judgeActivityValidityApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/judgeActivityValidity`, { data: params }, '1')
}

// 记录运营活动入口渠道
export const recordActivitySourceApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/recordActivitySource`, { data: params }, '1')
}
// 已中奖的礼品详细
export const giftDetailsApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/giftDetails`, { data: params }, '1')
}

// querySheetListByScene
export const querySheetListBySceneApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/querySheetListByScene`, { data: params }, '1')
}

// 中奖弹幕
export const lotteryUserList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/lotteryUserList`, { data: params }, '1')
}

// 好快活动查询
export const queryHaoKuaiActApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/standard/queryUserParticipatingInfo`, { data: params }, '1')
}

// 好快推广活动申请开通
export const applyActivityApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/standard/applyForActivity`, { data: params }, '1')
}

// 好快推广活动报名
export const onsignUpApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/standard/signUpActivity`, { data: params }, '1')
}

//
export const getActivityIncrementPerApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/standard/getActivityIncrementPer`, { data: params }, '1')
}
export const queryActivityIncrementApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/standard/queryActivityIncrement`, { data: params }, '1')
}

// 活动报价
export const getDiscountBillPriceApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/activity/getDiscountBillPrice`, { data: params }, '1')
}
