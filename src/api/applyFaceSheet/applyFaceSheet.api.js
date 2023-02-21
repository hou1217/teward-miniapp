/**
 * @Description: 申请面单功能相关接口
 * @Author wangtianyun666
 * Created on 2023/2/20 15: 15
 */

import { baseUrl, invokeAuthenticate } from '@/utils/service'

/**
 * 线下电子面单查询当前用户所有电子面单
 * @returns {Promise<unknown>}
 */
export const queryApplyFaceList = params => {
  return invokeAuthenticate(`${baseUrl}/sheet/sheets`, {}, '1')
}

/**
 * 查询当前用户下某个面单的记录详情
 * @param sheetId 面单id
 * @returns {Promise<unknown>}
 */
export const queryApplyFaceDetail = params => {
  return invokeAuthenticate(`${baseUrl}/sheet/getSheetBySheetId`, {}, '1')
}
