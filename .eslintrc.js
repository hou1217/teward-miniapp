module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
    es6: true // 额外支持新的 ES6 全局变量
  },
  plugins: ['prettier'],
  extends: '@zto/eslint-config-zto/js-vue',
  rules: {
    'prettier/prettier': ['warn'],
    'no-console': 'off',
    'vue/no-template-shadow': 'off',
    'no-nested-ternary': 0,
    camelcase: 'off',
    'no-else-return': 2 // 如果if语句里面有return,后面不能跟else语句
  },
  // parser: "vue-eslint-parser",
  parserOptions: {
    parser: 'babel-eslint',
    ecmaVersion: 6 // 支持 ES6 语法
  },
  globals: {
    uni: true,
    getApp: true
  }
}
