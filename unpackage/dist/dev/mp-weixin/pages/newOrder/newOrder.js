(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/newOrder/newOrder"],{

/***/ 400:
/*!***********************************************************************************!*\
  !*** D:/产品三部/keeping-mini-uni_uni/main.js?{"page":"pages%2FnewOrder%2FnewOrder"} ***!
  \***********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(createPage) {__webpack_require__(/*! uni-pages */ 5);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 3));
var _newOrder = _interopRequireDefault(__webpack_require__(/*! ./pages/newOrder/newOrder.vue */ 401));function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };}wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_newOrder.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["createPage"]))

/***/ }),

/***/ 401:
/*!****************************************************************!*\
  !*** D:/产品三部/keeping-mini-uni_uni/pages/newOrder/newOrder.vue ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _newOrder_vue_vue_type_template_id_63b3d646___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./newOrder.vue?vue&type=template&id=63b3d646& */ 402);
/* harmony import */ var _newOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./newOrder.vue?vue&type=script&lang=js& */ 404);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _newOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _newOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _newOrder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./newOrder.vue?vue&type=style&index=0&lang=css& */ 407);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 26);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _newOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _newOrder_vue_vue_type_template_id_63b3d646___WEBPACK_IMPORTED_MODULE_0__["render"],
  _newOrder_vue_vue_type_template_id_63b3d646___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _newOrder_vue_vue_type_template_id_63b3d646___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/newOrder/newOrder.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 402:
/*!***********************************************************************************************!*\
  !*** D:/产品三部/keeping-mini-uni_uni/pages/newOrder/newOrder.vue?vue&type=template&id=63b3d646& ***!
  \***********************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_template_id_63b3d646___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./newOrder.vue?vue&type=template&id=63b3d646& */ 403);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_template_id_63b3d646___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_template_id_63b3d646___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_template_id_63b3d646___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_template_id_63b3d646___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 403:
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/产品三部/keeping-mini-uni_uni/pages/newOrder/newOrder.vue?vue&type=template&id=63b3d646& ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 404:
/*!*****************************************************************************************!*\
  !*** D:/产品三部/keeping-mini-uni_uni/pages/newOrder/newOrder.vue?vue&type=script&lang=js& ***!
  \*****************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./newOrder.vue?vue&type=script&lang=js& */ 405);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 405:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/产品三部/keeping-mini-uni_uni/pages/newOrder/newOrder.vue?vue&type=script&lang=js& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;var _regenerator = _interopRequireDefault(__webpack_require__(/*! ./node_modules/@babel/runtime/regenerator */ 10));








































































































































































































































































var _service = __webpack_require__(/*! ../../utils/service */ 9);




















var _regenerator2 = _interopRequireDefault(__webpack_require__(/*! ../../libs/regenerator */ 13));
var _util = __webpack_require__(/*! ../../utils/util */ 36);
var _blePrinter = __webpack_require__(/*! ../../service/blePrinter.js */ 37);
var _data_manager = __webpack_require__(/*! ../../utils/data_manager */ 406);function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };}function _toConsumableArray(arr) {return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();}function _nonIterableSpread() {throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");}function _unsupportedIterableToArray(o, minLen) {if (!o) return;if (typeof o === "string") return _arrayLikeToArray(o, minLen);var n = Object.prototype.toString.call(o).slice(8, -1);if (n === "Object" && o.constructor) n = o.constructor.name;if (n === "Map" || n === "Set") return Array.from(o);if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);}function _iterableToArray(iter) {if (typeof Symbol !== "undefined" && Symbol.iterator in Object(iter)) return Array.from(iter);}function _arrayWithoutHoles(arr) {if (Array.isArray(arr)) return _arrayLikeToArray(arr);}function _arrayLikeToArray(arr, len) {if (len == null || len > arr.length) len = arr.length;for (var i = 0, arr2 = new Array(len); i < len; i++) {arr2[i] = arr[i];}return arr2;}function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {try {var info = gen[key](arg);var value = info.value;} catch (error) {reject(error);return;}if (info.done) {resolve(value);} else {Promise.resolve(value).then(_next, _throw);}}function _asyncToGenerator(fn) {return function () {var self = this,args = arguments;return new Promise(function (resolve, reject) {var gen = fn.apply(self, args);function _next(value) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);}function _throw(err) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);}_next(undefined);});};}var iPopup = function iPopup() {__webpack_require__.e(/*! require.ensure | components/popup/index */ "components/popup/index").then((function () {return resolve(__webpack_require__(/*! @/components/popup/index */ 838));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var iIcon = function iIcon() {__webpack_require__.e(/*! require.ensure | components/icon/index */ "components/icon/index").then((function () {return resolve(__webpack_require__(/*! @/components/icon/index */ 924));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var iAddressCard = function iAddressCard() {__webpack_require__.e(/*! require.ensure | components/addressCard/index */ "components/addressCard/index").then((function () {return resolve(__webpack_require__(/*! @/components/addressCard/index */ 903));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var vanPopup = function vanPopup() {__webpack_require__.e(/*! require.ensure | components/popup/index */ "components/popup/index").then((function () {return resolve(__webpack_require__(/*! ../../components/popup/index */ 838));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var printerList = function printerList() {__webpack_require__.e(/*! require.ensure | pages/components/printerList/printerList */ "pages/components/printerList/printerList").then((function () {return resolve(__webpack_require__(/*! ../components/printerList/printerList */ 952));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};
var app = getApp();

var utils = __webpack_require__(/*! ../../utils/util */ 36);

var bleUtil = new _blePrinter.BleUtil();var _default =
{
  components: {
    iPopup: iPopup,
    iIcon: iIcon,
    iAddressCard: iAddressCard,
    vanPopup: vanPopup,
    printerList: printerList },

  data: function data() {
    return {
      send: {},

      // 寄件信息
      receive: [
      {
        goodsType: '生活用品',
        // 物品类型
        packageCount: 1,
        // 数量
        weight: 1,
        // 重量
        remark: '' // 备注
      }],


      // 收件信息容器（可以多个收件人）
      explainVisible: false,

      // 是否显示地址识别说明和示例弹窗
      canSubmit: false,

      // 底部提交按钮是否可用（收、寄件信息完整时可用）
      copyDialogVisible: false,

      // 是否显示粘贴板地址解析弹窗
      useText: '完善信息',

      // 粘贴板按钮文本提示（动态的）
      errorCopyPhone: false,

      // 拷贝的手机号是否出错
      errorCopyAddress: false,

      // 拷贝的地址号是否出错
      copyData: {
        original: '',
        handle: {
          name: false,
          phone: '',
          province: false,
          city: '',
          district: '',
          address: false } },



      // 拷贝的数据
      printConfig: false,

      // 是否显示打印设置弹框
      nowPrintShow: false,

      // 是否显示直接打印弹框
      courierShow: false,

      // 是否显示提交给快递员打印弹窗
      hobbyText: '提交',

      // 底部固定栏右边按钮文本（动态改变的）
      courierItem: null,

      // 上次打印时 协议快递员信息
      faceAccount: null,

      // 上次打印时 电子面单信息（用户如果重新选择了电子面单，则该值会变化）
      printerItem: null,

      // 打印机配置
      submitResult: [],

      // 提交后返回的数据
      orderDataIsUse: false,

      // 订单数据是否已经使用（就是是否下过单了）
      authVisible: false,

      // 是否弹出微信信息授权弹窗
      supplierVisible: false,

      // 供货商弹窗状态控制
      supplierItem: null,

      // 选择的供货商信息
      settingState: {
        bindEorder: true,
        // 是否绑定电子面单
        bindStaff: true,
        // 是否绑定业务员
        bindSupplier: true // 是否绑定供货商
      },

      // 用户设置状态，用来控制点击“打印设置”操作表的功能列表
      printTemplate: null,

      //打印模版
      //打印机列表弹窗
      printerListVisible: false,

      state: {
        userLastPrinter: false,
        connectedPrinter: false } };


  },
  /**
      * 生命周期函数--监听页面加载
      */
  onLoad: function onLoad(options) {var _this = this;
    if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
      return;
    }

    if (options.info) {
      // 打印详情页面点击再寄一单进入该页面
      var info = JSON.parse(options.info); // 订单唯一标识符

      var tid = info.tid; // 订单所在店铺的唯一标识符

      var shopId = info.shopId;
      this.getOrderInfo(tid, shopId);
    } else {
      // 上次用户使用的蓝牙打印机信息
      app.globalData.store.dispatch('setState', {
        userLastPrinter: uni.getStorageSync('userLastPrinter') });
      // 获取寄件模块用户设置

      (0, _service.getEorderSetting)({}).then(function (res) {
        if (res.status) {
          // 打印设置各个功能的状态动态改变之前的打印设置功能是否能继续使用
          var settingStateObj = {
            直接打印: res.result.bindEorder,
            提交给快递员打印: res.result.bindStaff,
            提交给供货商: res.result.bindSupplier };

          _this.setData({
            hobbyText: settingStateObj[_this.hobbyText] ? _this.hobbyText : '提交',
            settingState: res.result });

        }
      }); // 获取用户上次打印偏好设置

      (0, _service.getUserHobby)({
        mode: '1' }).
      then(function (res) {
        if (res.status) {
          console.log(res);
          var hobbyObj = {
            0: '直接打印',
            1: '提交给快递员打印',
            2: '提交',
            3: '提交给供货商' };

          _this.setData({
            faceAccount: {
              sheetAccount: res.result.sheetAccount,
              electronicType: res.result.electronicType === 0 ? 4 : res.result.electronicType,
              sheetCompany: res.result.sheetCompany,
              shareId: res.result.shareId || null },

            courierItem: {
              staffName: res.result.staffName,
              staffCode: res.result.staffCode,
              payType: res.result.payType },

            hobbyText: hobbyObj[res.result.preferenceValue] });

        }
      }); // 判断是否有未打单的数据，如果有则显示

      var orderData = uni.getStorageSync('orderData');

      if (orderData.send) {
        this.setData(
        {
          send: orderData.send,
          receive: orderData.receive },

        function () {
          _this.setData({
            canSubmit: _this.validateOrderInfo() });

        });

      } else {
        // 获取默认寄件人
        this.getDefaultSendAddress();
      }
    }
  },
  /**
      * 生命周期函数--监听页面初次渲染完成
      */
  onReady: function onReady() {},
  /**
                                   * 生命周期函数--监听页面显示
                                   */
  onShow: function onShow() {var _this2 = this;
    var pages = getCurrentPages();
    var currPage = pages[pages.length - 1];
    if (currPage.data.receive == undefined || currPage.data.receive == '') {

    } else {

      // console.log(this.receive)
      this.$nextTick(function () {
        _this2.$set(_this2, 'receive', currPage.data.receive);
        // this.receive = currPage.data.receive
        console.log(_this2.receive);
      });
    }
    if (currPage.data.faceAccount == undefined || currPage.data.faceAccount == '') {

    } else {
      this.faceAccount = currPage.data.faceAccount;
    }
    if (currPage.data.supplierItem == undefined || currPage.data.supplierItem == '') {

    } else {
      this.supplierItem = currPage.data.supplierItem;
    }
    if (currPage.data.courierItem == undefined || currPage.data.courierItem == '') {

    } else {
      this.courierItem = currPage.data.courierItem;
    }
    // this.faceAccount = uni.getStorageSync('selectedAccount')
    // this.supplierItem =uni.getStorageSync('selectedSupplier')
    // this.courierItem =uni.getStorageSync('selectedCourier')
    this.onShowClone3389();
  },
  /**
      * 生命周期函数--监听页面卸载
      */
  onUnload: function onUnload() {
    if (this.orderDataIsUse) {
      uni.removeStorage({
        key: 'orderData' });

      return;
    }

    if (this.receive[0].name) {
      uni.setStorage({
        key: 'orderData',
        data: {
          send: this.send,
          receive: this.receive } });


    } else {
      uni.removeStorage({
        key: 'orderData' });

    }
  },
  methods: {
    /**
              * 生命周期函数--监听页面显示
              */
    onShowClone3389: function onShowClone3389() {
      if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
        return;
      }
      this.send = uni.getStorageSync('invitationOrderSend');
      // this.$nextTick(function(){
      // 	this.receive = uni.getStorageSync('newOrderRecieve') || this.receive;
      // 	console.log(this.receive)
      // })
      this.state = this.$store.getters;
      this.handleCopyShow();
      var printTemplate = uni.getStorageSync('printTemplate');
      this.setData({
        canSubmit: this.validateOrderInfo(),
        printTemplate: printTemplate });

    },

    /**
        * 跳转到编辑寄件人信息页面
        */
    toEditSendInfo: function toEditSendInfo() {
      console.log(this.send);
      uni.navigateTo({
        url: "/pages/newAddress/newAddress?mode=1&address=".concat(encodeURIComponent(JSON.stringify(this.send))) });

    },

    /**
        * 跳转到寄件人地址簿页面
        */
    toSendAddressBook: function toSendAddressBook() {
      if (!this.handleUserAuth()) {
        return;
      }

      uni.navigateTo({
        url: "/pages/sendAddressBook/sendAddressBook?mode=1&address=".concat(encodeURIComponent(JSON.stringify(this.send))) });

    },

    // 选择供货商
    selectSupplier: function selectSupplier() {
      uni.navigateTo({
        url: "/pages/agentModel/mySupplier/mySupplier" });

    },

    // 确认提交给供货商
    submitSupplierConfig: function () {var _submitSupplierConfig = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee2() {var _this3 = this;var submitResult, successCount, failCount, that, errorMessage, bb;return _regenerator.default.wrap(function _callee2$(_context2) {while (1) {switch (_context2.prev = _context2.next) {case 0:
                this.closeSupplierPopup();
                submitResult = this.submitResult;
                successCount = 0;
                failCount = 0;
                that = this;
                errorMessage = '';
                bb = submitResult.map( /*#__PURE__*/function () {var _ref = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee(item, index) {return _regenerator.default.wrap(function _callee$(_context) {while (1) {switch (_context.prev = _context.next) {case 0:if (!
                            item) {_context.next = 3;break;}_context.next = 3;return (
                              (0, _service.sumbitProxyOrder)({
                                submitOrderRequest: JSON.stringify({
                                  id: item.orderId,
                                  relationId: _this3.supplierItem.id }) }).

                              then(function (res) {
                                if (res.status) {
                                  console.log(res);
                                  successCount += 1;
                                } else {
                                  failCount += 1;
                                  errorMessage = res.message;
                                }
                              }));case 3:case "end":return _context.stop();}}}, _callee);}));return function (_x, _x2) {return _ref.apply(this, arguments);};}());_context2.next = 9;return (


                  Promise.all(bb));case 9:

                if (successCount === 0) {
                  uni.navigateTo({
                    url: "/pages/submitResult/index?navigationTitle=\u63D0\u4EA4\u7ED9\u4F9B\u8D27\u5546&title=\u8BA2\u5355\u63D0\u4EA4\u7ED9\u4F9B\u8D27\u5546\u5931\u8D25&errorMessage=".concat(errorMessage) });

                } else {
                  uni.navigateTo({
                    url: "/pages/submitResult/index?navigationTitle=\u63D0\u4EA4\u7ED9\u4F9B\u8D27\u5546&title=\u8BA2\u5355\u5DF2\u63D0\u4EA4\u5230\u4F9B\u8D27\u5546&successNum=".concat(successCount, "&failNum=").concat(failCount) });

                }case 10:case "end":return _context2.stop();}}}, _callee2, this);}));function submitSupplierConfig() {return _submitSupplierConfig.apply(this, arguments);}return submitSupplierConfig;}(),


    // 关闭供货商弹窗
    closeSupplierPopup: function closeSupplierPopup() {
      this.setData({
        supplierVisible: false });

    },

    /**
        * 打印设置提交
        */
    submitPrintConfig: function submitPrintConfig(e) {var _this4 = this;
      // 事件触发时传入参数
      var str = e.currentTarget.dataset.str;
      console.log(str);
      var params = {
        mode: '1' };

      var obj = {
        courier: '提交给快递员打印',
        print: '直接打印',
        submit: '提交',
        supplier: '提交给供货商' };
      // 关闭“打印设置”点击出来的功能操作列表

      this.closePrintConfig();

      if (str === 'courier') {
        // 提交给快递员打印 -> "确定"
        this.closeCourierShow();
        params.preferenceValue = '1';

        if (this.courierItem) {
          if (!this.courierItem.staffName || !this.courierItem.staffCode) {
            uni.showToast({
              title: '请选择协议快递员',
              icon: 'none',
              mask: true });

            return;
          }
        } else {
          uni.showToast({
            title: '请选择协议快递员',
            icon: 'none',
            mask: true });

          return;
        }

        params.staffName = this.courierItem.staffName;
        params.staffCode = this.courierItem.staffCode;
        params.shareId = null;
      } else if (str === 'print') {
        // 直接打印 -> 打印设置弹框 -> “确定”按钮点击触发
        this.closePrintShow();
        params.preferenceValue = '0';

        if (this.faceAccount) {
          params.sheetAccount = this.faceAccount.sheetAccount;
        } else {
          params.sheetAccount = '';
        }

        if (this.faceAccount) {
          params.sheetCompany = this.faceAccount.sheetCompany;
        } else {
          params.sheetCompany = '';
        }

        if (this.faceAccount) {
          params.shareId = this.faceAccount.shareId;
        } else {
          params.shareId = '';
        }

        if (this.faceAccount) {
          params.electronicType = this.faceAccount.electronicType;
        } else {
          params.electronicType = null;
        }
      } else if (str === 'submit') {
        // 提交
        params.preferenceValue = '2';
      } else if (str === 'supplier') {
        // 提交给供货商
        params.preferenceValue = '3';
      } // 存储偏好设置

      (0, _service.setUserHobby)({
        request: JSON.stringify(params) }).
      then(function (res) {
        if (res.status) {
          uni.showToast({
            title: '打印设置提交成功',
            icon: 'none',
            mask: true });

          _this4.setData({
            hobbyText: obj[str] });

        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true });

        }
      });
    },

    // 快递员选择
    courierSelect: function courierSelect() {
      uni.navigateTo({
        url: "/pages/staffList/staffList?from=newOrder" });

    },

    // 快递员弹窗开关
    handleCourierShow: function handleCourierShow() {
      this.closePrintConfig();
      this.setData({
        courierShow: !this.courierShow });

    },

    // 关闭快递员弹窗
    closeCourierShow: function closeCourierShow() {
      this.setData({
        courierShow: false });

    },

    /**
        * 打印机选择
        */
    printSelect: function printSelect() {
      // 进入打印机管理页面
      uni.navigateTo({
        url: "/pages/center/page/printerManagement/printerManagement?from=newOrder" });

    },

    /**
        * 电子面单选择
        */
    numberSelect: function numberSelect() {
      // 进入电子面单账号管理页面
      uni.navigateTo({
        url: "/pages/center/page/eFaceAccount/eFaceAccount?from=newOrder" });

    },

    // 打开直接打印弹窗
    handleNowPrint: function handleNowPrint() {
      this.handlePrintConfig();
      this.setData({
        nowPrintShow: true });

    },

    // 关闭直接打印弹窗
    closePrintShow: function closePrintShow() {
      this.setData({
        nowPrintShow: false });

    },

    // 关闭打印设置
    closePrintConfig: function closePrintConfig() {
      this.setData({
        printConfig: false });

    },

    // 打印设置开关
    handlePrintConfig: function handlePrintConfig() {
      if (!this.handleUserAuth()) {
        return;
      }

      this.setData({
        printConfig: !this.printConfig });

    },

    // 用户进入当前页的粘贴板提示
    handleCopyShow: function handleCopyShow() {var _this5 = this;
      uni.getClipboardData({
        success: function success(copyText) {
          if (copyText.data === uni.getStorageSync('copyData') && uni.getStorageSync('isUseCopyData') || !copyText.data) {
            return;
          }

          (0, _service.parseAddress)({
            address: copyText.data }).
          then(function (res) {
            if (res.status) {
              var item = res.result[0];

              if (!(item.address.province && item.address.city && item.address.county)) {
                return;
              }

              var temp = {
                name: item.name,
                phone: item.phone,
                province: item.address.province,
                city: item.address.city,
                district: item.address.county,
                address: item.address.detail,
                goodsType: '生活用品',
                packageCount: 1,
                weight: 1,
                remark: '' };


              if ((0, _util.validateAddress)(item.address.province, item.address.city, item.address.county) !== '') {
                temp.province = '';
                temp.city = '';
                temp.district = '';
                _this5.setData({
                  errorCopyAddress: true,
                  useText: '完善信息' });

              } else {
                _this5.setData({
                  errorCopyAddress: false });

              }

              if (!(0, _util.isMobile)(temp.phone) && !(0, _util.isMobileOrTel)(temp.phone)) {
                _this5.setData({
                  errorCopyPhone: true,
                  useText: '完善信息' });

              } else {
                _this5.setData({
                  errorCopyPhone: false });

              }

              if ((0, _util.isBlank)(temp.name) || (0, _util.isBlank)(temp.address)) {
                _this5.setData({
                  useText: '完善信息' });

              }

              if (
              (0, _util.validateAddress)(item.address.province, item.address.city, item.address.county) === '' && (
              (0, _util.isMobile)(item.phone) || (0, _util.isMobileOrTel)(item.phone)) &&
              !(0, _util.isBlank)(temp.name) &&
              !(0, _util.isBlank)(temp.address))
              {
                _this5.setData({
                  errorCopyAddress: false,
                  errorCopyPhone: false,
                  useText: '确认使用' });

              }

              _this5.handleCopyDialog();
              _this5.setData({
                copyData: {
                  original: copyText.data,
                  handle: temp } });


              return;
            }
          });
        } });

    },

    /***
        * 粘贴板弹窗开关
        *
        * **/
    handleCopyDialog: function handleCopyDialog() {
      this.setData({
        copyDialogVisible: !this.copyDialogVisible });

    },

    // 关闭粘贴板弹窗
    closeCopyDialog: function closeCopyDialog() {
      uni.setStorage({
        key: 'copyData',
        data: this.copyData.original });

      uni.setStorage({
        key: 'isUseCopyData',
        data: true });

      this.handleCopyDialog();
    },

    // 编辑粘贴板信息
    editCopyAddress: function editCopyAddress() {
      this.closeCopyDialog();
      uni.navigateTo({
        url: "/pages/newAddress/newAddress?mode=2&index=copy&address=".concat(encodeURIComponent(JSON.stringify(this.copyData.handle))) });

    },

    /***
        * 处理粘贴板数据
        * **/
    handCopyData: function handCopyData() {
      var data = this;

      if (data.useText === '完善信息') {
        this.editCopyAddress();
      }

      if (data.useText === '确认使用') {
        var receive = this.receive;

        if (receive[0].name) {
          receive.push(this.copyData.handle);
        } else {
          receive = [this.copyData.handle];
        }

        this.setData({
          receive: receive,
          canSubmit: true });

        this.closeCopyDialog();
      }
    },

    /**
        * 删除当前收件人
        */
    deleteReceive: function deleteReceive(e) {
      var receive = _toConsumableArray(this.receive);
      receive.splice(e.index, 1);
      this.setData({
        receive: receive });

      console.log(this.receive);
    },

    /**
        * 绑定用户输入的备注
        */
    editRemark: function editRemark(e) {
      var remark = "receive[".concat(e.index, "].remark");
      this.receive[e.index].remark = e.detail.value;
    },

    /**
        * 选择物品信息
        */
    chooseGoodsInfo: function chooseGoodsInfo(e) {
      var index = e.index;
      var packageCount = "receive[".concat(index, "].packageCount");
      var goodsType = "receive[".concat(index, "].goodsType");
      var weight = "receive[".concat(index, "].weight");
      var cod = "receive[".concat(index, "].cod");
      var rec = _toConsumableArray(this.receive);
      rec[index].cod = e.detail.cod;
      rec[index].weight = e.detail.weight;
      rec[index].goodsType = e.detail.goodsType;
      rec[index].packageCount = e.detail.packageCount;
      this.setData({
        receive: rec });

      console.log(this.receive);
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
        * 下单成功后。“直接打印”后续处理
        */
    submitPrint: function () {var _submitPrint = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee3() {var orderIds, printTemplate, that, electronicType, param, res, printResult, realName, list, printSuccess, userSystem, isIOS, andriodList, printList, i, thisPrintParam, contents, current, title, sender, rec, order, msg, errList, errorCount, errMsg, params;return _regenerator.default.wrap(function _callee3$(_context3) {while (1) {switch (_context3.prev = _context3.next) {case 0:
                orderIds = this.submitResult.map(function (item) {
                  return item.orderId;
                });
                console.info(this.faceAccount);
                console.log(this.data); // 获取面单模版
                _context3.next = 5;return (
                  _data_manager.userSettingTemplage.getTemplate());case 5:printTemplate = _context3.sent;
                that = this;
                console.log('printTemplate: --- ', printTemplate); // 如果接口加载失败并且用户没有选择电子面单的情况下，电子面单类型是未知的
                // ‘electronicType’是后端是新增的字段，如果是之前没有设置过，则服务端默认返回-1

                electronicType = this.faceAccount ? this.faceAccount.electronicType : -1; // 如果是星联面单模版并且电子面单账号是非普通电子面单，则提示用户
                if (!(
                (printTemplate && printTemplate.templateName || '').indexOf('星联') > 0 && electronicType === 0)) {_context3.next = 12;break;}
                uni.showToast({
                  title: '非普通电子面单无法使用星联模板，请更换打印模板',
                  icon: 'none',
                  duration: 4000 });return _context3.abrupt("return");case 12:




                param = {
                  orderIds: JSON.stringify(orderIds),
                  expressNo:
                  app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.miniElectronic ?
                  'ZTO' :
                  this.faceAccount.sheetAccount ?
                  this.faceAccount.sheetAccount.indexOf('.') > -1 ?
                  this.faceAccount.sheetAccount :
                  'ZTO' :
                  '',
                  expressName: '中通快递',
                  deviceId: app.globalData.store.getters.userLastPrinter.flag == 0 ? null : app.globalData.store.getters.userLastPrinter.deviceId,
                  pFlag: app.globalData.store.getters.userLastPrinter.flag,
                  qrcodeId: app.globalData.store.getters.userLastPrinter.flag == 2 ? app.globalData.store.getters.userLastPrinter.qrcodeId : '',
                  repeat: false,
                  userNickName: app.globalData.store.getters.userName,
                  templateId: printTemplate.templateId || null,
                  printerName: app.globalData.store.getters.userLastPrinter.name || app.globalData.store.getters.userLastPrinter.deviceLabel || null,
                  shareId: this.faceAccount.shareId || null,
                  offLineSheetId: this.faceAccount.sheetAccount,
                  channel: this.faceAccount.electronicType === 0 ? 4 : this.faceAccount.electronicType,
                  version: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.miniElectronic ? '3' : '2' };
                // flag为‘0’标识蓝牙打印机，否则为云打印
                // 如果是云打印，把数据提交给后端，后端返回结果，整个打印流程就结束了
                // 如果是蓝牙打印，前端把打印数据发送给服务端，服务端生成相应的CPCL指令，前端根据指令调用打印机打印
                if (!(
                app.globalData.store.getters.userLastPrinter.flag == 0)) {_context3.next = 19;break;}_context3.next = 16;return (0, _service.printOrders)(param);case 16:_context3.t0 = _context3.sent;_context3.next = 22;break;case 19:_context3.next = 21;return (0, _service.doPrint)(param);case 21:_context3.t0 = _context3.sent;case 22:res = _context3.t0;_context3.prev = 23;if (!


                res.status) {_context3.next = 89;break;}
                printResult = res.result; // 云打印结果处理
                if (!(
                app.globalData.store.getters.userLastPrinter.flag != 0 && res.result.realNameList.length > 0)) {_context3.next = 33;break;}
                realName = [];
                list = res.result.realNameList;
                list.forEach(function (item, index) {
                  realName.push(item);
                });
                uni.showModal({
                  title: '打印异常提示',
                  content:
                  realName.length === 1 ?
                  '您提交的订单中寄件人手机号未实名,无法使用云打印打单。' :
                  '您提交的订单中有' + list.length + '个寄件人手机号未实名,无法使用云打印打单。',
                  cancelText: '暂不打印',
                  confirmText: '立即实名',
                  cancelColor: '#333333',
                  confirmColor: '#3B95FA',
                  success: function success(res) {
                    uni.hideLoading();

                    if (res.confirm) {
                      // 跳转到“实名认证”页面
                      uni.navigateTo({
                        url: '../realName/realName?from=newOrder&realList=' + JSON.stringify(encodeURIComponent(realName)) });

                    } else if (res.cancel) {
                      // 跳转到“待打印”页面
                      uni.switchTab({
                        url: '../printing/printing' });

                    }
                  } });

                uni.hideLoading();return _context3.abrupt("return");case 33:

                // 蓝牙打印

                printSuccess = 0; //获取用户当前操作系统

                userSystem = app.globalData.userSystem;
                isIOS = false;

                if (userSystem.indexOf('IOS') >= 0) {
                  isIOS = true;
                } //安卓打印列表数据

                andriodList = [];if (!(

                printResult != undefined)) {_context3.next = 67;break;}
                printList = printResult.printEntityList;if (!(

                printList != undefined && printList.length > 0)) {_context3.next = 67;break;}
                i = 0;case 42:if (!(i < printList.length)) {_context3.next = 67;break;}
                thisPrintParam = printList[i]; //打印区域内容

                contents = thisPrintParam.contents;
                current = new Date();
                title = contents[0].data.shippingOption.title;

                if (title != '普通订单' && title != '优鲜送') {
                  title = title + '：' + contents[0].data.shippingOption.services.codAmount;
                }

                sender = contents[0].data.sender;
                rec = contents[0].data.recipient;
                order = {
                  cpcl: printResult.printCPCL[i],
                  billCode: contents[0].data.waybillCode,
                  orderType: title,
                  showBillCode: contents[0].data.showBillCode,
                  goods: contents[1].data.order.goodsTitleAndNum,
                  buyerRemark: contents[1].data.order.buyerRemark ? contents[1].data.order.buyerRemark : '',
                  tid: contents[1].data.order.tid,
                  bigPen: contents[0].data.routingInfo.routeCode,
                  packgeName: contents[0].data.routingInfo.consolidation.name || '',
                  printDate: utils.formatDate(current, '-', 'date'),
                  recMan: rec.name,
                  recPhone: rec.mobile == null ? rec.phone.replace(/♥/g, '*') : rec.mobile.replace(/♥/g, '*'),
                  recAddress: rec.address.province + rec.address.city + rec.address.district + rec.address.detail,
                  sendMan: sender.name,
                  sendPhone: sender.mobile == null ? sender.phone : sender.mobile,
                  sendAddress: sender.address.province + sender.address.city + sender.address.district + sender.address.detail,
                  printTime: utils.formatDate(current, '-', 'time'),
                  weight: contents[0].data.order.weight ? contents[0].data.order.weight / 1000 : '',
                  collectionMoney: contents[0].data.order.collectionMoney || '' };if (!


                isIOS) {_context3.next = 63;break;}_context3.prev = 52;_context3.next = 55;return (

                  bleUtil.print(order, isIOS));case 55:
                printSuccess++;_context3.next = 61;break;case 58:_context3.prev = 58;_context3.t1 = _context3["catch"](52);

                console.warn(_context3.t1);case 61:_context3.next = 64;break;case 63:


                andriodList.push(order);case 64:i++;_context3.next = 42;break;case 67:



                //打印安卓订单

                if (!isIOS && andriodList.length > 0) {
                  printSuccess = andriodList.length;
                  bleUtil.print(andriodList, isIOS);
                }

                msg = '打印失败';
                errList = printResult.errorList;
                errorCount = errList.length;
                errMsg = ''; //判断是否连接云打印
                if (!(
                printSuccess > 0 && app.globalData.store.getters.userLastPrinter.flag == 0)) {_context3.next = 76;break;}
                msg = '打印成功' + printSuccess + '条，失败' + (orderIds.length - printSuccess) + '条';_context3.next = 84;break;case 76:if (!(

                errorCount > 0)) {_context3.next = 82;break;}
                // 云打印设备离线 提醒
                errMsg = errList[0].message;if (!(

                errMsg.indexOf('离线') !== -1)) {_context3.next = 82;break;}
                uni.showModal({
                  title: '打印失败',
                  content: "\u4E91\u6253\u5370\u673A\u5904\u4E8E\u79BB\u7EBF\u72B6\u6001\uFF0C\u8BF7\u68C0\u67E5\u4E91\u6253\u5370\u673A\u7535\u8111\u8F6F\u4EF6\u662F\u5426\u6B63\u5E38\u767B\u5F55\uFF0C\u6253\u5370\u673A\u662F\u5426\u6B63\u5E38\u5DE5\u4F5C",
                  cancelText: '换打印机',
                  confirmText: '查看订单',
                  cancelColor: '#333333',
                  confirmColor: '#3B95FA',
                  success: function success(res) {
                    uni.hideLoading();

                    if (res.confirm) {
                      uni.switchTab({
                        url: '../printing/printing' });

                    } else if (res.cancel) {
                      uni.navigateTo({
                        url: '../center/page/printerManagement/printerManagement?from=newOrder' });

                    }
                  } });

                uni.hideLoading();return _context3.abrupt("return");case 82:




                printSuccess = orderIds.length - errorCount;
                msg = '打印成功' + printSuccess + '条，失败' + errorCount + '条' + (errMsg.length > 0 ? '\n原因:' + errMsg : '');case 84:


                if (errorCount > 0) {
                  if (printSuccess === 0) {
                    params = {
                      title: '提示',
                      content: msg,
                      confirmText: '失败订单',
                      confirmColor: '#3B95FA',
                      showCancel: false,
                      success: function success(res) {
                        uni.hideLoading();

                        if (res.confirm) {
                          uni.switchTab({
                            url: '../printing/printing' });

                        } else if (res.cancel) {
                          //
                        }
                      } };


                    if (errMsg.indexOf('面单余额已用完') !== -1) {
                      params.content = errMsg;
                      params.showCancel = true;
                      params.cancelText = '拨打电话';
                      params.cancelColor = '#333333';

                      params.success = function (modalRes) {
                        if (modalRes.confirm) {
                          uni.switchTab({
                            url: '../printing/printing' });

                        } else if (modalRes.cancel) {
                          uni.makePhoneCall({
                            phoneNumber: errList[0].staffMobile });

                        }
                      };
                    }

                    uni.showModal(params);
                  } else {
                    uni.showModal({
                      title: '提示',
                      content: msg,
                      cancelText: '失败订单',
                      confirmText: '成功订单',
                      cancelColor: '#333333',
                      confirmColor: '#3B95FA',
                      success: function success(res) {
                        uni.hideLoading();

                        if (res.confirm) {
                          uni.navigateTo({
                            url: '../orderRecord/index?orderIds=' + JSON.stringify(orderIds) });

                        } else if (res.cancel) {
                          uni.switchTab({
                            url: '../printing/printing' });

                        }
                      } });

                  }
                } else {
                  uni.hideLoading();
                  uni.navigateTo({
                    url: '../orderRecord/index?orderIds=' + JSON.stringify(orderIds) });

                } //判断打印机长连接设置是否开启，如果未开启状态 打印完成断开蓝牙连接

                if (!app.globalData.store.getters.keepAlived) {
                  setTimeout(function () {
                    console.log('断开打印机。。。。。。');
                    bleUtil.closeBL();
                  }, 6000 * printSuccess);
                } //事件监听蓝牙打印

                utils.event.on('changeRepeatTag', function () {
                  uni.hideLoading();
                  return;
                }); //如果云打印不要监听时间,初始化repeatTag,隐藏loading

                if (app.globalData.store.getters.userLastPrinter.flag != 0) {
                  uni.hideLoading();
                }return _context3.abrupt("return");case 89:


                //返回false,根据message内容判断(目前两种情况:1.云打印设备离线 2.发件人手机号未实名),提示不同弹窗

                if (res.message === '请设置默认寄件人地址') {
                  uni.navigateTo({
                    url: '../sendAddressBook/sendAddressBook' });

                }if (!(

                res.message.indexOf('未实名') > -1)) {_context3.next = 94;break;}
                uni.hideLoading();
                uni.showModal({
                  title: '温馨提示',
                  content: "\u60A8\u7684\u5B9E\u540D\u4FE1\u606F\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\n\u586B\u5199\u5B9E\u540D\u4FE1\u606F",

                  cancelText: '取消',
                  confirmText: '去实名',
                  cancelColor: '#333333',
                  confirmColor: '#3B95FA',
                  success: function success(res) {
                    if (res.confirm) {
                      app.globalData.putPreloadData(
                      'apply',
                      Promise.all([
                      (0, _service.getStaffInfoByCode)({
                        request: JSON.stringify({
                          staffCode: this.faceAccount.sheetAccount }) }),


                      (0, _service.getCustomerUserInfo)()]));


                      app.globalData.query = {};
                      uni.navigateTo({
                        url: "/pages/applyAgreement/applyAgreement?staffCode=".concat(this.faceAccount.sheetAccount, "&from=realName") });

                    } else if (res.cancel) {
                    }
                  } });return _context3.abrupt("return");case 94:




                uni.showModal({
                  title: '提示',
                  content: res.message,
                  showCancel: false,
                  cancelColor: '#333333',
                  confirmColor: '#3B95FA',
                  success: function success(res) {
                    if (res.message === '存在无发件人订单，请先设置默认寄件人！') {
                      if (res.confirm) {
                        uni.navigateTo({
                          url: '../sendAddressBook/sendAddressBook' });

                      }
                    }

                    uni.hideLoading();
                  } });
                // 打印结束 释放按钮

                app.globalData.isPrintOk = false;_context3.next = 101;break;case 98:_context3.prev = 98;_context3.t2 = _context3["catch"](23);

                console.warn('调用打印接口失败：', _context3.t2);case 101:


                uni.hideLoading();case 102:case "end":return _context3.stop();}}}, _callee3, this, [[23, 98], [52, 58]]);}));function submitPrint() {return _submitPrint.apply(this, arguments);}return submitPrint;}(),


    /**
                                                                                                                                                                                                                          * 提交给快递员打印
                                                                                                                                                                                                                          */
    submitToCourier: function submitToCourier() {var _this6 = this;
      // 参数拼接（包含快递员信息、订单信息）
      var arr = [];
      this.submitResult.map(function (item) {
        arr.push({
          // 订单code
          orderNumber: item.orderCode,
          // 快递员信息
          payType: _this6.courierItem.payType.toString(),
          empCode: _this6.courierItem.staffCode,
          staffName: _this6.courierItem.staffName,
          // 运单状态
          status: '0' });

      }); // 生成掌中通运单

      (0, _service.zztOrderNumberBat)({
        orders: JSON.stringify({
          orderNumbersVO: arr }) }).

      then(function (res) {
        uni.hideLoading();

        if (res.status) {
          var errMessage = '订单提交成功' + res.result.successCount + '条，失败' + res.result.failCount + '条';
          var params = {
            title: '提示',
            content: errMessage,
            cancelText: '继续寄件',
            confirmText: '查看订单',
            cancelColor: '#333333',
            confirmColor: '#3B95FA',
            success: function success(res) {
              if (res.confirm) {
                uni.switchTab({
                  url: '/pages/printing/printing' });

              } else if (res.cancel) {
                _this6.setData({
                  canSubmit: false });

              }
            } };


          if (Number(res.result.successCount) === 0) {
            if (res.result.failList[0].message.indexOf('面单余额已用完') === -1) {
              errMessage += '\n原因:' + res.result.failList[0].message;
            } else {
              errMessage = res.result.failList[0].message;
              params.cancelText = '拨打电话';
              params.cancelColor = '#333333';
              params.confirmText = '查看订单';
              params.confirmColor = '#3B95FA';
              params.showCancel = true;

              params.success = function (modalRes) {
                if (modalRes.confirm) {
                  uni.switchTab({
                    url: '/pages/printing/printing' });

                } else if (modalRes.cancel) {
                  uni.makePhoneCall({
                    phoneNumber: res.result.failList[0].staffMobile });

                }
              };
            }

            params.content = errMessage;
            uni.showModal(params);
          } else {
            //提交成功落地页
            uni.navigateTo({
              url: "/pages/submitResult/index?navigationTitle=\u63D0\u4EA4\u7ED3\u679C&title=\u8BA2\u5355\u5DF2\u63D0\u4EA4\u5230\u5FEB\u9012\u5458&successNum=".concat(res.result.successCount, "&failNum=").concat(res.result.failCount) });

          }
        } else {
          if (res.message.indexOf('未实名') > -1) {
            uni.showModal({
              title: '温馨提示',
              content: "\u60A8\u7684\u5B9E\u540D\u4FE1\u606F\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\n\u586B\u5199\u5B9E\u540D\u4FE1\u606F",

              cancelText: '取消',
              confirmText: '去实名',
              cancelColor: '#333333',
              confirmColor: '#3B95FA',
              success: function success(res) {
                uni.hideLoading();

                if (res.confirm) {
                  // 跳转到“申请协议关系”页面
                  app.globalData.putPreloadData(
                  'apply',
                  Promise.all([
                  (0, _service.getStaffInfoByCode)({
                    request: JSON.stringify({
                      staffCode: arr[0].empCode }) }),


                  (0, _service.getCustomerUserInfo)()]));


                  app.globalData.query = {};
                  uni.navigateTo({
                    url: "/pages/applyAgreement/applyAgreement?staffCode=".concat(arr[0].empCode, "&from=realName") });

                } else if (res.cancel) {
                }
              } });

            return;
          }

          uni.showModal({
            title: '提示',
            content: res.message,
            showCancel: false,
            cancelColor: '#333333',
            confirmColor: '#3B95FA' });

        }
      });
    },

    /**
        * 提交订单
        * @param 触发改事件的信息对象
        */
    submitOrder: function () {var _submitOrder = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee4(e) {var title, res;return _regenerator.default.wrap(function _callee4$(_context4) {while (1) {switch (_context4.prev = _context4.next) {case 0:if (
                this.handleUserAuth()) {_context4.next = 2;break;}return _context4.abrupt("return");case 2:



                uni.showLoading({
                  title: '处理中',
                  mask: true });
                // 底部固定栏右边按钮文本，也是触发该事件的按钮文本

                title = this.hobbyText;if (!(

                title === '直接打印')) {_context4.next = 33;break;}if (
                app.globalData.store.getters.connectedPrinter) {_context4.next = 33;break;}_context4.prev = 6;_context4.next = 9;return (



                  bleUtil.checkBluetoothAdapterAvailable());case 9:res = _context4.sent;if (!

                res.available) {_context4.next = 24;break;}if (!
                app.globalData.store.getters.userLastPrinter) {_context4.next = 20;break;}_context4.next = 14;return (

                  this.linkPrinter(app.globalData.store.getters.userLastPrinter));case 14:if (

                app.globalData.store.getters.connectedPrinter) {_context4.next = 16;break;}return _context4.abrupt("return");case 16:



                f; //连接后打印

                this.submitOrderRequest();_context4.next = 22;break;case 20:

                //未连接过跳列表
                uni.hideLoading(); //搜索打印机

                this.setData({
                  printerListVisible: true });case 22:_context4.next = 26;break;case 24:



                uni.hideLoading();
                uni.showModal({
                  showCancel: false,
                  title: '提示',
                  content: '手机蓝牙未开启,请前往开启',
                  confirmColor: '#3B95FA' });case 26:_context4.next = 32;break;case 28:_context4.prev = 28;_context4.t0 = _context4["catch"](6);



                uni.hideLoading();
                uni.showModal({
                  showCancel: false,
                  title: '提示',
                  content: '手机蓝牙未开启,请前往开启',
                  confirmColor: '#3B95FA' });case 32:return _context4.abrupt("return");case 33:if (!(







                title === '提交给供货商')) {_context4.next = 37;break;}
                uni.hideLoading();
                this.setData({
                  supplierVisible: true });return _context4.abrupt("return");case 37:




                this.submitOrderRequest();case 38:case "end":return _context4.stop();}}}, _callee4, this, [[6, 28]]);}));function submitOrder(_x3) {return _submitOrder.apply(this, arguments);}return submitOrder;}(),


    /**
                                                                                                                                                                                                                         * 微信用户信息授权回调
                                                                                                                                                                                                                         */
    getUserInfo: function getUserInfo(e) {var _this7 = this;
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading();
        this.closeAuthPopup();
        console.log('用户拒绝授权');
        return;
      }

      (0, _service.login)().then(function () {
        (0, _service.wxGetUserInfo)().then(function () {
          _this7.onShowClone3389({});
        });
        _this7.closeAuthPopup();
        var params = {
          eventId: '00002' };

        (0, _service.setBuriedPoint)(params);
      });
    },

    /**
        * 连接打印机
        */
    linkPrinter: function () {var _linkPrinter = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee5(printer) {var _this8 = this;return _regenerator.default.wrap(function _callee5$(_context5) {while (1) {switch (_context5.prev = _context5.next) {case 0:
                uni.showLoading({
                  title: '正在连接打印机',
                  mask: true });if (!(


                !printer.flag || printer.flag == 0)) {_context5.next = 11;break;}
                // 生成连接蓝牙需要的参数
                printer['characteristic'] = {
                  indicate: null,
                  notify: null,
                  read: null,
                  write: null };

                printer['serviceId'] = null;
                printer['name'] = printer.name || printer.deviceLabel; // 连接蓝牙
                _context5.next = 7;return (
                  bleUtil.closeBL());case 7:_context5.next = 9;return (
                  bleUtil.
                  createBLEConnection(printer).
                  then(function (res) {
                    _this8.saveDeviceDeploy(printer); // 监听蓝牙连接状态

                    uni.onBLEConnectionStateChange(function (res) {
                      console.log('蓝牙连接状态变化', res);

                      if (!res.connected) {
                        app.globalData.store.dispatch('setState', {
                          connectedPrinter: null });

                      }
                    });
                  }).
                  catch(function (err) {
                    uni.showModal({
                      showCancel: false,
                      title: '连接失败',
                      content: '请检查蓝牙打印设备 ‘是否开启’ 或 ‘是否在通信范围内’ 或 ‘是否有可用的服务’...',
                      cancelColor: '#333333',
                      confirmColor: '#3B95FA' });

                    console.warn('连接蓝牙失败');
                  }));case 9:_context5.next = 16;break;case 11:if (!(

                app.globalData.store.getters.connectedPrinter && (app.globalData.store.getters.connectedPrinter.flag == 0 || !app.globalData.store.getters.connectedPrinter.flag))) {_context5.next = 14;break;}_context5.next = 14;return (
                  bleUtil.closeBL());case 14:


                app.globalData.store.dispatch('setState', {
                  userLastPrinter: printer,
                  connectedPrinter: printer });

                uni.setStorageSync('userLastPrinter', printer);case 16:


                uni.hideLoading();case 17:case "end":return _context5.stop();}}}, _callee5);}));function linkPrinter(_x4) {return _linkPrinter.apply(this, arguments);}return linkPrinter;}(),


    // 保存打印机信息
    saveDeviceDeploy: function saveDeviceDeploy(printer) {
      var params = {
        deviceId: printer.deviceId,
        deviceLabel: printer.deviceLabel || printer.name,
        pFlag: 0 };

      (0, _service.cloudPrintScan)(params).
      then(function (res) {}).
      catch(function (e) {});
    },

    // 关闭授权弹窗
    closeAuthPopup: function closeAuthPopup() {
      this.setData({
        authVisible: false });

    },

    //
    onClosePrinterList: function onClosePrinterList() {
      this.setData({
        printerListVisible: false });

    },

    /**
        * 连接蓝牙设备
        */
    onLinkPrinter: function () {var _onLinkPrinter = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee6(e) {var res;return _regenerator.default.wrap(function _callee6$(_context6) {while (1) {switch (_context6.prev = _context6.next) {case 0:
                this.onClosePrinterList();_context6.prev = 1;_context6.next = 4;return (


                  bleUtil.checkBluetoothAdapterAvailable());case 4:res = _context6.sent;if (!

                res.available) {_context6.next = 14;break;}_context6.next = 8;return (
                  this.linkPrinter(e.detail));case 8:if (

                app.globalData.store.getters.connectedPrinter) {_context6.next = 11;break;}
                uni.showModal({
                  title: '连接失败',
                  content: '请检查打印设备是否开启或是否在通信范围内或是否有可用的服务',
                  cancelText: '换打印机',
                  confirmText: '知道了',
                  cancelColor: '#333333',
                  confirmColor: '#3B95FA',
                  success: function success(res) {
                    if (res.confirm) {
                      //
                    } else if (res.cancel) {
                      uni.navigateTo({
                        url: '/pages/center/page/printerManagement/printerManagement?from=newOrder' });

                    }
                  } });return _context6.abrupt("return");case 11:


                //连接后打印

                this.submitOrderRequest();_context6.next = 15;break;case 14:

                uni.showModal({
                  showCancel: false,
                  title: '提示',
                  content: '手机蓝牙未开启,请前往开启',
                  confirmColor: '#3B95FA' });case 15:_context6.next = 20;break;case 17:_context6.prev = 17;_context6.t0 = _context6["catch"](1);



                uni.showModal({
                  showCancel: false,
                  title: '提示',
                  content: '手机蓝牙未开启,请前往开启',
                  confirmColor: '#3B95FA' });case 20:case "end":return _context6.stop();}}}, _callee6, this, [[1, 17]]);}));function onLinkPrinter(_x5) {return _onLinkPrinter.apply(this, arguments);}return onLinkPrinter;}(),




    /**
                                                                                                                                                                                                                                  * 发起下单请求
                                                                                                                                                                                                                                  */
    submitOrderRequest: function () {var _submitOrderRequest = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee7() {var _this9 = this;var senderInfo, recInfoList, res, orderList;return _regenerator.default.wrap(function _callee7$(_context7) {while (1) {switch (_context7.prev = _context7.next) {case 0:if (!(
                this.hobbyText === '提交给供货商' && !this.supplierItem)) {_context7.next = 3;break;}
                uni.showToast({
                  title: '请选择供货商',
                  icon: 'none',
                  mask: true });return _context7.abrupt("return");case 3:


                // 生成下单参数

                senderInfo = {
                  sendMan: this.send.name,
                  sendMobile: this.send.phone,
                  sendProvince: this.send.province,
                  sendCity: this.send.city,
                  sendCounty: this.send.district,
                  sendAddress: this.send.address };
                // 收件信息列表

                recInfoList = this.receive.map(function (item) {
                  return {
                    recMan: item.name,
                    recMobile: item.phone,
                    recProvince: item.province,
                    recCity: item.city,
                    recCounty: item.district,
                    recAddress: item.address,
                    goodsType: item.goodsType,
                    packageTotal: item.packageCount,
                    buyerMessage: item.remark,
                    weight: item.weight,
                    collectionMoney: item.cod };

                }); // 发起新增订单请求
                _context7.next = 7;return (
                  (0, _service.addOrder)({
                    senderInfo: JSON.stringify(senderInfo),
                    recInfoList: JSON.stringify(recInfoList) }));case 7:res = _context7.sent;
                // 标识已经收、寄件信息已经下过单了

                this.setData({
                  orderDataIsUse: true });


                if (res.status) {
                  uni.setStorageSync('newOrder', 'true'); // 订单列表(订单id、code)

                  orderList = res.result; // 存储订单信息列表

                  uni.setStorageSync('printOrderList', JSON.stringify(orderList));
                  uni.hideLoading();
                  uni.setStorageSync('newOrderRecieve', [
                  {
                    goodsType: '生活用品',
                    packageCount: 1,
                    weight: 1,
                    remark: '' }]);


                  this.setData(
                  {
                    submitResult: orderList,
                    canSubmit: false,
                    receive: [
                    {
                      goodsType: '生活用品',
                      packageCount: 1,
                      weight: 1,
                      remark: '' }] },



                  function () {
                    if (_this9.hobbyText === '提交') {
                      // 跳转到“待打印”页面
                      uni.switchTab({
                        url: '/pages/printing/printing' });

                      uni.hideLoading();
                    } else if (_this9.hobbyText === '提交给快递员打印') {
                      _this9.submitToCourier();
                    } else if (_this9.hobbyText === '直接打印') {
                      _this9.submitPrint();
                    } else if (_this9.hobbyText === '提交给供货商') {
                      _this9.submitSupplierConfig();
                    }
                  });

                } else {
                  uni.showToast({
                    title: res.message,
                    icon: 'none',
                    mask: true });

                }case 10:case "end":return _context7.stop();}}}, _callee7, this);}));function submitOrderRequest() {return _submitOrderRequest.apply(this, arguments);}return submitOrderRequest;}(),


    /**
                                                                                                                                                                                                       * 获取订单信息
                                                                                                                                                                                                       */
    getOrderInfo: function () {var _getOrderInfo = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee8(tid, shopId) {var _this10 = this;var res, orderInfo, sendAddress, recAddress;return _regenerator.default.wrap(function _callee8$(_context8) {while (1) {switch (_context8.prev = _context8.next) {case 0:_context8.prev = 0;_context8.next = 3;return (

                  (0, _service.selectOrderInfo)({
                    tid: tid,
                    shopId: shopId }));case 3:res = _context8.sent;


                if (res.status) {
                  orderInfo = res.result.orderInfo;
                  orderInfo.shopName = res.result.shopName;
                  sendAddress = {
                    name: orderInfo.sendMan,
                    phone: orderInfo.sendPhone || orderInfo.sendMobile,
                    province: orderInfo.sendProvince,
                    city: orderInfo.sendCity,
                    district: orderInfo.sendCounty,
                    address: orderInfo.sendAddress,
                    isDefault: false };

                  recAddress = {
                    name: orderInfo.recMan,
                    phone: orderInfo.recPhone || orderInfo.recMobile,
                    province: orderInfo.recProvince,
                    city: orderInfo.recCity,
                    district: orderInfo.recCounty,
                    address: orderInfo.recAddress,
                    goodsType: res.result.goodsInfo[0].title,
                    packageCount: res.result.goodsInfo[0].num,
                    remark: orderInfo.buyerMessage || '',
                    weight: orderInfo.weight ? orderInfo.weight / 1000 : 1,
                    cod: orderInfo.collectionMoney || null };

                  this.setData(
                  {
                    send: sendAddress,
                    receive: [recAddress] },

                  function () {
                    _this10.setData({
                      canSubmit: _this10.validateOrderInfo() });

                  });

                }_context8.next = 10;break;case 7:_context8.prev = 7;_context8.t0 = _context8["catch"](0);

                console.warn('订单详情', _context8.t0);case 10:case "end":return _context8.stop();}}}, _callee8, this, [[0, 7]]);}));function getOrderInfo(_x6, _x7) {return _getOrderInfo.apply(this, arguments);}return getOrderInfo;}(),



    /**
                                                                                                                                                                                                                                         * 获取默认寄件人地址
                                                                                                                                                                                                                                         */
    getDefaultSendAddress: function () {var _getDefaultSendAddress2 = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee9() {var res;return _regenerator.default.wrap(function _callee9$(_context9) {while (1) {switch (_context9.prev = _context9.next) {case 0:_context9.next = 2;return (
                  (0, _service.getDefaultSendAddress)({}));case 2:res = _context9.sent;

                if (res.status) {
                  this.setData({
                    send: {
                      id: res.result.id,
                      name: res.result.senderName,
                      phone: res.result.senderPhone || res.result.senderMobilePhone,
                      province: res.result.senderProvince,
                      city: res.result.senderCity,
                      district: res.result.senderCountry,
                      address: res.result.senderAddr,
                      isDefault: res.result.isDefault === '1' } });


                }case 4:case "end":return _context9.stop();}}}, _callee9, this);}));function getDefaultSendAddress() {return _getDefaultSendAddress2.apply(this, arguments);}return getDefaultSendAddress;}(),


    /**
                                                                                                                                                                                                                * 跳转到编辑收件人信息页面
                                                                                                                                                                                                                */
    toEditReceiveInfo: function toEditReceiveInfo(e) {
      var index = e.index;
      uni.navigateTo({
        url: "/pages/newAddress/newAddress?mode=2&index=".concat(index, "&address=").concat(encodeURIComponent(JSON.stringify(this.receive[index]))) });

    },

    /**
        * 跳转到添加收件人页面
        */
    toAddReceiveInfo: function toAddReceiveInfo(e) {
      uni.navigateTo({
        url: '/pages/newAddress/newAddress?mode=3' });

    },

    /**
        * 跳转到地址解析页面
        */
    toAddressAnalysis: function toAddressAnalysis() {
      uni.navigateTo({
        url: '/pages/addressAnalysis/addressAnalysis' });

    },

    handleUserAuth: function handleUserAuth() {var _this11 = this;
      if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
        (0, _service.wxGetUserInfo)().then(function (res) {
          if (!res) {
            _this11.setData({
              authVisible: true });

            return false;
          } else {
            (0, _service.wxLogin)().
            then(function (res) {return (0, _service.miniappLogin)(res);}).
            then(function (res) {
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

                return false;
              }

              return true;
            });
          }
        });
        return false;
      }

      return true;
    },

    /**
        * 跳转到收件人地址簿页面
        */
    toReceiveAddressBook: function toReceiveAddressBook() {
      if (!this.handleUserAuth()) {
        return;
      }

      uni.navigateTo({
        url: '/pages/receiveAddressBook/receiveAddressBook?mode=1' });

    },

    /**
        * 校验订单信息是否完整
        */
    validateOrderInfo: function validateOrderInfo() {
      // 校验寄件人信息
      var send = this.send;

      if ((0, _util.isBlank)(send.name) || (0, _util.isBlank)(send.phone) || (0, _util.isBlank)(send.province) || (0, _util.isBlank)(send.city) || (0, _util.isBlank)(send.district) || (0, _util.isBlank)(send.address)) {
        return false;
      } // 校验收件人信息

      var receive = this.receive;

      for (var i = 0; i < receive.length; i++) {
        if (
        (0, _util.isBlank)(receive[i].name) ||
        (0, _util.isBlank)(receive[i].phone) ||
        (0, _util.isBlank)(receive[i].province) ||
        (0, _util.isBlank)(receive[i].city) ||
        (0, _util.isBlank)(receive[i].district) ||
        (0, _util.isBlank)(receive[i].address) ||
        (0, _util.isBlank)(receive[i].goodsType))
        {
          return false;
        }
      }

      return true;
    },

    touchmove: function touchmove() {
      return;
    },

    catchtouchmove: function catchtouchmove() {
      console.log('占位：函数 catchtouchmove 未声明');
    } } };exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 407:
/*!*************************************************************************************************!*\
  !*** D:/产品三部/keeping-mini-uni_uni/pages/newOrder/newOrder.vue?vue&type=style&index=0&lang=css& ***!
  \*************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../HBuilderX.2.7.9.20200527.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./newOrder.vue?vue&type=style&index=0&lang=css& */ 408);
/* harmony import */ var _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_2_7_9_20200527_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_newOrder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 408:
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/产品三部/keeping-mini-uni_uni/pages/newOrder/newOrder.vue?vue&type=style&index=0&lang=css& ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[400,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/newOrder/newOrder.js.map