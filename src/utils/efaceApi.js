import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticate } from './service'

// app、小程序电子面单首次分页查询
export const queryElectronicPageFirstApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryElectronicPageFirst`, { data: params }, '1')
}
// app、小程序我的电子面单分页查询
export const pageOwnElectronicMiniAndAppApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/pageOwnElectronicMiniAndApp`, { data: params }, '1')
}
// app、小程序分享和线上电子面单分页查询
export const pageElectronicMiniAndAppApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/pageElectronicMiniAndApp`, { data: params }, '1')
}
