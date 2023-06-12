/**
 * @Description:
 * @Author dongxu1006
 * Created on 2023/5/15 13:32
 */

// eslint-disable-next-line import/no-extraneous-dependencies
const ci = require('miniprogram-ci')
const path = require('path')
const { getCurrentVersion } = require('./utils')
;

(async () => {
  const version = getCurrentVersion()
  const project = new ci.Project({
    appid: 'wx68f79cefc696411e',
    type: 'miniProgram',
    projectPath: path.join(__dirname, '../../dist/build/mp-weixin'),
    privateKeyPath: path.join(__dirname, './private.key'),
    ignores: ['node_modules/**/*'],
    setting: {
      ignoreUploadUnusedFiles: true
    }
  })
  const uploadResult = await ci.upload({
    project,
    version,
    // desc: '',
    setting: {
      es6: false,
      es7: false,
      minifyJS: true,
      minifyWXML: true,
      minifyWXSS: true,
      minify: true,
      autoPrefixWXSS: false,
      ignoreUploadUnusedFiles: true
    },
    onProgressUpdate: console.log
  })
  console.log(uploadResult)
})()
