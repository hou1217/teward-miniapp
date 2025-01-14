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
// 修改分享面单关系
export const modifyShareRelationApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/modifyShareRelation`, { data: params }, '1')
}
// 分页查询分享出去的面单列表
export const pageShareElectronicOutListApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/pageShareElectronicOutList`, { data: params }, '1')
}
// 修改面单共享状态
export const changeShareStatusApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/changeShareStatus`, { data: params }, '1')
}
// 分享面单使用明细
export const pageShareAccountUserDetailNewApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/pageShareAccountUserDetailNew`, { data: params }, '1')
}
// 查询可分享电子面单列表
export const querySheetListApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/querySheetList`, { data: params }, '1')
}
// 生成面单分享微信码
export const generateSheetshareCodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/generateSheetshareCode`, { data: params }, '1')
}
