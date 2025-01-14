/**
 * @Description: 打包脚本主入口, 根据目录名执行不同命令
 * @Author dongxu1006
 * Created on 2025/1/14 13:15
 */
const path = require('path')
const { exec } = require('child_process')

const dirName = path.basename(path.join(__dirname, '..'))

const match = dirName.match(/^JENKINS-(.*)$/i)
const models = { 'uni-app-h5': 'h5', 'uni-app': 'wx' }
const model = models[match && match.length >= 1 ? match[1] : ''] || 'wx'
console.log(`当前打包模式 ${model}`)
let cmd = ''
if (model === 'wx') {
  cmd = 'npm run build:mp-weixin && npm run puiblish-weixin'
} else if (model === 'h5') {
  cmd = 'npm run build:h5'
}
console.log(`准备执行命令 ${cmd}`)
exec(cmd, (error, stdout, stderr) => {
  if (error) {
    console.error(`执行的错误: ${error}`)
    return
  }
  console.log(`stdout: ${stdout}`)
  if (stderr) {
    console.log(`stderr: ${stderr}`)
  }
})
