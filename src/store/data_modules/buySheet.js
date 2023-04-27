const buySheet = {
  state: {
    siteCheckedAccount: {}, // 选中的合作网点
    sheetCheckedAccount: {}, // 选中的电子面单 - 合作网点查询
    sheetCheckedByMobile: {}, // 选中的电子面单 - 手机号查询
    payPriceSite: {}, // 面单单价 - 合作网点查询
    payPriceMobile: {} // 面单单价 - 手机号查询
  },
  getters: {},

  mutations: {
    SET_SITE_CHECKED_ACCOUNT(state, data) {
      state.siteCheckedAccount = data
      // state.sheetCheckedAccount = {}
    },
    SET_SHEET_CHECKED_ACCOUNT(state, data) {
      state.sheetCheckedAccount = data
    },
    SET_SHEET_CHECKED_BY_MOBILE(state, data) {
      state.sheetCheckedByMobile = data
    },
    SET_PAY_PRICE_SITE(state, data) {
      state.payPriceSite = data
    },
    SET_PAY_PRICE_MOBILE(state, data) {
      state.payPriceMobile = data
    }
  },

  actions: {}
}
export default buySheet
