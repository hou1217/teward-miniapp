/*
 * @Descripttion: 中通优惠寄
 * @Author: wangtianyun
 * @Date: 2025-04-23 18:36:21
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

// 分页获取黄牛客户接口
export const pageScalperCustomerApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/scalper/pageScalperCustomer`, { data: params }, '1')
}
// 获取黄牛统计
export const getScalperStatApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/scalper/getScalperStat`, { data: params }, '1')
}
// 获取黄牛统计明细列表
export const listScalperStatDetailApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/scalper/listScalperStatDetail`, { data: params }, '1')
}
