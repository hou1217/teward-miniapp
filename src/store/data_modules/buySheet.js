const buySheet = {
  state: {
    siteCheckedAccount: {}, // 选中的合作网点
    sheetCheckedAccount: {}, // 选中的电子面单
    sheetCheckedByMobile: {}, // 选中的电子面单 - 手机号查询
    payPrice: {} // 面单报价
  },
  getters: {},

  mutations: {
    SET_SITE_CHECKED_ACCOUNT(state, data) {
      state.siteCheckedAccount = data
      state.sheetCheckedAccount = {}
    },
    SET_SHEET_CHECKED_ACCOUNT(state, data) {
      state.sheetCheckedAccount = data
    },
    SET_SHEET_CHECKED_BY_MOBILE(state, data) {
      state.sheetCheckedByMobile = data
    },
    SET_PAY_PRICE(state, data) {
      state.payPrice = data
    }
  },

  actions: {}
}
export default buySheet
