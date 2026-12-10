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
function DriveMonitorScreen(_ref2) {
  var _realtimeData$job, _realtimeData$sequenc, _realtimeData$prepare, _liveJob$job_id2, _liveJob$mode_id, _ref4, _liveJob$schedule_id, _liveJob$job_id3, _modeDetail$reference, _modeDetail$reference2, _modeDetail$reference3, _liveJob$dev_stats, _liveJob$sample4, _prepare$done, _prepare$total, _liveJob$sample5, _liveJob$job_id5, _liveJob$job_id6, _window$SECTION_LABEL, _preStopRef$current$s, _rd$ref_speed_kmh;
  var _ref2$showRefLine = _ref2.showRefLine,
    showRefLine = _ref2$showRefLine === void 0 ? true : _ref2$showRefLine,
    _ref2$profileMaxSpeed = _ref2.profileMaxSpeed,
    profileMaxSpeed = _ref2$profileMaxSpeed === void 0 ? null : _ref2$profileMaxSpeed,
    _ref2$showProgressFig = _ref2.showProgressFigure,
    showProgressFigure = _ref2$showProgressFig === void 0 ? showRefLine : _ref2$showProgressFig,
    _ref2$showDevLine = _ref2.showDevLine,
    showDevLine = _ref2$showDevLine === void 0 ? showRefLine : _ref2$showDevLine,
    _ref2$driveStartPath = _ref2.driveStartPath,
    driveStartPath = _ref2$driveStartPath === void 0 ? '/api/v1/drive/start' : _ref2$driveStartPath,
    _ref2$driveStartBody = _ref2.driveStartBody,
    driveStartBody = _ref2$driveStartBody === void 0 ? null : _ref2$driveStartBody,
    _ref2$prepareBody = _ref2.prepareBody,
    prepareBody = _ref2$prepareBody === void 0 ? null : _ref2$prepareBody,
    _ref2$driveStopPath = _ref2.driveStopPath,
    driveStopPath = _ref2$driveStopPath === void 0 ? '/api/v1/drive/stop' : _ref2$driveStopPath,
    _ref2$confirmStartMes = _ref2.confirmStartMessage,
    confirmStartMessage = _ref2$confirmStartMes === void 0 ? '開始しますか？' : _ref2$confirmStartMes,
    _ref2$resultPanel = _ref2.resultPanel,
    resultPanel = _ref2$resultPanel === void 0 ? null : _ref2$resultPanel,
    _ref2$progressLabel = _ref2.progressLabel,
    progressLabel = _ref2$progressLabel === void 0 ? null : _ref2$progressLabel,
    _ref2$jobKind = _ref2.jobKind,
    jobKind = _ref2$jobKind === void 0 ? null : _ref2$jobKind,
    _ref2$seqMode = _ref2.seqMode,
    seqMode = _ref2$seqMode === void 0 ? false : _ref2$seqMode,
    _ref2$busyLabel = _ref2.busyLabel,
    busyLabel = _ref2$busyLabel === void 0 ? null : _ref2$busyLabel,
    _ref2$stopLabel = _ref2.stopLabel,
    stopLabel = _ref2$stopLabel === void 0 ? '走行終了' : _ref2$stopLabel,
    _ref2$confirmStopMess = _ref2.confirmStopMessage,
    confirmStopMessage = _ref2$confirmStopMess === void 0 ? '走行を終了しますか？' : _ref2$confirmStopMess,
    _ref2$startedToastMes = _ref2.startedToastMessage,
    startedToastMessage = _ref2$startedToastMes === void 0 ? '走行を開始しました' : _ref2$startedToastMes,
    _ref2$startDisabledRe = _ref2.startDisabledReason,
    startDisabledReason = _ref2$startDisabledRe === void 0 ? null : _ref2$startDisabledRe,
    _ref2$seqPreviewId = _ref2.seqPreviewId,
    seqPreviewId = _ref2$seqPreviewId === void 0 ? null : _ref2$seqPreviewId,
    _ref2$keepTraceAfterS = _ref2.keepTraceAfterStop,
    keepTraceAfterStop = _ref2$keepTraceAfterS === void 0 ? false : _ref2$keepTraceAfterS,
    _ref2$sectionLabel = _ref2.sectionLabel,
    sectionLabel = _ref2$sectionLabel === void 0 ? null : _ref2$sectionLabel;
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
  var refModeId = (_ref4 = jobModeId !== null && jobModeId !== void 0 ? jobModeId : activeModeKind === 'mode' ? activeModeId : null) !== null && _ref4 !== void 0 ? _ref4 : previewOk ? seqPreview.firstModeId : null;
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
  function GraphSvg(_ref5) {
    var height = _ref5.height,
      children = _ref5.children,
      yMax = _ref5.yMax,
      unit = _ref5.unit,
      unitLabel = _ref5.unitLabel,
      _ref5$padT = _ref5.padT,
      padT = _ref5$padT === void 0 ? G_PAD_T : _ref5$padT,
      _ref5$padB = _ref5.padB,
      padB = _ref5$padB === void 0 ? G_PAD_B : _ref5$padB;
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
    }, ticks.map(function (_ref6) {
      var v = _ref6.v,
        y = _ref6.y;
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
    }, unitLabel), ticks.map(function (_ref7, i) {
      var v = _ref7.v,
        y = _ref7.y;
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
    }), ticks.map(function (_ref8) {
      var t = _ref8.t,
        x = _ref8.x;
      return /*#__PURE__*/React.createElement("line", {
        key: t,
        x1: x,
        y1: 0,
        x2: x,
        y2: 4,
        stroke: HATCH,
        strokeWidth: "1"
      });
    })), ticks.map(function (_ref9) {
      var t = _ref9.t,
        x = _ref9.x;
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
  }, (typeof rd.actual_speed_kmh === 'number' ? rd.actual_speed_kmh : 0).toFixed(1)), /*#__PURE__*/React.createElement("span", {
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
  }, showDevLine && (isStoppingFlow ? preStopRef.current.ref != null ? "\u57FA\u6E96 ".concat(preStopRef.current.ref.toFixed(1), " / \u504F\u5DEE ").concat(preStopRef.current.dev.toFixed(2)) : '基準 — / 偏差 —' : ((_rd$ref_speed_kmh = rd.ref_speed_kmh) !== null && _rd$ref_speed_kmh !== void 0 ? _rd$ref_speed_kmh : null) !== null ? "\u57FA\u6E96 ".concat(rd.ref_speed_kmh.toFixed(1), " / \u504F\u5DEE ").concat((rd.actual_speed_kmh - rd.ref_speed_kmh).toFixed(2)) : '基準 — / 偏差 —'), showDevLine && /*#__PURE__*/React.createElement("br", null), "\u30A2\u30AF\u30BB\u30EB ".concat(rd.accel_opening.toFixed(1), "% / \u30D6\u30EC\u30FC\u30AD ").concat(rd.brake_opening.toFixed(1), "%"))), /*#__PURE__*/React.createElement(Box, {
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
function SequenceProgress(_ref0) {
  var seq = _ref0.seq,
    _ref0$inline = _ref0.inline,
    inline = _ref0$inline === void 0 ? false : _ref0$inline;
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
function SequenceResultBanner(_ref1) {
  var _SEQ_STATE_INFO$seq$s;
  var seq = _ref1.seq,
    onDismiss = _ref1.onDismiss,
    onLogs = _ref1.onLogs;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl90b0NvbnN1bWFibGVBcnJheSIsIl9hcnJheVdpdGhvdXRIb2xlcyIsIl9pdGVyYWJsZVRvQXJyYXkiLCJfdW5zdXBwb3J0ZWRJdGVyYWJsZVRvQXJyYXkiLCJfbm9uSXRlcmFibGVTcHJlYWQiLCJBcnJheSIsImZyb20iLCJpc0FycmF5IiwiX2FycmF5TGlrZVRvQXJyYXkiLCJfc2xpY2VkVG9BcnJheSIsIl9hcnJheVdpdGhIb2xlcyIsIl9pdGVyYWJsZVRvQXJyYXlMaW1pdCIsIl9ub25JdGVyYWJsZVJlc3QiLCJ0b1N0cmluZyIsInNsaWNlIiwiY29uc3RydWN0b3IiLCJuYW1lIiwidGVzdCIsIm5leHQiLCJwdXNoIiwiQlVUVE9OX0NPTE9SUyIsInN0YXJ0IiwiUCIsIk4iLCJEIiwiQlVUVE9OX0xBQkVMUyIsIkJVVFRPTl9QUkVTU0VEX0xFVkVMIiwid2luZG93IiwiUHJlcGFyZUNvbmZpcm1Qb3B1cCIsIl9yZWYiLCJtZXNzYWdlIiwib25ZZXMiLCJvbk5vIiwiX3dpbmRvdyIsIklOSyIsIlBBUEVSIiwiUmVhY3QiLCJjcmVhdGVFbGVtZW50Iiwic3R5bGUiLCJwb3NpdGlvbiIsImluc2V0IiwiekluZGV4IiwiYmFja2dyb3VuZCIsImRpc3BsYXkiLCJhbGlnbkl0ZW1zIiwianVzdGlmeUNvbnRlbnQiLCJib3JkZXIiLCJjb25jYXQiLCJib3JkZXJSYWRpdXMiLCJwYWRkaW5nIiwidGV4dEFsaWduIiwiYm94U2hhZG93IiwidHJhbnNmb3JtIiwibWluV2lkdGgiLCJmb250RmFtaWx5IiwiZm9udFNpemUiLCJmb250V2VpZ2h0IiwibWFyZ2luQm90dG9tIiwiY29sb3IiLCJnYXAiLCJvbkNsaWNrIiwiY3Vyc29yIiwiRHJpdmVNb25pdG9yU2NyZWVuIiwiX3JlZjIiLCJfcmVhbHRpbWVEYXRhJGpvYiIsIl9yZWFsdGltZURhdGEkc2VxdWVuYyIsIl9yZWFsdGltZURhdGEkcHJlcGFyZSIsIl9saXZlSm9iJGpvYl9pZDIiLCJfbGl2ZUpvYiRtb2RlX2lkIiwiX3JlZjQiLCJfbGl2ZUpvYiRzY2hlZHVsZV9pZCIsIl9saXZlSm9iJGpvYl9pZDMiLCJfbW9kZURldGFpbCRyZWZlcmVuY2UiLCJfbW9kZURldGFpbCRyZWZlcmVuY2UyIiwiX21vZGVEZXRhaWwkcmVmZXJlbmNlMyIsIl9saXZlSm9iJGRldl9zdGF0cyIsIl9saXZlSm9iJHNhbXBsZTQiLCJfcHJlcGFyZSRkb25lIiwiX3ByZXBhcmUkdG90YWwiLCJfbGl2ZUpvYiRzYW1wbGU1IiwiX2xpdmVKb2Ikam9iX2lkNSIsIl9saXZlSm9iJGpvYl9pZDYiLCJfd2luZG93JFNFQ1RJT05fTEFCRUwiLCJfcHJlU3RvcFJlZiRjdXJyZW50JHMiLCJfcmQkcmVmX3NwZWVkX2ttaCIsIl9yZWYyJHNob3dSZWZMaW5lIiwic2hvd1JlZkxpbmUiLCJfcmVmMiRwcm9maWxlTWF4U3BlZWQiLCJwcm9maWxlTWF4U3BlZWQiLCJfcmVmMiRzaG93UHJvZ3Jlc3NGaWciLCJzaG93UHJvZ3Jlc3NGaWd1cmUiLCJfcmVmMiRzaG93RGV2TGluZSIsInNob3dEZXZMaW5lIiwiX3JlZjIkZHJpdmVTdGFydFBhdGgiLCJkcml2ZVN0YXJ0UGF0aCIsIl9yZWYyJGRyaXZlU3RhcnRCb2R5IiwiZHJpdmVTdGFydEJvZHkiLCJfcmVmMiRwcmVwYXJlQm9keSIsInByZXBhcmVCb2R5IiwiX3JlZjIkZHJpdmVTdG9wUGF0aCIsImRyaXZlU3RvcFBhdGgiLCJfcmVmMiRjb25maXJtU3RhcnRNZXMiLCJjb25maXJtU3RhcnRNZXNzYWdlIiwiX3JlZjIkcmVzdWx0UGFuZWwiLCJyZXN1bHRQYW5lbCIsIl9yZWYyJHByb2dyZXNzTGFiZWwiLCJwcm9ncmVzc0xhYmVsIiwiX3JlZjIkam9iS2luZCIsImpvYktpbmQiLCJfcmVmMiRzZXFNb2RlIiwic2VxTW9kZSIsIl9yZWYyJGJ1c3lMYWJlbCIsImJ1c3lMYWJlbCIsIl9yZWYyJHN0b3BMYWJlbCIsInN0b3BMYWJlbCIsIl9yZWYyJGNvbmZpcm1TdG9wTWVzcyIsImNvbmZpcm1TdG9wTWVzc2FnZSIsIl9yZWYyJHN0YXJ0ZWRUb2FzdE1lcyIsInN0YXJ0ZWRUb2FzdE1lc3NhZ2UiLCJfcmVmMiRzdGFydERpc2FibGVkUmUiLCJzdGFydERpc2FibGVkUmVhc29uIiwiX3JlZjIkc2VxUHJldmlld0lkIiwic2VxUHJldmlld0lkIiwiX3JlZjIka2VlcFRyYWNlQWZ0ZXJTIiwia2VlcFRyYWNlQWZ0ZXJTdG9wIiwiX3JlZjIkc2VjdGlvbkxhYmVsIiwic2VjdGlvbkxhYmVsIiwiX1JlYWN0IiwidXNlU3RhdGUiLCJ1c2VFZmZlY3QiLCJ1c2VDb250ZXh0IiwidXNlUmVmIiwiX3VzZUNvbnRleHQiLCJBcHBDb250ZXh0IiwiYXBpRmV0Y2giLCJyZWFsdGltZURhdGEiLCJyZWFsdGltZUJ1ZiIsImFjdGl2ZU1vZGVJZCIsImFjdGl2ZU1vZGVOYW1lIiwiYWN0aXZlTW9kZUtpbmQiLCJyb2JvdFN0YXRlIiwic2V0TmF2TG9jayIsInNldE5hdiIsInJlY2hlY2tTZWxlY3Rpb24iLCJfd2luZG93MiIsIklOS19TT0ZUIiwiSU5LX01VVEUiLCJQQVBFUl8yIiwiSEFUQ0giLCJCb3giLCJCdG4iLCJfdXNlU3RhdGUiLCJfdXNlU3RhdGUyIiwibW9kZURldGFpbCIsInNldE1vZGVEZXRhaWwiLCJfdXNlU3RhdGUzIiwiX3VzZVN0YXRlNCIsIm5vd1MiLCJzZXROb3dTIiwiX3VzZVN0YXRlNSIsIl91c2VTdGF0ZTYiLCJjb25maXJtU3RvcCIsInNldENvbmZpcm1TdG9wIiwiX3VzZVN0YXRlNyIsIl91c2VTdGF0ZTgiLCJjb25maXJtU3RhcnQiLCJzZXRDb25maXJtU3RhcnQiLCJfdXNlU3RhdGU5IiwiX3VzZVN0YXRlMCIsInByZXBSZXNwIiwic2V0UHJlcFJlc3AiLCJfdXNlU3RhdGUxIiwiX3VzZVN0YXRlMTAiLCJzdGFydGluZ0dvIiwic2V0U3RhcnRpbmdHbyIsIl91c2VTdGF0ZTExIiwiX3VzZVN0YXRlMTIiLCJwcmVwT3duZWQiLCJzZXRQcmVwT3duZWQiLCJwcmVwT3duZWRSZWYiLCJfdXNlU3RhdGUxMyIsIl91c2VTdGF0ZTE0IiwicHJlcEVyciIsInNldFByZXBFcnIiLCJ3YXNXYWl0aW5nUmVmIiwiX3VzZVN0YXRlMTUiLCJfdXNlU3RhdGUxNiIsImlzRHJpdmluZyIsInNldElzRHJpdmluZyIsImRyaXZlU3RhcnRUaW1lUmVmIiwicGF1c2VkUmVmIiwibW9kZUpvYklkUmVmIiwibW9kZVNlZW5SZWYiLCJsYXN0TW9kZVRSZWYiLCJmcm96ZW5SZWYiLCJwcmVTdG9wUmVmIiwiam9iSWQiLCJzZWN0aW9uIiwicmVmIiwiZGV2IiwiX3VzZVN0YXRlMTciLCJfdXNlU3RhdGUxOCIsImZyb3plblMiLCJzZXRGcm96ZW5TIiwicHRzUmVmIiwibGFzdFRzIiwibGlzdCIsImtlcHRUcmFjZVJlZiIsImxpdmVKb2IiLCJqb2IiLCJzZXFBY3RpdmUiLCJzZXF1ZW5jZSIsInN0YXRlIiwib3duS2luZHMiLCJvd25Kb2JOb3ciLCJraW5kIiwiaW5jbHVkZXMiLCJvd25Kb2IiLCJjdXJyZW50IiwicGF1c2VkIiwib3RoZXJKb2IiLCJwcmVwYXJlIiwicHJlcFdhaXRpbmciLCJvdGhlclByZXAiLCJwcmVwTm93IiwicHJlcFJlYWR5IiwiYnVzeSIsIm5lZWRzSW5pdCIsIm5vdEluaXRpYWxpemVkIiwiaW5pdGlhbGl6ZWQiLCJtb2RlVGltZWQiLCJldmVyeSIsImsiLCJfX2RydlZpZXdlciIsImZldGNoIiwibWV0aG9kIiwia2VlcGFsaXZlIiwiaGVhZGVycyIsImRydkNvbnRyb2xIZWFkZXJzIiwiX3ByZXBhcmUkbWVzc2FnZSIsInNob3dUb2FzdCIsIl9wcmVwYXJlJG1lc3NhZ2UyIiwibXNnIiwiZHJpdmluZyIsIkRhdGUiLCJub3ciLCJyYWYiLCJsYXN0IiwidGljayIsInJlcXVlc3RBbmltYXRpb25GcmFtZSIsImNhbmNlbEFuaW1hdGlvbkZyYW1lIiwiX2xpdmVKb2Ikc2FtcGxlJG1vZGVfIiwiX2xpdmVKb2Ikc2FtcGxlMiIsIl9saXZlSm9iJHNhbXBsZTMiLCJfbGl2ZUpvYiRqb2JfaWQiLCJfbGl2ZUpvYiRzYW1wbGUiLCJqaWQiLCJqb2JfaWQiLCJzYW1wbGUiLCJtb2RlX3RpbWVfcyIsInN0b3BfcmVxdWVzdGVkIiwiYW5jaG9yTSIsIk1hdGgiLCJhYnMiLCJtdCIsInRfcyIsImFuY2hvciIsInN0b3BIb2xkUmVmIiwicyIsImhvbGRKb2JJZCIsImhvbGRDYW5kcyIsImZpbHRlciIsInNob3duTm93UyIsIm1pbiIsImVsYXBzZWQiLCJmbG9vciIsImpvYk1vZGVJZCIsIm1vZGVfaWQiLCJfdXNlU3RhdGUxOSIsIl91c2VTdGF0ZTIwIiwic2VxUHJldmlldyIsInNldFNlcVByZXZpZXciLCJwcmV2aWV3QWN0aXZlIiwiYWxpdmUiLCJfY2FsbGVlIiwiX3NlcSRzdGVwcyIsIl9tb2RlJHJlZmVyZW5jZV9zcGVlZCIsInNlcSIsInN0ZXBzIiwiZmlyc3RNb2RlIiwibW9kZSIsImZpcnN0IiwiX3QiLCJfY29udGV4dCIsImZpbmQiLCJzdCIsIm1pc3NpbmciLCJyZWZfaWQiLCJyZWZlcmVuY2Vfc3BlZWQiLCJpZCIsInNlZ3MiLCJ0b3RhbFMiLCJ0aW1lX3MiLCJtYXhTcGQiLCJyZWR1Y2UiLCJtYXgiLCJzcGVlZF9rbWgiLCJmaXJzdE1vZGVJZCIsInByZXZpZXdPayIsInJlZk1vZGVJZCIsInByZXYiLCJqb2JTY2hlZHVsZUlkIiwic2NoZWR1bGVfaWQiLCJfdXNlU3RhdGUyMSIsIl91c2VTdGF0ZTIyIiwic2NoZWR1bGVUb3RhbFMiLCJzZXRTY2hlZHVsZVRvdGFsUyIsInRvdGFsX2R1cmF0aW9uIiwiaGFuZGxlU3RhcnQiLCJfaGFuZGxlU3RhcnQiLCJfY2FsbGVlMiIsIl9jb250ZXh0MiIsImhhbmRsZUNvbmZpcm1TdGFydE5vIiwiX2hhbmRsZUNvbmZpcm1TdGFydE5vIiwiX2NhbGxlZTMiLCJfY29udGV4dDMiLCJoYW5kbGVQcmVwYXJlR28iLCJfaGFuZGxlUHJlcGFyZUdvIiwiX2NhbGxlZTQiLCJfY29udGV4dDQiLCJoYW5kbGVDb25maXJtU3RhcnRZZXMiLCJfaGFuZGxlQ29uZmlybVN0YXJ0WWVzIiwiX2NhbGxlZTUiLCJfY29udGV4dDUiLCJoYW5kbGVTdG9wIiwiX2hhbmRsZVN0b3AiLCJfY2FsbGVlNiIsInJjIiwiX2NvbnRleHQ2IiwiaGFuZGxlUGF1c2VUb2dnbGUiLCJfaGFuZGxlUGF1c2VUb2dnbGUiLCJfY2FsbGVlNyIsIl9jb250ZXh0NyIsImJ1ZiIsImRyaXZlU3RhcnQiLCJwdHMiLCJwdHNKb2JJZCIsImZyZXNoIiwidHMiLCJyZXZlcnNlIiwiX2kiLCJfZnJlc2giLCJfZCRqb2IiLCJfZCRqb2IyIiwiX29iamVjdFNwcmVhZCIsInNwbGljZSIsInJlY2VudCIsIlZXIiwiUEwiLCJQUiIsIlBIMSIsIlBIMiIsIlBIMyIsIlBXIiwiR19QQURfVCIsIkdfUEFEX0IiLCJ0b1giLCJsZW4iLCJ0b1hGdWxsIiwiZnJhYyIsInRvWSIsInZhbCIsInZhbE1heCIsImhlaWdodCIsInBhZFQiLCJ1bmRlZmluZWQiLCJwYWRCIiwicG9seWxpbmUiLCJzdHJva2VXIiwiZGFzaGFycmF5IiwibWFwIiwieCIsInRvRml4ZWQiLCJqb2luIiwiZmlsbCIsInN0cm9rZSIsInN0cm9rZVdpZHRoIiwic3Ryb2tlRGFzaGFycmF5Iiwic3Ryb2tlTGluZWpvaW4iLCJzdHJva2VMaW5lY2FwIiwibWFya2VyIiwibGVmdCIsInRvcCIsIndpZHRoIiwiYm94U2l6aW5nIiwicG9pbnRlckV2ZW50cyIsInJlZlByb2ZpbGUiLCJ0b3RhbER1clMiLCJmaWdQcm9maWxlIiwiZmlnU2VncyIsImZpZ1RvdGFsUyIsInByZVJlZlByb2ZpbGUiLCJsaXZlUmVmUHJvZmlsZSIsInJlZkxpbmVQcm9maWxlIiwicHJvZmlsZVNwZWVkTWF4IiwibWF4U3BlZWQiLCJjZWlsIiwiZmlnU3BlZWRNYXgiLCJmaWdNYXhTcGVlZCIsImdldFJlZlNwZWVkQXRUaW1lIiwiZWxhcHNlZFMiLCJsbyIsImhpIiwibWlkIiwicDAiLCJwMSIsInNwYW4iLCJXSU5ET1dfUyIsIkhBTEZfUyIsImtlcHRWaWV3Iiwidmlld05vd1MiLCJ3aW5kb3dTdGFydFMiLCJ3aW5kb3dFbmRTIiwidG9GcmFjIiwic3BlZWRSZWZfcHRzIiwiXyIsIl9nZXRSZWZTcGVlZEF0VGltZSIsIkhPTERfR0FQX1MiLCJ0cmFjZSIsImtleSIsImgiLCJfaXRlcmF0b3IiLCJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlciIsIl9zdGVwIiwiZXJyIiwic3BlZWRBY3RfcHRzIiwic3BlZWQiLCJhY2NlbFB0cyIsImFjY2VsIiwiYnJha2VQdHMiLCJicmFrZSIsIl9saXZlSm9iJGpvYl9pZDQiLCJHM19QQURfVCIsIkczX1BBRF9CIiwicHJvZmlsZVNlZ3MiLCJzZWciLCJwcm9ncmVzc0ZyYWMiLCJtYXJrZXJYIiwiZm10IiwiU3RyaW5nIiwicGFkU3RhcnQiLCJHcmFwaFN2ZyIsIl9yZWY1IiwiY2hpbGRyZW4iLCJ5TWF4IiwidW5pdCIsInVuaXRMYWJlbCIsIl9yZWY1JHBhZFQiLCJfcmVmNSRwYWRCIiwidGlja3MiLCJyb3VuZCIsIkZyYWdtZW50Iiwidmlld0JveCIsInByZXNlcnZlQXNwZWN0UmF0aW8iLCJfcmVmNiIsIngxIiwieTEiLCJ4MiIsInkyIiwibGluZUhlaWdodCIsIl9yZWY3Iiwid2hpdGVTcGFjZSIsImNhblBhdXNlIiwiZGV2X3N0YXRzIiwic21wIiwicGxhbldhaXRpbmdPbmx5Iiwic3RhdHVzVGV4dCIsInRvdGFsIiwiam9iUGhhc2VTaG9ydCIsImlzU3RvcHBpbmdGbG93Iiwic2VjdGlvblRleHROb3ciLCJwYXR0ZXJuIiwiU0VDVElPTl9MQUJFTCIsInNlY3Rpb25UZXh0IiwidGltZVRleHQiLCJzdGF0dXNMaW5lIiwicDk1IiwiYnV0dG9uUmVjdHMiLCJidXR0b25fZXZlbnRzIiwiX2UkZW5kX3MiLCJfQlVUVE9OX0NPTE9SUyRlJGJ1dHQiLCJfQlVUVE9OX0xBQkVMUyRlJGJ1dHQiLCJ4cyIsInN0YXJ0X3MiLCJ4ZSIsImVuZF9zIiwieDAiLCJ5MCIsImJ1dHRvbiIsImxhYmVsIiwiY3giLCJ0b3BZIiwiY2xpcEwiLCJjbGlwUiIsIkJvb2xlYW4iLCJyZCIsIm9rUmVmIiwicmVmX3NwZWVkX2ttaCIsImFjdHVhbF9zcGVlZF9rbWgiLCJmbGV4RGlyZWN0aW9uIiwiZmxleCIsIm1pbkhlaWdodCIsInBhZGRpbmdMZWZ0IiwicGFkZGluZ0JvdHRvbSIsImZsZXhTaHJpbmsiLCJjbGlwUGF0aCIsImZpbGxPcGFjaXR5IiwiYWNjZWxfb3BlbmluZyIsImJyYWtlX29wZW5pbmciLCJwY3QiLCJfcmVmOCIsIl9yZWY5Iiwic2kiLCJvdmVyZmxvd1kiLCJvdmVyZmxvdyIsImxldHRlclNwYWNpbmciLCJ0ZXh0T3ZlcmZsb3ciLCJiaWciLCJib3JkZXJDb2xvciIsImRpc2FibGVkIiwiZGFuZ2VyIiwicHJpbWFyeSIsIkNvbmZpcm1TdG9wUG9wdXAiLCJ1c2VMYXN0U2VxdWVuY2UiLCJsaXZlU2VxIiwiX1JlYWN0MiIsIl91c2VTdGF0ZTIzIiwiX3VzZVN0YXRlMjQiLCJzZXRMYXN0IiwicHJldlJlZiIsImxvYWQiLCJfbG9hZCIsIl9jYWxsZWU4IiwicmVzIiwiX2okbGFzdF9zZXF1ZW5jZSIsImoiLCJfdDIiLCJfY29udGV4dDgiLCJvayIsImpzb24iLCJsYXN0X3NlcXVlbmNlIiwibGl2ZUtleSIsInNlcXVlbmNlX2lkIiwic3RhcnRlZF9hdCIsInNldFRpbWVvdXQiLCJTRVFfU1RBVEVfSU5GTyIsImNvbXBsZXRlZCIsImxldmVsIiwic3RvcHBlZCIsImVycm9yIiwiZW1lcmdlbmN5IiwiU0VRX1RJTlQiLCJmZyIsImJnIiwid2FybiIsIm5nIiwiU2VxdWVuY2VQcm9ncmVzcyIsIl9yZWYwIiwiX3JlZjAkaW5saW5lIiwiaW5saW5lIiwiX3dpbmRvdzMiLCJUYWciLCJjeWNsZSIsImN5Y2xlcyIsInN0ZXBfbm8iLCJzdGVwc190b3RhbCIsInJlZl9uYW1lIiwic3RlcF9yZXBlYXQiLCJzdGVwX3JlcGVhdHMiLCJydW5fbm8iLCJydW5zX3RvdGFsIiwiU2VxdWVuY2VSZXN1bHRCYW5uZXIiLCJfcmVmMSIsIl9TRVFfU1RBVEVfSU5GTyRzZXEkcyIsIm9uRGlzbWlzcyIsIm9uTG9ncyIsIl93aW5kb3c0IiwiaW5mbyIsInJlc3VsdHMiLCJmaW5hbF9zdGF0dXMiLCJnaG9zdCIsIkF1dG9Ecml2ZVNjcmVlbiIsIl9yZWFsdGltZURhdGEkam9iMiIsIl9yZWFsdGltZURhdGEkc2VxdWVuYzIiLCJfcmVhbHRpbWVEYXRhJGpvYjMiLCJfcmVhbHRpbWVEYXRhJHNlcXVlbmMzIiwiX3JlYWx0aW1lRGF0YSRqb2I0IiwiX3JlYWx0aW1lRGF0YSRzZXF1ZW5jNCIsIl9SZWFjdDMiLCJfdXNlQ29udGV4dDIiLCJhY3RpdmVQcm9maWxlSWQiLCJzZWxNb2RlSWQiLCJzZWxNb2RlTmFtZSIsInNlbE1vZGVLaW5kIiwiX3dpbmRvdzUiLCJWYWxpZGF0aW9uUG9wdXAiLCJOb3RlIiwiUGlsbCIsIl91c2VTdGF0ZTI1IiwiX3VzZVN0YXRlMjYiLCJwb3B1cCIsInNldFBvcHVwIiwiX3VzZVN0YXRlMjciLCJfdXNlU3RhdGUyOCIsInByb2ZpbGUiLCJzZXRQcm9maWxlIiwiX3VzZVN0YXRlMjkiLCJfdXNlU3RhdGUzMCIsImRpc21pc3NlZEpvYklkIiwic2V0RGlzbWlzc2VkSm9iSWQiLCJfdXNlU3RhdGUzMSIsIl91c2VTdGF0ZTMyIiwiZGlzbWlzc2VkU2VxIiwic2V0RGlzbWlzc2VkU2VxIiwicnVuSm9iIiwicnVuU2VxIiwiZm9sbG93c1J1bm5pbmciLCJfcnVuU2VxJHNlcXVlbmNlX2lkIiwiX3J1blNlcSRuYW1lIiwiX3J1bkpvYiRtb2RlX25hbWUiLCJtb2RlX25hbWUiLCJfcnVuSm9iJHNjaGVkdWxlX25hbWUiLCJzY2hlZHVsZV9uYW1lIiwiaXNTY2hlZHVsZSIsImlzU2VxdWVuY2UiLCJsYXN0Sm9iIiwidXNlTGFzdEpvYiIsImxhc3RTZXEiLCJkZXZMaW1pdFMiLCJwYXJzZUZsb2F0IiwiVVJMU2VhcmNoUGFyYW1zIiwibG9jYXRpb24iLCJzZWFyY2giLCJnZXQiLCJOdW1iZXIiLCJpc0Zpbml0ZSIsIl91bnVzZWQiLCJtaW5fYWNjZWxfbWVhc3VyZWQiLCJtaW5fYnJha2VfbWVhc3VyZWQiLCJsZWFybmVkIiwiUE9QVVBfQ09ORklHIiwibm9fcHJvZmlsZSIsImFjdGlvbkxhYmVsIiwibmF2Iiwibm9fbWluIiwibm9fbGVhcm5lZCIsIm5vX21vZGUiLCJ3c1JlYWR5IiwiY2ZnIiwiam9iS2luZHMiLCJzaG93UmVzdWx0IiwiZXhpdF9jb2RlIiwicmVzdWx0Iiwic2hvd1NlcVJlc3VsdCIsInN1bW1hcnkiLCJsaW1pdF9zIiwib25BY3Rpb24iXSwic291cmNlcyI6WyIvc3RhdGljL2pzL3NjcmVlbnMvYXV0by1kcml2ZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyDilIDilIAgQXV0by1kcml2ZSAvIGxlYXJuaW5nIG1vbml0b3Igc2NyZWVu77yI5q61MTEgVUkg6KaL55u044GX77yJ4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4vLyA05q6144Os44Kk44Ki44Km44OI77yI57im44Gu5q+U546HIOi7iumAnyAxIDog44Oa44OA44OrIDEgOiDpgLLmjZcgMC41IDog5oOF5aCxIDAuNeOAgueUu+mdouOBrumrmOOBleOBq+WQiOOCj+OBm+OBpuS8uOe4ruOBl+OAgeODmuODvOOCuOOBr+OCueOCr+ODreODvOODq+OBl+OBquOBhO+8iVxuLy8gICDou4rpgJ/jgrDjg6njg5UgLyDjg5rjg4Djg6vplovluqbjgrDjg6njg5XvvIjjg5zjgr/jg7PmirzkuIvjga7nn6nlvaLjgaTjgY3vvIkgLyDpgLLmjZfvvIjjg6Ljg7zjg4njga7lhajkvZPpgLLmjZfjgILlrabnv5Ljga/mrrXpmo7ooajnpLrvvIkgL1xuLy8gICDmg4XloLEx6KGM77yI5bemOiDlrp/ou4rpgJ/jg7vplovluqbjgIHkuK06IOeKtuaFi+OBriAxIOihjOOAgeWPszog44CM5LiA5pmC5YGc5q2i44CN77yI44Oi44O844OJ6LWw6KGM44Gu44G/77yJ44Go44CM6LWw6KGM57WC5LqG44CN77yJXG4vLyDpnZ7luLjlgZzmraLjg5zjgr/jg7Pjga/jgZPjga7nlLvpnaLjgavlh7rjgZXjgarjgYTjgIJzaG93UmVmTGluZT1mYWxzZe+8iOWtpue/kumBi+i7ouODu+OCueOCseOCuOODpeODvOODq++8ieOBr+Wfuua6luOBrue3muODu+OCq+ODvOODluOCkuWHuuOBleOBquOBhOOAglxuLy8g5p6gNOOBruWfuua6li/lgY/lt67jga7ooYzjga8gc2hvd0RldkxpbmXvvIjotbDooYzjg6Ljg7zjg4njg7vjgrfjg7zjgrHjg7Pjgrnjg7vjgrnjgrHjgrjjg6Xjg7zjg6vjgaflh7rjgZnjgILlrabnv5LpgYvou6Ljga/lh7rjgZXjgarjgYTvvInjgIJcblxuLy8g44Oc44K/44Oz77yI44K544K/44O844OI44O7UOODu07jg7tE77yJ44Gu6Imy44CC44Oa44OA44Or44Gu57ea77yI44Ki44Kv44K744OrICM3OGM4ZjDjg7vjg5bjg6zjg7zjgq0gI2YwNzA3MO+8ieOBqOWMuuWIpeOBmeOCi1xuY29uc3QgQlVUVE9OX0NPTE9SUyA9IHsgc3RhcnQ6ICcjYjU4Y2YwJywgUDogJyNlMGIwMzAnLCBOOiAnIzU4ZDBiMCcsIEQ6ICcjZjA5MGMwJyB9O1xuY29uc3QgQlVUVE9OX0xBQkVMUyA9IHsgc3RhcnQ6ICfjgrnjgr/jg7zjg4gnLCBQOiAnUCcsIE46ICdOJywgRDogJ0QnIH07XG4vLyDjg5rjg4Djg6vjga7nuKbou7jvvIgw44CcMTAwJe+8ieOBruS4iuOBp+OAgeODnOOCv+ODs+OBr+OAjOaKvOOBl+OBpuOBhOOBquOBhCA9IDDjg7vmirzjgZfjgabjgYTjgosgPSA1MOOAjVxuY29uc3QgQlVUVE9OX1BSRVNTRURfTEVWRUwgPSA1MDtcbi8vIOODreOCsOeUu+mdouOBrui1sOihjOOCsOODqeODleOCguWQjOOBmOiJsuODu+mrmOOBleOCkuS9v+OBhu+8iGxvZ3MuanMg44GvIGF1dG8tZHJpdmUuanMg44Gu5b6M44Gr6Kqt44G/6L6844G+44KM44KL77yJXG53aW5kb3cuQlVUVE9OX0NPTE9SUyA9IEJVVFRPTl9DT0xPUlM7XG53aW5kb3cuQlVUVE9OX0xBQkVMUyA9IEJVVFRPTl9MQUJFTFM7XG53aW5kb3cuQlVUVE9OX1BSRVNTRURfTEVWRUwgPSBCVVRUT05fUFJFU1NFRF9MRVZFTDtcblxuLy8g6KiI55S744Gu5LqL5YmN5L2c5oiQ44Gk44GN44Gu6ZaL5aeL56K66KqN44Od44OD44OX44Ki44OD44OX77yIQ29uZmlybVN0b3BQb3B1cCDjgajlkIzjgZjopovjgZ/nm67jgILoqIjnlLvjgYzjgafjgY3jgabjgYvjgonlh7rjgZnjga7jgafjgIHjga/jgYTvvI/jgYTjgYTjgYjjgaDjgZHvvIlcbmZ1bmN0aW9uIFByZXBhcmVDb25maXJtUG9wdXAoeyBtZXNzYWdlLCBvblllcywgb25ObyB9KSB7XG4gIGNvbnN0IHsgSU5LLCBQQVBFUiB9ID0gd2luZG93O1xuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgIHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBpbnNldDogMCwgekluZGV4OiA5OTgsXG4gICAgICBiYWNrZ3JvdW5kOiAncmdiYSgzMCwyMCwyMCwwLjQ1KScsXG4gICAgICBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsXG4gICAgfX0+XG4gICAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICAgIGJhY2tncm91bmQ6IFBBUEVSLCBib3JkZXI6IGAycHggc29saWQgJHtJTkt9YCxcbiAgICAgICAgYm9yZGVyUmFkaXVzOiA4LCBwYWRkaW5nOiAnMzJweCA0NHB4JyxcbiAgICAgICAgdGV4dEFsaWduOiAnY2VudGVyJywgYm94U2hhZG93OiAnNHB4IDRweCAwIHJnYmEoMCwwLDAsMC4yKScsXG4gICAgICAgIHRyYW5zZm9ybTogJ3JvdGF0ZSgtMC4zZGVnKScsIG1pbldpZHRoOiAzMjAsXG4gICAgICAgIGZvbnRGYW1pbHk6IFwiJ01laXJ5byBVSScsICdNZWlyeW8nLCAnWXUgR290aGljIFVJJywgc2Fucy1zZXJpZlwiLFxuICAgICAgfX0+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDI0LCBmb250V2VpZ2h0OiA3MDAsIG1hcmdpbkJvdHRvbTogMjQsIGNvbG9yOiBJTksgfX0+e21lc3NhZ2V9PC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDE2LCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicgfX0+XG4gICAgICAgICAgPGRpdiBvbkNsaWNrPXtvblllc30gc3R5bGU9e3tcbiAgICAgICAgICAgIGRpc3BsYXk6ICdpbmxpbmUtZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsXG4gICAgICAgICAgICBib3JkZXI6ICcycHggc29saWQgIzk0MzAzMCcsIGJvcmRlclJhZGl1czogNiwgcGFkZGluZzogJzEwcHggMzJweCcsXG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiAnIzJhMTIxMicsIGNvbG9yOiAnI2UwNTA1MCcsXG4gICAgICAgICAgICBmb250V2VpZ2h0OiA3MDAsIGZvbnRTaXplOiAxOCwgZm9udEZhbWlseTogJ2luaGVyaXQnLFxuICAgICAgICAgICAgY3Vyc29yOiAncG9pbnRlcicsXG4gICAgICAgICAgICBib3hTaGFkb3c6ICcycHggMnB4IDAgcmdiYSgwLDAsMCwwLjQpJyxcbiAgICAgICAgICB9fT7jga/jgYQ8L2Rpdj5cbiAgICAgICAgICA8ZGl2IG9uQ2xpY2s9e29uTm99IHN0eWxlPXt7XG4gICAgICAgICAgICBkaXNwbGF5OiAnaW5saW5lLWZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLFxuICAgICAgICAgICAgYm9yZGVyOiBgMnB4IHNvbGlkICR7SU5LfWAsIGJvcmRlclJhZGl1czogNiwgcGFkZGluZzogJzEwcHggMzJweCcsXG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiBQQVBFUiwgY29sb3I6IElOSyxcbiAgICAgICAgICAgIGZvbnRXZWlnaHQ6IDcwMCwgZm9udFNpemU6IDE4LCBmb250RmFtaWx5OiAnaW5oZXJpdCcsIGN1cnNvcjogJ3BvaW50ZXInLFxuICAgICAgICAgICAgYm94U2hhZG93OiAnMnB4IDJweCAwIHJnYmEoMCwwLDAsMC40KScsXG4gICAgICAgICAgfX0+44GE44GE44GIPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbmZ1bmN0aW9uIERyaXZlTW9uaXRvclNjcmVlbih7XG4gIHNob3dSZWZMaW5lID0gdHJ1ZSwgcHJvZmlsZU1heFNwZWVkID0gbnVsbCxcbiAgLy8g5p6gM+OBq+WFqOS9k+mAsuaNl+OBruWbs+OCkuWHuuOBmeOBi++8iOaXouWumuOBryBzaG93UmVmTGluZSDjgajlkIzjgZjjgILjgrfjg7zjgrHjg7Pjgrnjga/otbDooYzkuK3jga7miYvpoIbjgYzjg6Ljg7zjg4njga7jgajjgY3jgaDjgZHlm7PjgpLlh7rjgZnvvIlcbiAgc2hvd1Byb2dyZXNzRmlndXJlID0gc2hvd1JlZkxpbmUsXG4gIC8vIOaeoDTjga7jgIzln7rmupYgLyDlgY/lt67jgI3jga7ooYzjgpLlh7rjgZnjgYvvvIjml6Llrprjga8gc2hvd1JlZkxpbmUg44Go5ZCM44GY44CC44K344O844Kx44Oz44K544O744K544Kx44K444Ol44O844Or44Gv5Z+65rqW44Gu57ea44KS5Ye644GV44Gq44GE44GM44CB6KGM44Gv5Ye644GZ77yJXG4gIHNob3dEZXZMaW5lID0gc2hvd1JlZkxpbmUsXG4gIGRyaXZlU3RhcnRQYXRoID0gJy9hcGkvdjEvZHJpdmUvc3RhcnQnLCBkcml2ZVN0YXJ0Qm9keSA9IG51bGwsXG4gIC8vIOioiOeUu+OBruS6i+WJjeS9nOaIkOOBpOOBjeOBrumWi+Wni++8iOiHquWLlemBi+i7oueUu+mdouOBoOOBke+8ieOAgntraW5kLCBpZCwgbGltaXRfcz9944CCbnVsbCDjgarjgonlvpPmnaXjga7plovlp4vvvIjlrabnv5LnlLvpnaLjgarjganvvIlcbiAgcHJlcGFyZUJvZHkgPSBudWxsLFxuICBkcml2ZVN0b3BQYXRoID0gJy9hcGkvdjEvZHJpdmUvc3RvcCcsXG4gIGNvbmZpcm1TdGFydE1lc3NhZ2UgPSAn6ZaL5aeL44GX44G+44GZ44GL77yfJywgcmVzdWx0UGFuZWwgPSBudWxsLFxuICBwcm9ncmVzc0xhYmVsID0gbnVsbCxcbiAgLy8g44GT44Gu55S76Z2i44GM5omx44GG44K444On44OW44Gu56iu6aGe77yIbGVhcm5pbmcgLyBtb2RlX2RyaXZlIC8gc2NoZWR1bGXjgILphY3liJfjgoLlj6/vvInjgILliKXjga7nqK7poZ7jga7jgrjjg6fjg5bjgYzotbDjgaPjgabjgYTjgovjgajjgY3jga/plovlp4vjgpLmraLjgoHjgotcbiAgam9iS2luZCA9IG51bGwsXG4gIC8vIOOCt+ODvOOCseODs+OCueOBrueUu+mdojog5q6144Gu5YiH44KM55uu77yI44K444On44OW44GM54Sh44GE6ZaT77yJ44KC44K344O844Kx44Oz44K544GM5YuV44GE44Gm44GE44KM44Gw44CM5a6f6KGM5Lit44CN44Go44G/44Gq44GZXG4gIHNlcU1vZGUgPSBmYWxzZSxcbiAgYnVzeUxhYmVsID0gbnVsbCwgc3RvcExhYmVsID0gJ+i1sOihjOe1guS6hicsIGNvbmZpcm1TdG9wTWVzc2FnZSA9ICfotbDooYzjgpLntYLkuobjgZfjgb7jgZnjgYvvvJ8nLFxuICBzdGFydGVkVG9hc3RNZXNzYWdlID0gJ+i1sOihjOOCkumWi+Wni+OBl+OBvuOBl+OBnycsXG4gIHN0YXJ0RGlzYWJsZWRSZWFzb24gPSBudWxsLFxuICAvLyDjgrfjg7zjgrHjg7Pjgrnjga7plovlp4vliY3jga7mnqAz44O75Z+65rqW44Gu57ea44Gr5L2/44GG77yI6YG444KT44Gg44K344O844Kx44Oz44K544GuIElE44CC6LWw44Gj44Gm44GE44Gq44GE6ZaT44Gg44GR5L2/44GG77yJXG4gIHNlcVByZXZpZXdJZCA9IG51bGwsXG4gIC8vIOWtpue/kuOBrueUu+mdouOBoOOBkTog5Lit5pat44O757WC5LqG44Gu44GC44Go44KC44CB5pyA5b6M44Gu6LWw6KGM44Gu57ea44KS5qyh44Gu44K444On44OW44GM5aeL44G+44KL44G+44Gn5q6L44GZXG4gIGtlZXBUcmFjZUFmdGVyU3RvcCA9IGZhbHNlLFxuICAvLyDnirbmhYvjga7ooYzjga7jgIzljLrplpPjgI3jgavlh7rjgZnmloflrZfvvIjlrabnv5Ljga7nlLvpnaLjga/ku4rjga7mrrXjga7lkI3liY3jgILnhKHjgZHjgozjgbDotbDooYzjg63jgrDjga7ljLrplpPlkI3vvIlcbiAgc2VjdGlvbkxhYmVsID0gbnVsbCxcbn0pIHtcbiAgY29uc3QgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0LCB1c2VDb250ZXh0LCB1c2VSZWYgfSA9IFJlYWN0O1xuICBjb25zdCB7IGFwaUZldGNoLCByZWFsdGltZURhdGEsIHJlYWx0aW1lQnVmLCBhY3RpdmVNb2RlSWQsIGFjdGl2ZU1vZGVOYW1lLCBhY3RpdmVNb2RlS2luZCwgcm9ib3RTdGF0ZSwgc2V0TmF2TG9jaywgc2V0TmF2LCByZWNoZWNrU2VsZWN0aW9uIH0gPSB1c2VDb250ZXh0KHdpbmRvdy5BcHBDb250ZXh0KTtcbiAgY29uc3QgeyBJTkssIElOS19TT0ZULCBJTktfTVVURSwgUEFQRVIsIFBBUEVSXzIsIEhBVENILCBCb3gsIEJ0biB9ID0gd2luZG93O1xuXG4gIGNvbnN0IFttb2RlRGV0YWlsLCBzZXRNb2RlRGV0YWlsXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbbm93Uywgc2V0Tm93U10gPSB1c2VTdGF0ZSgwKTtcbiAgY29uc3QgW2NvbmZpcm1TdG9wLCBzZXRDb25maXJtU3RvcF0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtjb25maXJtU3RhcnQsIHNldENvbmZpcm1TdGFydF0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtwcmVwUmVzcCwgc2V0UHJlcFJlc3BdID0gdXNlU3RhdGUobnVsbCk7ICAgICAgIC8vIFBPU1QgL2RyaXZlL3ByZXBhcmUg44Gu5b+c562U77yIV2ViU29ja2V0IOOBriBwcmVwYXJlIOOBjOWxiuOBj+OBvuOBp+OBruS7o+OCj+OCiu+8iVxuICBjb25zdCBbc3RhcnRpbmdHbywgc2V0U3RhcnRpbmdHb10gPSB1c2VTdGF0ZShmYWxzZSk7ICAvLyDjgIzjga/jgYTjgI3jgpLmirzjgZfjgabjgYvjgokgcHJlcGFyZSDjgYwgd2FpdGluZyAvIG51bGwg44Gr44Gq44KL44G+44GnXG4gIC8vIOOBk+OBrueUu+mdouOBjOioiOeUu+OBrua6luWCmeOCkuWni+OCgeOBpuOAgeOBvuOBoOOAjOOBr+OBhO+8j+OBhOOBhOOBiOOAjeOBq+etlOOBiOOBpuOBhOOBquOBhO+8iOa6luWCmeS4reOAnOeiuuiqjeODneODg+ODl+OCouODg+ODl++8iVxuICBjb25zdCBbcHJlcE93bmVkLCBzZXRQcmVwT3duZWRdID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBwcmVwT3duZWRSZWYgPSB1c2VSZWYoZmFsc2UpOyAgICAgICAgICAgICAgICAgICAvLyDnlLvpnaLjgpLpm6LjgozjgovjgajjgY3jga7lj5bjgormtojjgZfnlKjvvIjkuIrjgajlkIzjgZjlgKTvvIlcbiAgY29uc3QgW3ByZXBFcnIsIHNldFByZXBFcnJdID0gdXNlU3RhdGUobnVsbCk7ICAgICAgICAgLy8g5rqW5YKZ44Gr5aSx5pWX44GX44Gf55CG55Sx77yI5qyh44Gu6ZaL5aeL44G+44Gn54q25oWL44Gu6KGM44Gr5q6L44GZ77yJXG4gIGNvbnN0IHdhc1dhaXRpbmdSZWYgPSB1c2VSZWYoZmFsc2UpO1xuICBjb25zdCBbaXNEcml2aW5nLCBzZXRJc0RyaXZpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBkcml2ZVN0YXJ0VGltZVJlZiA9IHVzZVJlZihudWxsKTtcbiAgY29uc3QgcGF1c2VkUmVmID0gdXNlUmVmKGZhbHNlKTtcbiAgLy8g44Oi44O844OJ6LWw6KGM44Gu5pmC5Yi744Gv44CB44Op44Oz44OK44O844Gu44Oi44O844OJ44Gu5pmC5Yi777yIbW9kZV90aW1lX3PvvInjgaDjgZHjgafpgLLjgoHjgovvvIjmrrUgQeODu0En77yJ44CCXG4gIC8vICAg44Oi44O844OJ6ZaL5aeL5YmN77yI5rqW5YKZ44O76LWw6KGM5YmN44OB44Kn44OD44Kv77yJ44Gv57WM6YGOIDAg44Gu44G+44G+5q2i44KB44CB44Oi44O844OJ44GM57WC44KP44Gj44Gf5b6M77yI5YGc6LuK44G+44Gn5rib6YCf44Gq44Gp77yJ44Gv5pyA5b6M44Gu5pmC5Yi744Gn5q2i44KB44KLXG4gIGNvbnN0IG1vZGVKb2JJZFJlZiA9IHVzZVJlZihudWxsKTsgICAvLyDku4ropovjgabjgYTjgovjgrjjg6fjg5bvvIjlpInjgo/jgaPjgZ/jgonkuIvjga7ljbDjgpLmiLvjgZnvvIlcbiAgY29uc3QgbW9kZVNlZW5SZWYgPSB1c2VSZWYoZmFsc2UpOyAgIC8vIOOBk+OBruOCuOODp+ODluOBpyBtb2RlX3RpbWVfcyDjgYzkuIDluqbjgafjgoLmnaXjgZ/jgYtcbiAgY29uc3QgbGFzdE1vZGVUUmVmID0gdXNlUmVmKG51bGwpOyAgIC8vIOacgOW+jOOBq+adpeOBnyBtb2RlX3RpbWVfc1xuICBjb25zdCBmcm96ZW5SZWYgPSB1c2VSZWYobnVsbCk7ICAgICAgLy8g44Oi44O844OJ57WC5LqG5b6M44Gr5q2i44KB44Gm44GK44GP5pmC5Yi777yI5q2i44KB44Gm44GE44Gq44GR44KM44GwIG51bGzvvIlcbiAgY29uc3QgcHJlU3RvcFJlZiA9IHVzZVJlZih7IGpvYklkOiBudWxsLCBzZWN0aW9uOiBudWxsLCByZWY6IG51bGwsIGRldjogbnVsbCB9KTsgICAvLyDlgZzmraLjga7mtYHjgozvvIhTVE9QUElOR++8ieOBruWJjeOBruacgOW+jOOBruWMuumWk+ODu+Wfuua6luODu+WBj+W3rlxuICBjb25zdCBbZnJvemVuUywgc2V0RnJvemVuU10gPSB1c2VTdGF0ZShudWxsKTtcbiAgLy8g5a6f5ris44O744Oa44OA44Or44Gu54K577yI5Y+X44GR5Y+W44Gj44Gf44Go44GN44Gu57WM6YGO56eSIHQg44KSIDEg5Zue44Gg44GR5rG644KB44Gm5oyB44Gk44CC5LiA5pmC5YGc5q2i5Lit44KC6YGO5Y6744Gu54K544GM44Ga44KM44Gq44GE77yJXG4gIGNvbnN0IHB0c1JlZiA9IHVzZVJlZih7IGpvYklkOiBudWxsLCBsYXN0VHM6IDAsIGxpc3Q6IFtdIH0pO1xuICBjb25zdCBrZXB0VHJhY2VSZWYgPSB1c2VSZWYobnVsbCk7ICAgLy8ga2VlcFRyYWNlQWZ0ZXJTdG9wOiDotbDooYzkuK3jga7mnIDlvozjga7nt5rvvIh7IGpvYklkLCBub3dTLCBzcGVlZCwgYWNjZWwsIGJyYWtlIH3vvIlcblxuICAvLyDlrp/ooYzkuK3jga7jgrjjg6fjg5bvvIhXZWJTb2NrZXQg44GuIGpvYuOAgue1guOCj+OCi+OBqCBudWxs77yJ44CC44GT44Gu55S76Z2i44Gu44K444On44OW44GL44O75Yil44Gu44K444On44OW44GL44KS5YiG44GR44KLXG4gIGNvbnN0IGxpdmVKb2IgPSByZWFsdGltZURhdGE/LmpvYiA/PyBudWxsO1xuICBjb25zdCBzZXFBY3RpdmUgPSBzZXFNb2RlICYmIHJlYWx0aW1lRGF0YT8uc2VxdWVuY2U/LnN0YXRlID09PSAncnVubmluZyc7XG4gIGNvbnN0IG93bktpbmRzID0gam9iS2luZCA/IFtdLmNvbmNhdChqb2JLaW5kKSA6IG51bGw7XG4gIGNvbnN0IG93bkpvYk5vdyA9ICEhbGl2ZUpvYiAmJiBsaXZlSm9iLmtpbmQgIT09ICdpbnRlcmFjdGl2ZScgJiYgKCFvd25LaW5kcyB8fCBvd25LaW5kcy5pbmNsdWRlcyhsaXZlSm9iLmtpbmQpKTtcbiAgY29uc3Qgb3duSm9iID0gb3duSm9iTm93IHx8IHNlcUFjdGl2ZTtcbiAgcGF1c2VkUmVmLmN1cnJlbnQgPSAhIWxpdmVKb2I/LnBhdXNlZDtcbiAgY29uc3Qgb3RoZXJKb2IgPSAhIWxpdmVKb2IgJiYgIW93bkpvYjtcbiAgLy8g6KiI55S744Gu5LqL5YmN5L2c5oiQ77yIV2ViU29ja2V0IOOBriBwcmVwYXJl77yJ44CCd2FpdGluZ++8neOAjOOBr+OBhOOAjeOBruW+jOOBp+ioiOeUu+OBjOOBvuOBoOe1guOCj+OBo+OBpuOBhOOBquOBhO+8iOOBk+OBrueUu+mdouOBjOW+heOBo+OBpuOBhOOCi++8iVxuICBjb25zdCBwcmVwYXJlID0gcmVhbHRpbWVEYXRhPy5wcmVwYXJlID8/IG51bGw7XG4gIGNvbnN0IHByZXBXYWl0aW5nID0gISFwcmVwYXJlQm9keSAmJiBwcmVwYXJlPy5zdGF0ZSA9PT0gJ3dhaXRpbmcnO1xuICAvLyDjgZPjga7nlLvpnaLjga7jg53jg4Pjg5fjgqLjg4Pjg5fjgYznhKHjgYTjga7jgavoqIjnlLvjga7mupblgpnkuK3vvIjliKXjga7nlLvpnaLjgYzplovjgYTjgabjgYTjgovvvIlcbiAgY29uc3Qgb3RoZXJQcmVwID0gISFwcmVwYXJlQm9keSAmJiAhIXByZXBhcmUgJiYgcHJlcGFyZS5zdGF0ZSAhPT0gJ3dhaXRpbmcnICYmIHByZXBhcmUuc3RhdGUgIT09ICdlcnJvcidcbiAgICAmJiAhcHJlcE93bmVkICYmICFzdGFydGluZ0dvO1xuICAvLyDmupblgpnkuK3vvIjoqIjnlLvjgaXjgY/jgorvvInjgajjgIHoqIjnlLvjgYzjgafjgY3jgabnorroqo3jg53jg4Pjg5fjgqLjg4Pjg5fjgpLlh7rjgZfjgabjgYTjgovplpNcbiAgY29uc3QgcHJlcE5vdyA9IHByZXBSZXNwICYmICFwcmVwYXJlID8gcHJlcFJlc3AgOiBwcmVwYXJlO1xuICBjb25zdCBwcmVwUmVhZHkgPSBwcmVwT3duZWQgJiYgcHJlcE5vdz8uc3RhdGUgPT09ICdyZWFkeSc7XG4gIGNvbnN0IGJ1c3kgPSBvd25Kb2IgfHwgcHJlcFdhaXRpbmc7XG4gIC8vIOWIneacn+WMluODmuODvOOCuOOBruWIneacn+WMluOBjOa4iOOCk+OBp+OBhOOBquOBhOOBqOOAgeODouODvOODiei1sOihjOODu+Wtpue/kuOBr+Wni+OCgeOCieOCjOOBquOBhO+8iEQtMTVj44CC44K144O844OQ44O844KCIDQwOSDjgafmlq3jgovvvInjgIJcbiAgLy8g44K344O844Kx44Oz44K544Gv44Oi44O844OJ44Gu5q6144GM44GC44KL44Go44GN44Gg44GR5pat44KJ44KM44KL44Gu44Gn44CB55S76Z2i44Gn44Gv5q2i44KB44Ga44K144O844OQ44O844Gu5qGI5YaF44Gr5Lu744Gb44KLXG4gIGNvbnN0IG5lZWRzSW5pdCA9ICFzZXFNb2RlICYmIG93bktpbmRzICE9IG51bGwgJiYgb3duS2luZHMubGVuZ3RoID09PSAxXG4gICAgJiYgKG93bktpbmRzWzBdID09PSAnbGVhcm5pbmcnIHx8IG93bktpbmRzWzBdID09PSAnbW9kZV9kcml2ZScpO1xuICBjb25zdCBub3RJbml0aWFsaXplZCA9IG5lZWRzSW5pdCAmJiByZWFsdGltZURhdGE/LmluaXRpYWxpemVkID09PSBmYWxzZTtcbiAgLy8g44Oi44O844OJ6LWw6KGM44O744K544Kx44K444Ol44O844Or77yI44K344O844Kx44Oz44K544Gu5ZCE5q6144KS5ZCr44KA77yJ44Gv44CB5pmC5Yi744KS44Oi44O844OJ44Gu5pmC5Yi777yIbW9kZV90aW1lX3PvvInjgavpmZDjgovjgILlrabnv5LpgYvou6LjgaDjgZHlvpPmnaXjganjgYrjgoogdF9z44CCXG4gIC8vICAg44K444On44OW5Y2Y5L2N44Gn5rG644KB44KL77yI6LWw44Gj44Gm44GE44KL44K444On44OW44Gu56iu6aGe44CC54Sh44GE44Go44GN44Gv55S76Z2i44Gu56iu6aGe77yJ44CC5rqW5YKZ5Lit77yI6KiI55S75L2c44KK77yJ44Gv57WM6YGOIDAg44Gu44G+44G+5q2i44KB44KLXG4gIGNvbnN0IG1vZGVUaW1lZCA9IGxpdmVKb2JcbiAgICA/IChsaXZlSm9iLmtpbmQgPT09ICdtb2RlX2RyaXZlJyB8fCBsaXZlSm9iLmtpbmQgPT09ICdzY2hlZHVsZScpXG4gICAgOiAob3duS2luZHMgIT0gbnVsbCAmJiBvd25LaW5kcy5ldmVyeShrID0+IGsgPT09ICdtb2RlX2RyaXZlJyB8fCBrID09PSAnc2NoZWR1bGUnKSk7XG5cbiAgLy8g44K444On44OW44Gu5a6f6KGM5Lit77yI5Yid5pyf5YyW44O76LWw6KGM44O757WC5LqG5Yem55CG44KS5ZCr44KA77yJ44Gv5LuW44Oa44O844K444G444Gu6Zui6ISx44KS44Ot44OD44KvXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgc2V0TmF2TG9jayhidXN5IHx8IHByZXBPd25lZCk7XG4gICAgcmV0dXJuICgpID0+IHNldE5hdkxvY2soZmFsc2UpO1xuICB9LCBbYnVzeSwgcHJlcE93bmVkXSk7XG5cbiAgLy8g55S76Z2i44KS6Zui44KM44KL44Go44GN44CB5rqW5YKZ5Lit44O744Od44OD44OX44Ki44OD44OX44GM6ZaL44GE44Gf44G+44G+77yI5pyq5Zue562U77yJ44Gq44KJ5rqW5YKZ44KS5Y+W44KK5raI44GZ77yI44OZ44K544OI44Ko44OV44Kp44O844OI77yJXG4gIHVzZUVmZmVjdCgoKSA9PiAoKSA9PiB7XG4gICAgaWYgKHByZXBPd25lZFJlZi5jdXJyZW50ICYmICF3aW5kb3cuX19kcnZWaWV3ZXIpIHtcbiAgICAgIHRyeSB7IGZldGNoKCcvYXBpL3YxL2RyaXZlL3ByZXBhcmUvY2FuY2VsJywgeyBtZXRob2Q6ICdQT1NUJywga2VlcGFsaXZlOiB0cnVlLCBoZWFkZXJzOiB3aW5kb3cuZHJ2Q29udHJvbEhlYWRlcnMoKSB9KTsgfSBjYXRjaCAoZSkgeyAvKiDnhKHoppYgKi8gfVxuICAgIH1cbiAgfSwgW10pO1xuXG4gIC8vIOOAjOOBr+OBhOOAjeOBruW+jOOBrue1jOmBjjogd2FpdGluZyDjgYsgbnVsbCDjgavjgarjgaPjgZ/jgonjgIzjga/jgYTnm7TlvozjgI3jga7ljbDjgpLmiLvjgZnjgIJ3YWl0aW5nIOS4reOBqyBlcnJvciDjgavjgarjgaPjgZ/jgokgMSDlm57jgaDjgZHnn6XjgonjgZvjgotcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIXByZXBhcmVCb2R5KSByZXR1cm47XG4gICAgaWYgKHByZXBhcmU/LnN0YXRlID09PSAnd2FpdGluZycpIHtcbiAgICAgIHdhc1dhaXRpbmdSZWYuY3VycmVudCA9IHRydWU7XG4gICAgICBzZXRTdGFydGluZ0dvKGZhbHNlKTtcbiAgICB9IGVsc2UgaWYgKCFwcmVwYXJlKSB7XG4gICAgICB3YXNXYWl0aW5nUmVmLmN1cnJlbnQgPSBmYWxzZTtcbiAgICAgIHNldFN0YXJ0aW5nR28oZmFsc2UpO1xuICAgIH0gZWxzZSBpZiAocHJlcGFyZS5zdGF0ZSA9PT0gJ2Vycm9yJyAmJiB3YXNXYWl0aW5nUmVmLmN1cnJlbnQpIHtcbiAgICAgIHdhc1dhaXRpbmdSZWYuY3VycmVudCA9IGZhbHNlO1xuICAgICAgc2V0U3RhcnRpbmdHbyhmYWxzZSk7XG4gICAgICB3aW5kb3cuc2hvd1RvYXN0KGDoqIjnlLvjgpLkvZzjgozjgb7jgZvjgpPjgafjgZfjgZ86ICR7cHJlcGFyZS5tZXNzYWdlID8/ICcnfWAsICdlcnJvcicpO1xuICAgIH1cbiAgfSwgW3ByZXBhcmU/LnN0YXRlXSk7XG5cbiAgLy8g5rqW5YKZ44Gr5aSx5pWX44GX44Gf44Go44GNOiAxIOWbnuOBoOOBkeefpeOCieOBm+OAgea6luWCmeOCkuWPluOCiua2iOOBl+OBpumAmuW4uOOBrueUu+mdouOBq+aIu+OBme+8iOeQhueUseOBr+eKtuaFi+OBruihjOOBq+aui+OBme+8iVxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghcHJlcGFyZUJvZHkgfHwgIXByZXBPd25lZFJlZi5jdXJyZW50KSByZXR1cm47XG4gICAgaWYgKHByZXBhcmU/LnN0YXRlICE9PSAnZXJyb3InKSByZXR1cm47XG4gICAgY29uc3QgbXNnID0gcHJlcGFyZS5tZXNzYWdlID8/ICcnO1xuICAgIHByZXBPd25lZFJlZi5jdXJyZW50ID0gZmFsc2U7XG4gICAgc2V0UHJlcE93bmVkKGZhbHNlKTtcbiAgICBzZXRQcmVwUmVzcChudWxsKTtcbiAgICBzZXRQcmVwRXJyKG1zZyk7XG4gICAgd2luZG93LnNob3dUb2FzdChg5rqW5YKZ44Gn44GN44G+44Gb44KT44Gn44GX44GfOiAke21zZ31gLCAnZXJyb3InKTtcbiAgICBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2RyaXZlL3ByZXBhcmUvY2FuY2VsJyk7XG4gIH0sIFtwcmVwYXJlPy5zdGF0ZSwgcHJlcE93bmVkXSk7XG5cbiAgLy8g6LWw6KGM5Lit77yIUlVOTklOR++8ieOBruOBv+e1jOmBjuaZgumWk+OCkumAsuOCgeOCi+OAguOCsOODqeODleOBruaoquOCueOCr+ODreODvOODq+OCkua7keOCieOBi+OBq+OBmeOCi+OBn+OCgeOAgVxuICAvLyDmlbTmlbDnp5Ljga4gc2V0SW50ZXJ2YWwg44Gn44Gv44Gq44GPIHJlcXVlc3RBbmltYXRpb25GcmFtZSDjgaflsI/mlbDnp5LvvIhub3dT77yJ44KS5pu05paw44GZ44KL44CCXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgZHJpdmluZyA9IHJvYm90U3RhdGUgPT09ICdSVU5OSU5HJztcbiAgICBpZiAoIWRyaXZpbmcpIHtcbiAgICAgIGRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgbW9kZVNlZW5SZWYuY3VycmVudCA9IGZhbHNlO1xuICAgICAgbGFzdE1vZGVUUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgZnJvemVuUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgc2V0RnJvemVuUyhudWxsKTtcbiAgICAgIHNldElzRHJpdmluZyhmYWxzZSk7XG4gICAgICBzZXROb3dTKDApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAvLyDjg6Ljg7zjg4nmmYLliLvjgafli5XjgY/jgrjjg6fjg5bjga/jgIHjg6Ljg7zjg4njga7mmYLliLvjgYzmnaXjgovjgb7jgafvvIjkuIvjga7nva7jgY3nm7TjgZfjgafvvInotbfngrnjgpLnva7jgYvjgarjgYRcbiAgICBpZiAoIWRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgJiYgIW1vZGVUaW1lZCkge1xuICAgICAgZHJpdmVTdGFydFRpbWVSZWYuY3VycmVudCA9IERhdGUubm93KCk7XG4gICAgICBzZXRJc0RyaXZpbmcodHJ1ZSk7XG4gICAgfVxuICAgIGxldCByYWY7XG4gICAgbGV0IGxhc3QgPSBEYXRlLm5vdygpO1xuICAgIGNvbnN0IHRpY2sgPSAoKSA9PiB7XG4gICAgICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICAgICAgLy8g5LiA5pmC5YGc5q2i5Lit44Gv44Oi44O844OJ44Gu5pmC5Yi744GM5q2i44G+44KL44Gu44Gn44CB6LW354K544KS6YCy44KB44Gm57WM6YGO56eS44KS5q2i44KB44KLXG4gICAgICBpZiAoZHJpdmVTdGFydFRpbWVSZWYuY3VycmVudCAmJiBwYXVzZWRSZWYuY3VycmVudCkgZHJpdmVTdGFydFRpbWVSZWYuY3VycmVudCArPSBub3cgLSBsYXN0O1xuICAgICAgbGFzdCA9IG5vdztcbiAgICAgIGlmIChkcml2ZVN0YXJ0VGltZVJlZi5jdXJyZW50KSBzZXROb3dTKChub3cgLSBkcml2ZVN0YXJ0VGltZVJlZi5jdXJyZW50KSAvIDEwMDApO1xuICAgICAgcmFmID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICAgIH07XG4gICAgcmFmID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICAgIHJldHVybiAoKSA9PiBjYW5jZWxBbmltYXRpb25GcmFtZShyYWYpO1xuICB9LCBbcm9ib3RTdGF0ZSwgbW9kZVRpbWVkXSk7XG5cbiAgLy8g44Oi44O844OJ6LWw6KGM44Gv44CB44Op44Oz44OK44O844GuIHNhbXBsZSDjga7jg6Ljg7zjg4njga7mmYLliLvvvIhtb2RlX3RpbWVfc++8ieOBq+WQiOOCj+OBm+OBpui1t+eCueOCkue9ruOBjeebtOOBmeOAglxuICAvLyBSVU5OSU5HIOOBq+OBr+ioiOeUu+OCkuS9nOOCi+aZgumWk++8iOaVsOWIhu+8ieOCguWFpeOCi+OBruOBp+OAgeWjgeaZguioiOOBoOOBkeOBoOOBqOe1jOmBjuODu+mAsuaNl+ODu+OCsOODqeODleOBruS9jee9ruOBjOOBneOBruWIhuOBmuOCjOOCi++8iDIwMjYtMTEtMTYg5q61Oe+8ieOAglxuICAvLyDmmYLliLvjgYzpo5vjgpPjgaDjgajjgY3vvIhEIOW+heOBoeOBp+ODouODvOODieOCkuatouOCgeOBn+etie+8ieOBoOOBkee9ruOBjeebtOOBl+OAgeaZruauteOBr+WjgeaZguioiOOBp+OBquOCgeOCieOBi+OBq+mAsuOCgeOCi+OAglxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmIChtb2RlVGltZWQpIHtcbiAgICAgIGNvbnN0IGppZCA9IGxpdmVKb2I/LmpvYl9pZCA/PyBudWxsO1xuICAgICAgaWYgKG1vZGVKb2JJZFJlZi5jdXJyZW50ICE9PSBqaWQpIHtcbiAgICAgICAgbW9kZUpvYklkUmVmLmN1cnJlbnQgPSBqaWQ7XG4gICAgICAgIG1vZGVTZWVuUmVmLmN1cnJlbnQgPSBmYWxzZTtcbiAgICAgICAgbGFzdE1vZGVUUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgICBmcm96ZW5SZWYuY3VycmVudCA9IG51bGw7XG4gICAgICAgIHNldEZyb3plblMobnVsbCk7XG4gICAgICAgIGRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgPSBudWxsOyAgIC8vIOWIpeOBruOCuOODp+ODlu+8iOOCt+ODvOOCseODs+OCueOBruasoeOBruauteOBquOBqe+8ieOBr+OAgeODouODvOODieOBruaZguWIu+OBjOadpeOCi+OBvuOBp+e1jOmBjiAwXG4gICAgICAgIHNldElzRHJpdmluZyhmYWxzZSk7XG4gICAgICAgIHNldE5vd1MoMCk7XG4gICAgICB9XG4gICAgICBpZiAocm9ib3RTdGF0ZSAhPT0gJ1JVTk5JTkcnKSByZXR1cm47XG4gICAgICBjb25zdCBtID0gbGl2ZUpvYj8uc2FtcGxlPy5tb2RlX3RpbWVfcztcbiAgICAgIGlmIChtID09IG51bGwpIHtcbiAgICAgICAgLy8g6ZaL5aeL5YmN44Gv5L2V44KC44GX44Gq44GE77yI57WM6YGOIDDjg7votbfngrnjgarjgZfvvInjgILjg6Ljg7zjg4njgYzntYLjgo/jgaPjgZ/lvozjga/mnIDlvozjga7mmYLliLvjgpLopprjgYjjgabjgYrjgY/vvIjntYzpgY7jg7votaTnt5rjgaDjgZHjgYzkvb/jgYbjgILmqKrou7jjga/lo4HmmYLoqIjjgafpgLLjgoHjgovvvIlcbiAgICAgICAgLy8g5Lit5pat77yIc3RvcF9yZXF1ZXN0ZWTvvInlvozjga7lgZzmraLjga7mtYHjgozjga/opprjgYjjgarjgYRcbiAgICAgICAgaWYgKCFsaXZlSm9iPy5zdG9wX3JlcXVlc3RlZCAmJiBtb2RlU2VlblJlZi5jdXJyZW50ICYmIGZyb3plblJlZi5jdXJyZW50ID09IG51bGwgJiYgbGFzdE1vZGVUUmVmLmN1cnJlbnQgIT0gbnVsbCkge1xuICAgICAgICAgIGZyb3plblJlZi5jdXJyZW50ID0gbGFzdE1vZGVUUmVmLmN1cnJlbnQ7XG4gICAgICAgICAgc2V0RnJvemVuUyhsYXN0TW9kZVRSZWYuY3VycmVudCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgbW9kZVNlZW5SZWYuY3VycmVudCA9IHRydWU7XG4gICAgICBsYXN0TW9kZVRSZWYuY3VycmVudCA9IG07XG4gICAgICBpZiAoZnJvemVuUmVmLmN1cnJlbnQgIT0gbnVsbCkgeyBmcm96ZW5SZWYuY3VycmVudCA9IG51bGw7IHNldEZyb3plblMobnVsbCk7IH1cbiAgICAgIGNvbnN0IGFuY2hvck0gPSBEYXRlLm5vdygpIC0gbSAqIDEwMDA7XG4gICAgICBpZiAoIWRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgfHwgbGl2ZUpvYj8ucGF1c2VkIHx8IE1hdGguYWJzKGRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgLSBhbmNob3JNKSA+IDMwMCkge1xuICAgICAgICBkcml2ZVN0YXJ0VGltZVJlZi5jdXJyZW50ID0gYW5jaG9yTTtcbiAgICAgICAgc2V0SXNEcml2aW5nKHRydWUpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAvLyDlrabnv5LpgYvou6Ljga/jg6Ljg7zjg4njga7mmYLliLvjgYznhKHjgYTjga7jgafjgIHjg6njg7Pjg4rjg7zjga7ntYzpgY7vvIh0X3PjgILotbDooYzliY3jg4Hjgqfjg4Pjgq/jgYvjgonvvInjgavlkIjjgo/jgZvjgotcbiAgICBjb25zdCBtdCA9IGxpdmVKb2I/LnNhbXBsZT8ubW9kZV90aW1lX3MgPz8gbGl2ZUpvYj8uc2FtcGxlPy50X3M7XG4gICAgaWYgKHJvYm90U3RhdGUgIT09ICdSVU5OSU5HJyB8fCBtdCA9PSBudWxsKSByZXR1cm47XG4gICAgY29uc3QgYW5jaG9yID0gRGF0ZS5ub3coKSAtIG10ICogMTAwMDtcbiAgICBpZiAoIWRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgfHwgbGl2ZUpvYj8ucGF1c2VkIHx8IE1hdGguYWJzKGRyaXZlU3RhcnRUaW1lUmVmLmN1cnJlbnQgLSBhbmNob3IpID4gMzAwKSB7XG4gICAgICBkcml2ZVN0YXJ0VGltZVJlZi5jdXJyZW50ID0gYW5jaG9yO1xuICAgICAgc2V0SXNEcml2aW5nKHRydWUpO1xuICAgIH1cbiAgfSwgW3JlYWx0aW1lRGF0YSwgcm9ib3RTdGF0ZV0pO1xuXG4gIC8vIOihqOekuueUqOOBruaVtOaVsOenku+8iG1tOnNzIOODqeODmeODq+OBr+enkuWNmOS9jeOBp+WNgeWIhu+8iVxuICAvLyDjg6Ljg7zjg4nmmYLliLvjga7jgrjjg6fjg5bvvIjotbDooYzjg6Ljg7zjg4njg7vjgrnjgrHjgrjjg6Xjg7zjg6vjg7vjgrfjg7zjgrHjg7Pjgrnjga7mrrXvvInjga/jgIHntYzpgY7jgajmnqAz44Gu6LWk57ea44KS5qyh44Gu5pmC5Yi744Gn5q2i44KB44KLXG4gIC8vICAgKDEpIOODouODvOODieOBjOe1guOCj+OBo+OBn+W+jOOBr+acgOW+jOOBruODouODvOODieOBruaZguWIu++8iGZyb3plblPvvInjgIEoMikg6LWw6KGM57WC5LqG44KS5oq844GX44Gf5b6M44Gv44Gd44Gu5pmC44GuIG5vd1PjgILlhYjjgavmnaXjgZ/mlrlcbiAgY29uc3Qgc3RvcEhvbGRSZWYgPSB1c2VSZWYoeyBqb2JJZDogbnVsbCwgczogbnVsbCB9KTtcbiAgY29uc3QgaG9sZEpvYklkID0gbGl2ZUpvYj8uam9iX2lkID8/IG51bGw7XG4gIGlmIChzdG9wSG9sZFJlZi5jdXJyZW50LmpvYklkICE9PSBob2xkSm9iSWQpIHN0b3BIb2xkUmVmLmN1cnJlbnQgPSB7IGpvYklkOiBob2xkSm9iSWQsIHM6IG51bGwgfTtcbiAgaWYgKG1vZGVUaW1lZCAmJiBsaXZlSm9iPy5zdG9wX3JlcXVlc3RlZCkge1xuICAgIGlmIChzdG9wSG9sZFJlZi5jdXJyZW50LnMgPT0gbnVsbCkgc3RvcEhvbGRSZWYuY3VycmVudC5zID0gbm93UztcbiAgfSBlbHNlIHtcbiAgICBzdG9wSG9sZFJlZi5jdXJyZW50LnMgPSBudWxsO1xuICB9XG4gIGNvbnN0IGhvbGRDYW5kcyA9IG1vZGVUaW1lZCA/IFtmcm96ZW5TLCBzdG9wSG9sZFJlZi5jdXJyZW50LnNdLmZpbHRlcih2ID0+IHYgIT0gbnVsbCkgOiBbXTtcbiAgY29uc3Qgc2hvd25Ob3dTID0gaG9sZENhbmRzLmxlbmd0aCA+IDAgPyBNYXRoLm1pbihub3dTLCAuLi5ob2xkQ2FuZHMpIDogbm93UztcbiAgY29uc3QgZWxhcHNlZCA9IE1hdGguZmxvb3Ioc2hvd25Ob3dTKTtcblxuICAvLyDotbDjgaPjgabjgYTjgovjg6Ljg7zjg4notbDooYzjga7jgrjjg6fjg5bjgYzjgYLjgozjgbDjgIHnlLvpnaLjga7pgbjmip7jgojjgorlhKrlhYjjgZfjgabjgZ3jga7jg6Ljg7zjg4njga7ln7rmupbjgpLoqq3jgoDvvIjmrrUgQu+8iVxuICBjb25zdCBqb2JNb2RlSWQgPSBsaXZlSm9iPy5raW5kID09PSAnbW9kZV9kcml2ZScgPyAobGl2ZUpvYi5tb2RlX2lkID8/IG51bGwpIDogbnVsbDtcbiAgLy8g44K344O844Kx44Oz44K544Gu6ZaL5aeL5YmNOiDmnIDliJ3jga7jg6Ljg7zjg4njga7mrrXjga7ln7rmupbou4rpgJ/jgafmnqAz44KS5o+P44GP77yI44Gd44Gu44Oi44O844OJ44Gu5q6144KS6LWw44KK5Ye644GX44Gf44Go44GN44Go5ZCM44GY5Zuz44CCXG4gIC8vICAg6ZaL5aeL44Gn5Zuz44Gu5b2i44GM5aSJ44KP44KJ44Gq44GE44KI44GG44Gr44GZ44KL44CCQ0xBVURFLm1k44CM44OV44Ot44Oz44OI44Ko44Oz44OJ44CN77yJXG4gIGNvbnN0IFtzZXFQcmV2aWV3LCBzZXRTZXFQcmV2aWV3XSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBwcmV2aWV3QWN0aXZlID0gISFzZXFQcmV2aWV3SWQgJiYgIWxpdmVKb2IgJiYgIXNlcUFjdGl2ZTtcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIXNlcVByZXZpZXdJZCkgeyBzZXRTZXFQcmV2aWV3KG51bGwpOyByZXR1cm47IH1cbiAgICBsZXQgYWxpdmUgPSB0cnVlO1xuICAgIChhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBzZXEgPSBhd2FpdCBhcGlGZXRjaCgnR0VUJywgYC9hcGkvdjEvc2VxdWVuY2VzLyR7c2VxUHJldmlld0lkfWApO1xuICAgICAgaWYgKCFhbGl2ZSB8fCAhc2VxKSB7IGlmIChhbGl2ZSkgc2V0U2VxUHJldmlldyhudWxsKTsgcmV0dXJuOyB9XG4gICAgICBjb25zdCBzdGVwcyA9IHNlcS5zdGVwcyA/PyBbXTtcbiAgICAgIGNvbnN0IGZpcnN0TW9kZSA9IHN0ZXBzLmZpbmQoc3QgPT4gc3Qua2luZCA9PT0gJ21vZGUnICYmICFzdC5taXNzaW5nKTtcbiAgICAgIGNvbnN0IG1vZGUgPSBmaXJzdE1vZGUgPyBhd2FpdCBhcGlGZXRjaCgnR0VUJywgYC9hcGkvdjEvbW9kZXMvJHtmaXJzdE1vZGUucmVmX2lkfWApIDogbnVsbDtcbiAgICAgIGlmICghYWxpdmUpIHJldHVybjtcbiAgICAgIGNvbnN0IHJlZiA9IG1vZGU/LnJlZmVyZW5jZV9zcGVlZCA/PyBbXTtcbiAgICAgIGNvbnN0IGZpcnN0ID0gc3RlcHNbMF07XG4gICAgICBzZXRTZXFQcmV2aWV3KHsgaWQ6IHNlcVByZXZpZXdJZCxcbiAgICAgICAgc2VnczogcmVmLmxlbmd0aCA+IDAgPyBbcmVmXSA6IFtdLFxuICAgICAgICB0b3RhbFM6IHJlZi5sZW5ndGggPiAwID8gcmVmW3JlZi5sZW5ndGggLSAxXS50aW1lX3MgOiAwLFxuICAgICAgICBtYXhTcGQ6IHJlZi5yZWR1Y2UoKG0sIHApID0+IE1hdGgubWF4KG0sIHAuc3BlZWRfa21oKSwgMCksXG4gICAgICAgIGZpcnN0TW9kZUlkOiBmaXJzdCAmJiBmaXJzdC5raW5kID09PSAnbW9kZScgJiYgIWZpcnN0Lm1pc3NpbmcgPyBmaXJzdC5yZWZfaWQgOiBudWxsIH0pO1xuICAgIH0pKCk7XG4gICAgcmV0dXJuICgpID0+IHsgYWxpdmUgPSBmYWxzZTsgfTtcbiAgfSwgW3NlcVByZXZpZXdJZF0pO1xuICBjb25zdCBwcmV2aWV3T2sgPSBwcmV2aWV3QWN0aXZlICYmIHNlcVByZXZpZXcgJiYgc2VxUHJldmlldy5pZCA9PT0gc2VxUHJldmlld0lkO1xuICBjb25zdCByZWZNb2RlSWQgPSBqb2JNb2RlSWQgPz8gKGFjdGl2ZU1vZGVLaW5kID09PSAnbW9kZScgPyBhY3RpdmVNb2RlSWQgOiBudWxsKVxuICAgID8/IChwcmV2aWV3T2sgPyBzZXFQcmV2aWV3LmZpcnN0TW9kZUlkIDogbnVsbCk7XG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKHJlZk1vZGVJZCkge1xuICAgICAgc2V0TW9kZURldGFpbChwcmV2ID0+IChwcmV2ICYmIHByZXYuaWQgPT09IHJlZk1vZGVJZCA/IHByZXYgOiBudWxsKSk7XG4gICAgICBhcGlGZXRjaCgnR0VUJywgYC9hcGkvdjEvbW9kZXMvJHtyZWZNb2RlSWR9YCkudGhlbihkID0+IHtcbiAgICAgICAgaWYgKGQpIHNldE1vZGVEZXRhaWwoZCk7XG4gICAgICAgIGVsc2UgaWYgKHJlZk1vZGVJZCA9PT0gYWN0aXZlTW9kZUlkKSByZWNoZWNrU2VsZWN0aW9uPy4oKTsgICAvLyDopovjgaTjgYvjgonjgarjgYTvvIg0MDTvvInjgarjgonpgbjmip7jgpLlpJbjgZnvvIjmrrUgRO+8iVxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHNldE1vZGVEZXRhaWwobnVsbCk7XG4gICAgfVxuICB9LCBbcmVmTW9kZUlkXSk7XG5cbiAgLy8g6LWw44Gj44Gm44GE44KL44K544Kx44K444Ol44O844Or44Gu57eP5pmC6ZaT77yI57WM6YGO44Gu44CML+OAjeOBruWPs+OBq+WHuuOBmeOAguOCt+ODvOOCseODs+OCueOBruOCueOCseOCuOODpeODvOODq+OBruauteOCguWQjOOBmO+8iVxuICBjb25zdCBqb2JTY2hlZHVsZUlkID0gbGl2ZUpvYj8ua2luZCA9PT0gJ3NjaGVkdWxlJyA/IChsaXZlSm9iLnNjaGVkdWxlX2lkID8/IG51bGwpIDogbnVsbDtcbiAgY29uc3QgW3NjaGVkdWxlVG90YWxTLCBzZXRTY2hlZHVsZVRvdGFsU10gPSB1c2VTdGF0ZShudWxsKTtcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIWpvYlNjaGVkdWxlSWQpIHsgc2V0U2NoZWR1bGVUb3RhbFMobnVsbCk7IHJldHVybjsgfVxuICAgIGxldCBhbGl2ZSA9IHRydWU7XG4gICAgYXBpRmV0Y2goJ0dFVCcsIGAvYXBpL3YxL3NjaGVkdWxlcy8ke2pvYlNjaGVkdWxlSWR9YCkudGhlbihkID0+IHtcbiAgICAgIGlmIChhbGl2ZSkgc2V0U2NoZWR1bGVUb3RhbFMoZCAmJiBkLnRvdGFsX2R1cmF0aW9uID4gMCA/IGQudG90YWxfZHVyYXRpb24gOiBudWxsKTtcbiAgICB9KTtcbiAgICByZXR1cm4gKCkgPT4geyBhbGl2ZSA9IGZhbHNlOyB9O1xuICB9LCBbam9iU2NoZWR1bGVJZF0pO1xuXG4gIC8vIOmWi+Wnizog56K66KqN44Od44OD44OX44Ki44OD44OXIOKGkiBQT1NU44CCNDA5LzQyMi81MDMg44Gq44Gp44GvIGFwaUZldGNoIOOBjOOAjOS9leOBjOi1t+OBjeOBn+OBi+ODu+asoeOBq+OBmeOCi+OBk+OBqOOAjeOCkuWHuuOBmVxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVTdGFydCgpIHtcbiAgICBpZiAoIXByZXBhcmVCb2R5KSB7IHNldENvbmZpcm1TdGFydCh0cnVlKTsgcmV0dXJuOyB9XG4gICAgLy8g6KiI55S744Gu5LqL5YmN5L2c5oiQ44KS5aeL44KB44CB44CM5rqW5YKZ5Lit4oCm44CN44KS5Ye644GZ44CC6KiI55S744GM44Gn44GN44Gf44KJ56K66KqN44Od44OD44OX44Ki44OD44OX44KS5Ye644GZ77yI5aSx5pWX44GvIGFwaUZldGNoIOOBjOefpeOCieOBm+OCi++8iVxuICAgIHNldFByZXBFcnIobnVsbCk7XG4gICAgc2V0UHJlcFJlc3AobnVsbCk7XG4gICAgcHJlcE93bmVkUmVmLmN1cnJlbnQgPSB0cnVlO1xuICAgIHNldFByZXBPd25lZCh0cnVlKTtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9kcml2ZS9wcmVwYXJlJywgcHJlcGFyZUJvZHkpO1xuICAgIGlmICghcikgeyBwcmVwT3duZWRSZWYuY3VycmVudCA9IGZhbHNlOyBzZXRQcmVwT3duZWQoZmFsc2UpOyByZXR1cm47IH1cbiAgICBzZXRQcmVwUmVzcChyKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGhhbmRsZUNvbmZpcm1TdGFydE5vKCkge1xuICAgIHByZXBPd25lZFJlZi5jdXJyZW50ID0gZmFsc2U7XG4gICAgc2V0UHJlcE93bmVkKGZhbHNlKTtcbiAgICBzZXRQcmVwUmVzcChudWxsKTtcbiAgICBpZiAocHJlcGFyZUJvZHkpIGF3YWl0IGFwaUZldGNoKCdQT1NUJywgJy9hcGkvdjEvZHJpdmUvcHJlcGFyZS9jYW5jZWwnKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGhhbmRsZVByZXBhcmVHbygpIHtcbiAgICBwcmVwT3duZWRSZWYuY3VycmVudCA9IGZhbHNlO1xuICAgIHNldFByZXBPd25lZChmYWxzZSk7XG4gICAgc2V0UHJlcFJlc3AobnVsbCk7XG4gICAgc2V0U3RhcnRpbmdHbyh0cnVlKTtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9kcml2ZS9wcmVwYXJlL2dvJyk7XG4gICAgaWYgKCFyKSB7IHNldFN0YXJ0aW5nR28oZmFsc2UpOyByZXR1cm47IH1cbiAgICBpZiAoci5zdGF0ZSA9PT0gJ3dhaXRpbmcnKSB3aW5kb3cuc2hvd1RvYXN0KCfoqIjnlLvjgYzjgafjgY3jgZfjgaDjgYTplovlp4vjgZfjgb7jgZknLCAnc3VjY2VzcycpO1xuICAgIGVsc2Ugd2luZG93LnNob3dUb2FzdChzdGFydGVkVG9hc3RNZXNzYWdlLCAnc3VjY2VzcycpO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlQ29uZmlybVN0YXJ0WWVzKCkge1xuICAgIGlmIChwcmVwYXJlQm9keSkgeyBhd2FpdCBoYW5kbGVQcmVwYXJlR28oKTsgcmV0dXJuOyB9XG4gICAgc2V0Q29uZmlybVN0YXJ0KGZhbHNlKTtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCBkcml2ZVN0YXJ0UGF0aCwgZHJpdmVTdGFydEJvZHkpO1xuICAgIGlmIChyKSB3aW5kb3cuc2hvd1RvYXN0KHN0YXJ0ZWRUb2FzdE1lc3NhZ2UsICdzdWNjZXNzJyk7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVTdG9wKCkge1xuICAgIC8vIOioiOeUu+OBruS9nOaIkOW+heOBoe+8iOOCuOODp+ODluOBr+OBvuOBoOeEoeOBhO+8ieOBruWBnOatouOBr+a6luWCmeOBruWPluOCiua2iOOBl1xuICAgIGlmIChwcmVwV2FpdGluZyAmJiAhbGl2ZUpvYikge1xuICAgICAgY29uc3QgcmMgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2RyaXZlL3ByZXBhcmUvY2FuY2VsJyk7XG4gICAgICBzZXRDb25maXJtU3RvcChmYWxzZSk7XG4gICAgICBpZiAocmMpIHdpbmRvdy5zaG93VG9hc3QoJ+ioiOeUu+OBruS9nOaIkOOCkuWPluOCiua2iOOBl+OBvuOBl+OBnycsICdzdWNjZXNzJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsIGRyaXZlU3RvcFBhdGgpO1xuICAgIHNldENvbmZpcm1TdG9wKGZhbHNlKTtcbiAgICBpZiAocikgd2luZG93LnNob3dUb2FzdCgn5YGc5q2i44KS6KaB5rGC44GX44G+44GX44Gf77yI5Y6f54K55b6p5biw44Gq44Gp44Gu57WC5LqG5Yem55CG44Gr5bCR44GX44GL44GL44KK44G+44GZ77yJJywgJ3N1Y2Nlc3MnKTtcbiAgfVxuXG4gIC8vIOS4gOaZguWBnOatoiAvIOWGjemWi++8iOODouODvOODiei1sOihjOOBoOOBkeOAguODqeODs+ODiuODvOOBuCBTSUdVU1IxIC8gU0lHVVNSMu+8iVxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVQYXVzZVRvZ2dsZSgpIHtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCBsaXZlSm9iPy5wYXVzZWQgPyAnL2FwaS92MS9kcml2ZS9yZXN1bWUnIDogJy9hcGkvdjEvZHJpdmUvcGF1c2UnKTtcbiAgICBpZiAocikgd2luZG93LnNob3dUb2FzdChyLnBhdXNlZCA/ICfkuIDmmYLlgZzmraLjgpLopoHmsYLjgZfjgb7jgZfjgZ8nIDogJ+WGjemWi+OCkuimgeaxguOBl+OBvuOBl+OBnycsICdzdWNjZXNzJyk7XG4gIH1cblxuICBjb25zdCBidWYgPSByZWFsdGltZUJ1Zi5jdXJyZW50O1xuICBjb25zdCBkcml2ZVN0YXJ0ID0gZHJpdmVTdGFydFRpbWVSZWYuY3VycmVudDtcbiAgLy8gYXhpcyAyICjplovluqYpIOOBr+i1sOihjOW+jOOBruODkOODg+ODleOCoeODh+ODvOOCv+OBruOBv+OAglxuICAvLyAgIOeCueOBr+WPl+OBkeWPluOBo+OBn+OBqOOBjeOBrue1jOmBjuenkiB0IOOCkiAxIOWbnuOBoOOBkeaxuuOCgeOBpuaMgeOBpO+8iHRzIOKIkiBkcml2ZVN0YXJ0IOOBp+avjuWbnuioiOeul+OBl+ebtOOBmeOBqOOAgeS4gOaZguWBnOatouS4reOBq+W3puOBuOa1geOCjOOCi++8ieOAglxuICAvLyAgIHQg44GvIHNhbXBsZS5tb2RlX3RpbWVfcyDjgYzjgYLjgozjgbDjgZ3jgozjgIHnhKHjgZHjgozjgbDvvIhTVE9QUElOR+ODu+Wtpue/kumBi+i7ouOBquOBqe+8ieWjgeaZguioiCAodHMg4oiSIOi1t+eCuSkvMTAwMFxuICBjb25zdCBwdHMgPSBwdHNSZWYuY3VycmVudDtcbiAgY29uc3QgcHRzSm9iSWQgPSBsaXZlSm9iPy5qb2JfaWQgPz8gbnVsbDtcbiAgaWYgKHB0cy5qb2JJZCAhPT0gcHRzSm9iSWQgfHwgIWRyaXZlU3RhcnQpIHsgcHRzLmpvYklkID0gcHRzSm9iSWQ7IHB0cy5saXN0ID0gW107IHB0cy5sYXN0VHMgPSAwOyB9XG4gIGlmIChkcml2ZVN0YXJ0KSB7XG4gICAgY29uc3QgZnJlc2ggPSBbXTtcbiAgICBmb3IgKGxldCBpID0gYnVmLmxlbmd0aCAtIDE7IGkgPj0gMCAmJiBidWZbaV0udHMgPiBwdHMubGFzdFRzOyBpLS0pIGZyZXNoLnB1c2goYnVmW2ldKTtcbiAgICBmcmVzaC5yZXZlcnNlKCk7XG4gICAgZm9yIChjb25zdCBkIG9mIGZyZXNoKSB7XG4gICAgICBwdHMubGFzdFRzID0gZC50cztcbiAgICAgIGlmIChkLnRzIDwgZHJpdmVTdGFydCkgY29udGludWU7XG4gICAgICBpZiAoZC5qb2I/LmpvYl9pZCAhPSBudWxsICYmIGxpdmVKb2I/LmpvYl9pZCAhPSBudWxsICYmIGQuam9iLmpvYl9pZCAhPT0gbGl2ZUpvYi5qb2JfaWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgbSA9IGQuam9iPy5zYW1wbGU/Lm1vZGVfdGltZV9zO1xuICAgICAgcHRzLmxpc3QucHVzaCh7IC4uLmQsIHQ6IG0gIT0gbnVsbCA/IG0gOiAoZC50cyAtIGRyaXZlU3RhcnQpIC8gMTAwMCB9KTtcbiAgICB9XG4gICAgaWYgKHB0cy5saXN0Lmxlbmd0aCA+IDYwMCkgcHRzLmxpc3Quc3BsaWNlKDAsIHB0cy5saXN0Lmxlbmd0aCAtIDYwMCk7XG4gIH1cbiAgY29uc3QgcmVjZW50ID0gZHJpdmVTdGFydCA/IHB0cy5saXN0LnNsaWNlKC0zMDApIDogW107XG5cbiAgLy8gR3JhcGggY29uc3RhbnRzXG4gIGNvbnN0IFZXID0gOTAwLCBQTCA9IDUwLCBQUiA9IDE2LCBQSDEgPSAxMjAsIFBIMiA9IDEyMCwgUEgzID0gNjA7XG4gIGNvbnN0IFBXID0gVlcgLSBQTCAtIFBSO1xuICBjb25zdCBHX1BBRF9UID0gOCwgR19QQURfQiA9IDI7XG5cbiAgZnVuY3Rpb24gdG9YKGksIGxlbikgeyByZXR1cm4gUEwgKyAoaSAvIE1hdGgubWF4KDEsIGxlbiAtIDEpKSAqIFBXOyB9XG4gIGZ1bmN0aW9uIHRvWEZ1bGwoZnJhYykgeyByZXR1cm4gUEwgKyBmcmFjICogUFc7IH1cbiAgZnVuY3Rpb24gdG9ZKHZhbCwgdmFsTWF4LCBoZWlnaHQsIHBhZFQgPSBHX1BBRF9ULCBwYWRCID0gR19QQURfQikge1xuICAgIHJldHVybiAoaGVpZ2h0IC0gcGFkQikgLSAoTWF0aC5taW4odmFsLCB2YWxNYXgpIC8gdmFsTWF4KSAqIChoZWlnaHQgLSBwYWRUIC0gcGFkQik7XG4gIH1cblxuICBmdW5jdGlvbiBwb2x5bGluZShwdHMsIGNvbG9yLCBzdHJva2VXID0gMiwgZGFzaGFycmF5KSB7XG4gICAgaWYgKHB0cy5sZW5ndGggPCAyKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBkID0gcHRzLm1hcCgocCwgaSkgPT4gYCR7aSA9PT0gMCA/ICdNJyA6ICdMJ30ke3AueC50b0ZpeGVkKDEpfSwke3AueS50b0ZpeGVkKDEpfWApLmpvaW4oJyAnKTtcbiAgICByZXR1cm4gPHBhdGggZD17ZH0gZmlsbD1cIm5vbmVcIiBzdHJva2U9e2NvbG9yfSBzdHJva2VXaWR0aD17c3Ryb2tlV30gc3Ryb2tlRGFzaGFycmF5PXtkYXNoYXJyYXl9IHN0cm9rZUxpbmVqb2luPVwicm91bmRcIiBzdHJva2VMaW5lY2FwPVwicm91bmRcIiAvPjtcbiAgfVxuXG4gIC8vIOePvuWcqOS9jee9ruODneOCpOODs+OCvzog5Lit5aSuKGZyYWM9MC41KeOBq+WbuuWumuOBl+OAgeePvuWcqOOBruOCu+ODs+OCteWApOOBp+S4iuS4i+OBq+OBruOBv+WLleOBj+OAglxuICAvLyDou4zot6EocG9seWxpbmUp44Gv5bem44G45rWB44KM44CB44Gd44Gu5YWI56uv44Gr44GT44Gu4peP44GM5bi444Gr5LmX44KL77yI6LWw6KGM5YmNPTDjgafjgoLooajnpLrvvInjgIJcbiAgLy8gU1ZHIOOBryBwcmVzZXJ2ZUFzcGVjdFJhdGlvPVwibm9uZVwiIOOBp+mdnuetieavlOOBq+S8uOe4ruOBmeOCi+OBn+OCgeOAgeWGhuOCkiA8Y2lyY2xlPiDjgafmj4/jgY/jgahcbiAgLy8g44Kw44Op44OV44Gu57im5qiq5q+U44Gr5b+c44GY44Gm5qWV5YaG44Gr5q2q44KA77yI6Lu4M+OCkuaMgeOBn+OBquOBhOWtpue/kumBi+i7ouODmuODvOOCuOOBp+mhleiRl++8ieOAglxuICAvLyDlm7rlrpogcHgg44K144Kk44K644GuIEhUTUwg6KaB57Sg44KS44OR44O844K744Oz44OI5L2N572u44Gn6YeN44Gt44KL44GT44Go44Gn44CB5bi444Gr55yf5YaG44KS5L+d44Gk44CCXG4gIGZ1bmN0aW9uIG1hcmtlcih2YWwsIHZhbE1heCwgaGVpZ2h0LCBjb2xvcikge1xuICAgIHJldHVybiA8ZGl2IHN0eWxlPXt7XG4gICAgICBwb3NpdGlvbjogJ2Fic29sdXRlJyxcbiAgICAgIGxlZnQ6IGAkeyh0b1hGdWxsKDAuNSkgLyBWVykgKiAxMDB9JWAsXG4gICAgICB0b3A6IGAkeyh0b1kodmFsLCB2YWxNYXgsIGhlaWdodCkgLyBoZWlnaHQpICogMTAwfSVgLFxuICAgICAgd2lkdGg6IDEyLCBoZWlnaHQ6IDEyLCBib3hTaXppbmc6ICdib3JkZXItYm94JyxcbiAgICAgIGJvcmRlclJhZGl1czogJzUwJScsIGJhY2tncm91bmQ6IGNvbG9yLCBib3JkZXI6IGAxLjVweCBzb2xpZCAke1BBUEVSfWAsXG4gICAgICB0cmFuc2Zvcm06ICd0cmFuc2xhdGUoLTUwJSwgLTUwJSknLCBwb2ludGVyRXZlbnRzOiAnbm9uZScsXG4gICAgfX0gLz47XG4gIH1cblxuICAvLyDlhajkvZPpgLLmjZc6IHByb2ZpbGUgZGF0YVxuICAvLyBzaG93UmVmTGluZT1mYWxzZe+8iOWtpue/kumBi+i7ouODu+OCueOCseOCuOODpeODvOODq++8ieOBp+OBr+Wfuua6luOCkuS9v+OCj+OBquOBhO+8iOmBuOaKnuS4reODouODvOODieOBruWFqOS9k+aZgumWk+OCkuWHuuOBleOBquOBhO+8iVxuICBjb25zdCByZWZQcm9maWxlID0gc2hvd1JlZkxpbmUgPyAobW9kZURldGFpbD8ucmVmZXJlbmNlX3NwZWVkID8/IFtdKSA6IFtdO1xuICBjb25zdCB0b3RhbER1clMgPSByZWZQcm9maWxlLmxlbmd0aCA+IDBcbiAgICA/IHJlZlByb2ZpbGVbcmVmUHJvZmlsZS5sZW5ndGggLSAxXS50aW1lX3NcbiAgICA6IChqb2JTY2hlZHVsZUlkICYmIHNjaGVkdWxlVG90YWxTID8gTWF0aC5mbG9vcihzY2hlZHVsZVRvdGFsUykgOiAwKTtcblxuICAvLyDmnqAz44Gu5Zuz55So44Gu5Z+65rqW77yI6YCf5bqm44Kw44Op44OV44Gu5Z+65rqW57ea44O757WM6YGO44Gu5ZCI6KiI44Go44Gv5Yil44CC44K344O844Kx44Oz44K544Gv6LWw6KGM5Lit44GM44Oi44O844OJ5omL6aCG44Gn44CB6Kqt44G/6L6844G/5riI44G/44Gu6Kmz57Sw44GM44Gd44Gu44Oi44O844OJ44Gu44Go44GN44Gg44GR77yJXG4gIGNvbnN0IGZpZ1Byb2ZpbGUgPSBzaG93UmVmTGluZVxuICAgID8gcmVmUHJvZmlsZVxuICAgIDogKHNob3dQcm9ncmVzc0ZpZ3VyZSAmJiBsaXZlSm9iPy5raW5kID09PSAnbW9kZV9kcml2ZScgJiYgbW9kZURldGFpbCAmJiBtb2RlRGV0YWlsLmlkID09PSBsaXZlSm9iLm1vZGVfaWRcbiAgICAgICAgPyAobW9kZURldGFpbC5yZWZlcmVuY2Vfc3BlZWQgPz8gW10pIDogW10pO1xuICAvLyDjgrfjg7zjgrHjg7Pjgrnjga7plovlp4vliY3jga/mnIDliJ3jga7jg6Ljg7zjg4njga7mrrXjga7lm7PjgILotbDooYzkuK3jga/ku4rjga7mrrXjga7jg6Ljg7zjg4njga7lm7NcbiAgY29uc3QgZmlnU2VncyA9IGZpZ1Byb2ZpbGUubGVuZ3RoID4gMCA/IFtmaWdQcm9maWxlXSA6IChwcmV2aWV3T2sgJiYgc2hvd1Byb2dyZXNzRmlndXJlID8gc2VxUHJldmlldy5zZWdzIDogW10pO1xuICBjb25zdCBmaWdUb3RhbFMgPSBmaWdQcm9maWxlLmxlbmd0aCA+IDAgPyBmaWdQcm9maWxlW2ZpZ1Byb2ZpbGUubGVuZ3RoIC0gMV0udGltZV9zXG4gICAgOiAoZmlnU2Vncy5sZW5ndGggPiAwID8gc2VxUHJldmlldy50b3RhbFMgOiAwKTtcbiAgLy8g6ZaL5aeL5YmN44Gu44K344O844Kx44Oz44K544Gu5YWI6aCt44Gu5q6144GM44Oi44O844OJ44Gq44KJ44CB5LiK44Gu5Zuz44Gr5Z+65rqW44Gu57ea44KS5Ye644GZ77yI6LWw6KGM44Oi44O844OJ44Gu6ZaL5aeL5YmN44Go5ZCM44GY77yJXG4gIGNvbnN0IHByZVJlZlByb2ZpbGUgPSAoIXNob3dSZWZMaW5lICYmIHByZXZpZXdPayAmJiBzZXFQcmV2aWV3LmZpcnN0TW9kZUlkICYmIG1vZGVEZXRhaWxcbiAgICAmJiBtb2RlRGV0YWlsLmlkID09PSBzZXFQcmV2aWV3LmZpcnN0TW9kZUlkKSA/IChtb2RlRGV0YWlsLnJlZmVyZW5jZV9zcGVlZCA/PyBbXSkgOiBbXTtcbiAgLy8g44K344O844Kx44Oz44K544Gu6LWw6KGM5Lit44Gv44CB6LWw44Gj44Gm44GE44KL5q6144GM44Oi44O844OJ44Gn6Kmz57Sw44GM6Kqt44G/6L6844G/5riI44G/44Gq44KJ44CB44Gd44Gu5Z+65rqW44KSIDEg6Lu455uu44Gu57ea44Gr5L2/44GGXG4gIGNvbnN0IGxpdmVSZWZQcm9maWxlID0gKCFzaG93UmVmTGluZSAmJiBzZXFNb2RlKSA/IGZpZ1Byb2ZpbGUgOiBbXTtcbiAgY29uc3QgcmVmTGluZVByb2ZpbGUgPSBzaG93UmVmTGluZSA/IHJlZlByb2ZpbGUgOiAobGl2ZVJlZlByb2ZpbGUubGVuZ3RoID4gMCA/IGxpdmVSZWZQcm9maWxlIDogcHJlUmVmUHJvZmlsZSk7XG4gIGNvbnN0IHByb2ZpbGVTcGVlZE1heCA9IHJlZkxpbmVQcm9maWxlLnJlZHVjZSgobSwgcCkgPT4gTWF0aC5tYXgobSwgcC5zcGVlZF9rbWgpLCAwKTtcbiAgY29uc3QgbWF4U3BlZWQgPSBNYXRoLm1heCgxMDAsIE1hdGguY2VpbChNYXRoLm1heChwcm9maWxlU3BlZWRNYXgsIHByb2ZpbGVNYXhTcGVlZCA/PyAwKSAvIDIwKSAqIDIwKTtcbiAgLy8g5p6gM+OBruWbs+OBrue4puOBruS4iumZkOOAgui1sOihjOODouODvOODieOBrueUu+mdouOBqOWQjOOBmOW8j+OCkuOAgeWbs+OBq+aPj+OBj+ODouODvOODie+8iGZpZ1Byb2ZpbGXvvInjga7ln7rmupbjgafoqIjnrpfjgZnjgotcbiAgLy8gICDvvIjjgrfjg7zjgrHjg7Pjgrnjga8gcmVmUHJvZmlsZSDjgYznqbrjgarjga7jgacgbWF4U3BlZWQg44KS5L2/44GG44GoIDEwMCDlm7rlrprjgavjgarjgorjgIHotbDooYzjg6Ljg7zjg4njgajlvaLjgYzlpInjgo/jgovvvIlcbiAgY29uc3QgZmlnU3BlZWRNYXggPSBmaWdQcm9maWxlLmxlbmd0aCA+IDAgPyBmaWdQcm9maWxlLnJlZHVjZSgobSwgcCkgPT4gTWF0aC5tYXgobSwgcC5zcGVlZF9rbWgpLCAwKVxuICAgIDogKGZpZ1NlZ3MubGVuZ3RoID4gMCA/IHNlcVByZXZpZXcubWF4U3BkIDogMCk7XG4gIGNvbnN0IGZpZ01heFNwZWVkID0gTWF0aC5tYXgoMTAwLCBNYXRoLmNlaWwoTWF0aC5tYXgoZmlnU3BlZWRNYXgsIHByb2ZpbGVNYXhTcGVlZCA/PyAwKSAvIDIwKSAqIDIwKTtcblxuICBmdW5jdGlvbiBnZXRSZWZTcGVlZEF0VGltZShlbGFwc2VkUykge1xuICAgIGNvbnN0IHJlZlByb2ZpbGUgPSByZWZMaW5lUHJvZmlsZTtcbiAgICBpZiAocmVmUHJvZmlsZS5sZW5ndGggPT09IDAgfHwgZWxhcHNlZFMgPCAwKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoZWxhcHNlZFMgPD0gcmVmUHJvZmlsZVswXS50aW1lX3MpIHJldHVybiByZWZQcm9maWxlWzBdLnNwZWVkX2ttaDtcbiAgICBjb25zdCBsYXN0ID0gcmVmUHJvZmlsZVtyZWZQcm9maWxlLmxlbmd0aCAtIDFdO1xuICAgIGlmIChlbGFwc2VkUyA+PSBsYXN0LnRpbWVfcykgcmV0dXJuIGxhc3Quc3BlZWRfa21oO1xuXG4gICAgLy8g5Yi25b6h5YG0KGRyaXZlX2xvb3AucHkg44GuIF9yZWZfc3BlZWRfYXQp44Go5ZCM44GY57ea5b2i6KOc6ZaT44Gn5ruR44KJ44GL44Gr6KGo56S644GZ44KLXG4gICAgbGV0IGxvID0gMCwgaGkgPSByZWZQcm9maWxlLmxlbmd0aCAtIDE7XG4gICAgd2hpbGUgKGxvIDwgaGkgLSAxKSB7XG4gICAgICBjb25zdCBtaWQgPSAobG8gKyBoaSkgPj4gMTtcbiAgICAgIGlmIChyZWZQcm9maWxlW21pZF0udGltZV9zIDw9IGVsYXBzZWRTKSBsbyA9IG1pZDsgZWxzZSBoaSA9IG1pZDtcbiAgICB9XG4gICAgY29uc3QgcDAgPSByZWZQcm9maWxlW2xvXTtcbiAgICBjb25zdCBwMSA9IHJlZlByb2ZpbGVbaGldO1xuICAgIGNvbnN0IHNwYW4gPSBwMS50aW1lX3MgLSBwMC50aW1lX3M7XG4gICAgY29uc3QgZnJhYyA9IHNwYW4gPiAwID8gKGVsYXBzZWRTIC0gcDAudGltZV9zKSAvIHNwYW4gOiAwO1xuICAgIHJldHVybiBwMC5zcGVlZF9rbWggKyAocDEuc3BlZWRfa21oIC0gcDAuc3BlZWRfa21oKSAqIGZyYWM7XG4gIH1cblxuICAvLyBBeGlzIDE6IDMw56eS44Km44Kj44Oz44OJ44Km44O75Lit5aSu5Zu65a6a44OX44Os44Kk44OY44OD44OJ77yI5pmC6ZaT6Lu45Z+65rqW77yJXG4gIC8vIOePvuWcqOaZguWIuyhub3dTKeOCkuW4uOOBq+OCsOODqeODleS4reWkrihmcmFjPTAuNSnjgavlm7rlrprjgZfjgIHms6LlvaLjga/lt6bjgbjmtYHjgozjgovjgIJcbiAgLy8g5bem5Y2K5YiGPemBjuWOuyjlrp/muKwr5Z+65rqWKeOAgeS4reWkrj3nj77lnKjjgIHlj7PljYrliIY95pyq5p2lKOWfuua6luOBruWFiOiqreOBvynjgIJcbiAgY29uc3QgV0lORE9XX1MgPSAzMDtcbiAgY29uc3QgSEFMRl9TID0gV0lORE9XX1MgLyAyO1xuICAvLyDkuK3mlq3jg7vntYLkuobjga7jgYLjgajvvIhrZWVwVHJhY2VBZnRlclN0b3DvvInjga/jgIHmnIDlvozjga7otbDooYzjga7nt5rjgajjgZ3jga7mmYLliLvjga7nqpPjgpLjgZ3jga7jgb7jgb7opovjgZvjgotcbiAgY29uc3Qga2VwdFZpZXcgPSBrZWVwVHJhY2VBZnRlclN0b3AgJiYgIWlzRHJpdmluZyAmJiBrZXB0VHJhY2VSZWYuY3VycmVudFxuICAgICYmICghbGl2ZUpvYiB8fCBsaXZlSm9iLmpvYl9pZCA9PT0ga2VwdFRyYWNlUmVmLmN1cnJlbnQuam9iSWQpID8ga2VwdFRyYWNlUmVmLmN1cnJlbnQgOiBudWxsO1xuICBjb25zdCB2aWV3Tm93UyA9IGtlcHRWaWV3ID8ga2VwdFZpZXcubm93UyA6IG5vd1M7XG4gIGNvbnN0IHdpbmRvd1N0YXJ0UyA9IHZpZXdOb3dTIC0gSEFMRl9TOyAgIC8vIOOCr+ODqeODs+ODl+OBl+OBquOBhO+8iG5vdyDjgpLluLjjgavkuK3lpK7jgavkv53jgaTvvInjgILotbDooYzliY3jga8gbm93Uz0wIOKGkiBbLTE1LCArMTVdXG4gIGNvbnN0IHdpbmRvd0VuZFMgICA9IHZpZXdOb3dTICsgSEFMRl9TO1xuXG4gIGNvbnN0IHRvRnJhYyA9IGVsYXBzZWRTID0+IChlbGFwc2VkUyAtIHdpbmRvd1N0YXJ0UykgLyBXSU5ET1dfUztcblxuICAvLyDln7rmupbou4rpgJ86IOODl+ODreODleOCoeOCpOODq+OBi+OCieebtOaOpeOCteODs+ODl+ODquODs+OCsO+8iOODouODvOODieODreODvOODiea4iOOBquOCieW4uOOBq+ihqOekuu+8iVxuICBjb25zdCBzcGVlZFJlZl9wdHMgPSByZWZMaW5lUHJvZmlsZS5sZW5ndGggPiAwXG4gICAgPyBBcnJheS5mcm9tKHsgbGVuZ3RoOiAxNTAgfSwgKF8sIGkpID0+IHtcbiAgICAgICAgY29uc3QgZnJhYyAgPSBpIC8gMTQ5O1xuICAgICAgICBjb25zdCB0ICAgICA9IHdpbmRvd1N0YXJ0UyArIGZyYWMgKiBXSU5ET1dfUztcbiAgICAgICAgcmV0dXJuIHsgeDogdG9YRnVsbChmcmFjKSwgeTogdG9ZKGdldFJlZlNwZWVkQXRUaW1lKHQpID8/IDAsIG1heFNwZWVkLCBQSDEpIH07XG4gICAgICB9KVxuICAgIDogW107XG5cbiAgLy8g5a6f5ris44Gu6LuM6Leh77yI6LuK6YCf44O76ZaL5bqm77yJ44CC44K144O844OQ44O877yId3MucHkgYnJvYWRjYXN0X2xvb3DvvInjga/lgKTjgYzlpInjgo/jgonjgarjgYTplpPjga8gV2ViU29ja2V0IOOCkumAgeOCieOBquOBhOOBruOBp+OAgVxuICAvLyDngrnjgYzmnaXjgarjgYTplpPvvJ3lgKTjga/nm7TliY3jga7jgb7jgb7jgILjg5zjgr/jg7PmirzkuIvkuK3vvIjjg5rjg4Djg6vjg7vou4rpgJ/jgYzkuIDlrprvvInjgarjganjgavnt5rjgYzkuK3lpK7jga7il4/jga7miYvliY3jgafpgJTliIfjgozjgarjgYTjgojjgYbjgIFcbiAgLy8gICDjg7vngrnjga7plpPjgYznqbrjgYTjgZ/jgonjgIHmrKHjga7ngrnjga7nm7TliY3jgb7jgafnm7TliY3jga7lgKTjgafmqKrjgavlvJXjgY/vvIjmlpzjgoHjga7nt5rjgavjgZfjgarjgYTvvIlcbiAgLy8gICDjg7vmnIDlvozjga7ngrnjgYvjgonnj77lnKjmmYLliLvvvIjkuK3lpK7jga7il4/vvInjgb7jgafjgIHmnIDlvozjga7lgKTjgafmqKrjgavlvJXjgY9cbiAgLy8g77yIMjAyNi0xMS0yMCBQcm9ibGVtUmVwb3J0XzIwMjYxMTIw44CM6LuM6Leh44GM6YCU5YiH44KM44KL44CN77yJXG4gIGNvbnN0IEhPTERfR0FQX1MgPSAwLjI1OyAgIC8vIFdTIOOBryAwLjEgcyDlkajmnJ/jgILjgZPjgozjgojjgornqbrjgYTjgZ/jgonjgIzpgIHjgonjgozjgarjgYvjgaPjgZ/vvJ3lgKTjga/lkIzjgZjjgI3jgajjgb/jgarjgZlcbiAgZnVuY3Rpb24gdHJhY2Uoa2V5LCBtYXgsIGgpIHtcbiAgICBpZiAoIWlzRHJpdmluZyB8fCAhZHJpdmVTdGFydCkgcmV0dXJuIFtdO1xuICAgIGNvbnN0IHB0cyA9IFtdO1xuICAgIGxldCBwcmV2ID0gbnVsbDtcbiAgICBjb25zdCBwdXNoID0gKHQsIHYpID0+IHtcbiAgICAgIGNvbnN0IGZyYWMgPSB0b0ZyYWModCk7XG4gICAgICBpZiAoZnJhYyA+PSAwICYmIGZyYWMgPD0gMSkgcHRzLnB1c2goeyB4OiB0b1hGdWxsKGZyYWMpLCB5OiB0b1kodiwgbWF4LCBoKSB9KTtcbiAgICB9O1xuICAgIGZvciAoY29uc3QgZCBvZiByZWNlbnQpIHtcbiAgICAgIGNvbnN0IHQgPSBkLnQ7XG4gICAgICBpZiAocHJldiAmJiB0IC0gcHJldi50ID4gSE9MRF9HQVBfUykgcHVzaCh0IC0gMC4xLCBwcmV2LnYpO1xuICAgICAgcHVzaCh0LCBkW2tleV0pO1xuICAgICAgcHJldiA9IHsgdCwgdjogZFtrZXldIH07XG4gICAgfVxuICAgIGlmIChwcmV2ICYmIG5vd1MgPiBwcmV2LnQpIHB1c2gobm93UywgcHJldi52KTtcbiAgICByZXR1cm4gcHRzO1xuICB9XG5cbiAgLy8g5a6f6LuK6YCfOiDlkIzkuIDmmYLplpPou7jjgavkvY3nva7lkIjjgo/jgZvvvIjotbDooYzkuK3jga7jgb/vvInjgILmnIDmlrDngrnjga/kuK3lpK4oZnJhYz0wLjUp44Gr5by144KK5LuY44GPXG4gIGNvbnN0IHNwZWVkQWN0X3B0cyA9IGtlcHRWaWV3ID8ga2VwdFZpZXcuc3BlZWQgOiB0cmFjZSgnYWN0dWFsX3NwZWVkX2ttaCcsIG1heFNwZWVkLCBQSDEpO1xuXG4gIC8vIEF4aXMgMjogb3BlbmluZ3Mg4oCUIGF4aXMgMSDjgajlhbHpgJrjga7mmYLplpPou7hcbiAgY29uc3QgYWNjZWxQdHMgPSBrZXB0VmlldyA/IGtlcHRWaWV3LmFjY2VsIDogdHJhY2UoJ2FjY2VsX29wZW5pbmcnLCAxMDAsIFBIMik7XG4gIGNvbnN0IGJyYWtlUHRzID0ga2VwdFZpZXcgPyBrZXB0Vmlldy5icmFrZSA6IHRyYWNlKCdicmFrZV9vcGVuaW5nJywgMTAwLCBQSDIpO1xuICBpZiAoa2VlcFRyYWNlQWZ0ZXJTdG9wICYmIGlzRHJpdmluZyAmJiBkcml2ZVN0YXJ0KSB7XG4gICAga2VwdFRyYWNlUmVmLmN1cnJlbnQgPSB7IGpvYklkOiBsaXZlSm9iPy5qb2JfaWQgPz8gbnVsbCwgbm93Uywgc3BlZWQ6IHNwZWVkQWN0X3B0cywgYWNjZWw6IGFjY2VsUHRzLCBicmFrZTogYnJha2VQdHMgfTtcbiAgfVxuXG4gIC8vIFQ0OiDjg57jg7zjgqvjg7zjgajpgLLmjZfjga/otbDooYzkuK3jga7jgb9cbiAgLy8gQXhpcyAzOiBQQURfVD04LCBQQURfQj04IOKGkiBzcGVlZD0wIOOBjCBiYXNlbGluZSh5PVBIMy04PTUyKeOBq+S4gOiHtFxuICBjb25zdCBHM19QQURfVCA9IDgsIEczX1BBRF9CID0gODtcbiAgY29uc3QgcHJvZmlsZVNlZ3MgPSBmaWdTZWdzLm1hcChzZWcgPT4gc2VnLm1hcChwID0+ICh7XG4gICAgeDogdG9YRnVsbChmaWdUb3RhbFMgPiAwID8gcC50aW1lX3MgLyBmaWdUb3RhbFMgOiAwKSxcbiAgICB5OiB0b1kocC5zcGVlZF9rbWgsIGZpZ01heFNwZWVkLCBQSDMsIEczX1BBRF9ULCBHM19QQURfQiksXG4gIH0pKSk7XG4gIGNvbnN0IHByb2dyZXNzRnJhYyA9IGlzRHJpdmluZyAmJiBmaWdUb3RhbFMgPiAwID8gTWF0aC5taW4oMSwgc2hvd25Ob3dTIC8gZmlnVG90YWxTKSA6IDA7XG4gIGNvbnN0IG1hcmtlclggPSB0b1hGdWxsKHByb2dyZXNzRnJhYyk7XG5cbiAgY29uc3QgZm10ID0gcyA9PiBgJHtTdHJpbmcoTWF0aC5mbG9vcihzIC8gNjApKS5wYWRTdGFydCgyLCAnMCcpfToke1N0cmluZyhzICUgNjApLnBhZFN0YXJ0KDIsICcwJyl9YDtcblxuICAvLyDnm67nm5vjgorjga7mlbDlrZfjg7vljZjkvY3jga8gU1ZHIOOBruWklu+8iEhUTUwg44Gu57W25a++6YWN572u77yJ44Gr5Ye644GZ44CCU1ZHIOOBryBwcmVzZXJ2ZUFzcGVjdFJhdGlvPVwibm9uZVwiIOOBp1xuICAvLyDpnZ7nrYnmr5TjgavkvLjnuK7jgZnjgovjgZ/jgoHjgIE8dGV4dD4g44KS5Lit44Gr572u44GP44Go5paH5a2X44GM57im6ZW344Gr44Gk44G244KM44KL44CC57ea44Gg44GRIFNWRyDjgavmrovjgZnjgIJcbiAgLy8g6Kaq6KaB57Sg44GvIHBvc2l0aW9uOiByZWxhdGl2Ze+8iOaeoOWGheOBriBkaXbvvInjgILkvY3nva7jga/nm67nm5vjgorjga4geSDjgpLpq5jjgZXjgavlr77jgZnjgovlibLlkIjjgafmjIflrprjgZnjgovjgIJcbiAgZnVuY3Rpb24gR3JhcGhTdmcoeyBoZWlnaHQsIGNoaWxkcmVuLCB5TWF4LCB1bml0LCB1bml0TGFiZWwsIHBhZFQgPSBHX1BBRF9ULCBwYWRCID0gR19QQURfQiB9KSB7XG4gICAgY29uc3QgdGlja3MgPSBbMCwgMC4yNSwgMC41LCAwLjc1LCAxXS5tYXAoZiA9PiAoe1xuICAgICAgdjogTWF0aC5yb3VuZChmICogeU1heCksXG4gICAgICB5OiAoaGVpZ2h0IC0gcGFkQikgLSBmICogKGhlaWdodCAtIHBhZFQgLSBwYWRCKSxcbiAgICB9KSk7XG4gICAgcmV0dXJuIChcbiAgICAgIDw+XG4gICAgICAgIDxzdmcgdmlld0JveD17YDAgMCAke1ZXfSAke2hlaWdodH1gfSB3aWR0aD1cIjEwMCVcIiBoZWlnaHQ9XCIxMDAlXCIgcHJlc2VydmVBc3BlY3RSYXRpbz1cIm5vbmVcIiBzdHlsZT17eyBkaXNwbGF5OiAnYmxvY2snIH19PlxuICAgICAgICAgIHt0aWNrcy5tYXAoKHsgdiwgeSB9KSA9PiAoXG4gICAgICAgICAgICA8bGluZSBrZXk9e3Z9IHgxPXtQTH0geTE9e3l9IHgyPXtQTCArIFBXfSB5Mj17eX0gc3Ryb2tlPXtIQVRDSH0gc3Ryb2tlV2lkdGg9XCIxXCIgc3Ryb2tlRGFzaGFycmF5PVwiMyA0XCIgLz5cbiAgICAgICAgICApKX1cbiAgICAgICAgICB7Y2hpbGRyZW59XG4gICAgICAgIDwvc3ZnPlxuICAgICAgICB7dW5pdExhYmVsICYmIChcbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBsZWZ0OiAyLCB0b3A6IDAsIGZvbnRTaXplOiAxMCwgbGluZUhlaWdodDogMSwgY29sb3I6IElOS19TT0ZULCBwb2ludGVyRXZlbnRzOiAnbm9uZScgfX0+e3VuaXRMYWJlbH08L2Rpdj5cbiAgICAgICAgKX1cbiAgICAgICAge3RpY2tzLm1hcCgoeyB2LCB5IH0sIGkpID0+IChcbiAgICAgICAgICA8ZGl2IGtleT17dn0gc3R5bGU9e3tcbiAgICAgICAgICAgIHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBsZWZ0OiAwLCB3aWR0aDogYGNhbGMoJHsoUEwgLyBWVykgKiAxMDB9JSAtIDRweClgLFxuICAgICAgICAgICAgdG9wOiBgJHsoeSAvIGhlaWdodCkgKiAxMDB9JWAsIHRleHRBbGlnbjogJ3JpZ2h0JyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAxMSwgbGluZUhlaWdodDogMSwgd2hpdGVTcGFjZTogJ25vd3JhcCcsIGNvbG9yOiBJTkssIHBvaW50ZXJFdmVudHM6ICdub25lJyxcbiAgICAgICAgICAgIC8vIOacgOS4i+aute+8iDDvvInjga/nt5rjga7kuIrlgbTjgavnva7jgY3jgIHjgZ3jgozku6XlpJbjga/nt5rjga7kuK3lpK7jgavlkIjjgo/jgZvjgotcbiAgICAgICAgICAgIHRyYW5zZm9ybTogaSA9PT0gMCA/ICd0cmFuc2xhdGVZKC0xMTAlKScgOiAndHJhbnNsYXRlWSgtNTAlKScsXG4gICAgICAgICAgfX0+e3Z9e3VuaXR9PC9kaXY+XG4gICAgICAgICkpfVxuICAgICAgPC8+XG4gICAgKTtcbiAgfVxuXG4gIC8vIOS4gOaZguWBnOatouOBr+ODouODvOODiei1sOihjOOBruOCuOODp+ODluOBoOOBke+8iOWtpue/kuODu+OCueOCseOCuOODpeODvOODq+OBp+OBr+WHuuOBleOBquOBhO+8iVxuICBjb25zdCBjYW5QYXVzZSA9ICEhbGl2ZUpvYiAmJiBsaXZlSm9iLmtpbmQgPT09ICdtb2RlX2RyaXZlJyAmJiAoIW93bktpbmRzIHx8IG93bktpbmRzLmluY2x1ZGVzKCdtb2RlX2RyaXZlJykpO1xuICAvLyDnirbmhYvjga4gMSDooYw6IOeKtuaFiyDvvZwg5Yy66ZaTIO+9nCDntYzpgY4v5YWo5L2TIO+9nCDmnIDlpKd85YGP5beufCDvvZwgcDk1XG4gIGNvbnN0IGRldiA9IGxpdmVKb2I/LmRldl9zdGF0cyA/PyBudWxsO1xuICBjb25zdCBzbXAgPSBsaXZlSm9iPy5zYW1wbGUgPz8gbnVsbDtcbiAgY29uc3QgcGxhbldhaXRpbmdPbmx5ID0gcHJlcFdhaXRpbmcgJiYgIWxpdmVKb2I7ICAgLy8g6KiI55S744Gu5L2c5oiQ5b6F44Gh77yI44K444On44OW44Gv44G+44Gg5aeL44G+44Gj44Gm44GE44Gq44GE77yJXG4gIGNvbnN0IHN0YXR1c1RleHQgPSBwbGFuV2FpdGluZ09ubHlcbiAgICA/IGDoqIjnlLvjgpLkvZzmiJDkuK3vvIgke3ByZXBhcmUuZG9uZSA/PyAwfS8ke3ByZXBhcmUudG90YWwgPz8gMH3vvIlgXG4gICAgOiAocHJlcE93bmVkICYmICFsaXZlSm9iKVxuICAgID8gJ+a6luWCmeS4rSdcbiAgICA6IChwcmVwRXJyICE9IG51bGwgJiYgIWxpdmVKb2IpXG4gICAgPyBg5rqW5YKZ44Gn44GN44G+44Gb44KT44Gn44GX44GfOiAke3ByZXBFcnJ9YFxuICAgIDogbGl2ZUpvYlxuICAgID8gKGxpdmVKb2IucGF1c2VkID8gJ+S4gOaZguWBnOatouS4rScgOiB3aW5kb3cuam9iUGhhc2VTaG9ydChsaXZlSm9iKSlcbiAgICA6IChyb2JvdFN0YXRlID8/ICfigJQnKTtcbiAgY29uc3QgaXNTdG9wcGluZ0Zsb3cgPSBsaXZlSm9iPy5zYW1wbGU/LnNlY3Rpb24gPT09ICdTVE9QUElORyc7XG4gIGlmIChwcmVTdG9wUmVmLmN1cnJlbnQuam9iSWQgIT09IChsaXZlSm9iPy5qb2JfaWQgPz8gbnVsbCkpIHByZVN0b3BSZWYuY3VycmVudCA9IHsgam9iSWQ6IGxpdmVKb2I/LmpvYl9pZCA/PyBudWxsLCBzZWN0aW9uOiBudWxsLCByZWY6IG51bGwsIGRldjogbnVsbCB9O1xuICBjb25zdCBzZWN0aW9uVGV4dE5vdyA9IHNtcCA/IChzZWN0aW9uTGFiZWwgfHwgc21wLnBhdHRlcm4gfHwgd2luZG93LlNFQ1RJT05fTEFCRUw/LltzbXAuc2VjdGlvbl0gfHwgc21wLnNlY3Rpb24gfHwgJ+KAlCcpIDogJ+KAlCc7XG4gIGlmIChsaXZlSm9iICYmIHNtcCAmJiAhaXNTdG9wcGluZ0Zsb3cpIHByZVN0b3BSZWYuY3VycmVudC5zZWN0aW9uID0gc2VjdGlvblRleHROb3c7XG4gIGNvbnN0IHNlY3Rpb25UZXh0ID0gaXNTdG9wcGluZ0Zsb3cgPyAocHJlU3RvcFJlZi5jdXJyZW50LnNlY3Rpb24gPz8gJ+KAlCcpIDogc2VjdGlvblRleHROb3c7XG4gIGNvbnN0IHRpbWVUZXh0ID0gKGlzRHJpdmluZyAmJiAhcGxhbldhaXRpbmdPbmx5KVxuICAgID8gKHRvdGFsRHVyUyA+IDAgPyBgJHtmbXQoZWxhcHNlZCl9LyR7Zm10KHRvdGFsRHVyUyl9YCA6IGAke2ZtdChlbGFwc2VkKX0v4oCUYClcbiAgICA6ICfigJQnO1xuICBjb25zdCBzdGF0dXNMaW5lID0gW1xuICAgIGDnirbmhYsgJHtzdGF0dXNUZXh0fWAsXG4gICAgYOWMuumWkyAke3NlY3Rpb25UZXh0fWAsXG4gICAgYOe1jOmBjiAke3RpbWVUZXh0fWAsXG4gICAgYOacgOWkp3zlgY/lt658ICR7ZGV2ID8gZGV2Lm1heC50b0ZpeGVkKDIpIDogJ+KAlCd9YCxcbiAgICBgcDk1ICR7ZGV2ID8gZGV2LnA5NS50b0ZpeGVkKDIpIDogJ+KAlCd9YCxcbiAgXS5qb2luKCcg772cICcpO1xuXG4gIC8vIOODnOOCv+ODs+aKvOS4i+OBruefqeW9ou+8iOODmuODgOODq+OBruWbs+OBruaZgumWk+i7uOOAgnN0YXJ0X3MvZW5kX3Mg44Gv44K144Oz44OX44Or44GuIG1vZGVfdGltZV9zID8/IHRfcyDjgajlkIzjgZjou7jvvInjgIJcbiAgLy8g5oq844GX5aeL44KB44GnIDAg4oaSIEJVVFRPTl9QUkVTU0VEX0xFVkVMIOOBq+eri+OBoeOAgeaKvOOBl+OBpuOBhOOCi+mWk+OBr+aoquOBq+S8uOOBs+OAgembouOBl+OBpiAwIOOBq+iQveOBoeOCi+OAguaKvOOBl+OBpuOBhOOCi+acgOS4reOBr+ePvuWcqOaZguWIu+OBvuOBp+S8uOOBsOOBmVxuICBjb25zdCBidXR0b25SZWN0cyA9IChpc0RyaXZpbmcgJiYgbGl2ZUpvYj8uYnV0dG9uX2V2ZW50cyA/IGxpdmVKb2IuYnV0dG9uX2V2ZW50cyA6IFtdKS5tYXAoKGUsIGkpID0+IHtcbiAgICBjb25zdCB4cyA9IHRvWEZ1bGwodG9GcmFjKGUuc3RhcnRfcykpO1xuICAgIGNvbnN0IHhlID0gTWF0aC5tYXgoeHMsIHRvWEZ1bGwodG9GcmFjKGUuZW5kX3MgPz8gbm93UykpKTsgICAvLyDpgIblkJHjgY3jga7nrrHjga/mj4/jgYvjgarjgYTvvIjluYUgMO+8iVxuICAgIGlmICh4ZSA8IFBMIHx8IHhzID4gUEwgKyBQVykgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgeDAgPSBNYXRoLm1heChQTCwgeHMpLCB4MSA9IE1hdGgubWluKFBMICsgUFcsIHhlKTtcbiAgICBjb25zdCB5MCA9IHRvWSgwLCAxMDAsIFBIMiksIHkxID0gdG9ZKEJVVFRPTl9QUkVTU0VEX0xFVkVMLCAxMDAsIFBIMik7XG4gICAgcmV0dXJuIHtcbiAgICAgIGtleTogYCR7ZS5idXR0b259LSR7ZS5zdGFydF9zfS0ke2l9YCwgY29sb3I6IEJVVFRPTl9DT0xPUlNbZS5idXR0b25dID8/IElOS19TT0ZULCBsYWJlbDogQlVUVE9OX0xBQkVMU1tlLmJ1dHRvbl0gPz8gZS5idXR0b24sXG4gICAgICBkOiBgTSR7eHMudG9GaXhlZCgxKX0sJHt5MC50b0ZpeGVkKDEpfSBMJHt4cy50b0ZpeGVkKDEpfSwke3kxLnRvRml4ZWQoMSl9IEwke3hlLnRvRml4ZWQoMSl9LCR7eTEudG9GaXhlZCgxKX0gTCR7eGUudG9GaXhlZCgxKX0sJHt5MC50b0ZpeGVkKDEpfWAsXG4gICAgICBjeDogKHgwICsgeDEpIC8gMiwgdG9wWTogeTEsIGNsaXBMOiB4cyA8IFBMLCBjbGlwUjogeGUgPiBQTCArIFBXLFxuICAgIH07XG4gIH0pLmZpbHRlcihCb29sZWFuKTtcblxuICBjb25zdCByZCA9IHJlYWx0aW1lRGF0YTtcbiAgaWYgKGxpdmVKb2IgJiYgc21wICYmICFpc1N0b3BwaW5nRmxvdykge1xuICAgIGNvbnN0IG9rUmVmID0gdHlwZW9mIHJkPy5yZWZfc3BlZWRfa21oID09PSAnbnVtYmVyJyAmJiB0eXBlb2YgcmQ/LmFjdHVhbF9zcGVlZF9rbWggPT09ICdudW1iZXInO1xuICAgIHByZVN0b3BSZWYuY3VycmVudC5yZWYgPSBva1JlZiA/IHJkLnJlZl9zcGVlZF9rbWggOiBudWxsO1xuICAgIHByZVN0b3BSZWYuY3VycmVudC5kZXYgPSBva1JlZiA/IHJkLmFjdHVhbF9zcGVlZF9rbWggLSByZC5yZWZfc3BlZWRfa21oIDogbnVsbDtcbiAgfVxuXG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBwb3NpdGlvbjogJ3JlbGF0aXZlJywgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA2LCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG5cbiAgICAgIHsvKiDmnqAxOiBzcGVlZCBncmFwaCDigJQg6LuK6YCf44Go44Oa44OA44Or44Gv5ZCM44GY6auY44GVICovfVxuICAgICAgPEJveCBzdHlsZT17eyBwYWRkaW5nOiAnNnB4IDAgMnB4JywgZmxleDogJzEgMSAwJywgbWluSGVpZ2h0OiAwLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nIH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIG1pbkhlaWdodDogMCwgcG9zaXRpb246ICdyZWxhdGl2ZScgfX0+XG4gICAgICAgICAgPEdyYXBoU3ZnIGhlaWdodD17UEgxfSB5TWF4PXttYXhTcGVlZH0gdW5pdD1cIlwiIHVuaXRMYWJlbD1cImttL2hcIj5cbiAgICAgICAgICAgIHtwb2x5bGluZShzcGVlZFJlZl9wdHMsIElOS19TT0ZULCAxLjUsICc0IDMnKX1cbiAgICAgICAgICAgIHtwb2x5bGluZShzcGVlZEFjdF9wdHMsICcjYzg5MjJhJywgMi4yKX1cbiAgICAgICAgICA8L0dyYXBoU3ZnPlxuICAgICAgICAgIHttYXJrZXIocmQuYWN0dWFsX3NwZWVkX2ttaCwgbWF4U3BlZWQsIFBIMSwgJyNjODkyMmEnKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDIwLCBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCwgcGFkZGluZ0xlZnQ6IFBMLCBwYWRkaW5nQm90dG9tOiA0LCBhbGlnbkl0ZW1zOiAnY2VudGVyJyB9fT5cbiAgICAgICAgICB7KHNob3dSZWZMaW5lIHx8IHByZVJlZlByb2ZpbGUubGVuZ3RoID4gMCB8fCByZWZMaW5lUHJvZmlsZS5sZW5ndGggPiAwKSAmJiAoXG4gICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDYgfX0+XG4gICAgICAgICAgICAgIDxzdmcgd2lkdGg9XCIyOFwiIGhlaWdodD1cIjEwXCIgc3R5bGU9e3sgZmxleFNocmluazogMCB9fT5cbiAgICAgICAgICAgICAgICA8bGluZSB4MT1cIjBcIiB5MT1cIjVcIiB4Mj1cIjI4XCIgeTI9XCI1XCIgc3Ryb2tlPXtJTktfU09GVH0gc3Ryb2tlV2lkdGg9XCIxLjVcIiBzdHJva2VEYXNoYXJyYXk9XCI0IDNcIiAvPlxuICAgICAgICAgICAgICA8L3N2Zz5cbiAgICAgICAgICAgICAg5Z+65rqWXG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgKX1cbiAgICAgICAgICA8c3BhbiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDYgfX0+XG4gICAgICAgICAgICA8c3ZnIHdpZHRoPVwiMjhcIiBoZWlnaHQ9XCIxMFwiIHN0eWxlPXt7IGZsZXhTaHJpbms6IDAgfX0+XG4gICAgICAgICAgICAgIDxsaW5lIHgxPVwiMFwiIHkxPVwiNVwiIHgyPVwiMjhcIiB5Mj1cIjVcIiBzdHJva2U9XCIjYzg5MjJhXCIgc3Ryb2tlV2lkdGg9XCIyLjJcIiAvPlxuICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgICAgICDlrp/muKxcbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9Cb3g+XG5cbiAgICAgIHsvKiDmnqAyOiBvcGVuaW5ncyBncmFwaCAqL31cbiAgICAgIDxCb3ggc3R5bGU9e3sgcGFkZGluZzogJzZweCAwIDJweCcsIGZsZXg6ICcxIDEgMCcsIG1pbkhlaWdodDogMCwgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJyB9fT5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAsIHBvc2l0aW9uOiAncmVsYXRpdmUnIH19PlxuICAgICAgICAgIDxHcmFwaFN2ZyBoZWlnaHQ9e1BIMn0geU1heD17MTAwfSB1bml0PVwiJVwiPlxuICAgICAgICAgICAgey8qIOODnOOCv+ODs+OBruW4r+OBr+aPj+eUu+evhOWbsu+8iOe4pui7uOOCiOOCiuWPs++8ieOBp+WIh+OCiuiQveOBqOOBmeOAguW3puerr+OCiOOCiuWJjeOBq+Wni+OBvuOBo+OBn+W4r+OBr+W3puerr+OBi+OCieimi+OBiOOCi+WIhuOBoOOBkeaPj+OBjyAqL31cbiAgICAgICAgICAgIDxkZWZzPjxjbGlwUGF0aCBpZD1cImJ1dHRvbkJhbmRDbGlwXCI+PHJlY3QgeD17UEx9IHk9ezB9IHdpZHRoPXtQV30gaGVpZ2h0PXtQSDJ9IC8+PC9jbGlwUGF0aD48L2RlZnM+XG4gICAgICAgICAgICA8ZyBjbGlwUGF0aD1cInVybCgjYnV0dG9uQmFuZENsaXApXCI+XG4gICAgICAgICAgICAgIHtidXR0b25SZWN0cy5tYXAociA9PiAoXG4gICAgICAgICAgICAgICAgPHBhdGgga2V5PXtyLmtleX0gZD17ci5kfSBmaWxsPXtyLmNvbG9yfSBmaWxsT3BhY2l0eT1cIjAuMjhcIiBzdHJva2U9e3IuY29sb3J9IHN0cm9rZVdpZHRoPVwiMS41XCIgc3Ryb2tlTGluZWpvaW49XCJyb3VuZFwiIC8+XG4gICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgPC9nPlxuICAgICAgICAgICAge3BvbHlsaW5lKGFjY2VsUHRzLCAnIzc4YzhmMCcsIDIuMil9XG4gICAgICAgICAgICB7cG9seWxpbmUoYnJha2VQdHMsICcjZjA3MDcwJywgMi4yKX1cbiAgICAgICAgICA8L0dyYXBoU3ZnPlxuICAgICAgICAgIHtidXR0b25SZWN0cy5tYXAociA9PiAoXG4gICAgICAgICAgICA8c3BhbiBrZXk9e2Ake3Iua2V5fS1sYH0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgLy8g5biv44GM5o+P55S756+E5Zuy44Gu56uv44Gn5YiH44KM44Gm44GE44KL44Go44GN44Gv44CB44Op44OZ44Or44KS56+E5Zuy44Gu5YaF5YG044Gr5a+E44Gb44KL77yI57im6Lu444Gu55uu55ub44KK44Gr6YeN44Gt44Gq44GE77yJXG4gICAgICAgICAgICAgIHBvc2l0aW9uOiAnYWJzb2x1dGUnLCB0b3A6IGAkeyhyLnRvcFkgLyBQSDIpICogMTAwfSVgLFxuICAgICAgICAgICAgICBsZWZ0OiBgJHsoKHIuY2xpcEwgPyBQTCArIDIgOiByLmNsaXBSID8gUEwgKyBQVyAtIDIgOiByLmN4KSAvIFZXKSAqIDEwMH0lYCxcbiAgICAgICAgICAgICAgdHJhbnNmb3JtOiBgdHJhbnNsYXRlKCR7ci5jbGlwTCA/ICcwJyA6IHIuY2xpcFIgPyAnLTEwMCUnIDogJy01MCUnfSwgLTEwNSUpYCwgZm9udFNpemU6IDExLCBsaW5lSGVpZ2h0OiAxLCBjb2xvcjogci5jb2xvcixcbiAgICAgICAgICAgICAgZm9udFdlaWdodDogNzAwLCB3aGl0ZVNwYWNlOiAnbm93cmFwJywgcG9pbnRlckV2ZW50czogJ25vbmUnLFxuICAgICAgICAgICAgfX0+e3IubGFiZWx9PC9zcGFuPlxuICAgICAgICAgICkpfVxuICAgICAgICAgIHttYXJrZXIocmQuYWNjZWxfb3BlbmluZywgMTAwLCBQSDIsICcjNzhjOGYwJyl9XG4gICAgICAgICAge21hcmtlcihyZC5icmFrZV9vcGVuaW5nLCAxMDAsIFBIMiwgJyNmMDcwNzAnKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIHsvKiDlhbHpgJrmmYLplpPou7jjg6njg5njg6vvvIg156eS44GU44Go77yJ44CC55uu55ub44KK44Gu57ea44GvIFNWR+OAgeaVsOWtl+OBr+S8uOOBs+OBquOBhOOCiOOBhiBIVE1MIOOBp+mHjeOBreOCiyAqL31cbiAgICAgICAgeygoKSA9PiB7XG4gICAgICAgICAgY29uc3QgZmlyc3QgPSBNYXRoLm1heCgwLCBNYXRoLmNlaWwod2luZG93U3RhcnRTIC8gNSkgKiA1KTtcbiAgICAgICAgICBjb25zdCB0aWNrcyA9IFtdO1xuICAgICAgICAgIGZvciAobGV0IHQgPSBmaXJzdDsgdCA8PSB3aW5kb3dFbmRTOyB0ICs9IDUpIHRpY2tzLnB1c2goeyB0LCB4OiB0b1hGdWxsKCh0IC0gd2luZG93U3RhcnRTKSAvIFdJTkRPV19TKSB9KTtcbiAgICAgICAgICBjb25zdCBwY3QgPSB4ID0+IGAkeyh4IC8gVlcpICogMTAwfSVgO1xuICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAncmVsYXRpdmUnLCBoZWlnaHQ6IDE4IH19PlxuICAgICAgICAgICAgICA8c3ZnIHZpZXdCb3g9e2AwIDAgJHtWV30gMThgfSB3aWR0aD1cIjEwMCVcIiBoZWlnaHQ9XCIxOFwiIHByZXNlcnZlQXNwZWN0UmF0aW89XCJub25lXCIgc3R5bGU9e3sgZGlzcGxheTogJ2Jsb2NrJyB9fT5cbiAgICAgICAgICAgICAgICA8bGluZSB4MT17UEx9IHkxPXswfSB4Mj17UEwgKyBQV30geTI9ezB9IHN0cm9rZT17SEFUQ0h9IHN0cm9rZVdpZHRoPVwiMC41XCIgLz5cbiAgICAgICAgICAgICAgICB7dGlja3MubWFwKCh7IHQsIHggfSkgPT4gKFxuICAgICAgICAgICAgICAgICAgPGxpbmUga2V5PXt0fSB4MT17eH0geTE9ezB9IHgyPXt4fSB5Mj17NH0gc3Ryb2tlPXtIQVRDSH0gc3Ryb2tlV2lkdGg9XCIxXCIgLz5cbiAgICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgICAgICAgIHt0aWNrcy5tYXAoKHsgdCwgeCB9KSA9PiAoXG4gICAgICAgICAgICAgICAgPHNwYW4ga2V5PXt0fSBzdHlsZT17eyBwb3NpdGlvbjogJ2Fic29sdXRlJywgdG9wOiA1LCBsZWZ0OiBwY3QoeCksIHRyYW5zZm9ybTogJ3RyYW5zbGF0ZVgoLTUwJSknLCBmb250U2l6ZTogMTEsIGxpbmVIZWlnaHQ6IDEsIGNvbG9yOiBJTktfU09GVCwgcG9pbnRlckV2ZW50czogJ25vbmUnIH19Pnt0fTwvc3Bhbj5cbiAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCB0b3A6IDUsIGxlZnQ6IHBjdChQTCArIFBXICsgOCksIGZvbnRTaXplOiAxMSwgbGluZUhlaWdodDogMSwgY29sb3I6IElOS19TT0ZULCBwb2ludGVyRXZlbnRzOiAnbm9uZScgfX0+czwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICk7XG4gICAgICAgIH0pKCl9XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDIwLCBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCwgcGFkZGluZ0xlZnQ6IFBMLCBwYWRkaW5nQm90dG9tOiA0LCBhbGlnbkl0ZW1zOiAnY2VudGVyJyB9fT5cbiAgICAgICAgICA8c3BhbiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDYgfX0+XG4gICAgICAgICAgICA8c3ZnIHdpZHRoPVwiMjhcIiBoZWlnaHQ9XCIxMFwiIHN0eWxlPXt7IGZsZXhTaHJpbms6IDAgfX0+XG4gICAgICAgICAgICAgIDxsaW5lIHgxPVwiMFwiIHkxPVwiNVwiIHgyPVwiMjhcIiB5Mj1cIjVcIiBzdHJva2U9XCIjZjA3MDcwXCIgc3Ryb2tlV2lkdGg9XCIyLjJcIiAvPlxuICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgICAgICDjg5bjg6zjg7zjgq1cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiA2IH19PlxuICAgICAgICAgICAgPHN2ZyB3aWR0aD1cIjI4XCIgaGVpZ2h0PVwiMTBcIiBzdHlsZT17eyBmbGV4U2hyaW5rOiAwIH19PlxuICAgICAgICAgICAgICA8bGluZSB4MT1cIjBcIiB5MT1cIjVcIiB4Mj1cIjI4XCIgeTI9XCI1XCIgc3Ryb2tlPVwiIzc4YzhmMFwiIHN0cm9rZVdpZHRoPVwiMi4yXCIgLz5cbiAgICAgICAgICAgIDwvc3ZnPlxuICAgICAgICAgICAg44Ki44Kv44K744OrXG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIHtbJ3N0YXJ0JywgJ1AnLCAnTicsICdEJ10ubWFwKGsgPT4gKFxuICAgICAgICAgICAgPHNwYW4ga2V5PXtrfSBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDYgfX0+XG4gICAgICAgICAgICAgIDxzdmcgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjEwXCIgc3R5bGU9e3sgZmxleFNocmluazogMCB9fT5cbiAgICAgICAgICAgICAgICA8cmVjdCB4PVwiMVwiIHk9XCIxXCIgd2lkdGg9XCIxMlwiIGhlaWdodD1cIjhcIiBmaWxsPXtCVVRUT05fQ09MT1JTW2tdfSBmaWxsT3BhY2l0eT1cIjAuNFwiIHN0cm9rZT17QlVUVE9OX0NPTE9SU1trXX0gc3Ryb2tlV2lkdGg9XCIxLjJcIiAvPlxuICAgICAgICAgICAgICA8L3N2Zz5cbiAgICAgICAgICAgICAge0JVVFRPTl9MQUJFTFNba119XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgKSl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9Cb3g+XG5cbiAgICAgIHsvKiDmnqAzOiDpgLLmjZfvvIjpq5jjgZUgMC4177yJ4oCUIOODouODvOODie+8iOOCt+ODvOOCseODs+OCueOBruODouODvOODieOBruauteOCgu+8iTog5YWo5L2T6YCy5o2X44Gu5Zuz44CC5Zuz44GM54Sh44GE44Go44GNOiDmrrXpmo7ooajnpLrjg7vntZDmnpzvvIhyZXN1bHRQYW5lbO+8iVxuICAgICAgICAgIOOAkOWbuuWumuODq+ODvOODq+OAkeWbs+OBr+OAjOi1sOihjOODouODvOODieOAjeOBrueUu+mdouOBqOWQjOOBmOOBq+aPj+OBj++8iOW5heOBhOOBo+OBseOBhOODu+e4puOBryBmaWdNYXhTcGVlZOODu+aoquOBq+S9leOCguS4puOBueOBquOBhO+8ieOAglxuICAgICAgICAgIOWbs+OCkuWHuuOBl+OBpuOBhOOCi+mWk+OBryByZXN1bHRQYW5lbCDjgpLkuKbjgbnjgarjgYTjgILjgrfjg7zjgrHjg7Pjgrnjga7pgLLjgb/lhbflkIjjga/mnqAz44Gn44Gv44Gq44GP55S76Z2i5LiK44Gu6KaL5Ye644GX6KGM44Gr5Ye644GZ77yIQXV0b0RyaXZlU2NyZWVu77yJ44CCXG4gICAgICAgICAg44K344O844Kx44Oz44K544Gn5Zuz44Gu5bmF44GM57iu44KA44O75b2i44GM5aSJ44KP44KL5LiN5YW35ZCI44KSIDMg5Zue55u044GX44Gm44GE44KL77yIMjAyNi0xMS0yMO+8ieOAguWkieOBiOOCi+OBqOOBjeOBryBDTEFVREUubWQg44Gu44CM44OV44Ot44Oz44OI44Ko44Oz44OJ44CN56+A44KS6Kqt44KA44GT44GoICovfVxuICAgICAgPEJveCBzdHlsZT17eyBwYWRkaW5nOiAnNHB4IDEwcHgnLCBmbGV4OiAnMC41IDEgMCcsIG1pbkhlaWdodDogMCwgbWluV2lkdGg6IDAsIGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxMiB9fT5cbiAgICAgICAge2ZpZ1NlZ3MubGVuZ3RoID4gMCA/IChcbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6ICcxIDEgMTAwJScsIG1pbldpZHRoOiAwLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nIH19PlxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG4gICAgICAgICAgICAgIDxzdmcgdmlld0JveD17YDAgMCAke1ZXfSAke1BIM31gfSB3aWR0aD1cIjEwMCVcIiBoZWlnaHQ9XCIxMDAlXCIgcHJlc2VydmVBc3BlY3RSYXRpbz1cIm5vbmVcIiBzdHlsZT17eyBkaXNwbGF5OiAnYmxvY2snIH19PlxuICAgICAgICAgICAgICAgIDxsaW5lIHgxPXtQTH0geTE9e1BIMyAtIEczX1BBRF9CfSB4Mj17UEwgKyBQV30geTI9e1BIMyAtIEczX1BBRF9CfSBzdHJva2U9e0hBVENIfSBzdHJva2VXaWR0aD1cIjAuOFwiIC8+XG4gICAgICAgICAgICAgICAge3Byb2ZpbGVTZWdzLm1hcCgocHRzLCBzaSkgPT4ge1xuICAgICAgICAgICAgICAgICAgY29uc3QgZCA9IHB0cy5tYXAoKHAsIGkpID0+IGAke2kgPT09IDAgPyAnTScgOiAnTCd9JHtwLngudG9GaXhlZCgxKX0sJHtwLnkudG9GaXhlZCgxKX1gKS5qb2luKCcgJyk7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gPHBhdGgga2V5PXtzaX0gZD17ZH0gZmlsbD1cIm5vbmVcIiBzdHJva2U9e0lOS19TT0ZUfSBzdHJva2VXaWR0aD1cIjEuNVwiIHN0cm9rZURhc2hhcnJheT1cIjQgM1wiIC8+O1xuICAgICAgICAgICAgICAgIH0pfVxuICAgICAgICAgICAgICAgIHtpc0RyaXZpbmcgJiYgZmlnVG90YWxTID4gMCAmJiAoXG4gICAgICAgICAgICAgICAgICA8bGluZSB4MT17bWFya2VyWH0geTE9ezR9IHgyPXttYXJrZXJYfSB5Mj17UEgzIC0gNH0gc3Ryb2tlPVwiI2YwNzA3MFwiIHN0cm9rZVdpZHRoPVwiMlwiIC8+XG4gICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKSA6IHJlc3VsdFBhbmVsID8gKFxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZmxleDogJzEgMSAxMDAlJywgbWluV2lkdGg6IDAsIG1pbkhlaWdodDogMCwgb3ZlcmZsb3dZOiAnYXV0bycsIGZvbnRTaXplOiAxMyB9fT5cbiAgICAgICAgICAgIHtyZXN1bHRQYW5lbH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKSA6IDxkaXYgc3R5bGU9e3sgZmxleDogMSB9fSAvPn1cbiAgICAgIDwvQm94PlxuXG4gICAgICB7Lyog5p6gNDog5oOF5aCxMeihjO+8iOmrmOOBlSAwLjXvvInigJQg5bemOiDlrp/ou4rpgJ/jg7vplovluqYgfCDkuK06IOeKtuaFi+OBriAxIOihjCB8IOWPszog44Oc44K/44OzICovfVxuICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAnMC41IDEgMCcsIG1pbkhlaWdodDogMCwgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDgsIGFsaWduSXRlbXM6ICdzdHJldGNoJywgb3ZlcmZsb3c6ICdoaWRkZW4nIH19PlxuICAgICAgICA8Qm94IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA4LCBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLCBwYWRkaW5nOiAnMnB4IDhweCcsIG1pbkhlaWdodDogMCwgZmxleFNocmluazogMCB9fT5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2Jhc2VsaW5lJywgZ2FwOiA2LCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZULCBsZXR0ZXJTcGFjaW5nOiAxIH19PuWun+i7iumAnzwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGZvbnRTaXplOiAnY2xhbXAoMjJweCwgMy42dmgsIDM2cHgpJywgZm9udFdlaWdodDogNzAwLCBsaW5lSGVpZ2h0OiAxLCBmb250RmFtaWx5OiAnaW5oZXJpdCcgfX0+XG4gICAgICAgICAgICAgIHsodHlwZW9mIHJkLmFjdHVhbF9zcGVlZF9rbWggPT09ICdudW1iZXInID8gcmQuYWN0dWFsX3NwZWVkX2ttaCA6IDApLnRvRml4ZWQoMSl9XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCB9fT5rbS9oPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEyLCBjb2xvcjogSU5LX1NPRlQsIHdoaXRlU3BhY2U6ICdub3dyYXAnLCBsaW5lSGVpZ2h0OiAxLjUgfX0+XG4gICAgICAgICAgICB7c2hvd0RldkxpbmUgJiYgKFxuICAgICAgICAgICAgICBpc1N0b3BwaW5nRmxvd1xuICAgICAgICAgICAgICAgID8gKHByZVN0b3BSZWYuY3VycmVudC5yZWYgIT0gbnVsbFxuICAgICAgICAgICAgICAgICAgICA/IGDln7rmupYgJHtwcmVTdG9wUmVmLmN1cnJlbnQucmVmLnRvRml4ZWQoMSl9IC8g5YGP5beuICR7cHJlU3RvcFJlZi5jdXJyZW50LmRldi50b0ZpeGVkKDIpfWBcbiAgICAgICAgICAgICAgICAgICAgOiAn5Z+65rqWIOKAlCAvIOWBj+W3riDigJQnKVxuICAgICAgICAgICAgICAgIDogKHJkLnJlZl9zcGVlZF9rbWggPz8gbnVsbCkgIT09IG51bGxcbiAgICAgICAgICAgICAgICA/IGDln7rmupYgJHtyZC5yZWZfc3BlZWRfa21oLnRvRml4ZWQoMSl9IC8g5YGP5beuICR7KHJkLmFjdHVhbF9zcGVlZF9rbWggLSByZC5yZWZfc3BlZWRfa21oKS50b0ZpeGVkKDIpfWBcbiAgICAgICAgICAgICAgICA6ICfln7rmupYg4oCUIC8g5YGP5beuIOKAlCdcbiAgICAgICAgICAgICl9XG4gICAgICAgICAgICB7c2hvd0RldkxpbmUgJiYgPGJyIC8+fVxuICAgICAgICAgICAge2DjgqLjgq/jgrvjg6sgJHtyZC5hY2NlbF9vcGVuaW5nLnRvRml4ZWQoMSl9JSAvIOODluODrOODvOOCrSAke3JkLmJyYWtlX29wZW5pbmcudG9GaXhlZCgxKX0lYH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9Cb3g+XG4gICAgICAgIDxCb3ggc3R5bGU9e3sgZmxleDogMSwgbWluV2lkdGg6IDAsIG1pbkhlaWdodDogMCwgcGFkZGluZzogJzJweCAxMnB4JywgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJyB9fT5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IG1pbldpZHRoOiAwLCBmb250U2l6ZTogJ2NsYW1wKDEwcHgsIDEuNHZoLCAxNXB4KScsIHdoaXRlU3BhY2U6ICdub3dyYXAnLCBvdmVyZmxvdzogJ2hpZGRlbicsIHRleHRPdmVyZmxvdzogJ2VsbGlwc2lzJywgY29sb3I6IElOSyB9fT5cbiAgICAgICAgICAgIHtzdGF0dXNMaW5lfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L0JveD5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdyb3cnLCBnYXA6IDgsIGZsZXg6ICcwIDAgY2xhbXAoMjUwcHgsIDIyJSwgNDIwcHgpJywgbWluSGVpZ2h0OiAwIH19PlxuICAgICAgICAgIHtidXN5ID8gKFxuICAgICAgICAgICAgPD5cbiAgICAgICAgICAgICAge2NhblBhdXNlICYmIChcbiAgICAgICAgICAgICAgICA8QnRuIGJpZyBzdHlsZT17eyBmbGV4OiAxLCBwYWRkaW5nOiAnNHB4IDEwcHgnLCBib3JkZXJDb2xvcjogJyNiODkwMzAnLCBjb2xvcjogJyNmMGM4NGEnIH19IGRpc2FibGVkPXshIWxpdmVKb2I/LnN0b3BfcmVxdWVzdGVkfSBvbkNsaWNrPXtoYW5kbGVQYXVzZVRvZ2dsZX0+XG4gICAgICAgICAgICAgICAgICB7bGl2ZUpvYj8ucGF1c2VkID8gJ+WGjemWiycgOiAn5LiA5pmC5YGc5q2iJ31cbiAgICAgICAgICAgICAgICA8L0J0bj5cbiAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgPEJ0biBkYW5nZXIgYmlnIHN0eWxlPXt7IGZsZXg6IDEsIHBhZGRpbmc6ICc0cHggMTBweCcgfX0gZGlzYWJsZWQ9eyEhbGl2ZUpvYj8uc3RvcF9yZXF1ZXN0ZWR9IG9uQ2xpY2s9eygpID0+IHNldENvbmZpcm1TdG9wKHRydWUpfT5cbiAgICAgICAgICAgICAgICB7bGl2ZUpvYj8uc3RvcF9yZXF1ZXN0ZWQgPyAn57WC5LqG5Yem55CG5LitJyA6IHN0b3BMYWJlbH1cbiAgICAgICAgICAgICAgPC9CdG4+XG4gICAgICAgICAgICA8Lz5cbiAgICAgICAgICApIDogb3RoZXJKb2IgPyAoXG4gICAgICAgICAgICA8QnRuIGJpZyBkaXNhYmxlZCBzdHlsZT17eyBmbGV4OiAxLCBwYWRkaW5nOiAnNHB4IDEwcHgnIH19PuS7luOBruOCuOODp+ODluOBjOWun+ihjOS4rTwvQnRuPlxuICAgICAgICAgICkgOiBwcmVwT3duZWQgPyAoXG4gICAgICAgICAgICA8QnRuIGtleT1cInByZXBhcmluZ1wiIGJpZyBkaXNhYmxlZCBzdHlsZT17eyBmbGV4OiAxLCBwYWRkaW5nOiAnNHB4IDEwcHgnIH19Pua6luWCmeS4reKApjwvQnRuPlxuICAgICAgICAgICkgOiBvdGhlclByZXAgPyAoXG4gICAgICAgICAgICA8QnRuIGJpZyBkaXNhYmxlZCBzdHlsZT17eyBmbGV4OiAxLCBwYWRkaW5nOiAnNHB4IDEwcHgnIH19Pua6luWCmeS4reOBp+OBmTwvQnRuPlxuICAgICAgICAgICkgOiBub3RJbml0aWFsaXplZCA/IChcbiAgICAgICAgICAgIDw+XG4gICAgICAgICAgICAgIDxCdG4gYmlnIGRpc2FibGVkIHN0eWxlPXt7IGZsZXg6IDEsIHBhZGRpbmc6ICc0cHggMTBweCcgfX0+6ZaL5aeLPC9CdG4+XG4gICAgICAgICAgICAgIDxCdG4gYmlnIHByaW1hcnkgc3R5bGU9e3sgZmxleDogMSwgcGFkZGluZzogJzRweCAxMHB4JyB9fSBvbkNsaWNrPXsoKSA9PiBzZXROYXYoJ2luaXQnKX0+5Yid5pyf5YyW44Oa44O844K444G4PC9CdG4+XG4gICAgICAgICAgICA8Lz5cbiAgICAgICAgICApIDogc3RhcnREaXNhYmxlZFJlYXNvbiA/IChcbiAgICAgICAgICAgIDxCdG4gYmlnIGRpc2FibGVkIHN0eWxlPXt7IGZsZXg6IDEsIHBhZGRpbmc6ICc0cHggMTBweCcgfX0+6ZaL5aeL77yI5rqW5YKZ5Lit77yJPC9CdG4+XG4gICAgICAgICAgKSA6IHJvYm90U3RhdGUgIT09ICdSRUFEWScgPyAoXG4gICAgICAgICAgICAvLyBSRUFEWe+8iOW+heapn++8ieS7peWkluOBp+OAjOmWi+Wni+OAjeOBmeOCi+OBqCA0MDkg44Gr44Gq44KL44Gf44KB5oq844Gb44Gq44GP44GZ44KL77yI6Z2e5bi45YGc5q2i5Lit44Gv55S76Z2i44GM5Yil44Gr44Gq44KL77yJXG4gICAgICAgICAgICA8QnRuIGJpZyBkaXNhYmxlZCBzdHlsZT17eyBmbGV4OiAxLCBwYWRkaW5nOiAnNHB4IDEwcHgnIH19PumWi+Wni+OBp+OBjeOBvuOBm+OCk++8iHtyb2JvdFN0YXRlfe+8iTwvQnRuPlxuICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICA8QnRuIGtleT1cInN0YXJ0XCIgYmlnIHN0eWxlPXt7IGZsZXg6IDEsIHBhZGRpbmc6ICc0cHggMTBweCcsIGJvcmRlckNvbG9yOiAnIzNjOGMzYycsIGJhY2tncm91bmQ6ICcjMGUyMjBlJywgY29sb3I6ICcjNjhkNDY4JyB9fSBvbkNsaWNrPXtoYW5kbGVTdGFydH0+6ZaL5aeLPC9CdG4+XG4gICAgICAgICAgKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAge2NvbmZpcm1TdG9wICYmIFJlYWN0LmNyZWF0ZUVsZW1lbnQod2luZG93LkNvbmZpcm1TdG9wUG9wdXAsIHtcbiAgICAgICAgbWVzc2FnZTogY29uZmlybVN0b3BNZXNzYWdlLFxuICAgICAgICBvblllczogaGFuZGxlU3RvcCxcbiAgICAgICAgb25ObzogKCkgPT4gc2V0Q29uZmlybVN0b3AoZmFsc2UpLFxuICAgICAgfSl9XG5cbiAgICAgIHtjb25maXJtU3RhcnQgJiYgIXByZXBhcmVCb2R5ICYmIFJlYWN0LmNyZWF0ZUVsZW1lbnQod2luZG93LkNvbmZpcm1TdG9wUG9wdXAsIHtcbiAgICAgICAgbWVzc2FnZTogY29uZmlybVN0YXJ0TWVzc2FnZSxcbiAgICAgICAgb25ZZXM6IGhhbmRsZUNvbmZpcm1TdGFydFllcyxcbiAgICAgICAgb25ObzogKCkgPT4gc2V0Q29uZmlybVN0YXJ0KGZhbHNlKSxcbiAgICAgIH0pfVxuXG4gICAgICB7cHJlcFJlYWR5ICYmICFzdGFydGluZ0dvICYmIChcbiAgICAgICAgPFByZXBhcmVDb25maXJtUG9wdXAgbWVzc2FnZT17Y29uZmlybVN0YXJ0TWVzc2FnZX1cbiAgICAgICAgICBvblllcz17aGFuZGxlQ29uZmlybVN0YXJ0WWVzfSBvbk5vPXtoYW5kbGVDb25maXJtU3RhcnROb30gLz5cbiAgICAgICl9XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOe1guOCj+OBo+OBn+OCt+ODvOOCseODs+OCue+8iEdFVCAvYXBpL3YxL2RyaXZlL3N0YXR1cyDjga4gbGFzdF9zZXF1ZW5jZe+8ieOAguWun+ihjOS4reOBruOCt+ODvOOCseODs+OCueOBjOe1guOCj+OBo+OBn+eerOmWk+OBq+WPluOCiuOBq+ihjOOBj1xuZnVuY3Rpb24gdXNlTGFzdFNlcXVlbmNlKGxpdmVTZXEpIHtcbiAgY29uc3QgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0LCB1c2VSZWYgfSA9IFJlYWN0O1xuICBjb25zdCBbbGFzdCwgc2V0TGFzdF0gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgcHJldlJlZiA9IHVzZVJlZihudWxsKTtcbiAgYXN5bmMgZnVuY3Rpb24gbG9hZCgpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goJy9hcGkvdjEvZHJpdmUvc3RhdHVzJyk7XG4gICAgICBpZiAocmVzLm9rKSB7IGNvbnN0IGogPSBhd2FpdCByZXMuanNvbigpOyBzZXRMYXN0KGoubGFzdF9zZXF1ZW5jZSA/PyBudWxsKTsgfVxuICAgIH0gY2F0Y2ggKGUpIHsgLyog5qyh44Gu5qmf5Lya44GrICovIH1cbiAgfVxuICB1c2VFZmZlY3QoKCkgPT4geyBsb2FkKCk7IH0sIFtdKTtcbiAgY29uc3QgbGl2ZUtleSA9IGxpdmVTZXE/LnN0YXRlID09PSAncnVubmluZycgPyBsaXZlU2VxLnNlcXVlbmNlX2lkICsgbGl2ZVNlcS5zdGFydGVkX2F0IDogbnVsbDtcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAocHJldlJlZi5jdXJyZW50ICYmICFsaXZlS2V5KSB7IGxvYWQoKTsgc2V0VGltZW91dChsb2FkLCA4MDApOyBzZXRUaW1lb3V0KGxvYWQsIDI1MDApOyB9XG4gICAgcHJldlJlZi5jdXJyZW50ID0gbGl2ZUtleTtcbiAgfSwgW2xpdmVLZXldKTtcbiAgcmV0dXJuIGxhc3Q7XG59XG5cbmNvbnN0IFNFUV9TVEFURV9JTkZPID0ge1xuICBjb21wbGV0ZWQ6IHsgbGV2ZWw6ICdvaycsIGxhYmVsOiAn5a6M5LqG44GX44G+44GX44GfJyB9LFxuICBzdG9wcGVkOiB7IGxldmVsOiAnd2FybicsIGxhYmVsOiAn5YGc5q2i44GX44G+44GX44GfJyB9LFxuICBlcnJvcjogeyBsZXZlbDogJ25nJywgbGFiZWw6ICfpgJTkuK3jgafmraLjgb7jgorjgb7jgZfjgZ8nIH0sXG4gIGVtZXJnZW5jeTogeyBsZXZlbDogJ25nJywgbGFiZWw6ICfpnZ7luLjlgZzmraLjgafmraLjgb7jgorjgb7jgZfjgZ8nIH0sXG59O1xuY29uc3QgU0VRX1RJTlQgPSB7XG4gIG9rOiAgIHsgZmc6ICcjNjhkNDY4JywgYmc6ICcjMGUyMjBlJywgYm9yZGVyOiAnIzJhNmMyYScgfSxcbiAgd2FybjogeyBmZzogJyNmMGM4NGEnLCBiZzogJyMyMjFjMDgnLCBib3JkZXI6ICcjYjg5MDMwJyB9LFxuICBuZzogICB7IGZnOiAnI2YwNzA3MCcsIGJnOiAnIzIyMGUwZScsIGJvcmRlcjogJyM5NDMwMzAnIH0sXG59O1xuXG4vLyDjgrfjg7zjgrHjg7Pjgrnjga7pgLLjgb/lhbflkIjvvIjjgIzkvZXmrrXnm64v5YWo5L2T44O75L2V5Zue55uu44CN77yJ44CCc2VxIOOBryBqb2JfbWFuYWdlci5TZXF1ZW5jZVJ1bi50b19kaWN0XG5mdW5jdGlvbiBTZXF1ZW5jZVByb2dyZXNzKHsgc2VxLCBpbmxpbmUgPSBmYWxzZSB9KSB7XG4gIGNvbnN0IHsgSU5LLCBJTktfU09GVCB9ID0gd2luZG93O1xuICBjb25zdCBraW5kID0gc2VxLmtpbmQgPT09ICdzY2hlZHVsZScgPyAn44K544Kx44K444Ol44O844OrJyA6ICfotbDooYzjg6Ljg7zjg4knO1xuICBjb25zdCBUYWcgPSBpbmxpbmUgPyAnc3BhbicgOiAnZGl2JztcbiAgcmV0dXJuIChcbiAgICA8VGFnIHN0eWxlPXt7IGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZULCBsaW5lSGVpZ2h0OiAxLjUgfX0+XG4gICAgICA8YiBzdHlsZT17eyBjb2xvcjogSU5LIH19PuOCt+ODvOOCseODs+OCueOAjHtzZXEubmFtZX3jgI08L2I+XG4gICAgICB7J+OAgCd95YWo5L2TIDxiIHN0eWxlPXt7IGNvbG9yOiBJTksgfX0+e3NlcS5jeWNsZX0ve3NlcS5jeWNsZXN9PC9iPiDlkajnm65cbiAgICAgIHsn44CAJ308YiBzdHlsZT17eyBjb2xvcjogSU5LIH19PntzZXEuc3RlcF9ub30ve3NlcS5zdGVwc190b3RhbH08L2I+IOauteebru+8iHtraW5kfeOAjHtzZXEucmVmX25hbWV944CNe3NlcS5zdGVwX3JlcGVhdH0ve3NlcS5zdGVwX3JlcGVhdHN9IOWbnuebru+8iVxuICAgICAgeyfjgIAnfemAmueulyA8YiBzdHlsZT17eyBjb2xvcjogSU5LIH19PntzZXEucnVuX25vfS97c2VxLnJ1bnNfdG90YWx9PC9iPiDlm55cbiAgICA8L1RhZz5cbiAgKTtcbn1cblxuZnVuY3Rpb24gU2VxdWVuY2VSZXN1bHRCYW5uZXIoeyBzZXEsIG9uRGlzbWlzcywgb25Mb2dzIH0pIHtcbiAgY29uc3QgeyBJTkssIElOS19TT0ZULCBCdG4gfSA9IHdpbmRvdztcbiAgY29uc3QgaW5mbyA9IFNFUV9TVEFURV9JTkZPW3NlcS5zdGF0ZV0gPz8geyBsZXZlbDogJ25nJywgbGFiZWw6IHNlcS5zdGF0ZSB9O1xuICBjb25zdCB0ID0gU0VRX1RJTlRbaW5mby5sZXZlbF07XG4gIGNvbnN0IGRvbmUgPSAoc2VxLnJlc3VsdHMgfHwgW10pLmZpbHRlcihyID0+IHIuZmluYWxfc3RhdHVzID09PSAnY29tcGxldGVkJykubGVuZ3RoO1xuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgYm9yZGVyOiBgMS4zcHggc29saWQgJHt0LmJvcmRlcn1gLCBiYWNrZ3JvdW5kOiB0LmJnLCBib3JkZXJSYWRpdXM6IDQsIHBhZGRpbmc6ICc0cHggMTBweCcsIGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxMCwgYWxpZ25JdGVtczogJ2ZsZXgtc3RhcnQnIH19PlxuICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxLCBtaW5XaWR0aDogMCwgZm9udFNpemU6IDEyLjUsIGxpbmVIZWlnaHQ6IDEuNSB9fT5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBjb2xvcjogdC5mZywgZm9udFdlaWdodDogNzAwIH19PuOCt+ODvOOCseODs+OCueOAjHtzZXEubmFtZX3jgI06IHtpbmZvLmxhYmVsfe+8iHtkb25lfS97c2VxLnJ1bnNfdG90YWx9IOWbnuOBjOWujOS6hu+8iTwvZGl2PlxuICAgICAgICB7c2VxLm1lc3NhZ2UgJiYgPGRpdiBzdHlsZT17eyBjb2xvcjogSU5LIH19PntzZXEubWVzc2FnZX08L2Rpdj59XG4gICAgICAgIHtpbmZvLmxldmVsICE9PSAnb2snICYmIDxkaXYgc3R5bGU9e3sgY29sb3I6IElOS19TT0ZUIH19PuasoeOBq+OBmeOCi+OBk+OBqDog5Y6f5Zug44KS6YCy6KGM44Gu44Oh44OD44K744O844K477yI44Ot44Kw55S76Z2i77yJ44Gn56K66KqN44GX44CB5b+F6KaB44Gq44KJ5pyA5Yid44GL44KJ44KE44KK55u044GX44Gm44GP44Gg44GV44GE77yI5q6L44KK44Gu5q6144Gv6LWw44Gj44Gm44GE44G+44Gb44KT77yJ44CCPC9kaXY+fVxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA2LCBmbGV4U2hyaW5rOiAwIH19PlxuICAgICAgICB7b25Mb2dzICYmIDxCdG4gb25DbGljaz17b25Mb2dzfT7jg63jgrDjgbg8L0J0bj59XG4gICAgICAgIHtvbkRpc21pc3MgJiYgPEJ0biBnaG9zdCBvbkNsaWNrPXtvbkRpc21pc3N9PumWieOBmOOCizwvQnRuPn1cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufVxuXG4vLyDoh6rli5XpgYvou6LvvIhSUEQgRC0xNe+8iTog6LWw6KGM44Oi44O844OJ44O744K/44Kk44Og44K544Kx44K444Ol44O844Or44O744K344O844Kx44Oz44K544KS6YG444KT44Gn6ZaL5aeL44CC44OX44Op44Oz44O75LiA5pmC5YGc5q2i44Gv54Sh44GE44CCXG4vLyAgIOODouODvOODiTog5bi444Gr5omL6aCGMjTvvIjjgrnjgr/jg7zjg4jjg7tE44O7TiDjga7jg5zjgr/jg7PjgpLoh6rli5XjgafmirzjgZfjgabotbDjgovvvIlcbi8vICAg44K/44Kk44Og44K544Kx44K444Ol44O844Or77yI5q61Nu+8iTog44Oa44OA44Or6ZaL5bqm44KS5pmC5Yi744Gn5YaN55Sf44GZ44KL6ZaL44Or44O844OX44CC44Oc44K/44Oz44Gv44Oc44K/44Oz5ZCN44Gn5oyH5a6a44GX44Gf44Kk44OZ44Oz44OI44Gg44GR5oq844GZXG4vLyAgIOOCt+ODvOOCseODs+OCue+8iOautTbvvIk6IOaute+8iOODouODvOODieODu+OCueOCseOCuOODpeODvOODq++8ieOCkumghuOBq+OAgee5sOOCiui/lOOBl+WbnuaVsOOBqeOBiuOCiiAxIOWbnuOBmuOBpOi1sOOCieOBm+OCi+OAguOBqeOCjOOBi+OBjOWkseaVl+OBl+OBn+OCieaui+OCiuOBr+i1sOOCieOBm+OBquOBhFxuZnVuY3Rpb24gQXV0b0RyaXZlU2NyZWVuKCkge1xuICBjb25zdCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QsIHVzZUNvbnRleHQgfSA9IFJlYWN0O1xuICBjb25zdCB7IGFwaUZldGNoLCBhY3RpdmVQcm9maWxlSWQsIGFjdGl2ZU1vZGVJZDogc2VsTW9kZUlkLCBhY3RpdmVNb2RlTmFtZTogc2VsTW9kZU5hbWUsIGFjdGl2ZU1vZGVLaW5kOiBzZWxNb2RlS2luZCwgc2V0TmF2LCByZWFsdGltZURhdGEgfSA9IHVzZUNvbnRleHQod2luZG93LkFwcENvbnRleHQpO1xuICBjb25zdCB7IFZhbGlkYXRpb25Qb3B1cCwgTm90ZSwgSU5LLCBJTktfU09GVCwgSU5LX01VVEUsIFBpbGwgfSA9IHdpbmRvdztcblxuICBjb25zdCBbcG9wdXAsIHNldFBvcHVwXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbcHJvZmlsZSwgc2V0UHJvZmlsZV0gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgW2Rpc21pc3NlZEpvYklkLCBzZXREaXNtaXNzZWRKb2JJZF0gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgW2Rpc21pc3NlZFNlcSwgc2V0RGlzbWlzc2VkU2VxXSA9IHVzZVN0YXRlKG51bGwpO1xuICAvLyDotbDjgaPjgabjgYTjgovjgrjjg6fjg5bjg7vjgrfjg7zjgrHjg7PjgrnjgYzjgYLjgozjgbDjgIHnlLvpnaLjga7pgbjmip7vvIjjg5bjg6njgqbjgrbjga4gbG9jYWxTdG9yYWdl77yJ44KI44KK5YSq5YWI44GX44Gm44Gd44KM44KS6KGo56S644O75L2/44GG77yI5q61IELvvIlcbiAgY29uc3QgcnVuSm9iID0gcmVhbHRpbWVEYXRhPy5qb2IgPz8gbnVsbDtcbiAgY29uc3QgcnVuU2VxID0gcmVhbHRpbWVEYXRhPy5zZXF1ZW5jZT8uc3RhdGUgPT09ICdydW5uaW5nJyA/IHJlYWx0aW1lRGF0YS5zZXF1ZW5jZSA6IG51bGw7XG4gIGxldCBhY3RpdmVNb2RlS2luZCA9IHNlbE1vZGVLaW5kLCBhY3RpdmVNb2RlSWQgPSBzZWxNb2RlSWQsIGFjdGl2ZU1vZGVOYW1lID0gc2VsTW9kZU5hbWU7XG4gIGxldCBmb2xsb3dzUnVubmluZyA9IGZhbHNlO1xuICBpZiAocnVuU2VxKSB7XG4gICAgYWN0aXZlTW9kZUtpbmQgPSAnc2VxdWVuY2UnOyBhY3RpdmVNb2RlSWQgPSBydW5TZXEuc2VxdWVuY2VfaWQgPz8gc2VsTW9kZUlkOyBhY3RpdmVNb2RlTmFtZSA9IHJ1blNlcS5uYW1lID8/IHNlbE1vZGVOYW1lO1xuICAgIGZvbGxvd3NSdW5uaW5nID0gdHJ1ZTtcbiAgfSBlbHNlIGlmIChydW5Kb2I/LmtpbmQgPT09ICdtb2RlX2RyaXZlJyAmJiBydW5Kb2IubW9kZV9pZCkge1xuICAgIGFjdGl2ZU1vZGVLaW5kID0gJ21vZGUnOyBhY3RpdmVNb2RlSWQgPSBydW5Kb2IubW9kZV9pZDsgYWN0aXZlTW9kZU5hbWUgPSBydW5Kb2IubW9kZV9uYW1lID8/IHNlbE1vZGVOYW1lO1xuICAgIGZvbGxvd3NSdW5uaW5nID0gdHJ1ZTtcbiAgfSBlbHNlIGlmIChydW5Kb2I/LmtpbmQgPT09ICdzY2hlZHVsZScgJiYgcnVuSm9iLnNjaGVkdWxlX2lkKSB7XG4gICAgYWN0aXZlTW9kZUtpbmQgPSAnc2NoZWR1bGUnOyBhY3RpdmVNb2RlSWQgPSBydW5Kb2Iuc2NoZWR1bGVfaWQ7IGFjdGl2ZU1vZGVOYW1lID0gcnVuSm9iLnNjaGVkdWxlX25hbWUgPz8gc2VsTW9kZU5hbWU7XG4gICAgZm9sbG93c1J1bm5pbmcgPSB0cnVlO1xuICB9XG4gIGNvbnN0IGlzU2NoZWR1bGUgPSBhY3RpdmVNb2RlS2luZCA9PT0gJ3NjaGVkdWxlJztcbiAgY29uc3QgaXNTZXF1ZW5jZSA9IGFjdGl2ZU1vZGVLaW5kID09PSAnc2VxdWVuY2UnO1xuICBjb25zdCBsYXN0Sm9iID0gd2luZG93LnVzZUxhc3RKb2IocmVhbHRpbWVEYXRhPy5qb2IgPz8gbnVsbCk7XG4gIGNvbnN0IGxhc3RTZXEgPSB1c2VMYXN0U2VxdWVuY2UocmVhbHRpbWVEYXRhPy5zZXF1ZW5jZSA/PyBudWxsKTtcblxuICAvLyDplovnmbrnlKg6IFVSTCDjgasgP2Rldl9saW1pdF9zPTYwIOOCkuS7mOOBkeOCi+OBqOOAgeODouODvOODiei1sOihjO+8iOOCt+ODvOOCseODs+OCueOBruODouODvOODieOBruauteOCkuWQq+OCgO+8ieOCkuWFiOmgrSA2MCDnp5LjgafmiZPjgaHliIfjgovvvIhBUEkg44GuIGxpbWl0X3PjgILli5XkvZznorroqo3nlKjvvIlcbiAgY29uc3QgZGV2TGltaXRTID0gKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdiA9IHBhcnNlRmxvYXQobmV3IFVSTFNlYXJjaFBhcmFtcyhsb2NhdGlvbi5zZWFyY2gpLmdldCgnZGV2X2xpbWl0X3MnKSk7XG4gICAgICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpICYmIHYgPiAwID8gdiA6IG51bGw7XG4gICAgfSBjYXRjaCB7IHJldHVybiBudWxsOyB9XG4gIH0pKCk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBzZXRQb3B1cChudWxsKTtcbiAgICBpZiAoIWFjdGl2ZVByb2ZpbGVJZCkgeyBzZXRQb3B1cCgnbm9fcHJvZmlsZScpOyByZXR1cm47IH1cbiAgICAvLyDou4rjga7ooajnpLrvvIjkuIrjga7ooYzvvInjga/jg6Ljg7zjg4njga7pgbjmip7jgYznhKHjgY/jgabjgoLlh7rjgZnvvIjotbDjgaPjgabjgYTjgovjgrjjg6fjg5bjgpLplovjgYTjgZ/jgajjgY3jgIzou4o6IOKAlOOAjeOBq+OBquOCieOBquOBhOOCiOOBhuOBq++8iVxuICAgIGFwaUZldGNoKCdHRVQnLCBgL2FwaS92MS9wcm9maWxlcy8ke2FjdGl2ZVByb2ZpbGVJZH1gKS50aGVuKHAgPT4ge1xuICAgICAgaWYgKCFwKSByZXR1cm47XG4gICAgICBzZXRQcm9maWxlKHApO1xuICAgICAgaWYgKCFzZWxNb2RlSWQpIHNldFBvcHVwKCdub19tb2RlJyk7XG4gICAgICBlbHNlIGlmICghKHAubWluX2FjY2VsX21lYXN1cmVkICYmIHAubWluX2JyYWtlX21lYXN1cmVkKSkgc2V0UG9wdXAoJ25vX21pbicpO1xuICAgICAgLy8g44K/44Kk44Og44K544Kx44K444Ol44O844Or44Gv5a2m57+S44Gu57WQ5p6c77yIcGts77yJ44KS5L2/44KP44Gq44GE6ZaL44Or44O844OX44Gq44Gu44Gn44CB5a2m57+S5riI44G/44Gn44Gq44GP44Gm44KC6LWw44KJ44Gb44KJ44KM44KLXG4gICAgICBlbHNlIGlmICghcC5sZWFybmVkICYmICFpc1NjaGVkdWxlKSBzZXRQb3B1cCgnbm9fbGVhcm5lZCcpO1xuICAgIH0pO1xuICB9LCBbYWN0aXZlUHJvZmlsZUlkLCBzZWxNb2RlSWRdKTtcblxuICBjb25zdCBQT1BVUF9DT05GSUcgPSB7XG4gICAgbm9fcHJvZmlsZTogeyBtZXNzYWdlOiAn6LuK44KS6YG45oqe44GX44Gm44GP44Gg44GV44GEJywgICAgICAgICAgICAgICAgICAgICAgIGFjdGlvbkxhYmVsOiAn6LuK5Lih44OX44Ot44OV44Kh44Kk44Or44G4JywgICBuYXY6ICdwcm9maWxlcycgfSxcbiAgICBub19taW46ICAgICB7IG1lc3NhZ2U6ICfjgZPjga7ou4rjga7jg5rjg4Djg6vjga4gbWluIOOBjOacqua4rOWumuOBp+OBmScsICAgICAgICAgICBhY3Rpb25MYWJlbDogJ+OCreODo+ODquODluODrOODvOOCt+ODp+ODs+OBuCcsIG5hdjogJ2NhbGlicmF0aW9uJyB9LFxuICAgIG5vX2xlYXJuZWQ6IHsgbWVzc2FnZTogJ+OBk+OBrui7iuOBr+Wtpue/kumBi+i7ouOBjOa4iOOCk+OBp+OBhOOBvuOBm+OCkycsICAgICAgICAgICBhY3Rpb25MYWJlbDogJ+Wtpue/kumBi+i7ouOBuCcsICAgICAgICAgICBuYXY6ICdsZWFybmluZycgfSxcbiAgICBub19tb2RlOiAgICB7IG1lc3NhZ2U6ICfotbDooYzjg6Ljg7zjg4njg7vjgrnjgrHjgrjjg6Xjg7zjg6vjg7vjgrfjg7zjgrHjg7PjgrnjgpLpgbjmip7jgZfjgabjgY/jgaDjgZXjgYQnLCBhY3Rpb25MYWJlbDogJ+i1sOihjOODouODvOODieOBuCcsIG5hdjogJ21vZGVzJyB9LFxuICB9O1xuICAvLyDotbDooYzkuK3vvIjjgZPjga7nlLvpnaLjga7jgrjjg6fjg5bjg7vjgrfjg7zjgrHjg7PjgrnvvInjga/plovlp4vjga7liY3mj5Djga7nqpPjgpLlh7rjgZXjgarjgYRcbiAgLy8gV2ViU29ja2V0IOOBruacgOWIneOBruWApOOBjOadpeOCi+OBvuOBp++8iGluaXRpYWxpemVkIOOBjCB1bmRlZmluZWQg44Gu6ZaT77yJ44Gv44CB6LWw44Gj44Gm44GE44KL44K444On44OW44GM44GC44KL44GL5YiG44GL44KJ44Gq44GE44Gu44Gn56qT44KS5Ye644GV44Gq44GEXG4gIGNvbnN0IHdzUmVhZHkgPSByZWFsdGltZURhdGE/LmluaXRpYWxpemVkICE9PSB1bmRlZmluZWQ7XG4gIGNvbnN0IGNmZyA9IHBvcHVwICYmIHdzUmVhZHkgJiYgIWZvbGxvd3NSdW5uaW5nID8gUE9QVVBfQ09ORklHW3BvcHVwXSA6IG51bGw7XG5cbiAgY29uc3QgbGl2ZUpvYiA9IHJlYWx0aW1lRGF0YT8uam9iID8/IG51bGw7XG4gIGNvbnN0IGxpdmVTZXEgPSByZWFsdGltZURhdGE/LnNlcXVlbmNlID8/IG51bGw7XG4gIGNvbnN0IGpvYktpbmRzID0gaXNTY2hlZHVsZSA/IFsnc2NoZWR1bGUnXSA6IGlzU2VxdWVuY2UgPyBbJ21vZGVfZHJpdmUnLCAnc2NoZWR1bGUnXSA6IFsnbW9kZV9kcml2ZSddO1xuICBjb25zdCBvd25LaW5kcyA9IGpvYktpbmRzO1xuICBjb25zdCBzaG93UmVzdWx0ID0gIWlzU2VxdWVuY2UgJiYgIWxpdmVKb2IgJiYgbGFzdEpvYiAmJiBvd25LaW5kcy5pbmNsdWRlcyhsYXN0Sm9iLmtpbmQpICYmIGxhc3RKb2Iuam9iX2lkICE9PSBkaXNtaXNzZWRKb2JJZCAmJiAobGFzdEpvYi5leGl0X2NvZGUgIT0gbnVsbCB8fCBsYXN0Sm9iLnJlc3VsdCk7XG4gIGNvbnN0IHNob3dTZXFSZXN1bHQgPSBpc1NlcXVlbmNlICYmICFsaXZlU2VxICYmIGxhc3RTZXEgJiYgbGFzdFNlcS5zdGF0ZSAhPT0gJ3J1bm5pbmcnICYmIGxhc3RTZXEuc3RhdGUgIT09ICdzdG9wcGVkJyAmJiBsYXN0U2VxLnN0YXJ0ZWRfYXQgIT09IGRpc21pc3NlZFNlcTtcbiAgY29uc3Qgc3VtbWFyeSA9IHNob3dTZXFSZXN1bHQgPyAoXG4gICAgICA8U2VxdWVuY2VSZXN1bHRCYW5uZXIgc2VxPXtsYXN0U2VxfSBvbkRpc21pc3M9eygpID0+IHNldERpc21pc3NlZFNlcShsYXN0U2VxLnN0YXJ0ZWRfYXQpfSBvbkxvZ3M9eygpID0+IHNldE5hdignbG9ncycpfSAvPlxuICAgICkgOiBudWxsOyAgIC8vIOi1sOOCiue1guOCj+OBo+OBn+e1kOaenOOBruW4r+OBryAzIOauteebruOBq+WHuuOBleOBquOBhO+8iOe1kOaenOOBr+ODreOCsOODmuODvOOCuOOBp+imi+OCi+OAguODpuODvOOCtuODvOaxuuWumiAyMDI2LTExLTE277yJXG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAncmVsYXRpdmUnLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogNiB9fT5cbiAgICAgIDxkaXYgc3R5bGU9e3sgcG9zaXRpb246ICdyZWxhdGl2ZScsIGZsZXg6IDEsIG1pbkhlaWdodDogMCwgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJyB9fT5cbiAgICAgICAge2lzU2VxdWVuY2UgPyAoXG4gICAgICAgICAgPERyaXZlTW9uaXRvclNjcmVlbiBzaG93UmVmTGluZT17ZmFsc2V9IHNob3dQcm9ncmVzc0ZpZ3VyZT17dHJ1ZX0gc2hvd0RldkxpbmU9e3RydWV9IGpvYktpbmQ9e2pvYktpbmRzfSBzZXFNb2RlPXt0cnVlfVxuICAgICAgICAgICAgc2VxUHJldmlld0lkPXthY3RpdmVNb2RlSWR9XG4gICAgICAgICAgICBkcml2ZVN0YXJ0UGF0aD1cIi9hcGkvdjEvZHJpdmUvc2VxdWVuY2Uvc3RhcnRcIlxuICAgICAgICAgICAgZHJpdmVTdGFydEJvZHk9e2FjdGl2ZU1vZGVJZCA/IHsgc2VxdWVuY2VfaWQ6IGFjdGl2ZU1vZGVJZCwgLi4uKGRldkxpbWl0UyA/IHsgbGltaXRfczogZGV2TGltaXRTIH0gOiB7fSkgfSA6IG51bGx9XG4gICAgICAgICAgICBwcmVwYXJlQm9keT17YWN0aXZlTW9kZUlkID8geyBraW5kOiAnc2VxdWVuY2UnLCBpZDogYWN0aXZlTW9kZUlkLCBsaW1pdF9zOiBkZXZMaW1pdFMgfHwgbnVsbCB9IDogbnVsbH1cbiAgICAgICAgICAgIGRyaXZlU3RvcFBhdGg9XCIvYXBpL3YxL2RyaXZlL3NlcXVlbmNlL3N0b3BcIlxuICAgICAgICAgICAgY29uZmlybVN0YXJ0TWVzc2FnZT17YOOCt+ODvOOCseODs+OCueOAjCR7YWN0aXZlTW9kZU5hbWUgPz8gJyd944CN44KS6ZaL5aeL44GX44G+44GZ44GL77yfYH1cbiAgICAgICAgICAgIGNvbmZpcm1TdG9wTWVzc2FnZT1cIui1sOihjOOCkue1guS6huOBl+OBvuOBmeOBi++8n++8iOi1sOOBo+OBpuOBhOOCi+auteOCkuatouOCgeOAgeaui+OCiuOBruauteOBr+i1sOOCieOBm+OBvuOBm+OCk++8iVwiXG4gICAgICAgICAgICBzdGFydGVkVG9hc3RNZXNzYWdlPVwi44K344O844Kx44Oz44K544KS6ZaL5aeL44GX44G+44GX44GfXCJcbiAgICAgICAgICAgIHByb2dyZXNzTGFiZWw9e2FjdGl2ZU1vZGVOYW1lfVxuICAgICAgICAgICAgcmVzdWx0UGFuZWw9e3N1bW1hcnl9IC8+XG4gICAgICAgICkgOiBpc1NjaGVkdWxlID8gKFxuICAgICAgICAgIDxEcml2ZU1vbml0b3JTY3JlZW4gc2hvd1JlZkxpbmU9e2ZhbHNlfSBzaG93RGV2TGluZT17dHJ1ZX0gam9iS2luZD1cInNjaGVkdWxlXCJcbiAgICAgICAgICAgIGRyaXZlU3RhcnRQYXRoPVwiL2FwaS92MS9kcml2ZS9zY2hlZHVsZS9zdGFydFwiXG4gICAgICAgICAgICBkcml2ZVN0YXJ0Qm9keT17YWN0aXZlTW9kZUlkID8geyBzY2hlZHVsZV9pZDogYWN0aXZlTW9kZUlkIH0gOiBudWxsfVxuICAgICAgICAgICAgcHJlcGFyZUJvZHk9e2FjdGl2ZU1vZGVJZCA/IHsga2luZDogJ3NjaGVkdWxlJywgaWQ6IGFjdGl2ZU1vZGVJZCwgbGltaXRfczogbnVsbCB9IDogbnVsbH1cbiAgICAgICAgICAgIGRyaXZlU3RvcFBhdGg9XCIvYXBpL3YxL2RyaXZlL3NjaGVkdWxlL3N0b3BcIlxuICAgICAgICAgICAgY29uZmlybVN0YXJ0TWVzc2FnZT17YOOCueOCseOCuOODpeODvOODq+OAjCR7YWN0aXZlTW9kZU5hbWUgPz8gJyd944CN44KS6ZaL5aeL44GX44G+44GZ44GL77yfYH1cbiAgICAgICAgICAgIHByb2dyZXNzTGFiZWw9e2FjdGl2ZU1vZGVOYW1lfVxuICAgICAgICAgICAgcmVzdWx0UGFuZWw9e3N1bW1hcnl9IC8+XG4gICAgICAgICkgOiAoXG4gICAgICAgICAgPERyaXZlTW9uaXRvclNjcmVlbiBqb2JLaW5kPVwibW9kZV9kcml2ZVwiIHByb2dyZXNzTGFiZWw9e2FjdGl2ZU1vZGVOYW1lfVxuICAgICAgICAgICAgZHJpdmVTdGFydFBhdGg9XCIvYXBpL3YxL2RyaXZlL3N0YXJ0XCJcbiAgICAgICAgICAgIGRyaXZlU3RhcnRCb2R5PXthY3RpdmVNb2RlSWQgPyB7IG1vZGVfaWQ6IGFjdGl2ZU1vZGVJZCwgLi4uKGRldkxpbWl0UyA/IHsgbGltaXRfczogZGV2TGltaXRTIH0gOiB7fSkgfSA6IG51bGx9XG4gICAgICAgICAgICBwcmVwYXJlQm9keT17YWN0aXZlTW9kZUlkID8geyBraW5kOiAnbW9kZScsIGlkOiBhY3RpdmVNb2RlSWQsIGxpbWl0X3M6IGRldkxpbWl0UyB8fCBudWxsIH0gOiBudWxsfVxuICAgICAgICAgICAgZHJpdmVTdG9wUGF0aD1cIi9hcGkvdjEvZHJpdmUvc3RvcFwiXG4gICAgICAgICAgICBjb25maXJtU3RhcnRNZXNzYWdlPXtg6LWw6KGM44Oi44O844OJ44CMJHthY3RpdmVNb2RlTmFtZSA/PyAn6LWw6KGMJ33jgI3jgpLplovlp4vjgZfjgb7jgZnjgYvvvJ9gfVxuICAgICAgICAgICAgcmVzdWx0UGFuZWw9e3N1bW1hcnl9IC8+XG4gICAgICAgICl9XG4gICAgICAgIHtjZmcgJiYgKFxuICAgICAgICAgIDxWYWxpZGF0aW9uUG9wdXAgbWVzc2FnZT17Y2ZnLm1lc3NhZ2V9IGFjdGlvbkxhYmVsPXtjZmcuYWN0aW9uTGFiZWx9IG9uQWN0aW9uPXsoKSA9PiBzZXROYXYoY2ZnLm5hdil9IC8+XG4gICAgICAgICl9XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxud2luZG93LkRyaXZlTW9uaXRvclNjcmVlbiA9IERyaXZlTW9uaXRvclNjcmVlbjtcbndpbmRvdy5BdXRvRHJpdmVTY3JlZW4gPSBBdXRvRHJpdmVTY3JlZW47XG4iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7OzswQkFDQSx1S0FBQUEsQ0FBQSxFQUFBQyxDQUFBLEVBQUFDLENBQUEsd0JBQUFDLE1BQUEsR0FBQUEsTUFBQSxPQUFBQyxDQUFBLEdBQUFGLENBQUEsQ0FBQUcsUUFBQSxrQkFBQUMsQ0FBQSxHQUFBSixDQUFBLENBQUFLLFdBQUEsOEJBQUFDLEVBQUFOLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsUUFBQUMsQ0FBQSxHQUFBTCxDQUFBLElBQUFBLENBQUEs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
