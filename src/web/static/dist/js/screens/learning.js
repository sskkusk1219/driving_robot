// 自動生成: js/screens/learning.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// ── 学習運転（RPD D-14） ─────────────────────────────────────
// 学習はいつも全部学習:
//   学習（手順 2 全部）: Ready・D → ペダル探索 → G ランプ走行 → モデル作成 → 学習結果チェック（→ 補正表の学習）→ N
// 学習結果チェックが NG（終了コード 8）のときは車両 yaml を書き換えず、理由と「やり直す」を出す。
// 画面の部品は自動運転と同じ DriveMonitorScreen（グラフ・状態の 1 行。一時停止ボタンは出さない）を使う。
// 段階表示・終了コードの意味は job-utils.js。

var LEARNING_LABEL = '学習運転';
function LearningScreen() {
  var _realtimeData$job, _liveJob$job_id, _stageJob$job_id, _stageJob$job_id2, _stageJob$exit_code, _stageJob$result, _liveJob$sample, _ref, _stage$defs$stage$cur, _stage$defs$stage$cur2, _window$SECTION_LABEL, _profile$max_speed_km, _stage$defs$stage$cur3, _stage$defs$stage$cur4;
  var _React = React,
    useState = _React.useState,
    useEffect = _React.useEffect,
    useContext = _React.useContext,
    useRef = _React.useRef;
  var _useContext = useContext(window.AppContext),
    apiFetch = _useContext.apiFetch,
    activeProfileId = _useContext.activeProfileId,
    setNav = _useContext.setNav,
    realtimeData = _useContext.realtimeData;
  var _window = window,
    ValidationPopup = _window.ValidationPopup,
    Btn = _window.Btn,
    Pill = _window.Pill,
    INK = _window.INK,
    INK_SOFT = _window.INK_SOFT,
    INK_MUTE = _window.INK_MUTE,
    HATCH = _window.HATCH;
  var _useState = useState(null),
    _useState2 = _slicedToArray(_useState, 2),
    popup = _useState2[0],
    setPopup = _useState2[1];
  var _useState3 = useState(null),
    _useState4 = _slicedToArray(_useState3, 2),
    profile = _useState4[0],
    setProfile = _useState4[1];
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    dismissedJobId = _useState6[0],
    setDismissedJobId = _useState6[1];
  var liveJob = (_realtimeData$job = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.job) !== null && _realtimeData$job !== void 0 ? _realtimeData$job : null;
  var learningRunning = !!liveJob && liveJob.kind === 'learning';
  var lastJob = window.useLastJob(liveJob);
  var lines = window.useDriveLogLines();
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
            return _context.a(2, p);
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
    loadProfile().then(function (p) {
      if (p && !(p.min_accel_measured && p.min_brake_measured)) setPopup('no_min');
    });
  }, []);
  // ジョブが終わったら（学習済みか・pkl の日時が変わったので）車の状態を読み直す
  var liveId = (_liveJob$job_id = liveJob === null || liveJob === void 0 ? void 0 : liveJob.job_id) !== null && _liveJob$job_id !== void 0 ? _liveJob$job_id : null;
  useEffect(function () {
    if (!liveId) loadProfile();
  }, [liveId]);

  // 表示するジョブ: 実行中のもの、なければ直前の学習ジョブ
  var showLast = !liveJob && lastJob && lastJob.kind === 'learning' && lastJob.job_id !== dismissedJobId;
  var stageJob = learningRunning ? liveJob : showLast ? lastJob : null;
  // 段階表示の種類: 過去の部分学習のジョブは steps から読み分ける（新しく始めるのは full だけ）
  var stageKind = stageJob ? window.learningKindOf(stageJob) : 'full';
  var rawStage = window.deriveStages(stageKind, stageJob, lines);
  // 段は戻さない: 進行のメッセージは 500 行で流れる・画面を途中で開くと無いので、ジョブごとに今までの最大を覚える
  // （チェック NG＝終了コード 8 のときは deriveStages が合わせた check をそのまま使う）
  var maxStageRef = useRef({
    jobId: null,
    current: -1
  });
  if (maxStageRef.current.jobId !== ((_stageJob$job_id = stageJob === null || stageJob === void 0 ? void 0 : stageJob.job_id) !== null && _stageJob$job_id !== void 0 ? _stageJob$job_id : null)) maxStageRef.current = {
    jobId: (_stageJob$job_id2 = stageJob === null || stageJob === void 0 ? void 0 : stageJob.job_id) !== null && _stageJob$job_id2 !== void 0 ? _stageJob$job_id2 : null,
    current: -1
  };
  var ngCheck = rawStage.state === 'ng' && ((_stageJob$exit_code = stageJob === null || stageJob === void 0 ? void 0 : stageJob.exit_code) !== null && _stageJob$exit_code !== void 0 ? _stageJob$exit_code : stageJob === null || stageJob === void 0 || (_stageJob$result = stageJob.result) === null || _stageJob$result === void 0 ? void 0 : _stageJob$result.exit_code) === 8;
  if (!ngCheck) maxStageRef.current.current = Math.max(maxStageRef.current.current, rawStage.current);
  var stage = ngCheck ? rawStage : _objectSpread(_objectSpread({}, rawStage), {}, {
    current: Math.max(rawStage.current, maxStageRef.current.current)
  });
  var resultPanel = /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 5
    }
  }, /*#__PURE__*/React.createElement(window.StageRail, {
    defs: stage.defs,
    current: stage.current,
    state: stage.state
  }), learningRunning && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: INK_SOFT
    }
  }, window.jobPhaseLabel(liveJob), !(liveJob.phase === 'emergency' && liveJob.stop_requested) && (_liveJob$sample = liveJob.sample) !== null && _liveJob$sample !== void 0 && _liveJob$sample.section ? "\u3000\uFF08".concat((_ref = (_stage$defs$stage$cur = (_stage$defs$stage$cur2 = stage.defs[stage.current]) === null || _stage$defs$stage$cur2 === void 0 ? void 0 : _stage$defs$stage$cur2.label) !== null && _stage$defs$stage$cur !== void 0 ? _stage$defs$stage$cur : (_window$SECTION_LABEL = window.SECTION_LABEL) === null || _window$SECTION_LABEL === void 0 ? void 0 : _window$SECTION_LABEL[liveJob.sample.section]) !== null && _ref !== void 0 ? _ref : liveJob.sample.section, "\uFF09") : '', !(liveJob.phase === 'emergency' && liveJob.stop_requested) && liveJob.step_title && liveJob.phase === 'step' ? "\u3000".concat(liveJob.step === 2 ? 'ペダル探索 → パターン走行 → 順モデル作成' : liveJob.step_title) : ''), showLast && /*#__PURE__*/React.createElement(window.JobResultBanner, {
    job: lastJob,
    compact: true,
    onRetry: function onRetry() {
      return retryLast();
    },
    onDismiss: function onDismiss() {
      return setDismissedJobId(lastJob.job_id);
    },
    onLogs: function onLogs() {
      return setNav('logs');
    }
  }));
  function retryLast() {
    return _retryLast.apply(this, arguments);
  }
  function _retryLast() {
    _retryLast = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var r;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            setDismissedJobId(lastJob.job_id);
            _context2.n = 1;
            return apiFetch('POST', '/api/v1/drive/learning/start', {
              kind: 'full'
            });
          case 1:
            r = _context2.v;
            if (r) window.showToast('学習運転をやり直します', 'success');
          case 2:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return _retryLast.apply(this, arguments);
  }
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
    }
  };
  var cfg = popup ? POPUP_CONFIG[popup] : null;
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
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), profile && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: INK_SOFT
    }
  }, "\u8ECA: ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: INK
    }
  }, profile.name), "\u3000", profile.learned ? /*#__PURE__*/React.createElement(Pill, {
    accent: "READY",
    style: {
      fontSize: 11
    }
  }, "\u5B66\u7FD2\u6E08\u307F") : /*#__PURE__*/React.createElement(Pill, {
    style: {
      fontSize: 11
    }
  }, "\u672A\u5B66\u7FD2"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column'
    }
  }, React.createElement(window.DriveMonitorScreen, {
    showRefLine: false,
    jobKind: 'learning',
    progressLabel: LEARNING_LABEL,
    profileMaxSpeed: (_profile$max_speed_km = profile === null || profile === void 0 ? void 0 : profile.max_speed_kmh) !== null && _profile$max_speed_km !== void 0 ? _profile$max_speed_km : null,
    driveStartPath: '/api/v1/drive/learning/start',
    driveStartBody: {
      kind: 'full'
    },
    driveStopPath: '/api/v1/drive/stop',
    confirmStartMessage: "".concat(LEARNING_LABEL, "\u3092\u958B\u59CB\u3057\u307E\u3059\u304B\uFF1F"),
    startedToastMessage: '学習運転を開始しました',
    keepTraceAfterStop: true,
    sectionLabel: learningRunning ? (_stage$defs$stage$cur3 = (_stage$defs$stage$cur4 = stage.defs[stage.current]) === null || _stage$defs$stage$cur4 === void 0 ? void 0 : _stage$defs$stage$cur4.label) !== null && _stage$defs$stage$cur3 !== void 0 ? _stage$defs$stage$cur3 : null : null,
    stopLabel: '中断',
    confirmStopMessage: '学習運転を中断しますか？',
    resultPanel: resultPanel
  }), cfg && /*#__PURE__*/React.createElement(ValidationPopup, {
    message: cfg.message,
    actionLabel: cfg.actionLabel,
    onAction: function onAction() {
      return setNav(cfg.nav);
    }
  })));
}
window.LearningScreen = LearningScreen;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsIm93bktleXMiLCJrZXlzIiwiZ2V0T3duUHJvcGVydHlTeW1ib2xzIiwiZmlsdGVyIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yIiwicHVzaCIsImFwcGx5IiwiX29iamVjdFNwcmVhZCIsImFyZ3VtZW50cyIsImZvckVhY2giLCJfZGVmaW5lUHJvcGVydHkiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JzIiwiZGVmaW5lUHJvcGVydGllcyIsIl90b1Byb3BlcnR5S2V5IiwiX3RvUHJpbWl0aXZlIiwiX3R5cGVvZiIsInRvUHJpbWl0aXZlIiwiU3RyaW5nIiwiTnVtYmVyIiwiYXN5bmNHZW5lcmF0b3JTdGVwIiwiUHJvbWlzZSIsInJlc29sdmUiLCJ0aGVuIiwiX2FzeW5jVG9HZW5lcmF0b3IiLCJfbmV4dCIsIl90aHJvdyIsIl9zbGljZWRUb0FycmF5IiwiX2FycmF5V2l0aEhvbGVzIiwiX2l0ZXJhYmxlVG9BcnJheUxpbWl0IiwiX3Vuc3VwcG9ydGVkSXRlcmFibGVUb0FycmF5IiwiX25vbkl0ZXJhYmxlUmVzdCIsIl9hcnJheUxpa2VUb0FycmF5IiwidG9TdHJpbmciLCJzbGljZSIsImNvbnN0cnVjdG9yIiwibmFtZSIsIkFycmF5IiwiZnJvbSIsInRlc3QiLCJuZXh0IiwiaXNBcnJheSIsIkxFQVJOSU5HX0xBQkVMIiwiTGVhcm5pbmdTY3JlZW4iLCJfcmVhbHRpbWVEYXRhJGpvYiIsIl9saXZlSm9iJGpvYl9pZCIsIl9zdGFnZUpvYiRqb2JfaWQiLCJfc3RhZ2VKb2Ikam9iX2lkMiIsIl9zdGFnZUpvYiRleGl0X2NvZGUiLCJfc3RhZ2VKb2IkcmVzdWx0IiwiX2xpdmVKb2Ikc2FtcGxlIiwiX3JlZiIsIl9zdGFnZSRkZWZzJHN0YWdlJGN1ciIsIl9zdGFnZSRkZWZzJHN0YWdlJGN1cjIiLCJfd2luZG93JFNFQ1RJT05fTEFCRUwiLCJfcHJvZmlsZSRtYXhfc3BlZWRfa20iLCJfc3RhZ2UkZGVmcyRzdGFnZSRjdXIzIiwiX3N0YWdlJGRlZnMkc3RhZ2UkY3VyNCIsIl9SZWFjdCIsIlJlYWN0IiwidXNlU3RhdGUiLCJ1c2VFZmZlY3QiLCJ1c2VDb250ZXh0IiwidXNlUmVmIiwiX3VzZUNvbnRleHQiLCJ3aW5kb3ciLCJBcHBDb250ZXh0IiwiYXBpRmV0Y2giLCJhY3RpdmVQcm9maWxlSWQiLCJzZXROYXYiLCJyZWFsdGltZURhdGEiLCJfd2luZG93IiwiVmFsaWRhdGlvblBvcHVwIiwiQnRuIiwiUGlsbCIsIklOSyIsIklOS19TT0ZUIiwiSU5LX01VVEUiLCJIQVRDSCIsIl91c2VTdGF0ZSIsIl91c2VTdGF0ZTIiLCJwb3B1cCIsInNldFBvcHVwIiwiX3VzZVN0YXRlMyIsIl91c2VTdGF0ZTQiLCJwcm9maWxlIiwic2V0UHJvZmlsZSIsIl91c2VTdGF0ZTUiLCJfdXNlU3RhdGU2IiwiZGlzbWlzc2VkSm9iSWQiLCJzZXREaXNtaXNzZWRKb2JJZCIsImxpdmVKb2IiLCJqb2IiLCJsZWFybmluZ1J1bm5pbmciLCJraW5kIiwibGFzdEpvYiIsInVzZUxhc3RKb2IiLCJsaW5lcyIsInVzZURyaXZlTG9nTGluZXMiLCJsb2FkUHJvZmlsZSIsIl9sb2FkUHJvZmlsZSIsIl9jYWxsZWUiLCJfY29udGV4dCIsImNvbmNhdCIsIm1pbl9hY2NlbF9tZWFzdXJlZCIsIm1pbl9icmFrZV9tZWFzdXJlZCIsImxpdmVJZCIsImpvYl9pZCIsInNob3dMYXN0Iiwic3RhZ2VKb2IiLCJzdGFnZUtpbmQiLCJsZWFybmluZ0tpbmRPZiIsInJhd1N0YWdlIiwiZGVyaXZlU3RhZ2VzIiwibWF4U3RhZ2VSZWYiLCJqb2JJZCIsImN1cnJlbnQiLCJuZ0NoZWNrIiwic3RhdGUiLCJleGl0X2NvZGUiLCJyZXN1bHQiLCJNYXRoIiwibWF4Iiwic3RhZ2UiLCJyZXN1bHRQYW5lbCIsImNyZWF0ZUVsZW1lbnQiLCJzdHlsZSIsImRpc3BsYXkiLCJmbGV4RGlyZWN0aW9uIiwiZ2FwIiwiU3RhZ2VSYWlsIiwiZGVmcyIsImZvbnRTaXplIiwiY29sb3IiLCJqb2JQaGFzZUxhYmVsIiwicGhhc2UiLCJzdG9wX3JlcXVlc3RlZCIsInNhbXBsZSIsInNlY3Rpb24iLCJsYWJlbCIsIlNFQ1RJT05fTEFCRUwiLCJzdGVwX3RpdGxlIiwic3RlcCIsIkpvYlJlc3VsdEJhbm5lciIsImNvbXBhY3QiLCJvblJldHJ5IiwicmV0cnlMYXN0Iiwib25EaXNtaXNzIiwib25Mb2dzIiwiX3JldHJ5TGFzdCIsIl9jYWxsZWUyIiwiX2NvbnRleHQyIiwic2hvd1RvYXN0IiwiUE9QVVBfQ09ORklHIiwibm9fcHJvZmlsZSIsIm1lc3NhZ2UiLCJhY3Rpb25MYWJlbCIsIm5hdiIsIm5vX21pbiIsImNmZyIsInBvc2l0aW9uIiwiZmxleCIsIm1pbkhlaWdodCIsImFsaWduSXRlbXMiLCJmbGV4V3JhcCIsImxlYXJuZWQiLCJhY2NlbnQiLCJEcml2ZU1vbml0b3JTY3JlZW4iLCJzaG93UmVmTGluZSIsImpvYktpbmQiLCJwcm9ncmVzc0xhYmVsIiwicHJvZmlsZU1heFNwZWVkIiwibWF4X3NwZWVkX2ttaCIsImRyaXZlU3RhcnRQYXRoIiwiZHJpdmVTdGFydEJvZHkiLCJkcml2ZVN0b3BQYXRoIiwiY29uZmlybVN0YXJ0TWVzc2FnZSIsInN0YXJ0ZWRUb2FzdE1lc3NhZ2UiLCJrZWVwVHJhY2VBZnRlclN0b3AiLCJzZWN0aW9uTGFiZWwiLCJzdG9wTGFiZWwiLCJjb25maXJtU3RvcE1lc3NhZ2UiLCJvbkFjdGlvbiJdLCJzb3VyY2VzIjpbIi9zdGF0aWMvanMvc2NyZWVucy9sZWFybmluZy5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyDilIDilIAg5a2m57+S6YGL6Lui77yIUlBEIEQtMTTvvIkg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4vLyDlrabnv5Ljga/jgYTjgaTjgoLlhajpg6jlrabnv5I6XG4vLyAgIOWtpue/ku+8iOaJi+mghiAyIOWFqOmDqO+8iTogUmVhZHnjg7tEIOKGkiDjg5rjg4Djg6vmjqLntKIg4oaSIEcg44Op44Oz44OX6LWw6KGMIOKGkiDjg6Ljg4fjg6vkvZzmiJAg4oaSIOWtpue/kue1kOaenOODgeOCp+ODg+OCr++8iOKGkiDoo5zmraPooajjga7lrabnv5LvvInihpIgTlxuLy8g5a2m57+S57WQ5p6c44OB44Kn44OD44Kv44GMIE5H77yI57WC5LqG44Kz44O844OJIDjvvInjga7jgajjgY3jga/ou4rkuKEgeWFtbCDjgpLmm7jjgY3mj5vjgYjjgZrjgIHnkIbnlLHjgajjgIzjgoTjgornm7TjgZnjgI3jgpLlh7rjgZnjgIJcbi8vIOeUu+mdouOBrumDqOWTgeOBr+iHquWLlemBi+i7ouOBqOWQjOOBmCBEcml2ZU1vbml0b3JTY3JlZW7vvIjjgrDjg6njg5Xjg7vnirbmhYvjga4gMSDooYzjgILkuIDmmYLlgZzmraLjg5zjgr/jg7Pjga/lh7rjgZXjgarjgYTvvInjgpLkvb/jgYbjgIJcbi8vIOautemajuihqOekuuODu+e1guS6huOCs+ODvOODieOBruaEj+WRs+OBryBqb2ItdXRpbHMuanPjgIJcblxuY29uc3QgTEVBUk5JTkdfTEFCRUwgPSAn5a2m57+S6YGL6LuiJztcblxuZnVuY3Rpb24gTGVhcm5pbmdTY3JlZW4oKSB7XG4gIGNvbnN0IHsgdXNlU3RhdGUsIHVzZUVmZmVjdCwgdXNlQ29udGV4dCwgdXNlUmVmIH0gPSBSZWFjdDtcbiAgY29uc3QgeyBhcGlGZXRjaCwgYWN0aXZlUHJvZmlsZUlkLCBzZXROYXYsIHJlYWx0aW1lRGF0YSB9ID0gdXNlQ29udGV4dCh3aW5kb3cuQXBwQ29udGV4dCk7XG4gIGNvbnN0IHsgVmFsaWRhdGlvblBvcHVwLCBCdG4sIFBpbGwsIElOSywgSU5LX1NPRlQsIElOS19NVVRFLCBIQVRDSCB9ID0gd2luZG93O1xuXG4gIGNvbnN0IFtwb3B1cCwgc2V0UG9wdXBdID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IFtwcm9maWxlLCBzZXRQcm9maWxlXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbZGlzbWlzc2VkSm9iSWQsIHNldERpc21pc3NlZEpvYklkXSA9IHVzZVN0YXRlKG51bGwpO1xuXG4gIGNvbnN0IGxpdmVKb2IgPSByZWFsdGltZURhdGE/LmpvYiA/PyBudWxsO1xuICBjb25zdCBsZWFybmluZ1J1bm5pbmcgPSAhIWxpdmVKb2IgJiYgbGl2ZUpvYi5raW5kID09PSAnbGVhcm5pbmcnO1xuICBjb25zdCBsYXN0Sm9iID0gd2luZG93LnVzZUxhc3RKb2IobGl2ZUpvYik7XG4gIGNvbnN0IGxpbmVzID0gd2luZG93LnVzZURyaXZlTG9nTGluZXMoKTtcblxuICBhc3luYyBmdW5jdGlvbiBsb2FkUHJvZmlsZSgpIHtcbiAgICBpZiAoIWFjdGl2ZVByb2ZpbGVJZCkgcmV0dXJuO1xuICAgIGNvbnN0IHAgPSBhd2FpdCBhcGlGZXRjaCgnR0VUJywgYC9hcGkvdjEvcHJvZmlsZXMvJHthY3RpdmVQcm9maWxlSWR9YCk7XG4gICAgaWYgKHApIHNldFByb2ZpbGUocCk7XG4gICAgcmV0dXJuIHA7XG4gIH1cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIWFjdGl2ZVByb2ZpbGVJZCkgeyBzZXRQb3B1cCgnbm9fcHJvZmlsZScpOyByZXR1cm47IH1cbiAgICBsb2FkUHJvZmlsZSgpLnRoZW4ocCA9PiB7XG4gICAgICBpZiAocCAmJiAhKHAubWluX2FjY2VsX21lYXN1cmVkICYmIHAubWluX2JyYWtlX21lYXN1cmVkKSkgc2V0UG9wdXAoJ25vX21pbicpO1xuICAgIH0pO1xuICB9LCBbXSk7XG4gIC8vIOOCuOODp+ODluOBjOe1guOCj+OBo+OBn+OCie+8iOWtpue/kua4iOOBv+OBi+ODu3BrbCDjga7ml6XmmYLjgYzlpInjgo/jgaPjgZ/jga7jgafvvInou4rjga7nirbmhYvjgpLoqq3jgb/nm7TjgZlcbiAgY29uc3QgbGl2ZUlkID0gbGl2ZUpvYj8uam9iX2lkID8/IG51bGw7XG4gIHVzZUVmZmVjdCgoKSA9PiB7IGlmICghbGl2ZUlkKSBsb2FkUHJvZmlsZSgpOyB9LCBbbGl2ZUlkXSk7XG5cbiAgLy8g6KGo56S644GZ44KL44K444On44OWOiDlrp/ooYzkuK3jga7jgoLjga7jgIHjgarjgZHjgozjgbDnm7TliY3jga7lrabnv5Ljgrjjg6fjg5ZcbiAgY29uc3Qgc2hvd0xhc3QgPSAhbGl2ZUpvYiAmJiBsYXN0Sm9iICYmIGxhc3RKb2Iua2luZCA9PT0gJ2xlYXJuaW5nJyAmJiBsYXN0Sm9iLmpvYl9pZCAhPT0gZGlzbWlzc2VkSm9iSWQ7XG4gIGNvbnN0IHN0YWdlSm9iID0gbGVhcm5pbmdSdW5uaW5nID8gbGl2ZUpvYiA6IChzaG93TGFzdCA/IGxhc3RKb2IgOiBudWxsKTtcbiAgLy8g5q616ZqO6KGo56S644Gu56iu6aGeOiDpgY7ljrvjga7pg6jliIblrabnv5Ljga7jgrjjg6fjg5bjga8gc3RlcHMg44GL44KJ6Kqt44G/5YiG44GR44KL77yI5paw44GX44GP5aeL44KB44KL44Gu44GvIGZ1bGwg44Gg44GR77yJXG4gIGNvbnN0IHN0YWdlS2luZCA9IHN0YWdlSm9iID8gd2luZG93LmxlYXJuaW5nS2luZE9mKHN0YWdlSm9iKSA6ICdmdWxsJztcbiAgY29uc3QgcmF3U3RhZ2UgPSB3aW5kb3cuZGVyaXZlU3RhZ2VzKHN0YWdlS2luZCwgc3RhZ2VKb2IsIGxpbmVzKTtcbiAgLy8g5q6144Gv5oi744GV44Gq44GEOiDpgLLooYzjga7jg6Hjg4Pjgrvjg7zjgrjjga8gNTAwIOihjOOBp+a1geOCjOOCi+ODu+eUu+mdouOCkumAlOS4reOBp+mWi+OBj+OBqOeEoeOBhOOBruOBp+OAgeOCuOODp+ODluOBlOOBqOOBq+S7iuOBvuOBp+OBruacgOWkp+OCkuimmuOBiOOCi1xuICAvLyDvvIjjg4Hjgqfjg4Pjgq8gTkfvvJ3ntYLkuobjgrPjg7zjg4kgOCDjga7jgajjgY3jga8gZGVyaXZlU3RhZ2VzIOOBjOWQiOOCj+OBm+OBnyBjaGVjayDjgpLjgZ3jga7jgb7jgb7kvb/jgYbvvIlcbiAgY29uc3QgbWF4U3RhZ2VSZWYgPSB1c2VSZWYoeyBqb2JJZDogbnVsbCwgY3VycmVudDogLTEgfSk7XG4gIGlmIChtYXhTdGFnZVJlZi5jdXJyZW50LmpvYklkICE9PSAoc3RhZ2VKb2I/LmpvYl9pZCA/PyBudWxsKSkgbWF4U3RhZ2VSZWYuY3VycmVudCA9IHsgam9iSWQ6IHN0YWdlSm9iPy5qb2JfaWQgPz8gbnVsbCwgY3VycmVudDogLTEgfTtcbiAgY29uc3QgbmdDaGVjayA9IHJhd1N0YWdlLnN0YXRlID09PSAnbmcnICYmIChzdGFnZUpvYj8uZXhpdF9jb2RlID8/IHN0YWdlSm9iPy5yZXN1bHQ/LmV4aXRfY29kZSkgPT09IDg7XG4gIGlmICghbmdDaGVjaykgbWF4U3RhZ2VSZWYuY3VycmVudC5jdXJyZW50ID0gTWF0aC5tYXgobWF4U3RhZ2VSZWYuY3VycmVudC5jdXJyZW50LCByYXdTdGFnZS5jdXJyZW50KTtcbiAgY29uc3Qgc3RhZ2UgPSBuZ0NoZWNrID8gcmF3U3RhZ2UgOiB7IC4uLnJhd1N0YWdlLCBjdXJyZW50OiBNYXRoLm1heChyYXdTdGFnZS5jdXJyZW50LCBtYXhTdGFnZVJlZi5jdXJyZW50LmN1cnJlbnQpIH07XG5cbiAgY29uc3QgcmVzdWx0UGFuZWwgPSAoXG4gICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDUgfX0+XG4gICAgICA8d2luZG93LlN0YWdlUmFpbCBkZWZzPXtzdGFnZS5kZWZzfSBjdXJyZW50PXtzdGFnZS5jdXJyZW50fSBzdGF0ZT17c3RhZ2Uuc3RhdGV9IC8+XG4gICAgICB7bGVhcm5pbmdSdW5uaW5nICYmIChcbiAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCB9fT5cbiAgICAgICAgICB7d2luZG93LmpvYlBoYXNlTGFiZWwobGl2ZUpvYil9XG4gICAgICAgICAgeyEobGl2ZUpvYi5waGFzZSA9PT0gJ2VtZXJnZW5jeScgJiYgbGl2ZUpvYi5zdG9wX3JlcXVlc3RlZCkgJiYgbGl2ZUpvYi5zYW1wbGU/LnNlY3Rpb24gPyBg44CA77yIJHtzdGFnZS5kZWZzW3N0YWdlLmN1cnJlbnRdPy5sYWJlbCA/PyB3aW5kb3cuU0VDVElPTl9MQUJFTD8uW2xpdmVKb2Iuc2FtcGxlLnNlY3Rpb25dID8/IGxpdmVKb2Iuc2FtcGxlLnNlY3Rpb25977yJYCA6ICcnfVxuICAgICAgICAgIHshKGxpdmVKb2IucGhhc2UgPT09ICdlbWVyZ2VuY3knICYmIGxpdmVKb2Iuc3RvcF9yZXF1ZXN0ZWQpICYmIGxpdmVKb2Iuc3RlcF90aXRsZSAmJiBsaXZlSm9iLnBoYXNlID09PSAnc3RlcCdcbiAgICAgICAgICAgID8gYOOAgCR7bGl2ZUpvYi5zdGVwID09PSAyID8gJ+ODmuODgOODq+aOoue0oiDihpIg44OR44K/44O844Oz6LWw6KGMIOKGkiDpoIbjg6Ljg4fjg6vkvZzmiJAnIDogbGl2ZUpvYi5zdGVwX3RpdGxlfWAgOiAnJ31cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuICAgICAge3Nob3dMYXN0ICYmIChcbiAgICAgICAgPHdpbmRvdy5Kb2JSZXN1bHRCYW5uZXIgam9iPXtsYXN0Sm9ifSBjb21wYWN0XG4gICAgICAgICAgb25SZXRyeT17KCkgPT4gcmV0cnlMYXN0KCl9IG9uRGlzbWlzcz17KCkgPT4gc2V0RGlzbWlzc2VkSm9iSWQobGFzdEpvYi5qb2JfaWQpfSBvbkxvZ3M9eygpID0+IHNldE5hdignbG9ncycpfSAvPlxuICAgICAgKX1cbiAgICA8L2Rpdj5cbiAgKTtcblxuICBhc3luYyBmdW5jdGlvbiByZXRyeUxhc3QoKSB7XG4gICAgc2V0RGlzbWlzc2VkSm9iSWQobGFzdEpvYi5qb2JfaWQpO1xuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2RyaXZlL2xlYXJuaW5nL3N0YXJ0JywgeyBraW5kOiAnZnVsbCcgfSk7XG4gICAgaWYgKHIpIHdpbmRvdy5zaG93VG9hc3QoJ+Wtpue/kumBi+i7ouOCkuOChOOCiuebtOOBl+OBvuOBmScsICdzdWNjZXNzJyk7XG4gIH1cblxuICBjb25zdCBQT1BVUF9DT05GSUcgPSB7XG4gICAgbm9fcHJvZmlsZTogeyBtZXNzYWdlOiAn6LuK44KS6YG45oqe44GX44Gm44GP44Gg44GV44GEJywgYWN0aW9uTGFiZWw6ICfou4rkuKHjg5fjg63jg5XjgqHjgqTjg6vjgbgnLCBuYXY6ICdwcm9maWxlcycgfSxcbiAgICBub19taW46ICAgICB7IG1lc3NhZ2U6ICfjgZPjga7ou4rjga7jg5rjg4Djg6vjga4gbWluIOOBjOacqua4rOWumuOBp+OBmScsIGFjdGlvbkxhYmVsOiAn44Kt44Oj44Oq44OW44Os44O844K344On44Oz44G4JywgbmF2OiAnY2FsaWJyYXRpb24nIH0sXG4gIH07XG4gIGNvbnN0IGNmZyA9IHBvcHVwID8gUE9QVVBfQ09ORklHW3BvcHVwXSA6IG51bGw7XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAncmVsYXRpdmUnLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogNiB9fT5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDgsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBmbGV4V3JhcDogJ3dyYXAnIH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEgfX0gLz5cbiAgICAgICAge3Byb2ZpbGUgJiYgKFxuICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZUIH19PlxuICAgICAgICAgICAg6LuKOiA8YiBzdHlsZT17eyBjb2xvcjogSU5LIH19Pntwcm9maWxlLm5hbWV9PC9iPuOAgHtwcm9maWxlLmxlYXJuZWQgPyA8UGlsbCBhY2NlbnQ9XCJSRUFEWVwiIHN0eWxlPXt7IGZvbnRTaXplOiAxMSB9fT7lrabnv5LmuIjjgb88L1BpbGw+IDogPFBpbGwgc3R5bGU9e3sgZm9udFNpemU6IDExIH19PuacquWtpue/kjwvUGlsbD59XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICApfVxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgc3R5bGU9e3sgcG9zaXRpb246ICdyZWxhdGl2ZScsIGZsZXg6IDEsIG1pbkhlaWdodDogMCwgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJyB9fT5cbiAgICAgICAge1JlYWN0LmNyZWF0ZUVsZW1lbnQod2luZG93LkRyaXZlTW9uaXRvclNjcmVlbiwge1xuICAgICAgICAgIHNob3dSZWZMaW5lOiBmYWxzZSxcbiAgICAgICAgICBqb2JLaW5kOiAnbGVhcm5pbmcnLFxuICAgICAgICAgIHByb2dyZXNzTGFiZWw6IExFQVJOSU5HX0xBQkVMLFxuICAgICAgICAgIHByb2ZpbGVNYXhTcGVlZDogcHJvZmlsZT8ubWF4X3NwZWVkX2ttaCA/PyBudWxsLFxuICAgICAgICAgIGRyaXZlU3RhcnRQYXRoOiAnL2FwaS92MS9kcml2ZS9sZWFybmluZy9zdGFydCcsXG4gICAgICAgICAgZHJpdmVTdGFydEJvZHk6IHsga2luZDogJ2Z1bGwnIH0sXG4gICAgICAgICAgZHJpdmVTdG9wUGF0aDogJy9hcGkvdjEvZHJpdmUvc3RvcCcsXG4gICAgICAgICAgY29uZmlybVN0YXJ0TWVzc2FnZTogYCR7TEVBUk5JTkdfTEFCRUx944KS6ZaL5aeL44GX44G+44GZ44GL77yfYCxcbiAgICAgICAgICBzdGFydGVkVG9hc3RNZXNzYWdlOiAn5a2m57+S6YGL6Lui44KS6ZaL5aeL44GX44G+44GX44GfJyxcbiAgICAgICAgICBrZWVwVHJhY2VBZnRlclN0b3A6IHRydWUsXG4gICAgICAgICAgc2VjdGlvbkxhYmVsOiBsZWFybmluZ1J1bm5pbmcgPyAoc3RhZ2UuZGVmc1tzdGFnZS5jdXJyZW50XT8ubGFiZWwgPz8gbnVsbCkgOiBudWxsLFxuICAgICAgICAgIHN0b3BMYWJlbDogJ+S4reaWrScsXG4gICAgICAgICAgY29uZmlybVN0b3BNZXNzYWdlOiAn5a2m57+S6YGL6Lui44KS5Lit5pat44GX44G+44GZ44GL77yfJyxcbiAgICAgICAgICByZXN1bHRQYW5lbCxcbiAgICAgICAgfSl9XG4gICAgICAgIHtjZmcgJiYgKFxuICAgICAgICAgIDxWYWxpZGF0aW9uUG9wdXAgbWVzc2FnZT17Y2ZnLm1lc3NhZ2V9IGFjdGlvbkxhYmVsPXtjZmcuYWN0aW9uTGFiZWx9IG9uQWN0aW9uPXsoKSA9PiBzZXROYXYoY2ZnLm5hdil9IC8+XG4gICAgICAgICl9XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxud2luZG93LkxlYXJuaW5nU2NyZWVuID0gTGVhcm5pbmdTY3JlZW47XG4iXSwibWFwcGluZ3MiOiI7OzswQkFDQSx1S0FBQUEsQ0FBQSxFQUFBQyxDQUFBLEVBQUFDLENBQUEsd0JBQUFDLE1BQUEsR0FBQUEsTUFBQSxPQUFBQyxDQUFBLEdBQUFGLENBQUEsQ0FBQUcsUUFBQSxrQkFBQUMsQ0FBQSxHQUFBSixDQUFBLENBQUFLLFdBQUEsOEJBQUFDLEVBQUFOLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsUUFBQUMsQ0FBQSxHQUFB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
