import { baseUrl, invokeAuthenticate } from './service'

// app、小程序电子面单首次分页查询
export const queryElectronicMiniAndAppPageFirstApi = params => {
  return invokeAuthenticate(`${baseUrl}/queryElectronicMiniAndAppPageFirst`, { data: params }, '1')
}
// app、小程序电子面单分页查询
export const pageElectronicMiniAndAppApi = params => {
  return invokeAuthenticate(`${baseUrl}/pageElectronicMiniAndApp`, { data: params }, '1')
}
