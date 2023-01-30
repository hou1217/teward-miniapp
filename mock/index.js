/*
自动引入api目录下的所有js文件(包含子文件夹, 如果文件内没有配置url, 则以相对于api的相对路径(带/api)作为接口url)
mock文件内数据格式如下：
{
  url: 'xxx',
  method: 'get'/'post'/...,
  response: req => ({...})
}
*/
const path = require('path')
const requireContext = require('require-context')

const mocks = []
const ctxs = requireContext(path.resolve('./mock/api'), true, /\.js$/) // /^((?!(index)|(mock-server)\.js).)*\.js$/

ctxs.keys().forEach(fileName => {
  const obj = ctxs(fileName)
  if (obj.disabled) return
  const url = `/${fileName.replace(/\\/g, '/')}`
  mocks.push({
    timeout: '200-600',
    url: obj.url || `/api${url.substr(0, url.length - 3)}`,
    type: obj.method || 'get',
    response: req => obj.response(req)
  })
})

module.exports = { mocks }
