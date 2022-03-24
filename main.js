import App from './App';
import Vue from 'vue';

// Api函数polyfill（目前为实验版本，如不需要，可删除！）';
import Polyfill from './polyfill/polyfill';
Polyfill.init();
import store from './store/store.js';
// 全局mixins，用于实现setData等功能，请勿删除！';
import Mixin from './polyfill/mixins';
Vue.prototype.$store = store
// #ifndef VUE3
Vue.mixin(Mixin);
Vue.config.productionTip = false;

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
