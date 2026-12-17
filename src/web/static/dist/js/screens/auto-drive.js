// 自動生成: js/screens/auto-drive.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// ── Auto-drive / learning monitor screen（段11 UI 見直し）─────────────────
// 4段レイアウト（縦の比率 車速 1 : ペダル 1 : 進捗 0.5 : 情報 0.5。画面の高さに合わせて伸縮し、ページはスクロールしない）
//   車速グラフ / ペダル開度グラフ（ボタン押下の矩形つき） / 進捗（モードの全体進捗。学習は段階表示） /
//   情報1行（左: 実車速・開度、中: 状態の 1 行、右: 「一時停止」（モード走行のみ）と「走行終了」）
// 非常停止ボタンはこの画面に出さない。showRefLine=false（学習運転・スケジュール）は基準の線・カーブを出さない。
// 枠4の基準/偏差の行は showDevLine（走行モード・シーケンス・スケジュールで出す。学習運転は出さない）。

// ボタン（スタート・P・N・D）の色。ペダルの線（アクセル #78c8f0・ブレーキ #f07070）と区別する
var BUTTON_COLORS = {
  start: '#b58cf0',
  P: '#e0b030',
  N: '#58d0b0',
  D: '#f090c0'
};
var BUTTON_LABELS = {
  start: 'スタート',
  P: 'P',
  N: 'N',
  D: 'D'
};
// ペダルの縦軸（0〜100%）の上で、ボタンは「押していない = 0・押している = 50」
var BUTTON_PRESSED_LEVEL = 50;
// ログ画面の走行グラフも同じ色・高さを使う（logs.js は auto-drive.js の後に読み込まれる）
window.BUTTON_COLORS = BUTTON_COLORS;
window.BUTTON_LABELS = BUTTON_LABELS;
window.BUTTON_PRESSED_LEVEL = BUTTON_PRESSED_LEVEL;

// 計画の事前作成つきの開始確認ポップアップ（ConfirmStopPopup と同じ見た目。計画ができてから出すので、はい／いいえだけ）
function PrepareConfirmPopup(_ref) {
  var message = _ref.message,
    onYes = _ref.onYes,
    onNo = _ref.onNo;
  var _window = window,
    INK = _window.INK,
    PAPER = _window.PAPER;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 998,
      background: 'rgba(30,20,20,0.45)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: PAPER,
      border: "2px solid ".concat(INK),
      borderRadius: 8,
      padding: '32px 44px',
      textAlign: 'center',
      boxShadow: '4px 4px 0 rgba(0,0,0,0.2)',
      transform: 'rotate(-0.3deg)',
      minWidth: 320,
      fontFamily: "'Meiryo UI', 'Meiryo', 'Yu Gothic UI', sans-serif"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      marginBottom: 24,
      color: INK
    }
  }, message), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onYes,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid #943030',
      borderRadius: 6,
      padding: '10px 32px',
      background: '#2a1212',
      color: '#e05050',
      fontWeight: 700,
      fontSize: 18,
      fontFamily: 'inherit',
      cursor: 'pointer',
      boxShadow: '2px 2px 0 rgba(0,0,0,0.4)'
    }
  }, "\u306F\u3044"), /*#__PURE__*/React.createElement("div", {
    onClick: onNo,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: "2px solid ".concat(INK),
      borderRadius: 6,
      padding: '10px 32px',
      background: PAPER,
      color: INK,
      fontWeight: 700,
      fontSize: 18,
      fontFamily: 'inherit',
      cursor: 'pointer',
      boxShadow: '2px 2px 0 rgba(0,0,0,0.4)'
    }
  }, "\u3044\u3044\u3048"))));
}

// 枠4 左の箱の幅を固定する: 見えない見本の文字と本当の値を同じマスに重ね、幅は見本（最長の値）で決める
function FixedWidthText(_ref2) {
  var sample = _ref2.sample,
    _ref2$align = _ref2.align,
    align = _ref2$align === void 0 ? 'start' : _ref2$align,
    children = _ref2.children;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-grid'
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      gridArea: '1 / 1',
      visibility: 'hidden',
      whiteSpace: 'nowrap'
    }
  }, sample), /*#__PURE__*/React.createElement("span", {
    style: {
      gridArea: '1 / 1',
      justifySelf: align,
      whiteSpace: 'nowrap'
    }
  }, children));
}
function DriveMonitorScreen(_ref3) {
  var _realtimeData$job, _realtimeData$sequenc, _realtimeData$prepare, _liveJob$job_id2, _liveJob$mode_id, _ref5, _liveJob$schedule_id, _liveJob$job_id3, _modeDetail$reference, _modeDetail$reference2, _modeDetail$reference3, _liveJob$dev_stats, _liveJob$sample4, _prepare$done, _prepare$total, _liveJob$sample5, _liveJob$job_id5, _liveJob$job_id6, _window$SECTION_LABEL, _preStopRef$current$s, _rd$ref_speed_kmh;
  var _ref3$showRefLine = _ref3.showRefLine,
    showRefLine = _ref3$showRefLine === void 0 ? true : _ref3$showRefLine,
    _ref3$profileMaxSpeed = _ref3.profileMaxSpeed,
    profileMaxSpeed = _ref3$profileMaxSpeed === void 0 ? null : _ref3$profileMaxSpeed,
    _ref3$showProgressFig = _ref3.showProgressFigure,
    showProgressFigure = _ref3$showProgressFig === void 0 ? showRefLine : _ref3$showProgressFig,
    _ref3$showDevLine = _ref3.showDevLine,
    showDevLine = _ref3$showDevLine === void 0 ? showRefLine : _ref3$showDevLine,
    _ref3$driveStartPath = _ref3.driveStartPath,
    driveStartPath = _ref3$driveStartPath === void 0 ? '/api/v1/drive/start' : _ref3$driveStartPath,
    _ref3$driveStartBody = _ref3.driveStartBody,
    driveStartBody = _ref3$driveStartBody === void 0 ? null : _ref3$driveStartBody,
    _ref3$prepareBody = _ref3.prepareBody,
    prepareBody = _ref3$prepareBody === void 0 ? null : _ref3$prepareBody,
    _ref3$driveStopPath = _ref3.driveStopPath,
    driveStopPath = _ref3$driveStopPath === void 0 ? '/api/v1/drive/stop' : _ref3$driveStopPath,
    _ref3$confirmStartMes = _ref3.confirmStartMessage,
    confirmStartMessage = _ref3$confirmStartMes === void 0 ? '開始しますか？' : _ref3$confirmStartMes,
    _ref3$resultPanel = _ref3.resultPanel,
    resultPanel = _ref3$resultPanel === void 0 ? null : _ref3$resultPanel,
    _ref3$progressLabel = _ref3.progressLabel,
    progressLabel = _ref3$progressLabel === void 0 ? null : _ref3$progressLabel,
    _ref3$jobKind = _ref3.jobKind,
    jobKind = _ref3$jobKind === void 0 ? null : _ref3$jobKind,
    _ref3$seqMode = _ref3.seqMode,
    seqMode = _ref3$seqMode === void 0 ? false : _ref3$seqMode,
    _ref3$busyLabel = _ref3.busyLabel,
    busyLabel = _ref3$busyLabel === void 0 ? null : _ref3$busyLabel,
    _ref3$stopLabel = _ref3.stopLabel,
    stopLabel = _ref3$stopLabel === void 0 ? '走行終了' : _ref3$stopLabel,
    _ref3$confirmStopMess = _ref3.confirmStopMessage,
    confirmStopMessage = _ref3$confirmStopMess === void 0 ? '走行を終了しますか？' : _ref3$confirmStopMess,
    _ref3$startedToastMes = _ref3.startedToastMessage,
    startedToastMessage = _ref3$startedToastMes === void 0 ? '走行を開始しました' : _ref3$startedToastMes,
    _ref3$startDisabledRe = _ref3.startDisabledReason,
    startDisabledReason = _ref3$startDisabledRe === void 0 ? null : _ref3$startDisabledRe,
    _ref3$seqPreviewId = _ref3.seqPreviewId,
    seqPreviewId = _ref3$seqPreviewId === void 0 ? null : _ref3$seqPreviewId,
    _ref3$keepTraceAfterS = _ref3.keepTraceAfterStop,
    keepTraceAfterStop = _ref3$keepTraceAfterS === void 0 ? false : _ref3$keepTraceAfterS,
    _ref3$sectionLabel = _ref3.sectionLabel,
    sectionLabel = _ref3$sectionLabel === void 0 ? null : _ref3$sectionLabel;
  var _React = React,
    useState = _React.useState,
    useEffect = _React.useEffect,
    useContext = _React.useContext,
    useRef = _React.useRef;
  var _useContext = useContext(window.AppContext),
    apiFetch = _useContext.apiFetch,
    realtimeData = _useContext.realtimeData,
    realtimeBuf = _useContext.realtimeBuf,
    activeModeId = _useContext.activeModeId,
    activeModeName = _useContext.activeModeName,
    activeModeKind = _useContext.activeModeKind,
    robotState = _useContext.robotState,
    setNavLock = _useContext.setNavLock,
    setNav = _useContext.setNav,
    recheckSelection = _useContext.recheckSelection;
  var _window2 = window,
    INK = _window2.INK,
    INK_SOFT = _window2.INK_SOFT,
    INK_MUTE = _window2.INK_MUTE,
    PAPER = _window2.PAPER,
    PAPER_2 = _window2.PAPER_2,
    HATCH = _window2.HATCH,
    Box = _window2.Box,
    Btn = _window2.Btn;
  var _useState = useState(null),
    _useState2 = _slicedToArray(_useState, 2),
    modeDetail = _useState2[0],
    setModeDetail = _useState2[1];
  var _useState3 = useState(0),
    _useState4 = _slicedToArray(_useState3, 2),
    nowS = _useState4[0],
    setNowS = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    confirmStop = _useState6[0],
    setConfirmStop = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    confirmStart = _useState8[0],
    setConfirmStart = _useState8[1];
  var _useState9 = useState(null),
    _useState0 = _slicedToArray(_useState9, 2),
    prepResp = _useState0[0],
    setPrepResp = _useState0[1]; // POST /drive/prepare の応答（WebSocket の prepare が届くまでの代わり）
  var _useState1 = useState(false),
    _useState10 = _slicedToArray(_useState1, 2),
    startingGo = _useState10[0],
    setStartingGo = _useState10[1]; // 「はい」を押してから prepare が waiting / null になるまで
  // この画面が計画の準備を始めて、まだ「はい／いいえ」に答えていない（準備中〜確認ポップアップ）
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    prepOwned = _useState12[0],
    setPrepOwned = _useState12[1];
  var prepOwnedRef = useRef(false); // 画面を離れるときの取り消し用（上と同じ値）
  var _useState13 = useState(null),
    _useState14 = _slicedToArray(_useState13, 2),
    prepErr = _useState14[0],
    setPrepErr = _useState14[1]; // 準備に失敗した理由（次の開始まで状態の行に残す）
  var wasWaitingRef = useRef(false);
  var _useState15 = useState(false),
    _useState16 = _slicedToArray(_useState15, 2),
    isDriving = _useState16[0],
    setIsDriving = _useState16[1];
  var driveStartTimeRef = useRef(null);
  var pausedRef = useRef(false);
  // モード走行の時刻は、ランナーのモードの時刻（mode_time_s）だけで進める（段 A・A'）。
  //   モード開始前（準備・走行前チェック）は経過 0 のまま止め、モードが終わった後（停車まで減速など）は最後の時刻で止める
  var modeJobIdRef = useRef(null); // 今見ているジョブ（変わったら下の印を戻す）
  var modeSeenRef = useRef(false); // このジョブで mode_time_s が一度でも来たか
  var lastModeTRef = useRef(null); // 最後に来た mode_time_s
  var frozenRef = useRef(null); // モード終了後に止めておく時刻（止めていなければ null）
  var preStopRef = useRef({
    jobId: null,
    section: null,
    ref: null,
    dev: null
  }); // 停止の流れ（STOPPING）の前の最後の区間・基準・偏差
  var _useState17 = useState(null),
    _useState18 = _slicedToArray(_useState17, 2),
    frozenS = _useState18[0],
    setFrozenS = _useState18[1];
  // 実測・ペダルの点（受け取ったときの経過秒 t を 1 回だけ決めて持つ。一時停止中も過去の点がずれない）
  var ptsRef = useRef({
    jobId: null,
    lastTs: 0,
    list: []
  });
  var keptTraceRef = useRef(null); // keepTraceAfterStop: 走行中の最後の線（{ jobId, nowS, speed, accel, brake }）

  // 実行中のジョブ（WebSocket の job。終わると null）。この画面のジョブか・別のジョブかを分ける
  var liveJob = (_realtimeData$job = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.job) !== null && _realtimeData$job !== void 0 ? _realtimeData$job : null;
  var seqActive = seqMode && (realtimeData === null || realtimeData === void 0 || (_realtimeData$sequenc = realtimeData.sequence) === null || _realtimeData$sequenc === void 0 ? void 0 : _realtimeData$sequenc.state) === 'running';
  var ownKinds = jobKind ? [].concat(jobKind) : null;
  var ownJobNow = !!liveJob && liveJob.kind !== 'interactive' && (!ownKinds || ownKinds.includes(liveJob.kind));
  var ownJob = ownJobNow || seqActive;
  pausedRef.current = !!(liveJob !== null && liveJob !== void 0 && liveJob.paused);
  var otherJob = !!liveJob && !ownJob;
  // 計画の事前作成（WebSocket の prepare）。waiting＝「はい」の後で計画がまだ終わっていない（この画面が待っている）
  var prepare = (_realtimeData$prepare = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.prepare) !== null && _realtimeData$prepare !== void 0 ? _realtimeData$prepare : null;
  var prepWaiting = !!prepareBody && (prepare === null || prepare === void 0 ? void 0 : prepare.state) === 'waiting';
  // この画面のポップアップが無いのに計画の準備中（別の画面が開いている）
  var otherPrep = !!prepareBody && !!prepare && prepare.state !== 'waiting' && prepare.state !== 'error' && !prepOwned && !startingGo;
  // 準備中（計画づくり）と、計画ができて確認ポップアップを出している間
  var prepNow = prepResp && !prepare ? prepResp : prepare;
  var prepReady = prepOwned && (prepNow === null || prepNow === void 0 ? void 0 : prepNow.state) === 'ready';
  var busy = ownJob || prepWaiting;
  // 初期化ページの初期化が済んでいないと、モード走行・学習は始められない（D-15c。サーバーも 409 で断る）。
  // シーケンスはモードの段があるときだけ断られるので、画面では止めずサーバーの案内に任せる
  var needsInit = !seqMode && ownKinds != null && ownKinds.length === 1 && (ownKinds[0] === 'learning' || ownKinds[0] === 'mode_drive');
  var notInitialized = needsInit && (realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.initialized) === false;
  // モード走行・スケジュール（シーケンスの各段を含む）は、時刻をモードの時刻（mode_time_s）に限る。学習運転だけ従来どおり t_s。
  //   ジョブ単位で決める（走っているジョブの種類。無いときは画面の種類）。準備中（計画作り）は経過 0 のまま止める
  var modeTimed = liveJob ? liveJob.kind === 'mode_drive' || liveJob.kind === 'schedule' : ownKinds != null && ownKinds.every(function (k) {
    return k === 'mode_drive' || k === 'schedule';
  });

  // ジョブの実行中（初期化・走行・終了処理を含む）は他ページへの離脱をロック
  useEffect(function () {
    setNavLock(busy || prepOwned);
    return function () {
      return setNavLock(false);
    };
  }, [busy, prepOwned]);

  // 画面を離れるとき、準備中・ポップアップが開いたまま（未回答）なら準備を取り消す（ベストエフォート）
  useEffect(function () {
    return function () {
      if (prepOwnedRef.current && !window.__drvViewer) {
        try {
          fetch('/api/v1/drive/prepare/cancel', {
            method: 'POST',
            keepalive: true,
            headers: window.drvControlHeaders()
          });
        } catch (e) {/* 無視 */}
      }
    };
  }, []);

  // 「はい」の後の経過: waiting か null になったら「はい直後」の印を戻す。waiting 中に error になったら 1 回だけ知らせる
  useEffect(function () {
    if (!prepareBody) return;
    if ((prepare === null || prepare === void 0 ? void 0 : prepare.state) === 'waiting') {
      wasWaitingRef.current = true;
      setStartingGo(false);
    } else if (!prepare) {
      wasWaitingRef.current = false;
      setStartingGo(false);
    } else if (prepare.state === 'error' && wasWaitingRef.current) {
      var _prepare$message;
      wasWaitingRef.current = false;
      setStartingGo(false);
      window.showToast("\u8A08\u753B\u3092\u4F5C\u308C\u307E\u305B\u3093\u3067\u3057\u305F: ".concat((_prepare$message = prepare.message) !== null && _prepare$message !== void 0 ? _prepare$message : ''), 'error');
    }
  }, [prepare === null || prepare === void 0 ? void 0 : prepare.state]);

  // 準備に失敗したとき: 1 回だけ知らせ、準備を取り消して通常の画面に戻す（理由は状態の行に残す）
  useEffect(function () {
    var _prepare$message2;
    if (!prepareBody || !prepOwnedRef.current) return;
    if ((prepare === null || prepare === void 0 ? void 0 : prepare.state) !== 'error') return;
    var msg = (_prepare$message2 = prepare.message) !== null && _prepare$message2 !== void 0 ? _prepare$message2 : '';
    prepOwnedRef.current = false;
    setPrepOwned(false);
    setPrepResp(null);
    setPrepErr(msg);
    window.showToast("\u6E96\u5099\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F: ".concat(msg), 'error');
    apiFetch('POST', '/api/v1/drive/prepare/cancel');
  }, [prepare === null || prepare === void 0 ? void 0 : prepare.state, prepOwned]);

  // 走行中（RUNNING）のみ経過時間を進める。グラフの横スクロールを滑らかにするため、
  // 整数秒の setInterval ではなく requestAnimationFrame で小数秒（nowS）を更新する。
  useEffect(function () {
    var driving = robotState === 'RUNNING';
    if (!driving) {
      driveStartTimeRef.current = null;
      modeSeenRef.current = false;
      lastModeTRef.current = null;
      frozenRef.current = null;
      setFrozenS(null);
      setIsDriving(false);
      setNowS(0);
      return;
    }
    // モード時刻で動くジョブは、モードの時刻が来るまで（下の置き直しで）起点を置かない
    if (!driveStartTimeRef.current && !modeTimed) {
      driveStartTimeRef.current = Date.now();
      setIsDriving(true);
    }
    var raf;
    var last = Date.now();
    var _tick = function tick() {
      var now = Date.now();
      // 一時停止中はモードの時刻が止まるので、起点を進めて経過秒を止める
      if (driveStartTimeRef.current && pausedRef.current) driveStartTimeRef.current += now - last;
      last = now;
      if (driveStartTimeRef.current) setNowS((now - driveStartTimeRef.current) / 1000);
      raf = requestAnimationFrame(_tick);
    };
    raf = requestAnimationFrame(_tick);
    return function () {
      return cancelAnimationFrame(raf);
    };
  }, [robotState, modeTimed]);

  // モード走行は、ランナーの sample のモードの時刻（mode_time_s）に合わせて起点を置き直す。
  // RUNNING には計画を作る時間（数分）も入るので、壁時計だけだと経過・進捗・グラフの位置がその分ずれる（2026-11-16 段9）。
  // 時刻が飛んだとき（D 待ちでモードを止めた等）だけ置き直し、普段は壁時計でなめらかに進める。
  useEffect(function () {
    var _liveJob$sample$mode_, _liveJob$sample2, _liveJob$sample3;
    if (modeTimed) {
      var _liveJob$job_id, _liveJob$sample;
      var jid = (_liveJob$job_id = liveJob === null || liveJob === void 0 ? void 0 : liveJob.job_id) !== null && _liveJob$job_id !== void 0 ? _liveJob$job_id : null;
      if (modeJobIdRef.current !== jid) {
        modeJobIdRef.current = jid;
        modeSeenRef.current = false;
        lastModeTRef.current = null;
        frozenRef.current = null;
        setFrozenS(null);
        driveStartTimeRef.current = null; // 別のジョブ（シーケンスの次の段など）は、モードの時刻が来るまで経過 0
        setIsDriving(false);
        setNowS(0);
      }
      if (robotState !== 'RUNNING') return;
      var m = liveJob === null || liveJob === void 0 || (_liveJob$sample = liveJob.sample) === null || _liveJob$sample === void 0 ? void 0 : _liveJob$sample.mode_time_s;
      if (m == null) {
        // 開始前は何もしない（経過 0・起点なし）。モードが終わった後は最後の時刻を覚えておく（経過・赤線だけが使う。横軸は壁時計で進める）
        // 中断（stop_requested）後の停止の流れは覚えない
        if (!(liveJob !== null && liveJob !== void 0 && liveJob.stop_requested) && modeSeenRef.current && frozenRef.current == null && lastModeTRef.current != null) {
          frozenRef.current = lastModeTRef.current;
          setFrozenS(lastModeTRef.current);
        }
        return;
      }
      modeSeenRef.current = true;
      lastModeTRef.current = m;
      if (frozenRef.current != null) {
        frozenRef.current = null;
        setFrozenS(null);
      }
      var anchorM = Date.now() - m * 1000;
      if (!driveStartTimeRef.current || liveJob !== null && liveJob !== void 0 && liveJob.paused || Math.abs(driveStartTimeRef.current - anchorM) > 300) {
        driveStartTimeRef.current = anchorM;
        setIsDriving(true);
      }
      return;
    }
    // 学習運転はモードの時刻が無いので、ランナーの経過（t_s。走行前チェックから）に合わせる
    var mt = (_liveJob$sample$mode_ = liveJob === null || liveJob === void 0 || (_liveJob$sample2 = liveJob.sample) === null || _liveJob$sample2 === void 0 ? void 0 : _liveJob$sample2.mode_time_s) !== null && _liveJob$sample$mode_ !== void 0 ? _liveJob$sample$mode_ : liveJob === null || liveJob === void 0 || (_liveJob$sample3 = liveJob.sample) === null || _liveJob$sample3 === void 0 ? void 0 : _liveJob$sample3.t_s;
    if (robotState !== 'RUNNING' || mt == null) return;
    var anchor = Date.now() - mt * 1000;
    if (!driveStartTimeRef.current || liveJob !== null && liveJob !== void 0 && liveJob.paused || Math.abs(driveStartTimeRef.current - anchor) > 300) {
      driveStartTimeRef.current = anchor;
      setIsDriving(true);
    }
  }, [realtimeData, robotState]);

  // 表示用の整数秒（mm:ss ラベルは秒単位で十分）
  // モード時刻のジョブ（走行モード・スケジュール・シーケンスの段）は、経過と枠3の赤線を次の時刻で止める
  //   (1) モードが終わった後は最後のモードの時刻（frozenS）、(2) 走行終了を押した後はその時の nowS。先に来た方
  var stopHoldRef = useRef({
    jobId: null,
    s: null
  });
  var holdJobId = (_liveJob$job_id2 = liveJob === null || liveJob === void 0 ? void 0 : liveJob.job_id) !== null && _liveJob$job_id2 !== void 0 ? _liveJob$job_id2 : null;
  if (stopHoldRef.current.jobId !== holdJobId) stopHoldRef.current = {
    jobId: holdJobId,
    s: null
  };
  if (modeTimed && liveJob !== null && liveJob !== void 0 && liveJob.stop_requested) {
    if (stopHoldRef.current.s == null) stopHoldRef.current.s = nowS;
  } else {
    stopHoldRef.current.s = null;
  }
  var holdCands = modeTimed ? [frozenS, stopHoldRef.current.s].filter(function (v) {
    return v != null;
  }) : [];
  var shownNowS = holdCands.length > 0 ? Math.min.apply(Math, [nowS].concat(_toConsumableArray(holdCands))) : nowS;
  var elapsed = Math.floor(shownNowS);

  // 走っているモード走行のジョブがあれば、画面の選択より優先してそのモードの基準を読む（段 B）
  var jobModeId = (liveJob === null || liveJob === void 0 ? void 0 : liveJob.kind) === 'mode_drive' ? (_liveJob$mode_id = liveJob.mode_id) !== null && _liveJob$mode_id !== void 0 ? _liveJob$mode_id : null : null;
  // シーケンスの開始前: 最初のモードの段の基準車速で枠3を描く（そのモードの段を走り出したときと同じ図。
  //   開始で図の形が変わらないようにする。CLAUDE.md「フロントエンド」）
  var _useState19 = useState(null),
    _useState20 = _slicedToArray(_useState19, 2),
    seqPreview = _useState20[0],
    setSeqPreview = _useState20[1];
  var previewActive = !!seqPreviewId && !liveJob && !seqActive;
  useEffect(function () {
    if (!seqPreviewId) {
      setSeqPreview(null);
      return;
    }
    var alive = true;
    _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var _seq$steps, _mode$reference_speed;
      var seq, steps, firstMode, mode, ref, first, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return apiFetch('GET', "/api/v1/sequences/".concat(seqPreviewId));
          case 1:
            seq = _context.v;
            if (!(!alive || !seq)) {
              _context.n = 2;
              break;
            }
            if (alive) setSeqPreview(null);
            return _context.a(2);
          case 2:
            steps = (_seq$steps = seq.steps) !== null && _seq$steps !== void 0 ? _seq$steps : [];
            firstMode = steps.find(function (st) {
              return st.kind === 'mode' && !st.missing;
            });
            if (!firstMode) {
              _context.n = 4;
              break;
            }
            _context.n = 3;
            return apiFetch('GET', "/api/v1/modes/".concat(firstMode.ref_id));
          case 3:
            _t = _context.v;
            _context.n = 5;
            break;
          case 4:
            _t = null;
          case 5:
            mode = _t;
            if (alive) {
              _context.n = 6;
              break;
            }
            return _context.a(2);
          case 6:
            ref = (_mode$reference_speed = mode === null || mode === void 0 ? void 0 : mode.reference_speed) !== null && _mode$reference_speed !== void 0 ? _mode$reference_speed : [];
            first = steps[0];
            setSeqPreview({
              id: seqPreviewId,
              segs: ref.length > 0 ? [ref] : [],
              totalS: ref.length > 0 ? ref[ref.length - 1].time_s : 0,
              maxSpd: ref.reduce(function (m, p) {
                return Math.max(m, p.speed_kmh);
              }, 0),
              firstModeId: first && first.kind === 'mode' && !first.missing ? first.ref_id : null
            });
          case 7:
            return _context.a(2);
        }
      }, _callee);
    }))();
    return function () {
      alive = false;
    };
  }, [seqPreviewId]);
  var previewOk = previewActive && seqPreview && seqPreview.id === seqPreviewId;
  var refModeId = (_ref5 = jobModeId !== null && jobModeId !== void 0 ? jobModeId : activeModeKind === 'mode' ? activeModeId : null) !== null && _ref5 !== void 0 ? _ref5 : previewOk ? seqPreview.firstModeId : null;
  useEffect(function () {
    if (refModeId) {
      setModeDetail(function (prev) {
        return prev && prev.id === refModeId ? prev : null;
      });
      apiFetch('GET', "/api/v1/modes/".concat(refModeId)).then(function (d) {
        if (d) setModeDetail(d);else if (refModeId === activeModeId) recheckSelection === null || recheckSelection === void 0 || recheckSelection(); // 見つからない（404）なら選択を外す（段 D）
      });
    } else {
      setModeDetail(null);
    }
  }, [refModeId]);

  // 走っているスケジュールの総時間（経過の「/」の右に出す。シーケンスのスケジュールの段も同じ）
  var jobScheduleId = (liveJob === null || liveJob === void 0 ? void 0 : liveJob.kind) === 'schedule' ? (_liveJob$schedule_id = liveJob.schedule_id) !== null && _liveJob$schedule_id !== void 0 ? _liveJob$schedule_id : null : null;
  var _useState21 = useState(null),
    _useState22 = _slicedToArray(_useState21, 2),
    scheduleTotalS = _useState22[0],
    setScheduleTotalS = _useState22[1];
  useEffect(function () {
    if (!jobScheduleId) {
      setScheduleTotalS(null);
      return;
    }
    var alive = true;
    apiFetch('GET', "/api/v1/schedules/".concat(jobScheduleId)).then(function (d) {
      if (alive) setScheduleTotalS(d && d.total_duration > 0 ? d.total_duration : null);
    });
    return function () {
      alive = false;
    };
  }, [jobScheduleId]);

  // 開始: 確認ポップアップ → POST。409/422/503 などは apiFetch が「何が起きたか・次にすること」を出す
  function handleStart() {
    return _handleStart.apply(this, arguments);
  }
  function _handleStart() {
    _handleStart = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var r;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (prepareBody) {
              _context2.n = 1;
              break;
            }
            setConfirmStart(true);
            return _context2.a(2);
          case 1:
            // 計画の事前作成を始め、「準備中…」を出す。計画ができたら確認ポップアップを出す（失敗は apiFetch が知らせる）
            setPrepErr(null);
            setPrepResp(null);
            prepOwnedRef.current = true;
            setPrepOwned(true);
            _context2.n = 2;
            return apiFetch('POST', '/api/v1/drive/prepare', prepareBody);
          case 2:
            r = _context2.v;
            if (r) {
              _context2.n = 3;
              break;
            }
            prepOwnedRef.current = false;
            setPrepOwned(false);
            return _context2.a(2);
          case 3:
            setPrepResp(r);
          case 4:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return _handleStart.apply(this, arguments);
  }
  function handleConfirmStartNo() {
    return _handleConfirmStartNo.apply(this, arguments);
  }
  function _handleConfirmStartNo() {
    _handleConfirmStartNo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            prepOwnedRef.current = false;
            setPrepOwned(false);
            setPrepResp(null);
            if (!prepareBody) {
              _context3.n = 1;
              break;
            }
            _context3.n = 1;
            return apiFetch('POST', '/api/v1/drive/prepare/cancel');
          case 1:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return _handleConfirmStartNo.apply(this, arguments);
  }
  function handlePrepareGo() {
    return _handlePrepareGo.apply(this, arguments);
  }
  function _handlePrepareGo() {
    _handlePrepareGo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var r;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            prepOwnedRef.current = false;
            setPrepOwned(false);
            setPrepResp(null);
            setStartingGo(true);
            _context4.n = 1;
            return apiFetch('POST', '/api/v1/drive/prepare/go');
          case 1:
            r = _context4.v;
            if (r) {
              _context4.n = 2;
              break;
            }
            setStartingGo(false);
            return _context4.a(2);
          case 2:
            if (r.state === 'waiting') window.showToast('計画ができしだい開始します', 'success');else window.showToast(startedToastMessage, 'success');
          case 3:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return _handlePrepareGo.apply(this, arguments);
  }
  function handleConfirmStartYes() {
    return _handleConfirmStartYes.apply(this, arguments);
  }
  function _handleConfirmStartYes() {
    _handleConfirmStartYes = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var r;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            if (!prepareBody) {
              _context5.n = 2;
              break;
            }
            _context5.n = 1;
            return handlePrepareGo();
          case 1:
            return _context5.a(2);
          case 2:
            setConfirmStart(false);
            _context5.n = 3;
            return apiFetch('POST', driveStartPath, driveStartBody);
          case 3:
            r = _context5.v;
            if (r) window.showToast(startedToastMessage, 'success');
          case 4:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    return _handleConfirmStartYes.apply(this, arguments);
  }
  function handleStop() {
    return _handleStop.apply(this, arguments);
  } // 一時停止 / 再開（モード走行だけ。ランナーへ SIGUSR1 / SIGUSR2）
  function _handleStop() {
    _handleStop = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
      var rc, r;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            if (!(prepWaiting && !liveJob)) {
              _context6.n = 2;
              break;
            }
            _context6.n = 1;
            return apiFetch('POST', '/api/v1/drive/prepare/cancel');
          case 1:
            rc = _context6.v;
            setConfirmStop(false);
            if (rc) window.showToast('計画の作成を取り消しました', 'success');
            return _context6.a(2);
          case 2:
            _context6.n = 3;
            return apiFetch('POST', driveStopPath);
          case 3:
            r = _context6.v;
            setConfirmStop(false);
            if (r) window.showToast('停止を要求しました（原点復帰などの終了処理に少しかかります）', 'success');
          case 4:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    return _handleStop.apply(this, arguments);
  }
  function handlePauseToggle() {
    return _handlePauseToggle.apply(this, arguments);
  }
  function _handlePauseToggle() {
    _handlePauseToggle = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
      var r;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            _context7.n = 1;
            return apiFetch('POST', liveJob !== null && liveJob !== void 0 && liveJob.paused ? '/api/v1/drive/resume' : '/api/v1/drive/pause');
          case 1:
            r = _context7.v;
            if (r) window.showToast(r.paused ? '一時停止を要求しました' : '再開を要求しました', 'success');
          case 2:
            return _context7.a(2);
        }
      }, _callee7);
    }));
    return _handlePauseToggle.apply(this, arguments);
  }
  var buf = realtimeBuf.current;
  var driveStart = driveStartTimeRef.current;
  // axis 2 (開度) は走行後のバッファデータのみ。
  //   点は受け取ったときの経過秒 t を 1 回だけ決めて持つ（ts − driveStart で毎回計算し直すと、一時停止中に左へ流れる）。
  //   t は sample.mode_time_s があればそれ、無ければ（STOPPING・学習運転など）壁時計 (ts − 起点)/1000
  var pts = ptsRef.current;
  var ptsJobId = (_liveJob$job_id3 = liveJob === null || liveJob === void 0 ? void 0 : liveJob.job_id) !== null && _liveJob$job_id3 !== void 0 ? _liveJob$job_id3 : null;
  if (pts.jobId !== ptsJobId || !driveStart) {
    pts.jobId = ptsJobId;
    pts.list = [];
    pts.lastTs = 0;
  }
  if (driveStart) {
    var fresh = [];
    for (var i = buf.length - 1; i >= 0 && buf[i].ts > pts.lastTs; i--) fresh.push(buf[i]);
    fresh.reverse();
    for (var _i = 0, _fresh = fresh; _i < _fresh.length; _i++) {
      var _d$job, _d$job2;
      var d = _fresh[_i];
      pts.lastTs = d.ts;
      if (d.ts < driveStart) continue;
      if (((_d$job = d.job) === null || _d$job === void 0 ? void 0 : _d$job.job_id) != null && (liveJob === null || liveJob === void 0 ? void 0 : liveJob.job_id) != null && d.job.job_id !== liveJob.job_id) continue;
      var m = (_d$job2 = d.job) === null || _d$job2 === void 0 || (_d$job2 = _d$job2.sample) === null || _d$job2 === void 0 ? void 0 : _d$job2.mode_time_s;
      pts.list.push(_objectSpread(_objectSpread({}, d), {}, {
        t: m != null ? m : (d.ts - driveStart) / 1000
      }));
    }
    if (pts.list.length > 600) pts.list.splice(0, pts.list.length - 600);
  }
  var recent = driveStart ? pts.list.slice(-300) : [];

  // Graph constants
  var VW = 900,
    PL = 50,
    PR = 16,
    PH1 = 120,
    PH2 = 120,
    PH3 = 60;
  var PW = VW - PL - PR;
  var G_PAD_T = 8,
    G_PAD_B = 2;
  function toX(i, len) {
    return PL + i / Math.max(1, len - 1) * PW;
  }
  function toXFull(frac) {
    return PL + frac * PW;
  }
  function toY(val, valMax, height) {
    var padT = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : G_PAD_T;
    var padB = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : G_PAD_B;
    return height - padB - Math.min(val, valMax) / valMax * (height - padT - padB);
  }
  function polyline(pts, color) {
    var strokeW = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 2;
    var dasharray = arguments.length > 3 ? arguments[3] : undefined;
    if (pts.length < 2) return null;
    var d = pts.map(function (p, i) {
      return "".concat(i === 0 ? 'M' : 'L').concat(p.x.toFixed(1), ",").concat(p.y.toFixed(1));
    }).join(' ');
    return /*#__PURE__*/React.createElement("path", {
      d: d,
      fill: "none",
      stroke: color,
      strokeWidth: strokeW,
      strokeDasharray: dasharray,
      strokeLinejoin: "round",
      strokeLinecap: "round"
    });
  }

  // 現在位置ポインタ: 中央(frac=0.5)に固定し、現在のセンサ値で上下にのみ動く。
  // 軌跡(polyline)は左へ流れ、その先端にこの●が常に乗る（走行前=0でも表示）。
  // SVG は preserveAspectRatio="none" で非等比に伸縮するため、円を <circle> で描くと
  // グラフの縦横比に応じて楕円に歪む（軸3を持たない学習運転ページで顕著）。
  // 固定 px サイズの HTML 要素をパーセント位置で重ねることで、常に真円を保つ。
  function marker(val, valMax, height, color) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: "".concat(toXFull(0.5) / VW * 100, "%"),
        top: "".concat(toY(val, valMax, height) / height * 100, "%"),
        width: 12,
        height: 12,
        boxSizing: 'border-box',
        borderRadius: '50%',
        background: color,
        border: "1.5px solid ".concat(PAPER),
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none'
      }
    });
  }

  // 全体進捗: profile data
  // showRefLine=false（学習運転・スケジュール）では基準を使わない（選択中モードの全体時間を出さない）
  var refProfile = showRefLine ? (_modeDetail$reference = modeDetail === null || modeDetail === void 0 ? void 0 : modeDetail.reference_speed) !== null && _modeDetail$reference !== void 0 ? _modeDetail$reference : [] : [];
  var totalDurS = refProfile.length > 0 ? refProfile[refProfile.length - 1].time_s : jobScheduleId && scheduleTotalS ? Math.floor(scheduleTotalS) : 0;

  // 枠3の図用の基準（速度グラフの基準線・経過の合計とは別。シーケンスは走行中がモード手順で、読み込み済みの詳細がそのモードのときだけ）
  var figProfile = showRefLine ? refProfile : showProgressFigure && (liveJob === null || liveJob === void 0 ? void 0 : liveJob.kind) === 'mode_drive' && modeDetail && modeDetail.id === liveJob.mode_id ? (_modeDetail$reference2 = modeDetail.reference_speed) !== null && _modeDetail$reference2 !== void 0 ? _modeDetail$reference2 : [] : [];
  // シーケンスの開始前は最初のモードの段の図。走行中は今の段のモードの図
  var figSegs = figProfile.length > 0 ? [figProfile] : previewOk && showProgressFigure ? seqPreview.segs : [];
  var figTotalS = figProfile.length > 0 ? figProfile[figProfile.length - 1].time_s : figSegs.length > 0 ? seqPreview.totalS : 0;
  // 開始前のシーケンスの先頭の段がモードなら、上の図に基準の線を出す（走行モードの開始前と同じ）
  var preRefProfile = !showRefLine && previewOk && seqPreview.firstModeId && modeDetail && modeDetail.id === seqPreview.firstModeId ? (_modeDetail$reference3 = modeDetail.reference_speed) !== null && _modeDetail$reference3 !== void 0 ? _modeDetail$reference3 : [] : [];
  // シーケンスの走行中は、走っている段がモードで詳細が読み込み済みなら、その基準を 1 軸目の線に使う
  var liveRefProfile = !showRefLine && seqMode ? figProfile : [];
  var refLineProfile = showRefLine ? refProfile : liveRefProfile.length > 0 ? liveRefProfile : preRefProfile;
  var profileSpeedMax = refLineProfile.reduce(function (m, p) {
    return Math.max(m, p.speed_kmh);
  }, 0);
  var maxSpeed = Math.max(100, Math.ceil(Math.max(profileSpeedMax, profileMaxSpeed !== null && profileMaxSpeed !== void 0 ? profileMaxSpeed : 0) / 20) * 20);
  // 枠3の図の縦の上限。走行モードの画面と同じ式を、図に描くモード（figProfile）の基準で計算する
  //   （シーケンスは refProfile が空なので maxSpeed を使うと 100 固定になり、走行モードと形が変わる）
  var figSpeedMax = figProfile.length > 0 ? figProfile.reduce(function (m, p) {
    return Math.max(m, p.speed_kmh);
  }, 0) : figSegs.length > 0 ? seqPreview.maxSpd : 0;
  var figMaxSpeed = Math.max(100, Math.ceil(Math.max(figSpeedMax, profileMaxSpeed !== null && profileMaxSpeed !== void 0 ? profileMaxSpeed : 0) / 20) * 20);
  function getRefSpeedAtTime(elapsedS) {
    var refProfile = refLineProfile;
    if (refProfile.length === 0 || elapsedS < 0) return null;
    if (elapsedS <= refProfile[0].time_s) return refProfile[0].speed_kmh;
    var last = refProfile[refProfile.length - 1];
    if (elapsedS >= last.time_s) return last.speed_kmh;

    // 制御側(drive_loop.py の _ref_speed_at)と同じ線形補間で滑らかに表示する
    var lo = 0,
      hi = refProfile.length - 1;
    while (lo < hi - 1) {
      var mid = lo + hi >> 1;
      if (refProfile[mid].time_s <= elapsedS) lo = mid;else hi = mid;
    }
    var p0 = refProfile[lo];
    var p1 = refProfile[hi];
    var span = p1.time_s - p0.time_s;
    var frac = span > 0 ? (elapsedS - p0.time_s) / span : 0;
    return p0.speed_kmh + (p1.speed_kmh - p0.speed_kmh) * frac;
  }

  // Axis 1: 30秒ウィンドウ・中央固定プレイヘッド（時間軸基準）
  // 現在時刻(nowS)を常にグラフ中央(frac=0.5)に固定し、波形は左へ流れる。
  // 左半分=過去(実測+基準)、中央=現在、右半分=未来(基準の先読み)。
  var WINDOW_S = 30;
  var HALF_S = WINDOW_S / 2;
  // 中断・終了のあと（keepTraceAfterStop）は、最後の走行の線とその時刻の窓をそのまま見せる
  var keptView = keepTraceAfterStop && !isDriving && keptTraceRef.current && (!liveJob || liveJob.job_id === keptTraceRef.current.jobId) ? keptTraceRef.current : null;
  var viewNowS = keptView ? keptView.nowS : nowS;
  var windowStartS = viewNowS - HALF_S; // クランプしない（now を常に中央に保つ）。走行前は nowS=0 → [-15, +15]
  var windowEndS = viewNowS + HALF_S;
  var toFrac = function toFrac(elapsedS) {
    return (elapsedS - windowStartS) / WINDOW_S;
  };

  // 基準車速: プロファイルから直接サンプリング（モードロード済なら常に表示）
  var speedRef_pts = refLineProfile.length > 0 ? Array.from({
    length: 150
  }, function (_, i) {
    var _getRefSpeedAtTime;
    var frac = i / 149;
    var t = windowStartS + frac * WINDOW_S;
    return {
      x: toXFull(frac),
      y: toY((_getRefSpeedAtTime = getRefSpeedAtTime(t)) !== null && _getRefSpeedAtTime !== void 0 ? _getRefSpeedAtTime : 0, maxSpeed, PH1)
    };
  }) : [];

  // 実測の軌跡（車速・開度）。サーバー（ws.py broadcast_loop）は値が変わらない間は WebSocket を送らないので、
  // 点が来ない間＝値は直前のまま。ボタン押下中（ペダル・車速が一定）などに線が中央の●の手前で途切れないよう、
  //   ・点の間が空いたら、次の点の直前まで直前の値で横に引く（斜めの線にしない）
  //   ・最後の点から現在時刻（中央の●）まで、最後の値で横に引く
  // （2026-11-20 ProblemReport_20261120「軌跡が途切れる」）
  var HOLD_GAP_S = 0.25; // WS は 0.1 s 周期。これより空いたら「送られなかった＝値は同じ」とみなす
  function trace(key, max, h) {
    if (!isDriving || !driveStart) return [];
    var pts = [];
    var prev = null;
    var push = function push(t, v) {
      var frac = toFrac(t);
      if (frac >= 0 && frac <= 1) pts.push({
        x: toXFull(frac),
        y: toY(v, max, h)
      });
    };
    var _iterator = _createForOfIteratorHelper(recent),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var _d = _step.value;
        var t = _d.t;
        if (prev && t - prev.t > HOLD_GAP_S) push(t - 0.1, prev.v);
        push(t, _d[key]);
        prev = {
          t: t,
          v: _d[key]
        };
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (prev && nowS > prev.t) push(nowS, prev.v);
    return pts;
  }

  // 実車速: 同一時間軸に位置合わせ（走行中のみ）。最新点は中央(frac=0.5)に張り付く
  var speedAct_pts = keptView ? keptView.speed : trace('actual_speed_kmh', maxSpeed, PH1);

  // Axis 2: openings — axis 1 と共通の時間軸
  var accelPts = keptView ? keptView.accel : trace('accel_opening', 100, PH2);
  var brakePts = keptView ? keptView.brake : trace('brake_opening', 100, PH2);
  if (keepTraceAfterStop && isDriving && driveStart) {
    var _liveJob$job_id4;
    keptTraceRef.current = {
      jobId: (_liveJob$job_id4 = liveJob === null || liveJob === void 0 ? void 0 : liveJob.job_id) !== null && _liveJob$job_id4 !== void 0 ? _liveJob$job_id4 : null,
      nowS: nowS,
      speed: speedAct_pts,
      accel: accelPts,
      brake: brakePts
    };
  }

  // T4: マーカーと進捗は走行中のみ
  // Axis 3: PAD_T=8, PAD_B=8 → speed=0 が baseline(y=PH3-8=52)に一致
  var G3_PAD_T = 8,
    G3_PAD_B = 8;
  var profileSegs = figSegs.map(function (seg) {
    return seg.map(function (p) {
      return {
        x: toXFull(figTotalS > 0 ? p.time_s / figTotalS : 0),
        y: toY(p.speed_kmh, figMaxSpeed, PH3, G3_PAD_T, G3_PAD_B)
      };
    });
  });
  var progressFrac = isDriving && figTotalS > 0 ? Math.min(1, shownNowS / figTotalS) : 0;
  var markerX = toXFull(progressFrac);
  var fmt = function fmt(s) {
    return "".concat(String(Math.floor(s / 60)).padStart(2, '0'), ":").concat(String(s % 60).padStart(2, '0'));
  };

  // 目盛りの数字・単位は SVG の外（HTML の絶対配置）に出す。SVG は preserveAspectRatio="none" で
  // 非等比に伸縮するため、<text> を中に置くと文字が縦長につぶれる。線だけ SVG に残す。
  // 親要素は position: relative（枠内の div）。位置は目盛りの y を高さに対する割合で指定する。
  function GraphSvg(_ref6) {
    var height = _ref6.height,
      children = _ref6.children,
      yMax = _ref6.yMax,
      unit = _ref6.unit,
      unitLabel = _ref6.unitLabel,
      _ref6$padT = _ref6.padT,
      padT = _ref6$padT === void 0 ? G_PAD_T : _ref6$padT,
      _ref6$padB = _ref6.padB,
      padB = _ref6$padB === void 0 ? G_PAD_B : _ref6$padB;
    var ticks = [0, 0.25, 0.5, 0.75, 1].map(function (f) {
      return {
        v: Math.round(f * yMax),
        y: height - padB - f * (height - padT - padB)
      };
    });
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 ".concat(VW, " ").concat(height),
      width: "100%",
      height: "100%",
      preserveAspectRatio: "none",
      style: {
        display: 'block'
      }
    }, ticks.map(function (_ref7) {
      var v = _ref7.v,
        y = _ref7.y;
      return /*#__PURE__*/React.createElement("line", {
        key: v,
        x1: PL,
        y1: y,
        x2: PL + PW,
        y2: y,
        stroke: HATCH,
        strokeWidth: "1",
        strokeDasharray: "3 4"
      });
    }), children), unitLabel && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 2,
        top: 0,
        fontSize: 10,
        lineHeight: 1,
        color: INK_SOFT,
        pointerEvents: 'none'
      }
    }, unitLabel), ticks.map(function (_ref8, i) {
      var v = _ref8.v,
        y = _ref8.y;
      return /*#__PURE__*/React.createElement("div", {
        key: v,
        style: {
          position: 'absolute',
          left: 0,
          width: "calc(".concat(PL / VW * 100, "% - 4px)"),
          top: "".concat(y / height * 100, "%"),
          textAlign: 'right',
          fontSize: 11,
          lineHeight: 1,
          whiteSpace: 'nowrap',
          color: INK,
          pointerEvents: 'none',
          // 最下段（0）は線の上側に置き、それ以外は線の中央に合わせる
          transform: i === 0 ? 'translateY(-110%)' : 'translateY(-50%)'
        }
      }, v, unit);
    }));
  }

  // 一時停止はモード走行のジョブだけ（学習・スケジュールでは出さない）
  var canPause = !!liveJob && liveJob.kind === 'mode_drive' && (!ownKinds || ownKinds.includes('mode_drive'));
  // 状態の 1 行: 状態 ｜ 区間 ｜ 経過/全体 ｜ 最大|偏差| ｜ p95
  var dev = (_liveJob$dev_stats = liveJob === null || liveJob === void 0 ? void 0 : liveJob.dev_stats) !== null && _liveJob$dev_stats !== void 0 ? _liveJob$dev_stats : null;
  var smp = (_liveJob$sample4 = liveJob === null || liveJob === void 0 ? void 0 : liveJob.sample) !== null && _liveJob$sample4 !== void 0 ? _liveJob$sample4 : null;
  var planWaitingOnly = prepWaiting && !liveJob; // 計画の作成待ち（ジョブはまだ始まっていない）
  var statusText = planWaitingOnly ? "\u8A08\u753B\u3092\u4F5C\u6210\u4E2D\uFF08".concat((_prepare$done = prepare.done) !== null && _prepare$done !== void 0 ? _prepare$done : 0, "/").concat((_prepare$total = prepare.total) !== null && _prepare$total !== void 0 ? _prepare$total : 0, "\uFF09") : prepOwned && !liveJob ? '準備中' : prepErr != null && !liveJob ? "\u6E96\u5099\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F: ".concat(prepErr) : liveJob ? liveJob.paused ? '一時停止中' : window.jobPhaseShort(liveJob) : robotState !== null && robotState !== void 0 ? robotState : '—';
  var isStoppingFlow = (liveJob === null || liveJob === void 0 || (_liveJob$sample5 = liveJob.sample) === null || _liveJob$sample5 === void 0 ? void 0 : _liveJob$sample5.section) === 'STOPPING';
  if (preStopRef.current.jobId !== ((_liveJob$job_id5 = liveJob === null || liveJob === void 0 ? void 0 : liveJob.job_id) !== null && _liveJob$job_id5 !== void 0 ? _liveJob$job_id5 : null)) preStopRef.current = {
    jobId: (_liveJob$job_id6 = liveJob === null || liveJob === void 0 ? void 0 : liveJob.job_id) !== null && _liveJob$job_id6 !== void 0 ? _liveJob$job_id6 : null,
    section: null,
    ref: null,
    dev: null
  };
  var sectionTextNow = smp ? sectionLabel || smp.pattern || ((_window$SECTION_LABEL = window.SECTION_LABEL) === null || _window$SECTION_LABEL === void 0 ? void 0 : _window$SECTION_LABEL[smp.section]) || smp.section || '—' : '—';
  if (liveJob && smp && !isStoppingFlow) preStopRef.current.section = sectionTextNow;
  var sectionText = isStoppingFlow ? (_preStopRef$current$s = preStopRef.current.section) !== null && _preStopRef$current$s !== void 0 ? _preStopRef$current$s : '—' : sectionTextNow;
  var timeText = isDriving && !planWaitingOnly ? totalDurS > 0 ? "".concat(fmt(elapsed), "/").concat(fmt(totalDurS)) : "".concat(fmt(elapsed), "/\u2014") : '—';
  var statusLine = ["\u72B6\u614B ".concat(statusText), "\u533A\u9593 ".concat(sectionText), "\u7D4C\u904E ".concat(timeText), "\u6700\u5927|\u504F\u5DEE| ".concat(dev ? dev.max.toFixed(2) : '—'), "p95 ".concat(dev ? dev.p95.toFixed(2) : '—')].join(' ｜ ');

  // ボタン押下の矩形（ペダルの図の時間軸。start_s/end_s はサンプルの mode_time_s ?? t_s と同じ軸）。
  // 押し始めで 0 → BUTTON_PRESSED_LEVEL に立ち、押している間は横に伸び、離して 0 に落ちる。押している最中は現在時刻まで伸ばす
  var buttonRects = (isDriving && liveJob !== null && liveJob !== void 0 && liveJob.button_events ? liveJob.button_events : []).map(function (e, i) {
    var _e$end_s, _BUTTON_COLORS$e$butt, _BUTTON_LABELS$e$butt;
    var xs = toXFull(toFrac(e.start_s));
    var xe = Math.max(xs, toXFull(toFrac((_e$end_s = e.end_s) !== null && _e$end_s !== void 0 ? _e$end_s : nowS))); // 逆向きの箱は描かない（幅 0）
    if (xe < PL || xs > PL + PW) return null;
    var x0 = Math.max(PL, xs),
      x1 = Math.min(PL + PW, xe);
    var y0 = toY(0, 100, PH2),
      y1 = toY(BUTTON_PRESSED_LEVEL, 100, PH2);
    return {
      key: "".concat(e.button, "-").concat(e.start_s, "-").concat(i),
      color: (_BUTTON_COLORS$e$butt = BUTTON_COLORS[e.button]) !== null && _BUTTON_COLORS$e$butt !== void 0 ? _BUTTON_COLORS$e$butt : INK_SOFT,
      label: (_BUTTON_LABELS$e$butt = BUTTON_LABELS[e.button]) !== null && _BUTTON_LABELS$e$butt !== void 0 ? _BUTTON_LABELS$e$butt : e.button,
      d: "M".concat(xs.toFixed(1), ",").concat(y0.toFixed(1), " L").concat(xs.toFixed(1), ",").concat(y1.toFixed(1), " L").concat(xe.toFixed(1), ",").concat(y1.toFixed(1), " L").concat(xe.toFixed(1), ",").concat(y0.toFixed(1)),
      cx: (x0 + x1) / 2,
      topY: y1,
      clipL: xs < PL,
      clipR: xe > PL + PW
    };
  }).filter(Boolean);
  var rd = realtimeData;
  if (liveJob && smp && !isStoppingFlow) {
    var okRef = typeof (rd === null || rd === void 0 ? void 0 : rd.ref_speed_kmh) === 'number' && typeof (rd === null || rd === void 0 ? void 0 : rd.actual_speed_kmh) === 'number';
    preStopRef.current.ref = okRef ? rd.ref_speed_kmh : null;
    preStopRef.current.dev = okRef ? rd.actual_speed_kmh - rd.ref_speed_kmh : null;
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: '6px 0 2px',
      flex: '1 1 0',
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(GraphSvg, {
    height: PH1,
    yMax: maxSpeed,
    unit: "",
    unitLabel: "km/h"
  }, polyline(speedRef_pts, INK_SOFT, 1.5, '4 3'), polyline(speedAct_pts, '#c8922a', 2.2)), marker(rd.actual_speed_kmh, maxSpeed, PH1, '#c8922a')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      fontSize: 12,
      color: INK_SOFT,
      paddingLeft: PL,
      paddingBottom: 4,
      alignItems: 'center'
    }
  }, (showRefLine || preRefProfile.length > 0 || refLineProfile.length > 0) && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "28",
    height: "10",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "5",
    x2: "28",
    y2: "5",
    stroke: INK_SOFT,
    strokeWidth: "1.5",
    strokeDasharray: "4 3"
  })), "\u57FA\u6E96"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "28",
    height: "10",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "5",
    x2: "28",
    y2: "5",
    stroke: "#c8922a",
    strokeWidth: "2.2"
  })), "\u5B9F\u6E2C"))), /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: '6px 0 2px',
      flex: '1 1 0',
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(GraphSvg, {
    height: PH2,
    yMax: 100,
    unit: "%"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("clipPath", {
    id: "buttonBandClip"
  }, /*#__PURE__*/React.createElement("rect", {
    x: PL,
    y: 0,
    width: PW,
    height: PH2
  }))), /*#__PURE__*/React.createElement("g", {
    clipPath: "url(#buttonBandClip)"
  }, buttonRects.map(function (r) {
    return /*#__PURE__*/React.createElement("path", {
      key: r.key,
      d: r.d,
      fill: r.color,
      fillOpacity: "0.28",
      stroke: r.color,
      strokeWidth: "1.5",
      strokeLinejoin: "round"
    });
  })), polyline(accelPts, '#78c8f0', 2.2), polyline(brakePts, '#f07070', 2.2)), buttonRects.map(function (r) {
    return /*#__PURE__*/React.createElement("span", {
      key: "".concat(r.key, "-l"),
      style: {
        // 帯が描画範囲の端で切れているときは、ラベルを範囲の内側に寄せる（縦軸の目盛りに重ねない）
        position: 'absolute',
        top: "".concat(r.topY / PH2 * 100, "%"),
        left: "".concat((r.clipL ? PL + 2 : r.clipR ? PL + PW - 2 : r.cx) / VW * 100, "%"),
        transform: "translate(".concat(r.clipL ? '0' : r.clipR ? '-100%' : '-50%', ", -105%)"),
        fontSize: 11,
        lineHeight: 1,
        color: r.color,
        fontWeight: 700,
        whiteSpace: 'nowrap',
        pointerEvents: 'none'
      }
    }, r.label);
  }), marker(rd.accel_opening, 100, PH2, '#78c8f0'), marker(rd.brake_opening, 100, PH2, '#f07070')), function () {
    var first = Math.max(0, Math.ceil(windowStartS / 5) * 5);
    var ticks = [];
    for (var t = first; t <= windowEndS; t += 5) ticks.push({
      t: t,
      x: toXFull((t - windowStartS) / WINDOW_S)
    });
    var pct = function pct(x) {
      return "".concat(x / VW * 100, "%");
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        height: 18
      }
    }, /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 ".concat(VW, " 18"),
      width: "100%",
      height: "18",
      preserveAspectRatio: "none",
      style: {
        display: 'block'
      }
    }, /*#__PURE__*/React.createElement("line", {
      x1: PL,
      y1: 0,
      x2: PL + PW,
      y2: 0,
      stroke: HATCH,
      strokeWidth: "0.5"
    }), ticks.map(function (_ref9) {
      var t = _ref9.t,
        x = _ref9.x;
      return /*#__PURE__*/React.createElement("line", {
        key: t,
        x1: x,
        y1: 0,
        x2: x,
        y2: 4,
        stroke: HATCH,
        strokeWidth: "1"
      });
    })), ticks.map(function (_ref0) {
      var t = _ref0.t,
        x = _ref0.x;
      return /*#__PURE__*/React.createElement("span", {
        key: t,
        style: {
          position: 'absolute',
          top: 5,
          left: pct(x),
          transform: 'translateX(-50%)',
          fontSize: 11,
          lineHeight: 1,
          color: INK_SOFT,
          pointerEvents: 'none'
        }
      }, t);
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: 5,
        left: pct(PL + PW + 8),
        fontSize: 11,
        lineHeight: 1,
        color: INK_SOFT,
        pointerEvents: 'none'
      }
    }, "s"));
  }(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      fontSize: 12,
      color: INK_SOFT,
      paddingLeft: PL,
      paddingBottom: 4,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "28",
    height: "10",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "5",
    x2: "28",
    y2: "5",
    stroke: "#f07070",
    strokeWidth: "2.2"
  })), "\u30D6\u30EC\u30FC\u30AD"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "28",
    height: "10",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "5",
    x2: "28",
    y2: "5",
    stroke: "#78c8f0",
    strokeWidth: "2.2"
  })), "\u30A2\u30AF\u30BB\u30EB"), ['start', 'P', 'N', 'D'].map(function (k) {
    return /*#__PURE__*/React.createElement("span", {
      key: k,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "14",
      height: "10",
      style: {
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("rect", {
      x: "1",
      y: "1",
      width: "12",
      height: "8",
      fill: BUTTON_COLORS[k],
      fillOpacity: "0.4",
      stroke: BUTTON_COLORS[k],
      strokeWidth: "1.2"
    })), BUTTON_LABELS[k]);
  }))), /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: '4px 10px',
      flex: '0.5 1 0',
      minHeight: 0,
      minWidth: 0,
      display: 'flex',
      gap: 12
    }
  }, figSegs.length > 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 100%',
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 ".concat(VW, " ").concat(PH3),
    width: "100%",
    height: "100%",
    preserveAspectRatio: "none",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("line", {
    x1: PL,
    y1: PH3 - G3_PAD_B,
    x2: PL + PW,
    y2: PH3 - G3_PAD_B,
    stroke: HATCH,
    strokeWidth: "0.8"
  }), profileSegs.map(function (pts, si) {
    var d = pts.map(function (p, i) {
      return "".concat(i === 0 ? 'M' : 'L').concat(p.x.toFixed(1), ",").concat(p.y.toFixed(1));
    }).join(' ');
    return /*#__PURE__*/React.createElement("path", {
      key: si,
      d: d,
      fill: "none",
      stroke: INK_SOFT,
      strokeWidth: "1.5",
      strokeDasharray: "4 3"
    });
  }), isDriving && figTotalS > 0 && /*#__PURE__*/React.createElement("line", {
    x1: markerX,
    y1: 4,
    x2: markerX,
    y2: PH3 - 4,
    stroke: "#f07070",
    strokeWidth: "2"
  })))) : resultPanel ? /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 100%',
      minWidth: 0,
      minHeight: 0,
      overflowY: 'auto',
      fontSize: 13
    }
  }, resultPanel) : /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0.5 1 0',
      minHeight: 0,
      display: 'flex',
      gap: 8,
      alignItems: 'stretch',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(Box, {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2px 8px',
      minHeight: 0,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6,
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: INK_SOFT,
      letterSpacing: 1
    }
  }, "\u5B9F\u8ECA\u901F"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'clamp(22px, 3.6vh, 36px)',
      fontWeight: 700,
      lineHeight: 1,
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement(FixedWidthText, {
    sample: "888.8",
    align: "end"
  }, (typeof rd.actual_speed_kmh === 'number' ? rd.actual_speed_kmh : 0).toFixed(1))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: INK_SOFT
    }
  }, "km/h")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: INK_SOFT,
      whiteSpace: 'nowrap',
      lineHeight: 1.5
    }
  }, showDevLine && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(FixedWidthText, {
    sample: "\u57FA\u6E96 888.8 / \u504F\u5DEE -88.88"
  }, isStoppingFlow ? preStopRef.current.ref != null ? "\u57FA\u6E96 ".concat(preStopRef.current.ref.toFixed(1), " / \u504F\u5DEE ").concat(preStopRef.current.dev.toFixed(2)) : '基準 — / 偏差 —' : ((_rd$ref_speed_kmh = rd.ref_speed_kmh) !== null && _rd$ref_speed_kmh !== void 0 ? _rd$ref_speed_kmh : null) !== null ? "\u57FA\u6E96 ".concat(rd.ref_speed_kmh.toFixed(1), " / \u504F\u5DEE ").concat((rd.actual_speed_kmh - rd.ref_speed_kmh).toFixed(2)) : '基準 — / 偏差 —')), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(FixedWidthText, {
    sample: "\u30A2\u30AF\u30BB\u30EB 100.0% / \u30D6\u30EC\u30FC\u30AD 100.0%"
  }, "\u30A2\u30AF\u30BB\u30EB ".concat(rd.accel_opening.toFixed(1), "% / \u30D6\u30EC\u30FC\u30AD ").concat(rd.brake_opening.toFixed(1), "%"))))), /*#__PURE__*/React.createElement(Box, {
    style: {
      flex: 1,
      minWidth: 0,
      minHeight: 0,
      padding: '2px 12px',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      fontSize: 'clamp(10px, 1.4vh, 15px)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      color: INK
    }
  }, statusLine)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 8,
      flex: '0 0 clamp(250px, 22%, 420px)',
      minHeight: 0
    }
  }, busy ? /*#__PURE__*/React.createElement(React.Fragment, null, canPause && /*#__PURE__*/React.createElement(Btn, {
    big: true,
    style: {
      flex: 1,
      padding: '4px 10px',
      borderColor: '#b89030',
      color: '#f0c84a'
    },
    disabled: !!(liveJob !== null && liveJob !== void 0 && liveJob.stop_requested),
    onClick: handlePauseToggle
  }, liveJob !== null && liveJob !== void 0 && liveJob.paused ? '再開' : '一時停止'), /*#__PURE__*/React.createElement(Btn, {
    danger: true,
    big: true,
    style: {
      flex: 1,
      padding: '4px 10px'
    },
    disabled: !!(liveJob !== null && liveJob !== void 0 && liveJob.stop_requested),
    onClick: function onClick() {
      return setConfirmStop(true);
    }
  }, liveJob !== null && liveJob !== void 0 && liveJob.stop_requested ? '終了処理中' : stopLabel)) : otherJob ? /*#__PURE__*/React.createElement(Btn, {
    big: true,
    disabled: true,
    style: {
      flex: 1,
      padding: '4px 10px'
    }
  }, "\u4ED6\u306E\u30B8\u30E7\u30D6\u304C\u5B9F\u884C\u4E2D") : prepOwned ? /*#__PURE__*/React.createElement(Btn, {
    key: "preparing",
    big: true,
    disabled: true,
    style: {
      flex: 1,
      padding: '4px 10px'
    }
  }, "\u6E96\u5099\u4E2D\u2026") : otherPrep ? /*#__PURE__*/React.createElement(Btn, {
    big: true,
    disabled: true,
    style: {
      flex: 1,
      padding: '4px 10px'
    }
  }, "\u6E96\u5099\u4E2D\u3067\u3059") : notInitialized ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Btn, {
    big: true,
    disabled: true,
    style: {
      flex: 1,
      padding: '4px 10px'
    }
  }, "\u958B\u59CB"), /*#__PURE__*/React.createElement(Btn, {
    big: true,
    primary: true,
    style: {
      flex: 1,
      padding: '4px 10px'
    },
    onClick: function onClick() {
      return setNav('init');
    }
  }, "\u521D\u671F\u5316\u30DA\u30FC\u30B8\u3078")) : startDisabledReason ? /*#__PURE__*/React.createElement(Btn, {
    big: true,
    disabled: true,
    style: {
      flex: 1,
      padding: '4px 10px'
    }
  }, "\u958B\u59CB\uFF08\u6E96\u5099\u4E2D\uFF09") : robotState !== 'READY' ?
  /*#__PURE__*/
  // READY（待機）以外で「開始」すると 409 になるため押せなくする（非常停止中は画面が別になる）
  React.createElement(Btn, {
    big: true,
    disabled: true,
    style: {
      flex: 1,
      padding: '4px 10px'
    }
  }, "\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\uFF08", robotState, "\uFF09") : /*#__PURE__*/React.createElement(Btn, {
    key: "start",
    big: true,
    style: {
      flex: 1,
      padding: '4px 10px',
      borderColor: '#3c8c3c',
      background: '#0e220e',
      color: '#68d468'
    },
    onClick: handleStart
  }, "\u958B\u59CB"))), confirmStop && React.createElement(window.ConfirmStopPopup, {
    message: confirmStopMessage,
    onYes: handleStop,
    onNo: function onNo() {
      return setConfirmStop(false);
    }
  }), confirmStart && !prepareBody && React.createElement(window.ConfirmStopPopup, {
    message: confirmStartMessage,
    onYes: handleConfirmStartYes,
    onNo: function onNo() {
      return setConfirmStart(false);
    }
  }), prepReady && !startingGo && /*#__PURE__*/React.createElement(PrepareConfirmPopup, {
    message: confirmStartMessage,
    onYes: handleConfirmStartYes,
    onNo: handleConfirmStartNo
  }));
}

// 終わったシーケンス（GET /api/v1/drive/status の last_sequence）。実行中のシーケンスが終わった瞬間に取りに行く
function useLastSequence(liveSeq) {
  var _React2 = React,
    useState = _React2.useState,
    useEffect = _React2.useEffect,
    useRef = _React2.useRef;
  var _useState23 = useState(null),
    _useState24 = _slicedToArray(_useState23, 2),
    last = _useState24[0],
    setLast = _useState24[1];
  var prevRef = useRef(null);
  function load() {
    return _load.apply(this, arguments);
  }
  function _load() {
    _load = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
      var res, _j$last_sequence, j, _t2;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.p = _context8.n) {
          case 0:
            _context8.p = 0;
            _context8.n = 1;
            return fetch('/api/v1/drive/status');
          case 1:
            res = _context8.v;
            if (!res.ok) {
              _context8.n = 3;
              break;
            }
            _context8.n = 2;
            return res.json();
          case 2:
            j = _context8.v;
            setLast((_j$last_sequence = j.last_sequence) !== null && _j$last_sequence !== void 0 ? _j$last_sequence : null);
          case 3:
            _context8.n = 5;
            break;
          case 4:
            _context8.p = 4;
            _t2 = _context8.v;
          case 5:
            return _context8.a(2);
        }
      }, _callee8, null, [[0, 4]]);
    }));
    return _load.apply(this, arguments);
  }
  useEffect(function () {
    load();
  }, []);
  var liveKey = (liveSeq === null || liveSeq === void 0 ? void 0 : liveSeq.state) === 'running' ? liveSeq.sequence_id + liveSeq.started_at : null;
  useEffect(function () {
    if (prevRef.current && !liveKey) {
      load();
      setTimeout(load, 800);
      setTimeout(load, 2500);
    }
    prevRef.current = liveKey;
  }, [liveKey]);
  return last;
}
var SEQ_STATE_INFO = {
  completed: {
    level: 'ok',
    label: '完了しました'
  },
  stopped: {
    level: 'warn',
    label: '停止しました'
  },
  error: {
    level: 'ng',
    label: '途中で止まりました'
  },
  emergency: {
    level: 'ng',
    label: '非常停止で止まりました'
  }
};
var SEQ_TINT = {
  ok: {
    fg: '#68d468',
    bg: '#0e220e',
    border: '#2a6c2a'
  },
  warn: {
    fg: '#f0c84a',
    bg: '#221c08',
    border: '#b89030'
  },
  ng: {
    fg: '#f07070',
    bg: '#220e0e',
    border: '#943030'
  }
};

// シーケンスの進み具合（「何段目/全体・何回目」）。seq は job_manager.SequenceRun.to_dict
function SequenceProgress(_ref1) {
  var seq = _ref1.seq,
    _ref1$inline = _ref1.inline,
    inline = _ref1$inline === void 0 ? false : _ref1$inline;
  var _window3 = window,
    INK = _window3.INK,
    INK_SOFT = _window3.INK_SOFT;
  var kind = seq.kind === 'schedule' ? 'スケジュール' : '走行モード';
  var Tag = inline ? 'span' : 'div';
  return /*#__PURE__*/React.createElement(Tag, {
    style: {
      fontSize: 12,
      color: INK_SOFT,
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: INK
    }
  }, "\u30B7\u30FC\u30B1\u30F3\u30B9\u300C", seq.name, "\u300D"), '　', "\u5168\u4F53 ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: INK
    }
  }, seq.cycle, "/", seq.cycles), " \u5468\u76EE", '　', /*#__PURE__*/React.createElement("b", {
    style: {
      color: INK
    }
  }, seq.step_no, "/", seq.steps_total), " \u6BB5\u76EE\uFF08", kind, "\u300C", seq.ref_name, "\u300D", seq.step_repeat, "/", seq.step_repeats, " \u56DE\u76EE\uFF09", '　', "\u901A\u7B97 ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: INK
    }
  }, seq.run_no, "/", seq.runs_total), " \u56DE");
}
function SequenceResultBanner(_ref10) {
  var _SEQ_STATE_INFO$seq$s;
  var seq = _ref10.seq,
    onDismiss = _ref10.onDismiss,
    onLogs = _ref10.onLogs;
  var _window4 = window,
    INK = _window4.INK,
    INK_SOFT = _window4.INK_SOFT,
    Btn = _window4.Btn;
  var info = (_SEQ_STATE_INFO$seq$s = SEQ_STATE_INFO[seq.state]) !== null && _SEQ_STATE_INFO$seq$s !== void 0 ? _SEQ_STATE_INFO$seq$s : {
    level: 'ng',
    label: seq.state
  };
  var t = SEQ_TINT[info.level];
  var done = (seq.results || []).filter(function (r) {
    return r.final_status === 'completed';
  }).length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1.3px solid ".concat(t.border),
      background: t.bg,
      borderRadius: 4,
      padding: '4px 10px',
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      fontSize: 12.5,
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: t.fg,
      fontWeight: 700
    }
  }, "\u30B7\u30FC\u30B1\u30F3\u30B9\u300C", seq.name, "\u300D: ", info.label, "\uFF08", done, "/", seq.runs_total, " \u56DE\u304C\u5B8C\u4E86\uFF09"), seq.message && /*#__PURE__*/React.createElement("div", {
    style: {
      color: INK
    }
  }, seq.message), info.level !== 'ok' && /*#__PURE__*/React.createElement("div", {
    style: {
      color: INK_SOFT
    }
  }, "\u6B21\u306B\u3059\u308B\u3053\u3068: \u539F\u56E0\u3092\u9032\u884C\u306E\u30E1\u30C3\u30BB\u30FC\u30B8\uFF08\u30ED\u30B0\u753B\u9762\uFF09\u3067\u78BA\u8A8D\u3057\u3001\u5FC5\u8981\u306A\u3089\u6700\u521D\u304B\u3089\u3084\u308A\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u6B8B\u308A\u306E\u6BB5\u306F\u8D70\u3063\u3066\u3044\u307E\u305B\u3093\uFF09\u3002")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexShrink: 0
    }
  }, onLogs && /*#__PURE__*/React.createElement(Btn, {
    onClick: onLogs
  }, "\u30ED\u30B0\u3078"), onDismiss && /*#__PURE__*/React.createElement(Btn, {
    ghost: true,
    onClick: onDismiss
  }, "\u9589\u3058\u308B")));
}

// 自動運転（RPD D-15）: 走行モード・タイムスケジュール・シーケンスを選んで開始。プラン・一時停止は無い。
//   モード: 常に手順24（スタート・D・N のボタンを自動で押して走る）
//   タイムスケジュール（段6）: ペダル開度を時刻で再生する開ループ。ボタンはボタン名で指定したイベントだけ押す
//   シーケンス（段6）: 段（モード・スケジュール）を順に、繰り返し回数どおり 1 回ずつ走らせる。どれかが失敗したら残りは走らせない
function AutoDriveScreen() {
  var _realtimeData$job2, _realtimeData$sequenc2, _realtimeData$job3, _realtimeData$sequenc3, _realtimeData$job4, _realtimeData$sequenc4;
  var _React3 = React,
    useState = _React3.useState,
    useEffect = _React3.useEffect,
    useContext = _React3.useContext;
  var _useContext2 = useContext(window.AppContext),
    apiFetch = _useContext2.apiFetch,
    activeProfileId = _useContext2.activeProfileId,
    selModeId = _useContext2.activeModeId,
    selModeName = _useContext2.activeModeName,
    selModeKind = _useContext2.activeModeKind,
    setNav = _useContext2.setNav,
    realtimeData = _useContext2.realtimeData;
  var _window5 = window,
    ValidationPopup = _window5.ValidationPopup,
    Note = _window5.Note,
    INK = _window5.INK,
    INK_SOFT = _window5.INK_SOFT,
    INK_MUTE = _window5.INK_MUTE,
    Pill = _window5.Pill;
  var _useState25 = useState(null),
    _useState26 = _slicedToArray(_useState25, 2),
    popup = _useState26[0],
    setPopup = _useState26[1];
  var _useState27 = useState(null),
    _useState28 = _slicedToArray(_useState27, 2),
    profile = _useState28[0],
    setProfile = _useState28[1];
  var _useState29 = useState(null),
    _useState30 = _slicedToArray(_useState29, 2),
    dismissedJobId = _useState30[0],
    setDismissedJobId = _useState30[1];
  var _useState31 = useState(null),
    _useState32 = _slicedToArray(_useState31, 2),
    dismissedSeq = _useState32[0],
    setDismissedSeq = _useState32[1];
  // 走っているジョブ・シーケンスがあれば、画面の選択（ブラウザの localStorage）より優先してそれを表示・使う（段 B）
  var runJob = (_realtimeData$job2 = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.job) !== null && _realtimeData$job2 !== void 0 ? _realtimeData$job2 : null;
  var runSeq = (realtimeData === null || realtimeData === void 0 || (_realtimeData$sequenc2 = realtimeData.sequence) === null || _realtimeData$sequenc2 === void 0 ? void 0 : _realtimeData$sequenc2.state) === 'running' ? realtimeData.sequence : null;
  var activeModeKind = selModeKind,
    activeModeId = selModeId,
    activeModeName = selModeName;
  var followsRunning = false;
  if (runSeq) {
    var _runSeq$sequence_id, _runSeq$name;
    activeModeKind = 'sequence';
    activeModeId = (_runSeq$sequence_id = runSeq.sequence_id) !== null && _runSeq$sequence_id !== void 0 ? _runSeq$sequence_id : selModeId;
    activeModeName = (_runSeq$name = runSeq.name) !== null && _runSeq$name !== void 0 ? _runSeq$name : selModeName;
    followsRunning = true;
  } else if ((runJob === null || runJob === void 0 ? void 0 : runJob.kind) === 'mode_drive' && runJob.mode_id) {
    var _runJob$mode_name;
    activeModeKind = 'mode';
    activeModeId = runJob.mode_id;
    activeModeName = (_runJob$mode_name = runJob.mode_name) !== null && _runJob$mode_name !== void 0 ? _runJob$mode_name : selModeName;
    followsRunning = true;
  } else if ((runJob === null || runJob === void 0 ? void 0 : runJob.kind) === 'schedule' && runJob.schedule_id) {
    var _runJob$schedule_name;
    activeModeKind = 'schedule';
    activeModeId = runJob.schedule_id;
    activeModeName = (_runJob$schedule_name = runJob.schedule_name) !== null && _runJob$schedule_name !== void 0 ? _runJob$schedule_name : selModeName;
    followsRunning = true;
  }
  var isSchedule = activeModeKind === 'schedule';
  var isSequence = activeModeKind === 'sequence';
  var lastJob = window.useLastJob((_realtimeData$job3 = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.job) !== null && _realtimeData$job3 !== void 0 ? _realtimeData$job3 : null);
  var lastSeq = useLastSequence((_realtimeData$sequenc3 = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.sequence) !== null && _realtimeData$sequenc3 !== void 0 ? _realtimeData$sequenc3 : null);

  // 開発用: URL に ?dev_limit_s=60 を付けると、モード走行（シーケンスのモードの段を含む）を先頭 60 秒で打ち切る（API の limit_s。動作確認用）
  var devLimitS = function () {
    try {
      var v = parseFloat(new URLSearchParams(location.search).get('dev_limit_s'));
      return Number.isFinite(v) && v > 0 ? v : null;
    } catch (_unused) {
      return null;
    }
  }();
  useEffect(function () {
    setPopup(null);
    if (!activeProfileId) {
      setPopup('no_profile');
      return;
    }
    // 車の表示（上の行）はモードの選択が無くても出す（走っているジョブを開いたとき「車: —」にならないように）
    apiFetch('GET', "/api/v1/profiles/".concat(activeProfileId)).then(function (p) {
      if (!p) return;
      setProfile(p);
      if (!selModeId) setPopup('no_mode');else if (!(p.min_accel_measured && p.min_brake_measured)) setPopup('no_min');
      // タイムスケジュールは学習の結果（pkl）を使わない開ループなので、学習済みでなくても走らせられる
      else if (!p.learned && !isSchedule) setPopup('no_learned');
    });
  }, [activeProfileId, selModeId]);
  var POPUP_CONFIG = {
    no_profile: {
      message: '車を選択してください',
      actionLabel: '車両プロファイルへ',
      nav: 'profiles'
    },
    no_min: {
      message: 'この車のペダルの min が未測定です',
      actionLabel: 'キャリブレーションへ',
      nav: 'calibration'
    },
    no_learned: {
      message: 'この車は学習運転が済んでいません',
      actionLabel: '学習運転へ',
      nav: 'learning'
    },
    no_mode: {
      message: '走行モード・スケジュール・シーケンスを選択してください',
      actionLabel: '走行モードへ',
      nav: 'modes'
    }
  };
  // 走行中（この画面のジョブ・シーケンス）は開始の前提の窓を出さない
  // WebSocket の最初の値が来るまで（initialized が undefined の間）は、走っているジョブがあるか分からないので窓を出さない
  var wsReady = (realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.initialized) !== undefined;
  var cfg = popup && wsReady && !followsRunning ? POPUP_CONFIG[popup] : null;
  var liveJob = (_realtimeData$job4 = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.job) !== null && _realtimeData$job4 !== void 0 ? _realtimeData$job4 : null;
  var liveSeq = (_realtimeData$sequenc4 = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.sequence) !== null && _realtimeData$sequenc4 !== void 0 ? _realtimeData$sequenc4 : null;
  var jobKinds = isSchedule ? ['schedule'] : isSequence ? ['mode_drive', 'schedule'] : ['mode_drive'];
  var ownKinds = jobKinds;
  var showResult = !isSequence && !liveJob && lastJob && ownKinds.includes(lastJob.kind) && lastJob.job_id !== dismissedJobId && (lastJob.exit_code != null || lastJob.result);
  var showSeqResult = isSequence && !liveSeq && lastSeq && lastSeq.state !== 'running' && lastSeq.state !== 'stopped' && lastSeq.started_at !== dismissedSeq;
  var summary = showSeqResult ? /*#__PURE__*/React.createElement(SequenceResultBanner, {
    seq: lastSeq,
    onDismiss: function onDismiss() {
      return setDismissedSeq(lastSeq.started_at);
    },
    onLogs: function onLogs() {
      return setNav('logs');
    }
  }) : null; // 走り終わった結果の帯は 3 段目に出さない（結果はログページで見る。ユーザー決定 2026-11-16）

  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column'
    }
  }, isSequence ? /*#__PURE__*/React.createElement(DriveMonitorScreen, {
    showRefLine: false,
    showProgressFigure: true,
    showDevLine: true,
    jobKind: jobKinds,
    seqMode: true,
    seqPreviewId: activeModeId,
    driveStartPath: "/api/v1/drive/sequence/start",
    driveStartBody: activeModeId ? _objectSpread({
      sequence_id: activeModeId
    }, devLimitS ? {
      limit_s: devLimitS
    } : {}) : null,
    prepareBody: activeModeId ? {
      kind: 'sequence',
      id: activeModeId,
      limit_s: devLimitS || null
    } : null,
    driveStopPath: "/api/v1/drive/sequence/stop",
    confirmStartMessage: "\u30B7\u30FC\u30B1\u30F3\u30B9\u300C".concat(activeModeName !== null && activeModeName !== void 0 ? activeModeName : '', "\u300D\u3092\u958B\u59CB\u3057\u307E\u3059\u304B\uFF1F"),
    confirmStopMessage: "\u8D70\u884C\u3092\u7D42\u4E86\u3057\u307E\u3059\u304B\uFF1F\uFF08\u8D70\u3063\u3066\u3044\u308B\u6BB5\u3092\u6B62\u3081\u3001\u6B8B\u308A\u306E\u6BB5\u306F\u8D70\u3089\u305B\u307E\u305B\u3093\uFF09",
    startedToastMessage: "\u30B7\u30FC\u30B1\u30F3\u30B9\u3092\u958B\u59CB\u3057\u307E\u3057\u305F",
    progressLabel: activeModeName,
    resultPanel: summary
  }) : isSchedule ? /*#__PURE__*/React.createElement(DriveMonitorScreen, {
    showRefLine: false,
    showDevLine: true,
    jobKind: "schedule",
    driveStartPath: "/api/v1/drive/schedule/start",
    driveStartBody: activeModeId ? {
      schedule_id: activeModeId
    } : null,
    prepareBody: activeModeId ? {
      kind: 'schedule',
      id: activeModeId,
      limit_s: null
    } : null,
    driveStopPath: "/api/v1/drive/schedule/stop",
    confirmStartMessage: "\u30B9\u30B1\u30B8\u30E5\u30FC\u30EB\u300C".concat(activeModeName !== null && activeModeName !== void 0 ? activeModeName : '', "\u300D\u3092\u958B\u59CB\u3057\u307E\u3059\u304B\uFF1F"),
    progressLabel: activeModeName,
    resultPanel: summary
  }) : /*#__PURE__*/React.createElement(DriveMonitorScreen, {
    jobKind: "mode_drive",
    progressLabel: activeModeName,
    driveStartPath: "/api/v1/drive/start",
    driveStartBody: activeModeId ? _objectSpread({
      mode_id: activeModeId
    }, devLimitS ? {
      limit_s: devLimitS
    } : {}) : null,
    prepareBody: activeModeId ? {
      kind: 'mode',
      id: activeModeId,
      limit_s: devLimitS || null
    } : null,
    driveStopPath: "/api/v1/drive/stop",
    confirmStartMessage: "\u8D70\u884C\u30E2\u30FC\u30C9\u300C".concat(activeModeName !== null && activeModeName !== void 0 ? activeModeName : '走行', "\u300D\u3092\u958B\u59CB\u3057\u307E\u3059\u304B\uFF1F"),
    resultPanel: summary
  }), cfg && /*#__PURE__*/React.createElement(ValidationPopup, {
    message: cfg.message,
    actionLabel: cfg.actionLabel,
    onAction: function onAction() {
      return setNav(cfg.nav);
    }
  })));
}
window.DriveMonitorScreen = DriveMonitorScreen;
window.AutoDriveScreen = AutoDriveScreen;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl90b0NvbnN1bWFibGVBcnJheSIsIl9hcnJheVdpdGhvdXRIb2xlcyIsIl9pdGVyYWJsZVRvQXJyYXkiLCJfdW5zdXBwb3J0ZWRJdGVyYWJsZVRvQXJyYXkiLCJfbm9uSXRlcmFibGVTcHJlYWQiLCJBcnJheSIsImZyb20iLCJpc0FycmF5IiwiX2FycmF5TGlrZVRvQXJyYXkiLCJfc2xpY2VkVG9BcnJheSIsIl9hcnJheVdpdGhIb2xlcyIsIl9pdGVyYWJsZVRvQXJyYXlMaW1pdCIsIl9ub25JdGVyYWJsZVJlc3QiLCJ0b1N0cmluZyIsInNsaWNlIiwiY29uc3RydWN0b3IiLCJuYW1lIiwidGVzdCIsIm5leHQiLCJwdXNoIiwiQlVUVE9OX0NPTE9SUyIsInN0YXJ0IiwiUCIsIk4iLCJEIiwiQlVUVE9OX0xBQkVMUyIsIkJVVFRPTl9QUkVTU0VEX0xFVkVMIiwid2luZG93IiwiUHJlcGFyZUNvbmZpcm1Qb3B1cCIsIl9yZWYiLCJtZXNzYWdlIiwib25ZZXMiLCJvbk5vIiwiX3dpbmRvdyIsIklOSyIsIlBBUEVSIiwiUmVhY3QiLCJjcmVhdGVFbGVtZW50Iiwic3R5bGUiLCJwb3NpdGlvbiIsImluc2V0IiwiekluZGV4IiwiYmFja2dyb3VuZCIsImRpc3BsYXkiLCJhbGlnbkl0ZW1zIiwianVzdGlmeUNvbnRlbnQiLCJib3JkZXIiLCJjb25jYXQiLCJib3JkZXJSYWRpdXMiLCJwYWRkaW5nIiwidGV4dEFsaWduIiwiYm94U2hhZG93IiwidHJhbnNmb3JtIiwibWluV2lkdGgiLCJmb250RmFtaWx5IiwiZm9udFNpemUiLCJmb250V2VpZ2h0IiwibWFyZ2luQm90dG9tIiwiY29sb3IiLCJnYXAiLCJvbkNsaWNrIiwiY3Vyc29yIiwiRml4ZWRXaWR0aFRleHQiLCJfcmVmMiIsInNhbXBsZSIsIl9yZWYyJGFsaWduIiwiYWxpZ24iLCJjaGlsZHJlbiIsImdyaWRBcmVhIiwidmlzaWJpbGl0eSIsIndoaXRlU3BhY2UiLCJqdXN0aWZ5U2VsZiIsIkRyaXZlTW9uaXRvclNjcmVlbiIsIl9yZWYzIiwiX3JlYWx0aW1lRGF0YSRqb2IiLCJfcmVhbHRpbWVEYXRhJHNlcXVlbmMiLCJfcmVhbHRpbWVEYXRhJHByZXBhcmUiLCJfbGl2ZUpvYiRqb2JfaWQyIiwiX2xpdmVKb2IkbW9kZV9pZCIsIl9yZWY1IiwiX2xpdmVKb2Ikc2NoZWR1bGVfaWQiLCJfbGl2ZUpvYiRqb2JfaWQzIiwiX21vZGVEZXRhaWwkcmVmZXJlbmNlIiwiX21vZGVEZXRhaWwkcmVmZXJlbmNlMiIsIl9tb2RlRGV0YWlsJHJlZmVyZW5jZTMiLCJfbGl2ZUpvYiRkZXZfc3RhdHMiLCJfbGl2ZUpvYiRzYW1wbGU0IiwiX3ByZXBhcmUkZG9uZSIsIl9wcmVwYXJlJHRvdGFsIiwiX2xpdmVKb2Ikc2FtcGxlNSIsIl9saXZlSm9iJGpvYl9pZDUiLCJfbGl2ZUpvYiRqb2JfaWQ2IiwiX3dpbmRvdyRTRUNUSU9OX0xBQkVMIiwiX3ByZVN0b3BSZWYkY3VycmVudCRzIiwiX3JkJHJlZl9zcGVlZF9rbWgiLCJfcmVmMyRzaG93UmVmTGluZSIsInNob3dSZWZMaW5lIiwiX3JlZjMkcHJvZmlsZU1heFNwZWVkIiwicHJvZmlsZU1heFNwZWVkIiwiX3JlZjMkc2hvd1Byb2dyZXNzRmlnIiwic2hvd1Byb2dyZXNzRmlndXJlIiwiX3JlZjMkc2hvd0RldkxpbmUiLCJzaG93RGV2TGluZSIsIl9yZWYzJGRyaXZlU3RhcnRQYXRoIiwiZHJpdmVTdGFydFBhdGgiLCJfcmVmMyRkcml2ZVN0YXJ0Qm9keSIsImRyaXZlU3RhcnRCb2R5IiwiX3JlZjMkcHJlcGFyZUJvZHkiLCJwcmVwYXJlQm9keSIsIl9yZWYzJGRyaXZlU3RvcFBhdGgiLCJkcml2ZVN0b3BQYXRoIiwiX3JlZjMkY29uZmlybVN0YXJ0TWVzIiwiY29uZmlybVN0YXJ0TWVzc2FnZSIsIl9yZWYzJHJlc3VsdFBhbmVsIiwicmVzdWx0UGFuZWwiLCJfcmVmMyRwcm9ncmVzc0xhYmVsIiwicHJvZ3Jlc3NMYWJlbCIsIl9yZWYzJGpvYktpbmQiLCJqb2JLaW5kIiwiX3JlZjMkc2VxTW9kZSIsInNlcU1vZGUiLCJfcmVmMyRidXN5TGFiZWwiLCJidXN5TGFiZWwiLCJfcmVmMyRzdG9wTGFiZWwiLCJzdG9wTGFiZWwiLCJfcmVmMyRjb25maXJtU3RvcE1lc3MiLCJjb25maXJtU3RvcE1lc3NhZ2UiLCJfcmVmMyRzdGFydGVkVG9hc3RNZXMiLCJzdGFydGVkVG9hc3RNZXNzYWdlIiwiX3JlZjMkc3RhcnREaXNhYmxlZFJlIiwic3RhcnREaXNhYmxlZFJlYXNvbiIsIl9yZWYzJHNlcVByZXZpZXdJZCIsInNlcVByZXZpZXdJZCIsIl9yZWYzJGtlZXBUcmFjZUFmdGVyUyIsImtlZXBUcmFjZUFmdGVyU3RvcCIsIl9yZWYzJHNlY3Rpb25MYWJlbCIsInNlY3Rpb25MYWJlbCIsIl9SZWFjdCIsInVzZVN0YXRlIiwidXNlRWZmZWN0IiwidXNlQ29udGV4dCIsInVzZVJlZiIsIl91c2VDb250ZXh0IiwiQXBwQ29udGV4dCIsImFwaUZldGNoIiwicmVhbHRpbWVEYXRhIiwicmVhbHRpbWVCdWYiLCJhY3RpdmVNb2RlSWQiLCJhY3RpdmVNb2RlTmFtZSIsImFjdGl2ZU1vZGVLaW5kIiwicm9ib3RTdGF0ZSIsInNldE5hdkxvY2siLCJzZXROYXYiLCJyZWNoZWNrU2VsZWN0aW9uIiwiX3dpbmRvdzIiLCJJTktfU09GVCIsIklOS19NVVRFIiwiUEFQRVJfMiIsIkhBVENIIiwiQm94IiwiQnRuIiwiX3VzZVN0YXRlIiwiX3VzZVN0YXRlMiIsIm1vZGVEZXRhaWwiLCJzZXRNb2RlRGV0YWlsIiwiX3VzZVN0YXRlMyIsIl91c2VTdGF0ZTQiLCJub3dTIiwic2V0Tm93UyIsIl91c2VTdGF0ZTUiLCJfdXNlU3RhdGU2IiwiY29uZmlybVN0b3AiLCJzZXRDb25maXJtU3RvcCIsIl91c2VTdGF0ZTciLCJfdXNlU3RhdGU4IiwiY29uZmlybVN0YXJ0Iiwic2V0Q29uZmlybVN0YXJ0IiwiX3VzZVN0YXRlOSIsIl91c2VTdGF0ZTAiLCJwcmVwUmVzcCIsInNldFByZXBSZXNwIiwiX3VzZVN0YXRlMSIsIl91c2VTdGF0ZTEwIiwic3RhcnRpbmdHbyIsInNldFN0YXJ0aW5nR28iLCJfdXNlU3RhdGUxMSIsIl91c2VTdGF0ZTEyIiwicHJlcE93bmVkIiwic2V0UHJlcE93bmVkIiwicHJlcE93bmVkUmVmIiwiX3VzZVN0YXRlMTMiLCJfdXNlU3RhdGUxNCIsInByZXBFcnIiLCJzZXRQcmVwRXJyIiwid2FzV2FpdGluZ1JlZiIsIl91c2VTdGF0ZTE1IiwiX3VzZVN0YXRlMTYiLCJpc0RyaXZpbmciLCJzZXRJc0RyaXZpbmciLCJkcml2ZVN0YXJ0VGltZVJlZiIsInBhdXNlZFJlZiIsIm1vZGVKb2JJZFJlZiIsIm1vZGVTZWVuUmVmIiwibGFzdE1vZGVUUmVmIiwiZnJvemVuUmVmIiwicHJlU3RvcFJlZiIsImpvYklkIiwic2VjdGlvbiIsInJlZiIsImRldiIsIl91c2VTdGF0ZTE3IiwiX3VzZVN0YXRlMTgiLCJmcm96ZW5TIiwic2V0RnJvemVuUyIsInB0c1JlZiIsImxhc3RUcyIsImxpc3QiLCJrZXB0VHJhY2VSZWYiLCJsaXZlSm9iIiwiam9iIiwic2VxQWN0aXZlIiwic2VxdWVuY2UiLCJzdGF0ZSIsIm93bktpbmRzIiwib3duSm9iTm93Iiwia2luZCIsImluY2x1ZGVzIiwib3duSm9iIiwiY3VycmVudCIsInBhdXNlZCIsIm90aGVySm9iIiwicHJlcGFyZSIsInByZXBXYWl0aW5nIiwib3RoZXJQcmVwIiwicHJlcE5vdyIsInByZXBSZWFkeSIsImJ1c3kiLCJuZWVkc0luaXQiLCJub3RJbml0aWFsaXplZCIsImluaXRpYWxpemVkIiwibW9kZVRpbWVkIiwiZXZlcnkiLCJrIiwiX19kcnZWaWV3ZXIiLCJmZXRjaCIsIm1ldGhvZCIsImtlZXBhbGl2ZSIsImhlYWRlcnMiLCJkcnZDb250cm9sSGVhZGVycyIsIl9wcmVwYXJlJG1lc3NhZ2UiLCJzaG93VG9hc3QiLCJfcHJlcGFyZSRtZXNzYWdlMiIsIm1zZyIsImRyaXZpbmciLCJEYXRlIiwibm93IiwicmFmIiwibGFzdCIsInRpY2siLCJyZXF1ZXN0QW5pbWF0aW9uRnJhbWUiLCJjYW5jZWxBbmltYXRpb25GcmFtZSIsIl9saXZlSm9iJHNhbXBsZSRtb2RlXyIsIl9saXZlSm9iJHNhbXBsZTIiLCJfbGl2ZUpvYiRzYW1wbGUzIiwiX2xpdmVKb2Ikam9iX2lkIiwiX2xpdmVKb2Ikc2FtcGxlIiwiamlkIiwiam9iX2lkIiwibW9kZV90aW1lX3MiLCJzdG9wX3JlcXVlc3RlZCIsImFuY2hvck0iLCJNYXRoIiwiYWJzIiwibXQiLCJ0X3MiLCJhbmNob3IiLCJzdG9wSG9sZFJlZiIsInMiLCJob2xkSm9iSWQiLCJob2xkQ2FuZHMiLCJmaWx0ZXIiLCJzaG93bk5vd1MiLCJtaW4iLCJlbGFwc2VkIiwiZmxvb3IiLCJqb2JNb2RlSWQiLCJtb2RlX2lkIiwiX3VzZVN0YXRlMTkiLCJfdXNlU3RhdGUyMCIsInNlcVByZXZpZXciLCJzZXRTZXFQcmV2aWV3IiwicHJldmlld0FjdGl2ZSIsImFsaXZlIiwiX2NhbGxlZSIsIl9zZXEkc3RlcHMiLCJfbW9kZSRyZWZlcmVuY2Vfc3BlZWQiLCJzZXEiLCJzdGVwcyIsImZpcnN0TW9kZSIsIm1vZGUiLCJmaXJzdCIsIl90IiwiX2NvbnRleHQiLCJmaW5kIiwic3QiLCJtaXNzaW5nIiwicmVmX2lkIiwicmVmZXJlbmNlX3NwZWVkIiwiaWQiLCJzZWdzIiwidG90YWxTIiwidGltZV9zIiwibWF4U3BkIiwicmVkdWNlIiwibWF4Iiwic3BlZWRfa21oIiwiZmlyc3RNb2RlSWQiLCJwcmV2aWV3T2siLCJyZWZNb2RlSWQiLCJwcmV2Iiwiam9iU2NoZWR1bGVJZCIsInNjaGVkdWxlX2lkIiwiX3VzZVN0YXRlMjEiLCJfdXNlU3RhdGUyMiIsInNjaGVkdWxlVG90YWxTIiwic2V0U2NoZWR1bGVUb3RhbFMiLCJ0b3RhbF9kdXJhdGlvbiIsImhhbmRsZVN0YXJ0IiwiX2hhbmRsZVN0YXJ0IiwiX2NhbGxlZTIiLCJfY29udGV4dDIiLCJoYW5kbGVDb25maXJtU3RhcnRObyIsIl9oYW5kbGVDb25maXJtU3RhcnRObyIsIl9jYWxsZWUzIiwiX2NvbnRleHQzIiwiaGFuZGxlUHJlcGFyZUdvIiwiX2hhbmRsZVByZXBhcmVHbyIsIl9jYWxsZWU0IiwiX2NvbnRleHQ0IiwiaGFuZGxlQ29uZmlybVN0YXJ0WWVzIiwiX2hhbmRsZUNvbmZpcm1TdGFydFllcyIsIl9jYWxsZWU1IiwiX2NvbnRleHQ1IiwiaGFuZGxlU3RvcCIsIl9oYW5kbGVTdG9wIiwiX2NhbGxlZTYiLCJyYyIsIl9jb250ZXh0NiIsImhhbmRsZVBhdXNlVG9nZ2xlIiwiX2hhbmRsZVBhdXNlVG9nZ2xlIiwiX2NhbGxlZTciLCJfY29udGV4dDciLCJidWYiLCJkcml2ZVN0YXJ0IiwicHRzIiwicHRzSm9iSWQiLCJmcmVzaCIsInRzIiwicmV2ZXJzZSIsIl9pIiwiX2ZyZXNoIiwiX2Qkam9iIiwiX2Qkam9iMiIsIl9vYmplY3RTcHJlYWQiLCJzcGxpY2UiLCJyZWNlbnQiLCJWVyIsIlBMIiwiUFIiLCJQSDEiLCJQSDIiLCJQSDMiLCJQVyIsIkdfUEFEX1QiLCJHX1BBRF9CIiwidG9YIiwibGVuIiwidG9YRnVsbCIsImZyYWMiLCJ0b1kiLCJ2YWwiLCJ2YWxNYXgiLCJoZWlnaHQiLCJwYWRUIiwidW5kZWZpbmVkIiwicGFkQiIsInBvbHlsaW5lIiwic3Ryb2tlVyIsImRhc2hhcnJheSIsIm1hcCIsIngiLCJ0b0ZpeGVkIiwiam9pbiIsImZpbGwiLCJzdHJva2UiLCJzdHJva2VXaWR0aCIsInN0cm9rZURhc2hhcnJheSIsInN0cm9rZUxpbmVqb2luIiwic3Ryb2tlTGluZWNhcCIsIm1hcmtlciIsImxlZnQiLCJ0b3AiLCJ3aWR0aCIsImJveFNpemluZyIsInBvaW50ZXJFdmVudHMiLCJyZWZQcm9maWxlIiwidG90YWxEdXJTIiwiZmlnUHJvZmlsZSIsImZpZ1NlZ3MiLCJmaWdUb3RhbFMiLCJwcmVSZWZQcm9maWxlIiwibGl2ZVJlZlByb2ZpbGUiLCJyZWZMaW5lUHJvZmlsZSIsInByb2ZpbGVTcGVlZE1heCIsIm1heFNwZWVkIiwiY2VpbCIsImZpZ1NwZWVkTWF4IiwiZmlnTWF4U3BlZWQiLCJnZXRSZWZTcGVlZEF0VGltZSIsImVsYXBzZWRTIiwibG8iLCJoaSIsIm1pZCIsInAwIiwicDEiLCJzcGFuIiwiV0lORE9XX1MiLCJIQUxGX1MiLCJrZXB0VmlldyIsInZpZXdOb3dTIiwid2luZG93U3RhcnRTIiwid2luZG93RW5kUyIsInRvRnJhYyIsInNwZWVkUmVmX3B0cyIsIl8iLCJfZ2V0UmVmU3BlZWRBdFRpbWUiLCJIT0xEX0dBUF9TIiwidHJhY2UiLCJrZXkiLCJoIiwiX2l0ZXJhdG9yIiwiX2NyZWF0ZUZvck9mSXRlcmF0b3JIZWxwZXIiLCJfc3RlcCIsImVyciIsInNwZWVkQWN0X3B0cyIsInNwZWVkIiwiYWNjZWxQdHMiLCJhY2NlbCIsImJyYWtlUHRzIiwiYnJha2UiLCJfbGl2ZUpvYiRqb2JfaWQ0IiwiRzNfUEFEX1QiLCJHM19QQURfQiIsInByb2ZpbGVTZWdzIiwic2VnIiwicHJvZ3Jlc3NGcmFjIiwibWFya2VyWCIsImZtdCIsIlN0cmluZyIsInBhZFN0YXJ0IiwiR3JhcGhTdmciLCJfcmVmNiIsInlNYXgiLCJ1bml0IiwidW5pdExhYmVsIiwiX3JlZjYkcGFkVCIsIl9yZWY2JHBhZEIiLCJ0aWNrcyIsInJvdW5kIiwiRnJhZ21lbnQiLCJ2aWV3Qm94IiwicHJlc2VydmVBc3BlY3RSYXRpbyIsIl9yZWY3IiwieDEiLCJ5MSIsIngyIiwieTIiLCJsaW5lSGVpZ2h0IiwiX3JlZjgiLCJjYW5QYXVzZSIsImRldl9zdGF0cyIsInNtcCIsInBsYW5XYWl0aW5nT25seSIsInN0YXR1c1RleHQiLCJ0b3RhbCIsImpvYlBoYXNlU2hvcnQiLCJpc1N0b3BwaW5nRmxvdyIsInNlY3Rpb25UZXh0Tm93IiwicGF0dGVybiIsIlNFQ1RJT05fTEFCRUwiLCJzZWN0aW9uVGV4dCIsInRpbWVUZXh0Iiwic3RhdHVzTGluZSIsInA5NSIsImJ1dHRvblJlY3RzIiwiYnV0dG9uX2V2ZW50cyIsIl9lJGVuZF9zIiwiX0JVVFRPTl9DT0xPUlMkZSRidXR0IiwiX0JVVFRPTl9MQUJFTFMkZSRidXR0IiwieHMiLCJzdGFydF9zIiwieGUiLCJlbmRfcyIsIngwIiwieTAiLCJidXR0b24iLCJsYWJlbCIsImN4IiwidG9wWSIsImNsaXBMIiwiY2xpcFIiLCJCb29sZWFuIiwicmQiLCJva1JlZiIsInJlZl9zcGVlZF9rbWgiLCJhY3R1YWxfc3BlZWRfa21oIiwiZmxleERpcmVjdGlvbiIsImZsZXgiLCJtaW5IZWlnaHQiLCJwYWRkaW5nTGVmdCIsInBhZGRpbmdCb3R0b20iLCJmbGV4U2hyaW5rIiwiY2xpcFBhdGgiLCJmaWxsT3BhY2l0eSIsImFjY2VsX29wZW5pbmciLCJicmFrZV9vcGVuaW5nIiwicGN0IiwiX3JlZjkiLCJfcmVmMCIsInNpIiwib3ZlcmZsb3dZIiwib3ZlcmZsb3ciLCJsZXR0ZXJTcGFjaW5nIiwidGV4dE92ZXJmbG93IiwiYmlnIiwiYm9yZGVyQ29sb3IiLCJkaXNhYmxlZCIsImRhbmdlciIsInByaW1hcnkiLCJDb25maXJtU3RvcFBvcHVwIiwidXNlTGFzdFNlcXVlbmNlIiwibGl2ZVNlcSIsIl9SZWFjdDIiLCJfdXNlU3RhdGUyMyIsIl91c2VTdGF0ZTI0Iiwic2V0TGFzdCIsInByZXZSZWYiLCJsb2FkIiwiX2xvYWQiLCJfY2FsbGVlOCIsInJlcyIsIl9qJGxhc3Rfc2VxdWVuY2UiLCJqIiwiX3QyIiwiX2NvbnRleHQ4Iiwib2siLCJqc29uIiwibGFzdF9zZXF1ZW5jZSIsImxpdmVLZXkiLCJzZXF1ZW5jZV9pZCIsInN0YXJ0ZWRfYXQiLCJzZXRUaW1lb3V0IiwiU0VRX1NUQVRFX0lORk8iLCJjb21wbGV0ZWQiLCJsZXZlbCIsInN0b3BwZWQiLCJlcnJvciIsImVtZXJnZW5jeSIsIlNFUV9USU5UIiwiZmciLCJiZyIsIndhcm4iLCJuZyIsIlNlcXVlbmNlUHJvZ3Jlc3MiLCJfcmVmMSIsIl9yZWYxJGlubGluZSIsImlubGluZSIsIl93aW5kb3czIiwiVGFnIiwiY3ljbGUiLCJjeWNsZXMiLCJzdGVwX25vIiwic3RlcHNfdG90YWwiLCJyZWZfbmFtZSIsInN0ZXBfcmVwZWF0Iiwic3RlcF9yZXBlYXRzIiwicnVuX25vIiwicnVuc190b3RhbCIsIlNlcXVlbmNlUmVzdWx0QmFubmVyIiwiX3JlZjEwIiwiX1NFUV9TVEFURV9JTkZPJHNlcSRzIiwib25EaXNtaXNzIiwib25Mb2dzIiwiX3dpbmRvdzQiLCJpbmZvIiwicmVzdWx0cyIsImZpbmFsX3N0YXR1cyIsImdob3N0IiwiQXV0b0RyaXZlU2NyZWVuIiwiX3JlYWx0aW1lRGF0YSRqb2IyIiwiX3JlYWx0aW1lRGF0YSRzZXF1ZW5jMiIsIl9yZWFsdGltZURhdGEkam9iMyIsIl9yZWFsdGltZURhdGEkc2VxdWVuYzMiLCJfcmVhbHRpbWVEYXRhJGpvYjQiLCJfcmVhbHRpbWVEYXRhJHNlcXVlbmM0IiwiX1JlYWN0MyIsIl91c2VDb250ZXh0MiIsImFjdGl2ZVByb2ZpbGVJZCIsInNlbE1vZGVJZCIsInNlbE1vZGVOYW1lIiwic2VsTW9kZUtpbmQiLCJfd2luZG93NSIsIlZhbGlkYXRpb25Qb3B1cCIsIk5vdGUiLCJQaWxsIiwiX3VzZVN0YXRlMjUiLCJfdXNlU3RhdGUyNiIsInBvcHVwIiwic2V0UG9wdXAiLCJfdXNlU3RhdGUyNyIsIl91c2VTdGF0ZTI4IiwicHJvZmlsZSIsInNldFByb2ZpbGUiLCJfdXNlU3RhdGUyOSIsIl91c2VTdGF0ZTMwIiwiZGlzbWlzc2VkSm9iSWQiLCJzZXREaXNtaXNzZWRKb2JJZCIsIl91c2VTdGF0ZTMxIiwiX3VzZVN0YXRlMzIiLCJkaXNtaXNzZWRTZXEiLCJzZXREaXNtaXNzZWRTZXEiLCJydW5Kb2IiLCJydW5TZXEiLCJmb2xsb3dzUnVubmluZyIsIl9ydW5TZXEkc2VxdWVuY2VfaWQiLCJfcnVuU2VxJG5hbWUiLCJfcnVuSm9iJG1vZGVfbmFtZSIsIm1vZGVfbmFtZSIsIl9ydW5Kb2Ikc2NoZWR1bGVfbmFtZSIsInNjaGVkdWxlX25hbWUiLCJpc1NjaGVkdWxlIiwiaXNTZXF1ZW5jZSIsImxhc3RKb2IiLCJ1c2VMYXN0Sm9iIiwibGFzdFNlcSIsImRldkxpbWl0UyIsInBhcnNlRmxvYXQiLCJVUkxTZWFyY2hQYXJhbXMiLCJsb2NhdGlvbiIsInNlYXJjaCIsImdldCIsIk51bWJlciIsImlzRmluaXRlIiwiX3VudXNlZCIsIm1pbl9hY2NlbF9tZWFzdXJlZCIsIm1pbl9icmFrZV9tZWFzdXJlZCIsImxlYXJuZWQiLCJQT1BVUF9DT05GSUciLCJub19wcm9maWxlIiwiYWN0aW9uTGFiZWwiLCJuYXYiLCJub19taW4iLCJub19sZWFybmVkIiwibm9fbW9kZSIsIndzUmVhZHkiLCJjZmciLCJqb2JLaW5kcyIsInNob3dSZXN1bHQiLCJleGl0X2NvZGUiLCJyZXN1bHQiLCJzaG93U2VxUmVzdWx0Iiwic3VtbWFyeSIsImxpbWl0X3MiLCJvbkFjdGlvbiJdLCJzb3VyY2VzIjpbIi9zdGF0aWMvanMvc2NyZWVucy9hdXRvLWRyaXZlLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIOKUgOKUgCBBdXRvLWRyaXZlIC8gbGVhcm5pbmcgbW9uaXRvciBzY3JlZW7vvIjmrrUxMSBVSSDopovnm7TjgZfvvInilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIDTmrrXjg6zjgqTjgqLjgqbjg4jvvIjnuKbjga7mr5Tnjocg6LuK6YCfIDEgOiDjg5rjg4Djg6sgMSA6IOmAsuaNlyAwLjUgOiDmg4XloLEgMC4144CC55S76Z2i44Gu6auY44GV44Gr5ZCI44KP44Gb44Gm5Ly457iu44GX44CB44Oa44O844K444Gv44K544Kv44Ot44O844Or44GX44Gq44GE77yJXG4vLyAgIOi7iumAn+OCsOODqeODlSAvIOODmuODgOODq+mWi+W6puOCsOODqeODle+8iOODnOOCv+ODs+aKvOS4i+OBruefqeW9ouOBpOOBje+8iSAvIOmAsuaNl++8iOODouODvOODieOBruWFqOS9k+mAsuaNl+OAguWtpue/kuOBr+autemajuihqOekuu+8iSAvXG4vLyAgIOaDheWgsTHooYzvvIjlt6Y6IOWun+i7iumAn+ODu+mWi+W6puOAgeS4rTog54q25oWL44GuIDEg6KGM44CB5Y+zOiDjgIzkuIDmmYLlgZzmraLjgI3vvIjjg6Ljg7zjg4notbDooYzjga7jgb/vvInjgajjgIzotbDooYzntYLkuobjgI3vvIlcbi8vIOmdnuW4uOWBnOatouODnOOCv+ODs+OBr+OBk+OBrueUu+mdouOBq+WHuuOBleOBquOBhOOAgnNob3dSZWZMaW5lPWZhbHNl77yI5a2m57+S6YGL6Lui44O744K544Kx44K444Ol44O844Or77yJ44Gv5Z+65rqW44Gu57ea44O744Kr44O844OW44KS5Ye644GV44Gq44GE44CCXG4vLyDmnqA044Gu5Z+65rqWL+WBj+W3ruOBruihjOOBryBzaG93RGV2TGluZe+8iOi1sOihjOODouODvOODieODu+OCt+ODvOOCseODs+OCueODu+OCueOCseOCuOODpeODvOODq+OBp+WHuuOBmeOAguWtpue/kumBi+i7ouOBr+WHuuOBleOBquOBhO+8ieOAglxuXG4vLyDjg5zjgr/jg7PvvIjjgrnjgr/jg7zjg4jjg7tQ44O7TuODu0TvvInjga7oibLjgILjg5rjg4Djg6vjga7nt5rvvIjjgqLjgq/jgrvjg6sgIzc4YzhmMOODu+ODluODrOODvOOCrSAjZjA3MDcw77yJ44Go5Yy65Yil44GZ44KLXG5jb25zdCBCVVRUT05fQ09MT1JTID0geyBzdGFydDogJyNiNThjZjAnLCBQOiAnI2UwYjAzMCcsIE46ICcjNThkMGIwJywgRDogJyNmMDkwYzAnIH07XG5jb25zdCBCVVRUT05fTEFCRUxTID0geyBzdGFydDogJ+OCueOCv+ODvOODiCcsIFA6ICdQJywgTjogJ04nLCBEOiAnRCcgfTtcbi8vIOODmuODgOODq+OBrue4pui7uO+8iDDjgJwxMDAl77yJ44Gu5LiK44Gn44CB44Oc44K/44Oz44Gv44CM5oq844GX44Gm44GE44Gq44GEID0gMOODu+aKvOOBl+OBpuOBhOOCiyA9IDUw44CNXG5jb25zdCBCVVRUT05fUFJFU1NFRF9MRVZFTCA9IDUwO1xuLy8g44Ot44Kw55S76Z2i44Gu6LWw6KGM44Kw44Op44OV44KC5ZCM44GY6Imy44O76auY44GV44KS5L2/44GG77yIbG9ncy5qcyDjga8gYXV0by1kcml2ZS5qcyDjga7lvozjgavoqq3jgb/ovrzjgb7jgozjgovvvIlcbndpbmRvdy5CVVRUT05fQ09MT1JTID0gQlVUVE9OX0NPTE9SUztcbndpbmRvdy5CVVRUT05fTEFCRUxTID0gQlVUVE9OX0xBQkVMUztcbndpbmRvdy5CVVRUT05fUFJFU1NFRF9MRVZFTCA9IEJVVFRPTl9QUkVTU0VEX0xFVkVMO1xuXG4vLyDoqIjnlLvjga7kuovliY3kvZzmiJDjgaTjgY3jga7plovlp4vnorroqo3jg53jg4Pjg5fjgqLjg4Pjg5fvvIhDb25maXJtU3RvcFBvcHVwIOOBqOWQjOOBmOimi+OBn+ebruOAguioiOeUu+OBjOOBp+OBjeOBpuOBi+OCieWHuuOBmeOBruOBp+OAgeOBr+OBhO+8j+OBhOOBhOOBiOOBoOOBke+8iVxuZnVuY3Rpb24gUHJlcGFyZUNvbmZpcm1Qb3B1cCh7IG1lc3NhZ2UsIG9uWWVzLCBvbk5vIH0pIHtcbiAgY29uc3QgeyBJTkssIFBBUEVSIH0gPSB3aW5kb3c7XG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17e1xuICAgICAgcG9zaXRpb246ICdhYnNvbHV0ZScsIGluc2V0OiAwLCB6SW5kZXg6IDk5OCxcbiAgICAgIGJhY2tncm91bmQ6ICdyZ2JhKDMwLDIwLDIwLDAuNDUpJyxcbiAgICAgIGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJyxcbiAgICB9fT5cbiAgICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgICAgYmFja2dyb3VuZDogUEFQRVIsIGJvcmRlcjogYDJweCBzb2xpZCAke0lOS31gLFxuICAgICAgICBib3JkZXJSYWRpdXM6IDgsIHBhZGRpbmc6ICczMnB4IDQ0cHgnLFxuICAgICAgICB0ZXh0QWxpZ246ICdjZW50ZXInLCBib3hTaGFkb3c6ICc0cHggNHB4IDAgcmdiYSgwLDAsMCwwLjIpJyxcbiAgICAgICAgdHJhbnNmb3JtOiAncm90YXRlKC0wLjNkZWcpJywgbWluV2lkdGg6IDMyMCxcbiAgICAgICAgZm9udEZhbWlseTogXCInTWVpcnlvIFVJJywgJ01laXJ5bycsICdZdSBHb3RoaWMgVUknLCBzYW5zLXNlcmlmXCIsXG4gICAgICB9fT5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMjQsIGZvbnRXZWlnaHQ6IDcwMCwgbWFyZ2luQm90dG9tOiAyNCwgY29sb3I6IElOSyB9fT57bWVzc2FnZX08L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogMTYsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJyB9fT5cbiAgICAgICAgICA8ZGl2IG9uQ2xpY2s9e29uWWVzfSBzdHlsZT17e1xuICAgICAgICAgICAgZGlzcGxheTogJ2lubGluZS1mbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJyxcbiAgICAgICAgICAgIGJvcmRlcjogJzJweCBzb2xpZCAjOTQzMDMwJywgYm9yZGVyUmFkaXVzOiA2LCBwYWRkaW5nOiAnMTBweCAzMnB4JyxcbiAgICAgICAgICAgIGJhY2tncm91bmQ6ICcjMmExMjEyJywgY29sb3I6ICcjZTA1MDUwJyxcbiAgICAgICAgICAgIGZvbnRXZWlnaHQ6IDcwMCwgZm9udFNpemU6IDE4LCBmb250RmFtaWx5OiAnaW5oZXJpdCcsXG4gICAgICAgICAgICBjdXJzb3I6ICdwb2ludGVyJyxcbiAgICAgICAgICAgIGJveFNoYWRvdzogJzJweCAycHggMCByZ2JhKDAsMCwwLDAuNCknLFxuICAgICAgICAgIH19PuOBr+OBhDwvZGl2PlxuICAgICAgICAgIDxkaXYgb25DbGljaz17b25Ob30gc3R5bGU9e3tcbiAgICAgICAgICAgIGRpc3BsYXk6ICdpbmxpbmUtZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsXG4gICAgICAgICAgICBib3JkZXI6IGAycHggc29saWQgJHtJTkt9YCwgYm9yZGVyUmFkaXVzOiA2LCBwYWRkaW5nOiAnMTBweCAzMnB4JyxcbiAgICAgICAgICAgIGJhY2tncm91bmQ6IFBBUEVSLCBjb2xvcjogSU5LLFxuICAgICAgICAgICAgZm9udFdlaWdodDogNzAwLCBmb250U2l6ZTogMTgsIGZvbnRGYW1pbHk6ICdpbmhlcml0JywgY3Vyc29yOiAncG9pbnRlcicsXG4gICAgICAgICAgICBib3hTaGFkb3c6ICcycHggMnB4IDAgcmdiYSgwLDAsMCwwLjQpJyxcbiAgICAgICAgICB9fT7jgYTjgYTjgYg8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g5p6gNCDlt6bjga7nrrHjga7luYXjgpLlm7rlrprjgZnjgos6IOimi+OBiOOBquOBhOimi+acrOOBruaWh+Wtl+OBqOacrOW9k+OBruWApOOCkuWQjOOBmOODnuOCueOBq+mHjeOBreOAgeW5heOBr+imi+acrO+8iOacgOmVt+OBruWApO+8ieOBp+axuuOCgeOCi1xuZnVuY3Rpb24gRml4ZWRXaWR0aFRleHQoeyBzYW1wbGUsIGFsaWduID0gJ3N0YXJ0JywgY2hpbGRyZW4gfSkge1xuICByZXR1cm4gKFxuICAgIDxzcGFuIHN0eWxlPXt7IGRpc3BsYXk6ICdpbmxpbmUtZ3JpZCcgfX0+XG4gICAgICA8c3BhbiBhcmlhLWhpZGRlbj1cInRydWVcIiBzdHlsZT17eyBncmlkQXJlYTogJzEgLyAxJywgdmlzaWJpbGl0eTogJ2hpZGRlbicsIHdoaXRlU3BhY2U6ICdub3dyYXAnIH19PntzYW1wbGV9PC9zcGFuPlxuICAgICAgPHNwYW4gc3R5bGU9e3sgZ3JpZEFyZWE6ICcxIC8gMScsIGp1c3RpZnlTZWxmOiBhbGlnbiwgd2hpdGVTcGFjZTogJ25vd3JhcCcgfX0+e2NoaWxkcmVufTwvc3Bhbj5cbiAgICA8L3NwYW4+XG4gICk7XG59XG5cbmZ1bmN0aW9uIERyaXZlTW9uaXRvclNjcmVlbih7XG4gIHNob3dSZWZMaW5lID0gdHJ1ZSwgcHJvZmlsZU1heFNwZWVkID0gbnVsbCxcbiAgLy8g5p6gM+OBq+WFqOS9k+mAsuaNl+OBruWbs+OCkuWHuuOBmeOBi++8iOaXouWumuOBryBzaG93UmVmTGluZSDjgajlkIzjgZjjgILjgrfjg7zjgrHjg7Pjgrnjga/otbDooYzkuK3jga7miYvpoIbjgYzjg6Ljg7zjg4njga7jgajjgY3jgaDjgZHlm7PjgpLlh7rjgZnvvIlcbiAgc2hvd1Byb2dyZXNzRmlndXJlID0gc2hvd1JlZkxpbmUsXG4gIC8vIOaeoDTjga7jgIzln7rmupYgLyDlgY/lt67jgI3jga7ooYzjgpLlh7rjgZnjgYvvvIjml6Llrprjga8gc2hvd1JlZkxpbmUg44Go5ZCM44GY44CC44K344O844Kx44Oz44K544O744K544Kx44K444Ol44O844Or44Gv5Z+65rqW44Gu57ea44KS5Ye644GV44Gq44GE44GM44CB6KGM44Gv5Ye644GZ77yJXG4gIHNob3dEZXZMaW5lID0gc2hvd1JlZkxpbmUsXG4gIGRyaXZlU3RhcnRQYXRoID0gJy9hcGkvdjEvZHJpdmUvc3RhcnQnLCBkcml2ZVN0YXJ0Qm9keSA9IG51bGwsXG4gIC8vIOioiOeUu+OBruS6i+WJjeS9nOaIkOOBpOOBjeOBrumWi+Wni++8iOiHquWLlemBi+i7oueUu+mdouOBoOOBke+8ieOAgntraW5kLCBpZCwgbGltaXRfcz9944CCbnVsbCDjgarjgonlvpPmnaXjga7plovlp4vvvIjlrabnv5LnlLvpnaLjgarjganvvIlcbiAgcHJlcGFyZUJvZHkgPSBudWxsLFxuICBkcml2ZVN0b3BQYXRoID0gJy9hcGkvdjEvZHJpdmUvc3RvcCcsXG4gIGNvbmZpcm1TdGFydE1lc3NhZ2UgPSAn6ZaL5aeL44GX44G+44GZ44GL77yfJywgcmVzdWx0UGFuZWwgPSBudWxsLFxuICBwcm9ncmVzc0xhYmVsID0gbnVsbCxcbiAgLy8g44GT44Gu55S76Z2i44GM5omx44GG44K444On44OW44Gu56iu6aGe77yIbGVhcm5pbmcgLyBtb2RlX2RyaXZlIC8gc2NoZWR1bGXjgILphY3liJfjgoLlj6/vvInjgILliKXjga7nqK7poZ7jga7jgrjjg6fjg5bjgYzotbDjgaPjgabjgYTjgovjgajjgY3jga/plovlp4vjgpLmraLjgoHjgotcbiAgam9iS2luZCA9IG51bGwsXG4gIC8vIOOCt+ODvOOCseODs+OCueOBrueUu+mdojog5q6144Gu5YiH44KM55uu77yI44K444On44OW44GM54Sh44GE6ZaT77yJ44KC44K344O844Kx44Oz44K544GM5YuV44GE44Gm44GE44KM44Gw44CM5a6f6KGM5Lit44CN44Go44G/44Gq44GZXG4gIHNlcU1vZGUgPSBmYWxzZSxcbiAgYnVzeUxhYmVsID0gbnVsbCwgc3RvcExhYmVsID0gJ+i1sOihjOe1guS6hicsIGNvbmZpcm1TdG9wTWVzc2FnZSA9ICfotbDooYzjgpLntYLkuobjgZfjgb7jgZnjgYvvvJ8nLFxuICBzdGFydGVkVG9hc3RNZXNzYWdlID0gJ+i1sOihjOOCkumWi+Wni+OBl+OBvuOBl+OBnycsXG4gIHN0YXJ0RGlzYWJsZWRSZWFzb24gPSBudWxsLFxuICAvLyDjgrfjg7zjgrHjg7Pjgrnjga7plovlp4vliY3jga7mnqAz44O75Z+65rqW44Gu57ea44Gr5L2/44GG77yI6YG444KT44Gg44K344O844Kx44Oz44K544GuIElE44CC6LWw44Gj44Gm44GE44Gq44GE6ZaT44Gg44GR5L2/44GG77yJXG4gIHNlcVByZXZpZXdJZCA9IG51bGwsXG4gIC8vIOWtpue/kuOBrueUu+mdouOBoOOBkTog5Lit5pat44O757WC5LqG44Gu44GC44Go44KC44CB5pyA5b6M44Gu6LWw6KGM44Gu57ea44KS5qyh44Gu44K444On44OW44GM5aeL44G+44KL44G+44Gn5q6L44GZXG4gIGtlZXBUcmFjZUFmdGVyU3RvcCA9IGZhbHNlLFxuICAvLyDnirbmhYvjga7ooYzjga7jgIzljLrplpPjgI3jgavlh7rjgZnmloflrZfvvIjlrabnv5Ljga7nlLvpnaLjga/ku4rjga7mrrXjga7lkI3liY3jgILnhKHjgZHjgozjgbDotbDooYzjg63jgrDjga7ljLrplpPlkI3vvIlcbiAgc2VjdGlvbkxhYmVsID0gbnVsbCxcbn0pIHtcbiAgY29uc3QgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0LCB1c2VDb250ZXh0LCB1c2VSZWYgfSA9IFJlYWN0O1xuICBjb25zdCB7IGFwaUZldGNoLCByZWFsdGltZURhdGEsIHJlYWx0aW1lQnVmLCBhY3RpdmVNb2RlSWQsIGFjdGl2ZU1vZGVOYW1lLCBhY3RpdmVNb2RlS2luZCwgcm9ib3RTdGF0ZSwgc2V0TmF2TG9jaywgc2V0TmF2LCByZWNoZWNrU2VsZWN0aW9uIH0gPSB1c2VDb250ZXh0KHdpbmRvdy5BcHBDb250ZXh0KTtcbiAgY29uc3QgeyBJTkssIElOS19TT0ZULCBJTktfTVVURSwgUEFQRVIsIFBBUEVSXzIsIEhBVENILCBCb3gsIEJ0biB9ID0gd2luZG93O1xuXG4gIGNvbnN0IFttb2RlRGV0YWlsLCBzZXRNb2RlRGV0YWlsXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbbm93Uywgc2V0Tm93U10gPSB1c2VTdGF0ZSgwKTtcbiAgY29uc3QgW2NvbmZpcm1TdG9wLCBzZXRDb25maXJtU3RvcF0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtjb25maXJtU3RhcnQsIHNldENvbmZpcm1TdGFydF0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtwcmVwUmVzcCwgc2V0UHJlcFJlc3BdID0gdXNlU3RhdGUobnVsbCk7ICAgICAgIC8vIFBPU1QgL2RyaXZlL3ByZXBhcmUg44Gu5b+c562U77yIV2ViU29ja2V0IOOBriBwcmVwYXJlIOOBjOWxiuOBj+OBvuOBp+OBruS7o+OCj+OCiu+8iVxuICBjb25zdCBbc3RhcnRpbmdHbywgc2V0U3RhcnRpbmdHb10gPSB1c2VTdGF0ZShmYWxzZSk7ICAvLyDjgIzjga/jgYTjgI3jgpLmirzjgZfjgabjgYvjgokgcHJlcGFyZSDjgYwgd2FpdGluZyAvIG51bGwg44Gr44Gq44KL44G+44GnXG4gIC8vIOOBk+OBrueUu+mdouOBjOioiOeUu+OBrua6luWCmeOCkuWni+OCgeOBpuOAgeOBvuOBoOOAjOOBr+OBhO+8j+OBhOOBhOOBiOOAjeOBq+etlOOBiOOBpuOBhOOBquOBhO+8iOa6luWCmeS4reOAnOeiuuiqjeODneODg+ODl+OCouODg+ODl++8iVxuICBjb25zdCBbcHJlcE93bmVkLCBzZXRQcmVwT3duZWRdID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBwcmVwT3duZWRSZWYgPSB1c2VSZWYoZmFsc2UpOyAgICAgICAgICAgICAgICAgICAvLyDnlLvpnaLjgpLpm6LjgozjgovjgajjgY3jga7lj5bjgormtojjgZfnlKjvvIjkuIrjgajlkIzjgZjlgKTvvIlcbiAgY29uc3QgW3ByZXBFcnIsIHNldFByZXBFcnJdID0gdXNlU3RhdGUobnVsbCk7ICAgICAgICAgLy8g5rqW5YKZ44Gr5aSx5pWX44GX44Gf55CG55Sx77yI5qyh44Gu6ZaL5aeL44G+44Gn54q25oWL44Gu6KGM44Gr5q6L44GZ77yJXG4gIGNvbnN0IHdhc1dhaXRpbmdSZWYgPSB1c2VSZWYoZmFsc2UpO1xuICBjb25zdCBbaXNEcml2aW5nLCBzZXRJc0RyaXZpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBkcml2ZVN0YXJ0VGltZVJlZiA9IHVzZVJlZihudWxsKTtcbiAgY29uc3QgcGF1c2VkUmVmID0gdXNlUmVmKGZhbHNlKTtcbiAgLy8g44Oi44O844OJ6LWw6KGM44Gu5pmC5Yi744Gv44CB44Op44Oz44OK44O844Gu44Oi44O844OJ44Gu5pmC5Yi777yIbW9kZV90aW1lX3PvvInjgaDjgZHjgafpgLLjgoHjgovvvIjmrrUgQeODu0En77yJ44CCXG4gIC8vICAg44Oi44O844OJ6ZaL5aeL5YmN77yI5rqW5YKZ44O76LWw6KGM5YmN44OB44Kn44OD44Kv77yJ44Gv57WM6YGOIDAg44Gu44G+44G+5q2i44KB44CB44Oi44O844OJ44GM57WC44KP44Gj44Gf5b6M77yI5YGc6LuK44G+44Gn5rib6YCf44Gq44Gp77yJ44Gv5pyA5b6M44Gu5pmC5Yi744Gn5q2i44KB44KLXG4gIGNvbnN0IG1vZGVKb2JJZFJlZiA9IHVzZVJlZihudWxsKTsgICAvLyDku4ropovjgabjgYTjgovjgrjjg6fjg5bvvIjlpInjgo/jgaPjgZ/jgonkuIvjga7ljbDjgpLmiLvjgZnvvIlcbiAgY29uc3QgbW9kZVNlZW5SZWYgPSB1c2VSZWYoZmFsc2UpOyAgIC8vIOOBk+OBruOCuOODp+ODluOBpyBtb2RlX3RpbWVfcyDjgYzkuIDluqbjgafjgoLmnaXjgZ/jgYtcbiAgY29uc3QgbGFzdE1vZGVUUmVmID0gdXNlUmVmKG51bGwpOyAgIC8vIOacgOW+jOOBq+adpeOBnyBtb2RlX3RpbWVfc1xuICBjb25zdCBmcm96ZW5SZWYgPSB1c2VSZWYobnVsbCk7ICAgICAgLy8g44Oi44O844OJ57WC5LqG5b6M44Gr5q2i44KB44Gm44GK44GP5pmC5Yi777yI5q2i44KB44Gm44GE44Gq44GR44KM44GwIG51bGzvvIlcbiAgY29uc3QgcHJlU3RvcFJlZiA9IHVzZVJlZih7IGpvYklkOiBudWxsLCBzZWN0aW9uOiBudWxsLCByZWY6IG51bGwsIGRldjogbnVsbCB9KTsgICAvLyDlgZzmraLjga7mtYHjgozvvIhTVE9QUElOR++8ieOBruWJjeOBruacgOW+jOOBruWMuumWk+ODu+Wfuua6luODu+WBj+W3rlxuICBjb25zdCBbZnJvemVuUywgc2V0RnJvemVuU10gPSB1c2VTdGF0ZShudWxsKTtcbiAgLy8g5a6f5ris44O744Oa44OA44Or44Gu54K577yI5Y+X44GR5Y+W44Gj44Gf44Go44GN44Gu57WM6YGO56eSIHQg44KSIDEg5Zue44Gg44GR5rG644KB44Gm5oyB44Gk44CC5LiA5pmC5YGc5q2i5Lit44KC6YGO5Y6744Gu54K544GM44Ga44KM44Gq44GE77yJXG4gIGNvbnN0IHB0c1JlZiA9IHVzZVJlZih7IGpvYklkOiBudWxsLCBsYXN0VHM6IDAsIGxpc3Q6IFtdIH0pO1xuICBjb25zdCBrZXB0VHJhY2VSZWYgPSB1c2VSZWYobnVsbCk7ICAgLy8ga2VlcFRyYWNlQWZ0ZXJTdG9wOiDotbDooYzkuK3jga7mnIDlvozjga7nt5rvvIh7IGpvYklkLCBub3dTLCBzcGVlZCwgYWNjZWwsIGJyYWtlIH3vvIlcblxuICAvLyDlrp/ooYzkuK3jga7jgrjjg6fjg5bvvIhXZWJTb2NrZXQg44GuIGpvYuOAgue1guOCj+OCi+OBqCBudWxs77yJ44CC44GT44Gu55S76Z2i44Gu44K444On44OW44GL44O75Yil44Gu44K444On44OW44GL44KS5YiG44GR44KLXG4gIGNvbnN0IGxpdmVKb2IgPSByZWFsdGltZURhdGE/LmpvYiA/PyBudWxsO1xuICBjb25zdCBzZXFBY3RpdmUgPSBzZXFNb2RlICYmIHJlYWx0aW1lRGF0YT8uc2VxdWVuY2U/LnN0YXRlID09PSAncnVubmluZyc7XG4gIGNvbnN0IG93bktpbmRzID0gam9iS2luZCA/IFtdLmNvbmNhdChqb2JLaW5kKSA6IG51bGw7XG4gIGNvbnN0IG93bkpvYk5vdyA9ICEhbGl2ZUpvYiAmJiBsaXZlSm9iLmtpbmQgIT09ICdpbnRlcmFjdGl2ZScgJiYgKCFvd25LaW5kcyB8fCBvd25LaW5kcy5pbmNsdWRlcyhsaXZlSm9iLmtpbmQpKTtcbiAgY29uc3Qgb3duSm9iID0gb3duSm9iTm93IHx8IHNlcUFjdGl2ZTtcbiAgcGF1c2VkUmVmLmN1cnJlbnQgPSAhIWxpdmVKb2I/LnBhdXNlZDtcbiAgY29uc3Qgb3RoZXJKb2IgPSAhIWxpdmVKb2IgJiYgIW93bkpvYjtcbiAgLy8g6KiI55S744Gu5LqL5YmN5L2c5oiQ77yIV2ViU29ja2V0IOOBriBwcmVwYXJl77yJ44CCd2FpdGluZ++8neOAjOOBr+OBhOOAjeOBruW+jOOBp+ioiOeUu+OBjOOBvuOBoOe1guOCj+OBo+OBpuOBhOOBquOBhO+8iOOBk+OBrueUu+mdouOBjOW+heOBo+OBpuOBhOOCi++8iVxuICBjb25zdCBwcmVwYXJlID0gcmVhbHRpbWVEYXRhPy5wcmVwYXJlID8/IG51bGw7XG4gIGNvbnN0IHByZXBXYWl0aW5nID0gISFwcmVwYXJlQm9keSAmJiBwcmVwYXJlPy5zdGF0ZSA9PT0gJ3dhaXRpbmcnO1xuICAvLyDjgZPjga7nlLvpnaLjga7jg53jg4Pjg5fjgqLjg4Pjg5fjgYznhKHjgYTjga7jgavoqIjnlLvjga7mupblgpnkuK3vvIjliKXjga7nlLvpnaLjgYzplovjgYTjgabjgYTjgovvvIlcbiAgY29uc3Qgb3RoZXJQcmVwID0gISFwcmVwYXJlQm9keSAmJiAhIXByZXBhcmUgJiYgcHJlcGFyZS5zdGF0ZSAhPT0gJ3dhaXRpbmcnICYmIHByZXBhcmUuc3RhdGUgIT09ICdlcnJvcidcbiAgICAmJiAhcHJlcE93bmVkICYmICFzdGFydGluZ0dvO1xuICAvLyDmupblgpnkuK3vvIjoqIjnlLvjgaXjgY/jgorvvInjgajjgIHoqIjnlLvjgYzjgafjgY3jgabnorroqo3jg53jg4Pjg5fjgqLjg4Pjg5fjgpLlh7rjgZfjgabjgYTjgovplpNcbiAgY29uc3QgcHJlcE5vdyA9IHByZXBSZXNwICYmICFwcmVwYXJlID8gcHJlcFJlc3AgOiBwcmVwYXJlO1xuICBjb25zdCBwcmVwUmVhZHkgPSBwcmVwT3duZWQgJiYgcHJlcE5vdz8uc3RhdGUgPT09ICdyZWFkeSc7XG4gIGNvbnN0IGJ1c3kgPSBvd25Kb2IgfHwgcHJlcFdhaXRpbmc7XG4gIC8vIOWIneacn+WMluODmuODvOOCuOOBruWIneacn+WMluOBjOa4iOOCk+OBp+OBhOOBquOBhOOBqOOAgeODouODvOODiei1sOihjOODu+Wtpue/kuOBr+Wni+OCgeOCieOCjOOBquOBhO+8iEQtMTVj44CC44K144O844OQ44O844KCIDQwOSDjgafmlq3jgovvvInjgIJcbiAgLy8g44K344O844Kx44Oz44K544Gv44Oi44O844OJ44Gu5q6144GM44GC44KL44Go44GN44Gg44GR5pat44KJ44KM44KL44Gu44Gn44CB55S76Z2i44Gn44Gv5q2i44KB44Ga44K144O844OQ44O844Gu5qGI5YaF44Gr5Lu744Gb44KLXG4gIGNvbnN0IG5lZWRzSW5pdCA9ICFzZXFNb2RlICYmIG93bktpbmRzICE9IG51bGwgJiYgb3duS2luZHMubGVuZ3RoID09PSAxXG4gICAgJiYgKG93bktpbmRzWzBdID09PSAnbGVhcm5pbmcnIHx8IG93bktpbmRzWzBdID09PSAnbW9kZV9kcml2ZScpO1xuICBjb25zdCBub3RJbml0aWFsaXplZCA9IG5lZWRzSW5pdCAmJiByZWFsdGltZURhdGE/LmluaXRpYWxpemVkID09PSBmYWxzZTtcbiAgLy8g44Oi44O844OJ6LWw6KGM44O744K544Kx44K444Ol44O844Or77yI44K344O844Kx44Oz44K544Gu5ZCE5q6144KS5ZCr44KA77yJ44Gv44CB5pmC5Yi744KS44Oi44O844OJ44Gu5pmC5Yi777yIbW9kZV90aW1lX3PvvInjgavpmZDjgovjgILlrabnv5LpgYvou6LjgaDjgZHlvpPmnaXjganjgYrjgoogdF9z44CCXG4gIC8vICAg44K444On44OW5Y2Y5L2N44Gn5rG644KB44KL77yI6LWw44Gj44Gm44GE44KL44K444On44OW44Gu56iu6aGe44CC54Sh44GE44Go44GN44Gv55S76Z2i44Gu56iu6aGe77yJ44CC5rqW5YKZ5Lit77yI6KiI55S75L2c44KK77yJ44Gv57WM6YGOIDAg44Gu44G+44G+5q2i44KB44KLXG4gIGNvbnN0IG1vZGVUaW1lZCA9IGxpdmVKb2JcbiAgICA/IChsaXZlSm9iLmtpbmQgPT09ICdtb2RlX2RyaXZlJyB8fCBsaXZlSm9iLmtpbmQgPT09ICdzY2hlZHVsZScpXG4gICAgOiAob3duS2luZHMgIT0gbnVsbCAmJiBvd25LaW5kcy5ldmVyeShrID0+IGsgPT09ICdtb2RlX2RyaXZlJyB8fCBrID09PSAnc2NoZWR1bGUnKSk7XG5cbiAgLy8g44K444On44OW44Gu5a6f6KGM5Lit77yI5Yid5pyf5YyW44O76LWw6KGM44O757WC5LqG5Yem55CG44KS5ZCr44KA77yJ44Gv5LuW44Oa44O844K444G444Gu6Zui6ISx44KS44Ot44OD44KvXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgc2V0TmF2TG9jayhidXN5IHx8IHByZXBPd25lZCk7XG4gICAgcmV0dXJuICgpID0+IHNldE5hdkxvY2soZmFsc2UpO1xuICB9LCBbYnVzeSwgcHJlcE93bmVkXSk7XG5cbiAgLy8g55S76Z2i44KS6Zui44KM44KL44Go44GN44CB5rqW5YKZ5Lit44O744Od44OD44OX44Ki44OD44OX44GM6ZaL44GE44Gf44G+44G+77yI5pyq5Zue562U77yJ44Gq44KJ5rqW5YKZ44KS5Y+W44KK5raI44GZ77yI44OZ44K544OI44Ko44OV44Kp44O844OI77yJXG4gIHVzZUVmZmVjdCgoKSA9PiAoKSA9PiB7XG4gICAgaWYgKHByZXBPd25lZFJlZi5jdXJyZW50ICYmICF3aW5kb3cuX19kcnZWaWV3ZXIpIHtcbiAgICAgIHRyeSB7IGZldGNoKCcvYXBpL3YxL2RyaXZlL3ByZXBhcmUvY2FuY2VsJywgeyBtZXRob2Q6ICdQT1NUJywga2VlcGFsaXZlOiB0cnVlLCBoZWFkZXJzOiB3aW5kb3cuZHJ2Q29udHJvbEhlYWRlcnMoKSB9KTsgfSBjYXRjaCAoZSkgeyAvKiDnhKHoppYgKi8gfVxuICAgIH1cbiAgfSwgW10pO1xuXG4gIC8vIOOAjOOBr+OBhOOAjeOBruW+jOOBrue1jOmBjjogd2FpdGluZyDjgYsgbnVsbCDjgavjgarjgaPjgZ/jgonjgIzjga/jgYTnm7TlvozjgI3jga7ljbDjgpLmiLvjgZnjgIJ3YWl0aW5nIOS4reOBqyBlcnJvciDjgavjgarjgaPjgZ/jgokgMSDlm57jgaDjgZHnn6XjgonjgZvjgotcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIXByZXBhcmVCb2R5KSByZXR1cm47XG4gICAgaWYgKHByZXBhcmU/LnN0YXRlID09PSAnd2FpdGluZycpIHtcbiAgICAgIHdhc1dhaXRpbmdSZWYuY3VycmVudCA9IHRydWU7XG4gICAgICBzZXRTdGFydGluZ0dvKGZhbHNlKTtcbiAgICB9IGVsc2UgaWYgKCFwcmVwYXJlKSB7XG4gICAgICB3YXNXYWl0aW5nUmVmLmN1cnJlbnQgPSBmYWxzZTtcbiAgICAgIHNldFN0YXJ0aW5nR28oZmFsc2UpO1xuICAgIH0gZWxzZSBpZiAocHJlcGFyZS5zdGF0ZSA9PT0gJ2Vycm9yJyAmJiB3YXNXYWl0aW5nUmVmLmN1cnJlbnQpIHtcbiAgICAgIHdhc1dhaXRpbmdSZWYuY3VycmVudCA9IGZhbHNlO1xuICAgICAgc2V0U3RhcnRpbmdHbyhmYWxzZSk7XG4gICAgICB3aW5kb3cuc2hvd1RvYXN0KGDoqIjnlLvjgpLkvZzjgozjgb7jgZvjgpPjgafjgZfjgZ86ICR7cHJlcGFyZS5tZXNzYWdlID8/ICcnfWAsICdlcnJvcicpO1xuICAgIH1cbiAgfSwgW3ByZXBhcmU/LnN0YXRlXSk7XG5cbiAgLy8g5rqW5YKZ44Gr5aSx5pWX44GX44Gf44Go44GNOiAxIOWbnuOBoOOBkeefpeOCieOBm+OAgea6luWCmeOCkuWPluOCiua2iOOBl+OBpumAmuW4uOOBrueUu+mdouOBq+aIu+OBme+8iOeQhueUseOBr+eKtuaFi+OBruihjOOBq+aui+OBme+8iVxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghcHJlcGFyZUJvZHkgfHwgIXByZXBPd25lZFJlZi5jdXJyZW50KSByZXR1cm47XG4gICAgaWYgKHByZXBhcmU/LnN0YXRlICE9PSAnZXJyb3InKSByZXR1cm47XG4gICAgY29uc3QgbXNnID0gcHJlcGFyZS5tZXNzYWdlID8/ICcnO1xuICAgIHByZXBPd25lZFJlZi5jdXJyZW50ID0gZmFsc2U7XG4gICAgc2V0UHJlcE93bmVkKGZhbHNlKTtcbiAgICBzZXRQcmVwUmVzcChudWxsKTtcbiAgICBzZXRQcmVwRXJyKG1zZyk7XG4gICAgd2luZG93LnNob3dUb2FzdChg5rqW5YKZ44Gn44GN44G+44Gb44KT44Gn44GX44GfOiAke21zZ31gLCAnZXJyb3InKTtcbiAgICBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2RyaXZlL3ByZXBhcmUvY2FuY2VsJyk7XG4gIH0sIFtwcmVwYXJlPy5zdGF0ZSwgcHJlcE93bmVkXSk7XG5cbiAgLy8g6LWw6KGM5Lit77yIUlVOTklOR++8ieOBruOBv+e1jOmBjuaZgumWk+OCkumAsuOCgeOCi+OAguOCsOODqeODleOBruaoquOCueOCr+ODreODvOODq+OCkua7keOCieOBi+OBq+OBmeOCi+OBn+OCgeOAgVxuICAvLyDmlbTmlbDnp5Ljga4gc2V0SW50ZXJ2YWwg44Gn44Gv44Gq44GPIHJlcXVlc3RBbmltYXRpb25GcmFtZSDjgaflsI/mlbDnp5LvvIhub3dT77yJ44KS5pu05paw44GZ44KL44CCXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgZHJpdmluZyA9IHJvYm90U3RhdGUgPT09ICdSVU5OSU5HJztcbiAgICBpZiAoIWRyaXZpbmcpIHtcbiAgICAgIGRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgbW9kZVNlZW5SZWYuY3VycmVudCA9IGZhbHNlO1xuICAgICAgbGFzdE1vZGVUUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgZnJvemVuUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgc2V0RnJvemVuUyhudWxsKTtcbiAgICAgIHNldElzRHJpdmluZyhmYWxzZSk7XG4gICAgICBzZXROb3dTKDApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAvLyDjg6Ljg7zjg4nmmYLliLvjgafli5XjgY/jgrjjg6fjg5bjga/jgIHjg6Ljg7zjg4njga7mmYLliLvjgYzmnaXjgovjgb7jgafvvIjkuIvjga7nva7jgY3nm7TjgZfjgafvvInotbfngrnjgpLnva7jgYvjgarjgYRcbiAgICBpZiAoIWRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgJiYgIW1vZGVUaW1lZCkge1xuICAgICAgZHJpdmVTdGFydFRpbWVSZWYuY3VycmVudCA9IERhdGUubm93KCk7XG4gICAgICBzZXRJc0RyaXZpbmcodHJ1ZSk7XG4gICAgfVxuICAgIGxldCByYWY7XG4gICAgbGV0IGxhc3QgPSBEYXRlLm5vdygpO1xuICAgIGNvbnN0IHRpY2sgPSAoKSA9PiB7XG4gICAgICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICAgICAgLy8g5LiA5pmC5YGc5q2i5Lit44Gv44Oi44O844OJ44Gu5pmC5Yi744GM5q2i44G+44KL44Gu44Gn44CB6LW354K544KS6YCy44KB44Gm57WM6YGO56eS44KS5q2i44KB44KLXG4gICAgICBpZiAoZHJpdmVTdGFydFRpbWVSZWYuY3VycmVudCAmJiBwYXVzZWRSZWYuY3VycmVudCkgZHJpdmVTdGFydFRpbWVSZWYuY3VycmVudCArPSBub3cgLSBsYXN0O1xuICAgICAgbGFzdCA9IG5vdztcbiAgICAgIGlmIChkcml2ZVN0YXJ0VGltZVJlZi5jdXJyZW50KSBzZXROb3dTKChub3cgLSBkcml2ZVN0YXJ0VGltZVJlZi5jdXJyZW50KSAvIDEwMDApO1xuICAgICAgcmFmID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICAgIH07XG4gICAgcmFmID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICAgIHJldHVybiAoKSA9PiBjYW5jZWxBbmltYXRpb25GcmFtZShyYWYpO1xuICB9LCBbcm9ib3RTdGF0ZSwgbW9kZVRpbWVkXSk7XG5cbiAgLy8g44Oi44O844OJ6LWw6KGM44Gv44CB44Op44Oz44OK44O844GuIHNhbXBsZSDjga7jg6Ljg7zjg4njga7mmYLliLvvvIhtb2RlX3RpbWVfc++8ieOBq+WQiOOCj+OBm+OBpui1t+eCueOCkue9ruOBjeebtOOBmeOAglxuICAvLyBSVU5OSU5HIOOBq+OBr+ioiOeUu+OCkuS9nOOCi+aZgumWk++8iOaVsOWIhu+8ieOCguWFpeOCi+OBruOBp+OAgeWjgeaZguioiOOBoOOBkeOBoOOBqOe1jOmBjuODu+mAsuaNl+ODu+OCsOODqeODleOBruS9jee9ruOBjOOBneOBruWIhuOBmuOCjOOCi++8iDIwMjYtMTEtMTYg5q61Oe+8ieOAglxuICAvLyDmmYLliLvjgYzpo5vjgpPjgaDjgajjgY3vvIhEIOW+heOBoeOBp+ODouODvOODieOCkuatouOCgeOBn+etie+8ieOBoOOBkee9ruOBjeebtOOBl+OAgeaZruauteOBr+WjgeaZguioiOOBp+OBquOCgeOCieOBi+OBq+mAsuOCgeOCi+OAglxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmIChtb2RlVGltZWQpIHtcbiAgICAgIGNvbnN0IGppZCA9IGxpdmVKb2I/LmpvYl9pZCA/PyBudWxsO1xuICAgICAgaWYgKG1vZGVKb2JJZFJlZi5jdXJyZW50ICE9PSBqaWQpIHtcbiAgICAgICAgbW9kZUpvYklkUmVmLmN1cnJlbnQgPSBqaWQ7XG4gICAgICAgIG1vZGVTZWVuUmVmLmN1cnJlbnQgPSBmYWxzZTtcbiAgICAgICAgbGFzdE1vZGVUUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgICBmcm96ZW5SZWYuY3VycmVudCA9IG51bGw7XG4gICAgICAgIHNldEZyb3plblMobnVsbCk7XG4gICAgICAgIGRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgPSBudWxsOyAgIC8vIOWIpeOBruOCuOODp+ODlu+8iOOCt+ODvOOCseODs+OCueOBruasoeOBruauteOBquOBqe+8ieOBr+OAgeODouODvOODieOBruaZguWIu+OBjOadpeOCi+OBvuOBp+e1jOmBjiAwXG4gICAgICAgIHNldElzRHJpdmluZyhmYWxzZSk7XG4gICAgICAgIHNldE5vd1MoMCk7XG4gICAgICB9XG4gICAgICBpZiAocm9ib3RTdGF0ZSAhPT0gJ1JVTk5JTkcnKSByZXR1cm47XG4gICAgICBjb25zdCBtID0gbGl2ZUpvYj8uc2FtcGxlPy5tb2RlX3RpbWVfcztcbiAgICAgIGlmIChtID09IG51bGwpIHtcbiAgICAgICAgLy8g6ZaL5aeL5YmN44Gv5L2V44KC44GX44Gq44GE77yI57WM6YGOIDDjg7votbfngrnjgarjgZfvvInjgILjg6Ljg7zjg4njgYzntYLjgo/jgaPjgZ/lvozjga/mnIDlvozjga7mmYLliLvjgpLopprjgYjjgabjgYrjgY/vvIjntYzpgY7jg7votaTnt5rjgaDjgZHjgYzkvb/jgYbjgILmqKrou7jjga/lo4HmmYLoqIjjgafpgLLjgoHjgovvvIlcbiAgICAgICAgLy8g5Lit5pat77yIc3RvcF9yZXF1ZXN0ZWTvvInlvozjga7lgZzmraLjga7mtYHjgozjga/opprjgYjjgarjgYRcbiAgICAgICAgaWYgKCFsaXZlSm9iPy5zdG9wX3JlcXVlc3RlZCAmJiBtb2RlU2VlblJlZi5jdXJyZW50ICYmIGZyb3plblJlZi5jdXJyZW50ID09IG51bGwgJiYgbGFzdE1vZGVUUmVmLmN1cnJlbnQgIT0gbnVsbCkge1xuICAgICAgICAgIGZyb3plblJlZi5jdXJyZW50ID0gbGFzdE1vZGVUUmVmLmN1cnJlbnQ7XG4gICAgICAgICAgc2V0RnJvemVuUyhsYXN0TW9kZVRSZWYuY3VycmVudCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgbW9kZVNlZW5SZWYuY3VycmVudCA9IHRydWU7XG4gICAgICBsYXN0TW9kZVRSZWYuY3VycmVudCA9IG07XG4gICAgICBpZiAoZnJvemVuUmVmLmN1cnJlbnQgIT0gbnVsbCkgeyBmcm96ZW5SZWYuY3VycmVudCA9IG51bGw7IHNldEZyb3plblMobnVsbCk7IH1cbiAgICAgIGNvbnN0IGFuY2hvck0gPSBEYXRlLm5vdygpIC0gbSAqIDEwMDA7XG4gICAgICBpZiAoIWRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgfHwgbGl2ZUpvYj8ucGF1c2VkIHx8IE1hdGguYWJzKGRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgLSBhbmNob3JNKSA+IDMwMCkge1xuICAgICAgICBkcml2ZVN0YXJ0VGltZVJlZi5jdXJyZW50ID0gYW5jaG9yTTtcbiAgICAgICAgc2V0SXNEcml2aW5nKHRydWUpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAvLyDlrabnv5LpgYvou6Ljga/jg6Ljg7zjg4njga7mmYLliLvjgYznhKHjgYTjga7jgafjgIHjg6njg7Pjg4rjg7zjga7ntYzpgY7vvIh0X3PjgILotbDooYzliY3jg4Hjgqfjg4Pjgq/jgYvjgonvvInjgavlkIjjgo/jgZvjgotcbiAgICBjb25zdCBtdCA9IGxpdmVKb2I/LnNhbXBsZT8ubW9kZV90aW1lX3MgPz8gbGl2ZUpvYj8uc2FtcGxlPy50X3M7XG4gICAgaWYgKHJvYm90U3RhdGUgIT09ICdSVU5OSU5HJyB8fCBtdCA9PSBudWxsKSByZXR1cm47XG4gICAgY29uc3QgYW5jaG9yID0gRGF0ZS5ub3coKSAtIG10ICogMTAwMDtcbiAgICBpZiAoIWRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgfHwgbGl2ZUpvYj8ucGF1c2VkIHx8IE1hdGguYWJzKGRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgLSBhbmNob3IpID4gMzAwKSB7XG4gICAgICBkcml2ZVN0YXJ0VGltZVJlZi5jdXJyZW50ID0gYW5jaG9yO1xuICAgICAgc2V0SXNEcml2aW5nKHRydWUpO1xuICAgIH1cbiAgfSwgW3JlYWx0aW1lRGF0YSwgcm9ib3RTdGF0ZV0pO1xuXG4gIC8vIOihqOekuueUqOOBruaVtOaVsOenku+8iG1tOnNzIOODqeODmeODq+OBr+enkuWNmOS9jeOBp+WNgeWIhu+8iVxuICAvLyDjg6Ljg7zjg4nmmYLliLvjga7jgrjjg6fjg5bvvIjotbDooYzjg6Ljg7zjg4njg7vjgrnjgrHjgrjjg6Xjg7zjg6vjg7vjgrfjg7zjgrHjg7Pjgrnjga7mrrXvvInjga/jgIHntYzpgY7jgajmnqAz44Gu6LWk57ea44KS5qyh44Gu5pmC5Yi744Gn5q2i44KB44KLXG4gIC8vICAgKDEpIOODouODvOODieOBjOe1guOCj+OBo+OBn+W+jOOBr+acgOW+jOOBruODouODvOODieOBruaZguWIu++8iGZyb3plblPvvInjgIEoMikg6LWw6KGM57WC5LqG44KS5oq844GX44Gf5b6M44Gv44Gd44Gu5pmC44GuIG5vd1PjgILlhYjjgavmnaXjgZ/mlrlcbiAgY29uc3Qgc3RvcEhvbGRSZWYgPSB1c2VSZWYoeyBqb2JJZDogbnVsbCwgczogbnVsbCB9KTtcbiAgY29uc3QgaG9sZEpvYklkID0gbGl2ZUpvYj8uam9iX2lkID8/IG51bGw7XG4gIGlmIChzdG9wSG9sZFJlZi5jdXJyZW50LmpvYklkICE9PSBob2xkSm9iSWQpIHN0b3BIb2xkUmVmLmN1cnJlbnQgPSB7IGpvYklkOiBob2xkSm9iSWQsIHM6IG51bGwgfTtcbiAgaWYgKG1vZGVUaW1lZCAmJiBsaXZlSm9iPy5zdG9wX3JlcXVlc3RlZCkge1xuICAgIGlmIChzdG9wSG9sZFJlZi5jdXJyZW50LnMgPT0gbnVsbCkgc3RvcEhvbGRSZWYuY3VycmVudC5zID0gbm93UztcbiAgfSBlbHNlIHtcbiAgICBzdG9wSG9sZFJlZi5jdXJyZW50LnMgPSBudWxsO1xuICB9XG4gIGNvbnN0IGhvbGRDYW5kcyA9IG1vZGVUaW1lZCA/IFtmcm96ZW5TLCBzdG9wSG9sZFJlZi5jdXJyZW50LnNdLmZpbHRlcih2ID0+IHYgIT0gbnVsbCkgOiBbXTtcbiAgY29uc3Qgc2hvd25Ob3dTID0gaG9sZENhbmRzLmxlbmd0aCA+IDAgPyBNYXRoLm1pbihub3dTLCAuLi5ob2xkQ2FuZHMpIDogbm93UztcbiAgY29uc3QgZWxhcHNlZCA9IE1hdGguZmxvb3Ioc2hvd25Ob3dTKTtcblxuICAvLyDotbDjgaPjgabjgYTjgovjg6Ljg7zjg4notbDooYzjga7jgrjjg6fjg5bjgYzjgYLjgozjgbDjgIHnlLvpnaLjga7pgbjmip7jgojjgorlhKrlhYjjgZfjgabjgZ3jga7jg6Ljg7zjg4njga7ln7rmupbjgpLoqq3jgoDvvIjmrrUgQu+8iVxuICBjb25zdCBqb2JNb2RlSWQgPSBsaXZlSm9iPy5raW5kID09PSAnbW9kZV9kcml2ZScgPyAobGl2ZUpvYi5tb2RlX2lkID8/IG51bGwpIDogbnVsbDtcbiAgLy8g44K344O844Kx44Oz44K544Gu6ZaL5aeL5YmNOiDmnIDliJ3jga7jg6Ljg7zjg4njga7mrrXjga7ln7rmupbou4rpgJ/jgafmnqAz44KS5o+P44GP77yI44Gd44Gu44Oi44O844OJ44Gu5q6144KS6LWw44KK5Ye644GX44Gf44Go44GN44Go5ZCM44GY5Zuz44CCXG4gIC8vICAg6ZaL5aeL44Gn5Zuz44Gu5b2i44GM5aSJ44KP44KJ44Gq44GE44KI44GG44Gr44GZ44KL44CCQ0xBVURFLm1k44CM44OV44Ot44Oz44OI44Ko44Oz44OJ44CN77yJXG4gIGNvbnN0IFtzZXFQcmV2aWV3LCBzZXRTZXFQcmV2aWV3XSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBwcmV2aWV3QWN0aXZlID0gISFzZXFQcmV2aWV3SWQgJiYgIWxpdmVKb2IgJiYgIXNlcUFjdGl2ZTtcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIXNlcVByZXZpZXdJZCkgeyBzZXRTZXFQcmV2aWV3KG51bGwpOyByZXR1cm47IH1cbiAgICBsZXQgYWxpdmUgPSB0cnVlO1xuICAgIChhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBzZXEgPSBhd2FpdCBhcGlGZXRjaCgnR0VUJywgYC9hcGkvdjEvc2VxdWVuY2VzLyR7c2VxUHJldmlld0lkfWApO1xuICAgICAgaWYgKCFhbGl2ZSB8fCAhc2VxKSB7IGlmIChhbGl2ZSkgc2V0U2VxUHJldmlldyhudWxsKTsgcmV0dXJuOyB9XG4gICAgICBjb25zdCBzdGVwcyA9IHNlcS5zdGVwcyA/PyBbXTtcbiAgICAgIGNvbnN0IGZpcnN0TW9kZSA9IHN0ZXBzLmZpbmQoc3QgPT4gc3Qua2luZCA9PT0gJ21vZGUnICYmICFzdC5taXNzaW5nKTtcbiAgICAgIGNvbnN0IG1vZGUgPSBmaXJzdE1vZGUgPyBhd2FpdCBhcGlGZXRjaCgnR0VUJywgYC9hcGkvdjEvbW9kZXMvJHtmaXJzdE1vZGUucmVmX2lkfWApIDogbnVsbDtcbiAgICAgIGlmICghYWxpdmUpIHJldHVybjtcbiAgICAgIGNvbnN0IHJlZiA9IG1vZGU/LnJlZmVyZW5jZV9zcGVlZCA/PyBbXTtcbiAgICAgIGNvbnN0IGZpcnN0ID0gc3RlcHNbMF07XG4gICAgICBzZXRTZXFQcmV2aWV3KHsgaWQ6IHNlcVByZXZpZXdJZCxcbiAgICAgICAgc2VnczogcmVmLmxlbmd0aCA+IDAgPyBbcmVmXSA6IFtdLFxuICAgICAgICB0b3RhbFM6IHJlZi5sZW5ndGggPiAwID8gcmVmW3JlZi5sZW5ndGggLSAxXS50aW1lX3MgOiAwLFxuICAgICAgICBtYXhTcGQ6IHJlZi5yZWR1Y2UoKG0sIHApID0+IE1hdGgubWF4KG0sIHAuc3BlZWRfa21oKSwgMCksXG4gICAgICAgIGZpcnN0TW9kZUlkOiBmaXJzdCAmJiBmaXJzdC5raW5kID09PSAnbW9kZScgJiYgIWZpcnN0Lm1pc3NpbmcgPyBmaXJzdC5yZWZfaWQgOiBudWxsIH0pO1xuICAgIH0pKCk7XG4gICAgcmV0dXJuICgpID0+IHsgYWxpdmUgPSBmYWxzZTsgfTtcbiAgfSwgW3NlcVByZXZpZXdJZF0pO1xuICBjb25zdCBwcmV2aWV3T2sgPSBwcmV2aWV3QWN0aXZlICYmIHNlcVByZXZpZXcgJiYgc2VxUHJldmlldy5pZCA9PT0gc2VxUHJldmlld0lkO1xuICBjb25zdCByZWZNb2RlSWQgPSBqb2JNb2RlSWQgPz8gKGFjdGl2ZU1vZGVLaW5kID09PSAnbW9kZScgPyBhY3RpdmVNb2RlSWQgOiBudWxsKVxuICAgID8/IChwcmV2aWV3T2sgPyBzZXFQcmV2aWV3LmZpcnN0TW9kZUlkIDogbnVsbCk7XG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKHJlZk1vZGVJZCkge1xuICAgICAgc2V0TW9kZURldGFpbChwcmV2ID0+IChwcmV2ICYmIHByZXYuaWQgPT09IHJlZk1vZGVJZCA/IHByZXYgOiBudWxsKSk7XG4gICAgICBhcGlGZXRjaCgnR0VUJywgYC9hcGkvdjEvbW9kZXMvJHtyZWZNb2RlSWR9YCkudGhlbihkID0+IHtcbiAgICAgICAgaWYgKGQpIHNldE1vZGVEZXRhaWwoZCk7XG4gICAgICAgIGVsc2UgaWYgKHJlZk1vZGVJZCA9PT0gYWN0aXZlTW9kZUlkKSByZWNoZWNrU2VsZWN0aW9uPy4oKTsgICAvLyDopovjgaTjgYvjgonjgarjgYTvvIg0MDTvvInjgarjgonpgbjmip7jgpLlpJbjgZnvvIjmrrUgRO+8iVxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHNldE1vZGVEZXRhaWwobnVsbCk7XG4gICAgfVxuICB9LCBbcmVmTW9kZUlkXSk7XG5cbiAgLy8g6LWw44Gj44Gm44GE44KL44K544Kx44K444Ol44O844Or44Gu57eP5pmC6ZaT77yI57WM6YGO44Gu44CML+OAjeOBruWPs+OBq+WHuuOBmeOAguOCt+ODvOOCseODs+OCueOBruOCueOCseOCuOODpeODvOODq+OBruauteOCguWQjOOBmO+8iVxuICBjb25zdCBqb2JTY2hlZHVsZUlkID0gbGl2ZUpvYj8ua2luZCA9PT0gJ3NjaGVkdWxlJyA/IChsaXZlSm9iLnNjaGVkdWxlX2lkID8/IG51bGwpIDogbnVsbDtcbiAgY29uc3QgW3NjaGVkdWxlVG90YWxTLCBzZXRTY2hlZHVsZVRvdGFsU10gPSB1c2VTdGF0ZShudWxsKTtcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIWpvYlNjaGVkdWxlSWQpIHsgc2V0U2NoZWR1bGVUb3RhbFMobnVsbCk7IHJldHVybjsgfVxuICAgIGxldCBhbGl2ZSA9IHRydWU7XG4gICAgYXBpRmV0Y2goJ0dFVCcsIGAvYXBpL3YxL3NjaGVkdWxlcy8ke2pvYlNjaGVkdWxlSWR9YCkudGhlbihkID0+IHtcbiAgICAgIGlmIChhbGl2ZSkgc2V0U2NoZWR1bGVUb3RhbFMoZCAmJiBkLnRvdGFsX2R1cmF0aW9uID4gMCA/IGQudG90YWxfZHVyYXRpb24gOiBudWxsKTtcbiAgICB9KTtcbiAgICByZXR1cm4gKCkgPT4geyBhbGl2ZSA9IGZhbHNlOyB9O1xuICB9LCBbam9iU2NoZWR1bGVJZF0pO1xuXG4gIC8vIOmWi+Wnizog56K66KqN44Od44OD44OX44Ki44OD44OXIOKGkiBQT1NU44CCNDA5LzQyMi81MDMg44Gq44Gp44GvIGFwaUZldGNoIOOBjOOAjOS9leOBjOi1t+OBjeOBn+OBi+ODu+asoeOBq+OBmeOCi+OBk+OBqOOAjeOCkuWHuuOBmVxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVTdGFydCgpIHtcbiAgICBpZiAoIXByZXBhcmVCb2R5KSB7IHNldENvbmZpcm1TdGFydCh0cnVlKTsgcmV0dXJuOyB9XG4gICAgLy8g6KiI55S744Gu5LqL5YmN5L2c5oiQ44KS5aeL44KB44CB44CM5rqW5YKZ5Lit4oCm44CN44KS5Ye644GZ44CC6KiI55S744GM44Gn44GN44Gf44KJ56K66KqN44Od44OD44OX44Ki44OD44OX44KS5Ye644GZ77yI5aSx5pWX44GvIGFwaUZldGNoIOOBjOefpeOCieOBm+OCi++8iVxuICAgIHNldFByZXBFcnIobnVsbCk7XG4gICAgc2V0UHJlcFJlc3AobnVsbCk7XG4gICAgcHJlcE93bmVkUmVmLmN1cnJlbnQgPSB0cnVlO1xuICAgIHNldFByZXBPd25lZCh0cnVlKTtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9kcml2ZS9wcmVwYXJlJywgcHJlcGFyZUJvZHkpO1xuICAgIGlmICghcikgeyBwcmVwT3duZWRSZWYuY3VycmVudCA9IGZhbHNlOyBzZXRQcmVwT3duZWQoZmFsc2UpOyByZXR1cm47IH1cbiAgICBzZXRQcmVwUmVzcChyKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGhhbmRsZUNvbmZpcm1TdGFydE5vKCkge1xuICAgIHByZXBPd25lZFJlZi5jdXJyZW50ID0gZmFsc2U7XG4gICAgc2V0UHJlcE93bmVkKGZhbHNlKTtcbiAgICBzZXRQcmVwUmVzcChudWxsKTtcbiAgICBpZiAocHJlcGFyZUJvZHkpIGF3YWl0IGFwaUZldGNoKCdQT1NUJywgJy9hcGkvdjEvZHJpdmUvcHJlcGFyZS9jYW5jZWwnKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGhhbmRsZVByZXBhcmVHbygpIHtcbiAgICBwcmVwT3duZWRSZWYuY3VycmVudCA9IGZhbHNlO1xuICAgIHNldFByZXBPd25lZChmYWxzZSk7XG4gICAgc2V0UHJlcFJlc3AobnVsbCk7XG4gICAgc2V0U3RhcnRpbmdHbyh0cnVlKTtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9kcml2ZS9wcmVwYXJlL2dvJyk7XG4gICAgaWYgKCFyKSB7IHNldFN0YXJ0aW5nR28oZmFsc2UpOyByZXR1cm47IH1cbiAgICBpZiAoci5zdGF0ZSA9PT0gJ3dhaXRpbmcnKSB3aW5kb3cuc2hvd1RvYXN0KCfoqIjnlLvjgYzjgafjgY3jgZfjgaDjgYTplovlp4vjgZfjgb7jgZknLCAnc3VjY2VzcycpO1xuICAgIGVsc2Ugd2luZG93LnNob3dUb2FzdChzdGFydGVkVG9hc3RNZXNzYWdlLCAnc3VjY2VzcycpO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlQ29uZmlybVN0YXJ0WWVzKCkge1xuICAgIGlmIChwcmVwYXJlQm9keSkgeyBhd2FpdCBoYW5kbGVQcmVwYXJlR28oKTsgcmV0dXJuOyB9XG4gICAgc2V0Q29uZmlybVN0YXJ0KGZhbHNlKTtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCBkcml2ZVN0YXJ0UGF0aCwgZHJpdmVTdGFydEJvZHkpO1xuICAgIGlmIChyKSB3aW5kb3cuc2hvd1RvYXN0KHN0YXJ0ZWRUb2FzdE1lc3NhZ2UsICdzdWNjZXNzJyk7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVTdG9wKCkge1xuICAgIC8vIOioiOeUu+OBruS9nOaIkOW+heOBoe+8iOOCuOODp+ODluOBr+OBvuOBoOeEoeOBhO+8ieOBruWBnOatouOBr+a6luWCmeOBruWPluOCiua2iOOBl1xuICAgIGlmIChwcmVwV2FpdGluZyAmJiAhbGl2ZUpvYikge1xuICAgICAgY29uc3QgcmMgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2RyaXZlL3ByZXBhcmUvY2FuY2VsJyk7XG4gICAgICBzZXRDb25maXJtU3RvcChmYWxzZSk7XG4gICAgICBpZiAocmMpIHdpbmRvdy5zaG93VG9hc3QoJ+ioiOeUu+OBruS9nOaIkOOCkuWPluOCiua2iOOBl+OBvuOBl+OBnycsICdzdWNjZXNzJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsIGRyaXZlU3RvcFBhdGgpO1xuICAgIHNldENvbmZpcm1TdG9wKGZhbHNlKTtcbiAgICBpZiAocikgd2luZG93LnNob3dUb2FzdCgn5YGc5q2i44KS6KaB5rGC44GX44G+44GX44Gf77yI5Y6f54K55b6p5biw44Gq44Gp44Gu57WC5LqG5Yem55CG44Gr5bCR44GX44GL44GL44KK44G+44GZ77yJJywgJ3N1Y2Nlc3MnKTtcbiAgfVxuXG4gIC8vIOS4gOaZguWBnOatoiAvIOWGjemWi++8iOODouODvOODiei1sOihjOOBoOOBkeOAguODqeODs+ODiuODvOOBuCBTSUdVU1IxIC8gU0lHVVNSMu+8iVxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVQYXVzZVRvZ2dsZSgpIHtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCBsaXZlSm9iPy5wYXVzZWQgPyAnL2FwaS92MS9kcml2ZS9yZXN1bWUnIDogJy9hcGkvdjEvZHJpdmUvcGF1c2UnKTtcbiAgICBpZiAocikgd2luZG93LnNob3dUb2FzdChyLnBhdXNlZCA/ICfkuIDmmYLlgZzmraLjgpLopoHmsYLjgZfjgb7jgZfjgZ8nIDogJ+WGjemWi+OCkuimgeaxguOBl+OBvuOBl+OBnycsICdzdWNjZXNzJyk7XG4gIH1cblxuICBjb25zdCBidWYgPSByZWFsdGltZUJ1Zi5jdXJyZW50O1xuICBjb25zdCBkcml2ZVN0YXJ0ID0gZHJpdmVTdGFydFRpbWVSZWYuY3VycmVudDtcbiAgLy8gYXhpcyAyICjplovluqYpIOOBr+i1sOihjOW+jOOBruODkOODg+ODleOCoeODh+ODvOOCv+OBruOBv+OAglxuICAvLyAgIOeCueOBr+WPl+OBkeWPluOBo+OBn+OBqOOBjeOBrue1jOmBjuenkiB0IOOCkiAxIOWbnuOBoOOBkeaxuuOCgeOBpuaMgeOBpO+8iHRzIOKIkiBkcml2ZVN0YXJ0IOOBp+avjuWbnuioiOeul+OBl+ebtOOBmeOBqOOAgeS4gOaZguWBnOatouS4reOBq+W3puOBuOa1geOCjOOCi++8ieOAglxuICAvLyAgIHQg44GvIHNhbXBsZS5tb2RlX3RpbWVfcyDjgYzjgYLjgozjgbDjgZ3jgozjgIHnhKHjgZHjgozjgbDvvIhTVE9QUElOR+ODu+Wtpue/kumBi+i7ouOBquOBqe+8ieWjgeaZguioiCAodHMg4oiSIOi1t+eCuSkvMTAwMFxuICBjb25zdCBwdHMgPSBwdHNSZWYuY3VycmVudDtcbiAgY29uc3QgcHRzSm9iSWQgPSBsaXZlSm9iPy5qb2JfaWQgPz8gbnVsbDtcbiAgaWYgKHB0cy5qb2JJZCAhPT0gcHRzSm9iSWQgfHwgIWRyaXZlU3RhcnQpIHsgcHRzLmpvYklkID0gcHRzSm9iSWQ7IHB0cy5saXN0ID0gW107IHB0cy5sYXN0VHMgPSAwOyB9XG4gIGlmIChkcml2ZVN0YXJ0KSB7XG4gICAgY29uc3QgZnJlc2ggPSBbXTtcbiAgICBmb3IgKGxldCBpID0gYnVmLmxlbmd0aCAtIDE7IGkgPj0gMCAmJiBidWZbaV0udHMgPiBwdHMubGFzdFRzOyBpLS0pIGZyZXNoLnB1c2goYnVmW2ldKTtcbiAgICBmcmVzaC5yZXZlcnNlKCk7XG4gICAgZm9yIChjb25zdCBkIG9mIGZyZXNoKSB7XG4gICAgICBwdHMubGFzdFRzID0gZC50cztcbiAgICAgIGlmIChkLnRzIDwgZHJpdmVTdGFydCkgY29udGludWU7XG4gICAgICBpZiAoZC5qb2I/LmpvYl9pZCAhPSBudWxsICYmIGxpdmVKb2I/LmpvYl9pZCAhPSBudWxsICYmIGQuam9iLmpvYl9pZCAhPT0gbGl2ZUpvYi5qb2JfaWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgbSA9IGQuam9iPy5zYW1wbGU/Lm1vZGVfdGltZV9zO1xuICAgICAgcHRzLmxpc3QucHVzaCh7IC4uLmQsIHQ6IG0gIT0gbnVsbCA/IG0gOiAoZC50cyAtIGRyaXZlU3RhcnQpIC8gMTAwMCB9KTtcbiAgICB9XG4gICAgaWYgKHB0cy5saXN0Lmxlbmd0aCA+IDYwMCkgcHRzLmxpc3Quc3BsaWNlKDAsIHB0cy5saXN0Lmxlbmd0aCAtIDYwMCk7XG4gIH1cbiAgY29uc3QgcmVjZW50ID0gZHJpdmVTdGFydCA/IHB0cy5saXN0LnNsaWNlKC0zMDApIDogW107XG5cbiAgLy8gR3JhcGggY29uc3RhbnRzXG4gIGNvbnN0IFZXID0gOTAwLCBQTCA9IDUwLCBQUiA9IDE2LCBQSDEgPSAxMjAsIFBIMiA9IDEyMCwgUEgzID0gNjA7XG4gIGNvbnN0IFBXID0gVlcgLSBQTCAtIFBSO1xuICBjb25zdCBHX1BBRF9UID0gOCwgR19QQURfQiA9IDI7XG5cbiAgZnVuY3Rpb24gdG9YKGksIGxlbikgeyByZXR1cm4gUEwgKyAoaSAvIE1hdGgubWF4KDEsIGxlbiAtIDEpKSAqIFBXOyB9XG4gIGZ1bmN0aW9uIHRvWEZ1bGwoZnJhYykgeyByZXR1cm4gUEwgKyBmcmFjICogUFc7IH1cbiAgZnVuY3Rpb24gdG9ZKHZhbCwgdmFsTWF4LCBoZWlnaHQsIHBhZFQgPSBHX1BBRF9ULCBwYWRCID0gR19QQURfQikge1xuICAgIHJldHVybiAoaGVpZ2h0IC0gcGFkQikgLSAoTWF0aC5taW4odmFsLCB2YWxNYXgpIC8gdmFsTWF4KSAqIChoZWlnaHQgLSBwYWRUIC0gcGFkQik7XG4gIH1cblxuICBmdW5jdGlvbiBwb2x5bGluZShwdHMsIGNvbG9yLCBzdHJva2VXID0gMiwgZGFzaGFycmF5KSB7XG4gICAgaWYgKHB0cy5sZW5ndGggPCAyKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBkID0gcHRzLm1hcCgocCwgaSkgPT4gYCR7aSA9PT0gMCA/ICdNJyA6ICdMJ30ke3AueC50b0ZpeGVkKDEpfSwke3AueS50b0ZpeGVkKDEpfWApLmpvaW4oJyAnKTtcbiAgICByZXR1cm4gPHBhdGggZD17ZH0gZmlsbD1cIm5vbmVcIiBzdHJva2U9e2NvbG9yfSBzdHJva2VXaWR0aD17c3Ryb2tlV30gc3Ryb2tlRGFzaGFycmF5PXtkYXNoYXJyYXl9IHN0cm9rZUxpbmVqb2luPVwicm91bmRcIiBzdHJva2VMaW5lY2FwPVwicm91bmRcIiAvPjtcbiAgfVxuXG4gIC8vIOePvuWcqOS9jee9ruODneOCpOODs+OCvzog5Lit5aSuKGZyYWM9MC41KeOBq+WbuuWumuOBl+OAgeePvuWcqOOBruOCu+ODs+OCteWApOOBp+S4iuS4i+OBq+OBruOBv+WLleOBj+OAglxuICAvLyDou4zot6EocG9seWxpbmUp44Gv5bem44G45rWB44KM44CB44Gd44Gu5YWI56uv44Gr44GT44Gu4peP44GM5bi444Gr5LmX44KL77yI6LWw6KGM5YmNPTDjgafjgoLooajnpLrvvInjgIJcbiAgLy8gU1ZHIOOBryBwcmVzZXJ2ZUFzcGVjdFJhdGlvPVwibm9uZVwiIOOBp+mdnuetieavlOOBq+S8uOe4ruOBmeOCi+OBn+OCgeOAgeWGhuOCkiA8Y2lyY2xlPiDjgafmj4/jgY/jgahcbiAgLy8g44Kw44Op44OV44Gu57im5qiq5q+U44Gr5b+c44GY44Gm5qWV5YaG44Gr5q2q44KA77yI6Lu4M+OCkuaMgeOBn+OBquOBhOWtpue/kumBi+i7ouODmuODvOOCuOOBp+mhleiRl++8ieOAglxuICAvLyDlm7rlrpogcHgg44K144Kk44K644GuIEhUTUwg6KaB57Sg44KS44OR44O844K744Oz44OI5L2N572u44Gn6YeN44Gt44KL44GT44Go44Gn44CB5bi444Gr55yf5YaG44KS5L+d44Gk44CCXG4gIGZ1bmN0aW9uIG1hcmtlcih2YWwsIHZhbE1heCwgaGVpZ2h0LCBjb2xvcikge1xuICAgIHJldHVybiA8ZGl2IHN0eWxlPXt7XG4gICAgICBwb3NpdGlvbjogJ2Fic29sdXRlJyxcbiAgICAgIGxlZnQ6IGAkeyh0b1hGdWxsKDAuNSkgLyBWVykgKiAxMDB9JWAsXG4gICAgICB0b3A6IGAkeyh0b1kodmFsLCB2YWxNYXgsIGhlaWdodCkgLyBoZWlnaHQpICogMTAwfSVgLFxuICAgICAgd2lkdGg6IDEyLCBoZWlnaHQ6IDEyLCBib3hTaXppbmc6ICdib3JkZXItYm94JyxcbiAgICAgIGJvcmRlclJhZGl1czogJzUwJScsIGJhY2tncm91bmQ6IGNvbG9yLCBib3JkZXI6IGAxLjVweCBzb2xpZCAke1BBUEVSfWAsXG4gICAgICB0cmFuc2Zvcm06ICd0cmFuc2xhdGUoLTUwJSwgLTUwJSknLCBwb2ludGVyRXZlbnRzOiAnbm9uZScsXG4gICAgfX0gLz47XG4gIH1cblxuICAvLyDlhajkvZPpgLLmjZc6IHByb2ZpbGUgZGF0YVxuICAvLyBzaG93UmVmTGluZT1mYWxzZe+8iOWtpue/kumBi+i7ouODu+OCueOCseOCuOODpeODvOODq++8ieOBp+OBr+Wfuua6luOCkuS9v+OCj+OBquOBhO+8iOmBuOaKnuS4reODouODvOODieOBruWFqOS9k+aZgumWk+OCkuWHuuOBleOBquOBhO+8iVxuICBjb25zdCByZWZQcm9maWxlID0gc2hvd1JlZkxpbmUgPyAobW9kZURldGFpbD8ucmVmZXJlbmNlX3NwZWVkID8/IFtdKSA6IFtdO1xuICBjb25zdCB0b3RhbER1clMgPSByZWZQcm9maWxlLmxlbmd0aCA+IDBcbiAgICA/IHJlZlByb2ZpbGVbcmVmUHJvZmlsZS5sZW5ndGggLSAxXS50aW1lX3NcbiAgICA6IChqb2JTY2hlZHVsZUlkICYmIHNjaGVkdWxlVG90YWxTID8gTWF0aC5mbG9vcihzY2hlZHVsZVRvdGFsUykgOiAwKTtcblxuICAvLyDmnqAz44Gu5Zuz55So44Gu5Z+65rqW77yI6YCf5bqm44Kw44Op44OV44Gu5Z+65rqW57ea44O757WM6YGO44Gu5ZCI6KiI44Go44Gv5Yil44CC44K344O844Kx44Oz44K544Gv6LWw6KGM5Lit44GM44Oi44O844OJ5omL6aCG44Gn44CB6Kqt44G/6L6844G/5riI44G/44Gu6Kmz57Sw44GM44Gd44Gu44Oi44O844OJ44Gu44Go44GN44Gg44GR77yJXG4gIGNvbnN0IGZpZ1Byb2ZpbGUgPSBzaG93UmVmTGluZVxuICAgID8gcmVmUHJvZmlsZVxuICAgIDogKHNob3dQcm9ncmVzc0ZpZ3VyZSAmJiBsaXZlSm9iPy5raW5kID09PSAnbW9kZV9kcml2ZScgJiYgbW9kZURldGFpbCAmJiBtb2RlRGV0YWlsLmlkID09PSBsaXZlSm9iLm1vZGVfaWRcbiAgICAgICAgPyAobW9kZURldGFpbC5yZWZlcmVuY2Vfc3BlZWQgPz8gW10pIDogW10pO1xuICAvLyDjgrfjg7zjgrHjg7Pjgrnjga7plovlp4vliY3jga/mnIDliJ3jga7jg6Ljg7zjg4njga7mrrXjga7lm7PjgILotbDooYzkuK3jga/ku4rjga7mrrXjga7jg6Ljg7zjg4njga7lm7NcbiAgY29uc3QgZmlnU2VncyA9IGZpZ1Byb2ZpbGUubGVuZ3RoID4gMCA/IFtmaWdQcm9maWxlXSA6IChwcmV2aWV3T2sgJiYgc2hvd1Byb2dyZXNzRmlndXJlID8gc2VxUHJldmlldy5zZWdzIDogW10pO1xuICBjb25zdCBmaWdUb3RhbFMgPSBmaWdQcm9maWxlLmxlbmd0aCA+IDAgPyBmaWdQcm9maWxlW2ZpZ1Byb2ZpbGUubGVuZ3RoIC0gMV0udGltZV9zXG4gICAgOiAoZmlnU2Vncy5sZW5ndGggPiAwID8gc2VxUHJldmlldy50b3RhbFMgOiAwKTtcbiAgLy8g6ZaL5aeL5YmN44Gu44K344O844Kx44Oz44K544Gu5YWI6aCt44Gu5q6144GM44Oi44O844OJ44Gq44KJ44CB5LiK44Gu5Zuz44Gr5Z+65rqW44Gu57ea44KS5Ye644GZ77yI6LWw6KGM44Oi44O844OJ44Gu6ZaL5aeL5YmN44Go5ZCM44GY77yJXG4gIGNvbnN0IHByZVJlZlByb2ZpbGUgPSAoIXNob3dSZWZMaW5lICYmIHByZXZpZXdPayAmJiBzZXFQcmV2aWV3LmZpcnN0TW9kZUlkICYmIG1vZGVEZXRhaWxcbiAgICAmJiBtb2RlRGV0YWlsLmlkID09PSBzZXFQcmV2aWV3LmZpcnN0TW9kZUlkKSA/IChtb2RlRGV0YWlsLnJlZmVyZW5jZV9zcGVlZCA/PyBbXSkgOiBbXTtcbiAgLy8g44K344O844Kx44Oz44K544Gu6LWw6KGM5Lit44Gv44CB6LWw44Gj44Gm44GE44KL5q6144GM44Oi44O844OJ44Gn6Kmz57Sw44GM6Kqt44G/6L6844G/5riI44G/44Gq44KJ44CB44Gd44Gu5Z+65rqW44KSIDEg6Lu455uu44Gu57ea44Gr5L2/44GGXG4gIGNvbnN0IGxpdmVSZWZQcm9maWxlID0gKCFzaG93UmVmTGluZSAmJiBzZXFNb2RlKSA/IGZpZ1Byb2ZpbGUgOiBbXTtcbiAgY29uc3QgcmVmTGluZVByb2ZpbGUgPSBzaG93UmVmTGluZSA/IHJlZlByb2ZpbGUgOiAobGl2ZVJlZlByb2ZpbGUubGVuZ3RoID4gMCA/IGxpdmVSZWZQcm9maWxlIDogcHJlUmVmUHJvZmlsZSk7XG4gIGNvbnN0IHByb2ZpbGVTcGVlZE1heCA9IHJlZkxpbmVQcm9maWxlLnJlZHVjZSgobSwgcCkgPT4gTWF0aC5tYXgobSwgcC5zcGVlZF9rbWgpLCAwKTtcbiAgY29uc3QgbWF4U3BlZWQgPSBNYXRoLm1heCgxMDAsIE1hdGguY2VpbChNYXRoLm1heChwcm9maWxlU3BlZWRNYXgsIHByb2ZpbGVNYXhTcGVlZCA/PyAwKSAvIDIwKSAqIDIwKTtcbiAgLy8g5p6gM+OBruWbs+OBrue4puOBruS4iumZkOOAgui1sOihjOODouODvOODieOBrueUu+mdouOBqOWQjOOBmOW8j+OCkuOAgeWbs+OBq+aPj+OBj+ODouODvOODie+8iGZpZ1Byb2ZpbGXvvInjga7ln7rmupbjgafoqIjnrpfjgZnjgotcbiAgLy8gICDvvIjjgrfjg7zjgrHjg7Pjgrnjga8gcmVmUHJvZmlsZSDjgYznqbrjgarjga7jgacgbWF4U3BlZWQg44KS5L2/44GG44GoIDEwMCDlm7rlrprjgavjgarjgorjgIHotbDooYzjg6Ljg7zjg4njgajlvaLjgYzlpInjgo/jgovvvIlcbiAgY29uc3QgZmlnU3BlZWRNYXggPSBmaWdQcm9maWxlLmxlbmd0aCA+IDAgPyBmaWdQcm9maWxlLnJlZHVjZSgobSwgcCkgPT4gTWF0aC5tYXgobSwgcC5zcGVlZF9rbWgpLCAwKVxuICAgIDogKGZpZ1NlZ3MubGVuZ3RoID4gMCA/IHNlcVByZXZpZXcubWF4U3BkIDogMCk7XG4gIGNvbnN0IGZpZ01heFNwZWVkID0gTWF0aC5tYXgoMTAwLCBNYXRoLmNlaWwoTWF0aC5tYXgoZmlnU3BlZWRNYXgsIHByb2ZpbGVNYXhTcGVlZCA/PyAwKSAvIDIwKSAqIDIwKTtcblxuICBmdW5jdGlvbiBnZXRSZWZTcGVlZEF0VGltZShlbGFwc2VkUykge1xuICAgIGNvbnN0IHJlZlByb2ZpbGUgPSByZWZMaW5lUHJvZmlsZTtcbiAgICBpZiAocmVmUHJvZmlsZS5sZW5ndGggPT09IDAgfHwgZWxhcHNlZFMgPCAwKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoZWxhcHNlZFMgPD0gcmVmUHJvZmlsZVswXS50aW1lX3MpIHJldHVybiByZWZQcm9maWxlWzBdLnNwZWVkX2ttaDtcbiAgICBjb25zdCBsYXN0ID0gcmVmUHJvZmlsZVtyZWZQcm9maWxlLmxlbmd0aCAtIDFdO1xuICAgIGlmIChlbGFwc2VkUyA+PSBsYXN0LnRpbWVfcykgcmV0dXJuIGxhc3Quc3BlZWRfa21oO1xuXG4gICAgLy8g5Yi25b6h5YG0KGRyaXZlX2xvb3AucHkg44GuIF9yZWZfc3BlZWRfYXQp44Go5ZCM44GY57ea5b2i6KOc6ZaT44Gn5ruR44KJ44GL44Gr6KGo56S644GZ44KLXG4gICAgbGV0IGxvID0gMCwgaGkgPSByZWZQcm9maWxlLmxlbmd0aCAtIDE7XG4gICAgd2hpbGUgKGxvIDwgaGkgLSAxKSB7XG4gICAgICBjb25zdCBtaWQgPSAobG8gKyBoaSkgPj4gMTtcbiAgICAgIGlmIChyZWZQcm9maWxlW21pZF0udGltZV9zIDw9IGVsYXBzZWRTKSBsbyA9IG1pZDsgZWxzZSBoaSA9IG1pZDtcbiAgICB9XG4gICAgY29uc3QgcDAgPSByZWZQcm9maWxlW2xvXTtcbiAgICBjb25zdCBwMSA9IHJlZlByb2ZpbGVbaGldO1xuICAgIGNvbnN0IHNwYW4gPSBwMS50aW1lX3MgLSBwMC50aW1lX3M7XG4gICAgY29uc3QgZnJhYyA9IHNwYW4gPiAwID8gKGVsYXBzZWRTIC0gcDAudGltZV9zKSAvIHNwYW4gOiAwO1xuICAgIHJldHVybiBwMC5zcGVlZF9rbWggKyAocDEuc3BlZWRfa21oIC0gcDAuc3BlZWRfa21oKSAqIGZyYWM7XG4gIH1cblxuICAvLyBBeGlzIDE6IDMw56eS44Km44Kj44Oz44OJ44Km44O75Lit5aSu5Zu65a6a44OX44Os44Kk44OY44OD44OJ77yI5pmC6ZaT6Lu45Z+65rqW77yJXG4gIC8vIOePvuWcqOaZguWIuyhub3dTKeOCkuW4uOOBq+OCsOODqeODleS4reWkrihmcmFjPTAuNSnjgavlm7rlrprjgZfjgIHms6LlvaLjga/lt6bjgbjmtYHjgozjgovjgIJcbiAgLy8g5bem5Y2K5YiGPemBjuWOuyjlrp/muKwr5Z+65rqWKeOAgeS4reWkrj3nj77lnKjjgIHlj7PljYrliIY95pyq5p2lKOWfuua6luOBruWFiOiqreOBvynjgIJcbiAgY29uc3QgV0lORE9XX1MgPSAzMDtcbiAgY29uc3QgSEFMRl9TID0gV0lORE9XX1MgLyAyO1xuICAvLyDkuK3mlq3jg7vntYLkuobjga7jgYLjgajvvIhrZWVwVHJhY2VBZnRlclN0b3DvvInjga/jgIHmnIDlvozjga7otbDooYzjga7nt5rjgajjgZ3jga7mmYLliLvjga7nqpPjgpLjgZ3jga7jgb7jgb7opovjgZvjgotcbiAgY29uc3Qga2VwdFZpZXcgPSBrZWVwVHJhY2VBZnRlclN0b3AgJiYgIWlzRHJpdmluZyAmJiBrZXB0VHJhY2VSZWYuY3VycmVudFxuICAgICYmICghbGl2ZUpvYiB8fCBsaXZlSm9iLmpvYl9pZCA9PT0ga2VwdFRyYWNlUmVmLmN1cnJlbnQuam9iSWQpID8ga2VwdFRyYWNlUmVmLmN1cnJlbnQgOiBudWxsO1xuICBjb25zdCB2aWV3Tm93UyA9IGtlcHRWaWV3ID8ga2VwdFZpZXcubm93UyA6IG5vd1M7XG4gIGNvbnN0IHdpbmRvd1N0YXJ0UyA9IHZpZXdOb3dTIC0gSEFMRl9TOyAgIC8vIOOCr+ODqeODs+ODl+OBl+OBquOBhO+8iG5vdyDjgpLluLjjgavkuK3lpK7jgavkv53jgaTvvInjgILotbDooYzliY3jga8gbm93Uz0wIOKGkiBbLTE1LCArMTVdXG4gIGNvbnN0IHdpbmRvd0VuZFMgICA9IHZpZXdOb3dTICsgSEFMRl9TO1xuXG4gIGNvbnN0IHRvRnJhYyA9IGVsYXBzZWRTID0+IChlbGFwc2VkUyAtIHdpbmRvd1N0YXJ0UykgLyBXSU5ET1dfUztcblxuICAvLyDln7rmupbou4rpgJ86IOODl+ODreODleOCoeOCpOODq+OBi+OCieebtOaOpeOCteODs+ODl+ODquODs+OCsO+8iOODouODvOODieODreODvOODiea4iOOBquOCieW4uOOBq+ihqOekuu+8iVxuICBjb25zdCBzcGVlZFJlZl9wdHMgPSByZWZMaW5lUHJvZmlsZS5sZW5ndGggPiAwXG4gICAgPyBBcnJheS5mcm9tKHsgbGVuZ3RoOiAxNTAgfSwgKF8sIGkpID0+IHtcbiAgICAgICAgY29uc3QgZnJhYyAgPSBpIC8gMTQ5O1xuICAgICAgICBjb25zdCB0ICAgICA9IHdpbmRvd1N0YXJ0UyArIGZyYWMgKiBXSU5ET1dfUztcbiAgICAgICAgcmV0dXJuIHsgeDogdG9YRnVsbChmcmFjKSwgeTogdG9ZKGdldFJlZlNwZWVkQXRUaW1lKHQpID8/IDAsIG1heFNwZWVkLCBQSDEpIH07XG4gICAgICB9KVxuICAgIDogW107XG5cbiAgLy8g5a6f5ris44Gu6LuM6Leh77yI6LuK6YCf44O76ZaL5bqm77yJ44CC44K144O844OQ44O877yId3MucHkgYnJvYWRjYXN0X2xvb3DvvInjga/lgKTjgYzlpInjgo/jgonjgarjgYTplpPjga8gV2ViU29ja2V0IOOCkumAgeOCieOBquOBhOOBruOBp+OAgVxuICAvLyDngrnjgYzmnaXjgarjgYTplpPvvJ3lgKTjga/nm7TliY3jga7jgb7jgb7jgILjg5zjgr/jg7PmirzkuIvkuK3vvIjjg5rjg4Djg6vjg7vou4rpgJ/jgYzkuIDlrprvvInjgarjganjgavnt5rjgYzkuK3lpK7jga7il4/jga7miYvliY3jgafpgJTliIfjgozjgarjgYTjgojjgYbjgIFcbiAgLy8gICDjg7vngrnjga7plpPjgYznqbrjgYTjgZ/jgonjgIHmrKHjga7ngrnjga7nm7TliY3jgb7jgafnm7TliY3jga7lgKTjgafmqKrjgavlvJXjgY/vvIjmlpzjgoHjga7nt5rjgavjgZfjgarjgYTvvIlcbiAgLy8gICDjg7vmnIDlvozjga7ngrnjgYvjgonnj77lnKjmmYLliLvvvIjkuK3lpK7jga7il4/vvInjgb7jgafjgIHmnIDlvozjga7lgKTjgafmqKrjgavlvJXjgY9cbiAgLy8g77yIMjAyNi0xMS0yMCBQcm9ibGVtUmVwb3J0XzIwMjYxMTIw44CM6LuM6Leh44GM6YCU5YiH44KM44KL44CN77yJXG4gIGNvbnN0IEhPTERfR0FQX1MgPSAwLjI1OyAgIC8vIFdTIOOBryAwLjEgcyDlkajmnJ/jgILjgZPjgozjgojjgornqbrjgYTjgZ/jgonjgIzpgIHjgonjgozjgarjgYvjgaPjgZ/vvJ3lgKTjga/lkIzjgZjjgI3jgajjgb/jgarjgZlcbiAgZnVuY3Rpb24gdHJhY2Uoa2V5LCBtYXgsIGgpIHtcbiAgICBpZiAoIWlzRHJpdmluZyB8fCAhZHJpdmVTdGFydCkgcmV0dXJuIFtdO1xuICAgIGNvbnN0IHB0cyA9IFtdO1xuICAgIGxldCBwcmV2ID0gbnVsbDtcbiAgICBjb25zdCBwdXNoID0gKHQsIHYpID0+IHtcbiAgICAgIGNvbnN0IGZyYWMgPSB0b0ZyYWModCk7XG4gICAgICBpZiAoZnJhYyA+PSAwICYmIGZyYWMgPD0gMSkgcHRzLnB1c2goeyB4OiB0b1hGdWxsKGZyYWMpLCB5OiB0b1kodiwgbWF4LCBoKSB9KTtcbiAgICB9O1xuICAgIGZvciAoY29uc3QgZCBvZiByZWNlbnQpIHtcbiAgICAgIGNvbnN0IHQgPSBkLnQ7XG4gICAgICBpZiAocHJldiAmJiB0IC0gcHJldi50ID4gSE9MRF9HQVBfUykgcHVzaCh0IC0gMC4xLCBwcmV2LnYpO1xuICAgICAgcHVzaCh0LCBkW2tleV0pO1xuICAgICAgcHJldiA9IHsgdCwgdjogZFtrZXldIH07XG4gICAgfVxuICAgIGlmIChwcmV2ICYmIG5vd1MgPiBwcmV2LnQpIHB1c2gobm93UywgcHJldi52KTtcbiAgICByZXR1cm4gcHRzO1xuICB9XG5cbiAgLy8g5a6f6LuK6YCfOiDlkIzkuIDmmYLplpPou7jjgavkvY3nva7lkIjjgo/jgZvvvIjotbDooYzkuK3jga7jgb/vvInjgILmnIDmlrDngrnjga/kuK3lpK4oZnJhYz0wLjUp44Gr5by144KK5LuY44GPXG4gIGNvbnN0IHNwZWVkQWN0X3B0cyA9IGtlcHRWaWV3ID8ga2VwdFZpZXcuc3BlZWQgOiB0cmFjZSgnYWN0dWFsX3NwZWVkX2ttaCcsIG1heFNwZWVkLCBQSDEpO1xuXG4gIC8vIEF4aXMgMjogb3BlbmluZ3Mg4oCUIGF4aXMgMSDjgajlhbHpgJrjga7mmYLplpPou7hcbiAgY29uc3QgYWNjZWxQdHMgPSBrZXB0VmlldyA/IGtlcHRWaWV3LmFjY2VsIDogdHJhY2UoJ2FjY2VsX29wZW5pbmcnLCAxMDAsIFBIMik7XG4gIGNvbnN0IGJyYWtlUHRzID0ga2VwdFZpZXcgPyBrZXB0Vmlldy5icmFrZSA6IHRyYWNlKCdicmFrZV9vcGVuaW5nJywgMTAwLCBQSDIpO1xuICBpZiAoa2VlcFRyYWNlQWZ0ZXJTdG9wICYmIGlzRHJpdmluZyAmJiBkcml2ZVN0YXJ0KSB7XG4gICAga2VwdFRyYWNlUmVmLmN1cnJlbnQgPSB7IGpvYklkOiBsaXZlSm9iPy5qb2JfaWQgPz8gbnVsbCwgbm93Uywgc3BlZWQ6IHNwZWVkQWN0X3B0cywgYWNjZWw6IGFjY2VsUHRzLCBicmFrZTogYnJha2VQdHMgfTtcbiAgfVxuXG4gIC8vIFQ0OiDjg57jg7zjgqvjg7zjgajpgLLmjZfjga/otbDooYzkuK3jga7jgb9cbiAgLy8gQXhpcyAzOiBQQURfVD04LCBQQURfQj04IOKGkiBzcGVlZD0wIOOBjCBiYXNlbGluZSh5PVBIMy04PTUyKeOBq+S4gOiHtFxuICBjb25zdCBHM19QQURfVCA9IDgsIEczX1BBRF9CID0gODtcbiAgY29uc3QgcHJvZmlsZVNlZ3MgPSBmaWdTZWdzLm1hcChzZWcgPT4gc2VnLm1hcChwID0+ICh7XG4gICAgeDogdG9YRnVsbChmaWdUb3RhbFMgPiAwID8gcC50aW1lX3MgLyBmaWdUb3RhbFMgOiAwKSxcbiAgICB5OiB0b1kocC5zcGVlZF9rbWgsIGZpZ01heFNwZWVkLCBQSDMsIEczX1BBRF9ULCBHM19QQURfQiksXG4gIH0pKSk7XG4gIGNvbnN0IHByb2dyZXNzRnJhYyA9IGlzRHJpdmluZyAmJiBmaWdUb3RhbFMgPiAwID8gTWF0aC5taW4oMSwgc2hvd25Ob3dTIC8gZmlnVG90YWxTKSA6IDA7XG4gIGNvbnN0IG1hcmtlclggPSB0b1hGdWxsKHByb2dyZXNzRnJhYyk7XG5cbiAgY29uc3QgZm10ID0gcyA9PiBgJHtTdHJpbmcoTWF0aC5mbG9vcihzIC8gNjApKS5wYWRTdGFydCgyLCAnMCcpfToke1N0cmluZyhzICUgNjApLnBhZFN0YXJ0KDIsICcwJyl9YDtcblxuICAvLyDnm67nm5vjgorjga7mlbDlrZfjg7vljZjkvY3jga8gU1ZHIOOBruWklu+8iEhUTUwg44Gu57W25a++6YWN572u77yJ44Gr5Ye644GZ44CCU1ZHIOOBryBwcmVzZXJ2ZUFzcGVjdFJhdGlvPVwibm9uZVwiIOOBp1xuICAvLyDpnZ7nrYnmr5TjgavkvLjnuK7jgZnjgovjgZ/jgoHjgIE8dGV4dD4g44KS5Lit44Gr572u44GP44Go5paH5a2X44GM57im6ZW344Gr44Gk44G244KM44KL44CC57ea44Gg44GRIFNWRyDjgavmrovjgZnjgIJcbiAgLy8g6Kaq6KaB57Sg44GvIHBvc2l0aW9uOiByZWxhdGl2Ze+8iOaeoOWGheOBriBkaXbvvInjgILkvY3nva7jga/nm67nm5vjgorjga4geSDjgpLpq5jjgZXjgavlr77jgZnjgovlibLlkIjjgafmjIflrprjgZnjgovjgIJcbiAgZnVuY3Rpb24gR3JhcGhTdmcoeyBoZWlnaHQsIGNoaWxkcmVuLCB5TWF4LCB1bml0LCB1bml0TGFiZWwsIHBhZFQgPSBHX1BBRF9ULCBwYWRCID0gR19QQURfQiB9KSB7XG4gICAgY29uc3QgdGlja3MgPSBbMCwgMC4yNSwgMC41LCAwLjc1LCAxXS5tYXAoZiA9PiAoe1xuICAgICAgdjogTWF0aC5yb3VuZChmICogeU1heCksXG4gICAgICB5OiAoaGVpZ2h0IC0gcGFkQikgLSBmICogKGhlaWdodCAtIHBhZFQgLSBwYWRCKSxcbiAgICB9KSk7XG4gICAgcmV0dXJuIChcbiAgICAgIDw+XG4gICAgICAgIDxzdmcgdmlld0JveD17YDAgMCAke1ZXfSAke2hlaWdodH1gfSB3aWR0aD1cIjEwMCVcIiBoZWlnaHQ9XCIxMDAlXCIgcHJlc2VydmVBc3BlY3RSYXRpbz1cIm5vbmVcIiBzdHlsZT17eyBkaXNwbGF5OiAnYmxvY2snIH19PlxuICAgICAgICAgIHt0aWNrcy5tYXAoKHsgdiwgeSB9KSA9PiAoXG4gICAgICAgICAgICA8bGluZSBrZXk9e3Z9IHgxPXtQTH0geTE9e3l9IHgyPXtQTCArIFBXfSB5Mj17eX0gc3Ryb2tlPXtIQVRDSH0gc3Ryb2tlV2lkdGg9XCIxXCIgc3Ryb2tlRGFzaGFycmF5PVwiMyA0XCIgLz5cbiAgICAgICAgICApKX1cbiAgICAgICAgICB7Y2hpbGRyZW59XG4gICAgICAgIDwvc3ZnPlxuICAgICAgICB7dW5pdExhYmVsICYmIChcbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBsZWZ0OiAyLCB0b3A6IDAsIGZvbnRTaXplOiAxMCwgbGluZUhlaWdodDogMSwgY29sb3I6IElOS19TT0ZULCBwb2ludGVyRXZlbnRzOiAnbm9uZScgfX0+e3VuaXRMYWJlbH08L2Rpdj5cbiAgICAgICAgKX1cbiAgICAgICAge3RpY2tzLm1hcCgoeyB2LCB5IH0sIGkpID0+IChcbiAgICAgICAgICA8ZGl2IGtleT17dn0gc3R5bGU9e3tcbiAgICAgICAgICAgIHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBsZWZ0OiAwLCB3aWR0aDogYGNhbGMoJHsoUEwgLyBWVykgKiAxMDB9JSAtIDRweClgLFxuICAgICAgICAgICAgdG9wOiBgJHsoeSAvIGhlaWdodCkgKiAxMDB9JWAsIHRleHRBbGlnbjogJ3JpZ2h0JyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAxMSwgbGluZUhlaWdodDogMSwgd2hpdGVTcGFjZTogJ25vd3JhcCcsIGNvbG9yOiBJTkssIHBvaW50ZXJFdmVudHM6ICdub25lJyxcbiAgICAgICAgICAgIC8vIOacgOS4i+aute+8iDDvvInjga/nt5rjga7kuIrlgbTjgavnva7jgY3jgIHjgZ3jgozku6XlpJbjga/nt5rjga7kuK3lpK7jgavlkIjjgo/jgZvjgotcbiAgICAgICAgICAgIHRyYW5zZm9ybTogaSA9PT0gMCA/ICd0cmFuc2xhdGVZKC0xMTAlKScgOiAndHJhbnNsYXRlWSgtNTAlKScsXG4gICAgICAgICAgfX0+e3Z9e3VuaXR9PC9kaXY+XG4gICAgICAgICkpfVxuICAgICAgPC8+XG4gICAgKTtcbiAgfVxuXG4gIC8vIOS4gOaZguWBnOatouOBr+ODouODvOODiei1sOihjOOBruOCuOODp+ODluOBoOOBke+8iOWtpue/kuODu+OCueOCseOCuOODpeODvOODq+OBp+OBr+WHuuOBleOBquOBhO+8iVxuICBjb25zdCBjYW5QYXVzZSA9ICEhbGl2ZUpvYiAmJiBsaXZlSm9iLmtpbmQgPT09ICdtb2RlX2RyaXZlJyAmJiAoIW93bktpbmRzIHx8IG93bktpbmRzLmluY2x1ZGVzKCdtb2RlX2RyaXZlJykpO1xuICAvLyDnirbmhYvjga4gMSDooYw6IOeKtuaFiyDvvZwg5Yy66ZaTIO+9nCDntYzpgY4v5YWo5L2TIO+9nCDmnIDlpKd85YGP5beufCDvvZwgcDk1XG4gIGNvbnN0IGRldiA9IGxpdmVKb2I/LmRldl9zdGF0cyA/PyBudWxsO1xuICBjb25zdCBzbXAgPSBsaXZlSm9iPy5zYW1wbGUgPz8gbnVsbDtcbiAgY29uc3QgcGxhbldhaXRpbmdPbmx5ID0gcHJlcFdhaXRpbmcgJiYgIWxpdmVKb2I7ICAgLy8g6KiI55S744Gu5L2c5oiQ5b6F44Gh77yI44K444On44OW44Gv44G+44Gg5aeL44G+44Gj44Gm44GE44Gq44GE77yJXG4gIGNvbnN0IHN0YXR1c1RleHQgPSBwbGFuV2FpdGluZ09ubHlcbiAgICA/IGDoqIjnlLvjgpLkvZzmiJDkuK3vvIgke3ByZXBhcmUuZG9uZSA/PyAwfS8ke3ByZXBhcmUudG90YWwgPz8gMH3vvIlgXG4gICAgOiAocHJlcE93bmVkICYmICFsaXZlSm9iKVxuICAgID8gJ+a6luWCmeS4rSdcbiAgICA6IChwcmVwRXJyICE9IG51bGwgJiYgIWxpdmVKb2IpXG4gICAgPyBg5rqW5YKZ44Gn44GN44G+44Gb44KT44Gn44GX44GfOiAke3ByZXBFcnJ9YFxuICAgIDogbGl2ZUpvYlxuICAgID8gKGxpdmVKb2IucGF1c2VkID8gJ+S4gOaZguWBnOatouS4rScgOiB3aW5kb3cuam9iUGhhc2VTaG9ydChsaXZlSm9iKSlcbiAgICA6IChyb2JvdFN0YXRlID8/ICfigJQnKTtcbiAgY29uc3QgaXNTdG9wcGluZ0Zsb3cgPSBsaXZlSm9iPy5zYW1wbGU/LnNlY3Rpb24gPT09ICdTVE9QUElORyc7XG4gIGlmIChwcmVTdG9wUmVmLmN1cnJlbnQuam9iSWQgIT09IChsaXZlSm9iPy5qb2JfaWQgPz8gbnVsbCkpIHByZVN0b3BSZWYuY3VycmVudCA9IHsgam9iSWQ6IGxpdmVKb2I/LmpvYl9pZCA/PyBudWxsLCBzZWN0aW9uOiBudWxsLCByZWY6IG51bGwsIGRldjogbnVsbCB9O1xuICBjb25zdCBzZWN0aW9uVGV4dE5vdyA9IHNtcCA/IChzZWN0aW9uTGFiZWwgfHwgc21wLnBhdHRlcm4gfHwgd2luZG93LlNFQ1RJT05fTEFCRUw/LltzbXAuc2VjdGlvbl0gfHwgc21wLnNlY3Rpb24gfHwgJ+KAlCcpIDogJ+KAlCc7XG4gIGlmIChsaXZlSm9iICYmIHNtcCAmJiAhaXNTdG9wcGluZ0Zsb3cpIHByZVN0b3BSZWYuY3VycmVudC5zZWN0aW9uID0gc2VjdGlvblRleHROb3c7XG4gIGNvbnN0IHNlY3Rpb25UZXh0ID0gaXNTdG9wcGluZ0Zsb3cgPyAocHJlU3RvcFJlZi5jdXJyZW50LnNlY3Rpb24gPz8gJ+KAlCcpIDogc2VjdGlvblRleHROb3c7XG4gIGNvbnN0IHRpbWVUZXh0ID0gKGlzRHJpdmluZyAmJiAhcGxhbldhaXRpbmdPbmx5KVxuICAgID8gKHRvdGFsRHVyUyA+IDAgPyBgJHtmbXQoZWxhcHNlZCl9LyR7Zm10KHRvdGFsRHVyUyl9YCA6IGAke2ZtdChlbGFwc2VkKX0v4oCUYClcbiAgICA6ICfigJQnO1xuICBjb25zdCBzdGF0dXNMaW5lID0gW1xuICAgIGDnirbmhYsgJHtzdGF0dXNUZXh0fWAsXG4gICAgYOWMuumWkyAke3NlY3Rpb25UZXh0fWAsXG4gICAgYOe1jOmBjiAke3RpbWVUZXh0fWAsXG4gICAgYOacgOWkp3zlgY/lt658ICR7ZGV2ID8gZGV2Lm1heC50b0ZpeGVkKDIpIDogJ+KAlCd9YCxcbiAgICBgcDk1ICR7ZGV2ID8gZGV2LnA5NS50b0ZpeGVkKDIpIDogJ+KAlCd9YCxcbiAgXS5qb2luKCcg772cICcpO1xuXG4gIC8vIOODnOOCv+ODs+aKvOS4i+OBruefqeW9ou+8iOODmuODgOODq+OBruWbs+OBruaZgumWk+i7uOOAgnN0YXJ0X3MvZW5kX3Mg44Gv44K144Oz44OX44Or44GuIG1vZGVfdGltZV9zID8/IHRfcyDjgajlkIzjgZjou7jvvInjgIJcbiAgLy8g5oq844GX5aeL44KB44GnIDAg4oaSIEJVVFRPTl9QUkVTU0VEX0xFVkVMIOOBq+eri+OBoeOAgeaKvOOBl+OBpuOBhOOCi+mWk+OBr+aoquOBq+S8uOOBs+OAgembouOBl+OBpiAwIOOBq+iQveOBoeOCi+OAguaKvOOBl+OBpuOBhOOCi+acgOS4reOBr+ePvuWcqOaZguWIu+OBvuOBp+S8uOOBsOOBmVxuICBjb25zdCBidXR0b25SZWN0cyA9IChpc0RyaXZpbmcgJiYgbGl2ZUpvYj8uYnV0dG9uX2V2ZW50cyA/IGxpdmVKb2IuYnV0dG9uX2V2ZW50cyA6IFtdKS5tYXAoKGUsIGkpID0+IHtcbiAgICBjb25zdCB4cyA9IHRvWEZ1bGwodG9GcmFjKGUuc3RhcnRfcykpO1xuICAgIGNvbnN0IHhlID0gTWF0aC5tYXgoeHMsIHRvWEZ1bGwodG9GcmFjKGUuZW5kX3MgPz8gbm93UykpKTsgICAvLyDpgIblkJHjgY3jga7nrrHjga/mj4/jgYvjgarjgYTvvIjluYUgMO+8iVxuICAgIGlmICh4ZSA8IFBMIHx8IHhzID4gUEwgKyBQVykgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgeDAgPSBNYXRoLm1heChQTCwgeHMpLCB4MSA9IE1hdGgubWluKFBMICsgUFcsIHhlKTtcbiAgICBjb25zdCB5MCA9IHRvWSgwLCAxMDAsIFBIMiksIHkxID0gdG9ZKEJVVFRPTl9QUkVTU0VEX0xFVkVMLCAxMDAsIFBIMik7XG4gICAgcmV0dXJuIHtcbiAgICAgIGtleTogYCR7ZS5idXR0b259LSR7ZS5zdGFydF9zfS0ke2l9YCwgY29sb3I6IEJVVFRPTl9DT0xPUlNbZS5idXR0b25dID8/IElOS19TT0ZULCBsYWJlbDogQlVUVE9OX0xBQkVMU1tlLmJ1dHRvbl0gPz8gZS5idXR0b24sXG4gICAgICBkOiBgTSR7eHMudG9GaXhlZCgxKX0sJHt5MC50b0ZpeGVkKDEpfSBMJHt4cy50b0ZpeGVkKDEpfSwke3kxLnRvRml4ZWQoMSl9IEwke3hlLnRvRml4ZWQoMSl9LCR7eTEudG9GaXhlZCgxKX0gTCR7eGUudG9GaXhlZCgxKX0sJHt5MC50b0ZpeGVkKDEpfWAsXG4gICAgICBjeDogKHgwICsgeDEpIC8gMiwgdG9wWTogeTEsIGNsaXBMOiB4cyA8IFBMLCBjbGlwUjogeGUgPiBQTCArIFBXLFxuICAgIH07XG4gIH0pLmZpbHRlcihCb29sZWFuKTtcblxuICBjb25zdCByZCA9IHJlYWx0aW1lRGF0YTtcbiAgaWYgKGxpdmVKb2IgJiYgc21wICYmICFpc1N0b3BwaW5nRmxvdykge1xuICAgIGNvbnN0IG9rUmVmID0gdHlwZW9mIHJkPy5yZWZfc3BlZWRfa21oID09PSAnbnVtYmVyJyAmJiB0eXBlb2YgcmQ/LmFjdHVhbF9zcGVlZF9rbWggPT09ICdudW1iZXInO1xuICAgIHByZVN0b3BSZWYuY3VycmVudC5yZWYgPSBva1JlZiA/IHJkLnJlZl9zcGVlZF9rbWggOiBudWxsO1xuICAgIHByZVN0b3BSZWYuY3VycmVudC5kZXYgPSBva1JlZiA/IHJkLmFjdHVhbF9zcGVlZF9rbWggLSByZC5yZWZfc3BlZWRfa21oIDogbnVsbDtcbiAgfVxuXG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBwb3NpdGlvbjogJ3JlbGF0aXZlJywgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA2LCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG5cbiAgICAgIHsvKiDmnqAxOiBzcGVlZCBncmFwaCDigJQg6LuK6YCf44Go44Oa44OA44Or44Gv5ZCM44GY6auY44GVICovfVxuICAgICAgPEJveCBzdHlsZT17eyBwYWRkaW5nOiAnNnB4IDAgMnB4JywgZmxleDogJzEgMSAwJywgbWluSGVpZ2h0OiAwLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nIH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIG1pbkhlaWdodDogMCwgcG9zaXRpb246ICdyZWxhdGl2ZScgfX0+XG4gICAgICAgICAgPEdyYXBoU3ZnIGhlaWdodD17UEgxfSB5TWF4PXttYXhTcGVlZH0gdW5pdD1cIlwiIHVuaXRMYWJlbD1cImttL2hcIj5cbiAgICAgICAgICAgIHtwb2x5bGluZShzcGVlZFJlZl9wdHMsIElOS19TT0ZULCAxLjUsICc0IDMnKX1cbiAgICAgICAgICAgIHtwb2x5bGluZShzcGVlZEFjdF9wdHMsICcjYzg5MjJhJywgMi4yKX1cbiAgICAgICAgICA8L0dyYXBoU3ZnPlxuICAgICAgICAgIHttYXJrZXIocmQuYWN0dWFsX3NwZWVkX2ttaCwgbWF4U3BlZWQsIFBIMSwgJyNjODkyMmEnKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDIwLCBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCwgcGFkZGluZ0xlZnQ6IFBMLCBwYWRkaW5nQm90dG9tOiA0LCBhbGlnbkl0ZW1zOiAnY2VudGVyJyB9fT5cbiAgICAgICAgICB7KHNob3dSZWZMaW5lIHx8IHByZVJlZlByb2ZpbGUubGVuZ3RoID4gMCB8fCByZWZMaW5lUHJvZmlsZS5sZW5ndGggPiAwKSAmJiAoXG4gICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDYgfX0+XG4gICAgICAgICAgICAgIDxzdmcgd2lkdGg9XCIyOFwiIGhlaWdodD1cIjEwXCIgc3R5bGU9e3sgZmxleFNocmluazogMCB9fT5cbiAgICAgICAgICAgICAgICA8bGluZSB4MT1cIjBcIiB5MT1cIjVcIiB4Mj1cIjI4XCIgeTI9XCI1XCIgc3Ryb2tlPXtJTktfU09GVH0gc3Ryb2tlV2lkdGg9XCIxLjVcIiBzdHJva2VEYXNoYXJyYXk9XCI0IDNcIiAvPlxuICAgICAgICAgICAgICA8L3N2Zz5cbiAgICAgICAgICAgICAg5Z+65rqWXG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgKX1cbiAgICAgICAgICA8c3BhbiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDYgfX0+XG4gICAgICAgICAgICA8c3ZnIHdpZHRoPVwiMjhcIiBoZWlnaHQ9XCIxMFwiIHN0eWxlPXt7IGZsZXhTaHJpbms6IDAgfX0+XG4gICAgICAgICAgICAgIDxsaW5lIHgxPVwiMFwiIHkxPVwiNVwiIHgyPVwiMjhcIiB5Mj1cIjVcIiBzdHJva2U9XCIjYzg5MjJhXCIgc3Ryb2tlV2lkdGg9XCIyLjJcIiAvPlxuICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgICAgICDlrp/muKxcbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9Cb3g+XG5cbiAgICAgIHsvKiDmnqAyOiBvcGVuaW5ncyBncmFwaCAqL31cbiAgICAgIDxCb3ggc3R5bGU9e3sgcGFkZGluZzogJzZweCAwIDJweCcsIGZsZXg6ICcxIDEgMCcsIG1pbkhlaWdodDogMCwgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJyB9fT5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAsIHBvc2l0aW9uOiAncmVsYXRpdmUnIH19PlxuICAgICAgICAgIDxHcmFwaFN2ZyBoZWlnaHQ9e1BIMn0geU1heD17MTAwfSB1bml0PVwiJVwiPlxuICAgICAgICAgICAgey8qIOODnOOCv+ODs+OBruW4r+OBr+aPj+eUu+evhOWbsu+8iOe4pui7uOOCiOOCiuWPs++8ieOBp+WIh+OCiuiQveOBqOOBmeOAguW3puerr+OCiOOCiuWJjeOBq+Wni+OBvuOBo+OBn+W4r+OBr+W3puerr+OBi+OCieimi+OBiOOCi+WIhuOBoOOBkeaPj+OBjyAqL31cbiAgICAgICAgICAgIDxkZWZzPjxjbGlwUGF0aCBpZD1cImJ1dHRvbkJhbmRDbGlwXCI+PHJlY3QgeD17UEx9IHk9ezB9IHdpZHRoPXtQV30gaGVpZ2h0PXtQSDJ9IC8+PC9jbGlwUGF0aD48L2RlZnM+XG4gICAgICAgICAgICA8ZyBjbGlwUGF0aD1cInVybCgjYnV0dG9uQmFuZENsaXApXCI+XG4gICAgICAgICAgICAgIHtidXR0b25SZWN0cy5tYXAociA9PiAoXG4gICAgICAgICAgICAgICAgPHBhdGgga2V5PXtyLmtleX0gZD17ci5kfSBmaWxsPXtyLmNvbG9yfSBmaWxsT3BhY2l0eT1cIjAuMjhcIiBzdHJva2U9e3IuY29sb3J9IHN0cm9rZVdpZHRoPVwiMS41XCIgc3Ryb2tlTGluZWpvaW49XCJyb3VuZFwiIC8+XG4gICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgPC9nPlxuICAgICAgICAgICAge3BvbHlsaW5lKGFjY2VsUHRzLCAnIzc4YzhmMCcsIDIuMil9XG4gICAgICAgICAgICB7cG9seWxpbmUoYnJha2VQdHMsICcjZjA3MDcwJywgMi4yKX1cbiAgICAgICAgICA8L0dyYXBoU3ZnPlxuICAgICAgICAgIHtidXR0b25SZWN0cy5tYXAociA9PiAoXG4gICAgICAgICAgICA8c3BhbiBrZXk9e2Ake3Iua2V5fS1sYH0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgLy8g5biv44GM5o+P55S756+E5Zuy44Gu56uv44Gn5YiH44KM44Gm44GE44KL44Go44GN44Gv44CB44Op44OZ44Or44KS56+E5Zuy44Gu5YaF5YG044Gr5a+E44Gb44KL77yI57im6Lu444Gu55uu55ub44KK44Gr6YeN44Gt44Gq44GE77yJXG4gICAgICAgICAgICAgIHBvc2l0aW9uOiAnYWJzb2x1dGUnLCB0b3A6IGAkeyhyLnRvcFkgLyBQSDIpICogMTAwfSVgLFxuICAgICAgICAgICAgICBsZWZ0OiBgJHsoKHIuY2xpcEwgPyBQTCArIDIgOiByLmNsaXBSID8gUEwgKyBQVyAtIDIgOiByLmN4KSAvIFZXKSAqIDEwMH0lYCxcbiAgICAgICAgICAgICAgdHJhbnNmb3JtOiBgdHJhbnNsYXRlKCR7ci5jbGlwTCA/ICcwJyA6IHIuY2xpcFIgPyAnLTEwMCUnIDogJy01MCUnfSwgLTEwNSUpYCwgZm9udFNpemU6IDExLCBsaW5lSGVpZ2h0OiAxLCBjb2xvcjogci5jb2xvcixcbiAgICAgICAgICAgICAgZm9udFdlaWdodDogNzAwLCB3aGl0ZVNwYWNlOiAnbm93cmFwJywgcG9pbnRlckV2ZW50czogJ25vbmUnLFxuICAgICAgICAgICAgfX0+e3IubGFiZWx9PC9zcGFuPlxuICAgICAgICAgICkpfVxuICAgICAgICAgIHttYXJrZXIocmQuYWNjZWxfb3BlbmluZywgMTAwLCBQSDIsICcjNzhjOGYwJyl9XG4gICAgICAgICAge21hcmtlcihyZC5icmFrZV9vcGVuaW5nLCAxMDAsIFBIMiwgJyNmMDcwNzAnKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIHsvKiDlhbHpgJrmmYLplpPou7jjg6njg5njg6vvvIg156eS44GU44Go77yJ44CC55uu55ub44KK44Gu57ea44GvIFNWR+OAgeaVsOWtl+OBr+S8uOOBs+OBquOBhOOCiOOBhiBIVE1MIOOBp+mHjeOBreOCiyAqL31cbiAgICAgICAgeygoKSA9PiB7XG4gICAgICAgICAgY29uc3QgZmlyc3QgPSBNYXRoLm1heCgwLCBNYXRoLmNlaWwod2luZG93U3RhcnRTIC8gNSkgKiA1KTtcbiAgICAgICAgICBjb25zdCB0aWNrcyA9IFtdO1xuICAgICAgICAgIGZvciAobGV0IHQgPSBmaXJzdDsgdCA8PSB3aW5kb3dFbmRTOyB0ICs9IDUpIHRpY2tzLnB1c2goeyB0LCB4OiB0b1hGdWxsKCh0IC0gd2luZG93U3RhcnRTKSAvIFdJTkRPV19TKSB9KTtcbiAgICAgICAgICBjb25zdCBwY3QgPSB4ID0+IGAkeyh4IC8gVlcpICogMTAwfSVgO1xuICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAncmVsYXRpdmUnLCBoZWlnaHQ6IDE4IH19PlxuICAgICAgICAgICAgICA8c3ZnIHZpZXdCb3g9e2AwIDAgJHtWV30gMThgfSB3aWR0aD1cIjEwMCVcIiBoZWlnaHQ9XCIxOFwiIHByZXNlcnZlQXNwZWN0UmF0aW89XCJub25lXCIgc3R5bGU9e3sgZGlzcGxheTogJ2Jsb2NrJyB9fT5cbiAgICAgICAgICAgICAgICA8bGluZSB4MT17UEx9IHkxPXswfSB4Mj17UEwgKyBQV30geTI9ezB9IHN0cm9rZT17SEFUQ0h9IHN0cm9rZVdpZHRoPVwiMC41XCIgLz5cbiAgICAgICAgICAgICAgICB7dGlja3MubWFwKCh7IHQsIHggfSkgPT4gKFxuICAgICAgICAgICAgICAgICAgPGxpbmUga2V5PXt0fSB4MT17eH0geTE9ezB9IHgyPXt4fSB5Mj17NH0gc3Ryb2tlPXtIQVRDSH0gc3Ryb2tlV2lkdGg9XCIxXCIgLz5cbiAgICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgICAgICAgIHt0aWNrcy5tYXAoKHsgdCwgeCB9KSA9PiAoXG4gICAgICAgICAgICAgICAgPHNwYW4ga2V5PXt0fSBzdHlsZT17eyBwb3NpdGlvbjogJ2Fic29sdXRlJywgdG9wOiA1LCBsZWZ0OiBwY3QoeCksIHRyYW5zZm9ybTogJ3RyYW5zbGF0ZVgoLTUwJSknLCBmb250U2l6ZTogMTEsIGxpbmVIZWlnaHQ6IDEsIGNvbG9yOiBJTktfU09GVCwgcG9pbnRlckV2ZW50czogJ25vbmUnIH19Pnt0fTwvc3Bhbj5cbiAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCB0b3A6IDUsIGxlZnQ6IHBjdChQTCArIFBXICsgOCksIGZvbnRTaXplOiAxMSwgbGluZUhlaWdodDogMSwgY29sb3I6IElOS19TT0ZULCBwb2ludGVyRXZlbnRzOiAnbm9uZScgfX0+czwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICk7XG4gICAgICAgIH0pKCl9XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDIwLCBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCwgcGFkZGluZ0xlZnQ6IFBMLCBwYWRkaW5nQm90dG9tOiA0LCBhbGlnbkl0ZW1zOiAnY2VudGVyJyB9fT5cbiAgICAgICAgICA8c3BhbiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDYgfX0+XG4gICAgICAgICAgICA8c3ZnIHdpZHRoPVwiMjhcIiBoZWlnaHQ9XCIxMFwiIHN0eWxlPXt7IGZsZXhTaHJpbms6IDAgfX0+XG4gICAgICAgICAgICAgIDxsaW5lIHgxPVwiMFwiIHkxPVwiNVwiIHgyPVwiMjhcIiB5Mj1cIjVcIiBzdHJva2U9XCIjZjA3MDcwXCIgc3Ryb2tlV2lkdGg9XCIyLjJcIiAvPlxuICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgICAgICDjg5bjg6zjg7zjgq1cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiA2IH19PlxuICAgICAgICAgICAgPHN2ZyB3aWR0aD1cIjI4XCIgaGVpZ2h0PVwiMTBcIiBzdHlsZT17eyBmbGV4U2hyaW5rOiAwIH19PlxuICAgICAgICAgICAgICA8bGluZSB4MT1cIjBcIiB5MT1cIjVcIiB4Mj1cIjI4XCIgeTI9XCI1XCIgc3Ryb2tlPVwiIzc4YzhmMFwiIHN0cm9rZVdpZHRoPVwiMi4yXCIgLz5cbiAgICAgICAgICAgIDwvc3ZnPlxuICAgICAgICAgICAg44Ki44Kv44K744OrXG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIHtbJ3N0YXJ0JywgJ1AnLCAnTicsICdEJ10ubWFwKGsgPT4gKFxuICAgICAgICAgICAgPHNwYW4ga2V5PXtrfSBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDYgfX0+XG4gICAgICAgICAgICAgIDxzdmcgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjEwXCIgc3R5bGU9e3sgZmxleFNocmluazogMCB9fT5cbiAgICAgICAgICAgICAgICA8cmVjdCB4PVwiMVwiIHk9XCIxXCIgd2lkdGg9XCIxMlwiIGhlaWdodD1cIjhcIiBmaWxsPXtCVVRUT05fQ09MT1JTW2tdfSBmaWxsT3BhY2l0eT1cIjAuNFwiIHN0cm9rZT17QlVUVE9OX0NPTE9SU1trXX0gc3Ryb2tlV2lkdGg9XCIxLjJcIiAvPlxuICAgICAgICAgICAgICA8L3N2Zz5cbiAgICAgICAgICAgICAge0JVVFRPTl9MQUJFTFNba119XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgKSl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9Cb3g+XG5cbiAgICAgIHsvKiDmnqAzOiDpgLLmjZfvvIjpq5jjgZUgMC4177yJ4oCUIOODouODvOODie+8iOOCt+ODvOOCseODs+OCueOBruODouODvOODieOBruauteOCgu+8iTog5YWo5L2T6YCy5o2X44Gu5Zuz44CC5Zuz44GM54Sh44GE44Go44GNOiDmrrXpmo7ooajnpLrjg7vntZDmnpzvvIhyZXN1bHRQYW5lbO+8iVxuICAgICAgICAgIOOAkOWbuuWumuODq+ODvOODq+OAkeWbs+OBr+OAjOi1sOihjOODouODvOODieOAjeOBrueUu+mdouOBqOWQjOOBmOOBq+aPj+OBj++8iOW5heOBhOOBo+OBseOBhOODu+e4puOBryBmaWdNYXhTcGVlZOODu+aoquOBq+S9leOCguS4puOBueOBquOBhO+8ieOAglxuICAgICAgICAgIOWbs+OCkuWHuuOBl+OBpuOBhOOCi+mWk+OBryByZXN1bHRQYW5lbCDjgpLkuKbjgbnjgarjgYTjgILjgrfjg7zjgrHjg7Pjgrnjga7pgLLjgb/lhbflkIjjga/mnqAz44Gn44Gv44Gq44GP55S76Z2i5LiK44Gu6KaL5Ye644GX6KGM44Gr5Ye644GZ77yIQXV0b0RyaXZlU2NyZWVu77yJ44CCXG4gICAgICAgICAg44K344O844Kx44Oz44K544Gn5Zuz44Gu5bmF44GM57iu44KA44O75b2i44GM5aSJ44KP44KL5LiN5YW35ZCI44KSIDMg5Zue55u044GX44Gm44GE44KL77yIMjAyNi0xMS0yMO+8ieOAguWkieOBiOOCi+OBqOOBjeOBryBDTEFVREUubWQg44Gu44CM44OV44Ot44Oz44OI44Ko44Oz44OJ44CN56+A44KS6Kqt44KA44GT44GoICovfVxuICAgICAgPEJveCBzdHlsZT17eyBwYWRkaW5nOiAnNHB4IDEwcHgnLCBmbGV4OiAnMC41IDEgMCcsIG1pbkhlaWdodDogMCwgbWluV2lkdGg6IDAsIGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxMiB9fT5cbiAgICAgICAge2ZpZ1NlZ3MubGVuZ3RoID4gMCA/IChcbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6ICcxIDEgMTAwJScsIG1pbldpZHRoOiAwLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nIH19PlxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG4gICAgICAgICAgICAgIDxzdmcgdmlld0JveD17YDAgMCAke1ZXfSAke1BIM31gfSB3aWR0aD1cIjEwMCVcIiBoZWlnaHQ9XCIxMDAlXCIgcHJlc2VydmVBc3BlY3RSYXRpbz1cIm5vbmVcIiBzdHlsZT17eyBkaXNwbGF5OiAnYmxvY2snIH19PlxuICAgICAgICAgICAgICAgIDxsaW5lIHgxPXtQTH0geTE9e1BIMyAtIEczX1BBRF9CfSB4Mj17UEwgKyBQV30geTI9e1BIMyAtIEczX1BBRF9CfSBzdHJva2U9e0hBVENIfSBzdHJva2VXaWR0aD1cIjAuOFwiIC8+XG4gICAgICAgICAgICAgICAge3Byb2ZpbGVTZWdzLm1hcCgocHRzLCBzaSkgPT4ge1xuICAgICAgICAgICAgICAgICAgY29uc3QgZCA9IHB0cy5tYXAoKHAsIGkpID0+IGAke2kgPT09IDAgPyAnTScgOiAnTCd9JHtwLngudG9GaXhlZCgxKX0sJHtwLnkudG9GaXhlZCgxKX1gKS5qb2luKCcgJyk7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gPHBhdGgga2V5PXtzaX0gZD17ZH0gZmlsbD1cIm5vbmVcIiBzdHJva2U9e0lOS19TT0ZUfSBzdHJva2VXaWR0aD1cIjEuNVwiIHN0cm9rZURhc2hhcnJheT1cIjQgM1wiIC8+O1xuICAgICAgICAgICAgICAgIH0pfVxuICAgICAgICAgICAgICAgIHtpc0RyaXZpbmcgJiYgZmlnVG90YWxTID4gMCAmJiAoXG4gICAgICAgICAgICAgICAgICA8bGluZSB4MT17bWFya2VyWH0geTE9ezR9IHgyPXttYXJrZXJYfSB5Mj17UEgzIC0gNH0gc3Ryb2tlPVwiI2YwNzA3MFwiIHN0cm9rZVdpZHRoPVwiMlwiIC8+XG4gICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKSA6IHJlc3VsdFBhbmVsID8gKFxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZmxleDogJzEgMSAxMDAlJywgbWluV2lkdGg6IDAsIG1pbkhlaWdodDogMCwgb3ZlcmZsb3dZOiAnYXV0bycsIGZvbnRTaXplOiAxMyB9fT5cbiAgICAgICAgICAgIHtyZXN1bHRQYW5lbH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKSA6IDxkaXYgc3R5bGU9e3sgZmxleDogMSB9fSAvPn1cbiAgICAgIDwvQm94PlxuXG4gICAgICB7Lyog5p6gNDog5oOF5aCxMeihjO+8iOmrmOOBlSAwLjXvvInigJQg5bemOiDlrp/ou4rpgJ/jg7vplovluqYgfCDkuK06IOeKtuaFi+OBriAxIOihjCB8IOWPszog44Oc44K/44OzICovfVxuICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAnMC41IDEgMCcsIG1pbkhlaWdodDogMCwgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDgsIGFsaWduSXRlbXM6ICdzdHJldGNoJywgb3ZlcmZsb3c6ICdoaWRkZW4nIH19PlxuICAgICAgICA8Qm94IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA4LCBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLCBwYWRkaW5nOiAnMnB4IDhweCcsIG1pbkhlaWdodDogMCwgZmxleFNocmluazogMCB9fT5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2Jhc2VsaW5lJywgZ2FwOiA2LCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZULCBsZXR0ZXJTcGFjaW5nOiAxIH19PuWun+i7iumAnzwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGZvbnRTaXplOiAnY2xhbXAoMjJweCwgMy42dmgsIDM2cHgpJywgZm9udFdlaWdodDogNzAwLCBsaW5lSGVpZ2h0OiAxLCBmb250RmFtaWx5OiAnaW5oZXJpdCcgfX0+XG4gICAgICAgICAgICAgIDxGaXhlZFdpZHRoVGV4dCBzYW1wbGU9XCI4ODguOFwiIGFsaWduPVwiZW5kXCI+XG4gICAgICAgICAgICAgICAgeyh0eXBlb2YgcmQuYWN0dWFsX3NwZWVkX2ttaCA9PT0gJ251bWJlcicgPyByZC5hY3R1YWxfc3BlZWRfa21oIDogMCkudG9GaXhlZCgxKX1cbiAgICAgICAgICAgICAgPC9GaXhlZFdpZHRoVGV4dD5cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZUIH19PmttL2g8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCwgd2hpdGVTcGFjZTogJ25vd3JhcCcsIGxpbmVIZWlnaHQ6IDEuNSB9fT5cbiAgICAgICAgICAgIHtzaG93RGV2TGluZSAmJiAoXG4gICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgPEZpeGVkV2lkdGhUZXh0IHNhbXBsZT1cIuWfuua6liA4ODguOCAvIOWBj+W3riAtODguODhcIj5cbiAgICAgICAgICAgICAgICAgIHtpc1N0b3BwaW5nRmxvd1xuICAgICAgICAgICAgICAgICAgICA/IChwcmVTdG9wUmVmLmN1cnJlbnQucmVmICE9IG51bGxcbiAgICAgICAgICAgICAgICAgICAgICAgID8gYOWfuua6liAke3ByZVN0b3BSZWYuY3VycmVudC5yZWYudG9GaXhlZCgxKX0gLyDlgY/lt64gJHtwcmVTdG9wUmVmLmN1cnJlbnQuZGV2LnRvRml4ZWQoMil9YFxuICAgICAgICAgICAgICAgICAgICAgICAgOiAn5Z+65rqWIOKAlCAvIOWBj+W3riDigJQnKVxuICAgICAgICAgICAgICAgICAgICA6IChyZC5yZWZfc3BlZWRfa21oID8/IG51bGwpICE9PSBudWxsXG4gICAgICAgICAgICAgICAgICAgID8gYOWfuua6liAke3JkLnJlZl9zcGVlZF9rbWgudG9GaXhlZCgxKX0gLyDlgY/lt64gJHsocmQuYWN0dWFsX3NwZWVkX2ttaCAtIHJkLnJlZl9zcGVlZF9rbWgpLnRvRml4ZWQoMil9YFxuICAgICAgICAgICAgICAgICAgICA6ICfln7rmupYg4oCUIC8g5YGP5beuIOKAlCd9XG4gICAgICAgICAgICAgICAgPC9GaXhlZFdpZHRoVGV4dD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApfVxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPEZpeGVkV2lkdGhUZXh0IHNhbXBsZT1cIuOCouOCr+OCu+ODqyAxMDAuMCUgLyDjg5bjg6zjg7zjgq0gMTAwLjAlXCI+XG4gICAgICAgICAgICAgICAge2DjgqLjgq/jgrvjg6sgJHtyZC5hY2NlbF9vcGVuaW5nLnRvRml4ZWQoMSl9JSAvIOODluODrOODvOOCrSAke3JkLmJyYWtlX29wZW5pbmcudG9GaXhlZCgxKX0lYH1cbiAgICAgICAgICAgICAgPC9GaXhlZFdpZHRoVGV4dD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L0JveD5cbiAgICAgICAgPEJveCBzdHlsZT17eyBmbGV4OiAxLCBtaW5XaWR0aDogMCwgbWluSGVpZ2h0OiAwLCBwYWRkaW5nOiAnMnB4IDEycHgnLCBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInIH19PlxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgbWluV2lkdGg6IDAsIGZvbnRTaXplOiAnY2xhbXAoMTBweCwgMS40dmgsIDE1cHgpJywgd2hpdGVTcGFjZTogJ25vd3JhcCcsIG92ZXJmbG93OiAnaGlkZGVuJywgdGV4dE92ZXJmbG93OiAnZWxsaXBzaXMnLCBjb2xvcjogSU5LIH19PlxuICAgICAgICAgICAge3N0YXR1c0xpbmV9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvQm94PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ3JvdycsIGdhcDogOCwgZmxleDogJzAgMCBjbGFtcCgyNTBweCwgMjIlLCA0MjBweCknLCBtaW5IZWlnaHQ6IDAgfX0+XG4gICAgICAgICAge2J1c3kgPyAoXG4gICAgICAgICAgICA8PlxuICAgICAgICAgICAgICB7Y2FuUGF1c2UgJiYgKFxuICAgICAgICAgICAgICAgIDxCdG4gYmlnIHN0eWxlPXt7IGZsZXg6IDEsIHBhZGRpbmc6ICc0cHggMTBweCcsIGJvcmRlckNvbG9yOiAnI2I4OTAzMCcsIGNvbG9yOiAnI2YwYzg0YScgfX0gZGlzYWJsZWQ9eyEhbGl2ZUpvYj8uc3RvcF9yZXF1ZXN0ZWR9IG9uQ2xpY2s9e2hhbmRsZVBhdXNlVG9nZ2xlfT5cbiAgICAgICAgICAgICAgICAgIHtsaXZlSm9iPy5wYXVzZWQgPyAn5YaN6ZaLJyA6ICfkuIDmmYLlgZzmraInfVxuICAgICAgICAgICAgICAgIDwvQnRuPlxuICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICA8QnRuIGRhbmdlciBiaWcgc3R5bGU9e3sgZmxleDogMSwgcGFkZGluZzogJzRweCAxMHB4JyB9fSBkaXNhYmxlZD17ISFsaXZlSm9iPy5zdG9wX3JlcXVlc3RlZH0gb25DbGljaz17KCkgPT4gc2V0Q29uZmlybVN0b3AodHJ1ZSl9PlxuICAgICAgICAgICAgICAgIHtsaXZlSm9iPy5zdG9wX3JlcXVlc3RlZCA/ICfntYLkuoblh6bnkIbkuK0nIDogc3RvcExhYmVsfVxuICAgICAgICAgICAgICA8L0J0bj5cbiAgICAgICAgICAgIDwvPlxuICAgICAgICAgICkgOiBvdGhlckpvYiA/IChcbiAgICAgICAgICAgIDxCdG4gYmlnIGRpc2FibGVkIHN0eWxlPXt7IGZsZXg6IDEsIHBhZGRpbmc6ICc0cHggMTBweCcgfX0+5LuW44Gu44K444On44OW44GM5a6f6KGM5LitPC9CdG4+XG4gICAgICAgICAgKSA6IHByZXBPd25lZCA/IChcbiAgICAgICAgICAgIDxCdG4ga2V5PVwicHJlcGFyaW5nXCIgYmlnIGRpc2FibGVkIHN0eWxlPXt7IGZsZXg6IDEsIHBhZGRpbmc6ICc0cHggMTBweCcgfX0+5rqW5YKZ5Lit4oCmPC9CdG4+XG4gICAgICAgICAgKSA6IG90aGVyUHJlcCA/IChcbiAgICAgICAgICAgIDxCdG4gYmlnIGRpc2FibGVkIHN0eWxlPXt7IGZsZXg6IDEsIHBhZGRpbmc6ICc0cHggMTBweCcgfX0+5rqW5YKZ5Lit44Gn44GZPC9CdG4+XG4gICAgICAgICAgKSA6IG5vdEluaXRpYWxpemVkID8gKFxuICAgICAgICAgICAgPD5cbiAgICAgICAgICAgICAgPEJ0biBiaWcgZGlzYWJsZWQgc3R5bGU9e3sgZmxleDogMSwgcGFkZGluZzogJzRweCAxMHB4JyB9fT7plovlp4s8L0J0bj5cbiAgICAgICAgICAgICAgPEJ0biBiaWcgcHJpbWFyeSBzdHlsZT17eyBmbGV4OiAxLCBwYWRkaW5nOiAnNHB4IDEwcHgnIH19IG9uQ2xpY2s9eygpID0+IHNldE5hdignaW5pdCcpfT7liJ3mnJ/ljJbjg5rjg7zjgrjjgbg8L0J0bj5cbiAgICAgICAgICAgIDwvPlxuICAgICAgICAgICkgOiBzdGFydERpc2FibGVkUmVhc29uID8gKFxuICAgICAgICAgICAgPEJ0biBiaWcgZGlzYWJsZWQgc3R5bGU9e3sgZmxleDogMSwgcGFkZGluZzogJzRweCAxMHB4JyB9fT7plovlp4vvvIjmupblgpnkuK3vvIk8L0J0bj5cbiAgICAgICAgICApIDogcm9ib3RTdGF0ZSAhPT0gJ1JFQURZJyA/IChcbiAgICAgICAgICAgIC8vIFJFQURZ77yI5b6F5qmf77yJ5Lul5aSW44Gn44CM6ZaL5aeL44CN44GZ44KL44GoIDQwOSDjgavjgarjgovjgZ/jgoHmirzjgZvjgarjgY/jgZnjgovvvIjpnZ7luLjlgZzmraLkuK3jga/nlLvpnaLjgYzliKXjgavjgarjgovvvIlcbiAgICAgICAgICAgIDxCdG4gYmlnIGRpc2FibGVkIHN0eWxlPXt7IGZsZXg6IDEsIHBhZGRpbmc6ICc0cHggMTBweCcgfX0+6ZaL5aeL44Gn44GN44G+44Gb44KT77yIe3JvYm90U3RhdGV977yJPC9CdG4+XG4gICAgICAgICAgKSA6IChcbiAgICAgICAgICAgIDxCdG4ga2V5PVwic3RhcnRcIiBiaWcgc3R5bGU9e3sgZmxleDogMSwgcGFkZGluZzogJzRweCAxMHB4JywgYm9yZGVyQ29sb3I6ICcjM2M4YzNjJywgYmFja2dyb3VuZDogJyMwZTIyMGUnLCBjb2xvcjogJyM2OGQ0NjgnIH19IG9uQ2xpY2s9e2hhbmRsZVN0YXJ0fT7plovlp4s8L0J0bj5cbiAgICAgICAgICApfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICB7Y29uZmlybVN0b3AgJiYgUmVhY3QuY3JlYXRlRWxlbWVudCh3aW5kb3cuQ29uZmlybVN0b3BQb3B1cCwge1xuICAgICAgICBtZXNzYWdlOiBjb25maXJtU3RvcE1lc3NhZ2UsXG4gICAgICAgIG9uWWVzOiBoYW5kbGVTdG9wLFxuICAgICAgICBvbk5vOiAoKSA9PiBzZXRDb25maXJtU3RvcChmYWxzZSksXG4gICAgICB9KX1cblxuICAgICAge2NvbmZpcm1TdGFydCAmJiAhcHJlcGFyZUJvZHkgJiYgUmVhY3QuY3JlYXRlRWxlbWVudCh3aW5kb3cuQ29uZmlybVN0b3BQb3B1cCwge1xuICAgICAgICBtZXNzYWdlOiBjb25maXJtU3RhcnRNZXNzYWdlLFxuICAgICAgICBvblllczogaGFuZGxlQ29uZmlybVN0YXJ0WWVzLFxuICAgICAgICBvbk5vOiAoKSA9PiBzZXRDb25maXJtU3RhcnQoZmFsc2UpLFxuICAgICAgfSl9XG5cbiAgICAgIHtwcmVwUmVhZHkgJiYgIXN0YXJ0aW5nR28gJiYgKFxuICAgICAgICA8UHJlcGFyZUNvbmZpcm1Qb3B1cCBtZXNzYWdlPXtjb25maXJtU3RhcnRNZXNzYWdlfVxuICAgICAgICAgIG9uWWVzPXtoYW5kbGVDb25maXJtU3RhcnRZZXN9IG9uTm89e2hhbmRsZUNvbmZpcm1TdGFydE5vfSAvPlxuICAgICAgKX1cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g57WC44KP44Gj44Gf44K344O844Kx44Oz44K577yIR0VUIC9hcGkvdjEvZHJpdmUvc3RhdHVzIOOBriBsYXN0X3NlcXVlbmNl77yJ44CC5a6f6KGM5Lit44Gu44K344O844Kx44Oz44K544GM57WC44KP44Gj44Gf556s6ZaT44Gr5Y+W44KK44Gr6KGM44GPXG5mdW5jdGlvbiB1c2VMYXN0U2VxdWVuY2UobGl2ZVNlcSkge1xuICBjb25zdCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QsIHVzZVJlZiB9ID0gUmVhY3Q7XG4gIGNvbnN0IFtsYXN0LCBzZXRMYXN0XSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBwcmV2UmVmID0gdXNlUmVmKG51bGwpO1xuICBhc3luYyBmdW5jdGlvbiBsb2FkKCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaCgnL2FwaS92MS9kcml2ZS9zdGF0dXMnKTtcbiAgICAgIGlmIChyZXMub2spIHsgY29uc3QgaiA9IGF3YWl0IHJlcy5qc29uKCk7IHNldExhc3Qoai5sYXN0X3NlcXVlbmNlID8/IG51bGwpOyB9XG4gICAgfSBjYXRjaCAoZSkgeyAvKiDmrKHjga7mqZ/kvJrjgasgKi8gfVxuICB9XG4gIHVzZUVmZmVjdCgoKSA9PiB7IGxvYWQoKTsgfSwgW10pO1xuICBjb25zdCBsaXZlS2V5ID0gbGl2ZVNlcT8uc3RhdGUgPT09ICdydW5uaW5nJyA/IGxpdmVTZXEuc2VxdWVuY2VfaWQgKyBsaXZlU2VxLnN0YXJ0ZWRfYXQgOiBudWxsO1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmIChwcmV2UmVmLmN1cnJlbnQgJiYgIWxpdmVLZXkpIHsgbG9hZCgpOyBzZXRUaW1lb3V0KGxvYWQsIDgwMCk7IHNldFRpbWVvdXQobG9hZCwgMjUwMCk7IH1cbiAgICBwcmV2UmVmLmN1cnJlbnQgPSBsaXZlS2V5O1xuICB9LCBbbGl2ZUtleV0pO1xuICByZXR1cm4gbGFzdDtcbn1cblxuY29uc3QgU0VRX1NUQVRFX0lORk8gPSB7XG4gIGNvbXBsZXRlZDogeyBsZXZlbDogJ29rJywgbGFiZWw6ICflrozkuobjgZfjgb7jgZfjgZ8nIH0sXG4gIHN0b3BwZWQ6IHsgbGV2ZWw6ICd3YXJuJywgbGFiZWw6ICflgZzmraLjgZfjgb7jgZfjgZ8nIH0sXG4gIGVycm9yOiB7IGxldmVsOiAnbmcnLCBsYWJlbDogJ+mAlOS4reOBp+atouOBvuOCiuOBvuOBl+OBnycgfSxcbiAgZW1lcmdlbmN5OiB7IGxldmVsOiAnbmcnLCBsYWJlbDogJ+mdnuW4uOWBnOatouOBp+atouOBvuOCiuOBvuOBl+OBnycgfSxcbn07XG5jb25zdCBTRVFfVElOVCA9IHtcbiAgb2s6ICAgeyBmZzogJyM2OGQ0NjgnLCBiZzogJyMwZTIyMGUnLCBib3JkZXI6ICcjMmE2YzJhJyB9LFxuICB3YXJuOiB7IGZnOiAnI2YwYzg0YScsIGJnOiAnIzIyMWMwOCcsIGJvcmRlcjogJyNiODkwMzAnIH0sXG4gIG5nOiAgIHsgZmc6ICcjZjA3MDcwJywgYmc6ICcjMjIwZTBlJywgYm9yZGVyOiAnIzk0MzAzMCcgfSxcbn07XG5cbi8vIOOCt+ODvOOCseODs+OCueOBrumAsuOBv+WFt+WQiO+8iOOAjOS9leauteebri/lhajkvZPjg7vkvZXlm57nm67jgI3vvInjgIJzZXEg44GvIGpvYl9tYW5hZ2VyLlNlcXVlbmNlUnVuLnRvX2RpY3RcbmZ1bmN0aW9uIFNlcXVlbmNlUHJvZ3Jlc3MoeyBzZXEsIGlubGluZSA9IGZhbHNlIH0pIHtcbiAgY29uc3QgeyBJTkssIElOS19TT0ZUIH0gPSB3aW5kb3c7XG4gIGNvbnN0IGtpbmQgPSBzZXEua2luZCA9PT0gJ3NjaGVkdWxlJyA/ICfjgrnjgrHjgrjjg6Xjg7zjg6snIDogJ+i1sOihjOODouODvOODiSc7XG4gIGNvbnN0IFRhZyA9IGlubGluZSA/ICdzcGFuJyA6ICdkaXYnO1xuICByZXR1cm4gKFxuICAgIDxUYWcgc3R5bGU9e3sgZm9udFNpemU6IDEyLCBjb2xvcjogSU5LX1NPRlQsIGxpbmVIZWlnaHQ6IDEuNSB9fT5cbiAgICAgIDxiIHN0eWxlPXt7IGNvbG9yOiBJTksgfX0+44K344O844Kx44Oz44K544CMe3NlcS5uYW1lfeOAjTwvYj5cbiAgICAgIHsn44CAJ33lhajkvZMgPGIgc3R5bGU9e3sgY29sb3I6IElOSyB9fT57c2VxLmN5Y2xlfS97c2VxLmN5Y2xlc308L2I+IOWRqOebrlxuICAgICAgeyfjgIAnfTxiIHN0eWxlPXt7IGNvbG9yOiBJTksgfX0+e3NlcS5zdGVwX25vfS97c2VxLnN0ZXBzX3RvdGFsfTwvYj4g5q6155uu77yIe2tpbmR944CMe3NlcS5yZWZfbmFtZX3jgI17c2VxLnN0ZXBfcmVwZWF0fS97c2VxLnN0ZXBfcmVwZWF0c30g5Zue55uu77yJXG4gICAgICB7J+OAgCd96YCa566XIDxiIHN0eWxlPXt7IGNvbG9yOiBJTksgfX0+e3NlcS5ydW5fbm99L3tzZXEucnVuc190b3RhbH08L2I+IOWbnlxuICAgIDwvVGFnPlxuICApO1xufVxuXG5mdW5jdGlvbiBTZXF1ZW5jZVJlc3VsdEJhbm5lcih7IHNlcSwgb25EaXNtaXNzLCBvbkxvZ3MgfSkge1xuICBjb25zdCB7IElOSywgSU5LX1NPRlQsIEJ0biB9ID0gd2luZG93O1xuICBjb25zdCBpbmZvID0gU0VRX1NUQVRFX0lORk9bc2VxLnN0YXRlXSA/PyB7IGxldmVsOiAnbmcnLCBsYWJlbDogc2VxLnN0YXRlIH07XG4gIGNvbnN0IHQgPSBTRVFfVElOVFtpbmZvLmxldmVsXTtcbiAgY29uc3QgZG9uZSA9IChzZXEucmVzdWx0cyB8fCBbXSkuZmlsdGVyKHIgPT4gci5maW5hbF9zdGF0dXMgPT09ICdjb21wbGV0ZWQnKS5sZW5ndGg7XG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBib3JkZXI6IGAxLjNweCBzb2xpZCAke3QuYm9yZGVyfWAsIGJhY2tncm91bmQ6IHQuYmcsIGJvcmRlclJhZGl1czogNCwgcGFkZGluZzogJzRweCAxMHB4JywgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDEwLCBhbGlnbkl0ZW1zOiAnZmxleC1zdGFydCcgfX0+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIG1pbldpZHRoOiAwLCBmb250U2l6ZTogMTIuNSwgbGluZUhlaWdodDogMS41IH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGNvbG9yOiB0LmZnLCBmb250V2VpZ2h0OiA3MDAgfX0+44K344O844Kx44Oz44K544CMe3NlcS5uYW1lfeOAjToge2luZm8ubGFiZWx977yIe2RvbmV9L3tzZXEucnVuc190b3RhbH0g5Zue44GM5a6M5LqG77yJPC9kaXY+XG4gICAgICAgIHtzZXEubWVzc2FnZSAmJiA8ZGl2IHN0eWxlPXt7IGNvbG9yOiBJTksgfX0+e3NlcS5tZXNzYWdlfTwvZGl2Pn1cbiAgICAgICAge2luZm8ubGV2ZWwgIT09ICdvaycgJiYgPGRpdiBzdHlsZT17eyBjb2xvcjogSU5LX1NPRlQgfX0+5qyh44Gr44GZ44KL44GT44GoOiDljp/lm6DjgpLpgLLooYzjga7jg6Hjg4Pjgrvjg7zjgrjvvIjjg63jgrDnlLvpnaLvvInjgafnorroqo3jgZfjgIHlv4XopoHjgarjgonmnIDliJ3jgYvjgonjgoTjgornm7TjgZfjgabjgY/jgaDjgZXjgYTvvIjmrovjgorjga7mrrXjga/otbDjgaPjgabjgYTjgb7jgZvjgpPvvInjgII8L2Rpdj59XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDYsIGZsZXhTaHJpbms6IDAgfX0+XG4gICAgICAgIHtvbkxvZ3MgJiYgPEJ0biBvbkNsaWNrPXtvbkxvZ3N9PuODreOCsOOBuDwvQnRuPn1cbiAgICAgICAge29uRGlzbWlzcyAmJiA8QnRuIGdob3N0IG9uQ2xpY2s9e29uRGlzbWlzc30+6ZaJ44GY44KLPC9CdG4+fVxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOiHquWLlemBi+i7ou+8iFJQRCBELTE177yJOiDotbDooYzjg6Ljg7zjg4njg7vjgr/jgqTjg6DjgrnjgrHjgrjjg6Xjg7zjg6vjg7vjgrfjg7zjgrHjg7PjgrnjgpLpgbjjgpPjgafplovlp4vjgILjg5fjg6njg7Pjg7vkuIDmmYLlgZzmraLjga/nhKHjgYTjgIJcbi8vICAg44Oi44O844OJOiDluLjjgavmiYvpoIYyNO+8iOOCueOCv+ODvOODiOODu0Tjg7tOIOOBruODnOOCv+ODs+OCkuiHquWLleOBp+aKvOOBl+OBpui1sOOCi++8iVxuLy8gICDjgr/jgqTjg6DjgrnjgrHjgrjjg6Xjg7zjg6vvvIjmrrU277yJOiDjg5rjg4Djg6vplovluqbjgpLmmYLliLvjgaflho3nlJ/jgZnjgovplovjg6vjg7zjg5fjgILjg5zjgr/jg7Pjga/jg5zjgr/jg7PlkI3jgafmjIflrprjgZfjgZ/jgqTjg5njg7Pjg4jjgaDjgZHmirzjgZlcbi8vICAg44K344O844Kx44Oz44K577yI5q61Nu+8iTog5q6177yI44Oi44O844OJ44O744K544Kx44K444Ol44O844Or77yJ44KS6aCG44Gr44CB57mw44KK6L+U44GX5Zue5pWw44Gp44GK44KKIDEg5Zue44Ga44Gk6LWw44KJ44Gb44KL44CC44Gp44KM44GL44GM5aSx5pWX44GX44Gf44KJ5q6L44KK44Gv6LWw44KJ44Gb44Gq44GEXG5mdW5jdGlvbiBBdXRvRHJpdmVTY3JlZW4oKSB7XG4gIGNvbnN0IHsgdXNlU3RhdGUsIHVzZUVmZmVjdCwgdXNlQ29udGV4dCB9ID0gUmVhY3Q7XG4gIGNvbnN0IHsgYXBpRmV0Y2gsIGFjdGl2ZVByb2ZpbGVJZCwgYWN0aXZlTW9kZUlkOiBzZWxNb2RlSWQsIGFjdGl2ZU1vZGVOYW1lOiBzZWxNb2RlTmFtZSwgYWN0aXZlTW9kZUtpbmQ6IHNlbE1vZGVLaW5kLCBzZXROYXYsIHJlYWx0aW1lRGF0YSB9ID0gdXNlQ29udGV4dCh3aW5kb3cuQXBwQ29udGV4dCk7XG4gIGNvbnN0IHsgVmFsaWRhdGlvblBvcHVwLCBOb3RlLCBJTkssIElOS19TT0ZULCBJTktfTVVURSwgUGlsbCB9ID0gd2luZG93O1xuXG4gIGNvbnN0IFtwb3B1cCwgc2V0UG9wdXBdID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IFtwcm9maWxlLCBzZXRQcm9maWxlXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbZGlzbWlzc2VkSm9iSWQsIHNldERpc21pc3NlZEpvYklkXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbZGlzbWlzc2VkU2VxLCBzZXREaXNtaXNzZWRTZXFdID0gdXNlU3RhdGUobnVsbCk7XG4gIC8vIOi1sOOBo+OBpuOBhOOCi+OCuOODp+ODluODu+OCt+ODvOOCseODs+OCueOBjOOBguOCjOOBsOOAgeeUu+mdouOBrumBuOaKnu+8iOODluODqeOCpuOCtuOBriBsb2NhbFN0b3JhZ2XvvInjgojjgorlhKrlhYjjgZfjgabjgZ3jgozjgpLooajnpLrjg7vkvb/jgYbvvIjmrrUgQu+8iVxuICBjb25zdCBydW5Kb2IgPSByZWFsdGltZURhdGE/LmpvYiA/PyBudWxsO1xuICBjb25zdCBydW5TZXEgPSByZWFsdGltZURhdGE/LnNlcXVlbmNlPy5zdGF0ZSA9PT0gJ3J1bm5pbmcnID8gcmVhbHRpbWVEYXRhLnNlcXVlbmNlIDogbnVsbDtcbiAgbGV0IGFjdGl2ZU1vZGVLaW5kID0gc2VsTW9kZUtpbmQsIGFjdGl2ZU1vZGVJZCA9IHNlbE1vZGVJZCwgYWN0aXZlTW9kZU5hbWUgPSBzZWxNb2RlTmFtZTtcbiAgbGV0IGZvbGxvd3NSdW5uaW5nID0gZmFsc2U7XG4gIGlmIChydW5TZXEpIHtcbiAgICBhY3RpdmVNb2RlS2luZCA9ICdzZXF1ZW5jZSc7IGFjdGl2ZU1vZGVJZCA9IHJ1blNlcS5zZXF1ZW5jZV9pZCA/PyBzZWxNb2RlSWQ7IGFjdGl2ZU1vZGVOYW1lID0gcnVuU2VxLm5hbWUgPz8gc2VsTW9kZU5hbWU7XG4gICAgZm9sbG93c1J1bm5pbmcgPSB0cnVlO1xuICB9IGVsc2UgaWYgKHJ1bkpvYj8ua2luZCA9PT0gJ21vZGVfZHJpdmUnICYmIHJ1bkpvYi5tb2RlX2lkKSB7XG4gICAgYWN0aXZlTW9kZUtpbmQgPSAnbW9kZSc7IGFjdGl2ZU1vZGVJZCA9IHJ1bkpvYi5tb2RlX2lkOyBhY3RpdmVNb2RlTmFtZSA9IHJ1bkpvYi5tb2RlX25hbWUgPz8gc2VsTW9kZU5hbWU7XG4gICAgZm9sbG93c1J1bm5pbmcgPSB0cnVlO1xuICB9IGVsc2UgaWYgKHJ1bkpvYj8ua2luZCA9PT0gJ3NjaGVkdWxlJyAmJiBydW5Kb2Iuc2NoZWR1bGVfaWQpIHtcbiAgICBhY3RpdmVNb2RlS2luZCA9ICdzY2hlZHVsZSc7IGFjdGl2ZU1vZGVJZCA9IHJ1bkpvYi5zY2hlZHVsZV9pZDsgYWN0aXZlTW9kZU5hbWUgPSBydW5Kb2Iuc2NoZWR1bGVfbmFtZSA/PyBzZWxNb2RlTmFtZTtcbiAgICBmb2xsb3dzUnVubmluZyA9IHRydWU7XG4gIH1cbiAgY29uc3QgaXNTY2hlZHVsZSA9IGFjdGl2ZU1vZGVLaW5kID09PSAnc2NoZWR1bGUnO1xuICBjb25zdCBpc1NlcXVlbmNlID0gYWN0aXZlTW9kZUtpbmQgPT09ICdzZXF1ZW5jZSc7XG4gIGNvbnN0IGxhc3RKb2IgPSB3aW5kb3cudXNlTGFzdEpvYihyZWFsdGltZURhdGE/LmpvYiA/PyBudWxsKTtcbiAgY29uc3QgbGFzdFNlcSA9IHVzZUxhc3RTZXF1ZW5jZShyZWFsdGltZURhdGE/LnNlcXVlbmNlID8/IG51bGwpO1xuXG4gIC8vIOmWi+eZuueUqDogVVJMIOOBqyA/ZGV2X2xpbWl0X3M9NjAg44KS5LuY44GR44KL44Go44CB44Oi44O844OJ6LWw6KGM77yI44K344O844Kx44Oz44K544Gu44Oi44O844OJ44Gu5q6144KS5ZCr44KA77yJ44KS5YWI6aCtIDYwIOenkuOBp+aJk+OBoeWIh+OCi++8iEFQSSDjga4gbGltaXRfc+OAguWLleS9nOeiuuiqjeeUqO+8iVxuICBjb25zdCBkZXZMaW1pdFMgPSAoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2ID0gcGFyc2VGbG9hdChuZXcgVVJMU2VhcmNoUGFyYW1zKGxvY2F0aW9uLnNlYXJjaCkuZ2V0KCdkZXZfbGltaXRfcycpKTtcbiAgICAgIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgJiYgdiA+IDAgPyB2IDogbnVsbDtcbiAgICB9IGNhdGNoIHsgcmV0dXJuIG51bGw7IH1cbiAgfSkoKTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIHNldFBvcHVwKG51bGwpO1xuICAgIGlmICghYWN0aXZlUHJvZmlsZUlkKSB7IHNldFBvcHVwKCdub19wcm9maWxlJyk7IHJldHVybjsgfVxuICAgIC8vIOi7iuOBruihqOekuu+8iOS4iuOBruihjO+8ieOBr+ODouODvOODieOBrumBuOaKnuOBjOeEoeOBj+OBpuOCguWHuuOBme+8iOi1sOOBo+OBpuOBhOOCi+OCuOODp+ODluOCkumWi+OBhOOBn+OBqOOBjeOAjOi7ijog4oCU44CN44Gr44Gq44KJ44Gq44GE44KI44GG44Gr77yJXG4gICAgYXBpRmV0Y2goJ0dFVCcsIGAvYXBpL3YxL3Byb2ZpbGVzLyR7YWN0aXZlUHJvZmlsZUlkfWApLnRoZW4ocCA9PiB7XG4gICAgICBpZiAoIXApIHJldHVybjtcbiAgICAgIHNldFByb2ZpbGUocCk7XG4gICAgICBpZiAoIXNlbE1vZGVJZCkgc2V0UG9wdXAoJ25vX21vZGUnKTtcbiAgICAgIGVsc2UgaWYgKCEocC5taW5fYWNjZWxfbWVhc3VyZWQgJiYgcC5taW5fYnJha2VfbWVhc3VyZWQpKSBzZXRQb3B1cCgnbm9fbWluJyk7XG4gICAgICAvLyDjgr/jgqTjg6DjgrnjgrHjgrjjg6Xjg7zjg6vjga/lrabnv5Ljga7ntZDmnpzvvIhwa2zvvInjgpLkvb/jgo/jgarjgYTplovjg6vjg7zjg5fjgarjga7jgafjgIHlrabnv5LmuIjjgb/jgafjgarjgY/jgabjgoLotbDjgonjgZvjgonjgozjgotcbiAgICAgIGVsc2UgaWYgKCFwLmxlYXJuZWQgJiYgIWlzU2NoZWR1bGUpIHNldFBvcHVwKCdub19sZWFybmVkJyk7XG4gICAgfSk7XG4gIH0sIFthY3RpdmVQcm9maWxlSWQsIHNlbE1vZGVJZF0pO1xuXG4gIGNvbnN0IFBPUFVQX0NPTkZJRyA9IHtcbiAgICBub19wcm9maWxlOiB7IG1lc3NhZ2U6ICfou4rjgpLpgbjmip7jgZfjgabjgY/jgaDjgZXjgYQnLCAgICAgICAgICAgICAgICAgICAgICAgYWN0aW9uTGFiZWw6ICfou4rkuKHjg5fjg63jg5XjgqHjgqTjg6vjgbgnLCAgIG5hdjogJ3Byb2ZpbGVzJyB9LFxuICAgIG5vX21pbjogICAgIHsgbWVzc2FnZTogJ+OBk+OBrui7iuOBruODmuODgOODq+OBriBtaW4g44GM5pyq5ris5a6a44Gn44GZJywgICAgICAgICAgIGFjdGlvbkxhYmVsOiAn44Kt44Oj44Oq44OW44Os44O844K344On44Oz44G4JywgbmF2OiAnY2FsaWJyYXRpb24nIH0sXG4gICAgbm9fbGVhcm5lZDogeyBtZXNzYWdlOiAn44GT44Gu6LuK44Gv5a2m57+S6YGL6Lui44GM5riI44KT44Gn44GE44G+44Gb44KTJywgICAgICAgICAgIGFjdGlvbkxhYmVsOiAn5a2m57+S6YGL6Lui44G4JywgICAgICAgICAgIG5hdjogJ2xlYXJuaW5nJyB9LFxuICAgIG5vX21vZGU6ICAgIHsgbWVzc2FnZTogJ+i1sOihjOODouODvOODieODu+OCueOCseOCuOODpeODvOODq+ODu+OCt+ODvOOCseODs+OCueOCkumBuOaKnuOBl+OBpuOBj+OBoOOBleOBhCcsIGFjdGlvbkxhYmVsOiAn6LWw6KGM44Oi44O844OJ44G4JywgbmF2OiAnbW9kZXMnIH0sXG4gIH07XG4gIC8vIOi1sOihjOS4re+8iOOBk+OBrueUu+mdouOBruOCuOODp+ODluODu+OCt+ODvOOCseODs+OCue+8ieOBr+mWi+Wni+OBruWJjeaPkOOBrueqk+OCkuWHuuOBleOBquOBhFxuICAvLyBXZWJTb2NrZXQg44Gu5pyA5Yid44Gu5YCk44GM5p2l44KL44G+44Gn77yIaW5pdGlhbGl6ZWQg44GMIHVuZGVmaW5lZCDjga7plpPvvInjga/jgIHotbDjgaPjgabjgYTjgovjgrjjg6fjg5bjgYzjgYLjgovjgYvliIbjgYvjgonjgarjgYTjga7jgafnqpPjgpLlh7rjgZXjgarjgYRcbiAgY29uc3Qgd3NSZWFkeSA9IHJlYWx0aW1lRGF0YT8uaW5pdGlhbGl6ZWQgIT09IHVuZGVmaW5lZDtcbiAgY29uc3QgY2ZnID0gcG9wdXAgJiYgd3NSZWFkeSAmJiAhZm9sbG93c1J1bm5pbmcgPyBQT1BVUF9DT05GSUdbcG9wdXBdIDogbnVsbDtcblxuICBjb25zdCBsaXZlSm9iID0gcmVhbHRpbWVEYXRhPy5qb2IgPz8gbnVsbDtcbiAgY29uc3QgbGl2ZVNlcSA9IHJlYWx0aW1lRGF0YT8uc2VxdWVuY2UgPz8gbnVsbDtcbiAgY29uc3Qgam9iS2luZHMgPSBpc1NjaGVkdWxlID8gWydzY2hlZHVsZSddIDogaXNTZXF1ZW5jZSA/IFsnbW9kZV9kcml2ZScsICdzY2hlZHVsZSddIDogWydtb2RlX2RyaXZlJ107XG4gIGNvbnN0IG93bktpbmRzID0gam9iS2luZHM7XG4gIGNvbnN0IHNob3dSZXN1bHQgPSAhaXNTZXF1ZW5jZSAmJiAhbGl2ZUpvYiAmJiBsYXN0Sm9iICYmIG93bktpbmRzLmluY2x1ZGVzKGxhc3RKb2Iua2luZCkgJiYgbGFzdEpvYi5qb2JfaWQgIT09IGRpc21pc3NlZEpvYklkICYmIChsYXN0Sm9iLmV4aXRfY29kZSAhPSBudWxsIHx8IGxhc3RKb2IucmVzdWx0KTtcbiAgY29uc3Qgc2hvd1NlcVJlc3VsdCA9IGlzU2VxdWVuY2UgJiYgIWxpdmVTZXEgJiYgbGFzdFNlcSAmJiBsYXN0U2VxLnN0YXRlICE9PSAncnVubmluZycgJiYgbGFzdFNlcS5zdGF0ZSAhPT0gJ3N0b3BwZWQnICYmIGxhc3RTZXEuc3RhcnRlZF9hdCAhPT0gZGlzbWlzc2VkU2VxO1xuICBjb25zdCBzdW1tYXJ5ID0gc2hvd1NlcVJlc3VsdCA/IChcbiAgICAgIDxTZXF1ZW5jZVJlc3VsdEJhbm5lciBzZXE9e2xhc3RTZXF9IG9uRGlzbWlzcz17KCkgPT4gc2V0RGlzbWlzc2VkU2VxKGxhc3RTZXEuc3RhcnRlZF9hdCl9IG9uTG9ncz17KCkgPT4gc2V0TmF2KCdsb2dzJyl9IC8+XG4gICAgKSA6IG51bGw7ICAgLy8g6LWw44KK57WC44KP44Gj44Gf57WQ5p6c44Gu5biv44GvIDMg5q6155uu44Gr5Ye644GV44Gq44GE77yI57WQ5p6c44Gv44Ot44Kw44Oa44O844K444Gn6KaL44KL44CC44Om44O844K244O85rG65a6aIDIwMjYtMTEtMTbvvIlcblxuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgcG9zaXRpb246ICdyZWxhdGl2ZScsIGZsZXg6IDEsIG1pbkhlaWdodDogMCwgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA2IH19PlxuICAgICAgPGRpdiBzdHlsZT17eyBwb3NpdGlvbjogJ3JlbGF0aXZlJywgZmxleDogMSwgbWluSGVpZ2h0OiAwLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nIH19PlxuICAgICAgICB7aXNTZXF1ZW5jZSA/IChcbiAgICAgICAgICA8RHJpdmVNb25pdG9yU2NyZWVuIHNob3dSZWZMaW5lPXtmYWxzZX0gc2hvd1Byb2dyZXNzRmlndXJlPXt0cnVlfSBzaG93RGV2TGluZT17dHJ1ZX0gam9iS2luZD17am9iS2luZHN9IHNlcU1vZGU9e3RydWV9XG4gICAgICAgICAgICBzZXFQcmV2aWV3SWQ9e2FjdGl2ZU1vZGVJZH1cbiAgICAgICAgICAgIGRyaXZlU3RhcnRQYXRoPVwiL2FwaS92MS9kcml2ZS9zZXF1ZW5jZS9zdGFydFwiXG4gICAgICAgICAgICBkcml2ZVN0YXJ0Qm9keT17YWN0aXZlTW9kZUlkID8geyBzZXF1ZW5jZV9pZDogYWN0aXZlTW9kZUlkLCAuLi4oZGV2TGltaXRTID8geyBsaW1pdF9zOiBkZXZMaW1pdFMgfSA6IHt9KSB9IDogbnVsbH1cbiAgICAgICAgICAgIHByZXBhcmVCb2R5PXthY3RpdmVNb2RlSWQgPyB7IGtpbmQ6ICdzZXF1ZW5jZScsIGlkOiBhY3RpdmVNb2RlSWQsIGxpbWl0X3M6IGRldkxpbWl0UyB8fCBudWxsIH0gOiBudWxsfVxuICAgICAgICAgICAgZHJpdmVTdG9wUGF0aD1cIi9hcGkvdjEvZHJpdmUvc2VxdWVuY2Uvc3RvcFwiXG4gICAgICAgICAgICBjb25maXJtU3RhcnRNZXNzYWdlPXtg44K344O844Kx44Oz44K544CMJHthY3RpdmVNb2RlTmFtZSA/PyAnJ33jgI3jgpLplovlp4vjgZfjgb7jgZnjgYvvvJ9gfVxuICAgICAgICAgICAgY29uZmlybVN0b3BNZXNzYWdlPVwi6LWw6KGM44KS57WC5LqG44GX44G+44GZ44GL77yf77yI6LWw44Gj44Gm44GE44KL5q6144KS5q2i44KB44CB5q6L44KK44Gu5q6144Gv6LWw44KJ44Gb44G+44Gb44KT77yJXCJcbiAgICAgICAgICAgIHN0YXJ0ZWRUb2FzdE1lc3NhZ2U9XCLjgrfjg7zjgrHjg7PjgrnjgpLplovlp4vjgZfjgb7jgZfjgZ9cIlxuICAgICAgICAgICAgcHJvZ3Jlc3NMYWJlbD17YWN0aXZlTW9kZU5hbWV9XG4gICAgICAgICAgICByZXN1bHRQYW5lbD17c3VtbWFyeX0gLz5cbiAgICAgICAgKSA6IGlzU2NoZWR1bGUgPyAoXG4gICAgICAgICAgPERyaXZlTW9uaXRvclNjcmVlbiBzaG93UmVmTGluZT17ZmFsc2V9IHNob3dEZXZMaW5lPXt0cnVlfSBqb2JLaW5kPVwic2NoZWR1bGVcIlxuICAgICAgICAgICAgZHJpdmVTdGFydFBhdGg9XCIvYXBpL3YxL2RyaXZlL3NjaGVkdWxlL3N0YXJ0XCJcbiAgICAgICAgICAgIGRyaXZlU3RhcnRCb2R5PXthY3RpdmVNb2RlSWQgPyB7IHNjaGVkdWxlX2lkOiBhY3RpdmVNb2RlSWQgfSA6IG51bGx9XG4gICAgICAgICAgICBwcmVwYXJlQm9keT17YWN0aXZlTW9kZUlkID8geyBraW5kOiAnc2NoZWR1bGUnLCBpZDogYWN0aXZlTW9kZUlkLCBsaW1pdF9zOiBudWxsIH0gOiBudWxsfVxuICAgICAgICAgICAgZHJpdmVTdG9wUGF0aD1cIi9hcGkvdjEvZHJpdmUvc2NoZWR1bGUvc3RvcFwiXG4gICAgICAgICAgICBjb25maXJtU3RhcnRNZXNzYWdlPXtg44K544Kx44K444Ol44O844Or44CMJHthY3RpdmVNb2RlTmFtZSA/PyAnJ33jgI3jgpLplovlp4vjgZfjgb7jgZnjgYvvvJ9gfVxuICAgICAgICAgICAgcHJvZ3Jlc3NMYWJlbD17YWN0aXZlTW9kZU5hbWV9XG4gICAgICAgICAgICByZXN1bHRQYW5lbD17c3VtbWFyeX0gLz5cbiAgICAgICAgKSA6IChcbiAgICAgICAgICA8RHJpdmVNb25pdG9yU2NyZWVuIGpvYktpbmQ9XCJtb2RlX2RyaXZlXCIgcHJvZ3Jlc3NMYWJlbD17YWN0aXZlTW9kZU5hbWV9XG4gICAgICAgICAgICBkcml2ZVN0YXJ0UGF0aD1cIi9hcGkvdjEvZHJpdmUvc3RhcnRcIlxuICAgICAgICAgICAgZHJpdmVTdGFydEJvZHk9e2FjdGl2ZU1vZGVJZCA/IHsgbW9kZV9pZDogYWN0aXZlTW9kZUlkLCAuLi4oZGV2TGltaXRTID8geyBsaW1pdF9zOiBkZXZMaW1pdFMgfSA6IHt9KSB9IDogbnVsbH1cbiAgICAgICAgICAgIHByZXBhcmVCb2R5PXthY3RpdmVNb2RlSWQgPyB7IGtpbmQ6ICdtb2RlJywgaWQ6IGFjdGl2ZU1vZGVJZCwgbGltaXRfczogZGV2TGltaXRTIHx8IG51bGwgfSA6IG51bGx9XG4gICAgICAgICAgICBkcml2ZVN0b3BQYXRoPVwiL2FwaS92MS9kcml2ZS9zdG9wXCJcbiAgICAgICAgICAgIGNvbmZpcm1TdGFydE1lc3NhZ2U9e2DotbDooYzjg6Ljg7zjg4njgIwke2FjdGl2ZU1vZGVOYW1lID8/ICfotbDooYwnfeOAjeOCkumWi+Wni+OBl+OBvuOBmeOBi++8n2B9XG4gICAgICAgICAgICByZXN1bHRQYW5lbD17c3VtbWFyeX0gLz5cbiAgICAgICAgKX1cbiAgICAgICAge2NmZyAmJiAoXG4gICAgICAgICAgPFZhbGlkYXRpb25Qb3B1cCBtZXNzYWdlPXtjZmcubWVzc2FnZX0gYWN0aW9uTGFiZWw9e2NmZy5hY3Rpb25MYWJlbH0gb25BY3Rpb249eygpID0+IHNldE5hdihjZmcubmF2KX0gLz5cbiAgICAgICAgKX1cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufVxuXG53aW5kb3cuRHJpdmVNb25pdG9yU2NyZWVuID0gRHJpdmVNb25pdG9yU2NyZWVuO1xud2luZG93LkF1dG9Ecml2ZVNjcmVlbiA9IEF1dG9Ecml2ZVNjcmVlbjtcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7OzBCQUNBLHVLQUFBQSxDQUFBLEVBQUFDLENBQUEsRUFBQUMsQ0FBQSx3QkFBQUMsTUFBQSxHQUFBQSxNQUFBLE9BQUFDLENBQUEsR0FBQUYsQ0FBQSxDQUFBRyxRQUFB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
