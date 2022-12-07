export function getNumberInputType() {
  return 'digit'
}

export function getPlatform() {
  let res = ''
  // #ifdef MP-WEIXIN
  res = 'weixin'
  // #endif
  // #ifdef MP-BAIDU
  res = 'baidu'
  // #endif
  // #ifdef MP-ALIPAY
  res = 'alipay'
  // #endif
  // #ifdef MP-TOUTIAO
  res = 'toutiao'
  // #endif
  return res
}
