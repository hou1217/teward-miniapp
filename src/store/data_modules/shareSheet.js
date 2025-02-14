const shareSheet = {
  state: {
    selectShop: {},
    selectOtherShop: {}
  },
  getters: {},

  mutations: {
    SET_SELECT_SHOP(state, data) {
      state.selectShop = data
      // state.sheetCheckedAccount = {}
    },
    SET_SELECT_OTHER_SHOP(state, data) {
      state.selectOtherShop = data
    }
  },

  actions: {}
}
export default shareSheet
