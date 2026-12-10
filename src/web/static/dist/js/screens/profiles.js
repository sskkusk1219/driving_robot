// 自動生成: js/screens/profiles.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// ── 車両プロファイル（RPD D-12） ────────────────────────────
// 車は vehicles/<車ID>/vehicle.yaml。ID はフォルダ名（API は /api/v1/profiles/*）。
//   人が決める値（名前・最高速・最大減速G・min/max 開度・停止判定・運転指標用）→ 編集できる
//   学習の結果（日時・モデル・クリープ車速・停車保持の開度）→ 読むだけ（学習運転が書く）
// ボタンの設定は共通設定（config/robot_common.yaml）へ移した（段11）。

// 一覧の列幅（ヘッダと各行で同じ値。fr は minmax(0, …)、操作（4 ボタン）は固定 px）
var PROFILE_LIST_COLS = ['minmax(0, 2fr)', 'minmax(0, 1.2fr)', 'minmax(0, 1fr)', 'minmax(0, 0.9fr)', 'minmax(0, 0.7fr)', '290px'];

// 画面に出す vehicle.* の数値欄（キー, ラベル）。edit のときだけ出すものは別
var VEHICLE_BASIC_FIELDS = [['max_speed_kmh', '最高速 [km/h]'], ['max_decel_g', '最大減速G [G]']];
var VEHICLE_MAX_FIELDS = [['max_accel_opening_pct', 'アクセル max [%]'], ['max_brake_opening_pct', 'ブレーキ max [%]']];
var VEHICLE_MIN_FIELDS = [['min_accel_opening_pct', 'アクセル min [%]'], ['min_brake_opening_pct', 'ブレーキ min [%]']];
var VEHICLE_STOP_FIELDS = [['stop_deviation_threshold_kmh', '異常停止の偏差しきい値 [km/h]'], ['stop_deviation_duration_s', 'しきい値が続いたら停止 [s]']];
var VEHICLE_ROADLOAD_FIELDS = [['test_mass_kg', '試験質量 [kg]'], ['road_load_a0_n', '走行抵抗 a0 [N]'], ['road_load_a1_n_per_kmh', 'a1 [N/(km/h)]'], ['road_load_a2_n_per_kmh2', 'a2 [N/(km/h)^2]']];
function fmtNum(v) {
  return v == null ? '' : String(v);
}
function fmtFeedforward(v) {
  if (Array.isArray(v)) return v.length ? "".concat(v.length, " \u70B9") : '（空）';
  if (v == null) return '—';
  return String(v);
}
function ProfilesScreen() {
  var _React = React,
    useState = _React.useState,
    useEffect = _React.useEffect,
    useContext = _React.useContext;
  var _useContext = useContext(window.AppContext),
    apiFetch = _useContext.apiFetch,
    activeProfileId = _useContext.activeProfileId,
    setActiveProfileId = _useContext.setActiveProfileId,
    activeProfileName = _useContext.activeProfileName,
    setActiveProfileName = _useContext.setActiveProfileName,
    setNav = _useContext.setNav;
  var _window = window,
    INK = _window.INK,
    INK_SOFT = _window.INK_SOFT,
    INK_MUTE = _window.INK_MUTE,
    PAPER = _window.PAPER,
    PAPER_2 = _window.PAPER_2,
    HATCH = _window.HATCH,
    Box = _window.Box,
    Btn = _window.Btn,
    Pill = _window.Pill,
    H2 = _window.H2,
    Row = _window.Row,
    RowActions = _window.RowActions,
    ConfirmStopPopup = _window.ConfirmStopPopup;
  var _useState = useState([]),
    _useState2 = _slicedToArray(_useState, 2),
    profiles = _useState2[0],
    setProfiles = _useState2[1];
  var _useState3 = useState('list'),
    _useState4 = _slicedToArray(_useState3, 2),
    mode = _useState4[0],
    setMode = _useState4[1]; // list | create | edit
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    editTarget = _useState6[0],
    setEditTarget = _useState6[1];
  var _useState7 = useState(''),
    _useState8 = _slicedToArray(_useState7, 2),
    search = _useState8[0],
    setSearch = _useState8[1];
  var _useState9 = useState(null),
    _useState0 = _slicedToArray(_useState9, 2),
    sortKey = _useState0[0],
    setSortKey = _useState0[1]; // 'name' | 'max_speed_kmh'
  var _useState1 = useState(true),
    _useState10 = _slicedToArray(_useState1, 2),
    sortAsc = _useState10[0],
    setSortAsc = _useState10[1];
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    editingNameId = _useState12[0],
    setEditingNameId = _useState12[1];
  var _useState13 = useState(''),
    _useState14 = _slicedToArray(_useState13, 2),
    editingNameValue = _useState14[0],
    setEditingNameValue = _useState14[1];
  var _useState15 = useState(null),
    _useState16 = _slicedToArray(_useState15, 2),
    confirmDelete = _useState16[0],
    setConfirmDelete = _useState16[1];
  useEffect(function () {
    loadProfiles();
  }, []);
  function loadProfiles() {
    return _loadProfiles.apply(this, arguments);
  }
  function _loadProfiles() {
    _loadProfiles = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var data;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return apiFetch('GET', '/api/v1/profiles/');
          case 1:
            data = _context3.v;
            if (data) setProfiles(data);
          case 2:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return _loadProfiles.apply(this, arguments);
  }
  function handleSelect(_x) {
    return _handleSelect.apply(this, arguments);
  }
  function _handleSelect() {
    _handleSelect = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(p) {
      var r;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.n = 1;
            return apiFetch('POST', '/api/v1/drive/select-profile', {
              profile_id: p.id
            });
          case 1:
            r = _context4.v;
            if (r) {
              _context4.n = 2;
              break;
            }
            return _context4.a(2);
          case 2:
            setActiveProfileId(p.id);
            setActiveProfileName(p.name);
            window.showToast("\u300C".concat(p.name, "\u300D\u3092\u9078\u629E\u3057\u307E\u3057\u305F"), 'success');
            loadProfiles();
          case 3:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return _handleSelect.apply(this, arguments);
  }
  function startEditName(p) {
    setEditingNameId(p.id);
    setEditingNameValue(p.name);
  }
  function cancelEditName() {
    setEditingNameId(null);
    setEditingNameValue('');
  }
  function handleSaveName(_x2) {
    return _handleSaveName.apply(this, arguments);
  }
  function _handleSaveName() {
    _handleSaveName = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(p) {
      var trimmed, r;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            trimmed = editingNameValue.trim();
            if (trimmed) {
              _context5.n = 1;
              break;
            }
            window.showToast('名前を入力してください', 'error');
            return _context5.a(2);
          case 1:
            if (!(trimmed === p.name)) {
              _context5.n = 2;
              break;
            }
            cancelEditName();
            return _context5.a(2);
          case 2:
            _context5.n = 3;
            return apiFetch('PUT', "/api/v1/profiles/".concat(p.id), {
              name: trimmed
            });
          case 3:
            r = _context5.v;
            if (r) {
              window.showToast('名前を更新しました', 'success');
              if (p.id === activeProfileId) setActiveProfileName(trimmed);
              cancelEditName();
              loadProfiles();
            }
          case 4:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    return _handleSaveName.apply(this, arguments);
  }
  function handleCopy(_x3) {
    return _handleCopy.apply(this, arguments);
  }
  function _handleCopy() {
    _handleCopy = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(p) {
      var vehicleKeys, payload, _iterator, _step, k, r;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            // 学習の値（pkl・feedforward）はコピーしない。min は仮値として引き継ぐ（新しい車では未測定から始まる）
            vehicleKeys = [].concat(VEHICLE_BASIC_FIELDS, VEHICLE_MAX_FIELDS, VEHICLE_MIN_FIELDS, VEHICLE_STOP_FIELDS, VEHICLE_ROADLOAD_FIELDS).map(function (f) {
              return f[0];
            });
            payload = {
              name: "".concat(p.name, " \u306E\u30B3\u30D4\u30FC")
            };
            _iterator = _createForOfIteratorHelper(vehicleKeys);
            try {
              for (_iterator.s(); !(_step = _iterator.n()).done;) {
                k = _step.value;
                if (p[k] != null) payload[k] = p[k];
              }
            } catch (err) {
              _iterator.e(err);
            } finally {
              _iterator.f();
            }
            if (p.road_load_source) payload.road_load_source = p.road_load_source;
            _context6.n = 1;
            return apiFetch('POST', '/api/v1/profiles/', payload);
          case 1:
            r = _context6.v;
            if (r) {
              window.showToast("\u300C".concat(r.name, "\u300D\u3092\u4F5C\u6210\u3057\u307E\u3057\u305F\uFF08\u5B66\u7FD2\u30FBmin \u306E\u6E2C\u5B9A\u306F\u3053\u308C\u304B\u3089\u3067\u3059\uFF09"), 'success');
              loadProfiles();
            }
          case 2:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    return _handleCopy.apply(this, arguments);
  }
  function doDelete(_x4) {
    return _doDelete.apply(this, arguments);
  }
  function _doDelete() {
    _doDelete = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(p) {
      var r;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            _context7.n = 1;
            return apiFetch('DELETE', "/api/v1/profiles/".concat(p.id));
          case 1:
            r = _context7.v;
            setConfirmDelete(null);
            if (r !== null) {
              window.showToast('車を削除しました', 'success');
              if (p.id === activeProfileId) {
                setActiveProfileId(null);
                setActiveProfileName(null);
              }
              setMode('list');
              setEditTarget(null);
              loadProfiles();
            }
          case 2:
            return _context7.a(2);
        }
      }, _callee7);
    }));
    return _doDelete.apply(this, arguments);
  }
  var deletePopup = confirmDelete && /*#__PURE__*/React.createElement(ConfirmStopPopup, {
    message: "\u300C".concat(confirmDelete.name, "\u300D\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F\uFF08\u5B66\u7FD2\u7D50\u679C\u30FB\u5B66\u7FD2\u30C7\u30FC\u30BF\u3082\u6D88\u3048\u307E\u3059\uFF09"),
    onYes: function onYes() {
      return doDelete(confirmDelete);
    },
    onNo: function onNo() {
      return setConfirmDelete(null);
    }
  });
  if (mode === 'create') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0
      }
    }, /*#__PURE__*/React.createElement(ProfileForm, {
      onSave: (/*#__PURE__*/function () {
        var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(payload) {
          var r, s;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                _context.n = 1;
                return apiFetch('POST', '/api/v1/profiles/', payload);
              case 1:
                r = _context.v;
                if (r) {
                  _context.n = 2;
                  break;
                }
                return _context.a(2);
              case 2:
                window.showToast("\u300C".concat(r.name, "\u300D\u3092\u4F5C\u6210\u3057\u307E\u3057\u305F\u3002\u6B21\u306F min\u30FBmax \u306E\u6E2C\u5B9A\u3067\u3059"), 'success');
                // 作った車をそのまま選ぶ（案内の続き: ② min を測る → ③ 学習）
                _context.n = 3;
                return apiFetch('POST', '/api/v1/drive/select-profile', {
                  profile_id: r.id
                });
              case 3:
                s = _context.v;
                if (s) {
                  setActiveProfileId(r.id);
                  setActiveProfileName(r.name);
                }
                setMode('list');
                loadProfiles();
              case 4:
                return _context.a(2);
            }
          }, _callee);
        }));
        return function (_x5) {
          return _ref.apply(this, arguments);
        };
      }()),
      onCancel: function onCancel() {
        return setMode('list');
      }
    }));
  }
  if (mode === 'edit' && editTarget) {
    var _editTarget$updated_a;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0
      }
    }, /*#__PURE__*/React.createElement(ProfileForm, {
      key: "".concat(editTarget.id, ":").concat((_editTarget$updated_a = editTarget.updated_at) !== null && _editTarget$updated_a !== void 0 ? _editTarget$updated_a : ''),
      initial: editTarget,
      onSave: (/*#__PURE__*/function () {
        var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(payload) {
          var r;
          return _regenerator().w(function (_context2) {
            while (1) switch (_context2.n) {
              case 0:
                if (!(Object.keys(payload).length === 0)) {
                  _context2.n = 1;
                  break;
                }
                window.showToast('変更はありません', 'info');
                return _context2.a(2);
              case 1:
                _context2.n = 2;
                return apiFetch('PUT', "/api/v1/profiles/".concat(editTarget.id), payload);
              case 2:
                r = _context2.v;
                if (r) {
                  window.showToast("\u300C".concat(r.name, "\u300D\u3092\u66F4\u65B0\u3057\u307E\u3057\u305F"), 'success');
                  if (r.id === activeProfileId) setActiveProfileName(r.name);
                  setEditTarget(r); // 保存後も画面に残る（min の測定済み印など、保存後の値を見直せる）
                  loadProfiles();
                }
              case 3:
                return _context2.a(2);
            }
          }, _callee2);
        }));
        return function (_x6) {
          return _ref2.apply(this, arguments);
        };
      }()),
      onCancel: function onCancel() {
        setMode('list');
        setEditTarget(null);
        loadProfiles();
      },
      onDelete: function onDelete() {
        return setConfirmDelete(editTarget);
      },
      onNav: setNav
    }), deletePopup);
  }

  // ── 一覧 ────────────────────────────────────────────────────
  var activeProfile = profiles.find(function (p) {
    return p.id === activeProfileId;
  });
  function handleSortClick(key) {
    if (sortKey === key) {
      setSortAsc(function (a) {
        return !a;
      });
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  }
  function sortIcon(key) {
    if (sortKey !== key) return ' ↕';
    return sortAsc ? ' ↑' : ' ↓';
  }
  var q = search.trim().toLowerCase();
  var filtered = profiles.filter(function (p) {
    return p.name.toLowerCase().includes(q);
  });
  var sorted = sortKey ? _toConsumableArray(filtered).sort(function (a, b) {
    var va = a[sortKey],
      vb = b[sortKey];
    var cmp = typeof va === 'string' ? va.localeCompare(vb, 'ja') : (va !== null && va !== void 0 ? va : 0) - (vb !== null && vb !== void 0 ? vb : 0);
    return sortAsc ? cmp : -cmp;
  }) : filtered;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: search,
    onChange: function onChange(e) {
      return setSearch(e.target.value);
    },
    placeholder: "\u540D\u524D\u3067\u691C\u7D22\u2026",
    style: {
      padding: '6px 12px',
      fontSize: 14,
      border: "1.3px solid ".concat(INK),
      borderRadius: 4,
      fontFamily: 'inherit',
      background: PAPER,
      color: INK,
      outline: 'none',
      width: 200
    }
  }), /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    big: true,
    onClick: function onClick() {
      return setMode('create');
    }
  }, "\uFF0B \u65B0\u898F\u4F5C\u6210")), /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: PROFILE_LIST_COLS.join(' '),
      borderBottom: "1px solid ".concat(INK),
      padding: '10px 14px',
      background: PAPER_2,
      fontSize: 14,
      fontWeight: 700,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: function onClick() {
      return handleSortClick('name');
    },
    style: {
      cursor: 'pointer',
      userSelect: 'none'
    }
  }, '名前' + sortIcon('name')), /*#__PURE__*/React.createElement("div", null, "\u6700\u5927\u958B\u5EA6 (acc/brk)"), /*#__PURE__*/React.createElement("div", {
    onClick: function onClick() {
      return handleSortClick('max_speed_kmh');
    },
    style: {
      cursor: 'pointer',
      userSelect: 'none'
    }
  }, '最高車速' + sortIcon('max_speed_kmh')), /*#__PURE__*/React.createElement("div", null, "\u30DA\u30C0\u30EB min"), /*#__PURE__*/React.createElement("div", null, "\u5B66\u7FD2"), /*#__PURE__*/React.createElement("div", null, "\u64CD\u4F5C")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1,
      minHeight: 0
    }
  }, sorted.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 14px',
      color: INK_SOFT,
      fontSize: 14
    }
  }, profiles.length === 0 ? '車がありません。「＋ 新規作成」で登録してください。' : "\u300C".concat(search, "\u300D\u306B\u4E00\u81F4\u3059\u308B\u8ECA\u304C\u3042\u308A\u307E\u305B\u3093\u3002")) : sorted.map(function (p) {
    var isActive = p.id === activeProfileId;
    var minOk = p.min_accel_measured && p.min_brake_measured;
    var nameCell = editingNameId === p.id ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 4,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("input", {
      autoFocus: true,
      value: editingNameValue,
      onChange: function onChange(e) {
        return setEditingNameValue(e.target.value);
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === 'Enter') handleSaveName(p);
        if (e.key === 'Escape') cancelEditName();
      },
      style: {
        fontSize: 14,
        padding: '2px 6px',
        border: "1.3px solid ".concat(INK),
        borderRadius: 3,
        fontFamily: 'inherit',
        background: PAPER,
        color: INK,
        outline: 'none',
        width: '100%'
      }
    }), /*#__PURE__*/React.createElement("span", {
      onClick: function onClick() {
        return handleSaveName(p);
      },
      title: "\u4FDD\u5B58",
      style: {
        cursor: 'pointer',
        fontSize: 16,
        userSelect: 'none'
      }
    }, "\u2713"), /*#__PURE__*/React.createElement("span", {
      onClick: cancelEditName,
      title: "\u30AD\u30E3\u30F3\u30BB\u30EB",
      style: {
        cursor: 'pointer',
        fontSize: 16,
        userSelect: 'none'
      }
    }, "\u2717")) : /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("b", null, p.name), p.error && /*#__PURE__*/React.createElement(Pill, {
      accent: "ERROR",
      style: {
        fontSize: 11
      }
    }, "yaml \u7570\u5E38"), /*#__PURE__*/React.createElement("span", {
      onClick: function onClick() {
        return startEditName(p);
      },
      title: "\u540D\u524D\u3092\u5909\u66F4",
      style: {
        cursor: 'pointer',
        opacity: 0.5,
        fontSize: 13,
        userSelect: 'none'
      }
    }, "\u270E"));
    return /*#__PURE__*/React.createElement(Row, {
      key: p.id,
      cells: [[nameCell, PROFILE_LIST_COLS[0]], [p.max_accel_opening_pct == null ? '—' : "".concat(p.max_accel_opening_pct, " / ").concat(p.max_brake_opening_pct, " %"), PROFILE_LIST_COLS[1], 'mono'], [p.max_speed_kmh == null ? '—' : "".concat(p.max_speed_kmh, " km/h"), PROFILE_LIST_COLS[2], 'mono'], [minOk ? /*#__PURE__*/React.createElement(Pill, {
        accent: "READY"
      }, "\u6E2C\u5B9A\u6E08\u307F") : /*#__PURE__*/React.createElement(Pill, {
        accent: "PAUSED"
      }, p.min_accel_measured || p.min_brake_measured ? '片方未測定' : '未測定'), PROFILE_LIST_COLS[3]], [p.learned ? /*#__PURE__*/React.createElement(Pill, {
        accent: "READY"
      }, "\u3042\u308A") : /*#__PURE__*/React.createElement(Pill, null, "\u306A\u3057"), PROFILE_LIST_COLS[4]], [/*#__PURE__*/React.createElement(RowActions, {
        isActive: isActive,
        onSelect: function onSelect() {
          return handleSelect(p);
        },
        onEdit: function onEdit() {
          setEditTarget(p);
          setMode('edit');
        },
        onCopy: function onCopy() {
          return handleCopy(p);
        },
        onDelete: function onDelete() {
          return setConfirmDelete(p);
        }
      }), PROFILE_LIST_COLS[5]]],
      style: {
        padding: '12px 14px',
        background: isActive ? '#201e16' : 'transparent',
        borderBottom: "1px dashed ".concat(INK_MUTE)
      }
    });
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      fontSize: 13,
      color: INK_SOFT
    }
  }, activeProfile ? /*#__PURE__*/React.createElement("span", null, "\u9078\u629E\u4E2D: ", /*#__PURE__*/React.createElement("b", null, activeProfile.name)) : /*#__PURE__*/React.createElement("span", null, "(\u672A\u9078\u629E)"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", null, q ? "".concat(sorted.length, " / ").concat(profiles.length, "\u4EF6") : "".concat(profiles.length, "\u4EF6"))), deletePopup);
}

// ── ProfileForm — 新規作成・編集共用（1 ページに収まる） ────────────────────
// 新規作成: 基本（名前・最高速・最大減速G）とペダル max（min は未測定の仮値で作られる）
// 編集: 基本／ペダル min・max／停止判定／運転指標用／学習の結果（読むだけ）。
//   保存では「変えた値だけ」送る（min を送ると測定済みになるため、触っていない min は送らない）
function ProfileForm(_ref3) {
  var _initial$feedforward, _initial$model_path;
  var initial = _ref3.initial,
    onSave = _ref3.onSave,
    onCancel = _ref3.onCancel,
    onDelete = _ref3.onDelete,
    onNav = _ref3.onNav;
  var _React2 = React,
    useState = _React2.useState;
  var _window2 = window,
    INK = _window2.INK,
    INK_SOFT = _window2.INK_SOFT,
    INK_MUTE = _window2.INK_MUTE,
    HATCH = _window2.HATCH,
    Box = _window2.Box,
    Btn = _window2.Btn,
    Pill = _window2.Pill,
    H2 = _window2.H2,
    Input = _window2.Input;
  var isEdit = !!initial;
  var initialForm = function initialForm() {
    var _initial$name, _initial$road_load_so;
    var f = {
      name: (_initial$name = initial === null || initial === void 0 ? void 0 : initial.name) !== null && _initial$name !== void 0 ? _initial$name : ''
    };
    var all = [].concat(VEHICLE_BASIC_FIELDS, VEHICLE_MAX_FIELDS, VEHICLE_MIN_FIELDS, VEHICLE_STOP_FIELDS, VEHICLE_ROADLOAD_FIELDS);
    var _iterator2 = _createForOfIteratorHelper(all),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var _step2$value = _slicedToArray(_step2.value, 1),
          k = _step2$value[0];
        f[k] = fmtNum(initial === null || initial === void 0 ? void 0 : initial[k]);
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    if (!isEdit) {
      f.max_speed_kmh = '140';
      f.max_decel_g = '0.4';
      f.max_accel_opening_pct = '80';
      f.max_brake_opening_pct = '80';
    }
    f.road_load_source = (_initial$road_load_so = initial === null || initial === void 0 ? void 0 : initial.road_load_source) !== null && _initial$road_load_so !== void 0 ? _initial$road_load_so : '';
    return f;
  };
  var _useState17 = useState(initialForm),
    _useState18 = _slicedToArray(_useState17, 2),
    form = _useState18[0],
    setForm = _useState18[1];
  var _useState19 = useState(initialForm),
    _useState20 = _slicedToArray(_useState19, 1),
    base = _useState20[0]; // 変えた値だけ送るための元の値
  var set = function set(k, v) {
    return setForm(function (f) {
      return _objectSpread(_objectSpread({}, f), {}, _defineProperty({}, k, v));
    });
  };
  function handleSave() {
    return _handleSave.apply(this, arguments);
  } // 保存後（initial が更新されたとき）に、フォームの「元の値」と測定済みの印が古くならないよう、親が key で作り直す
  function _handleSave() {
    _handleSave = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
      var numeric, bad, payload, consider, vehicleKeys, _iterator3, _step3, _step3$value, k, labelOf, effective, _i, _arr, _arr$_i, minKey, maxKey, label, mn, mx;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            if (form.name.trim()) {
              _context8.n = 1;
              break;
            }
            window.showToast('名前を入力してください', 'error');
            return _context8.a(2);
          case 1:
            numeric = function numeric(key) {
              var raw = String(form[key]).trim();
              if (raw === '') return undefined;
              var n = Number(raw);
              return Number.isFinite(n) ? n : NaN;
            };
            bad = [];
            payload = {};
            consider = function consider(key) {
              var changed = String(form[key]).trim() !== String(base[key]).trim();
              if (isEdit && !changed) return;
              var v = numeric(key);
              if (v === undefined) return; // 空欄は送らない（値を消すことはしない）
              if (Number.isNaN(v)) {
                bad.push(key);
                return;
              }
              payload[key] = v;
            };
            vehicleKeys = [].concat(VEHICLE_BASIC_FIELDS, VEHICLE_MAX_FIELDS);
            if (isEdit) vehicleKeys.push.apply(vehicleKeys, VEHICLE_STOP_FIELDS.concat(VEHICLE_ROADLOAD_FIELDS, VEHICLE_MIN_FIELDS)); // 新規作成では min は仮値のまま（送らない）
            _iterator3 = _createForOfIteratorHelper(vehicleKeys);
            try {
              for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                _step3$value = _slicedToArray(_step3.value, 1), k = _step3$value[0];
                consider(k);
              }
            } catch (err) {
              _iterator3.e(err);
            } finally {
              _iterator3.f();
            }
            labelOf = Object.fromEntries(vehicleKeys); // 内部名 → 画面の欄の名前
            if (isEdit) {
              if (form.name.trim() !== base.name) payload.name = form.name.trim();
              if (form.road_load_source !== base.road_load_source && form.road_load_source.trim()) payload.road_load_source = form.road_load_source.trim();
            } else {
              payload.name = form.name.trim();
            }
            // 画面で先に見る: min は max より小さく（サーバーの 422 と同じ条件）
            effective = function effective(key) {
              return payload[key] !== undefined ? payload[key] : Number(String(base[key]).trim());
            };
            _i = 0, _arr = [['min_accel_opening_pct', 'max_accel_opening_pct', 'アクセル'], ['min_brake_opening_pct', 'max_brake_opening_pct', 'ブレーキ']];
          case 2:
            if (!(_i < _arr.length)) {
              _context8.n = 5;
              break;
            }
            _arr$_i = _slicedToArray(_arr[_i], 3), minKey = _arr$_i[0], maxKey = _arr$_i[1], label = _arr$_i[2];
            if (!(payload[minKey] === undefined && payload[maxKey] === undefined)) {
              _context8.n = 3;
              break;
            }
            return _context8.a(3, 4);
          case 3:
            mn = effective(minKey), mx = effective(maxKey);
            if (!(Number.isFinite(mn) && Number.isFinite(mx) && mn >= mx)) {
              _context8.n = 4;
              break;
            }
            window.showToast("".concat(label, " max \u306F ").concat(label, " min\uFF08").concat(mn, "%\uFF09\u3088\u308A\u5927\u304D\u304F\u3057\u3066\u304F\u3060\u3055\u3044"), 'error');
            return _context8.a(2);
          case 4:
            _i++;
            _context8.n = 2;
            break;
          case 5:
            if (!bad.length) {
              _context8.n = 6;
              break;
            }
            window.showToast("\u6570\u5024\u3068\u3057\u3066\u8AAD\u3081\u306A\u3044\u6B04\u304C\u3042\u308A\u307E\u3059: ".concat(bad.map(function (k) {
              var _labelOf$k;
              return (_labelOf$k = labelOf[k]) !== null && _labelOf$k !== void 0 ? _labelOf$k : k;
            }).join('、'), "\n\u6B21\u306B\u3059\u308B\u3053\u3068: \u6570\u5B57\u3060\u3051\u3067\u5165\u529B\u3057\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"), 'error');
            return _context8.a(2);
          case 6:
            _context8.n = 7;
            return onSave(payload);
          case 7:
            return _context8.a(2);
        }
      }, _callee8);
    }));
    return _handleSave.apply(this, arguments);
  }
  var field = function field(label, key) {
    var _opts$mono;
    var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    return /*#__PURE__*/React.createElement(Input, {
      key: key,
      label: label,
      value: String(form[key]),
      onChange: function onChange(v) {
        return set(key, v);
      },
      type: "text",
      mono: (_opts$mono = opts.mono) !== null && _opts$mono !== void 0 ? _opts$mono : true,
      width: "100%"
    });
  };
  var grid2 = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 8
  };
  var boxStyle = {
    padding: '12px 14px',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    minHeight: 0,
    minWidth: 0
  };
  var minAccelOk = !!(initial !== null && initial !== void 0 && initial.min_accel_measured);
  var minBrakeOk = !!(initial !== null && initial !== void 0 && initial.min_brake_measured);
  var ff = (_initial$feedforward = initial === null || initial === void 0 ? void 0 : initial.feedforward) !== null && _initial$feedforward !== void 0 ? _initial$feedforward : {};
  var readonlyRow = function readonlyRow(label, value, title) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: 12,
        fontSize: 13,
        color: INK_SOFT,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flexShrink: 0
      }
    }, label), /*#__PURE__*/React.createElement("span", {
      title: title !== null && title !== void 0 ? title : String(value),
      style: {
        color: INK,
        fontFamily: "'JetBrains Mono', monospace",
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        minWidth: 0
      }
    }, value));
  };
  var fmtVal = function fmtVal(v) {
    return v == null ? '—' : String(v);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      height: '100%',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: onCancel
  }, "\u2190 \u4E00\u89A7\u306B\u623B\u308B"), /*#__PURE__*/React.createElement(H2, null, isEdit ? "\u8ECA\u306E\u7DE8\u96C6: ".concat(initial.name) : '新規作成')), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      display: 'grid',
      gap: 12,
      alignContent: 'start',
      gridTemplateColumns: isEdit ? 'repeat(3, minmax(0, 1fr))' : 'repeat(2, minmax(0, 1fr))',
      gridTemplateRows: isEdit ? 'repeat(2, minmax(0, 1fr))' : 'auto'
    }
  }, /*#__PURE__*/React.createElement(Box, {
    label: "\u57FA\u672C",
    style: boxStyle
  }, field('名前', 'name', {
    mono: false
  }), /*#__PURE__*/React.createElement("div", {
    style: grid2
  }, VEHICLE_BASIC_FIELDS.map(function (_ref4) {
    var _ref5 = _slicedToArray(_ref4, 2),
      k = _ref5[0],
      label = _ref5[1];
    return field(label, k);
  }))), /*#__PURE__*/React.createElement(Box, {
    label: isEdit ? 'ペダル min・max' : 'ペダル max',
    style: boxStyle
  }, isEdit && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      fontSize: 13,
      color: INK_SOFT
    }
  }, /*#__PURE__*/React.createElement("span", null, "\u30A2\u30AF\u30BB\u30EB"), minAccelOk ? /*#__PURE__*/React.createElement(Pill, {
    accent: "READY"
  }, "\u6E2C\u5B9A\u6E08\u307F") : /*#__PURE__*/React.createElement(Pill, {
    accent: "PAUSED"
  }, "\u672A\u6E2C\u5B9A"), /*#__PURE__*/React.createElement("span", null, "\u30D6\u30EC\u30FC\u30AD"), minBrakeOk ? /*#__PURE__*/React.createElement(Pill, {
    accent: "READY"
  }, "\u6E2C\u5B9A\u6E08\u307F") : /*#__PURE__*/React.createElement(Pill, {
    accent: "PAUSED"
  }, "\u672A\u6E2C\u5B9A")), isEdit && /*#__PURE__*/React.createElement("div", {
    style: grid2
  }, VEHICLE_MIN_FIELDS.map(function (_ref6) {
    var _ref7 = _slicedToArray(_ref6, 2),
      k = _ref7[0],
      label = _ref7[1];
    return field(label, k);
  })), /*#__PURE__*/React.createElement("div", {
    style: grid2
  }, VEHICLE_MAX_FIELDS.map(function (_ref8) {
    var _ref9 = _slicedToArray(_ref8, 2),
      k = _ref9[0],
      label = _ref9[1];
    return field(label, k);
  }))), isEdit && /*#__PURE__*/React.createElement(Box, {
    label: "\u505C\u6B62\u5224\u5B9A",
    style: boxStyle
  }, VEHICLE_STOP_FIELDS.map(function (_ref0) {
    var _ref1 = _slicedToArray(_ref0, 2),
      k = _ref1[0],
      label = _ref1[1];
    return field(label, k);
  })), isEdit && /*#__PURE__*/React.createElement(Box, {
    label: "\u904B\u8EE2\u6307\u6A19\u7528",
    style: boxStyle
  }, /*#__PURE__*/React.createElement("div", {
    style: grid2
  }, VEHICLE_ROADLOAD_FIELDS.map(function (_ref10) {
    var _ref11 = _slicedToArray(_ref10, 2),
      k = _ref11[0],
      label = _ref11[1];
    return field(label, k);
  })), field('走行抵抗の出どころ', 'road_load_source', {
    mono: false
  })), isEdit && /*#__PURE__*/React.createElement(Box, {
    label: "\u5B66\u7FD2\u306E\u7D50\u679C\uFF08\u8AAD\u3080\u3060\u3051\uFF09",
    style: _objectSpread(_objectSpread({}, boxStyle), {}, {
      gridColumn: 'span 2'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, initial.learned ? /*#__PURE__*/React.createElement(Pill, {
    accent: "READY"
  }, "\u5B66\u7FD2\u6E08\u307F") : /*#__PURE__*/React.createElement(Pill, null, "\u672A\u5B66\u7FD2")), readonlyRow('学習日時', initial.learned_at ? new Date(initial.learned_at).toLocaleString('ja-JP') : '—'), readonlyRow('使っているモデル', (_initial$model_path = initial.model_path) !== null && _initial$model_path !== void 0 ? _initial$model_path : '—'), readonlyRow('クリープ車速 [km/h]', fmtVal(ff.creep_speed_kmh)), readonlyRow('停車保持の開度 [%]（min からの量）', fmtVal(ff.stop_brake_offset_pct)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'flex-end',
      flexShrink: 0
    }
  }, isEdit && /*#__PURE__*/React.createElement(Btn, {
    danger: true,
    onClick: onDelete
  }, "\u524A\u9664"), /*#__PURE__*/React.createElement(Btn, {
    onClick: onCancel
  }, isEdit ? '一覧に戻る' : 'キャンセル'), /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    big: true,
    onClick: handleSave
  }, isEdit ? '保存' : '作成')));
}
window.ProfilesScreen = ProfilesScreen;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl9zbGljZWRUb0FycmF5IiwiX2FycmF5V2l0aEhvbGVzIiwiX2l0ZXJhYmxlVG9BcnJheUxpbWl0IiwiX3Vuc3VwcG9ydGVkSXRlcmFibGVUb0FycmF5IiwiX25vbkl0ZXJhYmxlUmVzdCIsIl9hcnJheUxpa2VUb0FycmF5IiwidG9TdHJpbmciLCJzbGljZSIsImNvbnN0cnVjdG9yIiwibmFtZSIsIkFycmF5IiwiZnJvbSIsInRlc3QiLCJuZXh0IiwicHVzaCIsImlzQXJyYXkiLCJQUk9GSUxFX0xJU1RfQ09MUyIsIlZFSElDTEVfQkFTSUNfRklFTERTIiwiVkVISUNMRV9NQVhfRklFTERTIiwiVkVISUNMRV9NSU5fRklFTERTIiwiVkVISUNMRV9TVE9QX0ZJRUxEUyIsIlZFSElDTEVfUk9BRExPQURfRklFTERTIiwiZm10TnVtIiwiU3RyaW5nIiwiZm10RmVlZGZvcndhcmQiLCJjb25jYXQiLCJQcm9maWxlc1NjcmVlbiIsIl9SZWFjdCIsIlJlYWN0IiwidXNlU3RhdGUiLCJ1c2VFZmZlY3QiLCJ1c2VDb250ZXh0IiwiX3VzZUNvbnRleHQiLCJ3aW5kb3ciLCJBcHBDb250ZXh0IiwiYXBpRmV0Y2giLCJhY3RpdmVQcm9maWxlSWQiLCJzZXRBY3RpdmVQcm9maWxlSWQiLCJhY3RpdmVQcm9maWxlTmFtZSIsInNldEFjdGl2ZVByb2ZpbGVOYW1lIiwic2V0TmF2IiwiX3dpbmRvdyIsIklOSyIsIklOS19TT0ZUIiwiSU5LX01VVEUiLCJQQVBFUiIsIlBBUEVSXzIiLCJIQVRDSCIsIkJveCIsIkJ0biIsIlBpbGwiLCJIMiIsIlJvdyIsIlJvd0FjdGlvbnMiLCJDb25maXJtU3RvcFBvcHVwIiwiX3VzZVN0YXRlIiwiX3VzZVN0YXRlMiIsInByb2ZpbGVzIiwic2V0UHJvZmlsZXMiLCJfdXNlU3RhdGUzIiwiX3VzZVN0YXRlNCIsIm1vZGUiLCJzZXRNb2RlIiwiX3VzZVN0YXRlNSIsIl91c2VTdGF0ZTYiLCJlZGl0VGFyZ2V0Iiwic2V0RWRpdFRhcmdldCIsIl91c2VTdGF0ZTciLCJfdXNlU3RhdGU4Iiwic2VhcmNoIiwic2V0U2VhcmNoIiwiX3VzZVN0YXRlOSIsIl91c2VTdGF0ZTAiLCJzb3J0S2V5Iiwic2V0U29ydEtleSIsIl91c2VTdGF0ZTEiLCJfdXNlU3RhdGUxMCIsInNvcnRBc2MiLCJzZXRTb3J0QXNjIiwiX3VzZVN0YXRlMTEiLCJfdXNlU3RhdGUxMiIsImVkaXRpbmdOYW1lSWQiLCJzZXRFZGl0aW5nTmFtZUlkIiwiX3VzZVN0YXRlMTMiLCJfdXNlU3RhdGUxNCIsImVkaXRpbmdOYW1lVmFsdWUiLCJzZXRFZGl0aW5nTmFtZVZhbHVlIiwiX3VzZVN0YXRlMTUiLCJfdXNlU3RhdGUxNiIsImNvbmZpcm1EZWxldGUiLCJzZXRDb25maXJtRGVsZXRlIiwibG9hZFByb2ZpbGVzIiwiX2xvYWRQcm9maWxlcyIsIl9jYWxsZWUzIiwiZGF0YSIsIl9jb250ZXh0MyIsImhhbmRsZVNlbGVjdCIsIl94IiwiX2hhbmRsZVNlbGVjdCIsIl9jYWxsZWU0IiwiX2NvbnRleHQ0IiwicHJvZmlsZV9pZCIsImlkIiwic2hvd1RvYXN0Iiwic3RhcnRFZGl0TmFtZSIsImNhbmNlbEVkaXROYW1lIiwiaGFuZGxlU2F2ZU5hbWUiLCJfeDIiLCJfaGFuZGxlU2F2ZU5hbWUiLCJfY2FsbGVlNSIsInRyaW1tZWQiLCJfY29udGV4dDUiLCJ0cmltIiwiaGFuZGxlQ29weSIsIl94MyIsIl9oYW5kbGVDb3B5IiwiX2NhbGxlZTYiLCJ2ZWhpY2xlS2V5cyIsInBheWxvYWQiLCJfaXRlcmF0b3IiLCJfc3RlcCIsImsiLCJfY29udGV4dDYiLCJtYXAiLCJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlciIsInMiLCJlcnIiLCJyb2FkX2xvYWRfc291cmNlIiwiZG9EZWxldGUiLCJfeDQiLCJfZG9EZWxldGUiLCJfY2FsbGVlNyIsIl9jb250ZXh0NyIsImRlbGV0ZVBvcHVwIiwiY3JlYXRlRWxlbWVudCIsIm1lc3NhZ2UiLCJvblllcyIsIm9uTm8iLCJzdHlsZSIsInBvc2l0aW9uIiwiZGlzcGxheSIsImZsZXhEaXJlY3Rpb24iLCJmbGV4IiwibWluSGVpZ2h0IiwiUHJvZmlsZUZvcm0iLCJvblNhdmUiLCJfcmVmIiwiX2NhbGxlZSIsIl9jb250ZXh0IiwiX3g1Iiwib25DYW5jZWwiLCJfZWRpdFRhcmdldCR1cGRhdGVkX2EiLCJrZXkiLCJ1cGRhdGVkX2F0IiwiaW5pdGlhbCIsIl9yZWYyIiwiX2NhbGxlZTIiLCJfY29udGV4dDIiLCJrZXlzIiwiX3g2Iiwib25EZWxldGUiLCJvbk5hdiIsImFjdGl2ZVByb2ZpbGUiLCJmaW5kIiwiaGFuZGxlU29ydENsaWNrIiwic29ydEljb24iLCJxIiwidG9Mb3dlckNhc2UiLCJmaWx0ZXJlZCIsImZpbHRlciIsImluY2x1ZGVzIiwic29ydGVkIiwiX3RvQ29uc3VtYWJsZUFycmF5Iiwic29ydCIsImIiLCJ2YSIsInZiIiwiY21wIiwibG9jYWxlQ29tcGFyZSIsImdhcCIsImhlaWdodCIsImFsaWduSXRlbXMiLCJ0eXBlIiwib25DaGFuZ2UiLCJ0YXJnZXQiLCJwbGFjZWhvbGRlciIsInBhZGRpbmciLCJmb250U2l6ZSIsImJvcmRlciIsImJvcmRlclJhZGl1cyIsImZvbnRGYW1pbHkiLCJiYWNrZ3JvdW5kIiwiY29sb3IiLCJvdXRsaW5lIiwid2lkdGgiLCJwcmltYXJ5IiwiYmlnIiwib25DbGljayIsImdyaWRUZW1wbGF0ZUNvbHVtbnMiLCJqb2luIiwiYm9yZGVyQm90dG9tIiwiZm9udFdlaWdodCIsImZsZXhTaHJpbmsiLCJjdXJzb3IiLCJ1c2VyU2VsZWN0Iiwib3ZlcmZsb3dZIiwiaXNBY3RpdmUiLCJtaW5PayIsIm1pbl9hY2NlbF9tZWFzdXJlZCIsIm1pbl9icmFrZV9tZWFzdXJlZCIsIm5hbWVDZWxsIiwiYXV0b0ZvY3VzIiwib25LZXlEb3duIiwidGl0bGUiLCJlcnJvciIsImFjY2VudCIsIm9wYWNpdHkiLCJjZWxscyIsIm1heF9hY2NlbF9vcGVuaW5nX3BjdCIsIm1heF9icmFrZV9vcGVuaW5nX3BjdCIsIm1heF9zcGVlZF9rbWgiLCJsZWFybmVkIiwib25TZWxlY3QiLCJvbkVkaXQiLCJvbkNvcHkiLCJfcmVmMyIsIl9pbml0aWFsJGZlZWRmb3J3YXJkIiwiX2luaXRpYWwkbW9kZWxfcGF0aCIsIl9SZWFjdDIiLCJfd2luZG93MiIsIklucHV0IiwiaXNFZGl0IiwiaW5pdGlhbEZvcm0iLCJfaW5pdGlhbCRuYW1lIiwiX2luaXRpYWwkcm9hZF9sb2FkX3NvIiwiYWxsIiwiX2l0ZXJhdG9yMiIsIl9zdGVwMiIsIl9zdGVwMiR2YWx1ZSIsIm1heF9kZWNlbF9nIiwiX3VzZVN0YXRlMTciLCJfdXNlU3RhdGUxOCIsImZvcm0iLCJzZXRGb3JtIiwiX3VzZVN0YXRlMTkiLCJfdXNlU3RhdGUyMCIsImJhc2UiLCJzZXQiLCJfb2JqZWN0U3ByZWFkIiwiX2RlZmluZVByb3BlcnR5IiwiaGFuZGxlU2F2ZSIsIl9oYW5kbGVTYXZlIiwiX2NhbGxlZTgiLCJudW1lcmljIiwiYmFkIiwiY29uc2lkZXIiLCJfaXRlcmF0b3IzIiwiX3N0ZXAzIiwiX3N0ZXAzJHZhbHVlIiwibGFiZWxPZiIsImVmZmVjdGl2ZSIsIl9pIiwiX2FyciIsIl9hcnIkX2kiLCJtaW5LZXkiLCJtYXhLZXkiLCJsYWJlbCIsIm1uIiwibXgiLCJfY29udGV4dDgiLCJyYXciLCJ1bmRlZmluZWQiLCJOdW1iZXIiLCJpc0Zpbml0ZSIsIk5hTiIsImNoYW5nZWQiLCJpc05hTiIsImZyb21FbnRyaWVzIiwiX2xhYmVsT2YkayIsImZpZWxkIiwiX29wdHMkbW9ubyIsIm9wdHMiLCJtb25vIiwiZ3JpZDIiLCJib3hTdHlsZSIsIm1pbldpZHRoIiwibWluQWNjZWxPayIsIm1pbkJyYWtlT2siLCJmZiIsImZlZWRmb3J3YXJkIiwicmVhZG9ubHlSb3ciLCJqdXN0aWZ5Q29udGVudCIsIm92ZXJmbG93IiwidGV4dE92ZXJmbG93Iiwid2hpdGVTcGFjZSIsImZtdFZhbCIsImFsaWduQ29udGVudCIsImdyaWRUZW1wbGF0ZVJvd3MiLCJfcmVmNCIsIl9yZWY1IiwiX3JlZjYiLCJfcmVmNyIsIl9yZWY4IiwiX3JlZjkiLCJfcmVmMCIsIl9yZWYxIiwiX3JlZjEwIiwiX3JlZjExIiwiZ3JpZENvbHVtbiIsImxlYXJuZWRfYXQiLCJEYXRlIiwidG9Mb2NhbGVTdHJpbmciLCJtb2RlbF9wYXRoIiwiY3JlZXBfc3BlZWRfa21oIiwic3RvcF9icmFrZV9vZmZzZXRfcGN0IiwiZGFuZ2VyIl0sInNvdXJjZXMiOlsiL3N0YXRpYy9qcy9zY3JlZW5zL3Byb2ZpbGVzLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIOKUgOKUgCDou4rkuKHjg5fjg63jg5XjgqHjgqTjg6vvvIhSUEQgRC0xMu+8iSDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIOi7iuOBryB2ZWhpY2xlcy886LuKSUQ+L3ZlaGljbGUueWFtbOOAgklEIOOBr+ODleOCqeODq+ODgOWQje+8iEFQSSDjga8gL2FwaS92MS9wcm9maWxlcy8q77yJ44CCXG4vLyAgIOS6uuOBjOaxuuOCgeOCi+WApO+8iOWQjeWJjeODu+acgOmrmOmAn+ODu+acgOWkp+a4m+mAn0fjg7ttaW4vbWF4IOmWi+W6puODu+WBnOatouWIpOWumuODu+mBi+i7ouaMh+aomeeUqO+8ieKGkiDnt6jpm4bjgafjgY3jgotcbi8vICAg5a2m57+S44Gu57WQ5p6c77yI5pel5pmC44O744Oi44OH44Or44O744Kv44Oq44O844OX6LuK6YCf44O75YGc6LuK5L+d5oyB44Gu6ZaL5bqm77yJ4oaSIOiqreOCgOOBoOOBke+8iOWtpue/kumBi+i7ouOBjOabuOOBj++8iVxuLy8g44Oc44K/44Oz44Gu6Kit5a6a44Gv5YWx6YCa6Kit5a6a77yIY29uZmlnL3JvYm90X2NvbW1vbi55YW1s77yJ44G456e744GX44Gf77yI5q61MTHvvInjgIJcblxuLy8g5LiA6Kan44Gu5YiX5bmF77yI44OY44OD44OA44Go5ZCE6KGM44Gn5ZCM44GY5YCk44CCZnIg44GvIG1pbm1heCgwLCDigKYp44CB5pON5L2c77yINCDjg5zjgr/jg7PvvInjga/lm7rlrpogcHjvvIlcbmNvbnN0IFBST0ZJTEVfTElTVF9DT0xTID0gWydtaW5tYXgoMCwgMmZyKScsICdtaW5tYXgoMCwgMS4yZnIpJywgJ21pbm1heCgwLCAxZnIpJywgJ21pbm1heCgwLCAwLjlmciknLCAnbWlubWF4KDAsIDAuN2ZyKScsICcyOTBweCddO1xuXG4vLyDnlLvpnaLjgavlh7rjgZkgdmVoaWNsZS4qIOOBruaVsOWApOashO+8iOOCreODvCwg44Op44OZ44Or77yJ44CCZWRpdCDjga7jgajjgY3jgaDjgZHlh7rjgZnjgoLjga7jga/liKVcbmNvbnN0IFZFSElDTEVfQkFTSUNfRklFTERTID0gW1xuICBbJ21heF9zcGVlZF9rbWgnLCAn5pyA6auY6YCfIFtrbS9oXSddLFxuICBbJ21heF9kZWNlbF9nJywgJ+acgOWkp+a4m+mAn0cgW0ddJ10sXG5dO1xuY29uc3QgVkVISUNMRV9NQVhfRklFTERTID0gW1xuICBbJ21heF9hY2NlbF9vcGVuaW5nX3BjdCcsICfjgqLjgq/jgrvjg6sgbWF4IFslXSddLFxuICBbJ21heF9icmFrZV9vcGVuaW5nX3BjdCcsICfjg5bjg6zjg7zjgq0gbWF4IFslXSddLFxuXTtcbmNvbnN0IFZFSElDTEVfTUlOX0ZJRUxEUyA9IFtcbiAgWydtaW5fYWNjZWxfb3BlbmluZ19wY3QnLCAn44Ki44Kv44K744OrIG1pbiBbJV0nXSxcbiAgWydtaW5fYnJha2Vfb3BlbmluZ19wY3QnLCAn44OW44Os44O844KtIG1pbiBbJV0nXSxcbl07XG5jb25zdCBWRUhJQ0xFX1NUT1BfRklFTERTID0gW1xuICBbJ3N0b3BfZGV2aWF0aW9uX3RocmVzaG9sZF9rbWgnLCAn55Ww5bi45YGc5q2i44Gu5YGP5beu44GX44GN44GE5YCkIFtrbS9oXSddLFxuICBbJ3N0b3BfZGV2aWF0aW9uX2R1cmF0aW9uX3MnLCAn44GX44GN44GE5YCk44GM57aa44GE44Gf44KJ5YGc5q2iIFtzXSddLFxuXTtcbmNvbnN0IFZFSElDTEVfUk9BRExPQURfRklFTERTID0gW1xuICBbJ3Rlc3RfbWFzc19rZycsICfoqabpqJPos6rph48gW2tnXSddLFxuICBbJ3JvYWRfbG9hZF9hMF9uJywgJ+i1sOihjOaKteaKlyBhMCBbTl0nXSxcbiAgWydyb2FkX2xvYWRfYTFfbl9wZXJfa21oJywgJ2ExIFtOLyhrbS9oKV0nXSxcbiAgWydyb2FkX2xvYWRfYTJfbl9wZXJfa21oMicsICdhMiBbTi8oa20vaCleMl0nXSxcbl07XG5mdW5jdGlvbiBmbXROdW0odikgeyByZXR1cm4gdiA9PSBudWxsID8gJycgOiBTdHJpbmcodik7IH1cblxuZnVuY3Rpb24gZm10RmVlZGZvcndhcmQodikge1xuICBpZiAoQXJyYXkuaXNBcnJheSh2KSkgcmV0dXJuIHYubGVuZ3RoID8gYCR7di5sZW5ndGh9IOeCuWAgOiAn77yI56m677yJJztcbiAgaWYgKHYgPT0gbnVsbCkgcmV0dXJuICfigJQnO1xuICByZXR1cm4gU3RyaW5nKHYpO1xufVxuXG5mdW5jdGlvbiBQcm9maWxlc1NjcmVlbigpIHtcbiAgY29uc3QgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0LCB1c2VDb250ZXh0IH0gPSBSZWFjdDtcbiAgY29uc3QgeyBhcGlGZXRjaCwgYWN0aXZlUHJvZmlsZUlkLCBzZXRBY3RpdmVQcm9maWxlSWQsIGFjdGl2ZVByb2ZpbGVOYW1lLCBzZXRBY3RpdmVQcm9maWxlTmFtZSwgc2V0TmF2IH0gPSB1c2VDb250ZXh0KHdpbmRvdy5BcHBDb250ZXh0KTtcbiAgY29uc3QgeyBJTkssIElOS19TT0ZULCBJTktfTVVURSwgUEFQRVIsIFBBUEVSXzIsIEhBVENILCBCb3gsIEJ0biwgUGlsbCwgSDIsIFJvdywgUm93QWN0aW9ucywgQ29uZmlybVN0b3BQb3B1cCB9ID0gd2luZG93O1xuXG4gIGNvbnN0IFtwcm9maWxlcywgc2V0UHJvZmlsZXNdID0gdXNlU3RhdGUoW10pO1xuICBjb25zdCBbbW9kZSwgc2V0TW9kZV0gPSB1c2VTdGF0ZSgnbGlzdCcpOyAvLyBsaXN0IHwgY3JlYXRlIHwgZWRpdFxuICBjb25zdCBbZWRpdFRhcmdldCwgc2V0RWRpdFRhcmdldF0gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgW3NlYXJjaCwgc2V0U2VhcmNoXSA9IHVzZVN0YXRlKCcnKTtcbiAgY29uc3QgW3NvcnRLZXksIHNldFNvcnRLZXldID0gdXNlU3RhdGUobnVsbCk7ICAvLyAnbmFtZScgfCAnbWF4X3NwZWVkX2ttaCdcbiAgY29uc3QgW3NvcnRBc2MsIHNldFNvcnRBc2NdID0gdXNlU3RhdGUodHJ1ZSk7XG4gIGNvbnN0IFtlZGl0aW5nTmFtZUlkLCBzZXRFZGl0aW5nTmFtZUlkXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbZWRpdGluZ05hbWVWYWx1ZSwgc2V0RWRpdGluZ05hbWVWYWx1ZV0gPSB1c2VTdGF0ZSgnJyk7XG4gIGNvbnN0IFtjb25maXJtRGVsZXRlLCBzZXRDb25maXJtRGVsZXRlXSA9IHVzZVN0YXRlKG51bGwpO1xuXG4gIHVzZUVmZmVjdCgoKSA9PiB7IGxvYWRQcm9maWxlcygpOyB9LCBbXSk7XG5cbiAgYXN5bmMgZnVuY3Rpb24gbG9hZFByb2ZpbGVzKCkge1xuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBhcGlGZXRjaCgnR0VUJywgJy9hcGkvdjEvcHJvZmlsZXMvJyk7XG4gICAgaWYgKGRhdGEpIHNldFByb2ZpbGVzKGRhdGEpO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlU2VsZWN0KHApIHtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9kcml2ZS9zZWxlY3QtcHJvZmlsZScsIHsgcHJvZmlsZV9pZDogcC5pZCB9KTtcbiAgICBpZiAoIXIpIHJldHVybjtcbiAgICBzZXRBY3RpdmVQcm9maWxlSWQocC5pZCk7XG4gICAgc2V0QWN0aXZlUHJvZmlsZU5hbWUocC5uYW1lKTtcbiAgICB3aW5kb3cuc2hvd1RvYXN0KGDjgIwke3AubmFtZX3jgI3jgpLpgbjmip7jgZfjgb7jgZfjgZ9gLCAnc3VjY2VzcycpO1xuICAgIGxvYWRQcm9maWxlcygpO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRFZGl0TmFtZShwKSB7IHNldEVkaXRpbmdOYW1lSWQocC5pZCk7IHNldEVkaXRpbmdOYW1lVmFsdWUocC5uYW1lKTsgfVxuICBmdW5jdGlvbiBjYW5jZWxFZGl0TmFtZSgpIHsgc2V0RWRpdGluZ05hbWVJZChudWxsKTsgc2V0RWRpdGluZ05hbWVWYWx1ZSgnJyk7IH1cblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVTYXZlTmFtZShwKSB7XG4gICAgY29uc3QgdHJpbW1lZCA9IGVkaXRpbmdOYW1lVmFsdWUudHJpbSgpO1xuICAgIGlmICghdHJpbW1lZCkgeyB3aW5kb3cuc2hvd1RvYXN0KCflkI3liY3jgpLlhaXlipvjgZfjgabjgY/jgaDjgZXjgYQnLCAnZXJyb3InKTsgcmV0dXJuOyB9XG4gICAgaWYgKHRyaW1tZWQgPT09IHAubmFtZSkgeyBjYW5jZWxFZGl0TmFtZSgpOyByZXR1cm47IH1cbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BVVCcsIGAvYXBpL3YxL3Byb2ZpbGVzLyR7cC5pZH1gLCB7IG5hbWU6IHRyaW1tZWQgfSk7XG4gICAgaWYgKHIpIHtcbiAgICAgIHdpbmRvdy5zaG93VG9hc3QoJ+WQjeWJjeOCkuabtOaWsOOBl+OBvuOBl+OBnycsICdzdWNjZXNzJyk7XG4gICAgICBpZiAocC5pZCA9PT0gYWN0aXZlUHJvZmlsZUlkKSBzZXRBY3RpdmVQcm9maWxlTmFtZSh0cmltbWVkKTtcbiAgICAgIGNhbmNlbEVkaXROYW1lKCk7XG4gICAgICBsb2FkUHJvZmlsZXMoKTtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVDb3B5KHApIHtcbiAgICAvLyDlrabnv5Ljga7lgKTvvIhwa2zjg7tmZWVkZm9yd2FyZO+8ieOBr+OCs+ODlOODvOOBl+OBquOBhOOAgm1pbiDjga/ku67lgKTjgajjgZfjgablvJXjgY3ntpnjgZDvvIjmlrDjgZfjgYTou4rjgafjga/mnKrmuKzlrprjgYvjgonlp4vjgb7jgovvvIlcbiAgICBjb25zdCB2ZWhpY2xlS2V5cyA9IFsuLi5WRUhJQ0xFX0JBU0lDX0ZJRUxEUywgLi4uVkVISUNMRV9NQVhfRklFTERTLCAuLi5WRUhJQ0xFX01JTl9GSUVMRFMsIC4uLlZFSElDTEVfU1RPUF9GSUVMRFMsIC4uLlZFSElDTEVfUk9BRExPQURfRklFTERTXS5tYXAoZiA9PiBmWzBdKTtcbiAgICBjb25zdCBwYXlsb2FkID0geyBuYW1lOiBgJHtwLm5hbWV9IOOBruOCs+ODlOODvGAgfTtcbiAgICBmb3IgKGNvbnN0IGsgb2YgdmVoaWNsZUtleXMpIGlmIChwW2tdICE9IG51bGwpIHBheWxvYWRba10gPSBwW2tdO1xuICAgIGlmIChwLnJvYWRfbG9hZF9zb3VyY2UpIHBheWxvYWQucm9hZF9sb2FkX3NvdXJjZSA9IHAucm9hZF9sb2FkX3NvdXJjZTtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9wcm9maWxlcy8nLCBwYXlsb2FkKTtcbiAgICBpZiAocikge1xuICAgICAgd2luZG93LnNob3dUb2FzdChg44CMJHtyLm5hbWV944CN44KS5L2c5oiQ44GX44G+44GX44Gf77yI5a2m57+S44O7bWluIOOBrua4rOWumuOBr+OBk+OCjOOBi+OCieOBp+OBme+8iWAsICdzdWNjZXNzJyk7XG4gICAgICBsb2FkUHJvZmlsZXMoKTtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBkb0RlbGV0ZShwKSB7XG4gICAgY29uc3QgciA9IGF3YWl0IGFwaUZldGNoKCdERUxFVEUnLCBgL2FwaS92MS9wcm9maWxlcy8ke3AuaWR9YCk7XG4gICAgc2V0Q29uZmlybURlbGV0ZShudWxsKTtcbiAgICBpZiAociAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LnNob3dUb2FzdCgn6LuK44KS5YmK6Zmk44GX44G+44GX44GfJywgJ3N1Y2Nlc3MnKTtcbiAgICAgIGlmIChwLmlkID09PSBhY3RpdmVQcm9maWxlSWQpIHsgc2V0QWN0aXZlUHJvZmlsZUlkKG51bGwpOyBzZXRBY3RpdmVQcm9maWxlTmFtZShudWxsKTsgfVxuICAgICAgc2V0TW9kZSgnbGlzdCcpO1xuICAgICAgc2V0RWRpdFRhcmdldChudWxsKTtcbiAgICAgIGxvYWRQcm9maWxlcygpO1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGRlbGV0ZVBvcHVwID0gY29uZmlybURlbGV0ZSAmJiAoXG4gICAgPENvbmZpcm1TdG9wUG9wdXBcbiAgICAgIG1lc3NhZ2U9e2DjgIwke2NvbmZpcm1EZWxldGUubmFtZX3jgI3jgpLliYrpmaTjgZfjgb7jgZnjgYvvvJ/vvIjlrabnv5LntZDmnpzjg7vlrabnv5Ljg4fjg7zjgr/jgoLmtojjgYjjgb7jgZnvvIlgfVxuICAgICAgb25ZZXM9eygpID0+IGRvRGVsZXRlKGNvbmZpcm1EZWxldGUpfVxuICAgICAgb25Obz17KCkgPT4gc2V0Q29uZmlybURlbGV0ZShudWxsKX1cbiAgICAvPlxuICApO1xuXG4gIGlmIChtb2RlID09PSAnY3JlYXRlJykge1xuICAgIHJldHVybiAoXG4gICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAncmVsYXRpdmUnLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG4gICAgICAgIDxQcm9maWxlRm9ybVxuICAgICAgICAgIG9uU2F2ZT17YXN5bmMgcGF5bG9hZCA9PiB7XG4gICAgICAgICAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9wcm9maWxlcy8nLCBwYXlsb2FkKTtcbiAgICAgICAgICAgIGlmICghcikgcmV0dXJuO1xuICAgICAgICAgICAgd2luZG93LnNob3dUb2FzdChg44CMJHtyLm5hbWV944CN44KS5L2c5oiQ44GX44G+44GX44Gf44CC5qyh44GvIG1pbuODu21heCDjga7muKzlrprjgafjgZlgLCAnc3VjY2VzcycpO1xuICAgICAgICAgICAgLy8g5L2c44Gj44Gf6LuK44KS44Gd44Gu44G+44G+6YG444G277yI5qGI5YaF44Gu57aa44GNOiDikaEgbWluIOOCkua4rOOCiyDihpIg4pGiIOWtpue/ku+8iVxuICAgICAgICAgICAgY29uc3QgcyA9IGF3YWl0IGFwaUZldGNoKCdQT1NUJywgJy9hcGkvdjEvZHJpdmUvc2VsZWN0LXByb2ZpbGUnLCB7IHByb2ZpbGVfaWQ6IHIuaWQgfSk7XG4gICAgICAgICAgICBpZiAocykgeyBzZXRBY3RpdmVQcm9maWxlSWQoci5pZCk7IHNldEFjdGl2ZVByb2ZpbGVOYW1lKHIubmFtZSk7IH1cbiAgICAgICAgICAgIHNldE1vZGUoJ2xpc3QnKTtcbiAgICAgICAgICAgIGxvYWRQcm9maWxlcygpO1xuICAgICAgICAgIH19XG4gICAgICAgICAgb25DYW5jZWw9eygpID0+IHNldE1vZGUoJ2xpc3QnKX1cbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuICAgICk7XG4gIH1cblxuICBpZiAobW9kZSA9PT0gJ2VkaXQnICYmIGVkaXRUYXJnZXQpIHtcbiAgICByZXR1cm4gKFxuICAgICAgPGRpdiBzdHlsZT17eyBwb3NpdGlvbjogJ3JlbGF0aXZlJywgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZmxleDogMSwgbWluSGVpZ2h0OiAwIH19PlxuICAgICAgICA8UHJvZmlsZUZvcm1cbiAgICAgICAgICBrZXk9e2Ake2VkaXRUYXJnZXQuaWR9OiR7ZWRpdFRhcmdldC51cGRhdGVkX2F0ID8/ICcnfWB9XG4gICAgICAgICAgaW5pdGlhbD17ZWRpdFRhcmdldH1cbiAgICAgICAgICBvblNhdmU9e2FzeW5jIHBheWxvYWQgPT4ge1xuICAgICAgICAgICAgaWYgKE9iamVjdC5rZXlzKHBheWxvYWQpLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgICB3aW5kb3cuc2hvd1RvYXN0KCflpInmm7Tjga/jgYLjgorjgb7jgZvjgpMnLCAnaW5mbycpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BVVCcsIGAvYXBpL3YxL3Byb2ZpbGVzLyR7ZWRpdFRhcmdldC5pZH1gLCBwYXlsb2FkKTtcbiAgICAgICAgICAgIGlmIChyKSB7XG4gICAgICAgICAgICAgIHdpbmRvdy5zaG93VG9hc3QoYOOAjCR7ci5uYW1lfeOAjeOCkuabtOaWsOOBl+OBvuOBl+OBn2AsICdzdWNjZXNzJyk7XG4gICAgICAgICAgICAgIGlmIChyLmlkID09PSBhY3RpdmVQcm9maWxlSWQpIHNldEFjdGl2ZVByb2ZpbGVOYW1lKHIubmFtZSk7XG4gICAgICAgICAgICAgIHNldEVkaXRUYXJnZXQocik7ICAgLy8g5L+d5a2Y5b6M44KC55S76Z2i44Gr5q6L44KL77yIbWluIOOBrua4rOWumua4iOOBv+WNsOOBquOBqeOAgeS/neWtmOW+jOOBruWApOOCkuimi+ebtOOBm+OCi++8iVxuICAgICAgICAgICAgICBsb2FkUHJvZmlsZXMoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9fVxuICAgICAgICAgIG9uQ2FuY2VsPXsoKSA9PiB7IHNldE1vZGUoJ2xpc3QnKTsgc2V0RWRpdFRhcmdldChudWxsKTsgbG9hZFByb2ZpbGVzKCk7IH19XG4gICAgICAgICAgb25EZWxldGU9eygpID0+IHNldENvbmZpcm1EZWxldGUoZWRpdFRhcmdldCl9XG4gICAgICAgICAgb25OYXY9e3NldE5hdn1cbiAgICAgICAgLz5cbiAgICAgICAge2RlbGV0ZVBvcHVwfVxuICAgICAgPC9kaXY+XG4gICAgKTtcbiAgfVxuXG4gIC8vIOKUgOKUgCDkuIDopqcg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4gIGNvbnN0IGFjdGl2ZVByb2ZpbGUgPSBwcm9maWxlcy5maW5kKHAgPT4gcC5pZCA9PT0gYWN0aXZlUHJvZmlsZUlkKTtcblxuICBmdW5jdGlvbiBoYW5kbGVTb3J0Q2xpY2soa2V5KSB7XG4gICAgaWYgKHNvcnRLZXkgPT09IGtleSkgeyBzZXRTb3J0QXNjKGEgPT4gIWEpOyB9IGVsc2UgeyBzZXRTb3J0S2V5KGtleSk7IHNldFNvcnRBc2ModHJ1ZSk7IH1cbiAgfVxuICBmdW5jdGlvbiBzb3J0SWNvbihrZXkpIHtcbiAgICBpZiAoc29ydEtleSAhPT0ga2V5KSByZXR1cm4gJyDihpUnO1xuICAgIHJldHVybiBzb3J0QXNjID8gJyDihpEnIDogJyDihpMnO1xuICB9XG5cbiAgY29uc3QgcSA9IHNlYXJjaC50cmltKCkudG9Mb3dlckNhc2UoKTtcbiAgY29uc3QgZmlsdGVyZWQgPSBwcm9maWxlcy5maWx0ZXIocCA9PiBwLm5hbWUudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhxKSk7XG4gIGNvbnN0IHNvcnRlZCA9IHNvcnRLZXlcbiAgICA/IFsuLi5maWx0ZXJlZF0uc29ydCgoYSwgYikgPT4ge1xuICAgICAgICBjb25zdCB2YSA9IGFbc29ydEtleV0sIHZiID0gYltzb3J0S2V5XTtcbiAgICAgICAgY29uc3QgY21wID0gdHlwZW9mIHZhID09PSAnc3RyaW5nJyA/IHZhLmxvY2FsZUNvbXBhcmUodmIsICdqYScpIDogKHZhID8/IDApIC0gKHZiID8/IDApO1xuICAgICAgICByZXR1cm4gc29ydEFzYyA/IGNtcCA6IC1jbXA7XG4gICAgICB9KVxuICAgIDogZmlsdGVyZWQ7XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAncmVsYXRpdmUnLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDEwLCBoZWlnaHQ6ICcxMDAlJyB9fT5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxMiB9fT5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxIH19IC8+XG4gICAgICAgIDxpbnB1dFxuICAgICAgICAgIHR5cGU9XCJ0ZXh0XCIgdmFsdWU9e3NlYXJjaH0gb25DaGFuZ2U9e2UgPT4gc2V0U2VhcmNoKGUudGFyZ2V0LnZhbHVlKX0gcGxhY2Vob2xkZXI9XCLlkI3liY3jgafmpJzntKLigKZcIlxuICAgICAgICAgIHN0eWxlPXt7IHBhZGRpbmc6ICc2cHggMTJweCcsIGZvbnRTaXplOiAxNCwgYm9yZGVyOiBgMS4zcHggc29saWQgJHtJTkt9YCwgYm9yZGVyUmFkaXVzOiA0LFxuICAgICAgICAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdpbmhlcml0JywgYmFja2dyb3VuZDogUEFQRVIsIGNvbG9yOiBJTkssIG91dGxpbmU6ICdub25lJywgd2lkdGg6IDIwMCB9fVxuICAgICAgICAvPlxuICAgICAgICA8QnRuIHByaW1hcnkgYmlnIG9uQ2xpY2s9eygpID0+IHNldE1vZGUoJ2NyZWF0ZScpfT7vvIsg5paw6KaP5L2c5oiQPC9CdG4+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPEJveCBzdHlsZT17eyBwYWRkaW5nOiAwLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG4gICAgICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgICAgICBkaXNwbGF5OiAnZ3JpZCcsIGdyaWRUZW1wbGF0ZUNvbHVtbnM6IFBST0ZJTEVfTElTVF9DT0xTLmpvaW4oJyAnKSxcbiAgICAgICAgICBib3JkZXJCb3R0b206IGAxcHggc29saWQgJHtJTkt9YCwgcGFkZGluZzogJzEwcHggMTRweCcsIGJhY2tncm91bmQ6IFBBUEVSXzIsXG4gICAgICAgICAgZm9udFNpemU6IDE0LCBmb250V2VpZ2h0OiA3MDAsIGZsZXhTaHJpbms6IDAsXG4gICAgICAgIH19PlxuICAgICAgICAgIDxkaXYgb25DbGljaz17KCkgPT4gaGFuZGxlU29ydENsaWNrKCduYW1lJyl9IHN0eWxlPXt7IGN1cnNvcjogJ3BvaW50ZXInLCB1c2VyU2VsZWN0OiAnbm9uZScgfX0+eyflkI3liY0nICsgc29ydEljb24oJ25hbWUnKX08L2Rpdj5cbiAgICAgICAgICA8ZGl2PuacgOWkp+mWi+W6piAoYWNjL2Jyayk8L2Rpdj5cbiAgICAgICAgICA8ZGl2IG9uQ2xpY2s9eygpID0+IGhhbmRsZVNvcnRDbGljaygnbWF4X3NwZWVkX2ttaCcpfSBzdHlsZT17eyBjdXJzb3I6ICdwb2ludGVyJywgdXNlclNlbGVjdDogJ25vbmUnIH19Pnsn5pyA6auY6LuK6YCfJyArIHNvcnRJY29uKCdtYXhfc3BlZWRfa21oJyl9PC9kaXY+XG4gICAgICAgICAgPGRpdj7jg5rjg4Djg6sgbWluPC9kaXY+XG4gICAgICAgICAgPGRpdj7lrabnv5I8L2Rpdj5cbiAgICAgICAgICA8ZGl2PuaTjeS9nDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IHN0eWxlPXt7IG92ZXJmbG93WTogJ2F1dG8nLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG4gICAgICAgICAge3NvcnRlZC5sZW5ndGggPT09IDBcbiAgICAgICAgICAgID8gPGRpdiBzdHlsZT17eyBwYWRkaW5nOiAnMjBweCAxNHB4JywgY29sb3I6IElOS19TT0ZULCBmb250U2l6ZTogMTQgfX0+XG4gICAgICAgICAgICAgICAge3Byb2ZpbGVzLmxlbmd0aCA9PT0gMCA/ICfou4rjgYzjgYLjgorjgb7jgZvjgpPjgILjgIzvvIsg5paw6KaP5L2c5oiQ44CN44Gn55m76Yyy44GX44Gm44GP44Gg44GV44GE44CCJyA6IGDjgIwke3NlYXJjaH3jgI3jgavkuIDoh7TjgZnjgovou4rjgYzjgYLjgorjgb7jgZvjgpPjgIJgfVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDogc29ydGVkLm1hcChwID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCBpc0FjdGl2ZSA9IHAuaWQgPT09IGFjdGl2ZVByb2ZpbGVJZDtcbiAgICAgICAgICAgICAgICBjb25zdCBtaW5PayA9IHAubWluX2FjY2VsX21lYXN1cmVkICYmIHAubWluX2JyYWtlX21lYXN1cmVkO1xuICAgICAgICAgICAgICAgIGNvbnN0IG5hbWVDZWxsID0gZWRpdGluZ05hbWVJZCA9PT0gcC5pZFxuICAgICAgICAgICAgICAgICAgPyAoXG4gICAgICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDQsIGFsaWduSXRlbXM6ICdjZW50ZXInIH19PlxuICAgICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgICAgYXV0b0ZvY3VzIHZhbHVlPXtlZGl0aW5nTmFtZVZhbHVlfSBvbkNoYW5nZT17ZSA9PiBzZXRFZGl0aW5nTmFtZVZhbHVlKGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uS2V5RG93bj17ZSA9PiB7IGlmIChlLmtleSA9PT0gJ0VudGVyJykgaGFuZGxlU2F2ZU5hbWUocCk7IGlmIChlLmtleSA9PT0gJ0VzY2FwZScpIGNhbmNlbEVkaXROYW1lKCk7IH19XG4gICAgICAgICAgICAgICAgICAgICAgICBzdHlsZT17eyBmb250U2l6ZTogMTQsIHBhZGRpbmc6ICcycHggNnB4JywgYm9yZGVyOiBgMS4zcHggc29saWQgJHtJTkt9YCwgYm9yZGVyUmFkaXVzOiAzLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9udEZhbWlseTogJ2luaGVyaXQnLCBiYWNrZ3JvdW5kOiBQQVBFUiwgY29sb3I6IElOSywgb3V0bGluZTogJ25vbmUnLCB3aWR0aDogJzEwMCUnIH19XG4gICAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBvbkNsaWNrPXsoKSA9PiBoYW5kbGVTYXZlTmFtZShwKX0gdGl0bGU9XCLkv53lrZhcIiBzdHlsZT17eyBjdXJzb3I6ICdwb2ludGVyJywgZm9udFNpemU6IDE2LCB1c2VyU2VsZWN0OiAnbm9uZScgfX0+4pyTPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIG9uQ2xpY2s9e2NhbmNlbEVkaXROYW1lfSB0aXRsZT1cIuOCreODo+ODs+OCu+ODq1wiIHN0eWxlPXt7IGN1cnNvcjogJ3BvaW50ZXInLCBmb250U2l6ZTogMTYsIHVzZXJTZWxlY3Q6ICdub25lJyB9fT7inJc8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogNiwgYWxpZ25JdGVtczogJ2NlbnRlcicgfX0+XG4gICAgICAgICAgICAgICAgICAgICAgPGI+e3AubmFtZX08L2I+XG4gICAgICAgICAgICAgICAgICAgICAge3AuZXJyb3IgJiYgPFBpbGwgYWNjZW50PVwiRVJST1JcIiBzdHlsZT17eyBmb250U2l6ZTogMTEgfX0+eWFtbCDnlbDluLg8L1BpbGw+fVxuICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIG9uQ2xpY2s9eygpID0+IHN0YXJ0RWRpdE5hbWUocCl9IHRpdGxlPVwi5ZCN5YmN44KS5aSJ5pu0XCIgc3R5bGU9e3sgY3Vyc29yOiAncG9pbnRlcicsIG9wYWNpdHk6IDAuNSwgZm9udFNpemU6IDEzLCB1c2VyU2VsZWN0OiAnbm9uZScgfX0+4pyOPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgICAgIDxSb3dcbiAgICAgICAgICAgICAgICAgICAga2V5PXtwLmlkfVxuICAgICAgICAgICAgICAgICAgICBjZWxscz17W1xuICAgICAgICAgICAgICAgICAgICAgIFtuYW1lQ2VsbCwgUFJPRklMRV9MSVNUX0NPTFNbMF1dLFxuICAgICAgICAgICAgICAgICAgICAgIFtwLm1heF9hY2NlbF9vcGVuaW5nX3BjdCA9PSBudWxsID8gJ+KAlCcgOiBgJHtwLm1heF9hY2NlbF9vcGVuaW5nX3BjdH0gLyAke3AubWF4X2JyYWtlX29wZW5pbmdfcGN0fSAlYCwgUFJPRklMRV9MSVNUX0NPTFNbMV0sICdtb25vJ10sXG4gICAgICAgICAgICAgICAgICAgICAgW3AubWF4X3NwZWVkX2ttaCA9PSBudWxsID8gJ+KAlCcgOiBgJHtwLm1heF9zcGVlZF9rbWh9IGttL2hgLCBQUk9GSUxFX0xJU1RfQ09MU1syXSwgJ21vbm8nXSxcbiAgICAgICAgICAgICAgICAgICAgICBbbWluT2sgPyA8UGlsbCBhY2NlbnQ9XCJSRUFEWVwiPua4rOWumua4iOOBvzwvUGlsbD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiA8UGlsbCBhY2NlbnQ9XCJQQVVTRURcIj57cC5taW5fYWNjZWxfbWVhc3VyZWQgfHwgcC5taW5fYnJha2VfbWVhc3VyZWQgPyAn54mH5pa55pyq5ris5a6aJyA6ICfmnKrmuKzlrponfTwvUGlsbD4sIFBST0ZJTEVfTElTVF9DT0xTWzNdXSxcbiAgICAgICAgICAgICAgICAgICAgICBbcC5sZWFybmVkID8gPFBpbGwgYWNjZW50PVwiUkVBRFlcIj7jgYLjgoo8L1BpbGw+IDogPFBpbGw+44Gq44GXPC9QaWxsPiwgUFJPRklMRV9MSVNUX0NPTFNbNF1dLFxuICAgICAgICAgICAgICAgICAgICAgIFs8Um93QWN0aW9uc1xuICAgICAgICAgICAgICAgICAgICAgICAgIGlzQWN0aXZlPXtpc0FjdGl2ZX1cbiAgICAgICAgICAgICAgICAgICAgICAgICBvblNlbGVjdD17KCkgPT4gaGFuZGxlU2VsZWN0KHApfVxuICAgICAgICAgICAgICAgICAgICAgICAgIG9uRWRpdD17KCkgPT4geyBzZXRFZGl0VGFyZ2V0KHApOyBzZXRNb2RlKCdlZGl0Jyk7IH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgb25Db3B5PXsoKSA9PiBoYW5kbGVDb3B5KHApfVxuICAgICAgICAgICAgICAgICAgICAgICAgIG9uRGVsZXRlPXsoKSA9PiBzZXRDb25maXJtRGVsZXRlKHApfVxuICAgICAgICAgICAgICAgICAgICAgICAvPiwgUFJPRklMRV9MSVNUX0NPTFNbNV1dLFxuICAgICAgICAgICAgICAgICAgICBdfVxuICAgICAgICAgICAgICAgICAgICBzdHlsZT17eyBwYWRkaW5nOiAnMTJweCAxNHB4JywgYmFja2dyb3VuZDogaXNBY3RpdmUgPyAnIzIwMWUxNicgOiAndHJhbnNwYXJlbnQnLCBib3JkZXJCb3R0b206IGAxcHggZGFzaGVkICR7SU5LX01VVEV9YCB9fVxuICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICB9KX1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L0JveD5cblxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogMTIsIGZvbnRTaXplOiAxMywgY29sb3I6IElOS19TT0ZUIH19PlxuICAgICAgICB7YWN0aXZlUHJvZmlsZSA/IDxzcGFuPumBuOaKnuS4rTogPGI+e2FjdGl2ZVByb2ZpbGUubmFtZX08L2I+PC9zcGFuPiA6IDxzcGFuPijmnKrpgbjmip4pPC9zcGFuPn1cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxIH19IC8+XG4gICAgICAgIDxzcGFuPntxID8gYCR7c29ydGVkLmxlbmd0aH0gLyAke3Byb2ZpbGVzLmxlbmd0aH3ku7ZgIDogYCR7cHJvZmlsZXMubGVuZ3RofeS7tmB9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICB7ZGVsZXRlUG9wdXB9XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOKUgOKUgCBQcm9maWxlRm9ybSDigJQg5paw6KaP5L2c5oiQ44O757eo6ZuG5YWx55So77yIMSDjg5rjg7zjgrjjgavlj47jgb7jgovvvIkg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4vLyDmlrDopo/kvZzmiJA6IOWfuuacrO+8iOWQjeWJjeODu+acgOmrmOmAn+ODu+acgOWkp+a4m+mAn0fvvInjgajjg5rjg4Djg6sgbWF477yIbWluIOOBr+acqua4rOWumuOBruS7ruWApOOBp+S9nOOCieOCjOOCi++8iVxuLy8g57eo6ZuGOiDln7rmnKzvvI/jg5rjg4Djg6sgbWlu44O7bWF477yP5YGc5q2i5Yik5a6a77yP6YGL6Lui5oyH5qiZ55So77yP5a2m57+S44Gu57WQ5p6c77yI6Kqt44KA44Gg44GR77yJ44CCXG4vLyAgIOS/neWtmOOBp+OBr+OAjOWkieOBiOOBn+WApOOBoOOBkeOAjemAgeOCi++8iG1pbiDjgpLpgIHjgovjgajmuKzlrprmuIjjgb/jgavjgarjgovjgZ/jgoHjgIHop6bjgaPjgabjgYTjgarjgYQgbWluIOOBr+mAgeOCieOBquOBhO+8iVxuZnVuY3Rpb24gUHJvZmlsZUZvcm0oeyBpbml0aWFsLCBvblNhdmUsIG9uQ2FuY2VsLCBvbkRlbGV0ZSwgb25OYXYgfSkge1xuICBjb25zdCB7IHVzZVN0YXRlIH0gPSBSZWFjdDtcbiAgY29uc3QgeyBJTkssIElOS19TT0ZULCBJTktfTVVURSwgSEFUQ0gsIEJveCwgQnRuLCBQaWxsLCBIMiwgSW5wdXQgfSA9IHdpbmRvdztcbiAgY29uc3QgaXNFZGl0ID0gISFpbml0aWFsO1xuXG4gIGNvbnN0IGluaXRpYWxGb3JtID0gKCkgPT4ge1xuICAgIGNvbnN0IGYgPSB7IG5hbWU6IGluaXRpYWw/Lm5hbWUgPz8gJycgfTtcbiAgICBjb25zdCBhbGwgPSBbLi4uVkVISUNMRV9CQVNJQ19GSUVMRFMsIC4uLlZFSElDTEVfTUFYX0ZJRUxEUywgLi4uVkVISUNMRV9NSU5fRklFTERTLCAuLi5WRUhJQ0xFX1NUT1BfRklFTERTLCAuLi5WRUhJQ0xFX1JPQURMT0FEX0ZJRUxEU107XG4gICAgZm9yIChjb25zdCBba10gb2YgYWxsKSBmW2tdID0gZm10TnVtKGluaXRpYWw/LltrXSk7XG4gICAgaWYgKCFpc0VkaXQpIHsgZi5tYXhfc3BlZWRfa21oID0gJzE0MCc7IGYubWF4X2RlY2VsX2cgPSAnMC40JzsgZi5tYXhfYWNjZWxfb3BlbmluZ19wY3QgPSAnODAnOyBmLm1heF9icmFrZV9vcGVuaW5nX3BjdCA9ICc4MCc7IH1cbiAgICBmLnJvYWRfbG9hZF9zb3VyY2UgPSBpbml0aWFsPy5yb2FkX2xvYWRfc291cmNlID8/ICcnO1xuICAgIHJldHVybiBmO1xuICB9O1xuICBjb25zdCBbZm9ybSwgc2V0Rm9ybV0gPSB1c2VTdGF0ZShpbml0aWFsRm9ybSk7XG4gIGNvbnN0IFtiYXNlXSA9IHVzZVN0YXRlKGluaXRpYWxGb3JtKTsgICAvLyDlpInjgYjjgZ/lgKTjgaDjgZHpgIHjgovjgZ/jgoHjga7lhYPjga7lgKRcbiAgY29uc3Qgc2V0ID0gKGssIHYpID0+IHNldEZvcm0oZiA9PiAoeyAuLi5mLCBba106IHYgfSkpO1xuXG4gIGFzeW5jIGZ1bmN0aW9uIGhhbmRsZVNhdmUoKSB7XG4gICAgaWYgKCFmb3JtLm5hbWUudHJpbSgpKSB7IHdpbmRvdy5zaG93VG9hc3QoJ+WQjeWJjeOCkuWFpeWKm+OBl+OBpuOBj+OBoOOBleOBhCcsICdlcnJvcicpOyByZXR1cm47IH1cbiAgICBjb25zdCBudW1lcmljID0gKGtleSkgPT4ge1xuICAgICAgY29uc3QgcmF3ID0gU3RyaW5nKGZvcm1ba2V5XSkudHJpbSgpO1xuICAgICAgaWYgKHJhdyA9PT0gJycpIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICBjb25zdCBuID0gTnVtYmVyKHJhdyk7XG4gICAgICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKG4pID8gbiA6IE5hTjtcbiAgICB9O1xuICAgIGNvbnN0IGJhZCA9IFtdO1xuICAgIGNvbnN0IHBheWxvYWQgPSB7fTtcbiAgICBjb25zdCBjb25zaWRlciA9IChrZXkpID0+IHtcbiAgICAgIGNvbnN0IGNoYW5nZWQgPSBTdHJpbmcoZm9ybVtrZXldKS50cmltKCkgIT09IFN0cmluZyhiYXNlW2tleV0pLnRyaW0oKTtcbiAgICAgIGlmIChpc0VkaXQgJiYgIWNoYW5nZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IHYgPSBudW1lcmljKGtleSk7XG4gICAgICBpZiAodiA9PT0gdW5kZWZpbmVkKSByZXR1cm47ICAgICAgIC8vIOepuuashOOBr+mAgeOCieOBquOBhO+8iOWApOOCkua2iOOBmeOBk+OBqOOBr+OBl+OBquOBhO+8iVxuICAgICAgaWYgKE51bWJlci5pc05hTih2KSkgeyBiYWQucHVzaChrZXkpOyByZXR1cm47IH1cbiAgICAgIHBheWxvYWRba2V5XSA9IHY7XG4gICAgfTtcbiAgICBjb25zdCB2ZWhpY2xlS2V5cyA9IFsuLi5WRUhJQ0xFX0JBU0lDX0ZJRUxEUywgLi4uVkVISUNMRV9NQVhfRklFTERTXTtcbiAgICBpZiAoaXNFZGl0KSB2ZWhpY2xlS2V5cy5wdXNoKC4uLlZFSElDTEVfU1RPUF9GSUVMRFMsIC4uLlZFSElDTEVfUk9BRExPQURfRklFTERTLCAuLi5WRUhJQ0xFX01JTl9GSUVMRFMpOyAgIC8vIOaWsOimj+S9nOaIkOOBp+OBryBtaW4g44Gv5Luu5YCk44Gu44G+44G+77yI6YCB44KJ44Gq44GE77yJXG4gICAgZm9yIChjb25zdCBba10gb2YgdmVoaWNsZUtleXMpIGNvbnNpZGVyKGspO1xuICAgIGNvbnN0IGxhYmVsT2YgPSBPYmplY3QuZnJvbUVudHJpZXModmVoaWNsZUtleXMpOyAgIC8vIOWGhemDqOWQjSDihpIg55S76Z2i44Gu5qyE44Gu5ZCN5YmNXG4gICAgaWYgKGlzRWRpdCkge1xuICAgICAgaWYgKGZvcm0ubmFtZS50cmltKCkgIT09IGJhc2UubmFtZSkgcGF5bG9hZC5uYW1lID0gZm9ybS5uYW1lLnRyaW0oKTtcbiAgICAgIGlmIChmb3JtLnJvYWRfbG9hZF9zb3VyY2UgIT09IGJhc2Uucm9hZF9sb2FkX3NvdXJjZSAmJiBmb3JtLnJvYWRfbG9hZF9zb3VyY2UudHJpbSgpKSBwYXlsb2FkLnJvYWRfbG9hZF9zb3VyY2UgPSBmb3JtLnJvYWRfbG9hZF9zb3VyY2UudHJpbSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICBwYXlsb2FkLm5hbWUgPSBmb3JtLm5hbWUudHJpbSgpO1xuICAgIH1cbiAgICAvLyDnlLvpnaLjgaflhYjjgavopovjgos6IG1pbiDjga8gbWF4IOOCiOOCiuWwj+OBleOBj++8iOOCteODvOODkOODvOOBriA0MjIg44Go5ZCM44GY5p2h5Lu277yJXG4gICAgY29uc3QgZWZmZWN0aXZlID0gKGtleSkgPT4gKHBheWxvYWRba2V5XSAhPT0gdW5kZWZpbmVkID8gcGF5bG9hZFtrZXldIDogTnVtYmVyKFN0cmluZyhiYXNlW2tleV0pLnRyaW0oKSkpO1xuICAgIGZvciAoY29uc3QgW21pbktleSwgbWF4S2V5LCBsYWJlbF0gb2YgW1xuICAgICAgWydtaW5fYWNjZWxfb3BlbmluZ19wY3QnLCAnbWF4X2FjY2VsX29wZW5pbmdfcGN0JywgJ+OCouOCr+OCu+ODqyddLFxuICAgICAgWydtaW5fYnJha2Vfb3BlbmluZ19wY3QnLCAnbWF4X2JyYWtlX29wZW5pbmdfcGN0JywgJ+ODluODrOODvOOCrSddLFxuICAgIF0pIHtcbiAgICAgIGlmIChwYXlsb2FkW21pbktleV0gPT09IHVuZGVmaW5lZCAmJiBwYXlsb2FkW21heEtleV0gPT09IHVuZGVmaW5lZCkgY29udGludWU7XG4gICAgICBjb25zdCBtbiA9IGVmZmVjdGl2ZShtaW5LZXkpLCBteCA9IGVmZmVjdGl2ZShtYXhLZXkpO1xuICAgICAgaWYgKE51bWJlci5pc0Zpbml0ZShtbikgJiYgTnVtYmVyLmlzRmluaXRlKG14KSAmJiBtbiA+PSBteCkge1xuICAgICAgICB3aW5kb3cuc2hvd1RvYXN0KGAke2xhYmVsfSBtYXgg44GvICR7bGFiZWx9IG1pbu+8iCR7bW59Je+8ieOCiOOCiuWkp+OBjeOBj+OBl+OBpuOBj+OBoOOBleOBhGAsICdlcnJvcicpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChiYWQubGVuZ3RoKSB7IHdpbmRvdy5zaG93VG9hc3QoYOaVsOWApOOBqOOBl+OBpuiqreOCgeOBquOBhOashOOBjOOBguOCiuOBvuOBmTogJHtiYWQubWFwKGsgPT4gbGFiZWxPZltrXSA/PyBrKS5qb2luKCfjgIEnKX1cXG7mrKHjgavjgZnjgovjgZPjgag6IOaVsOWtl+OBoOOBkeOBp+WFpeWKm+OBl+ebtOOBl+OBpuOBj+OBoOOBleOBhOOAgmAsICdlcnJvcicpOyByZXR1cm47IH1cbiAgICBhd2FpdCBvblNhdmUocGF5bG9hZCk7XG4gIH1cblxuICAvLyDkv53lrZjlvozvvIhpbml0aWFsIOOBjOabtOaWsOOBleOCjOOBn+OBqOOBje+8ieOBq+OAgeODleOCqeODvOODoOOBruOAjOWFg+OBruWApOOAjeOBqOa4rOWumua4iOOBv+OBruWNsOOBjOWPpOOBj+OBquOCieOBquOBhOOCiOOBhuOAgeimquOBjCBrZXkg44Gn5L2c44KK55u044GZXG4gIGNvbnN0IGZpZWxkID0gKGxhYmVsLCBrZXksIG9wdHMgPSB7fSkgPT4gKFxuICAgIDxJbnB1dCBrZXk9e2tleX0gbGFiZWw9e2xhYmVsfSB2YWx1ZT17U3RyaW5nKGZvcm1ba2V5XSl9IG9uQ2hhbmdlPXt2ID0+IHNldChrZXksIHYpfSB0eXBlPVwidGV4dFwiIG1vbm89e29wdHMubW9ubyA/PyB0cnVlfSB3aWR0aD1cIjEwMCVcIiAvPlxuICApO1xuICBjb25zdCBncmlkMiA9IHsgZGlzcGxheTogJ2dyaWQnLCBncmlkVGVtcGxhdGVDb2x1bW5zOiAnMWZyIDFmcicsIGdhcDogOCB9O1xuICBjb25zdCBib3hTdHlsZSA9IHsgcGFkZGluZzogJzEycHggMTRweCcsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogOCwgbWluSGVpZ2h0OiAwLCBtaW5XaWR0aDogMCB9O1xuXG4gIGNvbnN0IG1pbkFjY2VsT2sgPSAhIWluaXRpYWw/Lm1pbl9hY2NlbF9tZWFzdXJlZDtcbiAgY29uc3QgbWluQnJha2VPayA9ICEhaW5pdGlhbD8ubWluX2JyYWtlX21lYXN1cmVkO1xuICBjb25zdCBmZiA9IGluaXRpYWw/LmZlZWRmb3J3YXJkID8/IHt9O1xuICBjb25zdCByZWFkb25seVJvdyA9IChsYWJlbCwgdmFsdWUsIHRpdGxlKSA9PiAoXG4gICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGp1c3RpZnlDb250ZW50OiAnc3BhY2UtYmV0d2VlbicsIGdhcDogMTIsIGZvbnRTaXplOiAxMywgY29sb3I6IElOS19TT0ZULCBtaW5XaWR0aDogMCB9fT5cbiAgICAgIDxzcGFuIHN0eWxlPXt7IGZsZXhTaHJpbms6IDAgfX0+e2xhYmVsfTwvc3Bhbj5cbiAgICAgIDxzcGFuIHRpdGxlPXt0aXRsZSA/PyBTdHJpbmcodmFsdWUpfSBzdHlsZT17eyBjb2xvcjogSU5LLCBmb250RmFtaWx5OiBcIidKZXRCcmFpbnMgTW9ubycsIG1vbm9zcGFjZVwiLCBvdmVyZmxvdzogJ2hpZGRlbicsIHRleHRPdmVyZmxvdzogJ2VsbGlwc2lzJywgd2hpdGVTcGFjZTogJ25vd3JhcCcsIG1pbldpZHRoOiAwIH19Pnt2YWx1ZX08L3NwYW4+XG4gICAgPC9kaXY+XG4gICk7XG4gIGNvbnN0IGZtdFZhbCA9IHYgPT4gKHYgPT0gbnVsbCA/ICfigJQnIDogU3RyaW5nKHYpKTtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiAxMCwgaGVpZ2h0OiAnMTAwJScsIG1pbkhlaWdodDogMCB9fT5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxMiwgZmxleFNocmluazogMCB9fT5cbiAgICAgICAgPEJ0biBvbkNsaWNrPXtvbkNhbmNlbH0+4oaQIOS4gOimp+OBq+aIu+OCizwvQnRuPlxuICAgICAgICA8SDI+e2lzRWRpdCA/IGDou4rjga7nt6jpm4Y6ICR7aW5pdGlhbC5uYW1lfWAgOiAn5paw6KaP5L2c5oiQJ308L0gyPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgICAgZmxleDogMSwgbWluSGVpZ2h0OiAwLCBkaXNwbGF5OiAnZ3JpZCcsIGdhcDogMTIsIGFsaWduQ29udGVudDogJ3N0YXJ0JyxcbiAgICAgICAgZ3JpZFRlbXBsYXRlQ29sdW1uczogaXNFZGl0ID8gJ3JlcGVhdCgzLCBtaW5tYXgoMCwgMWZyKSknIDogJ3JlcGVhdCgyLCBtaW5tYXgoMCwgMWZyKSknLFxuICAgICAgICBncmlkVGVtcGxhdGVSb3dzOiBpc0VkaXQgPyAncmVwZWF0KDIsIG1pbm1heCgwLCAxZnIpKScgOiAnYXV0bycsXG4gICAgICB9fT5cbiAgICAgICAgPEJveCBsYWJlbD1cIuWfuuacrFwiIHN0eWxlPXtib3hTdHlsZX0+XG4gICAgICAgICAge2ZpZWxkKCflkI3liY0nLCAnbmFtZScsIHsgbW9ubzogZmFsc2UgfSl9XG4gICAgICAgICAgPGRpdiBzdHlsZT17Z3JpZDJ9PntWRUhJQ0xFX0JBU0lDX0ZJRUxEUy5tYXAoKFtrLCBsYWJlbF0pID0+IGZpZWxkKGxhYmVsLCBrKSl9PC9kaXY+XG4gICAgICAgIDwvQm94PlxuXG4gICAgICAgIDxCb3ggbGFiZWw9e2lzRWRpdCA/ICfjg5rjg4Djg6sgbWlu44O7bWF4JyA6ICfjg5rjg4Djg6sgbWF4J30gc3R5bGU9e2JveFN0eWxlfT5cbiAgICAgICAgICB7aXNFZGl0ICYmIChcbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDgsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBmb250U2l6ZTogMTMsIGNvbG9yOiBJTktfU09GVCB9fT5cbiAgICAgICAgICAgICAgPHNwYW4+44Ki44Kv44K744OrPC9zcGFuPnttaW5BY2NlbE9rID8gPFBpbGwgYWNjZW50PVwiUkVBRFlcIj7muKzlrprmuIjjgb88L1BpbGw+IDogPFBpbGwgYWNjZW50PVwiUEFVU0VEXCI+5pyq5ris5a6aPC9QaWxsPn1cbiAgICAgICAgICAgICAgPHNwYW4+44OW44Os44O844KtPC9zcGFuPnttaW5CcmFrZU9rID8gPFBpbGwgYWNjZW50PVwiUkVBRFlcIj7muKzlrprmuIjjgb88L1BpbGw+IDogPFBpbGwgYWNjZW50PVwiUEFVU0VEXCI+5pyq5ris5a6aPC9QaWxsPn1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICl9XG4gICAgICAgICAge2lzRWRpdCAmJiA8ZGl2IHN0eWxlPXtncmlkMn0+e1ZFSElDTEVfTUlOX0ZJRUxEUy5tYXAoKFtrLCBsYWJlbF0pID0+IGZpZWxkKGxhYmVsLCBrKSl9PC9kaXY+fVxuICAgICAgICAgIDxkaXYgc3R5bGU9e2dyaWQyfT57VkVISUNMRV9NQVhfRklFTERTLm1hcCgoW2ssIGxhYmVsXSkgPT4gZmllbGQobGFiZWwsIGspKX08L2Rpdj5cbiAgICAgICAgPC9Cb3g+XG5cbiAgICAgICAge2lzRWRpdCAmJiAoXG4gICAgICAgICAgPEJveCBsYWJlbD1cIuWBnOatouWIpOWumlwiIHN0eWxlPXtib3hTdHlsZX0+XG4gICAgICAgICAgICB7VkVISUNMRV9TVE9QX0ZJRUxEUy5tYXAoKFtrLCBsYWJlbF0pID0+IGZpZWxkKGxhYmVsLCBrKSl9XG4gICAgICAgICAgPC9Cb3g+XG4gICAgICAgICl9XG5cbiAgICAgICAge2lzRWRpdCAmJiAoXG4gICAgICAgICAgPEJveCBsYWJlbD1cIumBi+i7ouaMh+aomeeUqFwiIHN0eWxlPXtib3hTdHlsZX0+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXtncmlkMn0+e1ZFSElDTEVfUk9BRExPQURfRklFTERTLm1hcCgoW2ssIGxhYmVsXSkgPT4gZmllbGQobGFiZWwsIGspKX08L2Rpdj5cbiAgICAgICAgICAgIHtmaWVsZCgn6LWw6KGM5oq15oqX44Gu5Ye644Gp44GT44KNJywgJ3JvYWRfbG9hZF9zb3VyY2UnLCB7IG1vbm86IGZhbHNlIH0pfVxuICAgICAgICAgIDwvQm94PlxuICAgICAgICApfVxuXG4gICAgICAgIHtpc0VkaXQgJiYgKFxuICAgICAgICAgIDxCb3ggbGFiZWw9XCLlrabnv5Ljga7ntZDmnpzvvIjoqq3jgoDjgaDjgZHvvIlcIiBzdHlsZT17eyAuLi5ib3hTdHlsZSwgZ3JpZENvbHVtbjogJ3NwYW4gMicgfX0+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxMCwgYWxpZ25JdGVtczogJ2NlbnRlcicgfX0+XG4gICAgICAgICAgICAgIHtpbml0aWFsLmxlYXJuZWQgPyA8UGlsbCBhY2NlbnQ9XCJSRUFEWVwiPuWtpue/kua4iOOBvzwvUGlsbD4gOiA8UGlsbD7mnKrlrabnv5I8L1BpbGw+fVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICB7cmVhZG9ubHlSb3coJ+Wtpue/kuaXpeaZgicsIGluaXRpYWwubGVhcm5lZF9hdCA/IG5ldyBEYXRlKGluaXRpYWwubGVhcm5lZF9hdCkudG9Mb2NhbGVTdHJpbmcoJ2phLUpQJykgOiAn4oCUJyl9XG4gICAgICAgICAgICB7cmVhZG9ubHlSb3coJ+S9v+OBo+OBpuOBhOOCi+ODouODh+ODqycsIGluaXRpYWwubW9kZWxfcGF0aCA/PyAn4oCUJyl9XG4gICAgICAgICAgICB7cmVhZG9ubHlSb3coJ+OCr+ODquODvOODl+i7iumAnyBba20vaF0nLCBmbXRWYWwoZmYuY3JlZXBfc3BlZWRfa21oKSl9XG4gICAgICAgICAgICB7cmVhZG9ubHlSb3coJ+WBnOi7iuS/neaMgeOBrumWi+W6piBbJV3vvIhtaW4g44GL44KJ44Gu6YeP77yJJywgZm10VmFsKGZmLnN0b3BfYnJha2Vfb2Zmc2V0X3BjdCkpfVxuICAgICAgICAgIDwvQm94PlxuICAgICAgICApfVxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDEyLCBqdXN0aWZ5Q29udGVudDogJ2ZsZXgtZW5kJywgZmxleFNocmluazogMCB9fT5cbiAgICAgICAge2lzRWRpdCAmJiA8QnRuIGRhbmdlciBvbkNsaWNrPXtvbkRlbGV0ZX0+5YmK6ZmkPC9CdG4+fVxuICAgICAgICA8QnRuIG9uQ2xpY2s9e29uQ2FuY2VsfT57aXNFZGl0ID8gJ+S4gOimp+OBq+aIu+OCiycgOiAn44Kt44Oj44Oz44K744OrJ308L0J0bj5cbiAgICAgICAgPEJ0biBwcmltYXJ5IGJpZyBvbkNsaWNrPXtoYW5kbGVTYXZlfT57aXNFZGl0ID8gJ+S/neWtmCcgOiAn5L2c5oiQJ308L0J0bj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufVxuXG53aW5kb3cuUHJvZmlsZXNTY3JlZW4gPSBQcm9maWxlc1NjcmVlbjtcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7OzswQkFDQSx1S0FBQUEsQ0FBQSxFQUFBQyxDQUFBLEVBQUFDLENBQUEsd0JBQUFDLE1BQUEsR0FBQUEsTUFBQSxPQUFBQyxDQUFBLEdBQUFGLENBQUEsQ0FBQUcsUUFBQSxrQkFBQUMsQ0FBQSxHQUFBSixDQUFBLENBQUFLLFdBQUEsOEJBQUFDLEVBQUFOLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsUUFBQUMsQ0FBQSxHQUFBTCxDQUFBLElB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
