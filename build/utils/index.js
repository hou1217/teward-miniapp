/**
 * @Description: 工具方法
 * @Author dongxu1006
 * Created on 2023/1/19 14:18
 */
const fs = require('fs')
const path = require('path')

/**
 * 遍历文件夹下的文件
 * @param currentDirPath 路径
 * @param isNest 是否嵌套查找子文件夹
 * @param regular 文件名匹配规则
 */
function walkFileSync(currentDirPath, { isNest = false, regular = '' } = {}) {
  const rt = []
  fs.readdirSync(currentDirPath).forEach(function(name) {
    const filePath = path.join(currentDirPath, name)
    const stat = fs.statSync(filePath)
    const checkRegular = filePath => {
      if (!filePath) return false
      const fileName = path.basename(filePath)
      return fileName.match(regular)
    }
    if (stat.isFile()) {
      if (!regular || checkRegular(filePath)) rt.push({ filePath, stat })
    } else if (stat.isDirectory() && isNest) {
      rt.push(...walkFileSync(filePath, { isNest, regular }))
    }
  })
  return rt
}

const chalk = {
  compose(color, fgColor, content) {
    return `\x1b[${color};${fgColor}m${content}\x1b[0m`
  },
  bgWhite(content, fgColor = chalk.CYAN) {
    return this.compose(chalk.BG_WHITE, fgColor, content)
  },
  bgRed(content, fgColor = chalk.WHITE) {
    return this.compose(chalk.BG_RED, fgColor, content)
  },
  bgGreen(content, fgColor = chalk.WHITE) {
    return this.compose(chalk.BG_GREEN, fgColor, content)
  },
  bgYellow(content, fgColor = chalk.WHITE) {
    return this.compose(chalk.BG_YELLOW, fgColor, content)
  },
  bgBlue(content, fgColor = chalk.WHITE) {
    return this.compose(chalk.BG_BLUE, fgColor, content)
  },
  bgMagenta(content, fgColor = chalk.WHITE) {
    return this.compose(chalk.BG_MAGENTA, fgColor, content)
  },
  bgCyan(content, fgColor = chalk.WHITE) {
    return this.compose(chalk.BG_CYAN, fgColor, content)
  },
  bgGray(content, fgColor = chalk.WHITE) {
    return this.compose(chalk.BG_WHITE, fgColor, content)
  }
}
chalk.WHITE = 30
chalk.RED = 31
chalk.GREEN = 32
chalk.YELLOW = 33
chalk.BLUE = 34
chalk.MAGENTA = 35
chalk.CYAN = 36

chalk.BG_WHITE = 40
chalk.BG_RED = 41
chalk.BG_GREEN = 42
chalk.BG_YELLOW = 43
chalk.BG_BLUE = 44
chalk.BG_MAGENTA = 45
chalk.BG_CYAN = 46
chalk.BG_GRAY = 47

module.exports = {
  walkFileSync,
  chalk
}
