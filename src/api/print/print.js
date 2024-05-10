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
  return invokeAuthenticateMore(`${baseUrl}/getBillCodeAhead`, { data: params }, '5')
}
// 小程序蓝牙选择打印
export const bluetoothPrintApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/bluetoothPrint`, { data: params }, '1')
}
// 小程序蓝牙原单重打打印
export const bluetoothRePrintApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/bluetoothRePrint`, { data: params }, '1')
}
// 小程序云打印选择打印
export const cloudPrintApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/cloudPrint`, { data: params }, '1')
}
// 小程序云打印原单重打
export const cloudPrintRePrintApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/cloudPrintRePrint`, { data: params }, '1')
}
// 小程序蓝牙打印寄件码
export const sendingCodeBluetoothPrintApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/sendingCodeBluetoothPrint`, { data: params }, '1')
}
// 小程序云打印寄件码
export const sendingCodeCloudPrintApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/sendingCodeCloudPrint`, { data: params }, '1')
}
// 门店版订单打印-查询最近使用的面单
export const queryLatestEleNoForPrintApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/queryLatestEleNoForPrint`, { data: params }, '1')
}
