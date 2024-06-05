/**
 * @Description: 申请面单功能相关接口
 * @Author wangtianyun666
 * Created on 2023/2/20 15: 15
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticate } from '@/utils/service'

/**
 * 线下电子面单查询当前用户所有电子面单
 * @returns {Promise<unknown>}
 */
export const queryApplyFaceList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSheetsByUserId`, { data: params }, '1')
}

/**
 * 查询当前用户下某个面单的记录详情
 * @param sheetId 面单id
 * @returns {Promise<unknown>}
 */
export const queryApplyFaceDetail = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/sheet/getSheetBySheetId`, { data: params }, '1')
}

/**
 * 电子面单提交
 * @param object
 * @returns {Promise<unknown>}
 */
export const submitApplyFace = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addApplySheet`, { data: params }, '1')
}

/**
 * 根据详情地址查询合作网点
 * @param provinces
 * @param city
 * @param district
 * @param address
 * @returns {Promise<unknown>}
 */
export const querySitesNearby = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSitesNearby`, { data: params }, '1')
}

/**
 * 模糊查询合作网点
 * @param siteName
 * @returns {Promise<unknown>}
 */
export const querySitesByFullName = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/querySitesByFullName`, { data: params }, '1')
}

/**
 * 模糊查询合作网点
 * @param siteName
 * @returns {Promise<unknown>}
 */
export const getDefaultAddressForMini = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getDefaultAddressForMini`, { data: params }, '1')
}
