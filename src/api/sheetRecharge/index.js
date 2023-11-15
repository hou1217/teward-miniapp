/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2023-09-26 18:36:21
 */
import { baseUrl, invokeAuthenticateMore } from '@/utils/service'

// 获取用户最近充值过的、已绑定电子面单
export const queryRechargeElectronicAccountListApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/pageRechargeElectronicAccount`, { data: params }, '1')
}
