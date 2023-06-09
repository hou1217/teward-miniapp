export const menu = {
  wentijian: {
    key: 'wentijian',
    mtjkey: 'wentijian',
    mustLogin: true,
    checkNetwork: false,
    icon: '/static/pages/images/wentijian.png',
    title: '问题件',
    detail: '',
    url: '/pagesPackage/my-problem/index',
    guideUrl: '/pages/guide/my-promble/index',
    oldKey: 'olduser-problem',
    eventId: 'home_my_promble'
  },
  tuihui: {
    key: 'tuihui',
    mtjkey: 'tuihui',
    mustLogin: true,
    checkNetwork: false,
    icon: '/static/pages/images/tuihui.png',
    title: '一键退回',
    detail: '',
    url: '/pagesPackage/sendBack/index',
    guideUrl: '/pages/guide/express-return/index',
    oldKey: 'olduser-back',
    eventId: 'home_express_return'
  },
  xinxi: {
    key: 'xinxi',
    mtjkey: 'xinxi',
    mustLogin: true,
    checkNetwork: false,
    icon: '/static/pages/images/xinxi.png',
    title: '改收件信息',
    detail: '',
    url: '/pagesPackage/fixReceive/index',
    guideUrl: '/pages/guide/change-info/index',
    oldKey: 'olduser-info',
    eventId: 'home_change_info'
  },
  serviceWorker: {
    key: 'serviceWorker',
    mtjkey: 'serviceWorker',
    mustLogin: true,
    checkNetwork: false,
    icon: 'https://fscdn.zto.com/fs41/M08/46/46/CgRRbWSAMEyAJkInAAAGS9flj9M078.png',
    title: '客服售后',
    detail: '',
    url: '',
    guideUrl: '',
    oldKey: '',
    eventId: 'service_worker'
  }
  // paijian: {
  //   key: 'paijian',
  //   mtjkey: 'paijian',
  //   mustLogin: false,
  //   checkNetwork: false,
  //   icon: '/static/pages/images/paijian.png',
  //   title: '派件上门',
  //   detail: '',
  //   url: '/pagesPackage/my-problem/index',
  //   guideUrl: '/pages/guide/my-promble/index',
  //   oldKey: 'olduser-problem',
  //   eventId: 'home_my_promble'
  // },
  // cuijian: {
  //   key: 'cuijian',
  //   mtjkey: 'cuijian',
  //   mustLogin: false,
  //   checkNetwork: false,
  //   icon: '/static/pages/images/cuijian.png',
  //   title: '快速催件',
  //   detail: '',
  //   url: '/pagesPackage/my-problem/index',
  //   guideUrl: '/pages/guide/my-promble/index',
  //   oldKey: 'olduser-problem',
  //   eventId: 'home_my_promble'
  // },
  // chazhong: {
  //   key: 'chazhong',
  //   mtjkey: 'chazhong',
  //   mustLogin: false,
  //   checkNetwork: false,
  //   icon: '/static/pages/images/chazhong.png',
  //   title: '自助查重',
  //   detail: '',
  //   path: ''
  // }
}

export const normal = {
  kuaidiyuan: {
    key: 'kuaidiyuan',
    mtjkey: 'kuaidiyuan',
    mustLogin: true,
    checkNetwork: false,
    icon: '/static/pages/images/kuaidiyuan.png',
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
    icon: '/static/pages/images/genzong.png',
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
    icon: '/static/pages/images/zhangdan.png',
    title: '账单管理',
    detail: '',
    url: '/pagesPackage/bill-management/bill-management',
    guideUrl: '/pages/guide/bill-management/index',
    oldKey: 'olduser-bill',
    eventId: 'home_bill_management'
  },
  chakuaidi: {
    key: 'chakuaidi',
    mtjkey: 'chakuaidi',
    mustLogin: true,
    checkNetwork: false,
    icon: '/static/pages/images/chakuaidi.png',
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
    icon: '/static/pages/images/moban.png',
    title: '面单模版',
    detail: '',
    url: '/pagesPackage/sheetTemplate/sheetTemplate',
    eventId: 'home_template'
  },
  tifa: {
    key: 'tifa',
    mtjkey: 'tifa',
    mustLogin: true,
    checkNetwork: false,
    icon: '/static/pages/images/tifa.png',
    title: '停发查询',
    detail: '',
    url: '/pagesPackage/stopAddress/stopAddress',
    eventId: 'stop_Address'
  }
}

export const quickList = {
  quickSend: {
    key: 'quickSend',
    title: '快速寄件',
    mustLogin: true,
    detail: '',
    url: '/pagesPackage/newOrder/newOrder',
    imageUrl: '/static/pages/images/jijian.png',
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
    imageUrl: '/static/pages/images/yaoqing.png',
    eventId: 'home_invite_orders'
  },
  sendCode: {
    key: 'sendCode',
    mustLogin: true,
    title: '寄件码',
    detail: '',
    imageUrl: '/static/pages/images/jijianma.png',
    url: '/pagesPackage/setSendCode/setSendCode',
    eventId: 'send_code'
  },
  queryOde: {
    key: 'queryOde',
    title: '查件码',
    mustLogin: true,
    detail: '',
    imageUrl: '/static/pages/images/chajianma.png',
    url: '/pagesPackage/queryCode/queryCode',
    eventId: 'query_ode'
  }
}
