/**
 * @Description:
 * @Author dongxu1006
 * Created on 2023/1/30 10:09
 */
// eslint-disable-next-line import/no-extraneous-dependencies
const Mock = require('mockjs')

module.exports = {
  url: '/queryOfflineSheetSecret',
  method: 'post',
  response: () =>
    Mock.mock({
      status: true,
      statusCode: 0,
      message: '',
      result: '@string(2, 8)'
    })
}
