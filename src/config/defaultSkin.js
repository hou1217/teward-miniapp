/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2023-10-24 10:55:25
 */
export function getClientTitleBarInfo() {
  try {
    const info = uni.getSystemInfoSync()
    const rpxRatio = 750 / info.windowWidth
    const statusBarHeight = parseInt(info.statusBarHeight * rpxRatio)
    const titleBarHeight = parseInt(44 * rpxRatio)
    const totalBarHeight = titleBarHeight + statusBarHeight
    return {
      totalBarHeight,
      statusBarHeight,
      titleBarHeight
    }
  } catch (err) {
    return {
      totalBarHeight: 128,
      statusBarHeight: 40,
      titleBarHeight: 88
    }
  }
}

export const clientTitleBarInfo = getClientTitleBarInfo()

export const defaultSkinData = {
  name: '',
  channel: '101,102',
  startTime: '',
  endTime: '',
  whiteList: '', // 白名单
  titleBarInfo: clientTitleBarInfo
  // detail: {}
}
