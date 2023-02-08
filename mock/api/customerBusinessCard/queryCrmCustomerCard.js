/**
 * @Description:
 * @Author dongxu1006
 * Created on 2023/1/30 9:31
 */

// eslint-disable-next-line import/no-extraneous-dependencies
const Mock = require('mockjs')

module.exports = {
  url: '/queryCrmCustomerCard',
  method: 'post',
  response: () =>
    Mock.mock({
      status: true,
      statusCode: 0,
      message: '',
      result: {
        crmCustomerName: '@cword(4, 6)',
        crmCustomerCode: '@string(2, 8)',
        crmGrantMobile() {
          return `131${Mock.mock(/\d{8}/)}`
        },
        sheetTotal: 40,
        bannerCo: 'https://img1.baidu.com/it/u=407852637,3650486136&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500',
        shortLinkCode: '@string(8, 8)',
        'sheetCoList|20': [
          {
            companyId: '@string(2, 8)',
            shopName: '@cword(4, 6)',
            eOrderType: '@pick(0, 1, 4)',
            platformIcon: 'https://fscdn.zto.com/fs21/M02/F5/C4/CgRRhWO6TNuARzxHAAAFZUhho64380.png'
          }
        ]
      }
    })
}
