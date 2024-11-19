/*
 * @Descripttion: 面单充值
 * @Author: huahongbo
 * @Date: 2023-09-26 18:36:21
 */
import { ENV_CONFIG } from '@/config/system'
import { invokeAuthenticate, invokeAuthenticateMore, invokePermitNoOpenid } from '@/utils/service'

// 地址解析
export const batchAnalysisAddressEnhancedApi = params => {
  params.grayKey = 'order'
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/batchAnalysisAddressEnhanced`, { data: params }, '1')
}
// 填写收件地址
export const addAddressApi = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addOrUpdateActivityAddress`, { data: params }, '1')
}

export const scanQrcode = params => {
  return invokePermitNoOpenid(`${ENV_CONFIG.baseUrl}/scanQrcode`, { data: params }, '', '1')
}
// 开放平台二维码-扫码回传
export const authQrcode = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/authQrcode`, { data: params }, '1')
}

// 地址簿添加/修改
export const addOrUpdateAddress = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/addOrUpdateAddress`, { data: params }, '1')
}

// 地址簿批量删除
export const deleteAddressList = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/deleteAddressList`, { data: params }, '1')
}

// 地址簿翻页
export const pageAddress = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/pageAddress`, { data: params }, '1')
}

// 小程序停发地址最大导出数量
export const limitAddressExportMaxCount = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/limitAddressExportMaxCount`, { data: params }, '1')
}
// 小程序停发地址图片url获取
export const getMiniFileUrl = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/getMiniFileUrl`, { data: params }, '1')
}

// 小程序中通停发导出图片
export const exportMiniStopArea = params => {
  return invokeAuthenticate(`${ENV_CONFIG.baseUrl}/exportMiniStopArea`, { data: params }, '1')
}

// 牛羊肉
export const queryPackageApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/queryPackage`, { data: params }, '1')
}

// 获取apollo配置
export const grayOtherApi = params => {
  return invokeAuthenticateMore(`${ENV_CONFIG.baseUrl}/gray`, { data: params }, '1')
}
// 获取系统信息，判断是否支持蓝牙

export const loadSystemInfo = app => {
  uni.getSystemInfo({
    success: res => {
      // console.log('获取系统信息成功', res)
      const system = res.system.toUpperCase()
      app.globalData.userSystem = system
      app.globalData.supportBlue = uni.canIUse('openBluetoothAdapter')
    }
  })
}

export const loadRegionData = () => {
  invokePermitNoOpenid('https://platformapi.zto.com/get/basearea', { data: {} }, 'get')
    .then(res => {
      handleRegionData(res.result)
    })
    .catch(err => {
      invokePermitNoOpenid('https://platform.zto.com/get/basearea', { data: {} }, 'get').then(res => {
        handleRegionData(res.result)
      })
    })
}

export const handleRegionData = data => {
  data.forEach((item, i) => {
    if (item.text == '海外') {
      data.splice(i, 1)
    }

    if (item.text == '澳门特别行政区') {
      data[i] = {
        largeArea: '港澳台',
        children: [
          {
            text: '澳门半岛',
            value: 820100,
            children: [
              {
                text: '澳门半岛',
                value: 820100,
                children: []
              }
            ]
          },
          {
            text: '离岛',
            value: 820200,
            children: [
              {
                text: '离岛',
                value: 820200,
                children: []
              }
            ]
          }
        ],
        text: '澳门特别行政区',
        value: 820000
      }
    }
  })
  uni.setStorageSync('region', data)
}
