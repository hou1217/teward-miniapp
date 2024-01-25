/*
 * @Descripttion: 面单充值
 * @Author: huahongbo
 * @Date: 2023-09-26 18:36:21
 */
import { baseUrl, invokeAuthenticateMore } from '@/utils/service'

// 地址解析
export const batchAnalysisAddressEnhancedApi = params => {
  params.grayKey = 'order'
  return invokeAuthenticateMore(`${baseUrl}/batchAnalysisAddressEnhanced`, { data: params }, '1')
}
