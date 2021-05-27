(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/express/express"],{

/***/ 21:
/*!***************************************************************************!*\
  !*** F:/z/sendmina_mixed_cs/main.js?{"page":"pages%2Fexpress%2Fexpress"} ***!
  \***************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(createPage) {__webpack_require__(/*! uni-pages */ 4);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 2));
var _express = _interopRequireDefault(__webpack_require__(/*! ./pages/express/express.vue */ 22));function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };}
createPage(_express.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["createPage"]))

/***/ }),

/***/ 22:
/*!********************************************************!*\
  !*** F:/z/sendmina_mixed_cs/pages/express/express.vue ***!
  \********************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _express_vue_vue_type_template_id_48d6c3e8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./express.vue?vue&type=template&id=48d6c3e8& */ 23);
/* harmony import */ var _express_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./express.vue?vue&type=script&lang=js& */ 25);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _express_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _express_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _express_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./express.vue?vue&type=style&index=0&lang=css& */ 52);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 11);

var renderjs





/* normalize component */

var component = Object(_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _express_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _express_vue_vue_type_template_id_48d6c3e8___WEBPACK_IMPORTED_MODULE_0__["render"],
  _express_vue_vue_type_template_id_48d6c3e8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _express_vue_vue_type_template_id_48d6c3e8___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/express/express.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 23:
/*!***************************************************************************************!*\
  !*** F:/z/sendmina_mixed_cs/pages/express/express.vue?vue&type=template&id=48d6c3e8& ***!
  \***************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_template_id_48d6c3e8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./express.vue?vue&type=template&id=48d6c3e8& */ 24);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_template_id_48d6c3e8___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_template_id_48d6c3e8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_template_id_48d6c3e8___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_16_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_template_id_48d6c3e8___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 24:
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--16-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!F:/z/sendmina_mixed_cs/pages/express/express.vue?vue&type=template&id=48d6c3e8& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
  var l0 = _vm.__map(_vm.printer_list, function(item, index) {
    var f0 = _vm._f("printerFormat")(item.printer_sn)

    return {
      $orig: _vm.__get_orig(item),
      f0: f0
    }
  })

  if (!_vm._isMounted) {
    _vm.e0 = function($event) {
      _vm.shopinfo.lock_sender == 1 ? "" : _vm.goInputSender()
    }

    _vm.e1 = function($event) {
      $event.stopPropagation()
      _vm.shopinfo.lock_sender == 1 ? "" : _vm.goSenderList()
    }
  }

  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        l0: l0
      }
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 25:
/*!*********************************************************************************!*\
  !*** F:/z/sendmina_mixed_cs/pages/express/express.vue?vue&type=script&lang=js& ***!
  \*********************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./express.vue?vue&type=script&lang=js& */ 26);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 26:
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!F:/z/sendmina_mixed_cs/pages/express/express.vue?vue&type=script&lang=js& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;
































































































































































































































































































































































































































































































































































































































































var _http = _interopRequireDefault(__webpack_require__(/*! ../../static/utils/http.js */ 8));function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };}function _toConsumableArray(arr) {return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();}function _nonIterableSpread() {throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");}function _unsupportedIterableToArray(o, minLen) {if (!o) return;if (typeof o === "string") return _arrayLikeToArray(o, minLen);var n = Object.prototype.toString.call(o).slice(8, -1);if (n === "Object" && o.constructor) n = o.constructor.name;if (n === "Map" || n === "Set") return Array.from(n);if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);}function _iterableToArray(iter) {if (typeof Symbol !== "undefined" && Symbol.iterator in Object(iter)) return Array.from(iter);}function _arrayWithoutHoles(arr) {if (Array.isArray(arr)) return _arrayLikeToArray(arr);}function _arrayLikeToArray(arr, len) {if (len == null || len > arr.length) len = arr.length;for (var i = 0, arr2 = new Array(len); i < len; i++) {arr2[i] = arr[i];}return arr2;}var normalMode = function normalMode() {__webpack_require__.e(/*! require.ensure | compomets/normalMode/normalMode */ "compomets/normalMode/normalMode").then((function () {return resolve(__webpack_require__(/*! ../../compomets/normalMode/normalMode.vue */ 237));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var freeFreightMode = function freeFreightMode() {__webpack_require__.e(/*! require.ensure | compomets/freeFreightMode/freeFreightMode */ "compomets/freeFreightMode/freeFreightMode").then((function () {return resolve(__webpack_require__(/*! ../../compomets/freeFreightMode/freeFreightMode.vue */ 244));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var conciseMode = function conciseMode() {__webpack_require__.e(/*! require.ensure | compomets/conciseMode/conciseMode */ "compomets/conciseMode/conciseMode").then((function () {return resolve(__webpack_require__(/*! ../../compomets/conciseMode/conciseMode.vue */ 251));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var companyMode = function companyMode() {__webpack_require__.e(/*! require.ensure | compomets/companyMode/companyMode */ "compomets/companyMode/companyMode").then((function () {return resolve(__webpack_require__(/*! ../../compomets/companyMode/companyMode.vue */ 258));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var governmentMode = function governmentMode() {__webpack_require__.e(/*! require.ensure | compomets/governmentMode/governmentMode */ "compomets/governmentMode/governmentMode").then((function () {return resolve(__webpack_require__(/*! ../../compomets/governmentMode/governmentMode.vue */ 265));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var policyMode = function policyMode() {__webpack_require__.e(/*! require.ensure | compomets/policyMode/policyMode */ "compomets/policyMode/policyMode").then((function () {return resolve(__webpack_require__(/*! ../../compomets/policyMode/policyMode.vue */ 272));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var timePicker = function timePicker() {__webpack_require__.e(/*! require.ensure | compomets/timePicker/timePicker */ "compomets/timePicker/timePicker").then((function () {return resolve(__webpack_require__(/*! ../../compomets/timePicker/timePicker.vue */ 279));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var lxcCount = function lxcCount() {__webpack_require__.e(/*! require.ensure | components/lxc-count */ "components/lxc-count").then((function () {return resolve(__webpack_require__(/*! ../../components/lxc-count.vue */ 286));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var minPopup = function minPopup() {__webpack_require__.e(/*! require.ensure | components/min-popup */ "components/min-popup").then((function () {return resolve(__webpack_require__(/*! ../../components/min-popup.vue */ 293));}).bind(null, __webpack_require__)).catch(__webpack_require__.oe);};var _default =
{
  components: {
    normalMode: normalMode,
    freeFreightMode: freeFreightMode,
    conciseMode: conciseMode,
    companyMode: companyMode,
    governmentMode: governmentMode,
    policyMode: policyMode,
    timePicker: timePicker,
    lxcCount: lxcCount,
    minPopup: minPopup },

  onShow: function onShow(options) {
    console.log('---express---onShow--->options', options);
    var root = this;
    getApp().isGetOpenid().then(function (value) {
      // success
      console.log('----------------------成功----------------------');

      //先获取用户信息再获取商铺信息
      root.getUser();


    }, function (value) {
      // failure
      console.log('----------------------失败----------------------');
    });

    // 处理智选物流弹窗,及内容
    var receiveInfo = uni.getStorageSync('receiveInfo');
    console.log('receiveInfo', receiveInfo);
    var againOrder = uni.getStorageSync('againOrder'); //是否再来一单

    console.log('ls', this.ls);
    if (receiveInfo || againOrder == 1) {
      this.styleNone = ''; //可点击
    }

    this.receiverinfo1.receiver_mobile = receiveInfo.receiver_phone;
    this.receiverinfo1.receiver_name = receiveInfo.receiver_name;
    this.receiverinfo1.receiver_tel = receiveInfo.receiver_tel;
    this.receiverinfo1.receiver_province_name = receiveInfo.receiver_province;
    this.receiverinfo1.receiver_city_name = receiveInfo.receiver_city;
    this.receiverinfo1.receiver_exp_area_name = receiveInfo.receiver_area;
    this.receiverinfo1.receiver_address = receiveInfo.receiver_address;
    this.receiverinfo1.receiver_company = receiveInfo.receiver_company;
    uni.removeStorageSync('expresspx');
    if (receiveInfo.receiver_name != '' && receiveInfo.receiver_name != undefined) {
      console.log('初始重量', this.expressData.form.eps_weight);
      this.show_pop = true;
      console.log('重量没有赋值', this.eps_weight_yg);
      if (this.expressData.form.eps_weight == 0) {
        this.eps_weight_yg = 1;
      } else {
        this.eps_weight_yg = this.expressData.form.eps_weight;
      }
      console.log('体积没有赋值', this.eps_volume_yg);
      if (this.expressData.form.eps_volume == 0) {
        this.eps_volume_yg = 0;
      } else {
        this.eps_volume_yg = this.expressData.form.eps_volume;
      }
      this.weigthChange(this.eps_weight_yg);
    }




























































    if (this.once) {
      //设置初始化参数
      this.setFormData();
    }
  },

  onLoad: function onLoad(options) {
    console.log('---express---onLoad--->options', options);
    if (options.receiver_name) {
      this.receiverinfo.receiver_name = options.receiver_name;
      this.receiverinfo.receiver_phone = options.receiver_mobile;
      this.receiverinfo.receiver_province = options.receiver_province;
      this.receiverinfo.receiver_city = options.receiver_city;
      this.receiverinfo.receiver_area = options.receiver_area;
      this.receiverinfo.receiver_address = options.receiver_address;
      this.expressData.form.warranty_cost = '';
      this.expressData.form.car_id = '';
      //添加收件人
      var openid = uni.getStorageSync('openid');
      _http.default.post('wxa_address', {
        type: 3,
        wc_openid: openid,
        name: options.receiver_name,
        phone: options.receiver_mobile,
        other_phone: '',
        company: '',
        province: options.receiver_province,
        city: options.receiver_city,
        area: options.receiver_area,
        address: options.receiver_address,
        openid: uni.getStorageSync('openid') }).
      then(function (res) {
        console.log('添加成功');
      });
    }

    /**
       * 目前 微信扫 体验版二维码 进入 触发app---onLaunch，退出扫 普通二维码 进去后不再触发app---onLaunch，触发的是当前express---onLoad
       * 关闭重进onLaunch不再执行，所以需要在express---onLoad再写一次onLaunch中的代码
       */
    //先判断是不是扫码进来

    //旧的二维码识别填入（从公众号分享的店铺点进来）
    if (options.scene) {
      console.log('options.scene', options.scene);
      uni.setStorageSync('scene', options.scene); //扫码进来的参数
    }
    //新的二维码识别填入
    if (options.q) {
      var url = decodeURIComponent(options.q);
      var query = url.split('?')[1];
      if (query) {
        var queryArr = query.split('&');
        var queryInfo = {};
        for (var i = 0; i < queryArr.length; i++) {
          queryInfo[queryArr[i].split('=')[0]] = queryArr[i].split('=')[1];
          if (queryArr[i].split('=')[0] != 'sign') {
            uni.setStorageSync(queryArr[i].split('=')[0], queryArr[i].split('=')[1]);
          }
        }
        if (queryInfo['sign']) {
          console.log('微信sign', queryInfo['sign']);
          uni.setStorageSync('scene', queryInfo['sign']); //扫码进来的参数
        } else {
          uni.setStorageSync('scene', '1');
        }
      }
    }


    /**
       * 支付宝开发者工具中 自定义编译条件 配置 页面参数 在此方法中获取参数信息
       */

























    this.wxscene = uni.getStorageSync('wxscene');
    var scene = uni.getStorageSync('scene');
    if (this.wxscene != '' && this.wxscene != null) {
      //更新本地scene场景值
      uni.setStorageSync('scene', scene);
    }
    // this.getDomainSync();
  },
  onHide: function onHide() {
    console.log('---express---onHide---');
  },
  //用户点击右上角分享
  onShareAppMessage: function onShareAppMessage(res) {
    var root = this;
    if (res.from === 'button') {
      // 来自页面内转发按钮
      console.log(res.target);
      if (res.target.id == 'ShareReceiver') {
        return {
          title: '分享收件人信息',
          path: '/pages/shareReceiver/shareReceiver',
          success: function success(res) {
            // 转发成功
            console.log('success');
          },
          fail: function fail(res) {
            // 转发失败
            console.log('fail');
          } };

      }
      if (res.target.id == 'ShareCode') {
        var shareItem = root.shareData;
        return {
          title: '运单号：' + (shareItem.logistic_code == 'null' ? '无' : shareItem.logistic_code),
          path: '/pages/checkExpress/logistics-info/logistics-info?logistic_code=' + shareItem.logistic_code + '&&status=' +
          shareItem.status +
          '&&eps_name=' + shareItem.eps_name +
          '&&sender_city_name= ' + shareItem.sender_city_name +
          '&&sender_name=' + shareItem.sender_name +
          '&&sender_mobile=' + shareItem.sender_mobile +
          '&&sender_province_name=' + shareItem.sender_province_name +
          '&&sender_exp_area_name=' + shareItem.sender_exp_area_name +
          '&&sender_address=' + shareItem.sender_address +
          '&&receiver_city_name= ' + shareItem.receiver_city_name +
          '&&receiver_name=' + shareItem.receiver_name +
          '&&receiver_mobile=' + shareItem.receiver_mobile +
          '&&receiver_province_name=' + shareItem.receiver_province_name +
          '&&receiver_exp_area_name=' + shareItem.receiver_exp_area_name +
          '&&receiver_address=' + shareItem.receiver_address +
          '&&eps_pay_type=' + shareItem.eps_pay_type +
          '&&eps_shipper_code=' + shareItem.eps_shipper_code +
          '&&sub_orders=' + shareItem.sub_orders,

          success: function success(res) {
            // 转发成功
            console.log('success');
          },
          fail: function fail(res) {
            // 转发失败
            console.log('fail');
          } };

      }



    }


    console.log('path', path);
  },
  data: function data() {
    return {
      styleNone: uni.getStorageSync('ls') == '1' ? 'opacity: 0.5; pointer-events: none;' : '',
      wxscene: '',
      showIdCartInputBox: false, //是否显示身份证信息弹出框
      idCartName: '', //身份证姓名
      idCartNum: '', //身份证号码
      something: '出现错误',
      disSubmit: false,
      submitText: '提交',
      saomaMessage: '您未扫描二维码', //扫码提示
      hideBanner: false, //是否显示下单成功、失败弹出框
      banner_title: '下单成功',
      banner_msg: '正在打印中请稍后',
      banner_success: true, //下单成功、失败
      officialAccount: false,
      print_scan_data: '', //打印二维码图片地址
      doShow: false,
      once: false,
      vermode: 0, //0：正常模式 1：包邮模式 2：简洁模式  3：企业模式 4：政务模式 5：保单模式
      shopinfo: {
        logo_url: '', //店铺logo图片
        site_name: '', //店铺名		
        site_tel: '', //店铺联系电话		
        province: '', //店铺地址-省
        city: '', //店铺地址-市
        area: '', //店铺地址-区/县
        address: '', //店铺地址-详细地址														
        ordersite_name: "", //下单点是否被禁用
        autofill: 0, //寄件人是否自动填充 默认 0 ，1是填充
        lock_sender: '0', //是否锁定寄件人
        lock_co_name: 0,
        insure_setting: 1, //是否显示保价
        extra_setting: 1, //是否显示额外费用
        return_setting: 1, //是否显示签回单
        logistic_setting: 0, //是否显示预估运费
        reservation: 1, //是否显示预约取件
        co_name_setting: '',
        authenticationInfo: '未认证',
        authenticationState: 0, //实名认证状态 0：未认证 3：已认证 -1：未通过
        print_enable: 0 //提交打印方式
      },
      receiverinfo: {
        receiver_name: '', //收件人名字
        receiver_phone: '', //收件人手机
        receiver_tel: '', //收件人固话
        receiver_province: '', //收件人地址-省
        receiver_city: '', //收件人-市
        receiver_area: '', //收件人-区/县
        receiver_address: '', //收件人-详细地址
        receiver_company: '' //收件人-公司				
      },
      senderinfo: {
        sender_name: '', //寄件人名字
        sender_phone: '', //寄件人手机
        sender_tel: '', //寄件人固话	
        sender_province: '', //寄件人地址-省
        sender_city: '', //寄件人-市		
        sender_area: '', //寄件人-区/县																						
        sender_address: '', //寄件人-详细地址
        sender_company: '' //寄件人-公司	
      },
      expressData: {



        expressArray: [], //快递公司列表
        expressIndex: 0,
        express: [],
        payTypeArray: [], //支付方式列表
        payTypeIndex: 0,
        payType: [],
        expTypeArray: [], //更多业务类型
        expType: [],
        expTypeIndex: 0,
        CollectTypeArray: ['上门接货', '网点自寄'], //更多揽收方式  上门对于门，网点对应港 上门接货0 网点自寄1
        CollectType: 0,
        pickup_type: 0, //揽收方式传递参数 上门接货1 网点自寄0
        DeliveryTypeArray: ['送货上门', '网点自提'], //更多派送方式 上门对于门，网点对应港 送货上门2  网点自提1
        DeliveryType: 0,
        delivery_method: 2, //派送方式传递参数 送货上门2  网点自提1 



        policyArray: [], //保单类型
        epsstartdateArray: [], //最早时间
        epsenddateArray: [], //最晚时间
        selectPayType: false,
        showMonthCode: false,
        message_hidden: false, //是否显示留言输入框
        eps_month_code: '',
        Index: 0,
        chooseIndex: 0,
        showModalStatus: false, //是否显示物品类型选择弹出框
        showPolicyModal: false, //是否显示保单类型选择弹出框
        displayValue: '请选择',
        goodsType: [{
          value: '衣物',
          checked: '' },

        {
          value: '日用品',
          checked: '' },

        {
          value: '数码产品',
          checked: '' },

        {
          value: '食品',
          checked: '' },

        {
          value: '文件',
          checked: '' },

        {
          value: '其他',
          checked: '' }],


        othergoodsType: '其他', //选择’其他‘物品类型时候，物品类型的值，最终提交值
        othergoodsType1: '其他', //选择’其他‘物品类型时候的备用
        selectExp: false,
        selectExpType: false,
        showMoreInfo: false,
        shade: false,
        showShade: false,
        form: {
          config_id: '', //配置ID
          cid: '', //快递ID
          eps_month_code: '', //月份编号
          eps_shipper_code: '', //快递公司代号
          eps_exp_type: '',
          insured_value: '', //保价
          eps_weight: '', //重量
          extra_fee: '', //额外费用
          eps_volume: '', //体积
          eps_need_return: '', //签回单
          isChecked: false, //签回单开关按钮
          eps_remark: '', //留言
          cost: '', //预估运费
          eps_name: '', //快递公司
          site: '', //网点
          eps_start_date: '', //预约取件开始时间
          eps_end_date: '', //预约取件结束时间
          pay_type_name: '', //支付方式
          eps_type_name: '', //物品类型
          eps_actual_cost: '', //运费
          receiver_identity_name: '', //身份证姓名
          receiver_identity: '', //身份证号码
          warranty_cost: '', //保单金额
          car_id: '', //保单-车牌号
          eps_cost_model: 0,
          isPinkage: false, //是否包邮
          confirm_box: false } },


      bannerList: { //广告信息
        app_id: '', //跳转小程序ID
        banner: [], //广告图片地址
        id: '', //ID
        type: '', // 0：跳转小程序 1：跳转网页
        url: '' //跳转地址
      },
      daysArray: ['今天', '明天', '后天'],
      dayIndex: 0,
      dayTime: '',
      eps_start_date: '', //最早上门时间
      eps_end_date: '', //最晚上门时间
      start: '',
      end: '',
      show_pop: false,
      show_pop_printer: false,
      multitude: 1,
      mydata: [{
        name: '111',
        num: 1 }],

      eps_quantity: 1, //包裹数量
      eps_weight_yg: 1, //预估重量
      eps_volume_yg: 0, //预估体积
      receiverBatchNum: 1, //下单数量
      items: [{
        value: '1',
        name: '全部打印' },

      {
        value: '2',
        name: '只打母单'
        // checked: 'true'
      }],

      cur: 0,
      receiverinfo1: {
        receiver_name: '', //收件人名字
        receiver_mobile: '', //收件人手机
        receiver_tel: '', //收件人固话
        receiver_province_name: '', //收件人地址-省
        receiver_city_name: '', //收件人-市
        receiver_exp_area_name: '', //收件人-区/县
        receiver_address: '', //收件人-详细地址
        receiver_company: '暂无' //收件人-公司				
      },
      edition: '',
      current: 1,
      sub_print: 1,
      printer_sn: '',
      printer_list: [],
      zxExpresslist: [],
      logo: '',
      ls: '',
      // wxappid:'wx92feef3c0f533890',//测试快递猫公众号ID
      wxappid: 'wx0eeca848265f6a66', //正式快递猫公众号ID
      inputH: 0,
      shareData: '' //存储分享单号的信息
    };
  },
  //定义过滤器
  filters: {
    printerFormat: function printerFormat(array) {
      /// 将字符串转化成数组
      var arrBox = _toConsumableArray(array);
      // 2.将数组中的4-7位变成*
      var str = '';
      //map() 方法返回一个新数组,数组中的元素为原始数组元素调用函数处理后的值
      arrBox.map(function (res, index) {
        if (index > 3 && index < 8) {
          str += '*';
          // return '*';
        } else {
          str += res;
          // return res;
        }
      });
      return str;
    } },

  methods: {
    //未填写收件人信息
    checkReceiverInfo: function checkReceiverInfo() {
      if (this.styleNone != '') {
        uni.showModal({
          title: '提示',
          content: '请先填写收件人信息' });

      }
    },

















































    //跳转到首页
    goStoreInfo: function goStoreInfo() {



      uni.redirectTo({
        url: '../storeInfo/storeInfo' });

    },

    //跳转帮助中心
    goHelp: function goHelp() {
      uni.redirectTo({
        url: '../help/help' });

    },
    // 关闭事件
    close: function close() {
      this.show_pop = false;
    },
    close_printer: function close_printer() {

      this.show_pop_printer = false;
    },
    // 打开事件             

    showPop: function showPop() {
      this.show_pop = true;

    },
    showPop_printer: function showPop_printer() {
      this.show_pop_printer = true;
    },
    //包裹数量
    handleCountClick: function handleCountClick(val, index) {
      console.log(val, index);
      this.mydata[index]['num'] = val;
      this.eps_quantity = val;
    },
    //下单数量
    handleCountClickBatchNum: function handleCountClickBatchNum(val, index) {
      console.log(val, index);
      this.mydata[index]['num'] = val;
      this.receiverBatchNum = val;
    },

    //揽收方式
    handleCollectTypeChange: function handleCollectTypeChange(e) {
      this.expressData.CollectType = e.detail.value;
      //上门接货0 网点自寄1
      if (this.expressData.CollectType == 0) {
        this.expressData.pickup_type = 1;
      } else if (this.expressData.CollectType == 1) {
        this.expressData.pickup_type = 0;
      }
      console.log('e', e.detail.value, this.expressData.CollectTypeArray[this.expressData.CollectType]);
    },
    //派送方式
    handleDeliveryTypeChange: function handleDeliveryTypeChange(e) {
      //送货上门2  网点自提1
      this.expressData.DeliveryType = e.detail.value;
      if (this.expressData.DeliveryType == 0) {
        this.expressData.delivery_method = 2;
      } else if (this.expressData.DeliveryType == 1) {
        this.expressData.delivery_method = 1;
      }
      console.log('e', e.detail.value, this.expressData.DeliveryTypeArray[this.expressData.DeliveryType]);
    },




    //去除价格汉字
    RemoveChinese: function RemoveChinese(strValue) {
      if (strValue != null && strValue != "") {
        var reg = /[^\d^\.]+/g;
        return strValue.replace(reg, "");
      } else {
        return "";
      }
    },
    //预估重量
    weigthChange: function weigthChange(e) {var _this2 = this;
      console.log('重量e', e);
      console.log('体积', this.eps_volume_yg);
      var root = this;
      root.eps_weight_yg = e;
      uni.showLoading({
        title: '加载中',

        mask: true //支付宝不支持mask
      });

      _http.default.get('wxa_eps', {
        province: this.receiverinfo1.receiver_province_name,
        city: this.receiverinfo1.receiver_city_name,
        area: this.receiverinfo1.receiver_exp_area_name,
        weight: e,
        volume: root.eps_volume_yg }).
      then(
      function (res) {
        uni.hideLoading();
        //快递排序
        console.log('排序-----');
        if (!uni.getStorageSync('expresspx')) {
          //排序常用
          root.current = 0;
          res.data.data.sort(function (a, b) {
            var value1 = a.isdefault,
            value2 = b.isdefault;
            if (value1 === value2) {
              var value3 = root.RemoveChinese(a.cost),
              value4 = root.RemoveChinese(b.cost);
              if (value3 === value4) {
                // 月结排序
                return b.pay_type - a.pay_type;
                console.log('排序月结');
              }
              return value3 - value4;
            }
            return value2 - value1;
          });
          uni.setStorageSync('expresspx', 1);
        } else {
          //排序月结账号
          root.current = -1;
          res.data.data.sort(function (a, b) {
            var value3 = root.RemoveChinese(a.cost),
            value4 = root.RemoveChinese(b.cost);
            //价格相同, co_uuid
            if (value3 === value4) {
              // 月结排序
              return b.pay_type - a.pay_type;
              console.log('排序月结');
            }
            return value3 - value4;
          });
        }

        _this2.zxExpresslist = res.data.data;
        // uni.setStorageSync('expresslist', res.data.data);
        console.log('this.zxExpresslist--修改', _this2.zxExpresslist);
        //判断快递logo
        _this2.zxExpresslist.forEach(function (item, a, e) {
          if (item.shipper_code == 'DBL') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_db.png */ 27);
          } else if (item.shipper_code == 'HTKY') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_bs.png */ 28);
          } else if (item.shipper_code == 'JD') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_jd.png */ 29);
          } else if (item.shipper_code == 'KYE') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ky.png */ 30);
          } else if (item.shipper_code == 'SF') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_sf.png */ 31);
          } else if (item.shipper_code == 'SFM') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_sf.png */ 31);
          } else if (item.shipper_code == 'STO') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_st.png */ 32);
          } else if (item.shipper_code == 'YD') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ydkd.png */ 33);
          } else if (item.shipper_code == 'YDKY') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ydky.png */ 34);
          } else if (item.shipper_code == 'YTO') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_yt.png */ 35);
          } else if (item.shipper_code == 'ZTO') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_zt.png */ 36);
          } else if (item.shipper_code == 'ZTOKY') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_zt.png */ 36);
          } else if (item.shipper_code == 'UC') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ys.png */ 37);
          } else if (item.shipper_code == 'FAST') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_kj.png */ 38);
          } else if (item.shipper_code == 'YFSD') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_yf.png */ 39);
          } else if (item.shipper_code == 'ZJS') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_zjs.png */ 40);
          } else if (item.shipper_code == 'GTO') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_gt.png */ 41);
          } else if (item.shipper_code == 'KYE') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ky.png */ 30);
          } else if (item.shipper_code == 'ANKY') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_an.png */ 42);
          } else if (item.shipper_code == 'YZPY') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_yz.png */ 43);
          } else if (item.shipper_code == 'EMS') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ems.png */ 44);
          } else if (item.shipper_code == 'HHTT') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_tt.png */ 45);
          } else if (item.shipper_code == 'HOAU') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_tdhy.png */ 46);
          } else if (item.shipper_code == 'JTSD') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_jt.png */ 47);
          } else if (item.shipper_code == 'PJ') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_pj.png */ 48);
          } else if (item.shipper_code == 'SURE') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_se.png */ 49);
          } else if (item.shipper_code == 'OTP') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_cnd.png */ 50);
          } else if (item.shipper_code == 'BTWL') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_bs.png */ 28);
          } else if (item.shipper_code == 'YMDD') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ymdd.png */ 51);
          } else {
            e[a].imgUrl = '';
          }
        });
      });

    },
    //预估体积
    volumeChange: function volumeChange(e) {var _this3 = this;
      console.log('体积e', e);
      console.log('重量', this.eps_weight_yg);
      var root = this;
      root.eps_volume_yg = e;
      uni.showLoading({
        title: '加载中',

        mask: true //支付宝不支持mask
      });

      _http.default.get('wxa_eps', {
        province: this.receiverinfo1.receiver_province_name,
        city: this.receiverinfo1.receiver_city_name,
        area: this.receiverinfo1.receiver_exp_area_name,
        weight: root.eps_weight_yg,
        volume: e }).
      then(
      function (res) {
        uni.hideLoading();
        //快递排序
        console.log('排序-----');
        if (!uni.getStorageSync('expresspx')) {
          //排序常用
          root.current = 0;
          res.data.data.sort(function (a, b) {
            var value1 = a.isdefault,
            value2 = b.isdefault;
            if (value1 === value2) {
              var value3 = root.RemoveChinese(a.cost),
              value4 = root.RemoveChinese(b.cost);
              if (value3 === value4) {
                // 月结排序
                return b.pay_type - a.pay_type;
                console.log('排序月结');
              }
              return value3 - value4;
            }
            return value2 - value1;
          });
          uni.setStorageSync('expresspx', 1);
        } else {
          //排序月结账号
          root.current = -1;
          res.data.data.sort(function (a, b) {
            var value3 = root.RemoveChinese(a.cost),
            value4 = root.RemoveChinese(b.cost);
            //价格相同, co_uuid
            if (value3 === value4) {
              // 月结排序
              return b.pay_type - a.pay_type;
              console.log('排序月结');
            }
            return value3 - value4;
          });
        }

        _this3.zxExpresslist = res.data.data;
        // uni.setStorageSync('expresslist', res.data.data);
        console.log('this.zxExpresslist--修改', _this3.zxExpresslist);
        //判断快递logo
        _this3.zxExpresslist.forEach(function (item, a, e) {
          if (item.shipper_code == 'DBL') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_db.png */ 27);
          } else if (item.shipper_code == 'HTKY') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_bs.png */ 28);
          } else if (item.shipper_code == 'JD') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_jd.png */ 29);
          } else if (item.shipper_code == 'KYE') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ky.png */ 30);
          } else if (item.shipper_code == 'SF') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_sf.png */ 31);
          } else if (item.shipper_code == 'SFM') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_sf.png */ 31);
          } else if (item.shipper_code == 'STO') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_st.png */ 32);
          } else if (item.shipper_code == 'YD') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ydkd.png */ 33);
          } else if (item.shipper_code == 'YDKY') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ydky.png */ 34);
          } else if (item.shipper_code == 'YTO') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_yt.png */ 35);
          } else if (item.shipper_code == 'ZTO') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_zt.png */ 36);
          } else if (item.shipper_code == 'ZTOKY') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_zt.png */ 36);
          } else if (item.shipper_code == 'UC') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ys.png */ 37);
          } else if (item.shipper_code == 'FAST') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_kj.png */ 38);
          } else if (item.shipper_code == 'YFSD') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_yf.png */ 39);
          } else if (item.shipper_code == 'ZJS') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_zjs.png */ 40);
          } else if (item.shipper_code == 'GTO') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_gt.png */ 41);
          } else if (item.shipper_code == 'KYE') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ky.png */ 30);
          } else if (item.shipper_code == 'ANKY') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_an.png */ 42);
          } else if (item.shipper_code == 'YZPY') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_yz.png */ 43);
          } else if (item.shipper_code == 'EMS') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ems.png */ 44);
          } else if (item.shipper_code == 'HHTT') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_tt.png */ 45);
          } else if (item.shipper_code == 'HOAU') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_tdhy.png */ 46);
          } else if (item.shipper_code == 'JTSD') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_jt.png */ 47);
          } else if (item.shipper_code == 'PJ') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_pj.png */ 48);
          } else if (item.shipper_code == 'SURE') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_se.png */ 49);
          } else if (item.shipper_code == 'OTP') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_cnd.png */ 50);
          } else if (item.shipper_code == 'BTWL') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_bs.png */ 28);
          } else if (item.shipper_code == 'YMDD') {
            e[a].imgUrl = __webpack_require__(/*! ../../static/images/logo/logo_ymdd.png */ 51);
          } else {
            e[a].imgUrl = '';
          }
        });
      });

    },
    radioChangePrint: function radioChangePrint(e) {
      this.sub_print = e.target.value; //全部打印、只打母单
      console.log('this.sub_print', this.sub_print);
      for (var i = 0; i < this.items.length; i++) {
        if (this.items[i].value === e.target.value) {
          this.cur = i;
          break;
        }
      }
    },
    // 智选radioChangeExpress
    radioChangeExpress: function radioChangeExpress(e) {
      // this.eps_shipper_code = e.target.value;
      for (var i = 0; i < this.zxExpresslist.length; i++) {
        if (this.zxExpresslist[i].id === e.target.value) {
          this.current = i;
          console.log('iiiiiii', i);
          console.log('ii', this.zxExpresslist[i]);
          break;
        }
      }
    },
    // 智选物流确认
    goIntelligentS: function goIntelligentS() {
      this.close();
      this.handleExpressChangeYg({
        detail: {
          value: this.current } });



    },
    //提交下单核对信息
    submitInfo: function submitInfo() {
      var form = this.expressData.form;
      var root = this;
      if (root.expressData.done) return false;
      if (form.eps_shipper_code != 'STO' && form.eps_pay_type != 3) {
        form.eps_month_code = '';
      }
      if (form.eps_shipper_code == 'STO' && form.eps_pay_type != 3) {
        form.eps_month_code = 0;
      }
      //寄件人信息为空判断
      if (root.senderinfo.sender_name == '' || root.senderinfo.sender_name == null) {
        uni.showModal({
          title: '提示',
          showCancel: false,
          content: '请先录入寄件人信息~',
          success: function success(res) {
            if (res.confirm) {
              return false;
            }
          } });

        return false;
      }
      //收件人信息为空判断
      if (root.receiverinfo.receiver_name == '' || root.receiverinfo.receiver_name == null) {
        uni.showModal({
          title: '提示',
          showCancel: false,
          content: '请先录入收件人信息~' });

        return false;
      }
      //保价金额需是大于0的正整数判断
      var regNumber = /^[1-9]\d*$/;
      if (form.eps_shipper_code == "HOAU" && !regNumber.test(form.insured_value)) {
        uni.showModal({
          title: '提示',
          showCancel: false,
          content: '保价金额需是大于0的正整数' });

        return false;
      }
      //重量需大于等于1判断
      if ((form.eps_shipper_code == "ANKY" || form.eps_shipper_code == "YDKY") && (form.eps_weight == '' || parseInt(form.
      eps_weight) < 1)) {
        uni.showModal({
          title: '提示',
          showCancel: false,
          content: '重量需大于等于1' });

        return false;
      }
      //体积需大于等于0.01，最多保留2位小数判断
      var reg = /^(?!0+$)(?!0*\.0*$)\d{1,8}(\.\d{1,2})?$/;
      if ((form.eps_shipper_code == "ANKY" || form.eps_shipper_code == "YDKY") && !reg.test(form.eps_volume)) {
        uni.showModal({
          title: '提示',
          showCancel: false,
          content: '体积需大于等于0.01，最多保留2位小数' });

        return false;
      }
      //保单类型信息判断
      if (root.vermode == 5) {
        //选择保单类型不为空
        if ((root.receiverinfo.receiver_name != '' || root.receiverinfo.receiver_name != null) && root.expressData.displayValue ==
        '请选择') {
          uni.showModal({
            title: '提示',
            showCancel: false,
            content: '请选择保单类型' });

          return false;
        }
        //保单金额大于等于0
        if ((root.receiverinfo.receiver_name != '' || root.receiverinfo.receiver_name != null) && parseInt(form.warranty_cost) <
        0) {
          uni.showModal({
            title: '提示',
            showCancel: false,
            content: '保单金额要大于等于0' });

          return false;
        }
        //车牌号正则判断
        var format =
        /^(([京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z](([0-9]{5}[DF])|([DF]([A-HJ-NP-Z0-9])[0-9]{4})))|([京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-HJ-NP-Z0-9]{4}[A-HJ-NP-Z0-9挂学警港澳使领]))$/;
        if ((form.receiver_name != '' || form.receiver_name != null) && !format.test(form.car_id)) {
          uni.showModal({
            title: '提示',
            showCancel: false,
            content: '请输入正确的车牌号' });

          return false;
        }
      }
      //快递公司选择判断
      if (form.eps_shipper_code == '' || form.eps_shipper_code == null) {
        this.showSomething('请先选择快递~');
        root.selectExp = true;
        return false;
      } else {
        root.selectExp = false;
      }
      if (form.eps_exp_type == '' || form.eps_exp_type == null) {
        root.selectExpType = true;
        return false;
      } else {
        root.selectExpType = false;
      }

      if (root.vermode == '4' &&
      !root.expressData.form.receiver_identity &&
      !root.expressData.form.receiver_identity_name) {
        uni.showModal({
          title: '提示',
          showCancel: false,
          content: '请录入真实的姓名和身份证号码',
          success: function success(res) {} });

        return;
      }

      if (form.eps_pay_type == '' || form.eps_pay_type == null) {
        root.selectPayType = true;
        return false;
      } else {
        root.selectPayType = false;
      }
      if (root.expressData.form.isPinkage) {
        if (root.expressData.form.eps_actual_cost == '' || root.expressData.form.eps_actual_cost == 0) {
          uni.showModal({
            title: '提示',
            showCancel: false,
            content: '请输入运费' });

          return false;
        }
      }
      root.expressData.showShade = true;
      root.expressData.form.confirm_box = true;
    },
    //跳转到未/已实名认证
    goAuthenticate: function goAuthenticate() {
      var root = this;
      if (root.shopinfo.authenticationState == 3) {
        uni.navigateTo({
          url: '/pages/authentication-info/authentication-info' });

      } else {
        uni.navigateTo({
          url: '/pages/authentication-before/authentication-before' });

      }
    },
    //跳转到查包裹
    goCheckExpress: function goCheckExpress() {



      uni.redirectTo({
        url: '../checkExpress/checkExpress' });

    },
    //跳转到设置收件人信息
    goInputReceiver: function goInputReceiver() {



      var root = this;
      uni.setStorageSync('receiveInfoNow', {
        'receiver_address': root.receiverinfo.receiver_address == null ? '' : root.receiverinfo.receiver_address,
        'receiver_city': root.receiverinfo.receiver_city == null ? '' : root.receiverinfo.receiver_city,
        'receiver_area': root.receiverinfo.receiver_area == null ? '' : root.receiverinfo.receiver_area,
        'receiver_phone': root.receiverinfo.receiver_phone == null ? '' : root.receiverinfo.receiver_phone,
        'receiver_tel': root.receiverinfo.receiver_tel == null ? '' : root.receiverinfo.receiver_tel,
        'receiver_name': root.receiverinfo.receiver_name == null ? '' : root.receiverinfo.receiver_name,
        'receiver_company': root.receiverinfo.receiver_company == null ? '' : root.receiverinfo.receiver_company,
        'receiver_province': root.receiverinfo.receiver_province == null ? '' : root.receiverinfo.receiver_province });

      uni.navigateTo({
        url: '../inputReceiver/inputReceiver' });

    },
    //跳转到选择收件人
    goReceiverList: function goReceiverList() {



      uni.navigateTo({
        url: '../receiverList/receiverList' });

    },
    //跳转到分享收件人信息页面
    goShareReceiver: function goShareReceiver() {
      uni.navigateTo({
        url: '../shareReceiver/shareReceiver' });

    },
    // 跳转到设置寄件人信息
    goInputSender: function goInputSender() {



      var root = this;
      uni.setStorageSync('senderInfoNow', {
        'sender_address': root.senderinfo.sender_address == null ? '' : root.senderinfo.sender_address,
        'sender_city': root.senderinfo.sender_city == null ? '' : root.senderinfo.sender_city,
        'sender_area': root.senderinfo.sender_area == null ? '' : root.senderinfo.sender_area,
        'sender_phone': root.senderinfo.sender_phone == null ? '' : root.senderinfo.sender_phone,
        'sender_tel': root.senderinfo.sender_tel == null ? '' : root.senderinfo.sender_tel,
        'sender_name': root.senderinfo.sender_name == null ? '' : root.senderinfo.sender_name,
        'sender_company': root.senderinfo.sender_company == null ? '' : root.senderinfo.sender_company,
        'sender_province': root.senderinfo.sender_province == null ? '' : root.senderinfo.sender_province,
        'lock_co_name': root.shopinfo.lock_co_name == null ? '' : root.shopinfo.lock_co_name,
        'co_name_setting': root.shopinfo.co_name_setting == null ? '' : root.shopinfo.co_name_setting });

      uni.navigateTo({
        url: '../inputSender/inputSender' });

    },
    //跳转到选择寄件人
    goSenderList: function goSenderList() {



      uni.navigateTo({
        url: '../senderList/senderList' });

    },
    //定时器
    getDomainSync: function getDomainSync() {var _this4 = this;
      var domainInterval = setInterval(function () {
        if (uni.getStorageSync('domain')) {
          clearInterval(domainInterval);

          //先获取用户信息再获取商铺信息
          _this4.getUser();







        }
      }, 200);
    },
    //获取用户信息后获取商家信息
    getUser: function getUser() {
      var root = this;
      var openid = uni.getStorageSync('openid');
      console.log('----------openid-------2---', openid);
      if (openid == '' || openid == null) {
        console.log('----------openid-------3---', openid);
        //根据不同平台使用login登录方法
        uni.getProvider({
          service: 'oauth',
          success: function success(res) {
            uni.login({
              provider: res.provider,
              success: function success(res) {

                _http.default.get('wxa_openid', {
                  js_code: res.code,
                  app_type: 'X_HELP' }).
                then(function (res) {
                  if (res.data.success) {
                    uni.setStorageSync('openid', res.data.data.openid);
                    uni.setStorageSync('session_key', res.data.data.session_key);
                    root.getP_uuid();
                  } else {
                    uni.showModal({
                      title: '提示',
                      content: res.data.message });

                  }
                });
















              } });

          } });

      } else {
        root.getP_uuid();
      }
    },
    //获取p_uuid即商家的id（在这里是scene）
    getP_uuid: function getP_uuid() {var _this5 = this;
      var root = this;
      //获取用户是否身份验证过
      _http.default.get('identity_judge', {
        'openid': uni.getStorageSync('openid') }).
      then(function (res) {
        console.log('identity_judge', res);
        if (res.data.success) {
          var authenticationInfo = '未认证';
          if (res.data.data == 0) {
            authenticationInfo = '未认证';
          } else if (res.data.data == 3) {
            authenticationInfo = '已认证';
          } else if (res.data.data == -1) {
            authenticationInfo = '未通过';
          }
          _this5.$set(_this5.shopinfo, 'authenticationInfo', authenticationInfo);
          _this5.$set(_this5.shopinfo, 'authenticationState', res.data.data);
        }
      });
      var scene = uni.getStorageSync('scene');
      console.log('scene--1->', scene);
      if (scene == '' || scene == null) {// || scene == 1089
        console.log('openid', uni.getStorageSync('openid'));
        _http.default.get('wx_user', {
          'openid': uni.getStorageSync('openid') }).
        then(function (res) {
          if (res.data.success) {
            console.log('scene--2->', res.data.data.p_uuid);
            uni.setStorageSync('scene', res.data.data.p_uuid);

            //获取店铺信息
            root.getShopInfo();
            //获取下单成功广告
            root.getBanners();
          } else {
            uni.showModal({
              title: '提示',
              content: res.data.message });

          }
        });
      } else {
        //获取店铺信息
        root.getShopInfo();
        //获取下单成功广告
        root.getBanners();
      }
    },
    //获取店铺信息
    getShopInfo: function getShopInfo() {var _this6 = this;
      var scene = uni.getStorageSync('scene');
      console.log('scene--3->', scene);
      var root = this;
      root.getProtocol(scene);
      _http.default.get('wxa_info', {
        p_uuid: scene }).
      then(function (res) {
        if (res.data.success) {
          var data = res.data.data;
          if (data != null && data != '') {
            //判断是否是下单点
            if (data.order_site != undefined && data.order_site != null) {
              //判断下单点是否被禁用
              if (data.order_site.status == -1) {
                uni.setStorageSync('scene', '1');
                uni.setStorageSync('token', '');
                _this6.saomaMessage = '该二维码已失效';
                root.needScan();
                return false;
              } else {
                _this6.$set(_this6.shopinfo, 'ordersite_name', data.order_site.site_name);
              }
            }
            var wxscene = uni.getStorageSync("wxscene");
            //判断是否强制扫码
            // wx.setStorageSync('scan_enable', data.scan_enable);
            if (data.scan_enable == 1 && wxscene != 1011 && wxscene != 1047 && wxscene != 1074) {
              uni.setStorageSync('scene', '');
              uni.setStorageSync('token', '');
              root.needScan();
              return false;
            }
            //显示商户头像和名称
            if (data.site_pic_url && data.site_pic_url != 'null') {
              _this6.$set(_this6.shopinfo, 'logo_url', data.site_pic_url);
            }
            _this6.$set(_this6.shopinfo, 'site_name', data.site_name);
            _this6.$set(_this6.shopinfo, 'autofill', data.autofill);
            _this6.$set(_this6.shopinfo, 'lock_sender', data.lock_sender);
            _this6.$set(_this6.shopinfo, 'lock_co_name', data.lock_co_name);
            uni.setStorageSync('lock_co_name', data.lock_co_name);
            _this6.multitude = data.multitude;

            uni.setStorageSync('ls', data.logistic_setting);
            _this6.ls = data.logistic_setting;

            _this6.$set(_this6.shopinfo, 'co_name_setting', data.co_name_setting);
            _this6.$set(_this6.shopinfo, 'print_enable', data.print_enable);
            _this6.$set(_this6.shopinfo, 'insure_setting', data.insure_setting);
            _this6.$set(_this6.shopinfo, 'extra_setting', data.extra_setting);
            _this6.$set(_this6.shopinfo, 'return_setting', data.return_setting);
            _this6.$set(_this6.shopinfo, 'logistic_setting', data.logistic_setting);
            _this6.$set(_this6.shopinfo, 'reservation', data.reservation);
            if (data.reservation != '0') {
              _this6.dayTime = _this6.GetDateStr(0);
              _this6.start = _this6.DateFormat1();
            }
            _this6.vermode = data.ver_mode;
            getApp().globalData.vermode = data.ver_mode;
            // root.reBackSubmitStatus();
            uni.setStorageSync('uid', data.uid);
            uni.setStorageSync('co_uuid', data.co_uuid);
            uni.setStorageSync('print_enable', data.print_enable);
            root.getToken(data.uid, data.co_uuid);
          } else {
            //扫描错误二维码的时候处理
            if (uni.getStorageSync('wxscene') == 1011 || uni.getStorageSync('wxscene') == 1047) {
              _this6.saomaMessage = res.data.message;
              uni.setStorageSync('scene', '1');
            } else if (uni.getStorageSync('wxscene') == 1074) {//公众号入口进入
              root.saomaMessage = '未找到店铺';
              uni.setStorageSync('scene', '1');
            } else {//非扫描二维码
              uni.setStorageSync('scene', '');
            }
            uni.setStorageSync('token', '');
            root.needScan();
          }
        } else {
          console.log('12345', res.data.message);
          root.saomaMessage = res.data.message;
          // root.needScan();
        }
      }).catch(function () {
        console.log('111122223333');
        uni.showModal({
          title: '提示',
          content: '请扫描店铺二维码',
          showCancel: false,
          success: function success(res) {
            if (res.confirm) {
              console.log('用户点击确定');
              uni.redirectTo({
                url: '../storeInfo/storeInfo' });

            } else if (res.cancel) {
              console.log('用户点击取消');
            }
          } });

      });
    },
    //获取协议
    getProtocol: function getProtocol(p_uuid) {
      var root = this;
      if (uni.getStorageSync('showTk') === false) return;
      _http.default.get('wxa_protocol', {
        p_uuid: p_uuid }).
      then(function (res) {
        console.log('获取协议', res);
        if (res.statusCode === 200 && res.data.success && res.data.data.hasOwnProperty('content') && res.data.data.content) {
          uni.showModal({
            title: res.data.data.title,
            content: decodeURI(res.data.data.content).replace(/<[^>]+>/g, ""),
            cancelText: '拒绝',
            confirmText: '同意',
            success: function success(res) {
              if (res.confirm) {
                uni.setStorageSync('showTk', false);
              } else if (res.cancel) {
                console.log('用户点击取消');
              }
            } });

        }
      });
    },
    //扫码提示
    needScan: function needScan() {
      var root = this;
      var firstOpen = uni.getStorageSync('firstOpen');
      if (firstOpen == 1) {
        uni.setStorageSync('firstOpen', '0');
        if (root.disSubmit) {
          return;
        }
        uni.showModal({
          title: '提示',
          showCancel: false,
          content: root.saomaMessage,
          success: function success(res) {
            root.disSubmit = true;
            root.submitText = '请先扫描打印二维码';
            uni.redirectTo({
              url: '../storeInfo/storeInfo' });

          } });

      }
    },
    //获取并存储Token
    getToken: function getToken(uid, co_uuid) {
      var root = this;
      _http.default.get('share_token', {
        uid: uid,
        co_uuid: co_uuid }).
      then(function (res) {
        if (res.data.success) {
          var Token = res.data.data.token;
          uni.setStorageSync('token', Token);
          //存储用户登录的puuid
          _http.default.post('wx_user', {
            'openid': uni.getStorageSync('openid'),
            'p_uuid': uni.getStorageSync('scene'),
            'source': '' }).
          then(function (res) {
            if (res.data.success) {
              console.log(res);
              //获取保单类型
              root.getPolicyItems();

              root.checkVersion();
















              if (getApp().globalData.vermode == 5) {
                //查找快递列表信息
                root.getExpressList();
              }

            } else {
              uni.showModal({
                title: '提示',
                content: res.data.message });

            }
          });
          if (root.once) {
            return;
          }
          root.once = true;
          //查找快递列表信息
          root.getExpressList();
          //再来一单
          var againOrder = uni.getStorageSync('againOrder');
          if (againOrder == 1) {
            uni.setStorageSync('againOrder', 0);
            root.setAgainFormData();
          } else {
            //查找默认寄件人
            root.getDefaultSender();
          }
        }
      });
    },
    //获取快递公司列表信息
    getExpressList: function getExpressList() {var _this7 = this;
      _http.default.get('wxa_eps').then(
      function (res) {
        uni.setStorageSync('expresslist', res.data.data);
        var arr = [];
        var arr1 = [];
        var arr2 = [];
        var express = res.data.data;
        if (express[0].commodity_key) {
          if (express[0].commodity_key == '保单') {
            _this7.expressData.displayValue = express[0].commodity ? express[0].commodity.split(",") : '请选择';



          }
          var policyArray = uni.getStorageSync('policyArray');
          if (express[0].commodity) {
            var _arr = [];
            for (var i = 0; i < policyArray.length; i++) {
              for (var j = 0; j < _this7.expressData.displayValue.length; j++) {
                if (policyArray[i].value == _this7.expressData.displayValue[j]) {
                  _arr.push(policyArray[i].value);
                  policyArray[i].checked = true;
                  _this7.expressData.policyArray = policyArray;
                }
              }
            }
          }
        }
        for (var _i = 0; _i < express.length; _i++) {
          arr.push(express[_i].full_name);
          arr1.push(express[_i].eps_start_date);
          arr2.push(express[_i].eps_end_date);
        }
        _this7.expressData.expressArray = arr;
        _this7.expressData.epsstartdateArray = arr1;
        _this7.expressData.epsenddateArray = arr2;
        _this7.expressData.express = express;
        _this7.expressData.expressIndex = 0;
        //初始化快递信息
        _this7.handleExpressChange({
          detail: {
            value: "0" } });


      });

    },
    //更改快递公司联动
    handleExpressChange: function handleExpressChange(e) {
      var root = this;
      var index = e.detail.value;
      root.expressData.expressIndex = index;
      root.expressData.form.eps_shipper_code = root.expressData.express[index].shipper_code;
      root.expressData.form.config_id = root.expressData.express[index].config_id;
      root.expressData.form.cid = root.expressData.express[index].cid;
      root.expressData.form.eps_month_code = root.expressData.express[index].month_code;
      //console.log('预估-index-pay_type',root.expressData.form.eps_pay_type);
      //console.log('预估-index-eps_type',root.expressData.form.eps_exp_type);
      root.expressData.form.eps_pay_type = root.expressData.express[index].pay_type;
      root.expressData.form.eps_exp_type = root.expressData.express[index].eps_type;
      root.expressData.pickup_type = root.expressData.express[index].pickup_type; //YMDD
      root.expressData.delivery_method = root.expressData.express[index].delivery_method;

      if (root.expressData.pickup_type == 0) {
        root.expressData.CollectType = 1;
      } else if (root.expressData.pickup_type == 1) {
        root.expressData.CollectType = 0;
      }

      if (root.expressData.delivery_method == 2) {
        root.expressData.DeliveryType = 0;
      } else if (root.expressData.delivery_method == 1) {
        root.expressData.DeliveryType = 1;
      }




      // console.log(' root.expressData.delivery_method',  root.expressData.delivery_method,root.expressData.DeliveryType);
      // console.log(' root.expressData.pickup_type',  root.expressData.pickup_type,root.expressData.CollectType);
      // console.log('预估-index-eps_type---2',root.expressData.form.eps_exp_type);

      //更改支付方式
      root.getPayType(root.expressData.express[index].shipper_code, index);
      //更改物品类型
      root.getGoodsType(index);
      //更改业务类型
      root.getExpType(root.expressData.express[index].shipper_code, index);
      //更改保价
      root.setInsuredValue(index);
      //更改重量
      root.setDefaultWeight(index);
      //更改体积
      root.setEpsVolume(index);
      //更改额外费用
      root.setExtraFee(index);
      //更改签回单
      root.setReturnSetting(index);
      //更改留言
      root.setMessage(index);
      //更改运费
      // root.setCost(index);
      //更改预约时间
      root.setMakeTime(index);
      //运费修改
      // root.inputWeightBlur(e);
      setTimeout(function () {
        root.selectPay();
      }, 1500);

    },
    //更改快递公司联动--预估
    handleExpressChangeYg: function handleExpressChangeYg(e) {
      var root = this;
      var index = e.detail.value;
      console.log('预估-index', index);
      var indexJ = 0;
      var arr1 = root.expressData.express;
      //根据ID选择expressData.express 中的index
      console.log('预估-数组', arr1);
      for (var j = 0; j < arr1.length; j++) {
        if (root.zxExpresslist[index].id == arr1[j].id) {
          indexJ = j;
        }
      }
      // console.log('预估JJJ',indexJ);
      // console.log('预估-index-修改前', root.expressData.form);
      root.expressData.expressIndex = indexJ;
      root.expressData.form.eps_shipper_code = root.expressData.express[indexJ].shipper_code;
      root.expressData.form.config_id = root.expressData.express[indexJ].config_id;
      root.expressData.form.cid = root.expressData.express[indexJ].cid;
      root.expressData.form.eps_month_code = root.expressData.express[indexJ].month_code;
      // console.log('预估-indexJ-pay_type',root.expressData.form.eps_pay_type);
      // console.log('预估-indexJ-eps_type',root.expressData.form.eps_exp_type);
      // console.log('预估-indexJ-数组',root.expressData.express[indexJ]);
      root.expressData.form.eps_pay_type = root.expressData.express[indexJ].pay_type;
      root.expressData.form.eps_exp_type = root.expressData.express[indexJ].eps_type;
      // console.log('预估-index-修改后',root.expressData.form);



      // console.log('预估-indexJ-pay_type---2',root.expressData.form.eps_pay_type);
      // console.log('预估-indexJ-eps_type---2',root.expressData.form.eps_exp_type);

      //更改支付方式
      root.getPayType(root.expressData.express[indexJ].shipper_code, indexJ);
      //更改物品类型
      root.getGoodsType(indexJ);
      //更改业务类型
      root.getExpType(root.expressData.express[indexJ].shipper_code, indexJ);
      //更改保价
      root.setInsuredValue(indexJ);
      // 更改重量
      root.setValtWeight(indexJ);
      // 更改体积
      root.setEpsVolume(indexJ);
      //更改额外费用
      root.setExtraFee(indexJ);
      //更改签回单
      root.setReturnSetting(indexJ);
      //更改留言
      root.setMessage(indexJ);
      //更改预约时间
      root.setMakeTime(indexJ);
      setTimeout(function () {
        root.selectPay();
      }, 1500);

    },
    getIndex: function getIndex(payType, type) {
      console.log('type----------------', type);
      for (var i = 0; i < payType.length; i++) {
        if (payType[i].paytype == type) {
          return i;
        }
      }
    },
    //获取支付方式列表信息
    getPayType: function getPayType(code, i) {
      var root = this;
      _http.default.get('pay_type', {
        shipperCode: code }).
      then(
      function (res) {
        var arr = [];
        var payType = res.data.data;
        root.expressData.payType = payType;
        root.expressData.payTypeArray = payType; //当前快递所有支付方式
        console.log('-----arr-----', root.expressData.payTypeArray);
        var type = root.expressData.express[i].pay_type; //当前快递默认支付方式 1现结，2到付，3月结
        var payTypeIndex = root.getIndex(payType, type); //当前快递默认支付方式的数组下标 0 1 2 分别对应 1现结，2到付，3月结
        root.expressData.payTypeIndex = payTypeIndex; //默认选中
        console.log('-----index-----', root.expressData.payTypeIndex);

        var show = false;
        if (payType[payTypeIndex].paytypename == '月结') {
          var e = {
            detail: {
              value: payTypeIndex } };


          //显示顺丰月结账号
          // if(payType[payTypeIndex].shippercode == 'SF'){
          // 	show = true;
          // }
          root.handlePayTyprChange(e);
        }
        console.log('paytype', res.data.data[payTypeIndex].paytype);
        root.expressData.form.eps_pay_type = res.data.data[payTypeIndex].paytype;
        root.expressData.showMonthCode = show;
        if (root.vermode == 1) {
          root.radioChange({
            detail: {
              value: 5 } });


        }
      });

    },
    //更改支付方式联动
    handlePayTyprChange: function handlePayTyprChange(e) {
      console.log('e', e.detail.value);
      var root = this;
      var index = e.detail.value; //0、1、2 现结，到付，月结
      if (index == '' && index == null) {
        root.expressData.selectPayType = true;
      } else {
        root.expressData.isPinkage = root.expressData.payType[index].paytype == 3 ? true : false; //是否包邮
      }
      // let show = false;
      // if(index == 2 && root.expressData.payType[index].shippercode == 'SF'){//显示顺丰月结账号
      // 	show = true;
      // }
      // root.expressData.showMonthCode = show;
      root.expressData.payTypeIndex = index;
      root.expressData.form.eps_pay_type = root.expressData.payType[index].paytype;
      //邮政EMS 代收到付
      if (this.expressData.form.eps_shipper_code == 'EMS' || this.expressData.form.eps_shipper_code == 'YZPY') {
        if (this.expressData.form.eps_exp_type == 8) {
          this.expressData.form.eps_pay_type = 2;
        }
      }
      root.finishMoreInfo();
    },
    //渲染物品类型
    getGoodsType: function getGoodsType(index) {
      var arr = this.expressData.goodsType;
      var index = this.findGoodsTypeIndex(index, arr, 'commodity');
      this.expressData.Index = index;
      this.expressData.chooseIndex = index;
      this.setChooseGoods(index);
    },
    //查找物品类型的位置
    findGoodsTypeIndex: function findGoodsTypeIndex(index, arr, name) {
      var root = this;
      var typename = this.expressData.express[index][name];
      if (arr != '' || arr != null) {
        for (var i in arr) {
          if (arr[i].value == typename) {
            this.expressData.othergoodsType = '其他';
            this.expressData.othergoodsType1 = '其他';
            return i;
          }
        }
      }
      this.expressData.othergoodsType = typename;
      this.expressData.othergoodsType1 = typename;
      return 5;
    },
    //渲染物品类型
    setChooseGoods: function setChooseGoods(index) {
      var root = this;
      var data = this.expressData.goodsType;
      var goodsType2 = [{
        value: '衣物',
        checked: '' },

      {
        value: '日用品',
        checked: '' },

      {
        value: '数码产品',
        checked: '' },

      {
        value: '食品',
        checked: '' },

      {
        value: '文件',
        checked: '' },

      {
        value: '其他',
        checked: '' }];


      root.expressData.goodsType = goodsType2;
      for (var i in data) {
        if (index == i) {
          root.expressData.goodsType[index].checked = 'checked';
          root.expressData.goodsType = root.expressData.goodsType;
          root.expressData.chooseIndex = index;
        }
      }
    },
    //显示物品类型选择弹出框
    showModalStatus: function showModalStatus() {
      // 显示遮罩层
      this.expressData.showModalStatus = true;
    },
    //取消--隐藏物品类型选择弹出框
    hideModalStatus: function hideModalStatus() {
      this.expressData.showModalStatus = false;
    },
    //确定选择物品类型
    confirmModalStatus: function confirmModalStatus() {
      this.expressData.Index = this.expressData.chooseIndex;
      this.hideModalStatus();
    },
    //选择物品类型
    selectGoodsType: function selectGoodsType(index) {
      this.setChooseGoods(index);
    },
    //物品类型选择‘其他’，输入信息的实时改变
    changeOthergoodsType: function changeOthergoodsType(e) {
      var goodsType = e.detail.value;
      this.expressData.othergoodsType1 = goodsType;
    },
    //物品类型选择‘其他’，确定
    confirmOtherGood: function confirmOtherGood() {
      var root = this;
      if (root.expressData.othergoodsType1 == '') {
        this.expressData.othergoodsType1 = '其他';
      }
      this.expressData.othergoodsType = root.expressData.othergoodsType1;
      //状态为5代表其他类型
      this.setChooseGoods(5);
      this.expressData.Index = 5;
      this.hideModalStatus();
    },
    //更多设置弹出框
    showMore: function showMore() {
      this.expressData.showMoreInfo = true;
      this.expressData.shade = true;
    },
    //完成--更多设置
    finishMoreInfo: function finishMoreInfo() {var _this8 = this;
      var root = this;
      this.expressData.showMoreInfo = false;
      this.expressData.shade = false;
      //计算运费
      if (this.receiverinfo.receiver_province && this.shopinfo.logistic_setting != 0) {
        this.expressData.form.cost = '暂无价格';
        this.expressData.form.eps_name = '';
        this.expressData.form.site = '';
        this.expressData.form.pay_type_name = '';
        this.expressData.form.eps_type_name = '';
        uni.showLoading({
          title: '计算运费中',

          mask: true });


        //获取运费
        _http.default.get('setting_fee', {
          config_id: this.expressData.form.config_id,
          province: this.receiverinfo.receiver_province,
          city: this.receiverinfo.receiver_city,
          area: this.receiverinfo.receiver_area,
          weight: this.expressData.form.eps_weight,
          pay_type: this.expressData.form.eps_pay_type,
          eps_type: this.expressData.form.eps_exp_type,
          insured_value: this.expressData.form.insured_value,
          volume: this.expressData.form.eps_volume }).
        then(
        function (res) {
          if (res.data.data.cost != '暂无价格' && res.data.data.cost != '当前快递不支持该地区') {
            _this8.expressData.form.cost = res.data.data.cost + '元';
          } else {
            _this8.expressData.form.cost = res.data.data.cost;
          }
          uni.hideLoading();
        });

      }
    },
    //更改业务类型联动
    getExpType: function getExpType(code, i) {var _this9 = this;
      var root = this;
      _http.default.get('applets_exp_type', {
        shipperCode: code }).
      then(
      function (res) {
        var arr = [];
        var arr1 = [];
        var expType = res.data.data;
        expType.map(function (val, index) {
          arr.push(val.exptypename);
          arr1.push(val.exptype);
          return val;
        });
        //查找默认业务类型坐标
        var expTypeIndex = root.findTypeIndex(i, arr1, 'eps_type');
        _this9.expressData.expTypeArray = arr;
        _this9.expressData.expType = expType;
        _this9.expressData.expTypeIndex = expTypeIndex;
        _this9.expressData.form.eps_exp_type = res.data.data[expTypeIndex].exptype;
      });

    },
    /**
        * 查找类型位置
        * index: 快递在快递列表中的坐标
        * arr: 所查找的类型的数组
        * name: 所查找的类型
        */
    findTypeIndex: function findTypeIndex(index, arr, name) {
      var root = this;
      var typename = this.expressData.express[index][name];
      if (arr != '' || arr != null) {
        var i;
        for (i in arr) {
          if (arr[i] == typename) {
            return i;
          }
        }
        return i;
      }
      return 0;
    },
    //更多设置--业务类型选择器事件
    handleExpTypeChange: function handleExpTypeChange(e) {
      var root = this;
      var index = e.detail.value;
      if (index != '' && index != null) {
        this.expressData.selectExpType = false;
      } else {
        this.expressData.selectExpType = true;
      }
      this.expressData.expTypeIndex = index;
      this.expressData.form.eps_exp_type = root.expressData.expType[index].exptype;
      console.log('11111', this.expressData.form.eps_pay_type);
      this.selectPay('change');
      this.finishMoreInfo();
    },

    // 邮政和ems的情况下代收到付只能下到付 
    selectPay: function selectPay(type) {
      console.log('11111', this.expressData.form);
      if (this.expressData.form.eps_shipper_code == 'EMS' || this.expressData.form.eps_shipper_code == 'YZPY') {
        if (this.expressData.form.eps_exp_type == 8) {
          console.log('11111');
          // this.selectPayType = this.selectPayType.filter(d => d.paytype === '2')
          this.expressData.payTypeArray = this.expressData.payTypeArray.filter(function (d) {return d.paytype === '2';});
          this.expressData.payTypeIndex = 0;
        } else {
          if (type === 'change') {
            this.getPayType(this.expressData.form.eps_shipper_code);
          }
        }
      }

    },
    //渲保价
    setInsuredValue: function setInsuredValue(index) {
      var val = this.expressData.express[index].insured_value;
      this.expressData.form.insured_value = val;
    },
    //保价输入框
    inputPrice: function inputPrice(e) {
      this.expressData.form.insured_value = e.detail.value;
    },
    //渲染重量
    setDefaultWeight: function setDefaultWeight(index) {
      var val = this.expressData.express[index].default_weight;
      this.expressData.form.eps_weight = val;
      this.inputWeightBlur(val);
    },
    //预估重量传递
    setValtWeight: function setValtWeight(index) {
      var val = this.eps_weight_yg; //传值-预估重量
      console.log('传值-预估重量', this.eps_weight_yg);
      this.expressData.form.eps_weight = val;
      this.inputWeightBlur(val);
    },

    //重量输入框
    inputWeight: function inputWeight(e) {
      console.log('重量', e);
      this.expressData.form.eps_weight = e.detail.value;
    },

    //重量输入框失去焦点(计算运费)
    inputWeightBlur: function inputWeightBlur(e) {
      var root = this;
      root.inputHz();
      //计算运费
      if (root.receiverinfo.receiver_province && root.shopinfo.logistic_setting != 0) {
        root.expressData.form.cost = '暂无价格';
        root.expressData.form.eps_name = '';
        root.expressData.form.site = '';
        root.expressData.form.pay_type_name = '';
        root.expressData.form.eps_type_name = '';
        uni.showLoading({
          title: '计算运费中',

          mask: true });


        //获取运费
        _http.default.get('setting_fee', {
          config_id: root.expressData.form.config_id,
          province: root.receiverinfo.receiver_province,
          city: root.receiverinfo.receiver_city,
          area: root.receiverinfo.receiver_area,
          weight: root.expressData.form.eps_weight,
          pay_type: root.expressData.form.eps_pay_type,
          eps_type: root.expressData.form.eps_exp_type,
          insured_value: root.expressData.form.insured_value,
          volume: root.expressData.form.eps_volume }).
        then(
        function (res) {
          if (res.data.data.cost != '暂无价格' && res.data.data.cost != '当前快递不支持该地区') {
            root.expressData.form.cost = res.data.data.cost + '元';
          } else {
            root.expressData.form.cost = res.data.data.cost;
          }
          console.log('选择快递-打印价格', root.expressData.form.cost);
          uni.hideLoading();
        });

      }
    },
    //渲染额外费用
    setExtraFee: function setExtraFee(index) {
      var val = this.expressData.express[index].extra_fee;
      this.expressData.form.extra_fee = val;
    },
    //渲染体积
    setEpsVolume: function setEpsVolume(index) {
      // let val = this.expressData.express[index].default_volume;
      var val = this.eps_volume_yg;
      console.log('传值-预估体积', this.eps_volume_yg);
      this.expressData.form.eps_volume = val;
      this.inputWeightBlur(val);
    },
    //额外费用输入框
    inputExtra: function inputExtra(e) {
      this.expressData.form.extra_fee = e.detail.value;
    },
    //体积输入框
    inputEpsVolume: function inputEpsVolume(e) {
      this.expressData.form.eps_volume = e.detail.value;
    },
    //渲染签回单
    setReturnSetting: function setReturnSetting(index) {
      var val = this.expressData.express[index].need_return;
      this.expressData.form.isChecked = val == 1 ? true : false;
      this.expressData.form.eps_need_return = val;
    },
    //签回单开光按钮事件
    switchReturnChange: function switchReturnChange(e) {
      this.expressData.form.eps_need_return = e.detail.value ? 1 : 0;
    },
    //渲染留言
    setMessage: function setMessage(index) {
      var mes = this.expressData.express[index].default_message;
      this.expressData.form.eps_remark = mes;
    },
    //留言输入框
    inputRemark: function inputRemark(e) {
      this.expressData.form.eps_remark = e.detail.value;
    },
    //渲染运费
    setCost: function setCost(index) {
      var root = this;
      var default_weight = root.expressData.express[index].default_weight;
      var default_volume = root.expressData.express[index].default_volume;
      //计算运费
      console.log('运费计算-重量', default_weight);
      console.log('运费计算-体积', default_volume);
      console.log('计算运费-前', root.expressData.form.cost);
      if (root.receiverinfo.receiver_province && root.shopinfo.logistic_setting != 0) {
        root.expressData.form.cost = '暂无价格';
        root.expressData.form.eps_name = '';
        root.expressData.form.site = '';
        root.expressData.form.pay_type_name = '';
        root.expressData.form.eps_type_name = '';
        uni.showLoading({
          title: '计算运费中',

          mask: true });


        //获取运费
        _http.default.get('setting_fee', {
          config_id: root.expressData.form.config_id,
          province: root.receiverinfo.receiver_province,
          city: root.receiverinfo.receiver_city,
          area: root.receiverinfo.receiver_area,
          weight: default_weight,
          pay_type: root.expressData.form.eps_pay_type,
          eps_type: root.expressData.form.eps_exp_type,
          insured_value: root.expressData.form.insured_value,
          volume: default_volume }).
        then(
        function (res) {
          console.log('计算运费-数组', res.data.data);
          if (res.data.data.cost != '暂无价格' && res.data.data.cost != '当前快递不支持该地区') {
            root.expressData.form.cost = res.data.data.cost + '元';
          } else {
            root.expressData.form.cost = res.data.data.cost;
          }
          uni.hideLoading();
          console.log('计算运费-后', root.expressData.form.cost);
        });

      }
    },
    //渲染预约时间
    setMakeTime: function setMakeTime(index) {
      var eps_start_date = this.expressData.epsstartdateArray[index];
      var eps_end_date = this.expressData.epsenddateArray[index];
      this.eps_start_date = '';
      this.eps_end_date = '';
      if (eps_start_date != null) {
        this.expressData.form.eps_start_date = eps_start_date;
        this.eps_start_date = eps_start_date.substring(eps_start_date.length - 8).substring(0, 5);
      }
      if (eps_end_date != null) {
        this.expressData.form.eps_end_date = eps_end_date;
        this.eps_end_date = eps_end_date.substring(eps_end_date.length - 8).substring(0, 5);
      }
    },
    //再来一单渲染
    setAgainFormData: function setAgainFormData() {
      var root = this;
      var againOrderInfo = uni.getStorageSync('againOrderInfo');
      if (root.shopinfo.lock_sender != 1) {
        uni.setStorageSync('senderInfo', {
          sender_address: againOrderInfo.sender_address,
          sender_city: againOrderInfo.sender_city_name,
          sender_area: againOrderInfo.sender_exp_area_name,
          sender_phone: againOrderInfo.sender_mobile,
          sender_tel: againOrderInfo.sender_mobile2,
          sender_name: againOrderInfo.sender_name,
          sender_company: againOrderInfo.sender_company,
          sender_province: againOrderInfo.sender_province_name,
          lock_sender: root.shopinfo.lock_sender });

      }
      uni.setStorageSync('receiveInfo', {
        receiver_id: againOrderInfo.receiver_id,
        receiver_address: againOrderInfo.receiver_address,
        receiver_city: againOrderInfo.receiver_city_name,
        receiver_area: againOrderInfo.receiver_exp_area_name,
        receiver_phone: againOrderInfo.receiver_mobile,
        receiver_tel: againOrderInfo.receiver_mobile2,
        receiver_name: againOrderInfo.receiver_name,
        receiver_company: againOrderInfo.receiver_company,
        receiver_province: againOrderInfo.receiver_province_name,
        warranty_cost: againOrderInfo.warranty_cost,
        car_id: againOrderInfo.car_id });

      root.setFormData();
    },
    //查找默认寄件信息
    getDefaultSender: function getDefaultSender() {
      var root = this;
      _http.default.get('wxa_def_add', {
        'uid': uni.getStorageSync('uid') }).
      then(
      function (res) {
        var data = res.data.data;
        var defaultAddress = [];
        if (data.length > 0) {
          //有数据则循环格式化数据
          for (var index in data) {
            var re = {};
            re.sender_name = data[index].name;
            re.sender_company = data[index].sender_company;
            re.sender_phone = data[index].phone;
            re.sender_tel = data[index].tel;
            re.sender_province = data[index].province;
            re.sender_city = data[index].city;
            re.sender_area = data[index].region;
            re.sender_address = data[index].detail;
            defaultAddress.push(re);
          }
          getApp().globalData.defaultsender = defaultAddress;
          //判断是否开启默认渲染寄件人
          if (root.shopinfo.autofill == '1') {
            uni.setStorageSync('senderInfo', {
              sender_province: res.data.data[0].province,
              sender_city: res.data.data[0].city,
              sender_area: res.data.data[0].region,
              sender_address: res.data.data[0].detail,
              sender_name: res.data.data[0].name,
              sender_phone: res.data.data[0].phone,
              sender_tel: res.data.data[0].tel,
              sender_company: res.data.data[0].sender_company,
              lock_sender: res.data.data[0].lock_sender });

          } else {
            uni.removeStorageSync('senderInfo');
            // 关闭自动填充 客户看不到商家设置的常用寄件人
            getApp().globalData.defaultsender = [];
          }

          root.setFormData();

        } else {
          uni.removeStorageSync('senderInfo');
        }
      });

    },
    //设置默认信息
    setFormData: function setFormData() {var _this10 = this;
      var root = this;
      var receiverInfo = uni.getStorageSync('receiveInfo');
      if (receiverInfo) {
        this.$set(this.receiverinfo, 'receiver_name', receiverInfo.receiver_name ? receiverInfo.receiver_name : '');
        this.$set(this.receiverinfo, 'receiver_phone', receiverInfo.receiver_phone ? receiverInfo.receiver_phone : '');
        this.$set(this.receiverinfo, 'receiver_tel', receiverInfo.receiver_tel ? receiverInfo.receiver_tel : '');
        this.$set(this.receiverinfo, 'receiver_province', receiverInfo.receiver_province ? receiverInfo.receiver_province :
        '');
        this.$set(this.receiverinfo, 'receiver_city', receiverInfo.receiver_city ? receiverInfo.receiver_city : '');
        this.$set(this.receiverinfo, 'receiver_area', receiverInfo.receiver_area ? receiverInfo.receiver_area : '');
        this.$set(this.receiverinfo, 'receiver_address', receiverInfo.receiver_address ? receiverInfo.receiver_address :
        '');
        this.$set(this.receiverinfo, 'receiver_company', receiverInfo.receiver_company ? receiverInfo.receiver_company :
        '');
        this.$set(this.receiverinfo, 'receiver_name', receiverInfo.receiver_name ? receiverInfo.receiver_name : '');
        this.$set(this.receiverinfo, 'receiver_name', receiverInfo.receiver_name ? receiverInfo.receiver_name : '');
        this.expressData.form.warranty_cost = receiverInfo.warranty_cost ? receiverInfo.warranty_cost : '0';
        this.expressData.form.car_id = receiverInfo.car_id ? receiverInfo.car_id : '';
        this.expressData.form.goods_name1 = this.expressData.displayValue;
        uni.removeStorageSync('receiveInfo');

        //计算运费
        if (this.receiverinfo.receiver_province && this.shopinfo.logistic_setting != 0) {
          this.expressData.form.cost = '暂无价格';
          this.expressData.form.eps_name = '';
          this.expressData.form.site = '';
          this.expressData.form.pay_type_name = '';
          this.expressData.form.eps_type_name = '';
          uni.showLoading({
            title: '计算运费中',

            mask: true //支付宝不支持mask
          });

          // 获取运费
          _http.default.get('setting_fee', {
            config_id: this.expressData.form.config_id,
            province: receiverInfo.receiver_province,
            city: receiverInfo.receiver_city,
            area: receiverInfo.receiver_area,
            weight: this.expressData.form.eps_weight,
            pay_type: this.expressData.form.eps_pay_type,
            eps_type: this.expressData.form.eps_exp_type,
            insured_value: this.expressData.form.insured_value,
            volume: this.expressData.form.eps_volume }).
          then(
          function (res) {
            if (res.data.data.cost != '暂无价格' && res.data.data.cost != '当前快递不支持该地区') {
              _this10.expressData.form.cost = res.data.data.cost + '元';
            } else {
              _this10.expressData.form.cost = res.data.data.cost;
            }
            uni.hideLoading();
          });

        }

      }
      var senderInfo = uni.getStorageSync('senderInfo');
      if (senderInfo) {
        this.$set(this.senderinfo, 'sender_name', senderInfo.sender_name ? senderInfo.sender_name : '');
        this.$set(this.senderinfo, 'sender_phone', senderInfo.sender_phone ? senderInfo.sender_phone : '');
        this.$set(this.senderinfo, 'sender_tel', senderInfo.sender_tel ? senderInfo.sender_tel : '');
        this.$set(this.senderinfo, 'sender_province', senderInfo.sender_province ? senderInfo.sender_province : '');
        this.$set(this.senderinfo, 'sender_city', senderInfo.sender_city ? senderInfo.sender_city : '');
        this.$set(this.senderinfo, 'sender_area', senderInfo.sender_area ? senderInfo.sender_area : '');
        this.$set(this.senderinfo, 'sender_address', senderInfo.sender_address ? senderInfo.sender_address : '');
        this.$set(this.senderinfo, 'sender_company', senderInfo.sender_company ? senderInfo.sender_company : '');
        if (this.shopinfo.lock_sender != 1) {
          uni.removeStorageSync('senderInfo');
        }
      }
      if (this.shopinfo.lock_co_name == 1) {
        this.$set(this.senderinfo, 'sender_company', this.shopinfo.co_name_setting || '');
      }
    },
    //包邮模式单选
    radioChange: function radioChange(e) {
      var root = this;
      var radioVal = e.detail.value;
      if (radioVal == "1") {
        // console.log('不包邮')；
        root.expressData.payTypeIndex = '0';
        root.expressData.form.eps_cost_model = 1;
        root.expressData.form.isPinkage = true;
        root.expressData.form.eps_pay_type = root.expressData.payType[0].paytype;
      } else if (radioVal == "3") {
        // console.log("半包邮")；
        root.expressData.payTypeIndex = '2';
        root.expressData.form.eps_cost_model = 3;
        root.expressData.form.isPinkage = true;
        root.expressData.form.eps_pay_type = root.expressData.payType[2].paytype;
      } else {
        // console.log("包邮");
        root.expressData.payTypeIndex = '2';
        root.expressData.form.eps_actual_cost = '';
        root.expressData.form.eps_weight = '';
        root.expressData.form.eps_cost_model = 5;
        root.expressData.form.isPinkage = false;
        root.expressData.form.eps_pay_type = root.expressData.payType[2].paytype;
      }
    },
    //重量输入框事件
    inputWeight1: function inputWeight1(e) {
      var root = this;
      root.expressData.form.eps_weight = e.detail.value;
    },
    //运费输入框事件
    inputCost: function inputCost(e) {
      var root = this;
      root.expressData.form.eps_actual_cost = e.detail.value;
    },
    //身份证信息框点击事件
    tapIdcartinfo: function tapIdcartinfo() {
      var root = this;
      if (!root.idCartName && root.receiverinfo.receiver_name) {
        root.idCartName = root.receiverinfo.receiver_name;
      }
      root.showIdCartInputBox = true;
    },
    //身份证姓名输入框事件
    bindinputIdCartName: function bindinputIdCartName(e) {
      this.idCartName = e.detail.value;
    },
    //身份证号码输入框事件
    bindinputIdCartNum: function bindinputIdCartNum(e) {
      this.idCartNum = e.detail.value;
    },
    //身份证信息框--取消
    cancelInputIdCart: function cancelInputIdCart() {
      this.showIdCartInputBox = false;
      this.idCartName = '';
      this.idCartNum = '';
    },
    //身份证信息框--确定
    confirmInputIdCart: function confirmInputIdCart() {
      var _this = this;
      if (_this.idCartName && _this.idCartNum) {
        if (!_this.isIdCard(_this.idCartNum)) {
          uni.showModal({
            title: '提示',
            showCancel: false,
            content: '请录入正确的身份证号码',
            success: function success(res) {} });

          return;
        }
        _this.expressData.form.receiver_identity = this.idCartNum;
        _this.expressData.form.receiver_identity_name = this.idCartName;
        _this.showIdCartInputBox = false;
      } else {
        uni.showToast({
          title: '请填写完整' });

      }
    },
    // 身份证号码正则
    isIdCard: function isIdCard(id) {
      // 1 "验证通过!", 0 校验不通过
      var format =
      /^(([1][1-5])|([2][1-3])|([3][1-7])|([4][1-6])|([5][0-4])|([6][1-5])|([7][1])|([8][1-2]))\d{4}(([1][9]\d{2})|([2]\d{3}))(([0][1-9])|([1][0-2]))(([0][1-9])|([1-2][0-9])|([3][0-1]))\d{3}[0-9xX]$/;
      //号码规则校验
      if (!format.test(id)) {
        return false;
      }
      //区位码校验
      //出生年月日校验   前正则限制起始年份为1900;
      var year = id.substr(6, 4), //身份证年
      month = id.substr(10, 2), //身份证月
      date = id.substr(12, 2), //身份证日
      time = Date.parse(month + '-' + date + '-' + year), //身份证日期时间戳date
      now_time = Date.parse(new Date()), //当前时间戳
      dates = new Date(year, month, 0).getDate(); //身份证当月天数
      if (time > now_time || date > dates) {
        return false;
      }
      //校验码判断
      var c = new Array(7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2); //系数
      var b = new Array('1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'); //校验码对照表
      var id_array = id.split("");
      var sum = 0;
      for (var k = 0; k < 17; k++) {
        sum += parseInt(id_array[k]) * parseInt(c[k]);
      }
      if (id_array[17].toUpperCase() != b[sum % 11].toUpperCase()) {
        return false;
      }
      return true;
    },
    //获取保单类型
    getPolicyItems: function getPolicyItems() {var _this11 = this;
      _http.default.get('get_items').then(
      function (res) {
        var arr = [];
        var express = res.data.data;
        for (var i = 0; i < express.length; i++) {
          var obj = {
            value: express[i].value,
            id: express[i].id,
            checked: false };

          arr.push(obj);
        }
        _this11.expressData.policyArray = arr;
        uni.setStorageSync('policyArray', _this11.expressData.policyArray);
      });

    },
    //保单类型选择弹出框
    showPolicyModal: function showPolicyModal() {
      var policyArray = uni.getStorageSync('policyArray');
      console.log('policyArray:', policyArray);
      var arr = [];
      for (var i = 0; i < policyArray.length; i++) {
        for (var j = 0; j < this.expressData.displayValue.length; j++) {
          if (policyArray[i].value == this.expressData.displayValue[j]) {
            arr.push(policyArray[i].value);
            policyArray[i].checked = true;
            this.expressData.policyArray = policyArray;
            console.log('dd');
          }
          this.expressData.policyArray = policyArray;
        }
        this.expressData.policyArray = policyArray;
      }
      console.log(this.expressData.policyArray);
      this.expressData.showPolicyModal = true;
    },
    //取消--隐藏保单类型选择弹出框
    hidePolicyModal: function hidePolicyModal() {
      this.expressData.showPolicyModal = false;
    },
    //确定--隐藏保单类型选择弹出框
    confirmPolicyModal: function confirmPolicyModal() {
      this.displayValue = this.expressData.form.goods_name1 || '请选择';
      this.expressData.showPolicyModal = false;
      // console.log(this.expressData.form.goods_name1,'e.detail.value')
    },
    //保单类型多选
    checkboxPolicyChange: function checkboxPolicyChange(e) {
      this.expressData.form.goods_name1 = e.detail.value.length != '0' ? e.detail.value : '请选择';
      this.expressData.displayValue = e.detail.value.length != '0' ? e.detail.value.join(',') : '请选择';



    },
    //保单金额输入框事件
    inputWarrantyCost: function inputWarrantyCost(e) {
      this.expressData.form.warranty_cost = e.detail.value;
    },
    //车牌号输入框事件
    inputCarId: function inputCarId(e) {
      this.expressData.form.car_id = e.detail.value;
    },
    //日期选择器（今天、明天、后天）
    bindDaysPickerChange: function bindDaysPickerChange(e) {
      var day = '';
      switch (e.detail.value) {
        case '0':
          day = this.GetDateStr(0);
          break;
        case '1':
          day = this.GetDateStr(1);
          break;
        default:
          day = this.GetDateStr(2);}

      this.dayTime = day;
      this.dayIndex = e.detail.value;
      if (this.eps_start_date != '' || this.eps_end_date != '') {
        var eps_start_date = day + ' ' + this.eps_start_date;
        var eps_end_date = day + ' ' + this.eps_end_date;
        this.expressData.form.eps_start_date = eps_start_date;
        this.expressData.form.eps_end_date = eps_end_date;
      }
    },
    //获取今天、明天、后台日期
    GetDateStr: function GetDateStr(AddDayCount) {
      var dd = new Date();
      dd.setDate(dd.getDate() + AddDayCount); //获取AddDayCount天后的日期 
      var y = dd.getFullYear(); //获取当前年份的日期 
      var m = dd.getMonth() + 1; //获取当前月份的日期 
      var d = dd.getDate(); //获取当前天数的日期
      if (d >= 10) {
        return y + "-" + m + "-" + d;
      } else {
        return y + "-" + m + "-0" + d;
      }
    },
    //时间选择器开始时间
    onstartTime: function onstartTime() {
      this.start = this.DateFormat1();
    },
    //最早上门时间选择器
    onStartTimePickerChange: function onStartTimePickerChange(e) {
      var root = this;
      var startTime = '';
      startTime = root.dayTime + ' ' + e.detail.value;
      var time = this.DateFormat().split(':').join('').split('-').join('').split(' ').join('') - startTime.split(':').join(
      '').split('-').join('').split(' ').join('');
      var time1 = startTime.split(':').join('').split('-').join('').split(' ').join('') - root.expressData.form.eps_end_date.
      split(':').join('').split('-').join('').split(' ').join('');

      if (time > 0) {
        uni.showModal({
          title: '最早上门时间需大于当前时间' });

        root.expressData.form.eps_start_date = root.expressData.form.eps_start_date;
        root.eps_start_date = root.eps_start_date;
        return;
      } else if (root.expressData.form.eps_end_date && time1 > 0) {
        uni.showModal({
          title: '最早上门时间需小于最晚上门时间' });

        root.expressData.form.eps_start_date = root.expressData.form.eps_start_date;
        root.eps_start_date = root.eps_start_date;
        return;
      } else {
        root.expressData.form.eps_start_date = startTime;
        root.eps_start_date = e.detail.value;
      }
    },
    //最晚上门时间选择器
    onEndTimePickerChange: function onEndTimePickerChange(e) {
      var root = this;
      var endTime = '';
      endTime = root.dayTime + ' ' + e.detail.value;
      var time = root.expressData.form.eps_start_date.split(':').join('').split('-').join('').split(' ').join('') -
      endTime.split(':').join('').split('-').join('').split(' ').join('');
      console.log(endTime, time);
      if (time > 0) {
        uni.showModal({
          title: '最晚上门时间需大于最早上门时间' });

        root.expressData.form.eps_end_date = root.expressData.form.eps_end_date;
        root.eps_end_date = root.eps_end_date;
        return;
      }
      root.expressData.form.eps_end_date = endTime;
      root.eps_end_date = e.detail.value;
    },
    //获取当前时间 格式为2020-03-23 14:45
    DateFormat: function DateFormat() {
      var date = new Date(),
      currentTime,
      year = date.getFullYear(), //得到年份
      month = date.getMonth() + 1, //得到月份
      date1 = date.getDate(), //得到日期
      hour = date.getHours() < 10 ? "0" + date.getHours() : date.getHours(),
      minute = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
      if (date1 >= 10) {
        currentTime = year + '-' + month + '-' + date1 + ' ' + hour + ':' + minute;
      } else {
        currentTime = year + '-' + month + '-0' + date1 + ' ' + hour + ':' + minute;
      }
      return currentTime;
    },
    //获取当前时间 格式为14:45
    DateFormat1: function DateFormat1() {
      var date = new Date(),
      currentTime,
      hour = date.getHours() < 10 ? "0" + date.getHours() : date.getHours(),
      minute = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
      currentTime = hour + ':' + minute;
      return currentTime;
    },
    //获取banner广告
    getBanners: function getBanners() {var _this12 = this;
      _http.default.get('ads', {
        position: '2' }).
      then(function (res) {
        if (res.data.success) {
          _this12.bannerList = res.data.data;
        }
      });
    },
    //点击广告跳转
    goBanner: function goBanner(bannerList) {
      var root = this;
      if (bannerList.type == '1') {
        uni.navigateTo({
          url: '../bannerDetail/bannerDetail?url=' + bannerList.url,
          success: function success(res) {
            root.clickBanner(bannerList.id);
            root.hideBanner = false;
          } });

      } else {
        uni.navigateToMiniProgram({
          appId: bannerList.app_id,
          path: bannerList.url,
          extraData: {
            foo: 'bar' },

          envVersion: 'release',
          success: function success(res) {
            root.clickBanner(bannerList.id);
            root.hideBanner = false;
          },
          fail: function fail(res) {

          } });

      }
    },
    //广告点击量
    clickBanner: function clickBanner(id) {
      _http.default.get('ads_click', {
        id: id }).
      then(function (res) {
        if (res.data.success) {
          console.log(res.data.data);
        }
      });
    },
    //核对信息弹出框--取消
    orderCancel: function orderCancel() {
      var root = this;
      root.expressData.showShade = false;
      root.expressData.form.confirm_box = false;
    },
    //核对信息弹出框--确定
    orderConfirm: function orderConfirm() {
      var root = this;
      if (root.shopinfo.print_enable == 3 && root.multitude == 1) {//后台设置下单后扫码打印切开启批量寄件
        uni.showModal({
          title: '提示',
          content: '扫码打印不支持子母单',
          confirmText: '确定',
          success: function success(res) {
            if (res.confirm) {
              console.log('用户点击确定');
            } else if (res.cancel) {
              console.log('用户点击取消');
            }
          } });

        return;
      }
      if (root.shopinfo.print_enable == 2) {
        uni.showModal({
          title: '提示',
          content: '是否立即打印订单',
          cancelText: '否',
          confirmText: '是',
          success: function success(res) {
            if (res.confirm) {
              root.order_confirm_ing(1);
              console.log('用户点击确定');
            } else if (res.cancel) {
              root.order_confirm_ing(0);
              console.log('用户点击取消');
            }
          } });

      } else {
        root.order_confirm_ing(root.shopinfo.print_enable);
      }
    },
    //确认(核对信息)
    order_confirm_ing: function order_confirm_ing(print_enable) {
      var form = this.expressData.form;
      var root = this;
      uni.showLoading({
        title: '正在提交...',
        mask: true });

      // setTimeout(function() {
      // 	console.log('30秒后关闭');
      // }, 30000)
      root.expressData.showShade = false;
      root.expressData.form.confirm_box = false;
      var expData = uni.getStorageSync('expresslist');
      console.log('root.expressData.expressIndex', root.expressData.expressIndex);
      var i = root.expressData.expressIndex;
      var is_notice = expData[i].is_notice;
      //获取打印机号
      var myscene = uni.getStorageSync('scene');
      var para = {





        source: 7,





        config_id: form.config_id || '',
        // eps_weight: form.eps_weight == '' ? root.expressData.express[root.expressData.expressIndex].default_weight : form.eps_weight,
        eps_weight: form.eps_weight,
        eps_actual_cost: form.eps_actual_cost,
        eps_cost_model: form.eps_cost_model,
        receiver_address: root.receiverinfo.receiver_address,
        receiver_company: root.receiverinfo.receiver_company,
        receiver_mobile: root.receiverinfo.receiver_phone,
        receiver_tel: root.receiverinfo.receiver_tel,
        receiver_name: root.receiverinfo.receiver_name,
        receiver_city_name: root.receiverinfo.receiver_city.replace(/\s+/g, ""),
        receiver_exp_area_name: root.receiverinfo.receiver_area.replace(/\s+/g, ""),
        receiver_province_name: root.receiverinfo.receiver_province.replace(/\s+/g, ""),
        sender_address: root.senderinfo.sender_address,
        sender_city_name: root.senderinfo.sender_city,
        sender_exp_area_name: root.senderinfo.sender_area,
        sender_mobile: root.senderinfo.sender_phone,
        sender_tel: root.senderinfo.sender_tel,
        sender_name: root.senderinfo.sender_name,
        sender_company: root.senderinfo.sender_company,
        sender_province_name: root.senderinfo.sender_province,
        eps_shipper_code: root.expressData.express[root.expressData.expressIndex].shipper_code,
        eps_is_notice: is_notice,
        eps_month_code: form.eps_month_code,
        eps_exp_type: form.eps_exp_type,
        eps_pay_type: form.eps_pay_type,
        eps_remark: form.eps_remark,
        wc_oid: uni.getStorageSync('openid'),
        p_uuid: myscene,
        biz_code: print_enable == 3 ? 1006 : 1005,
        print_enable: print_enable,
        warranty_cost: form.warranty_cost || 0,
        car_id: form.car_id,
        sub_print: this.sub_print, //全部打印、只打母单
        printer_sn: this.printer_sn };

      //YMDD
      if (root.expressData.express[root.expressData.expressIndex].shipper_code == 'YMDD') {
        para.pickup_type = root.expressData.pickup_type;
        para.delivery_method = root.expressData.delivery_method;
      }

      //保价
      if (root.shopinfo.insure_setting == 1) {
        para.insured_value = root.expressData.form.insured_value || 0;
      }
      //额外费用
      if (root.shopinfo.extra_setting == 1) {
        para.extra_fee = root.expressData.form.extra_fee || 0;
      }
      //体积
      if (root.expressData.form.eps_shipper_code == "BTWL" || root.expressData.form.eps_shipper_code == "ANKY" || root.expressData.
      form.eps_shipper_code == "YDKY") {
        para.eps_volume = root.expressData.form.eps_volume || 0;
      }
      //预约取件时间
      if (root.expressData.form.eps_start_date != '' || root.expressData.form.eps_end_date != '') {
        if (root.shopinfo.reservation != 0 && (root.expressData.form.eps_shipper_code == "UC" || root.expressData.form.eps_shipper_code ==
        "ZTO" || root.expressData.form.eps_shipper_code == "YTO" || root.expressData.form.eps_shipper_code == "DBL" ||
        root.expressData.form.eps_shipper_code == "ANKY" || root.expressData.form.eps_shipper_code == "YZPY")) {
          para.eps_start_date = root.expressData.form.eps_start_date + ':00' || false;
          para.eps_end_date = root.expressData.form.eps_end_date + ':00' || false;
        }
        if (root.shopinfo.reservation != 0 && (root.expressData.form.eps_shipper_code == "KYE" || root.expressData.form.eps_shipper_code ==
        "SF" || root.expressData.form.eps_shipper_code == "SURE" || root.expressData.form.eps_shipper_code == "SFM")) {
          para.eps_start_date = root.expressData.form.eps_start_date + ':00' || false;
        }
      }
      //运费
      if (root.shopinfo.logistic_setting == 1) {
        para.cost = root.expressData.form.cost || 0;
      }
      //签回单
      if (root.shopinfo.return_setting == 1) {
        para.eps_need_return = root.expressData.form.eps_need_return || 0;
      }
      if (root.vermode == '4') {
        para.receiver_identity = root.expressData.form.receiver_identity;
        para.receiver_identity_name = root.expressData.form.receiver_identity_name;
      }

      if (root.vermode == '5') {
        console.log(root.expressData.form.goods_name1, 'goods_name1');
        para.goods_name = root.expressData.form.goods_name1.toString();
      } else {
        para.goods_name = root.expressData.Index == 5 ? root.expressData.othergoodsType : root.expressData.goodsType[root.expressData.
        Index].value;
      }
      console.log('批量寄件', root.multitude);
      if (root.multitude == 1) {//寄件助手开启批量寄件，biz_code为51005，eps_quantity字段为下单数，收件人数据放到receiver中
        //清除空格
        console.log('root.receiverinfo', root.receiverinfo);
        var receiverArr = [];
        var obj = {};
        obj.receiver_name = root.receiverinfo.receiver_name;
        obj.receiver_mobile = root.receiverinfo.receiver_phone;
        obj.receiver_province_name = root.receiverinfo.receiver_province;
        obj.receiver_exp_area_name = root.receiverinfo.receiver_area;
        obj.receiver_city_name = root.receiverinfo.receiver_city;
        obj.receiver_company = root.receiverinfo.receiver_company;
        obj.receiver_address = root.receiverinfo.receiver_address;
        receiverArr.push(obj);
        console.log('receiverArr', receiverArr);
        para['receiver'] = JSON.stringify(receiverArr);
        para['eps_quantity'] = root.eps_quantity;
        para['receiverBatchNum'] = root.receiverBatchNum;
        para.biz_code = 51005;
        console.log('para', para);
      }
      root.shareData = '',
      _http.default.post('order2', para).then(function (res) {
        uni.hideLoading();
        if (res.data.success) {
          console.log('下单状态：', print_enable);
          if (print_enable == 1) {//1下单时打印
            console.log('获取打印机');
            if (res.data.data.printer_list && res.data.data.printer_list.length > 1) {//多台打印机
              root.printer_list = res.data.data.printer_list;
              root.show_pop_printer = true;
              uni.hideLoading();
            } else {
              console.log('下单结果1');
              root.shareData = res.data.data[0];
              if (res.data.multi_msg && res.data.multi_msg.length > 0) {
                console.log('下单结果1-1');
                uni.hideLoading();
                root.hideBanner = true;
                root.banner_title = '下单失败';
                root.banner_success = false; //false时banner_msg显示
                root.banner_msg = res.data.message;
              } else if (res.data.multi_msg && res.data.multi_msg.fail > 0) {
                console.log('下单结果1-2');
                uni.hideLoading();
                root.hideBanner = true;
                root.banner_title = '下单失败';
                root.banner_success = false;
                root.banner_msg = res.data.multi_msg.err_msg[0];
              } else {
                console.log('下单结果1-3');
                uni.hideLoading();
                root.printer_sn = ''; //清除打印机
                root.hideBanner = true;
                root.banner_title = '下单成功';
                root.banner_msg = res.data.message;
                root.banner_success = true;
                uni.removeStorageSync('receiveInfo');
                root.receiverinfo.receiver_name = '';
                root.receiverinfo.receiver_phone = '';
                root.receiverinfo.receiver_tel = '';
                root.receiverinfo.receiver_company = '';
                root.receiverinfo.receiver_province = '';
                root.receiverinfo.receiver_city = '';
                root.receiverinfo.receiver_area = '';
                root.receiverinfo.receiver_address = '';
                root.receiverinfo.eps_start_date = '';
                root.receiverinfo.eps_end_date = '';
                root.print_scan_data = res.data.data;
                root.dayIndex = 0;
                // root.eps_start_date = '';
                // root.eps_end_date = '';
              }
            }
          } else {
            console.log('下单结果2');
            if (res.data.multi_msg && res.data.multi_msg.length > 0) {
              uni.hideLoading();
              root.hideBanner = true;
              root.banner_title = '下单失败';
              root.banner_success = false;
              root.banner_msg = res.data.message;
            } else if (res.data.multi_msg && res.data.multi_msg.fail > 0) {
              console.log('下单结果2-2');
              uni.hideLoading();
              root.hideBanner = true;
              root.banner_title = '下单失败';
              root.banner_success = false;
              root.banner_msg = res.data.multi_msg.err_msg[0];
            } else {
              console.log('下单结果2-3');
              uni.hideLoading();
              root.printer_sn = ''; //清除打印机
              root.hideBanner = true;
              root.banner_title = '下单成功';
              root.banner_success = true;
              root.banner_msg = res.data.message;
              uni.removeStorageSync('receiveInfo');
              root.receiverinfo.receiver_name = '';
              root.receiverinfo.receiver_phone = '';
              root.receiverinfo.receiver_tel = '';
              root.receiverinfo.receiver_company = '';
              root.receiverinfo.receiver_province = '';
              root.receiverinfo.receiver_city = '';
              root.receiverinfo.receiver_area = '';
              root.receiverinfo.receiver_address = '';
              root.receiverinfo.eps_start_date = '';
              root.receiverinfo.eps_end_date = '';
              root.print_scan_data = res.data.data;
              root.dayIndex = 0;
              // root.eps_start_date = '';
              // root.eps_end_date = '';
            }
          }
        } else {
          uni.hideLoading();
          root.printer_sn = ''; //清除打印机
          root.hideBanner = true;
          root.banner_title = '下单失败';
          root.banner_success = false;
          root.banner_msg = res.data.message;
        }
      });
    },
    //下单后,检测到多台打印机=>打印
    order_confirm_printe: function order_confirm_printe(e) {
      console.log('检测到多台打印机', e.printer_sn);
      var printId = uni.getStorageSync('printId');
      this.printer_sn = e.printer_sn;
      this.order_confirm_ing(1);
      this.show_pop_printer = false;
    },
    //跳转到扫码打印页面
    scan_print: function scan_print() {
      this.hideBanner = false;
      uni.navigateTo({
        url: '../scanPrint/scanPrint?print_scan_data=' + JSON.stringify(this.print_scan_data) });

    },
    //关闭下单成功、失败弹出框
    hidebanner: function hidebanner() {
      this.hideBanner = false;
    },
    /*
        *返回：edition：ent为企业版，edition_detail：standard（标准版），vip（高级版）
        */
    checkVersion: function checkVersion() {var _this13 = this;
      _http.default.get('check_edition').then(function (res) {
        _this13.edition = res.data.data.edition;
        _this13.edition_detail = res.data.data.edition_detail;
        uni.setStorageSync('edition', res.data.data.edition);
        uni.setStorageSync('edition_detail', res.data.data.edition_detail);
      }).catch(function () {});
    },
    //抬升屏幕
    inputHc: function inputHc() {
      var root = this;
      root.inputH = 1;
    },
    //抬升屏幕-222
    inputHz: function inputHz() {
      var root = this;
      root.inputH = 0;
    },
    //返回选择寄件点
    returnPoint: function returnPoint() {
      uni.redirectTo({
        url: '../express/SelectDeliveryPoint' });

    } } };exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 52:
/*!*****************************************************************************************!*\
  !*** F:/z/sendmina_mixed_cs/pages/express/express.vue?vue&type=style&index=0&lang=css& ***!
  \*****************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./express.vue?vue&type=style&index=0&lang=css& */ 53);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_express_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 53:
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!F:/z/sendmina_mixed_cs/pages/express/express.vue?vue&type=style&index=0&lang=css& ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[21,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/express/express.js.map