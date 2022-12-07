(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["components/imageCropper/image-cropper"],{

/***/ 1033:
/*!*******************************************************************************************************************!*\
  !*** /Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/components/imageCropper/image-cropper.vue ***!
  \*******************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _image_cropper_vue_vue_type_template_id_d616f80e___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./image-cropper.vue?vue&type=template&id=d616f80e& */ 1034);
/* harmony import */ var _image_cropper_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./image-cropper.vue?vue&type=script&lang=js& */ 1036);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _image_cropper_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _image_cropper_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _image_cropper_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./image-cropper.vue?vue&type=style&index=0&lang=css& */ 1038);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 30);

var renderjs





/* normalize component */

var component = Object(_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _image_cropper_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _image_cropper_vue_vue_type_template_id_d616f80e___WEBPACK_IMPORTED_MODULE_0__["render"],
  _image_cropper_vue_vue_type_template_id_d616f80e___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _image_cropper_vue_vue_type_template_id_d616f80e___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "components/imageCropper/image-cropper.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 1034:
/*!**************************************************************************************************************************************************!*\
  !*** /Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/components/imageCropper/image-cropper.vue?vue&type=template&id=d616f80e& ***!
  \**************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_template_id_d616f80e___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./image-cropper.vue?vue&type=template&id=d616f80e& */ 1035);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_template_id_d616f80e___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_template_id_d616f80e___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_template_id_d616f80e___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_template_id_d616f80e___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 1035:
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!/Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/components/imageCropper/image-cropper.vue?vue&type=template&id=d616f80e& ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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

/***/ 1036:
/*!********************************************************************************************************************************************!*\
  !*** /Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/components/imageCropper/image-cropper.vue?vue&type=script&lang=js& ***!
  \********************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./image-cropper.vue?vue&type=script&lang=js& */ 1037);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1037:
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!/Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/components/imageCropper/image-cropper.vue?vue&type=script&lang=js& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0; //
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
var _default =
{
  data: function data() {
    return {
      el: 'image-cropper',
      //暂时无用
      info: uni.getSystemInfoSync(),
      INIT_IMGWIDTH: 0,
      //图片设置尺寸,此值不变（记录最初设定的尺寸）
      INIT_IMGHEIGHT: 0,
      //图片设置尺寸,此值不变（记录最初设定的尺寸）
      TIME_BG: null,
      //背景变暗延时函数
      TIME_CUT_CENTER: null,
      touch_img_relative: [
      {
        x: 0,
        y: 0 }],


      //鼠标和图片中心的相对位置
      flag_cut_touch: false,
      //是否是拖动裁剪框
      hypotenuse_length: 0,
      //双指触摸时斜边长度
      flag_img_endtouch: false,
      //是否结束触摸
      flag_bright: true,
      //背景是否亮
      canvas_overflow: true,
      //canvas缩略图是否在屏幕外面
      canvas_width: 200,
      canvas_height: 200,
      origin_x: 0.5,
      //图片旋转中心
      origin_y: 0.5,
      //图片旋转中心
      cut_animation: false,
      cut_animation_time: null,
      //是否开启图片和裁剪框过渡
      img_top: uni.getSystemInfoSync().windowHeight / 2,
      //图片上边距
      img_left: uni.getSystemInfoSync().windowWidth / 2,
      //图片左边距
      watchImage: {
        //监听截取框宽高变化
        width: function width(value, that) {
          if (value < that.min_width) {
            that.setData({
              width: that.min_width });

          }

          that._computeCutSize();

          that._imgMarginDetectionScale();
        },

        height: function height(value, that) {
          if (value < that.min_height) {
            that.setData({
              height: that.min_height });

          }

          that._computeCutSize();

          that._imgMarginDetectionScale();
        },

        angle: function angle(value, that) {
          //停止居中裁剪框，继续修改图片位置
          that._moveStop();

          if (that.limit_move) {
            if (that.angle % 90) {
              that.setData({
                angle: Math.round(that.angle / 90) * 90 });

              return;
            }
          }

          that._imgMarginDetectionScale();

          if (!that.canvas_overflow) {
            that._draw();
          }
        },

        cut_animation: function cut_animation(value, that) {
          //开启过渡300毫秒之后自动关闭
          clearTimeout(that.cut_animation_time);

          if (value) {
            that.cut_animation_time = setTimeout(function () {
              that.setData({
                cut_animation: false });

            }, 300);
          }
        },

        limit_move: function limit_move(value, that) {
          if (value) {
            if (that.angle % 90) {
              that.setData({
                angle: Math.round(that.angle / 90) * 90 });

            } else {
              that._imgMarginDetectionScale();

              if (!that.canvas_overflow) {
                that._draw();
              }
            }
          }
        },

        canvas_top: function canvas_top(value, that) {
          that._canvasDetectionPosition();
        },

        canvas_left: function canvas_left(value, that) {
          that._canvasDetectionPosition();
        },

        imgSrc: function imgSrc(value, that) {
          that.pushImg();
        },

        cut_top: function cut_top(value, that) {
          that._cutDetectionPosition();

          if (that.limit_move) {
            that._imgMarginDetectionScale();

            if (!that.canvas_overflow) {
              that._draw();
            }
          }
        },

        cut_left: function cut_left(value, that) {
          that._cutDetectionPosition();

          if (that.limit_move) {
            that._imgMarginDetectionScale();

            if (!that.canvas_overflow) {
              that._draw();
            }
          }
        } } };


  },
  props: {
    /**
            * 图片路径
            */
    imgSrc: {
      type: String },


    /**
                       * 裁剪框高度
                       */
    height: {
      type: Number,
      default: 200 },


    /**
                       * 裁剪框宽度
                       */
    width: {
      type: Number,
      default: 200 },


    /**
                       * 裁剪框最小尺寸
                       */
    min_width: {
      type: Number,
      default: 100 },

    min_height: {
      type: Number,
      default: 50 },


    /**
                      * 裁剪框最大尺寸
                      */
    max_width: {
      type: Number,
      default: 300 },

    max_height: {
      type: Number,
      default: 300 },


    /**
                       * 裁剪框禁止拖动
                       */
    disable_width: {
      type: Boolean,
      default: false },

    disable_height: {
      type: Boolean,
      default: false },


    /**
                         * 锁定裁剪框比例
                         */
    disable_ratio: {
      type: Boolean,
      default: false },


    /**
                         * 生成的图片尺寸相对剪裁框的比例
                         */
    export_scale: {
      type: Number,
      default: 3 },


    /**
                     * 生成的图片质量0-1
                     */
    quality: {
      type: Number,
      default: 1 },

    cut_top: {
      type: Number,
      default: null },

    cut_left: {
      type: Number,
      default: null },


    /**
                        * canvas上边距（不设置默认不显示）
                        */
    canvas_top: {
      type: Number,
      default: null },


    /**
                        * canvas左边距（不设置默认不显示）
                        */
    canvas_left: {
      type: Number,
      default: null },


    /**
                        * 图片宽度
                        */
    img_width: {
      type: null,
      default: null },


    /**
                        * 图片高度
                        */
    img_height: {
      type: null,
      default: null },


    /**
                        * 图片缩放比
                        */
    scale: {
      type: Number,
      default: 1 },


    /**
                     * 图片旋转角度
                     */
    angle: {
      type: Number,
      default: 0 },


    /**
                     * 最小缩放比
                     */
    min_scale: {
      type: Number,
      default: 0.5 },


    /**
                       * 最大缩放比
                       */
    max_scale: {
      type: Number,
      default: 2 },


    /**
                     * 是否禁用旋转
                     */
    disable_rotate: {
      type: Boolean,
      default: false },


    /**
                         * 是否限制移动范围(剪裁框只能在图片内)
                         */
    limit_move: {
      type: Boolean,
      default: false } },


  beforeMount: function beforeMount() {
    //启用数据监听
    this._watcherChange();

    this.INIT_IMGWIDTH = this.img_width;
    this.INIT_IMGHEIGHT = this.img_height;
    this.setData({
      canvas_height: this.height,
      canvas_width: this.width });


    this._initCanvas();

    if (this.imgSrc) {
      this.imgSrc = this.imgSrc;
    } //根据开发者设置的图片目标尺寸计算实际尺寸

    this._initImageSize(); //设置裁剪框大小>设置图片尺寸>绘制canvas

    this._computeCutSize(); //检查裁剪框是否在范围内

    this._cutDetectionPosition(); //检查canvas是否在范围内

    this._canvasDetectionPosition(); //初始化完成
    if (!this.imgSrc) {
      return false;
    }
    this.$emit('load', {
      detail: {
        cropper: this } });


  },
  methods: {
    /**
              * 上传图片
              */
    upload: function upload() {
      var that = this;
      uni.chooseImage({
        count: 1,
        sizeType: ['original', 'compressed'],
        sourceType: ['album', 'camera'],

        success: function success(res) {
          var tempFilePaths = res.tempFilePaths[0];
          that.pushImg(tempFilePaths);
        } });

    },

    /**
        * 返回图片信息
        */
    getImg: function getImg(getCallback) {var _this = this;
      this._draw(function () {
        uni.canvasToTempFilePath(
        {
          width: _this.width,
          height: Math.round(_this.height),
          destWidth: _this.width * _this.export_scale,
          destHeight: Math.round(_this.height) * _this.export_scale,
          fileType: 'png',
          quality: _this.quality,
          canvasId: _this.el,
          success: function success(res) {
            getCallback({
              url: res.tempFilePath,
              width: _this.width * _this.export_scale,
              height: _this.height * _this.export_scale });

          } },

        _this);

      });
    },

    /**
        * 设置图片动画
        * {
        *    x:10,//图片在原有基础上向下移动10px
        *    y:10,//图片在原有基础上向右移动10px
        *    angle:10,//图片在原有基础上旋转10deg
        *    scale:0.5,//图片在原有基础上增加0.5倍
        * }
        */
    setTransform: function setTransform(transform) {
      if (!transform) {
        return;
      }

      if (!this.disable_rotate) {
        this.setData({
          angle: transform.angle ? this.angle + transform.angle : this.angle });

      }

      var scale = this.scale;

      if (transform.scale) {
        scale = this.scale + transform.scale;

        if (scale <= this.min_scale) {
          scale = this.min_scale;
        } else {
          scale = scale;
        }

        if (scale >= this.max_scale) {
          scale = this.max_scale;
        } else {
          scale = scale;
        }
      }

      this.scale = scale;
      var cutX = this.cut_left;
      var cutY = this.cut_top;

      if (transform.cutX) {
        this.setData({
          cut_left: cutX + transform.cutX });

        this.watchImage.cut_left(null, this);
      }

      if (transform.cutY) {
        this.setData({
          cut_top: cutY + transform.cutY });

        this.watchImage.cut_top(null, this);
      }

      if (transform.y) {
        this.img_top = this.img_top + transform.y;
      } else {
        this.img_top = this.img_top;
      }

      if (transform.x) {
        this.img_left = this.img_left + transform.x;
      } else {
        this.img_left = this.img_left;
      } //图像边缘检测,防止截取到空白

      this._imgMarginDetectionScale(); //停止居中裁剪框，继续修改图片位置

      this._moveDuring();

      this.setData({
        scale: this.scale,
        img_top: this.img_top,
        img_left: this.img_left });


      if (!this.canvas_overflow) {
        this._draw();
      } //可以居中裁剪框了

      this._moveStop(); //结束操作
    },

    /**
        * 设置剪裁框位置
        */
    setCutXY: function setCutXY(x, y) {
      this.setData({
        cut_top: y,
        cut_left: x });

    },

    /**
        * 设置剪裁框尺寸
        */
    setCutSize: function setCutSize(w, h) {
      this.setData({
        width: w,
        height: h });


      this._computeCutSize();
    },

    /**
        * 设置剪裁框和图片居中
        */
    setCutCenter: function setCutCenter() {
      var cut_top = (this.info.windowHeight - this.height) * 0.5;
      var cut_left = (this.info.windowWidth - this.width) * 0.5; //顺序不能变

      this.setData({
        img_top: this.img_top - this.cut_top + cut_top,
        cut_top: cut_top,
        //截取的框上边距
        img_left: this.img_left - this.cut_left + cut_left,
        cut_left: cut_left //截取的框左边距
      });
    },

    _setCutCenter: function _setCutCenter() {
      var cut_top = (this.info.windowHeight - this.height) * 0.5;
      var cut_left = (this.info.windowWidth - this.width) * 0.5;
      this.setData({
        cut_top: cut_top,
        //截取的框上边距
        cut_left: cut_left //截取的框左边距
      });
    },

    /**
        * 设置剪裁框宽度-即将废弃
        */
    setWidth: function setWidth(width) {
      this.setData({
        width: width });


      this._computeCutSize();
    },

    /**
        * 设置剪裁框高度-即将废弃
        */
    setHeight: function setHeight(height) {
      this.setData({
        height: height });


      this._computeCutSize();
    },

    /**
        * 是否锁定旋转
        */
    setDisableRotate: function setDisableRotate(value) {
      this.disable_rotate = value;
    },

    /**
        * 是否限制移动
        */
    setLimitMove: function setLimitMove(value) {
      this.setData({
        cut_animation: true,
        limit_move: !!value });

    },

    /**
        * 初始化图片，包括位置、大小、旋转角度
        */
    imgReset: function imgReset() {
      this.setData({
        scale: 1,
        angle: 0,
        img_top: uni.getSystemInfoSync().windowHeight / 2 - 25,
        img_left: uni.getSystemInfoSync().windowWidth / 2 });

    },

    /**
        * 加载（更换）图片
        */
    pushImg: function pushImg(src) {var _this2 = this;
      if (src) {
        this.setData({
          imgSrc: src });
        //发现是手动赋值直接返回，交给watch处理

        return;
      }

      uni.getImageInfo({
        src: this.imgSrc,
        success: function success(res) {
          _this2.imageObject = res; //图片非本地路径需要换成本地路径

          if (_this2.imgSrc.search(/tmp/) == -1) {
            _this2.setData({
              imgSrc: res.path });

          } //计算最后图片尺寸

          _this2._imgComputeSize();

          if (_this2.limit_move) {
            //限制移动，不留空白处理
            _this2._imgMarginDetectionScale();

            _this2.setData({
              scale: _this2.scale });

          }

          _this2._draw();
        },
        fail: function fail(err) {
          _this2.setData({
            imgSrc: '' });

        } });

    },

    imageLoad: function imageLoad(e) {var _this3 = this;
      setTimeout(function () {
        _this3.$emit('imageload', {
          detail: _this3.imageObject });

      }, 1000);
    },

    /**
        * 设置图片放大缩小
        */
    setScale: function setScale(scale) {
      if (!scale) {
        return;
      }

      this.setData({
        scale: scale.toFixed(3) });


      if (!this.canvas_overflow) {
        this._draw();
      }
    },

    /**
        * 设置图片旋转角度
        */
    setAngle: function setAngle(angle) {
      if (!angle) {
        return;
      }

      this.setData({
        cut_animation: true,
        angle: angle.toFixed(2) });


      this._imgMarginDetectionScale();

      if (!this.canvas_overflow) {
        this._draw();
      }
    },

    _initCanvas: function _initCanvas() {
      //初始化canvas
      if (!this.ctx) {
        this.ctx = uni.createCanvasContext('image-cropper', this);
      }
    },

    /**
        * 根据开发者设置的图片目标尺寸计算实际尺寸
        */
    _initImageSize: function _initImageSize() {
      //处理宽高特殊单位 %>px
      if (this.INIT_IMGWIDTH && this.INIT_IMGWIDTH.indexOf('%') != -1) {
        var width = this.INIT_IMGWIDTH.replace('%', '');
        this.INIT_IMGWIDTH = this.img_width = this.info.windowWidth / 100 * width;
      }

      if (this.INIT_IMGHEIGHT && this.INIT_IMGHEIGHT.indexOf('%') != -1) {
        var height = this.img_height.replace('%', '');
        this.INIT_IMGHEIGHT = this.img_height = this.info.windowHeight / 100 * height;
      }
    },

    /**
        * 检测剪裁框位置是否在允许的范围内(屏幕内)
        */
    _cutDetectionPosition: function _cutDetectionPosition() {var _this4 = this;
      var _cutDetectionPositionTop = function _cutDetectionPositionTop() {
        //检测上边距是否在范围内
        if (_this4.cut_top < 0) {
          _this4.setData({
            cut_top: 0 });

        }

        if (_this4.cut_top > _this4.info.windowHeight - _this4.height) {
          _this4.setData({
            cut_top: _this4.info.windowHeight - _this4.height });

        }
      };

      var _cutDetectionPositionLeft = function _cutDetectionPositionLeft() {
        //检测左边距是否在范围内
        if (_this4.cut_left < 0) {
          _this4.setData({
            cut_left: 0 });

        }

        if (_this4.cut_left > _this4.info.windowWidth - _this4.width) {
          _this4.setData({
            cut_left: _this4.info.windowWidth - _this4.width });

        }
      }; //裁剪框坐标处理（如果只写一个参数则另一个默认为0，都不写默认居中）

      if (this.cut_top == null && this.cut_left == null) {
        this._setCutCenter();
      } else if (this.cut_top != null && this.cut_left != null) {
        _cutDetectionPositionTop();

        _cutDetectionPositionLeft();
      } else if (this.cut_top != null && this.cut_left == null) {
        _cutDetectionPositionTop();

        this.setData({
          cut_left: (uni.getSystemInfoSync().windowWidth - this.width) / 2 });

      } else if (this.cut_top == null && this.cut_left != null) {
        _cutDetectionPositionLeft();

        this.setData({
          cut_top: (uni.getSystemInfoSync().windowHeight - this.height) / 2 });

      }
    },

    /**
        * 检测canvas位置是否在允许的范围内(屏幕内)如果在屏幕外则不开启实时渲染
        * 如果只写一个参数则另一个默认为0，都不写默认超出屏幕外
        */
    _canvasDetectionPosition: function _canvasDetectionPosition() {
      if (this.canvas_top == null && this.canvas_left == null) {
        this.canvas_overflow = false;
        this.setData({
          canvas_top: -5000,
          canvas_left: -5000 });

      } else if (this.canvas_top != null && this.canvas_left != null) {
        if (this.canvas_top < -this.height || this.canvas_top > this.info.windowHeight) {
          this.canvas_overflow = true;
        } else {
          this.canvas_overflow = false;
        }
      } else if (this.canvas_top != null && this.canvas_left == null) {
        this.setData({
          canvas_left: 0 });

      } else if (this.canvas_top == null && this.canvas_left != null) {
        this.setData({
          canvas_top: 0 });


        if (this.canvas_left < -this.width || this.canvas_left > this.info.windowWidth) {
          this.canvas_overflow = true;
        } else {
          this.canvas_overflow = false;
        }
      }
    },

    /**
        * 图片边缘检测-位置
        */
    _imgMarginDetectionPosition: function _imgMarginDetectionPosition() {
      if (!this.limit_move) {
        return;
      }

      var left = this.img_left;
      var top = this.img_top;
      var img_width = this.img_width;
      var img_height = this.img_height;

      if (this.angle / 90 % 2) {
        img_width = this.img_height;
        img_height = this.img_width;
      }

      if (this.cut_left + img_width * this.scale / 2 >= left) {
        left = left;
      } else {
        left = this.cut_left + img_width * this.scale / 2;
      }

      if (this.cut_left + this.width - img_width * this.scale / 2 <= left) {
        left = left;
      } else {
        left = this.cut_left + this.width - img_width * this.scale / 2;
      }

      if (this.cut_top + img_height * this.scale / 2 >= top) {
        top = top;
      } else {
        top = this.cut_top + img_height * this.scale / 2;
      }

      if (this.cut_top + this.height - img_height * this.scale / 2 <= top) {
        top = top;
      } else {
        top = this.cut_top + this.height - img_height * this.scale / 2;
      }

      this.img_left = left;
      this.img_top = top;
      this.setData({
        img_left: this.img_left,
        img_top: this.img_top });

    },

    /**
        * 图片边缘检测-缩放
        */
    _imgMarginDetectionScale: function _imgMarginDetectionScale() {
      if (!this.limit_move) {
        return;
      }

      var scale = this.scale;
      var img_width = this.img_width;
      var img_height = this.img_height;

      if (this.angle / 90 % 2) {
        img_width = this.img_height;
        img_height = this.img_width;
      }

      if (img_width * scale < this.width) {
        this.scale = this.width / img_width;
      } else if (img_height * scale < this.height) {
        this.scale = this.height / img_height;
      } //改变位置

      this._imgMarginDetectionPosition();

      this.setData({
        scale: this.scale });

    },

    /**
        * 计算图片尺寸
        */
    _imgComputeSize: function _imgComputeSize() {
      var img_width = this.img_width;
      var img_height = this.img_height;
      if (!this.INIT_IMGHEIGHT && !this.INIT_IMGWIDTH) {
        //默认按图片最小边 = 对应裁剪框尺寸
        img_width = this.imageObject.width;
        img_height = this.imageObject.height;

        if (img_width / img_height > this.width / this.height) {
          img_height = this.height;
          img_width = this.imageObject.width / this.imageObject.height * img_height;
        } else {
          img_width = this.width;
          img_height = this.imageObject.height / this.imageObject.width * img_width;
        }
      } else if (this.INIT_IMGHEIGHT && !this.INIT_IMGWIDTH) {
        img_width = this.imageObject.width / this.imageObject.height * this.INIT_IMGHEIGHT;
      } else if (!this.INIT_IMGHEIGHT && this.INIT_IMGWIDTH) {
        img_height = this.imageObject.height / this.imageObject.width * this.INIT_IMGWIDTH;
      }

      this.setData({
        img_width: img_width,
        img_height: img_height });

    },

    //改变截取框大小
    _computeCutSize: function _computeCutSize() {
      if (this.width > this.info.windowWidth) {
        this.setData({
          width: this.info.windowWidth });

      } else if (this.width + this.cut_left > this.info.windowWidth) {
        this.setData({
          cut_left: this.info.windowWidth - this.cut_left });

      }

      if (this.height > this.info.windowHeight) {
        this.setData({
          height: this.info.windowHeight });

      } else if (this.height + this.cut_top > this.info.windowHeight) {
        this.setData({
          cut_top: this.info.windowHeight - this.cut_top });

      }

      if (!this.canvas_overflow) {
        this._draw();
      }
    },

    //开始触摸
    _start: function _start(event) {
      this.flag_img_endtouch = false;

      if (event.touches.length == 1) {
        //单指拖动
        this.touch_img_relative[0] = {
          x: event.touches[0].clientX - this.img_left,
          y: event.touches[0].clientY - this.img_top };

      } else {
        //双指放大
        var width = Math.abs(event.touches[0].clientX - event.touches[1].clientX);
        var height = Math.abs(event.touches[0].clientY - event.touches[1].clientY);
        this.touch_img_relative = [
        {
          x: event.touches[0].clientX - this.img_left,
          y: event.touches[0].clientY - this.img_top },

        {
          x: event.touches[1].clientX - this.img_left,
          y: event.touches[1].clientY - this.img_top }];


        this.hypotenuse_length = Math.sqrt(Math.pow(width, 2) + Math.pow(height, 2));
      }

      if (!this.canvas_overflow) {
        this._draw();
      }
    },

    _move: function _move(event) {
      if (this.flag_img_endtouch) {
        return;
      }

      this._moveDuring();

      if (event.touches.length == 1) {
        var left = event.touches[0].clientX - this.touch_img_relative[0].x;
        var top = event.touches[0].clientY - this.touch_img_relative[0].y; //图像边缘检测,防止截取到空白
        //单指拖动
        this.img_left = left;
        this.img_top = top;

        this._imgMarginDetectionPosition();

        this.setData({
          img_left: this.img_left,
          img_top: this.img_top });

      } else {
        var width = Math.abs(event.touches[0].clientX - event.touches[1].clientX);
        var height = Math.abs(event.touches[0].clientY - event.touches[1].clientY);
        var hypotenuse = Math.sqrt(Math.pow(width, 2) + Math.pow(height, 2));
        var scale = this.scale * (hypotenuse / this.hypotenuse_length);
        var current_deg = 0;
        //双指放大
        if (scale <= this.min_scale) {
          scale = this.min_scale;
        } else {
          scale = scale;
        }

        if (scale >= this.max_scale) {
          scale = this.max_scale;
        } else {
          scale = scale;
        } //图像边缘检测,防止截取到空白

        this.scale = scale;

        this._imgMarginDetectionScale(); //双指旋转(如果没禁用旋转)

        var touch_img_relative = [
        {
          x: event.touches[0].clientX - this.img_left,
          y: event.touches[0].clientY - this.img_top },

        {
          x: event.touches[1].clientX - this.img_left,
          y: event.touches[1].clientY - this.img_top }];



        if (!this.disable_rotate) {
          var first_atan = 180 / Math.PI * Math.atan2(touch_img_relative[0].y, touch_img_relative[0].x);
          var first_atan_old = 180 / Math.PI * Math.atan2(this.touch_img_relative[0].y, this.touch_img_relative[0].x);
          var second_atan = 180 / Math.PI * Math.atan2(touch_img_relative[1].y, touch_img_relative[1].x);
          var second_atan_old =
          180 / Math.PI *
          Math.atan2(
          this.touch_img_relative[1].y ? this.touch_img_relative[1].y : 0,
          this.touch_img_relative[1].x ? this.touch_img_relative[1].x : 0);
          //当前旋转的角度

          var first_deg = first_atan - first_atan_old;
          var second_deg = second_atan - second_atan_old;
          if (first_deg != 0) {
            current_deg = first_deg;
          } else if (second_deg != 0) {
            current_deg = second_deg;
          }
        }

        this.touch_img_relative = touch_img_relative;
        this.hypotenuse_length = Math.sqrt(Math.pow(width, 2) + Math.pow(height, 2)); //更新视图

        this.setData({
          angle: this.angle + current_deg,
          scale: this.scale });

      }

      if (!this.canvas_overflow) {
        this._draw();
      }
    },

    //结束操作
    _end: function _end(event) {
      this.flag_img_endtouch = true;

      this._moveStop();
    },

    //点击中间剪裁框处理
    _click: function _click(event) {var _this5 = this;
      if (!this.imgSrc) {
        //调起上传
        this.upload();
        return;
      }

      this._draw(function () {
        var x = event.detail ? event.detail.x : event.touches[0].clientX;
        var y = event.detail ? event.detail.y : event.touches[0].clientY;

        if (x >= _this5.cut_left && x <= _this5.cut_left + _this5.width && y >= _this5.cut_top && y <= _this5.cut_top + _this5.height) {
          //生成图片并回调
          uni.canvasToTempFilePath(
          {
            width: _this5.width,
            height: Math.round(_this5.height),
            destWidth: _this5.width * _this5.export_scale,
            destHeight: Math.round(_this5.height) * _this5.export_scale,
            fileType: 'png',
            quality: _this5.quality,
            canvasId: _this5.el,
            success: function success(res) {
              _this5.$emit('tapcut', {
                detail: {
                  url: res.tempFilePath,
                  width: _this5.width * _this5.export_scale,
                  height: _this5.height * _this5.export_scale } });


            } },

          _this5);

        }
      });
    },

    //渲染
    _draw: function _draw(callback) {var _this6 = this;
      if (!this.imgSrc) {
        return;
      }

      if (this.ctx.width != this.width || this.ctx.height != this.height) {
        //优化拖动裁剪框，所以必须把宽高设置放在离用户触发渲染最近的地方
        this.setData({
          canvas_height: this.height,
          canvas_width: this.width });

      }

      setTimeout(function () {
        //图片实际大小
        var img_width = _this6.img_width * _this6.scale;
        var img_height = _this6.img_height * _this6.scale; //canvas和图片的相对距离

        var xpos = _this6.img_left - _this6.cut_left;
        var ypos = _this6.img_top - _this6.cut_top; //旋转画布

        _this6.ctx.translate(xpos, ypos);
        _this6.ctx.rotate(_this6.angle * Math.PI / 180);
        _this6.ctx.drawImage(_this6.imgSrc, -img_width / 2, -img_height / 2, img_width, img_height);
        _this6.ctx.draw();

        if (callback) {
          callback(-img_width / 2, -img_height / 2);
        }
      }, 50);
    },

    //裁剪框处理
    _cutTouchMove: function _cutTouchMove(e) {
      if (this.flag_cut_touch) {
        var width = this.width;
        var height = this.height;
        var cut_top = this.cut_top;
        var cut_left = this.cut_left;

        var _width;

        var _height;

        switch (this.CUT_START.corner) {
          case 1:
            width = this.CUT_START.width + this.CUT_START.x - e.touches[0].clientX;

            if (this.disable_ratio) {
              height = width / (this.width / this.height);
            } else {
              height = this.CUT_START.height - this.CUT_START.y + e.touches[0].clientY;
            }

            cut_left = this.CUT_START.cut_left - (width - this.CUT_START.width);
            break;

          case 2:
            width = this.CUT_START.width + this.CUT_START.x - e.touches[0].clientX;

            if (this.disable_ratio) {
              height = width / (this.width / this.height);
            } else {
              height = this.CUT_START.height + this.CUT_START.y - e.touches[0].clientY;
            }

            cut_top = this.CUT_START.cut_top - (height - this.CUT_START.height);
            cut_left = this.CUT_START.cut_left - (width - this.CUT_START.width);
            break;

          case 3:
            width = this.CUT_START.width - this.CUT_START.x + e.touches[0].clientX;

            if (this.disable_ratio) {
              height = width / (this.width / this.height);
            } else {
              height = this.CUT_START.height + this.CUT_START.y - e.touches[0].clientY;
            }

            cut_top = this.CUT_START.cut_top - (height - this.CUT_START.height);
            break;

          case 4:
            width = this.CUT_START.width - this.CUT_START.x + e.touches[0].clientX;

            if (this.disable_ratio) {
              height = width / (this.width / this.height);
            } else {
              height = this.CUT_START.height - this.CUT_START.y + e.touches[0].clientY;
            }

            break;}


        var limit_width = !this.disable_width && width <= this.max_width && width >= this.min_width;
        var limit_height = !this.disable_height && height <= this.max_height && height >= this.min_height;

        if (this.disable_ratio && (!limit_height || !limit_width)) {
          return;
        }

        if (limit_width) {
          this.setData({
            width: width,
            cut_left: cut_left });

        }

        if (limit_height) {
          this.setData({
            height: height.toFixed(2),
            cut_top: cut_top });

        }
      }
    },

    _cutTouchStart: function _cutTouchStart(e) {
      var currentX = e.touches[0].clientX;
      var currentY = e.touches[0].clientY;
      var cutbox_top4 = this.cut_top + this.height - 20;
      var cutbox_bottom4 = this.cut_top + this.height + 20;
      var cutbox_left4 = this.cut_left + this.width - 20;
      var cutbox_right4 = this.cut_left + this.width + 30;
      var cutbox_top3 = this.cut_top - 20;
      var cutbox_bottom3 = this.cut_top + 20;
      var cutbox_left3 = this.cut_left + this.width - 20;
      var cutbox_right3 = this.cut_left + this.width + 30;
      var cutbox_top2 = this.cut_top - 20;
      var cutbox_bottom2 = this.cut_top + 20;
      var cutbox_left2 = this.cut_left - 20;
      var cutbox_right2 = this.cut_left + 30;
      var cutbox_top1 = this.cut_top + this.height - 20;
      var cutbox_bottom1 = this.cut_top + this.height + 20;
      var cutbox_left1 = this.cut_left - 20;
      var cutbox_right1 = this.cut_left + 30;

      if (currentX > cutbox_left4 && currentX < cutbox_right4 && currentY > cutbox_top4 && currentY < cutbox_bottom4) {
        this._moveDuring();

        this.flag_cut_touch = true;
        this.flag_img_endtouch = true;
        this.CUT_START = {
          width: this.width,
          height: this.height,
          x: currentX,
          y: currentY,
          corner: 4 };

      } else if (currentX > cutbox_left3 && currentX < cutbox_right3 && currentY > cutbox_top3 && currentY < cutbox_bottom3) {
        this._moveDuring();

        this.flag_cut_touch = true;
        this.flag_img_endtouch = true;
        this.CUT_START = {
          width: this.width,
          height: this.height,
          x: currentX,
          y: currentY,
          cut_top: this.cut_top,
          cut_left: this.cut_left,
          corner: 3 };

      } else if (currentX > cutbox_left2 && currentX < cutbox_right2 && currentY > cutbox_top2 && currentY < cutbox_bottom2) {
        this._moveDuring();

        this.flag_cut_touch = true;
        this.flag_img_endtouch = true;
        this.CUT_START = {
          width: this.width,
          height: this.height,
          cut_top: this.cut_top,
          cut_left: this.cut_left,
          x: currentX,
          y: currentY,
          corner: 2 };

      } else if (currentX > cutbox_left1 && currentX < cutbox_right1 && currentY > cutbox_top1 && currentY < cutbox_bottom1) {
        this._moveDuring();

        this.flag_cut_touch = true;
        this.flag_img_endtouch = true;
        this.CUT_START = {
          width: this.width,
          height: this.height,
          cut_top: this.cut_top,
          cut_left: this.cut_left,
          x: currentX,
          y: currentY,
          corner: 1 };

      }
    },

    _cutTouchEnd: function _cutTouchEnd(e) {
      this._moveStop();

      this.flag_cut_touch = false;
    },

    //停止移动时需要做的操作
    _moveStop: function _moveStop() {var _this7 = this;
      //清空之前的自动居中延迟函数并添加最新的
      clearTimeout(this.TIME_CUT_CENTER);
      this.TIME_CUT_CENTER = setTimeout(function () {
        //动画启动
        if (!_this7.cut_animation) {
          _this7.setData({
            cut_animation: true });

        }

        _this7.setCutCenter();
      }, 1000); //清空之前的背景变化延迟函数并添加最新的

      clearTimeout(this.TIME_BG);
      this.TIME_BG = setTimeout(function () {
        if (_this7.flag_bright) {
          _this7.setData({
            flag_bright: false });

        }
      }, 2000);
    },

    //移动中
    _moveDuring: function _moveDuring() {
      //清空之前的自动居中延迟函数
      clearTimeout(this.TIME_CUT_CENTER); //清空之前的背景变化延迟函数

      clearTimeout(this.TIME_BG); //高亮背景

      if (!this.flag_bright) {
        this.setData({
          flag_bright: true });

      }
    },

    //监听器
    _watcherChange: function _watcherChange() {var _this8 = this;
      Object.keys(this.watchImage).forEach(function (v) {
        _this8._observe(_this8, v, _this8.watchImage[v]);
      });
    },

    _observe: function _observe(obj, key, watchFun) {var _this9 = this;
      var val = obj[key]; // 给该属性设默认值

      Object.defineProperty(obj, key, {
        configurable: true,
        enumerable: true,
        set: function set(value) {
          val = value;
          watchFun(val, _this9);
        },

        get: function get() {
          return val;
        } });

    },

    _preventTouchMove: function _preventTouchMove() {
      return;
    },

    _cutStart: function _cutStart() {
      console.log('占位：函数 _cutStart 未声明');
    } } };exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 1038:
/*!****************************************************************************************************************************************************!*\
  !*** /Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/components/imageCropper/image-cropper.vue?vue&type=style&index=0&lang=css& ***!
  \****************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../../Applications/HBuilderX.app/Contents/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./image-cropper.vue?vue&type=style&index=0&lang=css& */ 1039);
/* harmony import */ var _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Applications_HBuilderX_app_Contents_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_image_cropper_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1039:
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!/Users/zhangbilin/Desktop/keeping-mini-uniapp/keeping-mini-uniapp/components/imageCropper/image-cropper.vue?vue&type=style&index=0&lang=css& ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

}]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/imageCropper/image-cropper.js.map
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'components/imageCropper/image-cropper-create-component',
    {
        'components/imageCropper/image-cropper-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('1')['createComponent'](__webpack_require__(1033))
        })
    },
    [['components/imageCropper/image-cropper-create-component']]
]);
