// #ifdef H5
import * as zmini from '@zto/zmini-sdk'
// #endif

/**
 * 扫描二维码/条形码
 * @param params 暂时无用
 * @returns {Promise<unknown>}
 */
export const scanCode = function(params = {}) {
  return new Promise((resolve, reject) => {
    // #ifdef H5
    zmini.call(`ZMScan.scanCode`, params, (data, error) => {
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
