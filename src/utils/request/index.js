/**
 * @Description: 网络层底层封装
 * @Author dongxu1006
 * Created on 2023/8/29 10:37
 */

/**
 * 获取UUID
 */
export const getUUID = () =>
  Math.random()
    .toString()
    .slice(2) + Date.now()

export const request = (url, params) =>
  new Promise((resolve, reject) => {
    uni.request({
      url,
      ...params,
      success(res) {
        if (res.statusCode === 401) {
          reject(res)
        } else {
          resolve(res)
        }
      },
      fail(err) {
        reject(err)
      }
    })
  })
