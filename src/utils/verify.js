import store from '@/store/store'

const requestWithRiskControl = func => {
  console.log('requestWithRiskControl===> 1', func)
  return function(...params) {
    console.log('requestWithRiskControl===> 2', params)
    return new Promise((resolve, reject) => {
      const result = func(...params)
      console.log('requestWithRiskControl===> result', result)
      result
        .then(data => {
          console.log('requestWithRiskControl===>', data)
          if (data && data.status_code === 'S888') {
            uni.hideLoading()
            uni.navigateTo({
              url: `/safety/verify/verify`,
              success: res => {
                // 请求结果存储于全局或者store，以项目为准；
                store.commit('SET_CHALLENGE_DATA', data.data)
                console.log('store', store)
                uni.$once('submitStatus', data => {
                  if (data) {
                    console.log('submitStatus====>', func, params)
                    resolve(func(...params))
                  }
                })
              }
            })
          } else {
            resolve(data)
          }
        })
        .catch(e => {
          reject(e)
        })
    })
  }
}

const startVerify = onFinish => {
  uni.navigateTo({
    url: `/safety/verify/verify?trigger=manual`,
    success: res => {
      uni.$once('getVerifyId', data => {
        if (data) {
          // 在这里调用回调函数
          onFinish(data)
        }
      })
    }
  })
}
module.exports = {
  requestWithRiskControl,
  startVerify
}
