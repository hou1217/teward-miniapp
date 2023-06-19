/**
 * @Description: 提取版本号, 取git分支里的版本号, 写入到package.json
 * @Author dongxu1006
 * Created on 2023/5/15 14:26
 */
const path = require('path')
const fs = require('fs')
const childProcess = require('child_process')

// git当前分支
const branch = childProcess
  .execSync('git rev-parse --abbrev-ref HEAD')
  .toString()
  .replace(/\s+/, '')

let version = branch.match(/[\d.]/g)
if (version) {
  version = version.join('')
  console.log(`根据当前分支提取版本号为：${version || '-'}`)
  const pkgPath = path.join(__dirname, '../../package.json')
  let pkg = fs.readFileSync(pkgPath)
  pkg = JSON.parse(pkg)
  pkg.version = version
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2))
}
