(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/newAddress/newAddress"],{

/***/ 417:
/*!***************************************************************************************!*\
  !*** D:/产品三部/keeping-mini-uni_uni/main.js?{"page":"pages%2FnewAddress%2FnewAddress"} ***!
  \***************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(createPage) {__webpack_require__(/*! uni-pages */ 5);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 3));
var _newAddress = _interopRequireDefault(__webpack_require__(/*! ./pages/newAddress/newAddress.vue */ 418));function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };}wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_newAddress.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["createPage"]))

/***/ }),

/***/ 418:
/*!********************************************************************!*\
  !*** D:/产品三部/keeping-mini-uni_uni/pages/newAddress/newAddress.vue ***!
  \********************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _newAddress_vue_vue_type_template_id_76e1f274___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./newAddress.vue?vue&type=template&id=76e1f274& */ 419);
/* harmony import */ var _newAddress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./newAddress.vue?vue&type=script&lang=js& */ 421);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _newAddress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _newAddress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _newAddress_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./newAddress.vue?vue&type=style&index=0&lang=css& */ 423);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 26);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _newAddress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _newAddress_vue_vue_type_template_id_76e1f274___WEBPACK_IMPORTED_MODULE_0__["render"],
  _newAddress_vue_vue_type_template_id_76e1f274___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _newAddress_vue_vue_type_template_id_76e1f274___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/newAddress/newAddress.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 419:
/*!***************************************************************************************************!*\
  !*** D:/产品三部/keeping-mini-uni_uni/pages/newAddress/newAddress.vue?vue&type=template&id=76e1f274& ***!
  \***************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_template_id_76e1f274___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./newAddress.vue?vue&type=template&id=76e1f274& */ 420);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_template_id_76e1f274___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_template_id_76e1f274___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_template_id_76e1f274___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_template_id_76e1f274___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 420:
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/产品三部/keeping-mini-uni_uni/pages/newAddress/newAddress.vue?vue&type=template&id=76e1f274& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    region: function() {
      return __webpack_require__.e(/*! import() | components/region/region */ "components/region/region").then(__webpack_require__.bind(null, /*! @/components/region/region.vue */ 931))
    }
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function() {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 421:
/*!*********************************************************************************************!*\
  !*** D:/产品三部/keeping-mini-uni_uni/pages/newAddress/newAddress.vue?vue&type=script&lang=js& ***!
  \*********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./newAddress.vue?vue&type=script&lang=js& */ 422);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 422:
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/产品三部/keeping-mini-uni_uni/pages/newAddress/newAddress.vue?vue&type=script&lang=js& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;var _regenerator = _interopRequireDefault(__webpack_require__(/*! ./node_modules/@babel/runtime/regenerator */ 10));





































































































































































































var _regenerator2 = _interopRequireDefault(__webpack_require__(/*! ../../libs/regenerator */ 13));
var _service = __webpack_require__(/*! ../../utils/service */ 9);
var _util = __webpack_require__(/*! ../../utils/util */ 36);function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };}function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {try {var info = gen[key](arg);var value = info.value;} catch (error) {reject(error);return;}if (info.done) {resolve(value);} else {Promise.resolve(value).then(_next, _throw);}}function _asyncToGenerator(fn) {return function () {var self = this,args = arguments;return new Promise(function (resolve, reject) {var gen = fn.apply(self, args);function _next(value) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);}function _throw(err) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);}_next(undefined);});};}function ownKeys(object, enumerableOnly) {var keys = Object.keys(object);if (Object.getOwnPropertySymbols) {var symbols = Object.getOwnPropertySymbols(object);if (enumerableOnly) symbols = symbols.filter(function (sym) {return Object.getOwnPropertyDescriptor(object, sym).enumerable;});keys.push.apply(keys, symbols);}return keys;}function _objectSpread(target) {for (var i = 1; i < arguments.length; i++) {var source = arguments[i] != null ? arguments[i] : {};if (i % 2) {ownKeys(Object(source), true).forEach(function (key) {_defineProperty(target, key, source[key]);});} else if (Object.getOwnPropertyDescriptors) {Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));} else {ownKeys(Object(source)).forEach(function (key) {Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));});}}return target;}function _defineProperty(obj, key, value) {if (key in obj) {Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true });} else {obj[key] = value;}return obj;}var vanPopup = function vanPopup() {__webpack_require__.e(/*! require.ensure | components/popup/index */ "components/popup/index").then((function () {return resolve(__webpack_require__(/*! ../../components/popup/index */ 838));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var region = function region() {__webpack_require__.e(/*! require.ensure | components/region/region */ "components/region/region").then((function () {return resolve(__webpack_require__(/*! ../../components/region/region */ 931));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var iIcon = function iIcon() {__webpack_require__.e(/*! require.ensure | components/icon/index */ "components/icon/index").then((function () {return resolve(__webpack_require__(/*! @/components/icon/index */ 924));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};
var app = getApp();var _default =
{
  components: {
    vanPopup: vanPopup,
    region: region,
    iIcon: iIcon },

  data: function data() {
    return {
      /**
              * 页面模式：
              * 1-编辑寄件人，2-编辑收件人，3-添加收件人，
              * 4-新建寄件人地址簿，5-新建收件人地址簿，6-编辑寄件人地址簿，
              * 7-编辑收件人地址簿，8-智能填写编辑，9-从编辑订单过来编辑寄件人
              */
      mode: null,

      /**
                   * 2-编辑收件人->收件人的索引，6-编辑寄件人地址簿 -> map的key + value数组的索引，
                   * 7-编辑收件人地址簿 -> map的key + value数组的索引
                   */
      index: null,

      /**
                    * 传递过来的地址信息
                    */
      address: {
        name: '',
        phone: '',
        province: '',
        city: '',
        district: '',
        address: '',
        sendAddress: '',
        sendCity: '',
        sendCounty: '',
        sendMan: '',
        sendMobile: '',
        sendProvince: '' },


      /**
                             * 省市区选择器的值
                             */
      region: '请选择省-市-区',

      /**
                           * 用户输入的智能填写
                           */
      intellAddress: '',

      /**
                          * 地址识别说明是否可见
                          */
      explainVisible: false,

      /**
                              * 省市区选择是否可见
                              */
      regionVisible: false,

      /**
                             * 是否可以确认
                             */
      canConfirm: false,

      /**
                          * 是否保存到地址簿
                          */
      saveAddress: false,

      /**
                           * 是否第一次填写寄件人地址
                           */
      isFirst: false,

      /**
                       * 姓名错误提示
                       */
      nameErrorTip: null,

      /**
                           * 手机号错误提示
                           */
      phoneErrorTip: null,

      /**
                            * 省市区错误提示
                            */
      regionErrorTip: null,

      // 授权弹窗
      authVisible: false,

      // 是否登录授权
      isLogin: false,

      // 寄件码下单地址类型 1 是添加寄件地址 2 是编辑寄件地址 3是添加收件地址 4是编辑收件地址
      addressType: null,

      hasSendAddress: false,
      sendAddress: {},
      hasReceiveAddress: false,
      receiveAddress: {},
      send: '',
      receive: '',
      nameLabel: '',
      phoneLabel: '',
      addressLabel: '' };

  },
  /**
      * 生命周期函数--监听页面加载
      */
  onLoad: function onLoad(options) {var _this = this;
    console.log(options);
    this.setData(
    {
      mode: parseInt(options.mode),
      index: options.index ? options.index : null,
      address: options.address ? JSON.parse(decodeURIComponent(options.address)) : {},
      intellAddress: options.intellAddress ? JSON.parse(decodeURIComponent(options.intellAddress)) : '',
      isFirst: !uni.getStorageSync('firstNewAddress'),
      addressType: parseInt(options.addressType) },

    function () {
      var mode = _this.mode;
      var address = _this.address; // 设置标题

      switch (mode) {
        case 1:
          uni.setNavigationBarTitle({
            title: '填写寄件人' });

          _this.setData({
            saveAddress: _this.isFirst });

          break;

        case 2:
          uni.setNavigationBarTitle({
            title: '编辑收件人' });

          break;

        case 3:
          uni.setNavigationBarTitle({
            title: '添加收件人' });


          if (_this.intellAddress) {
            _this.intellAnalysis();
          }

          break;

        case 4:
          uni.setNavigationBarTitle({
            title: '新建寄件人地址' });

          break;

        case 5:
          uni.setNavigationBarTitle({
            title: '新建收件人地址' });

          break;

        case 6:
          uni.setNavigationBarTitle({
            title: '编辑寄件人地址' });

          _this.setData({
            saveAddress: _this.address.isDefault });

          break;

        case 7:
          uni.setNavigationBarTitle({
            title: '编辑收件人地址' });

          break;

        case 8:
          uni.setNavigationBarTitle({
            title: '核对地址' });


          if (_this.intellAddress) {
            _this.intellAnalysis();
          }

          break;

        case 9:
          uni.setNavigationBarTitle({
            title: '编辑寄件人地址' });

          break;

        default:
          break;}
      // 获取 region 组件

      // this.region = this.$mp.page.selectComponent('#region'); // 初始化 regionText 的值

      _this.setData({
        region: address.province && address.city && address.district ? "".concat(address.province, "-").concat(address.city, "-").concat(address.district) : '请选择省-市-区' });

    });

  },
  /**
      * 生命周期函数--监听页面显示
      */
  onShow: function onShow() {
    this.validateCanConfirm();
    this.setData({
      isLogin: !app.globalData.store.getters.userInfo ? true : app.globalData.store.getters.mobile ? false : true });

  },
  methods: {
    /**
              * 图片解析
              */
    photoUpload: function photoUpload() {
      uni.chooseImage({
        count: 1,
        // 默认9
        sizeType: ['compressed'],
        // 可以指定是原图还是压缩图，默认二者都有
        sourceType: ['album', 'camera'],

        // 可以指定来源是相册还是相机，默认二者都有
        success: function success(res) {
          var src = res.tempFilePaths[0];
          uni.navigateTo({
            url: '../components/photoUpdate/photoUpdate?src=' + src });

        } });

    },

    /**
        * 获取微信用户收获地址
        */
    getWxAddress: function getWxAddress() {
      var that = this; //小程序自带收货地址

      uni.chooseAddress({
        success: function success(res) {
          var data = res;

          if (data.provinceName === '上海市' || data.provinceName === '北京市' || data.provinceName === '天津市' || data.provinceName === '重庆市') {
            data.provinceName = data.provinceName.substring(0, 2);
          }

          console.log(data); //定义地址信息

          var addressInfo = {
            name: data.userName,
            phone: data.telNumber,
            province: data.provinceName,
            city: data.cityName,
            district: data.countyName,
            address: data.detailInfo };
          //setData一下地址

          that.setData({
            address: addressInfo,
            region: data.provinceName + '-' + data.cityName + '-' + data.countyName });

        } });

    },

    /**
        * 监听姓名输入
        */
    listenName: function listenName(e) {var _this$setData,_this2 = this;
      this.setData((_this$setData = {}, _defineProperty(_this$setData,

      'address.name', e.detail.value), _defineProperty(_this$setData, "nameErrorTip",
      !(0, _util.isBlank)(e.detail.value) ? null : this.nameErrorTip), _this$setData),

      function () {
        _this2.validateCanConfirm();
      });

    },

    /**
        * 监听电话输入
        */
    listenPhone: function listenPhone(e) {var _this$setData2,_this3 = this;
      var tmp = e.detail.value.replace(/[^0-9-\*]/g, '');
      this.setData((_this$setData2 = {}, _defineProperty(_this$setData2,

      'address.phone', tmp), _defineProperty(_this$setData2, "phoneErrorTip",
      !(0, _util.isBlank)(tmp) ? null : this.phoneErrorTip), _this$setData2),

      function () {
        _this3.validateCanConfirm();
      });

    },

    /**
        * 手机/电话输入完成框失去焦点后的回调
        */
    onBlurPhone: function onBlurPhone(e) {
      var phone = e.detail.value.replace(/\D/g, '');
      var tmp = /^[1][3-9]\d{9}$/;
      var reg = new RegExp(tmp, 'g');

      if (reg.exec(phone)) {
        this.setData(_defineProperty({},
        'address.phone', phone));

      }
    },

    /**
        * 选择省市区
        */
    getRegionData: function getRegionData() {
      this.$refs.regionRef.showRegion();
      this.setData({
        regionVisible: true });

    },

    /**
        * 确定省市区选择
        */
    confirmRegion: function confirmRegion() {var _this$setData4,_this4 = this;
      var region = this.$refs.regionRef.$data;
      var province = region.provinceList[region.regionIndex[0]]['text'];
      var city = region.cityList[region.regionIndex[1]]['text'];
      var district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';
      this.setData((_this$setData4 = {

        region: "".concat(province, "-").concat(city, "-").concat(district) }, _defineProperty(_this$setData4,
      'address.province', province), _defineProperty(_this$setData4,
      'address.city', city), _defineProperty(_this$setData4,
      'address.district', district), _defineProperty(_this$setData4, "regionErrorTip",
      null), _this$setData4),

      function () {
        _this4.$refs.regionRef.hideRegion();
        _this4.validateCanConfirm();
      });

    },

    /**
        * 取消省市区选择
        */
    cancelRegion: function cancelRegion() {var _this5 = this;
      setTimeout(function () {
        _this5.setData({
          regionVisible: false });

      }, 100);
    },

    /**
        * 打开地图选择位置x
        */
    locationAddress: function locationAddress() {var _this6 = this;
      uni.chooseLocation({
        success: function success(res) {
          (0, _service.parseAddress)({
            address: res.address }).

          then(function (res) {var _this6$setData;
            var address = res.result[0].address;
            var regionErrorTip;
            _this6.setData((_this6$setData = {

              regionErrorTip: (regionErrorTip = (0, _util.validateAddress)(address.province, address.city, address.county)) ? "\u8BF7\u9009\u62E9\u6B63\u786E\u7684".concat(regionErrorTip, "\u4FE1\u606F") : null,
              region: address.province && address.city && address.county ? "".concat(address.province, "-").concat(address.city, "-").concat(address.county) : '请选择省-市-区' }, _defineProperty(_this6$setData,
            'address.province', address.province), _defineProperty(_this6$setData,
            'address.city', address.city), _defineProperty(_this6$setData,
            'address.district', address.county), _defineProperty(_this6$setData,
            'address.address', address.detail), _this6$setData),

            function () {
              _this6.validateCanConfirm();
            });

          }).
          catch(function (err) {
            uni.showToast({
              title: '定位失败，请重试',
              icon: 'none',
              mask: true });

            console.warn('智能解析失败', err);
          });
        } });

    },

    /**
        * 监听详细地址输入
        */
    listenAddress: function listenAddress(e) {var _this7 = this;
      this.setData(_defineProperty({},

      'address.address', e.detail.value),

      function () {
        _this7.validateCanConfirm();
      });

    },

    /**
        * 监听智能解析输入
        */
    listenIntellAddress: function listenIntellAddress(e) {
      this.setData({
        intellAddress: e.detail.value });

    },

    /**
        * 清空智能填写
        */
    clearIntellAddress: function clearIntellAddress() {
      this.setData({
        intellAddress: '' });

    },

    /**
        * 智能解析
        */
    intellAnalysis: function intellAnalysis() {var _this8 = this;
      var reg = /[\;\；]/g;
      var before = this.intellAddress.split(reg);

      for (var i = 0; i < before.length; i++) {
        if ((0, _util.isBlank)(before[i])) {
          before.splice(i--, 1);
        }
      }

      var param = {
        address: before.join(';') };

      (0, _service.parseAddress)(param).
      then(function (res) {
        if (res.status) {
          var temp = res.result[0];
          var address = _this8.address;
          address.name = temp.name || address.name;
          address.phone = temp.phone || address.phone;
          address.province = temp.address.province || address.province;
          address.city = temp.address.city || address.city;
          address.district = temp.address.county || address.district;
          address.address = temp.address.detail.slice(0, 50) || address.address;
          var regionErrorTip;
          _this8.setData(
          {
            nameErrorTip: (0, _util.isBlank)(address.name) ? '请输入姓名' : null,
            phoneErrorTip: (0, _util.isBlank)(address.phone) ? '请输入电话' : null,
            regionErrorTip: (regionErrorTip = (0, _util.validateAddress)(address.province, address.city, address.district)) ? "\u8BF7\u9009\u62E9\u6B63\u786E\u7684".concat(regionErrorTip, "\u4FE1\u606F") : null,
            address: address,
            region: address.province && address.city && address.district ? "".concat(address.province, "-").concat(address.city, "-").concat(address.district) : '请选择省-市-区' },

          function () {
            _this8.validateCanConfirm();
          });

        } else {
          uni.showToast({
            title: '智能解析失败，请重试',
            icon: 'none',
            mask: true });

        }
      }).
      catch(function (e) {
        console.warn("\u667A\u80FD\u89E3\u6790\u5931\u8D25\uFF1A".concat(e));
      });
    },

    /**
        * 打开地址解析说明
        */
    openExplain: function openExplain() {
      this.setData({
        explainVisible: true });

    },

    /**
        * 关闭地址解析说明
        */
    closeExplain: function closeExplain() {
      this.setData({
        explainVisible: false });

    },

    /**
        * 切换是否保存地址簿
        */
    changeSaveAddressStatus: function changeSaveAddressStatus() {
      // 如果是第一次填写寄件人地址，强制设置为默认寄件地址
      if (this.mode == 1 && this.isFirst) {
        return;
      } // 如果已经是默认寄件人，则不能取消默认状态，只能由另一个寄件人地址覆盖

      if (this.mode == 6 && this.address.isDefault) {
        return;
      }

      this.setData({
        saveAddress: !this.saveAddress });

    },

    /**
        * 获取微信用户授权后的回调
        */
    getUserInfo: function getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading();
        this.closeAuthPopup();
        console.log('用户拒绝授权');
        return;
      }

      var params = {
        eventId: '00002' };

      (0, _service.setBuriedPoint)(params);
      (0, _service.login)();
      this.closeAuthPopup();
    },

    // 关闭授权弹窗
    closeAuthPopup: function closeAuthPopup() {
      this.setData({
        authVisible: false });

    },

    /**
        * 确认地址信息
        */
    confirmAddress: function confirmAddress() {var _this9 = this;
      if (!app.globalData.store.getters || !app.globalData.store.getters.userInfo) {
        (0, _service.wxGetUserInfo)().then(function (res) {
          if (!res) {
            _this9.setData({
              authVisible: true });

            return;
          } else {
            (0, _service.miniappLogin)().then(function (res) {
              if (!res) {
                uni.showModal({
                  title: '温馨提示',
                  content: '登录后才可进行更多操作，请登录',
                  cancelText: '暂不登录',
                  confirmText: '立即登录',
                  cancelColor: '#333333',
                  confirmColor: '#3B95FA',
                  success: function success(res) {
                    uni.hideLoading();

                    if (res.confirm) {
                      uni.navigateTo({
                        url: '/pages/authorization/authorization' });

                    } else if (res.cancel) {
                      //
                    }
                  } });

                return;
              }
            });
          }
        });
      }

      if (!this.validateAddressConfirm(this.address)) {
        return;
      }

      var validateRes = (0, _util.validateAddress)(this.address.province, this.address.city, this.address.district);

      if (validateRes !== '') {
        uni.showToast({
          title: "\u8BF7\u9009\u62E9\u6B63\u786E\u7684".concat(validateRes, "\u4FE1\u606F"),
          icon: 'none' });

        return;
      }

      uni.showLoading();

      if (this.addressType) {
        this.sendCodeAddress(this.addressType);
      } else {
        switch (this.mode) {
          case 1:
            this.mode1();
            break;

          case 2:
            this.mode2();
            break;

          case 3:
            this.mode3();
            break;

          case 4:
            this.mode4();
            break;

          case 5:
            this.mode5();
            break;

          case 6:
            this.mode6();
            break;

          case 7:
            this.mode7();
            break;

          case 8:
            this.mode8();
            break;

          case 9:
            this.mode9();
            break;

          default:
            break;}

      }
    },

    /**
        * 寄件码地址处理
        */
    sendCodeAddress: function sendCodeAddress(addressType) {
      var lastPage = getCurrentPages()[getCurrentPages().length - 2];
      console.log(this.address);var _this$address = _objectSpread({},
      this.address),province = _this$address.province,city = _this$address.city,district = _this$address.district,address = _this$address.address,name = _this$address.name,phone = _this$address.phone;

      if (addressType === 1 || addressType === 2) {
        lastPage.setData({
          hasSendAddress: true,
          sendAddress: {
            sendProv: province,
            sendCity: city,
            sendCountry: district,
            sendAddress: address,
            sendName: name,
            sendMobile: phone } });


      }

      if (addressType === 3 || addressType === 4) {
        lastPage.setData({
          hasReceiveAddress: true,
          receiveAddress: {
            receiveProv: province,
            receiveCity: city,
            receiveCountry: district,
            receiveAddress: address,
            receiveName: name,
            receiveMobile: phone } });


      }

      uni.navigateBack({
        delta: 1 });

    },

    /**
        * 编辑寄件人
        */
    mode1: function mode1() {var _this10 = this;return _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee() {var lastPage, res;return _regenerator.default.wrap(function _callee$(_context) {while (1) {switch (_context.prev = _context.next) {case 0:
                lastPage = getCurrentPages()[getCurrentPages().length - 2];

                if (_this10.address.id) {
                  delete _this10.address.id;
                }if (!

                _this10.saveAddress) {_context.next = 8;break;}_context.next = 5;return (
                  _this10.saveSendAddress(_this10.isFirst ? _this10.saveAddress : false));case 5:res = _context.sent;if (

                res) {_context.next = 8;break;}return _context.abrupt("return");case 8:




                lastPage.setData({
                  send: _this10.address });

                uni.setStorageSync('invitationOrderSend', _this10.address);
                uni.setStorageSync('firstNewAddress', 'not');
                uni.navigateBack({
                  delta: 1 });case 12:case "end":return _context.stop();}}}, _callee);}))();

    },

    /**
        * 编辑订单中的编辑寄件人
        */
    mode9: function mode9() {var _this11 = this;return _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee2() {var _lastPage$setData;var lastPage, res;return _regenerator.default.wrap(function _callee2$(_context2) {while (1) {switch (_context2.prev = _context2.next) {case 0:
                lastPage = getCurrentPages()[getCurrentPages().length - 2];

                if (_this11.address.id) {
                  delete _this11.address.id;
                }if (!

                _this11.saveAddress) {_context2.next = 8;break;}_context2.next = 5;return (
                  _this11.saveSendAddress(_this11.isFirst ? _this11.saveAddress : false));case 5:res = _context2.sent;if (

                res) {_context2.next = 8;break;}return _context2.abrupt("return");case 8:




                lastPage.setData((_lastPage$setData = {}, _defineProperty(_lastPage$setData,
                'address.sendAddress', _this11.address.address), _defineProperty(_lastPage$setData,
                'address.sendCity', _this11.address.city), _defineProperty(_lastPage$setData,
                'address.sendCounty', _this11.address.district), _defineProperty(_lastPage$setData,
                'address.sendMan', _this11.address.name), _defineProperty(_lastPage$setData,
                'address.sendMobile', _this11.address.phone), _defineProperty(_lastPage$setData,
                'address.sendProvince', _this11.address.province), _lastPage$setData));

                uni.setStorageSync('firstNewAddress', 'not');
                uni.navigateBack({
                  delta: 1 });case 11:case "end":return _context2.stop();}}}, _callee2);}))();

    },

    // 清空当前信息
    clearData: function clearData() {
      this.setData({
        address: {} });

    },

    /**
        * 编辑收件人
        */
    mode2: function mode2() {var _this12 = this;return _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee3() {var lastPage, res, receive, data, lastReceive;return _regenerator.default.wrap(function _callee3$(_context3) {while (1) {switch (_context3.prev = _context3.next) {case 0:
                lastPage = getCurrentPages()[getCurrentPages().length - 2];

                if (_this12.address.id) {
                  delete _this12.address.id;
                }if (!

                _this12.saveAddress) {_context3.next = 8;break;}_context3.next = 5;return (
                  _this12.saveReceiveAddress());case 5:res = _context3.sent;if (

                res) {_context3.next = 8;break;}return _context3.abrupt("return");case 8:




                if (_this12.index === 'copy') {
                  receive = lastPage.data.receive;
                  data = _objectSpread(_objectSpread({}, _this12.address), {}, { goodsType: '生活用品', packageCount: 1, weight: 1, remark: '' });

                  if (receive[0].name) {
                    receive.push(data);
                  } else {
                    receive = [data];
                  }

                  lastPage.setData({
                    receive: receive });

                  uni.setStorageSync('newOrderRecieve', receive);
                } else {
                  lastReceive = lastPage.data.receive;
                  lastReceive[_this12.index] = _objectSpread(_objectSpread({},
                  _this12.address), {}, {
                    goodsType: lastReceive.goodsType || '生活用品',
                    packageCount: lastReceive.packageCount || 1,
                    weight: lastReceive.weight || 1,
                    remark: lastReceive.remark || '' });

                  uni.setStorageSync('newOrderRecieve', lastReceive);
                }

                uni.navigateBack({
                  delta: 1 });case 10:case "end":return _context3.stop();}}}, _callee3);}))();

    },

    /**
        * 添加收件人
        */
    mode3: function mode3() {var _this13 = this;return _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee4() {var lastPage, address, res, receive;return _regenerator.default.wrap(function _callee4$(_context4) {while (1) {switch (_context4.prev = _context4.next) {case 0:
                lastPage = getCurrentPages()[getCurrentPages().length - 2];
                address = _this13.address;
                address.goodsType = '生活用品';
                address.weight = 1;
                address.packageCount = 1;
                address.remark = ''; // 保存到收件人地址簿
                if (!
                _this13.saveAddress) {_context4.next = 12;break;}_context4.next = 9;return (
                  _this13.saveReceiveAddress());case 9:res = _context4.sent;if (

                res) {_context4.next = 12;break;}return _context4.abrupt("return");case 12:




                receive = lastPage.data.receive;
                receive = _this13.validateNull(receive);
                receive.push(address);
                lastPage.setData({
                  receive: receive });

                uni.setStorageSync('newOrderRecieve', receive);
                uni.navigateBack({
                  delta: 1 });case 18:case "end":return _context4.stop();}}}, _callee4);}))();

    },

    /**
        * 新建寄件人地址簿
        */
    mode4: function mode4() {var _this14 = this;return _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee5() {var res;return _regenerator.default.wrap(function _callee5$(_context5) {while (1) {switch (_context5.prev = _context5.next) {case 0:_context5.next = 2;return (
                  _this14.saveSendAddress(_this14.saveAddress));case 2:res = _context5.sent;if (

                res) {_context5.next = 5;break;}return _context5.abrupt("return");case 5:



                uni.navigateBack({
                  delta: 1 });case 6:case "end":return _context5.stop();}}}, _callee5);}))();

    },

    /**
        * 新建收件人地址簿
        */
    mode5: function mode5() {var _this15 = this;return _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee6() {var res;return _regenerator.default.wrap(function _callee6$(_context6) {while (1) {switch (_context6.prev = _context6.next) {case 0:_context6.next = 2;return (
                  _this15.saveReceiveAddress());case 2:res = _context6.sent;if (

                res) {_context6.next = 5;break;}return _context6.abrupt("return");case 5:



                uni.navigateBack({
                  delta: 1 });case 6:case "end":return _context6.stop();}}}, _callee6);}))();

    },

    /**
        * 编辑寄件人地址簿
        */
    mode6: function mode6() {var _this16 = this;return _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee7() {var res;return _regenerator.default.wrap(function _callee7$(_context7) {while (1) {switch (_context7.prev = _context7.next) {case 0:_context7.next = 2;return (
                  _this16.updateSendAddress());case 2:res = _context7.sent;if (

                res) {_context7.next = 5;break;}return _context7.abrupt("return");case 5:



                uni.navigateBack({
                  delta: 1 });case 6:case "end":return _context7.stop();}}}, _callee7);}))();

    },

    /**
        * 编辑收件人地址簿
        */
    mode7: function mode7() {var _this17 = this;return _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee8() {var res;return _regenerator.default.wrap(function _callee8$(_context8) {while (1) {switch (_context8.prev = _context8.next) {case 0:_context8.next = 2;return (
                  _this17.updateReceiveAddress());case 2:res = _context8.sent;if (

                res) {_context8.next = 5;break;}return _context8.abrupt("return");case 5:



                uni.navigateBack({
                  delta: 1 });case 6:case "end":return _context8.stop();}}}, _callee8);}))();

    },

    /**
        * 智能填写编辑
        */
    mode8: function mode8() {var _lastPage$setData2;
      var lastPage = getCurrentPages()[getCurrentPages().length - 2];
      lastPage.setData((_lastPage$setData2 = {}, _defineProperty(_lastPage$setData2,
      'before[' + this.index + ']', this.intellAddress), _defineProperty(_lastPage$setData2,
      'after[' + this.index + ']', this.address), _lastPage$setData2));

      uni.navigateBack({
        delta: 1 });

    },

    /**
        * 保存地址到寄件人地址簿
        */
    saveSendAddress: function () {var _saveSendAddress = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee9(isDefault) {var res;return _regenerator.default.wrap(function _callee9$(_context9) {while (1) {switch (_context9.prev = _context9.next) {case 0:_context9.next = 2;return (
                  (0, _service.addOrUpdateSenderAddess)({
                    senderName: this.address.name,
                    senderMobilePhone: this.address.phone,
                    senderProvince: this.address.province,
                    senderCity: this.address.city,
                    senderCountry: this.address.district,
                    senderAddr: this.address.address,
                    isDefault: isDefault ? 1 : 0,
                    isEffective: 1 }));case 2:res = _context9.sent;if (


                res.status) {_context9.next = 6;break;}
                uni.showToast({
                  title: res.message,
                  icon: 'none',
                  mask: true });return _context9.abrupt("return",

                false);case 6:return _context9.abrupt("return",


                true);case 7:case "end":return _context9.stop();}}}, _callee9, this);}));function saveSendAddress(_x) {return _saveSendAddress.apply(this, arguments);}return saveSendAddress;}(),


    /**
                                                                                                                                                                                                    * 保存地址到收件人地址簿
                                                                                                                                                                                                    */
    saveReceiveAddress: function () {var _saveReceiveAddress = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee10() {var res;return _regenerator.default.wrap(function _callee10$(_context10) {while (1) {switch (_context10.prev = _context10.next) {case 0:_context10.next = 2;return (
                  (0, _service.addOrUpdateReceiverAddess)({
                    receiveName: this.address.name,
                    receiveMobilePhone: this.address.phone,
                    receiveProvince: this.address.province,
                    receivesenderCity: this.address.city,
                    receivsenderCountry: this.address.district,
                    receivesenderAddr: this.address.address }));case 2:res = _context10.sent;if (


                res.status) {_context10.next = 6;break;}
                uni.showToast({
                  title: res.message,
                  icon: 'none',
                  mask: true });return _context10.abrupt("return",

                false);case 6:return _context10.abrupt("return",


                true);case 7:case "end":return _context10.stop();}}}, _callee10, this);}));function saveReceiveAddress() {return _saveReceiveAddress.apply(this, arguments);}return saveReceiveAddress;}(),


    /**
                                                                                                                                                                                                             * 更新寄件人地址簿
                                                                                                                                                                                                             */
    updateSendAddress: function () {var _updateSendAddress = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee11() {var res;return _regenerator.default.wrap(function _callee11$(_context11) {while (1) {switch (_context11.prev = _context11.next) {case 0:_context11.next = 2;return (
                  (0, _service.addOrUpdateSenderAddess)({
                    Id: this.address.id,
                    senderName: this.address.name,
                    senderMobilePhone: this.address.phone,
                    senderProvince: this.address.province,
                    senderCity: this.address.city,
                    senderCountry: this.address.district,
                    senderAddr: this.address.address,
                    isDefault: this.saveAddress ? 1 : 0,
                    isEffective: 1 }));case 2:res = _context11.sent;if (


                res.status) {_context11.next = 6;break;}
                uni.showToast({
                  title: res.message,
                  icon: 'none',
                  mask: true });return _context11.abrupt("return",

                false);case 6:return _context11.abrupt("return",


                true);case 7:case "end":return _context11.stop();}}}, _callee11, this);}));function updateSendAddress() {return _updateSendAddress.apply(this, arguments);}return updateSendAddress;}(),


    /**
                                                                                                                                                                                                          * 更新收件人地址簿
                                                                                                                                                                                                          */
    updateReceiveAddress: function () {var _updateReceiveAddress = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee12() {var res;return _regenerator.default.wrap(function _callee12$(_context12) {while (1) {switch (_context12.prev = _context12.next) {case 0:_context12.next = 2;return (
                  (0, _service.addOrUpdateReceiverAddess)({
                    Id: this.address.id,
                    receiveName: this.address.name,
                    receiveMobilePhone: this.address.phone,
                    receiveProvince: this.address.province,
                    receivesenderCity: this.address.city,
                    receivsenderCountry: this.address.district,
                    receivesenderAddr: this.address.address }));case 2:res = _context12.sent;if (


                res.status) {_context12.next = 6;break;}
                uni.showToast({
                  title: res.message,
                  icon: 'none',
                  mask: true });return _context12.abrupt("return",

                false);case 6:return _context12.abrupt("return",


                true);case 7:case "end":return _context12.stop();}}}, _callee12, this);}));function updateReceiveAddress() {return _updateReceiveAddress.apply(this, arguments);}return updateReceiveAddress;}(),


    /**
                                                                                                                                                                                                                   * 提交时校验地址信息
                                                                                                                                                                                                                   */
    validateAddressConfirm: function validateAddressConfirm(address) {
      if ((0, _util.isBlank)(address.name)) {
        uni.showToast({
          title: '姓名不能为空',
          icon: 'none',
          mask: true });

        return false;
      }

      if ((0, _util.isBlank)(address.phone)) {
        uni.showToast({
          title: '联系电话不能为空',
          icon: 'none',
          mask: true });

        return false;
      }

      if ((0, _util.isBlank)(address.province) || (0, _util.isBlank)(address.city) || (0, _util.isBlank)(address.district)) {
        uni.showToast({
          title: '省市区信息不完整',
          icon: 'none',
          mask: true });

        return false;
      }

      if ((0, _util.isBlank)(address.address)) {
        uni.showToast({
          title: '详细地址不能为空',
          icon: 'none',
          mask: true });

        return false;
      }

      if (!(0, _util.isMobileOrTel)(address.phone)) {
        uni.showToast({
          title: '联系电话格式有误',
          icon: 'none',
          mask: true });

        return false;
      }

      if (address.address.length < 4 || address.address.length > 50) {
        console.log(address.address.length);
        uni.showToast({
          title: '详细地址必须在4-50个汉字之间',
          icon: 'none',
          mask: true });

        return false;
      }

      return true;
    },

    /**
        * 输入时动态校验
        */
    validateAddress: function validateAddress(address) {
      if ((0, _util.isBlank)(address.name)) {
        return false;
      }

      if ((0, _util.isBlank)(address.phone)) {
        return false;
      }

      if ((0, _util.isBlank)(address.province) || (0, _util.isBlank)(address.city) || (0, _util.isBlank)(address.district)) {
        return false;
      }

      if ((0, _util.isBlank)(address.address)) {
        return false;
      }

      return true;
    },

    /**
        * 校验是否可以确认
        */
    validateCanConfirm: function validateCanConfirm() {
      if (this.validateAddress(this.address)) {
        this.setData({
          canConfirm: true });

      } else {
        this.setData({
          canConfirm: false });

      }
    },

    validateNull: function validateNull(receive) {
      for (var i = 0; i < receive.length; i++) {
        var flag = this.validateAddress(receive[i]);

        if (!flag) {
          receive.splice(i--, 1);
        }
      }

      return receive;
    },

    touchmove: function touchmove() {} } };exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 423:
/*!*****************************************************************************************************!*\
  !*** D:/产品三部/keeping-mini-uni_uni/pages/newAddress/newAddress.vue?vue&type=style&index=0&lang=css& ***!
  \*****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./newAddress.vue?vue&type=style&index=0&lang=css& */ 424);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newAddress_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 424:
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/产品三部/keeping-mini-uni_uni/pages/newAddress/newAddress.vue?vue&type=style&index=0&lang=css& ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[417,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/newAddress/newAddress.js.map