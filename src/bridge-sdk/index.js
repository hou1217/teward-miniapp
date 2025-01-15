import Vue from 'vue'
import * as GShare from './module/share'
import * as GScan from './module/scan'
import * as GDownload from './module/download'

Vue.prototype.$GShare = GShare
Vue.prototype.$GScan = GScan
Vue.prototype.$GDownload = GDownload
