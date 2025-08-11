export const menu = {
  tuihui: {
    key: 'tuihui',
    mtjkey: 'tuihui',
    mustLogin: true,
    checkNetwork: false,
    // icon: 'https://fscdn.zto.com/fs41/M03/70/FC/CgRRbWSRG2CAUjB5AAAGmWmB8rI354.png',
    icon: 'https://fscdn.zto.com/fs41/M04/9F/9E/CgRReWY8fXWAaQ07AAAIMtBSilY382.png',
    title: '一键退回',
    detail: '',
    url: '/my/createAfterSale/createAfterSale?afterSale=return',
    guideUrl: '/my/createAfterSale/createAfterSale?afterSale=return',
    oldKey: 'olduser-back',
    eventId: 'home_express_return'
  },
  changeAddress: {
    key: 'changeAddress',
    mtjkey: 'changeAddress',
    mustLogin: true,
    checkNetwork: false,
    // icon: 'https://fscdn.zto.com/fs41/M08/71/44/CgRRbWSRMSWAeQA8AAAH10nRMAE173.png',
    icon: 'https://fscdn.zto.com/fs41/M03/9F/9E/CgRReWY8fXSAZEGqAAAKdKo0QIM879.png',
    title: '改地址/电话',
    detail: '',
    url: '/my/createAfterSale/createAfterSale?afterSale=edit',
    guideUrl: '/my/createAfterSale/createAfterSale?afterSale=edit',
    oldKey: 'changeAddress',
    eventId: 'changeAddress'
  },
  cuijian: {
    key: 'cuijian',
    mtjkey: 'cuijian',
    mustLogin: true,
    checkNetwork: false,
    // icon: 'https://fscdn.zto.com/fs41/M0A/71/45/CgRRbWSRMVaAaDPOAAAGpTWESg8530.png',
    icon: 'https://fscdn.zto.com/fs41/M06/9F/9E/CgRReWY8fXSANzAtAAAJiS3YETU301.png',
    title: '催件',
    detail: '',
    url: '/my/createAfterSale/createAfterSale?afterSale=reminder',
    guideUrl: '/my/createAfterSale/createAfterSale?afterSale=reminder',
    oldKey: 'cuijian',
    eventId: 'cuijian'
  },
  chaWeight: {
    key: 'chaWeight',
    mtjkey: 'chaWeight',
    mustLogin: true,
    checkNetwork: false,
    // icon: 'https://fscdn.zto.com/fs41/M07/E0/44/CgRReWSRMZyASEQPAAAINWaoWPA777.png',
    icon: 'https://fscdn.zto.com/fs41/M03/31/38/CgRRbWY8fXSAfGKsAAAK_IlWnvE295.png',
    title: '查重量',
    detail: '',
    url: '/my/createAfterSale/createAfterSale?afterSale=check_goods_weight',
    guideUrl: '/my/createAfterSale/createAfterSale?afterSale=check_goods_weight',
    oldKey: 'chaWeight',
    eventId: 'chaWeight'
  },
  mutilAfterSales: {
    key: 'mutilAfterSales',
    mtjkey: 'mutilAfterSales',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs41/M02/71/46/CgRRbWSRMceAHjWhAAAEknBhZmA752.png',
    title: '批量售后',
    detail: '',
    url: '/my/batchAfterSale/batchAfterSale',
    guideUrl: '/my/batchAfterSale/batchAfterSale',
    // right: true,
    // rightTips: 'https://fscdn.zto.com/fs41/M0B/86/FF/CgRRbWSafi-AIMwWAAAEjFviijE310.png',
    oldKey: 'mutilAfterSales',
    eventId: 'mutilAfterSales'
  },
  myAfterSales: {
    key: 'myAfterSales',
    mtjkey: 'myAfterSales',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs41/M04/E0/45/CgRReWSRMciAeaxpAAAH4QrtzZk591.png',
    title: '我的售后',
    detail: '',
    url: '/my/afterSalesList/index',
    guideUrl: '/my/afterSalesList/index',
    oldKey: 'myAfterSales',
    eventId: 'myAfterSales'
  },
  wentijian: {
    key: 'wentijian',
    mtjkey: 'wentijian',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs41/M06/71/47/CgRRbWSRMgWAYqUwAAAGXkVm7LA107.png',
    title: '问题件',
    detail: '',
    url: '/my/abNormalList/index',
    guideUrl: '/my/guide/my-promble/index',
    oldKey: 'olduser-problem',
    eventId: 'home_my_promble'
  },
  serviceWorker: {
    key: 'serviceWorker',
    mtjkey: 'serviceWorker',
    mustLogin: true,
    checkNetwork: false,
    // icon: 'https://fscdn.zto.com/fs41/M08/46/46/CgRRbWSAMEyAJkInAAAGS9flj9M078.png',
    icon: 'https://fscdn.zto.com/fs41/M08/31/06/CgRRbWY8fFiAdbi1AAB2U2PF5KU174.png',
    title: '智能售后',
    detail: '',
    url: undefined,
    guideUrl: '',
    oldKey: '',
    right: true,
    rightTips: 'https://fscdn.zto.com/fs41/M0B/F5/FD/CgRReWSafi-AQwy2AAAEsx1bA00534.png',
    eventId: 'service_worker'
  }
}

export const normal = {
  buySheet: {
    key: 'buySheet',
    mtjkey: 'buySheet',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs41/M05/87/00/CgRRbWSafpqAewi_AAAE7_o-Awc240.png',
    title: '面单充值',
    detail: '',
    right: true,
    rightTips: 'https://fscdn.zto.com/fs41/M0B/F5/FD/CgRReWSafi-AQwy2AAAEsx1bA00534.png',
    url: '/pages/buySheet/buySheet',
    eventId: 'home_buySheet'
  },
  kuaidiyuan: {
    key: 'kuaidiyuan',
    mtjkey: 'kuaidiyuan',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs41/M09/E0/4B/CgRReWSRNCCAUgtJAAAFho2k6Zs097.png',
    title: '协议快递员',
    detail: '',
    url: '/pagesPackage/staffList/staffList',
    eventId: 'home_protocolcourier'
  },
  genzong: {
    key: 'genzong',
    mtjkey: 'genzong',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs41/M02/E0/4C/CgRReWSRNF2AEehDAAAF9gwgORU864.png',
    title: '快件跟踪',
    detail: '',
    url: '/pagesPackage/shopOrder/shopOrder',
    eventId: 'home_logistic_view'
  },
  zhangdan: {
    key: 'zhangdan',
    mtjkey: 'zhangdan',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs41/M0A/71/4E/CgRRbWSRNHiAUTl4AAAGKP5ceAQ846.png',
    title: '账单管理',
    detail: '',
    url: '/pagesPackage/bill-management/bill-management',
    guideUrl: '/my/guide/bill-management/index',
    oldKey: 'olduser-bill',
    eventId: 'home_bill_management'
  },
  chakuaidi: {
    key: 'chakuaidi',
    mtjkey: 'chakuaidi',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs41/M05/71/4F/CgRRbWSRNOmAP5B4AAAHqJoAND8489.png',
    title: '查快递',
    detail: '',
    url: '/pagesPackage/phoneSearch/index',
    eventId: 'home_inquiry_express'
  },
  moban: {
    key: 'moban',
    mtjkey: 'moban',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs41/M09/71/50/CgRRbWSRNRmAOI0VAAADa44jJeQ494.png',
    title: '面单模板',
    detail: '',
    url: '/pagesPackage/sheetTemplate/sheetTemplate',
    eventId: 'home_template'
  },
  tifa: {
    key: 'tifa',
    mtjkey: 'tifa',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs41/M07/71/51/CgRRbWSRNW6ATa9MAAAJfhkvuOc189.png',
    title: '停发查询',
    detail: '',
    url: '/pagesPackage/stopAddress/stopAddress',
    eventId: 'stop_Address'
  },
  daodianji: {
    key: 'daodianji',
    mtjkey: 'daodianji',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs8/M01/37/FF/CgRUnWZrr4KAORgvAAAIa1tkzHU990.png',
    title: '到店寄',
    detail: '',
    url: '/my/goShopSendList/index',
    eventId: 'goShopSend'
  },
  miandangongxiang: {
    key: 'miandangongxiang',
    mtjkey: 'miandangongxiang',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/miandangongxiang.png',
    title: '面单共享',
    detail: '',
    url: '/my/shareSheetList/shareSheetList',
    eventId: 'shareSheet'
  },
  tuihuosaomiao: {
    key: 'tuihuosaomiao',
    mtjkey: 'tuihuosaomiao',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/退货扫描/退货扫描@3x.png',
    title: '退货扫描',
    detail: '',
    url: '/my/returnOrder/index',
    eventId: 'toScan'
  },
  kehufahuozhangdan: {
    key: 'kehufahuozhangdan',
    mtjkey: 'kehufahuozhangdan',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/customer-send-bill.png',
    title: '客户发货账单',
    detail: '',
    showNewIcon: true,
    rightTips: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/new.png',
    url: '/my/customerShippingInvoice/index',
    eventId: 'customerShippingInvoice'
  },
  logisticsMonitor: {
    key: 'logisticsMonitor',
    mtjkey: 'logisticsMonitor',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/64669c41b0c549a2a01f51a7a6e4a6a5.png',
    title: '发货物流监控',
    detail: '',
    url: '/pageForeignModule/logisticsMonitor/logisticsMonitor',
    eventId: 'logisticsMonitor',
    right: true,
    rightTips: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/54a1de9fa0ae4e5baa52882cad42a247.png'
  }
}

export const quickList = {
  quickSend: {
    key: 'quickSend',
    title: '快速寄件',
    mustLogin: false,
    detail: '',
    url: '/pagesPackage/newOrder/newOrder',
    imageUrl: 'https://fscdn.zto.com/fs41/M00/14/9E/CgRRbWTtP0yADDTqAAAMCpJv3lI380.png',
    right: true,
    rightTips: 'https://fscdn.zto.com/fs8/M02/FB/82/CgRRcWOWj32AQcrtAAAMF_XEBqY825.png',
    eventId: 'home_quick_send'
  },
  inviteOrders: {
    key: 'inviteOrders',
    mustLogin: true,
    title: '邀请下单',
    detail: '',
    url: '/pagesPackage/invitationPlaceOrder/index',
    imageUrl: 'https://fscdn.zto.com/fs41/M06/14/9D/CgRRbWTtPwOATcToAAALjsn2yOw365.png',
    eventId: 'home_invite_orders'
  },
  sendCode: {
    key: 'sendCode',
    mustLogin: true,
    title: '寄件码',
    detail: '',
    imageUrl: 'https://fscdn.zto.com/fs41/M04/83/37/CgRReWTtPtiANGxZAAAM8WWaoQs477.png',
    url: '/pagesPackage/setSendCode/setSendCode',
    eventId: 'send_code'
  },
  queryOde: {
    key: 'queryOde',
    title: '查件码',
    mustLogin: true,
    detail: '',
    imageUrl: 'https://fscdn.zto.com/fs41/M04/81/5C/CgRReWTsK6KAVXQSAAAKn3TtIAE540.png',
    url: '/pagesPackage/queryCode/queryCode',
    eventId: 'query_ode'
  },
  queryOdeNew: {
    key: 'queryOde',
    title: '查件码',
    mustLogin: true,
    detail: '',
    imageUrl: 'https://fscdn.zto.com/fs41/M04/81/5C/CgRReWTsK6KAVXQSAAAKn3TtIAE540.png',
    url: '/pagesActivity/queryCodeForOther/queryCodeForOther',
    eventId: 'query_ode'
  }
}
