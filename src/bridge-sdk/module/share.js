// #ifdef H5
import * as zmini from '@zto/zmini-sdk'
// #endif

export const shareFile = function(params) {
  return new Promise((resolve, reject) => {
    // #ifdef H5
    zmini.call(`GShare.shareFile`, params, (data, error) => {
      if (error) {
        reject(error)
      } else {
        resolve(data)
      }
    })
    // #endif
    // #ifndef H5
    uni.shareFileMessage({
      ...params,
      success(...res) {
        resolve(...res)
      },
      fail(...err) {
        reject(...err)
      }
    })
    // #endif
  })
}
