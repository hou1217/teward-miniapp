/**
 * @Description: 控制台进度条
 * @Author dongxu1006
 * Created on 2023/1/28 9:25
 */

/**
 * 控制台进度条
 * @param description 进度条的描述
 * @param barLength 进度条宽度(不是总进度)
 * @constructor
 */
function ProgressBar(description = 'Progress', barLength = 25) {
  // 两个基本参数(属性)
  this.description = description // 命令行开头的文字信息
  this.length = barLength // 进度条的长度(单位：字符)，默认设为 25

  // 刷新进度条图案、文字的方法
  this.render = function(opts) {
    const percent = (opts.completed / opts.total).toFixed(4) // 计算进度(子任务的 完成数 除以 总数)
    const cellNum = Math.floor(percent * this.length) // 计算需要多少个 █ 符号来拼凑图案

    // 拼接黑色条
    let cell = ''
    for (let i = 0; i < cellNum; i++) {
      cell += '█'
    }

    // 拼接灰色条
    let empty = ''
    for (let i = 0; i < this.length - cellNum; i++) {
      empty += '░'
    }

    // 拼接最终文本
    const cmdText = `${this.description}: ${cell}${empty} [${opts.completed}/${opts.total}] ${(100 * percent).toFixed(
      2
    )}%`

    // 在单行输出文本
    process.stdout.write(`${cmdText}\r`)
    if (opts.completed === opts.total) process.stdout.write('\n')
  }
}

// 模块导出
module.exports = ProgressBar
