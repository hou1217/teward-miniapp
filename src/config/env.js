/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2023-07-19 21:46:16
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
exports.env = {
  env: ENV.TEST3
}
