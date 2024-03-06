/*
 * @Descripttion: 面单充值
 * @Author: huahongbo
 * @Date: 2023-09-26 18:36:21
 */
import { baseUrl, invokeAuthenticateMore } from '@/utils/service'

// 指定使用人和面单，单条查询分享关系、余额、以及面单余额
export const getShareElectronicAccountAmountApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/getShareElectronicAccountAmount`, { data: params }, '1')
}

// 修改小程序分享备注
export const modifyMiniShareRemarkApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/modifyMiniShareRemark`, { data: params }, '1')
}
// 解绑
export const delElectronicApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/delElectronic`, { data: params }, '1')
}
