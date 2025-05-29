import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticateMore } from '@/utils/service'

/**
 * 查询拒绝原因
 * @returns {Promise<unknown>}
 */
export const getRejectReasonApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/rs/getRejectReason`, { data: params }, '1')
}
/**
 * 拒绝退款
 * @returns {Promise<unknown>}
 */
export const rejectRefundApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/rs/rejectRefund`, { data: params }, '1')
}
/**
 * 保存退货扫描备注接口
 * @returns {Promise<unknown>}
 */
export const saveRemarkApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/rs/saveRemark`, { data: params }, '1')
}
/**
 * 同意退款
 * @returns {Promise<unknown>}
 */
export const approveRefundApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/rs/approveRefund`, { data: params }, '1')
}
