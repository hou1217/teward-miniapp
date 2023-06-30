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
    'no-useless-escape': 0,
    'no-var': 0,
    'vars-on-top': 0,
    'prefer-promise-reject-errors': 0,
    'no-underscore-dangle': 0,
    'no-undef': 0,
    eqeqeq: 0,
    'vue/no-unused-components': 'off',
    'vue/no-use-v-if-with-v-for': 'off',
    'vue/eqeqeq': 'off',
    radix: 0,
    'prettier/prettier': ['warn'],
    'no-console': 'off',
    'vue/no-template-shadow': 'off',
    'no-nested-ternary': 0,
    camelcase: 'off',
    'use-isnan': 2,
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
