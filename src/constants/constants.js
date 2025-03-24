export const expressList = {
  ZTO: '/static/images/com/icon_zt@2x.png', // 中通快递
  ZTOLL: '/static/images/com/icon_zt@2x.png', // 中通冷链

  YD: '/static/images/com/icon_yd@2x.png', // 韵达快递
  YUNDA: '/statics/image/com/icon_yd@2x.png', // 韵达快递

  ST: '/static/images/com/icon_st@2x.png', // 申通快递
  STO: '/static/images/com/icon_st@2x.png', // 申通快递

  SF: '/static/images/com/icon_sf@2x.png', // 顺丰快递
  ZJS: '/static/images/com/icon_zjs@2x.png', // 宅急送
  BEST: '/static/images/com/icon_bsht@2x.png', // 百世汇通
  HTKY: '/static/images/com/icon_bsht@2x.png', // 百世汇通
  EMS: '/static/images/com/icon_ems@2x.png', // EMS
  YZKDBG: '/static/images/com/icon_ems@2x.png', // 邮政包裹 ok
  POSTB: '/static/images/com/icon_ems@2x.png', // 邮政小包 ok
  YZPY: '/static/images/com/icon_ems@2x.png', // 邮政包裹

  YT: '/static/images/com/icon_yt@2x.png', // 圆通快递
  YTO: '/static/images/com/icon_yt@2x.png', // 圆通快递

  TT: '/static/images/com/icon_tt@2x.png', // 天天快递
  QFKD: '/static/images/com/icon_qf@2x.png', // 全峰快递
  GTO: '/static/images/com/icon_gt@2x.png', // 国通快递
  JT: '/static/images/com/icon_jt@2x.png', // 极兔速递
  YSKD: '/static/images/com/icon_uc@2x.png', // 优速快递
  JD: '/static/images/com/icon_jd@2x.png', // 京东快递
  DBWL: '/static/images/com/icon_db@2x.png', // 德邦快递
  KYSY: '/static/images/com/icon_ky@2x.png', // 跨越速运
  FWSY: '/static/images/com/icon_fw@2x.png', // 丰网速运
  SURE: '/static/images/com/icon_se@2x.png', // 速尔快递
  DNWL: '/static/images/com/icon_dn@2x.png', // 丹鸟物流
  SNWL: '/static/images/com/icon_sn@2x.png', // 苏宁物流
  ZYKD: '/static/images/com/icon_zy@2x.png', // 众邮快递
  YCKY: '/static/images/com/icon_yc@2x.png', // 远成快运
  XFWL: '/static/images/com/icon_xf@2x.png' // 信丰物流
}

export const AFTERSALESTYPES = [
  {
    name: '退回',
    enumKey: 'return',
    enumValue: '退回',
    status: 0,
    selected: false
  },
  {
    name: '催件',
    enumKey: 'reminder',
    enumValue: '催件',
    status: 1,
    selected: false
  },
  {
    name: '改地址/电话',
    enumKey: 'edit',
    enumValue: '改地址/电话',
    status: 2,
    selected: false
  },
  {
    name: '查重量',
    enumKey: 'check_goods_weight',
    enumValue: '查重量',
    status: 3,
    selected: false
  },
  {
    name: '签收未收到',
    enumKey: 'verify_receipt_non_received',
    enumValue: '签收未收到',
    status: 4,
    selected: false
  },
  {
    name: '签收证明',
    enumKey: 'customer_receives_back_order',
    enumValue: '签收证明',
    status: 5,
    selected: false
  },
  {
    name: '派件上门',
    enumKey: 'dispatch_drop_in',
    enumValue: '派件上门',
    status: 6,
    selected: false
  },
  {
    name: '破损短少丢失',
    enumKey: 'claim',
    enumValue: '破损短少丢失',
    status: 7,
    selected: false
  },
  {
    name: '获取取件码',
    enumKey: 'get_pick_up_code',
    enumValue: '获取取件码',
    status: 8,
    selected: false
  }
  // {
  //   name: '其他',
  //   enumKey: 'customer_other_send_site',
  //   enumValue: '其他',
  //   status: 8,
  //   selected: false
  // }
]

export const AFTERSALESSTATUS = [
  // {
  //   enumKey: 'third_created',
  //   enumValue: '已创建',
  //   id: 115,
  //   name: '已创建',
  //   status: 1,
  //   selected: false
  // },
  {
    enumKey: 'third_processing',
    enumValue: '处理中',
    id: 116,
    name: '处理中',
    status: 2,
    selected: false
  },
  {
    enumKey: 'third_finished',
    enumValue: '已完结',
    id: 117,
    name: '已完结',
    status: 3,
    selected: false
  }
]

export const TASKSTEPS = [
  {
    taskName: '已创建',
    orderStatusCode: 'third_created',
    status: 1
  },
  {
    taskName: '处理中',
    orderStatusCode: 'third_processing',
    status: 0
  },
  {
    taskName: '已完结',
    orderStatusCode: 'third_finished',
    status: 0
  }
]

export const PAY_TYPE = {
  SPOT: 'spot', // 现付
  OFFLINEMONTHLY: 'offlineMonthly' // 线下月结
}
// 电子面单类型
export const E_ORDER_TYPE = {
  NORMAL: 1,
  CN: 2,
  JD: 3,
  PROTOCAL: 4,
  PDD: 5,
  DOU_YIN: 6,
  KUAI_SHOU: 7,
  XING_LIAN: 74,
  SHI_PIN_HAO: 8,
  XIAO_HONG_SHU: 9
}
// 增值服务类型
export const SERVICE_TYPE = {
  ZUN_XIANG: 0,
  YOU_XIAN_SONG: 1,
  XING_LIAN: 2,
  DANG_RI_DA: 3,
  XING_LIAN_TONG_CHENG: 4,
  XING_LIAN_WEN_JIAN: 5,
  LENG_LIAN_ZUN_XIANG: 7,
  LENG_LIAN_YOU_XIAN_SONG: 8,
  VIP_ZUN_XIANG: 9,
  BIAO_KUAI: 10,
  TE_KUAI: 11,
  DAI_SHOU: 12,
  DAO_FU: 13,
  BAO_JIA: 14,
  QIAN_DAN_FAN_HUAN: 15,
  YIN_SI: 16,
  T1_COLLECTION: 18,
  T3_COLLECTION: 19,
  DOUYIN_YZD: 20, // 抖音音尊达
  SVC_CHILL: 21,
  SVC_SIGN_TYPE: 22,
  SVC_PAYMENT_TYPE: 23,
  SVC_DELIVERY_TYPE: 24,
  SVC_PRODUCT_TYPE: 25,
  SER_SIGN_CODE: 26 // 密钥签收
}
export const storeShopOrderPlatform = {
  TAO_BAO: 'GPTST2300000080',
  KUAI_SHOU: 'GPCST2300000133',
  DOU_YIN: 'GPD1675934518'
}

export const fullLinkTipsEnum = [
  {
    walletStatus: null,
    tipsLabel: '未开通',
    tipsDisable: false,
    btnDisable: true,
    buySheetTips: '钱包未开通',
    rechangeTips: '钱包未开通'
  },
  { walletStatus: 0, tipsLabel: '', tipsDisable: true, btnDisable: false, buySheetTips: '', rechangeTips: '' },
  {
    walletStatus: 1,
    tipsLabel: '禁用',
    tipsDisable: false,
    btnDisable: true,
    buySheetTips: '钱包已禁用，不可购买面单，请联系网点处理',
    rechangeTips: '钱包已禁用，不可充值，请联系网点处理'
  },
  {
    walletStatus: 2,
    tipsLabel: '封存',
    tipsDisable: false,
    btnDisable: true,
    buySheetTips: '钱包已封存，不可购买面单，请联系网点处理',
    rechangeTips: '钱包已封存，不可充值，请联系网点处理'
  },
  {
    walletStatus: 3,
    tipsLabel: '冻结',
    tipsDisable: false,
    btnDisable: true,
    buySheetTips: '钱包已冻结，不可购买面单，请联系网点处理',
    rechangeTips: '钱包已冻结，不可充值，请联系网点处理'
  },
  {
    walletStatus: -1,
    tipsLabel: '过期',
    tipsDisable: false,
    btnDisable: true,
    buySheetTips: '钱包已过期，不可购买面单，请联系网点处理',
    rechangeTips: '钱包已过期，不可充值，请联系网点处理'
  }
]

export const PAY_TYPE_CHANNEL = {
  WEIXIN: 2, // 汇付微信
  ALIPAY: 7, // 小程序支付宝
  WALLET: 11, // 钱包
  SETTLEMENTMODE: 13, // 线下月结
  PRWALLET: 14 // 预付款钱包
}

export const PAY_TYPE_CHANNEL_OBJ = {
  [PAY_TYPE_CHANNEL.WEIXIN]: {
    name: '微信',
    logo: 'weixin',
    label: PAY_TYPE_CHANNEL.WEIXIN
  },
  [PAY_TYPE_CHANNEL.ALIPAY]: {
    name: '支付宝',
    logo: 'alipay',
    label: PAY_TYPE_CHANNEL.ALIPAY
  },
  [PAY_TYPE_CHANNEL.WALLET]: {
    name: '管家钱包',
    logo: 'wallet',
    label: PAY_TYPE_CHANNEL.WALLET
  },
  [PAY_TYPE_CHANNEL.SETTLEMENTMODE]: {
    name: '线下月结',
    logo: 'settlementMode',
    label: PAY_TYPE_CHANNEL.SETTLEMENTMODE
  },
  [PAY_TYPE_CHANNEL.PRWALLET]: {
    name: '预付款钱包',
    logo: 'prewallet',
    label: PAY_TYPE_CHANNEL.PRWALLET
  }
}

export const abNormalTypes = [
  {
    name: '全部',
    enumKey: '',
    selected: false
  },
  {
    name: '待回复',
    enumKey: '2',
    selected: false
  },
  {
    name: '已回复',
    enumKey: '3',
    selected: false
  }
]

export const SOURCE_ORIGIN_URL = {
  test: 'https://kdgjv39940fat-uni-app-h5-dme.test.ztosys',
  dev: 'https://kdgjv39940dev-uni-app-h5-dme.test.ztosys',
  pro: 'https://yundadan-uniapp-h5.zto.com',
  pre: 'https://yundadan-uniapp-h5.zto.com'
}
