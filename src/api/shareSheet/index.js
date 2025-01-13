/*
 * @Descripttion: 面单充值
 * @Author: huahongbo
 * @Date: 2023-09-26 18:36:21
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

// 分享面单使用明细汇总
export const shareAccountUserStatisticApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/shareAccountUserStatistic`, { data: params }, '1')
}
// 分享面单使用明细导出(Tab)
export const pageShareAccountUserDetailNewExportApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/pageShareAccountUserDetailNewExport`, { data: params }, '1')
}
// 下载轮询
export const pollingExportApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/pollingExport`, { data: params }, '1')
}
