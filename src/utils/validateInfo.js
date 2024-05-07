import { isEmpty } from '@/utils/lang'
import { isMobileOrTel, isMobileOrTelAndVirtualTel } from '@/utils/util'
// 信息是否全空
const isAllEmpty = val => {
  let res = true
  if (!isEmpty(val)) {
    res = !val.name && !val.phone && !val.province && !val.city && !val.district && !val.address
  }
  return res
}
// 信息是否全有 & 信息完整 手机号、0开头固话
const isAllFullS = val => {
  let res = false
  if (!isEmpty(val)) {
    res =
      val.name &&
      val.phone &&
      !!isMobileOrTelAndVirtualTel(val.phone) &&
      val.province &&
      val.city &&
      val.district &&
      Object.keys(val.address).length >= 4
  }
  return res
}

// 信息是否全有 & 信息完整
const isAllFull = val => {
  let res = false
  if (!isEmpty(val)) {
    res =
      val.name &&
      val.phone &&
      !!isMobileOrTel(val.phone) &&
      val.province &&
      val.city &&
      val.district &&
      Object.keys(val.address).length >= 4
  }
  return res
}

export { isAllEmpty, isAllFull, isAllFullS }
