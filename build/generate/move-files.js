/**
 * @Description: 移动代码文件, 适配一站式打包
 * @Author dongxu1006
 * Created on 2025/1/14 11:15
 */
const fs = require('fs')
const path = require('path')

const INPUT_PATH = path.join(__dirname, '../..')
let OUTPUT_PATH = path.join(__dirname, '../')

const args = process.argv.splice(2) // 从脚本入参里取文件夹名字

OUTPUT_PATH = path.join(OUTPUT_PATH, args[0])
console.log(INPUT_PATH, OUTPUT_PATH)

// 删除除package.json、package-lock.json、node_modules之外的所有文件
fs.readdirSync(OUTPUT_PATH).forEach(function(name) {
  const filePath = path.join(OUTPUT_PATH, name)
  const stat = fs.statSync(filePath)
  if (stat.isDirectory()) {
    if (filePath !== path.join(OUTPUT_PATH, 'node_modules')) {
      fs.rmdirSync(filePath, { recursive: true })
    }
  } else if (
    filePath !== path.join(OUTPUT_PATH, 'package.json') &&
    filePath !== path.join(OUTPUT_PATH, 'package-lock.json')
  ) {
    fs.unlinkSync(filePath)
  }
})

/**
 * 是否是文件夹
 * @param filePath 路径
 * @returns {boolean}
 */
const isDirectory = filePath => {
  try {
    return fs.statSync(filePath).isDirectory()
  } catch (error) {
    return false
  }
}

const excludeList = ['node_modules', 'dist', '.idea', '.git', '.gitignore']

const main = (target, source) => {
  console.log('开始文件复制...')
  const list = fs.readdirSync(source)
  if (isDirectory(target)) {
    fs.mkdirSync(target, { recursive: true })
  }
  const copyFile = (list, target, source) => {
    const result = list.filter(item => {
      // 原始路径是输出路径不处理
      if (path.join(source, item) === OUTPUT_PATH) return false
      // 在忽略列表里的不处理
      return !excludeList.includes(item)
    })
    result.forEach(item => {
      const sourcePath = path.join(source, item) // 原始路径
      const copyPath = path.join(target, item) // 复制的路径

      if (isDirectory(sourcePath)) {
        if (!fs.existsSync(copyPath)) {
          fs.mkdirSync(copyPath)
        }
        const needCopyList = fs.readdirSync(sourcePath)
        copyFile(needCopyList, copyPath, sourcePath)
      } else if (!fs.existsSync(copyPath)) {
        fs.copyFileSync(sourcePath, copyPath)
      }
    })
  }

  copyFile(list, target, source)
  console.log('文件复制完成！')
}

main(OUTPUT_PATH, INPUT_PATH)
