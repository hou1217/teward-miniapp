import STORAGE_KEY from '@/constants/storageKey'
import { defaultSkinData } from '@/config/defaultSkin'

function getLocalSkinData() {
  try {
    const skinData = uni.getStorageSync(STORAGE_KEY.SKIN_DATA)
    if (skinData && skinData.titleBarInfo) {
      return skinData
    }
    return defaultSkinData
  } catch (err) {
    return defaultSkinData
  }
}
export const MUTATION_TYPES = {
  SET_SKIN_DATA: 'set_skin_data'
}
const basicInfo = {
  state: {
    set_skin_data: getLocalSkinData()
  },
  getters: {},

  mutations: {
    [MUTATION_TYPES.SET_SKIN_DATA]: (state, params) => {
      state.set_skin_data = params
    }
  },

  actions: {}
}
export default basicInfo
