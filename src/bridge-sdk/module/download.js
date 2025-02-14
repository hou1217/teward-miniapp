// #ifdef H5
import * as zmini from '@zto/zmini-sdk'
// #endif

/**
 * 下载文件
 * @param url 文件下载地址
 * @param filePath 指定文件下载后存储的路径
 * @param fileName 指定文件下载后文件名
 * @param params 其余参数
 * @returns {Promise<unknown>}
 */
export const downloadFile = function({ url = '', filePath = '', fileName = '', ...params } = {}) {
  console.log('GDownload downloadFile ', url, filePath, fileName, params)
  return new Promise((resolve, reject) => {
    // #ifdef H5
    zmini.call(`GDownload.downloadFile`, { url, fileName }, (data, error) => {
      if (error) {
        reject(error)
      } else {
        resolve({
          fileName: data.fileName,
          filePath: data.filePath
        })
      }
    })
    // #endif
    // #ifndef H5
    uni.downloadFile({
      ...params,
      url,
      filePath,
      fail: reject,
      success: resolve
    })
    // #endif
  })
}
