import Vue from 'vue'
import Toast from '../components/zto-toast/zto-toast.vue'

const ToastConstructor = Vue.extend(Toast)
let toastInstance = null
// 存储页面DOM就绪状态（key: 页面唯一标识, value: 是否就绪）
const pageDomReadyStatus = new Map()

// 全局混入：监听页面DOM就绪
Vue.mixin({
  mounted() {
    // 获取页面唯一标识（兼容H5和小程序）
    const pageKey = getPageKey(this)
    if (!pageKey) return

    // 轮询检查$el是否真正存在（解决小程序mounted与DOM不同步问题）
    checkElReady(this, () => {
      pageDomReadyStatus.set(pageKey, true)
      // 插入等待中的toast
      if (this._pendingToast) {
        insertToast(this._pendingToast, this)
        this._pendingToast = null
      }
    })
  },
  beforeDestroy() {
    const pageKey = getPageKey(this)
    if (pageKey) {
      pageDomReadyStatus.delete(pageKey)
    }
  }
})

// 获取页面唯一标识（兼容H5和小程序）
function getPageKey(vm) {
  // 小程序：用页面路由作为标识（getCurrentPages中的route）
  if (uni.getSystemInfoSync().platform !== 'h5') {
    const pages = getCurrentPages()
    const currentPage = pages.find(page => page.$vm === vm)
    return currentPage?.route || null
  }
  // H5：用Vue Router的path作为标识
  return vm.$route?.path || null
}

// 轮询检查$el是否就绪（解决小程序异步渲染问题）
function checkElReady(vm, callback, interval = 30, maxWait = 2000) {
  let timer = null
  let waitTime = 0

  function check() {
    // 直接检查$el是否存在（小程序中$el为虚拟节点对象）
    if (vm.$el && (typeof vm.$el === 'object' || typeof vm.$el === 'string')) {
      clearInterval(timer)
      callback()
    } else {
      waitTime += interval
      if (waitTime >= maxWait) {
        clearInterval(timer)
        console.warn('页面$el生成超时，尝试强制插入')
        callback() // 超时后仍执行回调，避免完全阻塞
      }
    }
  }

  timer = setInterval(check, interval)
  check() // 立即检查一次
}

// 创建toast实例
function createToast(options) {
  if (toastInstance) {
    toastInstance.$destroy()
  }
  toastInstance = new ToastConstructor({
    data: typeof options === 'string' ? { message: options } : options
  })
  toastInstance.$mount()
  return toastInstance
}

// 插入toast到页面DOM
function insertToast(instance, pageVm) {
  if (!pageVm.$el) {
    console.warn('页面$el不存在，降级插入到body')
    // 降级方案：直接插入到body（H5）或当前页面根节点（小程序）
    if (uni.getSystemInfoSync().platform !== 'h5') {
      const pages = getCurrentPages()
      const currentPage = pages[pages.length - 1]
      currentPage.$vm.$el.appendChild(instance.$el)
    } else {
      document.body.appendChild(instance.$el)
    }
    return
  }

  // 正常插入
  if (uni.getSystemInfoSync().platform !== 'h5') {
    pageVm.$el.appendChild(instance.$el)
  } else {
    document.body.appendChild(instance.$el)
  }
  instance.show()
}

// 全局调用方法
function showToast(options) {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]?.$vm
  if (!currentPage) {
    return Promise.reject('无法获取当前页面实例')
  }

  const instance = createToast(options)
  const pageKey = getPageKey(currentPage)
  const isDomReady = pageDomReadyStatus.get(pageKey)

  if (isDomReady) {
    insertToast(instance, currentPage)
  } else {
    currentPage._pendingToast = instance
  }

  return new Promise(resolve => {
    instance.$once('closed', resolve)
  })
}

export default {
  install(Vue) {
    Vue.prototype.$toast = showToast
  }
}
