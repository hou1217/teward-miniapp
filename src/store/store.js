/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2024-03-14 12:57:28
 */
import Vue from 'vue'
import Vuex from 'vuex'
// import createLogger from '../plugins/logger'
import * as auth from './auth_modules'
import * as data from './data_modules'
import * as afterSales from './afterSales_modules'
import * as shopVersion from './shopVersion_modules'
import * as basic from './basic_modules'
import * as discountBillActivity from './discountBillActivity/discountBillActivity'

class Modules {
  constructor() {
    this.modules = {}
  }

  addModules(obj) {
    const self = this
    Object.keys(obj).forEach(key => {
      self.modules[key] = obj[key]
    })
  }

  getModules() {
    return this.modules
  }
}

const modules = new Modules()
modules.addModules(auth)
modules.addModules(data)
modules.addModules(afterSales)
modules.addModules(shopVersion)
modules.addModules(basic)
modules.addModules(discountBillActivity)
Vue.use(Vuex)
const debug = process.env.NODE_ENV !== 'production'

// console.log( 'modules', modules.getModules() );
export default new Vuex.Store({
  modules: modules.getModules(),
  strict: debug
  //  plugins: debug ? [createLogger()] : []
})
