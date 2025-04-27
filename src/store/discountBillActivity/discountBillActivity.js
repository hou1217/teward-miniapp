/**
 * @Description: 小微商家活动
 * @Author wangtianyun666
 * Created on 2025/4/27 10:19
 */

import { getDiscountBillActivityApi } from '@/api/discountApi'

const state = {
  // 报名信息
  registrationInformation: undefined
}

const getters = {
  inDiscountBillActivity: state => !!state.registrationInformation,
  registrationInformation: state => state.registrationInformation
}

const mutations = {
  SET_REGISTRATION_INFORMATION: (state, obj) => {
    if (obj) {
      obj.labelToShow = [
        obj.customerName,
        obj.linkManMobile,
        [obj.province, obj.city, obj.district, obj.addressDetail].filter(i => !!i).join('')
      ]
        .filter(i => !!i)
        .join(' ')
    }
    state.registrationInformation = obj
  }
}

const actions = {
  async initDiscountBillActivityInfo({ commit }) {
    try {
      const ret = await getDiscountBillActivityApi()
      commit('SET_REGISTRATION_INFORMATION', ret.result)
    } catch (e) {
      commit('SET_REGISTRATION_INFORMATION', undefined)
      console.error('initDiscountBillActivityInfo error', e)
    }
  },
  clearDiscountBillActivityInfo({ commit }) {
    commit('SET_CONFIG', undefined)
  }
}

export default {
  state,
  getters,
  mutations,
  actions
}
