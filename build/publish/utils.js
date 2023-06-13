/**
 * @Description: 代码自动上传工具类
 * @Author dongxu1006
 * Created on 2023/5/15 14:08
 */
const packageJson = require('../../package.json')

/**
 * 获取当前版本号
 * @returns {string}
 */
const getCurrentVersion = () => {
  return packageJson.version
}
module.exports = {
  getCurrentVersion
}
