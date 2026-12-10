// 自動生成: js/screens/calibration.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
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
// ── キャリブレーション: ペダルの min（触れた位置）と max（開度上限）を測る ──────────
// 開度は「原点 0%・9500 pulse = 100%」で固定。
//   開始 ＝ 対話ジョブを始める（初期化 → コマンド待ち。最初の API 呼び出しで始まる）
//   ジョグ ＝ POST /drive/calib/jog（pulse 指定。1 pulse ≒ 0.01%・10 pulse ≒ 0.1%・100 pulse ≒ 1%・1000 pulse ≒ 10%。ボタンの表示はキリの良い値で、実際は 9500 pulse = 100% なので少し大きい（10 は 10.5%）。キャリブレーション中は max を超えて 99% まで動かせる）
//   ここを min として保存 ＝ POST /drive/calib/save-min ／ ここを max として保存 ＝ POST /drive/calib/save-max
//   終了 ＝ POST /drive/stop（原点へ戻って待機に戻る）

var PULSE_FULL_UI = 9500;
function AxisMinPanel(_ref) {
  var label = _ref.label,
    axisId = _ref.axisId,
    openingPct = _ref.openingPct,
    pos = _ref.pos,
    minPct = _ref.minPct,
    measured = _ref.measured,
    maxPct = _ref.maxPct,
    onJog = _ref.onJog,
    onSaveMin = _ref.onSaveMin,
    onSaveMax = _ref.onSaveMax,
    enabled = _ref.enabled,
    selected = _ref.selected,
    onSelect = _ref.onSelect;
  var _window = window,
    INK = _window.INK,
    INK_SOFT = _window.INK_SOFT,
    INK_MUTE = _window.INK_MUTE,
    PAPER = _window.PAPER,
    HATCH = _window.HATCH,
    Btn = _window.Btn,
    Pill = _window.Pill,
    AxisPanel = _window.AxisPanel,
    JogRow = _window.JogRow;
  var dis = !enabled;
  var minPos = minPct != null ? Math.round(minPct / 100 * PULSE_FULL_UI) : null;
  var maxPos = maxPct != null ? Math.round(maxPct / 100 * PULSE_FULL_UI) : null;
  return /*#__PURE__*/React.createElement(AxisPanel, {
    label: label,
    axisId: axisId,
    selected: selected,
    enabled: enabled,
    onSelect: onSelect
  }, /*#__PURE__*/React.createElement(JogRow, {
    axisId: axisId,
    currentPos: pos,
    onJog: onJog,
    disabled: dis,
    labels: ['0.01', '0.1', '1', '10'],
    displayValue: openingPct == null ? '—' : openingPct.toFixed(2),
    unit: "% (\u958B\u5EA6)",
    minPos: minPos,
    maxPos: maxPos
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 10,
      color: INK_SOFT,
      marginBottom: 3
    }
  }, /*#__PURE__*/React.createElement("span", null, "0 %"), /*#__PURE__*/React.createElement("span", null, "100 %")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10,
      border: "1px solid ".concat(HATCH),
      position: 'relative',
      background: PAPER,
      borderRadius: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: "".concat(Math.max(0, Math.min(100, openingPct !== null && openingPct !== void 0 ? openingPct : 0)), "%"),
      background: '#c8922a',
      opacity: 0.9
    }
  }), minPct != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -2,
      bottom: -2,
      left: "".concat(Math.max(0, Math.min(100, minPct)), "%"),
      width: 2,
      background: '#68d468'
    }
  }), maxPct != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -2,
      bottom: -2,
      left: "".concat(Math.max(0, Math.min(100, maxPct)), "%"),
      width: 2,
      background: '#e0607a'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      flexWrap: 'wrap',
      fontSize: 12,
      color: INK_SOFT
    }
  }, /*#__PURE__*/React.createElement("span", null, "\u4FDD\u5B58\u6E08\u307F min ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: INK
    }
  }, minPct == null ? '—' : "".concat(minPct, " %"))), /*#__PURE__*/React.createElement("span", null, "max ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: INK
    }
  }, maxPct == null ? '—' : "".concat(maxPct, " %"))), measured ? /*#__PURE__*/React.createElement(Pill, {
    accent: "READY",
    style: {
      fontSize: 12
    }
  }, "\u6E2C\u5B9A\u6E08\u307F") : /*#__PURE__*/React.createElement(Pill, {
    accent: "PAUSED",
    style: {
      fontSize: 12
    }
  }, "\u672A\u6E2C\u5B9A\uFF08\u4EEE\u5024\uFF09")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    big: true,
    disabled: dis,
    style: {
      flex: 1,
      justifyContent: 'center',
      borderColor: '#2a6c2a',
      color: '#54bc54'
    },
    onClick: function onClick() {
      return onSaveMin(axisId);
    }
  }, "\u3053\u3053\u3092 min \u3068\u3057\u3066\u4FDD\u5B58"), /*#__PURE__*/React.createElement(Btn, {
    big: true,
    disabled: dis,
    style: {
      flex: 1,
      justifyContent: 'center',
      borderColor: '#943050',
      color: '#e0607a'
    },
    onClick: function onClick() {
      return onSaveMax(axisId);
    }
  }, "\u3053\u3053\u3092 max \u3068\u3057\u3066\u4FDD\u5B58")));
}
function CalibrationScreen() {
  var _realtimeData$job, _job$interactive_stat, _st$accel_pulse, _st$brake_pulse, _ref2, _profile$min_accel_op, _ref3, _profile$min_brake_op, _ref4, _profile$max_accel_op, _ref5, _profile$max_brake_op, _window$JOB_KIND_LABE, _window$JOB_KIND_LABE2, _profile$name;
  var _React = React,
    useState = _React.useState,
    useEffect = _React.useEffect,
    useContext = _React.useContext,
    useRef = _React.useRef;
  var _useContext = useContext(window.AppContext),
    apiFetch = _useContext.apiFetch,
    activeProfileId = _useContext.activeProfileId,
    setNav = _useContext.setNav,
    setNavLock = _useContext.setNavLock,
    robotState = _useContext.robotState,
    realtimeData = _useContext.realtimeData;
  var _window2 = window,
    Box = _window2.Box,
    Btn = _window2.Btn,
    Note = _window2.Note,
    ValidationPopup = _window2.ValidationPopup,
    ConfirmStopPopup = _window2.ConfirmStopPopup,
    INK = _window2.INK,
    INK_SOFT = _window2.INK_SOFT,
    INK_MUTE = _window2.INK_MUTE;
  var _useState = useState(null),
    _useState2 = _slicedToArray(_useState, 2),
    profile = _useState2[0],
    setProfile = _useState2[1];
  var _useState3 = useState({
      accel: 0,
      brake: 0
    }),
    _useState4 = _slicedToArray(_useState3, 2),
    pos = _useState4[0],
    setPos = _useState4[1]; // ジョグの応答の実位置 [pulse]
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    popup = _useState6[0],
    setPopup = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    starting = _useState8[0],
    setStarting = _useState8[1];
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    confirmStart = _useState0[0],
    setConfirmStart = _useState0[1];
  var _useState1 = useState(false),
    _useState10 = _slicedToArray(_useState1, 2),
    confirmEnd = _useState10[0],
    setConfirmEnd = _useState10[1];
  var _useState11 = useState('brake'),
    _useState12 = _slicedToArray(_useState11, 2),
    selectedAxis = _useState12[0],
    setSelectedAxis = _useState12[1]; // キー操作の対象（Tab・パネルのクリックで切替）

  var job = (_realtimeData$job = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.job) !== null && _realtimeData$job !== void 0 ? _realtimeData$job : null;
  var isCalibJob = (job === null || job === void 0 ? void 0 : job.kind) === 'interactive' && (job === null || job === void 0 ? void 0 : job.purpose) === 'calib';
  var started = robotState === 'CALIBRATING' && isCalibJob;
  var st = isCalibJob ? (_job$interactive_stat = job.interactive_status) !== null && _job$interactive_stat !== void 0 ? _job$interactive_stat : null : null; // accel_pct・brake_pct・accel_pulse・min_*_pct …
  var otherJob = !!job && !isCalibJob;
  var canStart = robotState === 'READY' && !!activeProfileId && !starting;
  function loadProfile() {
    return _loadProfile.apply(this, arguments);
  }
  function _loadProfile() {
    _loadProfile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var p;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (activeProfileId) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            _context.n = 2;
            return apiFetch('GET', "/api/v1/profiles/".concat(activeProfileId));
          case 2:
            p = _context.v;
            if (p) setProfile(p);
          case 3:
            return _context.a(2);
        }
      }, _callee);
    }));
    return _loadProfile.apply(this, arguments);
  }
  useEffect(function () {
    if (!activeProfileId) {
      setPopup('no_profile');
      return;
    }
    loadProfile();
  }, []);

  // 開始〜終了のあいだ他ページへの離脱をロック（開始処理中も含む）
  useEffect(function () {
    setNavLock(started || starting || isCalibJob);
    return function () {
      return setNavLock(false);
    };
  }, [started, starting, isCalibJob]);
  useEffect(function () {
    if (started) setStarting(false);
  }, [started]);
  useEffect(function () {
    if (!isCalibJob && !starting) setPos({
      accel: 0,
      brake: 0
    });
  }, [isCalibJob]);
  function handleStart() {
    return _handleStart.apply(this, arguments);
  }
  function _handleStart() {
    _handleStart = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var _r$position;
      var r;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            setConfirmStart(false);
            setStarting(true);
            // 対話ジョブは最初の calib API 呼び出しで始まる。「原点へ」は始めるときの無害な呼び出し（初期化の直後は原点にいる）
            _context2.n = 1;
            return apiFetch('POST', '/api/v1/drive/calib/home', {
              axis: 'brake'
            });
          case 1:
            r = _context2.v;
            if (r) {
              _context2.n = 2;
              break;
            }
            setStarting(false);
            return _context2.a(2);
          case 2:
            setPos({
              accel: 0,
              brake: (_r$position = r.position) !== null && _r$position !== void 0 ? _r$position : 0
            });
            window.showToast('キャリブレーションを開始しました', 'success');
            loadProfile();
          case 3:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return _handleStart.apply(this, arguments);
  }
  function handleEnd() {
    return _handleEnd.apply(this, arguments);
  }
  function _handleEnd() {
    _handleEnd = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var r;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            setConfirmEnd(false);
            _context3.n = 1;
            return apiFetch('POST', '/api/v1/drive/stop');
          case 1:
            r = _context3.v;
            if (r) {
              window.showToast('終了処理中です（原点へ戻って待機に戻ります）', 'success');
              loadProfile();
            }
          case 2:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return _handleEnd.apply(this, arguments);
  }
  function handleJog(_x, _x2) {
    return _handleJog.apply(this, arguments);
  }
  function _handleJog() {
    _handleJog = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(axisId, step) {
      var r;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.n = 1;
            return apiFetch('POST', '/api/v1/drive/calib/jog', {
              axis: axisId,
              step: step
            });
          case 1:
            r = _context4.v;
            if (r) {
              _context4.n = 2;
              break;
            }
            return _context4.a(2);
          case 2:
            setPos(function (p) {
              var _r$position2;
              return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, axisId, (_r$position2 = r.position) !== null && _r$position2 !== void 0 ? _r$position2 : p[axisId]));
            });
          case 3:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return _handleJog.apply(this, arguments);
  }
  function handleHome() {
    return _handleHome.apply(this, arguments);
  }
  function _handleHome() {
    _handleHome = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var r;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            _context5.n = 1;
            return apiFetch('POST', '/api/v1/drive/calib/home', {
              axis: 'brake'
            });
          case 1:
            r = _context5.v;
            if (r) {
              _context5.n = 2;
              break;
            }
            return _context5.a(2);
          case 2:
            setPos({
              accel: 0,
              brake: 0
            });
            window.showToast('両軸を原点へ戻しました', 'success');
          case 3:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    return _handleHome.apply(this, arguments);
  }
  function handleSaveMin(_x3) {
    return _handleSaveMin.apply(this, arguments);
  }
  function _handleSaveMin() {
    _handleSaveMin = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(axisId) {
      var r, name;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _context6.n = 1;
            return apiFetch('POST', '/api/v1/drive/calib/save-min', {
              axis: axisId
            });
          case 1:
            r = _context6.v;
            if (r) {
              _context6.n = 2;
              break;
            }
            return _context6.a(2);
          case 2:
            name = axisId === 'brake' ? 'ブレーキ' : 'アクセル';
            window.showToast("".concat(name, "\u306E min \u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F").concat(r.message ? "\n".concat(r.message) : ''), 'success');
            loadProfile();
          case 3:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    return _handleSaveMin.apply(this, arguments);
  }
  function handleSaveMax(_x4) {
    return _handleSaveMax.apply(this, arguments);
  }
  function _handleSaveMax() {
    _handleSaveMax = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(axisId) {
      var r, name;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            _context7.n = 1;
            return apiFetch('POST', '/api/v1/drive/calib/save-max', {
              axis: axisId
            });
          case 1:
            r = _context7.v;
            if (r) {
              _context7.n = 2;
              break;
            }
            return _context7.a(2);
          case 2:
            name = axisId === 'brake' ? 'ブレーキ' : 'アクセル';
            window.showToast("".concat(name, "\u306E max \u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F").concat(r.message ? "\n".concat(r.message) : ''), 'success');
            loadProfile();
          case 3:
            return _context7.a(2);
        }
      }, _callee7);
    }));
    return _handleSaveMax.apply(this, arguments);
  }
  var _window3 = window,
    useJogKeys = _window3.useJogKeys;
  useJogKeys({
    enabled: started && !confirmStart && !confirmEnd && !popup,
    selectedAxis: selectedAxis,
    setSelectedAxis: setSelectedAxis,
    onJog: handleJog
  });
  var pctOf = function pctOf(stKey, posKey) {
    if (st && st[stKey] != null) return st[stKey];
    return pos[posKey] != null ? pos[posKey] / PULSE_FULL_UI * 100 : null;
  };
  var accelPct = started ? pctOf('accel_pct', 'accel') : null;
  var brakePct = started ? pctOf('brake_pct', 'brake') : null;
  var accelPulse = (_st$accel_pulse = st === null || st === void 0 ? void 0 : st.accel_pulse) !== null && _st$accel_pulse !== void 0 ? _st$accel_pulse : pos.accel;
  var brakePulse = (_st$brake_pulse = st === null || st === void 0 ? void 0 : st.brake_pulse) !== null && _st$brake_pulse !== void 0 ? _st$brake_pulse : pos.brake;
  var minAccel = (_ref2 = (_profile$min_accel_op = profile === null || profile === void 0 ? void 0 : profile.min_accel_opening_pct) !== null && _profile$min_accel_op !== void 0 ? _profile$min_accel_op : st === null || st === void 0 ? void 0 : st.min_accel_pct) !== null && _ref2 !== void 0 ? _ref2 : null;
  var minBrake = (_ref3 = (_profile$min_brake_op = profile === null || profile === void 0 ? void 0 : profile.min_brake_opening_pct) !== null && _profile$min_brake_op !== void 0 ? _profile$min_brake_op : st === null || st === void 0 ? void 0 : st.min_brake_pct) !== null && _ref3 !== void 0 ? _ref3 : null;
  var maxAccel = (_ref4 = (_profile$max_accel_op = profile === null || profile === void 0 ? void 0 : profile.max_accel_opening_pct) !== null && _profile$max_accel_op !== void 0 ? _profile$max_accel_op : st === null || st === void 0 ? void 0 : st.max_accel_pct) !== null && _ref4 !== void 0 ? _ref4 : null;
  var maxBrake = (_ref5 = (_profile$max_brake_op = profile === null || profile === void 0 ? void 0 : profile.max_brake_opening_pct) !== null && _profile$max_brake_op !== void 0 ? _profile$max_brake_op : st === null || st === void 0 ? void 0 : st.max_brake_pct) !== null && _ref5 !== void 0 ? _ref5 : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      flex: 1,
      minHeight: 0
    }
  }, popup === 'no_profile' && /*#__PURE__*/React.createElement(ValidationPopup, {
    message: "\u8ECA\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044",
    actionLabel: "\u8ECA\u4E21\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u3078",
    onAction: function onAction() {
      return setNav('profiles');
    }
  }), !started && !starting && otherJob && /*#__PURE__*/React.createElement(Note, null, "\u5225\u306E\u30B8\u30E7\u30D6\uFF08", (_window$JOB_KIND_LABE = (_window$JOB_KIND_LABE2 = window.JOB_KIND_LABEL) === null || _window$JOB_KIND_LABE2 === void 0 ? void 0 : _window$JOB_KIND_LABE2[job.kind]) !== null && _window$JOB_KIND_LABE !== void 0 ? _window$JOB_KIND_LABE : job.kind, "\uFF09\u304C\u5B9F\u884C\u4E2D\u3067\u3059\u3002\u7D42\u308F\u3063\u3066\u304B\u3089\u958B\u59CB\u3057\u3066\u304F\u3060\u3055\u3044\u3002"), !started && !starting && !otherJob && robotState !== 'READY' && /*#__PURE__*/React.createElement(Note, null, "\u4ECA\u306F\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\uFF08\u73FE\u5728: ", robotState, "\uFF09\u3002\u5F85\u6A5F\uFF08READY\uFF09\u306B\u623B\u3063\u3066\u304B\u3089\u958B\u59CB\u3057\u3066\u304F\u3060\u3055\u3044\u3002"), !started && starting && /*#__PURE__*/React.createElement(Note, null, "\u958B\u59CB\u3057\u3066\u3044\u307E\u3059\uFF08\u521D\u671F\u5316\u30FB\u539F\u70B9\u5FA9\u5E30\u306B\u6570\u5341\u79D2\u304B\u304B\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\uFF09\u2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(AxisMinPanel, {
    label: "\u30D6\u30EC\u30FC\u30AD",
    axisId: "brake",
    openingPct: brakePct,
    pos: brakePulse,
    minPct: minBrake,
    measured: !!(profile !== null && profile !== void 0 && profile.min_brake_measured),
    maxPct: maxBrake,
    onJog: handleJog,
    onSaveMin: handleSaveMin,
    onSaveMax: handleSaveMax,
    enabled: started,
    selected: selectedAxis === 'brake',
    onSelect: setSelectedAxis
  }), /*#__PURE__*/React.createElement(AxisMinPanel, {
    label: "\u30A2\u30AF\u30BB\u30EB",
    axisId: "accel",
    openingPct: accelPct,
    pos: accelPulse,
    minPct: minAccel,
    measured: !!(profile !== null && profile !== void 0 && profile.min_accel_measured),
    maxPct: maxAccel,
    onJog: handleJog,
    onSaveMin: handleSaveMin,
    onSaveMax: handleSaveMax,
    enabled: started,
    selected: selectedAxis === 'accel',
    onSelect: setSelectedAxis
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      fontSize: 13,
      color: INK_SOFT
    }
  }, /*#__PURE__*/React.createElement("span", null, "\u8ECA: ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: INK
    }
  }, (_profile$name = profile === null || profile === void 0 ? void 0 : profile.name) !== null && _profile$name !== void 0 ? _profile$name : '—')), /*#__PURE__*/React.createElement("span", null, "\u30D6\u30EC\u30FC\u30AD min ", profile !== null && profile !== void 0 && profile.min_brake_measured ? '測定済み' : '未測定'), /*#__PURE__*/React.createElement("span", null, "\u30A2\u30AF\u30BB\u30EB min ", profile !== null && profile !== void 0 && profile.min_accel_measured ? '測定済み' : '未測定'), /*#__PURE__*/React.createElement(Btn, {
    onClick: handleHome,
    disabled: !started
  }, "\u4E21\u8EF8\u3092\u539F\u70B9\u3078"), (profile === null || profile === void 0 ? void 0 : profile.min_accel_measured) && (profile === null || profile === void 0 ? void 0 : profile.min_brake_measured) && /*#__PURE__*/React.createElement(Btn, {
    onClick: function onClick() {
      return setNav('learning');
    }
  }, "\u5B66\u7FD2\u904B\u8EE2\u3078")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 30%',
      display: 'flex'
    }
  }, started ? /*#__PURE__*/React.createElement(Btn, {
    danger: true,
    big: true,
    style: {
      flex: 1
    },
    onClick: function onClick() {
      return setConfirmEnd(true);
    }
  }, "\u7D42\u4E86") : /*#__PURE__*/React.createElement(Btn, {
    big: true,
    disabled: !canStart,
    style: {
      flex: 1,
      borderColor: '#3c8c3c',
      background: '#0e220e',
      color: '#68d468'
    },
    onClick: function onClick() {
      if (canStart) setConfirmStart(true);
    }
  }, "\u958B\u59CB"))), confirmStart && /*#__PURE__*/React.createElement(ConfirmStopPopup, {
    message: "\u958B\u59CB\u3057\u307E\u3059\u304B\uFF1F\uFF08\u30DA\u30C0\u30EB\u304C\u52D5\u304D\u307E\u3059\uFF09",
    onYes: handleStart,
    onNo: function onNo() {
      return setConfirmStart(false);
    }
  }), confirmEnd && /*#__PURE__*/React.createElement(ConfirmStopPopup, {
    message: "\u30AD\u30E3\u30EA\u30D6\u30EC\u30FC\u30B7\u30E7\u30F3\u3092\u7D42\u4E86\u3057\u307E\u3059\u304B\uFF1F",
    onYes: handleEnd,
    onNo: function onNo() {
      return setConfirmEnd(false);
    }
  }));
}
window.CalibrationScreen = CalibrationScreen;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl9zbGljZWRUb0FycmF5IiwiX2FycmF5V2l0aEhvbGVzIiwiX2l0ZXJhYmxlVG9BcnJheUxpbWl0IiwiX3Vuc3VwcG9ydGVkSXRlcmFibGVUb0FycmF5IiwiX25vbkl0ZXJhYmxlUmVzdCIsIl9hcnJheUxpa2VUb0FycmF5IiwidG9TdHJpbmciLCJzbGljZSIsImNvbnN0cnVjdG9yIiwibmFtZSIsIkFycmF5IiwiZnJvbSIsInRlc3QiLCJuZXh0IiwicHVzaCIsImlzQXJyYXkiLCJQVUxTRV9GVUxMX1VJIiwiQXhpc01pblBhbmVsIiwiX3JlZiIsImxhYmVsIiwiYXhpc0lkIiwib3BlbmluZ1BjdCIsInBvcyIsIm1pblBjdCIsIm1lYXN1cmVkIiwibWF4UGN0Iiwib25Kb2ciLCJvblNhdmVNaW4iLCJvblNhdmVNYXgiLCJlbmFibGVkIiwic2VsZWN0ZWQiLCJvblNlbGVjdCIsIl93aW5kb3ciLCJ3aW5kb3ciLCJJTksiLCJJTktfU09GVCIsIklOS19NVVRFIiwiUEFQRVIiLCJIQVRDSCIsIkJ0biIsIlBpbGwiLCJBeGlzUGFuZWwiLCJKb2dSb3ciLCJkaXMiLCJtaW5Qb3MiLCJNYXRoIiwicm91bmQiLCJtYXhQb3MiLCJSZWFjdCIsImNyZWF0ZUVsZW1lbnQiLCJjdXJyZW50UG9zIiwiZGlzYWJsZWQiLCJsYWJlbHMiLCJkaXNwbGF5VmFsdWUiLCJ0b0ZpeGVkIiwidW5pdCIsInN0eWxlIiwiZGlzcGxheSIsImp1c3RpZnlDb250ZW50IiwiZm9udFNpemUiLCJjb2xvciIsIm1hcmdpbkJvdHRvbSIsImhlaWdodCIsImJvcmRlciIsImNvbmNhdCIsInBvc2l0aW9uIiwiYmFja2dyb3VuZCIsImJvcmRlclJhZGl1cyIsImxlZnQiLCJ0b3AiLCJib3R0b20iLCJ3aWR0aCIsIm1heCIsIm1pbiIsIm9wYWNpdHkiLCJnYXAiLCJhbGlnbkl0ZW1zIiwiZmxleFdyYXAiLCJhY2NlbnQiLCJiaWciLCJmbGV4IiwiYm9yZGVyQ29sb3IiLCJvbkNsaWNrIiwiQ2FsaWJyYXRpb25TY3JlZW4iLCJfcmVhbHRpbWVEYXRhJGpvYiIsIl9qb2IkaW50ZXJhY3RpdmVfc3RhdCIsIl9zdCRhY2NlbF9wdWxzZSIsIl9zdCRicmFrZV9wdWxzZSIsIl9yZWYyIiwiX3Byb2ZpbGUkbWluX2FjY2VsX29wIiwiX3JlZjMiLCJfcHJvZmlsZSRtaW5fYnJha2Vfb3AiLCJfcmVmNCIsIl9wcm9maWxlJG1heF9hY2NlbF9vcCIsIl9yZWY1IiwiX3Byb2ZpbGUkbWF4X2JyYWtlX29wIiwiX3dpbmRvdyRKT0JfS0lORF9MQUJFIiwiX3dpbmRvdyRKT0JfS0lORF9MQUJFMiIsIl9wcm9maWxlJG5hbWUiLCJfUmVhY3QiLCJ1c2VTdGF0ZSIsInVzZUVmZmVjdCIsInVzZUNvbnRleHQiLCJ1c2VSZWYiLCJfdXNlQ29udGV4dCIsIkFwcENvbnRleHQiLCJhcGlGZXRjaCIsImFjdGl2ZVByb2ZpbGVJZCIsInNldE5hdiIsInNldE5hdkxvY2siLCJyb2JvdFN0YXRlIiwicmVhbHRpbWVEYXRhIiwiX3dpbmRvdzIiLCJCb3giLCJOb3RlIiwiVmFsaWRhdGlvblBvcHVwIiwiQ29uZmlybVN0b3BQb3B1cCIsIl91c2VTdGF0ZSIsIl91c2VTdGF0ZTIiLCJwcm9maWxlIiwic2V0UHJvZmlsZSIsIl91c2VTdGF0ZTMiLCJhY2NlbCIsImJyYWtlIiwiX3VzZVN0YXRlNCIsInNldFBvcyIsIl91c2VTdGF0ZTUiLCJfdXNlU3RhdGU2IiwicG9wdXAiLCJzZXRQb3B1cCIsIl91c2VTdGF0ZTciLCJfdXNlU3RhdGU4Iiwic3RhcnRpbmciLCJzZXRTdGFydGluZyIsIl91c2VTdGF0ZTkiLCJfdXNlU3RhdGUwIiwiY29uZmlybVN0YXJ0Iiwic2V0Q29uZmlybVN0YXJ0IiwiX3VzZVN0YXRlMSIsIl91c2VTdGF0ZTEwIiwiY29uZmlybUVuZCIsInNldENvbmZpcm1FbmQiLCJfdXNlU3RhdGUxMSIsIl91c2VTdGF0ZTEyIiwic2VsZWN0ZWRBeGlzIiwic2V0U2VsZWN0ZWRBeGlzIiwiam9iIiwiaXNDYWxpYkpvYiIsImtpbmQiLCJwdXJwb3NlIiwic3RhcnRlZCIsInN0IiwiaW50ZXJhY3RpdmVfc3RhdHVzIiwib3RoZXJKb2IiLCJjYW5TdGFydCIsImxvYWRQcm9maWxlIiwiX2xvYWRQcm9maWxlIiwiX2NhbGxlZSIsIl9jb250ZXh0IiwiaGFuZGxlU3RhcnQiLCJfaGFuZGxlU3RhcnQiLCJfY2FsbGVlMiIsIl9yJHBvc2l0aW9uIiwiX2NvbnRleHQyIiwiYXhpcyIsInNob3dUb2FzdCIsImhhbmRsZUVuZCIsIl9oYW5kbGVFbmQiLCJfY2FsbGVlMyIsIl9jb250ZXh0MyIsImhhbmRsZUpvZyIsIl94IiwiX3gyIiwiX2hhbmRsZUpvZyIsIl9jYWxsZWU0Iiwic3RlcCIsIl9jb250ZXh0NCIsIl9yJHBvc2l0aW9uMiIsIl9vYmplY3RTcHJlYWQiLCJfZGVmaW5lUHJvcGVydHkiLCJoYW5kbGVIb21lIiwiX2hhbmRsZUhvbWUiLCJfY2FsbGVlNSIsIl9jb250ZXh0NSIsImhhbmRsZVNhdmVNaW4iLCJfeDMiLCJfaGFuZGxlU2F2ZU1pbiIsIl9jYWxsZWU2IiwiX2NvbnRleHQ2IiwibWVzc2FnZSIsImhhbmRsZVNhdmVNYXgiLCJfeDQiLCJfaGFuZGxlU2F2ZU1heCIsIl9jYWxsZWU3IiwiX2NvbnRleHQ3IiwiX3dpbmRvdzMiLCJ1c2VKb2dLZXlzIiwicGN0T2YiLCJzdEtleSIsInBvc0tleSIsImFjY2VsUGN0IiwiYnJha2VQY3QiLCJhY2NlbFB1bHNlIiwiYWNjZWxfcHVsc2UiLCJicmFrZVB1bHNlIiwiYnJha2VfcHVsc2UiLCJtaW5BY2NlbCIsIm1pbl9hY2NlbF9vcGVuaW5nX3BjdCIsIm1pbl9hY2NlbF9wY3QiLCJtaW5CcmFrZSIsIm1pbl9icmFrZV9vcGVuaW5nX3BjdCIsIm1pbl9icmFrZV9wY3QiLCJtYXhBY2NlbCIsIm1heF9hY2NlbF9vcGVuaW5nX3BjdCIsIm1heF9hY2NlbF9wY3QiLCJtYXhCcmFrZSIsIm1heF9icmFrZV9vcGVuaW5nX3BjdCIsIm1heF9icmFrZV9wY3QiLCJmbGV4RGlyZWN0aW9uIiwibWluSGVpZ2h0IiwiYWN0aW9uTGFiZWwiLCJvbkFjdGlvbiIsIkpPQl9LSU5EX0xBQkVMIiwibWluX2JyYWtlX21lYXN1cmVkIiwibWluX2FjY2VsX21lYXN1cmVkIiwiZGFuZ2VyIiwib25ZZXMiLCJvbk5vIl0sInNvdXJjZXMiOlsiL3N0YXRpYy9qcy9zY3JlZW5zL2NhbGlicmF0aW9uLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIOKUgOKUgCDjgq3jg6Pjg6rjg5bjg6zjg7zjgrfjg6fjg7M6IOODmuODgOODq+OBriBtaW7vvIjop6bjgozjgZ/kvY3nva7vvInjgaggbWF477yI6ZaL5bqm5LiK6ZmQ77yJ44KS5ris44KLIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8g6ZaL5bqm44Gv44CM5Y6f54K5IDAl44O7OTUwMCBwdWxzZSA9IDEwMCXjgI3jgaflm7rlrprjgIJcbi8vICAg6ZaL5aeLIO+8nSDlr77oqbHjgrjjg6fjg5bjgpLlp4vjgoHjgovvvIjliJ3mnJ/ljJYg4oaSIOOCs+ODnuODs+ODieW+heOBoeOAguacgOWIneOBriBBUEkg5ZG844Gz5Ye644GX44Gn5aeL44G+44KL77yJXG4vLyAgIOOCuOODp+OCsCDvvJ0gUE9TVCAvZHJpdmUvY2FsaWIvam9n77yIcHVsc2Ug5oyH5a6a44CCMSBwdWxzZSDiiZIgMC4wMSXjg7sxMCBwdWxzZSDiiZIgMC4xJeODuzEwMCBwdWxzZSDiiZIgMSXjg7sxMDAwIHB1bHNlIOKJkiAxMCXjgILjg5zjgr/jg7Pjga7ooajnpLrjga/jgq3jg6rjga7oia/jgYTlgKTjgafjgIHlrp/pmpvjga8gOTUwMCBwdWxzZSA9IDEwMCUg44Gq44Gu44Gn5bCR44GX5aSn44GN44GE77yIMTAg44GvIDEwLjUl77yJ44CC44Kt44Oj44Oq44OW44Os44O844K344On44Oz5Lit44GvIG1heCDjgpLotoXjgYjjgaYgOTklIOOBvuOBp+WLleOBi+OBm+OCi++8iVxuLy8gICDjgZPjgZPjgpIgbWluIOOBqOOBl+OBpuS/neWtmCDvvJ0gUE9TVCAvZHJpdmUvY2FsaWIvc2F2ZS1taW4g77yPIOOBk+OBk+OCkiBtYXgg44Go44GX44Gm5L+d5a2YIO+8nSBQT1NUIC9kcml2ZS9jYWxpYi9zYXZlLW1heFxuLy8gICDntYLkuoYg77ydIFBPU1QgL2RyaXZlL3N0b3DvvIjljp/ngrnjgbjmiLvjgaPjgablvoXmqZ/jgavmiLvjgovvvIlcblxuY29uc3QgUFVMU0VfRlVMTF9VSSA9IDk1MDA7XG5cbmZ1bmN0aW9uIEF4aXNNaW5QYW5lbCh7IGxhYmVsLCBheGlzSWQsIG9wZW5pbmdQY3QsIHBvcywgbWluUGN0LCBtZWFzdXJlZCwgbWF4UGN0LCBvbkpvZywgb25TYXZlTWluLCBvblNhdmVNYXgsIGVuYWJsZWQsIHNlbGVjdGVkLCBvblNlbGVjdCB9KSB7XG4gIGNvbnN0IHsgSU5LLCBJTktfU09GVCwgSU5LX01VVEUsIFBBUEVSLCBIQVRDSCwgQnRuLCBQaWxsLCBBeGlzUGFuZWwsIEpvZ1JvdyB9ID0gd2luZG93O1xuICBjb25zdCBkaXMgPSAhZW5hYmxlZDtcbiAgY29uc3QgbWluUG9zID0gbWluUGN0ICE9IG51bGwgPyBNYXRoLnJvdW5kKG1pblBjdCAvIDEwMCAqIFBVTFNFX0ZVTExfVUkpIDogbnVsbDtcbiAgY29uc3QgbWF4UG9zID0gbWF4UGN0ICE9IG51bGwgPyBNYXRoLnJvdW5kKG1heFBjdCAvIDEwMCAqIFBVTFNFX0ZVTExfVUkpIDogbnVsbDtcbiAgcmV0dXJuIChcbiAgICA8QXhpc1BhbmVsIGxhYmVsPXtsYWJlbH0gYXhpc0lkPXtheGlzSWR9IHNlbGVjdGVkPXtzZWxlY3RlZH0gZW5hYmxlZD17ZW5hYmxlZH0gb25TZWxlY3Q9e29uU2VsZWN0fT5cbiAgICAgIDxKb2dSb3cgYXhpc0lkPXtheGlzSWR9IGN1cnJlbnRQb3M9e3Bvc30gb25Kb2c9e29uSm9nfSBkaXNhYmxlZD17ZGlzfVxuICAgICAgICAgICAgICBsYWJlbHM9e1snMC4wMScsICcwLjEnLCAnMScsICcxMCddfSBkaXNwbGF5VmFsdWU9e29wZW5pbmdQY3QgPT0gbnVsbCA/ICfigJQnIDogb3BlbmluZ1BjdC50b0ZpeGVkKDIpfSB1bml0PVwiJSAo6ZaL5bqmKVwiIG1pblBvcz17bWluUG9zfSBtYXhQb3M9e21heFBvc30gLz5cblxuICAgICAgey8qIOmWi+W6puODkOODvO+8iDDjgJwxMDAl77yJ44CC5L+d5a2Y5riI44G/IG1pbu+8iOe3ke+8ieODu21heO+8iOi1pO+8ieOBruS9jee9ruOBq+WNsCAqL31cbiAgICAgIDxkaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBqdXN0aWZ5Q29udGVudDogJ3NwYWNlLWJldHdlZW4nLCBmb250U2l6ZTogMTAsIGNvbG9yOiBJTktfU09GVCwgbWFyZ2luQm90dG9tOiAzIH19PlxuICAgICAgICAgIDxzcGFuPjAgJTwvc3Bhbj48c3Bhbj4xMDAgJTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgaGVpZ2h0OiAxMCwgYm9yZGVyOiBgMXB4IHNvbGlkICR7SEFUQ0h9YCwgcG9zaXRpb246ICdyZWxhdGl2ZScsIGJhY2tncm91bmQ6IFBBUEVSLCBib3JkZXJSYWRpdXM6IDIgfX0+XG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBwb3NpdGlvbjogJ2Fic29sdXRlJywgbGVmdDogMCwgdG9wOiAwLCBib3R0b206IDAsIHdpZHRoOiBgJHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIG9wZW5pbmdQY3QgPz8gMCkpfSVgLCBiYWNrZ3JvdW5kOiAnI2M4OTIyYScsIG9wYWNpdHk6IDAuOSB9fSAvPlxuICAgICAgICAgIHttaW5QY3QgIT0gbnVsbCAmJiA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCB0b3A6IC0yLCBib3R0b206IC0yLCBsZWZ0OiBgJHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIG1pblBjdCkpfSVgLCB3aWR0aDogMiwgYmFja2dyb3VuZDogJyM2OGQ0NjgnIH19IC8+fVxuICAgICAgICAgIHttYXhQY3QgIT0gbnVsbCAmJiA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCB0b3A6IC0yLCBib3R0b206IC0yLCBsZWZ0OiBgJHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIG1heFBjdCkpfSVgLCB3aWR0aDogMiwgYmFja2dyb3VuZDogJyNlMDYwN2EnIH19IC8+fVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxMCwgYWxpZ25JdGVtczogJ2NlbnRlcicsIGZsZXhXcmFwOiAnd3JhcCcsIGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZUIH19PlxuICAgICAgICA8c3Bhbj7kv53lrZjmuIjjgb8gbWluIDxiIHN0eWxlPXt7IGNvbG9yOiBJTksgfX0+e21pblBjdCA9PSBudWxsID8gJ+KAlCcgOiBgJHttaW5QY3R9ICVgfTwvYj48L3NwYW4+XG4gICAgICAgIDxzcGFuPm1heCA8YiBzdHlsZT17eyBjb2xvcjogSU5LIH19PnttYXhQY3QgPT0gbnVsbCA/ICfigJQnIDogYCR7bWF4UGN0fSAlYH08L2I+PC9zcGFuPlxuICAgICAgICB7bWVhc3VyZWQgPyA8UGlsbCBhY2NlbnQ9XCJSRUFEWVwiIHN0eWxlPXt7IGZvbnRTaXplOiAxMiB9fT7muKzlrprmuIjjgb88L1BpbGw+IDogPFBpbGwgYWNjZW50PVwiUEFVU0VEXCIgc3R5bGU9e3sgZm9udFNpemU6IDEyIH19Puacqua4rOWumu+8iOS7ruWApO+8iTwvUGlsbD59XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDggfX0+XG4gICAgICAgIDxCdG4gYmlnIGRpc2FibGVkPXtkaXN9IHN0eWxlPXt7IGZsZXg6IDEsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJywgYm9yZGVyQ29sb3I6ICcjMmE2YzJhJywgY29sb3I6ICcjNTRiYzU0JyB9fVxuICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IG9uU2F2ZU1pbihheGlzSWQpfT5cbiAgICAgICAgICDjgZPjgZPjgpIgbWluIOOBqOOBl+OBpuS/neWtmFxuICAgICAgICA8L0J0bj5cbiAgICAgICAgPEJ0biBiaWcgZGlzYWJsZWQ9e2Rpc30gc3R5bGU9e3sgZmxleDogMSwganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLCBib3JkZXJDb2xvcjogJyM5NDMwNTAnLCBjb2xvcjogJyNlMDYwN2EnIH19XG4gICAgICAgICAgICAgb25DbGljaz17KCkgPT4gb25TYXZlTWF4KGF4aXNJZCl9PlxuICAgICAgICAgIOOBk+OBk+OCkiBtYXgg44Go44GX44Gm5L+d5a2YXG4gICAgICAgIDwvQnRuPlxuICAgICAgPC9kaXY+XG4gICAgPC9BeGlzUGFuZWw+XG4gICk7XG59XG5cbmZ1bmN0aW9uIENhbGlicmF0aW9uU2NyZWVuKCkge1xuICBjb25zdCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QsIHVzZUNvbnRleHQsIHVzZVJlZiB9ID0gUmVhY3Q7XG4gIGNvbnN0IHsgYXBpRmV0Y2gsIGFjdGl2ZVByb2ZpbGVJZCwgc2V0TmF2LCBzZXROYXZMb2NrLCByb2JvdFN0YXRlLCByZWFsdGltZURhdGEgfSA9IHVzZUNvbnRleHQod2luZG93LkFwcENvbnRleHQpO1xuICBjb25zdCB7IEJveCwgQnRuLCBOb3RlLCBWYWxpZGF0aW9uUG9wdXAsIENvbmZpcm1TdG9wUG9wdXAsIElOSywgSU5LX1NPRlQsIElOS19NVVRFIH0gPSB3aW5kb3c7XG5cbiAgY29uc3QgW3Byb2ZpbGUsIHNldFByb2ZpbGVdID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IFtwb3MsIHNldFBvc10gPSB1c2VTdGF0ZSh7IGFjY2VsOiAwLCBicmFrZTogMCB9KTsgICAgICAgICAgLy8g44K444On44Kw44Gu5b+c562U44Gu5a6f5L2N572uIFtwdWxzZV1cbiAgY29uc3QgW3BvcHVwLCBzZXRQb3B1cF0gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgW3N0YXJ0aW5nLCBzZXRTdGFydGluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtjb25maXJtU3RhcnQsIHNldENvbmZpcm1TdGFydF0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtjb25maXJtRW5kLCBzZXRDb25maXJtRW5kXSA9IHVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgW3NlbGVjdGVkQXhpcywgc2V0U2VsZWN0ZWRBeGlzXSA9IHVzZVN0YXRlKCdicmFrZScpOyAgICAgICAgLy8g44Kt44O85pON5L2c44Gu5a++6LGh77yIVGFi44O744OR44ON44Or44Gu44Kv44Oq44OD44Kv44Gn5YiH5pu/77yJXG5cbiAgY29uc3Qgam9iID0gcmVhbHRpbWVEYXRhPy5qb2IgPz8gbnVsbDtcbiAgY29uc3QgaXNDYWxpYkpvYiA9IGpvYj8ua2luZCA9PT0gJ2ludGVyYWN0aXZlJyAmJiBqb2I/LnB1cnBvc2UgPT09ICdjYWxpYic7XG4gIGNvbnN0IHN0YXJ0ZWQgPSByb2JvdFN0YXRlID09PSAnQ0FMSUJSQVRJTkcnICYmIGlzQ2FsaWJKb2I7XG4gIGNvbnN0IHN0ID0gaXNDYWxpYkpvYiA/IChqb2IuaW50ZXJhY3RpdmVfc3RhdHVzID8/IG51bGwpIDogbnVsbDsgICAvLyBhY2NlbF9wY3Tjg7ticmFrZV9wY3Tjg7thY2NlbF9wdWxzZeODu21pbl8qX3BjdCDigKZcbiAgY29uc3Qgb3RoZXJKb2IgPSAhIWpvYiAmJiAhaXNDYWxpYkpvYjtcbiAgY29uc3QgY2FuU3RhcnQgPSByb2JvdFN0YXRlID09PSAnUkVBRFknICYmICEhYWN0aXZlUHJvZmlsZUlkICYmICFzdGFydGluZztcblxuICBhc3luYyBmdW5jdGlvbiBsb2FkUHJvZmlsZSgpIHtcbiAgICBpZiAoIWFjdGl2ZVByb2ZpbGVJZCkgcmV0dXJuO1xuICAgIGNvbnN0IHAgPSBhd2FpdCBhcGlGZXRjaCgnR0VUJywgYC9hcGkvdjEvcHJvZmlsZXMvJHthY3RpdmVQcm9maWxlSWR9YCk7XG4gICAgaWYgKHApIHNldFByb2ZpbGUocCk7XG4gIH1cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIWFjdGl2ZVByb2ZpbGVJZCkgeyBzZXRQb3B1cCgnbm9fcHJvZmlsZScpOyByZXR1cm47IH1cbiAgICBsb2FkUHJvZmlsZSgpO1xuICB9LCBbXSk7XG5cbiAgLy8g6ZaL5aeL44Cc57WC5LqG44Gu44GC44GE44Gg5LuW44Oa44O844K444G444Gu6Zui6ISx44KS44Ot44OD44Kv77yI6ZaL5aeL5Yem55CG5Lit44KC5ZCr44KA77yJXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgc2V0TmF2TG9jayhzdGFydGVkIHx8IHN0YXJ0aW5nIHx8IGlzQ2FsaWJKb2IpO1xuICAgIHJldHVybiAoKSA9PiBzZXROYXZMb2NrKGZhbHNlKTtcbiAgfSwgW3N0YXJ0ZWQsIHN0YXJ0aW5nLCBpc0NhbGliSm9iXSk7XG4gIHVzZUVmZmVjdCgoKSA9PiB7IGlmIChzdGFydGVkKSBzZXRTdGFydGluZyhmYWxzZSk7IH0sIFtzdGFydGVkXSk7XG4gIHVzZUVmZmVjdCgoKSA9PiB7IGlmICghaXNDYWxpYkpvYiAmJiAhc3RhcnRpbmcpIHNldFBvcyh7IGFjY2VsOiAwLCBicmFrZTogMCB9KTsgfSwgW2lzQ2FsaWJKb2JdKTtcblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVTdGFydCgpIHtcbiAgICBzZXRDb25maXJtU3RhcnQoZmFsc2UpO1xuICAgIHNldFN0YXJ0aW5nKHRydWUpO1xuICAgIC8vIOWvvuipseOCuOODp+ODluOBr+acgOWIneOBriBjYWxpYiBBUEkg5ZG844Gz5Ye644GX44Gn5aeL44G+44KL44CC44CM5Y6f54K544G444CN44Gv5aeL44KB44KL44Go44GN44Gu54Sh5a6z44Gq5ZG844Gz5Ye644GX77yI5Yid5pyf5YyW44Gu55u05b6M44Gv5Y6f54K544Gr44GE44KL77yJXG4gICAgY29uc3QgciA9IGF3YWl0IGFwaUZldGNoKCdQT1NUJywgJy9hcGkvdjEvZHJpdmUvY2FsaWIvaG9tZScsIHsgYXhpczogJ2JyYWtlJyB9KTtcbiAgICBpZiAoIXIpIHsgc2V0U3RhcnRpbmcoZmFsc2UpOyByZXR1cm47IH1cbiAgICBzZXRQb3MoeyBhY2NlbDogMCwgYnJha2U6IHIucG9zaXRpb24gPz8gMCB9KTtcbiAgICB3aW5kb3cuc2hvd1RvYXN0KCfjgq3jg6Pjg6rjg5bjg6zjg7zjgrfjg6fjg7PjgpLplovlp4vjgZfjgb7jgZfjgZ8nLCAnc3VjY2VzcycpO1xuICAgIGxvYWRQcm9maWxlKCk7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVFbmQoKSB7XG4gICAgc2V0Q29uZmlybUVuZChmYWxzZSk7XG4gICAgY29uc3QgciA9IGF3YWl0IGFwaUZldGNoKCdQT1NUJywgJy9hcGkvdjEvZHJpdmUvc3RvcCcpO1xuICAgIGlmIChyKSB7IHdpbmRvdy5zaG93VG9hc3QoJ+e1guS6huWHpueQhuS4reOBp+OBme+8iOWOn+eCueOBuOaIu+OBo+OBpuW+heapn+OBq+aIu+OCiuOBvuOBme+8iScsICdzdWNjZXNzJyk7IGxvYWRQcm9maWxlKCk7IH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGhhbmRsZUpvZyhheGlzSWQsIHN0ZXApIHtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9kcml2ZS9jYWxpYi9qb2cnLCB7IGF4aXM6IGF4aXNJZCwgc3RlcCB9KTtcbiAgICBpZiAoIXIpIHJldHVybjtcbiAgICBzZXRQb3MocCA9PiAoeyAuLi5wLCBbYXhpc0lkXTogci5wb3NpdGlvbiA/PyBwW2F4aXNJZF0gfSkpO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlSG9tZSgpIHtcbiAgICAvLyBBUEkg44Gv6Lu444KS6YG444G544Gq44GE77yI5Lih6Lu444GM5Y6f54K544G45oi744KL77yJXG4gICAgY29uc3QgciA9IGF3YWl0IGFwaUZldGNoKCdQT1NUJywgJy9hcGkvdjEvZHJpdmUvY2FsaWIvaG9tZScsIHsgYXhpczogJ2JyYWtlJyB9KTtcbiAgICBpZiAoIXIpIHJldHVybjtcbiAgICBzZXRQb3MoeyBhY2NlbDogMCwgYnJha2U6IDAgfSk7XG4gICAgd2luZG93LnNob3dUb2FzdCgn5Lih6Lu444KS5Y6f54K544G45oi744GX44G+44GX44GfJywgJ3N1Y2Nlc3MnKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGhhbmRsZVNhdmVNaW4oYXhpc0lkKSB7XG4gICAgY29uc3QgciA9IGF3YWl0IGFwaUZldGNoKCdQT1NUJywgJy9hcGkvdjEvZHJpdmUvY2FsaWIvc2F2ZS1taW4nLCB7IGF4aXM6IGF4aXNJZCB9KTtcbiAgICBpZiAoIXIpIHJldHVybjtcbiAgICBjb25zdCBuYW1lID0gYXhpc0lkID09PSAnYnJha2UnID8gJ+ODluODrOODvOOCrScgOiAn44Ki44Kv44K744OrJztcbiAgICB3aW5kb3cuc2hvd1RvYXN0KGAke25hbWV944GuIG1pbiDjgpLkv53lrZjjgZfjgb7jgZfjgZ8ke3IubWVzc2FnZSA/IGBcXG4ke3IubWVzc2FnZX1gIDogJyd9YCwgJ3N1Y2Nlc3MnKTtcbiAgICBsb2FkUHJvZmlsZSgpO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlU2F2ZU1heChheGlzSWQpIHtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9kcml2ZS9jYWxpYi9zYXZlLW1heCcsIHsgYXhpczogYXhpc0lkIH0pO1xuICAgIGlmICghcikgcmV0dXJuO1xuICAgIGNvbnN0IG5hbWUgPSBheGlzSWQgPT09ICdicmFrZScgPyAn44OW44Os44O844KtJyA6ICfjgqLjgq/jgrvjg6snO1xuICAgIHdpbmRvdy5zaG93VG9hc3QoYCR7bmFtZX3jga4gbWF4IOOCkuS/neWtmOOBl+OBvuOBl+OBnyR7ci5tZXNzYWdlID8gYFxcbiR7ci5tZXNzYWdlfWAgOiAnJ31gLCAnc3VjY2VzcycpO1xuICAgIGxvYWRQcm9maWxlKCk7XG4gIH1cblxuICBjb25zdCB7IHVzZUpvZ0tleXMgfSA9IHdpbmRvdztcbiAgdXNlSm9nS2V5cyh7XG4gICAgZW5hYmxlZDogc3RhcnRlZCAmJiAhY29uZmlybVN0YXJ0ICYmICFjb25maXJtRW5kICYmICFwb3B1cCxcbiAgICBzZWxlY3RlZEF4aXMsIHNldFNlbGVjdGVkQXhpcyxcbiAgICBvbkpvZzogaGFuZGxlSm9nLFxuICB9KTtcblxuICBjb25zdCBwY3RPZiA9IChzdEtleSwgcG9zS2V5KSA9PiB7XG4gICAgaWYgKHN0ICYmIHN0W3N0S2V5XSAhPSBudWxsKSByZXR1cm4gc3Rbc3RLZXldO1xuICAgIHJldHVybiBwb3NbcG9zS2V5XSAhPSBudWxsID8gcG9zW3Bvc0tleV0gLyBQVUxTRV9GVUxMX1VJICogMTAwIDogbnVsbDtcbiAgfTtcbiAgY29uc3QgYWNjZWxQY3QgPSBzdGFydGVkID8gcGN0T2YoJ2FjY2VsX3BjdCcsICdhY2NlbCcpIDogbnVsbDtcbiAgY29uc3QgYnJha2VQY3QgPSBzdGFydGVkID8gcGN0T2YoJ2JyYWtlX3BjdCcsICdicmFrZScpIDogbnVsbDtcbiAgY29uc3QgYWNjZWxQdWxzZSA9IHN0Py5hY2NlbF9wdWxzZSA/PyBwb3MuYWNjZWw7XG4gIGNvbnN0IGJyYWtlUHVsc2UgPSBzdD8uYnJha2VfcHVsc2UgPz8gcG9zLmJyYWtlO1xuICBjb25zdCBtaW5BY2NlbCA9IHByb2ZpbGU/Lm1pbl9hY2NlbF9vcGVuaW5nX3BjdCA/PyBzdD8ubWluX2FjY2VsX3BjdCA/PyBudWxsO1xuICBjb25zdCBtaW5CcmFrZSA9IHByb2ZpbGU/Lm1pbl9icmFrZV9vcGVuaW5nX3BjdCA/PyBzdD8ubWluX2JyYWtlX3BjdCA/PyBudWxsO1xuICBjb25zdCBtYXhBY2NlbCA9IHByb2ZpbGU/Lm1heF9hY2NlbF9vcGVuaW5nX3BjdCA/PyBzdD8ubWF4X2FjY2VsX3BjdCA/PyBudWxsO1xuICBjb25zdCBtYXhCcmFrZSA9IHByb2ZpbGU/Lm1heF9icmFrZV9vcGVuaW5nX3BjdCA/PyBzdD8ubWF4X2JyYWtlX3BjdCA/PyBudWxsO1xuXG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBwb3NpdGlvbjogJ3JlbGF0aXZlJywgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA4LCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG5cbiAgICAgIHtwb3B1cCA9PT0gJ25vX3Byb2ZpbGUnICYmIChcbiAgICAgICAgPFZhbGlkYXRpb25Qb3B1cCBtZXNzYWdlPVwi6LuK44KS6YG45oqe44GX44Gm44GP44Gg44GV44GEXCIgYWN0aW9uTGFiZWw9XCLou4rkuKHjg5fjg63jg5XjgqHjgqTjg6vjgbhcIiBvbkFjdGlvbj17KCkgPT4gc2V0TmF2KCdwcm9maWxlcycpfSAvPlxuICAgICAgKX1cblxuICAgICAgeyFzdGFydGVkICYmICFzdGFydGluZyAmJiBvdGhlckpvYiAmJiAoXG4gICAgICAgIDxOb3RlPuWIpeOBruOCuOODp+ODlu+8iHt3aW5kb3cuSk9CX0tJTkRfTEFCRUw/Lltqb2Iua2luZF0gPz8gam9iLmtpbmR977yJ44GM5a6f6KGM5Lit44Gn44GZ44CC57WC44KP44Gj44Gm44GL44KJ6ZaL5aeL44GX44Gm44GP44Gg44GV44GE44CCPC9Ob3RlPlxuICAgICAgKX1cbiAgICAgIHshc3RhcnRlZCAmJiAhc3RhcnRpbmcgJiYgIW90aGVySm9iICYmIHJvYm90U3RhdGUgIT09ICdSRUFEWScgJiYgKFxuICAgICAgICA8Tm90ZT7ku4rjga/plovlp4vjgafjgY3jgb7jgZvjgpPvvIjnj77lnKg6IHtyb2JvdFN0YXRlfe+8ieOAguW+heapn++8iFJFQURZ77yJ44Gr5oi744Gj44Gm44GL44KJ6ZaL5aeL44GX44Gm44GP44Gg44GV44GE44CCPC9Ob3RlPlxuICAgICAgKX1cbiAgICAgIHshc3RhcnRlZCAmJiBzdGFydGluZyAmJiA8Tm90ZT7plovlp4vjgZfjgabjgYTjgb7jgZnvvIjliJ3mnJ/ljJbjg7vljp/ngrnlvqnluLDjgavmlbDljYHnp5LjgYvjgYvjgovjgZPjgajjgYzjgYLjgorjgb7jgZnvvInigKY8L05vdGU+fVxuXG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxMCwgZmxleDogMSwgbWluSGVpZ2h0OiAwIH19PlxuICAgICAgICA8QXhpc01pblBhbmVsXG4gICAgICAgICAgbGFiZWw9XCLjg5bjg6zjg7zjgq1cIiBheGlzSWQ9XCJicmFrZVwiIG9wZW5pbmdQY3Q9e2JyYWtlUGN0fSBwb3M9e2JyYWtlUHVsc2V9XG4gICAgICAgICAgbWluUGN0PXttaW5CcmFrZX0gbWVhc3VyZWQ9eyEhcHJvZmlsZT8ubWluX2JyYWtlX21lYXN1cmVkfSBtYXhQY3Q9e21heEJyYWtlfVxuICAgICAgICAgIG9uSm9nPXtoYW5kbGVKb2d9IG9uU2F2ZU1pbj17aGFuZGxlU2F2ZU1pbn0gb25TYXZlTWF4PXtoYW5kbGVTYXZlTWF4fVxuICAgICAgICAgIGVuYWJsZWQ9e3N0YXJ0ZWR9IHNlbGVjdGVkPXtzZWxlY3RlZEF4aXMgPT09ICdicmFrZSd9IG9uU2VsZWN0PXtzZXRTZWxlY3RlZEF4aXN9XG4gICAgICAgIC8+XG4gICAgICAgIDxBeGlzTWluUGFuZWxcbiAgICAgICAgICBsYWJlbD1cIuOCouOCr+OCu+ODq1wiIGF4aXNJZD1cImFjY2VsXCIgb3BlbmluZ1BjdD17YWNjZWxQY3R9IHBvcz17YWNjZWxQdWxzZX1cbiAgICAgICAgICBtaW5QY3Q9e21pbkFjY2VsfSBtZWFzdXJlZD17ISFwcm9maWxlPy5taW5fYWNjZWxfbWVhc3VyZWR9IG1heFBjdD17bWF4QWNjZWx9XG4gICAgICAgICAgb25Kb2c9e2hhbmRsZUpvZ30gb25TYXZlTWluPXtoYW5kbGVTYXZlTWlufSBvblNhdmVNYXg9e2hhbmRsZVNhdmVNYXh9XG4gICAgICAgICAgZW5hYmxlZD17c3RhcnRlZH0gc2VsZWN0ZWQ9e3NlbGVjdGVkQXhpcyA9PT0gJ2FjY2VsJ30gb25TZWxlY3Q9e3NldFNlbGVjdGVkQXhpc31cbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxMCwgYWxpZ25JdGVtczogJ3N0cmV0Y2gnIH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGdhcDogMTIsIGZvbnRTaXplOiAxMywgY29sb3I6IElOS19TT0ZUIH19PlxuICAgICAgICAgIDxzcGFuPui7ijogPGIgc3R5bGU9e3sgY29sb3I6IElOSyB9fT57cHJvZmlsZT8ubmFtZSA/PyAn4oCUJ308L2I+PC9zcGFuPlxuICAgICAgICAgIDxzcGFuPuODluODrOODvOOCrSBtaW4ge3Byb2ZpbGU/Lm1pbl9icmFrZV9tZWFzdXJlZCA/ICfmuKzlrprmuIjjgb8nIDogJ+acqua4rOWumid9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuPuOCouOCr+OCu+ODqyBtaW4ge3Byb2ZpbGU/Lm1pbl9hY2NlbF9tZWFzdXJlZCA/ICfmuKzlrprmuIjjgb8nIDogJ+acqua4rOWumid9PC9zcGFuPlxuICAgICAgICAgIDxCdG4gb25DbGljaz17aGFuZGxlSG9tZX0gZGlzYWJsZWQ9eyFzdGFydGVkfT7kuKHou7jjgpLljp/ngrnjgbg8L0J0bj5cbiAgICAgICAgICB7cHJvZmlsZT8ubWluX2FjY2VsX21lYXN1cmVkICYmIHByb2ZpbGU/Lm1pbl9icmFrZV9tZWFzdXJlZCAmJiAoXG4gICAgICAgICAgICA8QnRuIG9uQ2xpY2s9eygpID0+IHNldE5hdignbGVhcm5pbmcnKX0+5a2m57+S6YGL6Lui44G4PC9CdG4+XG4gICAgICAgICAgKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZmxleDogJzAgMCAzMCUnLCBkaXNwbGF5OiAnZmxleCcgfX0+XG4gICAgICAgICAge3N0YXJ0ZWQgPyAoXG4gICAgICAgICAgICA8QnRuIGRhbmdlciBiaWcgc3R5bGU9e3sgZmxleDogMSB9fSBvbkNsaWNrPXsoKSA9PiBzZXRDb25maXJtRW5kKHRydWUpfT7ntYLkuoY8L0J0bj5cbiAgICAgICAgICApIDogKFxuICAgICAgICAgICAgPEJ0biBiaWcgZGlzYWJsZWQ9eyFjYW5TdGFydH0gc3R5bGU9e3sgZmxleDogMSwgYm9yZGVyQ29sb3I6ICcjM2M4YzNjJywgYmFja2dyb3VuZDogJyMwZTIyMGUnLCBjb2xvcjogJyM2OGQ0NjgnIH19XG4gICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHsgaWYgKGNhblN0YXJ0KSBzZXRDb25maXJtU3RhcnQodHJ1ZSk7IH19PumWi+WnizwvQnRuPlxuICAgICAgICAgICl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHtjb25maXJtU3RhcnQgJiYgKFxuICAgICAgICA8Q29uZmlybVN0b3BQb3B1cCBtZXNzYWdlPVwi6ZaL5aeL44GX44G+44GZ44GL77yf77yI44Oa44OA44Or44GM5YuV44GN44G+44GZ77yJXCIgb25ZZXM9e2hhbmRsZVN0YXJ0fSBvbk5vPXsoKSA9PiBzZXRDb25maXJtU3RhcnQoZmFsc2UpfSAvPlxuICAgICAgKX1cbiAgICAgIHtjb25maXJtRW5kICYmIChcbiAgICAgICAgPENvbmZpcm1TdG9wUG9wdXAgbWVzc2FnZT1cIuOCreODo+ODquODluODrOODvOOCt+ODp+ODs+OCkue1guS6huOBl+OBvuOBmeOBi++8n1wiIG9uWWVzPXtoYW5kbGVFbmR9IG9uTm89eygpID0+IHNldENvbmZpcm1FbmQoZmFsc2UpfSAvPlxuICAgICAgKX1cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxud2luZG93LkNhbGlicmF0aW9uU2NyZWVuID0gQ2FsaWJyYXRpb25TY3JlZW47XG4iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7OzBCQUNBLHVLQUFBQSxDQUFBLEVBQUFDLENBQUEsRUFBQUMsQ0FBQSx3QkFBQUMsTUFBQSxHQUFBQSxNQUFBLE9BQUFDLENBQUEsR0FBQUYsQ0FBQSxDQUFBRyxRQUFBLGtCQUFBQyxDQUFBLEdBQUFKLENBQUEsQ0FBQUssV0FBQSw4QkFBQUMsRUFBQU4sQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxRQUFBQyxDQUFBLEdBQUFMLENBQUEsSUFBQUEsQ0FBQSxDQUFBTSxTQUFBLFlBQUFDLFNBQUEsR0FBQVAsQ0FBQSxHQUFBTyxTQUFBLEVBQUFDLENBQUEsR0FBQUMsTUFBQSxDQUFBQyxNQUFBLENBQUFMLENBQUEsQ0FBQUMsU0FBQSxVQUFBSyxtQkFBQSxDQUFBSCxDQUFBLHVCQUFBVixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxRQUFBRSxDQUFBLEVBQUFDLENBQUEsRUFBQUcsQ0FBQSxFQUFBSSxDQUFBLE1BQUFDLENBQUEsR0FBQVgsQ0FBQSxRQUFBWSxDQUFBLE9BQUFDLENBQUEsS0FBQUYsQ0FBQSxLQUFBYixDQUFBLEtBQUFnQixDQUFBLEVBQUFwQixDQUFBLEVBQUFxQixDQUFBLEVBQUFDLENBQUEsRUFBQU4sQ0FBQSxFQUFBTSxDQUFBLENBQUFDLElBQUEsQ0FBQXZCLENBQUEsTUFBQXNCLENBQUEsV0FBQUEsRUFBQXJCLENBQUEsRUFBQUMsQ0FBQSxXQUFBTSxDQUFBLEdBQUFQLENBQUEsRUFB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
