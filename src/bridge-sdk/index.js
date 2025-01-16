import Vue from 'vue'
import * as GShare from './module/share'
import * as GScan from './module/scan'
import * as GDownload from './module/download'
import * as GUser from './module/user'

Vue.prototype.$GShare = GShare
Vue.prototype.$GScan = GScan
Vue.prototype.$GDownload = GDownload
Vue.prototype.$GUser = GUser
