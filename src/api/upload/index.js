import { invokeAuthenticateMore } from '@/utils/service'
import { ENV_CONFIG } from '@/config/system'
/**
 * 获取文件
 * @param params
 */
export const getUploadTokenApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/dfs/getUploadToken`, { data: params }, '1')
}
/**
 * 获取文件
 * @param params
 */
export const getPublicUploadTokenApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/dfs/getTokenByAppId`, { data: params }, '1')
}
