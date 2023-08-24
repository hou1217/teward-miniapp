// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: 'cloud1-9g7zurn14e4b3648'
  // env: 'kdgj-miniapp-eh-7gp8bvli7b367524' // 管家小号
})

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  switch (event.action) {
    case 'getUrlLink': {
      return getUrlLink(event.url, event.query)
    }
  }

  return 'action not found'
}

async function getUrlLink(url, query) {
  return cloud.openapi.urlscheme.generate({
    jump_wxa: {
      path: url,
      query
    },
    // 如果想不过期则置为 false，并可以存到数据库
    isExpire: false,
    expireType: 0,
    // 2分钟有效期
    expireTime: parseInt(Date.now() / 1000 + 120)
  })
}
