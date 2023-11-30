/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2023-10-24 10:55:25
 */
// 去除首尾空格
const filterSpace = str => {
  const reg = /(^\s*)|(\s*$)/g
  return str.replace(reg, '')
}

// 去掉所有空格（前、中间、后 所有有空格）
const filterSpaceAll = str => {
  const reg = /\s+/g
  return String(str).replace(reg, '')
}

// 过滤特殊符号
const filterSpecialSymbol = str => {
  const reg = /[`～*~!@#$%^&*()_\-+=<>?:"{}|,./;'\\[\]·~！@#￥%……&*（）——\-+={}|《》？：“”【】、；‘’，。、]/g
  return str.replace(reg, '')
}

// 过滤emoji表情
const filterEmoji = str => {
  // eslint-disable-next-line
  const reg = /[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF][\u200D|\uFE0F]|[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF]|[0-9|*|#]\uFE0F\u20E3|[0-9|#]\u20E3|[\u203C-\u3299]\uFE0F\u200D|[\u203C-\u3299]\uFE0F|[\u2122-\u2B55]|\u303D|[\A9|\AE]\u3030|\uA9|\uAE|\u3030/gi
  return str.replace(reg, '')
}
// 过滤所有不是数字的值
const filterNoNumber = str => {
  const reg = /[^\d.-]/g
  return str.replace(reg, '')
}

// 只提取汉字
const getChinese = strValue => {
  if (strValue != null && strValue !== '') {
    var reg = /[\u4e00-\u9fa5]/g
    return strValue.match(reg).join('')
  }
  return ''
}

// 去掉汉字
const removeChinese = strValue => {
  if (strValue != null && strValue !== '') {
    var reg = /[\u4e00-\u9fa5]/g
    return strValue.replace(reg, '')
  }
  return ''
}

// 仅允许输入“中文”和“ · ”
const chineseDian = event => {
  const reg = /^([\u4e00-\u9fa5]|[.])*$/
  if (reg.test(event)) {
    return true
  }
  return false
}

export {
  filterNoNumber, // 过滤数字之外的值
  filterSpace, // 去除首尾空格
  filterSpaceAll, // 去掉所有空格
  filterSpecialSymbol, // 过滤特殊符号
  filterEmoji, // 过滤emoji表情
  getChinese, // 只提取汉字
  removeChinese, // 去掉汉字
  chineseDian
}
