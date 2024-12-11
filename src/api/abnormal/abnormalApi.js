/**
 * @Description: 申请面单功能相关接口
 * @Author wangtianyun666
 * Created on 2024/3/14 09: 15
 */

import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 分页查询用户问题件列表
 * @param params
 */
export const pageCustomerProblemExpressApi = params => {
  return invokeAuthenticateMore(
    `${ENV_CONFIG.baseUrl}/problemExpress/pageCustomerProblemExpress`,
    { data: params },
    '1'
  )
}
/**
 * 查询问题件类型
 * @param params
 */
export const listProblemExpressTypeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/problemExpress/listProblemExpressType`, { data: params }, '1')
}

/**
 * 查询查件码分享人订单
 * @param params
 */
export const querySearchingCodeOrderListApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/querySearchingCodeOrderList`, { data: params }, '1')
}

/**
 * 生成查件码
 * @param params
 */
export const generateSearchingCodeApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/generateSearchingCode`, { data: params }, '1')
}
