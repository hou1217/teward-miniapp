export default [
  {
    path: 'pages/index/index',
    style: {
      enablePullDownRefresh: false,
      navigationBarBackgroundColor: '#FFF',
      navigationBarTextStyle: 'black',
      navigationStyle: 'custom'
    }
  },
  {
    path: 'pages/index/page/banner/banner',
    style: {
      navigationBarTitleText: '协议寄件操作指南'
    }
  },
  {
    path: 'pages/index/page/h5view/h5view',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black'
    }
  },
  {
    path: 'pages/buySheet/buySheet',
    style: {
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '面单充值',
      enablePullDownRefresh: false,
      allowsBounceVertical: 'NO',
      'mp-alipay': { allowsBounceVertical: 'NO' }, // 可选: 取消支付宝和钉钉小程序的iOS回弹 (可配在 'globalStyle')
      backgroundColorTop: '#fff', // iOS APP真机bounce回弹区域颜色
      backgroundColorBottom: '#FFFFFF' // iOS上拉bounce回弹区域的颜色 (与up.bgColor同步)
    },
    h5: true
  },
  {
    path: 'pages/buySheet/createOrder/createOrder',
    style: {
      enablePullDownRefresh: false,
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '面单充值'
    }
  },
  {
    path: 'pages/buySheet/mulCreateOrder/mulCreateOrder',
    style: {
      enablePullDownRefresh: false,
      navigationBarBackgroundColor: '#ffffff',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '面单充值'
    }
  },
  {
    path: 'pages/buySheet/proxyCustomer/proxyCustomer',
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
    path: 'pages/printing/printing',
    style: {
      navigationBarTitleText: '待打印',
      navigationBarBackgroundColor: '#006aff'
    }
  },
  {
    path: 'pages/printed/printed',
    style: {
      navigationBarTitleText: '已打印',
      navigationBarBackgroundColor: '#006aff'
    }
  },
  {
    path: 'pages/center/center',
    style: {
      enablePullDownRefresh: false,
      navigationBarBackgroundColor: '#F2F4F7',
      navigationBarTextStyle: 'black',
      navigationBarTitleText: '我的',
      navigationStyle: 'custom'
    }
  },
  {
    path: 'pages/authorization/authorization',
    style: {
      navigationBarBackgroundColor: '#fff',
      navigationBarTextStyle: 'black',
      enablePullDownRefresh: false
    }
  },
  {
    path: 'pages/index/page/import/import',
    style: {}
  },
  {
    path: 'pages/components/photoUpdate/photoUpdate',
    style: {}
  },
  {
    path: 'pages/index/page/serverStatus/serverStatus',
    style: {
      navigationBarTitleText: '服务动态',
      enablePullDownRefresh: false,
      onReachBottomDistance: 20
    }
  },
  {
    path: 'pages/index/page/scanPrompt/scanPrompt',
    style: {
      enablePullDownRefresh: false,
      navigationBarTitleText: '扫一扫介绍'
    }
  },
  {
    path: 'pages/scanLogin/scanLogin',
    style: {
      navigationBarTitleText: '扫码登录'
    }
  },
  {
    path: 'pages/openH5View/index',
    style: {
      navigationBarBackgroundColor: '#fff',
      navigationBarTextStyle: 'black',
      enablePullDownRefresh: false,
      navigationBarTitleText: ''
    }
  }
]
