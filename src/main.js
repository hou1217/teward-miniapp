/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2024-06-04 09:56:52
 */
import App from './App'
import Vue from 'vue'
// #ifdef H5
import VConsole from 'vconsole'
// #endif
import '@/bridge-sdk/index'
import * as urls from '@/config/routerPath'
// Api函数polyfill（目前为实验版本，如不需要，可删除！）';
import Polyfill from './polyfill/polyfill'
Polyfill.init()
import store from './store/store.js'
// 全局mixins，用于实现setData等功能，请勿删除！';
import Mixin from './polyfill/mixins'
import dayjs from 'dayjs'
import { env } from './config/env'
import { formatName } from './utils/menu'
import AES from '@/js_sdk/ar-aes/ar-aes.js'
import { handleUserLogin } from '@/utils/userLogin'
import '@/static/iconfont/iconfont.css'
import '@/utils/FingerprintForWx.js'
const nefWechat = new wx.Fingerprint({
  appId: env.env !== 'pro' ? 'f920f8207f424e88a943bbf57466aad9' : 'a92c8046a6284046b1811d125c578520',
  uploadUrl: env.env !== 'pro' ? 'https://yidun.test.ztosys.com/v1/wxmp/d' : 'https://yidun.zt-express.com/v1/wxmp/d'
})
nefWechat.getToken(
  {
    timeout: 5000
  },
  function(err, data) {
    console.log('nefWechat.getToken===>', err, data)
    if (!err) {
      uni.setStorageSync('x-ys-dt', data)
    }
  }
)
// #ifdef  MP-WEIXIN
wx.eventBus = {
  listeners: {}, // 用于存储事件监听器
  $on(event, callback) {
    // 用于注册事件监听器
    if (!this.listeners[event]) {
      this.listeners[event] = [] // 如果该事件还没有任何监听器，则初始化监听器数组
    }
    this.listeners[event].push(callback) // 将新的监听器添加到数组中
  },
  $emit(event, ...args) {
    // 用于触发事件
    if (this.listeners[event]) {
      // 如果该事件有监听器
      this.listeners[event].forEach(callback => {
        // 则遍历监听器数组
        callback(...args) // 并调用每个监听器，传入参数
      })
    }
  }
}
// #endif
// #ifdef H5
if (env.env !== 'pro') {
  // eslint-disable-next-line no-unused-vars
  const vConsole = new VConsole()
}
// #endif

Vue.prototype.AES = AES.AES
Vue.prototype.$store = store
Vue.prototype.$urls = urls
Vue.prototype.$handleUserLogin = handleUserLogin
const { ZCatUni, zcat } = require('./utils/zcat.uni.min.js')
const REPORT_TO_TEST = true // 汇报到zcat测试环境, 只有在zcat生产环境没有的新功能时才是true
/** 初始化zcat */
// console.log(ENV,'当前环境')
Vue.use(ZCatUni, {
  appKey: REPORT_TO_TEST || env.env === 'pro' ? 'exsteward-uniapp' : 'exsteward-uniapp-test',
  isProd: !REPORT_TO_TEST || env.env === 'pro' ? true : false,
  beforeReport(task, next) {
    const { url, reportType, appKey, api, uid, extra } = task
    if (reportType === 'pv') {
      // 用户可以自行通过url判断该页面属于哪个菜单
      next({
        ...task,
        extra: zcat.merge(extra, {
          menuId: url, // 非必填
          menuFullName: formatName(url),
          map: {
            /**
             * 如果还有其他信息的话可以依次以KV形式填入，例如
             * a: '1',
             * b: '2
             * 不支持多层级形式的填入，例如
             * a: { b: '2'}
             * 多层级的数据或者值为非string类型恐无法使用metabase进行查询！
             * */
          }
        })
      })
    } else {
      next(task)
    }
  }
})
Vue.prototype.$zcat = zcat

// #ifndef VUE3
Vue.mixin(Mixin)
Vue.config.productionTip = false
Vue.filter('dateFormatter', (date, format = 'YYYY-MM-DD') => {
  let result = ''
  // if (dayjs(date).format('YYYY-MM-DD') === dayjs(new Date()).format('YYYY-MM-DD')) {
  //  return '今天'
  // }
  if (date) {
    result = dayjs(date).format(format)
  }
  return result
})
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  app.mixin(Mixin)
  return {
    app
  }
}
// #endif
