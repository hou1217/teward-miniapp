/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2023-09-26 18:36:21
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticate, invokeAuthenticateMore } from '@/utils/service'

// 获取默认电子面单-充值场景
export const getDefaultElectronicAccountRechargeScene = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getDefaultElectronicAccountRechargeScene`, { data: params }, '1')
}
// 钱包开通查询
export const walletRegisterQueryApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/wallet/registerQuery`, { data: params }, '1')
}
// 查询电子面单充值详情 - 微信、支付宝
export const electronicRechargeOrderDetailApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/electronicRecharge/orderDetail`, { data: params }, '1')
}
// 钱包明细分页查询
export const walletDetailQueryApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/wallet/detailQuery`, { data: params }, '1')
}
// 查询用户已绑定面单
export const queryCurrentUserBindedSheet = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryCurrentUserBindedSheet`, { data: params }, '1')
}
// 手机号权限认证
export const phoneAuth = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/phoneAuth`, { data: params }, '1')
}
// 手机号查询面单
export const querySheetByMobile = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/querySheetByMobile`, { data: params }, '1')
}
// 报价查询
export const getPayPrice = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/electronicRecharge/getPayPrice`, { data: params }, '1')
}
// 获取应付金额
export const getPayFee = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/electronicRecharge/getPayFee`, { data: params }, '1')
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/electronicRecharge/getPayFee`, { data: params }, '1')
}
// 图片验证码
export const getGraphicVerificationCodeCommon = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getGraphicVerificationCodeCommon`, { data: params }, '1')
}
// 获取短信验证码 - 输入手机号认证
export const getSmsCodeCommon = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/getSmsCodeCommon`, { data: params }, '1')
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSmsCodeCommon`, { data: params }, '1')
}
// 获取短信验证码 - 面单手机号认证
export const sendSmsByEOrder = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/sendSmsByEOrder`, { data: params }, '1')
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/sendSmsByEOrder`, { data: params }, '1')
}
// 手机号提交验证 - 输入手机号认证
export const smsCheck = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/smsCheck`, { data: params }, '1')
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/smsCheck`, { data: params }, '1')
}
// 手机号提交验证 - 面单手机号认证
export const checkSmsByEOrder = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/checkSmsByEOrder`, { data: params }, '1')
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/checkSmsByEOrder`, { data: params }, '1')
}
// 提醒网点配置报价
export const remindConfigurePrice = params => {
  // return invokeAuthenticate(`https://zbase.dev.ztosys.com/_index/mock/prd6g9zgn/electronicRecharge/remindConfigurePrice`, { data: params }, '1')
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/electronicRecharge/remindConfigurePrice`, { data: params }, '1')
}
// 授权签约查询 - 支付宝
export const getAlipayWallet = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/electronicRecharge/getAlipayWallet`, { data: params }, '1')
}
// 授权签约查询 - 支付宝
export const getAlipayWalletValidateContractSubjectApi = params => {
  return invokeAuthenticateMore(
    `${ENV_CONFIG.baseUrl}/electronicRecharge/getAlipayWalletValidateContractSubject`,
    { data: params },
    '1'
  )
}
// 获取支付记录
export const pageRechargeRecordApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/electronicRecharge/pageRechargeRecord`, { data: params }, '1')
}
// 登录 - 支付宝
export const loginWithAlipay = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/loginWithAlipay`, { data: params }, '1')
}
// 下单并创建交易单 - 移动端通用
export const createRechargeAppOrder = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/createRechargeOrder`, { data: params }, '1')
}
// 根据单号获取支付信息
export const toAppPay = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/electronicRecharge/toPay`, { data: params }, '1')
}

// 更换手机号验证码
export const getSmsCodeCommonApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSmsCodeCommon`, { data: params }, '1')
}

// 获取当前用户获取短信验证码
export const getSmsCodeCommonCurrentApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getSmsCodeCommonCurrent`, { data: params }, '1')
}

// 账号绑单
export const bindEorderAccountApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/bindEorderAccount`, { data: params }, '2')
}

// 账号绑单发送短信验证码
export const sendElectronicBindingSmsApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/sendElectronicBindingSms`, { data: params }, '1')
}

// 电子面单列表
export const queryElectronicMiniAndAppApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/queryElectronicMiniAndApp`, { data: params }, '1')
}

export const newRealNameCust = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/newRealName`, { data: params }, '1')
}

export const cancelTradeOrderApi = params => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/cancelMiniOrder`, {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/cancelTradeOrder`, { data: params }, '1')
}

// 获取大客户返款明细列表
export const listKcRefundDetailApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/kc/listKcRefundDetail`, { data: params }, '1')
}
// 获取工单明细列表
export const queryWxRoomDailyQuantityApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryWxRoomDailyQuantity`, { data: params }, '1')
}
// 获取工单明细列表
export const pageSiteInfoApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/site/pageSiteInfo`, { data: params }, '1')
}
//
export const queryBalanceApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/electronicAccount/queryBalance`, { data: params }, '1')
}
// 获取工单明细列表
export const queryWxRoomWorkOrderStatisticsApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryWxRoomWorkOrderStatistics`, { data: params }, '1')
}
// 校验是否展示代客充值入口
export const checkDisplayProxyApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/electronicRecharge/checkDisplayProxy`, { data: params }, '1')
}
// 充值绑定代理业务员
export const bindProxyEmpApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/electronicRecharge/bindProxyEmp`, { data: params }, '1')
}
// 获取用户充值的代理业务员列表
export const listProxyEmpApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/electronicRecharge/listProxyEmp`, { data: params }, '1')
}
// 分页查询代客充值的电子面单列表
export const pageProxyElectronicAccountApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/pageProxyElectronicAccount`, { data: params }, '1')
}
// 分页查询分管客户信息列表
export const pageBranchCustomerApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/customerCard/pageBranchCustomer`, { data: params }, '1')
}

// 查询正在返款的详情
export const queryTotalMoneyByUserApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/refundDetails/queryTotalMoneyByUser`, { data: params }, '1')
}

// 查询正在返款的详情
export const getAliWalletSignUrlApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/getAliWalletSignUrl`, { data: params }, '1')
}

// 确认收到退款
export const confirmReceiptRefundApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/electronicRecharge/confirmReceiptRefund`, { data: params }, '1')
}
