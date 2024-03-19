import { baseUrl, invokeAuthenticateMore } from '@/utils/service'

// 获取线上面单地址
export const queryShopElectronicAccountSendAddressApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/queryShopElectronicAccountSendAddress`, { data: params }, '1')
}
// 打印菜单下--电子面单查询
export const queryEleNoForPrintApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/queryEleNoForPrint`, { data: params }, '1')
}
// 平台订单打印-面单增值查询
export const queryServiceForPrintApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/queryServiceForPrint`, { data: params }, '1')
}
// 获取运单号
export const getBillCodeAheadApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/getBillCodeAhead`, { data: params }, '1')
}
