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
let env = ENV.TEST
// #ifdef H5
const hostname = window && window.location && window.location.hostname ? window.location.hostname : ''
if (hostname === 'yundadan-uniapp-h5.zto.com') {
  env = ENV.PRO
} else if (/^http(s)?:\/\/.*?-uni-app-h5-(?:f.+|dme)\.test\.ztosys\.com$/.test(hostname)) {
  env = ENV.TEST
} else {
  env = ENV.DEV
}
// #endif
exports.env = {
  env
}
