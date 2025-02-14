// #ifdef H5
import * as zmini from '@zto/zmini-sdk'
// #endif

/**
 * 获取APP信息
 * @returns {Promise<unknown>}
 */
export const getAppInfo = function() {
  console.log('GSystem getAppInfo ')
  return new Promise((resolve, reject) => {
    // #ifdef H5
    try {
      resolve(zmini.ZApp.info())
    } catch (e) {
      reject(e)
    }
    // #endif
  })
}
