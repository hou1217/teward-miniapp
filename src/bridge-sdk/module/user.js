// #ifdef H5
import * as zmini from '@zto/zmini-sdk'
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
    // #endif

    // #ifndef H5
    // window.addEventListener('message', event => {
    //   console.log('收到消息:', event.data)

    //   if (event.origin !== 'https://example.com') return
    // })
    // #endif
  })
}
