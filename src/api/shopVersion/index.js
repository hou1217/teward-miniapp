/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2024-03-14 12:57:28
 */

import { baseUrl, invokeAuthenticateMore } from '@/utils/service'

// 获取已绑定的门店列表
export const listBoundStoreApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/storeBinding/listBoundStore`, { data: params }, '1')
}
