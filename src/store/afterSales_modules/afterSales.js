const afterSales = {
  state: {
    salesDetail: {}, // 售后详情
    SET_PROCESSING_ITEM: {} // 图片 音频 视频数据源
  },
  getters: {},

  mutations: {
    SET_SALES_DETAIL(state, data) {
      state.salesDetail = data
    },
    SET_PROCESSING_ITEM(state, data) {
      state.processingItem = data
    }
  },
  actions: {}
}
export default afterSales
