// 自動生成: js/app.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// ── localStorage helpers ──────────────────────────────────
function lsGet(key) {
  var fallback = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  try {
    var _localStorage$getItem;
    return (_localStorage$getItem = localStorage.getItem(key)) !== null && _localStorage$getItem !== void 0 ? _localStorage$getItem : fallback;
  } catch (_unused) {
    return fallback;
  }
}
function lsSet(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);else localStorage.setItem(key, value);
  } catch (_unused2) {}
}

// ── 操作権のためのウィンドウの印 ─────────────────────────────
// client_id: タブごと・読み直しで残る（sessionStorage）。instance_id: 読み込みのたびに新しく作る（メモリのみ）。
// LAN 内の http 配信では crypto.randomUUID が使えないことがあるので、代わりの作り方を持つ
function makeUuid() {
  try {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      var b = window.crypto.getRandomValues(new Uint8Array(16));
      return Array.from(b, function (x) {
        return x.toString(16).padStart(2, '0');
      }).join('');
    }
  } catch (e) {/* 下の代わりを使う */}
  return "".concat(Date.now().toString(16), "-").concat(Math.random().toString(16).slice(2), "-").concat(Math.random().toString(16).slice(2));
}
function newClientId() {
  var id = makeUuid();
  try {
    sessionStorage.setItem('drv_client_id', id);
  } catch (e) {/* 保存できなくてもこのページの間は使える */}
  window.__drvClientId = id;
  return id;
}
(function initControlIds() {
  var id = null;
  try {
    id = sessionStorage.getItem('drv_client_id');
  } catch (e) {/* 無視 */}
  if (id) window.__drvClientId = id;else newClientId();
  window.__drvInstanceId = makeUuid();
})();
// 変更系の API・WebSocket に付けるヘッダ（サーバーが操作権の持ち主か見る）
window.drvControlHeaders = function (extra) {
  return _objectSpread(_objectSpread({}, extra || {}), {}, {
    'X-Client-Id': window.__drvClientId,
    'X-Instance-Id': window.__drvInstanceId
  });
};
var PING_INTERVAL_MS = 2000; // サーバーの PING_INTERVAL_S と同じ

// ── Global state context ──────────────────────────────────
var AppContext = React.createContext(null);
var REALTIME_BUF_SIZE = 800; // ~80 seconds at 100ms
var INIT_REALTIME = {
  robot_state: 'BOOTING',
  actual_speed_kmh: 0,
  ref_speed_kmh: 0,
  accel_opening: 0,
  brake_opening: 0,
  accel_current_ma: 0,
  brake_current_ma: 0,
  init_steps: []
};

// ── ブラウザ側のエラーをサーバーのエラーページへ記録する ─────────────────
// 記録は制御に影響させない: 待たず、失敗してもトーストを出さない（出すとまた記録して無限ループになる）
function reportClientError(message, kind, stack) {
  try {
    var text = String(message !== null && message !== void 0 ? message : '').slice(0, 4000);
    if (!text || text.startsWith('ResizeObserver loop')) return;
    fetch('/api/v1/errors/client', {
      method: 'POST',
      headers: window.drvControlHeaders({
        'Content-Type': 'application/json'
      }),
      body: JSON.stringify({
        message: text,
        kind: kind,
        stack: stack ? String(stack).slice(0, 8000) : null,
        url: String(location.href).slice(0, 500)
      }),
      keepalive: true
    })["catch"](function () {});
  } catch (e) {/* 記録できなくても何もしない */}
}
window.addEventListener('error', function (ev) {
  var where = ev.filename ? " (".concat(ev.filename, ":").concat(ev.lineno, ")") : '';
  reportClientError("".concat(ev.message || '画面のエラー').concat(where), 'onerror', ev.error && ev.error.stack);
});
window.addEventListener('unhandledrejection', function (ev) {
  var r = ev.reason;
  reportClientError("\u672A\u51E6\u7406\u306E Promise \u306E\u5931\u6557: ".concat(r && r.message ? r.message : String(r)), 'unhandledrejection', r && r.stack);
});

// ── Toast system ──────────────────────────────────────────
function showToast(msg) {
  var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'info';
  if (type === 'error') reportClientError(msg, 'toast');
  var container = document.getElementById('toast-container');
  var el = document.createElement('div');
  el.className = "toast".concat(type === 'error' ? ' error' : type === 'success' ? ' success' : '');
  el.textContent = msg;
  container.appendChild(el);
  // エラーは「何が起きたか・次にすること」を読む時間を長めに取る
  setTimeout(function () {
    return el.remove();
  }, type === 'error' ? 9000 : 3500);
}
window.showToast = showToast;

// ── API client ────────────────────────────────────────────
function apiFetch(_x, _x2) {
  return _apiFetch.apply(this, arguments);
}
function _apiFetch() {
  _apiFetch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(method, path) {
    var body,
      isFormData,
      opts,
      res,
      json,
      e,
      _args7 = arguments,
      _t5;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          body = _args7.length > 2 && _args7[2] !== undefined ? _args7[2] : null;
          isFormData = _args7.length > 3 && _args7[3] !== undefined ? _args7[3] : false;
          _context7.p = 1;
          opts = {
            method: method,
            headers: window.drvControlHeaders()
          };
          if (body) {
            if (isFormData) {
              opts.body = body;
            } else {
              opts.headers = window.drvControlHeaders({
                'Content-Type': 'application/json'
              });
              opts.body = JSON.stringify(body);
            }
          }
          _context7.n = 2;
          return fetch(path, opts);
        case 2:
          res = _context7.v;
          if (!(res.status === 204)) {
            _context7.n = 3;
            break;
          }
          return _context7.a(2, {});
        case 3:
          _context7.n = 4;
          return res.json()["catch"](function () {
            return {};
          });
        case 4:
          json = _context7.v;
          if (!(res.status === 403)) {
            _context7.n = 5;
            break;
          }
          // 閲覧用のウィンドウ（操作権なし）からの操作
          showToast(json.detail || '閲覧用のウィンドウでは操作できません', 'error');
          return _context7.a(2, null);
        case 5:
          if (res.ok) {
            _context7.n = 6;
            break;
          }
          // 409/422/423/503 などは「何が起きたか」と「次にすること」の 2 行にする（job-utils.js）
          e = window.describeApiError(res.status, json.detail, res.statusText);
          showToast(e.next ? "".concat(e.what, "\n\u6B21\u306B\u3059\u308B\u3053\u3068: ").concat(e.next) : e.what, 'error');
          return _context7.a(2, null);
        case 6:
          return _context7.a(2, json);
        case 7:
          _context7.p = 7;
          _t5 = _context7.v;
          showToast("\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u30A8\u30E9\u30FC: ".concat(_t5.message), 'error');
          return _context7.a(2, null);
      }
    }, _callee7, null, [[1, 7]]);
  }));
  return _apiFetch.apply(this, arguments);
}
window.apiFetch = apiFetch;

// ── Root App ──────────────────────────────────────────────
function App() {
  var _NAV_LABEL$nav, _ref6, _ref7, _ref8, _realtimeData$sequenc, _realtimeData$job, _realtimeData$job2, _realtimeData$sequenc2, _realtimeData$job3, _realtimeData$job4;
  var _React = React,
    useState = _React.useState,
    useEffect = _React.useEffect,
    useRef = _React.useRef,
    useCallback = _React.useCallback;

  // ホーム画面は廃止（保存されていた 'home' は初期化へ）。既定の画面は初期化
  var _useState = useState(function () {
      var v = lsGet('drv_nav', 'init');
      return v === 'home' ? 'init' : v;
    }),
    _useState2 = _slicedToArray(_useState, 2),
    nav = _useState2[0],
    setNav = _useState2[1];
  var _useState3 = useState('BOOTING'),
    _useState4 = _slicedToArray(_useState3, 2),
    robotState = _useState4[0],
    setRobotState = _useState4[1];
  var _useState5 = useState(function () {
      return lsGet('drv_profile_id', null);
    }),
    _useState6 = _slicedToArray(_useState5, 2),
    activeProfileId = _useState6[0],
    setActiveProfileId = _useState6[1];
  var _useState7 = useState(function () {
      return lsGet('drv_profile_name', null);
    }),
    _useState8 = _slicedToArray(_useState7, 2),
    activeProfileName = _useState8[0],
    setActiveProfileName = _useState8[1];
  var _useState9 = useState(function () {
      return lsGet('drv_mode_id', null);
    }),
    _useState0 = _slicedToArray(_useState9, 2),
    activeModeId = _useState0[0],
    setActiveModeId = _useState0[1];
  var _useState1 = useState(function () {
      return lsGet('drv_mode_name', null);
    }),
    _useState10 = _slicedToArray(_useState1, 2),
    activeModeName = _useState10[0],
    setActiveModeName = _useState10[1];
  // 'mode'（走行モード）| 'schedule'（タイムスケジュール）。TopBar の mode 表示と
  // 自動運転ページでどちらの開始/停止APIを叩くかを切り替えるために使う。
  var _useState11 = useState(function () {
      return lsGet('drv_mode_kind', 'mode');
    }),
    _useState12 = _slicedToArray(_useState11, 2),
    activeModeKind = _useState12[0],
    setActiveModeKind = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    upsLoss = _useState14[0],
    setUpsLoss = _useState14[1];
  var _useState15 = useState(true),
    _useState16 = _slicedToArray(_useState15, 2),
    upsInstalled = _useState16[0],
    setUpsInstalled = _useState16[1]; // devices.ups（false なら右上に UPS 表示を出さない）
  var _useState17 = useState(false),
    _useState18 = _slicedToArray(_useState17, 2),
    navLock = _useState18[0],
    setNavLock = _useState18[1];
  var _useState19 = useState(INIT_REALTIME),
    _useState20 = _slicedToArray(_useState19, 2),
    realtimeData = _useState20[0],
    setRealtimeData = _useState20[1];
  // 操作権: null（未決定）| 'operator' | 'viewer'。chooser は「操作」「閲覧」を選ぶ画面を出すか
  var _useState21 = useState(null),
    _useState22 = _slicedToArray(_useState21, 2),
    controlRole = _useState22[0],
    setControlRoleState = _useState22[1];
  var _useState23 = useState(false),
    _useState24 = _slicedToArray(_useState23, 2),
    chooser = _useState24[0],
    setChooser = _useState24[1];
  var controlRoleRef = useRef(null);
  var setControlRole = useCallback(function (role) {
    controlRoleRef.current = role;
    window.__drvViewer = role === 'viewer';
    setControlRoleState(role);
  }, []);
  var realtimeBuf = useRef([]);

  // ── Persist nav / profile / mode to localStorage ─────────
  useEffect(function () {
    lsSet('drv_nav', nav);
  }, [nav]);
  useEffect(function () {
    lsSet('drv_profile_id', activeProfileId);
  }, [activeProfileId]);
  useEffect(function () {
    lsSet('drv_profile_name', activeProfileName);
  }, [activeProfileName]);
  useEffect(function () {
    lsSet('drv_mode_id', activeModeId);
  }, [activeModeId]);
  useEffect(function () {
    lsSet('drv_mode_name', activeModeName);
  }, [activeModeName]);
  useEffect(function () {
    lsSet('drv_mode_kind', activeModeKind);
  }, [activeModeKind]);

  // ── System state screen override ─────────────────────────
  var _useState25 = useState(null),
    _useState26 = _slicedToArray(_useState25, 2),
    systemScreen = _useState26[0],
    setSystemScreen = _useState26[1];
  var wsRef = useRef(null);
  var reconnectTimer = useRef(null);
  var connectWS = useCallback(function () {
    if (wsRef.current && wsRef.current.readyState < 2) return;
    var proto = location.protocol === 'https:' ? 'wss' : 'ws';
    var q = "client_id=".concat(encodeURIComponent(window.__drvClientId), "&instance_id=").concat(encodeURIComponent(window.__drvInstanceId));
    var ws = new WebSocket("".concat(proto, "://").concat(location.host, "/ws/realtime?").concat(q));
    wsRef.current = ws;
    var pingTimer = null;

    // 読み直し（F5）・つなぎ直しでバッファが空のとき、サーバーが覚えている最近の値で埋める（過去の軌跡が消えないように）
    ws.onopen = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var _h$samples, res, h, now, past, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            // 操作権の持ち主は 2 s ごとの ping で生きていると示す（切れた接続の再接続でも毎回張り直す）
            pingTimer = setInterval(function () {
              try {
                if (ws.readyState === 1) ws.send('ping');
              } catch (e) {/* 無視 */}
            }, PING_INTERVAL_MS);
            if (!(realtimeBuf.current.length > 0)) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            _context.p = 1;
            _context.n = 2;
            return fetch('/api/v1/drive/history');
          case 2:
            res = _context.v;
            if (res.ok) {
              _context.n = 3;
              break;
            }
            return _context.a(2);
          case 3:
            _context.n = 4;
            return res.json();
          case 4:
            h = _context.v;
            now = Date.now();
            past = ((_h$samples = h.samples) !== null && _h$samples !== void 0 ? _h$samples : []).map(function (p) {
              return _objectSpread(_objectSpread({}, p), {}, {
                ts: now - p.age_ms
              });
            });
            if (past.length > 0 && realtimeBuf.current.length < past.length) {
              realtimeBuf.current = past.concat(realtimeBuf.current.filter(function (d) {
                return d.ts > past[past.length - 1].ts;
              }));
            }
            _context.n = 6;
            break;
          case 5:
            _context.p = 5;
            _t = _context.v;
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[1, 5]]);
    }));
    ws.onmessage = function (ev) {
      var _d$ups_on_battery;
      var d;
      try {
        d = JSON.parse(ev.data);
      } catch (_unused3) {
        return;
      }
      // 接続直後の操作権の判定（配信本体ではないのでバッファには入れない）
      if (d.type === 'control') {
        if (d.role === 'operator') {
          setControlRole('operator');
          setChooser(false);
        } else if (d.role === 'duplicate') {
          // タブの複製: 別の印を作り直してつなぎ直し、選ぶ画面を出す
          newClientId();
          setControlRole(null);
          ws.close();
        } else if (controlRoleRef.current === 'operator') {
          // 操作権が切れていた（長いネット断など）。自動では取り直さない
          setControlRole('viewer');
          setChooser(false);
          showToast('操作権が切れたため閲覧に切り替えました。操作するには読み直して「操作」を選んでください', 'info');
        } else if (controlRoleRef.current === null) {
          setChooser(true);
        }
        return;
      }
      var state = d.robot_state;
      setRobotState(state);
      setUpsLoss((_d$ups_on_battery = d.ups_on_battery) !== null && _d$ups_on_battery !== void 0 ? _d$ups_on_battery : false);
      setRealtimeData(d);

      // push to ring buffer
      var buf = realtimeBuf.current;
      buf.push(_objectSpread(_objectSpread({}, d), {}, {
        ts: Date.now()
      }));
      if (buf.length > REALTIME_BUF_SIZE) buf.splice(0, buf.length - REALTIME_BUF_SIZE);

      // automatic screen transitions based on robot state
      setSystemScreen(function (prev) {
        if (state === 'AC_LOSS') return 'ac_loss';
        if (state === 'EMERGENCY') return null; // handled inline
        if (state === 'BOOTING') return 'booting';
        if (state === 'ERROR') return 'error';
        return null;
      });
    };
    ws.onclose = function () {
      clearInterval(pingTimer);
      clearTimeout(reconnectTimer.current);
      reconnectTimer.current = setTimeout(connectWS, 2000);
    };
    ws.onerror = function () {
      return ws.close();
    };
  }, []);
  useEffect(function () {
    connectWS();
    apiFetch('GET', '/api/v1/drive/status').then(/*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(d) {
        var _d$devices, _d$active_profile_id;
        var serverProfileId, profile;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              if (d) {
                _context2.n = 1;
                break;
              }
              return _context2.a(2);
            case 1:
              setRobotState(d.robot_state);
              setUpsInstalled(((_d$devices = d.devices) === null || _d$devices === void 0 ? void 0 : _d$devices.ups) !== false);
              serverProfileId = (_d$active_profile_id = d.active_profile_id) !== null && _d$active_profile_id !== void 0 ? _d$active_profile_id : null;
              if (!serverProfileId) {
                _context2.n = 4;
                break;
              }
              setActiveProfileId(serverProfileId);
              if (!(serverProfileId !== lsGet('drv_profile_id'))) {
                _context2.n = 3;
                break;
              }
              _context2.n = 2;
              return apiFetch('GET', "/api/v1/profiles/".concat(serverProfileId));
            case 2:
              profile = _context2.v;
              if (profile) {
                setActiveProfileName(profile.name);
              } else {
                setActiveProfileId(null);
                setActiveProfileName(null);
              }
            case 3:
              _context2.n = 5;
              break;
            case 4:
              setActiveProfileId(null);
              setActiveProfileName(null);
            case 5:
              return _context2.a(2);
          }
        }, _callee2);
      }));
      return function (_x3) {
        return _ref2.apply(this, arguments);
      };
    }());
    return function () {
      if (wsRef.current) wsRef.current.close();
      clearTimeout(reconnectTimer.current);
    };
  }, [connectWS]);

  // 選んでいる走行モード・スケジュール・シーケンスがサーバーにまだ有るか確かめる（段 D）。
  // 選択はブラウザの localStorage だけにあり、別のブラウザで消されることがある。
  // トーストを出さないよう素の fetch を使う。無ければ選択を外し、名前が変わっていれば直す
  var recheckSelection = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
    var id, kind, base, res, d, _t2;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          id = lsGet('drv_mode_id', null);
          if (id) {
            _context3.n = 1;
            break;
          }
          return _context3.a(2);
        case 1:
          kind = lsGet('drv_mode_kind', 'mode');
          base = kind === 'schedule' ? 'schedules' : kind === 'sequence' ? 'sequences' : 'modes';
          _context3.p = 2;
          _context3.n = 3;
          return fetch("/api/v1/".concat(base, "/").concat(encodeURIComponent(id)));
        case 3:
          res = _context3.v;
          if (!(res.status === 404 || res.status === 400 || res.status === 422)) {
            _context3.n = 4;
            break;
          }
          setActiveModeId(null);
          setActiveModeName(null);
          _context3.n = 6;
          break;
        case 4:
          if (!res.ok) {
            _context3.n = 6;
            break;
          }
          _context3.n = 5;
          return res.json();
        case 5:
          d = _context3.v;
          if (d !== null && d !== void 0 && d.name && d.name !== lsGet('drv_mode_name', null)) setActiveModeName(d.name);
        case 6:
          _context3.n = 8;
          break;
        case 7:
          _context3.p = 7;
          _t2 = _context3.v;
        case 8:
          return _context3.a(2);
      }
    }, _callee3, null, [[2, 7]]);
  })), []);
  useEffect(function () {
    recheckSelection();
  }, [recheckSelection]);
  var ctx = {
    recheckSelection: recheckSelection,
    nav: nav,
    setNav: setNav,
    robotState: robotState,
    activeProfileId: activeProfileId,
    setActiveProfileId: setActiveProfileId,
    activeProfileName: activeProfileName,
    setActiveProfileName: setActiveProfileName,
    activeModeId: activeModeId,
    setActiveModeId: setActiveModeId,
    activeModeName: activeModeName,
    setActiveModeName: setActiveModeName,
    activeModeKind: activeModeKind,
    setActiveModeKind: setActiveModeKind,
    upsLoss: upsLoss,
    navLock: navLock,
    setNavLock: setNavLock,
    realtimeData: realtimeData,
    realtimeBuf: realtimeBuf,
    controlRole: controlRole,
    showToast: showToast,
    apiFetch: apiFetch
  };

  // ── 操作・閲覧の選択 ─────────────────────────────────────
  var _useState27 = useState(false),
    _useState28 = _slicedToArray(_useState27, 2),
    controlHeld = _useState28[0],
    setControlHeld = _useState28[1];
  useEffect(function () {
    if ((realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.control_held) !== undefined) setControlHeld(!!realtimeData.control_held);
  }, [realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.control_held]);
  var refreshControl = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
    var q, res, s, _t3;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          _context4.p = 0;
          q = "client_id=".concat(encodeURIComponent(window.__drvClientId), "&instance_id=").concat(encodeURIComponent(window.__drvInstanceId));
          _context4.n = 1;
          return fetch("/api/v1/control?".concat(q));
        case 1:
          res = _context4.v;
          if (!res.ok) {
            _context4.n = 3;
            break;
          }
          _context4.n = 2;
          return res.json();
        case 2:
          s = _context4.v;
          setControlHeld(!!s.held && !s.mine);
        case 3:
          _context4.n = 5;
          break;
        case 4:
          _context4.p = 4;
          _t3 = _context4.v;
        case 5:
          return _context4.a(2);
      }
    }, _callee4, null, [[0, 4]]);
  })), []);
  useEffect(function () {
    if (chooser) refreshControl();
  }, [chooser]);
  var claimControl = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
    var res, j, _t4;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          _context5.p = 0;
          _context5.n = 1;
          return fetch('/api/v1/control/claim', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              client_id: window.__drvClientId,
              instance_id: window.__drvInstanceId
            })
          });
        case 1:
          res = _context5.v;
          if (!res.ok) {
            _context5.n = 2;
            break;
          }
          setControlRole('operator');
          setChooser(false);
          return _context5.a(2);
        case 2:
          _context5.n = 3;
          return res.json()["catch"](function () {
            return {};
          });
        case 3:
          j = _context5.v;
          showToast(j.detail || '操作権を取れませんでした', 'info');
          _context5.n = 5;
          break;
        case 4:
          _context5.p = 4;
          _t4 = _context5.v;
          showToast("\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u30A8\u30E9\u30FC: ".concat(_t4.message), 'error');
        case 5:
          refreshControl();
        case 6:
          return _context5.a(2);
      }
    }, _callee5, null, [[0, 4]]);
  })), []);
  var viewOnly = useCallback(function () {
    setControlRole('viewer');
    setChooser(false);
  }, []);

  // ── Determine which screen to render ─────────────────────
  function renderScreen() {
    // 非常停止中・エラー中でも、「ログを確認」ではログ画面を見られる（解除・復旧はしない）。上に戻る帯を出す
    var logsOverlay = nav === 'logs' && (robotState === 'EMERGENCY' || systemScreen === 'error');
    if (logsOverlay) {
      var isEmg = robotState === 'EMERGENCY' && systemScreen !== 'error';
      return React.createElement(React.Fragment, null, React.createElement('div', {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '6px 12px',
          marginBottom: 6,
          border: '1.5px solid #943030',
          background: '#2a1212',
          borderRadius: 4,
          flexShrink: 0
        }
      }, React.createElement('span', {
        style: {
          color: '#e05050',
          fontWeight: 700,
          fontSize: 14
        }
      }, isEmg ? '非常停止中です（解除していません）' : 'エラー状態です（復旧していません）'), React.createElement('div', {
        style: {
          flex: 1
        }
      }), React.createElement(window.Btn, {
        onClick: function onClick() {
          return setNav('init');
        }
      }, isEmg ? '非常停止の画面へ戻る' : 'エラーの画面へ戻る')), React.createElement(window.LogsScreen));
    }

    // System-level overrides
    if (systemScreen === 'ac_loss') return React.createElement(window.EmergencyResetScreen); // AC 断も非常停止の画面にまとめた（きっかけは 1 行で出す）
    if (systemScreen === 'booting') return React.createElement(window.BootingScreen);
    if (systemScreen === 'error') return React.createElement(window.ErrorScreen);

    // Emergency can overlay on any screen
    if (robotState === 'EMERGENCY') return React.createElement(window.EmergencyResetScreen);
    switch (nav) {
      case 'init':
        return React.createElement(window.InitScreen);
      case 'profiles':
        return React.createElement(window.ProfilesScreen);
      case 'calibration':
        return React.createElement(window.CalibrationScreen);
      case 'modes':
        return React.createElement(window.ModesScreen);
      case 'learning':
        return React.createElement(window.LearningScreen);
      case 'auto':
        return React.createElement(window.AutoDriveScreen);
      case 'manual':
        return React.createElement(window.ManualScreen);
      case 'schedule':
        return React.createElement(window.ScheduleScreen);
      case 'sequence':
        return React.createElement(window.SequenceScreen);
      case 'logs':
        return React.createElement(window.LogsScreen);
      case 'errors':
        return React.createElement(window.ErrorsScreen);
      default:
        return React.createElement(window.InitScreen);
    }
  }

  // 閲覧中でも、ログ・エラーの画面（本物の画面のとき）は制限しない。非常停止・エラーの全画面などは制限する
  var logsOverlayNow = nav === 'logs' && (robotState === 'EMERGENCY' || systemScreen === 'error');
  var realScreenNow = logsOverlayNow || !systemScreen && robotState !== 'EMERGENCY';
  var viewerLock = controlRole === 'viewer' && !((nav === 'logs' || nav === 'errors') && realScreenNow);

  // 操作・閲覧が決まるまで: サーバーの判定が来るまでは何も出さず、来たら選ぶ画面を出す
  if (controlRole === null) {
    return React.createElement(AppContext.Provider, {
      value: ctx
    }, React.createElement('div', {
      style: {
        width: '100%',
        height: '100%',
        background: window.PAPER,
        color: window.INK,
        display: 'flex',
        flexDirection: 'column'
      }
    }, chooser ? React.createElement(window.ControlChooserScreen, {
      held: controlHeld,
      onOperate: claimControl,
      onView: viewOnly
    }) : null));
  }
  return React.createElement(AppContext.Provider, {
    value: ctx
  }, React.createElement(window.Frame, {
    state: robotState,
    screen: (_NAV_LABEL$nav = NAV_LABEL[nav]) !== null && _NAV_LABEL$nav !== void 0 ? _NAV_LABEL$nav : nav,
    activeNav: nav,
    viewer: controlRole === 'viewer',
    viewerLock: viewerLock,
    upsLoss: upsLoss,
    upsInstalled: upsInstalled,
    locked: navLock,
    profileName: activeProfileName,
    // 走っているモード走行・スケジュール・シーケンスがあれば、ブラウザの選択よりそれを出す（段 B）
    modeName: (_ref6 = (_ref7 = (_ref8 = (realtimeData === null || realtimeData === void 0 || (_realtimeData$sequenc = realtimeData.sequence) === null || _realtimeData$sequenc === void 0 ? void 0 : _realtimeData$sequenc.state) === 'running' ? realtimeData.sequence.name : null) !== null && _ref8 !== void 0 ? _ref8 : realtimeData === null || realtimeData === void 0 || (_realtimeData$job = realtimeData.job) === null || _realtimeData$job === void 0 ? void 0 : _realtimeData$job.mode_name) !== null && _ref7 !== void 0 ? _ref7 : realtimeData === null || realtimeData === void 0 || (_realtimeData$job2 = realtimeData.job) === null || _realtimeData$job2 === void 0 ? void 0 : _realtimeData$job2.schedule_name) !== null && _ref6 !== void 0 ? _ref6 : activeModeName,
    // 見出しの種類（mode / スケジュール / シーケンス）。走っているものがあればそれ、無ければ選択の種類
    modeLabel: (realtimeData === null || realtimeData === void 0 || (_realtimeData$sequenc2 = realtimeData.sequence) === null || _realtimeData$sequenc2 === void 0 ? void 0 : _realtimeData$sequenc2.state) === 'running' ? 'シーケンス' : realtimeData !== null && realtimeData !== void 0 && (_realtimeData$job3 = realtimeData.job) !== null && _realtimeData$job3 !== void 0 && _realtimeData$job3.mode_name ? 'mode' : realtimeData !== null && realtimeData !== void 0 && (_realtimeData$job4 = realtimeData.job) !== null && _realtimeData$job4 !== void 0 && _realtimeData$job4.schedule_name ? 'スケジュール' : activeModeKind === 'sequence' ? 'シーケンス' : activeModeKind === 'schedule' ? 'スケジュール' : 'mode',
    onNav: function onNav(key) {
      if (navLock && key !== nav) {
        showToast('実行中は他のページに移動できません', 'error');
        return;
      }
      setNav(key);
    },
    // 非常停止オーバーレイの「初期化画面へ」。スイッチ解除後、まず非常停止を
    // リセット（EMERGENCY → STANDBY）してから初期化画面へ遷移する。
    // リセットしないと robotState が EMERGENCY のままでオーバーレイが消えない。
    onGoInit: function () {
      var _onGoInit = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
        var r;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.n) {
            case 0:
              _context6.n = 1;
              return apiFetch('POST', '/api/v1/drive/reset-emergency');
            case 1:
              r = _context6.v;
              if (r) {
                showToast('非常停止をリセットしました', 'success');
                setNav('init');
              }
            case 2:
              return _context6.a(2);
          }
        }, _callee6);
      }));
      function onGoInit() {
        return _onGoInit.apply(this, arguments);
      }
      return onGoInit;
    }()
  }, renderScreen()));
}
var NAV_LABEL = {
  init: '初期化',
  profiles: '車両プロファイル',
  modes: '走行モード',
  schedule: 'スケジュールモード',
  sequence: 'シーケンスモード',
  calibration: 'キャリブレーション',
  learning: '学習運転',
  auto: '自動運転',
  manual: '手動運転',
  logs: 'ログ',
  errors: 'エラー'
};
window.AppContext = AppContext;
var root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsIl9zbGljZWRUb0FycmF5IiwiX2FycmF5V2l0aEhvbGVzIiwiX2l0ZXJhYmxlVG9BcnJheUxpbWl0IiwiX3Vuc3VwcG9ydGVkSXRlcmFibGVUb0FycmF5IiwiX25vbkl0ZXJhYmxlUmVzdCIsIl9hcnJheUxpa2VUb0FycmF5IiwidG9TdHJpbmciLCJzbGljZSIsImNvbnN0cnVjdG9yIiwibmFtZSIsIkFycmF5IiwiZnJvbSIsInRlc3QiLCJuZXh0IiwicHVzaCIsImlzQXJyYXkiLCJhc3luY0dlbmVyYXRvclN0ZXAiLCJQcm9taXNlIiwicmVzb2x2ZSIsInRoZW4iLCJfYXN5bmNUb0dlbmVyYXRvciIsImFyZ3VtZW50cyIsImFwcGx5IiwiX25leHQiLCJfdGhyb3ciLCJvd25LZXlzIiwia2V5cyIsImdldE93blByb3BlcnR5U3ltYm9scyIsImZpbHRlciIsImdldE93blByb3BlcnR5RGVzY3JpcHRvciIsIl9vYmplY3RTcHJlYWQiLCJmb3JFYWNoIiwiX2RlZmluZVByb3BlcnR5IiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9ycyIsImRlZmluZVByb3BlcnRpZXMiLCJfdG9Qcm9wZXJ0eUtleSIsIl90b1ByaW1pdGl2ZSIsIl90eXBlb2YiLCJ0b1ByaW1pdGl2ZSIsIlN0cmluZyIsIk51bWJlciIsImxzR2V0Iiwia2V5IiwiZmFsbGJhY2siLCJ1bmRlZmluZWQiLCJfbG9jYWxTdG9yYWdlJGdldEl0ZW0iLCJsb2NhbFN0b3JhZ2UiLCJnZXRJdGVtIiwiX3VudXNlZCIsImxzU2V0IiwicmVtb3ZlSXRlbSIsInNldEl0ZW0iLCJfdW51c2VkMiIsIm1ha2VVdWlkIiwid2luZG93IiwiY3J5cHRvIiwicmFuZG9tVVVJRCIsImdldFJhbmRvbVZhbHVlcyIsImIiLCJVaW50OEFycmF5IiwieCIsInBhZFN0YXJ0Iiwiam9pbiIsImNvbmNhdCIsIkRhdGUiLCJub3ciLCJNYXRoIiwicmFuZG9tIiwibmV3Q2xpZW50SWQiLCJpZCIsInNlc3Npb25TdG9yYWdlIiwiX19kcnZDbGllbnRJZCIsImluaXRDb250cm9sSWRzIiwiX19kcnZJbnN0YW5jZUlkIiwiZHJ2Q29udHJvbEhlYWRlcnMiLCJleHRyYSIsIlBJTkdfSU5URVJWQUxfTVMiLCJBcHBDb250ZXh0IiwiUmVhY3QiLCJjcmVhdGVDb250ZXh0IiwiUkVBTFRJTUVfQlVGX1NJWkUiLCJJTklUX1JFQUxUSU1FIiwicm9ib3Rfc3RhdGUiLCJhY3R1YWxfc3BlZWRfa21oIiwicmVmX3NwZWVkX2ttaCIsImFjY2VsX29wZW5pbmciLCJicmFrZV9vcGVuaW5nIiwiYWNjZWxfY3VycmVudF9tYSIsImJyYWtlX2N1cnJlbnRfbWEiLCJpbml0X3N0ZXBzIiwicmVwb3J0Q2xpZW50RXJyb3IiLCJtZXNzYWdlIiwia2luZCIsInN0YWNrIiwidGV4dCIsInN0YXJ0c1dpdGgiLCJmZXRjaCIsIm1ldGhvZCIsImhlYWRlcnMiLCJib2R5IiwiSlNPTiIsInN0cmluZ2lmeSIsInVybCIsImxvY2F0aW9uIiwiaHJlZiIsImtlZXBhbGl2ZSIsImFkZEV2ZW50TGlzdGVuZXIiLCJldiIsIndoZXJlIiwiZmlsZW5hbWUiLCJsaW5lbm8iLCJlcnJvciIsInJlYXNvbiIsInNob3dUb2FzdCIsIm1zZyIsInR5cGUiLCJjb250YWluZXIiLCJkb2N1bWVudCIsImdldEVsZW1lbnRCeUlkIiwiZWwiLCJjcmVhdGVFbGVtZW50IiwiY2xhc3NOYW1lIiwidGV4dENvbnRlbnQiLCJhcHBlbmRDaGlsZCIsInNldFRpbWVvdXQiLCJyZW1vdmUiLCJhcGlGZXRjaCIsIl94IiwiX3gyIiwiX2FwaUZldGNoIiwiX2NhbGxlZTciLCJwYXRoIiwiaXNGb3JtRGF0YSIsIm9wdHMiLCJyZXMiLCJqc29uIiwiX2FyZ3M3IiwiX3Q1IiwiX2NvbnRleHQ3Iiwic3RhdHVzIiwiZGV0YWlsIiwib2siLCJkZXNjcmliZUFwaUVycm9yIiwic3RhdHVzVGV4dCIsIndoYXQiLCJBcHAiLCJfTkFWX0xBQkVMJG5hdiIsIl9yZWY2IiwiX3JlZjciLCJfcmVmOCIsIl9yZWFsdGltZURhdGEkc2VxdWVuYyIsIl9yZWFsdGltZURhdGEkam9iIiwiX3JlYWx0aW1lRGF0YSRqb2IyIiwiX3JlYWx0aW1lRGF0YSRzZXF1ZW5jMiIsIl9yZWFsdGltZURhdGEkam9iMyIsIl9yZWFsdGltZURhdGEkam9iNCIsIl9SZWFjdCIsInVzZVN0YXRlIiwidXNlRWZmZWN0IiwidXNlUmVmIiwidXNlQ2FsbGJhY2siLCJfdXNlU3RhdGUiLCJfdXNlU3RhdGUyIiwibmF2Iiwic2V0TmF2IiwiX3VzZVN0YXRlMyIsIl91c2VTdGF0ZTQiLCJyb2JvdFN0YXRlIiwic2V0Um9ib3RTdGF0ZSIsIl91c2VTdGF0ZTUiLCJfdXNlU3RhdGU2IiwiYWN0aXZlUHJvZmlsZUlkIiwic2V0QWN0aXZlUHJvZmlsZUlkIiwiX3VzZVN0YXRlNyIsIl91c2VTdGF0ZTgiLCJhY3RpdmVQcm9maWxlTmFtZSIsInNldEFjdGl2ZVByb2ZpbGVOYW1lIiwiX3VzZVN0YXRlOSIsIl91c2VTdGF0ZTAiLCJhY3RpdmVNb2RlSWQiLCJzZXRBY3RpdmVNb2RlSWQiLCJfdXNlU3RhdGUxIiwiX3VzZVN0YXRlMTAiLCJhY3RpdmVNb2RlTmFtZSIsInNldEFjdGl2ZU1vZGVOYW1lIiwiX3VzZVN0YXRlMTEiLCJfdXNlU3RhdGUxMiIsImFjdGl2ZU1vZGVLaW5kIiwic2V0QWN0aXZlTW9kZUtpbmQiLCJfdXNlU3RhdGUxMyIsIl91c2VTdGF0ZTE0IiwidXBzTG9zcyIsInNldFVwc0xvc3MiLCJfdXNlU3RhdGUxNSIsIl91c2VTdGF0ZTE2IiwidXBzSW5zdGFsbGVkIiwic2V0VXBzSW5zdGFsbGVkIiwiX3VzZVN0YXRlMTciLCJfdXNlU3RhdGUxOCIsIm5hdkxvY2siLCJzZXROYXZMb2NrIiwiX3VzZVN0YXRlMTkiLCJfdXNlU3RhdGUyMCIsInJlYWx0aW1lRGF0YSIsInNldFJlYWx0aW1lRGF0YSIsIl91c2VTdGF0ZTIxIiwiX3VzZVN0YXRlMjIiLCJjb250cm9sUm9sZSIsInNldENvbnRyb2xSb2xlU3RhdGUiLCJfdXNlU3RhdGUyMyIsIl91c2VTdGF0ZTI0IiwiY2hvb3NlciIsInNldENob29zZXIiLCJjb250cm9sUm9sZVJlZiIsInNldENvbnRyb2xSb2xlIiwicm9sZSIsImN1cnJlbnQiLCJfX2RydlZpZXdlciIsInJlYWx0aW1lQnVmIiwiX3VzZVN0YXRlMjUiLCJfdXNlU3RhdGUyNiIsInN5c3RlbVNjcmVlbiIsInNldFN5c3RlbVNjcmVlbiIsIndzUmVmIiwicmVjb25uZWN0VGltZXIiLCJjb25uZWN0V1MiLCJyZWFkeVN0YXRlIiwicHJvdG8iLCJwcm90b2NvbCIsInEiLCJlbmNvZGVVUklDb21wb25lbnQiLCJ3cyIsIldlYlNvY2tldCIsImhvc3QiLCJwaW5nVGltZXIiLCJvbm9wZW4iLCJfY2FsbGVlIiwiX2gkc2FtcGxlcyIsImgiLCJwYXN0IiwiX3QiLCJfY29udGV4dCIsInNldEludGVydmFsIiwic2VuZCIsInNhbXBsZXMiLCJtYXAiLCJ0cyIsImFnZV9tcyIsIm9ubWVzc2FnZSIsIl9kJHVwc19vbl9iYXR0ZXJ5IiwicGFyc2UiLCJkYXRhIiwiX3VudXNlZDMiLCJjbG9zZSIsInN0YXRlIiwidXBzX29uX2JhdHRlcnkiLCJidWYiLCJzcGxpY2UiLCJwcmV2Iiwib25jbG9zZSIsImNsZWFySW50ZXJ2YWwiLCJjbGVhclRpbWVvdXQiLCJvbmVycm9yIiwiX3JlZjIiLCJfY2FsbGVlMiIsIl9kJGRldmljZXMiLCJfZCRhY3RpdmVfcHJvZmlsZV9pZCIsInNlcnZlclByb2ZpbGVJZCIsInByb2ZpbGUiLCJfY29udGV4dDIiLCJkZXZpY2VzIiwidXBzIiwiYWN0aXZlX3Byb2ZpbGVfaWQiLCJfeDMiLCJyZWNoZWNrU2VsZWN0aW9uIiwiX2NhbGxlZTMiLCJiYXNlIiwiX3QyIiwiX2NvbnRleHQzIiwiY3R4IiwiX3VzZVN0YXRlMjciLCJfdXNlU3RhdGUyOCIsImNvbnRyb2xIZWxkIiwic2V0Q29udHJvbEhlbGQiLCJjb250cm9sX2hlbGQiLCJyZWZyZXNoQ29udHJvbCIsIl9jYWxsZWU0IiwicyIsIl90MyIsIl9jb250ZXh0NCIsImhlbGQiLCJtaW5lIiwiY2xhaW1Db250cm9sIiwiX2NhbGxlZTUiLCJqIiwiX3Q0IiwiX2NvbnRleHQ1IiwiY2xpZW50X2lkIiwiaW5zdGFuY2VfaWQiLCJ2aWV3T25seSIsInJlbmRlclNjcmVlbiIsImxvZ3NPdmVybGF5IiwiaXNFbWciLCJGcmFnbWVudCIsInN0eWxlIiwiZGlzcGxheSIsImFsaWduSXRlbXMiLCJnYXAiLCJwYWRkaW5nIiwibWFyZ2luQm90dG9tIiwiYm9yZGVyIiwiYmFja2dyb3VuZCIsImJvcmRlclJhZGl1cyIsImZsZXhTaHJpbmsiLCJjb2xvciIsImZvbnRXZWlnaHQiLCJmb250U2l6ZSIsImZsZXgiLCJCdG4iLCJvbkNsaWNrIiwiTG9nc1NjcmVlbiIsIkVtZXJnZW5jeVJlc2V0U2NyZWVuIiwiQm9vdGluZ1NjcmVlbiIsIkVycm9yU2NyZWVuIiwiSW5pdFNjcmVlbiIsIlByb2ZpbGVzU2NyZWVuIiwiQ2FsaWJyYXRpb25TY3JlZW4iLCJNb2Rlc1NjcmVlbiIsIkxlYXJuaW5nU2NyZWVuIiwiQXV0b0RyaXZlU2NyZWVuIiwiTWFudWFsU2NyZWVuIiwiU2NoZWR1bGVTY3JlZW4iLCJTZXF1ZW5jZVNjcmVlbiIsIkVycm9yc1NjcmVlbiIsImxvZ3NPdmVybGF5Tm93IiwicmVhbFNjcmVlbk5vdyIsInZpZXdlckxvY2siLCJQcm92aWRlciIsIndpZHRoIiwiaGVpZ2h0IiwiUEFQRVIiLCJJTksiLCJmbGV4RGlyZWN0aW9uIiwiQ29udHJvbENob29zZXJTY3JlZW4iLCJvbk9wZXJhdGUiLCJvblZpZXciLCJGcmFtZSIsInNjcmVlbiIsIk5BVl9MQUJFTCIsImFjdGl2ZU5hdiIsInZpZXdlciIsImxvY2tlZCIsInByb2ZpbGVOYW1lIiwibW9kZU5hbWUiLCJzZXF1ZW5jZSIsImpvYiIsIm1vZGVfbmFtZSIsInNjaGVkdWxlX25hbWUiLCJtb2RlTGFiZWwiLCJvbk5hdiIsIm9uR29Jbml0IiwiX29uR29Jbml0IiwiX2NhbGxlZTYiLCJfY29udGV4dDYiLCJpbml0IiwicHJvZmlsZXMiLCJtb2RlcyIsInNjaGVkdWxlIiwiY2FsaWJyYXRpb24iLCJsZWFybmluZyIsImF1dG8iLCJtYW51YWwiLCJsb2dzIiwiZXJyb3JzIiwicm9vdCIsIlJlYWN0RE9NIiwiY3JlYXRlUm9vdCIsInJlbmRlciJdLCJzb3VyY2VzIjpbIi9zdGF0aWMvanMvYXBwLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIOKUgOKUgCBsb2NhbFN0b3JhZ2UgaGVscGVycyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIGxzR2V0KGtleSwgZmFsbGJhY2sgPSBudWxsKSB7XG4gIHRyeSB7IHJldHVybiBsb2NhbFN0b3JhZ2UuZ2V0SXRlbShrZXkpID8/IGZhbGxiYWNrOyB9IGNhdGNoIHsgcmV0dXJuIGZhbGxiYWNrOyB9XG59XG5mdW5jdGlvbiBsc1NldChrZXksIHZhbHVlKSB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09IG51bGwpIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKGtleSk7XG4gICAgZWxzZSBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShrZXksIHZhbHVlKTtcbiAgfSBjYXRjaCB7fVxufVxuXG4vLyDilIDilIAg5pON5L2c5qip44Gu44Gf44KB44Gu44Km44Kj44Oz44OJ44Km44Gu5Y2wIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8gY2xpZW50X2lkOiDjgr/jg5bjgZTjgajjg7voqq3jgb/nm7TjgZfjgafmrovjgovvvIhzZXNzaW9uU3RvcmFnZe+8ieOAgmluc3RhbmNlX2lkOiDoqq3jgb/ovrzjgb/jga7jgZ/jgbPjgavmlrDjgZfjgY/kvZzjgovvvIjjg6Hjg6Ljg6rjga7jgb/vvInjgIJcbi8vIExBTiDlhoXjga4gaHR0cCDphY3kv6Hjgafjga8gY3J5cHRvLnJhbmRvbVVVSUQg44GM5L2/44GI44Gq44GE44GT44Go44GM44GC44KL44Gu44Gn44CB5Luj44KP44KK44Gu5L2c44KK5pa544KS5oyB44GkXG5mdW5jdGlvbiBtYWtlVXVpZCgpIHtcbiAgdHJ5IHtcbiAgICBpZiAod2luZG93LmNyeXB0byAmJiB0eXBlb2Ygd2luZG93LmNyeXB0by5yYW5kb21VVUlEID09PSAnZnVuY3Rpb24nKSByZXR1cm4gd2luZG93LmNyeXB0by5yYW5kb21VVUlEKCk7XG4gICAgaWYgKHdpbmRvdy5jcnlwdG8gJiYgdHlwZW9mIHdpbmRvdy5jcnlwdG8uZ2V0UmFuZG9tVmFsdWVzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICBjb25zdCBiID0gd2luZG93LmNyeXB0by5nZXRSYW5kb21WYWx1ZXMobmV3IFVpbnQ4QXJyYXkoMTYpKTtcbiAgICAgIHJldHVybiBBcnJheS5mcm9tKGIsIHggPT4geC50b1N0cmluZygxNikucGFkU3RhcnQoMiwgJzAnKSkuam9pbignJyk7XG4gICAgfVxuICB9IGNhdGNoIChlKSB7IC8qIOS4i+OBruS7o+OCj+OCiuOCkuS9v+OBhiAqLyB9XG4gIHJldHVybiBgJHtEYXRlLm5vdygpLnRvU3RyaW5nKDE2KX0tJHtNYXRoLnJhbmRvbSgpLnRvU3RyaW5nKDE2KS5zbGljZSgyKX0tJHtNYXRoLnJhbmRvbSgpLnRvU3RyaW5nKDE2KS5zbGljZSgyKX1gO1xufVxuZnVuY3Rpb24gbmV3Q2xpZW50SWQoKSB7XG4gIGNvbnN0IGlkID0gbWFrZVV1aWQoKTtcbiAgdHJ5IHsgc2Vzc2lvblN0b3JhZ2Uuc2V0SXRlbSgnZHJ2X2NsaWVudF9pZCcsIGlkKTsgfSBjYXRjaCAoZSkgeyAvKiDkv53lrZjjgafjgY3jgarjgY/jgabjgoLjgZPjga7jg5rjg7zjgrjjga7plpPjga/kvb/jgYjjgosgKi8gfVxuICB3aW5kb3cuX19kcnZDbGllbnRJZCA9IGlkO1xuICByZXR1cm4gaWQ7XG59XG4oZnVuY3Rpb24gaW5pdENvbnRyb2xJZHMoKSB7XG4gIGxldCBpZCA9IG51bGw7XG4gIHRyeSB7IGlkID0gc2Vzc2lvblN0b3JhZ2UuZ2V0SXRlbSgnZHJ2X2NsaWVudF9pZCcpOyB9IGNhdGNoIChlKSB7IC8qIOeEoeimliAqLyB9XG4gIGlmIChpZCkgd2luZG93Ll9fZHJ2Q2xpZW50SWQgPSBpZDsgZWxzZSBuZXdDbGllbnRJZCgpO1xuICB3aW5kb3cuX19kcnZJbnN0YW5jZUlkID0gbWFrZVV1aWQoKTtcbn0pKCk7XG4vLyDlpInmm7Tns7vjga4gQVBJ44O7V2ViU29ja2V0IOOBq+S7mOOBkeOCi+ODmOODg+ODgO+8iOOCteODvOODkOODvOOBjOaTjeS9nOaoqeOBruaMgeOBoeS4u+OBi+imi+OCi++8iVxud2luZG93LmRydkNvbnRyb2xIZWFkZXJzID0gZnVuY3Rpb24gKGV4dHJhKSB7XG4gIHJldHVybiB7IC4uLihleHRyYSB8fCB7fSksICdYLUNsaWVudC1JZCc6IHdpbmRvdy5fX2RydkNsaWVudElkLCAnWC1JbnN0YW5jZS1JZCc6IHdpbmRvdy5fX2Rydkluc3RhbmNlSWQgfTtcbn07XG5jb25zdCBQSU5HX0lOVEVSVkFMX01TID0gMjAwMDsgLy8g44K144O844OQ44O844GuIFBJTkdfSU5URVJWQUxfUyDjgajlkIzjgZhcblxuLy8g4pSA4pSAIEdsb2JhbCBzdGF0ZSBjb250ZXh0IOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuY29uc3QgQXBwQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQobnVsbCk7XG5cbmNvbnN0IFJFQUxUSU1FX0JVRl9TSVpFID0gODAwOyAvLyB+ODAgc2Vjb25kcyBhdCAxMDBtc1xuY29uc3QgSU5JVF9SRUFMVElNRSA9IHtcbiAgcm9ib3Rfc3RhdGU6ICdCT09USU5HJyxcbiAgYWN0dWFsX3NwZWVkX2ttaDogMCxcbiAgcmVmX3NwZWVkX2ttaDogMCxcbiAgYWNjZWxfb3BlbmluZzogMCxcbiAgYnJha2Vfb3BlbmluZzogMCxcbiAgYWNjZWxfY3VycmVudF9tYTogMCxcbiAgYnJha2VfY3VycmVudF9tYTogMCxcbiAgaW5pdF9zdGVwczogW10sXG59O1xuXG4vLyDilIDilIAg44OW44Op44Km44K25YG044Gu44Ko44Op44O844KS44K144O844OQ44O844Gu44Ko44Op44O844Oa44O844K444G46KiY6Yyy44GZ44KLIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8g6KiY6Yyy44Gv5Yi25b6h44Gr5b2x6Z+/44GV44Gb44Gq44GEOiDlvoXjgZ/jgZrjgIHlpLHmlZfjgZfjgabjgoLjg4jjg7zjgrnjg4jjgpLlh7rjgZXjgarjgYTvvIjlh7rjgZnjgajjgb7jgZ/oqJjpjLLjgZfjgabnhKHpmZDjg6vjg7zjg5fjgavjgarjgovvvIlcbmZ1bmN0aW9uIHJlcG9ydENsaWVudEVycm9yKG1lc3NhZ2UsIGtpbmQsIHN0YWNrKSB7XG4gIHRyeSB7XG4gICAgY29uc3QgdGV4dCA9IFN0cmluZyhtZXNzYWdlID8/ICcnKS5zbGljZSgwLCA0MDAwKTtcbiAgICBpZiAoIXRleHQgfHwgdGV4dC5zdGFydHNXaXRoKCdSZXNpemVPYnNlcnZlciBsb29wJykpIHJldHVybjtcbiAgICBmZXRjaCgnL2FwaS92MS9lcnJvcnMvY2xpZW50Jywge1xuICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICBoZWFkZXJzOiB3aW5kb3cuZHJ2Q29udHJvbEhlYWRlcnMoeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0pLFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICBtZXNzYWdlOiB0ZXh0LFxuICAgICAgICBraW5kLFxuICAgICAgICBzdGFjazogc3RhY2sgPyBTdHJpbmcoc3RhY2spLnNsaWNlKDAsIDgwMDApIDogbnVsbCxcbiAgICAgICAgdXJsOiBTdHJpbmcobG9jYXRpb24uaHJlZikuc2xpY2UoMCwgNTAwKSxcbiAgICAgIH0pLFxuICAgICAga2VlcGFsaXZlOiB0cnVlLFxuICAgIH0pLmNhdGNoKCgpID0+IHt9KTtcbiAgfSBjYXRjaCAoZSkgeyAvKiDoqJjpjLLjgafjgY3jgarjgY/jgabjgoLkvZXjgoLjgZfjgarjgYQgKi8gfVxufVxud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2Vycm9yJywgZXYgPT4ge1xuICBjb25zdCB3aGVyZSA9IGV2LmZpbGVuYW1lID8gYCAoJHtldi5maWxlbmFtZX06JHtldi5saW5lbm99KWAgOiAnJztcbiAgcmVwb3J0Q2xpZW50RXJyb3IoYCR7ZXYubWVzc2FnZSB8fCAn55S76Z2i44Gu44Ko44Op44O8J30ke3doZXJlfWAsICdvbmVycm9yJywgZXYuZXJyb3IgJiYgZXYuZXJyb3Iuc3RhY2spO1xufSk7XG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigndW5oYW5kbGVkcmVqZWN0aW9uJywgZXYgPT4ge1xuICBjb25zdCByID0gZXYucmVhc29uO1xuICByZXBvcnRDbGllbnRFcnJvcihg5pyq5Yem55CG44GuIFByb21pc2Ug44Gu5aSx5pWXOiAke3IgJiYgci5tZXNzYWdlID8gci5tZXNzYWdlIDogU3RyaW5nKHIpfWAsICd1bmhhbmRsZWRyZWplY3Rpb24nLCByICYmIHIuc3RhY2spO1xufSk7XG5cbi8vIOKUgOKUgCBUb2FzdCBzeXN0ZW0g4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5mdW5jdGlvbiBzaG93VG9hc3QobXNnLCB0eXBlID0gJ2luZm8nKSB7XG4gIGlmICh0eXBlID09PSAnZXJyb3InKSByZXBvcnRDbGllbnRFcnJvcihtc2csICd0b2FzdCcpO1xuICBjb25zdCBjb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtY29udGFpbmVyJyk7XG4gIGNvbnN0IGVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gIGVsLmNsYXNzTmFtZSA9IGB0b2FzdCR7dHlwZSA9PT0gJ2Vycm9yJyA/ICcgZXJyb3InIDogdHlwZSA9PT0gJ3N1Y2Nlc3MnID8gJyBzdWNjZXNzJyA6ICcnfWA7XG4gIGVsLnRleHRDb250ZW50ID0gbXNnO1xuICBjb250YWluZXIuYXBwZW5kQ2hpbGQoZWwpO1xuICAvLyDjgqjjg6njg7zjga/jgIzkvZXjgYzotbfjgY3jgZ/jgYvjg7vmrKHjgavjgZnjgovjgZPjgajjgI3jgpLoqq3jgoDmmYLplpPjgpLplbfjgoHjgavlj5bjgotcbiAgc2V0VGltZW91dCgoKSA9PiBlbC5yZW1vdmUoKSwgdHlwZSA9PT0gJ2Vycm9yJyA/IDkwMDAgOiAzNTAwKTtcbn1cbndpbmRvdy5zaG93VG9hc3QgPSBzaG93VG9hc3Q7XG5cbi8vIOKUgOKUgCBBUEkgY2xpZW50IOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuYXN5bmMgZnVuY3Rpb24gYXBpRmV0Y2gobWV0aG9kLCBwYXRoLCBib2R5ID0gbnVsbCwgaXNGb3JtRGF0YSA9IGZhbHNlKSB7XG4gIHRyeSB7XG4gICAgY29uc3Qgb3B0cyA9IHsgbWV0aG9kLCBoZWFkZXJzOiB3aW5kb3cuZHJ2Q29udHJvbEhlYWRlcnMoKSB9O1xuICAgIGlmIChib2R5KSB7XG4gICAgICBpZiAoaXNGb3JtRGF0YSkge1xuICAgICAgICBvcHRzLmJvZHkgPSBib2R5O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgb3B0cy5oZWFkZXJzID0gd2luZG93LmRydkNvbnRyb2xIZWFkZXJzKHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9KTtcbiAgICAgICAgb3B0cy5ib2R5ID0gSlNPTi5zdHJpbmdpZnkoYm9keSk7XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKHBhdGgsIG9wdHMpO1xuICAgIGlmIChyZXMuc3RhdHVzID09PSAyMDQpIHJldHVybiB7fTtcbiAgICBjb25zdCBqc29uID0gYXdhaXQgcmVzLmpzb24oKS5jYXRjaCgoKSA9PiAoe30pKTtcbiAgICBpZiAocmVzLnN0YXR1cyA9PT0gNDAzKSB7XG4gICAgICAvLyDplrLopqfnlKjjga7jgqbjgqPjg7Pjg4njgqbvvIjmk43kvZzmqKnjgarjgZfvvInjgYvjgonjga7mk43kvZxcbiAgICAgIHNob3dUb2FzdChqc29uLmRldGFpbCB8fCAn6Zay6Kan55So44Gu44Km44Kj44Oz44OJ44Km44Gn44Gv5pON5L2c44Gn44GN44G+44Gb44KTJywgJ2Vycm9yJyk7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgaWYgKCFyZXMub2spIHtcbiAgICAgIC8vIDQwOS80MjIvNDIzLzUwMyDjgarjganjga/jgIzkvZXjgYzotbfjgY3jgZ/jgYvjgI3jgajjgIzmrKHjgavjgZnjgovjgZPjgajjgI3jga4gMiDooYzjgavjgZnjgovvvIhqb2ItdXRpbHMuanPvvIlcbiAgICAgIGNvbnN0IGUgPSB3aW5kb3cuZGVzY3JpYmVBcGlFcnJvcihyZXMuc3RhdHVzLCBqc29uLmRldGFpbCwgcmVzLnN0YXR1c1RleHQpO1xuICAgICAgc2hvd1RvYXN0KGUubmV4dCA/IGAke2Uud2hhdH1cXG7mrKHjgavjgZnjgovjgZPjgag6ICR7ZS5uZXh0fWAgOiBlLndoYXQsICdlcnJvcicpO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICAgIHJldHVybiBqc29uO1xuICB9IGNhdGNoIChlKSB7XG4gICAgc2hvd1RvYXN0KGDjg43jg4Pjg4jjg6/jg7zjgq/jgqjjg6njg7w6ICR7ZS5tZXNzYWdlfWAsICdlcnJvcicpO1xuICAgIHJldHVybiBudWxsO1xuICB9XG59XG53aW5kb3cuYXBpRmV0Y2ggPSBhcGlGZXRjaDtcblxuLy8g4pSA4pSAIFJvb3QgQXBwIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuZnVuY3Rpb24gQXBwKCkge1xuICBjb25zdCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QsIHVzZVJlZiwgdXNlQ2FsbGJhY2sgfSA9IFJlYWN0O1xuXG4gIC8vIOODm+ODvOODoOeUu+mdouOBr+W7g+atou+8iOS/neWtmOOBleOCjOOBpuOBhOOBnyAnaG9tZScg44Gv5Yid5pyf5YyW44G477yJ44CC5pei5a6a44Gu55S76Z2i44Gv5Yid5pyf5YyWXG4gIGNvbnN0IFtuYXYsIHNldE5hdl0gPSB1c2VTdGF0ZSgoKSA9PiB7IGNvbnN0IHYgPSBsc0dldCgnZHJ2X25hdicsICdpbml0Jyk7IHJldHVybiB2ID09PSAnaG9tZScgPyAnaW5pdCcgOiB2OyB9KTtcbiAgY29uc3QgW3JvYm90U3RhdGUsIHNldFJvYm90U3RhdGVdID0gdXNlU3RhdGUoJ0JPT1RJTkcnKTtcbiAgY29uc3QgW2FjdGl2ZVByb2ZpbGVJZCwgc2V0QWN0aXZlUHJvZmlsZUlkXSA9IHVzZVN0YXRlKCgpID0+IGxzR2V0KCdkcnZfcHJvZmlsZV9pZCcsIG51bGwpKTtcbiAgY29uc3QgW2FjdGl2ZVByb2ZpbGVOYW1lLCBzZXRBY3RpdmVQcm9maWxlTmFtZV0gPSB1c2VTdGF0ZSgoKSA9PiBsc0dldCgnZHJ2X3Byb2ZpbGVfbmFtZScsIG51bGwpKTtcbiAgY29uc3QgW2FjdGl2ZU1vZGVJZCwgc2V0QWN0aXZlTW9kZUlkXSA9IHVzZVN0YXRlKCgpID0+IGxzR2V0KCdkcnZfbW9kZV9pZCcsIG51bGwpKTtcbiAgY29uc3QgW2FjdGl2ZU1vZGVOYW1lLCBzZXRBY3RpdmVNb2RlTmFtZV0gPSB1c2VTdGF0ZSgoKSA9PiBsc0dldCgnZHJ2X21vZGVfbmFtZScsIG51bGwpKTtcbiAgLy8gJ21vZGUn77yI6LWw6KGM44Oi44O844OJ77yJfCAnc2NoZWR1bGUn77yI44K/44Kk44Og44K544Kx44K444Ol44O844Or77yJ44CCVG9wQmFyIOOBriBtb2RlIOihqOekuuOBqFxuICAvLyDoh6rli5XpgYvou6Ljg5rjg7zjgrjjgafjganjgaHjgonjga7plovlp4sv5YGc5q2iQVBJ44KS5Y+p44GP44GL44KS5YiH44KK5pu/44GI44KL44Gf44KB44Gr5L2/44GG44CCXG4gIGNvbnN0IFthY3RpdmVNb2RlS2luZCwgc2V0QWN0aXZlTW9kZUtpbmRdID0gdXNlU3RhdGUoKCkgPT4gbHNHZXQoJ2Rydl9tb2RlX2tpbmQnLCAnbW9kZScpKTtcbiAgY29uc3QgW3Vwc0xvc3MsIHNldFVwc0xvc3NdID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbdXBzSW5zdGFsbGVkLCBzZXRVcHNJbnN0YWxsZWRdID0gdXNlU3RhdGUodHJ1ZSk7IC8vIGRldmljZXMudXBz77yIZmFsc2Ug44Gq44KJ5Y+z5LiK44GrIFVQUyDooajnpLrjgpLlh7rjgZXjgarjgYTvvIlcbiAgY29uc3QgW25hdkxvY2ssIHNldE5hdkxvY2tdID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbcmVhbHRpbWVEYXRhLCBzZXRSZWFsdGltZURhdGFdID0gdXNlU3RhdGUoSU5JVF9SRUFMVElNRSk7XG4gIC8vIOaTjeS9nOaoqTogbnVsbO+8iOacquaxuuWumu+8iXwgJ29wZXJhdG9yJyB8ICd2aWV3ZXIn44CCY2hvb3NlciDjga/jgIzmk43kvZzjgI3jgIzplrLopqfjgI3jgpLpgbjjgbbnlLvpnaLjgpLlh7rjgZnjgYtcbiAgY29uc3QgW2NvbnRyb2xSb2xlLCBzZXRDb250cm9sUm9sZVN0YXRlXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbY2hvb3Nlciwgc2V0Q2hvb3Nlcl0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IGNvbnRyb2xSb2xlUmVmID0gdXNlUmVmKG51bGwpO1xuICBjb25zdCBzZXRDb250cm9sUm9sZSA9IHVzZUNhbGxiYWNrKHJvbGUgPT4ge1xuICAgIGNvbnRyb2xSb2xlUmVmLmN1cnJlbnQgPSByb2xlO1xuICAgIHdpbmRvdy5fX2RydlZpZXdlciA9IHJvbGUgPT09ICd2aWV3ZXInO1xuICAgIHNldENvbnRyb2xSb2xlU3RhdGUocm9sZSk7XG4gIH0sIFtdKTtcbiAgY29uc3QgcmVhbHRpbWVCdWYgPSB1c2VSZWYoW10pO1xuXG4gIC8vIOKUgOKUgCBQZXJzaXN0IG5hdiAvIHByb2ZpbGUgLyBtb2RlIHRvIGxvY2FsU3RvcmFnZSDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgdXNlRWZmZWN0KCgpID0+IHsgbHNTZXQoJ2Rydl9uYXYnLCBuYXYpOyB9LCBbbmF2XSk7XG4gIHVzZUVmZmVjdCgoKSA9PiB7IGxzU2V0KCdkcnZfcHJvZmlsZV9pZCcsIGFjdGl2ZVByb2ZpbGVJZCk7IH0sIFthY3RpdmVQcm9maWxlSWRdKTtcbiAgdXNlRWZmZWN0KCgpID0+IHsgbHNTZXQoJ2Rydl9wcm9maWxlX25hbWUnLCBhY3RpdmVQcm9maWxlTmFtZSk7IH0sIFthY3RpdmVQcm9maWxlTmFtZV0pO1xuICB1c2VFZmZlY3QoKCkgPT4geyBsc1NldCgnZHJ2X21vZGVfaWQnLCBhY3RpdmVNb2RlSWQpOyB9LCBbYWN0aXZlTW9kZUlkXSk7XG4gIHVzZUVmZmVjdCgoKSA9PiB7IGxzU2V0KCdkcnZfbW9kZV9uYW1lJywgYWN0aXZlTW9kZU5hbWUpOyB9LCBbYWN0aXZlTW9kZU5hbWVdKTtcbiAgdXNlRWZmZWN0KCgpID0+IHsgbHNTZXQoJ2Rydl9tb2RlX2tpbmQnLCBhY3RpdmVNb2RlS2luZCk7IH0sIFthY3RpdmVNb2RlS2luZF0pO1xuXG4gIC8vIOKUgOKUgCBTeXN0ZW0gc3RhdGUgc2NyZWVuIG92ZXJyaWRlIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuICBjb25zdCBbc3lzdGVtU2NyZWVuLCBzZXRTeXN0ZW1TY3JlZW5dID0gdXNlU3RhdGUobnVsbCk7XG5cbiAgY29uc3Qgd3NSZWYgPSB1c2VSZWYobnVsbCk7XG4gIGNvbnN0IHJlY29ubmVjdFRpbWVyID0gdXNlUmVmKG51bGwpO1xuXG4gIGNvbnN0IGNvbm5lY3RXUyA9IHVzZUNhbGxiYWNrKCgpID0+IHtcbiAgICBpZiAod3NSZWYuY3VycmVudCAmJiB3c1JlZi5jdXJyZW50LnJlYWR5U3RhdGUgPCAyKSByZXR1cm47XG4gICAgY29uc3QgcHJvdG8gPSBsb2NhdGlvbi5wcm90b2NvbCA9PT0gJ2h0dHBzOicgPyAnd3NzJyA6ICd3cyc7XG4gICAgY29uc3QgcSA9IGBjbGllbnRfaWQ9JHtlbmNvZGVVUklDb21wb25lbnQod2luZG93Ll9fZHJ2Q2xpZW50SWQpfSZpbnN0YW5jZV9pZD0ke2VuY29kZVVSSUNvbXBvbmVudCh3aW5kb3cuX19kcnZJbnN0YW5jZUlkKX1gO1xuICAgIGNvbnN0IHdzID0gbmV3IFdlYlNvY2tldChgJHtwcm90b306Ly8ke2xvY2F0aW9uLmhvc3R9L3dzL3JlYWx0aW1lPyR7cX1gKTtcbiAgICB3c1JlZi5jdXJyZW50ID0gd3M7XG4gICAgbGV0IHBpbmdUaW1lciA9IG51bGw7XG5cbiAgICAvLyDoqq3jgb/nm7TjgZfvvIhGNe+8ieODu+OBpOOBquOBjuebtOOBl+OBp+ODkOODg+ODleOCoeOBjOepuuOBruOBqOOBjeOAgeOCteODvOODkOODvOOBjOimmuOBiOOBpuOBhOOCi+acgOi/keOBruWApOOBp+Wfi+OCgeOCi++8iOmBjuWOu+OBrui7jOi3oeOBjOa2iOOBiOOBquOBhOOCiOOBhuOBq++8iVxuICAgIHdzLm9ub3BlbiA9IGFzeW5jICgpID0+IHtcbiAgICAgIC8vIOaTjeS9nOaoqeOBruaMgeOBoeS4u+OBryAyIHMg44GU44Go44GuIHBpbmcg44Gn55Sf44GN44Gm44GE44KL44Go56S644GZ77yI5YiH44KM44Gf5o6l57aa44Gu5YaN5o6l57aa44Gn44KC5q+O5Zue5by144KK55u044GZ77yJXG4gICAgICBwaW5nVGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB7IHRyeSB7IGlmICh3cy5yZWFkeVN0YXRlID09PSAxKSB3cy5zZW5kKCdwaW5nJyk7IH0gY2F0Y2ggKGUpIHsgLyog54Sh6KaWICovIH0gfSwgUElOR19JTlRFUlZBTF9NUyk7XG4gICAgICBpZiAocmVhbHRpbWVCdWYuY3VycmVudC5sZW5ndGggPiAwKSByZXR1cm47XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaCgnL2FwaS92MS9kcml2ZS9oaXN0b3J5Jyk7XG4gICAgICAgIGlmICghcmVzLm9rKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGggPSBhd2FpdCByZXMuanNvbigpO1xuICAgICAgICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICAgICAgICBjb25zdCBwYXN0ID0gKGguc2FtcGxlcyA/PyBbXSkubWFwKHAgPT4gKHsgLi4ucCwgdHM6IG5vdyAtIHAuYWdlX21zIH0pKTtcbiAgICAgICAgaWYgKHBhc3QubGVuZ3RoID4gMCAmJiByZWFsdGltZUJ1Zi5jdXJyZW50Lmxlbmd0aCA8IHBhc3QubGVuZ3RoKSB7XG4gICAgICAgICAgcmVhbHRpbWVCdWYuY3VycmVudCA9IHBhc3QuY29uY2F0KHJlYWx0aW1lQnVmLmN1cnJlbnQuZmlsdGVyKGQgPT4gZC50cyA+IHBhc3RbcGFzdC5sZW5ndGggLSAxXS50cykpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlKSB7IC8qIOWPluOCjOOBquOBkeOCjOOBsOS7iuOBi+OCieOBruWApOOBoOOBkeOBp+aPj+OBjyAqLyB9XG4gICAgfTtcblxuICAgIHdzLm9ubWVzc2FnZSA9IGV2ID0+IHtcbiAgICAgIGxldCBkO1xuICAgICAgdHJ5IHsgZCA9IEpTT04ucGFyc2UoZXYuZGF0YSk7IH0gY2F0Y2ggeyByZXR1cm47IH1cbiAgICAgIC8vIOaOpee2muebtOW+jOOBruaTjeS9nOaoqeOBruWIpOWumu+8iOmFjeS/oeacrOS9k+OBp+OBr+OBquOBhOOBruOBp+ODkOODg+ODleOCoeOBq+OBr+WFpeOCjOOBquOBhO+8iVxuICAgICAgaWYgKGQudHlwZSA9PT0gJ2NvbnRyb2wnKSB7XG4gICAgICAgIGlmIChkLnJvbGUgPT09ICdvcGVyYXRvcicpIHtcbiAgICAgICAgICBzZXRDb250cm9sUm9sZSgnb3BlcmF0b3InKTtcbiAgICAgICAgICBzZXRDaG9vc2VyKGZhbHNlKTtcbiAgICAgICAgfSBlbHNlIGlmIChkLnJvbGUgPT09ICdkdXBsaWNhdGUnKSB7XG4gICAgICAgICAgLy8g44K/44OW44Gu6KSH6KO9OiDliKXjga7ljbDjgpLkvZzjgornm7TjgZfjgabjgaTjgarjgY7nm7TjgZfjgIHpgbjjgbbnlLvpnaLjgpLlh7rjgZlcbiAgICAgICAgICBuZXdDbGllbnRJZCgpO1xuICAgICAgICAgIHNldENvbnRyb2xSb2xlKG51bGwpO1xuICAgICAgICAgIHdzLmNsb3NlKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoY29udHJvbFJvbGVSZWYuY3VycmVudCA9PT0gJ29wZXJhdG9yJykge1xuICAgICAgICAgIC8vIOaTjeS9nOaoqeOBjOWIh+OCjOOBpuOBhOOBn++8iOmVt+OBhOODjeODg+ODiOaWreOBquOBqe+8ieOAguiHquWLleOBp+OBr+WPluOCiuebtOOBleOBquOBhFxuICAgICAgICAgIHNldENvbnRyb2xSb2xlKCd2aWV3ZXInKTtcbiAgICAgICAgICBzZXRDaG9vc2VyKGZhbHNlKTtcbiAgICAgICAgICBzaG93VG9hc3QoJ+aTjeS9nOaoqeOBjOWIh+OCjOOBn+OBn+OCgemWsuimp+OBq+WIh+OCiuabv+OBiOOBvuOBl+OBn+OAguaTjeS9nOOBmeOCi+OBq+OBr+iqreOBv+ebtOOBl+OBpuOAjOaTjeS9nOOAjeOCkumBuOOCk+OBp+OBj+OBoOOBleOBhCcsICdpbmZvJyk7XG4gICAgICAgIH0gZWxzZSBpZiAoY29udHJvbFJvbGVSZWYuY3VycmVudCA9PT0gbnVsbCkge1xuICAgICAgICAgIHNldENob29zZXIodHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc3RhdGUgPSBkLnJvYm90X3N0YXRlO1xuICAgICAgc2V0Um9ib3RTdGF0ZShzdGF0ZSk7XG4gICAgICBzZXRVcHNMb3NzKGQudXBzX29uX2JhdHRlcnkgPz8gZmFsc2UpO1xuICAgICAgc2V0UmVhbHRpbWVEYXRhKGQpO1xuXG4gICAgICAvLyBwdXNoIHRvIHJpbmcgYnVmZmVyXG4gICAgICBjb25zdCBidWYgPSByZWFsdGltZUJ1Zi5jdXJyZW50O1xuICAgICAgYnVmLnB1c2goeyAuLi5kLCB0czogRGF0ZS5ub3coKSB9KTtcbiAgICAgIGlmIChidWYubGVuZ3RoID4gUkVBTFRJTUVfQlVGX1NJWkUpIGJ1Zi5zcGxpY2UoMCwgYnVmLmxlbmd0aCAtIFJFQUxUSU1FX0JVRl9TSVpFKTtcblxuICAgICAgLy8gYXV0b21hdGljIHNjcmVlbiB0cmFuc2l0aW9ucyBiYXNlZCBvbiByb2JvdCBzdGF0ZVxuICAgICAgc2V0U3lzdGVtU2NyZWVuKHByZXYgPT4ge1xuICAgICAgICBpZiAoc3RhdGUgPT09ICdBQ19MT1NTJykgcmV0dXJuICdhY19sb3NzJztcbiAgICAgICAgaWYgKHN0YXRlID09PSAnRU1FUkdFTkNZJykgcmV0dXJuIG51bGw7IC8vIGhhbmRsZWQgaW5saW5lXG4gICAgICAgIGlmIChzdGF0ZSA9PT0gJ0JPT1RJTkcnKSByZXR1cm4gJ2Jvb3RpbmcnO1xuICAgICAgICBpZiAoc3RhdGUgPT09ICdFUlJPUicpIHJldHVybiAnZXJyb3InO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0pO1xuICAgIH07XG5cbiAgICB3cy5vbmNsb3NlID0gKCkgPT4ge1xuICAgICAgY2xlYXJJbnRlcnZhbChwaW5nVGltZXIpO1xuICAgICAgY2xlYXJUaW1lb3V0KHJlY29ubmVjdFRpbWVyLmN1cnJlbnQpO1xuICAgICAgcmVjb25uZWN0VGltZXIuY3VycmVudCA9IHNldFRpbWVvdXQoY29ubmVjdFdTLCAyMDAwKTtcbiAgICB9O1xuICAgIHdzLm9uZXJyb3IgPSAoKSA9PiB3cy5jbG9zZSgpO1xuICB9LCBbXSk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBjb25uZWN0V1MoKTtcbiAgICBhcGlGZXRjaCgnR0VUJywgJy9hcGkvdjEvZHJpdmUvc3RhdHVzJykudGhlbihhc3luYyBkID0+IHtcbiAgICAgIGlmICghZCkgcmV0dXJuO1xuICAgICAgc2V0Um9ib3RTdGF0ZShkLnJvYm90X3N0YXRlKTtcbiAgICAgIHNldFVwc0luc3RhbGxlZChkLmRldmljZXM/LnVwcyAhPT0gZmFsc2UpO1xuICAgICAgY29uc3Qgc2VydmVyUHJvZmlsZUlkID0gZC5hY3RpdmVfcHJvZmlsZV9pZCA/PyBudWxsO1xuICAgICAgaWYgKHNlcnZlclByb2ZpbGVJZCkge1xuICAgICAgICBzZXRBY3RpdmVQcm9maWxlSWQoc2VydmVyUHJvZmlsZUlkKTtcbiAgICAgICAgaWYgKHNlcnZlclByb2ZpbGVJZCAhPT0gbHNHZXQoJ2Rydl9wcm9maWxlX2lkJykpIHtcbiAgICAgICAgICBjb25zdCBwcm9maWxlID0gYXdhaXQgYXBpRmV0Y2goJ0dFVCcsIGAvYXBpL3YxL3Byb2ZpbGVzLyR7c2VydmVyUHJvZmlsZUlkfWApO1xuICAgICAgICAgIGlmIChwcm9maWxlKSB7XG4gICAgICAgICAgICBzZXRBY3RpdmVQcm9maWxlTmFtZShwcm9maWxlLm5hbWUpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzZXRBY3RpdmVQcm9maWxlSWQobnVsbCk7XG4gICAgICAgICAgICBzZXRBY3RpdmVQcm9maWxlTmFtZShudWxsKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNldEFjdGl2ZVByb2ZpbGVJZChudWxsKTtcbiAgICAgICAgc2V0QWN0aXZlUHJvZmlsZU5hbWUobnVsbCk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGlmICh3c1JlZi5jdXJyZW50KSB3c1JlZi5jdXJyZW50LmNsb3NlKCk7XG4gICAgICBjbGVhclRpbWVvdXQocmVjb25uZWN0VGltZXIuY3VycmVudCk7XG4gICAgfTtcbiAgfSwgW2Nvbm5lY3RXU10pO1xuXG4gIC8vIOmBuOOCk+OBp+OBhOOCi+i1sOihjOODouODvOODieODu+OCueOCseOCuOODpeODvOODq+ODu+OCt+ODvOOCseODs+OCueOBjOOCteODvOODkOODvOOBq+OBvuOBoOacieOCi+OBi+eiuuOBi+OCgeOCi++8iOautSBE77yJ44CCXG4gIC8vIOmBuOaKnuOBr+ODluODqeOCpuOCtuOBriBsb2NhbFN0b3JhZ2Ug44Gg44GR44Gr44GC44KK44CB5Yil44Gu44OW44Op44Km44K244Gn5raI44GV44KM44KL44GT44Go44GM44GC44KL44CCXG4gIC8vIOODiOODvOOCueODiOOCkuWHuuOBleOBquOBhOOCiOOBhue0oOOBriBmZXRjaCDjgpLkvb/jgYbjgILnhKHjgZHjgozjgbDpgbjmip7jgpLlpJbjgZfjgIHlkI3liY3jgYzlpInjgo/jgaPjgabjgYTjgozjgbDnm7TjgZlcbiAgY29uc3QgcmVjaGVja1NlbGVjdGlvbiA9IHVzZUNhbGxiYWNrKGFzeW5jICgpID0+IHtcbiAgICBjb25zdCBpZCA9IGxzR2V0KCdkcnZfbW9kZV9pZCcsIG51bGwpO1xuICAgIGlmICghaWQpIHJldHVybjtcbiAgICBjb25zdCBraW5kID0gbHNHZXQoJ2Rydl9tb2RlX2tpbmQnLCAnbW9kZScpO1xuICAgIGNvbnN0IGJhc2UgPSBraW5kID09PSAnc2NoZWR1bGUnID8gJ3NjaGVkdWxlcycgOiBraW5kID09PSAnc2VxdWVuY2UnID8gJ3NlcXVlbmNlcycgOiAnbW9kZXMnO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChgL2FwaS92MS8ke2Jhc2V9LyR7ZW5jb2RlVVJJQ29tcG9uZW50KGlkKX1gKTtcbiAgICAgIGlmIChyZXMuc3RhdHVzID09PSA0MDQgfHwgcmVzLnN0YXR1cyA9PT0gNDAwIHx8IHJlcy5zdGF0dXMgPT09IDQyMikge1xuICAgICAgICBzZXRBY3RpdmVNb2RlSWQobnVsbCk7XG4gICAgICAgIHNldEFjdGl2ZU1vZGVOYW1lKG51bGwpO1xuICAgICAgfSBlbHNlIGlmIChyZXMub2spIHtcbiAgICAgICAgY29uc3QgZCA9IGF3YWl0IHJlcy5qc29uKCk7XG4gICAgICAgIGlmIChkPy5uYW1lICYmIGQubmFtZSAhPT0gbHNHZXQoJ2Rydl9tb2RlX25hbWUnLCBudWxsKSkgc2V0QWN0aXZlTW9kZU5hbWUoZC5uYW1lKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlKSB7IC8qIOmAmuS/oeOBp+OBjeOBquOBhOOBqOOBjeOBr+WIpOaWreOBl+OBquOBhCAqLyB9XG4gIH0sIFtdKTtcbiAgdXNlRWZmZWN0KCgpID0+IHsgcmVjaGVja1NlbGVjdGlvbigpOyB9LCBbcmVjaGVja1NlbGVjdGlvbl0pO1xuXG4gIGNvbnN0IGN0eCA9IHtcbiAgICByZWNoZWNrU2VsZWN0aW9uLFxuICAgIG5hdiwgc2V0TmF2LFxuICAgIHJvYm90U3RhdGUsXG4gICAgYWN0aXZlUHJvZmlsZUlkLCBzZXRBY3RpdmVQcm9maWxlSWQsXG4gICAgYWN0aXZlUHJvZmlsZU5hbWUsIHNldEFjdGl2ZVByb2ZpbGVOYW1lLFxuICAgIGFjdGl2ZU1vZGVJZCwgc2V0QWN0aXZlTW9kZUlkLFxuICAgIGFjdGl2ZU1vZGVOYW1lLCBzZXRBY3RpdmVNb2RlTmFtZSxcbiAgICBhY3RpdmVNb2RlS2luZCwgc2V0QWN0aXZlTW9kZUtpbmQsXG4gICAgdXBzTG9zcyxcbiAgICBuYXZMb2NrLCBzZXROYXZMb2NrLFxuICAgIHJlYWx0aW1lRGF0YSxcbiAgICByZWFsdGltZUJ1ZixcbiAgICBjb250cm9sUm9sZSxcbiAgICBzaG93VG9hc3QsXG4gICAgYXBpRmV0Y2gsXG4gIH07XG5cbiAgLy8g4pSA4pSAIOaTjeS9nOODu+mWsuimp+OBrumBuOaKniDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgY29uc3QgW2NvbnRyb2xIZWxkLCBzZXRDb250cm9sSGVsZF0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKHJlYWx0aW1lRGF0YT8uY29udHJvbF9oZWxkICE9PSB1bmRlZmluZWQpIHNldENvbnRyb2xIZWxkKCEhcmVhbHRpbWVEYXRhLmNvbnRyb2xfaGVsZCk7XG4gIH0sIFtyZWFsdGltZURhdGE/LmNvbnRyb2xfaGVsZF0pO1xuICBjb25zdCByZWZyZXNoQ29udHJvbCA9IHVzZUNhbGxiYWNrKGFzeW5jICgpID0+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcSA9IGBjbGllbnRfaWQ9JHtlbmNvZGVVUklDb21wb25lbnQod2luZG93Ll9fZHJ2Q2xpZW50SWQpfSZpbnN0YW5jZV9pZD0ke2VuY29kZVVSSUNvbXBvbmVudCh3aW5kb3cuX19kcnZJbnN0YW5jZUlkKX1gO1xuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goYC9hcGkvdjEvY29udHJvbD8ke3F9YCk7XG4gICAgICBpZiAocmVzLm9rKSB7IGNvbnN0IHMgPSBhd2FpdCByZXMuanNvbigpOyBzZXRDb250cm9sSGVsZCghIXMuaGVsZCAmJiAhcy5taW5lKTsgfVxuICAgIH0gY2F0Y2ggKGUpIHsgLyog5Y+W44KM44Gq44GR44KM44Gw6YWN5L+h44Gu5YCk44Gu44G+44G+ICovIH1cbiAgfSwgW10pO1xuICB1c2VFZmZlY3QoKCkgPT4geyBpZiAoY2hvb3NlcikgcmVmcmVzaENvbnRyb2woKTsgfSwgW2Nob29zZXJdKTtcbiAgY29uc3QgY2xhaW1Db250cm9sID0gdXNlQ2FsbGJhY2soYXN5bmMgKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaCgnL2FwaS92MS9jb250cm9sL2NsYWltJywge1xuICAgICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgICAgaGVhZGVyczogeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgY2xpZW50X2lkOiB3aW5kb3cuX19kcnZDbGllbnRJZCwgaW5zdGFuY2VfaWQ6IHdpbmRvdy5fX2Rydkluc3RhbmNlSWQgfSksXG4gICAgICB9KTtcbiAgICAgIGlmIChyZXMub2spIHsgc2V0Q29udHJvbFJvbGUoJ29wZXJhdG9yJyk7IHNldENob29zZXIoZmFsc2UpOyByZXR1cm47IH1cbiAgICAgIGNvbnN0IGogPSBhd2FpdCByZXMuanNvbigpLmNhdGNoKCgpID0+ICh7fSkpO1xuICAgICAgc2hvd1RvYXN0KGouZGV0YWlsIHx8ICfmk43kvZzmqKnjgpLlj5bjgozjgb7jgZvjgpPjgafjgZfjgZ8nLCAnaW5mbycpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIHNob3dUb2FzdChg44ON44OD44OI44Ov44O844Kv44Ko44Op44O8OiAke2UubWVzc2FnZX1gLCAnZXJyb3InKTtcbiAgICB9XG4gICAgcmVmcmVzaENvbnRyb2woKTtcbiAgfSwgW10pO1xuICBjb25zdCB2aWV3T25seSA9IHVzZUNhbGxiYWNrKCgpID0+IHsgc2V0Q29udHJvbFJvbGUoJ3ZpZXdlcicpOyBzZXRDaG9vc2VyKGZhbHNlKTsgfSwgW10pO1xuXG4gIC8vIOKUgOKUgCBEZXRlcm1pbmUgd2hpY2ggc2NyZWVuIHRvIHJlbmRlciDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgZnVuY3Rpb24gcmVuZGVyU2NyZWVuKCkge1xuICAgIC8vIOmdnuW4uOWBnOatouS4reODu+OCqOODqeODvOS4reOBp+OCguOAgeOAjOODreOCsOOCkueiuuiqjeOAjeOBp+OBr+ODreOCsOeUu+mdouOCkuimi+OCieOCjOOCi++8iOino+mZpOODu+W+qeaXp+OBr+OBl+OBquOBhO+8ieOAguS4iuOBq+aIu+OCi+W4r+OCkuWHuuOBmVxuICAgIGNvbnN0IGxvZ3NPdmVybGF5ID0gbmF2ID09PSAnbG9ncycgJiYgKHJvYm90U3RhdGUgPT09ICdFTUVSR0VOQ1knIHx8IHN5c3RlbVNjcmVlbiA9PT0gJ2Vycm9yJyk7XG4gICAgaWYgKGxvZ3NPdmVybGF5KSB7XG4gICAgICBjb25zdCBpc0VtZyA9IHJvYm90U3RhdGUgPT09ICdFTUVSR0VOQ1knICYmIHN5c3RlbVNjcmVlbiAhPT0gJ2Vycm9yJztcbiAgICAgIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgICAgICBSZWFjdC5GcmFnbWVudCwgbnVsbCxcbiAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgICBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDEyLCBwYWRkaW5nOiAnNnB4IDEycHgnLCBtYXJnaW5Cb3R0b206IDYsXG4gICAgICAgICAgICBib3JkZXI6ICcxLjVweCBzb2xpZCAjOTQzMDMwJywgYmFja2dyb3VuZDogJyMyYTEyMTInLCBib3JkZXJSYWRpdXM6IDQsIGZsZXhTaHJpbms6IDAsXG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBzdHlsZTogeyBjb2xvcjogJyNlMDUwNTAnLCBmb250V2VpZ2h0OiA3MDAsIGZvbnRTaXplOiAxNCB9IH0sXG4gICAgICAgICAgICBpc0VtZyA/ICfpnZ7luLjlgZzmraLkuK3jgafjgZnvvIjop6PpmaTjgZfjgabjgYTjgb7jgZvjgpPvvIknIDogJ+OCqOODqeODvOeKtuaFi+OBp+OBme+8iOW+qeaXp+OBl+OBpuOBhOOBvuOBm+OCk++8iScpLFxuICAgICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgZmxleDogMSB9IH0pLFxuICAgICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQod2luZG93LkJ0biwgeyBvbkNsaWNrOiAoKSA9PiBzZXROYXYoJ2luaXQnKSB9LFxuICAgICAgICAgICAgaXNFbWcgPyAn6Z2e5bi45YGc5q2i44Gu55S76Z2i44G45oi744KLJyA6ICfjgqjjg6njg7zjga7nlLvpnaLjgbjmiLvjgosnKSksXG4gICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQod2luZG93LkxvZ3NTY3JlZW4pKTtcbiAgICB9XG5cbiAgICAvLyBTeXN0ZW0tbGV2ZWwgb3ZlcnJpZGVzXG4gICAgaWYgKHN5c3RlbVNjcmVlbiA9PT0gJ2FjX2xvc3MnKSByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCh3aW5kb3cuRW1lcmdlbmN5UmVzZXRTY3JlZW4pOyAvLyBBQyDmlq3jgoLpnZ7luLjlgZzmraLjga7nlLvpnaLjgavjgb7jgajjgoHjgZ/vvIjjgY3jgaPjgYvjgZHjga8gMSDooYzjgaflh7rjgZnvvIlcbiAgICBpZiAoc3lzdGVtU2NyZWVuID09PSAnYm9vdGluZycpIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KHdpbmRvdy5Cb290aW5nU2NyZWVuKTtcbiAgICBpZiAoc3lzdGVtU2NyZWVuID09PSAnZXJyb3InKSByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCh3aW5kb3cuRXJyb3JTY3JlZW4pO1xuXG4gICAgLy8gRW1lcmdlbmN5IGNhbiBvdmVybGF5IG9uIGFueSBzY3JlZW5cbiAgICBpZiAocm9ib3RTdGF0ZSA9PT0gJ0VNRVJHRU5DWScpIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KHdpbmRvdy5FbWVyZ2VuY3lSZXNldFNjcmVlbik7XG5cbiAgICBzd2l0Y2ggKG5hdikge1xuICAgICAgY2FzZSAnaW5pdCc6ICAgICAgICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCh3aW5kb3cuSW5pdFNjcmVlbik7XG4gICAgICBjYXNlICdwcm9maWxlcyc6ICAgIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KHdpbmRvdy5Qcm9maWxlc1NjcmVlbik7XG4gICAgICBjYXNlICdjYWxpYnJhdGlvbic6IHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KHdpbmRvdy5DYWxpYnJhdGlvblNjcmVlbik7XG4gICAgICBjYXNlICdtb2Rlcyc6ICAgICAgIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KHdpbmRvdy5Nb2Rlc1NjcmVlbik7XG4gICAgICBjYXNlICdsZWFybmluZyc6ICAgIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KHdpbmRvdy5MZWFybmluZ1NjcmVlbik7XG4gICAgICBjYXNlICdhdXRvJzogICAgICAgIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KHdpbmRvdy5BdXRvRHJpdmVTY3JlZW4pO1xuICAgICAgY2FzZSAnbWFudWFsJzogICAgICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCh3aW5kb3cuTWFudWFsU2NyZWVuKTtcbiAgICAgIGNhc2UgJ3NjaGVkdWxlJzogICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQod2luZG93LlNjaGVkdWxlU2NyZWVuKTtcbiAgICAgIGNhc2UgJ3NlcXVlbmNlJzogICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQod2luZG93LlNlcXVlbmNlU2NyZWVuKTtcbiAgICAgIGNhc2UgJ2xvZ3MnOiAgICAgICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQod2luZG93LkxvZ3NTY3JlZW4pO1xuICAgICAgY2FzZSAnZXJyb3JzJzogICAgICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCh3aW5kb3cuRXJyb3JzU2NyZWVuKTtcbiAgICAgIGRlZmF1bHQ6ICAgICAgICAgICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQod2luZG93LkluaXRTY3JlZW4pO1xuICAgIH1cbiAgfVxuXG4gIC8vIOmWsuimp+S4reOBp+OCguOAgeODreOCsOODu+OCqOODqeODvOOBrueUu+mdou+8iOacrOeJqeOBrueUu+mdouOBruOBqOOBje+8ieOBr+WItumZkOOBl+OBquOBhOOAgumdnuW4uOWBnOatouODu+OCqOODqeODvOOBruWFqOeUu+mdouOBquOBqeOBr+WItumZkOOBmeOCi1xuICBjb25zdCBsb2dzT3ZlcmxheU5vdyA9IG5hdiA9PT0gJ2xvZ3MnICYmIChyb2JvdFN0YXRlID09PSAnRU1FUkdFTkNZJyB8fCBzeXN0ZW1TY3JlZW4gPT09ICdlcnJvcicpO1xuICBjb25zdCByZWFsU2NyZWVuTm93ID0gbG9nc092ZXJsYXlOb3cgfHwgKCFzeXN0ZW1TY3JlZW4gJiYgcm9ib3RTdGF0ZSAhPT0gJ0VNRVJHRU5DWScpO1xuICBjb25zdCB2aWV3ZXJMb2NrID0gY29udHJvbFJvbGUgPT09ICd2aWV3ZXInICYmICEoKG5hdiA9PT0gJ2xvZ3MnIHx8IG5hdiA9PT0gJ2Vycm9ycycpICYmIHJlYWxTY3JlZW5Ob3cpO1xuXG4gIC8vIOaTjeS9nOODu+mWsuimp+OBjOaxuuOBvuOCi+OBvuOBpzog44K144O844OQ44O844Gu5Yik5a6a44GM5p2l44KL44G+44Gn44Gv5L2V44KC5Ye644GV44Ga44CB5p2l44Gf44KJ6YG444G255S76Z2i44KS5Ye644GZXG4gIGlmIChjb250cm9sUm9sZSA9PT0gbnVsbCkge1xuICAgIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgICAgQXBwQ29udGV4dC5Qcm92aWRlcixcbiAgICAgIHsgdmFsdWU6IGN0eCB9LFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyB3aWR0aDogJzEwMCUnLCBoZWlnaHQ6ICcxMDAlJywgYmFja2dyb3VuZDogd2luZG93LlBBUEVSLCBjb2xvcjogd2luZG93LklOSywgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJyB9IH0sXG4gICAgICAgIGNob29zZXIgPyBSZWFjdC5jcmVhdGVFbGVtZW50KHdpbmRvdy5Db250cm9sQ2hvb3NlclNjcmVlbiwgeyBoZWxkOiBjb250cm9sSGVsZCwgb25PcGVyYXRlOiBjbGFpbUNvbnRyb2wsIG9uVmlldzogdmlld09ubHkgfSkgOiBudWxsKSk7XG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBBcHBDb250ZXh0LlByb3ZpZGVyLFxuICAgIHsgdmFsdWU6IGN0eCB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgICB3aW5kb3cuRnJhbWUsXG4gICAgICB7XG4gICAgICAgIHN0YXRlOiByb2JvdFN0YXRlLFxuICAgICAgICBzY3JlZW46IE5BVl9MQUJFTFtuYXZdID8/IG5hdixcbiAgICAgICAgYWN0aXZlTmF2OiBuYXYsXG4gICAgICAgIHZpZXdlcjogY29udHJvbFJvbGUgPT09ICd2aWV3ZXInLFxuICAgICAgICB2aWV3ZXJMb2NrLFxuICAgICAgICB1cHNMb3NzLFxuICAgICAgICB1cHNJbnN0YWxsZWQsXG4gICAgICAgIGxvY2tlZDogbmF2TG9jayxcbiAgICAgICAgcHJvZmlsZU5hbWU6IGFjdGl2ZVByb2ZpbGVOYW1lLFxuICAgICAgICAvLyDotbDjgaPjgabjgYTjgovjg6Ljg7zjg4notbDooYzjg7vjgrnjgrHjgrjjg6Xjg7zjg6vjg7vjgrfjg7zjgrHjg7PjgrnjgYzjgYLjgozjgbDjgIHjg5bjg6njgqbjgrbjga7pgbjmip7jgojjgorjgZ3jgozjgpLlh7rjgZnvvIjmrrUgQu+8iVxuICAgICAgICBtb2RlTmFtZTogKHJlYWx0aW1lRGF0YT8uc2VxdWVuY2U/LnN0YXRlID09PSAncnVubmluZycgPyByZWFsdGltZURhdGEuc2VxdWVuY2UubmFtZSA6IG51bGwpXG4gICAgICAgICAgPz8gcmVhbHRpbWVEYXRhPy5qb2I/Lm1vZGVfbmFtZSA/PyByZWFsdGltZURhdGE/LmpvYj8uc2NoZWR1bGVfbmFtZSA/PyBhY3RpdmVNb2RlTmFtZSxcbiAgICAgICAgLy8g6KaL5Ye644GX44Gu56iu6aGe77yIbW9kZSAvIOOCueOCseOCuOODpeODvOODqyAvIOOCt+ODvOOCseODs+OCue+8ieOAgui1sOOBo+OBpuOBhOOCi+OCguOBruOBjOOBguOCjOOBsOOBneOCjOOAgeeEoeOBkeOCjOOBsOmBuOaKnuOBrueorumhnlxuICAgICAgICBtb2RlTGFiZWw6IHJlYWx0aW1lRGF0YT8uc2VxdWVuY2U/LnN0YXRlID09PSAncnVubmluZycgPyAn44K344O844Kx44Oz44K5J1xuICAgICAgICAgIDogcmVhbHRpbWVEYXRhPy5qb2I/Lm1vZGVfbmFtZSA/ICdtb2RlJ1xuICAgICAgICAgIDogcmVhbHRpbWVEYXRhPy5qb2I/LnNjaGVkdWxlX25hbWUgPyAn44K544Kx44K444Ol44O844OrJ1xuICAgICAgICAgIDogYWN0aXZlTW9kZUtpbmQgPT09ICdzZXF1ZW5jZScgPyAn44K344O844Kx44Oz44K5JyA6IGFjdGl2ZU1vZGVLaW5kID09PSAnc2NoZWR1bGUnID8gJ+OCueOCseOCuOODpeODvOODqycgOiAnbW9kZScsXG4gICAgICAgIG9uTmF2OiBrZXkgPT4ge1xuICAgICAgICAgIGlmIChuYXZMb2NrICYmIGtleSAhPT0gbmF2KSB7XG4gICAgICAgICAgICBzaG93VG9hc3QoJ+Wun+ihjOS4reOBr+S7luOBruODmuODvOOCuOOBq+enu+WLleOBp+OBjeOBvuOBm+OCkycsICdlcnJvcicpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBzZXROYXYoa2V5KTtcbiAgICAgICAgfSxcbiAgICAgICAgLy8g6Z2e5bi45YGc5q2i44Kq44O844OQ44O844Os44Kk44Gu44CM5Yid5pyf5YyW55S76Z2i44G444CN44CC44K544Kk44OD44OB6Kej6Zmk5b6M44CB44G+44Ga6Z2e5bi45YGc5q2i44KSXG4gICAgICAgIC8vIOODquOCu+ODg+ODiO+8iEVNRVJHRU5DWSDihpIgU1RBTkRCWe+8ieOBl+OBpuOBi+OCieWIneacn+WMlueUu+mdouOBuOmBt+enu+OBmeOCi+OAglxuICAgICAgICAvLyDjg6rjgrvjg4Pjg4jjgZfjgarjgYTjgaggcm9ib3RTdGF0ZSDjgYwgRU1FUkdFTkNZIOOBruOBvuOBvuOBp+OCquODvOODkOODvOODrOOCpOOBjOa2iOOBiOOBquOBhOOAglxuICAgICAgICBvbkdvSW5pdDogYXN5bmMgKCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2RyaXZlL3Jlc2V0LWVtZXJnZW5jeScpO1xuICAgICAgICAgIGlmIChyKSB7XG4gICAgICAgICAgICBzaG93VG9hc3QoJ+mdnuW4uOWBnOatouOCkuODquOCu+ODg+ODiOOBl+OBvuOBl+OBnycsICdzdWNjZXNzJyk7XG4gICAgICAgICAgICBzZXROYXYoJ2luaXQnKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAgcmVuZGVyU2NyZWVuKClcbiAgICApXG4gICk7XG59XG5cbmNvbnN0IE5BVl9MQUJFTCA9IHtcbiAgaW5pdDogJ+WIneacn+WMlicsXG4gIHByb2ZpbGVzOiAn6LuK5Lih44OX44Ot44OV44Kh44Kk44OrJyxcbiAgbW9kZXM6ICfotbDooYzjg6Ljg7zjg4knLFxuICBzY2hlZHVsZTogJ+OCueOCseOCuOODpeODvOODq+ODouODvOODiScsXG4gIHNlcXVlbmNlOiAn44K344O844Kx44Oz44K544Oi44O844OJJyxcbiAgY2FsaWJyYXRpb246ICfjgq3jg6Pjg6rjg5bjg6zjg7zjgrfjg6fjg7MnLFxuICBsZWFybmluZzogJ+Wtpue/kumBi+i7oicsXG4gIGF1dG86ICfoh6rli5XpgYvou6InLFxuICBtYW51YWw6ICfmiYvli5XpgYvou6InLFxuICBsb2dzOiAn44Ot44KwJyxcbiAgZXJyb3JzOiAn44Ko44Op44O8Jyxcbn07XG5cbndpbmRvdy5BcHBDb250ZXh0ID0gQXBwQ29udGV4dDtcblxuY29uc3Qgcm9vdCA9IFJlYWN0RE9NLmNyZWF0ZVJvb3QoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jvb3QnKSk7XG5yb290LnJlbmRlcihSZWFjdC5jcmVhdGVFbGVtZW50KEFwcCkpO1xuIl0sIm1hcHBpbmdzIjoiOzs7MEJBQ0EsdUtBQUFBLENBQUEsRUFBQUMsQ0FBQSxFQUFBQyxDQUFBLHdCQUFBQyxNQUFBLEdBQUFBLE1BQUEsT0FBQUMsQ0FBQSxHQUFBRixDQUFBLENBQUFHLFFBQUEsa0JBQUFDLENBQUEsR0FBQUosQ0FBQSxDQUFBSyxXQUFBLDhCQUFBQyxFQUFBTixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFDLENBQUEsR0FBQUwsQ0FBQSxJQUFBQSxDQUFBLENBQUFNLFNBQUEsWUFBQUMsU0FBQSxHQUFBUCxDQUFBLEdBQUFPLFNBQUEsRUFBQUMsQ0FBQSxHQUFBQyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxDQUFBQyxTQUFBLFVBQUFLLG1CQUFBLENBQUFILENBQUEsdUJBQUFWLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFFLENBQUEsRUFBQUMsQ0FBQSxFQUFBRyxDQUFBLEVBQUFJLENBQUEsTUFBQUMsQ0FBQSxHQUFBWCxDQUFBLFFBQUFZLENBQUEsT0FBQUMsQ0FBQSxLQUFBRixDQUFBLEtBQUFiLENBQUEsS0FBQWdCLENBQUEsRUFBQXBCLENBQUEsRUFBQXFCLENBQUEsRUFBQUMsQ0FBQSxFQUFBTixDQUFBLEVBQUFNLENBQUEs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
