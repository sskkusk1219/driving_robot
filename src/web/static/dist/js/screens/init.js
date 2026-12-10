// 自動生成: js/screens/init.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// ── Init screen ───────────────────────────────────────────
// 初期化はジョブ（init_only: 手順 1）として走り、終わると待機（READY）に戻る。
// 各項目の進み具合は WebSocket の job.init_steps（実行中）か、終わった直後は GET /drive/status の last_job.init_steps。
// 手順 1（初期化）を行うのはこの画面だけ（D-15c）。成功すると学習・自動運転を始められる
// （サーバーの起動後・非常停止の後・エラー終了の後は、もう一度必要）。
// UPS・非常停止(GPIO)・SG90(ボタン) が設定で off のときは「なし（設定で off）」と出す（GET /drive/status の devices）。

var _window = window,
  INK = _window.INK,
  INK_SOFT = _window.INK_SOFT,
  INK_MUTE = _window.INK_MUTE,
  PAPER_2 = _window.PAPER_2,
  Box = _window.Box,
  Btn = _window.Btn,
  H2 = _window.H2;

// まだ一度も走っていないときの表示（core の初期化の項目名）。全て未実行。
var FALLBACK_INIT_STEPS = [{
  key: 'conn',
  label: '接続 (アクセル/ブレーキ/CAN)',
  status: 'pending'
}, {
  key: 'comm',
  label: 'サーボ通信確認 (現在位置読み出し)',
  status: 'pending'
}, {
  key: 'alarm',
  label: 'エラー消去 (アラームリセット)',
  status: 'pending'
}, {
  key: 'servo',
  label: 'サーボON (両軸)',
  status: 'pending'
}, {
  key: 'can',
  label: 'CAN 通信チェック (車速読み出し)',
  status: 'pending'
}, {
  key: 'ups',
  label: 'UPS 通信チェック (残量)',
  status: 'pending'
}, {
  key: 'home',
  label: 'アクチュエータ初期位置 (原点復帰)',
  status: 'pending'
}];

// 機器の有無（GET /drive/status の devices）。画面を離れて戻ったとき、fetch の返事が来るまで「—」にしないため覚えておく
var cachedDevices = null;
function InitScreen() {
  var _realtimeData$job$job, _realtimeData$job, _realtimeData$job2, _lastJob$init_steps, _realtimeData$init_st, _ref, _ref2, _liveJob$init_steps, _lastJob$init_steps2, _window$describeJobRe, _window$PHASE_LABEL$l, _window$PHASE_LABEL, _window$JOB_KIND_LABE, _window$JOB_KIND_LABE2, _window$JOB_KIND_LABE3, _window$JOB_KIND_LABE4;
  var _React = React,
    useState = _React.useState,
    useContext = _React.useContext;
  var _useContext = useContext(window.AppContext),
    robotState = _useContext.robotState,
    realtimeData = _useContext.realtimeData,
    apiFetch = _useContext.apiFetch,
    activeProfileId = _useContext.activeProfileId,
    setNav = _useContext.setNav;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    loading = _useState2[0],
    setLoading = _useState2[1];
  var _useState3 = useState(null),
    _useState4 = _slicedToArray(_useState3, 2),
    dismissedJobId = _useState4[0],
    setDismissedJobId = _useState4[1];
  var _useState5 = useState(cachedDevices),
    _useState6 = _slicedToArray(_useState5, 2),
    devices = _useState6[0],
    setDevices = _useState6[1];
  var liveJobId = (_realtimeData$job$job = realtimeData === null || realtimeData === void 0 || (_realtimeData$job = realtimeData.job) === null || _realtimeData$job === void 0 ? void 0 : _realtimeData$job.job_id) !== null && _realtimeData$job$job !== void 0 ? _realtimeData$job$job : null;
  React.useEffect(function () {
    apiFetch('GET', '/api/v1/drive/status').then(function (d) {
      if (d !== null && d !== void 0 && d.devices) {
        cachedDevices = d.devices;
        setDevices(d.devices);
      }
    });
  }, [activeProfileId, liveJobId]);
  var initialized = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.initialized;
  var liveJob = (_realtimeData$job2 = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.job) !== null && _realtimeData$job2 !== void 0 ? _realtimeData$job2 : null;
  var lastJob = window.useLastJob(liveJob);
  var isInitJob = (liveJob === null || liveJob === void 0 ? void 0 : liveJob.kind) === 'init_only';
  var otherJob = !!liveJob && !isInitJob;
  var isInitializing = loading || isInitJob;

  // 表示する項目: 実行中のジョブ → 直前の初期化ジョブ → 未実行の一覧
  // 未初期化（非常停止・エラーの後など）のときは、前のジョブの ✓ を今の状態として出さない（段 T）。
  // ただし直前の初期化が失敗して終わったときは、どの項目が失敗したか見られるよう結果を残す
  var lastInitFailed = (lastJob === null || lastJob === void 0 ? void 0 : lastJob.kind) === 'init_only' && lastJob.exit_code != null && lastJob.exit_code !== 0;
  // 直前のジョブが初期化（init_only）のときだけ、その init_steps で各項目を出す（走行など別のジョブの後は「—」のまま）
  var lastStepsUsable = (lastJob === null || lastJob === void 0 ? void 0 : lastJob.kind) === 'init_only' && !!(lastJob !== null && lastJob !== void 0 && (_lastJob$init_steps = lastJob.init_steps) !== null && _lastJob$init_steps !== void 0 && _lastJob$init_steps.length) && (initialized !== false || lastInitFailed);
  // 初期化済み（initialized === true）なら、WebSocket の init_steps（サーバーが覚えている最後に成功した初期化の項目）で ✓ を出す。
  // GET /drive/status の返事を待たず、別のジョブ（走行など）の後でも ✓ のまま
  var wsSteps = initialized === true && realtimeData !== null && realtimeData !== void 0 && (_realtimeData$init_st = realtimeData.init_steps) !== null && _realtimeData$init_st !== void 0 && _realtimeData$init_st.length ? realtimeData.init_steps : null;
  var fromJob = (_ref = (_ref2 = liveJob !== null && liveJob !== void 0 && (_liveJob$init_steps = liveJob.init_steps) !== null && _liveJob$init_steps !== void 0 && _liveJob$init_steps.length ? liveJob.init_steps : null) !== null && _ref2 !== void 0 ? _ref2 : wsSteps) !== null && _ref !== void 0 ? _ref : lastStepsUsable ? lastJob.init_steps : null;
  var hidingLast = !liveJob && initialized === false && (lastJob === null || lastJob === void 0 ? void 0 : lastJob.kind) === 'init_only' && !!(lastJob !== null && lastJob !== void 0 && (_lastJob$init_steps2 = lastJob.init_steps) !== null && _lastJob$init_steps2 !== void 0 && _lastJob$init_steps2.length) && !lastStepsUsable;
  // 接続と Modbus 操作権は 1 項目にまとめて見せる（段 V。表示だけ。ランナーの項目は変えない）
  // ランナーの key はラベルそのもの（例「Modbus 操作権 (ブレーキ→アクセル)」）なので、key の頭の語で見分ける
  var isConn = function isConn(x) {
    var _x$key;
    return x.key === 'conn' || String((_x$key = x.key) !== null && _x$key !== void 0 ? _x$key : x.label).startsWith('接続');
  };
  var isModbus = function isModbus(x) {
    var _x$key2;
    return x.key === 'modbus' || String((_x$key2 = x.key) !== null && _x$key2 !== void 0 ? _x$key2 : x.label).startsWith('Modbus');
  };
  function mergeConnSteps(list) {
    var conn = list.find(isConn);
    var mod = list.find(isModbus);
    if (!mod) return list;
    if (!conn) return list.filter(function (x) {
      return !isModbus(x);
    });
    var sts = [conn.status, mod.status];
    var status = sts.includes('error') ? 'error' : sts.includes('running') ? 'running' : sts.every(function (x) {
      return x === 'done';
    }) ? 'done' : 'pending';
    var detail = [conn.detail, mod.detail].filter(Boolean).join(' / ');
    return list.filter(function (x) {
      return !isModbus(x);
    }).map(function (x) {
      return isConn(x) ? _objectSpread(_objectSpread({}, x), {}, {
        label: '接続 (アクセル/ブレーキ/CAN)',
        status: status,
        detail: detail || undefined
      }) : x;
    });
  }
  // 一覧はいつも同じ（FALLBACK_INIT_STEPS の 7 項目の順＋末尾に非常停止スイッチ・ボタンサーボ）。
  // ジョブの init_steps は、ラベルの頭の語で一覧の項目に重ねて status・detail だけ差し替える（報告がまだ無い項目は pending）。
  // 一覧に無い項目をランナーが報告したら、機器の行の前に足す
  var jobSteps = fromJob ? mergeConnSteps(fromJob) : [];
  var headOf = function headOf(x) {
    return FALLBACK_INIT_STEPS.find(function (f) {
      var _x$label;
      return String((_x$label = x.label) !== null && _x$label !== void 0 ? _x$label : x.key).startsWith(f.label.split(/[ (]/)[0]);
    });
  };
  var OFF_NOTE = 'なし（設定で off）';
  var baseSteps = FALLBACK_INIT_STEPS.map(function (f) {
    var hit = jobSteps.find(function (j) {
      var _headOf;
      return ((_headOf = headOf(j)) === null || _headOf === void 0 ? void 0 : _headOf.key) === f.key;
    });
    return hit ? _objectSpread(_objectSpread({}, f), {}, {
      status: hit.status,
      detail: hit.detail
    }) : f;
  });
  var extraSteps = jobSteps.filter(function (j) {
    return !headOf(j) && !isModbus(j);
  });
  // 設定で off の機器は「なし」と出す。UPS は初期化の項目（UPS 通信チェック）を書き換え、
  // 非常停止(GPIO)・SG90(ボタン) は初期化の項目に無いので末尾に足す（devices を取れるまでは未実行の「—」）
  var steps = [].concat(_toConsumableArray([].concat(_toConsumableArray(baseSteps), _toConsumableArray(extraSteps)).map(function (st) {
    return (devices === null || devices === void 0 ? void 0 : devices.ups) === false && /UPS/.test(st.label) ? _objectSpread(_objectSpread({}, st), {}, {
      status: 'skipped',
      detail: OFF_NOTE
    }) : st;
  })), [{
    key: 'dev_gpio',
    label: '非常停止スイッチ',
    status: !devices ? 'pending' : devices.gpio ? 'done' : 'skipped',
    detail: !devices ? undefined : devices.gpio ? '見張り中' : OFF_NOTE
  }, {
    key: 'dev_buttons',
    label: 'ボタンサーボ',
    status: !devices ? 'pending' : devices.buttons ? 'done' : 'skipped',
    detail: !devices ? undefined : devices.buttons ? '取り付け済み' : OFF_NOTE
  }]);
  var showingLast = !liveJob && lastStepsUsable;

  // status → 表示インジケータ (丸印・色・補足ラベル)
  function indicator(status) {
    switch (status) {
      case 'done':
        return {
          mark: '✓',
          border: '#2a6c2a',
          bg: '#0e1e0e',
          note: null
        };
      case 'running':
        return {
          mark: '⟳',
          border: INK,
          bg: PAPER_2,
          note: '実行中...'
        };
      case 'skipped':
        return {
          mark: '⤼',
          border: INK_MUTE,
          bg: '#1e1e18',
          note: 'スキップ'
        };
      case 'error':
        return {
          mark: '✗',
          border: '#943030',
          bg: '#200e0e',
          note: 'エラー'
        };
      default:
        return {
          mark: '—',
          border: INK_MUTE,
          bg: 'transparent',
          note: null
        };
    }
  }
  function handleInitialize() {
    return _handleInitialize.apply(this, arguments);
  } // 成功（「初期化: 完了しました」）の帯は出さない（上の「現在: 初期化済み」と各項目の ✓ で分かる。ユーザー決定 2026-11-20）。
  // 失敗・非常停止など、理由と次の操作を伝える帯だけ出す
  function _handleInitialize() {
    _handleInitialize = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            setLoading(true);
            _context.n = 1;
            return apiFetch('POST', '/api/v1/drive/initialize');
          case 1:
            r = _context.v;
            setLoading(false);
            if (r) {
              setDismissedJobId(null);
              window.showToast('初期化を開始しました（終わると待機に戻ります）', 'success');
            }
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }));
    return _handleInitialize.apply(this, arguments);
  }
  var showResult = !liveJob && (lastJob === null || lastJob === void 0 ? void 0 : lastJob.kind) === 'init_only' && lastJob.job_id !== dismissedJobId && ((_window$describeJobRe = window.describeJobResult(lastJob)) === null || _window$describeJobRe === void 0 ? void 0 : _window$describeJobRe.level) !== 'ok';
  var statusLine = isInitJob ? liveJob.stop_requested ? '停止を要求しました。終了処理中…' : (_window$PHASE_LABEL$l = (_window$PHASE_LABEL = window.PHASE_LABEL) === null || _window$PHASE_LABEL === void 0 ? void 0 : _window$PHASE_LABEL[liveJob.phase]) !== null && _window$PHASE_LABEL$l !== void 0 ? _window$PHASE_LABEL$l : liveJob.phase : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      height: '100%',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: INK_SOFT,
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: initialized ? '#68d468' : '#f0c84a'
    }
  }, "\u73FE\u5728: ", initialized === undefined ? '—' : initialized ? '初期化済み' : '未初期化'), hidingLast && /*#__PURE__*/React.createElement("span", {
    style: {
      color: INK_MUTE
    }
  }, "\u3000\u524D\u56DE\u306E\u521D\u671F\u5316\u306E\u7D50\u679C\u306F\u8868\u793A\u3057\u3066\u3044\u307E\u305B\u3093\uFF08\u672A\u521D\u671F\u5316\uFF09"), showingLast && /*#__PURE__*/React.createElement("span", null, "\u3000\uFF08\u8868\u793A\u306F\u76F4\u524D\u306E\u30B8\u30E7\u30D6\u300C", (_window$JOB_KIND_LABE = (_window$JOB_KIND_LABE2 = window.JOB_KIND_LABEL) === null || _window$JOB_KIND_LABE2 === void 0 ? void 0 : _window$JOB_KIND_LABE2[lastJob.kind]) !== null && _window$JOB_KIND_LABE !== void 0 ? _window$JOB_KIND_LABE : lastJob.kind, "\u300D\u306E\u7D50\u679C\u3067\u3059\uFF09")), showResult && /*#__PURE__*/React.createElement(window.JobResultBanner, {
    job: lastJob,
    onDismiss: function onDismiss() {
      return setDismissedJobId(lastJob.job_id);
    },
    onLogs: function onLogs() {
      return setNav('logs');
    }
  }), /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: 18,
      flex: 1,
      minHeight: 0,
      overflowY: 'auto'
    }
  }, steps.map(function (_ref3) {
    var key = _ref3.key,
      label = _ref3.label,
      status = _ref3.status,
      detail = _ref3.detail;
    var ind = indicator(status);
    var active = status === 'running';
    return /*#__PURE__*/React.createElement("div", {
      key: key,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '14px 8px',
        borderBottom: "1px dashed ".concat(INK_MUTE)
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 36,
        borderRadius: '50%',
        border: "1.8px solid ".concat(ind.border),
        background: ind.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: 18,
        flexShrink: 0
      }
    }, ind.mark), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 19,
        fontWeight: active ? 700 : 400
      }
    }, label), detail && status !== 'done' ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: INK_SOFT,
        marginTop: 2
      }
    }, detail) : null), ind.note && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: INK_SOFT
      }
    }, ind.note));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: 12
    }
  }, statusLine && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: INK_SOFT
    }
  }, statusLine), otherJob && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#f0c84a'
    }
  }, "\u5225\u306E\u30B8\u30E7\u30D6\uFF08", (_window$JOB_KIND_LABE3 = (_window$JOB_KIND_LABE4 = window.JOB_KIND_LABEL) === null || _window$JOB_KIND_LABE4 === void 0 ? void 0 : _window$JOB_KIND_LABE4[liveJob.kind]) !== null && _window$JOB_KIND_LABE3 !== void 0 ? _window$JOB_KIND_LABE3 : liveJob.kind, "\uFF09\u304C\u5B9F\u884C\u4E2D\u3067\u3059"), isInitJob && /*#__PURE__*/React.createElement(Btn, {
    danger: true,
    onClick: function onClick() {
      return apiFetch('POST', '/api/v1/drive/stop');
    }
  }, "\u25A0 \u4E2D\u6B62"), /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    big: true,
    onClick: isInitializing || otherJob ? undefined : handleInitialize,
    disabled: isInitializing || otherJob
  }, isInitializing ? '初期化中…' : '初期化を実行')));
}
window.InitScreen = InitScreen;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl90b0NvbnN1bWFibGVBcnJheSIsIl9hcnJheVdpdGhvdXRIb2xlcyIsIl9pdGVyYWJsZVRvQXJyYXkiLCJfdW5zdXBwb3J0ZWRJdGVyYWJsZVRvQXJyYXkiLCJfbm9uSXRlcmFibGVTcHJlYWQiLCJBcnJheSIsImZyb20iLCJpc0FycmF5IiwiX2FycmF5TGlrZVRvQXJyYXkiLCJvd25LZXlzIiwia2V5cyIsImdldE93blByb3BlcnR5U3ltYm9scyIsImZpbHRlciIsImdldE93blByb3BlcnR5RGVzY3JpcHRvciIsInB1c2giLCJfb2JqZWN0U3ByZWFkIiwiZm9yRWFjaCIsIl9kZWZpbmVQcm9wZXJ0eSIsImdldE93blByb3BlcnR5RGVzY3JpcHRvcnMiLCJkZWZpbmVQcm9wZXJ0aWVzIiwiX3RvUHJvcGVydHlLZXkiLCJfdG9QcmltaXRpdmUiLCJfdHlwZW9mIiwidG9QcmltaXRpdmUiLCJTdHJpbmciLCJOdW1iZXIiLCJfc2xpY2VkVG9BcnJheSIsIl9hcnJheVdpdGhIb2xlcyIsIl9pdGVyYWJsZVRvQXJyYXlMaW1pdCIsIl9ub25JdGVyYWJsZVJlc3QiLCJ0b1N0cmluZyIsInNsaWNlIiwiY29uc3RydWN0b3IiLCJuYW1lIiwidGVzdCIsIm5leHQiLCJfd2luZG93Iiwid2luZG93IiwiSU5LIiwiSU5LX1NPRlQiLCJJTktfTVVURSIsIlBBUEVSXzIiLCJCb3giLCJCdG4iLCJIMiIsIkZBTExCQUNLX0lOSVRfU1RFUFMiLCJrZXkiLCJsYWJlbCIsInN0YXR1cyIsImNhY2hlZERldmljZXMiLCJJbml0U2NyZWVuIiwiX3JlYWx0aW1lRGF0YSRqb2Ikam9iIiwiX3JlYWx0aW1lRGF0YSRqb2IiLCJfcmVhbHRpbWVEYXRhJGpvYjIiLCJfbGFzdEpvYiRpbml0X3N0ZXBzIiwiX3JlYWx0aW1lRGF0YSRpbml0X3N0IiwiX3JlZiIsIl9yZWYyIiwiX2xpdmVKb2IkaW5pdF9zdGVwcyIsIl9sYXN0Sm9iJGluaXRfc3RlcHMyIiwiX3dpbmRvdyRkZXNjcmliZUpvYlJlIiwiX3dpbmRvdyRQSEFTRV9MQUJFTCRsIiwiX3dpbmRvdyRQSEFTRV9MQUJFTCIsIl93aW5kb3ckSk9CX0tJTkRfTEFCRSIsIl93aW5kb3ckSk9CX0tJTkRfTEFCRTIiLCJfd2luZG93JEpPQl9LSU5EX0xBQkUzIiwiX3dpbmRvdyRKT0JfS0lORF9MQUJFNCIsIl9SZWFjdCIsIlJlYWN0IiwidXNlU3RhdGUiLCJ1c2VDb250ZXh0IiwiX3VzZUNvbnRleHQiLCJBcHBDb250ZXh0Iiwicm9ib3RTdGF0ZSIsInJlYWx0aW1lRGF0YSIsImFwaUZldGNoIiwiYWN0aXZlUHJvZmlsZUlkIiwic2V0TmF2IiwiX3VzZVN0YXRlIiwiX3VzZVN0YXRlMiIsImxvYWRpbmciLCJzZXRMb2FkaW5nIiwiX3VzZVN0YXRlMyIsIl91c2VTdGF0ZTQiLCJkaXNtaXNzZWRKb2JJZCIsInNldERpc21pc3NlZEpvYklkIiwiX3VzZVN0YXRlNSIsIl91c2VTdGF0ZTYiLCJkZXZpY2VzIiwic2V0RGV2aWNlcyIsImxpdmVKb2JJZCIsImpvYiIsImpvYl9pZCIsInVzZUVmZmVjdCIsImluaXRpYWxpemVkIiwibGl2ZUpvYiIsImxhc3RKb2IiLCJ1c2VMYXN0Sm9iIiwiaXNJbml0Sm9iIiwia2luZCIsIm90aGVySm9iIiwiaXNJbml0aWFsaXppbmciLCJsYXN0SW5pdEZhaWxlZCIsImV4aXRfY29kZSIsImxhc3RTdGVwc1VzYWJsZSIsImluaXRfc3RlcHMiLCJ3c1N0ZXBzIiwiZnJvbUpvYiIsImhpZGluZ0xhc3QiLCJpc0Nvbm4iLCJ4IiwiX3gka2V5Iiwic3RhcnRzV2l0aCIsImlzTW9kYnVzIiwiX3gka2V5MiIsIm1lcmdlQ29ublN0ZXBzIiwibGlzdCIsImNvbm4iLCJmaW5kIiwibW9kIiwic3RzIiwiaW5jbHVkZXMiLCJldmVyeSIsImRldGFpbCIsIkJvb2xlYW4iLCJqb2luIiwibWFwIiwidW5kZWZpbmVkIiwiam9iU3RlcHMiLCJoZWFkT2YiLCJfeCRsYWJlbCIsInNwbGl0IiwiT0ZGX05PVEUiLCJiYXNlU3RlcHMiLCJoaXQiLCJqIiwiX2hlYWRPZiIsImV4dHJhU3RlcHMiLCJzdGVwcyIsImNvbmNhdCIsInN0IiwidXBzIiwiZ3BpbyIsImJ1dHRvbnMiLCJzaG93aW5nTGFzdCIsImluZGljYXRvciIsIm1hcmsiLCJib3JkZXIiLCJiZyIsIm5vdGUiLCJoYW5kbGVJbml0aWFsaXplIiwiX2hhbmRsZUluaXRpYWxpemUiLCJfY2FsbGVlIiwiX2NvbnRleHQiLCJzaG93VG9hc3QiLCJzaG93UmVzdWx0IiwiZGVzY3JpYmVKb2JSZXN1bHQiLCJsZXZlbCIsInN0YXR1c0xpbmUiLCJzdG9wX3JlcXVlc3RlZCIsIlBIQVNFX0xBQkVMIiwicGhhc2UiLCJjcmVhdGVFbGVtZW50Iiwic3R5bGUiLCJkaXNwbGF5IiwiZmxleERpcmVjdGlvbiIsImdhcCIsImhlaWdodCIsIm1pbkhlaWdodCIsImZvbnRTaXplIiwiY29sb3IiLCJsaW5lSGVpZ2h0IiwiSk9CX0tJTkRfTEFCRUwiLCJKb2JSZXN1bHRCYW5uZXIiLCJvbkRpc21pc3MiLCJvbkxvZ3MiLCJwYWRkaW5nIiwiZmxleCIsIm92ZXJmbG93WSIsIl9yZWYzIiwiaW5kIiwiYWN0aXZlIiwiYWxpZ25JdGVtcyIsImJvcmRlckJvdHRvbSIsIndpZHRoIiwiYm9yZGVyUmFkaXVzIiwiYmFja2dyb3VuZCIsImp1c3RpZnlDb250ZW50IiwiZm9udFdlaWdodCIsImZsZXhTaHJpbmsiLCJtYXJnaW5Ub3AiLCJkYW5nZXIiLCJvbkNsaWNrIiwicHJpbWFyeSIsImJpZyIsImRpc2FibGVkIl0sInNvdXJjZXMiOlsiL3N0YXRpYy9qcy9zY3JlZW5zL2luaXQuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8g4pSA4pSAIEluaXQgc2NyZWVuIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8g5Yid5pyf5YyW44Gv44K444On44OW77yIaW5pdF9vbmx5OiDmiYvpoIYgMe+8ieOBqOOBl+OBpui1sOOCiuOAgee1guOCj+OCi+OBqOW+heapn++8iFJFQURZ77yJ44Gr5oi744KL44CCXG4vLyDlkITpoIXnm67jga7pgLLjgb/lhbflkIjjga8gV2ViU29ja2V0IOOBriBqb2IuaW5pdF9zdGVwc++8iOWun+ihjOS4re+8ieOBi+OAgee1guOCj+OBo+OBn+ebtOW+jOOBryBHRVQgL2RyaXZlL3N0YXR1cyDjga4gbGFzdF9qb2IuaW5pdF9zdGVwc+OAglxuLy8g5omL6aCGIDHvvIjliJ3mnJ/ljJbvvInjgpLooYzjgYbjga7jga/jgZPjga7nlLvpnaLjgaDjgZHvvIhELTE1Y++8ieOAguaIkOWKn+OBmeOCi+OBqOWtpue/kuODu+iHquWLlemBi+i7ouOCkuWni+OCgeOCieOCjOOCi1xuLy8g77yI44K144O844OQ44O844Gu6LW35YuV5b6M44O76Z2e5bi45YGc5q2i44Gu5b6M44O744Ko44Op44O857WC5LqG44Gu5b6M44Gv44CB44KC44GG5LiA5bqm5b+F6KaB77yJ44CCXG4vLyBVUFPjg7vpnZ7luLjlgZzmraIoR1BJTynjg7tTRzkwKOODnOOCv+ODsykg44GM6Kit5a6a44GnIG9mZiDjga7jgajjgY3jga/jgIzjgarjgZfvvIjoqK3lrprjgacgb2Zm77yJ44CN44Go5Ye644GZ77yIR0VUIC9kcml2ZS9zdGF0dXMg44GuIGRldmljZXPvvInjgIJcblxuY29uc3QgeyBJTkssIElOS19TT0ZULCBJTktfTVVURSwgUEFQRVJfMiwgQm94LCBCdG4sIEgyIH0gPSB3aW5kb3c7XG5cbi8vIOOBvuOBoOS4gOW6puOCgui1sOOBo+OBpuOBhOOBquOBhOOBqOOBjeOBruihqOekuu+8iGNvcmUg44Gu5Yid5pyf5YyW44Gu6aCF55uu5ZCN77yJ44CC5YWo44Gm5pyq5a6f6KGM44CCXG5jb25zdCBGQUxMQkFDS19JTklUX1NURVBTID0gW1xuICB7IGtleTogJ2Nvbm4nLCAgIGxhYmVsOiAn5o6l57aaICjjgqLjgq/jgrvjg6sv44OW44Os44O844KtL0NBTiknLCAgICAgICAgc3RhdHVzOiAncGVuZGluZycgfSxcbiAgeyBrZXk6ICdjb21tJywgICBsYWJlbDogJ+OCteODvOODnOmAmuS/oeeiuuiqjSAo54++5Zyo5L2N572u6Kqt44G/5Ye644GXKScsICAgc3RhdHVzOiAncGVuZGluZycgfSxcbiAgeyBrZXk6ICdhbGFybScsICBsYWJlbDogJ+OCqOODqeODvOa2iOWOuyAo44Ki44Op44O844Og44Oq44K744OD44OIKScsICAgICAgICBzdGF0dXM6ICdwZW5kaW5nJyB9LFxuICB7IGtleTogJ3NlcnZvJywgIGxhYmVsOiAn44K144O844OcT04gKOS4oei7uCknLCAgICAgICAgICAgICAgICAgICAgICBzdGF0dXM6ICdwZW5kaW5nJyB9LFxuICB7IGtleTogJ2NhbicsICAgIGxhYmVsOiAnQ0FOIOmAmuS/oeODgeOCp+ODg+OCryAo6LuK6YCf6Kqt44G/5Ye644GXKScsICAgICAgc3RhdHVzOiAncGVuZGluZycgfSxcbiAgeyBrZXk6ICd1cHMnLCAgICBsYWJlbDogJ1VQUyDpgJrkv6Hjg4Hjgqfjg4Pjgq8gKOaui+mHjyknLCAgICAgICAgICAgICAgc3RhdHVzOiAncGVuZGluZycgfSxcbiAgeyBrZXk6ICdob21lJywgICBsYWJlbDogJ+OCouOCr+ODgeODpeOCqOODvOOCv+WIneacn+S9jee9riAo5Y6f54K55b6p5biwKScsICAgIHN0YXR1czogJ3BlbmRpbmcnIH0sXG5dO1xuXG4vLyDmqZ/lmajjga7mnInnhKHvvIhHRVQgL2RyaXZlL3N0YXR1cyDjga4gZGV2aWNlc++8ieOAgueUu+mdouOCkumbouOCjOOBpuaIu+OBo+OBn+OBqOOBjeOAgWZldGNoIOOBrui/lOS6i+OBjOadpeOCi+OBvuOBp+OAjOKAlOOAjeOBq+OBl+OBquOBhOOBn+OCgeimmuOBiOOBpuOBiuOBj1xubGV0IGNhY2hlZERldmljZXMgPSBudWxsO1xuXG5mdW5jdGlvbiBJbml0U2NyZWVuKCkge1xuICBjb25zdCB7IHVzZVN0YXRlLCB1c2VDb250ZXh0IH0gPSBSZWFjdDtcbiAgY29uc3QgeyByb2JvdFN0YXRlLCByZWFsdGltZURhdGEsIGFwaUZldGNoLCBhY3RpdmVQcm9maWxlSWQsIHNldE5hdiB9ID0gdXNlQ29udGV4dCh3aW5kb3cuQXBwQ29udGV4dCk7XG5cbiAgY29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbZGlzbWlzc2VkSm9iSWQsIHNldERpc21pc3NlZEpvYklkXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbZGV2aWNlcywgc2V0RGV2aWNlc10gPSB1c2VTdGF0ZShjYWNoZWREZXZpY2VzKTtcblxuICBjb25zdCBsaXZlSm9iSWQgPSByZWFsdGltZURhdGE/LmpvYj8uam9iX2lkID8/IG51bGw7XG4gIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XG4gICAgYXBpRmV0Y2goJ0dFVCcsICcvYXBpL3YxL2RyaXZlL3N0YXR1cycpLnRoZW4oZCA9PiB7IGlmIChkPy5kZXZpY2VzKSB7IGNhY2hlZERldmljZXMgPSBkLmRldmljZXM7IHNldERldmljZXMoZC5kZXZpY2VzKTsgfSB9KTtcbiAgfSwgW2FjdGl2ZVByb2ZpbGVJZCwgbGl2ZUpvYklkXSk7XG4gIGNvbnN0IGluaXRpYWxpemVkID0gcmVhbHRpbWVEYXRhPy5pbml0aWFsaXplZDtcblxuICBjb25zdCBsaXZlSm9iID0gcmVhbHRpbWVEYXRhPy5qb2IgPz8gbnVsbDtcbiAgY29uc3QgbGFzdEpvYiA9IHdpbmRvdy51c2VMYXN0Sm9iKGxpdmVKb2IpO1xuICBjb25zdCBpc0luaXRKb2IgPSBsaXZlSm9iPy5raW5kID09PSAnaW5pdF9vbmx5JztcbiAgY29uc3Qgb3RoZXJKb2IgPSAhIWxpdmVKb2IgJiYgIWlzSW5pdEpvYjtcbiAgY29uc3QgaXNJbml0aWFsaXppbmcgPSBsb2FkaW5nIHx8IGlzSW5pdEpvYjtcblxuICAvLyDooajnpLrjgZnjgovpoIXnm646IOWun+ihjOS4reOBruOCuOODp+ODliDihpIg55u05YmN44Gu5Yid5pyf5YyW44K444On44OWIOKGkiDmnKrlrp/ooYzjga7kuIDopqdcbiAgLy8g5pyq5Yid5pyf5YyW77yI6Z2e5bi45YGc5q2i44O744Ko44Op44O844Gu5b6M44Gq44Gp77yJ44Gu44Go44GN44Gv44CB5YmN44Gu44K444On44OW44GuIOKckyDjgpLku4rjga7nirbmhYvjgajjgZfjgablh7rjgZXjgarjgYTvvIjmrrUgVO+8ieOAglxuICAvLyDjgZ/jgaDjgZfnm7TliY3jga7liJ3mnJ/ljJbjgYzlpLHmlZfjgZfjgabntYLjgo/jgaPjgZ/jgajjgY3jga/jgIHjganjga7poIXnm67jgYzlpLHmlZfjgZfjgZ/jgYvopovjgonjgozjgovjgojjgYbntZDmnpzjgpLmrovjgZlcbiAgY29uc3QgbGFzdEluaXRGYWlsZWQgPSBsYXN0Sm9iPy5raW5kID09PSAnaW5pdF9vbmx5JyAmJiBsYXN0Sm9iLmV4aXRfY29kZSAhPSBudWxsICYmIGxhc3RKb2IuZXhpdF9jb2RlICE9PSAwO1xuICAvLyDnm7TliY3jga7jgrjjg6fjg5bjgYzliJ3mnJ/ljJbvvIhpbml0X29ubHnvvInjga7jgajjgY3jgaDjgZHjgIHjgZ3jga4gaW5pdF9zdGVwcyDjgaflkITpoIXnm67jgpLlh7rjgZnvvIjotbDooYzjgarjganliKXjga7jgrjjg6fjg5bjga7lvozjga/jgIzigJTjgI3jga7jgb7jgb7vvIlcbiAgY29uc3QgbGFzdFN0ZXBzVXNhYmxlID0gbGFzdEpvYj8ua2luZCA9PT0gJ2luaXRfb25seScgJiYgISFsYXN0Sm9iPy5pbml0X3N0ZXBzPy5sZW5ndGggJiYgKGluaXRpYWxpemVkICE9PSBmYWxzZSB8fCBsYXN0SW5pdEZhaWxlZCk7XG4gIC8vIOWIneacn+WMlua4iOOBv++8iGluaXRpYWxpemVkID09PSB0cnVl77yJ44Gq44KJ44CBV2ViU29ja2V0IOOBriBpbml0X3N0ZXBz77yI44K144O844OQ44O844GM6Kaa44GI44Gm44GE44KL5pyA5b6M44Gr5oiQ5Yqf44GX44Gf5Yid5pyf5YyW44Gu6aCF55uu77yJ44GnIOKckyDjgpLlh7rjgZnjgIJcbiAgLy8gR0VUIC9kcml2ZS9zdGF0dXMg44Gu6L+U5LqL44KS5b6F44Gf44Ga44CB5Yil44Gu44K444On44OW77yI6LWw6KGM44Gq44Gp77yJ44Gu5b6M44Gn44KCIOKckyDjga7jgb7jgb5cbiAgY29uc3Qgd3NTdGVwcyA9IGluaXRpYWxpemVkID09PSB0cnVlICYmIHJlYWx0aW1lRGF0YT8uaW5pdF9zdGVwcz8ubGVuZ3RoID8gcmVhbHRpbWVEYXRhLmluaXRfc3RlcHMgOiBudWxsO1xuICBjb25zdCBmcm9tSm9iID0gKGxpdmVKb2I/LmluaXRfc3RlcHM/Lmxlbmd0aCA/IGxpdmVKb2IuaW5pdF9zdGVwcyA6IG51bGwpXG4gICAgPz8gd3NTdGVwc1xuICAgID8/IChsYXN0U3RlcHNVc2FibGUgPyBsYXN0Sm9iLmluaXRfc3RlcHMgOiBudWxsKTtcbiAgY29uc3QgaGlkaW5nTGFzdCA9ICFsaXZlSm9iICYmIGluaXRpYWxpemVkID09PSBmYWxzZSAmJiBsYXN0Sm9iPy5raW5kID09PSAnaW5pdF9vbmx5JyAmJiAhIWxhc3RKb2I/LmluaXRfc3RlcHM/Lmxlbmd0aCAmJiAhbGFzdFN0ZXBzVXNhYmxlO1xuICAvLyDmjqXntprjgaggTW9kYnVzIOaTjeS9nOaoqeOBryAxIOmgheebruOBq+OBvuOBqOOCgeOBpuimi+OBm+OCi++8iOautSBW44CC6KGo56S644Gg44GR44CC44Op44Oz44OK44O844Gu6aCF55uu44Gv5aSJ44GI44Gq44GE77yJXG4gIC8vIOODqeODs+ODiuODvOOBriBrZXkg44Gv44Op44OZ44Or44Gd44Gu44KC44Gu77yI5L6L44CMTW9kYnVzIOaTjeS9nOaoqSAo44OW44Os44O844Kt4oaS44Ki44Kv44K744OrKeOAje+8ieOBquOBruOBp+OAgWtleSDjga7poK3jga7oqp7jgafopovliIbjgZHjgotcbiAgY29uc3QgaXNDb25uID0geCA9PiB4LmtleSA9PT0gJ2Nvbm4nIHx8IFN0cmluZyh4LmtleSA/PyB4LmxhYmVsKS5zdGFydHNXaXRoKCfmjqXntponKTtcbiAgY29uc3QgaXNNb2RidXMgPSB4ID0+IHgua2V5ID09PSAnbW9kYnVzJyB8fCBTdHJpbmcoeC5rZXkgPz8geC5sYWJlbCkuc3RhcnRzV2l0aCgnTW9kYnVzJyk7XG4gIGZ1bmN0aW9uIG1lcmdlQ29ublN0ZXBzKGxpc3QpIHtcbiAgICBjb25zdCBjb25uID0gbGlzdC5maW5kKGlzQ29ubik7XG4gICAgY29uc3QgbW9kID0gbGlzdC5maW5kKGlzTW9kYnVzKTtcbiAgICBpZiAoIW1vZCkgcmV0dXJuIGxpc3Q7XG4gICAgaWYgKCFjb25uKSByZXR1cm4gbGlzdC5maWx0ZXIoeCA9PiAhaXNNb2RidXMoeCkpO1xuICAgIGNvbnN0IHN0cyA9IFtjb25uLnN0YXR1cywgbW9kLnN0YXR1c107XG4gICAgY29uc3Qgc3RhdHVzID0gc3RzLmluY2x1ZGVzKCdlcnJvcicpID8gJ2Vycm9yJyA6IHN0cy5pbmNsdWRlcygncnVubmluZycpID8gJ3J1bm5pbmcnXG4gICAgICA6IHN0cy5ldmVyeSh4ID0+IHggPT09ICdkb25lJykgPyAnZG9uZScgOiAncGVuZGluZyc7XG4gICAgY29uc3QgZGV0YWlsID0gW2Nvbm4uZGV0YWlsLCBtb2QuZGV0YWlsXS5maWx0ZXIoQm9vbGVhbikuam9pbignIC8gJyk7XG4gICAgcmV0dXJuIGxpc3QuZmlsdGVyKHggPT4gIWlzTW9kYnVzKHgpKS5tYXAoeCA9PiBpc0Nvbm4oeClcbiAgICAgID8geyAuLi54LCBsYWJlbDogJ+aOpee2miAo44Ki44Kv44K744OrL+ODluODrOODvOOCrS9DQU4pJywgc3RhdHVzLCBkZXRhaWw6IGRldGFpbCB8fCB1bmRlZmluZWQgfSA6IHgpO1xuICB9XG4gIC8vIOS4gOimp+OBr+OBhOOBpOOCguWQjOOBmO+8iEZBTExCQUNLX0lOSVRfU1RFUFMg44GuIDcg6aCF55uu44Gu6aCG77yL5pyr5bC+44Gr6Z2e5bi45YGc5q2i44K544Kk44OD44OB44O744Oc44K/44Oz44K144O844Oc77yJ44CCXG4gIC8vIOOCuOODp+ODluOBriBpbml0X3N0ZXBzIOOBr+OAgeODqeODmeODq+OBrumgreOBruiqnuOBp+S4gOimp+OBrumgheebruOBq+mHjeOBreOBpiBzdGF0dXPjg7tkZXRhaWwg44Gg44GR5beu44GX5pu/44GI44KL77yI5aCx5ZGK44GM44G+44Gg54Sh44GE6aCF55uu44GvIHBlbmRpbmfvvInjgIJcbiAgLy8g5LiA6Kan44Gr54Sh44GE6aCF55uu44KS44Op44Oz44OK44O844GM5aCx5ZGK44GX44Gf44KJ44CB5qmf5Zmo44Gu6KGM44Gu5YmN44Gr6Laz44GZXG4gIGNvbnN0IGpvYlN0ZXBzID0gZnJvbUpvYiA/IG1lcmdlQ29ublN0ZXBzKGZyb21Kb2IpIDogW107XG4gIGNvbnN0IGhlYWRPZiA9IHggPT4gRkFMTEJBQ0tfSU5JVF9TVEVQUy5maW5kKGYgPT4gU3RyaW5nKHgubGFiZWwgPz8geC5rZXkpLnN0YXJ0c1dpdGgoZi5sYWJlbC5zcGxpdCgvWyAoXS8pWzBdKSk7XG4gIGNvbnN0IE9GRl9OT1RFID0gJ+OBquOBl++8iOioreWumuOBpyBvZmbvvIknO1xuICBjb25zdCBiYXNlU3RlcHMgPSBGQUxMQkFDS19JTklUX1NURVBTLm1hcChmID0+IHtcbiAgICBjb25zdCBoaXQgPSBqb2JTdGVwcy5maW5kKGogPT4gaGVhZE9mKGopPy5rZXkgPT09IGYua2V5KTtcbiAgICByZXR1cm4gaGl0ID8geyAuLi5mLCBzdGF0dXM6IGhpdC5zdGF0dXMsIGRldGFpbDogaGl0LmRldGFpbCB9IDogZjtcbiAgfSk7XG4gIGNvbnN0IGV4dHJhU3RlcHMgPSBqb2JTdGVwcy5maWx0ZXIoaiA9PiAhaGVhZE9mKGopICYmICFpc01vZGJ1cyhqKSk7XG4gIC8vIOioreWumuOBpyBvZmYg44Gu5qmf5Zmo44Gv44CM44Gq44GX44CN44Go5Ye644GZ44CCVVBTIOOBr+WIneacn+WMluOBrumgheebru+8iFVQUyDpgJrkv6Hjg4Hjgqfjg4Pjgq/vvInjgpLmm7jjgY3mj5vjgYjjgIFcbiAgLy8g6Z2e5bi45YGc5q2iKEdQSU8p44O7U0c5MCjjg5zjgr/jg7MpIOOBr+WIneacn+WMluOBrumgheebruOBq+eEoeOBhOOBruOBp+acq+WwvuOBq+i2s+OBme+8iGRldmljZXMg44KS5Y+W44KM44KL44G+44Gn44Gv5pyq5a6f6KGM44Gu44CM4oCU44CN77yJXG4gIGNvbnN0IHN0ZXBzID0gW1xuICAgIC4uLlsuLi5iYXNlU3RlcHMsIC4uLmV4dHJhU3RlcHNdLm1hcChzdCA9PiAoZGV2aWNlcz8udXBzID09PSBmYWxzZSAmJiAvVVBTLy50ZXN0KHN0LmxhYmVsKSlcbiAgICAgID8geyAuLi5zdCwgc3RhdHVzOiAnc2tpcHBlZCcsIGRldGFpbDogT0ZGX05PVEUgfSA6IHN0KSxcbiAgICB7IGtleTogJ2Rldl9ncGlvJywgbGFiZWw6ICfpnZ7luLjlgZzmraLjgrnjgqTjg4Pjg4EnLFxuICAgICAgc3RhdHVzOiAhZGV2aWNlcyA/ICdwZW5kaW5nJyA6IGRldmljZXMuZ3BpbyA/ICdkb25lJyA6ICdza2lwcGVkJyxcbiAgICAgIGRldGFpbDogIWRldmljZXMgPyB1bmRlZmluZWQgOiBkZXZpY2VzLmdwaW8gPyAn6KaL5by144KK5LitJyA6IE9GRl9OT1RFIH0sXG4gICAgeyBrZXk6ICdkZXZfYnV0dG9ucycsIGxhYmVsOiAn44Oc44K/44Oz44K144O844OcJyxcbiAgICAgIHN0YXR1czogIWRldmljZXMgPyAncGVuZGluZycgOiBkZXZpY2VzLmJ1dHRvbnMgPyAnZG9uZScgOiAnc2tpcHBlZCcsXG4gICAgICBkZXRhaWw6ICFkZXZpY2VzID8gdW5kZWZpbmVkIDogZGV2aWNlcy5idXR0b25zID8gJ+WPluOCiuS7mOOBkea4iOOBvycgOiBPRkZfTk9URSB9LFxuICBdO1xuICBjb25zdCBzaG93aW5nTGFzdCA9ICFsaXZlSm9iICYmIGxhc3RTdGVwc1VzYWJsZTtcblxuICAvLyBzdGF0dXMg4oaSIOihqOekuuOCpOODs+OCuOOCseODvOOCvyAo5Li45Y2w44O76Imy44O76KOc6Laz44Op44OZ44OrKVxuICBmdW5jdGlvbiBpbmRpY2F0b3Ioc3RhdHVzKSB7XG4gICAgc3dpdGNoIChzdGF0dXMpIHtcbiAgICAgIGNhc2UgJ2RvbmUnOiAgICByZXR1cm4geyBtYXJrOiAn4pyTJywgYm9yZGVyOiAnIzJhNmMyYScsIGJnOiAnIzBlMWUwZScsICAgIG5vdGU6IG51bGwgfTtcbiAgICAgIGNhc2UgJ3J1bm5pbmcnOiByZXR1cm4geyBtYXJrOiAn4p+zJywgYm9yZGVyOiBJTkssICAgICAgIGJnOiBQQVBFUl8yLCAgICAgIG5vdGU6ICflrp/ooYzkuK0uLi4nIH07XG4gICAgICBjYXNlICdza2lwcGVkJzogcmV0dXJuIHsgbWFyazogJ+KkvCcsIGJvcmRlcjogSU5LX01VVEUsICBiZzogJyMxZTFlMTgnLCAgICBub3RlOiAn44K544Kt44OD44OXJyB9O1xuICAgICAgY2FzZSAnZXJyb3InOiAgIHJldHVybiB7IG1hcms6ICfinJcnLCBib3JkZXI6ICcjOTQzMDMwJywgYmc6ICcjMjAwZTBlJywgICAgbm90ZTogJ+OCqOODqeODvCcgfTtcbiAgICAgIGRlZmF1bHQ6ICAgICAgICByZXR1cm4geyBtYXJrOiAn4oCUJywgYm9yZGVyOiBJTktfTVVURSwgIGJnOiAndHJhbnNwYXJlbnQnLCBub3RlOiBudWxsIH07XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlSW5pdGlhbGl6ZSgpIHtcbiAgICBzZXRMb2FkaW5nKHRydWUpO1xuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2RyaXZlL2luaXRpYWxpemUnKTtcbiAgICBzZXRMb2FkaW5nKGZhbHNlKTtcbiAgICBpZiAocikgeyBzZXREaXNtaXNzZWRKb2JJZChudWxsKTsgd2luZG93LnNob3dUb2FzdCgn5Yid5pyf5YyW44KS6ZaL5aeL44GX44G+44GX44Gf77yI57WC44KP44KL44Go5b6F5qmf44Gr5oi744KK44G+44GZ77yJJywgJ3N1Y2Nlc3MnKTsgfVxuICB9XG5cbiAgLy8g5oiQ5Yqf77yI44CM5Yid5pyf5YyWOiDlrozkuobjgZfjgb7jgZfjgZ/jgI3vvInjga7luK/jga/lh7rjgZXjgarjgYTvvIjkuIrjga7jgIznj77lnKg6IOWIneacn+WMlua4iOOBv+OAjeOBqOWQhOmgheebruOBriDinJMg44Gn5YiG44GL44KL44CC44Om44O844K244O85rG65a6aIDIwMjYtMTEtMjDvvInjgIJcbiAgLy8g5aSx5pWX44O76Z2e5bi45YGc5q2i44Gq44Gp44CB55CG55Sx44Go5qyh44Gu5pON5L2c44KS5Lyd44GI44KL5biv44Gg44GR5Ye644GZXG4gIGNvbnN0IHNob3dSZXN1bHQgPSAhbGl2ZUpvYiAmJiBsYXN0Sm9iPy5raW5kID09PSAnaW5pdF9vbmx5JyAmJiBsYXN0Sm9iLmpvYl9pZCAhPT0gZGlzbWlzc2VkSm9iSWRcbiAgICAmJiB3aW5kb3cuZGVzY3JpYmVKb2JSZXN1bHQobGFzdEpvYik/LmxldmVsICE9PSAnb2snO1xuICBjb25zdCBzdGF0dXNMaW5lID0gaXNJbml0Sm9iXG4gICAgPyAobGl2ZUpvYi5zdG9wX3JlcXVlc3RlZCA/ICflgZzmraLjgpLopoHmsYLjgZfjgb7jgZfjgZ/jgILntYLkuoblh6bnkIbkuK3igKYnIDogKHdpbmRvdy5QSEFTRV9MQUJFTD8uW2xpdmVKb2IucGhhc2VdID8/IGxpdmVKb2IucGhhc2UpKVxuICAgIDogbnVsbDtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiAxMiwgaGVpZ2h0OiAnMTAwJScsIG1pbkhlaWdodDogMCB9fT5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEyLjUsIGNvbG9yOiBJTktfU09GVCwgbGluZUhlaWdodDogMS41IH19PlxuICAgICAgICA8YiBzdHlsZT17eyBjb2xvcjogaW5pdGlhbGl6ZWQgPyAnIzY4ZDQ2OCcgOiAnI2YwYzg0YScgfX0+54++5ZyoOiB7aW5pdGlhbGl6ZWQgPT09IHVuZGVmaW5lZCA/ICfigJQnIDogaW5pdGlhbGl6ZWQgPyAn5Yid5pyf5YyW5riI44G/JyA6ICfmnKrliJ3mnJ/ljJYnfTwvYj5cbiAgICAgICAge2hpZGluZ0xhc3QgJiYgPHNwYW4gc3R5bGU9e3sgY29sb3I6IElOS19NVVRFIH19PuOAgOWJjeWbnuOBruWIneacn+WMluOBrue1kOaenOOBr+ihqOekuuOBl+OBpuOBhOOBvuOBm+OCk++8iOacquWIneacn+WMlu+8iTwvc3Bhbj59XG4gICAgICAgIHtzaG93aW5nTGFzdCAmJiA8c3Bhbj7jgIDvvIjooajnpLrjga/nm7TliY3jga7jgrjjg6fjg5bjgIx7d2luZG93LkpPQl9LSU5EX0xBQkVMPy5bbGFzdEpvYi5raW5kXSA/PyBsYXN0Sm9iLmtpbmR944CN44Gu57WQ5p6c44Gn44GZ77yJPC9zcGFuPn1cbiAgICAgIDwvZGl2PlxuXG4gICAgICB7c2hvd1Jlc3VsdCAmJiAoXG4gICAgICAgIDx3aW5kb3cuSm9iUmVzdWx0QmFubmVyIGpvYj17bGFzdEpvYn0gb25EaXNtaXNzPXsoKSA9PiBzZXREaXNtaXNzZWRKb2JJZChsYXN0Sm9iLmpvYl9pZCl9IG9uTG9ncz17KCkgPT4gc2V0TmF2KCdsb2dzJyl9IC8+XG4gICAgICApfVxuXG4gICAgICA8Qm94IHN0eWxlPXt7IHBhZGRpbmc6IDE4LCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAsIG92ZXJmbG93WTogJ2F1dG8nIH19PlxuICAgICAgICB7c3RlcHMubWFwKCh7IGtleSwgbGFiZWwsIHN0YXR1cywgZGV0YWlsIH0pID0+IHtcbiAgICAgICAgICBjb25zdCBpbmQgPSBpbmRpY2F0b3Ioc3RhdHVzKTtcbiAgICAgICAgICBjb25zdCBhY3RpdmUgPSBzdGF0dXMgPT09ICdydW5uaW5nJztcbiAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgPGRpdiBrZXk9e2tleX0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxNixcbiAgICAgICAgICAgICAgcGFkZGluZzogJzE0cHggOHB4JyxcbiAgICAgICAgICAgICAgYm9yZGVyQm90dG9tOiBgMXB4IGRhc2hlZCAke0lOS19NVVRFfWAsXG4gICAgICAgICAgICB9fT5cbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17e1xuICAgICAgICAgICAgICAgIHdpZHRoOiAzNiwgaGVpZ2h0OiAzNiwgYm9yZGVyUmFkaXVzOiAnNTAlJyxcbiAgICAgICAgICAgICAgICBib3JkZXI6IGAxLjhweCBzb2xpZCAke2luZC5ib3JkZXJ9YCxcbiAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiBpbmQuYmcsXG4gICAgICAgICAgICAgICAgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLFxuICAgICAgICAgICAgICAgIGZvbnRXZWlnaHQ6IDcwMCwgZm9udFNpemU6IDE4LCBmbGV4U2hyaW5rOiAwLFxuICAgICAgICAgICAgICB9fT5cbiAgICAgICAgICAgICAgICB7aW5kLm1hcmt9XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEgfX0+XG4gICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTksIGZvbnRXZWlnaHQ6IGFjdGl2ZSA/IDcwMCA6IDQwMCB9fT57bGFiZWx9PC9kaXY+XG4gICAgICAgICAgICAgICAge2RldGFpbCAmJiBzdGF0dXMgIT09ICdkb25lJyA/IDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEyLCBjb2xvcjogSU5LX1NPRlQsIG1hcmdpblRvcDogMiB9fT57ZGV0YWlsfTwvZGl2PiA6IG51bGx9XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICB7aW5kLm5vdGUgJiYgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTMsIGNvbG9yOiBJTktfU09GVCB9fT57aW5kLm5vdGV9PC9kaXY+fVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgKTtcbiAgICAgICAgfSl9XG4gICAgICA8L0JveD5cblxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGp1c3RpZnlDb250ZW50OiAnZmxleC1lbmQnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxMiB9fT5cbiAgICAgICAge3N0YXR1c0xpbmUgJiYgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTMsIGNvbG9yOiBJTktfU09GVCB9fT57c3RhdHVzTGluZX08L2Rpdj59XG4gICAgICAgIHtvdGhlckpvYiAmJiA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMywgY29sb3I6ICcjZjBjODRhJyB9fT7liKXjga7jgrjjg6fjg5bvvIh7d2luZG93LkpPQl9LSU5EX0xBQkVMPy5bbGl2ZUpvYi5raW5kXSA/PyBsaXZlSm9iLmtpbmR977yJ44GM5a6f6KGM5Lit44Gn44GZPC9kaXY+fVxuICAgICAgICB7aXNJbml0Sm9iICYmIChcbiAgICAgICAgICA8QnRuIGRhbmdlciBvbkNsaWNrPXsoKSA9PiBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2RyaXZlL3N0b3AnKX0+4pagIOS4reatojwvQnRuPlxuICAgICAgICApfVxuICAgICAgICA8QnRuIHByaW1hcnkgYmlnIG9uQ2xpY2s9e2lzSW5pdGlhbGl6aW5nIHx8IG90aGVySm9iID8gdW5kZWZpbmVkIDogaGFuZGxlSW5pdGlhbGl6ZX0gZGlzYWJsZWQ9e2lzSW5pdGlhbGl6aW5nIHx8IG90aGVySm9ifT5cbiAgICAgICAgICB7aXNJbml0aWFsaXppbmcgPyAn5Yid5pyf5YyW5Lit4oCmJyA6ICfliJ3mnJ/ljJbjgpLlrp/ooYwnfVxuICAgICAgICA8L0J0bj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufVxuXG53aW5kb3cuSW5pdFNjcmVlbiA9IEluaXRTY3JlZW47XG4iXSwibWFwcGluZ3MiOiI7OzswQkFDQSx1S0FBQUEsQ0FBQSxFQUFBQyxDQUFBLEVBQUFDLENBQUEsd0JBQUFDLE1BQUEsR0FBQUEsTUFBQSxPQUFBQyxDQUFBLEdBQUFGLENBQUEsQ0FBQUcsUUFBQSxrQkFBQUMsQ0FBQSxHQUFBSixDQUFBLENBQUFLLFdBQUEsOEJBQUFDLEVBQUFOLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsUUFBQUMsQ0FBQSxHQUFBTCxDQUFBLElBQUFBLENBQUEsQ0FBQU0sU0FBQSxZQUFBQyxTQUFBLEdBQUFQLENBQUEsR0FBQU8sU0FBQSxFQUFBQyxDQUFBLEdBQUFDLE1BQUEsQ0FBQUMsTUFBQSxDQUFBTCxDQUFBLENBQUFDLFNBQUEsVUFBQUssbUJBQUEsQ0FBQUgsQ0FBQSx1QkFBQVYsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsUUFBQUUsQ0FBQSxFQUFBQyxDQUFBLEVBQUFHLENBQUEsRUFBQUksQ0FBQSxNQUFBQyxDQUFBLEdBQUFYLENBQUEsUUFBQVksQ0FBQSxPQUFBQyxDQUFBLEtBQUFGLENBQUEsS0FBQWIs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
