(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/common/orderDetail/orderDetail"],{

/***/ 193:
/*!***************************************************************************************************************************************!*\
  !*** /Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/main.js?{"page":"pages%2Fcommon%2ForderDetail%2ForderDetail"} ***!
  \***************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(createPage) {__webpack_require__(/*! uni-pages */ 5);


var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 4));
var _orderDetail = _interopRequireDefault(__webpack_require__(/*! ./pages/common/orderDetail/orderDetail.vue */ 194));function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };} // @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;createPage(_orderDetail.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["createPage"]))

/***/ }),

/***/ 194:
/*!******************************************************************************************************************!*\
  !*** /Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/pages/common/orderDetail/orderDetail.vue ***!
  \******************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _orderDetail_vue_vue_type_template_id_0e9bbd84_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./orderDetail.vue?vue&type=template&id=0e9bbd84&scoped=true& */ 195);
/* harmony import */ var _orderDetail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./orderDetail.vue?vue&type=script&lang=js& */ 197);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _orderDetail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _orderDetail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _orderDetail_vue_vue_type_style_index_0_id_0e9bbd84_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./orderDetail.vue?vue&type=style&index=0&id=0e9bbd84&scoped=true&lang=scss& */ 199);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 30);

var renderjs





/* normalize component */

var component = Object(_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _orderDetail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _orderDetail_vue_vue_type_template_id_0e9bbd84_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _orderDetail_vue_vue_type_template_id_0e9bbd84_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "0e9bbd84",
  null,
  false,
  _orderDetail_vue_vue_type_template_id_0e9bbd84_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/common/orderDetail/orderDetail.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 195:
/*!*************************************************************************************************************************************************************!*\
  !*** /Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/pages/common/orderDetail/orderDetail.vue?vue&type=template&id=0e9bbd84&scoped=true& ***!
  \*************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_template_id_0e9bbd84_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./orderDetail.vue?vue&type=template&id=0e9bbd84&scoped=true& */ 196);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_template_id_0e9bbd84_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_template_id_0e9bbd84_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_template_id_0e9bbd84_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_template_id_0e9bbd84_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 196:
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!/Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/pages/common/orderDetail/orderDetail.vue?vue&type=template&id=0e9bbd84&scoped=true& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function() {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var m0 =
    _vm.list.billCode && _vm.list.modifyDate
      ? _vm.timeFormat(_vm.list.modifyDate)
      : null
  var g0 = ["Jd", "Pdd", "LuBan", "TaoBao", "YouZan", "KuaiShou"].includes(
    _vm.list.platformId
  )
  var g1 = ["Jd", "Pdd", "LuBan", "TaoBao", "YouZan", "KuaiShou"].includes(
    _vm.list.platformId
  )
  var l0 =
    _vm.billInfo && _vm.billInfo.billCode
      ? _vm.__map(_vm.billInfo.billIncrementDtoList, function(item, __i0__) {
          var $orig = _vm.__get_orig(item)

          var m1 = _vm.getIncrement2(item)
          return {
            $orig: $orig,
            m1: m1
          }
        })
      : null
  var m2 = _vm.list.orderdate ? _vm.timeFormat(_vm.list.orderdate) : null
  var m3 = _vm.list.printdate ? _vm.timeFormat(_vm.list.printdate) : null
  var m4 = !(_vm.list.orderChannel == 3)
    ? _vm.formatOrder(_vm.list.platformId)
    : null
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        m0: m0,
        g0: g0,
        g1: g1,
        l0: l0,
        m2: m2,
        m3: m3,
        m4: m4
      }
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 197:
/*!*******************************************************************************************************************************************!*\
  !*** /Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/pages/common/orderDetail/orderDetail.vue?vue&type=script&lang=js& ***!
  \*******************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./orderDetail.vue?vue&type=script&lang=js& */ 198);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 198:
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!/Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/pages/common/orderDetail/orderDetail.vue?vue&type=script&lang=js& ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;var _regenerator = _interopRequireDefault(__webpack_require__(/*! ./node_modules/@babel/runtime/regenerator */ 10));





























































































































































var _blePrinter = __webpack_require__(/*! ../../../service/blePrinter */ 44);
var _regenerator2 = _interopRequireDefault(__webpack_require__(/*! ../../../libs/regenerator */ 13));
var _service = __webpack_require__(/*! ../../../utils/service */ 9);












var _index = _interopRequireDefault(__webpack_require__(/*! ../../../components/barcode/index */ 115));function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };}function ownKeys(object, enumerableOnly) {var keys = Object.keys(object);if (Object.getOwnPropertySymbols) {var symbols = Object.getOwnPropertySymbols(object);if (enumerableOnly) symbols = symbols.filter(function (sym) {return Object.getOwnPropertyDescriptor(object, sym).enumerable;});keys.push.apply(keys, symbols);}return keys;}function _objectSpread(target) {for (var i = 1; i < arguments.length; i++) {var source = arguments[i] != null ? arguments[i] : {};if (i % 2) {ownKeys(Object(source), true).forEach(function (key) {_defineProperty(target, key, source[key]);});} else if (Object.getOwnPropertyDescriptors) {Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));} else {ownKeys(Object(source)).forEach(function (key) {Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));});}}return target;}function _defineProperty(obj, key, value) {if (key in obj) {Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true });} else {obj[key] = value;}return obj;}function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {try {var info = gen[key](arg);var value = info.value;} catch (error) {reject(error);return;}if (info.done) {resolve(value);} else {Promise.resolve(value).then(_next, _throw);}}function _asyncToGenerator(fn) {return function () {var self = this,args = arguments;return new Promise(function (resolve, reject) {var gen = fn.apply(self, args);function _next(value) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);}function _throw(err) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);}_next(undefined);});};}

var utils = __webpack_require__(/*! ../../../utils/util */ 42);

var app = getApp();var _default =
{
  data: function data() {
    return {
      reel: '/static/pages/images/reel.png',
      foot: '/static/pages/images/foot.jpg',
      edit: '/static/pages/images/edit.png',
      isPrint: false,
      isStay: false,
      isProblem: false,
      decryptList: {},
      noDecryptList: {},
      list: {
        paydate: '',
        shopName: '',
        billCode: '',
        bigpen: false,
        bagPackage: false,
        modifyDate: false,
        sendMan: false,
        sendMobile: false,
        sendPhone: false,
        sendProvince: false,
        sendCity: false,
        sendCounty: false,
        sendAddress: false,
        recMan: false,
        recMobile: false,
        recPhone: false,
        recProvince: false,
        recCity: false,
        recCounty: false,
        recAddress: false,
        collectionMoney: '',
        tid: false,
        expressName: '',
        staffName: '',
        orderdate: false,
        printdate: false,
        orderStatus: 0,
        orderChannel: 0,
        ordersource: 0,
        ordertype: 0 },

      info: null,
      goods: [],
      // 商品信息
      width: 424,
      height: 70,
      incrementList: {
        1: '代收',
        3: '到付',
        6: '保价' },

      incrementList2: {
        0: '尊享',
        1: '优鲜送',
        2: '星联',
        3: '当日达',
        4: '星联同城',
        5: '星联文件',
        7: '冷链尊享',
        8: '冷链优鲜送',
        9: 'VIP尊享',
        10: '标快',
        11: '特快',
        12: '代收',
        13: '到付',
        14: '保价',
        15: '签单返还' },

      orderFromOptions: [
      {
        value: 'TaoBao',
        label: '淘宝' },

      {
        value: 'Jd',
        label: '京东' },

      {
        value: 'Pdd',
        label: '拼多多' },

      {
        value: 'Vdian',
        label: '微店' },

      {
        value: 'YouZan',
        label: '有赞' },

      {
        value: 'JuanPi',
        label: '卷皮' },

      {
        value: 'BeiBei',
        label: '贝贝网' },

      {
        value: 'MoGuJie',
        label: '蘑菇街' },

      {
        value: 'MeiLiShuo',
        label: '美丽说' },

      {
        value: 'Zhe800',
        label: '折800' },

      {
        value: 'YouLiang',
        label: '有量' },

      {
        value: 'Yhd',
        label: '一号店' },

      {
        value: 'Gome',
        label: '国美在线' },

      {
        value: 'KuaiShou',
        label: '快手' },

      {
        value: 'DangDang',
        label: '当当网' },

      {
        value: 'LocalOffline',
        label: '线下' },

      {
        value: 'LuBan',
        label: '抖音' },

      {
        value: 'OpenKDGJ',
        label: '自主对接' }],


      billInfo: {},
      decrypt: {
        rec: false,
        recAddress: false,
        send: false,
        sendAddress: false } };


  },
  /**
      * 生命周期函数--监听页面加载
      */onLoad: function () {var _onLoad = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee(options) {var info, param, _param;return _regenerator.default.wrap(function _callee$(_context) {while (1) {switch (_context.prev = _context.next) {case 0:
              // 待发货订单详情
              if (options.isOrder) {
                uni.setNavigationBarTitle({
                  title: '订单详情' });

                info = JSON.parse(options.info);
                this.setData({
                  info: info,
                  isProblem: false,
                  isStay: options.isOrder === 'true' ? false : true });

              } // 问题件订单详情

              if (options.problemList) {
                uni.setNavigationBarTitle({
                  title: '问题件详情' });

                info = JSON.parse(options.problemList);
                this.setData({
                  isProblem: true });

                param = {
                  shopvalue: info.shopId,
                  billCode: info.billCode,
                  expressNo: info.expressNo };

                this.problemDetail(param);
              }if (!

              this.info) {_context.next = 6;break;}
              _param = {
                shopId: this.info.shopId,
                id: this.info.id };_context.next = 6;return (

                this.orderDetail(_param));case 6:case "end":return _context.stop();}}}, _callee, this);}));function onLoad(_x) {return _onLoad.apply(this, arguments);}return onLoad;}(),


  /**
                                                                                                                                                                                           * 生命周期函数--监听页面显示
                                                                                                                                                                                           */
  onShow: function () {var _onShow = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee2() {return _regenerator.default.wrap(function _callee2$(_context2) {while (1) {switch (_context2.prev = _context2.next) {case 0:
              // 判断是否重新选择了寄件人地址
              if (app.globalData.detailInfo) {
                this.setData({
                  list: app.globalData.detailInfo });

              }case 1:case "end":return _context2.stop();}}}, _callee2, this);}));function onShow() {return _onShow.apply(this, arguments);}return onShow;}(),

  /**
                                                                                                                                                                * 生命周期函数--监听页面隐藏
                                                                                                                                                                */
  onHide: function onHide() {
    if (this.isStay && this.list.ordersource === 0) {
      app.globalData.detailInfo = this.list;
    }
  },
  /**
      * 生命周期函数--监听页面卸载
      */
  onUnload: function onUnload() {
    app.globalData.detailInfo = '';
  },
  methods: {
    timeFormat: function timeFormat(date) {
      return utils.formatTime(new Date(date));
    },
    showOther: function showOther(type) {var _this = this;return _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee3() {var res;return _regenerator.default.wrap(function _callee3$(_context3) {while (1) {switch (_context3.prev = _context3.next) {case 0:if (!(
                JSON.stringify(_this.noDecryptList) !== '{}')) {_context3.next = 5;break;}
                if (type === 'rec') {
                  _this.list.recMan = _this.noDecryptList.recMan;
                  _this.list.recMobile = _this.noDecryptList.recMobile;
                  _this.list.recPhone = _this.noDecryptList.recPhone;
                } else {
                  _this.list[type] = _this.noDecryptList[type];
                }
                _this.decrypt[type] = true;_context3.next = 19;break;case 5:

                uni.showLoading({
                  title: '加载中...',
                  mask: true });_context3.next = 8;return (

                  (0, _service.decryptByOldIdMini)({
                    shopId: _this.list.shopId,
                    orderId: _this.list.id,
                    platformId: _this.list.platformId }));case 8:res = _context3.sent;

                uni.hideLoading();if (
                res.status) {_context3.next = 13;break;}
                uni.showToast({
                  title: res.message,
                  icon: 'none',
                  mask: true,
                  duration: 1000 });return _context3.abrupt("return");case 13:



                _this.noDecryptList.recMan = res.result.name;
                _this.noDecryptList.recMobile = res.result.mobile;
                _this.noDecryptList.recPhone = res.result.phone;
                _this.noDecryptList.recAddress = res.result.address;
                if (type === 'rec') {
                  _this.list.recMan = _this.noDecryptList.recMan;
                  _this.list.recMobile = _this.noDecryptList.recMobile;
                  _this.list.recPhone = _this.noDecryptList.recPhone;
                } else {
                  _this.list[type] = _this.noDecryptList[type];
                }
                _this.decrypt[type] = true;case 19:case "end":return _context3.stop();}}}, _callee3);}))();

    },
    showJd: function showJd(type) {var _this2 = this;return _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee4() {var zbodyContent, childTidsInfo, zBody, getJdSignRes, dataRes;return _regenerator.default.wrap(function _callee4$(_context4) {while (1) {switch (_context4.prev = _context4.next) {case 0:if (!(
                JSON.stringify(_this2.noDecryptList) !== '{}')) {_context4.next = 5;break;}
                if (type === 'rec') {
                  _this2.list.recMan = _this2.noDecryptList.recMan;
                  _this2.list.recMobile = _this2.noDecryptList.recMobile;
                  _this2.list.recPhone = _this2.noDecryptList.recPhone;
                } else {
                  _this2.list[type] = _this2.noDecryptList[type];
                }
                _this2.decrypt[type] = true;_context4.next = 41;break;case 5:

                uni.showLoading({
                  title: '加载中...',
                  mask: true });

                zbodyContent = {
                  orderId: _this2.info.id,
                  shopId: _this2.list.shopId };if (!

                _this2.info.id.indexOf('MG')) {_context4.next = 16;break;}_context4.next = 10;return (
                  (0, _service.selectOrderByMasterIdForMiniApp)({
                    masterId: _this2.info.id,
                    platformId: 'Jd' }));case 10:childTidsInfo = _context4.sent;if (

                childTidsInfo.status) {_context4.next = 15;break;}
                uni.hideLoading();
                uni.showToast({
                  title: childTidsInfo.message,
                  icon: 'none',
                  mask: true,
                  duration: 1000 });return _context4.abrupt("return");case 15:



                if (childTidsInfo.result.length) {
                  zbodyContent.orderId = childTidsInfo.result[0];
                }case 16:


                zBody = [zbodyContent];_context4.next = 19;return (
                  (0, _service.getJdSignForMiniApp)({
                    method: '/order/getSensitiveData',
                    zBody: JSON.stringify(zBody) }));case 19:getJdSignRes = _context4.sent;if (


                getJdSignRes.status) {_context4.next = 24;break;}
                uni.hideLoading();
                uni.showToast({
                  title: getJdSignRes.message,
                  icon: 'none',
                  mask: true,
                  duration: 1000 });return _context4.abrupt("return");case 24:if (



                getJdSignRes.result && getJdSignRes.result.url) {_context4.next = 28;break;}
                uni.hideLoading();
                uni.showToast({
                  title: '解密失败，请稍后重试',
                  icon: 'none',
                  mask: true,
                  duration: 1000 });return _context4.abrupt("return");case 28:_context4.next = 30;return (



                  (0, _service.getJdOrderData)({
                    url: getJdSignRes.result.url,
                    date: getJdSignRes.result.date,
                    nonce: getJdSignRes.result.nonce,
                    Authorization: getJdSignRes.result.authorization,
                    zBody: JSON.stringify(zBody) }));case 30:dataRes = _context4.sent;

                uni.hideLoading();if (
                dataRes.status) {_context4.next = 35;break;}
                uni.showToast({
                  title: '解密失败，请稍后重试',
                  icon: 'none',
                  mask: true,
                  duration: 1000 });return _context4.abrupt("return");case 35:



                _this2.noDecryptList.recMan = dataRes.result[0].recMan;
                _this2.noDecryptList.recMobile = dataRes.result[0].recMobile;
                _this2.noDecryptList.recPhone = dataRes.result[0].recPhone;
                _this2.noDecryptList.recAddress = dataRes.result[0].recAddress;
                if (type === 'rec') {
                  _this2.list.recMan = _this2.noDecryptList.recMan;
                  _this2.list.recMobile = _this2.noDecryptList.recMobile;
                  _this2.list.recPhone = _this2.noDecryptList.recPhone;
                } else {
                  _this2.list[type] = _this2.noDecryptList[type];
                }
                _this2.decrypt[type] = true;case 41:case "end":return _context4.stop();}}}, _callee4);}))();

    },
    showPdd: function showPdd(type) {var _this3 = this;return _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee5() {var tid, pddSign, request_id, res, _tid, _request_id, _pddSign, _res;return _regenerator.default.wrap(function _callee5$(_context5) {while (1) {switch (_context5.prev = _context5.next) {case 0:if (!(
                type === 'rec')) {_context5.next = 29;break;}if (!
                _this3.noDecryptList.recMan) {_context5.next = 8;break;}
                _this3.list.recMan = _this3.noDecryptList.recMan;
                _this3.list.recMobile = _this3.noDecryptList.recMobile;
                _this3.list.recPhone = _this3.noDecryptList.recPhone;
                _this3.decrypt[type] = true;_context5.next = 27;break;case 8:

                tid = _this3.list.tid;
                if (_this3.list.enabled === 3 && (_this3.list.orderStatus !== 7 || _this3.list.orderStatus !== 6 || _this3.list.orderStatus !== 1)) {
                  tid = _this3.list.childTid;
                }_context5.next = 12;return (
                  (0, _service.signPddMethodMini)({
                    zBody: _this3.list.shopId.slice(4) + tid }));case 12:pddSign = _context5.sent;

                request_id = '';
                if (pddSign.status) {
                  request_id = pddSign.result;
                }_context5.next = 17;return (
                  (0, _service.pddReceiverName)({
                    order_sn: tid,
                    request_id: request_id,
                    page_table_id: _this3.list.shopId.slice(4) }));case 17:res = _context5.sent;if (!

                res.error_msg) {_context5.next = 21;break;}
                uni.showToast({
                  title: res.error_msg,
                  icon: 'none',
                  mask: true,
                  duration: 1000 });return _context5.abrupt("return");case 21:



                _this3.noDecryptList.recMan = res.order_info.receiver_name;
                // const phoneRes = await pddReceiverPhone({
                // 	order_sn: tid,
                // 	request_id,
                // 	page_table_id: this.list.shopId.slice(4)
                // });
                _this3.noDecryptList.recMobile = res.order_info.receiver_phone;
                _this3.noDecryptList.recAddress = res.order_info.address;
                _this3.list.recMan = _this3.noDecryptList.recMan;
                _this3.list.recMobile = _this3.noDecryptList.recMobile;
                _this3.decrypt[type] = true;case 27:_context5.next = 52;break;case 29:if (!


                _this3.noDecryptList.recAddress) {_context5.next = 34;break;}
                _this3.list.recAddress = _this3.noDecryptList.recAddress;
                _this3.decrypt[type] = true;_context5.next = 52;break;case 34:

                _tid = _this3.list.tid;
                _request_id = '';
                if (_this3.list.enabled === 3 && (_this3.list.orderStatus !== 7 || _this3.list.orderStatus !== 6 || _this3.list.orderStatus !== 1)) {
                  _tid = _this3.list.childTid;
                }_context5.next = 39;return (
                  (0, _service.signPddMethodMini)({
                    zBody: _this3.list.shopId.slice(4) + _tid }));case 39:_pddSign = _context5.sent;

                if (_pddSign.status) {
                  _request_id = _pddSign.result;
                }_context5.next = 43;return (
                  (0, _service.pddReceiverAddress)({
                    order_sn: _tid,
                    request_id: _request_id,
                    page_table_id: _this3.list.shopId.slice(4) }));case 43:_res = _context5.sent;if (!

                _res.error_msg) {_context5.next = 47;break;}
                uni.showToast({
                  title: _res.error_msg,
                  icon: 'none',
                  mask: true,
                  duration: 1000 });return _context5.abrupt("return");case 47:



                _this3.noDecryptList.recMan = _res.order_info.receiver_name;
                _this3.noDecryptList.recMobile = _res.order_info.receiver_phone;
                _this3.noDecryptList.recAddress = _res.order_info.address;
                _this3.list.recAddress = _this3.noDecryptList.recAddress;
                _this3.decrypt[type] = true;case 52:case "end":return _context5.stop();}}}, _callee5);}))();


    },
    showInfo: function showInfo(type) {
      if (this.list.platformId === 'Pdd') {
        this.showPdd(type);
      } else if (this.list.platformId === 'Jd') {
        this.showJd(type);
      } else {
        this.showOther(type);
      }
    },
    hiddenInfo: function hiddenInfo(type) {
      if (type === 'rec') {
        this.list.recMan = this.decryptList.recMan;
        this.list.recMobile = this.decryptList.recMobile;
        this.list.recPhone = this.decryptList.recPhone;
      } else {
        this.list[type] = this.decryptList[type];
      }
      this.decrypt[type] = false;
    },
    // 订单来源
    formatOrder: function formatOrder(e) {
      var orderFrom = '';

      if (!e) {
        return '';
      }

      this.orderFromOptions.forEach(function (item) {
        if (item.value === e) {
          orderFrom = item.label + '订单';
        }
      });
      return orderFrom;
    },
    getIncrement: function getIncrement(item) {
      if (item.increType === 1 || item.increType === 3 || item.increType === 6) {
        return this.incrementList[item.increType] + '(金额：' + item.money + '）';
      } else {
        return this.incrementList[item.increType];
      }
    },
    getIncrement2: function getIncrement2(item) {
      if (item.increType === 12 || item.increType === 13 || item.increType === 14) {
        return this.incrementList2[item.increType] + '(金额：' + item.increValue + '）';
      } else {
        return this.incrementList2[item.increType];
      }
    },
    // 调用问题件详情接口
    problemDetail: function () {var _problemDetail = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee6(param) {var res;return _regenerator.default.wrap(function _callee6$(_context6) {while (1) {switch (_context6.prev = _context6.next) {case 0:_context6.next = 2;return (
                  (0, _service.selectExceptionBillInfo)(param));case 2:res = _context6.sent;

                if (res.status) {
                  this.setData({
                    list: res.result.waybillInfo,
                    decryptList: res.result.waybillInfo });

                }case 4:case "end":return _context6.stop();}}}, _callee6, this);}));function problemDetail(_x2) {return _problemDetail.apply(this, arguments);}return problemDetail;}(),


    /**
                                                                                                                                                                                          * 获取订单详情数据接口
                                                                                                                                                                                          */
    orderDetail: function () {var _orderDetail = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee7(param) {var _this4 = this;var res, goods, order, DATE, time, message;return _regenerator.default.wrap(function _callee7$(_context7) {while (1) {switch (_context7.prev = _context7.next) {case 0:
                uni.showLoading({
                  title: '加载中...',
                  mask: true });_context7.prev = 1;_context7.next = 4;return (



                  (0, _service.selectOrderInfoV2)(param));case 4:res = _context7.sent;if (!

                res.status) {_context7.next = 13;break;}
                uni.hideLoading();
                goods = res.result.goodsInfo;
                order = res.result.orderInfo;
                DATE = !order.paydate ? order.orderdate : order.paydate;
                time = utils.formatTime(new Date(DATE));
                this.setData(
                {
                  decryptList: _objectSpread({}, order),
                  billInfo: res.result.billInfo || {},
                  list: order,
                  goods: goods,
                  'list.paydate': time,
                  'list.shopName': res.result.shopName },

                function () {
                  if (_this4.list.billCode) {
                    _index.default.barcode('barcode', _this4.list.billCode, _this4.width, _this4.height);
                  }
                });return _context7.abrupt("return");case 13:




                uni.hideLoading();
                message = res.message;

                if (message === '越权操作') {
                  message = '您没查看权限哦';
                }

                utils.showToast(message, '/static/pages/images/info_circle.png');_context7.next = 22;break;case 19:_context7.prev = 19;_context7.t0 = _context7["catch"](1);

                console.warn('获取订单详情：', _context7.t0);case 22:case "end":return _context7.stop();}}}, _callee7, this, [[1, 19]]);}));function orderDetail(_x3) {return _orderDetail.apply(this, arguments);}return orderDetail;}(),



    // 编辑寄件人信息
    editSeedFunc: function editSeedFunc() {
      var id = this.list.id;
      uni.navigateTo({
        url: '../../index/page/send/send?id=' + id });

    },

    //  编辑收件人信息
    editCollectFunc: function editCollectFunc() {
      var list = this.list;
      list = {
        id: list.id,
        name: list.recMan,
        mobile: !list.recMobile ? list.recPhone : list.recMobile,
        province: list.recProvince,
        city: list.recCity,
        country: list.recCounty,
        addr: list.recAddress,
        buyerMessage: list.buyerMessage,
        isDefault: '2' };

      list = JSON.stringify(list);
      uni.navigateTo({
        url: '../../common/edit/edit?editList=' + list + '&detail=true' });

    },

    // 运单跟踪
    trackFunc: function trackFunc() {
      var list = this.list;
      var info = {
        tid: list.tid,
        shopId: list.shopId,
        billCode: list.billCode,
        expressNo: list.expressNo };

      info = JSON.stringify(info);
      uni.navigateTo({
        url: '../tracks/track?info=' + info });

    },

    // 打印
    printFunc: function printFunc() {
      this.setData({
        isPrint: true });

    },

    // 发货
    deliverFunc: function deliverFunc() {
      uni.showToast({
        title: '发货成功',
        icon: 'success',
        duration: 2000 });

    },

    //用户触发确定打印
    printCurrentOrder: function () {var _printCurrentOrder = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee8(data) {var orderIds, param, res, printResult, errorList, printList, i, thisPrintParam, contents, contents0, contents1, current, recAddr, firstRecAddr, secondRecAddr, sendAddr, thirdRecAddr, fourthRecAddr, order, _ble;return _regenerator.default.wrap(function _callee8$(_context8) {while (1) {switch (_context8.prev = _context8.next) {case 0:
                orderIds = new Array();
                orderIds.push(this.list.id); //调用打印接口

                param = {
                  orderIds: orderIds,
                  expressNo: data.detail.expressNo,
                  expressName: data.detail.expressName };_context8.next = 5;return (

                  (0, _service.printOrders)(param));case 5:res = _context8.sent;if (!

                res.status) {_context8.next = 41;break;}
                printResult = res.result;if (!(

                printResult != undefined)) {_context8.next = 39;break;}
                errorList = printResult.errorList;if (!(

                errorList != undefined && errorList.length > 0)) {_context8.next = 14;break;}
                utils.showModal(printResult.errorList[0].message);_context8.next = 39;break;case 14:

                printList = printResult.printEntityList;

                i = 0;case 16:if (!(i < printList.length)) {_context8.next = 37;break;}
                thisPrintParam = printList[i]; //打印区域内容

                contents = thisPrintParam.contents;
                contents0 = contents[0].data;
                contents1 = contents[1].data;
                current = new Date();
                recAddr =
                contents0.recipient.address.province + contents0.recipient.address.city + contents0.recipient.address.district + contents0.recipient.address.detail;
                firstRecAddr = recAddr;
                secondRecAddr = '';

                if (recAddr.length > 19) {
                  firstRecAddr = recAddr.substr(0, 17);
                  secondRecAddr = recAddr.substr(18, recAddr.length - 17);
                }

                sendAddr =
                contents0.sender.address.province + contents0.sender.address.city + contents0.sender.address.district + contents0.sender.address.detail;
                thirdRecAddr = sendAddr;
                fourthRecAddr = '';

                if (recAddr.length > 19) {
                  thirdRecAddr = sendAddr.substr(0, 17);
                  fourthRecAddr = sendAddr.substr(18, recAddr.length - 17);
                }

                order = {
                  billCode: contents0.waybillCode,
                  orderType: contents0.shippingOption.title,
                  goods: contents1.order.goodsTitle,
                  tid: contents1.order.tid,
                  bigPen: contents0.routingInfo.routeCode,
                  packgeName: contents0.routingInfo.consolidation.name,
                  printDate: utils.formatDate(current, '-', 'date'),
                  recMan: contents0.recipient.name,
                  recPhone: contents0.recipient.mobile,
                  recAddress: firstRecAddr,
                  secondRecAddr: secondRecAddr,
                  sendMan: contents0.sender.name,
                  sendPhone: contents0.sender.mobile,
                  sendAddress: thirdRecAddr,
                  fourthRecAddr: fourthRecAddr,
                  printTime: utils.formatDate(current, '-', 'time') };

                _ble = new _blePrinter.BleUtil();_context8.next = 34;return (
                  _ble.print(order));case 34:i++;_context8.next = 16;break;case 37:
                //判断打印机长连接设置是否开启，如果未开启状态 打印完成断开蓝牙连接

                if (!app.globalData.store.getters.keepAlived) {
                  setTimeout(function () {
                    ble.closeBL();
                  }, 6000 * printList.length);
                } //跳转打印成功页面

                uni.redirectTo({
                  url: '../success/success' });case 39:_context8.next = 42;break;case 41:




                utils.showModal(res.result);case 42:case "end":return _context8.stop();}}}, _callee8, this);}));function printCurrentOrder(_x4) {return _printCurrentOrder.apply(this, arguments);}return printCurrentOrder;}(),



    copyValue: function copyValue(value) {
      utils.copyValue(value);
      console.log('占位：函数 copyValue 未声明');
    } } };exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 199:
/*!****************************************************************************************************************************************************************************!*\
  !*** /Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/pages/common/orderDetail/orderDetail.vue?vue&type=style&index=0&id=0e9bbd84&scoped=true&lang=scss& ***!
  \****************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_style_index_0_id_0e9bbd84_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--8-oneOf-1-3!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./orderDetail.vue?vue&type=style&index=0&id=0e9bbd84&scoped=true&lang=scss& */ 200);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_style_index_0_id_0e9bbd84_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_style_index_0_id_0e9bbd84_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_style_index_0_id_0e9bbd84_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_style_index_0_id_0e9bbd84_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_orderDetail_vue_vue_type_style_index_0_id_0e9bbd84_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 200:
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!/Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/pages/common/orderDetail/orderDetail.vue?vue&type=style&index=0&id=0e9bbd84&scoped=true&lang=scss& ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[193,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/common/orderDetail/orderDetail.js.map