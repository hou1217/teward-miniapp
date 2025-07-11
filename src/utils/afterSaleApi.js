/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2023-12-29 15:13:16
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticate, invokeAuthenticateMore } from './service'

// 识别运单号
export const robotRecognizeMessageApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/robotRecognizeMessage`, { data: params }, '1')
}
// 提交运单号
export const createWorkOrderApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/createWorkOrder`, { data: params }, '1')
}

// 售后类型
export const getMerchantEnumMapApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getMerchantEnumMap`, { data: params }, '1')
}

// 获取售后列表
export const gainWorkOrderListApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/gainWorkOrderList`, { data: params }, '1')
}
// 查询物品重量图片
export const queryGoodsWeightPicApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryGoodsWeightPic`, { data: params }, '1')
}

// 查询物品重量图片
export const validateClaimsPermissionApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/validateClaimsPermission`, { data: params }, '1')
}
//
export const saveWxRoomKDGJUserRelationApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/saveWxRoomKDGJUserRelation`, { data: params }, '1')
}

// 解析地址
export const analysisAddressApi = params => {
  params.grayKey = 'aftersale'
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/batchAnalysisAddressEnhanced`, { data: params }, '1')
}

// 查询网点信息或寄件人信息by运单号
export const getSiteInfoByBillCodesApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSiteInfoByBillCodes`, { data: params }, '1')
}

// 查询网面单号信息by运单号
export const checkMerchantBillCodeWithBillInfoApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/checkMerchantBillCodeWithBillInfo`, { data: params }, '1')
}
// 查询订单金额
export const fetchGoodsNameAndMoneyApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/fetchGoodsNameAndMoney`, { data: params }, '1')
}

/**
 * 判断是否为虚拟号
 * @param params
 */
export const validPhoneApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/validPhone`, { data: params }, '1')
}

/**
 * 根据运单号，查询工单数量
 * @param params
 */
export const queryWorkOrderCountByEleNoApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryWorkOrderCountByEleNo`, { data: params }, '1')
}
// 售后详情
export const showWorkOrderDetailApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/showWorkOrderDetail`, { data: params }, '1')
}

// 售后追加评论
export const workOrderAddCommentApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/workOrderAddComment`, { data: params }, '1')
}

// 图片根据私有后缀名称转公有链接
export const getPrivateFileApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getPrivateFile`, { data: params }, '1')
}

// 查询进入售后客服前的电子面单列表
export const getElectronicList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getElectronicList`, { data: params }, '1')
}

// 申请售后客服前的电子面单列表
export const applyGroupManual = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/applyGroupManual`, { data: params }, '1')
}

// 客服签名获取
export const getWxKfLinkApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/wxCom/getWxKfLink`, { data: params }, '1')
}
// 小程序功能引导
export const guideListMiniApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/guideListMini`, { data: params }, '1')
}
// 小程序功能引导保存
export const guideSaveMiniApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/guideSaveMini`, { data: params }, '1')
}

export const queryNoticeUnreadApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryNoticeUnread`, { data: params }, '1')
}
// 获取隐私协议配置
export const queryUserPrintPrivacySettingApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryUserPrintPrivacySetting`, { data: params }, '1')
}

// 保存隐私协议配置
export const setOrUpdateUserPrintPrivacySettingApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/saveOrUpdateUserPrintPrivacySetting`, { data: params }, '1')
}

export const getUploadTokenApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getUploadToken`, { data: params }, '1')
}
export const parseQualification = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/parseQualification`, { data: params }, '1')
}

// 查询优惠寄拦截工单报价
export const queryHeadquarterInterceptPriceApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryHeadquarterInterceptPrice`, { data: params }, '1')
}
