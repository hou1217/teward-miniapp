// #ifdef H5
import * as zmini from '@zto/zmini-sdk'
import { env } from '@/config/env'
import { SOURCE_ORIGIN_URL } from '@/constants/constants'
// #endif

export const getUserInfo = function() {
  console.log('GUser getUserInfo ')
  return new Promise((resolve, reject) => {
    // #ifdef H5
    zmini.call(`GUser.getUserInfo`, {}, (data, error) => {
      if (error) {
        reject(error)
      } else {
        resolve(data)
      }
    })
    if (!window) return
    window.addEventListener('message', event => {
      console.log('接口内嵌h5页消息:', event.data, SOURCE_ORIGIN_URL[env.env])
      let originUrl = ''
      if (env && env.env) {
        originUrl = SOURCE_ORIGIN_URL[env.env]
      }
    })

    // #endif
  })
}
