import App from './App';
import Vue from 'vue';

// Api函数polyfill（目前为实验版本，如不需要，可删除！）';
import Polyfill from './polyfill/polyfill';
Polyfill.init();
import store from './store/store.js';
// 全局mixins，用于实现setData等功能，请勿删除！';
import Mixin from './polyfill/mixins';
import dayjs from 'dayjs'
Vue.prototype.$store = store
// #ifndef VUE3
Vue.mixin(Mixin);
Vue.config.productionTip = false;
Vue.filter('dateFormatter', (date, format = 'YYYY-MM-DD') => {
let result = ''
// if (dayjs(date).format('YYYY-MM-DD') === dayjs(new Date()).format('YYYY-MM-DD')) {
//  return '今天'
// }
if (date) {
 result = dayjs(date).format(format)
}
return result
})
App.mpType = 'app';
const app = new Vue({
    ...App
});
app.$mount();
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue';
export function createApp() {
    const app = createSSRApp(App);
    app.mixin(Mixin);
    return {
        app
    };
}
// #endif
