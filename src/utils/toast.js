import Vue from 'vue'
import ZtoToast from '../components/zto-toast/zto-toast.vue'

// 创建组件构造器
const ToastConstructor = Vue.extend(ZtoToast)
let toastInstance = null

// 获取当前页面实例的根元素
function getCurrentPageEl() {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  return currentPage?.$vm?.$el
}

// 关闭并销毁toast实例
function destroyToast() {
  if (toastInstance) {
    // 触发组件内部关闭逻辑
    if (toastInstance.close) {
      toastInstance.close()
    }

    // 从父节点移除
    const parent = toastInstance.$el?.parentNode
    if (parent && parent.removeChild) {
      parent.removeChild(toastInstance.$el)
    }

    // 销毁实例
    toastInstance.$destroy()
    toastInstance = null
  }
}

// 显示toast的核心方法
function showToast(options = {}) {
  // 先销毁已存在的实例
  destroyToast()

  // 处理参数（支持字符串直接作为message）
  const props = typeof options === 'string' ? { message: options } : { ...options }

  // 创建实例
  toastInstance = new ToastConstructor({
    data: props
  })

  // 挂载组件（非H5环境会自动处理）
  toastInstance.$mount()

  // 获取当前页面根元素并插入
  const pageEl = getCurrentPageEl()
  if (pageEl && pageEl.appendChild) {
    pageEl.appendChild(toastInstance.$el)
  }

  // 调用组件的显示方法
  if (toastInstance.show) {
    toastInstance.show()
  }

  // 返回Promise，支持关闭回调
  return new Promise(resolve => {
    // 监听组件关闭事件
    toastInstance.$once('closed', () => {
      destroyToast()
      resolve()
    })

    // 处理自动关闭
    if (props.duration && props.duration > 0) {
      setTimeout(() => {
        toastInstance.$emit('closed')
      }, props.duration)
    }
  })
}

// 挂载到Vue原型链

// 导出安装函数
export default {
  install(Vue) {
    // 可选：同时全局注册组件，支持在模板中使用
    Vue.prototype.$toast = showToast
  }
}
