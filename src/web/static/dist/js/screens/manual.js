// 自動生成: js/screens/manual.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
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
// ── Manual drive screen ───────────────────────────────────

function AxisJog(_ref) {
  var label = _ref.label,
    axisId = _ref.axisId,
    currentPos = _ref.currentPos,
    openingPct = _ref.openingPct,
    maxPct = _ref.maxPct,
    onJog = _ref.onJog,
    _ref$enabled = _ref.enabled,
    enabled = _ref$enabled === void 0 ? true : _ref$enabled,
    _ref$selected = _ref.selected,
    selected = _ref$selected === void 0 ? false : _ref$selected,
    onSelect = _ref.onSelect;
  var _window = window,
    INK = _window.INK,
    INK_SOFT = _window.INK_SOFT,
    PAPER = _window.PAPER,
    HATCH = _window.HATCH,
    Btn = _window.Btn;
  var _window2 = window,
    AxisPanel = _window2.AxisPanel,
    JogRow = _window2.JogRow;
  var dis = !enabled;
  return /*#__PURE__*/React.createElement(AxisPanel, {
    label: label,
    axisId: axisId,
    selected: selected,
    enabled: enabled,
    onSelect: onSelect
  }, /*#__PURE__*/React.createElement(JogRow, {
    axisId: axisId,
    currentPos: currentPos,
    onJog: onJog,
    disabled: dis,
    displayValue: currentPos == null ? '—' : openingPct.toFixed(2),
    unit: "% (\u958B\u5EA6)"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 10,
      color: INK_SOFT,
      marginBottom: 3,
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("span", null, "0 %"), /*#__PURE__*/React.createElement("span", null, "50"), /*#__PURE__*/React.createElement("span", null, "100 % (max ", maxPct !== null && maxPct !== void 0 ? maxPct : '—', ")")), /*#__PURE__*/React.createElement("div", {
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
      width: "".concat(openingPct, "%"),
      background: '#c8922a',
      opacity: 0.9
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      fontSize: 12,
      color: INK_SOFT,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\u958B\u5EA6 ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontFamily: 'inherit',
      color: INK
    }
  }, openingPct.toFixed(1), " %"))));
}

// ── スイッチ（スタート・P・N・D）: 押している間だけ押す ─────────────────
// 押しているスイッチは最大 1 つ（先に押した方が優先。先を離しても、後から押していた側は押されない）。
// 押している間は SWITCH_KEEPALIVE_MS ごとに「まだ押している」（down）を送り直す。ランナー側は
// 1.5 s 届かなければ離す。キーは u / i / o / p。
var SWITCHES = [{
  id: 'start',
  label: 'スタート',
  key: 'u'
}, {
  id: 'P',
  label: 'P',
  key: 'i'
}, {
  id: 'N',
  label: 'N',
  key: 'o'
}, {
  id: 'D',
  label: 'D',
  key: 'p'
}];
var SWITCH_KEEPALIVE_MS = 500;
function useManualSwitches(_ref2) {
  var enabled = _ref2.enabled,
    keysEnabled = _ref2.keysEnabled;
  var _React = React,
    useState = _React.useState,
    useEffect = _React.useEffect,
    useRef = _React.useRef;
  var _useState = useState(null),
    _useState2 = _slicedToArray(_useState, 2),
    pressed = _useState2[0],
    setPressed = _useState2[1];
  var pressedRef = useRef(null);
  var timerRef = useRef(null);
  var chainRef = useRef(Promise.resolve()); // 送る順番を保つ（down → up が入れ替わらない）
  var inflightRef = useRef(false);
  var latest = useRef({});
  latest.current = {
    enabled: enabled,
    keysEnabled: keysEnabled
  };
  function stopTimer() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }
  function clearPressed() {
    stopTimer();
    pressedRef.current = null;
    setPressed(null);
  }
  function send(button, action) {
    // 送る順番は守る。応答が NG（別のスイッチを押している等）なら押している状態を消す（トーストは apiFetch が出す）
    var job = chainRef.current.then(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            inflightRef.current = true;
            _context.p = 1;
            if (!(action === 'up')) {
              _context.n = 3;
              break;
            }
            _context.n = 2;
            return fetch('/api/v1/drive/manual/button', {
              method: 'POST',
              keepalive: true,
              headers: window.drvControlHeaders({
                'Content-Type': 'application/json'
              }),
              body: JSON.stringify({
                button: button,
                action: action
              })
            })["catch"](function () {});
          case 2:
            return _context.a(2);
          case 3:
            _context.n = 4;
            return window.apiFetch('POST', '/api/v1/drive/manual/button', {
              button: button,
              action: action
            });
          case 4:
            r = _context.v;
            if (!r && pressedRef.current === button) clearPressed();
          case 5:
            _context.p = 5;
            inflightRef.current = false;
            return _context.f(5);
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[1,, 5, 6]]);
    })));
    chainRef.current = job["catch"](function () {});
    return job;
  }
  function down(button) {
    var st = latest.current;
    if (window.__drvViewer || !st.enabled) return;
    if (pressedRef.current) return; // 画面側でも先押し優先
    pressedRef.current = button;
    setPressed(button);
    send(button, 'down');
    timerRef.current = setInterval(function () {
      if (pressedRef.current !== button || inflightRef.current) return;
      send(button, 'down');
    }, SWITCH_KEEPALIVE_MS);
  }
  function up(button) {
    if (!button || pressedRef.current !== button) return; // 押していないスイッチを離しても何もしない
    clearPressed();
    return send(button, 'up');
  }
  function releaseAll() {
    var b = pressedRef.current;
    if (b) return up(b);
    return Promise.resolve();
  }

  // 手動運転でなくなったら離す
  useEffect(function () {
    if (!enabled) releaseAll();
  }, [enabled]);

  // キー（u / i / o / p）。ペダルのキーと同じ除外条件。押したまま画面を離れる・隠す・フォーカスを失うと離す
  useEffect(function () {
    var keyToButton = function keyToButton(k) {
      return (SWITCHES.find(function (sw) {
        return sw.key === k;
      }) || {}).id;
    };
    function onKeyDown(e) {
      if (e.repeat) return; // キーリピートは無視（押し直しが要る）
      if (window.__drvViewer) return;
      if (!latest.current.keysEnabled) return;
      var tag = e.target && e.target.tagName || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var b = keyToButton(e.key.length === 1 ? e.key.toLowerCase() : e.key);
      if (!b) return;
      e.preventDefault();
      down(b);
    }
    function onKeyUp(e) {
      var b = keyToButton(e.key.length === 1 ? e.key.toLowerCase() : e.key);
      if (b) up(b);
    }
    function onHidden() {
      releaseAll();
    }
    function onVisibility() {
      if (document.hidden) releaseAll();
    }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onHidden);
    document.addEventListener('visibilitychange', onVisibility);
    return function () {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onHidden);
      document.removeEventListener('visibilitychange', onVisibility);
      releaseAll(); // 画面を離れる（unmount）
    };
  }, []);
  return {
    pressed: pressed,
    down: down,
    up: up
  };
}

// スイッチの枠。Btn はポインタのイベントを渡さないので、素の div を Btn と同じ見た目で作る。
function SwitchPanel(_ref4) {
  var enabled = _ref4.enabled,
    pressed = _ref4.pressed,
    down = _ref4.down,
    up = _ref4.up;
  var _window3 = window,
    Box = _window3.Box,
    INK = _window3.INK,
    INK_MUTE = _window3.INK_MUTE,
    PAPER_2 = _window3.PAPER_2,
    HATCH = _window3.HATCH;
  return /*#__PURE__*/React.createElement(Box, {
    label: "\u30B9\u30A4\u30C3\u30C1",
    style: {
      padding: '10px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      height: '100%'
    }
  }, SWITCHES.map(function (sw) {
    var on = pressed === sw.id;
    var dim = pressed != null && !on; // 押している間、残りは薄く
    return /*#__PURE__*/React.createElement("div", {
      key: sw.id,
      "data-switch": sw.id,
      onPointerDown: function onPointerDown(e) {
        if (!enabled) return;
        e.preventDefault();
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (err) {/* 無視 */}
        down(sw.id);
      },
      onPointerUp: function onPointerUp() {
        return up(sw.id);
      },
      onPointerCancel: function onPointerCancel() {
        return up(sw.id);
      },
      onLostPointerCapture: function onLostPointerCapture() {
        return up(sw.id);
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: "1.5px solid ".concat(on ? '#c8922a' : HATCH),
        borderRadius: 5,
        padding: '6px 10px',
        minWidth: 48,
        boxSizing: 'border-box',
        background: !enabled ? PAPER_2 : on ? '#3a2a0a' : PAPER_2,
        color: !enabled ? INK_MUTE : on ? '#f0c060' : INK,
        fontFamily: 'inherit',
        fontWeight: on ? 700 : 500,
        fontSize: 14,
        whiteSpace: 'nowrap',
        cursor: enabled ? 'pointer' : 'not-allowed',
        opacity: !enabled ? 0.6 : dim ? 0.4 : 1,
        userSelect: 'none',
        touchAction: 'none'
      }
    }, sw.label);
  })));
}
function ManualScreen() {
  var _realtimeData$job, _job$interactive_stat, _st$brake_pulse, _st$accel_pulse, _realtimeData$actual_;
  var _React2 = React,
    useState = _React2.useState,
    useEffect = _React2.useEffect,
    useContext = _React2.useContext,
    useRef = _React2.useRef;
  var _useContext = useContext(window.AppContext),
    apiFetch = _useContext.apiFetch,
    activeProfileId = _useContext.activeProfileId,
    realtimeData = _useContext.realtimeData,
    robotState = _useContext.robotState,
    setNav = _useContext.setNav,
    setNavLock = _useContext.setNavLock;
  var _window4 = window,
    Box = _window4.Box,
    Btn = _window4.Btn,
    Note = _window4.Note,
    Row = _window4.Row;
  var _window5 = window,
    ConfirmStopPopup = _window5.ConfirmStopPopup,
    ValidationPopup = _window5.ValidationPopup,
    useJogKeys = _window5.useJogKeys;
  var _useState3 = useState({
      currentPos: 0
    }),
    _useState4 = _slicedToArray(_useState3, 2),
    brk = _useState4[0],
    setBrk = _useState4[1];
  var _useState5 = useState({
      currentPos: 0
    }),
    _useState6 = _slicedToArray(_useState5, 2),
    acc = _useState6[0],
    setAcc = _useState6[1];
  var _useState7 = useState('accel'),
    _useState8 = _slicedToArray(_useState7, 2),
    selectedAxis = _useState8[0],
    setSelectedAxis = _useState8[1]; // キー操作の対象（Tab・パネルのクリックで切替）
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    confirmStop = _useState0[0],
    setConfirmStop = _useState0[1];
  var _useState1 = useState(false),
    _useState10 = _slicedToArray(_useState1, 2),
    confirmStart = _useState10[0],
    setConfirmStart = _useState10[1];
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    popup = _useState12[0],
    setPopup = _useState12[1];
  var _useState13 = useState(null),
    _useState14 = _slicedToArray(_useState13, 2),
    maxBrake = _useState14[0],
    setMaxBrake = _useState14[1]; // アクティブプロファイルの最大開度 [%]
  var _useState15 = useState(null),
    _useState16 = _slicedToArray(_useState15, 2),
    maxAccel = _useState16[0],
    setMaxAccel = _useState16[1];
  var startedHereRef = useRef(false); // この画面で開始した（位置は 0 と分かっている）

  var enabled = robotState === 'MANUAL';
  // 開始できるのは初期化済み（READY）のときだけ
  var canStart = robotState === 'READY';

  // 選んでいる車の最大開度を取得。車が選ばれていなければポップアップ
  useEffect(function () {
    if (!activeProfileId) {
      setPopup('no_profile');
      return;
    }
    apiFetch('GET', "/api/v1/profiles/".concat(activeProfileId)).then(function (p) {
      if (!p) return;
      if (p.max_brake_opening_pct != null) setMaxBrake(p.max_brake_opening_pct);
      if (p.max_accel_opening_pct != null) setMaxAccel(p.max_accel_opening_pct);
    });
  }, []);

  // 手動運転中は他ページへの離脱をロック
  useEffect(function () {
    setNavLock(enabled);
    return function () {
      return setNavLock(false);
    };
  }, [enabled]);

  // 位置の表示: MANUAL 中にこの画面で開始していない（再読み込みなど）ときは位置が分からないので
  // 「—」にし、次のジョグの応答で埋める。step 0 のジョグで読み直す手は使わない
  // （位置がキャリブレーション範囲の外＝原点のままだと、範囲の端へペダルが動いてしまう）。
  // MANUAL でなくなったら（終了で両軸は原点へ戻る）表示を 0 に戻す。
  useEffect(function () {
    if (robotState === 'MANUAL') {
      if (!startedHereRef.current) {
        setBrk({
          currentPos: null
        });
        setAcc({
          currentPos: null
        });
      }
    } else {
      setBrk({
        currentPos: 0
      });
      setAcc({
        currentPos: 0
      });
    }
  }, [robotState]);

  // キー操作（キャリブレーションと同じ割り当て）: 3/2 = ±1 pulse（0.01%）、e/w = ±10、d/s = ±100、c/x = ±1000（10%）、Tab = 軸切替
  useJogKeys({
    enabled: enabled && !confirmStart && !confirmStop && !popup,
    selectedAxis: selectedAxis,
    setSelectedAxis: setSelectedAxis,
    onJog: handleJog
  });

  // スイッチ（スタート・P・N・D）。キーはペダルのキーと同じ条件（ポップアップ表示中は反応しない）
  var sw = useManualSwitches({
    enabled: enabled,
    keysEnabled: enabled && !confirmStart && !confirmStop && !popup
  });
  function setAxisState(axisId, updater) {
    if (axisId === 'brake') setBrk(updater);else setAcc(updater);
  }
  function handleJog(_x, _x2) {
    return _handleJog.apply(this, arguments);
  }
  function _handleJog() {
    _handleJog = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(axisId, step) {
      var r;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return apiFetch('POST', '/api/v1/drive/manual/jog', {
              axis: axisId,
              step: step
            });
          case 1:
            r = _context3.v;
            if (r) {
              _context3.n = 2;
              break;
            }
            return _context3.a(2);
          case 2:
            setAxisState(axisId, function (s) {
              var _r$position;
              return _objectSpread(_objectSpread({}, s), {}, {
                currentPos: (_r$position = r.position) !== null && _r$position !== void 0 ? _r$position : s.currentPos
              });
            });
          case 3:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return _handleJog.apply(this, arguments);
  }
  function handleHome() {
    return _handleHome.apply(this, arguments);
  }
  function _handleHome() {
    _handleHome = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var r;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.n = 1;
            return apiFetch('POST', '/api/v1/drive/manual/home', {
              axis: 'brake'
            });
          case 1:
            r = _context4.v;
            if (r) {
              _context4.n = 2;
              break;
            }
            return _context4.a(2);
          case 2:
            setBrk(function (s) {
              return _objectSpread(_objectSpread({}, s), {}, {
                currentPos: 0
              });
            });
            setAcc(function (s) {
              return _objectSpread(_objectSpread({}, s), {}, {
                currentPos: 0
              });
            });
            window.showToast('両軸を原点へ戻しました', 'success');
          case 3:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return _handleHome.apply(this, arguments);
  }
  function handleStart() {
    return _handleStart.apply(this, arguments);
  }
  function _handleStart() {
    _handleStart = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var r;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            startedHereRef.current = true;
            _context5.n = 1;
            return apiFetch('POST', '/api/v1/drive/manual/start');
          case 1:
            r = _context5.v;
            if (r) {
              _context5.n = 2;
              break;
            }
            startedHereRef.current = false;
            return _context5.a(2);
          case 2:
            window.showToast('手動運転を開始しました', 'success');
          case 3:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    return _handleStart.apply(this, arguments);
  }
  function handleStop() {
    return _handleStop.apply(this, arguments);
  } // 開度 [%]: 位置 [pulse] から換算する（開度の定義は 原点 0%・9500 pulse = 100%）。位置が分からないときは 0。
  function _handleStop() {
    _handleStop = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
      var r;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _context6.n = 1;
            return apiFetch('POST', '/api/v1/drive/manual/stop');
          case 1:
            r = _context6.v;
            if (r) {
              window.showToast('手動運転を終了しました', 'success');
              setConfirmStop(false);
              startedHereRef.current = false;
            }
          case 2:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    return _handleStop.apply(this, arguments);
  }
  var PULSE_FULL = 9500;
  var toOpening = function toOpening(pos) {
    return pos == null ? 0 : Math.max(0, Math.min(100, pos / PULSE_FULL * 100));
  };
  // 手動運転ジョブの実測位置（interactive_status）があればそれを優先（再読み込み後も実際と一致）。無ければ操作の応答から覚えた値
  var job = (_realtimeData$job = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.job) !== null && _realtimeData$job !== void 0 ? _realtimeData$job : null;
  var isManualJob = (job === null || job === void 0 ? void 0 : job.kind) === 'interactive' && (job === null || job === void 0 ? void 0 : job.purpose) === 'manual';
  var st = isManualJob ? (_job$interactive_stat = job.interactive_status) !== null && _job$interactive_stat !== void 0 ? _job$interactive_stat : null : null;
  var brkPos = (_st$brake_pulse = st === null || st === void 0 ? void 0 : st.brake_pulse) !== null && _st$brake_pulse !== void 0 ? _st$brake_pulse : brk.currentPos;
  var accPos = (_st$accel_pulse = st === null || st === void 0 ? void 0 : st.accel_pulse) !== null && _st$accel_pulse !== void 0 ? _st$accel_pulse : acc.currentPos;
  var brkOpeningPct = toOpening(brkPos);
  var accOpeningPct = toOpening(accPos);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      flex: 1,
      minHeight: 0
    }
  }, popup === 'no_profile' && /*#__PURE__*/React.createElement(ValidationPopup, {
    message: "\u8ECA\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044",
    actionLabel: "\u8ECA\u4E21\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u3078",
    onAction: function onAction() {
      return setNav('profiles');
    }
  }), !enabled && !canStart && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Note, {
    style: {
      flex: 1
    }
  }, "\u5148\u306B\u521D\u671F\u5316\u3092\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u521D\u671F\u5316\u304C\u7D42\u308F\u308B\uFF08READY \u306B\u306A\u308B\uFF09\u3068\u300C\u958B\u59CB\u300D\u3092\u62BC\u305B\u307E\u3059\uFF08\u73FE\u5728: ", robotState, "\uFF09\u3002"), /*#__PURE__*/React.createElement(Btn, {
    onClick: function onClick() {
      return setNav('init');
    }
  }, "\u521D\u671F\u5316\u3078")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(AxisJog, {
    label: "\u30D6\u30EC\u30FC\u30AD",
    axisId: "brake",
    currentPos: brkPos,
    openingPct: brkOpeningPct,
    maxPct: maxBrake,
    onJog: handleJog,
    enabled: enabled,
    selected: selectedAxis === 'brake',
    onSelect: setSelectedAxis
  }), /*#__PURE__*/React.createElement(AxisJog, {
    label: "\u30A2\u30AF\u30BB\u30EB",
    axisId: "accel",
    currentPos: accPos,
    openingPct: accOpeningPct,
    maxPct: maxAccel,
    onJog: handleJog,
    enabled: enabled,
    selected: selectedAxis === 'accel',
    onSelect: setSelectedAxis
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Box, {
    label: "\u30AD\u30FC\u30DC\u30FC\u30C9\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8",
    style: {
      padding: '10px 12px',
      flex: '0 1 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      lineHeight: 1.7,
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("div", null, "3 / 2  : \xB10.01 %"), /*#__PURE__*/React.createElement("div", null, "e / w  : \xB10.1 %"), /*#__PURE__*/React.createElement("div", null, "d / s  : \xB11 %"), /*#__PURE__*/React.createElement("div", null, "c / x  : \xB110 %"), /*#__PURE__*/React.createElement("div", null, "Tab    : \u8EF8\u5207\u66FF (\u30A2\u30AF\u30BB\u30EB \u2194 \u30D6\u30EC\u30FC\u30AD)"), /*#__PURE__*/React.createElement("div", null, "\u30D1\u30CD\u30EB\u3092\u30AF\u30EA\u30C3\u30AF : \u305D\u306E\u8EF8\u3092\u64CD\u4F5C\u5BFE\u8C61\u306B\u3059\u308B"), /*#__PURE__*/React.createElement("div", null, "u / i / o / p : \u30B9\u30BF\u30FC\u30C8 / P / N / D\uFF08\u62BC\u3057\u3066\u3044\u308B\u9593\uFF09"))), /*#__PURE__*/React.createElement(SwitchPanel, {
    enabled: enabled,
    pressed: sw.pressed,
    down: sw.down,
    up: sw.up
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: '10px 14px',
      fontSize: 13,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Row, {
    cells: [['実車速', '1.4fr'], ["".concat(((_realtimeData$actual_ = realtimeData.actual_speed_kmh) !== null && _realtimeData$actual_ !== void 0 ? _realtimeData$actual_ : 0).toFixed(1), " km/h"), '1fr', 'mono']]
  }), /*#__PURE__*/React.createElement(Row, {
    cells: [['ブレーキ開度', '1.4fr'], [brkPos == null ? "—" : "".concat(brkOpeningPct.toFixed(2), " %"), '1fr', 'mono']]
  }), /*#__PURE__*/React.createElement(Row, {
    cells: [['アクセル開度', '1.4fr'], [accPos == null ? "—" : "".concat(accOpeningPct.toFixed(2), " %"), '1fr', 'mono']]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: handleHome,
    disabled: !enabled
  }, "\u4E21\u8EF8\u3092\u539F\u70B9\u3078"), robotState === 'MANUAL' ? /*#__PURE__*/React.createElement(Btn, {
    danger: true,
    big: true,
    style: {
      flex: 1
    },
    onClick: function onClick() {
      return setConfirmStop(true);
    }
  }, "\u25A0 \u904B\u8EE2\u7D42\u4E86") : /*#__PURE__*/React.createElement(Btn, {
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
  }, "\u958B\u59CB")))), confirmStart && /*#__PURE__*/React.createElement(ConfirmStopPopup, {
    message: "\u958B\u59CB\u3057\u307E\u3059\u304B\uFF1F",
    onYes: function onYes() {
      handleStart();
      setConfirmStart(false);
    },
    onNo: function onNo() {
      return setConfirmStart(false);
    }
  }), confirmStop && /*#__PURE__*/React.createElement(ConfirmStopPopup, {
    message: "\u904B\u8EE2\u3092\u7D42\u4E86\u3057\u307E\u3059\u304B\uFF1F",
    onYes: /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return sw.up(sw.pressed);
          case 1:
            handleStop();
          case 2:
            return _context2.a(2);
        }
      }, _callee2);
    })),
    onNo: function onNo() {
      return setConfirmStop(false);
    }
  }));
}
window.ManualScreen = ManualScreen;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl9zbGljZWRUb0FycmF5IiwiX2FycmF5V2l0aEhvbGVzIiwiX2l0ZXJhYmxlVG9BcnJheUxpbWl0IiwiX3Vuc3VwcG9ydGVkSXRlcmFibGVUb0FycmF5IiwiX25vbkl0ZXJhYmxlUmVzdCIsIl9hcnJheUxpa2VUb0FycmF5IiwidG9TdHJpbmciLCJzbGljZSIsImNvbnN0cnVjdG9yIiwibmFtZSIsIkFycmF5IiwiZnJvbSIsInRlc3QiLCJuZXh0IiwicHVzaCIsImlzQXJyYXkiLCJBeGlzSm9nIiwiX3JlZiIsImxhYmVsIiwiYXhpc0lkIiwiY3VycmVudFBvcyIsIm9wZW5pbmdQY3QiLCJtYXhQY3QiLCJvbkpvZyIsIl9yZWYkZW5hYmxlZCIsImVuYWJsZWQiLCJfcmVmJHNlbGVjdGVkIiwic2VsZWN0ZWQiLCJvblNlbGVjdCIsIl93aW5kb3ciLCJ3aW5kb3ciLCJJTksiLCJJTktfU09GVCIsIlBBUEVSIiwiSEFUQ0giLCJCdG4iLCJfd2luZG93MiIsIkF4aXNQYW5lbCIsIkpvZ1JvdyIsImRpcyIsIlJlYWN0IiwiY3JlYXRlRWxlbWVudCIsImRpc2FibGVkIiwiZGlzcGxheVZhbHVlIiwidG9GaXhlZCIsInVuaXQiLCJzdHlsZSIsImRpc3BsYXkiLCJqdXN0aWZ5Q29udGVudCIsImZvbnRTaXplIiwiY29sb3IiLCJtYXJnaW5Cb3R0b20iLCJmb250RmFtaWx5IiwiaGVpZ2h0IiwiYm9yZGVyIiwiY29uY2F0IiwicG9zaXRpb24iLCJiYWNrZ3JvdW5kIiwiYm9yZGVyUmFkaXVzIiwibGVmdCIsInRvcCIsImJvdHRvbSIsIndpZHRoIiwib3BhY2l0eSIsImdhcCIsImFsaWduSXRlbXMiLCJTV0lUQ0hFUyIsImlkIiwia2V5IiwiU1dJVENIX0tFRVBBTElWRV9NUyIsInVzZU1hbnVhbFN3aXRjaGVzIiwiX3JlZjIiLCJrZXlzRW5hYmxlZCIsIl9SZWFjdCIsInVzZVN0YXRlIiwidXNlRWZmZWN0IiwidXNlUmVmIiwiX3VzZVN0YXRlIiwiX3VzZVN0YXRlMiIsInByZXNzZWQiLCJzZXRQcmVzc2VkIiwicHJlc3NlZFJlZiIsInRpbWVyUmVmIiwiY2hhaW5SZWYiLCJpbmZsaWdodFJlZiIsImxhdGVzdCIsImN1cnJlbnQiLCJzdG9wVGltZXIiLCJjbGVhckludGVydmFsIiwiY2xlYXJQcmVzc2VkIiwic2VuZCIsImJ1dHRvbiIsImFjdGlvbiIsImpvYiIsIl9jYWxsZWUiLCJfY29udGV4dCIsImZldGNoIiwibWV0aG9kIiwia2VlcGFsaXZlIiwiaGVhZGVycyIsImRydkNvbnRyb2xIZWFkZXJzIiwiYm9keSIsIkpTT04iLCJzdHJpbmdpZnkiLCJhcGlGZXRjaCIsImRvd24iLCJzdCIsIl9fZHJ2Vmlld2VyIiwic2V0SW50ZXJ2YWwiLCJ1cCIsInJlbGVhc2VBbGwiLCJiIiwia2V5VG9CdXR0b24iLCJrIiwiZmluZCIsInN3Iiwib25LZXlEb3duIiwicmVwZWF0IiwidGFnIiwidGFyZ2V0IiwidGFnTmFtZSIsImN0cmxLZXkiLCJtZXRhS2V5IiwiYWx0S2V5IiwidG9Mb3dlckNhc2UiLCJwcmV2ZW50RGVmYXVsdCIsIm9uS2V5VXAiLCJvbkhpZGRlbiIsIm9uVmlzaWJpbGl0eSIsImRvY3VtZW50IiwiaGlkZGVuIiwiYWRkRXZlbnRMaXN0ZW5lciIsInJlbW92ZUV2ZW50TGlzdGVuZXIiLCJTd2l0Y2hQYW5lbCIsIl9yZWY0IiwiX3dpbmRvdzMiLCJCb3giLCJJTktfTVVURSIsIlBBUEVSXzIiLCJwYWRkaW5nIiwibWFwIiwib24iLCJkaW0iLCJvblBvaW50ZXJEb3duIiwiY3VycmVudFRhcmdldCIsInNldFBvaW50ZXJDYXB0dXJlIiwicG9pbnRlcklkIiwiZXJyIiwib25Qb2ludGVyVXAiLCJvblBvaW50ZXJDYW5jZWwiLCJvbkxvc3RQb2ludGVyQ2FwdHVyZSIsIm1pbldpZHRoIiwiYm94U2l6aW5nIiwiZm9udFdlaWdodCIsIndoaXRlU3BhY2UiLCJjdXJzb3IiLCJ1c2VyU2VsZWN0IiwidG91Y2hBY3Rpb24iLCJNYW51YWxTY3JlZW4iLCJfcmVhbHRpbWVEYXRhJGpvYiIsIl9qb2IkaW50ZXJhY3RpdmVfc3RhdCIsIl9zdCRicmFrZV9wdWxzZSIsIl9zdCRhY2NlbF9wdWxzZSIsIl9yZWFsdGltZURhdGEkYWN0dWFsXyIsIl9SZWFjdDIiLCJ1c2VDb250ZXh0IiwiX3VzZUNvbnRleHQiLCJBcHBDb250ZXh0IiwiYWN0aXZlUHJvZmlsZUlkIiwicmVhbHRpbWVEYXRhIiwicm9ib3RTdGF0ZSIsInNldE5hdiIsInNldE5hdkxvY2siLCJfd2luZG93NCIsIk5vdGUiLCJSb3ciLCJfd2luZG93NSIsIkNvbmZpcm1TdG9wUG9wdXAiLCJWYWxpZGF0aW9uUG9wdXAiLCJ1c2VKb2dLZXlzIiwiX3VzZVN0YXRlMyIsIl91c2VTdGF0ZTQiLCJicmsiLCJzZXRCcmsiLCJfdXNlU3RhdGU1IiwiX3VzZVN0YXRlNiIsImFjYyIsInNldEFjYyIsIl91c2VTdGF0ZTciLCJfdXNlU3RhdGU4Iiwic2VsZWN0ZWRBeGlzIiwic2V0U2VsZWN0ZWRBeGlzIiwiX3VzZVN0YXRlOSIsIl91c2VTdGF0ZTAiLCJjb25maXJtU3RvcCIsInNldENvbmZpcm1TdG9wIiwiX3VzZVN0YXRlMSIsIl91c2VTdGF0ZTEwIiwiY29uZmlybVN0YXJ0Iiwic2V0Q29uZmlybVN0YXJ0IiwiX3VzZVN0YXRlMTEiLCJfdXNlU3RhdGUxMiIsInBvcHVwIiwic2V0UG9wdXAiLCJfdXNlU3RhdGUxMyIsIl91c2VTdGF0ZTE0IiwibWF4QnJha2UiLCJzZXRNYXhCcmFrZSIsIl91c2VTdGF0ZTE1IiwiX3VzZVN0YXRlMTYiLCJtYXhBY2NlbCIsInNldE1heEFjY2VsIiwic3RhcnRlZEhlcmVSZWYiLCJjYW5TdGFydCIsIm1heF9icmFrZV9vcGVuaW5nX3BjdCIsIm1heF9hY2NlbF9vcGVuaW5nX3BjdCIsImhhbmRsZUpvZyIsInNldEF4aXNTdGF0ZSIsInVwZGF0ZXIiLCJfeCIsIl94MiIsIl9oYW5kbGVKb2ciLCJfY2FsbGVlMyIsInN0ZXAiLCJfY29udGV4dDMiLCJheGlzIiwicyIsIl9yJHBvc2l0aW9uIiwiX29iamVjdFNwcmVhZCIsImhhbmRsZUhvbWUiLCJfaGFuZGxlSG9tZSIsIl9jYWxsZWU0IiwiX2NvbnRleHQ0Iiwic2hvd1RvYXN0IiwiaGFuZGxlU3RhcnQiLCJfaGFuZGxlU3RhcnQiLCJfY2FsbGVlNSIsIl9jb250ZXh0NSIsImhhbmRsZVN0b3AiLCJfaGFuZGxlU3RvcCIsIl9jYWxsZWU2IiwiX2NvbnRleHQ2IiwiUFVMU0VfRlVMTCIsInRvT3BlbmluZyIsInBvcyIsIk1hdGgiLCJtYXgiLCJtaW4iLCJpc01hbnVhbEpvYiIsImtpbmQiLCJwdXJwb3NlIiwiaW50ZXJhY3RpdmVfc3RhdHVzIiwiYnJrUG9zIiwiYnJha2VfcHVsc2UiLCJhY2NQb3MiLCJhY2NlbF9wdWxzZSIsImJya09wZW5pbmdQY3QiLCJhY2NPcGVuaW5nUGN0IiwiZmxleERpcmVjdGlvbiIsImZsZXgiLCJtaW5IZWlnaHQiLCJtZXNzYWdlIiwiYWN0aW9uTGFiZWwiLCJvbkFjdGlvbiIsIm9uQ2xpY2siLCJsaW5lSGVpZ2h0IiwiY2VsbHMiLCJhY3R1YWxfc3BlZWRfa21oIiwiZGFuZ2VyIiwiYmlnIiwiYm9yZGVyQ29sb3IiLCJvblllcyIsIm9uTm8iLCJfY2FsbGVlMiIsIl9jb250ZXh0MiJdLCJzb3VyY2VzIjpbIi9zdGF0aWMvanMvc2NyZWVucy9tYW51YWwuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8g4pSA4pSAIE1hbnVhbCBkcml2ZSBzY3JlZW4g4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5cbmZ1bmN0aW9uIEF4aXNKb2coeyBsYWJlbCwgYXhpc0lkLCBjdXJyZW50UG9zLCBvcGVuaW5nUGN0LCBtYXhQY3QsIG9uSm9nLCBlbmFibGVkID0gdHJ1ZSwgc2VsZWN0ZWQgPSBmYWxzZSwgb25TZWxlY3QgfSkge1xuICBjb25zdCB7IElOSywgSU5LX1NPRlQsIFBBUEVSLCBIQVRDSCwgQnRuIH0gPSB3aW5kb3c7XG4gIGNvbnN0IHsgQXhpc1BhbmVsLCBKb2dSb3cgfSA9IHdpbmRvdztcbiAgY29uc3QgZGlzID0gIWVuYWJsZWQ7XG5cbiAgcmV0dXJuIChcbiAgICA8QXhpc1BhbmVsIGxhYmVsPXtsYWJlbH0gYXhpc0lkPXtheGlzSWR9IHNlbGVjdGVkPXtzZWxlY3RlZH0gZW5hYmxlZD17ZW5hYmxlZH0gb25TZWxlY3Q9e29uU2VsZWN0fT5cblxuICAgICAgey8qIEpvZyBidXR0b25zICsgZHJhZyBzbGlkZXIgKi99XG4gICAgICA8Sm9nUm93IGF4aXNJZD17YXhpc0lkfSBjdXJyZW50UG9zPXtjdXJyZW50UG9zfSBvbkpvZz17b25Kb2d9IGRpc2FibGVkPXtkaXN9XG4gICAgICAgICAgICAgIGRpc3BsYXlWYWx1ZT17Y3VycmVudFBvcyA9PSBudWxsID8gJ+KAlCcgOiBvcGVuaW5nUGN0LnRvRml4ZWQoMil9IHVuaXQ9XCIlICjplovluqYpXCIgLz5cblxuICAgICAgey8qIE9wZW5pbmcgYmFyICovfVxuICAgICAgPGRpdj5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGp1c3RpZnlDb250ZW50OiAnc3BhY2UtYmV0d2VlbicsIGZvbnRTaXplOiAxMCwgY29sb3I6IElOS19TT0ZULCBtYXJnaW5Cb3R0b206IDMsIGZvbnRGYW1pbHk6ICdpbmhlcml0JyB9fT5cbiAgICAgICAgICA8c3Bhbj4wICU8L3NwYW4+PHNwYW4+NTA8L3NwYW4+PHNwYW4+MTAwICUgKG1heCB7bWF4UGN0ID8/ICfigJQnfSk8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGhlaWdodDogMTAsIGJvcmRlcjogYDFweCBzb2xpZCAke0hBVENIfWAsIHBvc2l0aW9uOiAncmVsYXRpdmUnLCBiYWNrZ3JvdW5kOiBQQVBFUiwgYm9yZGVyUmFkaXVzOiAyIH19PlxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgcG9zaXRpb246ICdhYnNvbHV0ZScsIGxlZnQ6IDAsIHRvcDogMCwgYm90dG9tOiAwLCB3aWR0aDogYCR7b3BlbmluZ1BjdH0lYCwgYmFja2dyb3VuZDogJyNjODkyMmEnLCBvcGFjaXR5OiAwLjkgfX0gLz5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgey8qIEluZm8gKi99XG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxMiwgZm9udFNpemU6IDEyLCBjb2xvcjogSU5LX1NPRlQsIGFsaWduSXRlbXM6ICdjZW50ZXInIH19PlxuICAgICAgICA8c3Bhbj7plovluqYgPGIgc3R5bGU9e3sgZm9udEZhbWlseTogJ2luaGVyaXQnLCBjb2xvcjogSU5LIH19PntvcGVuaW5nUGN0LnRvRml4ZWQoMSl9ICU8L2I+PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgPC9BeGlzUGFuZWw+XG4gICk7XG59XG5cbi8vIOKUgOKUgCDjgrnjgqTjg4Pjg4HvvIjjgrnjgr/jg7zjg4jjg7tQ44O7TuODu0TvvIk6IOaKvOOBl+OBpuOBhOOCi+mWk+OBoOOBkeaKvOOBmSDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIOaKvOOBl+OBpuOBhOOCi+OCueOCpOODg+ODgeOBr+acgOWkpyAxIOOBpO+8iOWFiOOBq+aKvOOBl+OBn+aWueOBjOWEquWFiOOAguWFiOOCkumbouOBl+OBpuOCguOAgeW+jOOBi+OCieaKvOOBl+OBpuOBhOOBn+WBtOOBr+aKvOOBleOCjOOBquOBhO+8ieOAglxuLy8g5oq844GX44Gm44GE44KL6ZaT44GvIFNXSVRDSF9LRUVQQUxJVkVfTVMg44GU44Go44Gr44CM44G+44Gg5oq844GX44Gm44GE44KL44CN77yIZG93bu+8ieOCkumAgeOCiuebtOOBmeOAguODqeODs+ODiuODvOWBtOOBr1xuLy8gMS41IHMg5bGK44GL44Gq44GR44KM44Gw6Zui44GZ44CC44Kt44O844GvIHUgLyBpIC8gbyAvIHDjgIJcbmNvbnN0IFNXSVRDSEVTID0gW1xuICB7IGlkOiAnc3RhcnQnLCBsYWJlbDogJ+OCueOCv+ODvOODiCcsIGtleTogJ3UnIH0sXG4gIHsgaWQ6ICdQJywgbGFiZWw6ICdQJywga2V5OiAnaScgfSxcbiAgeyBpZDogJ04nLCBsYWJlbDogJ04nLCBrZXk6ICdvJyB9LFxuICB7IGlkOiAnRCcsIGxhYmVsOiAnRCcsIGtleTogJ3AnIH0sXG5dO1xuY29uc3QgU1dJVENIX0tFRVBBTElWRV9NUyA9IDUwMDtcblxuZnVuY3Rpb24gdXNlTWFudWFsU3dpdGNoZXMoeyBlbmFibGVkLCBrZXlzRW5hYmxlZCB9KSB7XG4gIGNvbnN0IHsgdXNlU3RhdGUsIHVzZUVmZmVjdCwgdXNlUmVmIH0gPSBSZWFjdDtcbiAgY29uc3QgW3ByZXNzZWQsIHNldFByZXNzZWRdID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IHByZXNzZWRSZWYgPSB1c2VSZWYobnVsbCk7XG4gIGNvbnN0IHRpbWVyUmVmID0gdXNlUmVmKG51bGwpO1xuICBjb25zdCBjaGFpblJlZiA9IHVzZVJlZihQcm9taXNlLnJlc29sdmUoKSk7ICAgLy8g6YCB44KL6aCG55Wq44KS5L+d44Gk77yIZG93biDihpIgdXAg44GM5YWl44KM5pu/44KP44KJ44Gq44GE77yJXG4gIGNvbnN0IGluZmxpZ2h0UmVmID0gdXNlUmVmKGZhbHNlKTtcbiAgY29uc3QgbGF0ZXN0ID0gdXNlUmVmKHt9KTtcbiAgbGF0ZXN0LmN1cnJlbnQgPSB7IGVuYWJsZWQsIGtleXNFbmFibGVkIH07XG5cbiAgZnVuY3Rpb24gc3RvcFRpbWVyKCkge1xuICAgIGlmICh0aW1lclJlZi5jdXJyZW50KSB7IGNsZWFySW50ZXJ2YWwodGltZXJSZWYuY3VycmVudCk7IHRpbWVyUmVmLmN1cnJlbnQgPSBudWxsOyB9XG4gIH1cbiAgZnVuY3Rpb24gY2xlYXJQcmVzc2VkKCkge1xuICAgIHN0b3BUaW1lcigpO1xuICAgIHByZXNzZWRSZWYuY3VycmVudCA9IG51bGw7XG4gICAgc2V0UHJlc3NlZChudWxsKTtcbiAgfVxuICBmdW5jdGlvbiBzZW5kKGJ1dHRvbiwgYWN0aW9uKSB7XG4gICAgLy8g6YCB44KL6aCG55Wq44Gv5a6I44KL44CC5b+c562U44GMIE5H77yI5Yil44Gu44K544Kk44OD44OB44KS5oq844GX44Gm44GE44KL562J77yJ44Gq44KJ5oq844GX44Gm44GE44KL54q25oWL44KS5raI44GZ77yI44OI44O844K544OI44GvIGFwaUZldGNoIOOBjOWHuuOBme+8iVxuICAgIGNvbnN0IGpvYiA9IGNoYWluUmVmLmN1cnJlbnQudGhlbihhc3luYyAoKSA9PiB7XG4gICAgICBpbmZsaWdodFJlZi5jdXJyZW50ID0gdHJ1ZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChhY3Rpb24gPT09ICd1cCcpIHtcbiAgICAgICAgICAvLyDpm6LjgZnjga7jga/pnZnjgYvjgavpgIHjgovvvIjpgYvou6LntYLkuobjgafmiYvli5XpgYvou6LjgYznhKHjgY/jgarjgaPjgZ/lvozjga4gNDA5IOOBp+ODiOODvOOCueODiOOCkuWHuuOBleOBquOBhO+8iVxuICAgICAgICAgIGF3YWl0IGZldGNoKCcvYXBpL3YxL2RyaXZlL21hbnVhbC9idXR0b24nLCB7XG4gICAgICAgICAgICBtZXRob2Q6ICdQT1NUJywga2VlcGFsaXZlOiB0cnVlLFxuICAgICAgICAgICAgaGVhZGVyczogd2luZG93LmRydkNvbnRyb2xIZWFkZXJzKHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9KSxcbiAgICAgICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgYnV0dG9uLCBhY3Rpb24gfSksXG4gICAgICAgICAgfSkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCByID0gYXdhaXQgd2luZG93LmFwaUZldGNoKCdQT1NUJywgJy9hcGkvdjEvZHJpdmUvbWFudWFsL2J1dHRvbicsIHsgYnV0dG9uLCBhY3Rpb24gfSk7XG4gICAgICAgIGlmICghciAmJiBwcmVzc2VkUmVmLmN1cnJlbnQgPT09IGJ1dHRvbikgY2xlYXJQcmVzc2VkKCk7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBpbmZsaWdodFJlZi5jdXJyZW50ID0gZmFsc2U7XG4gICAgICB9XG4gICAgfSk7XG4gICAgY2hhaW5SZWYuY3VycmVudCA9IGpvYi5jYXRjaCgoKSA9PiB7fSk7XG4gICAgcmV0dXJuIGpvYjtcbiAgfVxuXG4gIGZ1bmN0aW9uIGRvd24oYnV0dG9uKSB7XG4gICAgY29uc3Qgc3QgPSBsYXRlc3QuY3VycmVudDtcbiAgICBpZiAod2luZG93Ll9fZHJ2Vmlld2VyIHx8ICFzdC5lbmFibGVkKSByZXR1cm47XG4gICAgaWYgKHByZXNzZWRSZWYuY3VycmVudCkgcmV0dXJuOyAgICAgICAgICAgICAgIC8vIOeUu+mdouWBtOOBp+OCguWFiOaKvOOBl+WEquWFiFxuICAgIHByZXNzZWRSZWYuY3VycmVudCA9IGJ1dHRvbjtcbiAgICBzZXRQcmVzc2VkKGJ1dHRvbik7XG4gICAgc2VuZChidXR0b24sICdkb3duJyk7XG4gICAgdGltZXJSZWYuY3VycmVudCA9IHNldEludGVydmFsKCgpID0+IHtcbiAgICAgIGlmIChwcmVzc2VkUmVmLmN1cnJlbnQgIT09IGJ1dHRvbiB8fCBpbmZsaWdodFJlZi5jdXJyZW50KSByZXR1cm47XG4gICAgICBzZW5kKGJ1dHRvbiwgJ2Rvd24nKTtcbiAgICB9LCBTV0lUQ0hfS0VFUEFMSVZFX01TKTtcbiAgfVxuICBmdW5jdGlvbiB1cChidXR0b24pIHtcbiAgICBpZiAoIWJ1dHRvbiB8fCBwcmVzc2VkUmVmLmN1cnJlbnQgIT09IGJ1dHRvbikgcmV0dXJuOyAgICAvLyDmirzjgZfjgabjgYTjgarjgYTjgrnjgqTjg4Pjg4HjgpLpm6LjgZfjgabjgoLkvZXjgoLjgZfjgarjgYRcbiAgICBjbGVhclByZXNzZWQoKTtcbiAgICByZXR1cm4gc2VuZChidXR0b24sICd1cCcpO1xuICB9XG4gIGZ1bmN0aW9uIHJlbGVhc2VBbGwoKSB7XG4gICAgY29uc3QgYiA9IHByZXNzZWRSZWYuY3VycmVudDtcbiAgICBpZiAoYikgcmV0dXJuIHVwKGIpO1xuICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgfVxuXG4gIC8vIOaJi+WLlemBi+i7ouOBp+OBquOBj+OBquOBo+OBn+OCiembouOBmVxuICB1c2VFZmZlY3QoKCkgPT4geyBpZiAoIWVuYWJsZWQpIHJlbGVhc2VBbGwoKTsgfSwgW2VuYWJsZWRdKTtcblxuICAvLyDjgq3jg7zvvIh1IC8gaSAvIG8gLyBw77yJ44CC44Oa44OA44Or44Gu44Kt44O844Go5ZCM44GY6Zmk5aSW5p2h5Lu244CC5oq844GX44Gf44G+44G+55S76Z2i44KS6Zui44KM44KL44O76Zqg44GZ44O744OV44Kp44O844Kr44K544KS5aSx44GG44Go6Zui44GZXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3Qga2V5VG9CdXR0b24gPSBrID0+IChTV0lUQ0hFUy5maW5kKHN3ID0+IHN3LmtleSA9PT0gaykgfHwge30pLmlkO1xuICAgIGZ1bmN0aW9uIG9uS2V5RG93bihlKSB7XG4gICAgICBpZiAoZS5yZXBlYXQpIHJldHVybjsgICAgICAgICAgICAgICAgICAgICAgIC8vIOOCreODvOODquODlOODvOODiOOBr+eEoeimlu+8iOaKvOOBl+ebtOOBl+OBjOimgeOCi++8iVxuICAgICAgaWYgKHdpbmRvdy5fX2RydlZpZXdlcikgcmV0dXJuO1xuICAgICAgaWYgKCFsYXRlc3QuY3VycmVudC5rZXlzRW5hYmxlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgdGFnID0gKGUudGFyZ2V0ICYmIGUudGFyZ2V0LnRhZ05hbWUpIHx8ICcnO1xuICAgICAgaWYgKHRhZyA9PT0gJ0lOUFVUJyB8fCB0YWcgPT09ICdURVhUQVJFQScgfHwgdGFnID09PSAnU0VMRUNUJykgcmV0dXJuO1xuICAgICAgaWYgKGUuY3RybEtleSB8fCBlLm1ldGFLZXkgfHwgZS5hbHRLZXkpIHJldHVybjtcbiAgICAgIGNvbnN0IGIgPSBrZXlUb0J1dHRvbihlLmtleS5sZW5ndGggPT09IDEgPyBlLmtleS50b0xvd2VyQ2FzZSgpIDogZS5rZXkpO1xuICAgICAgaWYgKCFiKSByZXR1cm47XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBkb3duKGIpO1xuICAgIH1cbiAgICBmdW5jdGlvbiBvbktleVVwKGUpIHtcbiAgICAgIGNvbnN0IGIgPSBrZXlUb0J1dHRvbihlLmtleS5sZW5ndGggPT09IDEgPyBlLmtleS50b0xvd2VyQ2FzZSgpIDogZS5rZXkpO1xuICAgICAgaWYgKGIpIHVwKGIpO1xuICAgIH1cbiAgICBmdW5jdGlvbiBvbkhpZGRlbigpIHsgcmVsZWFzZUFsbCgpOyB9XG4gICAgZnVuY3Rpb24gb25WaXNpYmlsaXR5KCkgeyBpZiAoZG9jdW1lbnQuaGlkZGVuKSByZWxlYXNlQWxsKCk7IH1cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uS2V5RG93bik7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgb25LZXlVcCk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2JsdXInLCBvbkhpZGRlbik7XG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndmlzaWJpbGl0eWNoYW5nZScsIG9uVmlzaWJpbGl0eSk7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25LZXlEb3duKTtcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXl1cCcsIG9uS2V5VXApO1xuICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2JsdXInLCBvbkhpZGRlbik7XG4gICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCd2aXNpYmlsaXR5Y2hhbmdlJywgb25WaXNpYmlsaXR5KTtcbiAgICAgIHJlbGVhc2VBbGwoKTsgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8g55S76Z2i44KS6Zui44KM44KL77yIdW5tb3VudO+8iVxuICAgIH07XG4gIH0sIFtdKTtcblxuICByZXR1cm4geyBwcmVzc2VkLCBkb3duLCB1cCB9O1xufVxuXG4vLyDjgrnjgqTjg4Pjg4Hjga7mnqDjgIJCdG4g44Gv44Od44Kk44Oz44K/44Gu44Kk44OZ44Oz44OI44KS5rih44GV44Gq44GE44Gu44Gn44CB57Sg44GuIGRpdiDjgpIgQnRuIOOBqOWQjOOBmOimi+OBn+ebruOBp+S9nOOCi+OAglxuZnVuY3Rpb24gU3dpdGNoUGFuZWwoeyBlbmFibGVkLCBwcmVzc2VkLCBkb3duLCB1cCB9KSB7XG4gIGNvbnN0IHsgQm94LCBJTkssIElOS19NVVRFLCBQQVBFUl8yLCBIQVRDSCB9ID0gd2luZG93O1xuICByZXR1cm4gKFxuICAgIDxCb3ggbGFiZWw9XCLjgrnjgqTjg4Pjg4FcIiBzdHlsZT17eyBwYWRkaW5nOiAnMTBweCAxMnB4JyB9fT5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDYsIGhlaWdodDogJzEwMCUnIH19PlxuICAgICAgICB7U1dJVENIRVMubWFwKHN3ID0+IHtcbiAgICAgICAgICBjb25zdCBvbiA9IHByZXNzZWQgPT09IHN3LmlkO1xuICAgICAgICAgIGNvbnN0IGRpbSA9IHByZXNzZWQgIT0gbnVsbCAmJiAhb247ICAgICAgIC8vIOaKvOOBl+OBpuOBhOOCi+mWk+OAgeaui+OCiuOBr+iWhOOBj1xuICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICA8ZGl2IGtleT17c3cuaWR9XG4gICAgICAgICAgICAgICAgIGRhdGEtc3dpdGNoPXtzdy5pZH1cbiAgICAgICAgICAgICAgICAgb25Qb2ludGVyRG93bj17ZSA9PiB7XG4gICAgICAgICAgICAgICAgICAgaWYgKCFlbmFibGVkKSByZXR1cm47XG4gICAgICAgICAgICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgICAgICAgIHRyeSB7IGUuY3VycmVudFRhcmdldC5zZXRQb2ludGVyQ2FwdHVyZShlLnBvaW50ZXJJZCk7IH0gY2F0Y2ggKGVycikgeyAvKiDnhKHoppYgKi8gfVxuICAgICAgICAgICAgICAgICAgIGRvd24oc3cuaWQpO1xuICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgICBvblBvaW50ZXJVcD17KCkgPT4gdXAoc3cuaWQpfVxuICAgICAgICAgICAgICAgICBvblBvaW50ZXJDYW5jZWw9eygpID0+IHVwKHN3LmlkKX1cbiAgICAgICAgICAgICAgICAgb25Mb3N0UG9pbnRlckNhcHR1cmU9eygpID0+IHVwKHN3LmlkKX1cbiAgICAgICAgICAgICAgICAgc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsXG4gICAgICAgICAgICAgICAgICAgYm9yZGVyOiBgMS41cHggc29saWQgJHtvbiA/ICcjYzg5MjJhJyA6IEhBVENIfWAsIGJvcmRlclJhZGl1czogNSwgcGFkZGluZzogJzZweCAxMHB4JywgbWluV2lkdGg6IDQ4LCBib3hTaXppbmc6ICdib3JkZXItYm94JyxcbiAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiAhZW5hYmxlZCA/IFBBUEVSXzIgOiBvbiA/ICcjM2EyYTBhJyA6IFBBUEVSXzIsXG4gICAgICAgICAgICAgICAgICAgY29sb3I6ICFlbmFibGVkID8gSU5LX01VVEUgOiBvbiA/ICcjZjBjMDYwJyA6IElOSyxcbiAgICAgICAgICAgICAgICAgICBmb250RmFtaWx5OiAnaW5oZXJpdCcsIGZvbnRXZWlnaHQ6IG9uID8gNzAwIDogNTAwLCBmb250U2l6ZTogMTQsIHdoaXRlU3BhY2U6ICdub3dyYXAnLFxuICAgICAgICAgICAgICAgICAgIGN1cnNvcjogZW5hYmxlZCA/ICdwb2ludGVyJyA6ICdub3QtYWxsb3dlZCcsXG4gICAgICAgICAgICAgICAgICAgb3BhY2l0eTogIWVuYWJsZWQgPyAwLjYgOiBkaW0gPyAwLjQgOiAxLFxuICAgICAgICAgICAgICAgICAgIHVzZXJTZWxlY3Q6ICdub25lJywgdG91Y2hBY3Rpb246ICdub25lJyxcbiAgICAgICAgICAgICAgICAgfX0+XG4gICAgICAgICAgICAgIHtzdy5sYWJlbH1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICk7XG4gICAgICAgIH0pfVxuICAgICAgPC9kaXY+XG4gICAgPC9Cb3g+XG4gICk7XG59XG5cbmZ1bmN0aW9uIE1hbnVhbFNjcmVlbigpIHtcbiAgY29uc3QgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0LCB1c2VDb250ZXh0LCB1c2VSZWYgfSA9IFJlYWN0O1xuICBjb25zdCB7IGFwaUZldGNoLCBhY3RpdmVQcm9maWxlSWQsIHJlYWx0aW1lRGF0YSwgcm9ib3RTdGF0ZSwgc2V0TmF2LCBzZXROYXZMb2NrIH0gPSB1c2VDb250ZXh0KHdpbmRvdy5BcHBDb250ZXh0KTtcbiAgY29uc3QgeyBCb3gsIEJ0biwgTm90ZSwgUm93IH0gPSB3aW5kb3c7XG4gIGNvbnN0IHsgQ29uZmlybVN0b3BQb3B1cCwgVmFsaWRhdGlvblBvcHVwLCB1c2VKb2dLZXlzIH0gPSB3aW5kb3c7XG5cbiAgY29uc3QgW2Jyaywgc2V0QnJrXSA9IHVzZVN0YXRlKHsgY3VycmVudFBvczogMCB9KTtcbiAgY29uc3QgW2FjYywgc2V0QWNjXSA9IHVzZVN0YXRlKHsgY3VycmVudFBvczogMCB9KTtcbiAgY29uc3QgW3NlbGVjdGVkQXhpcywgc2V0U2VsZWN0ZWRBeGlzXSA9IHVzZVN0YXRlKCdhY2NlbCcpOyAvLyDjgq3jg7zmk43kvZzjga7lr77osaHvvIhUYWLjg7vjg5Hjg43jg6vjga7jgq/jg6rjg4Pjgq/jgafliIfmm7/vvIlcbiAgY29uc3QgW2NvbmZpcm1TdG9wLCBzZXRDb25maXJtU3RvcF0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtjb25maXJtU3RhcnQsIHNldENvbmZpcm1TdGFydF0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtwb3B1cCwgc2V0UG9wdXBdID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IFttYXhCcmFrZSwgc2V0TWF4QnJha2VdID0gdXNlU3RhdGUobnVsbCk7ICAvLyDjgqLjgq/jg4bjgqPjg5bjg5fjg63jg5XjgqHjgqTjg6vjga7mnIDlpKfplovluqYgWyVdXG4gIGNvbnN0IFttYXhBY2NlbCwgc2V0TWF4QWNjZWxdID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IHN0YXJ0ZWRIZXJlUmVmID0gdXNlUmVmKGZhbHNlKTsgIC8vIOOBk+OBrueUu+mdouOBp+mWi+Wni+OBl+OBn++8iOS9jee9ruOBryAwIOOBqOWIhuOBi+OBo+OBpuOBhOOCi++8iVxuXG4gIGNvbnN0IGVuYWJsZWQgPSByb2JvdFN0YXRlID09PSAnTUFOVUFMJztcbiAgLy8g6ZaL5aeL44Gn44GN44KL44Gu44Gv5Yid5pyf5YyW5riI44G/77yIUkVBRFnvvInjga7jgajjgY3jgaDjgZFcbiAgY29uc3QgY2FuU3RhcnQgPSByb2JvdFN0YXRlID09PSAnUkVBRFknO1xuXG4gIC8vIOmBuOOCk+OBp+OBhOOCi+i7iuOBruacgOWkp+mWi+W6puOCkuWPluW+l+OAgui7iuOBjOmBuOOBsOOCjOOBpuOBhOOBquOBkeOCjOOBsOODneODg+ODl+OCouODg+ODl1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghYWN0aXZlUHJvZmlsZUlkKSB7XG4gICAgICBzZXRQb3B1cCgnbm9fcHJvZmlsZScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBhcGlGZXRjaCgnR0VUJywgYC9hcGkvdjEvcHJvZmlsZXMvJHthY3RpdmVQcm9maWxlSWR9YCkudGhlbihwID0+IHtcbiAgICAgIGlmICghcCkgcmV0dXJuO1xuICAgICAgaWYgKHAubWF4X2JyYWtlX29wZW5pbmdfcGN0ICE9IG51bGwpIHNldE1heEJyYWtlKHAubWF4X2JyYWtlX29wZW5pbmdfcGN0KTtcbiAgICAgIGlmIChwLm1heF9hY2NlbF9vcGVuaW5nX3BjdCAhPSBudWxsKSBzZXRNYXhBY2NlbChwLm1heF9hY2NlbF9vcGVuaW5nX3BjdCk7XG4gICAgfSk7XG4gIH0sIFtdKTtcblxuICAvLyDmiYvli5XpgYvou6LkuK3jga/ku5bjg5rjg7zjgrjjgbjjga7pm6LohLHjgpLjg63jg4Pjgq9cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBzZXROYXZMb2NrKGVuYWJsZWQpO1xuICAgIHJldHVybiAoKSA9PiBzZXROYXZMb2NrKGZhbHNlKTtcbiAgfSwgW2VuYWJsZWRdKTtcblxuICAvLyDkvY3nva7jga7ooajnpLo6IE1BTlVBTCDkuK3jgavjgZPjga7nlLvpnaLjgafplovlp4vjgZfjgabjgYTjgarjgYTvvIjlho3oqq3jgb/ovrzjgb/jgarjganvvInjgajjgY3jga/kvY3nva7jgYzliIbjgYvjgonjgarjgYTjga7jgadcbiAgLy8g44CM4oCU44CN44Gr44GX44CB5qyh44Gu44K444On44Kw44Gu5b+c562U44Gn5Z+L44KB44KL44CCc3RlcCAwIOOBruOCuOODp+OCsOOBp+iqreOBv+ebtOOBmeaJi+OBr+S9v+OCj+OBquOBhFxuICAvLyDvvIjkvY3nva7jgYzjgq3jg6Pjg6rjg5bjg6zjg7zjgrfjg6fjg7Pnr4Tlm7Ljga7lpJbvvJ3ljp/ngrnjga7jgb7jgb7jgaDjgajjgIHnr4Tlm7Ljga7nq6/jgbjjg5rjg4Djg6vjgYzli5XjgYTjgabjgZfjgb7jgYbvvInjgIJcbiAgLy8gTUFOVUFMIOOBp+OBquOBj+OBquOBo+OBn+OCie+8iOe1guS6huOBp+S4oei7uOOBr+WOn+eCueOBuOaIu+OCi++8ieihqOekuuOCkiAwIOOBq+aIu+OBmeOAglxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmIChyb2JvdFN0YXRlID09PSAnTUFOVUFMJykge1xuICAgICAgaWYgKCFzdGFydGVkSGVyZVJlZi5jdXJyZW50KSB7XG4gICAgICAgIHNldEJyayh7IGN1cnJlbnRQb3M6IG51bGwgfSk7XG4gICAgICAgIHNldEFjYyh7IGN1cnJlbnRQb3M6IG51bGwgfSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHNldEJyayh7IGN1cnJlbnRQb3M6IDAgfSk7XG4gICAgICBzZXRBY2MoeyBjdXJyZW50UG9zOiAwIH0pO1xuICAgIH1cbiAgfSwgW3JvYm90U3RhdGVdKTtcblxuICAvLyDjgq3jg7zmk43kvZzvvIjjgq3jg6Pjg6rjg5bjg6zjg7zjgrfjg6fjg7PjgajlkIzjgZjlibLjgorlvZPjgabvvIk6IDMvMiA9IMKxMSBwdWxzZe+8iDAuMDEl77yJ44CBZS93ID0gwrExMOOAgWQvcyA9IMKxMTAw44CBYy94ID0gwrExMDAw77yIMTAl77yJ44CBVGFiID0g6Lu45YiH5pu/XG4gIHVzZUpvZ0tleXMoe1xuICAgIGVuYWJsZWQ6IGVuYWJsZWQgJiYgIWNvbmZpcm1TdGFydCAmJiAhY29uZmlybVN0b3AgJiYgIXBvcHVwLFxuICAgIHNlbGVjdGVkQXhpcywgc2V0U2VsZWN0ZWRBeGlzLFxuICAgIG9uSm9nOiBoYW5kbGVKb2csXG4gIH0pO1xuXG4gIC8vIOOCueOCpOODg+ODge+8iOOCueOCv+ODvOODiOODu1Djg7tO44O7RO+8ieOAguOCreODvOOBr+ODmuODgOODq+OBruOCreODvOOBqOWQjOOBmOadoeS7tu+8iOODneODg+ODl+OCouODg+ODl+ihqOekuuS4reOBr+WPjeW/nOOBl+OBquOBhO+8iVxuICBjb25zdCBzdyA9IHVzZU1hbnVhbFN3aXRjaGVzKHsgZW5hYmxlZCwga2V5c0VuYWJsZWQ6IGVuYWJsZWQgJiYgIWNvbmZpcm1TdGFydCAmJiAhY29uZmlybVN0b3AgJiYgIXBvcHVwIH0pO1xuXG4gIGZ1bmN0aW9uIHNldEF4aXNTdGF0ZShheGlzSWQsIHVwZGF0ZXIpIHtcbiAgICBpZiAoYXhpc0lkID09PSAnYnJha2UnKSBzZXRCcmsodXBkYXRlcik7XG4gICAgZWxzZSBzZXRBY2ModXBkYXRlcik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVKb2coYXhpc0lkLCBzdGVwKSB7XG4gICAgY29uc3QgciA9IGF3YWl0IGFwaUZldGNoKCdQT1NUJywgJy9hcGkvdjEvZHJpdmUvbWFudWFsL2pvZycsIHsgYXhpczogYXhpc0lkLCBzdGVwIH0pO1xuICAgIGlmICghcikgcmV0dXJuO1xuICAgIHNldEF4aXNTdGF0ZShheGlzSWQsIHMgPT4gKHsgLi4ucywgY3VycmVudFBvczogci5wb3NpdGlvbiA/PyBzLmN1cnJlbnRQb3MgfSkpO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlSG9tZSgpIHtcbiAgICAvLyBBUEkg44Gv6Lu444KS6YG444G544Gq44GE77yI5Lih6Lu444GM5Y6f54K544G45oi744KL77yJXG4gICAgY29uc3QgciA9IGF3YWl0IGFwaUZldGNoKCdQT1NUJywgJy9hcGkvdjEvZHJpdmUvbWFudWFsL2hvbWUnLCB7IGF4aXM6ICdicmFrZScgfSk7XG4gICAgaWYgKCFyKSByZXR1cm47XG4gICAgc2V0QnJrKHMgPT4gKHsgLi4ucywgY3VycmVudFBvczogMCB9KSk7XG4gICAgc2V0QWNjKHMgPT4gKHsgLi4ucywgY3VycmVudFBvczogMCB9KSk7XG4gICAgd2luZG93LnNob3dUb2FzdCgn5Lih6Lu444KS5Y6f54K544G45oi744GX44G+44GX44GfJywgJ3N1Y2Nlc3MnKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGhhbmRsZVN0YXJ0KCkge1xuICAgIHN0YXJ0ZWRIZXJlUmVmLmN1cnJlbnQgPSB0cnVlO1xuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2RyaXZlL21hbnVhbC9zdGFydCcpO1xuICAgIGlmICghcikgeyBzdGFydGVkSGVyZVJlZi5jdXJyZW50ID0gZmFsc2U7IHJldHVybjsgfVxuICAgIHdpbmRvdy5zaG93VG9hc3QoJ+aJi+WLlemBi+i7ouOCkumWi+Wni+OBl+OBvuOBl+OBnycsICdzdWNjZXNzJyk7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVTdG9wKCkge1xuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2RyaXZlL21hbnVhbC9zdG9wJyk7XG4gICAgaWYgKHIpIHtcbiAgICAgIHdpbmRvdy5zaG93VG9hc3QoJ+aJi+WLlemBi+i7ouOCkue1guS6huOBl+OBvuOBl+OBnycsICdzdWNjZXNzJyk7XG4gICAgICBzZXRDb25maXJtU3RvcChmYWxzZSk7XG4gICAgICBzdGFydGVkSGVyZVJlZi5jdXJyZW50ID0gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgLy8g6ZaL5bqmIFslXTog5L2N572uIFtwdWxzZV0g44GL44KJ5o+b566X44GZ44KL77yI6ZaL5bqm44Gu5a6a576p44GvIOWOn+eCuSAwJeODuzk1MDAgcHVsc2UgPSAxMDAl77yJ44CC5L2N572u44GM5YiG44GL44KJ44Gq44GE44Go44GN44GvIDDjgIJcbiAgY29uc3QgUFVMU0VfRlVMTCA9IDk1MDA7XG4gIGNvbnN0IHRvT3BlbmluZyA9IHBvcyA9PiAocG9zID09IG51bGwgPyAwIDogTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCAocG9zIC8gUFVMU0VfRlVMTCkgKiAxMDApKSk7XG4gIC8vIOaJi+WLlemBi+i7ouOCuOODp+ODluOBruWun+a4rOS9jee9ru+8iGludGVyYWN0aXZlX3N0YXR1c++8ieOBjOOBguOCjOOBsOOBneOCjOOCkuWEquWFiO+8iOWGjeiqreOBv+i+vOOBv+W+jOOCguWun+mam+OBqOS4gOiHtO+8ieOAgueEoeOBkeOCjOOBsOaTjeS9nOOBruW/nOetlOOBi+OCieimmuOBiOOBn+WApFxuICBjb25zdCBqb2IgPSByZWFsdGltZURhdGE/LmpvYiA/PyBudWxsO1xuICBjb25zdCBpc01hbnVhbEpvYiA9IGpvYj8ua2luZCA9PT0gJ2ludGVyYWN0aXZlJyAmJiBqb2I/LnB1cnBvc2UgPT09ICdtYW51YWwnO1xuICBjb25zdCBzdCA9IGlzTWFudWFsSm9iID8gKGpvYi5pbnRlcmFjdGl2ZV9zdGF0dXMgPz8gbnVsbCkgOiBudWxsO1xuICBjb25zdCBicmtQb3MgPSBzdD8uYnJha2VfcHVsc2UgPz8gYnJrLmN1cnJlbnRQb3M7XG4gIGNvbnN0IGFjY1BvcyA9IHN0Py5hY2NlbF9wdWxzZSA/PyBhY2MuY3VycmVudFBvcztcbiAgY29uc3QgYnJrT3BlbmluZ1BjdCA9IHRvT3BlbmluZyhicmtQb3MpO1xuICBjb25zdCBhY2NPcGVuaW5nUGN0ID0gdG9PcGVuaW5nKGFjY1Bvcyk7XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAncmVsYXRpdmUnLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDEwLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG5cbiAgICAgIHtwb3B1cCA9PT0gJ25vX3Byb2ZpbGUnICYmIChcbiAgICAgICAgPFZhbGlkYXRpb25Qb3B1cFxuICAgICAgICAgIG1lc3NhZ2U9XCLou4rjgpLpgbjmip7jgZfjgabjgY/jgaDjgZXjgYRcIlxuICAgICAgICAgIGFjdGlvbkxhYmVsPVwi6LuK5Lih44OX44Ot44OV44Kh44Kk44Or44G4XCJcbiAgICAgICAgICBvbkFjdGlvbj17KCkgPT4gc2V0TmF2KCdwcm9maWxlcycpfVxuICAgICAgICAvPlxuICAgICAgKX1cblxuICAgICAgeyFlbmFibGVkICYmICFjYW5TdGFydCAmJiAoXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDEwLCBhbGlnbkl0ZW1zOiAnY2VudGVyJyB9fT5cbiAgICAgICAgICA8Tm90ZSBzdHlsZT17eyBmbGV4OiAxIH19PuWFiOOBq+WIneacn+WMluOCkuWun+ihjOOBl+OBpuOBj+OBoOOBleOBhOOAguWIneacn+WMluOBjOe1guOCj+OCi++8iFJFQURZIOOBq+OBquOCi++8ieOBqOOAjOmWi+Wni+OAjeOCkuaKvOOBm+OBvuOBme+8iOePvuWcqDoge3JvYm90U3RhdGV977yJ44CCPC9Ob3RlPlxuICAgICAgICAgIDxCdG4gb25DbGljaz17KCkgPT4gc2V0TmF2KCdpbml0Jyl9PuWIneacn+WMluOBuDwvQnRuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICl9XG5cbiAgICAgIHsvKiBUb3A6IGF4aXMgcGFuZWxzIChmaWxsIHJlbWFpbmluZyBoZWlnaHQpICovfVxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogMTAsIGZsZXg6IDEsIG1pbkhlaWdodDogMCB9fT5cbiAgICAgICAgPEF4aXNKb2dcbiAgICAgICAgICBsYWJlbD1cIuODluODrOODvOOCrVwiIGF4aXNJZD1cImJyYWtlXCJcbiAgICAgICAgICBjdXJyZW50UG9zPXticmtQb3N9XG4gICAgICAgICAgb3BlbmluZ1BjdD17YnJrT3BlbmluZ1BjdH0gbWF4UGN0PXttYXhCcmFrZX1cbiAgICAgICAgICBvbkpvZz17aGFuZGxlSm9nfVxuICAgICAgICAgIGVuYWJsZWQ9e2VuYWJsZWR9IHNlbGVjdGVkPXtzZWxlY3RlZEF4aXMgPT09ICdicmFrZSd9IG9uU2VsZWN0PXtzZXRTZWxlY3RlZEF4aXN9XG4gICAgICAgIC8+XG4gICAgICAgIDxBeGlzSm9nXG4gICAgICAgICAgbGFiZWw9XCLjgqLjgq/jgrvjg6tcIiBheGlzSWQ9XCJhY2NlbFwiXG4gICAgICAgICAgY3VycmVudFBvcz17YWNjUG9zfVxuICAgICAgICAgIG9wZW5pbmdQY3Q9e2FjY09wZW5pbmdQY3R9IG1heFBjdD17bWF4QWNjZWx9XG4gICAgICAgICAgb25Kb2c9e2hhbmRsZUpvZ31cbiAgICAgICAgICBlbmFibGVkPXtlbmFibGVkfSBzZWxlY3RlZD17c2VsZWN0ZWRBeGlzID09PSAnYWNjZWwnfSBvblNlbGVjdD17c2V0U2VsZWN0ZWRBeGlzfVxuICAgICAgICAvPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHsvKiBCb3R0b206IHNob3J0Y3V0cyB8IHN0YXR1cyArIGJ1dHRvbiAqL31cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDEwIH19PlxuICAgICAgICA8Qm94IGxhYmVsPVwi44Kt44O844Oc44O844OJ44K344On44O844OI44Kr44OD44OIXCIgc3R5bGU9e3sgcGFkZGluZzogJzEwcHggMTJweCcsIGZsZXg6ICcwIDEgYXV0bycgfX0+XG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTIsIGxpbmVIZWlnaHQ6IDEuNywgZm9udEZhbWlseTogJ2luaGVyaXQnIH19PlxuICAgICAgICAgICAgPGRpdj4zIC8gMiAgOiDCsTAuMDEgJTwvZGl2PlxuICAgICAgICAgICAgPGRpdj5lIC8gdyAgOiDCsTAuMSAlPC9kaXY+XG4gICAgICAgICAgICA8ZGl2PmQgLyBzICA6IMKxMSAlPC9kaXY+XG4gICAgICAgICAgICA8ZGl2PmMgLyB4ICA6IMKxMTAgJTwvZGl2PlxuICAgICAgICAgICAgPGRpdj5UYWIgICAgOiDou7jliIfmm78gKOOCouOCr+OCu+ODqyDihpQg44OW44Os44O844KtKTwvZGl2PlxuICAgICAgICAgICAgPGRpdj7jg5Hjg43jg6vjgpLjgq/jg6rjg4Pjgq8gOiDjgZ3jga7ou7jjgpLmk43kvZzlr77osaHjgavjgZnjgos8L2Rpdj5cbiAgICAgICAgICAgIDxkaXY+dSAvIGkgLyBvIC8gcCA6IOOCueOCv+ODvOODiCAvIFAgLyBOIC8gRO+8iOaKvOOBl+OBpuOBhOOCi+mWk++8iTwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L0JveD5cblxuICAgICAgICA8U3dpdGNoUGFuZWwgZW5hYmxlZD17ZW5hYmxlZH0gcHJlc3NlZD17c3cucHJlc3NlZH0gZG93bj17c3cuZG93bn0gdXA9e3N3LnVwfSAvPlxuXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDEwLCBmbGV4OiAxIH19PlxuICAgICAgICAgIDxCb3ggc3R5bGU9e3sgcGFkZGluZzogJzEwcHggMTRweCcsIGZvbnRTaXplOiAxMywgZmxleDogMSB9fT5cbiAgICAgICAgICAgIDxSb3cgY2VsbHM9e1tbJ+Wun+i7iumAnycsICAgICAgICcxLjRmciddLCBbYCR7KHJlYWx0aW1lRGF0YS5hY3R1YWxfc3BlZWRfa21oID8/IDApLnRvRml4ZWQoMSl9IGttL2hgLCAnMWZyJywgJ21vbm8nXV19IC8+XG4gICAgICAgICAgICA8Um93IGNlbGxzPXtbWyfjg5bjg6zjg7zjgq3plovluqYnLCAnMS40ZnInXSwgW2Jya1BvcyA9PSBudWxsID8gXCLigJRcIiA6IGAke2Jya09wZW5pbmdQY3QudG9GaXhlZCgyKX0gJWAsICcxZnInLCAnbW9ubyddXX0gLz5cbiAgICAgICAgICAgIDxSb3cgY2VsbHM9e1tbJ+OCouOCr+OCu+ODq+mWi+W6picsICcxLjRmciddLCBbYWNjUG9zID09IG51bGwgPyBcIuKAlFwiIDogYCR7YWNjT3BlbmluZ1BjdC50b0ZpeGVkKDIpfSAlYCwgJzFmcicsICdtb25vJ11dfSAvPlxuICAgICAgICAgIDwvQm94PlxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZmxleDogMSwgZ2FwOiA2IH19PlxuICAgICAgICAgICAgPEJ0biBvbkNsaWNrPXtoYW5kbGVIb21lfSBkaXNhYmxlZD17IWVuYWJsZWR9PuS4oei7uOOCkuWOn+eCueOBuDwvQnRuPlxuICAgICAgICAgICAge3JvYm90U3RhdGUgPT09ICdNQU5VQUwnID8gKFxuICAgICAgICAgICAgICA8QnRuIGRhbmdlciBiaWcgc3R5bGU9e3sgZmxleDogMSB9fSBvbkNsaWNrPXsoKSA9PiBzZXRDb25maXJtU3RvcCh0cnVlKX0+4pagIOmBi+i7oue1guS6hjwvQnRuPlxuICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgPEJ0biBiaWcgZGlzYWJsZWQ9eyFjYW5TdGFydH0gc3R5bGU9e3sgZmxleDogMSwgYm9yZGVyQ29sb3I6ICcjM2M4YzNjJywgYmFja2dyb3VuZDogJyMwZTIyMGUnLCBjb2xvcjogJyM2OGQ0NjgnIH19XG4gICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4geyBpZiAoY2FuU3RhcnQpIHNldENvbmZpcm1TdGFydCh0cnVlKTsgfX0+6ZaL5aeLPC9CdG4+XG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICB7Y29uZmlybVN0YXJ0ICYmIChcbiAgICAgICAgPENvbmZpcm1TdG9wUG9wdXBcbiAgICAgICAgICBtZXNzYWdlPVwi6ZaL5aeL44GX44G+44GZ44GL77yfXCJcbiAgICAgICAgICBvblllcz17KCkgPT4geyBoYW5kbGVTdGFydCgpOyBzZXRDb25maXJtU3RhcnQoZmFsc2UpOyB9fVxuICAgICAgICAgIG9uTm89eygpID0+IHNldENvbmZpcm1TdGFydChmYWxzZSl9XG4gICAgICAgIC8+XG4gICAgICApfVxuXG4gICAgICB7Y29uZmlybVN0b3AgJiYgKFxuICAgICAgICA8Q29uZmlybVN0b3BQb3B1cFxuICAgICAgICAgIG1lc3NhZ2U9XCLpgYvou6LjgpLntYLkuobjgZfjgb7jgZnjgYvvvJ9cIlxuICAgICAgICAgIG9uWWVzPXthc3luYyAoKSA9PiB7IGF3YWl0IHN3LnVwKHN3LnByZXNzZWQpOyBoYW5kbGVTdG9wKCk7IH19XG4gICAgICAgICAgb25Obz17KCkgPT4gc2V0Q29uZmlybVN0b3AoZmFsc2UpfVxuICAgICAgICAvPlxuICAgICAgKX1cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxud2luZG93Lk1hbnVhbFNjcmVlbiA9IE1hbnVhbFNjcmVlbjtcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7MEJBQ0EsdUtBQUFBLENBQUEsRUFBQUMsQ0FBQSxFQUFBQyxDQUFBLHdCQUFBQyxNQUFBLEdBQUFBLE1BQUEsT0FBQUMsQ0FBQSxHQUFBRixDQUFBLENBQUFHLFFBQUEsa0JBQUFDLENBQUEsR0FBQUosQ0FBQSxDQUFBSyxXQUFBLDhCQUFBQyxFQUFBTixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFDLENBQUEsR0FBQUwsQ0FBQSxJQUFBQSxDQUFBLENBQUFNLFNBQUEsWUFBQUMsU0FBQSxHQUFBUCxDQUFBLEdBQUFPLFNBQUEsRUFBQUMsQ0FBQSxHQUFBQyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxDQUFBQyxTQUFBLFVBQUFLLG1CQUFBLENBQUFILENBQUEsdUJBQUFWLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFFLENBQUEsRUFBQUMsQ0FBQSxFQUFBRyxDQUFBLEVBQUFJLENBQUEsTUFBQUMsQ0FBQSxHQUFBWCxDQUFBLFFBQUFZLENBQUEsT0FBQUMsQ0FBQSxLQUFBRixDQUFBLEtBQUFiLENBQUEsS0FBQWdCLENBQUEsRUFBQXBCLENBQUEsRUFBQXFCLENBQUEsRUFBQUMsQ0FBQSxFQUFBTixDQUFBLEVBQUFNLENBQUEsQ0FBQUMsSUFBQSxDQUFBdkIsQ0FBQSxNQUFBc0IsQ0FBQSxXQUFBQSxFQUFBckIsQ0FBQSxFQUFBQyxDQUFBLFdBQUFNLENBQUEsR0FBQVAsQ0FBQSxFQUFBUSxDQUFBLE1BQUFHLENBQUEsR0FBQVosQ0FBQSxFQUFBbUIsQ0FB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
