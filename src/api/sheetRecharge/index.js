import { baseUrl, invokeAuthenticate } from '@/utils/service'

// 获取用户最近充值过的、已绑定电子面单
export const queryRechargeElectronicAccountListApi = params => {
  return invokeAuthenticate(`${baseUrl}/pageRechargeElectronicAccount`, { data: params }, '1')
}
