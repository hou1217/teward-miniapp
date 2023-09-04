import { baseUrl, invokeAuthenticate } from './service'

// app、小程序电子面单首次分页查询
export const queryElectronicPageFirstApi = params => {
  return invokeAuthenticate(`${baseUrl}/queryElectronicPageFirst`, { data: params }, '1')
}
// app、小程序我的电子面单分页查询
export const pageOwnElectronicMiniAndAppApi = params => {
  return invokeAuthenticate(`${baseUrl}/pageOwnElectronicMiniAndApp`, { data: params }, '1')
}
// app、小程序分享和线上电子面单分页查询
export const pageElectronicMiniAndAppApi = params => {
  return invokeAuthenticate(`${baseUrl}/pageElectronicMiniAndApp`, { data: params }, '1')
}
