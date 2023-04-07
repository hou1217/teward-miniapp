const BASE_URL = '/pages'
const PAGE_PACK = '/pagesPackage'
const PAGE_ACTIVE = '/pagesActivity'

// ==============> page 模块 <==============//
export const HOME_INDEX = `${BASE_URL}/index/index` // 首页
export const OPEN_H5_VIEW = `${BASE_URL}/openH5View/index` // h5分享页
export const BUYSHEET = `${BASE_URL}/buySheet/buySheet` // 面单充值

// ==============> pagesPackage 模块 <==============//
export const MY_ORDER_LIST = `${PAGE_PACK}/myOrderList/index` // 我的订单列表
export const INVITE_ORDER_DEATIL = `${PAGE_PACK}/orderDetail/orderDetail` // 我的订单详情 邀请下单、寄件码
export const REALNAMEPAGE = `${PAGE_PACK}/realNamePage/index` // 身份证、营业执照实名

export const CHARGERECORDS = `${PAGE_PACK}/center/page/buySheetHistory/index` // 充值记录
export const CHARGEREDETAIL = `${PAGE_PACK}/payDetail/index` // 充值详情
export const PIC_CUT = `${PAGE_PACK}/cutPic/index`  // 裁剪图片

// ==============> pagesActivity 模块 <==============//
export const WALLETDEATIL = `${PAGE_ACTIVE}/walletDetail/index` // 钱包明细
