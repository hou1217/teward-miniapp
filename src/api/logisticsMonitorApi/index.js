/*
 * @Descripttion:
 * @Author: wangtianyun
 * @Date: 2025-08-05 09:36:28
 */

import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

// 分页获取小微商家订单
export const pageSmbOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/scalper/pageSmbOrder`, { data: params }, '1')
}

// 获取小微商家订单统计
export const getSmbOrderStatApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/scalper/getSmbOrderStat`, { data: params }, '1')
}

// 退货取回列表
export const queryAppointmentOrderListApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryAppointmentOrderList`, { data: params }, '1')
}
// 退货取回列表
export const listCustomerShopInfoWithCacheApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/shop/listCustomerShopInfoWithCache`, { data: params }, '1')
}

// 代客下单-获取订单是否超时
export const getOrderOutPickUpStatusApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getOrderOutPickUpStatus`, { data: params }, '1')
}

// 代客下单-商家取消订单并回收单号
export const proxyCustomerCancelOrderAndRecycleBillApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/proxyCustomerCancelOrderAndRecycleBill`, { data: params }, '1')
}

// 代客下单-确认下单
export const orderConfirmApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/orderConfirm`, { data: params }, '1')
}

// 代客下单-取消
export const proxyCustomerCancelOrderApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/proxyCustomerCancelOrder`, { data: params }, '1')
}
