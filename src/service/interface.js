/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2024-02-01 14:23:10
 */
import { profileGetMiniAppShops } from '../utils/service'
import { showToast } from '../utils/util' // 获取店铺列表

export const getShopsData = async param => {
  const _param = param || {
    shopName: '',
    pageSize: 100,
    pageNumber: 1,
    isEffective: 1
  }

  const array = []
  const arrayId = []
  const data = {
    shopList: array,
    shopIdList: arrayId
  }

  try {
    const res = await profileGetMiniAppShops(_param)

    if (res.status) {
      const list = res.list || []
      // list.unshift({
      //     shopId: '',
      //     isEffective: '1',
      //     shopName: '选择全部'
      // });
      list.forEach((item, i) => {
        if (item.isEffective === '1') {
          array.push(item)
          arrayId.push(item.shopId)
        }
      })
    } else {
      showToast(
        '获取店铺失败',
        'https://fscdn.zto.com/cloudm/dfs1407360564386406401/5f49cc4e199d4b9aa305731f49e7624e.png'
      )
    }
  } catch (err) {
    console.warn('获取店铺列表', err)
  }

  return data
}
