/**
 * @Description: 生成pages.json
 * @Author dongxu1006
 * Created on 2025/1/13 16:15
 */
import fs from 'fs'
import path from 'path'
import config from '../../src/router/index.js'

const OUTPUT_PATH = path.join(__dirname, '../../src/pages.json')

fs.writeFileSync(OUTPUT_PATH, JSON.stringify(config, null, '  '))
