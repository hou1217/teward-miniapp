/**
 * @Description: 滥用API检测. 目前用于检测微信小程序滥用API调用, 并给出提示信息
 * @Author dongxu1006
 * Created on 2023/1/19 14:15
 */
const fs = require('fs')
const path = require('path')
const ProgressBar = require('../utils/ProgressBar')
const { walkFileSync, chalk } = require('../utils/index')

const SRC_PATH = path.join(__dirname, '../../src')
const checkApiList = [
  { name: '截屏事件', method: 'onUserCaptureScreen' },
  { name: '设置粘贴板内容', method: 'setClipboardData' },
  { name: '获取粘贴板内容', method: 'getClipboardData' }
]
/**
 * 检查微信小程序
 */

const checkWeiXin = () => {
  console.log('开始检测微信小程序API滥用行为...')
  const pb = new ProgressBar('检测进度', 50)
  const files = walkFileSync(SRC_PATH, { isNest: true, regular: '(\\.js$)|(\\.vue$)' })
  try {
    const rt = {}
    files.forEach(({ filePath }, index) => {
      pb.render({ completed: index + 1, total: files.length })
      let data = fs.readFileSync(filePath, 'utf-8')
      if (data) {
        data = data.replace(/[\r\n\s]/g, '')
        checkApiList
          .map(item => item.method)
          .forEach(item => {
            const uniMethod = `uni.${item}\\(`
            const wxMethod = `wx.${item}\\(`
            const array = rt[item] || []
            rt[item] = array
            if (data.match(uniMethod) || data.match(wxMethod)) {
              array.push(filePath)
            }
          })
      }
    })
    console.log('检测结果如下: ')
    Object.keys(rt).forEach(method => {
      const item = checkApiList.find(item => item.method === method)
      if (!item) return
      console.log(chalk.bgRed(`${item.name} [${item.method}]`))
      const files = rt[method]
      if (files && files.length > 0) {
        files.forEach(p => {
          console.log(p)
        })
      } else {
        console.log('无')
      }
    })
    console.log(chalk.bgYellow('检测完成, 请检查上面文件是否存在API滥用情况。'))
  } catch (e) {
    console.error(e)
  }
}

checkWeiXin()
