import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticate } from './service'

// 这个是查询商品类型列表
export const queryGoodsType = params => {
  return invokeAuthenticate(
    `${ENV_CONFIG.baseUrl}/queryGoodsType`,
    { data: params },
    '1'
  )
}

// 根据shareCode查询资质信息
export const queryCertificationInfo = params =>{
	return invokeAuthenticate(
	  `${ENV_CONFIG.baseUrl}/queryCertificationInfo`,
	  { data: params },
	  '1'
	)
}

// 提交信息
export const saveCertificationInfo = params => {
	return invokeAuthenticate(
		`${ENV_CONFIG.baseUrl}/saveCertificationInfo`,
		{ data: params },
		'1'
	)
}

// 根据shareCode查询资质信息
export const queryInfoByCreditCodeOrCompanyName = params =>{
	return invokeAuthenticate(
	  `${ENV_CONFIG.baseUrl}/queryInfoByCreditCodeOrCompanyName`,
	  { data: params },
	  '1'
	)
}