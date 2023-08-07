/**
 * @Description: 申请面单功能相关接口
 * @Author wangtianyun666
 * Created on 2023/8/3 15: 15
 */

import { baseUrl, invokeAuthenticate } from '@/utils/service'

/**
 * 查询电子面单信息（包含电子面单账号脱敏手机号）
 * @returns {Promise<unknown>}
 */
export const getElectronicAccountDetailApi = params => {
  return invokeAuthenticate(`${baseUrl}/getElectronicAccountDetail`, { data: params }, '1')
}
/**
 * 获取网点报价并校验认证及实名
 * @returns {Promise<unknown>}
 */
export const getPayPriceApi = params => {
  return invokeAuthenticate(`${baseUrl}/electronicRecharge/getPayPrice`, { data: params }, '1')
}
