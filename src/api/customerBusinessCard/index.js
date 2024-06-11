/**
 * @Description: 客户名片功能相关接口
 * @Author dongxu1006
 * Created on 2023/1/30 9:25
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticate } from '@/utils/service'

/**
 * 获取客户名片电子面单信息
 * @param shortLinkCode 短链code
 * @param pageNo 电子面单页码
 * @returns {Promise<unknown>}
 */
export const queryCrmCustomerCardApi = ({ shortLinkCode = '', pageNo = 1 } = {}) => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryCrmCustomerCard`, { data: { shortLinkCode, pageNo } }, '1')
}

/**
 * 查询客户秘钥
 * @param shortLinkCode 短链code
 * @returns {Promise<unknown>}
 */
export const queryCrmCustomerSecretApi = (shortLinkCode = '') => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryCrmCustomerSecret`, { data: { shortLinkCode } }, '1')
}

/**
 * 查询客户下线电子面单秘钥
 * @param shortLinkCode 短链code
 * @param companyId 面单
 * @returns {Promise<unknown>}
 */
export const queryOfflineSheetSecretApi = ({ shortLinkCode = '', companyId = '' } = {}) => {
  return invokeAuthenticate(
    `${ENV_CONFIG.baseUrl}/queryOfflineSheetSecret`,
    { data: { shortLinkCode, companyId } },
    '1'
  )
}

/**
 * 根据链接code查询有效期
 * @param shortLinkCode 图形验证码
 * @returns {Promise<unknown>}
 */
export const queryLinkStateAndCrmGrantApi = ({ shortLinkCode = '' } = {}) => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryLinkStateAndCrmGrant`, { data: { shortLinkCode } }, '1')
}

/**
 * 发送CRM客户授信短信验证码
 * @param shortLinkCode 图形验证码
 * @param code 面单
 * @param type 验证码类型 9
 * @param picId 图形验证码ID
 * @returns {Promise<unknown>}
 */
export const sendCrmGrantSmsApi = ({ shortLinkCode = '', code = '', type = 9, picId = '' } = {}) => {
  return invokeAuthenticate(
    `${ENV_CONFIG.baseUrl}/sendCrmGrantSms`,
    { data: { shortLinkCode, code, type, picId } },
    '1'
  )
}

/**
 * 新增CRM授信手机号
 * @param shortLinkCode 图形验证码
 * @param authCode 验证码
 * @returns {Promise<unknown>}
 */
export const addCrmGrantPhoneApi = ({ shortLinkCode = '', authCode = '' } = {}) => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addCrmGrantPhone`, { data: { shortLinkCode, authCode } }, '1')
}

/**
 * 图形验证码接获取
 * @param type 9
 * @returns {Promise<unknown>}
 */
export const getGraphicCodeApi = ({ type = 9 } = {}) => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getGraphicCode`, { data: { type } }, '1')
}

/**
 * 根据客户编码判断是否还有可绑定面单
 * @param keyword 客户编码
 * @returns {Promise<unknown>}
 */
export const hasUnboundSheetListApi = ({ keyword = '' } = {}) => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/hasUnboundSheetList`, { data: { keyword } }, '1')
}
/**
 * 根据客户码绑定所有面单
 * @param shortLinkCode 短链，customerCode 客户编码
 * @returns {Promise<unknown>}
 */
export const bindElectronicAccountByCustomerCodeApi = ({ shortLinkCode = '', customerCode = '' } = {}) => {
  return invokeAuthenticate(
    `${ENV_CONFIG.baseUrl}/bindElectronicAccountByCustomerCode`,
    { data: { shortLinkCode, customerCode } },
    '1'
  )
}
// 自动绑定面单
export const autoBindElectronicAccountByCustomerCodeApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/autoBindElectronicAccountByCustomerCode`, { data: params }, '1')
}
// 查询绑定用户手机号
export const getCustomerCardMobileApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getCustomerCardMobile`, { data: params }, '1')
}
