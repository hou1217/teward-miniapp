/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2023-07-20 21:46:16
 */
const ENV = {
  PRO: 'pro',
  PRE: 'pre',
  DEV: 'dev',
  TEST: 'test',
  TEST3: 'test3',
  MOCK: 'mock',
  BASE: 'base'
}
exports.CON_ENV = ENV
// 环境
let env = ENV.TEST3
// #ifdef H5
const origin = window && window.location && window.location.origin ? window.location.origin : ''
if (origin === 'https://yundadan-uniapp-h5.zto.com') {
  env = ENV.PRO
} else if (/^http(s)?:\/\/.*?-uni-app-h5-(?:f.+|dme)\.test\.ztosys\.com$/.test(origin)) {
  env = ENV.TEST
}
// #endif
exports.env = {
  env
}
