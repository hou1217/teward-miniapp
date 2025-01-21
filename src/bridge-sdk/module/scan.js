// #ifdef H5
import * as zmini from '@zto/zmini-sdk'
// #endif

/**
 * 扫描二维码/条形码
 * @param type 扫描类型 0：二维码/条形码 1：二维码 2：条形码
 * @returns {Promise<unknown>}
 */
export const scanCode = function({ type } = {}) {
  return new Promise((resolve, reject) => {
    // #ifdef H5
    zmini.call(`GScan.scanCode`, { type }, (data, error) => {
      if (error) {
        reject(error)
      } else {
        resolve({
          errMsg: 'scanCode:ok',
          result: data.result
        })
      }
    })
    // #endif
    // #ifndef H5
    uni.scanCode({
      fail: reject,
      success: resolve
    })
    // #endif
  })
}
