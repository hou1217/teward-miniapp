/**
 * @Description: 客户名片功能相关接口
 * @Author dongxu1006
 * Created on 2023/1/30 9:25
 */
import { baseUrl, invokeAuthenticate } from '../../utils/service'

/**
 * 获取客户名片电子面单信息
 * @param shortLinkCode 短链code
 * @param pageNo 电子面单页码
 * @returns {Promise<unknown>}
 */
export const queryCrmCustomerCardApi = ({ shortLinkCode = '', pageNo = 1 } = {}) => {
  return invokeAuthenticate(`${baseUrl}/queryCrmCustomerCard`, { data: { shortLinkCode, pageNo } }, '1')
}

/**
 * 查询客户秘钥
 * @param shortLinkCode 短链code
 * @returns {Promise<unknown>}
 */
export const queryCrmCustomerSecretApi = (shortLinkCode = '') => {
  return invokeAuthenticate(`${baseUrl}/queryCrmCustomerSecret`, { data: { shortLinkCode } }, '1')
}

/**
 * 查询客户下线电子面单秘钥
 * @param shortLinkCode 短链code
 * @param companyId 面单
 * @returns {Promise<unknown>}
 */
export const queryOfflineSheetSecretApi = ({ shortLinkCode = '', companyId = '' } = {}) => {
  return invokeAuthenticate(`${baseUrl}/queryOfflineSheetSecret`, { data: { shortLinkCode, companyId } }, '1')
}
