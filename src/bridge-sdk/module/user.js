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
  })
}
