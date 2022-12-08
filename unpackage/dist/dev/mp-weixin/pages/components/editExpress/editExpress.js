(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/components/editExpress/editExpress"],{

/***/ 261:
/*!*******************************************************************************************************************!*\
  !*** D:/courierHouse/管家小程序/keeping-mini-uniapp/main.js?{"page":"pages%2Fcomponents%2FeditExpress%2FeditExpress"} ***!
  \*******************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(createPage) {__webpack_require__(/*! uni-pages */ 5);


var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 4));
var _editExpress = _interopRequireDefault(__webpack_require__(/*! ./pages/components/editExpress/editExpress.vue */ 262));function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };} // @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;createPage(_editExpress.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["createPage"]))

/***/ }),

/***/ 262:
/*!**********************************************************************************************!*\
  !*** D:/courierHouse/管家小程序/keeping-mini-uniapp/pages/components/editExpress/editExpress.vue ***!
  \**********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _editExpress_vue_vue_type_template_id_4706d086_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./editExpress.vue?vue&type=template&id=4706d086&scoped=true& */ 263);
/* harmony import */ var _editExpress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./editExpress.vue?vue&type=script&lang=js& */ 265);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _editExpress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _editExpress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _editExpress_vue_vue_type_style_index_0_id_4706d086_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./editExpress.vue?vue&type=style&index=0&id=4706d086&lang=scss&scoped=true& */ 267);
/* harmony import */ var _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 30);

var renderjs





/* normalize component */

var component = Object(_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _editExpress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _editExpress_vue_vue_type_template_id_4706d086_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _editExpress_vue_vue_type_template_id_4706d086_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "4706d086",
  null,
  false,
  _editExpress_vue_vue_type_template_id_4706d086_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/components/editExpress/editExpress.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 263:
/*!*****************************************************************************************************************************************!*\
  !*** D:/courierHouse/管家小程序/keeping-mini-uniapp/pages/components/editExpress/editExpress.vue?vue&type=template&id=4706d086&scoped=true& ***!
  \*****************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_template_id_4706d086_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./editExpress.vue?vue&type=template&id=4706d086&scoped=true& */ 264);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_template_id_4706d086_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_template_id_4706d086_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_template_id_4706d086_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_template_id_4706d086_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 264:
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/courierHouse/管家小程序/keeping-mini-uniapp/pages/components/editExpress/editExpress.vue?vue&type=template&id=4706d086&scoped=true& ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
<<<<<<< HEAD
<<<<<<< HEAD
      return Promise.all(/*! import() | components/region/region */[__webpack_require__.e("common/vendor"), __webpack_require__.e("components/region/region")]).then(__webpack_require__.bind(null, /*! @/components/region/region.vue */ 1004))
    },
    uniIcons: function() {
      return Promise.all(/*! import() | uni_modules/uni-icons/components/uni-icons/uni-icons */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uni-icons/components/uni-icons/uni-icons.vue */ 1025))
=======
      return __webpack_require__.e(/*! import() | components/region/region */ "components/region/region").then(__webpack_require__.bind(null, /*! @/components/region/region.vue */ 969))
    },
    uniIcons: function() {
      return Promise.all(/*! import() | uni_modules/uni-icons/components/uni-icons/uni-icons */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uni-icons/components/uni-icons/uni-icons.vue */ 990))
>>>>>>> 55c1e08 (fix: 寄件码修海)
=======
      return __webpack_require__.e(/*! import() | components/region/region */ "components/region/region").then(__webpack_require__.bind(null, /*! @/components/region/region.vue */ 1004))
    },
    uniIcons: function() {
      return Promise.all(/*! import() | uni_modules/uni-icons/components/uni-icons/uni-icons */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uni-icons/components/uni-icons/uni-icons.vue */ 1025))
>>>>>>> 4cd69b4 (fix: 订单详情-寄件码和邀请下单)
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

/***/ 265:
/*!***********************************************************************************************************************!*\
  !*** D:/courierHouse/管家小程序/keeping-mini-uniapp/pages/components/editExpress/editExpress.vue?vue&type=script&lang=js& ***!
  \***********************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./editExpress.vue?vue&type=script&lang=js& */ 266);
/* harmony import */ var _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 266:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/courierHouse/管家小程序/keeping-mini-uniapp/pages/components/editExpress/editExpress.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;var _regenerator = _interopRequireDefault(__webpack_require__(/*! ./node_modules/@babel/runtime/regenerator */ 10));












































































































































































































































































































var _regenerator2 = _interopRequireDefault(__webpack_require__(/*! ../../../libs/regenerator */ 13));
<<<<<<< HEAD
<<<<<<< HEAD
var _util = __webpack_require__(/*! ../../../utils/util */ 42);
var _service = __webpack_require__(/*! ../../../utils/service */ 9);function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };}function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {try {var info = gen[key](arg);var value = info.value;} catch (error) {reject(error);return;}if (info.done) {resolve(value);} else {Promise.resolve(value).then(_next, _throw);}}function _asyncToGenerator(fn) {return function () {var self = this,args = arguments;return new Promise(function (resolve, reject) {var gen = fn.apply(self, args);function _next(value) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);}function _throw(err) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);}_next(undefined);});};}function ownKeys(object, enumerableOnly) {var keys = Object.keys(object);if (Object.getOwnPropertySymbols) {var symbols = Object.getOwnPropertySymbols(object);if (enumerableOnly) symbols = symbols.filter(function (sym) {return Object.getOwnPropertyDescriptor(object, sym).enumerable;});keys.push.apply(keys, symbols);}return keys;}function _objectSpread(target) {for (var i = 1; i < arguments.length; i++) {var source = arguments[i] != null ? arguments[i] : {};if (i % 2) {ownKeys(Object(source), true).forEach(function (key) {_defineProperty(target, key, source[key]);});} else if (Object.getOwnPropertyDescriptors) {Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));} else {ownKeys(Object(source)).forEach(function (key) {Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));});}}return target;}function _defineProperty(obj, key, value) {if (key in obj) {Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true });} else {obj[key] = value;}return obj;}var iIcon = function iIcon() {__webpack_require__.e(/*! require.ensure | components/icon/index */ "components/icon/index").then((function () {return resolve(__webpack_require__(/*! @/components/icon/index */ 997));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var iPopup = function iPopup() {__webpack_require__.e(/*! require.ensure | components/popup/index */ "components/popup/index").then((function () {return resolve(__webpack_require__(/*! @/components/popup/index */ 911));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var region = function region() {Promise.all(/*! require.ensure | components/region/region */[__webpack_require__.e("common/vendor"), __webpack_require__.e("components/region/region")]).then((function () {return resolve(__webpack_require__(/*! @/components/region/region */ 1004));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};
=======
var _util = __webpack_require__(/*! ../../../utils/util */ 39);
var _service = __webpack_require__(/*! ../../../utils/service */ 9);function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };}function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {try {var info = gen[key](arg);var value = info.value;} catch (error) {reject(error);return;}if (info.done) {resolve(value);} else {Promise.resolve(value).then(_next, _throw);}}function _asyncToGenerator(fn) {return function () {var self = this,args = arguments;return new Promise(function (resolve, reject) {var gen = fn.apply(self, args);function _next(value) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);}function _throw(err) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);}_next(undefined);});};}function ownKeys(object, enumerableOnly) {var keys = Object.keys(object);if (Object.getOwnPropertySymbols) {var symbols = Object.getOwnPropertySymbols(object);if (enumerableOnly) symbols = symbols.filter(function (sym) {return Object.getOwnPropertyDescriptor(object, sym).enumerable;});keys.push.apply(keys, symbols);}return keys;}function _objectSpread(target) {for (var i = 1; i < arguments.length; i++) {var source = arguments[i] != null ? arguments[i] : {};if (i % 2) {ownKeys(Object(source), true).forEach(function (key) {_defineProperty(target, key, source[key]);});} else if (Object.getOwnPropertyDescriptors) {Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));} else {ownKeys(Object(source)).forEach(function (key) {Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));});}}return target;}function _defineProperty(obj, key, value) {if (key in obj) {Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true });} else {obj[key] = value;}return obj;}var iIcon = function iIcon() {__webpack_require__.e(/*! require.ensure | components/icon/index */ "components/icon/index").then((function () {return resolve(__webpack_require__(/*! @/components/icon/index */ 962));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var iPopup = function iPopup() {__webpack_require__.e(/*! require.ensure | components/popup/index */ "components/popup/index").then((function () {return resolve(__webpack_require__(/*! @/components/popup/index */ 890));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var region = function region() {__webpack_require__.e(/*! require.ensure | components/region/region */ "components/region/region").then((function () {return resolve(__webpack_require__(/*! @/components/region/region */ 969));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};
>>>>>>> 55c1e08 (fix: 寄件码修海)
=======
var _util = __webpack_require__(/*! ../../../utils/util */ 42);
var _service = __webpack_require__(/*! ../../../utils/service */ 9);function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };}function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {try {var info = gen[key](arg);var value = info.value;} catch (error) {reject(error);return;}if (info.done) {resolve(value);} else {Promise.resolve(value).then(_next, _throw);}}function _asyncToGenerator(fn) {return function () {var self = this,args = arguments;return new Promise(function (resolve, reject) {var gen = fn.apply(self, args);function _next(value) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);}function _throw(err) {asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);}_next(undefined);});};}function ownKeys(object, enumerableOnly) {var keys = Object.keys(object);if (Object.getOwnPropertySymbols) {var symbols = Object.getOwnPropertySymbols(object);if (enumerableOnly) symbols = symbols.filter(function (sym) {return Object.getOwnPropertyDescriptor(object, sym).enumerable;});keys.push.apply(keys, symbols);}return keys;}function _objectSpread(target) {for (var i = 1; i < arguments.length; i++) {var source = arguments[i] != null ? arguments[i] : {};if (i % 2) {ownKeys(Object(source), true).forEach(function (key) {_defineProperty(target, key, source[key]);});} else if (Object.getOwnPropertyDescriptors) {Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));} else {ownKeys(Object(source)).forEach(function (key) {Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));});}}return target;}function _defineProperty(obj, key, value) {if (key in obj) {Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true });} else {obj[key] = value;}return obj;}var iIcon = function iIcon() {__webpack_require__.e(/*! require.ensure | components/icon/index */ "components/icon/index").then((function () {return resolve(__webpack_require__(/*! @/components/icon/index */ 997));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var iPopup = function iPopup() {__webpack_require__.e(/*! require.ensure | components/popup/index */ "components/popup/index").then((function () {return resolve(__webpack_require__(/*! @/components/popup/index */ 911));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var region = function region() {__webpack_require__.e(/*! require.ensure | components/region/region */ "components/region/region").then((function () {return resolve(__webpack_require__(/*! @/components/region/region */ 1004));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};
>>>>>>> 4cd69b4 (fix: 订单详情-寄件码和邀请下单)
var app = getApp();var _default =
{
  components: {
    iIcon: iIcon,
    iPopup: iPopup,
    region: region },

  data: function data() {
    return {
      goodsTypeList: ['文件', '数码产品', '生活用品', '服饰', '食品', '其他'],
      currentGoodsType: 2,
      otherGoodsType: '',
      otherGoodsTypeFocus: false,
      regionErrorTip: false,

      /**
                              * 传递过来的地址信息
                              */
      address: {
        weight: '',
        recProvince: '',
        recCity: '',
        recCounty: '',
        recAddress: '',
        recMan: '',
        recMobile: '',
        collectionMoney: '',
        title: '',
        sellerMessage: '',
        sendMan: '',
        sendMobile: '',
        sendPhone: '',
        sendProvince: '',
        sendCity: '',
        sendCounty: '',
        sendAddress: '',
        recPhone: '' },


      /**
                                   /**
                                    * 省市区选择器的值
                                    */
      region: '请选择省-市-区',

      /**
                           * 省市区选择是否可见
                           */
      regionVisible: false,

      /**
                             * 是否可以确认
                             */
      canConfirm: false,

      /**
                          * 是否打开物品信息弹窗
                          * **/
      goodsVisible: false,

      /**
                            * 是否展示文案‘请确保已在网点开通此服务’
                            * **/
      showCodHelpTips: false,

      nameErrorTip: '',
      phoneErrorTip: '',
      minWeightStatus: '',
      maxWeightStatus: '',
      nameLabel: '',
      addressLabel: '',
      typelook: '',
      changeAddress: {},
      daishouMoney: '',
      baojiaMoney: '',
      daofuMoney: '',
      money: '',
      incrementVisible: false,
      type: '',
      incrementPlaceholder: '' };

  },
  /**
      * 生命周期函数--监听页面加载
      */
  onLoad: function onLoad(options) {
    var address = JSON.parse(options.list); // 获取 region 组件

    // this.region = this.$mp.page.selectComponent('#region');
    this.getOrderDetail(address);
  },
  onShow: function onShow() {
    var pages = getCurrentPages();
    var currPage = pages[pages.length - 1];
    if (currPage.data.address == undefined || currPage.data.address == '') {
    } else {
      this.address = _objectSpread({}, currPage.data.address);
      this.changeAddress = _objectSpread({}, currPage.data.address);
      console.log(this.address);
    }
  },
  methods: {
    onEditRecAddress: function onEditRecAddress() {
      var rec = {
        address: this.address.recAddress,
        city: this.address.recCity,
        district: this.address.recCounty,
        name: this.address.recMan,
        phone: this.address.recMobile || this.address.recPhone,
        province: this.address.recProvince };

      uni.navigateTo({
        url: "/pagesPackage/newAddress/newAddress?mode=10&address=".concat(encodeURIComponent(JSON.stringify(rec))) });

    },
    /**
        * 跳转到收件人地址簿页面
        */
    toReceiveAddressBook: function toReceiveAddressBook() {
      uni.navigateTo({
        url: '/pagesPackage/receiveAddressBook/receiveAddressBook?mode=9' });

    },
    clearIncrementPop: function clearIncrementPop() {
      if (this.type === 'daishou') {
        this.daishouMoney = '';
      } else if (this.type === 'daofu') {
        this.daofuMoney = '';
      } else if (this.type === 'baojia') {
        this.baojiaMoney = '';
      }
      this.closeIncrementPop();
    },
    sureIncrementPop: function sureIncrementPop() {
      if (this.type === 'daishou') {
        if (!this.money || parseFloat(this.money) < 1 || parseFloat(this.money) > 10000) {
          uni.showToast({
            title: '代收金额需为1~10000元',
            icon: 'none',
            mask: true });

          return;
        }
        this.daishouMoney = this.money;
      } else if (this.type === 'daofu') {
        if (!this.money || parseFloat(this.money) < 1 || parseFloat(this.money) > 200) {
          uni.showToast({
            title: '到付金额需为1~200元',
            icon: 'none',
            mask: true });

          return;
        }
        this.daofuMoney = this.money;
      } else if (this.type === 'baojia') {
        if (!this.money || parseFloat(this.money) < 1 || parseFloat(this.money) > 30000) {
          uni.showToast({
            title: '保价金额需为1~30000元',
            icon: 'none',
            mask: true });

          return;
        }
        this.baojiaMoney = this.money;
      }
      this.closeIncrementPop();
    },
    showPop: function showPop(type) {
      this.type = type;
      if ((type === 'daishou' || type === 'baojia') && this.daofuMoney || type === 'daofu' && (this.daishouMoney || this.baojiaMoney)) {
        return;
      }
      if (type === 'daishou') {
        this.money = this.daishouMoney;
        this.incrementPlaceholder = '请输入1-10000（仅保留2位小数）';
      } else if (type === 'daofu') {
        this.money = this.daofuMoney;
        this.incrementPlaceholder = '请输入1-200（仅保留2位小数）';
      } else if (type === 'baojia') {
        this.money = this.baojiaMoney;
        this.incrementPlaceholder = '请输入1-30000之间的整数';
      }
      this.incrementVisible = true;
    },
    closeIncrementPop: function closeIncrementPop() {
      this.money = '';
      this.incrementVisible = false;
    },
    // 获取订单详情
    getOrderDetail: function () {var _getOrderDetail = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee(list) {var res, address;return _regenerator.default.wrap(function _callee$(_context) {while (1) {switch (_context.prev = _context.next) {case 0:_context.prev = 0;_context.next = 3;return (

                  (0, _service.selectOrderInfoV2)({
                    id: list.id,
                    shopId: list.shopId }));case 3:res = _context.sent;


                if (res.status) {
                  address = res.result.orderInfo;
                  this.setData({
                    address: _objectSpread(_objectSpread({}, res.result.goodsInfo[0]), res.result.orderInfo),
                    region: address.recProvince && address.recCity && address.recCounty ? "".concat(address.recProvince, "-").concat(address.recCity, "-").concat(address.recCounty) : '请选择省-市-区' });

                  this.setData({
                    'address.weight': this.address.weight > 0 ? parseFloat(this.address.weight) : 1000,
                    'address.collectionMoney': this.address.collectionMoney ? this.address.collectionMoney : null,
                    'address.freightMoney': this.address.freightMoney ? this.address.freightMoney : null,
                    'address.topayMoney': this.address.topayMoney ? this.address.topayMoney : null });

                }_context.next = 10;break;case 7:_context.prev = 7;_context.t0 = _context["catch"](0);

                console.warn('订单详情', _context.t0);case 10:case "end":return _context.stop();}}}, _callee, this, [[0, 7]]);}));function getOrderDetail(_x) {return _getOrderDetail.apply(this, arguments);}return getOrderDetail;}(),



    /**
                                                                                                                                                                                                                                      * 选择省市区
                                                                                                                                                                                                                                      */
    getRegionData: function getRegionData() {
      this.$refs.regionRef.showRegion();
      this.setData({
        regionVisible: true });

    },

    /**
        * 取消省市区选择
        */
    cancelRegion: function cancelRegion() {var _this = this;
      setTimeout(function () {
        _this.setData({
          regionVisible: false });

      }, 100);
    },

    /**
        * 确定省市区选择
        */
    confirmRegion: function confirmRegion() {var _this$setData,_this2 = this;
      var region = this.$refs.regionRef.$data;
      var province = region.provinceList[region.regionIndex[0]]['text'];
      var city = region.cityList[region.regionIndex[1]]['text'];
      var district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';
      this.setData((_this$setData = {

        region: "".concat(province, "-").concat(city, "-").concat(district) }, _defineProperty(_this$setData,
      'address.recProvince', province), _defineProperty(_this$setData,
      'address.recCity', city), _defineProperty(_this$setData,
      'address.recCounty', district), _defineProperty(_this$setData, "regionErrorTip",
      null), _this$setData),

      function () {
        _this2.$refs.regionRef.hideRegion();
        _this2.validateCanConfirm();
      });

    },

    /**
        * 定位
        */
    locationAddress: function locationAddress() {var _this3 = this;
      uni.chooseLocation({
        success: function success(res) {
          (0, _service.parseAddress)({
            address: res.address }).

          then(function (res) {var _this3$setData;
            var address = res.result[0].address;
            var regionErrorTip;
            _this3.setData((_this3$setData = {

              regionErrorTip: (regionErrorTip = (0, _util.validateAddress)(address.province, address.city, address.county)) ? "\u8BF7\u9009\u62E9\u6B63\u786E\u7684".concat(regionErrorTip, "\u4FE1\u606F") : null,
              region: address.province && address.city && address.county ? "".concat(address.province, "-").concat(address.city, "-").concat(address.county) : '请选择省-市-区' }, _defineProperty(_this3$setData,
            'address.recProvince', address.province), _defineProperty(_this3$setData,
            'address.recCity', address.city), _defineProperty(_this3$setData,
            'address.recCounty', address.county), _defineProperty(_this3$setData,
            'address.recAddress', address.detail), _this3$setData),

            function () {
              _this3.validateCanConfirm();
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

    /**
        * 输入时动态校验
        */
    validateAddress: function validateAddress(address) {
      if ((0, _util.isBlank)(address.recMan)) {
        return false;
      }

      if ((0, _util.isBlank)(address.recMobile)) {
        return false;
      }

      if ((0, _util.isBlank)(address.recProvince) || (0, _util.isBlank)(address.recCity) || (0, _util.isBlank)(address.recCounty)) {
        return false;
      }

      if ((0, _util.isBlank)(address.recAddress)) {
        return false;
      }

      return true;
    },

    /**
        * 监听详细地址输入
        */
    listenAddress: function listenAddress(e) {var _this4 = this;
      this.setData(_defineProperty({},

      'address.recAddress', e.detail.value),

      function () {
        _this4.validateCanConfirm();
      });

    },

    /**
        * 监听姓名输入
        */
    listenName: function listenName(e) {var _this$setData3,_this5 = this;
      this.setData((_this$setData3 = {}, _defineProperty(_this$setData3,

      'address.recMan', e.detail.value), _defineProperty(_this$setData3, "nameErrorTip",
      !(0, _util.isBlank)(e.detail.value) ? null : '请输入姓名'), _this$setData3),

      function () {
        _this5.validateCanConfirm();
      });

    },

    /**
        * 监听电话输入
        */
    listenPhone: function listenPhone(e) {var _this$setData4,_this6 = this;
      var tmp = e.detail.value.replace(/[^0-9-\*]/g, '');
      this.setData((_this$setData4 = {}, _defineProperty(_this$setData4,

      'address.recMobile', app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? (0, _util.changeTel)(tmp) : tmp), _defineProperty(_this$setData4, "phoneErrorTip",
      !(0, _util.isBlank)(tmp) ? null : '请输入手机号'), _this$setData4),

      function () {
        _this6.validateCanConfirm();
      });

    },

    onBlurPhone: function onBlurPhone(e) {
      var phone = e.detail.value.replace(/\D/g, '');
      var tmp = /^[1][3-9]\d{9}$/;
      var reg = new RegExp(tmp, 'g');

      if (reg.exec(phone)) {var _this$setData5;
        this.setData((_this$setData5 = {}, _defineProperty(_this$setData5,
        'address.recMobile', phone), _defineProperty(_this$setData5, "phoneErrorTip",
        null), _this$setData5));

      }
    },

    // 打开物品信息弹窗
    showGoods: function showGoods() {
      console.log(this.address);
      var currentGoodsType = this.goodsTypeList.indexOf(this.address.title);

      if (currentGoodsType === -1) {
        currentGoodsType = 5;
      }
      this.changeAddress = _objectSpread({}, this.address);
      this.setData({
        // collectionMoney: item.daishouMoney,
        // freightMoney: item.baojiaMoney,
        // topayMoney: item.daofuMoney
        daishouMoney: this.changeAddress.collectionMoney || '',
        baojiaMoney: this.changeAddress.freightMoney || '',
        daofuMoney: this.changeAddress.topayMoney || '',
        currentGoodsType: currentGoodsType,
        goodsVisible: true });

      console.log(this.daishouMoney);
      console.log(this.baojiaMoney);
      console.log(this.daofuMoney);
    },

    // 关闭物品信息弹窗
    closeGoods: function closeGoods() {
      console.log(this.address);
      console.log(this.changeAddress);
      this.setData({
        goodsVisible: false });

    },

    // 包裹件数，重量减
    bindMinus: function bindMinus(e) {
      var type = e.currentTarget.dataset.type;
      var nums = this.changeAddress.weight / 1000;

      if (nums > 1) {
        nums--;
      } else {
        return;
      }

      this.setNumsData(nums, type);
    },

    // 包裹件数,重量加
    bindPlus: function bindPlus(e) {
      var type = e.currentTarget.dataset.type;
      var nums = this.changeAddress.weight / 1000;

      if (nums < 100) {
        nums++;
      } else {
        return;
      }

      this.setNumsData(nums, type);
    },

    //数量改变设置
    setNumsData: function setNumsData(nums, text) {var _this7 = this;
      var minStatus = 'normal';
      var maxStatus = 'normal';

      if (nums <= 1) {
        nums = 1;
        minStatus = 'disabled';
      }

      if (text === 'weight') {
        if (nums >= 100) {
          nums = 100;
          maxStatus = 'disabled';
        }
        this.$nextTick(function () {var _this7$setData;
          _this7.setData((_this7$setData = {}, _defineProperty(_this7$setData,
          'changeAddress.weight', nums * 1000), _defineProperty(_this7$setData, "minWeightStatus",
          minStatus), _defineProperty(_this7$setData, "maxWeightStatus",
          maxStatus), _this7$setData));

        });
      }
    },

    onBlurWeight: function onBlurWeight(e) {
      console.log(e);
      var weight;

      if (/^[0-9]{0,}(.[0-9]{1})$/g.test(e.detail.value)) {
        weight = +parseFloat(e.detail.value).toFixed(1);
      } else if (/^[0-9]{0,}(.[0-9]{2,})$/g.test(e.detail.value)) {
        weight = +parseFloat(e.detail.value).toFixed(2);
      } else {
        weight = parseInt(e.detail.value);
      }

      if (weight == null || weight <= 0 || weight > 100) {
        uni.showToast({
          title: '重量需为1~100kg',
          icon: 'none',
          mask: true });

      }

      this.setData(_defineProperty({},
      'changeAddress.weight', weight * 1000 || 1000));

    },

    codHelp: function codHelp(e) {
      uni.showToast({
        title: '此服务需先由网点为您开通，具体请咨询对应网点',
        icon: 'none',
        mask: true });

    },

    // 代收金额输入时触发,如果有值就展示代收货款提示文案
    onInputCod: function onInputCod(e) {
      var showCodHelpTips = e.detail.value.length > 0;

      if (showCodHelpTips != this.showCodHelpTips) {
        this.setData({
          showCodHelpTips: showCodHelpTips });

      }
    },

    onBlurCod: function onBlurCod(e) {
      var cod;

      if (/^[0-9]{0,}(.[0-9]{1,})$/g.test(e.detail.value)) {
        cod = +parseFloat(e.detail.value).toFixed(1);
      } else {
        cod = parseInt(e.detail.value);
      }

      if (cod != null && (cod <= 0 || cod > 10000)) {
        uni.showToast({
          title: '代收金额需为1~10000元',
          icon: 'none',
          mask: true });

      }

      this.setData(_defineProperty({},
      'changeAddress.collectionMoney', cod || null));

    },

    onBlurOtherGoodsType: function onBlurOtherGoodsType(e) {
      this.setData(_defineProperty({},
      'changeAddress.title', e.detail.value));

    },

    onChangeGoodsType: function onChangeGoodsType(e) {var _this$setData9;
      var index = e.currentTarget.dataset.index;
      this.setData((_this$setData9 = {
        currentGoodsType: index }, _defineProperty(_this$setData9,
      'changeAddress.title', index === 5 ? '' : this.goodsTypeList[index]), _defineProperty(_this$setData9, "otherGoodsTypeFocus",
      true), _this$setData9));

    },

    // 物品信息提交
    onConfirm: function onConfirm() {
      var weight = this.changeAddress.weight / 1000;
      var cod = this.changeAddress.collectionMoney;
      var goodsType = this.currentGoodsType;
      this.changeAddress.collectionMoney = this.daishouMoney;
      this.changeAddress.freightMoney = this.baojiaMoney;
      this.changeAddress.topayMoney = this.daofuMoney;
      if (weight == null || weight <= 0 || weight > 100) {
        uni.showToast({
          title: '重量需为1~100kg',
          icon: 'none',
          mask: true });

        return;
      }

      if (this.address.collectionMoney && !this.daishouMoney || this.address.freightMoney && !this.baojiaMoney || this.address.topayMoney && !this.daofuMoney) {
        uni.showToast({
          title: '编辑订单不能消除增值服务',
          icon: 'none',
          mask: true });

        return;
      }

      if (goodsType === 5 && (0, _util.isBlank)(this.changeAddress.title)) {
        uni.showToast({
          title: '物品类型不能为空',
          icon: 'none',
          mask: true });

        return;
      }
      console.log(this.address);
      console.log(this.changeAddress);
      this.setData({
        address: this.changeAddress });

      console.log(this.address);
      this.closeGoods();
    },

    // 填写寄件人
    toEditSend: function toEditSend() {
      var send = {
        address: this.address.sendAddress,
        city: this.address.sendCity,
        district: this.address.sendCounty,
        isDefault: false,
        name: this.address.sendMan,
        phone: this.address.sendMobile || this.address.sendPhone,
        province: this.address.sendProvince };

      uni.navigateTo({
        url: "/pagesPackage/newAddress/newAddress?mode=9&address=".concat(encodeURIComponent(JSON.stringify(send))) });

    },

    // 跳转到寄件人地址簿
    toAddressBook: function toAddressBook() {
      uni.navigateTo({
        url: "/pagesPackage/sendAddressBook/sendAddressBook?mode=4" });

    },

    /**
        * 绑定用户输入的备注
        */
    onInputRemark: function onInputRemark(e) {
      this.setData(_defineProperty({},
      'address.sellerMessage', e.detail.value));

    },

    // 编辑订单提交
    submitOrder: function submitOrder() {
      var address = this.address;
      console.log(address);

      if (this.nameErrorTip) {
        uni.showToast({
          title: '请核对收件人姓名',
          icon: 'none',
          mask: true });

        return;
      }

      if (this.phoneErrorTip || !(0, _util.isMobileOrTel)(address.recMobile || address.recPhone)) {
        uni.showToast({
          title: '请核对收件人手机号',
          icon: 'none',
          mask: true });

        return;
      }

      if (!address.recAddress) {
        uni.showToast({
          title: '请输入收件人的详细地址',
          icon: 'none',
          mask: true });

        return;
      }

      if (address.recAddress.length < 4) {
        uni.showToast({
          title: '详细地址必须在4-50个汉字之间',
          icon: 'none',
          mask: true });

        return false;
      }

      (0, _service.editMiniOrder)({
        id: address.id,
        sendMan: address.sendMan,
        sendPhone: address.sendMobile || address.sendPhone,
        sendProvince: address.sendProvince,
        sendCity: address.sendCity,
        sendCounty: address.sendCounty,
        sendAddress: address.sendAddress,
        recMan: address.recMan,
        recPhone: address.recMobile || address.recPhone,
        recProvince: address.recProvince,
        recCity: address.recCity,
        recCounty: address.recCounty,
        recAddress: address.recAddress,
        goodsType: address.title,
        remark: address.sellerMessage,
        weight: address.weight,
        collectionMoney: address.collectionMoney ? parseFloat(address.collectionMoney) : 0,
        freightMoney: address.freightMoney ? parseFloat(address.freightMoney) : 0,
        topayMoney: address.topayMoney ? parseFloat(address.topayMoney) : 0 }).
      then(function (res) {
        if (res.status) {
          uni.navigateBack({
            delta: 1 });

        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true });

        }
      });
    },

    onTouchMove: function onTouchMove() {
      return;
    } } };exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 267:
/*!********************************************************************************************************************************************************!*\
  !*** D:/courierHouse/管家小程序/keeping-mini-uniapp/pages/components/editExpress/editExpress.vue?vue&type=style&index=0&id=4706d086&lang=scss&scoped=true& ***!
  \********************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_style_index_0_id_4706d086_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--8-oneOf-1-3!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../soft/HBuilderX.3.5.3.20220729/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./editExpress.vue?vue&type=style&index=0&id=4706d086&lang=scss&scoped=true& */ 268);
/* harmony import */ var _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_style_index_0_id_4706d086_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_style_index_0_id_4706d086_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_style_index_0_id_4706d086_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_style_index_0_id_4706d086_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_soft_HBuilderX_3_5_3_20220729_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_editExpress_vue_vue_type_style_index_0_id_4706d086_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 268:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/courierHouse/管家小程序/keeping-mini-uniapp/pages/components/editExpress/editExpress.vue?vue&type=style&index=0&id=4706d086&lang=scss&scoped=true& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[261,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/components/editExpress/editExpress.js.map