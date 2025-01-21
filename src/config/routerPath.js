/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2024-01-02 09:19:18
 */
const BASE_URL = '/pages'
const PAGE_PACK = '/pagesPackage'
const PAGE_ACTIVE = '/pagesActivity'
const MY = '/my'

// ==============> page 模块 <==============//
export const HOME_INDEX = `${BASE_URL}/index/index` // 首页
export const OPEN_H5_VIEW = `${BASE_URL}/openH5View/index` // h5分享页
export const BUYSHEET = `${BASE_URL}/buySheet/buySheet` // 面单充值
export const CREATEORDER = `${BASE_URL}/buySheet/createOrder/createOrder` // 面单充值
export const MULCREATEORDER = `${BASE_URL}/buySheet/mulCreateOrder/mulCreateOrder` // 批量充值
export const PROXYCUSTOMER = `${BASE_URL}/buySheet/proxyCustomer/proxyCustomer` // 代客充值
export const H5_VIEW = `${BASE_URL}/index/page/h5view/h5view` // h5加载

// ==============> pagesPackage 模块 <==============//
export const MY_ORDER_LIST = `${PAGE_PACK}/myOrderList/index` // 我的订单列表
export const INVITE_ORDER_DEATIL = `${PAGE_PACK}/orderDetail/orderDetail` // 我的订单详情 邀请下单、寄件码
export const REALNAMEPAGE = `${PAGE_PACK}/realNamePage/index` // 身份证、营业执照实名

export const CHARGERECORDS = `${PAGE_PACK}/center/page/buySheetHistory/index` // 充值记录
export const CHARGEREDETAIL = `${PAGE_PACK}/payDetail/index` // 充值详情
export const PIC_CUT = `${PAGE_PACK}/cutPic/index` // 裁剪图片
export const ORDERWAY = `${PAGE_PACK}/orderWay/index` // 物流详情 运单轨迹

// ==============> pagesActivity 模块 <==============//
export const WALLETDEATIL = `${PAGE_ACTIVE}/walletDetail/index` // 钱包明细
export const YEARACTIVITY = `${PAGE_ACTIVE}/yearActivity/index` // 过年商家活动
export const PRIVACY_AGREE = `${PAGE_ACTIVE}/privacyAgree/privacyAgree` // 中通隐私政策

// ==============> my 模块 <==============//
export const CREATE_AFTER_SALE = `${MY}/createAfterSale/createAfterSale` // 发起售后
export const SALESDETAILS = `${MY}/afterSalesDetail/index` // 售后详情
export const PREVIEWMEDIA = `${MY}/afterSalesDetail/previewMedia` // 售后详情音视频预览
export const SALESLIST = `${MY}/afterSalesList/index` // 售后列表
export const REPLYSITE = `${MY}/afterSalesDetail/replySite` // 回复网点
export const MEDIA_PLAY = `${MY}/afterSalesDetail/mediaPlay` // 播放
export const SHOP_BIND = `${MY}/shopVersion/index` // 门店绑定
export const SHOP_BIND_LIST = `${MY}/shopVersion/shopVersionList` // 门店列表
export const PRIVACY_DISAGREE = `${MY}/privacyDisagree/privacyDisagree` // 隐私协议取消同意
