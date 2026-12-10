// 自動生成: js/screens/system-states.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// ── System state screens ──────────────────────────────────
// Matches wireframe: missing-system-states.jsx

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
  Note = _window.Note;
var _React = React,
  useContext = _React.useContext;

// ── Step icon helper ─────────────────────────────────────
function StepIcon(_ref) {
  var st = _ref.st,
    i = _ref.i;
  var iconColor = st === 'done' ? '#54bc54' : st === 'now' ? '#5aacdc' : INK_MUTE;
  var icon = st === 'done' ? '✓' : st === 'now' ? '⟳' : '—';
  var bg = st === 'done' ? '#0e1e0e' : st === 'now' ? '#0e1a24' : 'transparent';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 26,
      height: 26,
      borderRadius: '50%',
      border: "1.4px solid ".concat(iconColor),
      background: bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 13,
      fontWeight: 700,
      color: iconColor,
      flexShrink: 0
    }
  }, icon);
}

// ── BOOTING ──────────────────────────────────────────────
// 起動中は実際の機器の確認結果を持っていないので、固定の見本は出さず、起動中であることだけを伝える
function BootingScreen() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      fontWeight: 800,
      letterSpacing: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22
    }
  }, "\uFF88\uFF9D0\u7CFB"), " \u3042\u307E"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      color: INK_SOFT,
      marginTop: 4
    }
  }, "\u8D77\u52D5\u3057\u3066\u3044\u307E\u3059\u2026")));
}

// ── ERROR ────────────────────────────────────────────────
// 実際に分かる情報（最後のジョブの結果・失敗した項目・理由）だけを出す。固定の機器名や確認事項は出さない
function ErrorScreen() {
  var _realtimeData$job, _window$describeJobRe, _window2, _job$init_steps;
  var _useContext = useContext(window.AppContext),
    apiFetch = _useContext.apiFetch,
    setNav = _useContext.setNav,
    realtimeData = _useContext.realtimeData;
  var liveJob = (_realtimeData$job = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.job) !== null && _realtimeData$job !== void 0 ? _realtimeData$job : null;
  var lastJob = window.useLastJob(liveJob);
  var job = liveJob !== null && liveJob !== void 0 ? liveJob : lastJob;
  var info = job && !liveJob ? (_window$describeJobRe = (_window2 = window).describeJobResult) === null || _window$describeJobRe === void 0 ? void 0 : _window$describeJobRe.call(_window2, job) : null;
  var failedSteps = ((_job$init_steps = job === null || job === void 0 ? void 0 : job.init_steps) !== null && _job$init_steps !== void 0 ? _job$init_steps : []).filter(function (st) {
    return st.status === 'error';
  });
  function handleRetry() {
    return _handleRetry.apply(this, arguments);
  }
  function _handleRetry() {
    _handleRetry = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return apiFetch('POST', '/api/v1/drive/initialize');
          case 1:
            r = _context.v;
            if (r) window.showToast('再接続を試みています', 'info');
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }));
    return _handleRetry.apply(this, arguments);
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Box, {
    style: {
      width: 700,
      padding: '22px 28px',
      border: '2px solid #a23232'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'flex-start',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 36,
      color: '#a23232',
      lineHeight: 1
    }
  }, "\u26A0"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 800,
      color: '#5e1414'
    }
  }, "\u30A8\u30E9\u30FC\u72B6\u614B\u3067\u3059"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: '#c87070',
      marginTop: 4
    }
  }, "\u539F\u56E0\u3092\u78BA\u8A8D\u3057\u3066\u304B\u3089\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u8A73\u3057\u3044\u7D4C\u904E\u306F\u30ED\u30B0\u753B\u9762\u3067\u898B\u3089\u308C\u307E\u3059\u3002"))), (info || failedSteps.length > 0) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginBottom: 18
    }
  }, info && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 12px',
      border: '1.2px solid #943030',
      background: '#200e0e',
      borderRadius: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: '#e05050'
    }
  }, "\u6700\u5F8C\u306E\u30B8\u30E7\u30D6: ", info.title), info.what && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: '#c87070',
      marginTop: 2
    }
  }, info.what), info.reason && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: '#c87070',
      marginTop: 2
    }
  }, "\u7406\u7531: ", info.reason), info.next && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: '#c87070',
      marginTop: 2
    }
  }, "\u6B21\u306B\u3059\u308B\u3053\u3068: ", info.next)), failedSteps.map(function (st) {
    return /*#__PURE__*/React.createElement("div", {
      key: st.key,
      style: {
        display: 'flex',
        gap: 10,
        alignItems: 'flex-start',
        padding: '10px 12px',
        border: '1.2px solid #943030',
        background: '#200e0e',
        borderRadius: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        color: '#e05050',
        fontWeight: 700,
        flexShrink: 0,
        marginTop: 1
      }
    }, "\u2717"), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 700,
        color: '#e05050'
      }
    }, st.label), st.detail && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: '#c87070',
        marginTop: 2
      }
    }, st.detail)));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: function onClick() {
      return setNav('logs');
    }
  }, "\u30ED\u30B0\u3092\u78BA\u8A8D"), /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    big: true,
    onClick: handleRetry
  }, "\u27F3 \u518D\u8A66\u884C"))));
}

// ── AC電源断 ──────────────────────────────────────────────
// 経過はこの画面が出てからのクライアント側の実時間。段階は実行中のジョブの emergency_stage があれば出す
function AcPowerLossScreen() {
  var _realtimeData$job$eme, _realtimeData$job2, _window$EMERGENCY_STA, _window$EMERGENCY_STA2;
  var _useContext2 = useContext(window.AppContext),
    realtimeData = _useContext2.realtimeData;
  var _React$useState = React.useState(0),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    elapsed = _React$useState2[0],
    setElapsed = _React$useState2[1];
  React.useEffect(function () {
    var t0 = Date.now();
    var id = setInterval(function () {
      return setElapsed((Date.now() - t0) / 1000);
    }, 100);
    return function () {
      return clearInterval(id);
    };
  }, []);
  var stage = (_realtimeData$job$eme = realtimeData === null || realtimeData === void 0 || (_realtimeData$job2 = realtimeData.job) === null || _realtimeData$job2 === void 0 ? void 0 : _realtimeData$job2.emergency_stage) !== null && _realtimeData$job$eme !== void 0 ? _realtimeData$job$eme : null;
  var stageText = stage ? (_window$EMERGENCY_STA = (_window$EMERGENCY_STA2 = window.EMERGENCY_STAGE_LABEL) === null || _window$EMERGENCY_STA2 === void 0 ? void 0 : _window$EMERGENCY_STA2[stage]) !== null && _window$EMERGENCY_STA !== void 0 ? _window$EMERGENCY_STA : stage : null;
  var steps = ['AC断検知', '制御ループ停止 / 走行セッション終了', '原点復帰 (両軸)', '走行ログ PostgreSQL フラッシュ', 'PostgreSQL 正常終了', 'Raspberry Pi シャットダウン'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 680,
      background: '#2a1212',
      border: '2.5px solid #943030',
      borderRadius: 8,
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      color: '#e05050'
    }
  }, "\u26A1"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 800,
      color: '#e05050'
    }
  }, "AC\u96FB\u6E90\u65AD\u3092\u691C\u77E5\u3057\u307E\u3057\u305F"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: '#c87070'
    }
  }, "UPS \u30D0\u30C3\u30C6\u30EA\u30FC\u7D66\u96FB\u4E2D \u2014 \u5B89\u5168\u505C\u6B62\u30B7\u30FC\u30B1\u30F3\u30B9\u3092\u5B9F\u884C\u3057\u3066\u3044\u307E\u3059\u3002\u64CD\u4F5C\u3057\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: INK_SOFT
    }
  }, "\u7D4C\u904E"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      fontFamily: 'inherit',
      fontWeight: 700,
      color: '#e05050'
    }
  }, elapsed.toFixed(1), "s"))), /*#__PURE__*/React.createElement(Box, {
    style: {
      width: 680,
      padding: '18px 22px'
    },
    label: "\u5B89\u5168\u505C\u6B62\u30B7\u30FC\u30B1\u30F3\u30B9"
  }, stageText && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: '#e05050',
      marginBottom: 10
    }
  }, "\u3044\u307E\u306E\u6BB5\u968E: ", stageText), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, steps.map(function (label, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: label,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '8px 10px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 28,
        height: 28,
        borderRadius: '50%',
        border: "1.6px solid ".concat(INK_MUTE),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 13,
        fontWeight: 700,
        color: INK_MUTE,
        flexShrink: 0
      }
    }, i + 1), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        fontSize: 15
      }
    }, label));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 12,
      color: INK_SOFT,
      marginBottom: 4,
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("span", null, "0s (AC\u65AD)"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#a23232'
    }
  }, "\u25BC \u73FE\u5728 ", elapsed.toFixed(1), "s"), /*#__PURE__*/React.createElement("span", null, "30s (\u30BF\u30A4\u30E0\u30EA\u30DF\u30C3\u30C8)")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10,
      border: "1.4px solid ".concat(INK),
      position: 'relative',
      background: PAPER
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: "".concat(Math.min(100, elapsed / 30 * 100), "%"),
      background: '#a23232',
      opacity: 0.7
    }
  })))), /*#__PURE__*/React.createElement(Note, {
    style: {
      width: 680
    }
  }, "AC UPS \u306E\u30D0\u30C3\u30C6\u30EA\u30FC\u3067 Raspberry Pi (5V) \u3068 P-CON-CB (24V) \u3092\u540C\u6642\u7D66\u96FB\u4E2D\u3002\u30B7\u30E3\u30C3\u30C8\u30C0\u30A6\u30F3\u5B8C\u4E86\u5F8C\u306B\u81EA\u52D5\u3067\u96FB\u6E90\u304C\u5207\u308C\u307E\u3059\u3002"));
}

// ── EMERGENCY リセット — InitB ────────────────────────────
// 非常停止（スイッチ・画面のボタン・AC 断）→ JobManager.emergency() → ランナーが停止の流れ（減速して停車 → N → スタート 10 秒（IGN-OFF）→ 原点復帰）→ 終了処理（サーボOFF・切断）。
// 終わるまで解除できない（409）。解除してもスイッチが押されたままなら 423。
function EmergencyResetScreen() {
  var _realtimeData$job3, _window$JOB_KIND_LABE, _window$JOB_KIND_LABE2, _realtimeData$emergen, _realtimeData$emergen2, _window$EMERGENCY_STA3, _window$EMERGENCY_STA4, _window$PHASE_LABEL$l, _window$PHASE_LABEL, _job$exit_code;
  var _useContext3 = useContext(window.AppContext),
    apiFetch = _useContext3.apiFetch,
    setNav = _useContext3.setNav,
    realtimeData = _useContext3.realtimeData;
  var liveJob = (_realtimeData$job3 = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.job) !== null && _realtimeData$job3 !== void 0 ? _realtimeData$job3 : null;
  var lastJob = window.useLastJob(liveJob);
  var shuttingDown = !!liveJob; // ランナーがまだ動いている（終了処理中）
  var ended = !liveJob;
  // 非常停止で止めたジョブだけを出す。前に普通に終わったジョブ（emergency でない）は、止めたものとして扱わない（段 R）
  var job = liveJob !== null && liveJob !== void 0 ? liveJob : lastJob !== null && lastJob !== void 0 && lastJob.emergency ? lastJob : null;
  var jobLabel = job ? (_window$JOB_KIND_LABE = (_window$JOB_KIND_LABE2 = window.JOB_KIND_LABEL) === null || _window$JOB_KIND_LABE2 === void 0 ? void 0 : _window$JOB_KIND_LABE2[job.kind]) !== null && _window$JOB_KIND_LABE !== void 0 ? _window$JOB_KIND_LABE : job.kind : null;
  // きっかけ（サーバーの emergency_cause。分からなければ従来の文のまま）
  var CAUSE_TEXT = {
    screen: '画面の非常停止ボタン',
    "switch": '非常停止スイッチ',
    ac_loss: 'AC 電源断',
    auto: '走行中の自動の非常停止'
  };
  var cause = (_realtimeData$emergen = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.emergency_cause) !== null && _realtimeData$emergen !== void 0 ? _realtimeData$emergen : null;
  var causeDetail = cause === 'auto' ? (_realtimeData$emergen2 = realtimeData === null || realtimeData === void 0 ? void 0 : realtimeData.emergency_cause_detail) !== null && _realtimeData$emergen2 !== void 0 ? _realtimeData$emergen2 : null : null;
  var causeLine = CAUSE_TEXT[cause] ? "\u975E\u5E38\u505C\u6B62\u3057\u307E\u3057\u305F\uFF08\u304D\u3063\u304B\u3051: ".concat(CAUSE_TEXT[cause]).concat(causeDetail ? ": ".concat(causeDetail) : '', "\uFF09") : '非常停止しました（非常停止スイッチ・画面の非常停止ボタン・AC 電源断のどれか）';
  var STOP_LOG = [{
    label: '非常停止を受け付けました',
    note: jobLabel ? "\u6B62\u3081\u305F\u30B8\u30E7\u30D6: ".concat(jobLabel) : '実行中のジョブはありませんでした',
    state: 'done'
  }, {
    label: 'ランナーへ停止を要求（SIGINT）',
    note: job ? '終了処理に入ります' : '—',
    state: job ? 'done' : 'skip'
  }, {
    label: '停止の流れ（減速して停車 → N → スタート 10 秒（IGN-OFF）→ 原点復帰）',
    note: shuttingDown ? liveJob.emergency_stage ? "".concat((_window$EMERGENCY_STA3 = (_window$EMERGENCY_STA4 = window.EMERGENCY_STAGE_LABEL) === null || _window$EMERGENCY_STA4 === void 0 ? void 0 : _window$EMERGENCY_STA4[liveJob.emergency_stage]) !== null && _window$EMERGENCY_STA3 !== void 0 ? _window$EMERGENCY_STA3 : liveJob.emergency_stage) : "".concat((_window$PHASE_LABEL$l = (_window$PHASE_LABEL = window.PHASE_LABEL) === null || _window$PHASE_LABEL === void 0 ? void 0 : _window$PHASE_LABEL[liveJob.phase]) !== null && _window$PHASE_LABEL$l !== void 0 ? _window$PHASE_LABEL$l : liveJob.phase) : job ? job.brake_kept ? '止まらず、ブレーキを踏んだまま終了' : "\u5B8C\u4E86\uFF08\u7D42\u4E86\u30B3\u30FC\u30C9 ".concat((_job$exit_code = job.exit_code) !== null && _job$exit_code !== void 0 ? _job$exit_code : '—', "\uFF09") : '—',
    state: shuttingDown ? 'now' : job ? 'done' : 'skip'
  }, {
    label: 'セッションの記録（status=emergency）',
    note: ended && job !== null && job !== void 0 && job.session_id ? 'DB へ保存済み' : shuttingDown ? '終了処理のあと' : '記録なし',
    state: ended && job !== null && job !== void 0 && job.session_id ? 'done' : shuttingDown ? 'wait' : 'skip'
  }];
  var mark = function mark(st) {
    return st === 'done' ? ['✓', '#54bc54'] : st === 'now' ? ['⟳', '#5aacdc'] : st === 'skip' ? ['—', INK_MUTE] : ['…', INK_MUTE];
  };
  function handleReset() {
    return _handleReset.apply(this, arguments);
  }
  function _handleReset() {
    _handleReset = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var r;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return apiFetch('POST', '/api/v1/drive/reset-emergency');
          case 1:
            r = _context2.v;
            if (r) {
              window.showToast('非常停止を解除しました', 'success');
              setNav('init');
            }
          case 2:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return _handleReset.apply(this, arguments);
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      border: '3px solid #943030',
      background: '#2a1212',
      padding: '24px 40px',
      borderRadius: 8,
      textAlign: 'center',
      transform: 'rotate(-0.6deg)',
      boxShadow: '4px 4px 0 rgba(0,0,0,0.5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 38,
      fontWeight: 800,
      color: '#e05050',
      letterSpacing: 1
    }
  }, "EMERGENCY"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: '#c87070',
      marginTop: 4
    }
  }, causeLine)), /*#__PURE__*/React.createElement(Box, {
    style: {
      width: 600,
      padding: 18
    }
  }, /*#__PURE__*/React.createElement(H2, {
    sub: shuttingDown ? '停止の流れと終了処理の途中です。終わると解除できます' : '停止シーケンスが完了しました'
  }, "\u505C\u6B62\u30B7\u30FC\u30B1\u30F3\u30B9\u306E\u8A18\u9332"), STOP_LOG.map(function (_ref2) {
    var label = _ref2.label,
      note = _ref2.note,
      state = _ref2.state;
    var _mark = mark(state),
      _mark2 = _slicedToArray(_mark, 2),
      m = _mark2[0],
      c = _mark2[1];
    return /*#__PURE__*/React.createElement("div", {
      key: label,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '6px 0',
        fontSize: 14
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: c,
        fontWeight: 700,
        width: 16,
        textAlign: 'center'
      }
    }, m), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1
      }
    }, label), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontFamily: 'inherit',
        color: INK_SOFT
      }
    }, note));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    big: true,
    onClick: function onClick() {
      return setNav('logs');
    }
  }, "\u30ED\u30B0\u3092\u78BA\u8A8D"), /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    big: true,
    disabled: shuttingDown,
    onClick: shuttingDown ? undefined : handleReset
  }, "\u975E\u5E38\u505C\u6B62\u3092\u89E3\u9664\u3059\u308B")), /*#__PURE__*/React.createElement(Note, {
    style: {
      width: 600
    }
  }, "\u89E3\u9664\u3059\u308B\u3068\u5F85\u6A5F\u306B\u623B\u308A\u307E\u3059\u3002\u7269\u7406\u306E\u975E\u5E38\u505C\u6B62\u30B9\u30A4\u30C3\u30C1\u304C\u62BC\u3055\u308C\u305F\u307E\u307E\u306E\u3068\u304D\u306F\u89E3\u9664\u3067\u304D\u307E\u305B\u3093\uFF08\u30B9\u30A4\u30C3\u30C1\u3092\u623B\u3057\u3066\u304B\u3089\u62BC\u3057\u3066\u304F\u3060\u3055\u3044\uFF09\u3002", job !== null && job !== void 0 && job.brake_kept ? '警告: 停車を確認できなかったため、ブレーキを最大開度で踏んだまま終えています（サーボ ON のまま・原点復帰と IGN-OFF はしていません）。車を止めた状態を保ち、車とペダルの状態を確認してください。' : !job ? '実行中のジョブはありませんでした。' : '走行していたジョブは、停車して N → スタート 10 秒（IGN-OFF）→ 原点復帰まで進めています。'));
}

// ── 操作権の選択（起動直後・読み直し後に出す）─────────────────
// 操作は 1 ウィンドウだけ。使用中なら「操作」は押せない。閲覧はいくつでも
function ControlChooserScreen(_ref3) {
  var held = _ref3.held,
    onOperate = _ref3.onOperate,
    onView = _ref3.onView;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      fontWeight: 800,
      letterSpacing: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22
    }
  }, "\uFF88\uFF9D0\u7CFB"), " \u3042\u307E")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    big: true,
    disabled: held,
    onClick: onOperate
  }, "\u64CD\u4F5C"), /*#__PURE__*/React.createElement(Btn, {
    big: true,
    onClick: onView
  }, "\u95B2\u89A7")), held && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: INK_SOFT
    }
  }, "\u4F7F\u7528\u4E2D"));
}
Object.assign(window, {
  ControlChooserScreen: ControlChooserScreen,
  BootingScreen: BootingScreen,
  ErrorScreen: ErrorScreen,
  AcPowerLossScreen: AcPowerLossScreen,
  EmergencyResetScreen: EmergencyResetScreen
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl93aW5kb3ciLCJ3aW5kb3ciLCJJTksiLCJJTktfU09GVCIsIklOS19NVVRFIiwiUEFQRVIiLCJQQVBFUl8yIiwiSEFUQ0giLCJCb3giLCJCdG4iLCJQaWxsIiwiSDIiLCJOb3RlIiwiX1JlYWN0IiwiUmVhY3QiLCJ1c2VDb250ZXh0IiwiU3RlcEljb24iLCJfcmVmIiwic3QiLCJpY29uQ29sb3IiLCJpY29uIiwiYmciLCJjcmVhdGVFbGVtZW50Iiwic3R5bGUiLCJ3aWR0aCIsImhlaWdodCIsImJvcmRlclJhZGl1cyIsImJvcmRlciIsImNvbmNhdCIsImJhY2tncm91bmQiLCJkaXNwbGF5IiwiYWxpZ25JdGVtcyIsImp1c3RpZnlDb250ZW50IiwiZm9udFNpemUiLCJmb250V2VpZ2h0IiwiY29sb3IiLCJmbGV4U2hyaW5rIiwiQm9vdGluZ1NjcmVlbiIsImZsZXgiLCJmbGV4RGlyZWN0aW9uIiwiZ2FwIiwidGV4dEFsaWduIiwibGV0dGVyU3BhY2luZyIsIm1hcmdpblRvcCIsIkVycm9yU2NyZWVuIiwiX3JlYWx0aW1lRGF0YSRqb2IiLCJfd2luZG93JGRlc2NyaWJlSm9iUmUiLCJfd2luZG93MiIsIl9qb2IkaW5pdF9zdGVwcyIsIl91c2VDb250ZXh0IiwiQXBwQ29udGV4dCIsImFwaUZldGNoIiwic2V0TmF2IiwicmVhbHRpbWVEYXRhIiwibGl2ZUpvYiIsImpvYiIsImxhc3RKb2IiLCJ1c2VMYXN0Sm9iIiwiaW5mbyIsImRlc2NyaWJlSm9iUmVzdWx0IiwiZmFpbGVkU3RlcHMiLCJpbml0X3N0ZXBzIiwiZmlsdGVyIiwic3RhdHVzIiwiaGFuZGxlUmV0cnkiLCJfaGFuZGxlUmV0cnkiLCJfY2FsbGVlIiwiX2NvbnRleHQiLCJzaG93VG9hc3QiLCJwYWRkaW5nIiwibWFyZ2luQm90dG9tIiwibGluZUhlaWdodCIsInRpdGxlIiwid2hhdCIsInJlYXNvbiIsIm5leHQiLCJtYXAiLCJrZXkiLCJsYWJlbCIsImRldGFpbCIsIm9uQ2xpY2siLCJwcmltYXJ5IiwiYmlnIiwiQWNQb3dlckxvc3NTY3JlZW4iLCJfcmVhbHRpbWVEYXRhJGpvYiRlbWUiLCJfcmVhbHRpbWVEYXRhJGpvYjIiLCJfd2luZG93JEVNRVJHRU5DWV9TVEEiLCJfd2luZG93JEVNRVJHRU5DWV9TVEEyIiwiX3VzZUNvbnRleHQyIiwiX1JlYWN0JHVzZVN0YXRlIiwidXNlU3RhdGUiLCJfUmVhY3QkdXNlU3RhdGUyIiwiX3NsaWNlZFRvQXJyYXkiLCJlbGFwc2VkIiwic2V0RWxhcHNlZCIsInVzZUVmZmVjdCIsInQwIiwiRGF0ZSIsIm5vdyIsImlkIiwic2V0SW50ZXJ2YWwiLCJjbGVhckludGVydmFsIiwic3RhZ2UiLCJlbWVyZ2VuY3lfc3RhZ2UiLCJzdGFnZVRleHQiLCJFTUVSR0VOQ1lfU1RBR0VfTEFCRUwiLCJzdGVwcyIsIm1hcmdpbkxlZnQiLCJmb250RmFtaWx5IiwidG9GaXhlZCIsInBvc2l0aW9uIiwibGVmdCIsInRvcCIsImJvdHRvbSIsIk1hdGgiLCJtaW4iLCJvcGFjaXR5IiwiRW1lcmdlbmN5UmVzZXRTY3JlZW4iLCJfcmVhbHRpbWVEYXRhJGpvYjMiLCJfd2luZG93JEpPQl9LSU5EX0xBQkUiLCJfd2luZG93JEpPQl9LSU5EX0xBQkUyIiwiX3JlYWx0aW1lRGF0YSRlbWVyZ2VuIiwiX3JlYWx0aW1lRGF0YSRlbWVyZ2VuMiIsIl93aW5kb3ckRU1FUkdFTkNZX1NUQTMiLCJfd2luZG93JEVNRVJHRU5DWV9TVEE0IiwiX3dpbmRvdyRQSEFTRV9MQUJFTCRsIiwiX3dpbmRvdyRQSEFTRV9MQUJFTCIsIl9qb2IkZXhpdF9jb2RlIiwiX3VzZUNvbnRleHQzIiwic2h1dHRpbmdEb3duIiwiZW5kZWQiLCJlbWVyZ2VuY3kiLCJqb2JMYWJlbCIsIkpPQl9LSU5EX0xBQkVMIiwia2luZCIsIkNBVVNFX1RFWFQiLCJzY3JlZW4iLCJhY19sb3NzIiwiYXV0byIsImNhdXNlIiwiZW1lcmdlbmN5X2NhdXNlIiwiY2F1c2VEZXRhaWwiLCJlbWVyZ2VuY3lfY2F1c2VfZGV0YWlsIiwiY2F1c2VMaW5lIiwiU1RPUF9MT0ciLCJub3RlIiwic3RhdGUiLCJQSEFTRV9MQUJFTCIsInBoYXNlIiwiYnJha2Vfa2VwdCIsImV4aXRfY29kZSIsInNlc3Npb25faWQiLCJtYXJrIiwiaGFuZGxlUmVzZXQiLCJfaGFuZGxlUmVzZXQiLCJfY2FsbGVlMiIsIl9jb250ZXh0MiIsInRyYW5zZm9ybSIsImJveFNoYWRvdyIsInN1YiIsIl9yZWYyIiwiX21hcmsiLCJfbWFyazIiLCJkaXNhYmxlZCIsInVuZGVmaW5lZCIsIkNvbnRyb2xDaG9vc2VyU2NyZWVuIiwiX3JlZjMiLCJoZWxkIiwib25PcGVyYXRlIiwib25WaWV3IiwiYXNzaWduIl0sInNvdXJjZXMiOlsiL3N0YXRpYy9qcy9zY3JlZW5zL3N5c3RlbS1zdGF0ZXMuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8g4pSA4pSAIFN5c3RlbSBzdGF0ZSBzY3JlZW5zIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8gTWF0Y2hlcyB3aXJlZnJhbWU6IG1pc3Npbmctc3lzdGVtLXN0YXRlcy5qc3hcblxuY29uc3QgeyBJTkssIElOS19TT0ZULCBJTktfTVVURSwgUEFQRVIsIFBBUEVSXzIsIEhBVENILCBCb3gsIEJ0biwgUGlsbCwgSDIsIE5vdGUgfSA9IHdpbmRvdztcbmNvbnN0IHsgdXNlQ29udGV4dCB9ID0gUmVhY3Q7XG5cbi8vIOKUgOKUgCBTdGVwIGljb24gaGVscGVyIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuZnVuY3Rpb24gU3RlcEljb24oeyBzdCwgaSB9KSB7XG4gIGNvbnN0IGljb25Db2xvciA9IHN0ID09PSAnZG9uZScgPyAnIzU0YmM1NCcgOiBzdCA9PT0gJ25vdycgPyAnIzVhYWNkYycgOiBJTktfTVVURTtcbiAgY29uc3QgaWNvbiA9IHN0ID09PSAnZG9uZScgPyAn4pyTJyA6IHN0ID09PSAnbm93JyA/ICfin7MnIDogJ+KAlCc7XG4gIGNvbnN0IGJnICAgPSBzdCA9PT0gJ2RvbmUnID8gJyMwZTFlMGUnIDogc3QgPT09ICdub3cnID8gJyMwZTFhMjQnIDogJ3RyYW5zcGFyZW50JztcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICB3aWR0aDogMjYsIGhlaWdodDogMjYsIGJvcmRlclJhZGl1czogJzUwJScsXG4gICAgICBib3JkZXI6IGAxLjRweCBzb2xpZCAke2ljb25Db2xvcn1gLFxuICAgICAgYmFja2dyb3VuZDogYmcsXG4gICAgICBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsXG4gICAgICBmb250U2l6ZTogMTMsIGZvbnRXZWlnaHQ6IDcwMCwgY29sb3I6IGljb25Db2xvciwgZmxleFNocmluazogMCxcbiAgICB9fT57aWNvbn08L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIEJPT1RJTkcg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4vLyDotbfli5XkuK3jga/lrp/pmpvjga7mqZ/lmajjga7norroqo3ntZDmnpzjgpLmjIHjgaPjgabjgYTjgarjgYTjga7jgafjgIHlm7rlrprjga7opovmnKzjga/lh7rjgZXjgZrjgIHotbfli5XkuK3jgafjgYLjgovjgZPjgajjgaDjgZHjgpLkvJ3jgYjjgotcbmZ1bmN0aW9uIEJvb3RpbmdTY3JlZW4oKSB7XG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLCBnYXA6IDI4IH19PlxuICAgICAgPGRpdiBzdHlsZT17eyB0ZXh0QWxpZ246ICdjZW50ZXInIH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiA0MCwgZm9udFdlaWdodDogODAwLCBsZXR0ZXJTcGFjaW5nOiAxIH19PjxzcGFuIHN0eWxlPXt7IGZvbnRTaXplOiAyMiB9fT7vvojvvp0w57O7PC9zcGFuPiDjgYLjgb48L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTgsIGNvbG9yOiBJTktfU09GVCwgbWFyZ2luVG9wOiA0IH19Pui1t+WLleOBl+OBpuOBhOOBvuOBmeKApjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOKUgOKUgCBFUlJPUiDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIOWun+mam+OBq+WIhuOBi+OCi+aDheWgse+8iOacgOW+jOOBruOCuOODp+ODluOBrue1kOaenOODu+WkseaVl+OBl+OBn+mgheebruODu+eQhueUse+8ieOBoOOBkeOCkuWHuuOBmeOAguWbuuWumuOBruapn+WZqOWQjeOChOeiuuiqjeS6i+mgheOBr+WHuuOBleOBquOBhFxuZnVuY3Rpb24gRXJyb3JTY3JlZW4oKSB7XG4gIGNvbnN0IHsgYXBpRmV0Y2gsIHNldE5hdiwgcmVhbHRpbWVEYXRhIH0gPSB1c2VDb250ZXh0KHdpbmRvdy5BcHBDb250ZXh0KTtcbiAgY29uc3QgbGl2ZUpvYiA9IHJlYWx0aW1lRGF0YT8uam9iID8/IG51bGw7XG4gIGNvbnN0IGxhc3RKb2IgPSB3aW5kb3cudXNlTGFzdEpvYihsaXZlSm9iKTtcbiAgY29uc3Qgam9iID0gbGl2ZUpvYiA/PyBsYXN0Sm9iO1xuICBjb25zdCBpbmZvID0gam9iICYmICFsaXZlSm9iID8gd2luZG93LmRlc2NyaWJlSm9iUmVzdWx0Py4oam9iKSA6IG51bGw7XG4gIGNvbnN0IGZhaWxlZFN0ZXBzID0gKGpvYj8uaW5pdF9zdGVwcyA/PyBbXSkuZmlsdGVyKHN0ID0+IHN0LnN0YXR1cyA9PT0gJ2Vycm9yJyk7XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlUmV0cnkoKSB7XG4gICAgY29uc3QgciA9IGF3YWl0IGFwaUZldGNoKCdQT1NUJywgJy9hcGkvdjEvZHJpdmUvaW5pdGlhbGl6ZScpO1xuICAgIGlmIChyKSB3aW5kb3cuc2hvd1RvYXN0KCflho3mjqXntprjgpLoqabjgb/jgabjgYTjgb7jgZknLCAnaW5mbycpO1xuICB9XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJywgYWxpZ25JdGVtczogJ2NlbnRlcicgfX0+XG4gICAgICA8Qm94IHN0eWxlPXt7IHdpZHRoOiA3MDAsIHBhZGRpbmc6ICcyMnB4IDI4cHgnLCBib3JkZXI6ICcycHggc29saWQgI2EyMzIzMicgfX0+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDE2LCBhbGlnbkl0ZW1zOiAnZmxleC1zdGFydCcsIG1hcmdpbkJvdHRvbTogMTggfX0+XG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMzYsIGNvbG9yOiAnI2EyMzIzMicsIGxpbmVIZWlnaHQ6IDEgfX0+4pqgPC9kaXY+XG4gICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDI2LCBmb250V2VpZ2h0OiA4MDAsIGNvbG9yOiAnIzVlMTQxNCcgfX0+44Ko44Op44O854q25oWL44Gn44GZPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxNSwgY29sb3I6ICcjYzg3MDcwJywgbWFyZ2luVG9wOiA0IH19PlxuICAgICAgICAgICAgICDljp/lm6DjgpLnorroqo3jgZfjgabjgYvjgonlho3oqabooYzjgZfjgabjgY/jgaDjgZXjgYTjgILoqbPjgZfjgYTntYzpgY7jga/jg63jgrDnlLvpnaLjgafopovjgonjgozjgb7jgZnjgIJcbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICB7KGluZm8gfHwgZmFpbGVkU3RlcHMubGVuZ3RoID4gMCkgJiYgKFxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA4LCBtYXJnaW5Cb3R0b206IDE4IH19PlxuICAgICAgICAgICAge2luZm8gJiYgKFxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBhZGRpbmc6ICcxMHB4IDEycHgnLCBib3JkZXI6ICcxLjJweCBzb2xpZCAjOTQzMDMwJywgYmFja2dyb3VuZDogJyMyMDBlMGUnLCBib3JkZXJSYWRpdXM6IDQgfX0+XG4gICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTUsIGZvbnRXZWlnaHQ6IDcwMCwgY29sb3I6ICcjZTA1MDUwJyB9fT7mnIDlvozjga7jgrjjg6fjg5Y6IHtpbmZvLnRpdGxlfTwvZGl2PlxuICAgICAgICAgICAgICAgIHtpbmZvLndoYXQgJiYgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTIsIGNvbG9yOiAnI2M4NzA3MCcsIG1hcmdpblRvcDogMiB9fT57aW5mby53aGF0fTwvZGl2Pn1cbiAgICAgICAgICAgICAgICB7aW5mby5yZWFzb24gJiYgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTIsIGNvbG9yOiAnI2M4NzA3MCcsIG1hcmdpblRvcDogMiB9fT7nkIbnlLE6IHtpbmZvLnJlYXNvbn08L2Rpdj59XG4gICAgICAgICAgICAgICAge2luZm8ubmV4dCAmJiA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMiwgY29sb3I6ICcjYzg3MDcwJywgbWFyZ2luVG9wOiAyIH19PuasoeOBq+OBmeOCi+OBk+OBqDoge2luZm8ubmV4dH08L2Rpdj59XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIHtmYWlsZWRTdGVwcy5tYXAoc3QgPT4gKFxuICAgICAgICAgICAgICA8ZGl2IGtleT17c3Qua2V5fSBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogMTAsIGFsaWduSXRlbXM6ICdmbGV4LXN0YXJ0JywgcGFkZGluZzogJzEwcHggMTJweCcsIGJvcmRlcjogJzEuMnB4IHNvbGlkICM5NDMwMzAnLCBiYWNrZ3JvdW5kOiAnIzIwMGUwZScsIGJvcmRlclJhZGl1czogNCB9fT5cbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxNiwgY29sb3I6ICcjZTA1MDUwJywgZm9udFdlaWdodDogNzAwLCBmbGV4U2hyaW5rOiAwLCBtYXJnaW5Ub3A6IDEgfX0+4pyXPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxIH19PlxuICAgICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTUsIGZvbnRXZWlnaHQ6IDcwMCwgY29sb3I6ICcjZTA1MDUwJyB9fT57c3QubGFiZWx9PC9kaXY+XG4gICAgICAgICAgICAgICAgICB7c3QuZGV0YWlsICYmIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEyLCBjb2xvcjogJyNjODcwNzAnLCBtYXJnaW5Ub3A6IDIgfX0+e3N0LmRldGFpbH08L2Rpdj59XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgKSl9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICl9XG5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogMTAsIGp1c3RpZnlDb250ZW50OiAnZmxleC1lbmQnIH19PlxuICAgICAgICAgIDxCdG4gb25DbGljaz17KCkgPT4gc2V0TmF2KCdsb2dzJyl9PuODreOCsOOCkueiuuiqjTwvQnRuPlxuICAgICAgICAgIDxCdG4gcHJpbWFyeSBiaWcgb25DbGljaz17aGFuZGxlUmV0cnl9PuKfsyDlho3oqabooYw8L0J0bj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L0JveD5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIEFD6Zu75rqQ5patIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8g57WM6YGO44Gv44GT44Gu55S76Z2i44GM5Ye644Gm44GL44KJ44Gu44Kv44Op44Kk44Ki44Oz44OI5YG044Gu5a6f5pmC6ZaT44CC5q616ZqO44Gv5a6f6KGM5Lit44Gu44K444On44OW44GuIGVtZXJnZW5jeV9zdGFnZSDjgYzjgYLjgozjgbDlh7rjgZlcbmZ1bmN0aW9uIEFjUG93ZXJMb3NzU2NyZWVuKCkge1xuICBjb25zdCB7IHJlYWx0aW1lRGF0YSB9ID0gdXNlQ29udGV4dCh3aW5kb3cuQXBwQ29udGV4dCk7XG4gIGNvbnN0IFtlbGFwc2VkLCBzZXRFbGFwc2VkXSA9IFJlYWN0LnVzZVN0YXRlKDApO1xuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHQwID0gRGF0ZS5ub3coKTtcbiAgICBjb25zdCBpZCA9IHNldEludGVydmFsKCgpID0+IHNldEVsYXBzZWQoKERhdGUubm93KCkgLSB0MCkgLyAxMDAwKSwgMTAwKTtcbiAgICByZXR1cm4gKCkgPT4gY2xlYXJJbnRlcnZhbChpZCk7XG4gIH0sIFtdKTtcbiAgY29uc3Qgc3RhZ2UgPSByZWFsdGltZURhdGE/LmpvYj8uZW1lcmdlbmN5X3N0YWdlID8/IG51bGw7XG4gIGNvbnN0IHN0YWdlVGV4dCA9IHN0YWdlID8gKHdpbmRvdy5FTUVSR0VOQ1lfU1RBR0VfTEFCRUw/LltzdGFnZV0gPz8gc3RhZ2UpIDogbnVsbDtcbiAgY29uc3Qgc3RlcHMgPSBbXG4gICAgJ0FD5pat5qSc55+lJyxcbiAgICAn5Yi25b6h44Or44O844OX5YGc5q2iIC8g6LWw6KGM44K744OD44K344On44Oz57WC5LqGJyxcbiAgICAn5Y6f54K55b6p5biwICjkuKHou7gpJyxcbiAgICAn6LWw6KGM44Ot44KwIFBvc3RncmVTUUwg44OV44Op44OD44K344OlJyxcbiAgICAnUG9zdGdyZVNRTCDmraPluLjntYLkuoYnLFxuICAgICdSYXNwYmVycnkgUGkg44K344Oj44OD44OI44OA44Km44OzJyxcbiAgXTtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgZmxleDogMSwgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJywgZ2FwOiAyMCB9fT5cbiAgICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgICAgd2lkdGg6IDY4MCwgYmFja2dyb3VuZDogJyMyYTEyMTInLFxuICAgICAgICBib3JkZXI6ICcyLjVweCBzb2xpZCAjOTQzMDMwJywgYm9yZGVyUmFkaXVzOiA4LFxuICAgICAgICBwYWRkaW5nOiAnMTZweCAyNHB4JywgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxNixcbiAgICAgIH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiA0MCwgY29sb3I6ICcjZTA1MDUwJyB9fT7imqE8L2Rpdj5cbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAyNiwgZm9udFdlaWdodDogODAwLCBjb2xvcjogJyNlMDUwNTAnIH19PkFD6Zu75rqQ5pat44KS5qSc55+l44GX44G+44GX44GfPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTUsIGNvbG9yOiAnI2M4NzA3MCcgfX0+XG4gICAgICAgICAgICBVUFMg44OQ44OD44OG44Oq44O857Wm6Zu75LitIOKAlCDlronlhajlgZzmraLjgrfjg7zjgrHjg7PjgrnjgpLlrp/ooYzjgZfjgabjgYTjgb7jgZnjgILmk43kvZzjgZfjgarjgYTjgafjgY/jgaDjgZXjgYTjgIJcbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgbWFyZ2luTGVmdDogJ2F1dG8nLCB0ZXh0QWxpZ246ICdyaWdodCcgfX0+XG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCB9fT7ntYzpgY48L2Rpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAyOCwgZm9udEZhbWlseTogJ2luaGVyaXQnLCBmb250V2VpZ2h0OiA3MDAsIGNvbG9yOiAnI2UwNTA1MCcgfX0+e2VsYXBzZWQudG9GaXhlZCgxKX1zPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxCb3ggc3R5bGU9e3sgd2lkdGg6IDY4MCwgcGFkZGluZzogJzE4cHggMjJweCcgfX0gbGFiZWw9XCLlronlhajlgZzmraLjgrfjg7zjgrHjg7PjgrlcIj5cbiAgICAgICAge3N0YWdlVGV4dCAmJiAoXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTUsIGZvbnRXZWlnaHQ6IDcwMCwgY29sb3I6ICcjZTA1MDUwJywgbWFyZ2luQm90dG9tOiAxMCB9fT7jgYTjgb7jga7mrrXpmo46IHtzdGFnZVRleHR9PC9kaXY+XG4gICAgICAgICl9XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiAxMCB9fT5cbiAgICAgICAgICB7c3RlcHMubWFwKChsYWJlbCwgaSkgPT4gKFxuICAgICAgICAgICAgPGRpdiBrZXk9e2xhYmVsfSBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDEyLCBwYWRkaW5nOiAnOHB4IDEwcHgnIH19PlxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgd2lkdGg6IDI4LCBoZWlnaHQ6IDI4LCBib3JkZXJSYWRpdXM6ICc1MCUnLFxuICAgICAgICAgICAgICAgIGJvcmRlcjogYDEuNnB4IHNvbGlkICR7SU5LX01VVEV9YCxcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsXG4gICAgICAgICAgICAgICAgZm9udFNpemU6IDEzLCBmb250V2VpZ2h0OiA3MDAsIGNvbG9yOiBJTktfTVVURSwgZmxleFNocmluazogMCxcbiAgICAgICAgICAgICAgfX0+e2kgKyAxfTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIGZvbnRTaXplOiAxNSB9fT57bGFiZWx9PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICApKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgbWFyZ2luVG9wOiAxNCB9fT5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywganVzdGlmeUNvbnRlbnQ6ICdzcGFjZS1iZXR3ZWVuJywgZm9udFNpemU6IDEyLCBjb2xvcjogSU5LX1NPRlQsIG1hcmdpbkJvdHRvbTogNCwgZm9udEZhbWlseTogJ2luaGVyaXQnIH19PlxuICAgICAgICAgICAgPHNwYW4+MHMgKEFD5patKTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGNvbG9yOiAnI2EyMzIzMicgfX0+4pa8IOePvuWcqCB7ZWxhcHNlZC50b0ZpeGVkKDEpfXM8L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj4zMHMgKOOCv+OCpOODoOODquODn+ODg+ODiCk8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBoZWlnaHQ6IDEwLCBib3JkZXI6IGAxLjRweCBzb2xpZCAke0lOS31gLCBwb3NpdGlvbjogJ3JlbGF0aXZlJywgYmFja2dyb3VuZDogUEFQRVIgfX0+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBsZWZ0OiAwLCB0b3A6IDAsIGJvdHRvbTogMCwgd2lkdGg6IGAke01hdGgubWluKDEwMCwgKGVsYXBzZWQgLyAzMCkgKiAxMDApfSVgLCBiYWNrZ3JvdW5kOiAnI2EyMzIzMicsIG9wYWNpdHk6IDAuNyB9fSAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvQm94PlxuXG4gICAgICA8Tm90ZSBzdHlsZT17eyB3aWR0aDogNjgwIH19PlxuICAgICAgICBBQyBVUFMg44Gu44OQ44OD44OG44Oq44O844GnIFJhc3BiZXJyeSBQaSAoNVYpIOOBqCBQLUNPTi1DQiAoMjRWKSDjgpLlkIzmmYLntabpm7vkuK3jgILjgrfjg6Pjg4Pjg4jjg4Djgqbjg7Plrozkuoblvozjgavoh6rli5Xjgafpm7vmupDjgYzliIfjgozjgb7jgZnjgIJcbiAgICAgIDwvTm90ZT5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIEVNRVJHRU5DWSDjg6rjgrvjg4Pjg4gg4oCUIEluaXRCIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8g6Z2e5bi45YGc5q2i77yI44K544Kk44OD44OB44O755S76Z2i44Gu44Oc44K/44Oz44O7QUMg5pat77yJ4oaSIEpvYk1hbmFnZXIuZW1lcmdlbmN5KCkg4oaSIOODqeODs+ODiuODvOOBjOWBnOatouOBrua1geOCjO+8iOa4m+mAn+OBl+OBpuWBnOi7iiDihpIgTiDihpIg44K544K/44O844OIIDEwIOenku+8iElHTi1PRkbvvInihpIg5Y6f54K55b6p5biw77yJ4oaSIOe1guS6huWHpueQhu+8iOOCteODvOODnE9GRuODu+WIh+aWre+8ieOAglxuLy8g57WC44KP44KL44G+44Gn6Kej6Zmk44Gn44GN44Gq44GE77yINDA577yJ44CC6Kej6Zmk44GX44Gm44KC44K544Kk44OD44OB44GM5oq844GV44KM44Gf44G+44G+44Gq44KJIDQyM+OAglxuZnVuY3Rpb24gRW1lcmdlbmN5UmVzZXRTY3JlZW4oKSB7XG4gIGNvbnN0IHsgYXBpRmV0Y2gsIHNldE5hdiwgcmVhbHRpbWVEYXRhIH0gPSB1c2VDb250ZXh0KHdpbmRvdy5BcHBDb250ZXh0KTtcbiAgY29uc3QgbGl2ZUpvYiA9IHJlYWx0aW1lRGF0YT8uam9iID8/IG51bGw7XG4gIGNvbnN0IGxhc3RKb2IgPSB3aW5kb3cudXNlTGFzdEpvYihsaXZlSm9iKTtcbiAgY29uc3Qgc2h1dHRpbmdEb3duID0gISFsaXZlSm9iOyAgICAgICAgICAgICAgICAgICAvLyDjg6njg7Pjg4rjg7zjgYzjgb7jgaDli5XjgYTjgabjgYTjgovvvIjntYLkuoblh6bnkIbkuK3vvIlcbiAgY29uc3QgZW5kZWQgPSAhbGl2ZUpvYjtcbiAgLy8g6Z2e5bi45YGc5q2i44Gn5q2i44KB44Gf44K444On44OW44Gg44GR44KS5Ye644GZ44CC5YmN44Gr5pmu6YCa44Gr57WC44KP44Gj44Gf44K444On44OW77yIZW1lcmdlbmN5IOOBp+OBquOBhO+8ieOBr+OAgeatouOCgeOBn+OCguOBruOBqOOBl+OBpuaJseOCj+OBquOBhO+8iOautSBS77yJXG4gIGNvbnN0IGpvYiA9IGxpdmVKb2IgPz8gKGxhc3RKb2I/LmVtZXJnZW5jeSA/IGxhc3RKb2IgOiBudWxsKTtcbiAgY29uc3Qgam9iTGFiZWwgPSBqb2IgPyAod2luZG93LkpPQl9LSU5EX0xBQkVMPy5bam9iLmtpbmRdID8/IGpvYi5raW5kKSA6IG51bGw7XG4gIC8vIOOBjeOBo+OBi+OBke+8iOOCteODvOODkOODvOOBriBlbWVyZ2VuY3lfY2F1c2XjgILliIbjgYvjgonjgarjgZHjgozjgbDlvpPmnaXjga7mlofjga7jgb7jgb7vvIlcbiAgY29uc3QgQ0FVU0VfVEVYVCA9IHtcbiAgICBzY3JlZW46ICfnlLvpnaLjga7pnZ7luLjlgZzmraLjg5zjgr/jg7MnLFxuICAgIHN3aXRjaDogJ+mdnuW4uOWBnOatouOCueOCpOODg+ODgScsXG4gICAgYWNfbG9zczogJ0FDIOmbu+a6kOaWrScsXG4gICAgYXV0bzogJ+i1sOihjOS4reOBruiHquWLleOBrumdnuW4uOWBnOatoicsXG4gIH07XG4gIGNvbnN0IGNhdXNlID0gcmVhbHRpbWVEYXRhPy5lbWVyZ2VuY3lfY2F1c2UgPz8gbnVsbDtcbiAgY29uc3QgY2F1c2VEZXRhaWwgPSBjYXVzZSA9PT0gJ2F1dG8nID8gKHJlYWx0aW1lRGF0YT8uZW1lcmdlbmN5X2NhdXNlX2RldGFpbCA/PyBudWxsKSA6IG51bGw7XG4gIGNvbnN0IGNhdXNlTGluZSA9IENBVVNFX1RFWFRbY2F1c2VdXG4gICAgPyBg6Z2e5bi45YGc5q2i44GX44G+44GX44Gf77yI44GN44Gj44GL44GROiAke0NBVVNFX1RFWFRbY2F1c2VdfSR7Y2F1c2VEZXRhaWwgPyBgOiAke2NhdXNlRGV0YWlsfWAgOiAnJ33vvIlgXG4gICAgOiAn6Z2e5bi45YGc5q2i44GX44G+44GX44Gf77yI6Z2e5bi45YGc5q2i44K544Kk44OD44OB44O755S76Z2i44Gu6Z2e5bi45YGc5q2i44Oc44K/44Oz44O7QUMg6Zu75rqQ5pat44Gu44Gp44KM44GL77yJJztcblxuICBjb25zdCBTVE9QX0xPRyA9IFtcbiAgICB7IGxhYmVsOiAn6Z2e5bi45YGc5q2i44KS5Y+X44GR5LuY44GR44G+44GX44GfJywgbm90ZTogam9iTGFiZWwgPyBg5q2i44KB44Gf44K444On44OWOiAke2pvYkxhYmVsfWAgOiAn5a6f6KGM5Lit44Gu44K444On44OW44Gv44GC44KK44G+44Gb44KT44Gn44GX44GfJywgc3RhdGU6ICdkb25lJyB9LFxuICAgIHsgbGFiZWw6ICfjg6njg7Pjg4rjg7zjgbjlgZzmraLjgpLopoHmsYLvvIhTSUdJTlTvvIknLCBub3RlOiBqb2IgPyAn57WC5LqG5Yem55CG44Gr5YWl44KK44G+44GZJyA6ICfigJQnLCBzdGF0ZTogam9iID8gJ2RvbmUnIDogJ3NraXAnIH0sXG4gICAgeyBsYWJlbDogJ+WBnOatouOBrua1geOCjO+8iOa4m+mAn+OBl+OBpuWBnOi7iiDihpIgTiDihpIg44K544K/44O844OIIDEwIOenku+8iElHTi1PRkbvvInihpIg5Y6f54K55b6p5biw77yJJywgbm90ZTogc2h1dHRpbmdEb3duID8gKGxpdmVKb2IuZW1lcmdlbmN5X3N0YWdlID8gYCR7d2luZG93LkVNRVJHRU5DWV9TVEFHRV9MQUJFTD8uW2xpdmVKb2IuZW1lcmdlbmN5X3N0YWdlXSA/PyBsaXZlSm9iLmVtZXJnZW5jeV9zdGFnZX1gIDogYCR7d2luZG93LlBIQVNFX0xBQkVMPy5bbGl2ZUpvYi5waGFzZV0gPz8gbGl2ZUpvYi5waGFzZX1gKSA6IChqb2IgPyAoam9iLmJyYWtlX2tlcHQgPyAn5q2i44G+44KJ44Ga44CB44OW44Os44O844Kt44KS6LiP44KT44Gg44G+44G+57WC5LqGJyA6IGDlrozkuobvvIjntYLkuobjgrPjg7zjg4kgJHtqb2IuZXhpdF9jb2RlID8/ICfigJQnfe+8iWApIDogJ+KAlCcpLCBzdGF0ZTogc2h1dHRpbmdEb3duID8gJ25vdycgOiAoam9iID8gJ2RvbmUnIDogJ3NraXAnKSB9LFxuICAgIHsgbGFiZWw6ICfjgrvjg4Pjgrfjg6fjg7Pjga7oqJjpjLLvvIhzdGF0dXM9ZW1lcmdlbmN577yJJywgbm90ZTogZW5kZWQgJiYgam9iPy5zZXNzaW9uX2lkID8gJ0RCIOOBuOS/neWtmOa4iOOBvycgOiAoc2h1dHRpbmdEb3duID8gJ+e1guS6huWHpueQhuOBruOBguOBqCcgOiAn6KiY6Yyy44Gq44GXJyksIHN0YXRlOiBlbmRlZCAmJiBqb2I/LnNlc3Npb25faWQgPyAnZG9uZScgOiAoc2h1dHRpbmdEb3duID8gJ3dhaXQnIDogJ3NraXAnKSB9LFxuICBdO1xuICBjb25zdCBtYXJrID0gc3QgPT4gc3QgPT09ICdkb25lJyA/IFsn4pyTJywgJyM1NGJjNTQnXSA6IHN0ID09PSAnbm93JyA/IFsn4p+zJywgJyM1YWFjZGMnXSA6IHN0ID09PSAnc2tpcCcgPyBbJ+KAlCcsIElOS19NVVRFXSA6IFsn4oCmJywgSU5LX01VVEVdO1xuXG4gIGFzeW5jIGZ1bmN0aW9uIGhhbmRsZVJlc2V0KCkge1xuICAgIC8vIOe1guS6huWHpueQhuS4reOBryA0MDnjgIHjgrnjgqTjg4Pjg4HjgYzmirzjgZXjgozjgZ/jgb7jgb7jgarjgokgNDIz77yI44Gp44Gh44KJ44KC44CM5qyh44Gr44GZ44KL44GT44Go44CN44Gk44GN44GnIGFwaUZldGNoIOOBjOihqOekuuOBmeOCi++8iVxuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2RyaXZlL3Jlc2V0LWVtZXJnZW5jeScpO1xuICAgIGlmIChyKSB7XG4gICAgICB3aW5kb3cuc2hvd1RvYXN0KCfpnZ7luLjlgZzmraLjgpLop6PpmaTjgZfjgb7jgZfjgZ8nLCAnc3VjY2VzcycpO1xuICAgICAgc2V0TmF2KCdpbml0Jyk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsIGdhcDogMjQgfX0+XG4gICAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICAgIGJvcmRlcjogJzNweCBzb2xpZCAjOTQzMDMwJywgYmFja2dyb3VuZDogJyMyYTEyMTInLFxuICAgICAgICBwYWRkaW5nOiAnMjRweCA0MHB4JywgYm9yZGVyUmFkaXVzOiA4LFxuICAgICAgICB0ZXh0QWxpZ246ICdjZW50ZXInLCB0cmFuc2Zvcm06ICdyb3RhdGUoLTAuNmRlZyknLFxuICAgICAgICBib3hTaGFkb3c6ICc0cHggNHB4IDAgcmdiYSgwLDAsMCwwLjUpJyxcbiAgICAgIH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAzOCwgZm9udFdlaWdodDogODAwLCBjb2xvcjogJyNlMDUwNTAnLCBsZXR0ZXJTcGFjaW5nOiAxIH19PlxuICAgICAgICAgIEVNRVJHRU5DWVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTYsIGNvbG9yOiAnI2M4NzA3MCcsIG1hcmdpblRvcDogNCB9fT5cbiAgICAgICAgICB7Y2F1c2VMaW5lfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8Qm94IHN0eWxlPXt7IHdpZHRoOiA2MDAsIHBhZGRpbmc6IDE4IH19PlxuICAgICAgICA8SDIgc3ViPXtzaHV0dGluZ0Rvd24gPyAn5YGc5q2i44Gu5rWB44KM44Go57WC5LqG5Yem55CG44Gu6YCU5Lit44Gn44GZ44CC57WC44KP44KL44Go6Kej6Zmk44Gn44GN44G+44GZJyA6ICflgZzmraLjgrfjg7zjgrHjg7PjgrnjgYzlrozkuobjgZfjgb7jgZfjgZ8nfT7lgZzmraLjgrfjg7zjgrHjg7Pjgrnjga7oqJjpjLI8L0gyPlxuICAgICAgICB7U1RPUF9MT0cubWFwKCh7IGxhYmVsLCBub3RlLCBzdGF0ZSB9KSA9PiB7XG4gICAgICAgICAgY29uc3QgW20sIGNdID0gbWFyayhzdGF0ZSk7XG4gICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgIDxkaXYga2V5PXtsYWJlbH0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxMCxcbiAgICAgICAgICAgICAgcGFkZGluZzogJzZweCAwJywgZm9udFNpemU6IDE0LFxuICAgICAgICAgICAgfX0+XG4gICAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGNvbG9yOiBjLCBmb250V2VpZ2h0OiA3MDAsIHdpZHRoOiAxNiwgdGV4dEFsaWduOiAnY2VudGVyJyB9fT57bX08L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGZsZXg6IDEgfX0+e2xhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gc3R5bGU9e3sgZm9udFNpemU6IDExLCBmb250RmFtaWx5OiAnaW5oZXJpdCcsIGNvbG9yOiBJTktfU09GVCB9fT57bm90ZX08L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICApO1xuICAgICAgICB9KX1cbiAgICAgIDwvQm94PlxuXG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxNCB9fT5cbiAgICAgICAgPEJ0biBiaWcgb25DbGljaz17KCkgPT4gc2V0TmF2KCdsb2dzJyl9PuODreOCsOOCkueiuuiqjTwvQnRuPlxuICAgICAgICA8QnRuIHByaW1hcnkgYmlnIGRpc2FibGVkPXtzaHV0dGluZ0Rvd259IG9uQ2xpY2s9e3NodXR0aW5nRG93biA/IHVuZGVmaW5lZCA6IGhhbmRsZVJlc2V0fT5cbiAgICAgICAgICDpnZ7luLjlgZzmraLjgpLop6PpmaTjgZnjgotcbiAgICAgICAgPC9CdG4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxOb3RlIHN0eWxlPXt7IHdpZHRoOiA2MDAgfX0+XG4gICAgICAgIOino+mZpOOBmeOCi+OBqOW+heapn+OBq+aIu+OCiuOBvuOBmeOAgueJqeeQhuOBrumdnuW4uOWBnOatouOCueOCpOODg+ODgeOBjOaKvOOBleOCjOOBn+OBvuOBvuOBruOBqOOBjeOBr+ino+mZpOOBp+OBjeOBvuOBm+OCk++8iOOCueOCpOODg+ODgeOCkuaIu+OBl+OBpuOBi+OCieaKvOOBl+OBpuOBj+OBoOOBleOBhO+8ieOAglxuICAgICAgICB7am9iPy5icmFrZV9rZXB0XG4gICAgICAgICAgPyAn6K2m5ZGKOiDlgZzou4rjgpLnorroqo3jgafjgY3jgarjgYvjgaPjgZ/jgZ/jgoHjgIHjg5bjg6zjg7zjgq3jgpLmnIDlpKfplovluqbjgafouI/jgpPjgaDjgb7jgb7ntYLjgYjjgabjgYTjgb7jgZnvvIjjgrXjg7zjg5wgT04g44Gu44G+44G+44O75Y6f54K55b6p5biw44GoIElHTi1PRkYg44Gv44GX44Gm44GE44G+44Gb44KT77yJ44CC6LuK44KS5q2i44KB44Gf54q25oWL44KS5L+d44Gh44CB6LuK44Go44Oa44OA44Or44Gu54q25oWL44KS56K66KqN44GX44Gm44GP44Gg44GV44GE44CCJ1xuICAgICAgICAgIDogIWpvYlxuICAgICAgICAgID8gJ+Wun+ihjOS4reOBruOCuOODp+ODluOBr+OBguOCiuOBvuOBm+OCk+OBp+OBl+OBn+OAgidcbiAgICAgICAgICA6ICfotbDooYzjgZfjgabjgYTjgZ/jgrjjg6fjg5bjga/jgIHlgZzou4rjgZfjgaYgTiDihpIg44K544K/44O844OIIDEwIOenku+8iElHTi1PRkbvvInihpIg5Y6f54K55b6p5biw44G+44Gn6YCy44KB44Gm44GE44G+44GZ44CCJ31cbiAgICAgIDwvTm90ZT5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIOaTjeS9nOaoqeOBrumBuOaKnu+8iOi1t+WLleebtOW+jOODu+iqreOBv+ebtOOBl+W+jOOBq+WHuuOBme+8ieKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8g5pON5L2c44GvIDEg44Km44Kj44Oz44OJ44Km44Gg44GR44CC5L2/55So5Lit44Gq44KJ44CM5pON5L2c44CN44Gv5oq844Gb44Gq44GE44CC6Zay6Kan44Gv44GE44GP44Gk44Gn44KCXG5mdW5jdGlvbiBDb250cm9sQ2hvb3NlclNjcmVlbih7IGhlbGQsIG9uT3BlcmF0ZSwgb25WaWV3IH0pIHtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsIGdhcDogMjggfX0+XG4gICAgICA8ZGl2IHN0eWxlPXt7IHRleHRBbGlnbjogJ2NlbnRlcicgfX0+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDQwLCBmb250V2VpZ2h0OiA4MDAsIGxldHRlclNwYWNpbmc6IDEgfX0+PHNwYW4gc3R5bGU9e3sgZm9udFNpemU6IDIyIH19Pu++iO++nTDns7s8L3NwYW4+IOOBguOBvjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAyNCwgYWxpZ25JdGVtczogJ2NlbnRlcicgfX0+XG4gICAgICAgIDxCdG4gcHJpbWFyeSBiaWcgZGlzYWJsZWQ9e2hlbGR9IG9uQ2xpY2s9e29uT3BlcmF0ZX0+5pON5L2cPC9CdG4+XG4gICAgICAgIDxCdG4gYmlnIG9uQ2xpY2s9e29uVmlld30+6Zay6KanPC9CdG4+XG4gICAgICA8L2Rpdj5cbiAgICAgIHtoZWxkICYmIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDE2LCBjb2xvcjogSU5LX1NPRlQgfX0+5L2/55So5LitPC9kaXY+fVxuICAgIDwvZGl2PlxuICApO1xufVxuXG5PYmplY3QuYXNzaWduKHdpbmRvdywge1xuICBDb250cm9sQ2hvb3NlclNjcmVlbixcbiAgQm9vdGluZ1NjcmVlbixcbiAgRXJyb3JTY3JlZW4sXG4gIEFjUG93ZXJMb3NzU2NyZWVuLFxuICBFbWVyZ2VuY3lSZXNldFNjcmVlbixcbn0pO1xuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7OzswQkFDQSx1S0FBQUEsQ0FBQSxFQUFBQyxDQUFBLEVBQUFDLENBQUEsd0JBQUFDLE1BQUEsR0FBQUEsTUFBQSxPQUFBQyxDQUFBLEdBQUFGLENBQUEsQ0FBQUcsUUFBQSxrQkFBQUMsQ0FBQSxHQUFBSixDQUFBLENBQUFLLFdBQUEsOEJBQUFDLEVBQUFOLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsUUFBQUMsQ0FBQSxHQUFBTCxDQUFBLElBQUFBLENBQUEsQ0FBQU0sU0FBQSxZQUFBQyxTQUFBLEdBQUFQLENBQUEsR0FBQU8sU0FBQSxFQUFBQyxDQUFBLEdBQUFDLE1BQUEsQ0FBQUMsTUFBQSxDQUFBTCxDQUFBLENBQUFDLFNBQUEsVUFBQUssbUJBQUEsQ0FBQUgsQ0FBQSx1QkFBQVYsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsUUFBQUUsQ0FBQSxFQUFBQyxDQUFBLEVBQUFHLENBQUEsRUFBQUksQ0FBQSxNQUFBQyxDQUFBLEdBQUFYLENBQUEsUUFBQVksQ0FBQSxPQUFBQyxDQUFBLEtBQUFGLENBQUEsS0FBQWIsQ0FBQSxLQUFBZ0IsQ0FBQSxFQUFBcEIsQ0FBQSxFQUFBcUIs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
