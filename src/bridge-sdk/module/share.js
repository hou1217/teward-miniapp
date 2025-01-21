// #ifdef H5
import * as zmini from '@zto/zmini-sdk'
// #endif

/**
 * 分享文件
 * @param filePath 文件地址, 优先级高于fileUrl
 * @param fileUrl 文件网络地址
 * @param fileName 文件名, APP/H5 必传
 * @param params 其余参数
 * @returns {Promise<unknown>}
 */
export const shareFile = function({ filePath = '', fileUrl = '', fileName = '', ...params } = {}) {
  console.log('GShare shareFile ', params)
  return new Promise((resolve, reject) => {
    // #ifdef H5
    zmini.call(`GShare.shareFile`, { filePath, fileName }, (data, error) => {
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
      filePath,
      fileName,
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

/**
 * 分享图片
 * @param filePath 图片路径
 * @param fileName 图片名字
 * @param fileBase64 图片base64
 * @returns {Promise<unknown>}
 */
export const shareImage = function({ filePath, fileName, fileBase64 } = {}) {
  console.log('GShare shareImage ', filePath, fileName, fileBase64)
  return new Promise((resolve, reject) => {
    // #ifdef H5
    zmini.call(`GShare.shareImage`, { imageUrl: filePath || fileBase64 }, (data, error) => {
      if (error) {
        reject(error)
      } else {
        resolve(data)
      }
    })
    // #endif
    // #ifndef H5
    uni.shareFileMessage({
      filePath,
      fileName,
      success: resolve,
      fail: reject
    })
    // #endif
  })
}

/**
 * 分享小程序卡片
 * @param title 标题
 * @param desc 描述
 * @param thumbImageUrl 缩略图URL, 必填
 * @param uniPath 跳转小程序页面路径, 必填
 */
export const shareUMin = function({ title = '', desc = '', thumbImageUrl = '', uniPath = '' } = {}) {
  console.log('GShare shareUMin ', title, desc, thumbImageUrl, uniPath)
  return new Promise((resolve, reject) => {
    // #ifdef H5
    zmini.call(`GShare.shareUMin`, { title, desc, thumbImageUrl, uniPath }, (data, error) => {
      if (error) {
        reject(error)
      } else {
        resolve(data)
      }
    })
    // #endif
  })
}
