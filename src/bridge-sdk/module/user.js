// #ifdef H5
import * as zmini from '@zto/zmini-sdk'
import { env } from '@/config/env'
import { SOURCE_ORIGIN_URL } from '@/constants/constants'
// #endif

const isPCPlatForm = () => {
  try {
    let platFormPC = false

    if (!window) return platFormPc
    const windowUrl = window.location.href
    let query = windowUrl ? windowUrl.split('?')[1] : null
    if (query) {
      query = query.split('&')
      query.forEach(element => {
        if (element === 'source=1') {
          platFormPC = true
        }
      })
    }
    return platFormPC
  } catch (err) {
    return false
  }
}

export const getUserInfo = function() {
  console.log('GUser getUserInfo ')
  return new Promise((resolve, reject) => {
    // #ifdef H5
    const isPc = isPCPlatForm()

    if (isPc) {
      debugger
      window.addEventListener('message', event => {
        console.log('接口内嵌h5页消息:', event.data, SOURCE_ORIGIN_URL[env.env])
        let originUrl = ''
        if (env && env.env) {
          originUrl = SOURCE_ORIGIN_URL[env.env]
        }
      })

      resolve({ source: 1, token: '324324324' })
    } else {
      zmini.call(`GUser.getUserInfo`, {}, (data, error) => {
        if (error) {
          reject(error)
        } else {
          resolve(data)
        }
      })
    }

    // #endif
  })
}
