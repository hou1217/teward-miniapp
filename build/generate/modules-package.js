/**
 * @Description: 生成各模块的package.json文件, 适配一站式打包
 * @Author dongxu1006
 * Created on 2025/1/14 11:15
 */
const fs = require('fs')
const path = require('path')
const { chalk } = require('../utils/index')

const files = ['package.json', 'package-lock.json']
files.forEach(item => {
  const INPUT_PATH = path.join(__dirname, '../..', item)
  const OUTPUT_PATH = path.join(__dirname, '../h5', item)
  try {
    let data = fs.readFileSync(INPUT_PATH, 'utf-8')
    data = JSON.parse(data)
    delete data.version
    if (item === 'package.json') {
      data.scripts = {
        build: 'node ../generate/move-files.js h5 && npm run build:h5',
        'generate:pages': data.scripts['generate:pages'],
        'build:h5': data.scripts['build:h5']
      }
    }
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(data, null, '  '), 'utf-8')
    console.log(chalk.bgGreen(`生成模块${item}成功`))
  } catch (err) {
    console.log(chalk.bgRed(`生成模块${item}失败 [${err.message}]`))
  }
})
