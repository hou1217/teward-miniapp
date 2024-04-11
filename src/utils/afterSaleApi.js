/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2023-12-29 15:13:16
 */
import { baseUrl, invokeAuthenticate,invokeAuthenticateMore } from './service'

// 识别运单号
export const robotRecognizeMessageApi = params => {
  return invokeAuthenticate(`${baseUrl}/robotRecognizeMessage`, { data: params }, '1')
}
// 提交运单号
export const createWorkOrderApi = params => {
  return invokeAuthenticate(`${baseUrl}/createWorkOrder`, { data: params }, '1')
}

// 售后类型
export const getMerchantEnumMapApi = params => {
  return invokeAuthenticate(`${baseUrl}/getMerchantEnumMap`, { data: params }, '1')
}

// 解析地址
export const analysisAddressApi = params => {
  params.grayKey = 'aftersale'
  return invokeAuthenticate(`${baseUrl}/batchAnalysisAddressEnhanced`, { data: params }, '1')
}

// 查询网点信息或寄件人信息by运单号
export const getSiteInfoByBillCodesApi = params => {
  return invokeAuthenticate(`${baseUrl}/getSiteInfoByBillCodes`, { data: params }, '1')
}

// 查询网面单号信息by运单号
export const checkMerchantBillCodeWithBillInfoApi = params => {
  return invokeAuthenticate(`${baseUrl}/checkMerchantBillCodeWithBillInfo`, { data: params }, '1')
}
// 查询订单金额
export const fetchGoodsNameAndMoneyApi = params => {
  return invokeAuthenticate(`${baseUrl}/fetchGoodsNameAndMoney`, { data: params }, '1')
}

/**
 * 判断是否为虚拟号
 * @param params
 */
export const validPhoneApi = params => {
  return invokeAuthenticate(`${baseUrl}/validPhone`, { data: params }, '1')
}

/**
 * 根据运单号，查询工单数量
 * @param params
 */
 export const queryWorkOrderCountByEleNoApi = params => {
  return invokeAuthenticateMore(`${baseUrl}/queryWorkOrderCountByEleNo`, { data: params }, '1')
}
