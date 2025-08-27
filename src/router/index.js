/**
 * 根据router配置动态生成pages.json文件，首页不需要再配置到第一个，而是通过下方HOME_PATH单独设置
 * modules文件夹里的root是主包，其他文件时分包
 * 配置在原配置的基础上增加三个参数（和path同级）：
 * h5: boolean  默认false, 打包h5时只会打包明确设置h5: true的页面, h5模式下, 固定没有顶部导航栏
 * mp-weixin: boolean  默认true, 打包微信小程序时, 会排除明确设置 mp-weixin: false的页面
 * mp-alipay: boolean  默认true, 打包支付宝小程序时, 会排除明确设置 mp-alipay: false的页面
 */

import RootRouter from './modules/root.js'
import MyRouter from './modules/my.js'
import ActivityRouter from './modules/pagesActivity.js'
import PackageRouter from './modules/pagesPackage.js'
import SafetyRouter from './modules/safety.js'
import PageForeignModuleRouter from './modules/pageForeignModule'
import Plugins from './plugins'

// 支持的平台key
const PLATFORM_KEY = {
  H5: 'h5',
  MP_WEIXIN: 'mp-weixin',
  MP_ALIPAY: 'mp-alipay'
}

// 每个平台的首页
const HOME_PATH = {
  [PLATFORM_KEY.H5]: '',
  [PLATFORM_KEY.MP_WEIXIN]: 'pages/index/index',
  [PLATFORM_KEY.MP_ALIPAY]: 'pages/buySheet/buySheet'
}

/**
 * 根据routes获取最终的pages
 * @param routes
 * @returns {*}
 */
const getPagesByRoutes = routes => {
  if (process.env.UNI_PLATFORM === PLATFORM_KEY.H5) {
    // H5模式下的代码
    routes = routes
      .filter($0 => $0[process.env.UNI_PLATFORM] === true)
      .map(item => ({
        ...item,
        style: {
          ...item.style,
          navigationStyle: 'custom'
        }
      }))
  }
  if ([PLATFORM_KEY.MP_WEIXIN, PLATFORM_KEY.MP_ALIPAY].includes(process.env.UNI_PLATFORM)) {
    // 支付宝/微信小程序模式下的代码
    routes = routes.filter(
      $0 =>
        (PLATFORM_KEY.MP_WEIXIN === process.env.UNI_PLATFORM && $0[process.env.UNI_PLATFORM] !== false) ||
        (PLATFORM_KEY.MP_ALIPAY === process.env.UNI_PLATFORM && $0[process.env.UNI_PLATFORM] !== false)
    )
  }
  return routes.map($0 => {
    try {
      delete $0[PLATFORM_KEY.H5]
      delete $0[PLATFORM_KEY.MP_WEIXIN]
      delete $0[PLATFORM_KEY.MP_ALIPAY]
    } catch (_) {}
    return $0
  })
}

// 生成主包的pages
const pages = getPagesByRoutes(RootRouter)
const index = pages.findIndex($0 => $0.path === HOME_PATH[process.env.UNI_PLATFORM])
if (index !== -1) {
  const item = pages.splice(index, 1)
  pages.unshift(...item)
}

// 生成分包的pages
const subPackages = []
// key 是分包的名字root name, value 是分包的页面
let subs = {
  pagesPackage: PackageRouter,
  pagesActivity: ActivityRouter,
  my: MyRouter,
  pageForeignModule: PageForeignModuleRouter
}
if ([PLATFORM_KEY.MP_WEIXIN].includes(process.env.UNI_PLATFORM)) {
  subs = { ...subs, safety: SafetyRouter }
}
Object.keys(subs).forEach(key => {
  const pages = getPagesByRoutes(subs[key])
  if (pages && pages.length > 0) {
    const plgs = Plugins[key]
    const rt = {
      root: key,
      pages
    }
    if (plgs) rt.plugins = plgs
    subPackages.push(rt)
  }
})

export default {
  pages,
  tabBar: {
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: 'static/images/tab1.png',
        selectedIconPath: 'static/images/tabNow1.png'
      },
      {
        pagePath: 'pages/printing/printing',
        text: '待打印',
        iconPath: 'static/images/tab2.png',
        selectedIconPath: 'static/images/tabNow2.png'
      },
      {
        pagePath: 'pages/printed/printed',
        text: '已打印',
        iconPath: 'static/images/tab3.png',
        selectedIconPath: 'static/images/tabNow3.png'
      },
      {
        pagePath: 'pages/center/center',
        text: '我的',
        iconPath: 'static/images/tab4.png',
        selectedIconPath: 'static/images/tabNow4.png'
      }
    ],
    color: '#999',
    selectedColor: '#0659ee',
    borderStyle: 'white',
    backgroundColor: '#fff'
  },
  easycom: {
    autoscan: true,
    custom: {
      '^z-zto-(.*)': '@/components/z-zto-$1/z-zto-$1.vue',
      'zto-(.*)': '@/components/zto-$1/zto-$1.vue',
      'send-(.*)': '@/components/send-$1/send-$1.vue'
    }
  },
  permission: {
    'scope.userLocation': {
      desc: '将获取您的具体位置信息，更为精准的提供您所在范围内的优质服务'
    }
  },
  navigateToMiniProgramAppIdList: ['wx7ddec43d9d27276a'],
  sitemapLocation: 'sitemap.json',
  globalStyle: {
    backgroundTextStyle: 'dark',
    navigationBarBackgroundColor: '#3b95fa',
    navigationBarTitleText: '中通快递管家',
    navigationBarTextStyle: 'white',
    backgroundColor: '#f5f5f5',
    enablePullDownRefresh: true,
    onReachBottomDistance: 10,
    rpxCalcMaxDeviceWidth: 2000
  },
  subPackages
}
