import STORAGE_KEY from '@/constants/storageKey'
import { defaultSkinData } from '@/config/defaultSkin'

function getLocalSkinData() {
  try {
    const skinData = uni.getStorageSync(STORAGE_KEY.SKIN_DATA)
    if (skinData && skinData.detail) {
      return skinData
    }
    return defaultSkinData
  } catch (err) {
    return defaultSkinData
  }
}

// 此处可以import api
const Types = {
  SET_USER_INFO: 'userInfo',
  SET_GRAY_MAP: 'grayMap',
  SET_MOBILE: 'mobile',
  SET_SESSION_KEY: 'sessionKey',
  SET_OPEN_ID: 'openID',
  SET_UNION_ID: 'unionID',
  SET_USER_LAST_PRINTER: 'userLastPrinter',
  SET_SELECT_SHEET: 'selectSheet',
  SET_SELECT_ADDRESS: 'selectAddress',
  SET_SELECT_INCREMENT: 'selectIncrement',
  SET_CONNECTED_PRINTER: 'connectedPrinter',
  SET_USER_NAME: 'userName',
  SET_USER_ID: 'userId',
  SET_BIND_SHOP_SWITCH: 'bindShopSwitch',
  SET_KEEP_ALIVED: 'keepAlived',
  SET_X_TOKEN: 'xToken',
  SET_PRINT_TEMPLATE: 'printTemplate',
  SET_SKIN_DATA: 'set_skin_data',
  SET_AUTH_CODE: 'authCode'
}

const state = {
  grayMap: null,
  mobile: null,
  userInfo: null,
  sessionKey: null,
  openID: null,
  unionID: null,
  userLastPrinter: uni.getStorageSync('userLastPrinter') ? uni.getStorageSync('userLastPrinter') : null,
  selectSheet: uni.getStorageSync('selectSheet') ? uni.getStorageSync('selectSheet') : null,
  selectAddress: uni.getStorageSync('selectAddress') ? uni.getStorageSync('selectAddress') : null,
  selectIncrement: uni.getStorageSync('selectIncrement') ? uni.getStorageSync('selectIncrement') : null,
  connectedPrinter: null,
  userName: null,
  userId: null,
  bindShopSwitch: true,
  printTemplate: uni.getStorageSync('selectedTemplate') || null,
  keepAlived: uni.getStorageSync('keepAlived') ? uni.getStorageSync('keepAlived').keepAlived : true,
  set_skin_data: getLocalSkinData(),
  authCode: null
}
const getters = {
  grayMap: state => state.grayMap,
  mobile: state => state.mobile,
  userInfo: state => state.userInfo,
  sessionKey: state => state.sessionKey,
  openID: state => state.openID,
  unionID: state => state.unionID,
  userLastPrinter: state => state.userLastPrinter,
  selectSheet: state => state.selectSheet,
  selectAddress: state => state.selectAddress,
  selectIncrement: state => state.selectIncrement,
  connectedPrinter: state => state.connectedPrinter,
  userName: state => state.userName,
  userId: state => state.userId,
  bindShopSwitch: state => state.bindShopSwitch,
  keepAlived: state => state.keepAlived,
  printTemplate: state => state.printTemplate,
  set_skin_data: state => state.set_skin_data,
  authCode: state => state.authCode
}
const actions = {
  // 获取用户信息
  async setState({ commit, state }, params) {
    Object.keys(params).forEach(item => {
      commit(item, params[item])
    })
  },
  // 清除用户信息
  async clearState({ commit, state }, params) {
    commit(Types.SET_X_TOKEN, null)
    commit(Types.SET_USER_INFO, null)
    commit(Types.SET_GRAY_MAP, null)
    commit(Types.SET_MOBILE, null)
    commit(Types.SET_SESSION_KEY, null)
    commit(Types.SET_OPEN_ID, null)
    commit(Types.SET_UNION_ID, null)
    commit(Types.SET_USER_LAST_PRINTER, null)
    commit(Types.SET_CONNECTED_PRINTER, null)
    commit(Types.SET_USER_NAME, null)
    commit(Types.SET_USER_ID, null)
    commit(Types.SET_BIND_SHOP_SWITCH, null)
    commit(Types.SET_KEEP_ALIVED, null)
    commit(Types.SET_SKIN_DATA, null)
    commit(Types.SET_AUTH_CODE, null)
  }
}
const mutations = {
  [Types.SET_PRINT_TEMPLATE]: (state, params) => {
    state.printTemplate = params
  },
  [Types.SET_X_TOKEN]: (state, params) => {
    state.xToken = params
  },
  [Types.SET_USER_INFO]: (state, params) => {
    state.userInfo = params
  },
  [Types.SET_GRAY_MAP]: (state, params) => {
    state.grayMap = params
  },
  [Types.SET_MOBILE]: (state, params) => {
    state.mobile = params
  },
  [Types.SET_SESSION_KEY]: (state, params) => {
    state.sessionKey = params
  },
  [Types.SET_OPEN_ID]: (state, params) => {
    state.openID = params
  },
  [Types.SET_UNION_ID]: (state, params) => {
    state.unionID = params
  },
  [Types.SET_USER_LAST_PRINTER]: (state, params) => {
    state.userLastPrinter = params
  },
  [Types.SET_SELECT_SHEET]: (state, params) => {
    state.selectSheet = params
  },
  [Types.SET_SELECT_ADDRESS]: (state, params) => {
    state.selectAddress = params
  },
  [Types.SET_SELECT_INCREMENT]: (state, params) => {
    state.selectIncrement = params
  },
  [Types.SET_CONNECTED_PRINTER]: (state, params) => {
    state.connectedPrinter = params
  },
  [Types.SET_USER_NAME]: (state, params) => {
    state.userName = params
  },
  [Types.SET_USER_ID]: (state, params) => {
    state.userId = params
  },
  [Types.SET_BIND_SHOP_SWITCH]: (state, params) => {
    state.bindShopSwitch = params
  },
  [Types.SET_KEEP_ALIVED]: (state, params) => {
    state.keepAlived = params
  },
  [Types.SET_SKIN_DATA]: (state, params) => {
    state.set_skin_data = params
  },
  [Types.SET_AUTH_CODE]: (state, params) => {
    state.authCode = params
  }
}
export default {
  state,
  actions,
  mutations,
  getters
}
