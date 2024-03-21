/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2024-03-14 12:57:28
 */
import { listBoundStoreApi } from '@/api/shopVersion/index'

const shopVersion = {
  state: {
    boundStores: null, // 存储绑定的门店版信息
    isShopeVersionUser: false // 判断是否极速版用户
  },
  getters: {},

  mutations: {
    SET_BOUND_STORES(state, data) {
      state.boundStores = data
    },
    SET_IS_SHOP_VERSION_USER(state, data) {
      state.isShopeVersionUser = data
    }
  },
  actions: {
    // 刷新已绑定门店列表
    GETBOUNDSTORE({ commit }, args) {
      return listBoundStoreApi({ data: args })
    }
  }
}
export default shopVersion
