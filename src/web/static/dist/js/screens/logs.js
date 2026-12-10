// 自動生成: js/screens/logs.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// ── Logs screen（段11 UI 見直し）─────────────────────────────
// 左: セッション一覧（cycle_id があるものは学習サイクルの下に入れる。一覧の中だけスクロール）
// 右: 選んだセッションの詳細。タブ（走行グラフ／運転指標・偏差／ログ表／メッセージ）で 1 画面に収める。
//   走行グラフは 3 段（車速／ペダル開度＋ボタン押下／偏差。x 軸共有）。運転指標（EER・IWR・ASCR）と偏差の KPI はモード走行のセッションだけ（GET /api/v1/sessions/{id}/analysis）。
//   合否・基準の線は出さない。サイクルを選ぶと、配下の全セッションをつないだ 1 本の図・まとめを出す。

var RUN_TYPE_LABEL = {
  auto: '自動運転',
  learning: '学習運転',
  manual: '手動運転',
  tuning: 'PID適合走行'
};
var SESSION_STATUS_LABEL = {
  running: '実行中',
  completed: '完了',
  error: 'エラー',
  emergency: '非常停止',
  aborted: '中断',
  stopped: '停止'
};
var CYCLE_STATUS_LABEL = SESSION_STATUS_LABEL;
function statusColor(status) {
  if (status === 'emergency' || status === 'error') return '#e06666';
  if (status === 'running') return '#c8922a';
  return '#666';
}
var COL_REF = '#888',
  COL_ACT = '#c8922a',
  COL_ACC = '#6ec6f0',
  COL_BRK = '#e06666';
function formatDuration(startedAt, endedAt) {
  if (!endedAt) return '実行中';
  var diff = Math.round((new Date(endedAt) - new Date(startedAt)) / 1000);
  return "".concat(Math.floor(diff / 60), " \u5206 ").concat(diff % 60, " \u79D2");
}
function sessionTitle(s, modeNames) {
  var _ref, _ref2, _RUN_TYPE_LABEL$s$run, _ref3, _s$vehicle_name;
  // モード名。無ければスケジュール名（スケジュールで走ったセッション。古いセッションは null）
  var modeName = (_ref = (_ref2 = s.mode_id && modeNames ? modeNames[s.mode_id] : null) !== null && _ref2 !== void 0 ? _ref2 : s.schedule_name) !== null && _ref !== void 0 ? _ref : null;
  var type = (_RUN_TYPE_LABEL$s$run = RUN_TYPE_LABEL[s.run_type]) !== null && _RUN_TYPE_LABEL$s$run !== void 0 ? _RUN_TYPE_LABEL$s$run : s.run_type;
  // 車の名前（vehicle_name）。旧プロファイル時代の行（vehicle_id なし）は出さない
  var vehicle = (_ref3 = (_s$vehicle_name = s.vehicle_name) !== null && _s$vehicle_name !== void 0 ? _s$vehicle_name : s.vehicle_id) !== null && _ref3 !== void 0 ? _ref3 : null;
  return "".concat(vehicle ? "".concat(vehicle, "\u3000") : '').concat(type).concat(modeName ? "\u3000".concat(modeName) : '', "\u3000").concat(new Date(s.started_at).toLocaleString('ja-JP'));
}
function LogsScreen() {
  var _React = React,
    useState = _React.useState,
    useEffect = _React.useEffect,
    useContext = _React.useContext;
  var _useContext = useContext(window.AppContext),
    apiFetch = _useContext.apiFetch;
  var _window = window,
    Note = _window.Note,
    INK = _window.INK,
    PAPER_2 = _window.PAPER_2,
    HATCH = _window.HATCH;
  var _useState = useState([]),
    _useState2 = _slicedToArray(_useState, 2),
    sessions = _useState2[0],
    setSessions = _useState2[1];
  var _useState3 = useState([]),
    _useState4 = _slicedToArray(_useState3, 2),
    cycles = _useState4[0],
    setCycles = _useState4[1];
  var _useState5 = useState({}),
    _useState6 = _slicedToArray(_useState5, 2),
    modeNames = _useState6[0],
    setModeNames = _useState6[1];
  // エラーページの「このセッションのログを開く」が localStorage に置いた session_id を、最初の選択にする
  var openSessionId = React.useRef(null);
  var _useState7 = useState(function () {
      // { kind: 'session' | 'cycle', id }
      try {
        var id = localStorage.getItem('drv_logs_open_session');
        if (id) {
          localStorage.removeItem('drv_logs_open_session');
          openSessionId.current = id;
          return {
            kind: 'session',
            id: id
          };
        }
      } catch (e) {/* 読めなければ未選択 */}
      return null;
    }),
    _useState8 = _slicedToArray(_useState7, 2),
    selected = _useState8[0],
    setSelected = _useState8[1];
  var _useState9 = useState(null),
    _useState0 = _slicedToArray(_useState9, 2),
    expandedCycleId = _useState0[0],
    setExpandedCycleId = _useState0[1];
  useEffect(function () {
    loadSessions();
  }, []);
  function loadSessions() {
    return _loadSessions.apply(this, arguments);
  } // cycle_id を持つセッションはサイクル配下へ、sequence_run_id を持つセッションはシーケンス配下へ。どちらも持たないセッションはフラットのまま。
  // シーケンスのグループはサイクルと同じ描き方（id＝sequence_run_id。サーバーに一覧が無いので、配下のセッションから作る）
  function _loadSessions() {
    _loadSessions = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var _yield$Promise$all, _yield$Promise$all2, sessData, cycleData, modeData, target, m, _iterator3, _step3, md;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return Promise.all([apiFetch('GET', '/api/v1/sessions/'), apiFetch('GET', '/api/v1/sessions/cycles'), apiFetch('GET', '/api/v1/modes/')]);
          case 1:
            _yield$Promise$all = _context.v;
            _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 3);
            sessData = _yield$Promise$all2[0];
            cycleData = _yield$Promise$all2[1];
            modeData = _yield$Promise$all2[2];
            if (sessData) {
              setSessions(sessData);
              // 開く対象が学習サイクル・シーケンスの配下なら、そのグループを開いておく
              target = openSessionId.current ? sessData.find(function (x) {
                return x.id === openSessionId.current;
              }) : null;
              if (target && (target.cycle_id || target.sequence_run_id)) setExpandedCycleId(target.cycle_id || target.sequence_run_id);
            }
            if (cycleData) setCycles(cycleData);
            if (Array.isArray(modeData)) {
              m = {};
              _iterator3 = _createForOfIteratorHelper(modeData);
              try {
                for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                  md = _step3.value;
                  m[md.id] = md.name;
                }
              } catch (err) {
                _iterator3.e(err);
              } finally {
                _iterator3.f();
              }
              setModeNames(m);
            }
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }));
    return _loadSessions.apply(this, arguments);
  }
  var membersByCycle = {};
  var flatSessions = [];
  var _iterator = _createForOfIteratorHelper(sessions),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _s$cycle_id, _membersByCycle$_s$cy, _s$sequence_run_id, _membersByCycle$_s$se;
      var s = _step.value;
      if (s.cycle_id) ((_membersByCycle$_s$cy = membersByCycle[_s$cycle_id = s.cycle_id]) !== null && _membersByCycle$_s$cy !== void 0 ? _membersByCycle$_s$cy : membersByCycle[_s$cycle_id] = []).push(s);else if (s.sequence_run_id) ((_membersByCycle$_s$se = membersByCycle[_s$sequence_run_id = s.sequence_run_id]) !== null && _membersByCycle$_s$se !== void 0 ? _membersByCycle$_s$se : membersByCycle[_s$sequence_run_id] = []).push(s);else flatSessions.push(s);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  for (var _i = 0, _Object$values = Object.values(membersByCycle); _i < _Object$values.length; _i++) {
    var members = _Object$values[_i];
    members.sort(function (a, b) {
      return new Date(a.started_at) - new Date(b.started_at);
    });
  }
  var seqGroups = [];
  var _iterator2 = _createForOfIteratorHelper(sessions),
    _step2;
  try {
    var _loop = function _loop() {
      var _s$sequence_name, _ms$find$status, _ms$find;
      var s = _step2.value;
      if (s.cycle_id || !s.sequence_run_id || seqGroups.some(function (g) {
        return g.id === s.sequence_run_id;
      })) return 1; // continue
      var ms = membersByCycle[s.sequence_run_id];
      var bad = ms.find(function (m) {
        return m.status === 'emergency' || m.status === 'error';
      });
      seqGroups.push({
        id: s.sequence_run_id,
        isSequence: true,
        name: (_s$sequence_name = s.sequence_name) !== null && _s$sequence_name !== void 0 ? _s$sequence_name : '',
        started_at: ms[0].started_at,
        ended_at: ms.some(function (m) {
          return !m.ended_at;
        }) ? null : ms.reduce(function (a, m) {
          return new Date(m.ended_at) > new Date(a) ? m.ended_at : a;
        }, ms[0].ended_at),
        status: bad ? bad.status : (_ms$find$status = (_ms$find = ms.find(function (m) {
          return m.status === 'running';
        })) === null || _ms$find === void 0 ? void 0 : _ms$find.status) !== null && _ms$find$status !== void 0 ? _ms$find$status : ms[ms.length - 1].status,
        session_count: ms.length
      });
    };
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      if (_loop()) continue;
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  var items = [].concat(_toConsumableArray(flatSessions.map(function (s) {
    return {
      kind: 'session',
      startedAt: s.started_at,
      session: s
    };
  })), _toConsumableArray([].concat(_toConsumableArray(cycles), seqGroups).map(function (c) {
    return {
      kind: 'cycle',
      startedAt: c.started_at,
      cycle: c,
      members: membersByCycle[c.id] || []
    };
  }))).sort(function (a, b) {
    return new Date(b.startedAt) - new Date(a.startedAt);
  });

  // エラーページから開いたセッションの行を、一覧の中でスクロールして見える所へ出す（1 回だけ）
  var listRef = React.useRef(null);
  var scrolledRef = React.useRef(false);
  useEffect(function () {
    if (scrolledRef.current || !openSessionId.current || !listRef.current) return;
    var el = listRef.current.querySelector("[data-session-id=\"".concat(openSessionId.current, "\"]"));
    if (el) {
      el.scrollIntoView({
        block: 'nearest'
      });
      scrolledRef.current = true;
    }
  });
  var isSel = function isSel(kind, id) {
    return (selected === null || selected === void 0 ? void 0 : selected.kind) === kind && (selected === null || selected === void 0 ? void 0 : selected.id) === id;
  };
  var rowStyle = function rowStyle(on, nested) {
    return {
      padding: nested ? '6px 10px 6px 22px' : '8px 12px',
      borderRadius: 4,
      cursor: 'pointer',
      background: on ? 'rgba(200,146,42,0.14)' : nested ? 'transparent' : PAPER_2,
      border: "".concat(on ? 2 : 1, "px solid ").concat(on ? INK : HATCH)
    };
  };
  var sessionRow = function sessionRow(s, nested) {
    var _SESSION_STATUS_LABEL;
    return /*#__PURE__*/React.createElement("div", {
      key: s.id,
      "data-session-id": s.id,
      onClick: function onClick() {
        return setSelected({
          kind: 'session',
          id: s.id
        });
      },
      style: rowStyle(isSel('session', s.id), nested)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 13,
        lineHeight: 1.35
      }
    }, sessionTitle(s, modeNames)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: '#888'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: statusColor(s.status),
        fontWeight: statusColor(s.status) === '#666' ? 400 : 700
      }
    }, (_SESSION_STATUS_LABEL = SESSION_STATUS_LABEL[s.status]) !== null && _SESSION_STATUS_LABEL !== void 0 ? _SESSION_STATUS_LABEL : s.status), "\u3000".concat(formatDuration(s.started_at, s.ended_at))));
  };
  var selSession = (selected === null || selected === void 0 ? void 0 : selected.kind) === 'session' ? sessions.find(function (s) {
    return s.id === selected.id;
  }) : null;
  var selCycle = (selected === null || selected === void 0 ? void 0 : selected.kind) === 'cycle' ? [].concat(_toConsumableArray(cycles), seqGroups).find(function (c) {
    return c.id === selected.id;
  }) : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 clamp(240px, 26%, 340px)',
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column'
    }
  }, items.length === 0 ? /*#__PURE__*/React.createElement(Note, null, "\u30BB\u30C3\u30B7\u30E7\u30F3\u30ED\u30B0\u304C\u3042\u308A\u307E\u305B\u3093\u3002") : /*#__PURE__*/React.createElement("div", {
    ref: listRef,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      overflowY: 'auto',
      flex: 1,
      minHeight: 0
    }
  }, items.map(function (item) {
    var _CYCLE_STATUS_LABEL$i;
    return item.kind === 'session' ? sessionRow(item.session, false) : /*#__PURE__*/React.createElement("div", {
      key: item.cycle.id,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: function onClick() {
        setSelected({
          kind: 'cycle',
          id: item.cycle.id
        });
        setExpandedCycleId(function (prev) {
          return prev === item.cycle.id && isSel('cycle', item.cycle.id) ? null : item.cycle.id;
        });
      },
      style: rowStyle(isSel('cycle', item.cycle.id), false)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 13
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-block',
        marginRight: 6,
        padding: '0 6px',
        border: "1px solid ".concat(INK),
        borderRadius: 3,
        fontSize: 11
      }
    }, item.cycle.isSequence ? 'シーケンス' : '学習サイクル'), item.cycle.isSequence ? "".concat(item.cycle.name, "\u3000") : '', new Date(item.cycle.started_at).toLocaleString('ja-JP')), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: '#888'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: statusColor(item.cycle.status),
        fontWeight: statusColor(item.cycle.status) === '#666' ? 400 : 700
      }
    }, (_CYCLE_STATUS_LABEL$i = CYCLE_STATUS_LABEL[item.cycle.status]) !== null && _CYCLE_STATUS_LABEL$i !== void 0 ? _CYCLE_STATUS_LABEL$i : item.cycle.status), "\u3000".concat(formatDuration(item.cycle.started_at, item.cycle.ended_at), "\u3000").concat(item.cycle.session_count, " \u30BB\u30C3\u30B7\u30E7\u30F3"))), expandedCycleId === item.cycle.id && item.members.map(function (m) {
      return sessionRow(m, true);
    }));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      border: "1px solid ".concat(HATCH),
      borderRadius: 4,
      background: PAPER_2,
      padding: '8px 12px'
    }
  }, selSession ? /*#__PURE__*/React.createElement(SessionDetail, {
    key: selSession.id,
    session: selSession,
    modeNames: modeNames
  }) : selCycle ? /*#__PURE__*/React.createElement(CycleDetail, {
    key: selCycle.id,
    cycle: selCycle,
    members: membersByCycle[selCycle.id] || []
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u5DE6\u306E\u4E00\u89A7\u304B\u3089\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002")));
}

// タブ（走行グラフ／運転指標・偏差／ログ表／メッセージ）
function TabBar(_ref4) {
  var tabs = _ref4.tabs,
    value = _ref4.value,
    onChange = _ref4.onChange;
  var _window2 = window,
    INK = _window2.INK,
    HATCH = _window2.HATCH;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexShrink: 0
    }
  }, tabs.map(function (_ref5) {
    var _ref6 = _slicedToArray(_ref5, 2),
      k = _ref6[0],
      label = _ref6[1];
    return /*#__PURE__*/React.createElement("div", {
      key: k,
      onClick: function onClick() {
        return onChange(k);
      },
      style: {
        padding: '4px 14px',
        fontSize: 13,
        cursor: 'pointer',
        borderRadius: '4px 4px 0 0',
        borderTop: "1px solid ".concat(value === k ? INK : HATCH),
        borderLeft: "1px solid ".concat(value === k ? INK : HATCH),
        borderRight: "1px solid ".concat(value === k ? INK : HATCH),
        borderBottom: 'none',
        background: value === k ? 'rgba(200,146,42,0.14)' : 'transparent',
        fontWeight: value === k ? 700 : 400
      }
    }, label);
  }));
}
function SessionDetail(_ref7) {
  var session = _ref7.session,
    modeNames = _ref7.modeNames;
  var _React2 = React,
    useState = _React2.useState,
    useEffect = _React2.useEffect;
  var _useContext_AppContex = useContext_AppContext(),
    apiFetch = _useContext_AppContex.apiFetch;
  var _window3 = window,
    HATCH = _window3.HATCH;
  var _useState1 = useState(null),
    _useState10 = _slicedToArray(_useState1, 2),
    logs = _useState10[0],
    setLogs = _useState10[1]; // null = 読み込み中
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    analysis = _useState12[0],
    setAnalysis = _useState12[1];
  var _useState13 = useState('chart'),
    _useState14 = _slicedToArray(_useState13, 2),
    tab = _useState14[0],
    setTab = _useState14[1];
  var isAuto = session.run_type === 'auto';
  useEffect(function () {
    var alive = true;
    apiFetch('GET', "/api/v1/sessions/".concat(session.id, "/logs")).then(function (d) {
      if (alive) setLogs(d !== null && d !== void 0 ? d : []);
    });
    apiFetch('GET', "/api/v1/sessions/".concat(session.id, "/analysis")).then(function (d) {
      if (alive) setAnalysis(d !== null && d !== void 0 ? d : {
        available: false
      });
    });
    return function () {
      alive = false;
    };
  }, [session.id]);
  var tabs = [['chart', '走行グラフ']].concat(_toConsumableArray(isAuto ? [['analysis', '運転指標・偏差']] : []), [['table', 'ログ表'], ['messages', 'メッセージ']]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0,
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      fontWeight: 700,
      fontSize: 14,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, sessionTitle(session, modeNames)), /*#__PURE__*/React.createElement(CsvDownloadButton, {
    sessionId: session.id
  })), /*#__PURE__*/React.createElement(TabBar, {
    tabs: tabs,
    value: tab,
    onChange: setTab
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      borderTop: "1px solid ".concat(HATCH),
      paddingTop: 8,
      display: 'flex',
      flexDirection: 'column'
    }
  }, tab === 'messages' ? /*#__PURE__*/React.createElement(SessionMessages, {
    sessionId: session.id
  }) : logs === null ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026") : logs.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u30ED\u30B0\u30C7\u30FC\u30BF\u306A\u3057\uFF08\u8D70\u884C\u30ED\u30B0\u306E\u884C\u304C\u306A\u3044\u30BB\u30C3\u30B7\u30E7\u30F3\u3067\u3059\uFF09") : tab === 'chart' ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0,
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(LogSummary, {
    groups: [{
      label: '',
      logs: logs
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(SessionFigure, {
    analysis: analysis
  }))) : tab === 'analysis' ? /*#__PURE__*/React.createElement(AnalysisPanel, {
    analysis: analysis
  }) : /*#__PURE__*/React.createElement(LogTable, {
    logs: logs
  })));
}
function useContext_AppContext() {
  return React.useContext(window.AppContext);
}
function CycleDetail(_ref8) {
  var cycle = _ref8.cycle,
    members = _ref8.members;
  var _React3 = React,
    useState = _React3.useState,
    useEffect = _React3.useEffect;
  var _useContext_AppContex2 = useContext_AppContext(),
    apiFetch = _useContext_AppContex2.apiFetch;
  var _useState15 = useState(null),
    _useState16 = _slicedToArray(_useState15, 2),
    groups = _useState16[0],
    setGroups = _useState16[1]; // null=読み込み中
  var memberKey = members.map(function (m) {
    return m.id;
  }).join(',');
  useEffect(function () {
    var cancelled = false;
    setGroups(null);
    _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var all, counts, _iterator4, _step4, m, seen, gs;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return Promise.all(members.map(function (m) {
              return apiFetch('GET', "/api/v1/sessions/".concat(m.id, "/logs"));
            }));
          case 1:
            all = _context2.v;
            if (!cancelled) {
              _context2.n = 2;
              break;
            }
            return _context2.a(2);
          case 2:
            counts = {};
            _iterator4 = _createForOfIteratorHelper(members);
            try {
              for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                m = _step4.value;
                counts[m.run_type] = (counts[m.run_type] || 0) + 1;
              }
            } catch (err) {
              _iterator4.e(err);
            } finally {
              _iterator4.f();
            }
            seen = {};
            gs = [];
            members.forEach(function (m, i) {
              var _RUN_TYPE_LABEL$m$run;
              seen[m.run_type] = (seen[m.run_type] || 0) + 1;
              var base = (_RUN_TYPE_LABEL$m$run = RUN_TYPE_LABEL[m.run_type]) !== null && _RUN_TYPE_LABEL$m$run !== void 0 ? _RUN_TYPE_LABEL$m$run : m.run_type;
              var label = counts[m.run_type] > 1 ? "".concat(base, " ").concat(seen[m.run_type]) : base;
              var l = all[i];
              if (Array.isArray(l) && l.length > 0) gs.push({
                label: label,
                logs: l
              });
            });
            setGroups(gs);
          case 3:
            return _context2.a(2);
        }
      }, _callee2);
    }))();
    return function () {
      cancelled = true;
    };
  }, [memberKey]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0,
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14,
      flexShrink: 0
    }
  }, cycle.isSequence ? "\u30B7\u30FC\u30B1\u30F3\u30B9\u3000".concat(cycle.name) : '学習サイクル', "\u3000", new Date(cycle.started_at).toLocaleString('ja-JP')), groups === null ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026") : groups.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u30ED\u30B0\u30C7\u30FC\u30BF\u306A\u3057") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(LogSummary, {
    groups: groups
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(LogChart, {
    groups: groups
  }))));
}

// 運転指標（EER・IWR・ASCR）と偏差（KPI の行・区間別の表）。偏差の図は「走行グラフ」タブの 3 段目。合否・基準の線は出さない。
function AnalysisPanel(_ref0) {
  var analysis = _ref0.analysis;
  var _window4 = window,
    INK = _window4.INK,
    INK_SOFT = _window4.INK_SOFT,
    HATCH = _window4.HATCH,
    PAPER_2 = _window4.PAPER_2;
  if (analysis == null) return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026");
  if (!analysis.available) return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u30E2\u30FC\u30C9\u8D70\u884C\u306E\u30ED\u30B0\u304C\u306A\u3044\u305F\u3081\u3001\u904B\u8EE2\u6307\u6A19\u30FB\u504F\u5DEE\u306F\u51FA\u305B\u307E\u305B\u3093\u3002");
  var k = analysis.kpi;
  var f = function f(v) {
    var d = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 2;
    return v == null ? '—' : Number(v).toFixed(d);
  };
  var sg = function sg(v) {
    var d = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 2;
    return v == null ? '—' : "".concat(v >= 0 ? '+' : '').concat(Number(v).toFixed(d));
  };
  var th = {
    textAlign: 'right',
    padding: '3px 8px',
    fontSize: 11,
    color: INK_SOFT,
    fontWeight: 600,
    borderBottom: "1.5px solid ".concat(HATCH),
    whiteSpace: 'nowrap'
  };
  var td = {
    textAlign: 'right',
    padding: '3px 8px',
    fontSize: 12,
    fontVariantNumeric: 'tabular-nums',
    whiteSpace: 'nowrap'
  };
  var Item = function Item(label, value) {
    return /*#__PURE__*/React.createElement("div", {
      key: label
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: '#888'
      }
    }, label), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 700
      }
    }, value));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0,
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 28,
      flexWrap: 'wrap',
      flexShrink: 0
    }
  }, Item('最大|偏差|', "".concat(f(k.max), " km/h")), Item('p95', "".concat(f(k.p95), " km/h")), Item('|偏差|>0.5', "".concat(f(k.over_0_5_s, 1), " s")), Item('|偏差|>1', "".concat(f(k.over_1_s, 1), " s")), Item('平均偏差', "".concat(sg(k.mean), " km/h")), Item('走行時間', "".concat(f(k.duration_s, 0), " s"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      flexShrink: 0,
      alignItems: 'flex-start',
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: _objectSpread(_objectSpread({}, th), {}, {
      textAlign: 'left'
    })
  }, "\u904B\u8EE2\u6307\u6A19"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "EER [%]"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "IWR [%]"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "ASCR [%]"))), /*#__PURE__*/React.createElement("tbody", null, analysis.drive_index.rows.map(function (r, i) {
    return /*#__PURE__*/React.createElement("tr", {
      key: r.label,
      style: {
        background: i % 2 ? PAPER_2 : 'transparent'
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: _objectSpread(_objectSpread({}, td), {}, {
        textAlign: 'left'
      })
    }, r.label), /*#__PURE__*/React.createElement("td", {
      style: td
    }, sg(r.eer_pct)), /*#__PURE__*/React.createElement("td", {
      style: td
    }, sg(r.iwr_pct)), /*#__PURE__*/React.createElement("td", {
      style: td
    }, sg(r.ascr_pct)));
  }))), analysis.sections.length > 0 && /*#__PURE__*/React.createElement("table", {
    style: {
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: _objectSpread(_objectSpread({}, th), {}, {
      textAlign: 'left'
    })
  }, "\u533A\u9593"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "\u6642\u9593 [s]"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "p95"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "\u6700\u5927"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "\u5E73\u5747\u504F\u5DEE"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "1.0 \u8D85\u3048 [s]"))), /*#__PURE__*/React.createElement("tbody", null, analysis.sections.map(function (r, i) {
    return /*#__PURE__*/React.createElement("tr", {
      key: r.name,
      style: {
        background: i % 2 ? PAPER_2 : 'transparent'
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: _objectSpread(_objectSpread({}, td), {}, {
        textAlign: 'left'
      })
    }, r.name), /*#__PURE__*/React.createElement("td", {
      style: td
    }, f(r.duration_s, 0)), /*#__PURE__*/React.createElement("td", {
      style: td
    }, f(r.p95)), /*#__PURE__*/React.createElement("td", {
      style: td
    }, f(r.max)), /*#__PURE__*/React.createElement("td", {
      style: td
    }, sg(r.mean)), /*#__PURE__*/React.createElement("td", {
      style: td
    }, f(r.over_1_s, 1)));
  })))));
}

// ── グラフ ───────────────────────────────────────────────
// 描画は SVG（0..1000 × 0..100 の正規化座標を preserveAspectRatio="none" で伸ばす）、
// 目盛り・凡例の文字は HTML を重ねる（伸ばしても文字が潰れない。DriveMonitorScreen と同じ）。

var CHART_BUCKETS = 1200;

// 点列 [{t, v}]（v=null は線を切る印）を、点が多いときは x ピクセル相当の箱ごとに
// 最小・最大だけ残して間引く（時間順を保つ）。
function downsample(points, tMax) {
  if (points.length <= CHART_BUCKETS * 2) return points;
  var out = [];
  var bucket = -1,
    mn = null,
    mx = null;
  var flush = function flush() {
    if (mn == null) return;
    if (mn === mx) out.push(mn);else if (mn.t <= mx.t) out.push(mn, mx);else out.push(mx, mn);
    mn = mx = null;
  };
  var _iterator5 = _createForOfIteratorHelper(points),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var p = _step5.value;
      if (p.v == null) {
        flush();
        bucket = -1;
        out.push(p);
        continue;
      }
      var b = Math.min(CHART_BUCKETS - 1, Math.floor(p.t / tMax * CHART_BUCKETS));
      if (b !== bucket) {
        flush();
        bucket = b;
      }
      if (mn == null) {
        mn = mx = p;
      } else {
        if (p.v < mn.v) mn = p;
        if (p.v > mx.v) mx = p;
      }
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  flush();
  return out;
}
function niceStep(span) {
  var maxTicks = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 8;
  var steps = [1, 2, 5, 10, 20, 30, 60, 120, 300, 600, 1200, 1800, 3600];
  for (var _i2 = 0, _steps = steps; _i2 < _steps.length; _i2++) {
    var s = _steps[_i2];
    if (span / s <= maxTicks) return s;
  }
  return 7200;
}

// groups: [{label, logs}]（時刻順）。セッションの切れ目では線を切る。
function buildChartData(groups) {
  var t0 = new Date(groups[0].logs[0].timestamp).getTime();
  var series = {
    ref: [],
    act: [],
    acc: [],
    brk: []
  };
  var marks = [];
  var tMax = 0,
    hasRef = false,
    dataMax = 0;
  groups.forEach(function (g, gi) {
    if (gi > 0) for (var k in series) series[k].push({
      t: tMax,
      v: null
    });
    marks.push({
      t: (new Date(g.logs[0].timestamp).getTime() - t0) / 1000,
      label: g.label
    });
    var _iterator6 = _createForOfIteratorHelper(g.logs),
      _step6;
    try {
      for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
        var _l$ref_speed_kmh, _l$actual_speed_kmh, _l$accel_opening, _l$brake_opening, _l$ref_speed_kmh2, _l$actual_speed_kmh2;
        var l = _step6.value;
        var t = (new Date(l.timestamp).getTime() - t0) / 1000;
        tMax = Math.max(tMax, t);
        if (l.ref_speed_kmh != null) hasRef = true;
        series.ref.push({
          t: t,
          v: (_l$ref_speed_kmh = l.ref_speed_kmh) !== null && _l$ref_speed_kmh !== void 0 ? _l$ref_speed_kmh : null
        });
        series.act.push({
          t: t,
          v: (_l$actual_speed_kmh = l.actual_speed_kmh) !== null && _l$actual_speed_kmh !== void 0 ? _l$actual_speed_kmh : null
        });
        series.acc.push({
          t: t,
          v: (_l$accel_opening = l.accel_opening) !== null && _l$accel_opening !== void 0 ? _l$accel_opening : null
        });
        series.brk.push({
          t: t,
          v: (_l$brake_opening = l.brake_opening) !== null && _l$brake_opening !== void 0 ? _l$brake_opening : null
        });
        dataMax = Math.max(dataMax, (_l$ref_speed_kmh2 = l.ref_speed_kmh) !== null && _l$ref_speed_kmh2 !== void 0 ? _l$ref_speed_kmh2 : 0, (_l$actual_speed_kmh2 = l.actual_speed_kmh) !== null && _l$actual_speed_kmh2 !== void 0 ? _l$actual_speed_kmh2 : 0);
      }
    } catch (err) {
      _iterator6.e(err);
    } finally {
      _iterator6.f();
    }
  });
  tMax = Math.max(1, tMax);
  return {
    series: series,
    marks: marks,
    tMax: tMax,
    hasRef: hasRef,
    speedMax: Math.max(20, Math.ceil(dataMax / 20) * 20)
  };
}
function seriesPath(points, tMax, vMax) {
  var vMin = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
  var pts = downsample(points, tMax);
  var d = '',
    pen = false;
  var _iterator7 = _createForOfIteratorHelper(pts),
    _step7;
  try {
    for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
      var p = _step7.value;
      if (p.v == null) {
        pen = false;
        continue;
      }
      var x = p.t / tMax * 1000;
      var y = 100 - (Math.min(Math.max(p.v, vMin), vMax) - vMin) / (vMax - vMin) * 100;
      d += "".concat(pen ? 'L' : 'M').concat(x.toFixed(2), ",").concat(y.toFixed(2), " ");
      pen = true;
    }
  } catch (err) {
    _iterator7.e(err);
  } finally {
    _iterator7.f();
  }
  return d;
}
function ChartPanel(_ref1) {
  var _React4, _React5;
  var height = _ref1.height,
    yTicks = _ref1.yTicks,
    yLabel = _ref1.yLabel,
    vMax = _ref1.vMax,
    _ref1$vMin = _ref1.vMin,
    vMin = _ref1$vMin === void 0 ? 0 : _ref1$vMin,
    lines = _ref1.lines,
    tMax = _ref1.tMax,
    xTicks = _ref1.xTicks,
    marks = _ref1.marks,
    showMarkLabels = _ref1.showMarkLabels,
    legend = _ref1.legend,
    showXAxis = _ref1.showXAxis,
    _ref1$xLabel = _ref1.xLabel,
    xLabel = _ref1$xLabel === void 0 ? '経過時間 [s]' : _ref1$xLabel,
    _ref1$overlay = _ref1.overlay,
    overlay = _ref1$overlay === void 0 ? [] : _ref1$overlay,
    _ref1$legendRow = _ref1.legendRow,
    legendRow = _ref1$legendRow === void 0 ? false : _ref1$legendRow,
    _ref1$yFmt = _ref1.yFmt,
    yFmt = _ref1$yFmt === void 0 ? function (v) {
      return v;
    } : _ref1$yFmt,
    _ref1$note = _ref1.note,
    note = _ref1$note === void 0 ? null : _ref1$note,
    _ref1$yFor = _ref1.yFor,
    yFor = _ref1$yFor === void 0 ? null : _ref1$yFor;
  var _window5 = window,
    INK = _window5.INK,
    INK_SOFT = _window5.INK_SOFT,
    HATCH = _window5.HATCH,
    PAPER_2 = _window5.PAPER_2;
  var AX = 44,
    RGT = 12;
  var yOf = function yOf(v) {
    return 100 - (v - vMin) / (vMax - vMin) * 100;
  };
  return (_React4 = React).createElement.apply(_React4, ['div', {
    style: {
      position: 'relative',
      marginLeft: AX,
      marginRight: RGT,
      height: height,
      marginBottom: showXAxis ? 36 : 10
    }
  }, (_React5 = React).createElement.apply(_React5, ['svg', {
    viewBox: '0 0 1000 100',
    preserveAspectRatio: 'none',
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      border: "1px solid ".concat(INK),
      boxSizing: 'border-box',
      background: 'transparent'
    }
  }].concat(_toConsumableArray(yTicks.map(function (v) {
    return React.createElement('line', {
      key: 'y' + v,
      x1: 0,
      x2: 1000,
      y1: yOf(v),
      y2: yOf(v),
      stroke: HATCH,
      strokeWidth: 1,
      strokeDasharray: '3 4',
      vectorEffect: 'non-scaling-stroke'
    });
  })), _toConsumableArray(xTicks.map(function (t) {
    return React.createElement('line', {
      key: 'x' + t,
      x1: t / tMax * 1000,
      x2: t / tMax * 1000,
      y1: 0,
      y2: 100,
      stroke: HATCH,
      strokeWidth: 1,
      strokeDasharray: '3 4',
      vectorEffect: 'non-scaling-stroke'
    });
  })), _toConsumableArray(marks.map(function (m, i) {
    return React.createElement('line', {
      key: 'm' + i,
      x1: m.t / tMax * 1000,
      x2: m.t / tMax * 1000,
      y1: 0,
      y2: 100,
      stroke: INK_SOFT,
      strokeWidth: 1.2,
      strokeDasharray: '1 4',
      vectorEffect: 'non-scaling-stroke'
    });
  })), _toConsumableArray(overlay), _toConsumableArray(lines.map(function (ln, i) {
    return React.createElement('path', {
      key: 'p' + i,
      d: ln.d,
      fill: 'none',
      stroke: ln.color,
      strokeWidth: ln.width,
      strokeDasharray: ln.dash,
      vectorEffect: 'non-scaling-stroke',
      strokeLinejoin: 'round'
    });
  }))))].concat(_toConsumableArray(yTicks.map(function (v) {
    return React.createElement('div', {
      key: 'yl' + v,
      style: {
        position: 'absolute',
        right: '100%',
        paddingRight: 5,
        top: "".concat(yOf(v), "%"),
        transform: 'translateY(-50%)',
        fontSize: 11,
        color: INK,
        lineHeight: 1
      }
    }, yFmt(v));
  })), [React.createElement('div', {
    style: {
      position: 'absolute',
      left: -AX,
      top: 0,
      bottom: 0,
      width: 14,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, React.createElement('span', {
    style: {
      transform: 'rotate(-90deg)',
      whiteSpace: 'nowrap',
      fontSize: 11,
      color: INK_SOFT
    }
  }, yLabel)),
  // セッション名（点線の右上）
  showMarkLabels && marks.map(function (m, i) {
    return React.createElement('div', {
      key: 'ml' + i,
      style: {
        position: 'absolute',
        left: "".concat(m.t / tMax * 100, "%"),
        top: 2,
        marginLeft: 3,
        fontSize: 10,
        whiteSpace: 'nowrap',
        background: PAPER_2,
        color: INK,
        padding: '0 3px',
        borderRadius: 2
      }
    }, m.label);
  }),
  // 凡例
  legend.length > 0 && React.createElement('div', {
    style: {
      position: 'absolute',
      right: 6,
      top: showMarkLabels ? 18 : 4,
      display: 'flex',
      flexDirection: legendRow ? 'row' : 'column',
      gap: legendRow ? 12 : 2,
      fontSize: 11,
      background: PAPER_2,
      color: INK,
      padding: '2px 6px',
      border: "1px solid ".concat(HATCH),
      borderRadius: 3
    }
  }, legend.map(function (lg) {
    return React.createElement('div', {
      key: lg.label,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, lg.rect ? React.createElement('span', {
      style: {
        display: 'inline-block',
        width: 14,
        height: 9,
        background: lg.color + '66',
        border: "1.2px solid ".concat(lg.color),
        boxSizing: 'border-box'
      }
    }) : React.createElement('span', {
      style: {
        display: 'inline-block',
        width: 18,
        height: 0,
        borderTop: "2px ".concat(lg.dash ? 'dashed' : 'solid', " ").concat(lg.color)
      }
    }), lg.label);
  })),
  // X 軸目盛り（最下段のみ）
  showXAxis && xTicks.map(function (t) {
    return React.createElement('div', {
      key: 'xl' + t,
      style: {
        position: 'absolute',
        top: '100%',
        left: "".concat(t / tMax * 100, "%"),
        transform: 'translateX(-50%)',
        marginTop: 4,
        fontSize: 11,
        color: INK,
        lineHeight: 1
      }
    }, t);
  }), showXAxis && React.createElement('div', {
    style: {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      textAlign: 'center',
      marginTop: 17,
      fontSize: 11,
      color: INK_SOFT,
      lineHeight: 1
    }
  }, xLabel), note && React.createElement('div', {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 12,
      color: INK_SOFT,
      pointerEvents: 'none'
    }
  }, note)]));
}
function LogChart(_ref10) {
  var groups = _ref10.groups;
  var _buildChartData = buildChartData(groups),
    tMax = _buildChartData.tMax,
    series = _buildChartData.series,
    marks = _buildChartData.marks,
    hasRef = _buildChartData.hasRef,
    speedMax = _buildChartData.speedMax;
  var step = niceStep(tMax);
  var xTicks = [];
  for (var t = 0; t <= tMax + 1e-9; t += step) xTicks.push(t);
  var ySpeedTicks = [];
  for (var v = 0; v <= speedMax; v += speedMax / 4) ySpeedTicks.push(Math.round(v));
  var shownMarks = groups.length > 1 ? marks : [];
  var speedLines = [];
  var speedLegend = [];
  if (hasRef) {
    speedLines.push({
      d: seriesPath(series.ref, tMax, speedMax),
      color: COL_REF,
      width: 1.5,
      dash: '6 4'
    });
    speedLegend.push({
      label: '基準車速',
      color: COL_REF,
      dash: true
    });
  }
  speedLines.push({
    d: seriesPath(series.act, tMax, speedMax),
    color: COL_ACT,
    width: 2
  });
  speedLegend.push({
    label: '実車速',
    color: COL_ACT
  });
  var common = {
    tMax: tMax,
    xTicks: xTicks,
    marks: shownMarks
  };
  return React.createElement('div', {
    style: {
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, React.createElement('div', {
    style: {
      flex: '1.2 1 0',
      minHeight: 0
    }
  }, React.createElement(ChartPanel, _objectSpread(_objectSpread({}, common), {}, {
    height: 'calc(100% - 10px)',
    yTicks: ySpeedTicks,
    yLabel: '車速 [km/h]',
    vMax: speedMax,
    lines: speedLines,
    legend: speedLegend,
    showMarkLabels: shownMarks.length > 0,
    showXAxis: false
  }))), React.createElement('div', {
    style: {
      flex: '1 1 0',
      minHeight: 0
    }
  }, React.createElement(ChartPanel, _objectSpread(_objectSpread({}, common), {}, {
    height: 'calc(100% - 36px)',
    yTicks: [0, 20, 40, 60, 80, 100],
    yLabel: '開度 [%]',
    vMax: 100,
    lines: [{
      d: seriesPath(series.acc, tMax, 100),
      color: COL_ACC,
      width: 1.8
    }, {
      d: seriesPath(series.brk, tMax, 100),
      color: COL_BRK,
      width: 1.8
    }],
    legend: [{
      label: 'アクセル',
      color: COL_ACC
    }, {
      label: 'ブレーキ',
      color: COL_BRK
    }],
    showMarkLabels: false,
    showXAxis: true
  }))));
}

// 走行グラフ（試験の走行レポートと同じ 3 段。x 軸共有・高さ 1 : 1 : 0.5）。
//   車速（基準＝破線・実車速）／ ペダル開度（アクセル・ブレーキ＋ボタン押下の矩形。押していない 0・押している 50）／ 偏差（実車速 − 基準。基準の線なし）。
// figure は GET /sessions/{id}/analysis の figure（x はモード走行ならモード時間・学習などは経過時間）。
function SessionFigure(_ref11) {
  var _figure$buttons;
  var analysis = _ref11.analysis;
  // ボタンの色・名前・押している高さは自動運転画面（auto-drive.js）の定数をそのまま使う
  var _window6 = window,
    INK_SOFT = _window6.INK_SOFT,
    BUTTON_COLORS = _window6.BUTTON_COLORS,
    BUTTON_LABELS = _window6.BUTTON_LABELS,
    BUTTON_PRESSED_LEVEL = _window6.BUTTON_PRESSED_LEVEL;
  if (analysis == null) return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026");
  var figure = analysis.figure;
  if (!figure) return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u56F3\u306B\u3067\u304D\u308B\u30ED\u30B0\u306E\u884C\u304C\u3042\u308A\u307E\u305B\u3093\u3002");
  var n = figure.t.length;
  var tMax = Math.max(1, figure.t[n - 1]);
  var pts = function pts(arr) {
    return figure.t.map(function (t, i) {
      return {
        t: t,
        v: arr[i]
      };
    });
  };
  var hasRef = figure.ref != null;
  var vMaxData = 0;
  for (var i = 0; i < n; i++) {
    var _figure$act$i, _figure$ref$i;
    vMaxData = Math.max(vMaxData, (_figure$act$i = figure.act[i]) !== null && _figure$act$i !== void 0 ? _figure$act$i : 0, hasRef ? (_figure$ref$i = figure.ref[i]) !== null && _figure$ref$i !== void 0 ? _figure$ref$i : 0 : 0);
  }
  var speedMax = Math.max(20, Math.ceil(vMaxData / 20) * 20);
  var ySpeedTicks = [];
  for (var v = 0; v <= speedMax; v += speedMax / 4) ySpeedTicks.push(Math.round(v));
  var step = niceStep(tMax);
  var xTicks = [];
  for (var t = 0; t <= tMax + 1e-9; t += step) xTicks.push(t);
  var speedLines = [];
  var speedLegend = [];
  if (hasRef) {
    speedLines.push({
      d: seriesPath(pts(figure.ref), tMax, speedMax),
      color: COL_REF,
      width: 1.5,
      dash: '6 4'
    });
    speedLegend.push({
      label: '基準車速',
      color: COL_REF,
      dash: true
    });
  }
  speedLines.push({
    d: seriesPath(pts(figure.act), tMax, speedMax),
    color: COL_ACT,
    width: 2
  });
  speedLegend.push({
    label: '実車速',
    color: COL_ACT
  });

  // 偏差（基準のあるときだけ）。対称な縦軸 ±m
  var dev = hasRef ? figure.act.map(function (a, i) {
    return figure.ref[i] == null ? null : a - figure.ref[i];
  }) : [];
  var m = 0.5;
  var _iterator8 = _createForOfIteratorHelper(dev),
    _step8;
  try {
    for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
      var _v = _step8.value;
      if (_v != null) m = Math.max(m, Math.abs(_v));
    }
  } catch (err) {
    _iterator8.e(err);
  } finally {
    _iterator8.f();
  }
  m = Math.ceil(m * 2) / 2;
  var devTicks = [-m, 0, m];

  // ボタンの矩形（立ち上がり → 押している間は横に伸びる → 立ち下がり）。図の範囲に切り詰める
  var X = function X(t) {
    return t / tMax * 1000;
  };
  var Y = function Y(v) {
    return 100 - v;
  };
  var rects = ((_figure$buttons = figure.buttons) !== null && _figure$buttons !== void 0 ? _figure$buttons : []).filter(function (b) {
    return b.end_s >= 0 && b.start_s <= tMax;
  }).map(function (b, i) {
    var _BUTTON_COLORS$b$butt;
    var xs = X(b.start_s),
      xe = X(b.end_s);
    var color = (_BUTTON_COLORS$b$butt = BUTTON_COLORS[b.button]) !== null && _BUTTON_COLORS$b$butt !== void 0 ? _BUTTON_COLORS$b$butt : INK_SOFT;
    return React.createElement('path', {
      key: "btn".concat(i),
      d: "M".concat(xs.toFixed(2), ",").concat(Y(0), " L").concat(xs.toFixed(2), ",").concat(Y(BUTTON_PRESSED_LEVEL), " L").concat(xe.toFixed(2), ",").concat(Y(BUTTON_PRESSED_LEVEL), " L").concat(xe.toFixed(2), ",").concat(Y(0), " Z"),
      fill: color,
      fillOpacity: 0.28,
      stroke: color,
      strokeWidth: 1.5,
      vectorEffect: 'non-scaling-stroke',
      strokeLinejoin: 'round'
    });
  });
  var pedalLegend = [{
    label: 'アクセル',
    color: COL_ACC
  }, {
    label: 'ブレーキ',
    color: COL_BRK
  }].concat(_toConsumableArray(Object.keys(BUTTON_COLORS).map(function (k) {
    return {
      label: BUTTON_LABELS[k],
      color: BUTTON_COLORS[k],
      rect: true
    };
  })));
  var common = {
    tMax: tMax,
    xTicks: xTicks,
    marks: [],
    showMarkLabels: false
  };
  return React.createElement('div', {
    style: {
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, React.createElement('div', {
    style: {
      flex: '1 1 0',
      minHeight: 0
    }
  }, React.createElement(ChartPanel, _objectSpread(_objectSpread({}, common), {}, {
    height: 'calc(100% - 10px)',
    yTicks: ySpeedTicks,
    yLabel: '車速 [km/h]',
    vMax: speedMax,
    lines: speedLines,
    legend: speedLegend,
    showXAxis: false
  }))), React.createElement('div', {
    style: {
      flex: '1 1 0',
      minHeight: 0
    }
  }, React.createElement(ChartPanel, _objectSpread(_objectSpread({}, common), {}, {
    height: 'calc(100% - 10px)',
    yTicks: [0, 20, 40, 60, 80, 100],
    yLabel: '開度 [%]',
    vMax: 100,
    overlay: rects,
    legendRow: true,
    lines: [{
      d: seriesPath(pts(figure.accel), tMax, 100),
      color: COL_ACC,
      width: 1.8
    }, {
      d: seriesPath(pts(figure.brake), tMax, 100),
      color: COL_BRK,
      width: 1.8
    }],
    legend: pedalLegend,
    showXAxis: false
  }))), React.createElement('div', {
    style: {
      flex: '0.5 1 0',
      minHeight: 0
    }
  }, React.createElement(ChartPanel, _objectSpread(_objectSpread({}, common), {}, {
    height: 'calc(100% - 36px)',
    yTicks: devTicks,
    yLabel: '偏差 [km/h]',
    vMax: m,
    vMin: -m,
    yFmt: function yFmt(v) {
      return v > 0 ? "+".concat(v) : "".concat(v);
    },
    lines: hasRef ? [{
      d: seriesPath(pts(dev), tMax, m, -m),
      color: '#5a8fd6',
      width: 1.4
    }] : [],
    legend: [],
    note: hasRef ? null : '基準車速がないため偏差はありません',
    showXAxis: true,
    xLabel: figure.x_label
  }))));
}

// CSV ダウンロードボタン（ブラウザの添付ダウンロードをそのまま利用）
function CsvDownloadButton(_ref12) {
  var sessionId = _ref12.sessionId;
  var _window7 = window,
    INK = _window7.INK,
    HATCH = _window7.HATCH,
    PAPER_2 = _window7.PAPER_2;
  return React.createElement('a', {
    href: "/api/v1/sessions/".concat(sessionId, "/logs.csv"),
    download: '',
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: "1.5px solid ".concat(HATCH),
      borderRadius: 5,
      padding: '6px 14px',
      background: PAPER_2,
      color: INK,
      fontSize: 14,
      fontWeight: 500,
      textDecoration: 'none',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      flexShrink: 0
    }
  }, 'CSVダウンロード（全列）');
}

// まとめ（合否は出さない）: 最高車速・最大逸脱（時刻つき）・偏差 p95・記録時間・サンプル数。
// 逸脱は基準車速のある行の |実車速 − 基準|。基準が無ければ「—（基準車速なし）」。
function LogSummary(_ref13) {
  var groups = _ref13.groups;
  var maxSpeed = 0,
    n = 0,
    durSec = 0;
  var devs = [];
  var maxDev = null,
    maxDevT = 0;
  var t0 = new Date(groups[0].logs[0].timestamp).getTime();
  var _iterator9 = _createForOfIteratorHelper(groups),
    _step9;
  try {
    for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
      var g = _step9.value;
      var first = g.logs[0],
        last = g.logs[g.logs.length - 1];
      durSec += (new Date(last.timestamp) - new Date(first.timestamp)) / 1000;
      n += g.logs.length;
      var _iterator0 = _createForOfIteratorHelper(g.logs),
        _step0;
      try {
        for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
          var _l$actual_speed_kmh3;
          var l = _step0.value;
          maxSpeed = Math.max(maxSpeed, (_l$actual_speed_kmh3 = l.actual_speed_kmh) !== null && _l$actual_speed_kmh3 !== void 0 ? _l$actual_speed_kmh3 : 0);
          if (l.ref_speed_kmh == null) continue;
          var d = Math.abs(l.actual_speed_kmh - l.ref_speed_kmh);
          devs.push(d);
          if (maxDev == null || d > maxDev) {
            maxDev = d;
            maxDevT = (new Date(l.timestamp).getTime() - t0) / 1000;
          }
        }
      } catch (err) {
        _iterator0.e(err);
      } finally {
        _iterator0.f();
      }
    }
  } catch (err) {
    _iterator9.e(err);
  } finally {
    _iterator9.f();
  }
  var p95 = null;
  if (devs.length) {
    devs.sort(function (a, b) {
      return a - b;
    });
    p95 = devs[Math.min(devs.length - 1, Math.ceil(devs.length * 0.95) - 1)];
  }
  var Item = function Item(label, value, note, color) {
    var _React6;
    return React.createElement('div', null, React.createElement('div', {
      style: {
        fontSize: 11,
        color: '#888'
      }
    }, label, note && React.createElement('span', {
      style: {
        marginLeft: 6,
        fontWeight: 400
      }
    }, note)), (_React6 = React).createElement.apply(_React6, ['div', {
      style: {
        fontSize: 15,
        fontWeight: 700,
        color: color
      }
    }].concat(_toConsumableArray([].concat(value)))));
  };
  var noRef = '—（基準車速なし）';
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: 36,
      flexWrap: 'wrap'
    }
  }, Item('最高車速', "".concat(maxSpeed.toFixed(1), " km/h")), Item('最大逸脱', maxDev == null ? noRef : "".concat(maxDev.toFixed(2), " km/h\uFF08t=").concat(maxDevT.toFixed(1), "s\uFF09")), Item('偏差 p95', p95 == null ? noRef : "".concat(p95.toFixed(2), " km/h")), Item('記録時間', "".concat(durSec.toFixed(1), " \u79D2")), Item('サンプル数', "".concat(n)));
}

// 表は先頭の行だけ描く（WLTP 全体は約 3 万行で、ブラウザが重くなるため）。全列・全行は CSV で。
var LOG_TABLE_MAX_ROWS = 1000;
function LogTable(_ref14) {
  var _React7, _React8;
  var allLogs = _ref14.logs;
  var _window8 = window,
    HATCH = _window8.HATCH,
    PAPER_2 = _window8.PAPER_2,
    INK_SOFT = _window8.INK_SOFT;
  var logs = allLogs.length > LOG_TABLE_MAX_ROWS ? allLogs.slice(0, LOG_TABLE_MAX_ROWS) : allLogs;
  var cols = [['時刻', function (l) {
    return new Date(l.timestamp).toLocaleTimeString('ja-JP', {
      hour12: false
    }) + '.' + String(new Date(l.timestamp).getMilliseconds()).padStart(3, '0');
  }], ['基準[km/h]', function (l) {
    return l.ref_speed_kmh == null ? '—' : l.ref_speed_kmh.toFixed(2);
  }], ['実車速[km/h]', function (l) {
    return l.actual_speed_kmh.toFixed(2);
  }], ['Acc開度[%]', function (l) {
    return l.accel_opening.toFixed(1);
  }], ['Brk開度[%]', function (l) {
    return l.brake_opening.toFixed(1);
  }], ['Acc電流[mA]', function (l) {
    return l.accel_current.toFixed(0);
  }], ['Brk電流[mA]', function (l) {
    return l.brake_current.toFixed(0);
  }]];
  var th = {
    textAlign: 'right',
    padding: '4px 10px',
    fontSize: 11,
    color: '#888',
    fontWeight: 600,
    position: 'sticky',
    top: 0,
    background: PAPER_2,
    borderBottom: "1.5px solid ".concat(HATCH)
  };
  var td = {
    textAlign: 'right',
    padding: '3px 10px',
    fontSize: 12,
    fontVariantNumeric: 'tabular-nums',
    whiteSpace: 'nowrap'
  };
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0
    }
  }, allLogs.length > logs.length && React.createElement('div', {
    style: {
      fontSize: 12,
      color: INK_SOFT,
      marginBottom: 4
    }
  }, "\u5148\u982D ".concat(logs.length, " \u884C\u3092\u8868\u793A\uFF08\u5168 ").concat(allLogs.length, " \u884C\u3002\u5168\u5217\u30FB\u5168\u884C\u306F\u300CCSV\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\uFF08\u5168\u5217\uFF09\u300D\u3067\u53D6\u308C\u307E\u3059\uFF09")), React.createElement('div', {
    style: {
      flex: 1,
      minHeight: 0,
      overflow: 'auto',
      border: "1.5px solid ".concat(HATCH)
    }
  }, React.createElement('table', {
    style: {
      borderCollapse: 'collapse',
      width: '100%'
    }
  }, React.createElement('thead', null, (_React7 = React).createElement.apply(_React7, ['tr', null].concat(_toConsumableArray(cols.map(function (_ref15) {
    var _ref16 = _slicedToArray(_ref15, 1),
      label = _ref16[0];
    return React.createElement('th', {
      key: label,
      style: th
    }, label);
  }))))), (_React8 = React).createElement.apply(_React8, ['tbody', null].concat(_toConsumableArray(logs.map(function (l, i) {
    var _React9, _l$id;
    return (_React9 = React).createElement.apply(_React9, ['tr', {
      key: (_l$id = l.id) !== null && _l$id !== void 0 ? _l$id : i,
      style: {
        background: i % 2 ? PAPER_2 : 'transparent'
      }
    }].concat(_toConsumableArray(cols.map(function (_ref17) {
      var _ref18 = _slicedToArray(_ref17, 2),
        label = _ref18[0],
        fn = _ref18[1];
      return React.createElement('td', {
        key: label,
        style: td
      }, fn(l));
    }))));
  })))))));
}

// 進行のメッセージ（GET /api/v1/sessions/{id}/messages）。等幅・経過秒つき。WARNING は黄・ERROR は赤。
function SessionMessages(_ref19) {
  var sessionId = _ref19.sessionId;
  var _React0 = React,
    useState = _React0.useState,
    useEffect = _React0.useEffect;
  var _window9 = window,
    INK = _window9.INK,
    INK_SOFT = _window9.INK_SOFT,
    INK_MUTE = _window9.INK_MUTE,
    HATCH = _window9.HATCH,
    PAPER = _window9.PAPER;
  var _useState17 = useState(null),
    _useState18 = _slicedToArray(_useState17, 2),
    msgs = _useState18[0],
    setMsgs = _useState18[1]; // null = 読み込み中
  useEffect(function () {
    var alive = true;
    setMsgs(null);
    fetch("/api/v1/sessions/".concat(sessionId, "/messages")).then(function (r) {
      return r.ok ? r.json() : [];
    }).then(function (j) {
      if (alive) setMsgs(Array.isArray(j) ? j : []);
    })["catch"](function () {
      if (alive) setMsgs([]);
    });
    return function () {
      alive = false;
    };
  }, [sessionId]);
  var colorOf = function colorOf(lv) {
    return lv === 'ERROR' || lv === 'CRITICAL' ? '#f07070' : lv === 'WARNING' ? '#f0c84a' : INK;
  };
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0
    }
  }, React.createElement('div', {
    style: {
      fontSize: 13,
      fontWeight: 700,
      marginBottom: 4
    }
  }, '進行のメッセージ', msgs ? React.createElement('span', {
    style: {
      fontWeight: 400,
      color: INK_SOFT,
      marginLeft: 8
    }
  }, "".concat(msgs.length, " \u884C")) : null), React.createElement('div', {
    style: {
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      border: "1px solid ".concat(HATCH),
      borderRadius: 3,
      padding: '6px 10px',
      background: PAPER,
      fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
      fontSize: 12,
      lineHeight: 1.45
    }
  }, msgs === null ? React.createElement('div', {
    style: {
      color: INK_MUTE
    }
  }, '読み込み中…') : msgs.length === 0 ? React.createElement('div', {
    style: {
      color: INK_MUTE
    }
  }, 'メッセージはありません') : msgs.map(function (m) {
    return React.createElement('div', {
      key: m.seq,
      style: {
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-all',
        color: colorOf(m.level)
      }
    }, "[".concat(Number(m.elapsed_s).toFixed(1).padStart(6), "s] ").concat(m.message));
  })));
}
window.LogsScreen = LogsScreen;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsIl90b0NvbnN1bWFibGVBcnJheSIsIl9hcnJheVdpdGhvdXRIb2xlcyIsIl9pdGVyYWJsZVRvQXJyYXkiLCJfdW5zdXBwb3J0ZWRJdGVyYWJsZVRvQXJyYXkiLCJfbm9uSXRlcmFibGVTcHJlYWQiLCJBcnJheSIsImZyb20iLCJpc0FycmF5IiwiX2FycmF5TGlrZVRvQXJyYXkiLCJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlciIsIl9uIiwiRiIsInMiLCJuZXh0IiwiYXN5bmNHZW5lcmF0b3JTdGVwIiwiUHJvbWlzZSIsInJlc29sdmUiLCJ0aGVuIiwiX2FzeW5jVG9HZW5lcmF0b3IiLCJhcmd1bWVudHMiLCJhcHBseSIsIl9uZXh0IiwiX3Rocm93IiwiX3NsaWNlZFRvQXJyYXkiLCJfYXJyYXlXaXRoSG9sZXMiLCJfaXRlcmFibGVUb0FycmF5TGltaXQiLCJfbm9uSXRlcmFibGVSZXN0IiwidG9TdHJpbmciLCJzbGljZSIsImNvbnN0cnVjdG9yIiwibmFtZSIsInRlc3QiLCJwdXNoIiwiUlVOX1RZUEVfTEFCRUwiLCJhdXRvIiwibGVhcm5pbmciLCJtYW51YWwiLCJ0dW5pbmciLCJTRVNTSU9OX1NUQVRVU19MQUJFTCIsInJ1bm5pbmciLCJjb21wbGV0ZWQiLCJlcnJvciIsImVtZXJnZW5jeSIsImFib3J0ZWQiLCJzdG9wcGVkIiwiQ1lDTEVfU1RBVFVTX0xBQkVMIiwic3RhdHVzQ29sb3IiLCJzdGF0dXMiLCJDT0xfUkVGIiwiQ09MX0FDVCIsIkNPTF9BQ0MiLCJDT0xfQlJLIiwiZm9ybWF0RHVyYXRpb24iLCJzdGFydGVkQXQiLCJlbmRlZEF0IiwiZGlmZiIsIk1hdGgiLCJyb3VuZCIsIkRhdGUiLCJjb25jYXQiLCJmbG9vciIsInNlc3Npb25UaXRsZSIsIm1vZGVOYW1lcyIsIl9yZWYiLCJfcmVmMiIsIl9SVU5fVFlQRV9MQUJFTCRzJHJ1biIsIl9yZWYzIiwiX3MkdmVoaWNsZV9uYW1lIiwibW9kZU5hbWUiLCJtb2RlX2lkIiwic2NoZWR1bGVfbmFtZSIsInR5cGUiLCJydW5fdHlwZSIsInZlaGljbGUiLCJ2ZWhpY2xlX25hbWUiLCJ2ZWhpY2xlX2lkIiwic3RhcnRlZF9hdCIsInRvTG9jYWxlU3RyaW5nIiwiTG9nc1NjcmVlbiIsIl9SZWFjdCIsIlJlYWN0IiwidXNlU3RhdGUiLCJ1c2VFZmZlY3QiLCJ1c2VDb250ZXh0IiwiX3VzZUNvbnRleHQiLCJ3aW5kb3ciLCJBcHBDb250ZXh0IiwiYXBpRmV0Y2giLCJfd2luZG93IiwiTm90ZSIsIklOSyIsIlBBUEVSXzIiLCJIQVRDSCIsIl91c2VTdGF0ZSIsIl91c2VTdGF0ZTIiLCJzZXNzaW9ucyIsInNldFNlc3Npb25zIiwiX3VzZVN0YXRlMyIsIl91c2VTdGF0ZTQiLCJjeWNsZXMiLCJzZXRDeWNsZXMiLCJfdXNlU3RhdGU1IiwiX3VzZVN0YXRlNiIsInNldE1vZGVOYW1lcyIsIm9wZW5TZXNzaW9uSWQiLCJ1c2VSZWYiLCJfdXNlU3RhdGU3IiwiaWQiLCJsb2NhbFN0b3JhZ2UiLCJnZXRJdGVtIiwicmVtb3ZlSXRlbSIsImN1cnJlbnQiLCJraW5kIiwiX3VzZVN0YXRlOCIsInNlbGVjdGVkIiwic2V0U2VsZWN0ZWQiLCJfdXNlU3RhdGU5IiwiX3VzZVN0YXRlMCIsImV4cGFuZGVkQ3ljbGVJZCIsInNldEV4cGFuZGVkQ3ljbGVJZCIsImxvYWRTZXNzaW9ucyIsIl9sb2FkU2Vzc2lvbnMiLCJfY2FsbGVlIiwiX3lpZWxkJFByb21pc2UkYWxsIiwiX3lpZWxkJFByb21pc2UkYWxsMiIsInNlc3NEYXRhIiwiY3ljbGVEYXRhIiwibW9kZURhdGEiLCJ0YXJnZXQiLCJfaXRlcmF0b3IzIiwiX3N0ZXAzIiwibWQiLCJfY29udGV4dCIsImFsbCIsImZpbmQiLCJ4IiwiY3ljbGVfaWQiLCJzZXF1ZW5jZV9ydW5faWQiLCJlcnIiLCJtZW1iZXJzQnlDeWNsZSIsImZsYXRTZXNzaW9ucyIsIl9pdGVyYXRvciIsIl9zdGVwIiwiX3MkY3ljbGVfaWQiLCJfbWVtYmVyc0J5Q3ljbGUkX3MkY3kiLCJfcyRzZXF1ZW5jZV9ydW5faWQiLCJfbWVtYmVyc0J5Q3ljbGUkX3Mkc2UiLCJfaSIsIl9PYmplY3QkdmFsdWVzIiwidmFsdWVzIiwibWVtYmVycyIsInNvcnQiLCJiIiwic2VxR3JvdXBzIiwiX2l0ZXJhdG9yMiIsIl9zdGVwMiIsIl9sb29wIiwiX3Mkc2VxdWVuY2VfbmFtZSIsIl9tcyRmaW5kJHN0YXR1cyIsIl9tcyRmaW5kIiwic29tZSIsImciLCJtcyIsImJhZCIsImlzU2VxdWVuY2UiLCJzZXF1ZW5jZV9uYW1lIiwiZW5kZWRfYXQiLCJyZWR1Y2UiLCJzZXNzaW9uX2NvdW50IiwiaXRlbXMiLCJtYXAiLCJzZXNzaW9uIiwiY3ljbGUiLCJsaXN0UmVmIiwic2Nyb2xsZWRSZWYiLCJlbCIsInF1ZXJ5U2VsZWN0b3IiLCJzY3JvbGxJbnRvVmlldyIsImJsb2NrIiwiaXNTZWwiLCJyb3dTdHlsZSIsIm9uIiwibmVzdGVkIiwicGFkZGluZyIsImJvcmRlclJhZGl1cyIsImN1cnNvciIsImJhY2tncm91bmQiLCJib3JkZXIiLCJzZXNzaW9uUm93IiwiX1NFU1NJT05fU1RBVFVTX0xBQkVMIiwiY3JlYXRlRWxlbWVudCIsImtleSIsIm9uQ2xpY2siLCJzdHlsZSIsImZvbnRXZWlnaHQiLCJmb250U2l6ZSIsImxpbmVIZWlnaHQiLCJjb2xvciIsInNlbFNlc3Npb24iLCJzZWxDeWNsZSIsImRpc3BsYXkiLCJnYXAiLCJmbGV4IiwibWluSGVpZ2h0IiwiZmxleERpcmVjdGlvbiIsInJlZiIsIm92ZXJmbG93WSIsIml0ZW0iLCJfQ1lDTEVfU1RBVFVTX0xBQkVMJGkiLCJwcmV2IiwibWFyZ2luUmlnaHQiLCJtaW5XaWR0aCIsIlNlc3Npb25EZXRhaWwiLCJDeWNsZURldGFpbCIsIlRhYkJhciIsIl9yZWY0IiwidGFicyIsIm9uQ2hhbmdlIiwiX3dpbmRvdzIiLCJmbGV4U2hyaW5rIiwiX3JlZjUiLCJfcmVmNiIsImsiLCJsYWJlbCIsImJvcmRlclRvcCIsImJvcmRlckxlZnQiLCJib3JkZXJSaWdodCIsImJvcmRlckJvdHRvbSIsIl9yZWY3IiwiX1JlYWN0MiIsIl91c2VDb250ZXh0X0FwcENvbnRleCIsInVzZUNvbnRleHRfQXBwQ29udGV4dCIsIl93aW5kb3czIiwiX3VzZVN0YXRlMSIsIl91c2VTdGF0ZTEwIiwibG9ncyIsInNldExvZ3MiLCJfdXNlU3RhdGUxMSIsIl91c2VTdGF0ZTEyIiwiYW5hbHlzaXMiLCJzZXRBbmFseXNpcyIsIl91c2VTdGF0ZTEzIiwiX3VzZVN0YXRlMTQiLCJ0YWIiLCJzZXRUYWIiLCJpc0F1dG8iLCJhbGl2ZSIsImF2YWlsYWJsZSIsImFsaWduSXRlbXMiLCJ3aGl0ZVNwYWNlIiwib3ZlcmZsb3ciLCJ0ZXh0T3ZlcmZsb3ciLCJDc3ZEb3dubG9hZEJ1dHRvbiIsInNlc3Npb25JZCIsInBhZGRpbmdUb3AiLCJTZXNzaW9uTWVzc2FnZXMiLCJMb2dTdW1tYXJ5IiwiZ3JvdXBzIiwiU2Vzc2lvbkZpZ3VyZSIsIkFuYWx5c2lzUGFuZWwiLCJMb2dUYWJsZSIsIl9yZWY4IiwiX1JlYWN0MyIsIl91c2VDb250ZXh0X0FwcENvbnRleDIiLCJfdXNlU3RhdGUxNSIsIl91c2VTdGF0ZTE2Iiwic2V0R3JvdXBzIiwibWVtYmVyS2V5Iiwiam9pbiIsImNhbmNlbGxlZCIsIl9jYWxsZWUyIiwiY291bnRzIiwiX2l0ZXJhdG9yNCIsIl9zdGVwNCIsInNlZW4iLCJncyIsIl9jb250ZXh0MiIsImZvckVhY2giLCJfUlVOX1RZUEVfTEFCRUwkbSRydW4iLCJiYXNlIiwiRnJhZ21lbnQiLCJMb2dDaGFydCIsIl9yZWYwIiwiX3dpbmRvdzQiLCJJTktfU09GVCIsImtwaSIsInVuZGVmaW5lZCIsIk51bWJlciIsInRvRml4ZWQiLCJzZyIsInRoIiwidGV4dEFsaWduIiwidGQiLCJmb250VmFyaWFudE51bWVyaWMiLCJJdGVtIiwiZmxleFdyYXAiLCJtYXgiLCJwOTUiLCJvdmVyXzBfNV9zIiwib3Zlcl8xX3MiLCJtZWFuIiwiZHVyYXRpb25fcyIsImJvcmRlckNvbGxhcHNlIiwiX29iamVjdFNwcmVhZCIsImRyaXZlX2luZGV4Iiwicm93cyIsImVlcl9wY3QiLCJpd3JfcGN0IiwiYXNjcl9wY3QiLCJzZWN0aW9ucyIsIkNIQVJUX0JVQ0tFVFMiLCJkb3duc2FtcGxlIiwicG9pbnRzIiwidE1heCIsIm91dCIsImJ1Y2tldCIsIm1uIiwibXgiLCJmbHVzaCIsIl9pdGVyYXRvcjUiLCJfc3RlcDUiLCJtaW4iLCJuaWNlU3RlcCIsInNwYW4iLCJtYXhUaWNrcyIsInN0ZXBzIiwiX2kyIiwiX3N0ZXBzIiwiYnVpbGRDaGFydERhdGEiLCJ0MCIsInRpbWVzdGFtcCIsImdldFRpbWUiLCJzZXJpZXMiLCJhY3QiLCJhY2MiLCJicmsiLCJtYXJrcyIsImhhc1JlZiIsImRhdGFNYXgiLCJnaSIsIl9pdGVyYXRvcjYiLCJfc3RlcDYiLCJfbCRyZWZfc3BlZWRfa21oIiwiX2wkYWN0dWFsX3NwZWVkX2ttaCIsIl9sJGFjY2VsX29wZW5pbmciLCJfbCRicmFrZV9vcGVuaW5nIiwiX2wkcmVmX3NwZWVkX2ttaDIiLCJfbCRhY3R1YWxfc3BlZWRfa21oMiIsInJlZl9zcGVlZF9rbWgiLCJhY3R1YWxfc3BlZWRfa21oIiwiYWNjZWxfb3BlbmluZyIsImJyYWtlX29wZW5pbmciLCJzcGVlZE1heCIsImNlaWwiLCJzZXJpZXNQYXRoIiwidk1heCIsInZNaW4iLCJwdHMiLCJwZW4iLCJfaXRlcmF0b3I3IiwiX3N0ZXA3IiwiQ2hhcnRQYW5lbCIsIl9yZWYxIiwiX1JlYWN0NCIsIl9SZWFjdDUiLCJoZWlnaHQiLCJ5VGlja3MiLCJ5TGFiZWwiLCJfcmVmMSR2TWluIiwibGluZXMiLCJ4VGlja3MiLCJzaG93TWFya0xhYmVscyIsImxlZ2VuZCIsInNob3dYQXhpcyIsIl9yZWYxJHhMYWJlbCIsInhMYWJlbCIsIl9yZWYxJG92ZXJsYXkiLCJvdmVybGF5IiwiX3JlZjEkbGVnZW5kUm93IiwibGVnZW5kUm93IiwiX3JlZjEkeUZtdCIsInlGbXQiLCJfcmVmMSRub3RlIiwibm90ZSIsIl9yZWYxJHlGb3IiLCJ5Rm9yIiwiX3dpbmRvdzUiLCJBWCIsIlJHVCIsInlPZiIsInBvc2l0aW9uIiwibWFyZ2luTGVmdCIsIm1hcmdpbkJvdHRvbSIsInZpZXdCb3giLCJwcmVzZXJ2ZUFzcGVjdFJhdGlvIiwiaW5zZXQiLCJ3aWR0aCIsImJveFNpemluZyIsIngxIiwieDIiLCJ5MSIsInkyIiwic3Ryb2tlIiwic3Ryb2tlV2lkdGgiLCJzdHJva2VEYXNoYXJyYXkiLCJ2ZWN0b3JFZmZlY3QiLCJsbiIsImZpbGwiLCJkYXNoIiwic3Ryb2tlTGluZWpvaW4iLCJyaWdodCIsInBhZGRpbmdSaWdodCIsInRvcCIsInRyYW5zZm9ybSIsImxlZnQiLCJib3R0b20iLCJqdXN0aWZ5Q29udGVudCIsImxnIiwicmVjdCIsIm1hcmdpblRvcCIsInBvaW50ZXJFdmVudHMiLCJfcmVmMTAiLCJfYnVpbGRDaGFydERhdGEiLCJzdGVwIiwieVNwZWVkVGlja3MiLCJzaG93bk1hcmtzIiwic3BlZWRMaW5lcyIsInNwZWVkTGVnZW5kIiwiY29tbW9uIiwiX3JlZjExIiwiX2ZpZ3VyZSRidXR0b25zIiwiX3dpbmRvdzYiLCJCVVRUT05fQ09MT1JTIiwiQlVUVE9OX0xBQkVMUyIsIkJVVFRPTl9QUkVTU0VEX0xFVkVMIiwiZmlndXJlIiwiYXJyIiwidk1heERhdGEiLCJfZmlndXJlJGFjdCRpIiwiX2ZpZ3VyZSRyZWYkaSIsImRldiIsIl9pdGVyYXRvcjgiLCJfc3RlcDgiLCJhYnMiLCJkZXZUaWNrcyIsIlgiLCJZIiwicmVjdHMiLCJidXR0b25zIiwiZmlsdGVyIiwiZW5kX3MiLCJzdGFydF9zIiwiX0JVVFRPTl9DT0xPUlMkYiRidXR0IiwieHMiLCJ4ZSIsImJ1dHRvbiIsImZpbGxPcGFjaXR5IiwicGVkYWxMZWdlbmQiLCJrZXlzIiwiYWNjZWwiLCJicmFrZSIsInhfbGFiZWwiLCJfcmVmMTIiLCJfd2luZG93NyIsImhyZWYiLCJkb3dubG9hZCIsInRleHREZWNvcmF0aW9uIiwiX3JlZjEzIiwibWF4U3BlZWQiLCJkdXJTZWMiLCJkZXZzIiwibWF4RGV2IiwibWF4RGV2VCIsIl9pdGVyYXRvcjkiLCJfc3RlcDkiLCJmaXJzdCIsImxhc3QiLCJfaXRlcmF0b3IwIiwiX3N0ZXAwIiwiX2wkYWN0dWFsX3NwZWVkX2ttaDMiLCJfUmVhY3Q2Iiwibm9SZWYiLCJMT0dfVEFCTEVfTUFYX1JPV1MiLCJfcmVmMTQiLCJfUmVhY3Q3IiwiX1JlYWN0OCIsImFsbExvZ3MiLCJfd2luZG93OCIsImNvbHMiLCJ0b0xvY2FsZVRpbWVTdHJpbmciLCJob3VyMTIiLCJTdHJpbmciLCJnZXRNaWxsaXNlY29uZHMiLCJwYWRTdGFydCIsImFjY2VsX2N1cnJlbnQiLCJicmFrZV9jdXJyZW50IiwiX3JlZjE1IiwiX3JlZjE2IiwiX1JlYWN0OSIsIl9sJGlkIiwiX3JlZjE3IiwiX3JlZjE4IiwiZm4iLCJfcmVmMTkiLCJfUmVhY3QwIiwiX3dpbmRvdzkiLCJJTktfTVVURSIsIlBBUEVSIiwiX3VzZVN0YXRlMTciLCJfdXNlU3RhdGUxOCIsIm1zZ3MiLCJzZXRNc2dzIiwiZmV0Y2giLCJvayIsImpzb24iLCJqIiwiY29sb3JPZiIsImx2IiwiZm9udEZhbWlseSIsInNlcSIsIndvcmRCcmVhayIsImxldmVsIiwiZWxhcHNlZF9zIiwibWVzc2FnZSJdLCJzb3VyY2VzIjpbIi9zdGF0aWMvanMvc2NyZWVucy9sb2dzLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIOKUgOKUgCBMb2dzIHNjcmVlbu+8iOautTExIFVJIOimi+ebtOOBl++8ieKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8g5bemOiDjgrvjg4Pjgrfjg6fjg7PkuIDopqfvvIhjeWNsZV9pZCDjgYzjgYLjgovjgoLjga7jga/lrabnv5LjgrXjgqTjgq/jg6vjga7kuIvjgavlhaXjgozjgovjgILkuIDopqfjga7kuK3jgaDjgZHjgrnjgq/jg63jg7zjg6vvvIlcbi8vIOWPszog6YG444KT44Gg44K744OD44K344On44Oz44Gu6Kmz57Sw44CC44K/44OW77yI6LWw6KGM44Kw44Op44OV77yP6YGL6Lui5oyH5qiZ44O75YGP5beu77yP44Ot44Kw6KGo77yP44Oh44OD44K744O844K477yJ44GnIDEg55S76Z2i44Gr5Y+O44KB44KL44CCXG4vLyAgIOi1sOihjOOCsOODqeODleOBryAzIOaute+8iOi7iumAn++8j+ODmuODgOODq+mWi+W6pu+8i+ODnOOCv+ODs+aKvOS4i++8j+WBj+W3ruOAgngg6Lu45YWx5pyJ77yJ44CC6YGL6Lui5oyH5qiZ77yIRUVS44O7SVdS44O7QVNDUu+8ieOBqOWBj+W3ruOBriBLUEkg44Gv44Oi44O844OJ6LWw6KGM44Gu44K744OD44K344On44Oz44Gg44GR77yIR0VUIC9hcGkvdjEvc2Vzc2lvbnMve2lkfS9hbmFseXNpc++8ieOAglxuLy8gICDlkIjlkKbjg7vln7rmupbjga7nt5rjga/lh7rjgZXjgarjgYTjgILjgrXjgqTjgq/jg6vjgpLpgbjjgbbjgajjgIHphY3kuIvjga7lhajjgrvjg4Pjgrfjg6fjg7PjgpLjgaTjgarjgYTjgaAgMSDmnKzjga7lm7Pjg7vjgb7jgajjgoHjgpLlh7rjgZnjgIJcblxuY29uc3QgUlVOX1RZUEVfTEFCRUwgPSB7XG4gIGF1dG86ICfoh6rli5XpgYvou6InLFxuICBsZWFybmluZzogJ+Wtpue/kumBi+i7oicsXG4gIG1hbnVhbDogJ+aJi+WLlemBi+i7oicsXG4gIHR1bmluZzogJ1BJROmBqeWQiOi1sOihjCcsXG59O1xuXG5jb25zdCBTRVNTSU9OX1NUQVRVU19MQUJFTCA9IHtcbiAgcnVubmluZzogJ+Wun+ihjOS4rScsXG4gIGNvbXBsZXRlZDogJ+WujOS6hicsXG4gIGVycm9yOiAn44Ko44Op44O8JyxcbiAgZW1lcmdlbmN5OiAn6Z2e5bi45YGc5q2iJyxcbiAgYWJvcnRlZDogJ+S4reaWrScsXG4gIHN0b3BwZWQ6ICflgZzmraInLFxufTtcblxuY29uc3QgQ1lDTEVfU1RBVFVTX0xBQkVMID0gU0VTU0lPTl9TVEFUVVNfTEFCRUw7XG5cbmZ1bmN0aW9uIHN0YXR1c0NvbG9yKHN0YXR1cykge1xuICBpZiAoc3RhdHVzID09PSAnZW1lcmdlbmN5JyB8fCBzdGF0dXMgPT09ICdlcnJvcicpIHJldHVybiAnI2UwNjY2Nic7XG4gIGlmIChzdGF0dXMgPT09ICdydW5uaW5nJykgcmV0dXJuICcjYzg5MjJhJztcbiAgcmV0dXJuICcjNjY2Jztcbn1cblxuY29uc3QgQ09MX1JFRiA9ICcjODg4JywgQ09MX0FDVCA9ICcjYzg5MjJhJywgQ09MX0FDQyA9ICcjNmVjNmYwJywgQ09MX0JSSyA9ICcjZTA2NjY2JztcblxuZnVuY3Rpb24gZm9ybWF0RHVyYXRpb24oc3RhcnRlZEF0LCBlbmRlZEF0KSB7XG4gIGlmICghZW5kZWRBdCkgcmV0dXJuICflrp/ooYzkuK0nO1xuICBjb25zdCBkaWZmID0gTWF0aC5yb3VuZCgobmV3IERhdGUoZW5kZWRBdCkgLSBuZXcgRGF0ZShzdGFydGVkQXQpKSAvIDEwMDApO1xuICByZXR1cm4gYCR7TWF0aC5mbG9vcihkaWZmIC8gNjApfSDliIYgJHtkaWZmICUgNjB9IOenkmA7XG59XG5cbmZ1bmN0aW9uIHNlc3Npb25UaXRsZShzLCBtb2RlTmFtZXMpIHtcbiAgLy8g44Oi44O844OJ5ZCN44CC54Sh44GR44KM44Gw44K544Kx44K444Ol44O844Or5ZCN77yI44K544Kx44K444Ol44O844Or44Gn6LWw44Gj44Gf44K744OD44K344On44Oz44CC5Y+k44GE44K744OD44K344On44Oz44GvIG51bGzvvIlcbiAgY29uc3QgbW9kZU5hbWUgPSAocy5tb2RlX2lkICYmIG1vZGVOYW1lcyA/IG1vZGVOYW1lc1tzLm1vZGVfaWRdIDogbnVsbCkgPz8gcy5zY2hlZHVsZV9uYW1lID8/IG51bGw7XG4gIGNvbnN0IHR5cGUgPSBSVU5fVFlQRV9MQUJFTFtzLnJ1bl90eXBlXSA/PyBzLnJ1bl90eXBlO1xuICAvLyDou4rjga7lkI3liY3vvIh2ZWhpY2xlX25hbWXvvInjgILml6fjg5fjg63jg5XjgqHjgqTjg6vmmYLku6Pjga7ooYzvvIh2ZWhpY2xlX2lkIOOBquOBl++8ieOBr+WHuuOBleOBquOBhFxuICBjb25zdCB2ZWhpY2xlID0gcy52ZWhpY2xlX25hbWUgPz8gcy52ZWhpY2xlX2lkID8/IG51bGw7XG4gIHJldHVybiBgJHt2ZWhpY2xlID8gYCR7dmVoaWNsZX3jgIBgIDogJyd9JHt0eXBlfSR7bW9kZU5hbWUgPyBg44CAJHttb2RlTmFtZX1gIDogJyd944CAJHtuZXcgRGF0ZShzLnN0YXJ0ZWRfYXQpLnRvTG9jYWxlU3RyaW5nKCdqYS1KUCcpfWA7XG59XG5cbmZ1bmN0aW9uIExvZ3NTY3JlZW4oKSB7XG4gIGNvbnN0IHsgdXNlU3RhdGUsIHVzZUVmZmVjdCwgdXNlQ29udGV4dCB9ID0gUmVhY3Q7XG4gIGNvbnN0IHsgYXBpRmV0Y2ggfSA9IHVzZUNvbnRleHQod2luZG93LkFwcENvbnRleHQpO1xuICBjb25zdCB7IE5vdGUsIElOSywgUEFQRVJfMiwgSEFUQ0ggfSA9IHdpbmRvdztcblxuICBjb25zdCBbc2Vzc2lvbnMsIHNldFNlc3Npb25zXSA9IHVzZVN0YXRlKFtdKTtcbiAgY29uc3QgW2N5Y2xlcywgc2V0Q3ljbGVzXSA9IHVzZVN0YXRlKFtdKTtcbiAgY29uc3QgW21vZGVOYW1lcywgc2V0TW9kZU5hbWVzXSA9IHVzZVN0YXRlKHt9KTtcbiAgLy8g44Ko44Op44O844Oa44O844K444Gu44CM44GT44Gu44K744OD44K344On44Oz44Gu44Ot44Kw44KS6ZaL44GP44CN44GMIGxvY2FsU3RvcmFnZSDjgavnva7jgYTjgZ8gc2Vzc2lvbl9pZCDjgpLjgIHmnIDliJ3jga7pgbjmip7jgavjgZnjgotcbiAgY29uc3Qgb3BlblNlc3Npb25JZCA9IFJlYWN0LnVzZVJlZihudWxsKTtcbiAgY29uc3QgW3NlbGVjdGVkLCBzZXRTZWxlY3RlZF0gPSB1c2VTdGF0ZSgoKSA9PiB7ICAgLy8geyBraW5kOiAnc2Vzc2lvbicgfCAnY3ljbGUnLCBpZCB9XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGlkID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oJ2Rydl9sb2dzX29wZW5fc2Vzc2lvbicpO1xuICAgICAgaWYgKGlkKSB7IGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKCdkcnZfbG9nc19vcGVuX3Nlc3Npb24nKTsgb3BlblNlc3Npb25JZC5jdXJyZW50ID0gaWQ7IHJldHVybiB7IGtpbmQ6ICdzZXNzaW9uJywgaWQgfTsgfVxuICAgIH0gY2F0Y2ggKGUpIHsgLyog6Kqt44KB44Gq44GR44KM44Gw5pyq6YG45oqeICovIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfSk7XG4gIGNvbnN0IFtleHBhbmRlZEN5Y2xlSWQsIHNldEV4cGFuZGVkQ3ljbGVJZF0gPSB1c2VTdGF0ZShudWxsKTtcblxuICB1c2VFZmZlY3QoKCkgPT4geyBsb2FkU2Vzc2lvbnMoKTsgfSwgW10pO1xuXG4gIGFzeW5jIGZ1bmN0aW9uIGxvYWRTZXNzaW9ucygpIHtcbiAgICBjb25zdCBbc2Vzc0RhdGEsIGN5Y2xlRGF0YSwgbW9kZURhdGFdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgICAgYXBpRmV0Y2goJ0dFVCcsICcvYXBpL3YxL3Nlc3Npb25zLycpLFxuICAgICAgYXBpRmV0Y2goJ0dFVCcsICcvYXBpL3YxL3Nlc3Npb25zL2N5Y2xlcycpLFxuICAgICAgYXBpRmV0Y2goJ0dFVCcsICcvYXBpL3YxL21vZGVzLycpLFxuICAgIF0pO1xuICAgIGlmIChzZXNzRGF0YSkge1xuICAgICAgc2V0U2Vzc2lvbnMoc2Vzc0RhdGEpO1xuICAgICAgLy8g6ZaL44GP5a++6LGh44GM5a2m57+S44K144Kk44Kv44Or44O744K344O844Kx44Oz44K544Gu6YWN5LiL44Gq44KJ44CB44Gd44Gu44Kw44Or44O844OX44KS6ZaL44GE44Gm44GK44GPXG4gICAgICBjb25zdCB0YXJnZXQgPSBvcGVuU2Vzc2lvbklkLmN1cnJlbnQgPyBzZXNzRGF0YS5maW5kKHggPT4geC5pZCA9PT0gb3BlblNlc3Npb25JZC5jdXJyZW50KSA6IG51bGw7XG4gICAgICBpZiAodGFyZ2V0ICYmICh0YXJnZXQuY3ljbGVfaWQgfHwgdGFyZ2V0LnNlcXVlbmNlX3J1bl9pZCkpIHNldEV4cGFuZGVkQ3ljbGVJZCh0YXJnZXQuY3ljbGVfaWQgfHwgdGFyZ2V0LnNlcXVlbmNlX3J1bl9pZCk7XG4gICAgfVxuICAgIGlmIChjeWNsZURhdGEpIHNldEN5Y2xlcyhjeWNsZURhdGEpO1xuICAgIGlmIChBcnJheS5pc0FycmF5KG1vZGVEYXRhKSkge1xuICAgICAgY29uc3QgbSA9IHt9O1xuICAgICAgZm9yIChjb25zdCBtZCBvZiBtb2RlRGF0YSkgbVttZC5pZF0gPSBtZC5uYW1lO1xuICAgICAgc2V0TW9kZU5hbWVzKG0pO1xuICAgIH1cbiAgfVxuXG4gIC8vIGN5Y2xlX2lkIOOCkuaMgeOBpOOCu+ODg+OCt+ODp+ODs+OBr+OCteOCpOOCr+ODq+mFjeS4i+OBuOOAgXNlcXVlbmNlX3J1bl9pZCDjgpLmjIHjgaTjgrvjg4Pjgrfjg6fjg7Pjga/jgrfjg7zjgrHjg7PjgrnphY3kuIvjgbjjgILjganjgaHjgonjgoLmjIHjgZ/jgarjgYTjgrvjg4Pjgrfjg6fjg7Pjga/jg5Xjg6njg4Pjg4jjga7jgb7jgb7jgIJcbiAgLy8g44K344O844Kx44Oz44K544Gu44Kw44Or44O844OX44Gv44K144Kk44Kv44Or44Go5ZCM44GY5o+P44GN5pa577yIaWTvvJ1zZXF1ZW5jZV9ydW5faWTjgILjgrXjg7zjg5Djg7zjgavkuIDopqfjgYznhKHjgYTjga7jgafjgIHphY3kuIvjga7jgrvjg4Pjgrfjg6fjg7PjgYvjgonkvZzjgovvvIlcbiAgY29uc3QgbWVtYmVyc0J5Q3ljbGUgPSB7fTtcbiAgY29uc3QgZmxhdFNlc3Npb25zID0gW107XG4gIGZvciAoY29uc3QgcyBvZiBzZXNzaW9ucykge1xuICAgIGlmIChzLmN5Y2xlX2lkKSAobWVtYmVyc0J5Q3ljbGVbcy5jeWNsZV9pZF0gPz89IFtdKS5wdXNoKHMpO1xuICAgIGVsc2UgaWYgKHMuc2VxdWVuY2VfcnVuX2lkKSAobWVtYmVyc0J5Q3ljbGVbcy5zZXF1ZW5jZV9ydW5faWRdID8/PSBbXSkucHVzaChzKTtcbiAgICBlbHNlIGZsYXRTZXNzaW9ucy5wdXNoKHMpO1xuICB9XG4gIGZvciAoY29uc3QgbWVtYmVycyBvZiBPYmplY3QudmFsdWVzKG1lbWJlcnNCeUN5Y2xlKSkge1xuICAgIG1lbWJlcnMuc29ydCgoYSwgYikgPT4gbmV3IERhdGUoYS5zdGFydGVkX2F0KSAtIG5ldyBEYXRlKGIuc3RhcnRlZF9hdCkpO1xuICB9XG4gIGNvbnN0IHNlcUdyb3VwcyA9IFtdO1xuICBmb3IgKGNvbnN0IHMgb2Ygc2Vzc2lvbnMpIHtcbiAgICBpZiAocy5jeWNsZV9pZCB8fCAhcy5zZXF1ZW5jZV9ydW5faWQgfHwgc2VxR3JvdXBzLnNvbWUoZyA9PiBnLmlkID09PSBzLnNlcXVlbmNlX3J1bl9pZCkpIGNvbnRpbnVlO1xuICAgIGNvbnN0IG1zID0gbWVtYmVyc0J5Q3ljbGVbcy5zZXF1ZW5jZV9ydW5faWRdO1xuICAgIGNvbnN0IGJhZCA9IG1zLmZpbmQobSA9PiBtLnN0YXR1cyA9PT0gJ2VtZXJnZW5jeScgfHwgbS5zdGF0dXMgPT09ICdlcnJvcicpO1xuICAgIHNlcUdyb3Vwcy5wdXNoKHtcbiAgICAgIGlkOiBzLnNlcXVlbmNlX3J1bl9pZCwgaXNTZXF1ZW5jZTogdHJ1ZSwgbmFtZTogcy5zZXF1ZW5jZV9uYW1lID8/ICcnLFxuICAgICAgc3RhcnRlZF9hdDogbXNbMF0uc3RhcnRlZF9hdCxcbiAgICAgIGVuZGVkX2F0OiBtcy5zb21lKG0gPT4gIW0uZW5kZWRfYXQpID8gbnVsbCA6IG1zLnJlZHVjZSgoYSwgbSkgPT4gKG5ldyBEYXRlKG0uZW5kZWRfYXQpID4gbmV3IERhdGUoYSkgPyBtLmVuZGVkX2F0IDogYSksIG1zWzBdLmVuZGVkX2F0KSxcbiAgICAgIHN0YXR1czogYmFkID8gYmFkLnN0YXR1cyA6IChtcy5maW5kKG0gPT4gbS5zdGF0dXMgPT09ICdydW5uaW5nJyk/LnN0YXR1cyA/PyBtc1ttcy5sZW5ndGggLSAxXS5zdGF0dXMpLFxuICAgICAgc2Vzc2lvbl9jb3VudDogbXMubGVuZ3RoLFxuICAgIH0pO1xuICB9XG4gIGNvbnN0IGl0ZW1zID0gW1xuICAgIC4uLmZsYXRTZXNzaW9ucy5tYXAocyA9PiAoeyBraW5kOiAnc2Vzc2lvbicsIHN0YXJ0ZWRBdDogcy5zdGFydGVkX2F0LCBzZXNzaW9uOiBzIH0pKSxcbiAgICAuLi5bLi4uY3ljbGVzLCAuLi5zZXFHcm91cHNdLm1hcChjID0+ICh7IGtpbmQ6ICdjeWNsZScsIHN0YXJ0ZWRBdDogYy5zdGFydGVkX2F0LCBjeWNsZTogYywgbWVtYmVyczogbWVtYmVyc0J5Q3ljbGVbYy5pZF0gfHwgW10gfSkpLFxuICBdLnNvcnQoKGEsIGIpID0+IG5ldyBEYXRlKGIuc3RhcnRlZEF0KSAtIG5ldyBEYXRlKGEuc3RhcnRlZEF0KSk7XG5cbiAgLy8g44Ko44Op44O844Oa44O844K444GL44KJ6ZaL44GE44Gf44K744OD44K344On44Oz44Gu6KGM44KS44CB5LiA6Kan44Gu5Lit44Gn44K544Kv44Ot44O844Or44GX44Gm6KaL44GI44KL5omA44G45Ye644GZ77yIMSDlm57jgaDjgZHvvIlcbiAgY29uc3QgbGlzdFJlZiA9IFJlYWN0LnVzZVJlZihudWxsKTtcbiAgY29uc3Qgc2Nyb2xsZWRSZWYgPSBSZWFjdC51c2VSZWYoZmFsc2UpO1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmIChzY3JvbGxlZFJlZi5jdXJyZW50IHx8ICFvcGVuU2Vzc2lvbklkLmN1cnJlbnQgfHwgIWxpc3RSZWYuY3VycmVudCkgcmV0dXJuO1xuICAgIGNvbnN0IGVsID0gbGlzdFJlZi5jdXJyZW50LnF1ZXJ5U2VsZWN0b3IoYFtkYXRhLXNlc3Npb24taWQ9XCIke29wZW5TZXNzaW9uSWQuY3VycmVudH1cIl1gKTtcbiAgICBpZiAoZWwpIHsgZWwuc2Nyb2xsSW50b1ZpZXcoeyBibG9jazogJ25lYXJlc3QnIH0pOyBzY3JvbGxlZFJlZi5jdXJyZW50ID0gdHJ1ZTsgfVxuICB9KTtcblxuICBjb25zdCBpc1NlbCA9IChraW5kLCBpZCkgPT4gc2VsZWN0ZWQ/LmtpbmQgPT09IGtpbmQgJiYgc2VsZWN0ZWQ/LmlkID09PSBpZDtcbiAgY29uc3Qgcm93U3R5bGUgPSAob24sIG5lc3RlZCkgPT4gKHtcbiAgICBwYWRkaW5nOiBuZXN0ZWQgPyAnNnB4IDEwcHggNnB4IDIycHgnIDogJzhweCAxMnB4JywgYm9yZGVyUmFkaXVzOiA0LCBjdXJzb3I6ICdwb2ludGVyJyxcbiAgICBiYWNrZ3JvdW5kOiBvbiA/ICdyZ2JhKDIwMCwxNDYsNDIsMC4xNCknIDogKG5lc3RlZCA/ICd0cmFuc3BhcmVudCcgOiBQQVBFUl8yKSxcbiAgICBib3JkZXI6IGAke29uID8gMiA6IDF9cHggc29saWQgJHtvbiA/IElOSyA6IEhBVENIfWAsXG4gIH0pO1xuICBjb25zdCBzZXNzaW9uUm93ID0gKHMsIG5lc3RlZCkgPT4gKFxuICAgIDxkaXYga2V5PXtzLmlkfSBkYXRhLXNlc3Npb24taWQ9e3MuaWR9IG9uQ2xpY2s9eygpID0+IHNldFNlbGVjdGVkKHsga2luZDogJ3Nlc3Npb24nLCBpZDogcy5pZCB9KX0gc3R5bGU9e3Jvd1N0eWxlKGlzU2VsKCdzZXNzaW9uJywgcy5pZCksIG5lc3RlZCl9PlxuICAgICAgPGRpdiBzdHlsZT17eyBmb250V2VpZ2h0OiA3MDAsIGZvbnRTaXplOiAxMywgbGluZUhlaWdodDogMS4zNSB9fT57c2Vzc2lvblRpdGxlKHMsIG1vZGVOYW1lcyl9PC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMSwgY29sb3I6ICcjODg4JyB9fT5cbiAgICAgICAgPHNwYW4gc3R5bGU9e3sgY29sb3I6IHN0YXR1c0NvbG9yKHMuc3RhdHVzKSwgZm9udFdlaWdodDogc3RhdHVzQ29sb3Iocy5zdGF0dXMpID09PSAnIzY2NicgPyA0MDAgOiA3MDAgfX0+e1NFU1NJT05fU1RBVFVTX0xBQkVMW3Muc3RhdHVzXSA/PyBzLnN0YXR1c308L3NwYW4+XG4gICAgICAgIHtg44CAJHtmb3JtYXREdXJhdGlvbihzLnN0YXJ0ZWRfYXQsIHMuZW5kZWRfYXQpfWB9XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgKTtcblxuICBjb25zdCBzZWxTZXNzaW9uID0gc2VsZWN0ZWQ/LmtpbmQgPT09ICdzZXNzaW9uJyA/IHNlc3Npb25zLmZpbmQocyA9PiBzLmlkID09PSBzZWxlY3RlZC5pZCkgOiBudWxsO1xuICBjb25zdCBzZWxDeWNsZSA9IHNlbGVjdGVkPy5raW5kID09PSAnY3ljbGUnID8gWy4uLmN5Y2xlcywgLi4uc2VxR3JvdXBzXS5maW5kKGMgPT4gYy5pZCA9PT0gc2VsZWN0ZWQuaWQpIDogbnVsbDtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDEyLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6ICcwIDAgY2xhbXAoMjQwcHgsIDI2JSwgMzQwcHgpJywgbWluSGVpZ2h0OiAwLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nIH19PlxuICAgICAgICB7aXRlbXMubGVuZ3RoID09PSAwXG4gICAgICAgICAgPyA8Tm90ZT7jgrvjg4Pjgrfjg6fjg7Pjg63jgrDjgYzjgYLjgorjgb7jgZvjgpPjgII8L05vdGU+XG4gICAgICAgICAgOiAoXG4gICAgICAgICAgICA8ZGl2IHJlZj17bGlzdFJlZn0gc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA2LCBvdmVyZmxvd1k6ICdhdXRvJywgZmxleDogMSwgbWluSGVpZ2h0OiAwIH19PlxuICAgICAgICAgICAgICB7aXRlbXMubWFwKGl0ZW0gPT4gaXRlbS5raW5kID09PSAnc2Vzc2lvbicgPyBzZXNzaW9uUm93KGl0ZW0uc2Vzc2lvbiwgZmFsc2UpIDogKFxuICAgICAgICAgICAgICAgIDxkaXYga2V5PXtpdGVtLmN5Y2xlLmlkfSBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDQgfX0+XG4gICAgICAgICAgICAgICAgICA8ZGl2IG9uQ2xpY2s9eygpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgc2V0U2VsZWN0ZWQoeyBraW5kOiAnY3ljbGUnLCBpZDogaXRlbS5jeWNsZS5pZCB9KTtcbiAgICAgICAgICAgICAgICAgICAgc2V0RXhwYW5kZWRDeWNsZUlkKHByZXYgPT4gcHJldiA9PT0gaXRlbS5jeWNsZS5pZCAmJiBpc1NlbCgnY3ljbGUnLCBpdGVtLmN5Y2xlLmlkKSA/IG51bGwgOiBpdGVtLmN5Y2xlLmlkKTtcbiAgICAgICAgICAgICAgICAgIH19IHN0eWxlPXtyb3dTdHlsZShpc1NlbCgnY3ljbGUnLCBpdGVtLmN5Y2xlLmlkKSwgZmFsc2UpfT5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250V2VpZ2h0OiA3MDAsIGZvbnRTaXplOiAxMyB9fT5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBkaXNwbGF5OiAnaW5saW5lLWJsb2NrJywgbWFyZ2luUmlnaHQ6IDYsIHBhZGRpbmc6ICcwIDZweCcsIGJvcmRlcjogYDFweCBzb2xpZCAke0lOS31gLCBib3JkZXJSYWRpdXM6IDMsIGZvbnRTaXplOiAxMSB9fT57aXRlbS5jeWNsZS5pc1NlcXVlbmNlID8gJ+OCt+ODvOOCseODs+OCuScgOiAn5a2m57+S44K144Kk44Kv44OrJ308L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAge2l0ZW0uY3ljbGUuaXNTZXF1ZW5jZSA/IGAke2l0ZW0uY3ljbGUubmFtZX3jgIBgIDogJyd9e25ldyBEYXRlKGl0ZW0uY3ljbGUuc3RhcnRlZF9hdCkudG9Mb2NhbGVTdHJpbmcoJ2phLUpQJyl9XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMSwgY29sb3I6ICcjODg4JyB9fT5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBjb2xvcjogc3RhdHVzQ29sb3IoaXRlbS5jeWNsZS5zdGF0dXMpLCBmb250V2VpZ2h0OiBzdGF0dXNDb2xvcihpdGVtLmN5Y2xlLnN0YXR1cykgPT09ICcjNjY2JyA/IDQwMCA6IDcwMCB9fT57Q1lDTEVfU1RBVFVTX0xBQkVMW2l0ZW0uY3ljbGUuc3RhdHVzXSA/PyBpdGVtLmN5Y2xlLnN0YXR1c308L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAge2DjgIAke2Zvcm1hdER1cmF0aW9uKGl0ZW0uY3ljbGUuc3RhcnRlZF9hdCwgaXRlbS5jeWNsZS5lbmRlZF9hdCl944CAJHtpdGVtLmN5Y2xlLnNlc3Npb25fY291bnR9IOOCu+ODg+OCt+ODp+ODs2B9XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICB7ZXhwYW5kZWRDeWNsZUlkID09PSBpdGVtLmN5Y2xlLmlkICYmIGl0ZW0ubWVtYmVycy5tYXAobSA9PiBzZXNzaW9uUm93KG0sIHRydWUpKX1cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICApfVxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIG1pbldpZHRoOiAwLCBtaW5IZWlnaHQ6IDAsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsXG4gICAgICAgICAgICAgICAgICAgIGJvcmRlcjogYDFweCBzb2xpZCAke0hBVENIfWAsIGJvcmRlclJhZGl1czogNCwgYmFja2dyb3VuZDogUEFQRVJfMiwgcGFkZGluZzogJzhweCAxMnB4JyB9fT5cbiAgICAgICAge3NlbFNlc3Npb25cbiAgICAgICAgICA/IDxTZXNzaW9uRGV0YWlsIGtleT17c2VsU2Vzc2lvbi5pZH0gc2Vzc2lvbj17c2VsU2Vzc2lvbn0gbW9kZU5hbWVzPXttb2RlTmFtZXN9IC8+XG4gICAgICAgICAgOiBzZWxDeWNsZVxuICAgICAgICAgICAgPyA8Q3ljbGVEZXRhaWwga2V5PXtzZWxDeWNsZS5pZH0gY3ljbGU9e3NlbEN5Y2xlfSBtZW1iZXJzPXttZW1iZXJzQnlDeWNsZVtzZWxDeWNsZS5pZF0gfHwgW119IC8+XG4gICAgICAgICAgICA6IDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEzLCBjb2xvcjogJyM4ODgnIH19PuW3puOBruS4gOimp+OBi+OCieOCu+ODg+OCt+ODp+ODs+OCkumBuOOCk+OBp+OBj+OBoOOBleOBhOOAgjwvZGl2Pn1cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufVxuXG4vLyDjgr/jg5bvvIjotbDooYzjgrDjg6njg5XvvI/pgYvou6LmjIfmqJnjg7vlgY/lt67vvI/jg63jgrDooajvvI/jg6Hjg4Pjgrvjg7zjgrjvvIlcbmZ1bmN0aW9uIFRhYkJhcih7IHRhYnMsIHZhbHVlLCBvbkNoYW5nZSB9KSB7XG4gIGNvbnN0IHsgSU5LLCBIQVRDSCB9ID0gd2luZG93O1xuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDYsIGZsZXhTaHJpbms6IDAgfX0+XG4gICAgICB7dGFicy5tYXAoKFtrLCBsYWJlbF0pID0+IChcbiAgICAgICAgPGRpdiBrZXk9e2t9IG9uQ2xpY2s9eygpID0+IG9uQ2hhbmdlKGspfSBzdHlsZT17e1xuICAgICAgICAgIHBhZGRpbmc6ICc0cHggMTRweCcsIGZvbnRTaXplOiAxMywgY3Vyc29yOiAncG9pbnRlcicsIGJvcmRlclJhZGl1czogJzRweCA0cHggMCAwJyxcbiAgICAgICAgICBib3JkZXJUb3A6IGAxcHggc29saWQgJHt2YWx1ZSA9PT0gayA/IElOSyA6IEhBVENIfWAsIGJvcmRlckxlZnQ6IGAxcHggc29saWQgJHt2YWx1ZSA9PT0gayA/IElOSyA6IEhBVENIfWAsXG4gICAgICAgICAgYm9yZGVyUmlnaHQ6IGAxcHggc29saWQgJHt2YWx1ZSA9PT0gayA/IElOSyA6IEhBVENIfWAsIGJvcmRlckJvdHRvbTogJ25vbmUnLFxuICAgICAgICAgIGJhY2tncm91bmQ6IHZhbHVlID09PSBrID8gJ3JnYmEoMjAwLDE0Niw0MiwwLjE0KScgOiAndHJhbnNwYXJlbnQnLCBmb250V2VpZ2h0OiB2YWx1ZSA9PT0gayA/IDcwMCA6IDQwMCxcbiAgICAgICAgfX0+e2xhYmVsfTwvZGl2PlxuICAgICAgKSl9XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbmZ1bmN0aW9uIFNlc3Npb25EZXRhaWwoeyBzZXNzaW9uLCBtb2RlTmFtZXMgfSkge1xuICBjb25zdCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QgfSA9IFJlYWN0O1xuICBjb25zdCB7IGFwaUZldGNoIH0gPSB1c2VDb250ZXh0X0FwcENvbnRleHQoKTtcbiAgY29uc3QgeyBIQVRDSCB9ID0gd2luZG93O1xuICBjb25zdCBbbG9ncywgc2V0TG9nc10gPSB1c2VTdGF0ZShudWxsKTsgICAgICAgLy8gbnVsbCA9IOiqreOBv+i+vOOBv+S4rVxuICBjb25zdCBbYW5hbHlzaXMsIHNldEFuYWx5c2lzXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbdGFiLCBzZXRUYWJdID0gdXNlU3RhdGUoJ2NoYXJ0Jyk7XG4gIGNvbnN0IGlzQXV0byA9IHNlc3Npb24ucnVuX3R5cGUgPT09ICdhdXRvJztcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGxldCBhbGl2ZSA9IHRydWU7XG4gICAgYXBpRmV0Y2goJ0dFVCcsIGAvYXBpL3YxL3Nlc3Npb25zLyR7c2Vzc2lvbi5pZH0vbG9nc2ApLnRoZW4oZCA9PiB7IGlmIChhbGl2ZSkgc2V0TG9ncyhkID8/IFtdKTsgfSk7XG4gICAgYXBpRmV0Y2goJ0dFVCcsIGAvYXBpL3YxL3Nlc3Npb25zLyR7c2Vzc2lvbi5pZH0vYW5hbHlzaXNgKS50aGVuKGQgPT4geyBpZiAoYWxpdmUpIHNldEFuYWx5c2lzKGQgPz8geyBhdmFpbGFibGU6IGZhbHNlIH0pOyB9KTtcbiAgICByZXR1cm4gKCkgPT4geyBhbGl2ZSA9IGZhbHNlOyB9O1xuICB9LCBbc2Vzc2lvbi5pZF0pO1xuXG4gIGNvbnN0IHRhYnMgPSBbWydjaGFydCcsICfotbDooYzjgrDjg6njg5UnXSwgLi4uKGlzQXV0byA/IFtbJ2FuYWx5c2lzJywgJ+mBi+i7ouaMh+aomeODu+WBj+W3riddXSA6IFtdKSwgWyd0YWJsZScsICfjg63jgrDooagnXSwgWydtZXNzYWdlcycsICfjg6Hjg4Pjgrvjg7zjgrgnXV07XG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAsIGdhcDogNiB9fT5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxMiwgZmxleFNocmluazogMCB9fT5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxLCBtaW5XaWR0aDogMCwgZm9udFdlaWdodDogNzAwLCBmb250U2l6ZTogMTQsIHdoaXRlU3BhY2U6ICdub3dyYXAnLCBvdmVyZmxvdzogJ2hpZGRlbicsIHRleHRPdmVyZmxvdzogJ2VsbGlwc2lzJyB9fT57c2Vzc2lvblRpdGxlKHNlc3Npb24sIG1vZGVOYW1lcyl9PC9kaXY+XG4gICAgICAgIDxDc3ZEb3dubG9hZEJ1dHRvbiBzZXNzaW9uSWQ9e3Nlc3Npb24uaWR9IC8+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxUYWJCYXIgdGFicz17dGFic30gdmFsdWU9e3RhYn0gb25DaGFuZ2U9e3NldFRhYn0gLz5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZmxleDogMSwgbWluSGVpZ2h0OiAwLCBib3JkZXJUb3A6IGAxcHggc29saWQgJHtIQVRDSH1gLCBwYWRkaW5nVG9wOiA4LCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nIH19PlxuICAgICAgICB7dGFiID09PSAnbWVzc2FnZXMnXG4gICAgICAgICAgPyA8U2Vzc2lvbk1lc3NhZ2VzIHNlc3Npb25JZD17c2Vzc2lvbi5pZH0gLz5cbiAgICAgICAgICA6IGxvZ3MgPT09IG51bGxcbiAgICAgICAgICAgID8gPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTMsIGNvbG9yOiAnIzg4OCcgfX0+6Kqt44G/6L6844G/5Lit4oCmPC9kaXY+XG4gICAgICAgICAgICA6IGxvZ3MubGVuZ3RoID09PSAwXG4gICAgICAgICAgICAgID8gPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTMsIGNvbG9yOiAnIzg4OCcgfX0+44Ot44Kw44OH44O844K/44Gq44GX77yI6LWw6KGM44Ot44Kw44Gu6KGM44GM44Gq44GE44K744OD44K344On44Oz44Gn44GZ77yJPC9kaXY+XG4gICAgICAgICAgICAgIDogdGFiID09PSAnY2hhcnQnXG4gICAgICAgICAgICAgICAgPyA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGZsZXg6IDEsIG1pbkhlaWdodDogMCwgZ2FwOiA2IH19PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZsZXhTaHJpbms6IDAgfX0+PExvZ1N1bW1hcnkgZ3JvdXBzPXtbeyBsYWJlbDogJycsIGxvZ3MgfV19IC8+PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZmxleDogMSwgbWluSGVpZ2h0OiAwIH19PjxTZXNzaW9uRmlndXJlIGFuYWx5c2lzPXthbmFseXNpc30gLz48L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDogdGFiID09PSAnYW5hbHlzaXMnXG4gICAgICAgICAgICAgICAgICA/IDxBbmFseXNpc1BhbmVsIGFuYWx5c2lzPXthbmFseXNpc30gLz5cbiAgICAgICAgICAgICAgICAgIDogPExvZ1RhYmxlIGxvZ3M9e2xvZ3N9IC8+fVxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbmZ1bmN0aW9uIHVzZUNvbnRleHRfQXBwQ29udGV4dCgpIHsgcmV0dXJuIFJlYWN0LnVzZUNvbnRleHQod2luZG93LkFwcENvbnRleHQpOyB9XG5cbmZ1bmN0aW9uIEN5Y2xlRGV0YWlsKHsgY3ljbGUsIG1lbWJlcnMgfSkge1xuICBjb25zdCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QgfSA9IFJlYWN0O1xuICBjb25zdCB7IGFwaUZldGNoIH0gPSB1c2VDb250ZXh0X0FwcENvbnRleHQoKTtcbiAgY29uc3QgW2dyb3Vwcywgc2V0R3JvdXBzXSA9IHVzZVN0YXRlKG51bGwpOyAvLyBudWxsPeiqreOBv+i+vOOBv+S4rVxuICBjb25zdCBtZW1iZXJLZXkgPSBtZW1iZXJzLm1hcChtID0+IG0uaWQpLmpvaW4oJywnKTtcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBsZXQgY2FuY2VsbGVkID0gZmFsc2U7XG4gICAgc2V0R3JvdXBzKG51bGwpO1xuICAgIChhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBhbGwgPSBhd2FpdCBQcm9taXNlLmFsbChtZW1iZXJzLm1hcChtID0+IGFwaUZldGNoKCdHRVQnLCBgL2FwaS92MS9zZXNzaW9ucy8ke20uaWR9L2xvZ3NgKSkpO1xuICAgICAgaWYgKGNhbmNlbGxlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgY291bnRzID0ge307XG4gICAgICBmb3IgKGNvbnN0IG0gb2YgbWVtYmVycykgY291bnRzW20ucnVuX3R5cGVdID0gKGNvdW50c1ttLnJ1bl90eXBlXSB8fCAwKSArIDE7XG4gICAgICBjb25zdCBzZWVuID0ge307XG4gICAgICBjb25zdCBncyA9IFtdO1xuICAgICAgbWVtYmVycy5mb3JFYWNoKChtLCBpKSA9PiB7XG4gICAgICAgIHNlZW5bbS5ydW5fdHlwZV0gPSAoc2VlblttLnJ1bl90eXBlXSB8fCAwKSArIDE7XG4gICAgICAgIGNvbnN0IGJhc2UgPSBSVU5fVFlQRV9MQUJFTFttLnJ1bl90eXBlXSA/PyBtLnJ1bl90eXBlO1xuICAgICAgICBjb25zdCBsYWJlbCA9IGNvdW50c1ttLnJ1bl90eXBlXSA+IDEgPyBgJHtiYXNlfSAke3NlZW5bbS5ydW5fdHlwZV19YCA6IGJhc2U7XG4gICAgICAgIGNvbnN0IGwgPSBhbGxbaV07XG4gICAgICAgIGlmIChBcnJheS5pc0FycmF5KGwpICYmIGwubGVuZ3RoID4gMCkgZ3MucHVzaCh7IGxhYmVsLCBsb2dzOiBsIH0pO1xuICAgICAgfSk7XG4gICAgICBzZXRHcm91cHMoZ3MpO1xuICAgIH0pKCk7XG4gICAgcmV0dXJuICgpID0+IHsgY2FuY2VsbGVkID0gdHJ1ZTsgfTtcbiAgfSwgW21lbWJlcktleV0pO1xuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZmxleDogMSwgbWluSGVpZ2h0OiAwLCBnYXA6IDYgfX0+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRXZWlnaHQ6IDcwMCwgZm9udFNpemU6IDE0LCBmbGV4U2hyaW5rOiAwIH19PntjeWNsZS5pc1NlcXVlbmNlID8gYOOCt+ODvOOCseODs+OCueOAgCR7Y3ljbGUubmFtZX1gIDogJ+Wtpue/kuOCteOCpOOCr+ODqyd944CAe25ldyBEYXRlKGN5Y2xlLnN0YXJ0ZWRfYXQpLnRvTG9jYWxlU3RyaW5nKCdqYS1KUCcpfTwvZGl2PlxuICAgICAge2dyb3VwcyA9PT0gbnVsbFxuICAgICAgICA/IDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEzLCBjb2xvcjogJyM4ODgnIH19PuiqreOBv+i+vOOBv+S4reKApjwvZGl2PlxuICAgICAgICA6IGdyb3Vwcy5sZW5ndGggPT09IDBcbiAgICAgICAgICA/IDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEzLCBjb2xvcjogJyM4ODgnIH19PuODreOCsOODh+ODvOOCv+OBquOBlzwvZGl2PlxuICAgICAgICAgIDogPD5cbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4U2hyaW5rOiAwIH19PjxMb2dTdW1tYXJ5IGdyb3Vwcz17Z3JvdXBzfSAvPjwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIG1pbkhlaWdodDogMCB9fT48TG9nQ2hhcnQgZ3JvdXBzPXtncm91cHN9IC8+PC9kaXY+XG4gICAgICAgICAgICA8Lz59XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOmBi+i7ouaMh+aome+8iEVFUuODu0lXUuODu0FTQ1LvvInjgajlgY/lt67vvIhLUEkg44Gu6KGM44O75Yy66ZaT5Yil44Gu6KGo77yJ44CC5YGP5beu44Gu5Zuz44Gv44CM6LWw6KGM44Kw44Op44OV44CN44K/44OW44GuIDMg5q6155uu44CC5ZCI5ZCm44O75Z+65rqW44Gu57ea44Gv5Ye644GV44Gq44GE44CCXG5mdW5jdGlvbiBBbmFseXNpc1BhbmVsKHsgYW5hbHlzaXMgfSkge1xuICBjb25zdCB7IElOSywgSU5LX1NPRlQsIEhBVENILCBQQVBFUl8yIH0gPSB3aW5kb3c7XG4gIGlmIChhbmFseXNpcyA9PSBudWxsKSByZXR1cm4gPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTMsIGNvbG9yOiAnIzg4OCcgfX0+6Kqt44G/6L6844G/5Lit4oCmPC9kaXY+O1xuICBpZiAoIWFuYWx5c2lzLmF2YWlsYWJsZSkgcmV0dXJuIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEzLCBjb2xvcjogJyM4ODgnIH19PuODouODvOODiei1sOihjOOBruODreOCsOOBjOOBquOBhOOBn+OCgeOAgemBi+i7ouaMh+aomeODu+WBj+W3ruOBr+WHuuOBm+OBvuOBm+OCk+OAgjwvZGl2PjtcbiAgY29uc3QgayA9IGFuYWx5c2lzLmtwaTtcbiAgY29uc3QgZiA9ICh2LCBkID0gMikgPT4gKHYgPT0gbnVsbCA/ICfigJQnIDogTnVtYmVyKHYpLnRvRml4ZWQoZCkpO1xuICBjb25zdCBzZyA9ICh2LCBkID0gMikgPT4gKHYgPT0gbnVsbCA/ICfigJQnIDogYCR7diA+PSAwID8gJysnIDogJyd9JHtOdW1iZXIodikudG9GaXhlZChkKX1gKTtcbiAgY29uc3QgdGggPSB7IHRleHRBbGlnbjogJ3JpZ2h0JywgcGFkZGluZzogJzNweCA4cHgnLCBmb250U2l6ZTogMTEsIGNvbG9yOiBJTktfU09GVCwgZm9udFdlaWdodDogNjAwLCBib3JkZXJCb3R0b206IGAxLjVweCBzb2xpZCAke0hBVENIfWAsIHdoaXRlU3BhY2U6ICdub3dyYXAnIH07XG4gIGNvbnN0IHRkID0geyB0ZXh0QWxpZ246ICdyaWdodCcsIHBhZGRpbmc6ICczcHggOHB4JywgZm9udFNpemU6IDEyLCBmb250VmFyaWFudE51bWVyaWM6ICd0YWJ1bGFyLW51bXMnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9O1xuICBjb25zdCBJdGVtID0gKGxhYmVsLCB2YWx1ZSkgPT4gKFxuICAgIDxkaXYga2V5PXtsYWJlbH0+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMSwgY29sb3I6ICcjODg4JyB9fT57bGFiZWx9PC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxNSwgZm9udFdlaWdodDogNzAwIH19Pnt2YWx1ZX08L2Rpdj5cbiAgICA8L2Rpdj5cbiAgKTtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGZsZXg6IDEsIG1pbkhlaWdodDogMCwgZ2FwOiA4IH19PlxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogMjgsIGZsZXhXcmFwOiAnd3JhcCcsIGZsZXhTaHJpbms6IDAgfX0+XG4gICAgICAgIHtJdGVtKCfmnIDlpKd85YGP5beufCcsIGAke2Yoay5tYXgpfSBrbS9oYCl9XG4gICAgICAgIHtJdGVtKCdwOTUnLCBgJHtmKGsucDk1KX0ga20vaGApfVxuICAgICAgICB7SXRlbSgnfOWBj+W3rnw+MC41JywgYCR7ZihrLm92ZXJfMF81X3MsIDEpfSBzYCl9XG4gICAgICAgIHtJdGVtKCd85YGP5beufD4xJywgYCR7ZihrLm92ZXJfMV9zLCAxKX0gc2ApfVxuICAgICAgICB7SXRlbSgn5bmz5Z2H5YGP5beuJywgYCR7c2coay5tZWFuKX0ga20vaGApfVxuICAgICAgICB7SXRlbSgn6LWw6KGM5pmC6ZaTJywgYCR7ZihrLmR1cmF0aW9uX3MsIDApfSBzYCl9XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDE2LCBmbGV4U2hyaW5rOiAwLCBhbGlnbkl0ZW1zOiAnZmxleC1zdGFydCcsIG92ZXJmbG93OiAnYXV0bycsIH19PlxuICAgICAgICA8dGFibGUgc3R5bGU9e3sgYm9yZGVyQ29sbGFwc2U6ICdjb2xsYXBzZScgfX0+XG4gICAgICAgICAgPHRoZWFkPjx0cj5cbiAgICAgICAgICAgIDx0aCBzdHlsZT17eyAuLi50aCwgdGV4dEFsaWduOiAnbGVmdCcgfX0+6YGL6Lui5oyH5qiZPC90aD48dGggc3R5bGU9e3RofT5FRVIgWyVdPC90aD48dGggc3R5bGU9e3RofT5JV1IgWyVdPC90aD48dGggc3R5bGU9e3RofT5BU0NSIFslXTwvdGg+XG4gICAgICAgICAgPC90cj48L3RoZWFkPlxuICAgICAgICAgIDx0Ym9keT5cbiAgICAgICAgICAgIHthbmFseXNpcy5kcml2ZV9pbmRleC5yb3dzLm1hcCgociwgaSkgPT4gKFxuICAgICAgICAgICAgICA8dHIga2V5PXtyLmxhYmVsfSBzdHlsZT17eyBiYWNrZ3JvdW5kOiBpICUgMiA/IFBBUEVSXzIgOiAndHJhbnNwYXJlbnQnIH19PlxuICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyAuLi50ZCwgdGV4dEFsaWduOiAnbGVmdCcgfX0+e3IubGFiZWx9PC90ZD5cbiAgICAgICAgICAgICAgICA8dGQgc3R5bGU9e3RkfT57c2coci5lZXJfcGN0KX08L3RkPjx0ZCBzdHlsZT17dGR9PntzZyhyLml3cl9wY3QpfTwvdGQ+PHRkIHN0eWxlPXt0ZH0+e3NnKHIuYXNjcl9wY3QpfTwvdGQ+XG4gICAgICAgICAgICAgIDwvdHI+XG4gICAgICAgICAgICApKX1cbiAgICAgICAgICA8L3Rib2R5PlxuICAgICAgICA8L3RhYmxlPlxuICAgICAgICB7YW5hbHlzaXMuc2VjdGlvbnMubGVuZ3RoID4gMCAmJiAoXG4gICAgICAgICAgPHRhYmxlIHN0eWxlPXt7IGJvcmRlckNvbGxhcHNlOiAnY29sbGFwc2UnIH19PlxuICAgICAgICAgICAgPHRoZWFkPjx0cj5cbiAgICAgICAgICAgICAgPHRoIHN0eWxlPXt7IC4uLnRoLCB0ZXh0QWxpZ246ICdsZWZ0JyB9fT7ljLrplpM8L3RoPjx0aCBzdHlsZT17dGh9PuaZgumWkyBbc108L3RoPjx0aCBzdHlsZT17dGh9PnA5NTwvdGg+PHRoIHN0eWxlPXt0aH0+5pyA5aSnPC90aD48dGggc3R5bGU9e3RofT7lubPlnYflgY/lt648L3RoPjx0aCBzdHlsZT17dGh9PjEuMCDotoXjgYggW3NdPC90aD5cbiAgICAgICAgICAgIDwvdHI+PC90aGVhZD5cbiAgICAgICAgICAgIDx0Ym9keT5cbiAgICAgICAgICAgICAge2FuYWx5c2lzLnNlY3Rpb25zLm1hcCgociwgaSkgPT4gKFxuICAgICAgICAgICAgICAgIDx0ciBrZXk9e3IubmFtZX0gc3R5bGU9e3sgYmFja2dyb3VuZDogaSAlIDIgPyBQQVBFUl8yIDogJ3RyYW5zcGFyZW50JyB9fT5cbiAgICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyAuLi50ZCwgdGV4dEFsaWduOiAnbGVmdCcgfX0+e3IubmFtZX08L3RkPlxuICAgICAgICAgICAgICAgICAgPHRkIHN0eWxlPXt0ZH0+e2Yoci5kdXJhdGlvbl9zLCAwKX08L3RkPjx0ZCBzdHlsZT17dGR9PntmKHIucDk1KX08L3RkPjx0ZCBzdHlsZT17dGR9PntmKHIubWF4KX08L3RkPlxuICAgICAgICAgICAgICAgICAgPHRkIHN0eWxlPXt0ZH0+e3NnKHIubWVhbil9PC90ZD48dGQgc3R5bGU9e3RkfT57ZihyLm92ZXJfMV9zLCAxKX08L3RkPlxuICAgICAgICAgICAgICAgIDwvdHI+XG4gICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgPC90Ym9keT5cbiAgICAgICAgICA8L3RhYmxlPlxuICAgICAgICApfVxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOKUgOKUgCDjgrDjg6njg5Ug4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4vLyDmj4/nlLvjga8gU1ZH77yIMC4uMTAwMCDDlyAwLi4xMDAg44Gu5q2j6KaP5YyW5bqn5qiZ44KSIHByZXNlcnZlQXNwZWN0UmF0aW89XCJub25lXCIg44Gn5Ly444Gw44GZ77yJ44CBXG4vLyDnm67nm5vjgorjg7vlh6Hkvovjga7mloflrZfjga8gSFRNTCDjgpLph43jga3jgovvvIjkvLjjgbDjgZfjgabjgoLmloflrZfjgYzmvbDjgozjgarjgYTjgIJEcml2ZU1vbml0b3JTY3JlZW4g44Go5ZCM44GY77yJ44CCXG5cbmNvbnN0IENIQVJUX0JVQ0tFVFMgPSAxMjAwO1xuXG4vLyDngrnliJcgW3t0LCB2fV3vvIh2PW51bGwg44Gv57ea44KS5YiH44KL5Y2w77yJ44KS44CB54K544GM5aSa44GE44Go44GN44GvIHgg44OU44Kv44K744Or55u45b2T44Gu566x44GU44Go44GrXG4vLyDmnIDlsI/jg7vmnIDlpKfjgaDjgZHmrovjgZfjgabplpPlvJXjgY/vvIjmmYLplpPpoIbjgpLkv53jgaTvvInjgIJcbmZ1bmN0aW9uIGRvd25zYW1wbGUocG9pbnRzLCB0TWF4KSB7XG4gIGlmIChwb2ludHMubGVuZ3RoIDw9IENIQVJUX0JVQ0tFVFMgKiAyKSByZXR1cm4gcG9pbnRzO1xuICBjb25zdCBvdXQgPSBbXTtcbiAgbGV0IGJ1Y2tldCA9IC0xLCBtbiA9IG51bGwsIG14ID0gbnVsbDtcbiAgY29uc3QgZmx1c2ggPSAoKSA9PiB7XG4gICAgaWYgKG1uID09IG51bGwpIHJldHVybjtcbiAgICBpZiAobW4gPT09IG14KSBvdXQucHVzaChtbik7XG4gICAgZWxzZSBpZiAobW4udCA8PSBteC50KSBvdXQucHVzaChtbiwgbXgpO1xuICAgIGVsc2Ugb3V0LnB1c2gobXgsIG1uKTtcbiAgICBtbiA9IG14ID0gbnVsbDtcbiAgfTtcbiAgZm9yIChjb25zdCBwIG9mIHBvaW50cykge1xuICAgIGlmIChwLnYgPT0gbnVsbCkgeyBmbHVzaCgpOyBidWNrZXQgPSAtMTsgb3V0LnB1c2gocCk7IGNvbnRpbnVlOyB9XG4gICAgY29uc3QgYiA9IE1hdGgubWluKENIQVJUX0JVQ0tFVFMgLSAxLCBNYXRoLmZsb29yKChwLnQgLyB0TWF4KSAqIENIQVJUX0JVQ0tFVFMpKTtcbiAgICBpZiAoYiAhPT0gYnVja2V0KSB7IGZsdXNoKCk7IGJ1Y2tldCA9IGI7IH1cbiAgICBpZiAobW4gPT0gbnVsbCkgeyBtbiA9IG14ID0gcDsgfVxuICAgIGVsc2UgeyBpZiAocC52IDwgbW4udikgbW4gPSBwOyBpZiAocC52ID4gbXgudikgbXggPSBwOyB9XG4gIH1cbiAgZmx1c2goKTtcbiAgcmV0dXJuIG91dDtcbn1cblxuZnVuY3Rpb24gbmljZVN0ZXAoc3BhbiwgbWF4VGlja3MgPSA4KSB7XG4gIGNvbnN0IHN0ZXBzID0gWzEsIDIsIDUsIDEwLCAyMCwgMzAsIDYwLCAxMjAsIDMwMCwgNjAwLCAxMjAwLCAxODAwLCAzNjAwXTtcbiAgZm9yIChjb25zdCBzIG9mIHN0ZXBzKSBpZiAoc3BhbiAvIHMgPD0gbWF4VGlja3MpIHJldHVybiBzO1xuICByZXR1cm4gNzIwMDtcbn1cblxuLy8gZ3JvdXBzOiBbe2xhYmVsLCBsb2dzfV3vvIjmmYLliLvpoIbvvInjgILjgrvjg4Pjgrfjg6fjg7Pjga7liIfjgoznm67jgafjga/nt5rjgpLliIfjgovjgIJcbmZ1bmN0aW9uIGJ1aWxkQ2hhcnREYXRhKGdyb3Vwcykge1xuICBjb25zdCB0MCA9IG5ldyBEYXRlKGdyb3Vwc1swXS5sb2dzWzBdLnRpbWVzdGFtcCkuZ2V0VGltZSgpO1xuICBjb25zdCBzZXJpZXMgPSB7IHJlZjogW10sIGFjdDogW10sIGFjYzogW10sIGJyazogW10gfTtcbiAgY29uc3QgbWFya3MgPSBbXTtcbiAgbGV0IHRNYXggPSAwLCBoYXNSZWYgPSBmYWxzZSwgZGF0YU1heCA9IDA7XG4gIGdyb3Vwcy5mb3JFYWNoKChnLCBnaSkgPT4ge1xuICAgIGlmIChnaSA+IDApIGZvciAoY29uc3QgayBpbiBzZXJpZXMpIHNlcmllc1trXS5wdXNoKHsgdDogdE1heCwgdjogbnVsbCB9KTtcbiAgICBtYXJrcy5wdXNoKHsgdDogKG5ldyBEYXRlKGcubG9nc1swXS50aW1lc3RhbXApLmdldFRpbWUoKSAtIHQwKSAvIDEwMDAsIGxhYmVsOiBnLmxhYmVsIH0pO1xuICAgIGZvciAoY29uc3QgbCBvZiBnLmxvZ3MpIHtcbiAgICAgIGNvbnN0IHQgPSAobmV3IERhdGUobC50aW1lc3RhbXApLmdldFRpbWUoKSAtIHQwKSAvIDEwMDA7XG4gICAgICB0TWF4ID0gTWF0aC5tYXgodE1heCwgdCk7XG4gICAgICBpZiAobC5yZWZfc3BlZWRfa21oICE9IG51bGwpIGhhc1JlZiA9IHRydWU7XG4gICAgICBzZXJpZXMucmVmLnB1c2goeyB0LCB2OiBsLnJlZl9zcGVlZF9rbWggPz8gbnVsbCB9KTtcbiAgICAgIHNlcmllcy5hY3QucHVzaCh7IHQsIHY6IGwuYWN0dWFsX3NwZWVkX2ttaCA/PyBudWxsIH0pO1xuICAgICAgc2VyaWVzLmFjYy5wdXNoKHsgdCwgdjogbC5hY2NlbF9vcGVuaW5nID8/IG51bGwgfSk7XG4gICAgICBzZXJpZXMuYnJrLnB1c2goeyB0LCB2OiBsLmJyYWtlX29wZW5pbmcgPz8gbnVsbCB9KTtcbiAgICAgIGRhdGFNYXggPSBNYXRoLm1heChkYXRhTWF4LCBsLnJlZl9zcGVlZF9rbWggPz8gMCwgbC5hY3R1YWxfc3BlZWRfa21oID8/IDApO1xuICAgIH1cbiAgfSk7XG4gIHRNYXggPSBNYXRoLm1heCgxLCB0TWF4KTtcbiAgcmV0dXJuIHsgc2VyaWVzLCBtYXJrcywgdE1heCwgaGFzUmVmLCBzcGVlZE1heDogTWF0aC5tYXgoMjAsIE1hdGguY2VpbChkYXRhTWF4IC8gMjApICogMjApIH07XG59XG5cbmZ1bmN0aW9uIHNlcmllc1BhdGgocG9pbnRzLCB0TWF4LCB2TWF4LCB2TWluID0gMCkge1xuICBjb25zdCBwdHMgPSBkb3duc2FtcGxlKHBvaW50cywgdE1heCk7XG4gIGxldCBkID0gJycsIHBlbiA9IGZhbHNlO1xuICBmb3IgKGNvbnN0IHAgb2YgcHRzKSB7XG4gICAgaWYgKHAudiA9PSBudWxsKSB7IHBlbiA9IGZhbHNlOyBjb250aW51ZTsgfVxuICAgIGNvbnN0IHggPSAocC50IC8gdE1heCkgKiAxMDAwO1xuICAgIGNvbnN0IHkgPSAxMDAgLSAoKE1hdGgubWluKE1hdGgubWF4KHAudiwgdk1pbiksIHZNYXgpIC0gdk1pbikgLyAodk1heCAtIHZNaW4pKSAqIDEwMDtcbiAgICBkICs9IGAke3BlbiA/ICdMJyA6ICdNJ30ke3gudG9GaXhlZCgyKX0sJHt5LnRvRml4ZWQoMil9IGA7XG4gICAgcGVuID0gdHJ1ZTtcbiAgfVxuICByZXR1cm4gZDtcbn1cblxuZnVuY3Rpb24gQ2hhcnRQYW5lbCh7IGhlaWdodCwgeVRpY2tzLCB5TGFiZWwsIHZNYXgsIHZNaW4gPSAwLCBsaW5lcywgdE1heCwgeFRpY2tzLCBtYXJrcywgc2hvd01hcmtMYWJlbHMsIGxlZ2VuZCwgc2hvd1hBeGlzLCB4TGFiZWwgPSAn57WM6YGO5pmC6ZaTIFtzXScsIG92ZXJsYXkgPSBbXSwgbGVnZW5kUm93ID0gZmFsc2UsIHlGbXQgPSB2ID0+IHYsIG5vdGUgPSBudWxsLCB5Rm9yID0gbnVsbCB9KSB7XG4gIGNvbnN0IHsgSU5LLCBJTktfU09GVCwgSEFUQ0gsIFBBUEVSXzIgfSA9IHdpbmRvdztcbiAgY29uc3QgQVggPSA0NCwgUkdUID0gMTI7XG4gIGNvbnN0IHlPZiA9IHYgPT4gMTAwIC0gKCh2IC0gdk1pbikgLyAodk1heCAtIHZNaW4pKSAqIDEwMDtcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgcG9zaXRpb246ICdyZWxhdGl2ZScsIG1hcmdpbkxlZnQ6IEFYLCBtYXJnaW5SaWdodDogUkdULCBoZWlnaHQsIG1hcmdpbkJvdHRvbTogc2hvd1hBeGlzID8gMzYgOiAxMCB9IH0sXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3ZnJywge1xuICAgICAgdmlld0JveDogJzAgMCAxMDAwIDEwMCcsIHByZXNlcnZlQXNwZWN0UmF0aW86ICdub25lJyxcbiAgICAgIHN0eWxlOiB7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBpbnNldDogMCwgd2lkdGg6ICcxMDAlJywgaGVpZ2h0OiAnMTAwJScsIGJvcmRlcjogYDFweCBzb2xpZCAke0lOS31gLCBib3hTaXppbmc6ICdib3JkZXItYm94JywgYmFja2dyb3VuZDogJ3RyYW5zcGFyZW50JyB9LFxuICAgIH0sXG4gICAgICAuLi55VGlja3MubWFwKHYgPT4gUmVhY3QuY3JlYXRlRWxlbWVudCgnbGluZScsIHtcbiAgICAgICAga2V5OiAneScgKyB2LCB4MTogMCwgeDI6IDEwMDAsIHkxOiB5T2YodiksIHkyOiB5T2YodiksXG4gICAgICAgIHN0cm9rZTogSEFUQ0gsIHN0cm9rZVdpZHRoOiAxLCBzdHJva2VEYXNoYXJyYXk6ICczIDQnLCB2ZWN0b3JFZmZlY3Q6ICdub24tc2NhbGluZy1zdHJva2UnLFxuICAgICAgfSkpLFxuICAgICAgLi4ueFRpY2tzLm1hcCh0ID0+IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2xpbmUnLCB7XG4gICAgICAgIGtleTogJ3gnICsgdCwgeDE6ICh0IC8gdE1heCkgKiAxMDAwLCB4MjogKHQgLyB0TWF4KSAqIDEwMDAsIHkxOiAwLCB5MjogMTAwLFxuICAgICAgICBzdHJva2U6IEhBVENILCBzdHJva2VXaWR0aDogMSwgc3Ryb2tlRGFzaGFycmF5OiAnMyA0JywgdmVjdG9yRWZmZWN0OiAnbm9uLXNjYWxpbmctc3Ryb2tlJyxcbiAgICAgIH0pKSxcbiAgICAgIC4uLm1hcmtzLm1hcCgobSwgaSkgPT4gUmVhY3QuY3JlYXRlRWxlbWVudCgnbGluZScsIHtcbiAgICAgICAga2V5OiAnbScgKyBpLCB4MTogKG0udCAvIHRNYXgpICogMTAwMCwgeDI6IChtLnQgLyB0TWF4KSAqIDEwMDAsIHkxOiAwLCB5MjogMTAwLFxuICAgICAgICBzdHJva2U6IElOS19TT0ZULCBzdHJva2VXaWR0aDogMS4yLCBzdHJva2VEYXNoYXJyYXk6ICcxIDQnLCB2ZWN0b3JFZmZlY3Q6ICdub24tc2NhbGluZy1zdHJva2UnLFxuICAgICAgfSkpLFxuICAgICAgLi4ub3ZlcmxheSxcbiAgICAgIC4uLmxpbmVzLm1hcCgobG4sIGkpID0+IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3BhdGgnLCB7XG4gICAgICAgIGtleTogJ3AnICsgaSwgZDogbG4uZCwgZmlsbDogJ25vbmUnLCBzdHJva2U6IGxuLmNvbG9yLCBzdHJva2VXaWR0aDogbG4ud2lkdGgsXG4gICAgICAgIHN0cm9rZURhc2hhcnJheTogbG4uZGFzaCwgdmVjdG9yRWZmZWN0OiAnbm9uLXNjYWxpbmctc3Ryb2tlJywgc3Ryb2tlTGluZWpvaW46ICdyb3VuZCcsXG4gICAgICB9KSksXG4gICAgKSxcbiAgICAvLyBZIOi7uOebruebm+OCiu+8iEhUTUzvvIlcbiAgICAuLi55VGlja3MubWFwKHYgPT4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAga2V5OiAneWwnICsgdixcbiAgICAgIHN0eWxlOiB7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCByaWdodDogJzEwMCUnLCBwYWRkaW5nUmlnaHQ6IDUsIHRvcDogYCR7eU9mKHYpfSVgLCB0cmFuc2Zvcm06ICd0cmFuc2xhdGVZKC01MCUpJywgZm9udFNpemU6IDExLCBjb2xvcjogSU5LLCBsaW5lSGVpZ2h0OiAxIH0sXG4gICAgfSwgeUZtdCh2KSkpLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgIHN0eWxlOiB7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBsZWZ0OiAtQVgsIHRvcDogMCwgYm90dG9tOiAwLCB3aWR0aDogMTQsIGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJyB9LFxuICAgIH0sIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IHN0eWxlOiB7IHRyYW5zZm9ybTogJ3JvdGF0ZSgtOTBkZWcpJywgd2hpdGVTcGFjZTogJ25vd3JhcCcsIGZvbnRTaXplOiAxMSwgY29sb3I6IElOS19TT0ZUIH0gfSwgeUxhYmVsKSksXG4gICAgLy8g44K744OD44K344On44Oz5ZCN77yI54K557ea44Gu5Y+z5LiK77yJXG4gICAgc2hvd01hcmtMYWJlbHMgJiYgbWFya3MubWFwKChtLCBpKSA9PiBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICBrZXk6ICdtbCcgKyBpLFxuICAgICAgc3R5bGU6IHsgcG9zaXRpb246ICdhYnNvbHV0ZScsIGxlZnQ6IGAkeyhtLnQgLyB0TWF4KSAqIDEwMH0lYCwgdG9wOiAyLCBtYXJnaW5MZWZ0OiAzLCBmb250U2l6ZTogMTAsIHdoaXRlU3BhY2U6ICdub3dyYXAnLCBiYWNrZ3JvdW5kOiBQQVBFUl8yLCBjb2xvcjogSU5LLCBwYWRkaW5nOiAnMCAzcHgnLCBib3JkZXJSYWRpdXM6IDIgfSxcbiAgICB9LCBtLmxhYmVsKSksXG4gICAgLy8g5Yeh5L6LXG4gICAgbGVnZW5kLmxlbmd0aCA+IDAgJiYgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgc3R5bGU6IHsgcG9zaXRpb246ICdhYnNvbHV0ZScsIHJpZ2h0OiA2LCB0b3A6IHNob3dNYXJrTGFiZWxzID8gMTggOiA0LCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246IGxlZ2VuZFJvdyA/ICdyb3cnIDogJ2NvbHVtbicsIGdhcDogbGVnZW5kUm93ID8gMTIgOiAyLCBmb250U2l6ZTogMTEsIGJhY2tncm91bmQ6IFBBUEVSXzIsIGNvbG9yOiBJTkssIHBhZGRpbmc6ICcycHggNnB4JywgYm9yZGVyOiBgMXB4IHNvbGlkICR7SEFUQ0h9YCwgYm9yZGVyUmFkaXVzOiAzIH0sXG4gICAgfSwgbGVnZW5kLm1hcChsZyA9PiBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGtleTogbGcubGFiZWwsIHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGdhcDogNiB9IH0sXG4gICAgICBsZy5yZWN0XG4gICAgICAgID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgc3R5bGU6IHsgZGlzcGxheTogJ2lubGluZS1ibG9jaycsIHdpZHRoOiAxNCwgaGVpZ2h0OiA5LCBiYWNrZ3JvdW5kOiBsZy5jb2xvciArICc2NicsIGJvcmRlcjogYDEuMnB4IHNvbGlkICR7bGcuY29sb3J9YCwgYm94U2l6aW5nOiAnYm9yZGVyLWJveCcgfSB9KVxuICAgICAgICA6IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nLCB7IHN0eWxlOiB7IGRpc3BsYXk6ICdpbmxpbmUtYmxvY2snLCB3aWR0aDogMTgsIGhlaWdodDogMCwgYm9yZGVyVG9wOiBgMnB4ICR7bGcuZGFzaCA/ICdkYXNoZWQnIDogJ3NvbGlkJ30gJHtsZy5jb2xvcn1gIH0gfSksXG4gICAgICBsZy5sYWJlbCxcbiAgICApKSksXG4gICAgLy8gWCDou7jnm67nm5vjgorvvIjmnIDkuIvmrrXjga7jgb/vvIlcbiAgICBzaG93WEF4aXMgJiYgeFRpY2tzLm1hcCh0ID0+IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgIGtleTogJ3hsJyArIHQsXG4gICAgICBzdHlsZTogeyBwb3NpdGlvbjogJ2Fic29sdXRlJywgdG9wOiAnMTAwJScsIGxlZnQ6IGAkeyh0IC8gdE1heCkgKiAxMDB9JWAsIHRyYW5zZm9ybTogJ3RyYW5zbGF0ZVgoLTUwJSknLCBtYXJnaW5Ub3A6IDQsIGZvbnRTaXplOiAxMSwgY29sb3I6IElOSywgbGluZUhlaWdodDogMSB9LFxuICAgIH0sIHQpKSxcbiAgICBzaG93WEF4aXMgJiYgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgc3R5bGU6IHsgcG9zaXRpb246ICdhYnNvbHV0ZScsIHRvcDogJzEwMCUnLCBsZWZ0OiAwLCByaWdodDogMCwgdGV4dEFsaWduOiAnY2VudGVyJywgbWFyZ2luVG9wOiAxNywgZm9udFNpemU6IDExLCBjb2xvcjogSU5LX1NPRlQsIGxpbmVIZWlnaHQ6IDEgfSxcbiAgICB9LCB4TGFiZWwpLFxuICAgIG5vdGUgJiYgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBwb3NpdGlvbjogJ2Fic29sdXRlJywgaW5zZXQ6IDAsIGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJywgZm9udFNpemU6IDEyLCBjb2xvcjogSU5LX1NPRlQsIHBvaW50ZXJFdmVudHM6ICdub25lJyB9IH0sIG5vdGUpLFxuICApO1xufVxuXG5mdW5jdGlvbiBMb2dDaGFydCh7IGdyb3VwcyB9KSB7XG4gIGNvbnN0IHsgdE1heCwgc2VyaWVzLCBtYXJrcywgaGFzUmVmLCBzcGVlZE1heCB9ID0gYnVpbGRDaGFydERhdGEoZ3JvdXBzKTtcbiAgY29uc3Qgc3RlcCA9IG5pY2VTdGVwKHRNYXgpO1xuICBjb25zdCB4VGlja3MgPSBbXTtcbiAgZm9yIChsZXQgdCA9IDA7IHQgPD0gdE1heCArIDFlLTk7IHQgKz0gc3RlcCkgeFRpY2tzLnB1c2godCk7XG4gIGNvbnN0IHlTcGVlZFRpY2tzID0gW107XG4gIGZvciAobGV0IHYgPSAwOyB2IDw9IHNwZWVkTWF4OyB2ICs9IHNwZWVkTWF4IC8gNCkgeVNwZWVkVGlja3MucHVzaChNYXRoLnJvdW5kKHYpKTtcbiAgY29uc3Qgc2hvd25NYXJrcyA9IGdyb3Vwcy5sZW5ndGggPiAxID8gbWFya3MgOiBbXTtcblxuICBjb25zdCBzcGVlZExpbmVzID0gW107XG4gIGNvbnN0IHNwZWVkTGVnZW5kID0gW107XG4gIGlmIChoYXNSZWYpIHtcbiAgICBzcGVlZExpbmVzLnB1c2goeyBkOiBzZXJpZXNQYXRoKHNlcmllcy5yZWYsIHRNYXgsIHNwZWVkTWF4KSwgY29sb3I6IENPTF9SRUYsIHdpZHRoOiAxLjUsIGRhc2g6ICc2IDQnIH0pO1xuICAgIHNwZWVkTGVnZW5kLnB1c2goeyBsYWJlbDogJ+Wfuua6lui7iumAnycsIGNvbG9yOiBDT0xfUkVGLCBkYXNoOiB0cnVlIH0pO1xuICB9XG4gIHNwZWVkTGluZXMucHVzaCh7IGQ6IHNlcmllc1BhdGgoc2VyaWVzLmFjdCwgdE1heCwgc3BlZWRNYXgpLCBjb2xvcjogQ09MX0FDVCwgd2lkdGg6IDIgfSk7XG4gIHNwZWVkTGVnZW5kLnB1c2goeyBsYWJlbDogJ+Wun+i7iumAnycsIGNvbG9yOiBDT0xfQUNUIH0pO1xuXG4gIGNvbnN0IGNvbW1vbiA9IHsgdE1heCwgeFRpY2tzLCBtYXJrczogc2hvd25NYXJrcyB9O1xuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyB3aWR0aDogJzEwMCUnLCBoZWlnaHQ6ICcxMDAlJywgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJyB9IH0sXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBmbGV4OiAnMS4yIDEgMCcsIG1pbkhlaWdodDogMCB9IH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KENoYXJ0UGFuZWwsIHtcbiAgICAgICAgLi4uY29tbW9uLCBoZWlnaHQ6ICdjYWxjKDEwMCUgLSAxMHB4KScsIHlUaWNrczogeVNwZWVkVGlja3MsIHlMYWJlbDogJ+i7iumAnyBba20vaF0nLCB2TWF4OiBzcGVlZE1heCxcbiAgICAgICAgbGluZXM6IHNwZWVkTGluZXMsIGxlZ2VuZDogc3BlZWRMZWdlbmQsIHNob3dNYXJrTGFiZWxzOiBzaG93bk1hcmtzLmxlbmd0aCA+IDAsIHNob3dYQXhpczogZmFsc2UsXG4gICAgICB9KSksXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBmbGV4OiAnMSAxIDAnLCBtaW5IZWlnaHQ6IDAgfSB9LFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChDaGFydFBhbmVsLCB7XG4gICAgICAgIC4uLmNvbW1vbiwgaGVpZ2h0OiAnY2FsYygxMDAlIC0gMzZweCknLCB5VGlja3M6IFswLCAyMCwgNDAsIDYwLCA4MCwgMTAwXSwgeUxhYmVsOiAn6ZaL5bqmIFslXScsIHZNYXg6IDEwMCxcbiAgICAgICAgbGluZXM6IFtcbiAgICAgICAgICB7IGQ6IHNlcmllc1BhdGgoc2VyaWVzLmFjYywgdE1heCwgMTAwKSwgY29sb3I6IENPTF9BQ0MsIHdpZHRoOiAxLjggfSxcbiAgICAgICAgICB7IGQ6IHNlcmllc1BhdGgoc2VyaWVzLmJyaywgdE1heCwgMTAwKSwgY29sb3I6IENPTF9CUkssIHdpZHRoOiAxLjggfSxcbiAgICAgICAgXSxcbiAgICAgICAgbGVnZW5kOiBbeyBsYWJlbDogJ+OCouOCr+OCu+ODqycsIGNvbG9yOiBDT0xfQUNDIH0sIHsgbGFiZWw6ICfjg5bjg6zjg7zjgq0nLCBjb2xvcjogQ09MX0JSSyB9XSxcbiAgICAgICAgc2hvd01hcmtMYWJlbHM6IGZhbHNlLCBzaG93WEF4aXM6IHRydWUsXG4gICAgICB9KSksXG4gICk7XG59XG5cbi8vIOi1sOihjOOCsOODqeODle+8iOippumok+OBrui1sOihjOODrOODneODvOODiOOBqOWQjOOBmCAzIOauteOAgngg6Lu45YWx5pyJ44O76auY44GVIDEgOiAxIDogMC4177yJ44CCXG4vLyAgIOi7iumAn++8iOWfuua6lu+8neegtOe3muODu+Wun+i7iumAn++8ie+8jyDjg5rjg4Djg6vplovluqbvvIjjgqLjgq/jgrvjg6vjg7vjg5bjg6zjg7zjgq3vvIvjg5zjgr/jg7PmirzkuIvjga7nn6nlvaLjgILmirzjgZfjgabjgYTjgarjgYQgMOODu+aKvOOBl+OBpuOBhOOCiyA1MO+8ie+8jyDlgY/lt67vvIjlrp/ou4rpgJ8g4oiSIOWfuua6luOAguWfuua6luOBrue3muOBquOBl++8ieOAglxuLy8gZmlndXJlIOOBryBHRVQgL3Nlc3Npb25zL3tpZH0vYW5hbHlzaXMg44GuIGZpZ3VyZe+8iHgg44Gv44Oi44O844OJ6LWw6KGM44Gq44KJ44Oi44O844OJ5pmC6ZaT44O75a2m57+S44Gq44Gp44Gv57WM6YGO5pmC6ZaT77yJ44CCXG5mdW5jdGlvbiBTZXNzaW9uRmlndXJlKHsgYW5hbHlzaXMgfSkge1xuICAvLyDjg5zjgr/jg7Pjga7oibLjg7vlkI3liY3jg7vmirzjgZfjgabjgYTjgovpq5jjgZXjga/oh6rli5XpgYvou6LnlLvpnaLvvIhhdXRvLWRyaXZlLmpz77yJ44Gu5a6a5pWw44KS44Gd44Gu44G+44G+5L2/44GGXG4gIGNvbnN0IHsgSU5LX1NPRlQsIEJVVFRPTl9DT0xPUlMsIEJVVFRPTl9MQUJFTFMsIEJVVFRPTl9QUkVTU0VEX0xFVkVMIH0gPSB3aW5kb3c7XG4gIGlmIChhbmFseXNpcyA9PSBudWxsKSByZXR1cm4gPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTMsIGNvbG9yOiAnIzg4OCcgfX0+6Kqt44G/6L6844G/5Lit4oCmPC9kaXY+O1xuICBjb25zdCBmaWd1cmUgPSBhbmFseXNpcy5maWd1cmU7XG4gIGlmICghZmlndXJlKSByZXR1cm4gPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTMsIGNvbG9yOiAnIzg4OCcgfX0+5Zuz44Gr44Gn44GN44KL44Ot44Kw44Gu6KGM44GM44GC44KK44G+44Gb44KT44CCPC9kaXY+O1xuICBjb25zdCBuID0gZmlndXJlLnQubGVuZ3RoO1xuICBjb25zdCB0TWF4ID0gTWF0aC5tYXgoMSwgZmlndXJlLnRbbiAtIDFdKTtcbiAgY29uc3QgcHRzID0gYXJyID0+IGZpZ3VyZS50Lm1hcCgodCwgaSkgPT4gKHsgdCwgdjogYXJyW2ldIH0pKTtcbiAgY29uc3QgaGFzUmVmID0gZmlndXJlLnJlZiAhPSBudWxsO1xuICBsZXQgdk1heERhdGEgPSAwO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IG47IGkrKykgdk1heERhdGEgPSBNYXRoLm1heCh2TWF4RGF0YSwgZmlndXJlLmFjdFtpXSA/PyAwLCBoYXNSZWYgPyAoZmlndXJlLnJlZltpXSA/PyAwKSA6IDApO1xuICBjb25zdCBzcGVlZE1heCA9IE1hdGgubWF4KDIwLCBNYXRoLmNlaWwodk1heERhdGEgLyAyMCkgKiAyMCk7XG4gIGNvbnN0IHlTcGVlZFRpY2tzID0gW107XG4gIGZvciAobGV0IHYgPSAwOyB2IDw9IHNwZWVkTWF4OyB2ICs9IHNwZWVkTWF4IC8gNCkgeVNwZWVkVGlja3MucHVzaChNYXRoLnJvdW5kKHYpKTtcbiAgY29uc3Qgc3RlcCA9IG5pY2VTdGVwKHRNYXgpO1xuICBjb25zdCB4VGlja3MgPSBbXTtcbiAgZm9yIChsZXQgdCA9IDA7IHQgPD0gdE1heCArIDFlLTk7IHQgKz0gc3RlcCkgeFRpY2tzLnB1c2godCk7XG5cbiAgY29uc3Qgc3BlZWRMaW5lcyA9IFtdO1xuICBjb25zdCBzcGVlZExlZ2VuZCA9IFtdO1xuICBpZiAoaGFzUmVmKSB7XG4gICAgc3BlZWRMaW5lcy5wdXNoKHsgZDogc2VyaWVzUGF0aChwdHMoZmlndXJlLnJlZiksIHRNYXgsIHNwZWVkTWF4KSwgY29sb3I6IENPTF9SRUYsIHdpZHRoOiAxLjUsIGRhc2g6ICc2IDQnIH0pO1xuICAgIHNwZWVkTGVnZW5kLnB1c2goeyBsYWJlbDogJ+Wfuua6lui7iumAnycsIGNvbG9yOiBDT0xfUkVGLCBkYXNoOiB0cnVlIH0pO1xuICB9XG4gIHNwZWVkTGluZXMucHVzaCh7IGQ6IHNlcmllc1BhdGgocHRzKGZpZ3VyZS5hY3QpLCB0TWF4LCBzcGVlZE1heCksIGNvbG9yOiBDT0xfQUNULCB3aWR0aDogMiB9KTtcbiAgc3BlZWRMZWdlbmQucHVzaCh7IGxhYmVsOiAn5a6f6LuK6YCfJywgY29sb3I6IENPTF9BQ1QgfSk7XG5cbiAgLy8g5YGP5beu77yI5Z+65rqW44Gu44GC44KL44Go44GN44Gg44GR77yJ44CC5a++56ew44Gq57im6Lu4IMKxbVxuICBjb25zdCBkZXYgPSBoYXNSZWYgPyBmaWd1cmUuYWN0Lm1hcCgoYSwgaSkgPT4gKGZpZ3VyZS5yZWZbaV0gPT0gbnVsbCA/IG51bGwgOiBhIC0gZmlndXJlLnJlZltpXSkpIDogW107XG4gIGxldCBtID0gMC41O1xuICBmb3IgKGNvbnN0IHYgb2YgZGV2KSBpZiAodiAhPSBudWxsKSBtID0gTWF0aC5tYXgobSwgTWF0aC5hYnModikpO1xuICBtID0gTWF0aC5jZWlsKG0gKiAyKSAvIDI7XG4gIGNvbnN0IGRldlRpY2tzID0gWy1tLCAwLCBtXTtcblxuICAvLyDjg5zjgr/jg7Pjga7nn6nlvaLvvIjnq4vjgaHkuIrjgYzjgoog4oaSIOaKvOOBl+OBpuOBhOOCi+mWk+OBr+aoquOBq+S8uOOBs+OCiyDihpIg56uL44Gh5LiL44GM44KK77yJ44CC5Zuz44Gu56+E5Zuy44Gr5YiH44KK6Kmw44KB44KLXG4gIGNvbnN0IFggPSB0ID0+ICh0IC8gdE1heCkgKiAxMDAwO1xuICBjb25zdCBZID0gdiA9PiAxMDAgLSB2O1xuICBjb25zdCByZWN0cyA9IChmaWd1cmUuYnV0dG9ucyA/PyBbXSkuZmlsdGVyKGIgPT4gYi5lbmRfcyA+PSAwICYmIGIuc3RhcnRfcyA8PSB0TWF4KS5tYXAoKGIsIGkpID0+IHtcbiAgICBjb25zdCB4cyA9IFgoYi5zdGFydF9zKSwgeGUgPSBYKGIuZW5kX3MpO1xuICAgIGNvbnN0IGNvbG9yID0gQlVUVE9OX0NPTE9SU1tiLmJ1dHRvbl0gPz8gSU5LX1NPRlQ7XG4gICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3BhdGgnLCB7XG4gICAgICBrZXk6IGBidG4ke2l9YCwgZDogYE0ke3hzLnRvRml4ZWQoMil9LCR7WSgwKX0gTCR7eHMudG9GaXhlZCgyKX0sJHtZKEJVVFRPTl9QUkVTU0VEX0xFVkVMKX0gTCR7eGUudG9GaXhlZCgyKX0sJHtZKEJVVFRPTl9QUkVTU0VEX0xFVkVMKX0gTCR7eGUudG9GaXhlZCgyKX0sJHtZKDApfSBaYCxcbiAgICAgIGZpbGw6IGNvbG9yLCBmaWxsT3BhY2l0eTogMC4yOCwgc3Ryb2tlOiBjb2xvciwgc3Ryb2tlV2lkdGg6IDEuNSwgdmVjdG9yRWZmZWN0OiAnbm9uLXNjYWxpbmctc3Ryb2tlJywgc3Ryb2tlTGluZWpvaW46ICdyb3VuZCcsXG4gICAgfSk7XG4gIH0pO1xuICBjb25zdCBwZWRhbExlZ2VuZCA9IFtcbiAgICB7IGxhYmVsOiAn44Ki44Kv44K744OrJywgY29sb3I6IENPTF9BQ0MgfSwgeyBsYWJlbDogJ+ODluODrOODvOOCrScsIGNvbG9yOiBDT0xfQlJLIH0sXG4gICAgLi4uT2JqZWN0LmtleXMoQlVUVE9OX0NPTE9SUykubWFwKGsgPT4gKHsgbGFiZWw6IEJVVFRPTl9MQUJFTFNba10sIGNvbG9yOiBCVVRUT05fQ09MT1JTW2tdLCByZWN0OiB0cnVlIH0pKSxcbiAgXTtcblxuICBjb25zdCBjb21tb24gPSB7IHRNYXgsIHhUaWNrcywgbWFya3M6IFtdLCBzaG93TWFya0xhYmVsczogZmFsc2UgfTtcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgd2lkdGg6ICcxMDAlJywgaGVpZ2h0OiAnMTAwJScsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicgfSB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgZmxleDogJzEgMSAwJywgbWluSGVpZ2h0OiAwIH0gfSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoQ2hhcnRQYW5lbCwge1xuICAgICAgICAuLi5jb21tb24sIGhlaWdodDogJ2NhbGMoMTAwJSAtIDEwcHgpJywgeVRpY2tzOiB5U3BlZWRUaWNrcywgeUxhYmVsOiAn6LuK6YCfIFtrbS9oXScsIHZNYXg6IHNwZWVkTWF4LFxuICAgICAgICBsaW5lczogc3BlZWRMaW5lcywgbGVnZW5kOiBzcGVlZExlZ2VuZCwgc2hvd1hBeGlzOiBmYWxzZSxcbiAgICAgIH0pKSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGZsZXg6ICcxIDEgMCcsIG1pbkhlaWdodDogMCB9IH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KENoYXJ0UGFuZWwsIHtcbiAgICAgICAgLi4uY29tbW9uLCBoZWlnaHQ6ICdjYWxjKDEwMCUgLSAxMHB4KScsIHlUaWNrczogWzAsIDIwLCA0MCwgNjAsIDgwLCAxMDBdLCB5TGFiZWw6ICfplovluqYgWyVdJywgdk1heDogMTAwLFxuICAgICAgICBvdmVybGF5OiByZWN0cywgbGVnZW5kUm93OiB0cnVlLFxuICAgICAgICBsaW5lczogW1xuICAgICAgICAgIHsgZDogc2VyaWVzUGF0aChwdHMoZmlndXJlLmFjY2VsKSwgdE1heCwgMTAwKSwgY29sb3I6IENPTF9BQ0MsIHdpZHRoOiAxLjggfSxcbiAgICAgICAgICB7IGQ6IHNlcmllc1BhdGgocHRzKGZpZ3VyZS5icmFrZSksIHRNYXgsIDEwMCksIGNvbG9yOiBDT0xfQlJLLCB3aWR0aDogMS44IH0sXG4gICAgICAgIF0sXG4gICAgICAgIGxlZ2VuZDogcGVkYWxMZWdlbmQsIHNob3dYQXhpczogZmFsc2UsXG4gICAgICB9KSksXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBmbGV4OiAnMC41IDEgMCcsIG1pbkhlaWdodDogMCB9IH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KENoYXJ0UGFuZWwsIHtcbiAgICAgICAgLi4uY29tbW9uLCBoZWlnaHQ6ICdjYWxjKDEwMCUgLSAzNnB4KScsIHlUaWNrczogZGV2VGlja3MsIHlMYWJlbDogJ+WBj+W3riBba20vaF0nLCB2TWF4OiBtLCB2TWluOiAtbSxcbiAgICAgICAgeUZtdDogdiA9PiAodiA+IDAgPyBgKyR7dn1gIDogYCR7dn1gKSxcbiAgICAgICAgbGluZXM6IGhhc1JlZiA/IFt7IGQ6IHNlcmllc1BhdGgocHRzKGRldiksIHRNYXgsIG0sIC1tKSwgY29sb3I6ICcjNWE4ZmQ2Jywgd2lkdGg6IDEuNCB9XSA6IFtdLFxuICAgICAgICBsZWdlbmQ6IFtdLCBub3RlOiBoYXNSZWYgPyBudWxsIDogJ+Wfuua6lui7iumAn+OBjOOBquOBhOOBn+OCgeWBj+W3ruOBr+OBguOCiuOBvuOBm+OCkycsXG4gICAgICAgIHNob3dYQXhpczogdHJ1ZSwgeExhYmVsOiBmaWd1cmUueF9sYWJlbCxcbiAgICAgIH0pKSxcbiAgKTtcbn1cblxuLy8gQ1NWIOODgOOCpuODs+ODreODvOODieODnOOCv+ODs++8iOODluODqeOCpuOCtuOBrua3u+S7mOODgOOCpuODs+ODreODvOODieOCkuOBneOBruOBvuOBvuWIqeeUqO+8iVxuZnVuY3Rpb24gQ3N2RG93bmxvYWRCdXR0b24oeyBzZXNzaW9uSWQgfSkge1xuICBjb25zdCB7IElOSywgSEFUQ0gsIFBBUEVSXzIgfSA9IHdpbmRvdztcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2EnLCB7XG4gICAgaHJlZjogYC9hcGkvdjEvc2Vzc2lvbnMvJHtzZXNzaW9uSWR9L2xvZ3MuY3N2YCxcbiAgICBkb3dubG9hZDogJycsXG4gICAgc3R5bGU6IHtcbiAgICAgIGRpc3BsYXk6ICdpbmxpbmUtZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsXG4gICAgICBib3JkZXI6IGAxLjVweCBzb2xpZCAke0hBVENIfWAsIGJvcmRlclJhZGl1czogNSxcbiAgICAgIHBhZGRpbmc6ICc2cHggMTRweCcsIGJhY2tncm91bmQ6IFBBUEVSXzIsIGNvbG9yOiBJTkssXG4gICAgICBmb250U2l6ZTogMTQsIGZvbnRXZWlnaHQ6IDUwMCwgdGV4dERlY29yYXRpb246ICdub25lJyxcbiAgICAgIGN1cnNvcjogJ3BvaW50ZXInLCB3aGl0ZVNwYWNlOiAnbm93cmFwJywgZmxleFNocmluazogMCxcbiAgICB9LFxuICB9LCAnQ1NW44OA44Km44Oz44Ot44O844OJ77yI5YWo5YiX77yJJyk7XG59XG5cbi8vIOOBvuOBqOOCge+8iOWQiOWQpuOBr+WHuuOBleOBquOBhO+8iTog5pyA6auY6LuK6YCf44O75pyA5aSn6YC46ISx77yI5pmC5Yi744Gk44GN77yJ44O75YGP5beuIHA5NeODu+iomOmMsuaZgumWk+ODu+OCteODs+ODl+ODq+aVsOOAglxuLy8g6YC46ISx44Gv5Z+65rqW6LuK6YCf44Gu44GC44KL6KGM44GuIHzlrp/ou4rpgJ8g4oiSIOWfuua6lnzjgILln7rmupbjgYznhKHjgZHjgozjgbDjgIzigJTvvIjln7rmupbou4rpgJ/jgarjgZfvvInjgI3jgIJcbmZ1bmN0aW9uIExvZ1N1bW1hcnkoeyBncm91cHMgfSkge1xuICBsZXQgbWF4U3BlZWQgPSAwLCBuID0gMCwgZHVyU2VjID0gMDtcbiAgY29uc3QgZGV2cyA9IFtdO1xuICBsZXQgbWF4RGV2ID0gbnVsbCwgbWF4RGV2VCA9IDA7XG4gIGNvbnN0IHQwID0gbmV3IERhdGUoZ3JvdXBzWzBdLmxvZ3NbMF0udGltZXN0YW1wKS5nZXRUaW1lKCk7XG4gIGZvciAoY29uc3QgZyBvZiBncm91cHMpIHtcbiAgICBjb25zdCBmaXJzdCA9IGcubG9nc1swXSwgbGFzdCA9IGcubG9nc1tnLmxvZ3MubGVuZ3RoIC0gMV07XG4gICAgZHVyU2VjICs9IChuZXcgRGF0ZShsYXN0LnRpbWVzdGFtcCkgLSBuZXcgRGF0ZShmaXJzdC50aW1lc3RhbXApKSAvIDEwMDA7XG4gICAgbiArPSBnLmxvZ3MubGVuZ3RoO1xuICAgIGZvciAoY29uc3QgbCBvZiBnLmxvZ3MpIHtcbiAgICAgIG1heFNwZWVkID0gTWF0aC5tYXgobWF4U3BlZWQsIGwuYWN0dWFsX3NwZWVkX2ttaCA/PyAwKTtcbiAgICAgIGlmIChsLnJlZl9zcGVlZF9rbWggPT0gbnVsbCkgY29udGludWU7XG4gICAgICBjb25zdCBkID0gTWF0aC5hYnMobC5hY3R1YWxfc3BlZWRfa21oIC0gbC5yZWZfc3BlZWRfa21oKTtcbiAgICAgIGRldnMucHVzaChkKTtcbiAgICAgIGlmIChtYXhEZXYgPT0gbnVsbCB8fCBkID4gbWF4RGV2KSB7IG1heERldiA9IGQ7IG1heERldlQgPSAobmV3IERhdGUobC50aW1lc3RhbXApLmdldFRpbWUoKSAtIHQwKSAvIDEwMDA7IH1cbiAgICB9XG4gIH1cbiAgbGV0IHA5NSA9IG51bGw7XG4gIGlmIChkZXZzLmxlbmd0aCkge1xuICAgIGRldnMuc29ydCgoYSwgYikgPT4gYSAtIGIpO1xuICAgIHA5NSA9IGRldnNbTWF0aC5taW4oZGV2cy5sZW5ndGggLSAxLCBNYXRoLmNlaWwoZGV2cy5sZW5ndGggKiAwLjk1KSAtIDEpXTtcbiAgfVxuICBjb25zdCBJdGVtID0gKGxhYmVsLCB2YWx1ZSwgbm90ZSwgY29sb3IpID0+IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIG51bGwsXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBmb250U2l6ZTogMTEsIGNvbG9yOiAnIzg4OCcgfSB9LCBsYWJlbCxcbiAgICAgIG5vdGUgJiYgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgc3R5bGU6IHsgbWFyZ2luTGVmdDogNiwgZm9udFdlaWdodDogNDAwIH0gfSwgbm90ZSkpLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgZm9udFNpemU6IDE1LCBmb250V2VpZ2h0OiA3MDAsIGNvbG9yIH0gfSwgLi4uW10uY29uY2F0KHZhbHVlKSksXG4gICk7XG4gIGNvbnN0IG5vUmVmID0gJ+KAlO+8iOWfuua6lui7iumAn+OBquOBl++8iSc7XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDM2LCBmbGV4V3JhcDogJ3dyYXAnIH0gfSxcbiAgICBJdGVtKCfmnIDpq5jou4rpgJ8nLCBgJHttYXhTcGVlZC50b0ZpeGVkKDEpfSBrbS9oYCksXG4gICAgSXRlbSgn5pyA5aSn6YC46ISxJywgbWF4RGV2ID09IG51bGwgPyBub1JlZiA6IGAke21heERldi50b0ZpeGVkKDIpfSBrbS9o77yIdD0ke21heERldlQudG9GaXhlZCgxKX1z77yJYCksXG4gICAgSXRlbSgn5YGP5beuIHA5NScsIHA5NSA9PSBudWxsID8gbm9SZWYgOiBgJHtwOTUudG9GaXhlZCgyKX0ga20vaGApLFxuICAgIEl0ZW0oJ+iomOmMsuaZgumWkycsIGAke2R1clNlYy50b0ZpeGVkKDEpfSDnp5JgKSxcbiAgICBJdGVtKCfjgrXjg7Pjg5fjg6vmlbAnLCBgJHtufWApLFxuICApO1xufVxuXG4vLyDooajjga/lhYjpoK3jga7ooYzjgaDjgZHmj4/jgY/vvIhXTFRQIOWFqOS9k+OBr+e0hCAzIOS4h+ihjOOBp+OAgeODluODqeOCpuOCtuOBjOmHjeOBj+OBquOCi+OBn+OCge+8ieOAguWFqOWIl+ODu+WFqOihjOOBryBDU1Yg44Gn44CCXG5jb25zdCBMT0dfVEFCTEVfTUFYX1JPV1MgPSAxMDAwO1xuXG5mdW5jdGlvbiBMb2dUYWJsZSh7IGxvZ3M6IGFsbExvZ3MgfSkge1xuICBjb25zdCB7IEhBVENILCBQQVBFUl8yLCBJTktfU09GVCB9ID0gd2luZG93O1xuICBjb25zdCBsb2dzID0gYWxsTG9ncy5sZW5ndGggPiBMT0dfVEFCTEVfTUFYX1JPV1MgPyBhbGxMb2dzLnNsaWNlKDAsIExPR19UQUJMRV9NQVhfUk9XUykgOiBhbGxMb2dzO1xuICBjb25zdCBjb2xzID0gW1xuICAgIFsn5pmC5Yi7JywgbCA9PiBuZXcgRGF0ZShsLnRpbWVzdGFtcCkudG9Mb2NhbGVUaW1lU3RyaW5nKCdqYS1KUCcsIHsgaG91cjEyOiBmYWxzZSB9KSArICcuJyArIFN0cmluZyhuZXcgRGF0ZShsLnRpbWVzdGFtcCkuZ2V0TWlsbGlzZWNvbmRzKCkpLnBhZFN0YXJ0KDMsICcwJyldLFxuICAgIFsn5Z+65rqWW2ttL2hdJywgbCA9PiBsLnJlZl9zcGVlZF9rbWggPT0gbnVsbCA/ICfigJQnIDogbC5yZWZfc3BlZWRfa21oLnRvRml4ZWQoMildLFxuICAgIFsn5a6f6LuK6YCfW2ttL2hdJywgbCA9PiBsLmFjdHVhbF9zcGVlZF9rbWgudG9GaXhlZCgyKV0sXG4gICAgWydBY2PplovluqZbJV0nLCBsID0+IGwuYWNjZWxfb3BlbmluZy50b0ZpeGVkKDEpXSxcbiAgICBbJ0Jya+mWi+W6plslXScsIGwgPT4gbC5icmFrZV9vcGVuaW5nLnRvRml4ZWQoMSldLFxuICAgIFsnQWNj6Zu75rWBW21BXScsIGwgPT4gbC5hY2NlbF9jdXJyZW50LnRvRml4ZWQoMCldLFxuICAgIFsnQnJr6Zu75rWBW21BXScsIGwgPT4gbC5icmFrZV9jdXJyZW50LnRvRml4ZWQoMCldLFxuICBdO1xuXG4gIGNvbnN0IHRoID0geyB0ZXh0QWxpZ246ICdyaWdodCcsIHBhZGRpbmc6ICc0cHggMTBweCcsIGZvbnRTaXplOiAxMSwgY29sb3I6ICcjODg4JywgZm9udFdlaWdodDogNjAwLCBwb3NpdGlvbjogJ3N0aWNreScsIHRvcDogMCwgYmFja2dyb3VuZDogUEFQRVJfMiwgYm9yZGVyQm90dG9tOiBgMS41cHggc29saWQgJHtIQVRDSH1gIH07XG4gIGNvbnN0IHRkID0geyB0ZXh0QWxpZ246ICdyaWdodCcsIHBhZGRpbmc6ICczcHggMTBweCcsIGZvbnRTaXplOiAxMiwgZm9udFZhcmlhbnROdW1lcmljOiAndGFidWxhci1udW1zJywgd2hpdGVTcGFjZTogJ25vd3JhcCcgfTtcblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfSB9LFxuICAgIGFsbExvZ3MubGVuZ3RoID4gbG9ncy5sZW5ndGggJiYgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCwgbWFyZ2luQm90dG9tOiA0IH0gfSxcbiAgICAgIGDlhYjpoK0gJHtsb2dzLmxlbmd0aH0g6KGM44KS6KGo56S677yI5YWoICR7YWxsTG9ncy5sZW5ndGh9IOihjOOAguWFqOWIl+ODu+WFqOihjOOBr+OAjENTVuODgOOCpuODs+ODreODvOODie+8iOWFqOWIl++8ieOAjeOBp+WPluOCjOOBvuOBme+8iWApLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgZmxleDogMSwgbWluSGVpZ2h0OiAwLCBvdmVyZmxvdzogJ2F1dG8nLCBib3JkZXI6IGAxLjVweCBzb2xpZCAke0hBVENIfWAgfSB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3RhYmxlJywgeyBzdHlsZTogeyBib3JkZXJDb2xsYXBzZTogJ2NvbGxhcHNlJywgd2lkdGg6ICcxMDAlJyB9IH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCd0aGVhZCcsIG51bGwsXG4gICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3RyJywgbnVsbCwgLi4uY29scy5tYXAoKFtsYWJlbF0pID0+IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3RoJywgeyBrZXk6IGxhYmVsLCBzdHlsZTogdGggfSwgbGFiZWwpKSksXG4gICAgICApLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgndGJvZHknLCBudWxsLFxuICAgICAgICAuLi5sb2dzLm1hcCgobCwgaSkgPT4gUmVhY3QuY3JlYXRlRWxlbWVudCgndHInLCB7XG4gICAgICAgICAga2V5OiBsLmlkID8/IGksXG4gICAgICAgICAgc3R5bGU6IHsgYmFja2dyb3VuZDogaSAlIDIgPyBQQVBFUl8yIDogJ3RyYW5zcGFyZW50JyB9LFxuICAgICAgICB9LCAuLi5jb2xzLm1hcCgoW2xhYmVsLCBmbl0pID0+IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3RkJywgeyBrZXk6IGxhYmVsLCBzdHlsZTogdGQgfSwgZm4obCkpKSkpLFxuICAgICAgKSxcbiAgICApLFxuICAgICksXG4gICk7XG59XG5cbi8vIOmAsuihjOOBruODoeODg+OCu+ODvOOCuO+8iEdFVCAvYXBpL3YxL3Nlc3Npb25zL3tpZH0vbWVzc2FnZXPvvInjgILnrYnluYXjg7vntYzpgY7np5LjgaTjgY3jgIJXQVJOSU5HIOOBr+m7hOODu0VSUk9SIOOBr+i1pOOAglxuZnVuY3Rpb24gU2Vzc2lvbk1lc3NhZ2VzKHsgc2Vzc2lvbklkIH0pIHtcbiAgY29uc3QgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0IH0gPSBSZWFjdDtcbiAgY29uc3QgeyBJTkssIElOS19TT0ZULCBJTktfTVVURSwgSEFUQ0gsIFBBUEVSIH0gPSB3aW5kb3c7XG4gIGNvbnN0IFttc2dzLCBzZXRNc2dzXSA9IHVzZVN0YXRlKG51bGwpOyAgIC8vIG51bGwgPSDoqq3jgb/ovrzjgb/kuK1cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBsZXQgYWxpdmUgPSB0cnVlO1xuICAgIHNldE1zZ3MobnVsbCk7XG4gICAgZmV0Y2goYC9hcGkvdjEvc2Vzc2lvbnMvJHtzZXNzaW9uSWR9L21lc3NhZ2VzYClcbiAgICAgIC50aGVuKHIgPT4gKHIub2sgPyByLmpzb24oKSA6IFtdKSlcbiAgICAgIC50aGVuKGogPT4geyBpZiAoYWxpdmUpIHNldE1zZ3MoQXJyYXkuaXNBcnJheShqKSA/IGogOiBbXSk7IH0pXG4gICAgICAuY2F0Y2goKCkgPT4geyBpZiAoYWxpdmUpIHNldE1zZ3MoW10pOyB9KTtcbiAgICByZXR1cm4gKCkgPT4geyBhbGl2ZSA9IGZhbHNlOyB9O1xuICB9LCBbc2Vzc2lvbklkXSk7XG4gIGNvbnN0IGNvbG9yT2YgPSBsdiA9PiAobHYgPT09ICdFUlJPUicgfHwgbHYgPT09ICdDUklUSUNBTCcgPyAnI2YwNzA3MCcgOiBsdiA9PT0gJ1dBUk5JTkcnID8gJyNmMGM4NGEnIDogSU5LKTtcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZmxleDogMSwgbWluSGVpZ2h0OiAwIH0gfSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGZvbnRTaXplOiAxMywgZm9udFdlaWdodDogNzAwLCBtYXJnaW5Cb3R0b206IDQgfSB9LFxuICAgICAgJ+mAsuihjOOBruODoeODg+OCu+ODvOOCuCcsIG1zZ3MgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBzdHlsZTogeyBmb250V2VpZ2h0OiA0MDAsIGNvbG9yOiBJTktfU09GVCwgbWFyZ2luTGVmdDogOCB9IH0sIGAke21zZ3MubGVuZ3RofSDooYxgKSA6IG51bGwpLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgIHN0eWxlOiB7IGZsZXg6IDEsIG1pbkhlaWdodDogMCwgb3ZlcmZsb3dZOiAnYXV0bycsIGJvcmRlcjogYDFweCBzb2xpZCAke0hBVENIfWAsIGJvcmRlclJhZGl1czogMywgcGFkZGluZzogJzZweCAxMHB4JywgYmFja2dyb3VuZDogUEFQRVIsXG4gICAgICAgICAgICAgICBmb250RmFtaWx5OiAndWktbW9ub3NwYWNlLCBNZW5sbywgQ29uc29sYXMsIG1vbm9zcGFjZScsIGZvbnRTaXplOiAxMiwgbGluZUhlaWdodDogMS40NSB9LFxuICAgIH0sXG4gICAgICBtc2dzID09PSBudWxsXG4gICAgICAgID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBjb2xvcjogSU5LX01VVEUgfSB9LCAn6Kqt44G/6L6844G/5Lit4oCmJylcbiAgICAgICAgOiBtc2dzLmxlbmd0aCA9PT0gMFxuICAgICAgICAgID8gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBjb2xvcjogSU5LX01VVEUgfSB9LCAn44Oh44OD44K744O844K444Gv44GC44KK44G+44Gb44KTJylcbiAgICAgICAgICA6IG1zZ3MubWFwKG0gPT4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBrZXk6IG0uc2VxLCBzdHlsZTogeyB3aGl0ZVNwYWNlOiAncHJlLXdyYXAnLCB3b3JkQnJlYWs6ICdicmVhay1hbGwnLCBjb2xvcjogY29sb3JPZihtLmxldmVsKSB9IH0sXG4gICAgICAgICAgICAgIGBbJHtOdW1iZXIobS5lbGFwc2VkX3MpLnRvRml4ZWQoMSkucGFkU3RhcnQoNil9c10gJHttLm1lc3NhZ2V9YCkpLFxuICAgICksXG4gICk7XG59XG5cbndpbmRvdy5Mb2dzU2NyZWVuID0gTG9nc1NjcmVlbjtcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7MEJBQ0EsdUtBQUFBLENBQUEsRUFBQUMsQ0FBQSxFQUFBQyxDQUFBLHdCQUFBQyxNQUFBLEdBQUFBLE1BQUEsT0FBQUMsQ0FBQSxHQUFBRixDQUFBLENBQUFHLFFBQUEsa0JBQUFDLENBQUEsR0FBQUosQ0FBQSxDQUFBSyxXQUFBLDhCQUFBQyxFQUFBTixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFDLENBQUEsR0FBQUwsQ0FBQSxJQUFBQSxDQUFBLENBQUFNLFNBQUEsWUFBQUMsU0FBQSxHQUFBUCxDQUFBLEdBQUFPLFNBQUEsRUFBQUMsQ0FBQSxHQUFBQyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxDQUFBQyxTQUFBLFVBQUFLLG1CQUFBLENBQUFILENBQUEsdUJBQUFWLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFFLENBQUEsRUFBQUMsQ0FBQSxFQUFBRyxDQUFBLEVBQUFJLENBQUEsTUFBQUMsQ0FBQSxHQUFBWCxDQUFBLFFBQUFZLENBQUEsT0FBQUMsQ0FBQSxLQUFBRixDQUFBLEtBQUFiLENBQUEsS0FBQWdCLENBQUEsRUFBQXBCLENBQUEsRUFBQXFCLENBQUEsRUFBQUMsQ0FBQSxFQUFBTixDQUFBLEVBQUFNLENBQUEsQ0FBQUMsSUFBQSxDQUFBdkIsQ0FBQSxNQUFBc0IsQ0FBQSxXQUFBQSxFQUFBckIsQ0FBQSxFQUFBQyxDQUFBLFdBQUFNLENBQUEsR0FBQVAsQ0FBQSxFQUFBUSxDQUFBLE1BQUFHLENBQUEsR0FBQVosQ0FBQSxFQUFBbUIsQ0FBQSxDQUFBZixDQUFBLEdBQUFGLENBQUEsRUFBQW1CLENBQUEsZ0JBQUFDLEVBQUFwQixDQUFBLEVBQUFFLENBQUEsU0FBQUssQ0FBQSxHQUFBUCxDQUFBLEVBQUFVLENBQUEsR0FBQVIsQ0FBQSxFQUFBSCxDQUFBLE9BQUFpQixDQUFBLElBQUFGLENBQUEsS0FBQVYsQ0FBQSxJQUFBTCxDQUFBLEdBQUFnQixDQUFBLENBQUFPLE1BQUEsRUFBQXZCLENBQUEsVUFBQUssQ0FBQSxFQUFBRSxDQUFBLEdBQUFTLENBQUEsQ0FBQWhCLENBQUEsR0FBQXFCLENBQUEsR0FBQUgsQ0FBQSxDQUFBRixDQUFBLEVBQUFRLENBQUEsR0FBQWpCLENBQUEsS0FBQU4sQ0FBQSxRQUFBSSxDQUFBLEdBQUFtQixDQUFBLEtBQUFyQixDQUFBLE1BQUFRLENBQUEsR0FBQUosQ0FBQSxFQUFBQyxDQUFBLEdBQUFELENBQUEsWUFBQUMsQ0FBQSxXQUFBRCxDQUFBLE1BQUFBLENBQUEsTUFBQVIsQ0FBQSxJQUFBUSxDQUFBLE9BQUFjLENBQUEsTUFBQWhCLENBQUEsR0FBQUosQ0FBQSxRQUFBb0IsQ0FBQSxHQUFBZCxDQUFBLFFBQUFDLENBQUEsTUFBQVUsQ0FBQSxDQUFBQyxDQUFBLEdBQUFoQixDQUFBLEVBQUFlLENBQUEsQ0FBQWYsQ0FBQSxHQUFBSSxDQUFBLE9BQUFjLENBQUEsR0FBQUcsQ0FBQSxLQUFBbkIsQ0FBQSxHQUFBSixDQUFBLFFBQUFNLENBQUEsTUFBQUosQ0FBQSxJQUFBQSxDQUFBLEdBQUFxQixDQUFBLE1BQUFqQixDQUFBLE1BQUFOLENBQUEsRUFBQU0sQ0FBQSxNQUFBSixDQUFBLEVBQUFlLENBQUEsQ0FBQWYsQ0FBQSxHQUFBcUIsQ0FBQSxFQUFBaEIsQ0FBQSxjQUFBSCxDQUFBLElBQUFKLENBQUEsYUFBQW1CLENBQUEsUUFBQUgsQ0FBQSxPQUFBZCxDQUFBLHFCQUFBRSxDQUFBLEVBQUFXLENBQUEsRUFBQVEsQ0FBQSxRQUFBVCxDQUFBLFlBQUFVLFNBQUEsdUNBQUFSLENBQUEsVUFBQUQsQ0FBQSxJQUFBSyxDQUFBLENBQUFMLENBQUEsRUFBQVEsQ0FBQSxHQUFBaEIsQ0FBQSxHQUFBUSxDQUFBLEVBQUFMLENBQUEsR0FBQWEsQ0FBQSxHQUFBeEIsQ0FBQSxHQUFBUSxDQUFBLE9BQUFULENBQUEsR0FBQVksQ0FBQSxNQUFBTSxDQUFBLEtBQUFWLENBQUEsS0FBQUMsQ0FBQSxHQUFBQSxDQUFBLFFBQUFBLENBQUEsU0FBQVUsQ0FBQSxDQUFBZixDQUFBLFFBQUFrQixDQUFBLENBQUFiLENBQUEsRUFBQUcsQ0FBQSxLQUFBTyxDQUFBLENBQUFmLENBQUEsR0FBQVEsQ0FBQSxHQUFBTyxDQUFBLENBQUFDLENBQUEsR0FBQVIsQ0FBQSxhQUFBSSxDQUFBLE1BQUFSLENBQUEsUUFBQUMsQ0FBQSxLQUFBSCxDQUFBLFlBQUFMLENBQUEsR0FBQU8sQ0FBQSxDQUFBRixDQUFBLFdBQUFMLENBQUEsR0FBQUEsQ0FBQSxDQUFBMEIsSUFBQSxDQUFBbkIsQ0FBQSxFQUFBSSxDQUFBLFVBQUFjLFNBQUEsMkNBQUF6QixDQUFBLENBQUEyQixJQUFBLFNBQUEzQixDQUFBLEVBQUFXLENBQUEsR0FBQVgsQ0FBQSxDQUFBNEIsS0FBQSxFQUFBcEIsQ0FBQSxTQUFBQSxDQUFBLG9CQUFBQSxDQUFBLEtBQUFSLENBQUEsR0FBQU8sQ0FBQSxlQUFBUCxDQUFBLENBQUEwQixJQUFBLENBQUFuQixDQUFBLEdBQUFDLENBQUEsU0FBQUcsQ0FBQSxHQUFBYyxTQUFBLHVDQUFBcEIsQ0FBQSxnQkFBQUcsQ0FBQSxPQUFBRCxDQUFBLEdBQUFSLENBQUEsY0FBQUMsQ0FBQSxJQUFBaUIsQ0FBQSxHQUFBQyxDQUFBLENBQUFmLENBQUEsUUFBQVEsQ0FBQSxHQUFBVixDQUFBLENBQUF5QixJQUFBLENBQUF2QixDQUFBLEVBQUFlLENBQUEsT0FBQUUsQ0FBQSxrQkFBQXBCLENBQUEsSUFBQU8sQ0FBQSxHQUFBUixDQUFBLEVBQUFTLENBQUEsTUFBQUcsQ0FBQSxHQUFBWCxDQUFBLGNBQUFlLENBQUEsbUJBQUFhLEtBQUEsRUFBQTVCLENBQUEsRUFBQTJCLElBQUEsRUFBQVYsQ0FBQSxTQUFBaEIsQ0FBQSxFQUFBSSxDQUFBLEVBQUFFLENBQUEsUUFBQUksQ0FBQSxRQUFBUyxDQUFBLGdCQUFBVixVQUFBLGNBQUFtQixrQkFBQSxjQUFBQywyQkFBQSxLQUFBOUIsQ0FBQSxHQUFBWSxNQUFBLENBQUFtQixjQUFBLE1BQUF2QixDQUFBLE1BQUFMLENBQUEsSUFBQUgsQ0FBQSxDQUFBQSxDQUFBLElBQUFHLENBQUEsU0FBQVcsbUJBQUEsQ0FBQWQsQ0FBQSxPQUFBRyxDQUFBLGlDQUFBSCxDQUFBLEdBQUFXLENBQUEsR0FBQW1CLDBCQUFBLENBQUFyQixTQUFBLEdBQUFDLFNBQUEsQ0FBQUQsU0FBQSxHQUFBRyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxZQUFBTyxFQUFBaEIsQ0FBQSxXQUFBYSxNQUFBLENBQUFvQixjQUFBLEdBQUFwQixNQUFBLENBQUFvQixjQUFBLENBQUFqQyxDQUFBLEVBQUErQiwwQkFBQSxLQUFBL0IsQ0FBQSxDQUFBa0MsU0FBQSxHQUFBSCwwQkFBQSxFQUFBaEIsbUJBQUEsQ0FBQWYsQ0FBQSxFQUFBTSxDQUFBLHlCQUFBTixDQUFBLENBQUFVLFNBQUEsR0FBQUcsTUFBQSxDQUFBQyxNQUFBLENBQUFGLENBQUEsR0FBQVosQ0FBQSxXQUFBOEIsaUJBQUEsQ0FBQXBCLFNBQUEsR0FBQXFCLDBCQUFBLEVBQUFoQixtQkFBQSxDQUFBSCxDQUFBLGlCQUFBbUIsMEJBQUEsR0FBQWhCLG1CQUFBLENBQUFnQiwwQkFBQSxpQkFBQUQsaUJBQUEsR0FBQUEsaUJBQUEsQ0FBQUssV0FBQSx3QkFBQXBCLG1CQUFBLENBQUFnQiwwQkFBQSxFQUFBekIsQ0FBQSx3QkFBQVMsbUJBQUEsQ0FBQUgsQ0FBQSxHQUFBRyxtQkFBQSxDQUFBSCxDQUFBLEVBQUFOLENBQUEsZ0JBQUFTLG1CQUFBLENBQUFILENBQUEsRUFBQVIsQ0FBQSxpQ0FBQVcsbUJBQUEsQ0FBQUgsQ0FBQSw4REFBQXdCLFlBQUEsWUFBQUEsYUFBQSxhQUFBQyxDQUFBLEVBQUE3QixDQUFBLEVBQUE4QixDQUFBLEVBQUF0QixDQUFBO0FBQUEsU0FBQUQsb0JBQUFmLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFILENBQUEsUUFBQU8sQ0FBQSxHQUFBSyxNQUFBLENBQUEwQixjQUFBLFFBQUEvQixDQUFBLHVCQUFBUixDQUFBLElBQUFRLENBQUEsUUFBQU8sbUJBQUEsWUFBQXlCLG1CQUFBeEMsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsRUFBQUgsQ0FBQSxhQUFBSyxFQUFBSixDQUFBLEVBQUFFLENBQUEsSUFBQVcsbUJBQUEsQ0FBQWYsQ0FBQSxFQUFBRSxDQUFBLFlBQUFGLENBQUEsZ0JBQUF5QyxPQUFBLENBQUF2QyxDQUFBLEVBQUFFLENBQUEsRUFBQUosQ0FBQSxTQUFBRSxDQUFBLEdBQUFNLENBQUEsR0FBQUEsQ0FBQSxDQUFBUixDQUFBLEVBQUFFLENBQUEsSUFBQTJCLEtBQUEsRUFBQXpCLENBQUEsRUFBQXNDLFVBQUEsR0FBQXpDLENBQUEsRUFBQTBDLFlBQUEsR0FBQTFDLENBQUEsRUFBQTJDLFFBQUEsR0FBQTNDLENBQUEsTUFBQUQsQ0FBQSxDQUFBRSxDQUFBLElBQUFFLENBQUEsSUFBQUUsQ0FBQSxhQUFBQSxDQUFBLGNBQUFBLENBQUEsbUJBQUFTLG1CQUFBLENBQUFmLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFILENBQUE7QUFBQSxTQUFBNEMsbUJBQUEzQyxDQUFBLFdBQUE0QyxrQkFBQSxDQUFBNUMsQ0FBQSxLQUFBNkMsZ0JBQUEsQ0FBQTdDLENBQUEsS0FBQThDLDJCQUFBLENBQUE5QyxDQUFBLEtBQUErQyxrQkFBQTtBQUFBLFNBQUFBLG1CQUFBLGNBQUF2QixTQUFBO0FBQUEsU0FBQXFCLGlCQUFBN0MsQ0FBQSw4QkFBQUMsTUFBQSxZQUFBRCxDQUFBLENBQUFDLE1BQUEsQ0FBQUUsUUFBQSxhQUFBSCxDQUFBLHVCQUFBZ0QsS0FBQSxDQUFBQyxJQUFBLENBQUFqRCxDQUFBO0FBQUEsU0FBQTRDLG1CQUFBNUMsQ0FBQSxRQUFBZ0QsS0FBQSxDQUFBRSxPQUFBLENBQUFsRCxDQUFBLFVBQUFtRCxpQkFBQSxDQUFBbkQsQ0FBQTtBQUFBLFNBQUFvRCwyQkFBQXBELENBQUEsRUFBQUYsQ0FBQSxRQUFBQyxDQUFBLHlCQUFBRSxNQUFBLElBQUFELENBQUEsQ0FBQUMsTUFBQSxDQUFBRSxRQUFBLEtBQUFILENBQUEscUJBQUFELENBQUEsUUFBQWlELEtBQUEsQ0FBQUUsT0FBQSxDQUFBbEQsQ0FBQSxNQUFBRCxDQUFBLEdBQUErQywyQkFBQSxDQUFBOUMsQ0FBQSxNQUFBRixDQUFBLElBQUFFLENBQUEsdUJBQUFBLENBQUEsQ0FBQXNCLE1BQUEsSUFBQXZCLENBQUEsS0FBQUMsQ0FBQSxHQUFBRCxDQUFBLE9BQUFzRCxFQUFBLE1BQUFDLENBQUEsWUFBQUEsRUFBQSxlQUFBQyxDQUFBLEVBQUFELENBQUEsRUFBQXBELENBQUEsV0FBQUEsRUFBQSxXQUFBbUQsRUFBQSxJQUFBckQsQ0FBQSxDQUFBc0IsTUFBQSxLQUFBSSxJQUFBLFdBQUFBLElBQUEsTUFBQUMsS0FBQSxFQUFBM0IsQ0FBQSxDQUFBcUQsRUFBQSxVQUFBdkQsQ0FBQSxXQUFBQSxFQUFBRSxDQUFBLFVBQUFBLENBQUEsS0FBQWMsQ0FBQSxFQUFBd0MsQ0FBQSxnQkFBQTlCLFNBQUEsaUpBQUFwQixDQUFBLEVBQUFlLENBQUEsT0FBQVQsQ0FBQSxnQkFBQTZDLENBQUEsV0FBQUEsRUFBQSxJQUFBeEQsQ0FBQSxHQUFBQSxDQUFBLENBQUEwQixJQUFBLENBQUF6QixDQUFBLE1BQUFFLENBQUEsV0FBQUEsRUFBQSxRQUFBRixDQUFBLEdBQUFELENBQUEsQ0FBQXlELElBQUEsV0FBQXJDLENBQUEsR0FBQW5CLENBQUEsQ0FBQTBCLElBQUEsRUFBQTFCLENBQUEsS0FBQUYsQ0FBQSxXQUFBQSxFQUFBRSxDQUFBLElBQUFVLENBQUEsT0FBQU4sQ0FBQSxHQUFBSixDQUFBLEtBQUFjLENBQUEsV0FBQUEsRUFBQSxVQUFBSyxDQUFBLFlBQUFwQixDQUFBLGNBQUFBLENBQUEsOEJBQUFXLENBQUEsUUFBQU4sQ0FBQTtBQUFBLFNBQUFxRCxtQkFBQXZELENBQUEsRUFBQUgsQ0FBQSxFQUFBRCxDQUFBLEVBQUFFLENBQUEsRUFBQUksQ0FBQSxFQUFBZSxDQUFBLEVBQUFaLENBQUEsY0FBQUQsQ0FBQSxHQUFBSixDQUFBLENBQUFpQixDQUFBLEVBQUFaLENBQUEsR0FBQUcsQ0FBQSxHQUFBSixDQUFBLENBQUFxQixLQUFBLFdBQUF6QixDQUFBLGdCQUFBSixDQUFBLENBQUFJLENBQUEsS0FBQUksQ0FBQSxDQUFBb0IsSUFBQSxHQUFBM0IsQ0FBQSxDQUFBVyxDQUFBLElBQUFnRCxPQUFBLENBQUFDLE9BQUEsQ0FBQWpELENBQUEsRUFBQWtELElBQUEsQ0FBQTVELENBQUEsRUFBQUksQ0FBQTtBQUFBLFNBQUF5RCxrQkFBQTNELENBQUEsNkJBQUFILENBQUEsU0FBQUQsQ0FBQSxHQUFBZ0UsU0FBQSxhQUFBSixPQUFBLFdBQUExRCxDQUFBLEVBQUFJLENBQUEsUUFBQWUsQ0FBQSxHQUFBakIsQ0FBQSxDQUFBNkQsS0FBQSxDQUFBaEUsQ0FBQSxFQUFBRCxDQUFBLFlBQUFrRSxNQUFBOUQsQ0FBQSxJQUFBdUQsa0JBQUEsQ0FBQXRDLENBQUEsRUFBQW5CLENBQUEsRUFBQUksQ0FBQSxFQUFBNEQsS0FBQSxFQUFBQyxNQUFBLFVBQUEvRCxDQUFBLGNBQUErRCxPQUFBL0QsQ0FBQSxJQUFBdUQsa0JBQUEsQ0FBQXRDLENBQUEsRUFBQW5CLENBQUEsRUFBQUksQ0FBQSxFQUFBNEQsS0FBQSxFQUFBQyxNQUFBLFdBQUEvRCxDQUFBLEtBQUE4RCxLQUFBO0FBQUEsU0FBQUUsZUFBQWxFLENBQUEsRUFBQUYsQ0FBQSxXQUFBcUUsZUFBQSxDQUFBbkUsQ0FBQSxLQUFBb0UscUJBQUEsQ0FBQXBFLENBQUEsRUFBQUYsQ0FBQSxLQUFBZ0QsMkJBQUEsQ0FBQTlDLENBQUEsRUFBQUYsQ0FBQSxLQUFBdUUsZ0JBQUE7QUFBQSxTQUFBQSxpQkFBQSxjQUFBN0MsU0FBQTtBQUFBLFNBQUFzQiw0QkFBQTlDLENBQUEsRUFBQW1CLENBQUEsUUFBQW5CLENBQUEsMkJBQUFBLENBQUEsU0FBQW1ELGlCQUFBLENBQUFuRCxDQUFBLEVBQUFtQixDQUFBLE9BQUFwQixDQUFBLE1BQUF1RSxRQUFBLENBQUE3QyxJQUFBLENBQUF6QixDQUFBLEVBQUF1RSxLQUFBLDZCQUFBeEUsQ0FBQSxJQUFBQyxDQUFBLENBQUF3RSxXQUFBLEtBQUF6RSxDQUFBLEdBQUFDLENBQUEsQ0FBQXdFLFdBQUEsQ0FBQUMsSUFBQSxhQUFBMUUsQ0FBQSxjQUFBQSxDQUFBLEdBQUFpRCxLQUFBLENBQUFDLElBQUEsQ0FBQWpELENBQUEsb0JBQUFELENBQUEsK0NBQUEyRSxJQUFBLENBQUEzRSxDQUFBLElBQUFvRCxpQkFBQSxDQUFBbkQsQ0FBQSxFQUFBbUIsQ0FBQTtBQUFBLFNBQUFnQyxrQkFBQW5ELENBQUEsRUFBQW1CLENBQUEsYUFBQUEsQ0FBQSxJQUFBQSxDQUFBLEdBQUFuQixDQUFBLENBQUFzQixNQUFBLE1BQUFILENBQUEsR0FBQW5CLENBQUEsQ0FBQXNCLE1BQUEsWUFBQXhCLENBQUEsTUFBQUksQ0FBQSxHQUFBOEMsS0FBQSxDQUFBN0IsQ0FBQSxHQUFBckIsQ0FBQSxHQUFBcUIsQ0FBQSxFQUFBckIsQ0FBQSxJQUFBSSxDQUFBLENBQUFKLENBQUEsSUFBQUUsQ0FBQSxDQUFBRixDQUFBLFVBQUFJLENBQUE7QUFBQSxTQUFBa0Usc0JBQUFwRSxDQUFBLEVBQUF1QixDQUFBLFFBQUF4QixDQUFBLFdBQUFDLENBQUEsZ0NBQUFDLE1BQUEsSUFBQUQsQ0FBQSxDQUFBQyxNQUFBLENBQUFFLFFBQUEsS0FBQUgsQ0FBQSw0QkFBQUQsQ0FBQSxRQUFBRCxDQUFBLEVBQUFJLENBQUEsRUFBQUksQ0FBQSxFQUFBSSxDQUFBLEVBQUFTLENBQUEsT0FBQUwsQ0FBQSxPQUFBVixDQUFBLGlCQUFBRSxDQUFBLElBQUFQLENBQUEsR0FBQUEsQ0FBQSxDQUFBMEIsSUFBQSxDQUFBekIsQ0FBQSxHQUFBd0QsSUFBQSxRQUFBakMsQ0FBQSxRQUFBWixNQUFBLENBQUFaLENBQUEsTUFBQUEsQ0FBQSxVQUFBZSxDQUFBLHVCQUFBQSxDQUFBLElBQUFoQixDQUFBLEdBQUFRLENBQUEsQ0FBQW1CLElBQUEsQ0FBQTFCLENBQUEsR0FBQTJCLElBQUEsTUFBQVAsQ0FBQSxDQUFBd0QsSUFBQSxDQUFBN0UsQ0FBQSxDQUFBNkIsS0FBQSxHQUFBUixDQUFBLENBQUFHLE1BQUEsS0FBQUMsQ0FBQSxHQUFBVCxDQUFBLGlCQUFBZCxDQUFBLElBQUFJLENBQUEsT0FBQUYsQ0FBQSxHQUFBRixDQUFBLHlCQUFBYyxDQUFBLFlBQUFmLENBQUEsZUFBQVcsQ0FBQSxHQUFBWCxDQUFBLGNBQUFZLE1BQUEsQ0FBQUQsQ0FBQSxNQUFBQSxDQUFBLDJCQUFBTixDQUFBLFFBQUFGLENBQUEsYUFBQWlCLENBQUE7QUFBQSxTQUFBZ0QsZ0JBQUFuRSxDQUFBLFFBQUFnRCxLQUFBLENBQUFFLE9BQUEsQ0FBQWxELENBQUEsVUFBQUEsQ0FBQTtBQURBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsSUFBTTRFLGNBQWMsR0FBRztFQUNyQkMsSUFBSSxFQUFFLE1BQU07RUFDWkMsUUFBUSxFQUFFLE1BQU07RUFDaEJDLE1BQU0sRUFBRSxNQUFNO0VBQ2RDLE1BQU0sRUFBRTtBQUNWLENBQUM7QUFFRCxJQUFNQyxvQkFBb0IsR0FBRztFQUMzQkMsT0FBTyxFQUFFLEtBQUs7RUFDZEMsU0FBUyxFQUFFLElBQUk7RUFDZkMsS0FBSyxFQUFFLEtBQUs7RUFDWkMsU0FBUyxFQUFFLE1BQU07RUFDakJDLE9BQU8sRUFBRSxJQUFJO0VBQ2JDLE9BQU8sRUFBRTtBQUNYLENBQUM7QUFFRCxJQUFNQyxrQkFBa0IsR0FBR1Asb0JBQW9CO0FBRS9DLFNBQVNRLFdBQVdBLENBQUNDLE1BQU0sRUFBRTtFQUMzQixJQUFJQSxNQUFNLEtBQUssV0FBVyxJQUFJQSxNQUFNLEtBQUssT0FBTyxFQUFFLE9BQU8sU0FBUztFQUNsRSxJQUFJQSxNQUFNLEtBQUssU0FBUyxFQUFFLE9BQU8sU0FBUztFQUMxQyxPQUFPLE1BQU07QUFDZjtBQUVBLElBQU1DLE9BQU8sR0FBRyxNQUFNO0VBQUVDLE9BQU8sR0FBRyxTQUFTO0VBQUVDLE9BQU8sR0FBRyxTQUFTO0VBQUVDLE9BQU8sR0FBRyxTQUFTO0FBRXJGLFNBQVNDLGNBQWNBLENBQUNDLFNBQVMsRUFBRUMsT0FBTyxFQUFFO0VBQzFDLElBQUksQ0FBQ0EsT0FBTyxFQUFFLE9BQU8sS0FBSztFQUMxQixJQUFNQyxJQUFJLEdBQUdDLElBQUksQ0FBQ0MsS0FBSyxDQUFDLENBQUMsSUFBSUMsSUFBSSxDQUFDSixPQUFPLENBQUMsR0FBRyxJQUFJSSxJQUFJLENBQUNMLFNBQVMsQ0FBQyxJQUFJLElBQUksQ0FBQztFQUN6RSxVQUFBTSxNQUFBLENBQVVILElBQUksQ0FBQ0ksS0FBSyxDQUFDTCxJQUFJLEdBQUcsRUFBRSxDQUFDLGNBQUFJLE1BQUEsQ0FBTUosSUFBSSxHQUFHLEVBQUU7QUFDaEQ7QUFFQSxTQUFTTSxZQUFZQSxDQUFDakQsQ0FBQyxFQUFFa0QsU0FBUyxFQUFFO0VBQUEsSUFBQUMsSUFBQSxFQUFBQyxLQUFBLEVBQUFDLHFCQUFBLEVBQUFDLEtBQUEsRUFBQUMsZUFBQTtFQUNsQztFQUNBLElBQU1DLFFBQVEsSUFBQUwsSUFBQSxJQUFBQyxLQUFBLEdBQUlwRCxDQUFDLENBQUN5RCxPQUFPLElBQUlQLFNBQVMsR0FBR0EsU0FBUyxDQUFDbEQsQ0FBQyxDQUFDeUQsT0FBTyxDQUFDLEdBQUcsSUFBSSxjQUFBTCxLQUFBLGNBQUFBLEtBQUEsR0FBS3BELENBQUMsQ0FBQzBELGFBQWEsY0FBQVAsSUFBQSxjQUFBQSxJQUFBLEdBQUksSUFBSTtFQUNsRyxJQUFNUSxJQUFJLElBQUFOLHFCQUFBLEdBQUdoQyxjQUFjLENBQUNyQixDQUFDLENBQUM0RCxRQUFRLENBQUMsY0FBQVAscUJBQUEsY0FBQUEscUJBQUEsR0FBSXJELENBQUMsQ0FBQzRELFFBQVE7RUFDckQ7RUFDQSxJQUFNQyxPQUFPLElBQUFQLEtBQUEsSUFBQUMsZUFBQSxHQUFHdkQsQ0FBQyxDQUFDOEQsWUFBWSxjQUFBUCxlQUFBLGNBQUFBLGVBQUEsR0FBSXZELENBQUMsQ0FBQytELFVBQVUsY0FBQVQsS0FBQSxjQUFBQSxLQUFBLEdBQUksSUFBSTtFQUN0RCxVQUFBUCxNQUFBLENBQVVjLE9BQU8sTUFBQWQsTUFBQSxDQUFNYyxPQUFPLGNBQU0sRUFBRSxFQUFBZCxNQUFBLENBQUdZLElBQUksRUFBQVosTUFBQSxDQUFHUyxRQUFRLFlBQUFULE1BQUEsQ0FBT1MsUUFBUSxJQUFLLEVBQUUsWUFBQVQsTUFBQSxDQUFJLElBQUlELElBQUksQ0FBQzlDLENBQUMsQ0FBQ2dFLFVBQVUsQ0FBQyxDQUFDQyxjQUFjLENBQUMsT0FBTyxDQUFDO0FBQ2xJO0FBRUEsU0FBU0MsVUFBVUEsQ0FBQSxFQUFHO0VBQ3BCLElBQUFDLE1BQUEsR0FBNENDLEtBQUs7SUFBekNDLFFBQVEsR0FBQUYsTUFBQSxDQUFSRSxRQUFRO0lBQUVDLFNBQVMsR0FBQUgsTUFBQSxDQUFURyxTQUFTO0lBQUVDLFVBQVUsR0FBQUosTUFBQSxDQUFWSSxVQUFVO0VBQ3ZDLElBQUFDLFdBQUEsR0FBcUJELFVBQVUsQ0FBQ0UsTUFBTSxDQUFDQyxVQUFVLENBQUM7SUFBMUNDLFFBQVEsR0FBQUgsV0FBQSxDQUFSRyxRQUFRO0VBQ2hCLElBQUFDLE9BQUEsR0FBc0NILE1BQU07SUFBcENJLElBQUksR0FBQUQsT0FBQSxDQUFKQyxJQUFJO0lBQUVDLEdBQUcsR0FBQUYsT0FBQSxDQUFIRSxHQUFHO0lBQUVDLE9BQU8sR0FBQUgsT0FBQSxDQUFQRyxPQUFPO0lBQUVDLEtBQUssR0FBQUosT0FBQSxDQUFMSSxLQUFLO0VBRWpDLElBQUFDLFNBQUEsR0FBZ0NaLFFBQVEsQ0FBQyxFQUFFLENBQUM7SUFBQWEsVUFBQSxHQUFBdkUsY0FBQSxDQUFBc0UsU0FBQTtJQUFyQ0UsUUFBUSxHQUFBRCxVQUFBO0lBQUVFLFdBQVcsR0FBQUYsVUFBQTtFQUM1QixJQUFBRyxVQUFBLEdBQTRCaEIsUUFBUSxDQUFDLEVBQUUsQ0FBQztJQUFBaUIsVUFBQSxHQUFBM0UsY0FBQSxDQUFBMEUsVUFBQTtJQUFqQ0UsTUFBTSxHQUFBRCxVQUFBO0lBQUVFLFNBQVMsR0FBQUYsVUFBQTtFQUN4QixJQUFBRyxVQUFBLEdBQWtDcEIsUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQUFxQixVQUFBLEdBQUEvRSxjQUFBLENBQUE4RSxVQUFBO0lBQXZDdkMsU0FBUyxHQUFBd0MsVUFBQTtJQUFFQyxZQUFZLEdBQUFELFVBQUE7RUFDOUI7RUFDQSxJQUFNRSxhQUFhLEdBQUd4QixLQUFLLENBQUN5QixNQUFNLENBQUMsSUFBSSxDQUFDO0VBQ3hDLElBQUFDLFVBQUEsR0FBZ0N6QixRQUFRLENBQUMsWUFBTTtNQUFJO01BQ2pELElBQUk7UUFDRixJQUFNMEIsRUFBRSxHQUFHQyxZQUFZLENBQUNDLE9BQU8sQ0FBQyx1QkFBdUIsQ0FBQztRQUN4RCxJQUFJRixFQUFFLEVBQUU7VUFBRUMsWUFBWSxDQUFDRSxVQUFVLENBQUMsdUJBQXVCLENBQUM7VUFBRU4sYUFBYSxDQUFDTyxPQUFPLEdBQUdKLEVBQUU7VUFBRSxPQUFPO1lBQUVLLElBQUksRUFBRSxTQUFTO1lBQUVMLEVBQUUsRUFBRkE7VUFBRyxDQUFDO1FBQUU7TUFDMUgsQ0FBQyxDQUFDLE9BQU94SixDQUFDLEVBQUUsQ0FBRTtNQUNkLE9BQU8sSUFBSTtJQUNiLENBQUMsQ0FBQztJQUFBOEosVUFBQSxHQUFBMUYsY0FBQSxDQUFBbUYsVUFBQTtJQU5LUSxRQUFRLEdBQUFELFVBQUE7SUFBRUUsV0FBVyxHQUFBRixVQUFBO0VBTzVCLElBQUFHLFVBQUEsR0FBOENuQyxRQUFRLENBQUMsSUFBSSxDQUFDO0lBQUFvQyxVQUFBLEdBQUE5RixjQUFBLENBQUE2RixVQUFBO0lBQXJERSxlQUFlLEdBQUFELFVBQUE7SUFBRUUsa0JBQWtCLEdBQUFGLFVBQUE7RUFFMUNuQyxTQUFTLENBQUMsWUFBTTtJQUFFc0MsWUFBWSxDQUFDLENBQUM7RUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDO0VBQUMsU0FFMUJBLFlBQVlBLENBQUE7SUFBQSxPQUFBQyxhQUFBLENBQUFyRyxLQUFBLE9BQUFELFNBQUE7RUFBQSxFQW9CM0I7RUFDQTtFQUFBLFNBQUFzRyxjQUFBO0lBQUFBLGFBQUEsR0FBQXZHLGlCQUFBLGNBQUEzQixZQUFBLEdBQUFFLENBQUEsQ0FyQkEsU0FBQWlJLFFBQUE7TUFBQSxJQUFBQyxrQkFBQSxFQUFBQyxtQkFBQSxFQUFBQyxRQUFBLEVBQUFDLFNBQUEsRUFBQUMsUUFBQSxFQUFBQyxNQUFBLEVBQUF2SSxDQUFBLEVBQUF3SSxVQUFBLEVBQUFDLE1BQUEsRUFBQUMsRUFBQTtNQUFBLE9BQUE1SSxZQUFBLEdBQUFDLENBQUEsV0FBQTRJLFFBQUE7UUFBQSxrQkFBQUEsUUFBQSxDQUFBN0ssQ0FBQTtVQUFBO1lBQUE2SyxRQUFBLENBQUE3SyxDQUFBO1lBQUEsT0FDZ0R3RCxPQUFPLENBQUNzSCxHQUFHLENBQUMsQ0FDeEQ5QyxRQUFRLENBQUMsS0FBSyxFQUFFLG1CQUFtQixDQUFDLEVBQ3BDQSxRQUFRLENBQUMsS0FBSyxFQUFFLHlCQUF5QixDQUFDLEVBQzFDQSxRQUFRLENBQUMsS0FBSyxFQUFFLGdCQUFnQixDQUFDLENBQ2xDLENBQUM7VUFBQTtZQUFBb0Msa0JBQUEsR0FBQVMsUUFBQSxDQUFBN0osQ0FBQTtZQUFBcUosbUJBQUEsR0FBQXJHLGNBQUEsQ0FBQW9HLGtCQUFBO1lBSktFLFFBQVEsR0FBQUQsbUJBQUE7WUFBRUUsU0FBUyxHQUFBRixtQkFBQTtZQUFFRyxRQUFRLEdBQUFILG1CQUFBO1lBS3BDLElBQUlDLFFBQVEsRUFBRTtjQUNaN0IsV0FBVyxDQUFDNkIsUUFBUSxDQUFDO2NBQ3JCO2NBQ01HLE1BQU0sR0FBR3hCLGFBQWEsQ0FBQ08sT0FBTyxHQUFHYyxRQUFRLENBQUNTLElBQUksQ0FBQyxVQUFBQyxDQUFDO2dCQUFBLE9BQUlBLENBQUMsQ0FBQzVCLEVBQUUsS0FBS0gsYUFBYSxDQUFDTyxPQUFPO2NBQUEsRUFBQyxHQUFHLElBQUk7Y0FDaEcsSUFBSWlCLE1BQU0sS0FBS0EsTUFBTSxDQUFDUSxRQUFRLElBQUlSLE1BQU0sQ0FBQ1MsZUFBZSxDQUFDLEVBQUVsQixrQkFBa0IsQ0FBQ1MsTUFBTSxDQUFDUSxRQUFRLElBQUlSLE1BQU0sQ0FBQ1MsZUFBZSxDQUFDO1lBQzFIO1lBQ0EsSUFBSVgsU0FBUyxFQUFFMUIsU0FBUyxDQUFDMEIsU0FBUyxDQUFDO1lBQ25DLElBQUl6SCxLQUFLLENBQUNFLE9BQU8sQ0FBQ3dILFFBQVEsQ0FBQyxFQUFFO2NBQ3JCdEksQ0FBQyxHQUFHLENBQUMsQ0FBQztjQUFBd0ksVUFBQSxHQUFBeEgsMEJBQUEsQ0FDS3NILFFBQVE7Y0FBQTtnQkFBekIsS0FBQUUsVUFBQSxDQUFBckgsQ0FBQSxNQUFBc0gsTUFBQSxHQUFBRCxVQUFBLENBQUExSyxDQUFBLElBQUF3QixJQUFBLEdBQTJCO2tCQUFoQm9KLEVBQUUsR0FBQUQsTUFBQSxDQUFBbEosS0FBQTtrQkFBY1MsQ0FBQyxDQUFDMEksRUFBRSxDQUFDeEIsRUFBRSxDQUFDLEdBQUd3QixFQUFFLENBQUNyRyxJQUFJO2dCQUFBO2NBQUMsU0FBQTRHLEdBQUE7Z0JBQUFULFVBQUEsQ0FBQTlLLENBQUEsQ0FBQXVMLEdBQUE7Y0FBQTtnQkFBQVQsVUFBQSxDQUFBOUosQ0FBQTtjQUFBO2NBQzlDb0ksWUFBWSxDQUFDOUcsQ0FBQyxDQUFDO1lBQ2pCO1VBQUM7WUFBQSxPQUFBMkksUUFBQSxDQUFBNUosQ0FBQTtRQUFBO01BQUEsR0FBQWtKLE9BQUE7SUFBQSxDQUNGO0lBQUEsT0FBQUQsYUFBQSxDQUFBckcsS0FBQSxPQUFBRCxTQUFBO0VBQUE7RUFJRCxJQUFNd0gsY0FBYyxHQUFHLENBQUMsQ0FBQztFQUN6QixJQUFNQyxZQUFZLEdBQUcsRUFBRTtFQUFDLElBQUFDLFNBQUEsR0FBQXBJLDBCQUFBLENBQ1JzRixRQUFRO0lBQUErQyxLQUFBO0VBQUE7SUFBeEIsS0FBQUQsU0FBQSxDQUFBakksQ0FBQSxNQUFBa0ksS0FBQSxHQUFBRCxTQUFBLENBQUF0TCxDQUFBLElBQUF3QixJQUFBLEdBQTBCO01BQUEsSUFBQWdLLFdBQUEsRUFBQUMscUJBQUEsRUFBQUMsa0JBQUEsRUFBQUMscUJBQUE7TUFBQSxJQUFmdEksQ0FBQyxHQUFBa0ksS0FBQSxDQUFBOUosS0FBQTtNQUNWLElBQUk0QixDQUFDLENBQUM0SCxRQUFRLEVBQUUsRUFBQVEscUJBQUEsR0FBQ0wsY0FBYyxDQUFBSSxXQUFBLEdBQUNuSSxDQUFDLENBQUM0SCxRQUFRLENBQUMsY0FBQVEscUJBQUEsY0FBQUEscUJBQUEsR0FBMUJMLGNBQWMsQ0FBQUksV0FBQSxDQUFZLEdBQUssRUFBRSxFQUFFL0csSUFBSSxDQUFDcEIsQ0FBQyxDQUFDLENBQUMsS0FDdkQsSUFBSUEsQ0FBQyxDQUFDNkgsZUFBZSxFQUFFLEVBQUFTLHFCQUFBLEdBQUNQLGNBQWMsQ0FBQU0sa0JBQUEsR0FBQ3JJLENBQUMsQ0FBQzZILGVBQWUsQ0FBQyxjQUFBUyxxQkFBQSxjQUFBQSxxQkFBQSxHQUFqQ1AsY0FBYyxDQUFBTSxrQkFBQSxDQUFtQixHQUFLLEVBQUUsRUFBRWpILElBQUksQ0FBQ3BCLENBQUMsQ0FBQyxDQUFDLEtBQzFFZ0ksWUFBWSxDQUFDNUcsSUFBSSxDQUFDcEIsQ0FBQyxDQUFDO0lBQzNCO0VBQUMsU0FBQThILEdBQUE7SUFBQUcsU0FBQSxDQUFBMUwsQ0FBQSxDQUFBdUwsR0FBQTtFQUFBO0lBQUFHLFNBQUEsQ0FBQTFLLENBQUE7RUFBQTtFQUNELFNBQUFnTCxFQUFBLE1BQUFDLGNBQUEsR0FBc0JwTCxNQUFNLENBQUNxTCxNQUFNLENBQUNWLGNBQWMsQ0FBQyxFQUFBUSxFQUFBLEdBQUFDLGNBQUEsQ0FBQXpLLE1BQUEsRUFBQXdLLEVBQUEsSUFBRTtJQUFoRCxJQUFNRyxPQUFPLEdBQUFGLGNBQUEsQ0FBQUQsRUFBQTtJQUNoQkcsT0FBTyxDQUFDQyxJQUFJLENBQUMsVUFBQy9LLENBQUMsRUFBRWdMLENBQUM7TUFBQSxPQUFLLElBQUk5RixJQUFJLENBQUNsRixDQUFDLENBQUNvRyxVQUFVLENBQUMsR0FBRyxJQUFJbEIsSUFBSSxDQUFDOEYsQ0FBQyxDQUFDNUUsVUFBVSxDQUFDO0lBQUEsRUFBQztFQUN6RTtFQUNBLElBQU02RSxTQUFTLEdBQUcsRUFBRTtFQUFDLElBQUFDLFVBQUEsR0FBQWpKLDBCQUFBLENBQ0xzRixRQUFRO0lBQUE0RCxNQUFBO0VBQUE7SUFBQSxJQUFBQyxLQUFBLFlBQUFBLE1BQUEsRUFBRTtNQUFBLElBQUFDLGdCQUFBLEVBQUFDLGVBQUEsRUFBQUMsUUFBQTtNQUFBLElBQWZuSixDQUFDLEdBQUErSSxNQUFBLENBQUEzSyxLQUFBO01BQ1YsSUFBSTRCLENBQUMsQ0FBQzRILFFBQVEsSUFBSSxDQUFDNUgsQ0FBQyxDQUFDNkgsZUFBZSxJQUFJZ0IsU0FBUyxDQUFDTyxJQUFJLENBQUMsVUFBQUMsQ0FBQztRQUFBLE9BQUlBLENBQUMsQ0FBQ3RELEVBQUUsS0FBSy9GLENBQUMsQ0FBQzZILGVBQWU7TUFBQSxFQUFDO01BQ3ZGLElBQU15QixFQUFFLEdBQUd2QixjQUFjLENBQUMvSCxDQUFDLENBQUM2SCxlQUFlLENBQUM7TUFDNUMsSUFBTTBCLEdBQUcsR0FBR0QsRUFBRSxDQUFDNUIsSUFBSSxDQUFDLFVBQUE3SSxDQUFDO1FBQUEsT0FBSUEsQ0FBQyxDQUFDc0QsTUFBTSxLQUFLLFdBQVcsSUFBSXRELENBQUMsQ0FBQ3NELE1BQU0sS0FBSyxPQUFPO01BQUEsRUFBQztNQUMxRTBHLFNBQVMsQ0FBQ3pILElBQUksQ0FBQztRQUNiMkUsRUFBRSxFQUFFL0YsQ0FBQyxDQUFDNkgsZUFBZTtRQUFFMkIsVUFBVSxFQUFFLElBQUk7UUFBRXRJLElBQUksR0FBQStILGdCQUFBLEdBQUVqSixDQUFDLENBQUN5SixhQUFhLGNBQUFSLGdCQUFBLGNBQUFBLGdCQUFBLEdBQUksRUFBRTtRQUNwRWpGLFVBQVUsRUFBRXNGLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQ3RGLFVBQVU7UUFDNUIwRixRQUFRLEVBQUVKLEVBQUUsQ0FBQ0YsSUFBSSxDQUFDLFVBQUF2SyxDQUFDO1VBQUEsT0FBSSxDQUFDQSxDQUFDLENBQUM2SyxRQUFRO1FBQUEsRUFBQyxHQUFHLElBQUksR0FBR0osRUFBRSxDQUFDSyxNQUFNLENBQUMsVUFBQy9MLENBQUMsRUFBRWlCLENBQUM7VUFBQSxPQUFNLElBQUlpRSxJQUFJLENBQUNqRSxDQUFDLENBQUM2SyxRQUFRLENBQUMsR0FBRyxJQUFJNUcsSUFBSSxDQUFDbEYsQ0FBQyxDQUFDLEdBQUdpQixDQUFDLENBQUM2SyxRQUFRLEdBQUc5TCxDQUFDO1FBQUEsQ0FBQyxFQUFFMEwsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDSSxRQUFRLENBQUM7UUFDdkl2SCxNQUFNLEVBQUVvSCxHQUFHLEdBQUdBLEdBQUcsQ0FBQ3BILE1BQU0sSUFBQStHLGVBQUEsSUFBQUMsUUFBQSxHQUFJRyxFQUFFLENBQUM1QixJQUFJLENBQUMsVUFBQTdJLENBQUM7VUFBQSxPQUFJQSxDQUFDLENBQUNzRCxNQUFNLEtBQUssU0FBUztRQUFBLEVBQUMsY0FBQWdILFFBQUEsdUJBQXBDQSxRQUFBLENBQXNDaEgsTUFBTSxjQUFBK0csZUFBQSxjQUFBQSxlQUFBLEdBQUlJLEVBQUUsQ0FBQ0EsRUFBRSxDQUFDdkwsTUFBTSxHQUFHLENBQUMsQ0FBQyxDQUFDb0UsTUFBTztRQUNyR3lILGFBQWEsRUFBRU4sRUFBRSxDQUFDdkw7TUFDcEIsQ0FBQyxDQUFDO0lBQ0osQ0FBQztJQVhELEtBQUErSyxVQUFBLENBQUE5SSxDQUFBLE1BQUErSSxNQUFBLEdBQUFELFVBQUEsQ0FBQW5NLENBQUEsSUFBQXdCLElBQUE7TUFBQSxJQUFBNkssS0FBQSxJQUMyRjtJQUFTO0VBVW5HLFNBQUFsQixHQUFBO0lBQUFnQixVQUFBLENBQUF2TSxDQUFBLENBQUF1TCxHQUFBO0VBQUE7SUFBQWdCLFVBQUEsQ0FBQXZMLENBQUE7RUFBQTtFQUNELElBQU1zTSxLQUFLLEdBQUcsR0FBQTlHLE1BQUEsQ0FBQTNELGtCQUFBLENBQ1Q0SSxZQUFZLENBQUM4QixHQUFHLENBQUMsVUFBQTlKLENBQUM7SUFBQSxPQUFLO01BQUVvRyxJQUFJLEVBQUUsU0FBUztNQUFFM0QsU0FBUyxFQUFFekMsQ0FBQyxDQUFDZ0UsVUFBVTtNQUFFK0YsT0FBTyxFQUFFL0o7SUFBRSxDQUFDO0VBQUEsQ0FBQyxDQUFDLEdBQUFaLGtCQUFBLENBQ2pGLEdBQUEyRCxNQUFBLENBQUEzRCxrQkFBQSxDQUFJbUcsTUFBTSxHQUFLc0QsU0FBUyxFQUFFaUIsR0FBRyxDQUFDLFVBQUE5TSxDQUFDO0lBQUEsT0FBSztNQUFFb0osSUFBSSxFQUFFLE9BQU87TUFBRTNELFNBQVMsRUFBRXpGLENBQUMsQ0FBQ2dILFVBQVU7TUFBRWdHLEtBQUssRUFBRWhOLENBQUM7TUFBRTBMLE9BQU8sRUFBRVgsY0FBYyxDQUFDL0ssQ0FBQyxDQUFDK0ksRUFBRSxDQUFDLElBQUk7SUFBRyxDQUFDO0VBQUEsQ0FBQyxDQUFDLEdBQ2xJNEMsSUFBSSxDQUFDLFVBQUMvSyxDQUFDLEVBQUVnTCxDQUFDO0lBQUEsT0FBSyxJQUFJOUYsSUFBSSxDQUFDOEYsQ0FBQyxDQUFDbkcsU0FBUyxDQUFDLEdBQUcsSUFBSUssSUFBSSxDQUFDbEYsQ0FBQyxDQUFDNkUsU0FBUyxDQUFDO0VBQUEsRUFBQzs7RUFFL0Q7RUFDQSxJQUFNd0gsT0FBTyxHQUFHN0YsS0FBSyxDQUFDeUIsTUFBTSxDQUFDLElBQUksQ0FBQztFQUNsQyxJQUFNcUUsV0FBVyxHQUFHOUYsS0FBSyxDQUFDeUIsTUFBTSxDQUFDLEtBQUssQ0FBQztFQUN2Q3ZCLFNBQVMsQ0FBQyxZQUFNO0lBQ2QsSUFBSTRGLFdBQVcsQ0FBQy9ELE9BQU8sSUFBSSxDQUFDUCxhQUFhLENBQUNPLE9BQU8sSUFBSSxDQUFDOEQsT0FBTyxDQUFDOUQsT0FBTyxFQUFFO0lBQ3ZFLElBQU1nRSxFQUFFLEdBQUdGLE9BQU8sQ0FBQzlELE9BQU8sQ0FBQ2lFLGFBQWEsdUJBQUFySCxNQUFBLENBQXNCNkMsYUFBYSxDQUFDTyxPQUFPLFFBQUksQ0FBQztJQUN4RixJQUFJZ0UsRUFBRSxFQUFFO01BQUVBLEVBQUUsQ0FBQ0UsY0FBYyxDQUFDO1FBQUVDLEtBQUssRUFBRTtNQUFVLENBQUMsQ0FBQztNQUFFSixXQUFXLENBQUMvRCxPQUFPLEdBQUcsSUFBSTtJQUFFO0VBQ2pGLENBQUMsQ0FBQztFQUVGLElBQU1vRSxLQUFLLEdBQUcsU0FBUkEsS0FBS0EsQ0FBSW5FLElBQUksRUFBRUwsRUFBRTtJQUFBLE9BQUssQ0FBQU8sUUFBUSxhQUFSQSxRQUFRLHVCQUFSQSxRQUFRLENBQUVGLElBQUksTUFBS0EsSUFBSSxJQUFJLENBQUFFLFFBQVEsYUFBUkEsUUFBUSx1QkFBUkEsUUFBUSxDQUFFUCxFQUFFLE1BQUtBLEVBQUU7RUFBQTtFQUMxRSxJQUFNeUUsUUFBUSxHQUFHLFNBQVhBLFFBQVFBLENBQUlDLEVBQUUsRUFBRUMsTUFBTTtJQUFBLE9BQU07TUFDaENDLE9BQU8sRUFBRUQsTUFBTSxHQUFHLG1CQUFtQixHQUFHLFVBQVU7TUFBRUUsWUFBWSxFQUFFLENBQUM7TUFBRUMsTUFBTSxFQUFFLFNBQVM7TUFDdEZDLFVBQVUsRUFBRUwsRUFBRSxHQUFHLHVCQUF1QixHQUFJQyxNQUFNLEdBQUcsYUFBYSxHQUFHM0YsT0FBUTtNQUM3RWdHLE1BQU0sS0FBQWhJLE1BQUEsQ0FBSzBILEVBQUUsR0FBRyxDQUFDLEdBQUcsQ0FBQyxlQUFBMUgsTUFBQSxDQUFZMEgsRUFBRSxHQUFHM0YsR0FBRyxHQUFHRSxLQUFLO0lBQ25ELENBQUM7RUFBQSxDQUFDO0VBQ0YsSUFBTWdHLFVBQVUsR0FBRyxTQUFiQSxVQUFVQSxDQUFJaEwsQ0FBQyxFQUFFMEssTUFBTTtJQUFBLElBQUFPLHFCQUFBO0lBQUEsb0JBQzNCN0csS0FBQSxDQUFBOEcsYUFBQTtNQUFLQyxHQUFHLEVBQUVuTCxDQUFDLENBQUMrRixFQUFHO01BQUMsbUJBQWlCL0YsQ0FBQyxDQUFDK0YsRUFBRztNQUFDcUYsT0FBTyxFQUFFLFNBQVRBLE9BQU9BLENBQUE7UUFBQSxPQUFRN0UsV0FBVyxDQUFDO1VBQUVILElBQUksRUFBRSxTQUFTO1VBQUVMLEVBQUUsRUFBRS9GLENBQUMsQ0FBQytGO1FBQUcsQ0FBQyxDQUFDO01BQUEsQ0FBQztNQUFDc0YsS0FBSyxFQUFFYixRQUFRLENBQUNELEtBQUssQ0FBQyxTQUFTLEVBQUV2SyxDQUFDLENBQUMrRixFQUFFLENBQUMsRUFBRTJFLE1BQU07SUFBRSxnQkFDaEp0RyxLQUFBLENBQUE4RyxhQUFBO01BQUtHLEtBQUssRUFBRTtRQUFFQyxVQUFVLEVBQUUsR0FBRztRQUFFQyxRQUFRLEVBQUUsRUFBRTtRQUFFQyxVQUFVLEVBQUU7TUFBSztJQUFFLEdBQUV2SSxZQUFZLENBQUNqRCxDQUFDLEVBQUVrRCxTQUFTLENBQU8sQ0FBQyxlQUNuR2tCLEtBQUEsQ0FBQThHLGFBQUE7TUFBS0csS0FBSyxFQUFFO1FBQUVFLFFBQVEsRUFBRSxFQUFFO1FBQUVFLEtBQUssRUFBRTtNQUFPO0lBQUUsZ0JBQzFDckgsS0FBQSxDQUFBOEcsYUFBQTtNQUFNRyxLQUFLLEVBQUU7UUFBRUksS0FBSyxFQUFFdkosV0FBVyxDQUFDbEMsQ0FBQyxDQUFDbUMsTUFBTSxDQUFDO1FBQUVtSixVQUFVLEVBQUVwSixXQUFXLENBQUNsQyxDQUFDLENBQUNtQyxNQUFNLENBQUMsS0FBSyxNQUFNLEdBQUcsR0FBRyxHQUFHO01BQUk7SUFBRSxJQUFBOEkscUJBQUEsR0FBRXZKLG9CQUFvQixDQUFDMUIsQ0FBQyxDQUFDbUMsTUFBTSxDQUFDLGNBQUE4SSxxQkFBQSxjQUFBQSxxQkFBQSxHQUFJakwsQ0FBQyxDQUFDbUMsTUFBYSxDQUFDLFdBQUFZLE1BQUEsQ0FDdkpQLGNBQWMsQ0FBQ3hDLENBQUMsQ0FBQ2dFLFVBQVUsRUFBRWhFLENBQUMsQ0FBQzBKLFFBQVEsQ0FBQyxDQUMxQyxDQUNGLENBQUM7RUFBQSxDQUNQO0VBRUQsSUFBTWdDLFVBQVUsR0FBRyxDQUFBcEYsUUFBUSxhQUFSQSxRQUFRLHVCQUFSQSxRQUFRLENBQUVGLElBQUksTUFBSyxTQUFTLEdBQUdqQixRQUFRLENBQUN1QyxJQUFJLENBQUMsVUFBQTFILENBQUM7SUFBQSxPQUFJQSxDQUFDLENBQUMrRixFQUFFLEtBQUtPLFFBQVEsQ0FBQ1AsRUFBRTtFQUFBLEVBQUMsR0FBRyxJQUFJO0VBQ2pHLElBQU00RixRQUFRLEdBQUcsQ0FBQXJGLFFBQVEsYUFBUkEsUUFBUSx1QkFBUkEsUUFBUSxDQUFFRixJQUFJLE1BQUssT0FBTyxHQUFHLEdBQUFyRCxNQUFBLENBQUEzRCxrQkFBQSxDQUFJbUcsTUFBTSxHQUFLc0QsU0FBUyxFQUFFbkIsSUFBSSxDQUFDLFVBQUExSyxDQUFDO0lBQUEsT0FBSUEsQ0FBQyxDQUFDK0ksRUFBRSxLQUFLTyxRQUFRLENBQUNQLEVBQUU7RUFBQSxFQUFDLEdBQUcsSUFBSTtFQUU5RyxvQkFDRTNCLEtBQUEsQ0FBQThHLGFBQUE7SUFBS0csS0FBSyxFQUFFO01BQUVPLE9BQU8sRUFBRSxNQUFNO01BQUVDLEdBQUcsRUFBRSxFQUFFO01BQUVDLElBQUksRUFBRSxDQUFDO01BQUVDLFNBQVMsRUFBRTtJQUFFO0VBQUUsZ0JBQzlEM0gsS0FBQSxDQUFBOEcsYUFBQTtJQUFLRyxLQUFLLEVBQUU7TUFBRVMsSUFBSSxFQUFFLDhCQUE4QjtNQUFFQyxTQUFTLEVBQUUsQ0FBQztNQUFFSCxPQUFPLEVBQUUsTUFBTTtNQUFFSSxhQUFhLEVBQUU7SUFBUztFQUFFLEdBQzFHbkMsS0FBSyxDQUFDOUwsTUFBTSxLQUFLLENBQUMsZ0JBQ2ZxRyxLQUFBLENBQUE4RyxhQUFBLENBQUNyRyxJQUFJLFFBQUMsc0ZBQW9CLENBQUMsZ0JBRTNCVCxLQUFBLENBQUE4RyxhQUFBO0lBQUtlLEdBQUcsRUFBRWhDLE9BQVE7SUFBQ29CLEtBQUssRUFBRTtNQUFFTyxPQUFPLEVBQUUsTUFBTTtNQUFFSSxhQUFhLEVBQUUsUUFBUTtNQUFFSCxHQUFHLEVBQUUsQ0FBQztNQUFFSyxTQUFTLEVBQUUsTUFBTTtNQUFFSixJQUFJLEVBQUUsQ0FBQztNQUFFQyxTQUFTLEVBQUU7SUFBRTtFQUFFLEdBQ3RIbEMsS0FBSyxDQUFDQyxHQUFHLENBQUMsVUFBQXFDLElBQUk7SUFBQSxJQUFBQyxxQkFBQTtJQUFBLE9BQUlELElBQUksQ0FBQy9GLElBQUksS0FBSyxTQUFTLEdBQUc0RSxVQUFVLENBQUNtQixJQUFJLENBQUNwQyxPQUFPLEVBQUUsS0FBSyxDQUFDLGdCQUMxRTNGLEtBQUEsQ0FBQThHLGFBQUE7TUFBS0MsR0FBRyxFQUFFZ0IsSUFBSSxDQUFDbkMsS0FBSyxDQUFDakUsRUFBRztNQUFDc0YsS0FBSyxFQUFFO1FBQUVPLE9BQU8sRUFBRSxNQUFNO1FBQUVJLGFBQWEsRUFBRSxRQUFRO1FBQUVILEdBQUcsRUFBRTtNQUFFO0lBQUUsZ0JBQ25GekgsS0FBQSxDQUFBOEcsYUFBQTtNQUFLRSxPQUFPLEVBQUUsU0FBVEEsT0FBT0EsQ0FBQSxFQUFRO1FBQ2xCN0UsV0FBVyxDQUFDO1VBQUVILElBQUksRUFBRSxPQUFPO1VBQUVMLEVBQUUsRUFBRW9HLElBQUksQ0FBQ25DLEtBQUssQ0FBQ2pFO1FBQUcsQ0FBQyxDQUFDO1FBQ2pEWSxrQkFBa0IsQ0FBQyxVQUFBMEYsSUFBSTtVQUFBLE9BQUlBLElBQUksS0FBS0YsSUFBSSxDQUFDbkMsS0FBSyxDQUFDakUsRUFBRSxJQUFJd0UsS0FBSyxDQUFDLE9BQU8sRUFBRTRCLElBQUksQ0FBQ25DLEtBQUssQ0FBQ2pFLEVBQUUsQ0FBQyxHQUFHLElBQUksR0FBR29HLElBQUksQ0FBQ25DLEtBQUssQ0FBQ2pFLEVBQUU7UUFBQSxFQUFDO01BQzVHLENBQUU7TUFBQ3NGLEtBQUssRUFBRWIsUUFBUSxDQUFDRCxLQUFLLENBQUMsT0FBTyxFQUFFNEIsSUFBSSxDQUFDbkMsS0FBSyxDQUFDakUsRUFBRSxDQUFDLEVBQUUsS0FBSztJQUFFLGdCQUN2RDNCLEtBQUEsQ0FBQThHLGFBQUE7TUFBS0csS0FBSyxFQUFFO1FBQUVDLFVBQVUsRUFBRSxHQUFHO1FBQUVDLFFBQVEsRUFBRTtNQUFHO0lBQUUsZ0JBQzVDbkgsS0FBQSxDQUFBOEcsYUFBQTtNQUFNRyxLQUFLLEVBQUU7UUFBRU8sT0FBTyxFQUFFLGNBQWM7UUFBRVUsV0FBVyxFQUFFLENBQUM7UUFBRTNCLE9BQU8sRUFBRSxPQUFPO1FBQUVJLE1BQU0sZUFBQWhJLE1BQUEsQ0FBZStCLEdBQUcsQ0FBRTtRQUFFOEYsWUFBWSxFQUFFLENBQUM7UUFBRVcsUUFBUSxFQUFFO01BQUc7SUFBRSxHQUFFWSxJQUFJLENBQUNuQyxLQUFLLENBQUNSLFVBQVUsR0FBRyxPQUFPLEdBQUcsUUFBZSxDQUFDLEVBQ3pMMkMsSUFBSSxDQUFDbkMsS0FBSyxDQUFDUixVQUFVLE1BQUF6RyxNQUFBLENBQU1vSixJQUFJLENBQUNuQyxLQUFLLENBQUM5SSxJQUFJLGNBQU0sRUFBRSxFQUFFLElBQUk0QixJQUFJLENBQUNxSixJQUFJLENBQUNuQyxLQUFLLENBQUNoRyxVQUFVLENBQUMsQ0FBQ0MsY0FBYyxDQUFDLE9BQU8sQ0FDeEcsQ0FBQyxlQUNORyxLQUFBLENBQUE4RyxhQUFBO01BQUtHLEtBQUssRUFBRTtRQUFFRSxRQUFRLEVBQUUsRUFBRTtRQUFFRSxLQUFLLEVBQUU7TUFBTztJQUFFLGdCQUMxQ3JILEtBQUEsQ0FBQThHLGFBQUE7TUFBTUcsS0FBSyxFQUFFO1FBQUVJLEtBQUssRUFBRXZKLFdBQVcsQ0FBQ2lLLElBQUksQ0FBQ25DLEtBQUssQ0FBQzdILE1BQU0sQ0FBQztRQUFFbUosVUFBVSxFQUFFcEosV0FBVyxDQUFDaUssSUFBSSxDQUFDbkMsS0FBSyxDQUFDN0gsTUFBTSxDQUFDLEtBQUssTUFBTSxHQUFHLEdBQUcsR0FBRztNQUFJO0lBQUUsSUFBQWlLLHFCQUFBLEdBQUVuSyxrQkFBa0IsQ0FBQ2tLLElBQUksQ0FBQ25DLEtBQUssQ0FBQzdILE1BQU0sQ0FBQyxjQUFBaUsscUJBQUEsY0FBQUEscUJBQUEsR0FBSUQsSUFBSSxDQUFDbkMsS0FBSyxDQUFDN0gsTUFBYSxDQUFDLFdBQUFZLE1BQUEsQ0FDekxQLGNBQWMsQ0FBQzJKLElBQUksQ0FBQ25DLEtBQUssQ0FBQ2hHLFVBQVUsRUFBRW1JLElBQUksQ0FBQ25DLEtBQUssQ0FBQ04sUUFBUSxDQUFDLFlBQUEzRyxNQUFBLENBQUlvSixJQUFJLENBQUNuQyxLQUFLLENBQUNKLGFBQWEsb0NBQ3hGLENBQ0YsQ0FBQyxFQUNMbEQsZUFBZSxLQUFLeUYsSUFBSSxDQUFDbkMsS0FBSyxDQUFDakUsRUFBRSxJQUFJb0csSUFBSSxDQUFDekQsT0FBTyxDQUFDb0IsR0FBRyxDQUFDLFVBQUFqTCxDQUFDO01BQUEsT0FBSW1NLFVBQVUsQ0FBQ25NLENBQUMsRUFBRSxJQUFJLENBQUM7SUFBQSxFQUM1RSxDQUNOO0VBQUEsRUFDRSxDQUVOLENBQUMsZUFDTnVGLEtBQUEsQ0FBQThHLGFBQUE7SUFBS0csS0FBSyxFQUFFO01BQUVTLElBQUksRUFBRSxDQUFDO01BQUVTLFFBQVEsRUFBRSxDQUFDO01BQUVSLFNBQVMsRUFBRSxDQUFDO01BQUVILE9BQU8sRUFBRSxNQUFNO01BQUVJLGFBQWEsRUFBRSxRQUFRO01BQzVFakIsTUFBTSxlQUFBaEksTUFBQSxDQUFlaUMsS0FBSyxDQUFFO01BQUU0RixZQUFZLEVBQUUsQ0FBQztNQUFFRSxVQUFVLEVBQUUvRixPQUFPO01BQUU0RixPQUFPLEVBQUU7SUFBVztFQUFFLEdBQ3JHZSxVQUFVLGdCQUNQdEgsS0FBQSxDQUFBOEcsYUFBQSxDQUFDc0IsYUFBYTtJQUFDckIsR0FBRyxFQUFFTyxVQUFVLENBQUMzRixFQUFHO0lBQUNnRSxPQUFPLEVBQUUyQixVQUFXO0lBQUN4SSxTQUFTLEVBQUVBO0VBQVUsQ0FBRSxDQUFDLEdBQ2hGeUksUUFBUSxnQkFDTnZILEtBQUEsQ0FBQThHLGFBQUEsQ0FBQ3VCLFdBQVc7SUFBQ3RCLEdBQUcsRUFBRVEsUUFBUSxDQUFDNUYsRUFBRztJQUFDaUUsS0FBSyxFQUFFMkIsUUFBUztJQUFDakQsT0FBTyxFQUFFWCxjQUFjLENBQUM0RCxRQUFRLENBQUM1RixFQUFFLENBQUMsSUFBSTtFQUFHLENBQUUsQ0FBQyxnQkFDOUYzQixLQUFBLENBQUE4RyxhQUFBO0lBQUtHLEtBQUssRUFBRTtNQUFFRSxRQUFRLEVBQUUsRUFBRTtNQUFFRSxLQUFLLEVBQUU7SUFBTztFQUFFLEdBQUMsMEhBQXlCLENBQ3pFLENBQ0YsQ0FBQztBQUVWOztBQUVBO0FBQ0EsU0FBU2lCLE1BQU1BLENBQUFDLEtBQUEsRUFBNEI7RUFBQSxJQUF6QkMsSUFBSSxHQUFBRCxLQUFBLENBQUpDLElBQUk7SUFBRXhPLEtBQUssR0FBQXVPLEtBQUEsQ0FBTHZPLEtBQUs7SUFBRXlPLFFBQVEsR0FBQUYsS0FBQSxDQUFSRSxRQUFRO0VBQ3JDLElBQUFDLFFBQUEsR0FBdUJySSxNQUFNO0lBQXJCSyxHQUFHLEdBQUFnSSxRQUFBLENBQUhoSSxHQUFHO0lBQUVFLEtBQUssR0FBQThILFFBQUEsQ0FBTDlILEtBQUs7RUFDbEIsb0JBQ0VaLEtBQUEsQ0FBQThHLGFBQUE7SUFBS0csS0FBSyxFQUFFO01BQUVPLE9BQU8sRUFBRSxNQUFNO01BQUVDLEdBQUcsRUFBRSxDQUFDO01BQUVrQixVQUFVLEVBQUU7SUFBRTtFQUFFLEdBQ3BESCxJQUFJLENBQUM5QyxHQUFHLENBQUMsVUFBQWtELEtBQUE7SUFBQSxJQUFBQyxLQUFBLEdBQUF0TSxjQUFBLENBQUFxTSxLQUFBO01BQUVFLENBQUMsR0FBQUQsS0FBQTtNQUFFRSxLQUFLLEdBQUFGLEtBQUE7SUFBQSxvQkFDbEI3SSxLQUFBLENBQUE4RyxhQUFBO01BQUtDLEdBQUcsRUFBRStCLENBQUU7TUFBQzlCLE9BQU8sRUFBRSxTQUFUQSxPQUFPQSxDQUFBO1FBQUEsT0FBUXlCLFFBQVEsQ0FBQ0ssQ0FBQyxDQUFDO01BQUEsQ0FBQztNQUFDN0IsS0FBSyxFQUFFO1FBQzlDVixPQUFPLEVBQUUsVUFBVTtRQUFFWSxRQUFRLEVBQUUsRUFBRTtRQUFFVixNQUFNLEVBQUUsU0FBUztRQUFFRCxZQUFZLEVBQUUsYUFBYTtRQUNqRndDLFNBQVMsZUFBQXJLLE1BQUEsQ0FBZTNFLEtBQUssS0FBSzhPLENBQUMsR0FBR3BJLEdBQUcsR0FBR0UsS0FBSyxDQUFFO1FBQUVxSSxVQUFVLGVBQUF0SyxNQUFBLENBQWUzRSxLQUFLLEtBQUs4TyxDQUFDLEdBQUdwSSxHQUFHLEdBQUdFLEtBQUssQ0FBRTtRQUN6R3NJLFdBQVcsZUFBQXZLLE1BQUEsQ0FBZTNFLEtBQUssS0FBSzhPLENBQUMsR0FBR3BJLEdBQUcsR0FBR0UsS0FBSyxDQUFFO1FBQUV1SSxZQUFZLEVBQUUsTUFBTTtRQUMzRXpDLFVBQVUsRUFBRTFNLEtBQUssS0FBSzhPLENBQUMsR0FBRyx1QkFBdUIsR0FBRyxhQUFhO1FBQUU1QixVQUFVLEVBQUVsTixLQUFLLEtBQUs4TyxDQUFDLEdBQUcsR0FBRyxHQUFHO01BQ3JHO0lBQUUsR0FBRUMsS0FBVyxDQUFDO0VBQUEsQ0FDakIsQ0FDRSxDQUFDO0FBRVY7QUFFQSxTQUFTWCxhQUFhQSxDQUFBZ0IsS0FBQSxFQUF5QjtFQUFBLElBQXRCekQsT0FBTyxHQUFBeUQsS0FBQSxDQUFQekQsT0FBTztJQUFFN0csU0FBUyxHQUFBc0ssS0FBQSxDQUFUdEssU0FBUztFQUN6QyxJQUFBdUssT0FBQSxHQUFnQ3JKLEtBQUs7SUFBN0JDLFFBQVEsR0FBQW9KLE9BQUEsQ0FBUnBKLFFBQVE7SUFBRUMsU0FBUyxHQUFBbUosT0FBQSxDQUFUbkosU0FBUztFQUMzQixJQUFBb0oscUJBQUEsR0FBcUJDLHFCQUFxQixDQUFDLENBQUM7SUFBcENoSixRQUFRLEdBQUErSSxxQkFBQSxDQUFSL0ksUUFBUTtFQUNoQixJQUFBaUosUUFBQSxHQUFrQm5KLE1BQU07SUFBaEJPLEtBQUssR0FBQTRJLFFBQUEsQ0FBTDVJLEtBQUs7RUFDYixJQUFBNkksVUFBQSxHQUF3QnhKLFFBQVEsQ0FBQyxJQUFJLENBQUM7SUFBQXlKLFdBQUEsR0FBQW5OLGNBQUEsQ0FBQWtOLFVBQUE7SUFBL0JFLElBQUksR0FBQUQsV0FBQTtJQUFFRSxPQUFPLEdBQUFGLFdBQUEsSUFBbUIsQ0FBTztFQUM5QyxJQUFBRyxXQUFBLEdBQWdDNUosUUFBUSxDQUFDLElBQUksQ0FBQztJQUFBNkosV0FBQSxHQUFBdk4sY0FBQSxDQUFBc04sV0FBQTtJQUF2Q0UsUUFBUSxHQUFBRCxXQUFBO0lBQUVFLFdBQVcsR0FBQUYsV0FBQTtFQUM1QixJQUFBRyxXQUFBLEdBQXNCaEssUUFBUSxDQUFDLE9BQU8sQ0FBQztJQUFBaUssV0FBQSxHQUFBM04sY0FBQSxDQUFBME4sV0FBQTtJQUFoQ0UsR0FBRyxHQUFBRCxXQUFBO0lBQUVFLE1BQU0sR0FBQUYsV0FBQTtFQUNsQixJQUFNRyxNQUFNLEdBQUcxRSxPQUFPLENBQUNuRyxRQUFRLEtBQUssTUFBTTtFQUUxQ1UsU0FBUyxDQUFDLFlBQU07SUFDZCxJQUFJb0ssS0FBSyxHQUFHLElBQUk7SUFDaEIvSixRQUFRLENBQUMsS0FBSyxzQkFBQTVCLE1BQUEsQ0FBc0JnSCxPQUFPLENBQUNoRSxFQUFFLFVBQU8sQ0FBQyxDQUFDMUYsSUFBSSxDQUFDLFVBQUF4QyxDQUFDLEVBQUk7TUFBRSxJQUFJNlEsS0FBSyxFQUFFVixPQUFPLENBQUNuUSxDQUFDLGFBQURBLENBQUMsY0FBREEsQ0FBQyxHQUFJLEVBQUUsQ0FBQztJQUFFLENBQUMsQ0FBQztJQUNsRzhHLFFBQVEsQ0FBQyxLQUFLLHNCQUFBNUIsTUFBQSxDQUFzQmdILE9BQU8sQ0FBQ2hFLEVBQUUsY0FBVyxDQUFDLENBQUMxRixJQUFJLENBQUMsVUFBQXhDLENBQUMsRUFBSTtNQUFFLElBQUk2USxLQUFLLEVBQUVOLFdBQVcsQ0FBQ3ZRLENBQUMsYUFBREEsQ0FBQyxjQUFEQSxDQUFDLEdBQUk7UUFBRThRLFNBQVMsRUFBRTtNQUFNLENBQUMsQ0FBQztJQUFFLENBQUMsQ0FBQztJQUM1SCxPQUFPLFlBQU07TUFBRUQsS0FBSyxHQUFHLEtBQUs7SUFBRSxDQUFDO0VBQ2pDLENBQUMsRUFBRSxDQUFDM0UsT0FBTyxDQUFDaEUsRUFBRSxDQUFDLENBQUM7RUFFaEIsSUFBTTZHLElBQUksSUFBSSxDQUFDLE9BQU8sRUFBRSxPQUFPLENBQUMsRUFBQTdKLE1BQUEsQ0FBQTNELGtCQUFBLENBQU1xUCxNQUFNLEdBQUcsQ0FBQyxDQUFDLFVBQVUsRUFBRSxTQUFTLENBQUMsQ0FBQyxHQUFHLEVBQUUsSUFBRyxDQUFDLE9BQU8sRUFBRSxLQUFLLENBQUMsRUFBRSxDQUFDLFVBQVUsRUFBRSxPQUFPLENBQUMsRUFBQztFQUN4SCxvQkFDRXJLLEtBQUEsQ0FBQThHLGFBQUE7SUFBS0csS0FBSyxFQUFFO01BQUVPLE9BQU8sRUFBRSxNQUFNO01BQUVJLGFBQWEsRUFBRSxRQUFRO01BQUVGLElBQUksRUFBRSxDQUFDO01BQUVDLFNBQVMsRUFBRSxDQUFDO01BQUVGLEdBQUcsRUFBRTtJQUFFO0VBQUUsZ0JBQ3RGekgsS0FBQSxDQUFBOEcsYUFBQTtJQUFLRyxLQUFLLEVBQUU7TUFBRU8sT0FBTyxFQUFFLE1BQU07TUFBRWdELFVBQVUsRUFBRSxRQUFRO01BQUUvQyxHQUFHLEVBQUUsRUFBRTtNQUFFa0IsVUFBVSxFQUFFO0lBQUU7RUFBRSxnQkFDNUUzSSxLQUFBLENBQUE4RyxhQUFBO0lBQUtHLEtBQUssRUFBRTtNQUFFUyxJQUFJLEVBQUUsQ0FBQztNQUFFUyxRQUFRLEVBQUUsQ0FBQztNQUFFakIsVUFBVSxFQUFFLEdBQUc7TUFBRUMsUUFBUSxFQUFFLEVBQUU7TUFBRXNELFVBQVUsRUFBRSxRQUFRO01BQUVDLFFBQVEsRUFBRSxRQUFRO01BQUVDLFlBQVksRUFBRTtJQUFXO0VBQUUsR0FBRTlMLFlBQVksQ0FBQzhHLE9BQU8sRUFBRTdHLFNBQVMsQ0FBTyxDQUFDLGVBQ2pMa0IsS0FBQSxDQUFBOEcsYUFBQSxDQUFDOEQsaUJBQWlCO0lBQUNDLFNBQVMsRUFBRWxGLE9BQU8sQ0FBQ2hFO0VBQUcsQ0FBRSxDQUN4QyxDQUFDLGVBQ04zQixLQUFBLENBQUE4RyxhQUFBLENBQUN3QixNQUFNO0lBQUNFLElBQUksRUFBRUEsSUFBSztJQUFDeE8sS0FBSyxFQUFFbVEsR0FBSTtJQUFDMUIsUUFBUSxFQUFFMkI7RUFBTyxDQUFFLENBQUMsZUFDcERwSyxLQUFBLENBQUE4RyxhQUFBO0lBQUtHLEtBQUssRUFBRTtNQUFFUyxJQUFJLEVBQUUsQ0FBQztNQUFFQyxTQUFTLEVBQUUsQ0FBQztNQUFFcUIsU0FBUyxlQUFBckssTUFBQSxDQUFlaUMsS0FBSyxDQUFFO01BQUVrSyxVQUFVLEVBQUUsQ0FBQztNQUFFdEQsT0FBTyxFQUFFLE1BQU07TUFBRUksYUFBYSxFQUFFO0lBQVM7RUFBRSxHQUM3SHVDLEdBQUcsS0FBSyxVQUFVLGdCQUNmbkssS0FBQSxDQUFBOEcsYUFBQSxDQUFDaUUsZUFBZTtJQUFDRixTQUFTLEVBQUVsRixPQUFPLENBQUNoRTtFQUFHLENBQUUsQ0FBQyxHQUMxQ2dJLElBQUksS0FBSyxJQUFJLGdCQUNYM0osS0FBQSxDQUFBOEcsYUFBQTtJQUFLRyxLQUFLLEVBQUU7TUFBRUUsUUFBUSxFQUFFLEVBQUU7TUFBRUUsS0FBSyxFQUFFO0lBQU87RUFBRSxHQUFDLHNDQUFXLENBQUMsR0FDekRzQyxJQUFJLENBQUNoUSxNQUFNLEtBQUssQ0FBQyxnQkFDZnFHLEtBQUEsQ0FBQThHLGFBQUE7SUFBS0csS0FBSyxFQUFFO01BQUVFLFFBQVEsRUFBRSxFQUFFO01BQUVFLEtBQUssRUFBRTtJQUFPO0VBQUUsR0FBQyx3SkFBOEIsQ0FBQyxHQUM1RThDLEdBQUcsS0FBSyxPQUFPLGdCQUNibkssS0FBQSxDQUFBOEcsYUFBQTtJQUFLRyxLQUFLLEVBQUU7TUFBRU8sT0FBTyxFQUFFLE1BQU07TUFBRUksYUFBYSxFQUFFLFFBQVE7TUFBRUYsSUFBSSxFQUFFLENBQUM7TUFBRUMsU0FBUyxFQUFFLENBQUM7TUFBRUYsR0FBRyxFQUFFO0lBQUU7RUFBRSxnQkFDdEZ6SCxLQUFBLENBQUE4RyxhQUFBO0lBQUtHLEtBQUssRUFBRTtNQUFFMEIsVUFBVSxFQUFFO0lBQUU7RUFBRSxnQkFBQzNJLEtBQUEsQ0FBQThHLGFBQUEsQ0FBQ2tFLFVBQVU7SUFBQ0MsTUFBTSxFQUFFLENBQUM7TUFBRWxDLEtBQUssRUFBRSxFQUFFO01BQUVZLElBQUksRUFBSkE7SUFBSyxDQUFDO0VBQUUsQ0FBRSxDQUFNLENBQUMsZUFDbEYzSixLQUFBLENBQUE4RyxhQUFBO0lBQUtHLEtBQUssRUFBRTtNQUFFUyxJQUFJLEVBQUUsQ0FBQztNQUFFQyxTQUFTLEVBQUU7SUFBRTtFQUFFLGdCQUFDM0gsS0FBQSxDQUFBOEcsYUFBQSxDQUFDb0UsYUFBYTtJQUFDbkIsUUFBUSxFQUFFQTtFQUFTLENBQUUsQ0FBTSxDQUM5RSxDQUFDLEdBQ05JLEdBQUcsS0FBSyxVQUFVLGdCQUNoQm5LLEtBQUEsQ0FBQThHLGFBQUEsQ0FBQ3FFLGFBQWE7SUFBQ3BCLFFBQVEsRUFBRUE7RUFBUyxDQUFFLENBQUMsZ0JBQ3JDL0osS0FBQSxDQUFBOEcsYUFBQSxDQUFDc0UsUUFBUTtJQUFDekIsSUFBSSxFQUFFQTtFQUFLLENBQUUsQ0FDaEMsQ0FDRixDQUFDO0FBRVY7QUFFQSxTQUFTSixxQkFBcUJBLENBQUEsRUFBRztFQUFFLE9BQU92SixLQUFLLENBQUNHLFVBQVUsQ0FBQ0UsTUFBTSxDQUFDQyxVQUFVLENBQUM7QUFBRTtBQUUvRSxTQUFTK0gsV0FBV0EsQ0FBQWdELEtBQUEsRUFBcUI7RUFBQSxJQUFsQnpGLEtBQUssR0FBQXlGLEtBQUEsQ0FBTHpGLEtBQUs7SUFBRXRCLE9BQU8sR0FBQStHLEtBQUEsQ0FBUC9HLE9BQU87RUFDbkMsSUFBQWdILE9BQUEsR0FBZ0N0TCxLQUFLO0lBQTdCQyxRQUFRLEdBQUFxTCxPQUFBLENBQVJyTCxRQUFRO0lBQUVDLFNBQVMsR0FBQW9MLE9BQUEsQ0FBVHBMLFNBQVM7RUFDM0IsSUFBQXFMLHNCQUFBLEdBQXFCaEMscUJBQXFCLENBQUMsQ0FBQztJQUFwQ2hKLFFBQVEsR0FBQWdMLHNCQUFBLENBQVJoTCxRQUFRO0VBQ2hCLElBQUFpTCxXQUFBLEdBQTRCdkwsUUFBUSxDQUFDLElBQUksQ0FBQztJQUFBd0wsV0FBQSxHQUFBbFAsY0FBQSxDQUFBaVAsV0FBQTtJQUFuQ1AsTUFBTSxHQUFBUSxXQUFBO0lBQUVDLFNBQVMsR0FBQUQsV0FBQSxJQUFtQixDQUFDO0VBQzVDLElBQU1FLFNBQVMsR0FBR3JILE9BQU8sQ0FBQ29CLEdBQUcsQ0FBQyxVQUFBakwsQ0FBQztJQUFBLE9BQUlBLENBQUMsQ0FBQ2tILEVBQUU7RUFBQSxFQUFDLENBQUNpSyxJQUFJLENBQUMsR0FBRyxDQUFDO0VBQ2xEMUwsU0FBUyxDQUFDLFlBQU07SUFDZCxJQUFJMkwsU0FBUyxHQUFHLEtBQUs7SUFDckJILFNBQVMsQ0FBQyxJQUFJLENBQUM7SUFDZnhQLGlCQUFBLGNBQUEzQixZQUFBLEdBQUFFLENBQUEsQ0FBQyxTQUFBcVIsU0FBQTtNQUFBLElBQUF6SSxHQUFBLEVBQUEwSSxNQUFBLEVBQUFDLFVBQUEsRUFBQUMsTUFBQSxFQUFBeFIsQ0FBQSxFQUFBeVIsSUFBQSxFQUFBQyxFQUFBO01BQUEsT0FBQTVSLFlBQUEsR0FBQUMsQ0FBQSxXQUFBNFIsU0FBQTtRQUFBLGtCQUFBQSxTQUFBLENBQUE3VCxDQUFBO1VBQUE7WUFBQTZULFNBQUEsQ0FBQTdULENBQUE7WUFBQSxPQUNtQndELE9BQU8sQ0FBQ3NILEdBQUcsQ0FBQ2lCLE9BQU8sQ0FBQ29CLEdBQUcsQ0FBQyxVQUFBakwsQ0FBQztjQUFBLE9BQUk4RixRQUFRLENBQUMsS0FBSyxzQkFBQTVCLE1BQUEsQ0FBc0JsRSxDQUFDLENBQUNrSCxFQUFFLFVBQU8sQ0FBQztZQUFBLEVBQUMsQ0FBQztVQUFBO1lBQTNGMEIsR0FBRyxHQUFBK0ksU0FBQSxDQUFBN1MsQ0FBQTtZQUFBLEtBQ0xzUyxTQUFTO2NBQUFPLFNBQUEsQ0FBQTdULENBQUE7Y0FBQTtZQUFBO1lBQUEsT0FBQTZULFNBQUEsQ0FBQTVTLENBQUE7VUFBQTtZQUNQdVMsTUFBTSxHQUFHLENBQUMsQ0FBQztZQUFBQyxVQUFBLEdBQUF2USwwQkFBQSxDQUNENkksT0FBTztZQUFBO2NBQXZCLEtBQUEwSCxVQUFBLENBQUFwUSxDQUFBLE1BQUFxUSxNQUFBLEdBQUFELFVBQUEsQ0FBQXpULENBQUEsSUFBQXdCLElBQUEsR0FBeUI7Z0JBQWRVLENBQUMsR0FBQXdSLE1BQUEsQ0FBQWpTLEtBQUE7Z0JBQWErUixNQUFNLENBQUN0UixDQUFDLENBQUMrRSxRQUFRLENBQUMsR0FBRyxDQUFDdU0sTUFBTSxDQUFDdFIsQ0FBQyxDQUFDK0UsUUFBUSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUM7Y0FBQTtZQUFDLFNBQUFrRSxHQUFBO2NBQUFzSSxVQUFBLENBQUE3VCxDQUFBLENBQUF1TCxHQUFBO1lBQUE7Y0FBQXNJLFVBQUEsQ0FBQTdTLENBQUE7WUFBQTtZQUN0RStTLElBQUksR0FBRyxDQUFDLENBQUM7WUFDVEMsRUFBRSxHQUFHLEVBQUU7WUFDYjdILE9BQU8sQ0FBQytILE9BQU8sQ0FBQyxVQUFDNVIsQ0FBQyxFQUFFOUIsQ0FBQyxFQUFLO2NBQUEsSUFBQTJULHFCQUFBO2NBQ3hCSixJQUFJLENBQUN6UixDQUFDLENBQUMrRSxRQUFRLENBQUMsR0FBRyxDQUFDME0sSUFBSSxDQUFDelIsQ0FBQyxDQUFDK0UsUUFBUSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUM7Y0FDOUMsSUFBTStNLElBQUksSUFBQUQscUJBQUEsR0FBR3JQLGNBQWMsQ0FBQ3hDLENBQUMsQ0FBQytFLFFBQVEsQ0FBQyxjQUFBOE0scUJBQUEsY0FBQUEscUJBQUEsR0FBSTdSLENBQUMsQ0FBQytFLFFBQVE7Y0FDckQsSUFBTXVKLEtBQUssR0FBR2dELE1BQU0sQ0FBQ3RSLENBQUMsQ0FBQytFLFFBQVEsQ0FBQyxHQUFHLENBQUMsTUFBQWIsTUFBQSxDQUFNNE4sSUFBSSxPQUFBNU4sTUFBQSxDQUFJdU4sSUFBSSxDQUFDelIsQ0FBQyxDQUFDK0UsUUFBUSxDQUFDLElBQUsrTSxJQUFJO2NBQzNFLElBQU0zUyxDQUFDLEdBQUd5SixHQUFHLENBQUMxSyxDQUFDLENBQUM7Y0FDaEIsSUFBSTBDLEtBQUssQ0FBQ0UsT0FBTyxDQUFDM0IsQ0FBQyxDQUFDLElBQUlBLENBQUMsQ0FBQ0QsTUFBTSxHQUFHLENBQUMsRUFBRXdTLEVBQUUsQ0FBQ25QLElBQUksQ0FBQztnQkFBRStMLEtBQUssRUFBTEEsS0FBSztnQkFBRVksSUFBSSxFQUFFL1A7Y0FBRSxDQUFDLENBQUM7WUFDbkUsQ0FBQyxDQUFDO1lBQ0Y4UixTQUFTLENBQUNTLEVBQUUsQ0FBQztVQUFDO1lBQUEsT0FBQUMsU0FBQSxDQUFBNVMsQ0FBQTtRQUFBO01BQUEsR0FBQXNTLFFBQUE7SUFBQSxDQUNmLEdBQUUsQ0FBQztJQUNKLE9BQU8sWUFBTTtNQUFFRCxTQUFTLEdBQUcsSUFBSTtJQUFFLENBQUM7RUFDcEMsQ0FBQyxFQUFFLENBQUNGLFNBQVMsQ0FBQyxDQUFDO0VBQ2Ysb0JBQ0UzTCxLQUFBLENBQUE4RyxhQUFBO0lBQUtHLEtBQUssRUFBRTtNQUFFTyxPQUFPLEVBQUUsTUFBTTtNQUFFSSxhQUFhLEVBQUUsUUFBUTtNQUFFRixJQUFJLEVBQUUsQ0FBQztNQUFFQyxTQUFTLEVBQUUsQ0FBQztNQUFFRixHQUFHLEVBQUU7SUFBRTtFQUFFLGdCQUN0RnpILEtBQUEsQ0FBQThHLGFBQUE7SUFBS0csS0FBSyxFQUFFO01BQUVDLFVBQVUsRUFBRSxHQUFHO01BQUVDLFFBQVEsRUFBRSxFQUFFO01BQUV3QixVQUFVLEVBQUU7SUFBRTtFQUFFLEdBQUUvQyxLQUFLLENBQUNSLFVBQVUsMENBQUF6RyxNQUFBLENBQVlpSCxLQUFLLENBQUM5SSxJQUFJLElBQUssUUFBUSxFQUFDLFFBQUMsRUFBQyxJQUFJNEIsSUFBSSxDQUFDa0gsS0FBSyxDQUFDaEcsVUFBVSxDQUFDLENBQUNDLGNBQWMsQ0FBQyxPQUFPLENBQU8sQ0FBQyxFQUM3S29MLE1BQU0sS0FBSyxJQUFJLGdCQUNaakwsS0FBQSxDQUFBOEcsYUFBQTtJQUFLRyxLQUFLLEVBQUU7TUFBRUUsUUFBUSxFQUFFLEVBQUU7TUFBRUUsS0FBSyxFQUFFO0lBQU87RUFBRSxHQUFDLHNDQUFXLENBQUMsR0FDekQ0RCxNQUFNLENBQUN0UixNQUFNLEtBQUssQ0FBQyxnQkFDakJxRyxLQUFBLENBQUE4RyxhQUFBO0lBQUtHLEtBQUssRUFBRTtNQUFFRSxRQUFRLEVBQUUsRUFBRTtNQUFFRSxLQUFLLEVBQUU7SUFBTztFQUFFLEdBQUMsNENBQVksQ0FBQyxnQkFDMURySCxLQUFBLENBQUE4RyxhQUFBLENBQUE5RyxLQUFBLENBQUF3TSxRQUFBLHFCQUNFeE0sS0FBQSxDQUFBOEcsYUFBQTtJQUFLRyxLQUFLLEVBQUU7TUFBRTBCLFVBQVUsRUFBRTtJQUFFO0VBQUUsZ0JBQUMzSSxLQUFBLENBQUE4RyxhQUFBLENBQUNrRSxVQUFVO0lBQUNDLE1BQU0sRUFBRUE7RUFBTyxDQUFFLENBQU0sQ0FBQyxlQUNuRWpMLEtBQUEsQ0FBQThHLGFBQUE7SUFBS0csS0FBSyxFQUFFO01BQUVTLElBQUksRUFBRSxDQUFDO01BQUVDLFNBQVMsRUFBRTtJQUFFO0VBQUUsZ0JBQUMzSCxLQUFBLENBQUE4RyxhQUFBLENBQUMyRixRQUFRO0lBQUN4QixNQUFNLEVBQUVBO0VBQU8sQ0FBRSxDQUFNLENBQ3hFLENBQ0wsQ0FBQztBQUVWOztBQUVBO0FBQ0EsU0FBU0UsYUFBYUEsQ0FBQXVCLEtBQUEsRUFBZTtFQUFBLElBQVozQyxRQUFRLEdBQUEyQyxLQUFBLENBQVIzQyxRQUFRO0VBQy9CLElBQUE0QyxRQUFBLEdBQTBDdE0sTUFBTTtJQUF4Q0ssR0FBRyxHQUFBaU0sUUFBQSxDQUFIak0sR0FBRztJQUFFa00sUUFBUSxHQUFBRCxRQUFBLENBQVJDLFFBQVE7SUFBRWhNLEtBQUssR0FBQStMLFFBQUEsQ0FBTC9MLEtBQUs7SUFBRUQsT0FBTyxHQUFBZ00sUUFBQSxDQUFQaE0sT0FBTztFQUNyQyxJQUFJb0osUUFBUSxJQUFJLElBQUksRUFBRSxvQkFBTy9KLEtBQUEsQ0FBQThHLGFBQUE7SUFBS0csS0FBSyxFQUFFO01BQUVFLFFBQVEsRUFBRSxFQUFFO01BQUVFLEtBQUssRUFBRTtJQUFPO0VBQUUsR0FBQyxzQ0FBVyxDQUFDO0VBQ3RGLElBQUksQ0FBQzBDLFFBQVEsQ0FBQ1EsU0FBUyxFQUFFLG9CQUFPdkssS0FBQSxDQUFBOEcsYUFBQTtJQUFLRyxLQUFLLEVBQUU7TUFBRUUsUUFBUSxFQUFFLEVBQUU7TUFBRUUsS0FBSyxFQUFFO0lBQU87RUFBRSxHQUFDLDBLQUFpQyxDQUFDO0VBQy9HLElBQU15QixDQUFDLEdBQUdpQixRQUFRLENBQUM4QyxHQUFHO0VBQ3RCLElBQU0xVCxDQUFDLEdBQUcsU0FBSkEsQ0FBQ0EsQ0FBSUksQ0FBQztJQUFBLElBQUVFLENBQUMsR0FBQTBDLFNBQUEsQ0FBQXhDLE1BQUEsUUFBQXdDLFNBQUEsUUFBQTJRLFNBQUEsR0FBQTNRLFNBQUEsTUFBRyxDQUFDO0lBQUEsT0FBTTVDLENBQUMsSUFBSSxJQUFJLEdBQUcsR0FBRyxHQUFHd1QsTUFBTSxDQUFDeFQsQ0FBQyxDQUFDLENBQUN5VCxPQUFPLENBQUN2VCxDQUFDLENBQUM7RUFBQSxDQUFDO0VBQ2hFLElBQU13VCxFQUFFLEdBQUcsU0FBTEEsRUFBRUEsQ0FBSTFULENBQUM7SUFBQSxJQUFFRSxDQUFDLEdBQUEwQyxTQUFBLENBQUF4QyxNQUFBLFFBQUF3QyxTQUFBLFFBQUEyUSxTQUFBLEdBQUEzUSxTQUFBLE1BQUcsQ0FBQztJQUFBLE9BQU01QyxDQUFDLElBQUksSUFBSSxHQUFHLEdBQUcsTUFBQW9GLE1BQUEsQ0FBTXBGLENBQUMsSUFBSSxDQUFDLEdBQUcsR0FBRyxHQUFHLEVBQUUsRUFBQW9GLE1BQUEsQ0FBR29PLE1BQU0sQ0FBQ3hULENBQUMsQ0FBQyxDQUFDeVQsT0FBTyxDQUFDdlQsQ0FBQyxDQUFDLENBQUU7RUFBQSxDQUFDO0VBQzFGLElBQU15VCxFQUFFLEdBQUc7SUFBRUMsU0FBUyxFQUFFLE9BQU87SUFBRTVHLE9BQU8sRUFBRSxTQUFTO0lBQUVZLFFBQVEsRUFBRSxFQUFFO0lBQUVFLEtBQUssRUFBRXVGLFFBQVE7SUFBRTFGLFVBQVUsRUFBRSxHQUFHO0lBQUVpQyxZQUFZLGlCQUFBeEssTUFBQSxDQUFpQmlDLEtBQUssQ0FBRTtJQUFFNkosVUFBVSxFQUFFO0VBQVMsQ0FBQztFQUNqSyxJQUFNMkMsRUFBRSxHQUFHO0lBQUVELFNBQVMsRUFBRSxPQUFPO0lBQUU1RyxPQUFPLEVBQUUsU0FBUztJQUFFWSxRQUFRLEVBQUUsRUFBRTtJQUFFa0csa0JBQWtCLEVBQUUsY0FBYztJQUFFNUMsVUFBVSxFQUFFO0VBQVMsQ0FBQztFQUM3SCxJQUFNNkMsSUFBSSxHQUFHLFNBQVBBLElBQUlBLENBQUl2RSxLQUFLLEVBQUUvTyxLQUFLO0lBQUEsb0JBQ3hCZ0csS0FBQSxDQUFBOEcsYUFBQTtNQUFLQyxHQUFHLEVBQUVnQztJQUFNLGdCQUNkL0ksS0FBQSxDQUFBOEcsYUFBQTtNQUFLRyxLQUFLLEVBQUU7UUFBRUUsUUFBUSxFQUFFLEVBQUU7UUFBRUUsS0FBSyxFQUFFO01BQU87SUFBRSxHQUFFMEIsS0FBVyxDQUFDLGVBQzFEL0ksS0FBQSxDQUFBOEcsYUFBQTtNQUFLRyxLQUFLLEVBQUU7UUFBRUUsUUFBUSxFQUFFLEVBQUU7UUFBRUQsVUFBVSxFQUFFO01BQUk7SUFBRSxHQUFFbE4sS0FBVyxDQUN4RCxDQUFDO0VBQUEsQ0FDUDtFQUNELG9CQUNFZ0csS0FBQSxDQUFBOEcsYUFBQTtJQUFLRyxLQUFLLEVBQUU7TUFBRU8sT0FBTyxFQUFFLE1BQU07TUFBRUksYUFBYSxFQUFFLFFBQVE7TUFBRUYsSUFBSSxFQUFFLENBQUM7TUFBRUMsU0FBUyxFQUFFLENBQUM7TUFBRUYsR0FBRyxFQUFFO0lBQUU7RUFBRSxnQkFDdEZ6SCxLQUFBLENBQUE4RyxhQUFBO0lBQUtHLEtBQUssRUFBRTtNQUFFTyxPQUFPLEVBQUUsTUFBTTtNQUFFQyxHQUFHLEVBQUUsRUFBRTtNQUFFOEYsUUFBUSxFQUFFLE1BQU07TUFBRTVFLFVBQVUsRUFBRTtJQUFFO0VBQUUsR0FDdkUyRSxJQUFJLENBQUMsUUFBUSxLQUFBM08sTUFBQSxDQUFLeEYsQ0FBQyxDQUFDMlAsQ0FBQyxDQUFDMEUsR0FBRyxDQUFDLFVBQU8sQ0FBQyxFQUNsQ0YsSUFBSSxDQUFDLEtBQUssS0FBQTNPLE1BQUEsQ0FBS3hGLENBQUMsQ0FBQzJQLENBQUMsQ0FBQzJFLEdBQUcsQ0FBQyxVQUFPLENBQUMsRUFDL0JILElBQUksQ0FBQyxVQUFVLEtBQUEzTyxNQUFBLENBQUt4RixDQUFDLENBQUMyUCxDQUFDLENBQUM0RSxVQUFVLEVBQUUsQ0FBQyxDQUFDLE9BQUksQ0FBQyxFQUMzQ0osSUFBSSxDQUFDLFFBQVEsS0FBQTNPLE1BQUEsQ0FBS3hGLENBQUMsQ0FBQzJQLENBQUMsQ0FBQzZFLFFBQVEsRUFBRSxDQUFDLENBQUMsT0FBSSxDQUFDLEVBQ3ZDTCxJQUFJLENBQUMsTUFBTSxLQUFBM08sTUFBQSxDQUFLc08sRUFBRSxDQUFDbkUsQ0FBQyxDQUFDOEUsSUFBSSxDQUFDLFVBQU8sQ0FBQyxFQUNsQ04sSUFBSSxDQUFDLE1BQU0sS0FBQTNPLE1BQUEsQ0FBS3hGLENBQUMsQ0FBQzJQLENBQUMsQ0FBQytFLFVBQVUsRUFBRSxDQUFDLENBQUMsT0FBSSxDQUNwQyxDQUFDLGVBQ043TixLQUFBLENBQUE4RyxhQUFBO0lBQUtHLEtBQUssRUFBRTtNQUFFTyxPQUFPLEVBQUUsTUFBTTtNQUFFQyxHQUFHLEVBQUUsRUFBRTtNQUFFa0IsVUFBVSxFQUFFLENBQUM7TUFBRTZCLFVBQVUsRUFBRSxZQUFZO01BQUVFLFFBQVEsRUFBRTtJQUFRO0VBQUUsZ0JBQ25HMUssS0FBQSxDQUFBOEcsYUFBQTtJQUFPRyxLQUFLLEVBQUU7TUFBRTZHLGNBQWMsRUFBRTtJQUFXO0VBQUUsZ0JBQzNDOU4sS0FBQSxDQUFBOEcsYUFBQSw2QkFBTzlHLEtBQUEsQ0FBQThHLGFBQUEsMEJBQ0w5RyxLQUFBLENBQUE4RyxhQUFBO0lBQUlHLEtBQUssRUFBQThHLGFBQUEsQ0FBQUEsYUFBQSxLQUFPYixFQUFFO01BQUVDLFNBQVMsRUFBRTtJQUFNO0VBQUcsR0FBQywwQkFBUSxDQUFDLGVBQUFuTixLQUFBLENBQUE4RyxhQUFBO0lBQUlHLEtBQUssRUFBRWlHO0VBQUcsR0FBQyxTQUFXLENBQUMsZUFBQWxOLEtBQUEsQ0FBQThHLGFBQUE7SUFBSUcsS0FBSyxFQUFFaUc7RUFBRyxHQUFDLFNBQVcsQ0FBQyxlQUFBbE4sS0FBQSxDQUFBOEcsYUFBQTtJQUFJRyxLQUFLLEVBQUVpRztFQUFHLEdBQUMsVUFBWSxDQUNqSSxDQUFRLENBQUMsZUFDYmxOLEtBQUEsQ0FBQThHLGFBQUEsZ0JBQ0dpRCxRQUFRLENBQUNpRSxXQUFXLENBQUNDLElBQUksQ0FBQ3ZJLEdBQUcsQ0FBQyxVQUFDck4sQ0FBQyxFQUFFTSxDQUFDO0lBQUEsb0JBQ2xDcUgsS0FBQSxDQUFBOEcsYUFBQTtNQUFJQyxHQUFHLEVBQUUxTyxDQUFDLENBQUMwUSxLQUFNO01BQUM5QixLQUFLLEVBQUU7UUFBRVAsVUFBVSxFQUFFL04sQ0FBQyxHQUFHLENBQUMsR0FBR2dJLE9BQU8sR0FBRztNQUFjO0lBQUUsZ0JBQ3ZFWCxLQUFBLENBQUE4RyxhQUFBO01BQUlHLEtBQUssRUFBQThHLGFBQUEsQ0FBQUEsYUFBQSxLQUFPWCxFQUFFO1FBQUVELFNBQVMsRUFBRTtNQUFNO0lBQUcsR0FBRTlVLENBQUMsQ0FBQzBRLEtBQVUsQ0FBQyxlQUN2RC9JLEtBQUEsQ0FBQThHLGFBQUE7TUFBSUcsS0FBSyxFQUFFbUc7SUFBRyxHQUFFSCxFQUFFLENBQUM1VSxDQUFDLENBQUM2VixPQUFPLENBQU0sQ0FBQyxlQUFBbE8sS0FBQSxDQUFBOEcsYUFBQTtNQUFJRyxLQUFLLEVBQUVtRztJQUFHLEdBQUVILEVBQUUsQ0FBQzVVLENBQUMsQ0FBQzhWLE9BQU8sQ0FBTSxDQUFDLGVBQUFuTyxLQUFBLENBQUE4RyxhQUFBO01BQUlHLEtBQUssRUFBRW1HO0lBQUcsR0FBRUgsRUFBRSxDQUFDNVUsQ0FBQyxDQUFDK1YsUUFBUSxDQUFNLENBQ3ZHLENBQUM7RUFBQSxDQUNOLENBQ0ksQ0FDRixDQUFDLEVBQ1ByRSxRQUFRLENBQUNzRSxRQUFRLENBQUMxVSxNQUFNLEdBQUcsQ0FBQyxpQkFDM0JxRyxLQUFBLENBQUE4RyxhQUFBO0lBQU9HLEtBQUssRUFBRTtNQUFFNkcsY0FBYyxFQUFFO0lBQVc7RUFBRSxnQkFDM0M5TixLQUFBLENBQUE4RyxhQUFBLDZCQUFPOUcsS0FBQSxDQUFBOEcsYUFBQSwwQkFDTDlHLEtBQUEsQ0FBQThHLGFBQUE7SUFBSUcsS0FBSyxFQUFBOEcsYUFBQSxDQUFBQSxhQUFBLEtBQU9iLEVBQUU7TUFBRUMsU0FBUyxFQUFFO0lBQU07RUFBRyxHQUFDLGNBQU0sQ0FBQyxlQUFBbk4sS0FBQSxDQUFBOEcsYUFBQTtJQUFJRyxLQUFLLEVBQUVpRztFQUFHLEdBQUMsa0JBQVUsQ0FBQyxlQUFBbE4sS0FBQSxDQUFBOEcsYUFBQTtJQUFJRyxLQUFLLEVBQUVpRztFQUFHLEdBQUMsS0FBTyxDQUFDLGVBQUFsTixLQUFBLENBQUE4RyxhQUFBO0lBQUlHLEtBQUssRUFBRWlHO0VBQUcsR0FBQyxjQUFNLENBQUMsZUFBQWxOLEtBQUEsQ0FBQThHLGFBQUE7SUFBSUcsS0FBSyxFQUFFaUc7RUFBRyxHQUFDLDBCQUFRLENBQUMsZUFBQWxOLEtBQUEsQ0FBQThHLGFBQUE7SUFBSUcsS0FBSyxFQUFFaUc7RUFBRyxHQUFDLHNCQUFjLENBQzFLLENBQVEsQ0FBQyxlQUNibE4sS0FBQSxDQUFBOEcsYUFBQSxnQkFDR2lELFFBQVEsQ0FBQ3NFLFFBQVEsQ0FBQzNJLEdBQUcsQ0FBQyxVQUFDck4sQ0FBQyxFQUFFTSxDQUFDO0lBQUEsb0JBQzFCcUgsS0FBQSxDQUFBOEcsYUFBQTtNQUFJQyxHQUFHLEVBQUUxTyxDQUFDLENBQUN5RSxJQUFLO01BQUNtSyxLQUFLLEVBQUU7UUFBRVAsVUFBVSxFQUFFL04sQ0FBQyxHQUFHLENBQUMsR0FBR2dJLE9BQU8sR0FBRztNQUFjO0lBQUUsZ0JBQ3RFWCxLQUFBLENBQUE4RyxhQUFBO01BQUlHLEtBQUssRUFBQThHLGFBQUEsQ0FBQUEsYUFBQSxLQUFPWCxFQUFFO1FBQUVELFNBQVMsRUFBRTtNQUFNO0lBQUcsR0FBRTlVLENBQUMsQ0FBQ3lFLElBQVMsQ0FBQyxlQUN0RGtELEtBQUEsQ0FBQThHLGFBQUE7TUFBSUcsS0FBSyxFQUFFbUc7SUFBRyxHQUFFalUsQ0FBQyxDQUFDZCxDQUFDLENBQUN3VixVQUFVLEVBQUUsQ0FBQyxDQUFNLENBQUMsZUFBQTdOLEtBQUEsQ0FBQThHLGFBQUE7TUFBSUcsS0FBSyxFQUFFbUc7SUFBRyxHQUFFalUsQ0FBQyxDQUFDZCxDQUFDLENBQUNvVixHQUFHLENBQU0sQ0FBQyxlQUFBek4sS0FBQSxDQUFBOEcsYUFBQTtNQUFJRyxLQUFLLEVBQUVtRztJQUFHLEdBQUVqVSxDQUFDLENBQUNkLENBQUMsQ0FBQ21WLEdBQUcsQ0FBTSxDQUFDLGVBQ3BHeE4sS0FBQSxDQUFBOEcsYUFBQTtNQUFJRyxLQUFLLEVBQUVtRztJQUFHLEdBQUVILEVBQUUsQ0FBQzVVLENBQUMsQ0FBQ3VWLElBQUksQ0FBTSxDQUFDLGVBQUE1TixLQUFBLENBQUE4RyxhQUFBO01BQUlHLEtBQUssRUFBRW1HO0lBQUcsR0FBRWpVLENBQUMsQ0FBQ2QsQ0FBQyxDQUFDc1YsUUFBUSxFQUFFLENBQUMsQ0FBTSxDQUNuRSxDQUFDO0VBQUEsQ0FDTixDQUNJLENBQ0YsQ0FFTixDQUNGLENBQUM7QUFFVjs7QUFFQTtBQUNBO0FBQ0E7O0FBRUEsSUFBTVcsYUFBYSxHQUFHLElBQUk7O0FBRTFCO0FBQ0E7QUFDQSxTQUFTQyxVQUFVQSxDQUFDQyxNQUFNLEVBQUVDLElBQUksRUFBRTtFQUNoQyxJQUFJRCxNQUFNLENBQUM3VSxNQUFNLElBQUkyVSxhQUFhLEdBQUcsQ0FBQyxFQUFFLE9BQU9FLE1BQU07RUFDckQsSUFBTUUsR0FBRyxHQUFHLEVBQUU7RUFDZCxJQUFJQyxNQUFNLEdBQUcsQ0FBQyxDQUFDO0lBQUVDLEVBQUUsR0FBRyxJQUFJO0lBQUVDLEVBQUUsR0FBRyxJQUFJO0VBQ3JDLElBQU1DLEtBQUssR0FBRyxTQUFSQSxLQUFLQSxDQUFBLEVBQVM7SUFDbEIsSUFBSUYsRUFBRSxJQUFJLElBQUksRUFBRTtJQUNoQixJQUFJQSxFQUFFLEtBQUtDLEVBQUUsRUFBRUgsR0FBRyxDQUFDMVIsSUFBSSxDQUFDNFIsRUFBRSxDQUFDLENBQUMsS0FDdkIsSUFBSUEsRUFBRSxDQUFDeFcsQ0FBQyxJQUFJeVcsRUFBRSxDQUFDelcsQ0FBQyxFQUFFc1csR0FBRyxDQUFDMVIsSUFBSSxDQUFDNFIsRUFBRSxFQUFFQyxFQUFFLENBQUMsQ0FBQyxLQUNuQ0gsR0FBRyxDQUFDMVIsSUFBSSxDQUFDNlIsRUFBRSxFQUFFRCxFQUFFLENBQUM7SUFDckJBLEVBQUUsR0FBR0MsRUFBRSxHQUFHLElBQUk7RUFDaEIsQ0FBQztFQUFDLElBQUFFLFVBQUEsR0FBQXRULDBCQUFBLENBQ2MrUyxNQUFNO0lBQUFRLE1BQUE7RUFBQTtJQUF0QixLQUFBRCxVQUFBLENBQUFuVCxDQUFBLE1BQUFvVCxNQUFBLEdBQUFELFVBQUEsQ0FBQXhXLENBQUEsSUFBQXdCLElBQUEsR0FBd0I7TUFBQSxJQUFiWCxDQUFDLEdBQUE0VixNQUFBLENBQUFoVixLQUFBO01BQ1YsSUFBSVosQ0FBQyxDQUFDRyxDQUFDLElBQUksSUFBSSxFQUFFO1FBQUV1VixLQUFLLENBQUMsQ0FBQztRQUFFSCxNQUFNLEdBQUcsQ0FBQyxDQUFDO1FBQUVELEdBQUcsQ0FBQzFSLElBQUksQ0FBQzVELENBQUMsQ0FBQztRQUFFO01BQVU7TUFDaEUsSUFBTW9MLENBQUMsR0FBR2hHLElBQUksQ0FBQ3lRLEdBQUcsQ0FBQ1gsYUFBYSxHQUFHLENBQUMsRUFBRTlQLElBQUksQ0FBQ0ksS0FBSyxDQUFFeEYsQ0FBQyxDQUFDaEIsQ0FBQyxHQUFHcVcsSUFBSSxHQUFJSCxhQUFhLENBQUMsQ0FBQztNQUMvRSxJQUFJOUosQ0FBQyxLQUFLbUssTUFBTSxFQUFFO1FBQUVHLEtBQUssQ0FBQyxDQUFDO1FBQUVILE1BQU0sR0FBR25LLENBQUM7TUFBRTtNQUN6QyxJQUFJb0ssRUFBRSxJQUFJLElBQUksRUFBRTtRQUFFQSxFQUFFLEdBQUdDLEVBQUUsR0FBR3pWLENBQUM7TUFBRSxDQUFDLE1BQzNCO1FBQUUsSUFBSUEsQ0FBQyxDQUFDRyxDQUFDLEdBQUdxVixFQUFFLENBQUNyVixDQUFDLEVBQUVxVixFQUFFLEdBQUd4VixDQUFDO1FBQUUsSUFBSUEsQ0FBQyxDQUFDRyxDQUFDLEdBQUdzVixFQUFFLENBQUN0VixDQUFDLEVBQUVzVixFQUFFLEdBQUd6VixDQUFDO01BQUU7SUFDekQ7RUFBQyxTQUFBc0ssR0FBQTtJQUFBcUwsVUFBQSxDQUFBNVcsQ0FBQSxDQUFBdUwsR0FBQTtFQUFBO0lBQUFxTCxVQUFBLENBQUE1VixDQUFBO0VBQUE7RUFDRDJWLEtBQUssQ0FBQyxDQUFDO0VBQ1AsT0FBT0osR0FBRztBQUNaO0FBRUEsU0FBU1EsUUFBUUEsQ0FBQ0MsSUFBSSxFQUFnQjtFQUFBLElBQWRDLFFBQVEsR0FBQWpULFNBQUEsQ0FBQXhDLE1BQUEsUUFBQXdDLFNBQUEsUUFBQTJRLFNBQUEsR0FBQTNRLFNBQUEsTUFBRyxDQUFDO0VBQ2xDLElBQU1rVCxLQUFLLEdBQUcsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLENBQUM7RUFDeEUsU0FBQUMsR0FBQSxNQUFBQyxNQUFBLEdBQWdCRixLQUFLLEVBQUFDLEdBQUEsR0FBQUMsTUFBQSxDQUFBNVYsTUFBQSxFQUFBMlYsR0FBQTtJQUFoQixJQUFNMVQsQ0FBQyxHQUFBMlQsTUFBQSxDQUFBRCxHQUFBO0lBQVcsSUFBSUgsSUFBSSxHQUFHdlQsQ0FBQyxJQUFJd1QsUUFBUSxFQUFFLE9BQU94VCxDQUFDO0VBQUM7RUFDMUQsT0FBTyxJQUFJO0FBQ2I7O0FBRUE7QUFDQSxTQUFTNFQsY0FBY0EsQ0FBQ3ZFLE1BQU0sRUFBRTtFQUM5QixJQUFNd0UsRUFBRSxHQUFHLElBQUkvUSxJQUFJLENBQUN1TSxNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUN0QixJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMrRixTQUFTLENBQUMsQ0FBQ0MsT0FBTyxDQUFDLENBQUM7RUFDMUQsSUFBTUMsTUFBTSxHQUFHO0lBQUUvSCxHQUFHLEVBQUUsRUFBRTtJQUFFZ0ksR0FBRyxFQUFFLEVBQUU7SUFBRUMsR0FBRyxFQUFFLEVBQUU7SUFBRUMsR0FBRyxFQUFFO0VBQUcsQ0FBQztFQUNyRCxJQUFNQyxLQUFLLEdBQUcsRUFBRTtFQUNoQixJQUFJdkIsSUFBSSxHQUFHLENBQUM7SUFBRXdCLE1BQU0sR0FBRyxLQUFLO0lBQUVDLE9BQU8sR0FBRyxDQUFDO0VBQ3pDakYsTUFBTSxDQUFDb0IsT0FBTyxDQUFDLFVBQUNwSCxDQUFDLEVBQUVrTCxFQUFFLEVBQUs7SUFDeEIsSUFBSUEsRUFBRSxHQUFHLENBQUMsRUFBRSxLQUFLLElBQU1ySCxDQUFDLElBQUk4RyxNQUFNLEVBQUVBLE1BQU0sQ0FBQzlHLENBQUMsQ0FBQyxDQUFDOUwsSUFBSSxDQUFDO01BQUU1RSxDQUFDLEVBQUVxVyxJQUFJO01BQUVsVixDQUFDLEVBQUU7SUFBSyxDQUFDLENBQUM7SUFDeEV5VyxLQUFLLENBQUNoVCxJQUFJLENBQUM7TUFBRTVFLENBQUMsRUFBRSxDQUFDLElBQUlzRyxJQUFJLENBQUN1RyxDQUFDLENBQUMwRSxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMrRixTQUFTLENBQUMsQ0FBQ0MsT0FBTyxDQUFDLENBQUMsR0FBR0YsRUFBRSxJQUFJLElBQUk7TUFBRTFHLEtBQUssRUFBRTlELENBQUMsQ0FBQzhEO0lBQU0sQ0FBQyxDQUFDO0lBQUMsSUFBQXFILFVBQUEsR0FBQTNVLDBCQUFBLENBQ3pFd0osQ0FBQyxDQUFDMEUsSUFBSTtNQUFBMEcsTUFBQTtJQUFBO01BQXRCLEtBQUFELFVBQUEsQ0FBQXhVLENBQUEsTUFBQXlVLE1BQUEsR0FBQUQsVUFBQSxDQUFBN1gsQ0FBQSxJQUFBd0IsSUFBQSxHQUF3QjtRQUFBLElBQUF1VyxnQkFBQSxFQUFBQyxtQkFBQSxFQUFBQyxnQkFBQSxFQUFBQyxnQkFBQSxFQUFBQyxpQkFBQSxFQUFBQyxvQkFBQTtRQUFBLElBQWIvVyxDQUFDLEdBQUF5VyxNQUFBLENBQUFyVyxLQUFBO1FBQ1YsSUFBTTVCLENBQUMsR0FBRyxDQUFDLElBQUlzRyxJQUFJLENBQUM5RSxDQUFDLENBQUM4VixTQUFTLENBQUMsQ0FBQ0MsT0FBTyxDQUFDLENBQUMsR0FBR0YsRUFBRSxJQUFJLElBQUk7UUFDdkRoQixJQUFJLEdBQUdqUSxJQUFJLENBQUNnUCxHQUFHLENBQUNpQixJQUFJLEVBQUVyVyxDQUFDLENBQUM7UUFDeEIsSUFBSXdCLENBQUMsQ0FBQ2dYLGFBQWEsSUFBSSxJQUFJLEVBQUVYLE1BQU0sR0FBRyxJQUFJO1FBQzFDTCxNQUFNLENBQUMvSCxHQUFHLENBQUM3SyxJQUFJLENBQUM7VUFBRTVFLENBQUMsRUFBREEsQ0FBQztVQUFFbUIsQ0FBQyxHQUFBK1csZ0JBQUEsR0FBRTFXLENBQUMsQ0FBQ2dYLGFBQWEsY0FBQU4sZ0JBQUEsY0FBQUEsZ0JBQUEsR0FBSTtRQUFLLENBQUMsQ0FBQztRQUNsRFYsTUFBTSxDQUFDQyxHQUFHLENBQUM3UyxJQUFJLENBQUM7VUFBRTVFLENBQUMsRUFBREEsQ0FBQztVQUFFbUIsQ0FBQyxHQUFBZ1gsbUJBQUEsR0FBRTNXLENBQUMsQ0FBQ2lYLGdCQUFnQixjQUFBTixtQkFBQSxjQUFBQSxtQkFBQSxHQUFJO1FBQUssQ0FBQyxDQUFDO1FBQ3JEWCxNQUFNLENBQUNFLEdBQUcsQ0FBQzlTLElBQUksQ0FBQztVQUFFNUUsQ0FBQyxFQUFEQSxDQUFDO1VBQUVtQixDQUFDLEdBQUFpWCxnQkFBQSxHQUFFNVcsQ0FBQyxDQUFDa1gsYUFBYSxjQUFBTixnQkFBQSxjQUFBQSxnQkFBQSxHQUFJO1FBQUssQ0FBQyxDQUFDO1FBQ2xEWixNQUFNLENBQUNHLEdBQUcsQ0FBQy9TLElBQUksQ0FBQztVQUFFNUUsQ0FBQyxFQUFEQSxDQUFDO1VBQUVtQixDQUFDLEdBQUFrWCxnQkFBQSxHQUFFN1csQ0FBQyxDQUFDbVgsYUFBYSxjQUFBTixnQkFBQSxjQUFBQSxnQkFBQSxHQUFJO1FBQUssQ0FBQyxDQUFDO1FBQ2xEUCxPQUFPLEdBQUcxUixJQUFJLENBQUNnUCxHQUFHLENBQUMwQyxPQUFPLEdBQUFRLGlCQUFBLEdBQUU5VyxDQUFDLENBQUNnWCxhQUFhLGNBQUFGLGlCQUFBLGNBQUFBLGlCQUFBLEdBQUksQ0FBQyxHQUFBQyxvQkFBQSxHQUFFL1csQ0FBQyxDQUFDaVgsZ0JBQWdCLGNBQUFGLG9CQUFBLGNBQUFBLG9CQUFBLEdBQUksQ0FBQyxDQUFDO01BQzVFO0lBQUMsU0FBQWpOLEdBQUE7TUFBQTBNLFVBQUEsQ0FBQWpZLENBQUEsQ0FBQXVMLEdBQUE7SUFBQTtNQUFBME0sVUFBQSxDQUFBalgsQ0FBQTtJQUFBO0VBQ0gsQ0FBQyxDQUFDO0VBQ0ZzVixJQUFJLEdBQUdqUSxJQUFJLENBQUNnUCxHQUFHLENBQUMsQ0FBQyxFQUFFaUIsSUFBSSxDQUFDO0VBQ3hCLE9BQU87SUFBRW1CLE1BQU0sRUFBTkEsTUFBTTtJQUFFSSxLQUFLLEVBQUxBLEtBQUs7SUFBRXZCLElBQUksRUFBSkEsSUFBSTtJQUFFd0IsTUFBTSxFQUFOQSxNQUFNO0lBQUVlLFFBQVEsRUFBRXhTLElBQUksQ0FBQ2dQLEdBQUcsQ0FBQyxFQUFFLEVBQUVoUCxJQUFJLENBQUN5UyxJQUFJLENBQUNmLE9BQU8sR0FBRyxFQUFFLENBQUMsR0FBRyxFQUFFO0VBQUUsQ0FBQztBQUM5RjtBQUVBLFNBQVNnQixVQUFVQSxDQUFDMUMsTUFBTSxFQUFFQyxJQUFJLEVBQUUwQyxJQUFJLEVBQVk7RUFBQSxJQUFWQyxJQUFJLEdBQUFqVixTQUFBLENBQUF4QyxNQUFBLFFBQUF3QyxTQUFBLFFBQUEyUSxTQUFBLEdBQUEzUSxTQUFBLE1BQUcsQ0FBQztFQUM5QyxJQUFNa1YsR0FBRyxHQUFHOUMsVUFBVSxDQUFDQyxNQUFNLEVBQUVDLElBQUksQ0FBQztFQUNwQyxJQUFJaFYsQ0FBQyxHQUFHLEVBQUU7SUFBRTZYLEdBQUcsR0FBRyxLQUFLO0VBQUMsSUFBQUMsVUFBQSxHQUFBOVYsMEJBQUEsQ0FDUjRWLEdBQUc7SUFBQUcsTUFBQTtFQUFBO0lBQW5CLEtBQUFELFVBQUEsQ0FBQTNWLENBQUEsTUFBQTRWLE1BQUEsR0FBQUQsVUFBQSxDQUFBaFosQ0FBQSxJQUFBd0IsSUFBQSxHQUFxQjtNQUFBLElBQVZYLENBQUMsR0FBQW9ZLE1BQUEsQ0FBQXhYLEtBQUE7TUFDVixJQUFJWixDQUFDLENBQUNHLENBQUMsSUFBSSxJQUFJLEVBQUU7UUFBRStYLEdBQUcsR0FBRyxLQUFLO1FBQUU7TUFBVTtNQUMxQyxJQUFNL04sQ0FBQyxHQUFJbkssQ0FBQyxDQUFDaEIsQ0FBQyxHQUFHcVcsSUFBSSxHQUFJLElBQUk7TUFDN0IsSUFBTXBWLENBQUMsR0FBRyxHQUFHLEdBQUksQ0FBQ21GLElBQUksQ0FBQ3lRLEdBQUcsQ0FBQ3pRLElBQUksQ0FBQ2dQLEdBQUcsQ0FBQ3BVLENBQUMsQ0FBQ0csQ0FBQyxFQUFFNlgsSUFBSSxDQUFDLEVBQUVELElBQUksQ0FBQyxHQUFHQyxJQUFJLEtBQUtELElBQUksR0FBR0MsSUFBSSxDQUFDLEdBQUksR0FBRztNQUNwRjNYLENBQUMsT0FBQWtGLE1BQUEsQ0FBTzJTLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxFQUFBM1MsTUFBQSxDQUFHNEUsQ0FBQyxDQUFDeUosT0FBTyxDQUFDLENBQUMsQ0FBQyxPQUFBck8sTUFBQSxDQUFJdEYsQ0FBQyxDQUFDMlQsT0FBTyxDQUFDLENBQUMsQ0FBQyxNQUFHO01BQ3pEc0UsR0FBRyxHQUFHLElBQUk7SUFDWjtFQUFDLFNBQUE1TixHQUFBO0lBQUE2TixVQUFBLENBQUFwWixDQUFBLENBQUF1TCxHQUFBO0VBQUE7SUFBQTZOLFVBQUEsQ0FBQXBZLENBQUE7RUFBQTtFQUNELE9BQU9NLENBQUM7QUFDVjtBQUVBLFNBQVNnWSxVQUFVQSxDQUFBQyxLQUFBLEVBQTJNO0VBQUEsSUFBQUMsT0FBQSxFQUFBQyxPQUFBO0VBQUEsSUFBeE1DLE1BQU0sR0FBQUgsS0FBQSxDQUFORyxNQUFNO0lBQUVDLE1BQU0sR0FBQUosS0FBQSxDQUFOSSxNQUFNO0lBQUVDLE1BQU0sR0FBQUwsS0FBQSxDQUFOSyxNQUFNO0lBQUVaLElBQUksR0FBQU8sS0FBQSxDQUFKUCxJQUFJO0lBQUFhLFVBQUEsR0FBQU4sS0FBQSxDQUFFTixJQUFJO0lBQUpBLElBQUksR0FBQVksVUFBQSxjQUFHLENBQUMsR0FBQUEsVUFBQTtJQUFFQyxLQUFLLEdBQUFQLEtBQUEsQ0FBTE8sS0FBSztJQUFFeEQsSUFBSSxHQUFBaUQsS0FBQSxDQUFKakQsSUFBSTtJQUFFeUQsTUFBTSxHQUFBUixLQUFBLENBQU5RLE1BQU07SUFBRWxDLEtBQUssR0FBQTBCLEtBQUEsQ0FBTDFCLEtBQUs7SUFBRW1DLGNBQWMsR0FBQVQsS0FBQSxDQUFkUyxjQUFjO0lBQUVDLE1BQU0sR0FBQVYsS0FBQSxDQUFOVSxNQUFNO0lBQUVDLFNBQVMsR0FBQVgsS0FBQSxDQUFUVyxTQUFTO0lBQUFDLFlBQUEsR0FBQVosS0FBQSxDQUFFYSxNQUFNO0lBQU5BLE1BQU0sR0FBQUQsWUFBQSxjQUFHLFVBQVUsR0FBQUEsWUFBQTtJQUFBRSxhQUFBLEdBQUFkLEtBQUEsQ0FBRWUsT0FBTztJQUFQQSxPQUFPLEdBQUFELGFBQUEsY0FBRyxFQUFFLEdBQUFBLGFBQUE7SUFBQUUsZUFBQSxHQUFBaEIsS0FBQSxDQUFFaUIsU0FBUztJQUFUQSxTQUFTLEdBQUFELGVBQUEsY0FBRyxLQUFLLEdBQUFBLGVBQUE7SUFBQUUsVUFBQSxHQUFBbEIsS0FBQSxDQUFFbUIsSUFBSTtJQUFKQSxJQUFJLEdBQUFELFVBQUEsY0FBRyxVQUFBclosQ0FBQztNQUFBLE9BQUlBLENBQUM7SUFBQSxJQUFBcVosVUFBQTtJQUFBRSxVQUFBLEdBQUFwQixLQUFBLENBQUVxQixJQUFJO0lBQUpBLElBQUksR0FBQUQsVUFBQSxjQUFHLElBQUksR0FBQUEsVUFBQTtJQUFBRSxVQUFBLEdBQUF0QixLQUFBLENBQUV1QixJQUFJO0lBQUpBLElBQUksR0FBQUQsVUFBQSxjQUFHLElBQUksR0FBQUEsVUFBQTtFQUN4TixJQUFBRSxRQUFBLEdBQTBDN1MsTUFBTTtJQUF4Q0ssR0FBRyxHQUFBd1MsUUFBQSxDQUFIeFMsR0FBRztJQUFFa00sUUFBUSxHQUFBc0csUUFBQSxDQUFSdEcsUUFBUTtJQUFFaE0sS0FBSyxHQUFBc1MsUUFBQSxDQUFMdFMsS0FBSztJQUFFRCxPQUFPLEdBQUF1UyxRQUFBLENBQVB2UyxPQUFPO0VBQ3JDLElBQU13UyxFQUFFLEdBQUcsRUFBRTtJQUFFQyxHQUFHLEdBQUcsRUFBRTtFQUN2QixJQUFNQyxHQUFHLEdBQUcsU0FBTkEsR0FBR0EsQ0FBRzlaLENBQUM7SUFBQSxPQUFJLEdBQUcsR0FBSSxDQUFDQSxDQUFDLEdBQUc2WCxJQUFJLEtBQUtELElBQUksR0FBR0MsSUFBSSxDQUFDLEdBQUksR0FBRztFQUFBO0VBQ3pELE9BQU8sQ0FBQU8sT0FBQSxHQUFBM1IsS0FBSyxFQUFDOEcsYUFBYSxDQUFBMUssS0FBQSxDQUFBdVYsT0FBQSxHQUFDLEtBQUssRUFBRTtJQUFFMUssS0FBSyxFQUFFO01BQUVxTSxRQUFRLEVBQUUsVUFBVTtNQUFFQyxVQUFVLEVBQUVKLEVBQUU7TUFBRWpMLFdBQVcsRUFBRWtMLEdBQUc7TUFBRXZCLE1BQU0sRUFBTkEsTUFBTTtNQUFFMkIsWUFBWSxFQUFFbkIsU0FBUyxHQUFHLEVBQUUsR0FBRztJQUFHO0VBQUUsQ0FBQyxFQUNoSixDQUFBVCxPQUFBLEdBQUE1UixLQUFLLEVBQUM4RyxhQUFhLENBQUExSyxLQUFBLENBQUF3VixPQUFBLEdBQUMsS0FBSyxFQUFFO0lBQ3pCNkIsT0FBTyxFQUFFLGNBQWM7SUFBRUMsbUJBQW1CLEVBQUUsTUFBTTtJQUNwRHpNLEtBQUssRUFBRTtNQUFFcU0sUUFBUSxFQUFFLFVBQVU7TUFBRUssS0FBSyxFQUFFLENBQUM7TUFBRUMsS0FBSyxFQUFFLE1BQU07TUFBRS9CLE1BQU0sRUFBRSxNQUFNO01BQUVsTCxNQUFNLGVBQUFoSSxNQUFBLENBQWUrQixHQUFHLENBQUU7TUFBRW1ULFNBQVMsRUFBRSxZQUFZO01BQUVuTixVQUFVLEVBQUU7SUFBYztFQUN6SixDQUFDLEVBQUEvSCxNQUFBLENBQUEzRCxrQkFBQSxDQUNJOFcsTUFBTSxDQUFDcE0sR0FBRyxDQUFDLFVBQUFuTSxDQUFDO0lBQUEsT0FBSXlHLEtBQUssQ0FBQzhHLGFBQWEsQ0FBQyxNQUFNLEVBQUU7TUFDN0NDLEdBQUcsRUFBRSxHQUFHLEdBQUd4TixDQUFDO01BQUV1YSxFQUFFLEVBQUUsQ0FBQztNQUFFQyxFQUFFLEVBQUUsSUFBSTtNQUFFQyxFQUFFLEVBQUVYLEdBQUcsQ0FBQzlaLENBQUMsQ0FBQztNQUFFMGEsRUFBRSxFQUFFWixHQUFHLENBQUM5WixDQUFDLENBQUM7TUFDckQyYSxNQUFNLEVBQUV0VCxLQUFLO01BQUV1VCxXQUFXLEVBQUUsQ0FBQztNQUFFQyxlQUFlLEVBQUUsS0FBSztNQUFFQyxZQUFZLEVBQUU7SUFDdkUsQ0FBQyxDQUFDO0VBQUEsRUFBQyxHQUFBclosa0JBQUEsQ0FDQWtYLE1BQU0sQ0FBQ3hNLEdBQUcsQ0FBQyxVQUFBdE4sQ0FBQztJQUFBLE9BQUk0SCxLQUFLLENBQUM4RyxhQUFhLENBQUMsTUFBTSxFQUFFO01BQzdDQyxHQUFHLEVBQUUsR0FBRyxHQUFHM08sQ0FBQztNQUFFMGIsRUFBRSxFQUFHMWIsQ0FBQyxHQUFHcVcsSUFBSSxHQUFJLElBQUk7TUFBRXNGLEVBQUUsRUFBRzNiLENBQUMsR0FBR3FXLElBQUksR0FBSSxJQUFJO01BQUV1RixFQUFFLEVBQUUsQ0FBQztNQUFFQyxFQUFFLEVBQUUsR0FBRztNQUMxRUMsTUFBTSxFQUFFdFQsS0FBSztNQUFFdVQsV0FBVyxFQUFFLENBQUM7TUFBRUMsZUFBZSxFQUFFLEtBQUs7TUFBRUMsWUFBWSxFQUFFO0lBQ3ZFLENBQUMsQ0FBQztFQUFBLEVBQUMsR0FBQXJaLGtCQUFBLENBQ0FnVixLQUFLLENBQUN0SyxHQUFHLENBQUMsVUFBQ2pMLENBQUMsRUFBRTlCLENBQUM7SUFBQSxPQUFLcUgsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLE1BQU0sRUFBRTtNQUNqREMsR0FBRyxFQUFFLEdBQUcsR0FBR3BPLENBQUM7TUFBRW1iLEVBQUUsRUFBR3JaLENBQUMsQ0FBQ3JDLENBQUMsR0FBR3FXLElBQUksR0FBSSxJQUFJO01BQUVzRixFQUFFLEVBQUd0WixDQUFDLENBQUNyQyxDQUFDLEdBQUdxVyxJQUFJLEdBQUksSUFBSTtNQUFFdUYsRUFBRSxFQUFFLENBQUM7TUFBRUMsRUFBRSxFQUFFLEdBQUc7TUFDOUVDLE1BQU0sRUFBRXRILFFBQVE7TUFBRXVILFdBQVcsRUFBRSxHQUFHO01BQUVDLGVBQWUsRUFBRSxLQUFLO01BQUVDLFlBQVksRUFBRTtJQUM1RSxDQUFDLENBQUM7RUFBQSxFQUFDLEdBQUFyWixrQkFBQSxDQUNBeVgsT0FBTyxHQUFBelgsa0JBQUEsQ0FDUGlYLEtBQUssQ0FBQ3ZNLEdBQUcsQ0FBQyxVQUFDNE8sRUFBRSxFQUFFM2IsQ0FBQztJQUFBLE9BQUtxSCxLQUFLLENBQUM4RyxhQUFhLENBQUMsTUFBTSxFQUFFO01BQ2xEQyxHQUFHLEVBQUUsR0FBRyxHQUFHcE8sQ0FBQztNQUFFYyxDQUFDLEVBQUU2YSxFQUFFLENBQUM3YSxDQUFDO01BQUU4YSxJQUFJLEVBQUUsTUFBTTtNQUFFTCxNQUFNLEVBQUVJLEVBQUUsQ0FBQ2pOLEtBQUs7TUFBRThNLFdBQVcsRUFBRUcsRUFBRSxDQUFDVixLQUFLO01BQzVFUSxlQUFlLEVBQUVFLEVBQUUsQ0FBQ0UsSUFBSTtNQUFFSCxZQUFZLEVBQUUsb0JBQW9CO01BQUVJLGNBQWMsRUFBRTtJQUNoRixDQUFDLENBQUM7RUFBQSxFQUFDLEVBQ0wsQ0FBQyxFQUFBOVYsTUFBQSxDQUFBM0Qsa0JBQUEsQ0FFRThXLE1BQU0sQ0FBQ3BNLEdBQUcsQ0FBQyxVQUFBbk0sQ0FBQztJQUFBLE9BQUl5RyxLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO01BQzVDQyxHQUFHLEVBQUUsSUFBSSxHQUFHeE4sQ0FBQztNQUNiME4sS0FBSyxFQUFFO1FBQUVxTSxRQUFRLEVBQUUsVUFBVTtRQUFFb0IsS0FBSyxFQUFFLE1BQU07UUFBRUMsWUFBWSxFQUFFLENBQUM7UUFBRUMsR0FBRyxLQUFBalcsTUFBQSxDQUFLMFUsR0FBRyxDQUFDOVosQ0FBQyxDQUFDLE1BQUc7UUFBRXNiLFNBQVMsRUFBRSxrQkFBa0I7UUFBRTFOLFFBQVEsRUFBRSxFQUFFO1FBQUVFLEtBQUssRUFBRTNHLEdBQUc7UUFBRTBHLFVBQVUsRUFBRTtNQUFFO0lBQzNKLENBQUMsRUFBRXlMLElBQUksQ0FBQ3RaLENBQUMsQ0FBQyxDQUFDO0VBQUEsRUFBQyxJQUNaeUcsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUN6QkcsS0FBSyxFQUFFO01BQUVxTSxRQUFRLEVBQUUsVUFBVTtNQUFFd0IsSUFBSSxFQUFFLENBQUMzQixFQUFFO01BQUV5QixHQUFHLEVBQUUsQ0FBQztNQUFFRyxNQUFNLEVBQUUsQ0FBQztNQUFFbkIsS0FBSyxFQUFFLEVBQUU7TUFBRXBNLE9BQU8sRUFBRSxNQUFNO01BQUVnRCxVQUFVLEVBQUUsUUFBUTtNQUFFd0ssY0FBYyxFQUFFO0lBQVM7RUFDMUksQ0FBQyxFQUFFaFYsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLE1BQU0sRUFBRTtJQUFFRyxLQUFLLEVBQUU7TUFBRTROLFNBQVMsRUFBRSxnQkFBZ0I7TUFBRXBLLFVBQVUsRUFBRSxRQUFRO01BQUV0RCxRQUFRLEVBQUUsRUFBRTtNQUFFRSxLQUFLLEVBQUV1RjtJQUFTO0VBQUUsQ0FBQyxFQUFFbUYsTUFBTSxDQUFDLENBQUM7RUFDeEk7RUFDQUksY0FBYyxJQUFJbkMsS0FBSyxDQUFDdEssR0FBRyxDQUFDLFVBQUNqTCxDQUFDLEVBQUU5QixDQUFDO0lBQUEsT0FBS3FILEtBQUssQ0FBQzhHLGFBQWEsQ0FBQyxLQUFLLEVBQUU7TUFDL0RDLEdBQUcsRUFBRSxJQUFJLEdBQUdwTyxDQUFDO01BQ2JzTyxLQUFLLEVBQUU7UUFBRXFNLFFBQVEsRUFBRSxVQUFVO1FBQUV3QixJQUFJLEtBQUFuVyxNQUFBLENBQU1sRSxDQUFDLENBQUNyQyxDQUFDLEdBQUdxVyxJQUFJLEdBQUksR0FBRyxNQUFHO1FBQUVtRyxHQUFHLEVBQUUsQ0FBQztRQUFFckIsVUFBVSxFQUFFLENBQUM7UUFBRXBNLFFBQVEsRUFBRSxFQUFFO1FBQUVzRCxVQUFVLEVBQUUsUUFBUTtRQUFFL0QsVUFBVSxFQUFFL0YsT0FBTztRQUFFMEcsS0FBSyxFQUFFM0csR0FBRztRQUFFNkYsT0FBTyxFQUFFLE9BQU87UUFBRUMsWUFBWSxFQUFFO01BQUU7SUFDL0wsQ0FBQyxFQUFFL0wsQ0FBQyxDQUFDc08sS0FBSyxDQUFDO0VBQUEsRUFBQztFQUNaO0VBQ0FxSixNQUFNLENBQUN6WSxNQUFNLEdBQUcsQ0FBQyxJQUFJcUcsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUM5Q0csS0FBSyxFQUFFO01BQUVxTSxRQUFRLEVBQUUsVUFBVTtNQUFFb0IsS0FBSyxFQUFFLENBQUM7TUFBRUUsR0FBRyxFQUFFekMsY0FBYyxHQUFHLEVBQUUsR0FBRyxDQUFDO01BQUUzSyxPQUFPLEVBQUUsTUFBTTtNQUFFSSxhQUFhLEVBQUUrSyxTQUFTLEdBQUcsS0FBSyxHQUFHLFFBQVE7TUFBRWxMLEdBQUcsRUFBRWtMLFNBQVMsR0FBRyxFQUFFLEdBQUcsQ0FBQztNQUFFeEwsUUFBUSxFQUFFLEVBQUU7TUFBRVQsVUFBVSxFQUFFL0YsT0FBTztNQUFFMEcsS0FBSyxFQUFFM0csR0FBRztNQUFFNkYsT0FBTyxFQUFFLFNBQVM7TUFBRUksTUFBTSxlQUFBaEksTUFBQSxDQUFlaUMsS0FBSyxDQUFFO01BQUU0RixZQUFZLEVBQUU7SUFBRTtFQUNqUixDQUFDLEVBQUU0TCxNQUFNLENBQUMxTSxHQUFHLENBQUMsVUFBQXVQLEVBQUU7SUFBQSxPQUFJalYsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUFFQyxHQUFHLEVBQUVrTyxFQUFFLENBQUNsTSxLQUFLO01BQUU5QixLQUFLLEVBQUU7UUFBRU8sT0FBTyxFQUFFLE1BQU07UUFBRWdELFVBQVUsRUFBRSxRQUFRO1FBQUUvQyxHQUFHLEVBQUU7TUFBRTtJQUFFLENBQUMsRUFDeEh3TixFQUFFLENBQUNDLElBQUksR0FDSGxWLEtBQUssQ0FBQzhHLGFBQWEsQ0FBQyxNQUFNLEVBQUU7TUFBRUcsS0FBSyxFQUFFO1FBQUVPLE9BQU8sRUFBRSxjQUFjO1FBQUVvTSxLQUFLLEVBQUUsRUFBRTtRQUFFL0IsTUFBTSxFQUFFLENBQUM7UUFBRW5MLFVBQVUsRUFBRXVPLEVBQUUsQ0FBQzVOLEtBQUssR0FBRyxJQUFJO1FBQUVWLE1BQU0saUJBQUFoSSxNQUFBLENBQWlCc1csRUFBRSxDQUFDNU4sS0FBSyxDQUFFO1FBQUV3TSxTQUFTLEVBQUU7TUFBYTtJQUFFLENBQUMsQ0FBQyxHQUNsTDdULEtBQUssQ0FBQzhHLGFBQWEsQ0FBQyxNQUFNLEVBQUU7TUFBRUcsS0FBSyxFQUFFO1FBQUVPLE9BQU8sRUFBRSxjQUFjO1FBQUVvTSxLQUFLLEVBQUUsRUFBRTtRQUFFL0IsTUFBTSxFQUFFLENBQUM7UUFBRTdJLFNBQVMsU0FBQXJLLE1BQUEsQ0FBU3NXLEVBQUUsQ0FBQ1QsSUFBSSxHQUFHLFFBQVEsR0FBRyxPQUFPLE9BQUE3VixNQUFBLENBQUlzVyxFQUFFLENBQUM1TixLQUFLO01BQUc7SUFBRSxDQUFDLENBQUMsRUFDM0o0TixFQUFFLENBQUNsTSxLQUNMLENBQUM7RUFBQSxFQUFDLENBQUM7RUFDSDtFQUNBc0osU0FBUyxJQUFJSCxNQUFNLENBQUN4TSxHQUFHLENBQUMsVUFBQXROLENBQUM7SUFBQSxPQUFJNEgsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUN0REMsR0FBRyxFQUFFLElBQUksR0FBRzNPLENBQUM7TUFDYjZPLEtBQUssRUFBRTtRQUFFcU0sUUFBUSxFQUFFLFVBQVU7UUFBRXNCLEdBQUcsRUFBRSxNQUFNO1FBQUVFLElBQUksS0FBQW5XLE1BQUEsQ0FBTXZHLENBQUMsR0FBR3FXLElBQUksR0FBSSxHQUFHLE1BQUc7UUFBRW9HLFNBQVMsRUFBRSxrQkFBa0I7UUFBRU0sU0FBUyxFQUFFLENBQUM7UUFBRWhPLFFBQVEsRUFBRSxFQUFFO1FBQUVFLEtBQUssRUFBRTNHLEdBQUc7UUFBRTBHLFVBQVUsRUFBRTtNQUFFO0lBQ2pLLENBQUMsRUFBRWhQLENBQUMsQ0FBQztFQUFBLEVBQUMsRUFDTmlhLFNBQVMsSUFBSXJTLEtBQUssQ0FBQzhHLGFBQWEsQ0FBQyxLQUFLLEVBQUU7SUFDdENHLEtBQUssRUFBRTtNQUFFcU0sUUFBUSxFQUFFLFVBQVU7TUFBRXNCLEdBQUcsRUFBRSxNQUFNO01BQUVFLElBQUksRUFBRSxDQUFDO01BQUVKLEtBQUssRUFBRSxDQUFDO01BQUV2SCxTQUFTLEVBQUUsUUFBUTtNQUFFZ0ksU0FBUyxFQUFFLEVBQUU7TUFBRWhPLFFBQVEsRUFBRSxFQUFFO01BQUVFLEtBQUssRUFBRXVGLFFBQVE7TUFBRXhGLFVBQVUsRUFBRTtJQUFFO0VBQ2xKLENBQUMsRUFBRW1MLE1BQU0sQ0FBQyxFQUNWUSxJQUFJLElBQUkvUyxLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVHLEtBQUssRUFBRTtNQUFFcU0sUUFBUSxFQUFFLFVBQVU7TUFBRUssS0FBSyxFQUFFLENBQUM7TUFBRW5NLE9BQU8sRUFBRSxNQUFNO01BQUVnRCxVQUFVLEVBQUUsUUFBUTtNQUFFd0ssY0FBYyxFQUFFLFFBQVE7TUFBRTdOLFFBQVEsRUFBRSxFQUFFO01BQUVFLEtBQUssRUFBRXVGLFFBQVE7TUFBRXdJLGFBQWEsRUFBRTtJQUFPO0VBQUUsQ0FBQyxFQUFFckMsSUFBSSxDQUFDLEVBQ2hOLENBQUM7QUFDSDtBQUVBLFNBQVN0RyxRQUFRQSxDQUFBNEksTUFBQSxFQUFhO0VBQUEsSUFBVnBLLE1BQU0sR0FBQW9LLE1BQUEsQ0FBTnBLLE1BQU07RUFDeEIsSUFBQXFLLGVBQUEsR0FBa0Q5RixjQUFjLENBQUN2RSxNQUFNLENBQUM7SUFBaEV3RCxJQUFJLEdBQUE2RyxlQUFBLENBQUo3RyxJQUFJO0lBQUVtQixNQUFNLEdBQUEwRixlQUFBLENBQU4xRixNQUFNO0lBQUVJLEtBQUssR0FBQXNGLGVBQUEsQ0FBTHRGLEtBQUs7SUFBRUMsTUFBTSxHQUFBcUYsZUFBQSxDQUFOckYsTUFBTTtJQUFFZSxRQUFRLEdBQUFzRSxlQUFBLENBQVJ0RSxRQUFRO0VBQzdDLElBQU11RSxJQUFJLEdBQUdyRyxRQUFRLENBQUNULElBQUksQ0FBQztFQUMzQixJQUFNeUQsTUFBTSxHQUFHLEVBQUU7RUFDakIsS0FBSyxJQUFJOVosQ0FBQyxHQUFHLENBQUMsRUFBRUEsQ0FBQyxJQUFJcVcsSUFBSSxHQUFHLElBQUksRUFBRXJXLENBQUMsSUFBSW1kLElBQUksRUFBRXJELE1BQU0sQ0FBQ2xWLElBQUksQ0FBQzVFLENBQUMsQ0FBQztFQUMzRCxJQUFNb2QsV0FBVyxHQUFHLEVBQUU7RUFDdEIsS0FBSyxJQUFJamMsQ0FBQyxHQUFHLENBQUMsRUFBRUEsQ0FBQyxJQUFJeVgsUUFBUSxFQUFFelgsQ0FBQyxJQUFJeVgsUUFBUSxHQUFHLENBQUMsRUFBRXdFLFdBQVcsQ0FBQ3hZLElBQUksQ0FBQ3dCLElBQUksQ0FBQ0MsS0FBSyxDQUFDbEYsQ0FBQyxDQUFDLENBQUM7RUFDakYsSUFBTWtjLFVBQVUsR0FBR3hLLE1BQU0sQ0FBQ3RSLE1BQU0sR0FBRyxDQUFDLEdBQUdxVyxLQUFLLEdBQUcsRUFBRTtFQUVqRCxJQUFNMEYsVUFBVSxHQUFHLEVBQUU7RUFDckIsSUFBTUMsV0FBVyxHQUFHLEVBQUU7RUFDdEIsSUFBSTFGLE1BQU0sRUFBRTtJQUNWeUYsVUFBVSxDQUFDMVksSUFBSSxDQUFDO01BQUV2RCxDQUFDLEVBQUV5WCxVQUFVLENBQUN0QixNQUFNLENBQUMvSCxHQUFHLEVBQUU0RyxJQUFJLEVBQUV1QyxRQUFRLENBQUM7TUFBRTNKLEtBQUssRUFBRXJKLE9BQU87TUFBRTRWLEtBQUssRUFBRSxHQUFHO01BQUVZLElBQUksRUFBRTtJQUFNLENBQUMsQ0FBQztJQUN2R21CLFdBQVcsQ0FBQzNZLElBQUksQ0FBQztNQUFFK0wsS0FBSyxFQUFFLE1BQU07TUFBRTFCLEtBQUssRUFBRXJKLE9BQU87TUFBRXdXLElBQUksRUFBRTtJQUFLLENBQUMsQ0FBQztFQUNqRTtFQUNBa0IsVUFBVSxDQUFDMVksSUFBSSxDQUFDO0lBQUV2RCxDQUFDLEVBQUV5WCxVQUFVLENBQUN0QixNQUFNLENBQUNDLEdBQUcsRUFBRXBCLElBQUksRUFBRXVDLFFBQVEsQ0FBQztJQUFFM0osS0FBSyxFQUFFcEosT0FBTztJQUFFMlYsS0FBSyxFQUFFO0VBQUUsQ0FBQyxDQUFDO0VBQ3hGK0IsV0FBVyxDQUFDM1ksSUFBSSxDQUFDO0lBQUUrTCxLQUFLLEVBQUUsS0FBSztJQUFFMUIsS0FBSyxFQUFFcEo7RUFBUSxDQUFDLENBQUM7RUFFbEQsSUFBTTJYLE1BQU0sR0FBRztJQUFFbkgsSUFBSSxFQUFKQSxJQUFJO0lBQUV5RCxNQUFNLEVBQU5BLE1BQU07SUFBRWxDLEtBQUssRUFBRXlGO0VBQVcsQ0FBQztFQUNsRCxPQUFPelYsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFRyxLQUFLLEVBQUU7TUFBRTJNLEtBQUssRUFBRSxNQUFNO01BQUUvQixNQUFNLEVBQUUsTUFBTTtNQUFFckssT0FBTyxFQUFFLE1BQU07TUFBRUksYUFBYSxFQUFFO0lBQVM7RUFBRSxDQUFDLEVBQ3RINUgsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFRyxLQUFLLEVBQUU7TUFBRVMsSUFBSSxFQUFFLFNBQVM7TUFBRUMsU0FBUyxFQUFFO0lBQUU7RUFBRSxDQUFDLEVBQ3JFM0gsS0FBSyxDQUFDOEcsYUFBYSxDQUFDMkssVUFBVSxFQUFBMUQsYUFBQSxDQUFBQSxhQUFBLEtBQ3pCNkgsTUFBTTtJQUFFL0QsTUFBTSxFQUFFLG1CQUFtQjtJQUFFQyxNQUFNLEVBQUUwRCxXQUFXO0lBQUV6RCxNQUFNLEVBQUUsV0FBVztJQUFFWixJQUFJLEVBQUVILFFBQVE7SUFDaEdpQixLQUFLLEVBQUV5RCxVQUFVO0lBQUV0RCxNQUFNLEVBQUV1RCxXQUFXO0lBQUV4RCxjQUFjLEVBQUVzRCxVQUFVLENBQUM5YixNQUFNLEdBQUcsQ0FBQztJQUFFMFksU0FBUyxFQUFFO0VBQUssRUFDaEcsQ0FBQyxDQUFDLEVBQ0xyUyxLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVHLEtBQUssRUFBRTtNQUFFUyxJQUFJLEVBQUUsT0FBTztNQUFFQyxTQUFTLEVBQUU7SUFBRTtFQUFFLENBQUMsRUFDbkUzSCxLQUFLLENBQUM4RyxhQUFhLENBQUMySyxVQUFVLEVBQUExRCxhQUFBLENBQUFBLGFBQUEsS0FDekI2SCxNQUFNO0lBQUUvRCxNQUFNLEVBQUUsbUJBQW1CO0lBQUVDLE1BQU0sRUFBRSxDQUFDLENBQUMsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxDQUFDO0lBQUVDLE1BQU0sRUFBRSxRQUFRO0lBQUVaLElBQUksRUFBRSxHQUFHO0lBQ3JHYyxLQUFLLEVBQUUsQ0FDTDtNQUFFeFksQ0FBQyxFQUFFeVgsVUFBVSxDQUFDdEIsTUFBTSxDQUFDRSxHQUFHLEVBQUVyQixJQUFJLEVBQUUsR0FBRyxDQUFDO01BQUVwSCxLQUFLLEVBQUVuSixPQUFPO01BQUUwVixLQUFLLEVBQUU7SUFBSSxDQUFDLEVBQ3BFO01BQUVuYSxDQUFDLEVBQUV5WCxVQUFVLENBQUN0QixNQUFNLENBQUNHLEdBQUcsRUFBRXRCLElBQUksRUFBRSxHQUFHLENBQUM7TUFBRXBILEtBQUssRUFBRWxKLE9BQU87TUFBRXlWLEtBQUssRUFBRTtJQUFJLENBQUMsQ0FDckU7SUFDRHhCLE1BQU0sRUFBRSxDQUFDO01BQUVySixLQUFLLEVBQUUsTUFBTTtNQUFFMUIsS0FBSyxFQUFFbko7SUFBUSxDQUFDLEVBQUU7TUFBRTZLLEtBQUssRUFBRSxNQUFNO01BQUUxQixLQUFLLEVBQUVsSjtJQUFRLENBQUMsQ0FBQztJQUM5RWdVLGNBQWMsRUFBRSxLQUFLO0lBQUVFLFNBQVMsRUFBRTtFQUFJLEVBQ3ZDLENBQUMsQ0FDTixDQUFDO0FBQ0g7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsU0FBU25ILGFBQWFBLENBQUEySyxNQUFBLEVBQWU7RUFBQSxJQUFBQyxlQUFBO0VBQUEsSUFBWi9MLFFBQVEsR0FBQThMLE1BQUEsQ0FBUjlMLFFBQVE7RUFDL0I7RUFDQSxJQUFBZ00sUUFBQSxHQUF5RTFWLE1BQU07SUFBdkV1TSxRQUFRLEdBQUFtSixRQUFBLENBQVJuSixRQUFRO0lBQUVvSixhQUFhLEdBQUFELFFBQUEsQ0FBYkMsYUFBYTtJQUFFQyxhQUFhLEdBQUFGLFFBQUEsQ0FBYkUsYUFBYTtJQUFFQyxvQkFBb0IsR0FBQUgsUUFBQSxDQUFwQkcsb0JBQW9CO0VBQ3BFLElBQUluTSxRQUFRLElBQUksSUFBSSxFQUFFLG9CQUFPL0osS0FBQSxDQUFBOEcsYUFBQTtJQUFLRyxLQUFLLEVBQUU7TUFBRUUsUUFBUSxFQUFFLEVBQUU7TUFBRUUsS0FBSyxFQUFFO0lBQU87RUFBRSxHQUFDLHNDQUFXLENBQUM7RUFDdEYsSUFBTThPLE1BQU0sR0FBR3BNLFFBQVEsQ0FBQ29NLE1BQU07RUFDOUIsSUFBSSxDQUFDQSxNQUFNLEVBQUUsb0JBQU9uVyxLQUFBLENBQUE4RyxhQUFBO0lBQUtHLEtBQUssRUFBRTtNQUFFRSxRQUFRLEVBQUUsRUFBRTtNQUFFRSxLQUFLLEVBQUU7SUFBTztFQUFFLEdBQUMsa0dBQXFCLENBQUM7RUFDdkYsSUFBTTlPLENBQUMsR0FBRzRkLE1BQU0sQ0FBQy9kLENBQUMsQ0FBQ3VCLE1BQU07RUFDekIsSUFBTThVLElBQUksR0FBR2pRLElBQUksQ0FBQ2dQLEdBQUcsQ0FBQyxDQUFDLEVBQUUySSxNQUFNLENBQUMvZCxDQUFDLENBQUNHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQztFQUN6QyxJQUFNOFksR0FBRyxHQUFHLFNBQU5BLEdBQUdBLENBQUcrRSxHQUFHO0lBQUEsT0FBSUQsTUFBTSxDQUFDL2QsQ0FBQyxDQUFDc04sR0FBRyxDQUFDLFVBQUN0TixDQUFDLEVBQUVPLENBQUM7TUFBQSxPQUFNO1FBQUVQLENBQUMsRUFBREEsQ0FBQztRQUFFbUIsQ0FBQyxFQUFFNmMsR0FBRyxDQUFDemQsQ0FBQztNQUFFLENBQUM7SUFBQSxDQUFDLENBQUM7RUFBQTtFQUM3RCxJQUFNc1gsTUFBTSxHQUFHa0csTUFBTSxDQUFDdE8sR0FBRyxJQUFJLElBQUk7RUFDakMsSUFBSXdPLFFBQVEsR0FBRyxDQUFDO0VBQ2hCLEtBQUssSUFBSTFkLENBQUMsR0FBRyxDQUFDLEVBQUVBLENBQUMsR0FBR0osQ0FBQyxFQUFFSSxDQUFDLEVBQUU7SUFBQSxJQUFBMmQsYUFBQSxFQUFBQyxhQUFBO0lBQUVGLFFBQVEsR0FBRzdYLElBQUksQ0FBQ2dQLEdBQUcsQ0FBQzZJLFFBQVEsR0FBQUMsYUFBQSxHQUFFSCxNQUFNLENBQUN0RyxHQUFHLENBQUNsWCxDQUFDLENBQUMsY0FBQTJkLGFBQUEsY0FBQUEsYUFBQSxHQUFJLENBQUMsRUFBRXJHLE1BQU0sSUFBQXNHLGFBQUEsR0FBSUosTUFBTSxDQUFDdE8sR0FBRyxDQUFDbFAsQ0FBQyxDQUFDLGNBQUE0ZCxhQUFBLGNBQUFBLGFBQUEsR0FBSSxDQUFDLEdBQUksQ0FBQyxDQUFDO0VBQUM7RUFDakgsSUFBTXZGLFFBQVEsR0FBR3hTLElBQUksQ0FBQ2dQLEdBQUcsQ0FBQyxFQUFFLEVBQUVoUCxJQUFJLENBQUN5UyxJQUFJLENBQUNvRixRQUFRLEdBQUcsRUFBRSxDQUFDLEdBQUcsRUFBRSxDQUFDO0VBQzVELElBQU1iLFdBQVcsR0FBRyxFQUFFO0VBQ3RCLEtBQUssSUFBSWpjLENBQUMsR0FBRyxDQUFDLEVBQUVBLENBQUMsSUFBSXlYLFFBQVEsRUFBRXpYLENBQUMsSUFBSXlYLFFBQVEsR0FBRyxDQUFDLEVBQUV3RSxXQUFXLENBQUN4WSxJQUFJLENBQUN3QixJQUFJLENBQUNDLEtBQUssQ0FBQ2xGLENBQUMsQ0FBQyxDQUFDO0VBQ2pGLElBQU1nYyxJQUFJLEdBQUdyRyxRQUFRLENBQUNULElBQUksQ0FBQztFQUMzQixJQUFNeUQsTUFBTSxHQUFHLEVBQUU7RUFDakIsS0FBSyxJQUFJOVosQ0FBQyxHQUFHLENBQUMsRUFBRUEsQ0FBQyxJQUFJcVcsSUFBSSxHQUFHLElBQUksRUFBRXJXLENBQUMsSUFBSW1kLElBQUksRUFBRXJELE1BQU0sQ0FBQ2xWLElBQUksQ0FBQzVFLENBQUMsQ0FBQztFQUUzRCxJQUFNc2QsVUFBVSxHQUFHLEVBQUU7RUFDckIsSUFBTUMsV0FBVyxHQUFHLEVBQUU7RUFDdEIsSUFBSTFGLE1BQU0sRUFBRTtJQUNWeUYsVUFBVSxDQUFDMVksSUFBSSxDQUFDO01BQUV2RCxDQUFDLEVBQUV5WCxVQUFVLENBQUNHLEdBQUcsQ0FBQzhFLE1BQU0sQ0FBQ3RPLEdBQUcsQ0FBQyxFQUFFNEcsSUFBSSxFQUFFdUMsUUFBUSxDQUFDO01BQUUzSixLQUFLLEVBQUVySixPQUFPO01BQUU0VixLQUFLLEVBQUUsR0FBRztNQUFFWSxJQUFJLEVBQUU7SUFBTSxDQUFDLENBQUM7SUFDNUdtQixXQUFXLENBQUMzWSxJQUFJLENBQUM7TUFBRStMLEtBQUssRUFBRSxNQUFNO01BQUUxQixLQUFLLEVBQUVySixPQUFPO01BQUV3VyxJQUFJLEVBQUU7SUFBSyxDQUFDLENBQUM7RUFDakU7RUFDQWtCLFVBQVUsQ0FBQzFZLElBQUksQ0FBQztJQUFFdkQsQ0FBQyxFQUFFeVgsVUFBVSxDQUFDRyxHQUFHLENBQUM4RSxNQUFNLENBQUN0RyxHQUFHLENBQUMsRUFBRXBCLElBQUksRUFBRXVDLFFBQVEsQ0FBQztJQUFFM0osS0FBSyxFQUFFcEosT0FBTztJQUFFMlYsS0FBSyxFQUFFO0VBQUUsQ0FBQyxDQUFDO0VBQzdGK0IsV0FBVyxDQUFDM1ksSUFBSSxDQUFDO0lBQUUrTCxLQUFLLEVBQUUsS0FBSztJQUFFMUIsS0FBSyxFQUFFcEo7RUFBUSxDQUFDLENBQUM7O0VBRWxEO0VBQ0EsSUFBTXVZLEdBQUcsR0FBR3ZHLE1BQU0sR0FBR2tHLE1BQU0sQ0FBQ3RHLEdBQUcsQ0FBQ25LLEdBQUcsQ0FBQyxVQUFDbE0sQ0FBQyxFQUFFYixDQUFDO0lBQUEsT0FBTXdkLE1BQU0sQ0FBQ3RPLEdBQUcsQ0FBQ2xQLENBQUMsQ0FBQyxJQUFJLElBQUksR0FBRyxJQUFJLEdBQUdhLENBQUMsR0FBRzJjLE1BQU0sQ0FBQ3RPLEdBQUcsQ0FBQ2xQLENBQUMsQ0FBQztFQUFBLENBQUMsQ0FBQyxHQUFHLEVBQUU7RUFDdEcsSUFBSThCLENBQUMsR0FBRyxHQUFHO0VBQUMsSUFBQWdjLFVBQUEsR0FBQWhiLDBCQUFBLENBQ0krYSxHQUFHO0lBQUFFLE1BQUE7RUFBQTtJQUFuQixLQUFBRCxVQUFBLENBQUE3YSxDQUFBLE1BQUE4YSxNQUFBLEdBQUFELFVBQUEsQ0FBQWxlLENBQUEsSUFBQXdCLElBQUEsR0FBcUI7TUFBQSxJQUFWUixFQUFDLEdBQUFtZCxNQUFBLENBQUExYyxLQUFBO01BQVMsSUFBSVQsRUFBQyxJQUFJLElBQUksRUFBRWtCLENBQUMsR0FBRytELElBQUksQ0FBQ2dQLEdBQUcsQ0FBQy9TLENBQUMsRUFBRStELElBQUksQ0FBQ21ZLEdBQUcsQ0FBQ3BkLEVBQUMsQ0FBQyxDQUFDO0lBQUE7RUFBQyxTQUFBbUssR0FBQTtJQUFBK1MsVUFBQSxDQUFBdGUsQ0FBQSxDQUFBdUwsR0FBQTtFQUFBO0lBQUErUyxVQUFBLENBQUF0ZCxDQUFBO0VBQUE7RUFDakVzQixDQUFDLEdBQUcrRCxJQUFJLENBQUN5UyxJQUFJLENBQUN4VyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsQ0FBQztFQUN4QixJQUFNbWMsUUFBUSxHQUFHLENBQUMsQ0FBQ25jLENBQUMsRUFBRSxDQUFDLEVBQUVBLENBQUMsQ0FBQzs7RUFFM0I7RUFDQSxJQUFNb2MsQ0FBQyxHQUFHLFNBQUpBLENBQUNBLENBQUd6ZSxDQUFDO0lBQUEsT0FBS0EsQ0FBQyxHQUFHcVcsSUFBSSxHQUFJLElBQUk7RUFBQTtFQUNoQyxJQUFNcUksQ0FBQyxHQUFHLFNBQUpBLENBQUNBLENBQUd2ZCxDQUFDO0lBQUEsT0FBSSxHQUFHLEdBQUdBLENBQUM7RUFBQTtFQUN0QixJQUFNd2QsS0FBSyxHQUFHLEVBQUFqQixlQUFBLEdBQUNLLE1BQU0sQ0FBQ2EsT0FBTyxjQUFBbEIsZUFBQSxjQUFBQSxlQUFBLEdBQUksRUFBRSxFQUFFbUIsTUFBTSxDQUFDLFVBQUF6UyxDQUFDO0lBQUEsT0FBSUEsQ0FBQyxDQUFDMFMsS0FBSyxJQUFJLENBQUMsSUFBSTFTLENBQUMsQ0FBQzJTLE9BQU8sSUFBSTFJLElBQUk7RUFBQSxFQUFDLENBQUMvSSxHQUFHLENBQUMsVUFBQ2xCLENBQUMsRUFBRTdMLENBQUMsRUFBSztJQUFBLElBQUF5ZSxxQkFBQTtJQUNoRyxJQUFNQyxFQUFFLEdBQUdSLENBQUMsQ0FBQ3JTLENBQUMsQ0FBQzJTLE9BQU8sQ0FBQztNQUFFRyxFQUFFLEdBQUdULENBQUMsQ0FBQ3JTLENBQUMsQ0FBQzBTLEtBQUssQ0FBQztJQUN4QyxJQUFNN1AsS0FBSyxJQUFBK1AscUJBQUEsR0FBR3BCLGFBQWEsQ0FBQ3hSLENBQUMsQ0FBQytTLE1BQU0sQ0FBQyxjQUFBSCxxQkFBQSxjQUFBQSxxQkFBQSxHQUFJeEssUUFBUTtJQUNqRCxPQUFPNU0sS0FBSyxDQUFDOEcsYUFBYSxDQUFDLE1BQU0sRUFBRTtNQUNqQ0MsR0FBRyxRQUFBcEksTUFBQSxDQUFRaEcsQ0FBQyxDQUFFO01BQUVjLENBQUMsTUFBQWtGLE1BQUEsQ0FBTTBZLEVBQUUsQ0FBQ3JLLE9BQU8sQ0FBQyxDQUFDLENBQUMsT0FBQXJPLE1BQUEsQ0FBSW1ZLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBQW5ZLE1BQUEsQ0FBSzBZLEVBQUUsQ0FBQ3JLLE9BQU8sQ0FBQyxDQUFDLENBQUMsT0FBQXJPLE1BQUEsQ0FBSW1ZLENBQUMsQ0FBQ1osb0JBQW9CLENBQUMsUUFBQXZYLE1BQUEsQ0FBSzJZLEVBQUUsQ0FBQ3RLLE9BQU8sQ0FBQyxDQUFDLENBQUMsT0FBQXJPLE1BQUEsQ0FBSW1ZLENBQUMsQ0FBQ1osb0JBQW9CLENBQUMsUUFBQXZYLE1BQUEsQ0FBSzJZLEVBQUUsQ0FBQ3RLLE9BQU8sQ0FBQyxDQUFDLENBQUMsT0FBQXJPLE1BQUEsQ0FBSW1ZLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBSTtNQUNwS3ZDLElBQUksRUFBRWxOLEtBQUs7TUFBRW1RLFdBQVcsRUFBRSxJQUFJO01BQUV0RCxNQUFNLEVBQUU3TSxLQUFLO01BQUU4TSxXQUFXLEVBQUUsR0FBRztNQUFFRSxZQUFZLEVBQUUsb0JBQW9CO01BQUVJLGNBQWMsRUFBRTtJQUN2SCxDQUFDLENBQUM7RUFDSixDQUFDLENBQUM7RUFDRixJQUFNZ0QsV0FBVyxJQUNmO0lBQUUxTyxLQUFLLEVBQUUsTUFBTTtJQUFFMUIsS0FBSyxFQUFFbko7RUFBUSxDQUFDLEVBQUU7SUFBRTZLLEtBQUssRUFBRSxNQUFNO0lBQUUxQixLQUFLLEVBQUVsSjtFQUFRLENBQUMsRUFBQVEsTUFBQSxDQUFBM0Qsa0JBQUEsQ0FDakVoQyxNQUFNLENBQUMwZSxJQUFJLENBQUMxQixhQUFhLENBQUMsQ0FBQ3RRLEdBQUcsQ0FBQyxVQUFBb0QsQ0FBQztJQUFBLE9BQUs7TUFBRUMsS0FBSyxFQUFFa04sYUFBYSxDQUFDbk4sQ0FBQyxDQUFDO01BQUV6QixLQUFLLEVBQUUyTyxhQUFhLENBQUNsTixDQUFDLENBQUM7TUFBRW9NLElBQUksRUFBRTtJQUFLLENBQUM7RUFBQSxDQUFDLENBQUMsRUFDM0c7RUFFRCxJQUFNVSxNQUFNLEdBQUc7SUFBRW5ILElBQUksRUFBSkEsSUFBSTtJQUFFeUQsTUFBTSxFQUFOQSxNQUFNO0lBQUVsQyxLQUFLLEVBQUUsRUFBRTtJQUFFbUMsY0FBYyxFQUFFO0VBQU0sQ0FBQztFQUNqRSxPQUFPblMsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFRyxLQUFLLEVBQUU7TUFBRTJNLEtBQUssRUFBRSxNQUFNO01BQUUvQixNQUFNLEVBQUUsTUFBTTtNQUFFckssT0FBTyxFQUFFLE1BQU07TUFBRUksYUFBYSxFQUFFO0lBQVM7RUFBRSxDQUFDLEVBQ3RINUgsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFRyxLQUFLLEVBQUU7TUFBRVMsSUFBSSxFQUFFLE9BQU87TUFBRUMsU0FBUyxFQUFFO0lBQUU7RUFBRSxDQUFDLEVBQ25FM0gsS0FBSyxDQUFDOEcsYUFBYSxDQUFDMkssVUFBVSxFQUFBMUQsYUFBQSxDQUFBQSxhQUFBLEtBQ3pCNkgsTUFBTTtJQUFFL0QsTUFBTSxFQUFFLG1CQUFtQjtJQUFFQyxNQUFNLEVBQUUwRCxXQUFXO0lBQUV6RCxNQUFNLEVBQUUsV0FBVztJQUFFWixJQUFJLEVBQUVILFFBQVE7SUFDaEdpQixLQUFLLEVBQUV5RCxVQUFVO0lBQUV0RCxNQUFNLEVBQUV1RCxXQUFXO0lBQUV0RCxTQUFTLEVBQUU7RUFBSyxFQUN6RCxDQUFDLENBQUMsRUFDTHJTLEtBQUssQ0FBQzhHLGFBQWEsQ0FBQyxLQUFLLEVBQUU7SUFBRUcsS0FBSyxFQUFFO01BQUVTLElBQUksRUFBRSxPQUFPO01BQUVDLFNBQVMsRUFBRTtJQUFFO0VBQUUsQ0FBQyxFQUNuRTNILEtBQUssQ0FBQzhHLGFBQWEsQ0FBQzJLLFVBQVUsRUFBQTFELGFBQUEsQ0FBQUEsYUFBQSxLQUN6QjZILE1BQU07SUFBRS9ELE1BQU0sRUFBRSxtQkFBbUI7SUFBRUMsTUFBTSxFQUFFLENBQUMsQ0FBQyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLENBQUM7SUFBRUMsTUFBTSxFQUFFLFFBQVE7SUFBRVosSUFBSSxFQUFFLEdBQUc7SUFDckdzQixPQUFPLEVBQUVzRSxLQUFLO0lBQUVwRSxTQUFTLEVBQUUsSUFBSTtJQUMvQlYsS0FBSyxFQUFFLENBQ0w7TUFBRXhZLENBQUMsRUFBRXlYLFVBQVUsQ0FBQ0csR0FBRyxDQUFDOEUsTUFBTSxDQUFDd0IsS0FBSyxDQUFDLEVBQUVsSixJQUFJLEVBQUUsR0FBRyxDQUFDO01BQUVwSCxLQUFLLEVBQUVuSixPQUFPO01BQUUwVixLQUFLLEVBQUU7SUFBSSxDQUFDLEVBQzNFO01BQUVuYSxDQUFDLEVBQUV5WCxVQUFVLENBQUNHLEdBQUcsQ0FBQzhFLE1BQU0sQ0FBQ3lCLEtBQUssQ0FBQyxFQUFFbkosSUFBSSxFQUFFLEdBQUcsQ0FBQztNQUFFcEgsS0FBSyxFQUFFbEosT0FBTztNQUFFeVYsS0FBSyxFQUFFO0lBQUksQ0FBQyxDQUM1RTtJQUNEeEIsTUFBTSxFQUFFcUYsV0FBVztJQUFFcEYsU0FBUyxFQUFFO0VBQUssRUFDdEMsQ0FBQyxDQUFDLEVBQ0xyUyxLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVHLEtBQUssRUFBRTtNQUFFUyxJQUFJLEVBQUUsU0FBUztNQUFFQyxTQUFTLEVBQUU7SUFBRTtFQUFFLENBQUMsRUFDckUzSCxLQUFLLENBQUM4RyxhQUFhLENBQUMySyxVQUFVLEVBQUExRCxhQUFBLENBQUFBLGFBQUEsS0FDekI2SCxNQUFNO0lBQUUvRCxNQUFNLEVBQUUsbUJBQW1CO0lBQUVDLE1BQU0sRUFBRThFLFFBQVE7SUFBRTdFLE1BQU0sRUFBRSxXQUFXO0lBQUVaLElBQUksRUFBRTFXLENBQUM7SUFBRTJXLElBQUksRUFBRSxDQUFDM1csQ0FBQztJQUNoR29ZLElBQUksRUFBRSxTQUFOQSxJQUFJQSxDQUFFdFosQ0FBQztNQUFBLE9BQUtBLENBQUMsR0FBRyxDQUFDLE9BQUFvRixNQUFBLENBQU9wRixDQUFDLE9BQUFvRixNQUFBLENBQVFwRixDQUFDLENBQUU7SUFBQSxDQUFDO0lBQ3JDMFksS0FBSyxFQUFFaEMsTUFBTSxHQUFHLENBQUM7TUFBRXhXLENBQUMsRUFBRXlYLFVBQVUsQ0FBQ0csR0FBRyxDQUFDbUYsR0FBRyxDQUFDLEVBQUUvSCxJQUFJLEVBQUVoVSxDQUFDLEVBQUUsQ0FBQ0EsQ0FBQyxDQUFDO01BQUU0TSxLQUFLLEVBQUUsU0FBUztNQUFFdU0sS0FBSyxFQUFFO0lBQUksQ0FBQyxDQUFDLEdBQUcsRUFBRTtJQUM3RnhCLE1BQU0sRUFBRSxFQUFFO0lBQUVXLElBQUksRUFBRTlDLE1BQU0sR0FBRyxJQUFJLEdBQUcsbUJBQW1CO0lBQ3JEb0MsU0FBUyxFQUFFLElBQUk7SUFBRUUsTUFBTSxFQUFFNEQsTUFBTSxDQUFDMEI7RUFBTyxFQUN4QyxDQUFDLENBQ04sQ0FBQztBQUNIOztBQUVBO0FBQ0EsU0FBU2pOLGlCQUFpQkEsQ0FBQWtOLE1BQUEsRUFBZ0I7RUFBQSxJQUFiak4sU0FBUyxHQUFBaU4sTUFBQSxDQUFUak4sU0FBUztFQUNwQyxJQUFBa04sUUFBQSxHQUFnQzFYLE1BQU07SUFBOUJLLEdBQUcsR0FBQXFYLFFBQUEsQ0FBSHJYLEdBQUc7SUFBRUUsS0FBSyxHQUFBbVgsUUFBQSxDQUFMblgsS0FBSztJQUFFRCxPQUFPLEdBQUFvWCxRQUFBLENBQVBwWCxPQUFPO0VBQzNCLE9BQU9YLEtBQUssQ0FBQzhHLGFBQWEsQ0FBQyxHQUFHLEVBQUU7SUFDOUJrUixJQUFJLHNCQUFBclosTUFBQSxDQUFzQmtNLFNBQVMsY0FBVztJQUM5Q29OLFFBQVEsRUFBRSxFQUFFO0lBQ1poUixLQUFLLEVBQUU7TUFDTE8sT0FBTyxFQUFFLGFBQWE7TUFBRWdELFVBQVUsRUFBRSxRQUFRO01BQUV3SyxjQUFjLEVBQUUsUUFBUTtNQUN0RXJPLE1BQU0saUJBQUFoSSxNQUFBLENBQWlCaUMsS0FBSyxDQUFFO01BQUU0RixZQUFZLEVBQUUsQ0FBQztNQUMvQ0QsT0FBTyxFQUFFLFVBQVU7TUFBRUcsVUFBVSxFQUFFL0YsT0FBTztNQUFFMEcsS0FBSyxFQUFFM0csR0FBRztNQUNwRHlHLFFBQVEsRUFBRSxFQUFFO01BQUVELFVBQVUsRUFBRSxHQUFHO01BQUVnUixjQUFjLEVBQUUsTUFBTTtNQUNyRHpSLE1BQU0sRUFBRSxTQUFTO01BQUVnRSxVQUFVLEVBQUUsUUFBUTtNQUFFOUIsVUFBVSxFQUFFO0lBQ3ZEO0VBQ0YsQ0FBQyxFQUFFLGVBQWUsQ0FBQztBQUNyQjs7QUFFQTtBQUNBO0FBQ0EsU0FBU3FDLFVBQVVBLENBQUFtTixNQUFBLEVBQWE7RUFBQSxJQUFWbE4sTUFBTSxHQUFBa04sTUFBQSxDQUFObE4sTUFBTTtFQUMxQixJQUFJbU4sUUFBUSxHQUFHLENBQUM7SUFBRTdmLENBQUMsR0FBRyxDQUFDO0lBQUU4ZixNQUFNLEdBQUcsQ0FBQztFQUNuQyxJQUFNQyxJQUFJLEdBQUcsRUFBRTtFQUNmLElBQUlDLE1BQU0sR0FBRyxJQUFJO0lBQUVDLE9BQU8sR0FBRyxDQUFDO0VBQzlCLElBQU0vSSxFQUFFLEdBQUcsSUFBSS9RLElBQUksQ0FBQ3VNLE1BQU0sQ0FBQyxDQUFDLENBQUMsQ0FBQ3RCLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQytGLFNBQVMsQ0FBQyxDQUFDQyxPQUFPLENBQUMsQ0FBQztFQUFDLElBQUE4SSxVQUFBLEdBQUFoZCwwQkFBQSxDQUMzQ3dQLE1BQU07SUFBQXlOLE1BQUE7RUFBQTtJQUF0QixLQUFBRCxVQUFBLENBQUE3YyxDQUFBLE1BQUE4YyxNQUFBLEdBQUFELFVBQUEsQ0FBQWxnQixDQUFBLElBQUF3QixJQUFBLEdBQXdCO01BQUEsSUFBYmtMLENBQUMsR0FBQXlULE1BQUEsQ0FBQTFlLEtBQUE7TUFDVixJQUFNMmUsS0FBSyxHQUFHMVQsQ0FBQyxDQUFDMEUsSUFBSSxDQUFDLENBQUMsQ0FBQztRQUFFaVAsSUFBSSxHQUFHM1QsQ0FBQyxDQUFDMEUsSUFBSSxDQUFDMUUsQ0FBQyxDQUFDMEUsSUFBSSxDQUFDaFEsTUFBTSxHQUFHLENBQUMsQ0FBQztNQUN6RDBlLE1BQU0sSUFBSSxDQUFDLElBQUkzWixJQUFJLENBQUNrYSxJQUFJLENBQUNsSixTQUFTLENBQUMsR0FBRyxJQUFJaFIsSUFBSSxDQUFDaWEsS0FBSyxDQUFDakosU0FBUyxDQUFDLElBQUksSUFBSTtNQUN2RW5YLENBQUMsSUFBSTBNLENBQUMsQ0FBQzBFLElBQUksQ0FBQ2hRLE1BQU07TUFBQyxJQUFBa2YsVUFBQSxHQUFBcGQsMEJBQUEsQ0FDSHdKLENBQUMsQ0FBQzBFLElBQUk7UUFBQW1QLE1BQUE7TUFBQTtRQUF0QixLQUFBRCxVQUFBLENBQUFqZCxDQUFBLE1BQUFrZCxNQUFBLEdBQUFELFVBQUEsQ0FBQXRnQixDQUFBLElBQUF3QixJQUFBLEdBQXdCO1VBQUEsSUFBQWdmLG9CQUFBO1VBQUEsSUFBYm5mLENBQUMsR0FBQWtmLE1BQUEsQ0FBQTllLEtBQUE7VUFDVm9lLFFBQVEsR0FBRzVaLElBQUksQ0FBQ2dQLEdBQUcsQ0FBQzRLLFFBQVEsR0FBQVcsb0JBQUEsR0FBRW5mLENBQUMsQ0FBQ2lYLGdCQUFnQixjQUFBa0ksb0JBQUEsY0FBQUEsb0JBQUEsR0FBSSxDQUFDLENBQUM7VUFDdEQsSUFBSW5mLENBQUMsQ0FBQ2dYLGFBQWEsSUFBSSxJQUFJLEVBQUU7VUFDN0IsSUFBTW5YLENBQUMsR0FBRytFLElBQUksQ0FBQ21ZLEdBQUcsQ0FBQy9jLENBQUMsQ0FBQ2lYLGdCQUFnQixHQUFHalgsQ0FBQyxDQUFDZ1gsYUFBYSxDQUFDO1VBQ3hEMEgsSUFBSSxDQUFDdGIsSUFBSSxDQUFDdkQsQ0FBQyxDQUFDO1VBQ1osSUFBSThlLE1BQU0sSUFBSSxJQUFJLElBQUk5ZSxDQUFDLEdBQUc4ZSxNQUFNLEVBQUU7WUFBRUEsTUFBTSxHQUFHOWUsQ0FBQztZQUFFK2UsT0FBTyxHQUFHLENBQUMsSUFBSTlaLElBQUksQ0FBQzlFLENBQUMsQ0FBQzhWLFNBQVMsQ0FBQyxDQUFDQyxPQUFPLENBQUMsQ0FBQyxHQUFHRixFQUFFLElBQUksSUFBSTtVQUFFO1FBQzNHO01BQUMsU0FBQS9MLEdBQUE7UUFBQW1WLFVBQUEsQ0FBQTFnQixDQUFBLENBQUF1TCxHQUFBO01BQUE7UUFBQW1WLFVBQUEsQ0FBQTFmLENBQUE7TUFBQTtJQUNIO0VBQUMsU0FBQXVLLEdBQUE7SUFBQStVLFVBQUEsQ0FBQXRnQixDQUFBLENBQUF1TCxHQUFBO0VBQUE7SUFBQStVLFVBQUEsQ0FBQXRmLENBQUE7RUFBQTtFQUNELElBQUlzVSxHQUFHLEdBQUcsSUFBSTtFQUNkLElBQUk2SyxJQUFJLENBQUMzZSxNQUFNLEVBQUU7SUFDZjJlLElBQUksQ0FBQy9ULElBQUksQ0FBQyxVQUFDL0ssQ0FBQyxFQUFFZ0wsQ0FBQztNQUFBLE9BQUtoTCxDQUFDLEdBQUdnTCxDQUFDO0lBQUEsRUFBQztJQUMxQmlKLEdBQUcsR0FBRzZLLElBQUksQ0FBQzlaLElBQUksQ0FBQ3lRLEdBQUcsQ0FBQ3FKLElBQUksQ0FBQzNlLE1BQU0sR0FBRyxDQUFDLEVBQUU2RSxJQUFJLENBQUN5UyxJQUFJLENBQUNxSCxJQUFJLENBQUMzZSxNQUFNLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUM7RUFDMUU7RUFDQSxJQUFNMlQsSUFBSSxHQUFHLFNBQVBBLElBQUlBLENBQUl2RSxLQUFLLEVBQUUvTyxLQUFLLEVBQUUrWSxJQUFJLEVBQUUxTCxLQUFLO0lBQUEsSUFBQTJSLE9BQUE7SUFBQSxPQUFLaFosS0FBSyxDQUFDOEcsYUFBYSxDQUFDLEtBQUssRUFBRSxJQUFJLEVBQ3pFOUcsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUFFRyxLQUFLLEVBQUU7UUFBRUUsUUFBUSxFQUFFLEVBQUU7UUFBRUUsS0FBSyxFQUFFO01BQU87SUFBRSxDQUFDLEVBQUUwQixLQUFLLEVBQzFFZ0ssSUFBSSxJQUFJL1MsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLE1BQU0sRUFBRTtNQUFFRyxLQUFLLEVBQUU7UUFBRXNNLFVBQVUsRUFBRSxDQUFDO1FBQUVyTSxVQUFVLEVBQUU7TUFBSTtJQUFFLENBQUMsRUFBRTZMLElBQUksQ0FBQyxDQUFDLEVBQzNGLENBQUFpRyxPQUFBLEdBQUFoWixLQUFLLEVBQUM4RyxhQUFhLENBQUExSyxLQUFBLENBQUE0YyxPQUFBLEdBQUMsS0FBSyxFQUFFO01BQUUvUixLQUFLLEVBQUU7UUFBRUUsUUFBUSxFQUFFLEVBQUU7UUFBRUQsVUFBVSxFQUFFLEdBQUc7UUFBRUcsS0FBSyxFQUFMQTtNQUFNO0lBQUUsQ0FBQyxFQUFBMUksTUFBQSxDQUFBM0Qsa0JBQUEsQ0FBSyxFQUFFLENBQUMyRCxNQUFNLENBQUMzRSxLQUFLLENBQUMsR0FDckcsQ0FBQztFQUFBO0VBQ0QsSUFBTWlmLEtBQUssR0FBRyxXQUFXO0VBRXpCLE9BQU9qWixLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVHLEtBQUssRUFBRTtNQUFFTyxPQUFPLEVBQUUsTUFBTTtNQUFFQyxHQUFHLEVBQUUsRUFBRTtNQUFFOEYsUUFBUSxFQUFFO0lBQU87RUFBRSxDQUFDLEVBQ3pGRCxJQUFJLENBQUMsTUFBTSxLQUFBM08sTUFBQSxDQUFLeVosUUFBUSxDQUFDcEwsT0FBTyxDQUFDLENBQUMsQ0FBQyxVQUFPLENBQUMsRUFDM0NNLElBQUksQ0FBQyxNQUFNLEVBQUVpTCxNQUFNLElBQUksSUFBSSxHQUFHVSxLQUFLLE1BQUF0YSxNQUFBLENBQU00WixNQUFNLENBQUN2TCxPQUFPLENBQUMsQ0FBQyxDQUFDLG1CQUFBck8sTUFBQSxDQUFXNlosT0FBTyxDQUFDeEwsT0FBTyxDQUFDLENBQUMsQ0FBQyxZQUFJLENBQUMsRUFDNUZNLElBQUksQ0FBQyxRQUFRLEVBQUVHLEdBQUcsSUFBSSxJQUFJLEdBQUd3TCxLQUFLLE1BQUF0YSxNQUFBLENBQU04TyxHQUFHLENBQUNULE9BQU8sQ0FBQyxDQUFDLENBQUMsVUFBTyxDQUFDLEVBQzlETSxJQUFJLENBQUMsTUFBTSxLQUFBM08sTUFBQSxDQUFLMFosTUFBTSxDQUFDckwsT0FBTyxDQUFDLENBQUMsQ0FBQyxZQUFJLENBQUMsRUFDdENNLElBQUksQ0FBQyxPQUFPLEtBQUEzTyxNQUFBLENBQUtwRyxDQUFDLENBQUUsQ0FDdEIsQ0FBQztBQUNIOztBQUVBO0FBQ0EsSUFBTTJnQixrQkFBa0IsR0FBRyxJQUFJO0FBRS9CLFNBQVM5TixRQUFRQSxDQUFBK04sTUFBQSxFQUFvQjtFQUFBLElBQUFDLE9BQUEsRUFBQUMsT0FBQTtFQUFBLElBQVhDLE9BQU8sR0FBQUgsTUFBQSxDQUFieFAsSUFBSTtFQUN0QixJQUFBNFAsUUFBQSxHQUFxQ2xaLE1BQU07SUFBbkNPLEtBQUssR0FBQTJZLFFBQUEsQ0FBTDNZLEtBQUs7SUFBRUQsT0FBTyxHQUFBNFksUUFBQSxDQUFQNVksT0FBTztJQUFFaU0sUUFBUSxHQUFBMk0sUUFBQSxDQUFSM00sUUFBUTtFQUNoQyxJQUFNakQsSUFBSSxHQUFHMlAsT0FBTyxDQUFDM2YsTUFBTSxHQUFHdWYsa0JBQWtCLEdBQUdJLE9BQU8sQ0FBQzFjLEtBQUssQ0FBQyxDQUFDLEVBQUVzYyxrQkFBa0IsQ0FBQyxHQUFHSSxPQUFPO0VBQ2pHLElBQU1FLElBQUksR0FBRyxDQUNYLENBQUMsSUFBSSxFQUFFLFVBQUE1ZixDQUFDO0lBQUEsT0FBSSxJQUFJOEUsSUFBSSxDQUFDOUUsQ0FBQyxDQUFDOFYsU0FBUyxDQUFDLENBQUMrSixrQkFBa0IsQ0FBQyxPQUFPLEVBQUU7TUFBRUMsTUFBTSxFQUFFO0lBQU0sQ0FBQyxDQUFDLEdBQUcsR0FBRyxHQUFHQyxNQUFNLENBQUMsSUFBSWpiLElBQUksQ0FBQzlFLENBQUMsQ0FBQzhWLFNBQVMsQ0FBQyxDQUFDa0ssZUFBZSxDQUFDLENBQUMsQ0FBQyxDQUFDQyxRQUFRLENBQUMsQ0FBQyxFQUFFLEdBQUcsQ0FBQztFQUFBLEVBQUMsRUFDMUosQ0FBQyxVQUFVLEVBQUUsVUFBQWpnQixDQUFDO0lBQUEsT0FBSUEsQ0FBQyxDQUFDZ1gsYUFBYSxJQUFJLElBQUksR0FBRyxHQUFHLEdBQUdoWCxDQUFDLENBQUNnWCxhQUFhLENBQUM1RCxPQUFPLENBQUMsQ0FBQyxDQUFDO0VBQUEsRUFBQyxFQUM3RSxDQUFDLFdBQVcsRUFBRSxVQUFBcFQsQ0FBQztJQUFBLE9BQUlBLENBQUMsQ0FBQ2lYLGdCQUFnQixDQUFDN0QsT0FBTyxDQUFDLENBQUMsQ0FBQztFQUFBLEVBQUMsRUFDakQsQ0FBQyxVQUFVLEVBQUUsVUFBQXBULENBQUM7SUFBQSxPQUFJQSxDQUFDLENBQUNrWCxhQUFhLENBQUM5RCxPQUFPLENBQUMsQ0FBQyxDQUFDO0VBQUEsRUFBQyxFQUM3QyxDQUFDLFVBQVUsRUFBRSxVQUFBcFQsQ0FBQztJQUFBLE9BQUlBLENBQUMsQ0FBQ21YLGFBQWEsQ0FBQy9ELE9BQU8sQ0FBQyxDQUFDLENBQUM7RUFBQSxFQUFDLEVBQzdDLENBQUMsV0FBVyxFQUFFLFVBQUFwVCxDQUFDO0lBQUEsT0FBSUEsQ0FBQyxDQUFDa2dCLGFBQWEsQ0FBQzlNLE9BQU8sQ0FBQyxDQUFDLENBQUM7RUFBQSxFQUFDLEVBQzlDLENBQUMsV0FBVyxFQUFFLFVBQUFwVCxDQUFDO0lBQUEsT0FBSUEsQ0FBQyxDQUFDbWdCLGFBQWEsQ0FBQy9NLE9BQU8sQ0FBQyxDQUFDLENBQUM7RUFBQSxFQUFDLENBQy9DO0VBRUQsSUFBTUUsRUFBRSxHQUFHO0lBQUVDLFNBQVMsRUFBRSxPQUFPO0lBQUU1RyxPQUFPLEVBQUUsVUFBVTtJQUFFWSxRQUFRLEVBQUUsRUFBRTtJQUFFRSxLQUFLLEVBQUUsTUFBTTtJQUFFSCxVQUFVLEVBQUUsR0FBRztJQUFFb00sUUFBUSxFQUFFLFFBQVE7SUFBRXNCLEdBQUcsRUFBRSxDQUFDO0lBQUVsTyxVQUFVLEVBQUUvRixPQUFPO0lBQUV3SSxZQUFZLGlCQUFBeEssTUFBQSxDQUFpQmlDLEtBQUs7RUFBRyxDQUFDO0VBQzNMLElBQU13TSxFQUFFLEdBQUc7SUFBRUQsU0FBUyxFQUFFLE9BQU87SUFBRTVHLE9BQU8sRUFBRSxVQUFVO0lBQUVZLFFBQVEsRUFBRSxFQUFFO0lBQUVrRyxrQkFBa0IsRUFBRSxjQUFjO0lBQUU1QyxVQUFVLEVBQUU7RUFBUyxDQUFDO0VBRTlILE9BQU96SyxLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVHLEtBQUssRUFBRTtNQUFFTyxPQUFPLEVBQUUsTUFBTTtNQUFFSSxhQUFhLEVBQUUsUUFBUTtNQUFFRixJQUFJLEVBQUUsQ0FBQztNQUFFQyxTQUFTLEVBQUU7SUFBRTtFQUFFLENBQUMsRUFDOUcyUixPQUFPLENBQUMzZixNQUFNLEdBQUdnUSxJQUFJLENBQUNoUSxNQUFNLElBQUlxRyxLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVHLEtBQUssRUFBRTtNQUFFRSxRQUFRLEVBQUUsRUFBRTtNQUFFRSxLQUFLLEVBQUV1RixRQUFRO01BQUU0RyxZQUFZLEVBQUU7SUFBRTtFQUFFLENBQUMsa0JBQUE3VSxNQUFBLENBQ2hIZ0wsSUFBSSxDQUFDaFEsTUFBTSw0Q0FBQWdGLE1BQUEsQ0FBVzJhLE9BQU8sQ0FBQzNmLE1BQU0scUtBQWdDLENBQUMsRUFDN0VxRyxLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVHLEtBQUssRUFBRTtNQUFFUyxJQUFJLEVBQUUsQ0FBQztNQUFFQyxTQUFTLEVBQUUsQ0FBQztNQUFFK0MsUUFBUSxFQUFFLE1BQU07TUFBRS9ELE1BQU0saUJBQUFoSSxNQUFBLENBQWlCaUMsS0FBSztJQUFHO0VBQUUsQ0FBQyxFQUNqSFosS0FBSyxDQUFDOEcsYUFBYSxDQUFDLE9BQU8sRUFBRTtJQUFFRyxLQUFLLEVBQUU7TUFBRTZHLGNBQWMsRUFBRSxVQUFVO01BQUU4RixLQUFLLEVBQUU7SUFBTztFQUFFLENBQUMsRUFDbkY1VCxLQUFLLENBQUM4RyxhQUFhLENBQUMsT0FBTyxFQUFFLElBQUksRUFDL0IsQ0FBQXNTLE9BQUEsR0FBQXBaLEtBQUssRUFBQzhHLGFBQWEsQ0FBQTFLLEtBQUEsQ0FBQWdkLE9BQUEsR0FBQyxJQUFJLEVBQUUsSUFBSSxFQUFBemEsTUFBQSxDQUFBM0Qsa0JBQUEsQ0FBS3dlLElBQUksQ0FBQzlULEdBQUcsQ0FBQyxVQUFBc1UsTUFBQTtJQUFBLElBQUFDLE1BQUEsR0FBQTFkLGNBQUEsQ0FBQXlkLE1BQUE7TUFBRWpSLEtBQUssR0FBQWtSLE1BQUE7SUFBQSxPQUFNamEsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLElBQUksRUFBRTtNQUFFQyxHQUFHLEVBQUVnQyxLQUFLO01BQUU5QixLQUFLLEVBQUVpRztJQUFHLENBQUMsRUFBRW5FLEtBQUssQ0FBQztFQUFBLEVBQUMsR0FDdkgsQ0FBQyxFQUNELENBQUFzUSxPQUFBLEdBQUFyWixLQUFLLEVBQUM4RyxhQUFhLENBQUExSyxLQUFBLENBQUFpZCxPQUFBLEdBQUMsT0FBTyxFQUFFLElBQUksRUFBQTFhLE1BQUEsQ0FBQTNELGtCQUFBLENBQzVCMk8sSUFBSSxDQUFDakUsR0FBRyxDQUFDLFVBQUM5TCxDQUFDLEVBQUVqQixDQUFDO0lBQUEsSUFBQXVoQixPQUFBLEVBQUFDLEtBQUE7SUFBQSxPQUFLLENBQUFELE9BQUEsR0FBQWxhLEtBQUssRUFBQzhHLGFBQWEsQ0FBQTFLLEtBQUEsQ0FBQThkLE9BQUEsR0FBQyxJQUFJLEVBQUU7TUFDOUNuVCxHQUFHLEdBQUFvVCxLQUFBLEdBQUV2Z0IsQ0FBQyxDQUFDK0gsRUFBRSxjQUFBd1ksS0FBQSxjQUFBQSxLQUFBLEdBQUl4aEIsQ0FBQztNQUNkc08sS0FBSyxFQUFFO1FBQUVQLFVBQVUsRUFBRS9OLENBQUMsR0FBRyxDQUFDLEdBQUdnSSxPQUFPLEdBQUc7TUFBYztJQUN2RCxDQUFDLEVBQUFoQyxNQUFBLENBQUEzRCxrQkFBQSxDQUFLd2UsSUFBSSxDQUFDOVQsR0FBRyxDQUFDLFVBQUEwVSxNQUFBO01BQUEsSUFBQUMsTUFBQSxHQUFBOWQsY0FBQSxDQUFBNmQsTUFBQTtRQUFFclIsS0FBSyxHQUFBc1IsTUFBQTtRQUFFQyxFQUFFLEdBQUFELE1BQUE7TUFBQSxPQUFNcmEsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLElBQUksRUFBRTtRQUFFQyxHQUFHLEVBQUVnQyxLQUFLO1FBQUU5QixLQUFLLEVBQUVtRztNQUFHLENBQUMsRUFBRWtOLEVBQUUsQ0FBQzFnQixDQUFDLENBQUMsQ0FBQztJQUFBLEVBQUMsR0FBQztFQUFBLEVBQUMsRUFDaEcsQ0FDRixDQUNBLENBQ0YsQ0FBQztBQUNIOztBQUVBO0FBQ0EsU0FBU21SLGVBQWVBLENBQUF3UCxNQUFBLEVBQWdCO0VBQUEsSUFBYjFQLFNBQVMsR0FBQTBQLE1BQUEsQ0FBVDFQLFNBQVM7RUFDbEMsSUFBQTJQLE9BQUEsR0FBZ0N4YSxLQUFLO0lBQTdCQyxRQUFRLEdBQUF1YSxPQUFBLENBQVJ2YSxRQUFRO0lBQUVDLFNBQVMsR0FBQXNhLE9BQUEsQ0FBVHRhLFNBQVM7RUFDM0IsSUFBQXVhLFFBQUEsR0FBa0RwYSxNQUFNO0lBQWhESyxHQUFHLEdBQUErWixRQUFBLENBQUgvWixHQUFHO0lBQUVrTSxRQUFRLEdBQUE2TixRQUFBLENBQVI3TixRQUFRO0lBQUU4TixRQUFRLEdBQUFELFFBQUEsQ0FBUkMsUUFBUTtJQUFFOVosS0FBSyxHQUFBNlosUUFBQSxDQUFMN1osS0FBSztJQUFFK1osS0FBSyxHQUFBRixRQUFBLENBQUxFLEtBQUs7RUFDN0MsSUFBQUMsV0FBQSxHQUF3QjNhLFFBQVEsQ0FBQyxJQUFJLENBQUM7SUFBQTRhLFdBQUEsR0FBQXRlLGNBQUEsQ0FBQXFlLFdBQUE7SUFBL0JFLElBQUksR0FBQUQsV0FBQTtJQUFFRSxPQUFPLEdBQUFGLFdBQUEsSUFBbUIsQ0FBRztFQUMxQzNhLFNBQVMsQ0FBQyxZQUFNO0lBQ2QsSUFBSW9LLEtBQUssR0FBRyxJQUFJO0lBQ2hCeVEsT0FBTyxDQUFDLElBQUksQ0FBQztJQUNiQyxLQUFLLHFCQUFBcmMsTUFBQSxDQUFxQmtNLFNBQVMsY0FBVyxDQUFDLENBQzVDNU8sSUFBSSxDQUFDLFVBQUE1RCxDQUFDO01BQUEsT0FBS0EsQ0FBQyxDQUFDNGlCLEVBQUUsR0FBRzVpQixDQUFDLENBQUM2aUIsSUFBSSxDQUFDLENBQUMsR0FBRyxFQUFFO0lBQUEsQ0FBQyxDQUFDLENBQ2pDamYsSUFBSSxDQUFDLFVBQUFrZixDQUFDLEVBQUk7TUFBRSxJQUFJN1EsS0FBSyxFQUFFeVEsT0FBTyxDQUFDMWYsS0FBSyxDQUFDRSxPQUFPLENBQUM0ZixDQUFDLENBQUMsR0FBR0EsQ0FBQyxHQUFHLEVBQUUsQ0FBQztJQUFFLENBQUMsQ0FBQyxTQUN4RCxDQUFDLFlBQU07TUFBRSxJQUFJN1EsS0FBSyxFQUFFeVEsT0FBTyxDQUFDLEVBQUUsQ0FBQztJQUFFLENBQUMsQ0FBQztJQUMzQyxPQUFPLFlBQU07TUFBRXpRLEtBQUssR0FBRyxLQUFLO0lBQUUsQ0FBQztFQUNqQyxDQUFDLEVBQUUsQ0FBQ08sU0FBUyxDQUFDLENBQUM7RUFDZixJQUFNdVEsT0FBTyxHQUFHLFNBQVZBLE9BQU9BLENBQUdDLEVBQUU7SUFBQSxPQUFLQSxFQUFFLEtBQUssT0FBTyxJQUFJQSxFQUFFLEtBQUssVUFBVSxHQUFHLFNBQVMsR0FBR0EsRUFBRSxLQUFLLFNBQVMsR0FBRyxTQUFTLEdBQUczYSxHQUFHO0VBQUEsQ0FBQztFQUM1RyxPQUFPVixLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVHLEtBQUssRUFBRTtNQUFFTyxPQUFPLEVBQUUsTUFBTTtNQUFFSSxhQUFhLEVBQUUsUUFBUTtNQUFFRixJQUFJLEVBQUUsQ0FBQztNQUFFQyxTQUFTLEVBQUU7SUFBRTtFQUFFLENBQUMsRUFDOUczSCxLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVHLEtBQUssRUFBRTtNQUFFRSxRQUFRLEVBQUUsRUFBRTtNQUFFRCxVQUFVLEVBQUUsR0FBRztNQUFFc00sWUFBWSxFQUFFO0lBQUU7RUFBRSxDQUFDLEVBQ3RGLFVBQVUsRUFBRXNILElBQUksR0FBRzlhLEtBQUssQ0FBQzhHLGFBQWEsQ0FBQyxNQUFNLEVBQUU7SUFBRUcsS0FBSyxFQUFFO01BQUVDLFVBQVUsRUFBRSxHQUFHO01BQUVHLEtBQUssRUFBRXVGLFFBQVE7TUFBRTJHLFVBQVUsRUFBRTtJQUFFO0VBQUUsQ0FBQyxLQUFBNVUsTUFBQSxDQUFLbWMsSUFBSSxDQUFDbmhCLE1BQU0sWUFBSSxDQUFDLEdBQUcsSUFBSSxDQUFDLEVBQzVJcUcsS0FBSyxDQUFDOEcsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUN6QkcsS0FBSyxFQUFFO01BQUVTLElBQUksRUFBRSxDQUFDO01BQUVDLFNBQVMsRUFBRSxDQUFDO01BQUVHLFNBQVMsRUFBRSxNQUFNO01BQUVuQixNQUFNLGVBQUFoSSxNQUFBLENBQWVpQyxLQUFLLENBQUU7TUFBRTRGLFlBQVksRUFBRSxDQUFDO01BQUVELE9BQU8sRUFBRSxVQUFVO01BQUVHLFVBQVUsRUFBRWlVLEtBQUs7TUFDL0hXLFVBQVUsRUFBRSwwQ0FBMEM7TUFBRW5VLFFBQVEsRUFBRSxFQUFFO01BQUVDLFVBQVUsRUFBRTtJQUFLO0VBQ2xHLENBQUMsRUFDQzBULElBQUksS0FBSyxJQUFJLEdBQ1Q5YSxLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVHLEtBQUssRUFBRTtNQUFFSSxLQUFLLEVBQUVxVDtJQUFTO0VBQUUsQ0FBQyxFQUFFLFFBQVEsQ0FBQyxHQUNwRUksSUFBSSxDQUFDbmhCLE1BQU0sS0FBSyxDQUFDLEdBQ2ZxRyxLQUFLLENBQUM4RyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVHLEtBQUssRUFBRTtNQUFFSSxLQUFLLEVBQUVxVDtJQUFTO0VBQUUsQ0FBQyxFQUFFLGFBQWEsQ0FBQyxHQUN6RUksSUFBSSxDQUFDcFYsR0FBRyxDQUFDLFVBQUFqTCxDQUFDO0lBQUEsT0FBSXVGLEtBQUssQ0FBQzhHLGFBQWEsQ0FBQyxLQUFLLEVBQUU7TUFBRUMsR0FBRyxFQUFFdE0sQ0FBQyxDQUFDOGdCLEdBQUc7TUFBRXRVLEtBQUssRUFBRTtRQUFFd0QsVUFBVSxFQUFFLFVBQVU7UUFBRStRLFNBQVMsRUFBRSxXQUFXO1FBQUVuVSxLQUFLLEVBQUUrVCxPQUFPLENBQUMzZ0IsQ0FBQyxDQUFDZ2hCLEtBQUs7TUFBRTtJQUFFLENBQUMsTUFBQTljLE1BQUEsQ0FDcklvTyxNQUFNLENBQUN0UyxDQUFDLENBQUNpaEIsU0FBUyxDQUFDLENBQUMxTyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUM2TSxRQUFRLENBQUMsQ0FBQyxDQUFDLFNBQUFsYixNQUFBLENBQU1sRSxDQUFDLENBQUNraEIsT0FBTyxDQUFFLENBQUM7RUFBQSxFQUMxRSxDQUNGLENBQUM7QUFDSDtBQUVBdGIsTUFBTSxDQUFDUCxVQUFVLEdBQUdBLFVBQVUiLCJpZ25vcmVMaXN0IjpbXX0=
