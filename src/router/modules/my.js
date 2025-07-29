export default [
  {
    path: 'reconciliationStatement/index',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      disableScroll: true,
      navigationBarTitleText: '对账账单'
    }
  },
  {
    path: 'customerShippingInvoice/index',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      disableScroll: true,
      navigationBarTitleText: '客户发货账单'
    }
  },
  {
    path: 'returnToOrderResult/index',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '退货下单'
    }
  },
  {
    path: 'returnToOrder/index',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '退货下单'
    }
  },
  {
    path: 'openZtoMiniProgram/index',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '邀请下单'
    }
  },
  {
    path: 'buySheet/createOrder/createOrder',
    style: {
      enablePullDownRefresh: false,
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '面单充值'
    }
  },
  {
    path: 'buySheet/mulCreateOrder/mulCreateOrder',
    style: {
      enablePullDownRefresh: false,
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '面单充值'
    }
  },
  {
    path: 'buySheet/proxyCustomer/proxyCustomer',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '代客充值',
      enablePullDownRefresh: false,
      allowsBounceVertical: 'NO',
      'mp-alipay': { allowsBounceVertical: 'NO' }, // 可选: 取消支付宝和钉钉小程序的iOS回弹 (可配在 'globalStyle')
      backgroundColorTop: '#fff', // iOS APP真机bounce回弹区域颜色
      backgroundColorBottom: '#FFFFFF' // iOS上拉bounce回弹区域的颜色 (与up.bgColor同步)
    }
  },

  {
    path: 'shareDetail/shareDetail',
    h5: true,
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '共享面单明细'
    }
  },
  {
    path: 'shareSearchShop/shareSearchShop',
    h5: true,
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '查询店铺'
    }
  },
  {
    path: 'shareShopSheet/shareShopSheet',
    h5: true,
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '共享店铺面单'
    }
  },
  {
    path: 'shareSheetQrcode/shareSheetQrcode',
    h5: true,
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '共享账号管理'
    }
  },
  {
    path: 'shareSheet/shareSheet',
    h5: true,
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '分享面单'
    }
  },
  {
    path: 'searchShareSheet/searchShareSheet',
    h5: true,
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '共享单号查询'
    }
  },
  {
    path: 'shareSheetList/shareSheetList',
    h5: true,
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '我共享的面单'
    }
  },
  {
    path: 'scanAuthLogin/index',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '授权登录'
    }
  },
  {
    path: 'uploadClaimCertificate/index',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '上传证明'
    }
  },
  {
    path: 'inputNewAddress/index',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '填写新地址'
    }
  },
  {
    path: 'problem-reply/index',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: true,
      navigationBarTitleText: '问题件回复'
    }
  },
  {
    path: 'abNormalList/index',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '我的问题件',
      navigationBarBackgroundColor: '#FFF'
    }
  },
  {
    path: 'workOrderList/index',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF'
    }
  },
  {
    path: 'bigCustomerSubsidyDetail/bigCustomerSubsidyDetail',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '大客户补贴明细',
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF'
    }
  },
  {
    path: 'assignSite/assignSiteDetail',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '指定交件网点'
    }
  },
  {
    path: 'assignSite/siteSelectList',
    style: {
      navigationBarTitleText: '选择网点'
    }
  },
  {
    path: 'assignSite/index',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '指定交件网点'
    }
  },
  {
    path: 'realName/storeShopOrderRealName',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '实名认证'
    }
  },
  {
    path: 'orderCancelReason/index',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '取消订单'
    }
  },
  {
    path: 'goShopSendDetail/index',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '订单详情'
    }
  },
  {
    path: 'recordingOrder/index',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '录单'
    }
  },
  {
    path: 'verificationSendCode/index',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '核销寄件码'
    }
  },
  {
    path: 'goShopSendList/index',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '到店寄',
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF'
    }
  },
  {
    path: 'getRoomNickName/getRoomNickName',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '获取昵称'
    }
  },
  {
    path: 'orderIncrement/orderIncrement',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '增值服务',
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF'
    }
  },
  {
    path: 'feedback/feedback',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '求助反馈'
    }
  },
  {
    path: 'reminder-settings/reminder-settings',
    style: {
      navigationBarTitleText: '提醒设置',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'staffDetail/staffDetail',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '协议快递员详情'
    }
  },
  {
    path: 'submitResult/index',
    style: {}
  },
  {
    path: 'userInfo/userInfo',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '个人信息',
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF'
    }
  },
  {
    path: 'remind-courier/remind-courier',
    style: {
      navigationBarTitleText: '账单管理'
    }
  },
  {
    path: 'switchAccount/switchAccount',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '切换账号'
    }
  },
  {
    path: 'switchMobile/switchMobile',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '更换手机号'
    }
  },
  {
    path: 'bindPhone/bindPhone',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '绑定手机'
    }
  },
  {
    path: 'analysisCheck/analysisCheck',
    style: {
      navigationBarBackgroundColor: '#3b95fa',
      navigationBarTextStyle: 'white',
      navigationBarTitleText: '核对地址',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'agreement-price/index',
    style: {
      navigationBarTitleText: '协议价格表'
    }
  },
  {
    path: 'afterSalesList/index',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '我的售后',
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF'
    }
  },
  {
    path: 'afterSalesDetail/index',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '售后详情',
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF'
    }
  },
  {
    path: 'afterSalesDetail/previewMedia',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '文件',
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF'
    }
  },
  {
    path: 'afterSalesDetail/replySite',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '回复网点',
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF'
    }
  },
  {
    path: 'afterSalesDetail/mediaPlay',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '媒体播放',
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF'
    }
  },
  {
    path: 'batchAfterSale/batchAfterSale',
    style: {
      enablePullDownRefresh: false,
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '批量售后'
    }
  },
  {
    path: 'batchAfterSale/batchAfterSaleResult',
    style: {
      enablePullDownRefresh: false,
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '批量售后'
    }
  },
  {
    path: 'createAfterSale/createAfterSale',
    style: {
      enablePullDownRefresh: false,
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '发起售后'
    }
  },
  {
    path: 'batchAfterSale/saleExplain',
    style: {
      enablePullDownRefresh: false,
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '批量售后'
    }
  },
  {
    path: 'order/order',
    style: {}
  },
  {
    path: 'realName/realName',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '实名认证'
    }
  },
  {
    path: 'realName/doc/doc',
    style: {
      navigationBarTitleText: '《隐私政策协议》',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'addressAnalysis/addressAnalysis',
    style: {
      enablePullDownRefresh: false,
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#F5F8FC',
      navigationBarTitleText: '批量识别地址',
      disableScroll: true
    }
  },
  {
    path: 'applyResult/applyResult',
    style: {
      navigationBarTitleText: '申请协议关系',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'orderRecord/index',
    style: {
      navigationBarTitleText: '打印结果',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'guide/bill-management/index',
    style: {
      navigationBarTitleText: '账单管理',
      backgroundColor: '#fff',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'guide/express-return/index',
    style: {
      navigationBarTitleText: '快递退回',
      backgroundColor: '#fff',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'guide/my-promble/index',
    style: {
      navigationBarTitleText: '我的问题件',
      backgroundColor: '#fff',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'scanCode/scanCode',
    style: {
      navigationBarTitleText: '面单充值',
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'scanCodeRecharge/bind',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '中通快递管家',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'scanCodeRecharge/unRealName',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '中通快递管家',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'scanCodeRecharge/unRechargeable',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '中通快递管家',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'common/orderDetail/orderDetail',
    style: {
      enablePullDownRefresh: false
    }
  },
  {
    path: 'shopVersion/index',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '绑定门店',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'shopVersion/shopVersionList',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '门店信息',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'quickRefund/quickRefund',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '极速理赔',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'quickRefund/signSheet',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '签收依据文件'
    }
  },
  {
    path: 'prepayment/prepayList',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '预付款钱包',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'photoUpdate/photoUpdate',
    style: {}
  },
  {
    path: 'prepayment/bindCustomer',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '绑定客户编码',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'prepayment/useHistory/index',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '预付款使用明细',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'privacyAgree/privacyAgree',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '中通快递隐私政策',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'privacyDisagree/privacyDisagree',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '服务条款及隐私政策',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'returnOrder/index',
    style: {
      enablePullDownRefresh: false,
      disableScroll: true,
      navigationBarBackgroundColor: '#FFF',
      navigationBarTextStyle: 'black',
      navigationStyle: 'custom' // 关键配置
    }
  }
]
