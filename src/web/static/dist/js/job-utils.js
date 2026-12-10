// 自動生成: js/job-utils.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
// ── ジョブまわりの共通部品（段5） ───────────────────────────────
// ・describeApiError: API の 409/422/423/503 などの detail を「何が起きたか・次に何をするか」にする
// ・EXIT_CODE_INFO / describeJobResult: ランナーの終了コードの意味（src/robot/README.md の表）
// ・useDriveLogLines: GET /api/v1/drive/log（進行のメッセージ）を 1 秒ごとに取る
// ・useLastJob: 実行中のジョブが終わったあとの最後のジョブ（GET /api/v1/drive/status の last_job）
// ・deriveStages / StageRail: 学習運転の段階表示（手順2: ペダル探索・低速の保持・停止手前・コーストダウン・G ランプ・遅れの測定・モデル作成・チェック）
// ・JobResultBanner: 終わったジョブの結果（終了コードの意味・理由・次の操作）

// ── API エラー → 「何が起きたか」「次にすること」 ───────────────────────────
function normalizeDetail(detail, fallback) {
  var _detail$message;
  if (detail == null || detail === '') return fallback || '';
  if (typeof detail === 'string') return detail;
  // FastAPI の入力検証（422）は [{loc, msg}] の配列
  if (Array.isArray(detail)) {
    return detail.map(function (d) {
      if (d && _typeof(d) === 'object') {
        var _d$msg, _d$msg2;
        var loc = Array.isArray(d.loc) ? d.loc.filter(function (x) {
          return x !== 'body';
        }).join('.') : '';
        return loc ? "".concat(loc, ": ").concat((_d$msg = d.msg) !== null && _d$msg !== void 0 ? _d$msg : '') : String((_d$msg2 = d.msg) !== null && _d$msg2 !== void 0 ? _d$msg2 : '');
      }
      return String(d);
    }).join(' / ');
  }
  if (_typeof(detail) === 'object') return (_detail$message = detail.message) !== null && _detail$message !== void 0 ? _detail$message : JSON.stringify(detail);
  return String(detail);
}

// 車両プロファイルの 422 の文に出る内部キー名を、画面のラベルへ直す
var PROFILE_KEY_LABELS = [['min_accel_opening_pct', 'アクセル min'], ['max_accel_opening_pct', 'アクセル max'], ['min_brake_opening_pct', 'ブレーキ min'], ['max_brake_opening_pct', 'ブレーキ max'], ['max_speed_kmh', '最高速'], ['max_decel_g', '最大減速G'], ['stop_deviation_threshold_kmh', '異常停止の偏差しきい値'], ['stop_deviation_duration_s', 'しきい値が続いたら停止'], ['test_mass_kg', '試験質量'], ['road_load_a0_n', '走行抵抗 a0'], ['road_load_a1_n_per_kmh', '走行抵抗 a1'], ['road_load_a2_n_per_kmh2', '走行抵抗 a2']];
function translateProfileKeys(text) {
  var t = String(text);
  var _iterator = _createForOfIteratorHelper(PROFILE_KEY_LABELS),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _slicedToArray(_step.value, 2),
        k = _step$value[0],
        label = _step$value[1];
      t = t.split("vehicle.".concat(k)).join(label).split(k).join(label);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return t;
}
function describeApiError(status, detail, statusText) {
  var text = normalizeDetail(detail, statusText);
  if (status === 422) text = translateProfileKeys(text);
  var next = '';
  switch (status) {
    case 409:
      if (/初期化が済んでいません/.test(text)) next = '「初期化」ページで「初期化を実行」を押し、終わってから、もう一度操作してください。';else if (/車が選ばれて/.test(text)) next = '「車両プロファイル」で車を選んでから、もう一度操作してください。';else if (/非常停止/.test(text)) next = '非常停止を解除してから（非常停止の画面の解除ボタン）、もう一度操作してください。';else if (/実行中|終了処理中/.test(text)) next = '実行中のジョブが終わるまで待つか、停止してから、もう一度操作してください。';else if (/既にあります|同じ名前|重複/.test(text)) next = '別の名前（ID）にしてください。';else if (/初期化/.test(text)) next = '進行のメッセージ（ログ）で原因を確認し、通信やペダルの接続を見てからやり直してください。';else next = '今の状態を確認してから、もう一度操作してください。';
      break;
    case 422:
      next = '入力した値を直して、もう一度保存してください（理由は上のとおりです）。何も保存されていません。';
      break;
    case 423:
      next = '操作エリアの非常停止スイッチが押されたままです。スイッチを戻してから、もう一度解除してください。';
      break;
    case 503:
      next = 'データベース（PostgreSQL）やランナーを使えません。記録できないまま走らせないため、開始を止めています。サーバーの状態を確認してください。';
      break;
    case 501:
      next = 'この機能は準備中です（次の段で実装します）。';
      break;
    case 404:
      next = '一覧を開き直して、対象が残っているか確認してください。';
      break;
    default:
      next = status >= 500 ? 'サーバーのログを確認してください。直らなければサーバーを再起動してください。' : '';
  }
  return {
    what: text || "\u30A8\u30E9\u30FC ".concat(status),
    next: next
  };
}
window.describeApiError = describeApiError;

// ── 終了コードの意味（ランナー。src/robot/README.md「終了コード」） ─────────────
var EXIT_CODE_INFO = {
  0: {
    label: '成功',
    level: 'ok',
    next: ''
  },
  2: {
    label: '設定エラー',
    level: 'ng',
    what: '車両の設定が実行条件を満たしていません。',
    next: '「車両プロファイル」で値を確認して直してから、やり直してください。'
  },
  3: {
    label: '未実装の手順',
    level: 'ng',
    what: '未実装の手順に到達しました。',
    next: 'サーバーを管理している人に連絡してください。'
  },
  4: {
    label: '初期化エラー',
    level: 'ng',
    what: '初期化（通信確認・アラームリセット・サーボON・原点復帰）で失敗しました。',
    next: 'ペダルのアクチュエータと CAN の接続・電源を確認し、「初期化」画面からやり直してください。'
  },
  5: {
    label: '走行エラー',
    level: 'ng',
    what: '走行中にエラーで止まりました。ペダルは原点へ戻っています。',
    next: '進行のメッセージ（ログ）で原因を確認してから、やり直してください。'
  },
  6: {
    label: 'モデル作成エラー',
    level: 'ng',
    what: '学習データからのモデル作成に失敗しました。',
    next: '進行のメッセージ（ログ）で原因を確認し、学習運転をやり直してください。'
  },
  7: {
    label: '走行前チェックエラー',
    level: 'ng',
    what: '走行前チェック（ペダル・車速の確認）に通りませんでした。',
    next: 'ペダルの取り付けと車速信号を確認し、やり直してください。'
  },
  8: {
    label: '学習結果チェック NG',
    level: 'ng',
    what: '学習結果のチェックが NG でした。車両 yaml は書き換えていません（学習前の状態のままです）。',
    next: '理由を確認し、「やり直す」で学習運転をもう一度走らせてください。'
  },
  130: {
    label: '中止（SIGINT）',
    level: 'warn',
    what: '利用者の操作で中止しました。終了処理（原点復帰など）は済んでいます。',
    next: '続けるには、もう一度始めてください。'
  },
  143: {
    label: '中止（SIGTERM）',
    level: 'warn',
    what: 'サーバー側の指示で中止しました。終了処理は済んでいます。',
    next: '続けるには、もう一度始めてください。'
  }
};
window.EXIT_CODE_INFO = EXIT_CODE_INFO;
var JOB_KIND_LABEL = {
  learning: '学習運転',
  mode_drive: '自動運転',
  schedule: 'スケジュール走行',
  interactive: '対話操作',
  init_only: '初期化',
  ign_off: 'IGN-OFF'
};
window.JOB_KIND_LABEL = JOB_KIND_LABEL;

// 終わったジョブ（last_job）→ {level: ok|warn|ng, title, what, next, reason}
function describeJobResult(job) {
  var _ref, _job$exit_code, _job$result, _JOB_KIND_LABEL$job$k, _job$result$error, _job$result2;
  if (!job) return null;
  var code = (_ref = (_job$exit_code = job.exit_code) !== null && _job$exit_code !== void 0 ? _job$exit_code : (_job$result = job.result) === null || _job$result === void 0 ? void 0 : _job$result.exit_code) !== null && _ref !== void 0 ? _ref : null;
  var info = code != null ? EXIT_CODE_INFO[code] : null;
  var kind = (_JOB_KIND_LABEL$job$k = JOB_KIND_LABEL[job.kind]) !== null && _JOB_KIND_LABEL$job$k !== void 0 ? _JOB_KIND_LABEL$job$k : job.kind;
  var reason = (_job$result$error = (_job$result2 = job.result) === null || _job$result2 === void 0 ? void 0 : _job$result2.error) !== null && _job$result$error !== void 0 ? _job$result$error : null;
  if (job.emergency) {
    return {
      level: 'ng',
      title: "".concat(kind, ": \u975E\u5E38\u505C\u6B62\u3067\u6B62\u307E\u308A\u307E\u3057\u305F"),
      what: job.brake_kept ? '非常停止が押されましたが、停車を確認できませんでした。ブレーキを最大開度で踏んだまま終えています（サーボ ON のまま。原点復帰・IGN-OFF はしていません）。' : '非常停止が押されたため止まりました。減速して停車 → N → スタート 10 秒（IGN-OFF）→ 原点復帰の流れは済んでいます。',
      next: '非常停止を解除してから、もう一度始めてください。',
      reason: reason,
      code: code
    };
  }
  if (code === 0) {
    return {
      level: 'ok',
      title: "".concat(kind, ": \u5B8C\u4E86\u3057\u307E\u3057\u305F"),
      what: '',
      next: '',
      reason: null,
      code: code
    };
  }
  if (info) {
    return {
      level: info.level,
      title: "".concat(kind, ": ").concat(info.label, "\uFF08\u7D42\u4E86\u30B3\u30FC\u30C9 ").concat(code, "\uFF09"),
      what: info.what,
      next: info.next,
      reason: reason,
      code: code
    };
  }
  return {
    level: 'ng',
    title: "".concat(kind, ": \u7D42\u4E86\u30B3\u30FC\u30C9 ").concat(code !== null && code !== void 0 ? code : '不明'),
    what: '想定外の終了コードで終わりました。',
    next: '進行のメッセージ（ログ）を確認してください。',
    reason: reason,
    code: code
  };
}
window.describeJobResult = describeJobResult;
var LEVEL_TINT = {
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

// 走行・学習がエラー・中断で終わって車が Ready のまま残ったときの注意と、IGN-OFF だけを押すジョブ（手順 25）のボタン（D-15b）。
// job.needs_ign_off（サーバーが、手順 21・22・24 を始めたのに手順 25 まで行かなかったジョブに付ける）のときだけ出す。
function IgnOffNotice(_ref2) {
  var job = _ref2.job,
    _ref2$compact = _ref2.compact,
    compact = _ref2$compact === void 0 ? false : _ref2$compact;
  var _React = React,
    useContext = _React.useContext,
    useState = _React.useState;
  var _useContext = useContext(window.AppContext),
    apiFetch = _useContext.apiFetch;
  var _window = window,
    INK = _window.INK,
    INK_SOFT = _window.INK_SOFT,
    Btn = _window.Btn;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    busy = _useState2[0],
    setBusy = _useState2[1];
  if (!(job !== null && job !== void 0 && job.needs_ign_off)) return null;
  function ignOff() {
    return _ignOff.apply(this, arguments);
  }
  function _ignOff() {
    _ignOff = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            setBusy(true);
            _context.n = 1;
            return apiFetch('POST', '/api/v1/drive/ign-off');
          case 1:
            r = _context.v;
            setBusy(false);
            if (r) window.showToast('IGN-OFF のジョブを始めました', 'success');
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }));
    return _ignOff.apply(this, arguments);
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1.3px solid #b89030',
      background: '#221c08',
      borderRadius: 4,
      padding: compact ? '4px 10px' : '6px 12px',
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 12.5,
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#f0c84a',
      fontWeight: 700
    }
  }, "\u8ECA\u306F Ready \u306E\u307E\u307E"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: INK
    }
  }, "\u8ECA\u306F Ready \u306E\u307E\u307E\u3067\u3059\u3002\u6B21\u306E\u8D70\u884C\u306E\u524D\u306B IGN-OFF \u306B\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u4E0B\u306E\u30DC\u30BF\u30F3\uFF09\u3002"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: INK_SOFT
    }
  }, "\u8ECA\u304C\u6B62\u307E\u3063\u3066\u3044\u308B\u3053\u3068\u3092\u78BA\u304B\u3081\u3066\u304B\u3089\u62BC\u3057\u307E\u3059\uFF08\u52D5\u3044\u3066\u3044\u308C\u3070\u62BC\u3057\u307E\u305B\u3093\uFF09\u3002")), /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    disabled: busy,
    onClick: ignOff
  }, "IGN-OFF \u306B\u3059\u308B"));
}
window.IgnOffNotice = IgnOffNotice;

// 終わったジョブの結果の帯。onRetry があれば「やり直す」ボタンを出す。
function JobResultBanner(_ref3) {
  var _ref4, _job$exit_code2, _job$result3, _LEVEL_TINT$r$level;
  var job = _ref3.job,
    onRetry = _ref3.onRetry,
    onDismiss = _ref3.onDismiss,
    onLogs = _ref3.onLogs,
    _ref3$compact = _ref3.compact,
    compact = _ref3$compact === void 0 ? false : _ref3$compact;
  var _window2 = window,
    INK = _window2.INK,
    INK_SOFT = _window2.INK_SOFT,
    INK_MUTE = _window2.INK_MUTE,
    Btn = _window2.Btn;
  var r = describeJobResult(job);
  if (!r) return null;
  // 自分で止めたとき（非常停止ではなく、終了コード 130・143 または stop_requested）は帯を出さない。IgnOffNotice は出す
  var code = (_ref4 = (_job$exit_code2 = job.exit_code) !== null && _job$exit_code2 !== void 0 ? _job$exit_code2 : (_job$result3 = job.result) === null || _job$result3 === void 0 ? void 0 : _job$result3.exit_code) !== null && _ref4 !== void 0 ? _ref4 : null;
  var userStopped = !job.emergency && (code === 130 || code === 143 || job.stop_requested);
  if (userStopped) return /*#__PURE__*/React.createElement(IgnOffNotice, {
    job: job,
    compact: compact
  });
  var t = (_LEVEL_TINT$r$level = LEVEL_TINT[r.level]) !== null && _LEVEL_TINT$r$level !== void 0 ? _LEVEL_TINT$r$level : LEVEL_TINT.ng;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1.3px solid ".concat(t.border),
      background: t.bg,
      borderRadius: 4,
      padding: compact ? '4px 10px' : '6px 12px',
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
  }, r.title), r.what && /*#__PURE__*/React.createElement("div", {
    style: {
      color: INK
    }
  }, r.what), r.reason && r.level !== 'ok' && /*#__PURE__*/React.createElement("pre", {
    style: {
      margin: '3px 0',
      padding: '3px 6px',
      maxHeight: 70,
      overflow: 'auto',
      whiteSpace: 'pre-wrap',
      wordBreak: 'break-all',
      background: 'rgba(0,0,0,0.25)',
      color: INK_SOFT,
      fontSize: 11.5,
      fontFamily: 'ui-monospace, Menlo, Consolas, monospace'
    }
  }, r.reason), r.next && /*#__PURE__*/React.createElement("div", {
    style: {
      color: INK_SOFT
    }
  }, "\u6B21\u306B\u3059\u308B\u3053\u3068: ", r.next)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexShrink: 0
    }
  }, onRetry && r.level !== 'ok' && /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    onClick: onRetry
  }, "\u3084\u308A\u76F4\u3059"), onLogs && /*#__PURE__*/React.createElement(Btn, {
    onClick: onLogs
  }, "\u30ED\u30B0\u3078"), onDismiss && /*#__PURE__*/React.createElement(Btn, {
    ghost: true,
    onClick: onDismiss
  }, "\u9589\u3058\u308B"))), /*#__PURE__*/React.createElement(IgnOffNotice, {
    job: job,
    compact: compact
  }));
}
window.JobResultBanner = JobResultBanner;

// ── 進行のメッセージ（GET /api/v1/drive/log）を 1 秒ごとに取る ──────────────────
function useDriveLogLines() {
  var maxKeep = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 500;
  var _React2 = React,
    useState = _React2.useState,
    useEffect = _React2.useEffect,
    useRef = _React2.useRef;
  var _useState3 = useState([]),
    _useState4 = _slicedToArray(_useState3, 2),
    lines = _useState4[0],
    setLines = _useState4[1];
  var lastSeqRef = useRef(0);
  useEffect(function () {
    var alive = true;
    var timer = null;
    function poll() {
      return _poll.apply(this, arguments);
    }
    function _poll() {
      _poll = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var q, res, j, _t;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              _context2.p = 0;
              q = lastSeqRef.current > 0 ? "?after=".concat(lastSeqRef.current) : '';
              _context2.n = 1;
              return fetch("/api/v1/drive/log".concat(q));
            case 1:
              res = _context2.v;
              if (!(res.ok && alive)) {
                _context2.n = 3;
                break;
              }
              _context2.n = 2;
              return res.json();
            case 2:
              j = _context2.v;
              if (j.last_seq < lastSeqRef.current) {
                lastSeqRef.current = 0; // サーバー再起動などで連番が巻き戻った: 取り直す
                setLines([]);
              } else {
                if (j.lines.length > 0) setLines(function (prev) {
                  return prev.concat(j.lines).slice(-maxKeep);
                });
                lastSeqRef.current = j.last_seq;
              }
            case 3:
              _context2.n = 5;
              break;
            case 4:
              _context2.p = 4;
              _t = _context2.v;
            case 5:
              if (alive) timer = setTimeout(poll, 1000);
            case 6:
              return _context2.a(2);
          }
        }, _callee2, null, [[0, 4]]);
      }));
      return _poll.apply(this, arguments);
    }
    poll();
    return function () {
      alive = false;
      if (timer) clearTimeout(timer);
    };
  }, []);
  return lines;
}
window.useDriveLogLines = useDriveLogLines;

// ── 最後のジョブ（実行中のジョブが終わったあとの結果） ─────────────────────────
// WebSocket の job は終わると null になる。終わった結果は GET /drive/status の last_job にある。
function useLastJob(liveJob) {
  var _liveJob$job_id;
  var _React3 = React,
    useState = _React3.useState,
    useEffect = _React3.useEffect,
    useRef = _React3.useRef;
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    lastJob = _useState6[0],
    setLastJob = _useState6[1];
  var prevIdRef = useRef(null);
  function load() {
    return _load.apply(this, arguments);
  }
  function _load() {
    _load = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var res, _j$last_job, j, _t2;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            _context3.p = 0;
            _context3.n = 1;
            return fetch('/api/v1/drive/status');
          case 1:
            res = _context3.v;
            if (!res.ok) {
              _context3.n = 3;
              break;
            }
            _context3.n = 2;
            return res.json();
          case 2:
            j = _context3.v;
            setLastJob((_j$last_job = j.last_job) !== null && _j$last_job !== void 0 ? _j$last_job : null);
            return _context3.a(2, j);
          case 3:
            _context3.n = 5;
            break;
          case 4:
            _context3.p = 4;
            _t2 = _context3.v;
          case 5:
            return _context3.a(2, null);
        }
      }, _callee3, null, [[0, 4]]);
    }));
    return _load.apply(this, arguments);
  }
  useEffect(function () {
    load();
  }, []);
  var liveId = (_liveJob$job_id = liveJob === null || liveJob === void 0 ? void 0 : liveJob.job_id) !== null && _liveJob$job_id !== void 0 ? _liveJob$job_id : null;
  useEffect(function () {
    // 実行中 → 終了（job が null になった）瞬間に、結果を取りに行く（終了処理の書き込みを待って 2 回）
    if (prevIdRef.current && !liveId) {
      load();
      var t1 = setTimeout(load, 800);
      var t2 = setTimeout(load, 2500);
      prevIdRef.current = liveId;
      return function () {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
    prevIdRef.current = liveId;
  }, [liveId]);
  return lastJob;
}
window.useLastJob = useLastJob;

// ── 学習運転の段階表示 ───────────────────────────────────────────
// 手順2（full）の段階: 準備 → ペダル探索(2-0) → 低速の保持(4 点) → 停止手前の測定 → コーストダウン → G ランプ走行 → 遅れの測定(2-1) → モデル作成(2-2) → 学習結果チェック
// ジョブの phase・step と、走行ログの section（PEDAL_SEARCH など）・phase（LOW_HOLD・HOLD_STEP）・pattern（COAST_DOWN）から決める。
// 停止手前・遅れの測定・G ランプは pattern が同じ G_RAMP なので、パターン開始のメッセージ（"── パターン n/N: …"）でも見分ける。
// モデル作成・チェックは走行ログの行が無いので、進行のメッセージ（"2-2." の行・チェック表の見出し）で見分ける。
var SECTION_LABEL = {
  PRE_DRIVE_CHECK: '走行前チェック',
  PEDAL_SEARCH: 'ペダル探索',
  PATTERN_DRIVE: 'G ランプ走行（パターン走行）',
  FEL_DRIVE: '学習用パターン走行（補正表）',
  MODE_DRIVE: 'モード走行',
  DECEL_TO_STOP: '停車まで減速',
  EXCITE: '加振走行'
};
window.SECTION_LABEL = SECTION_LABEL;
var PHASE_LABEL = {
  starting: 'ランナーを起動中',
  init: '初期化中（通信確認・サーボON・原点復帰）',
  prepare: '準備中（モード・モデルの読み込み）',
  pre_check: '走行前チェック中',
  step: '実行中',
  step_end: '手順の終わり',
  shutdown: '終了処理中（原点復帰・サーボOFF・切断）',
  ready: 'Ready にしています（ブレーキを踏んでスタート短押し）',
  d: 'D レンジに入れています',
  n: '終わりの操作（ブレーキを踏んで N）',
  done: '完了',
  interactive: 'コマンド待ち',
  emergency: '非常停止の流れ（減速して停車 → N → スタート 10 秒（IGN-OFF）→ 原点復帰）'
};
window.PHASE_LABEL = PHASE_LABEL;

// 非常停止の流れの今の段（state phase=emergency の stage）の呼び名
var EMERGENCY_STAGE_LABEL = {
  start: '異常の確認中',
  decel: '0.2G で停車させています',
  n_press: 'N を押して停車を確かめています',
  release: 'ブレーキを離しています',
  ign_off: 'スタートを押しました（IGN-OFF）',
  home: '原点復帰中',
  done: '流れは完了',
  brake_kept: '止まらず、ブレーキを最大開度で踏んだまま',
  buttons_unavailable: 'ボタンを押せません（停車保持のまま）',
  can_lost: 'CAN を読めず、ブレーキを刻んで踏んでいます',
  brake_fault: 'ブレーキ軸の異常: 原点復帰してスタートを押しています',
  accel_fault: 'アクセル軸の異常: アクセルを原点へ戻しています',
  error: '流れが途中で失敗しました（終了処理へ進みます）'
};
window.EMERGENCY_STAGE_LABEL = EMERGENCY_STAGE_LABEL;

// 状態の短い文（phase → 1 語。長い説明は PHASE_LABEL）
var PHASE_SHORT = {
  starting: '起動中',
  init: '初期化中',
  prepare: '準備中',
  pre_check: '走行前チェック中',
  step: '走行中',
  step_end: '手順終了',
  shutdown: '終了処理中',
  ready: 'Ready にしています',
  d: 'D に入れています',
  n: 'N に入れています',
  done: '完了',
  interactive: 'コマンド待ち'
};
window.PHASE_SHORT = PHASE_SHORT;

// 中断（stop_requested）後の停止の流れ。本当の非常停止（stop_requested でない）は今までどおり
function jobStoppingText(job) {
  if (!(job && job.phase === 'emergency' && job.stop_requested)) return null;
  return '停止中';
}
window.jobPhaseShort = function (job) {
  var _jobStoppingText, _PHASE_SHORT$job$phas;
  return (_jobStoppingText = jobStoppingText(job)) !== null && _jobStoppingText !== void 0 ? _jobStoppingText : (_PHASE_SHORT$job$phas = PHASE_SHORT[job === null || job === void 0 ? void 0 : job.phase]) !== null && _PHASE_SHORT$job$phas !== void 0 ? _PHASE_SHORT$job$phas : job === null || job === void 0 ? void 0 : job.phase;
};
window.jobPhaseLabel = function (job) {
  var _jobStoppingText2, _PHASE_LABEL$job$phas;
  return (_jobStoppingText2 = jobStoppingText(job)) !== null && _jobStoppingText2 !== void 0 ? _jobStoppingText2 : (_PHASE_LABEL$job$phas = PHASE_LABEL[job === null || job === void 0 ? void 0 : job.phase]) !== null && _PHASE_LABEL$job$phas !== void 0 ? _PHASE_LABEL$job$phas : job === null || job === void 0 ? void 0 : job.phase;
};
var STG_CHK = {
  key: 'chk',
  label: '走行前チェック',
  hint: '通信・車速 0・ブレーキ停止の確認',
  sections: ['PRE_DRIVE_CHECK']
};
var STG_RD = {
  key: 'rd',
  label: 'Ready・D',
  hint: 'ブレーキを踏んでスタート短押し → D',
  sections: [],
  marker: /\[学習\] Ready のため/
};
var STG_N = {
  key: 'n',
  label: 'N',
  hint: 'ブレーキを踏んで N（学習のあとの操作）',
  sections: [],
  marker: /\[学習\] 終わり/
};
var STG_OFF = {
  key: 'off',
  label: 'IGN-OFF',
  hint: '停車を確かめてスタート短押し',
  sections: []
};
var LEARNING_HEAD = [STG_CHK, STG_RD]; // 初期化（手順 1）は初期化ページだけ・21・22 は外した（D-15c、2026-11-16）
var LEARNING_TAIL = [STG_N, STG_OFF];

// 流れ（D-15c）: 走行前チェック → Ready・D → 学習 → N → IGN-OFF(25)。初期化は初期化ページで済ませておく
var LEARNING_STAGES = {
  full: [].concat(LEARNING_HEAD, [{
    key: 'pedal',
    label: 'ペダル探索',
    hint: '2-0 クリープ車速・停車保持の開度',
    sections: ['PEDAL_SEARCH'],
    marker: /2-0\./
  }, {
    key: 'hold',
    label: '低速の保持（4 点）',
    hint: '2-0 クリープより下の 4 点の車速を保つ',
    sections: [],
    phases: ['LOW_HOLD'],
    marker: /4 点の保持:/
  }, {
    key: 'approach',
    label: '停止手前の測定',
    hint: '2-1 一定 G で停車まで下りる',
    sections: ['PATTERN_DRIVE'],
    marker: /── パターン \d+\/\d+: 停止の手前の測定/
  }, {
    key: 'coast',
    label: 'コーストダウン',
    hint: '2-1 加速して惰行で減速',
    sections: [],
    patternRe: /COAST_DOWN/,
    marker: /── パターン \d+\/\d+: COAST_DOWN/
  }, {
    key: 'ramp',
    label: 'G ランプ走行',
    hint: '2-1 狙いの G で加速・減速',
    sections: [],
    marker: /── パターン \d+\/\d+: G ランプ/
  }, {
    key: 'lag',
    label: '遅れの測定',
    hint: '2-1 定速から開度をステップ → 緩減速で停車',
    sections: ['DECEL_TO_STOP'],
    phases: ['HOLD_STEP'],
    marker: /── パターン \d+\/\d+: 遅れの測定/
  }, {
    key: 'model',
    label: 'モデル作成',
    hint: '2-2 物理定数の推定・FF モデル（順モデル）',
    sections: [],
    marker: /2-2\./
  }, {
    key: 'check',
    label: '学習結果チェック',
    hint: '2-2 のチェック（NG なら yaml を書かない）',
    sections: [],
    marker: /id \| 名前 \| 判定|学習結果のチェック/
  }], LEARNING_TAIL),
  fel: [].concat(LEARNING_HEAD, [{
    key: 'fel',
    label: '学習用パターン走行',
    hint: 'FEL',
    sections: ['FEL_DRIVE']
  }, {
    key: 'save',
    label: '補正表の保存',
    hint: '今の pkl に補正表を付け直す',
    sections: [],
    after: true
  }], LEARNING_TAIL),
  hold: [].concat(LEARNING_HEAD, [{
    key: 'pedal',
    label: 'ペダル探索',
    hint: 'ペダル探索',
    sections: ['PEDAL_SEARCH']
  }, {
    key: 'hold',
    label: '保持の点を走る',
    hint: '4 点の保持',
    sections: ['PATTERN_DRIVE']
  }, {
    key: 'save',
    label: '別名で保存',
    hint: '今の pkl に保持の開度を付ける',
    sections: [],
    after: true
  }], LEARNING_TAIL),
  stop: [].concat(LEARNING_HEAD, [{
    key: 'stop',
    label: '停止の手前の測定',
    hint: '一定 G で停車まで 4 本',
    sections: ['PATTERN_DRIVE', 'DECEL_TO_STOP']
  }, {
    key: 'save',
    label: '別名で保存',
    hint: '停止側の表を作り直す',
    sections: [],
    after: true
  }], LEARNING_TAIL)
};
window.LEARNING_STAGES = LEARNING_STAGES;
var LEARNING_KIND_BY_STEPS = {
  '2,25': 'full',
  '12,25': 'fel',
  '13,25': 'hold',
  '14,25': 'stop',
  '1,2,25': 'full',
  '1,12,25': 'fel',
  '1,13,25': 'hold',
  '1,14,25': 'stop',
  // 旧（初期化を各ジョブで行っていた）
  '1,21,22,2,25': 'full',
  '1,21,22,12,25': 'fel',
  '1,21,22,13,25': 'hold',
  '1,21,22,14,25': 'stop',
  // 旧（21・22 を外す前）
  '1,2': 'full',
  '1,12': 'fel',
  '1,13': 'hold',
  '1,14': 'stop' // 旧（通しの流れの前）
};

// job（実行中 or 最後の）・メッセージの行 → {stages, current(index), state: running|ok|ng|stopped}
function deriveStages(kind, job, lines) {
  var _LEARNING_STAGES$kind, _job$sample$section, _job$sample, _job$sample$phase, _job$sample2, _job$sample$pattern, _job$sample3, _job$exit_code4, _job$result5;
  var defs = (_LEARNING_STAGES$kind = LEARNING_STAGES[kind]) !== null && _LEARNING_STAGES$kind !== void 0 ? _LEARNING_STAGES$kind : LEARNING_STAGES.full;
  if (!job) return {
    defs: defs,
    current: -1,
    state: 'idle'
  };
  var finished = job.phase === 'done' || job.ended_at != null || job.exit_code != null;
  var sec = (_job$sample$section = (_job$sample = job.sample) === null || _job$sample === void 0 ? void 0 : _job$sample.section) !== null && _job$sample$section !== void 0 ? _job$sample$section : null;
  var idx = 0;
  var at = function at(key) {
    return defs.findIndex(function (d) {
      return d.key === key;
    });
  };
  var bump = function bump(key) {
    var i = at(key);
    if (i >= 0) idx = Math.max(idx, i);
  };
  // 流れの段（手順番号・phase から）。走行前チェック → Ready・D → 学習 → N → 25
  if (job.phase === 'pre_check') bump('chk');
  if (job.phase === 'ready' || job.phase === 'd') bump('rd');
  var secIdx = sec ? defs.findIndex(function (d) {
    return d.sections.includes(sec);
  }) : -1;
  var phs = (_job$sample$phase = (_job$sample2 = job.sample) === null || _job$sample2 === void 0 ? void 0 : _job$sample2.phase) !== null && _job$sample$phase !== void 0 ? _job$sample$phase : null;
  var pat = (_job$sample$pattern = (_job$sample3 = job.sample) === null || _job$sample3 === void 0 ? void 0 : _job$sample3.pattern) !== null && _job$sample$pattern !== void 0 ? _job$sample$pattern : null;
  var phIdx = phs ? defs.findIndex(function (d) {
    var _d$phases;
    return (_d$phases = d.phases) === null || _d$phases === void 0 ? void 0 : _d$phases.includes(phs);
  }) : -1;
  var patIdx = pat ? defs.findIndex(function (d) {
    var _d$patternRe;
    return (_d$patternRe = d.patternRe) === null || _d$patternRe === void 0 ? void 0 : _d$patternRe.test(pat);
  }) : -1;
  if (job.step === 2 || job.step >= 12 && job.step <= 14) {
    // 段は進むだけで戻らない（section・phase・pattern のどれか進んだ方）
    idx = Math.max(idx, secIdx, phIdx, patIdx);
  }
  if (job.phase === 'n') bump('n');
  if (job.step === 25) bump('off');
  // 進行のメッセージ（このジョブの分だけ）
  var t0 = job.started_at ? Date.parse(job.started_at) - 5000 : 0;
  var mine = (lines || []).filter(function (l) {
    var t = Date.parse(l.time);
    return Number.isNaN(t) || t >= t0;
  });
  var _iterator2 = _createForOfIteratorHelper(mine),
    _step2;
  try {
    var _loop = function _loop() {
      var l = _step2.value;
      defs.forEach(function (d, i) {
        if (d.marker && d.marker.test(l.message)) idx = Math.max(idx, i);
      });
    };
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      _loop();
    }
    // 走行の手順が終わったあと（保存など）: 手順の走行ログが止まり、最後の段が「保存」なら進める
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  var last = defs.findIndex(function (d) {
    return d.after;
  }); // 「保存」の段（N の段はその後ろ）
  if (last >= 0 && mine.some(function (l) {
    return /保存しました|書き換えません|付けました|別名/.test(l.message);
  }) && idx >= last - 1) idx = Math.max(idx, last);
  var state = 'running';
  if (finished) {
    var _job$exit_code3, _job$result4;
    var code = (_job$exit_code3 = job.exit_code) !== null && _job$exit_code3 !== void 0 ? _job$exit_code3 : (_job$result4 = job.result) === null || _job$result4 === void 0 ? void 0 : _job$result4.exit_code;
    state = code === 0 ? 'ok' : code === 130 || code === 143 || job.stop_requested ? 'stopped' : 'ng';
  }
  // 手順2 でチェック NG（終了コード 8）→ 止まった段はチェック
  if (state === 'ng' && ((_job$exit_code4 = job.exit_code) !== null && _job$exit_code4 !== void 0 ? _job$exit_code4 : (_job$result5 = job.result) === null || _job$result5 === void 0 ? void 0 : _job$result5.exit_code) === 8) {
    var ci = defs.findIndex(function (d) {
      return d.key === 'check';
    });
    if (ci >= 0) idx = ci;
  }
  return {
    defs: defs,
    current: idx,
    state: state
  };
}
window.deriveStages = deriveStages;
window.learningKindOf = function (job) {
  var _LEARNING_KIND_BY_STE;
  return (_LEARNING_KIND_BY_STE = LEARNING_KIND_BY_STEPS[job === null || job === void 0 ? void 0 : job.steps]) !== null && _LEARNING_KIND_BY_STE !== void 0 ? _LEARNING_KIND_BY_STE : 'full';
};
function StageRail(_ref5) {
  var defs = _ref5.defs,
    current = _ref5.current,
    state = _ref5.state;
  var _window3 = window,
    INK = _window3.INK,
    INK_SOFT = _window3.INK_SOFT,
    INK_MUTE = _window3.INK_MUTE,
    HATCH = _window3.HATCH;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      alignItems: 'stretch',
      flexWrap: 'wrap'
    }
  }, defs.map(function (d, i) {
    var done = state === 'ok' || current >= 0 && i < current;
    var now = !done && i === current;
    var color = INK_MUTE,
      border = HATCH,
      bg = 'transparent',
      mark = "".concat(i + 1);
    if (done) {
      color = '#68d468';
      border = '#2a6c2a';
      bg = '#0e1e0e';
      mark = '✓';
    } else if (now && state === 'running') {
      color = '#78c8f0';
      border = '#3880b8';
      bg = '#0e1c2a';
      mark = '▶';
    } else if (now && state === 'ng') {
      color = '#f07070';
      border = '#943030';
      bg = '#220e0e';
      mark = '✗';
    } else if (now && state === 'stopped') {
      color = '#f0c84a';
      border = '#b89030';
      bg = '#221c08';
      mark = '■';
    }
    return /*#__PURE__*/React.createElement("div", {
      key: d.key,
      title: d.hint,
      style: {
        border: "1.2px solid ".concat(border),
        background: bg,
        color: color,
        borderRadius: 4,
        padding: '2px 8px',
        fontSize: 12,
        fontWeight: now ? 700 : 400,
        whiteSpace: 'nowrap'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        marginRight: 5
      }
    }, mark), d.label);
  }));
}
window.StageRail = StageRail;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl9zbGljZWRUb0FycmF5IiwiX2FycmF5V2l0aEhvbGVzIiwiX2l0ZXJhYmxlVG9BcnJheUxpbWl0IiwiX3Vuc3VwcG9ydGVkSXRlcmFibGVUb0FycmF5IiwiX25vbkl0ZXJhYmxlUmVzdCIsIm5leHQiLCJwdXNoIiwiQXJyYXkiLCJpc0FycmF5IiwiX2NyZWF0ZUZvck9mSXRlcmF0b3JIZWxwZXIiLCJfbiIsIkYiLCJzIiwiX2FycmF5TGlrZVRvQXJyYXkiLCJ0b1N0cmluZyIsInNsaWNlIiwiY29uc3RydWN0b3IiLCJuYW1lIiwiZnJvbSIsInRlc3QiLCJfdHlwZW9mIiwibm9ybWFsaXplRGV0YWlsIiwiZGV0YWlsIiwiZmFsbGJhY2siLCJfZGV0YWlsJG1lc3NhZ2UiLCJtYXAiLCJfZCRtc2ciLCJfZCRtc2cyIiwibG9jIiwiZmlsdGVyIiwieCIsImpvaW4iLCJjb25jYXQiLCJtc2ciLCJTdHJpbmciLCJtZXNzYWdlIiwiSlNPTiIsInN0cmluZ2lmeSIsIlBST0ZJTEVfS0VZX0xBQkVMUyIsInRyYW5zbGF0ZVByb2ZpbGVLZXlzIiwidGV4dCIsIl9pdGVyYXRvciIsIl9zdGVwIiwiX3N0ZXAkdmFsdWUiLCJrIiwibGFiZWwiLCJzcGxpdCIsImVyciIsImRlc2NyaWJlQXBpRXJyb3IiLCJzdGF0dXMiLCJzdGF0dXNUZXh0Iiwid2hhdCIsIndpbmRvdyIsIkVYSVRfQ09ERV9JTkZPIiwibGV2ZWwiLCJKT0JfS0lORF9MQUJFTCIsImxlYXJuaW5nIiwibW9kZV9kcml2ZSIsInNjaGVkdWxlIiwiaW50ZXJhY3RpdmUiLCJpbml0X29ubHkiLCJpZ25fb2ZmIiwiZGVzY3JpYmVKb2JSZXN1bHQiLCJqb2IiLCJfcmVmIiwiX2pvYiRleGl0X2NvZGUiLCJfam9iJHJlc3VsdCIsIl9KT0JfS0lORF9MQUJFTCRqb2IkayIsIl9qb2IkcmVzdWx0JGVycm9yIiwiX2pvYiRyZXN1bHQyIiwiY29kZSIsImV4aXRfY29kZSIsInJlc3VsdCIsImluZm8iLCJraW5kIiwicmVhc29uIiwiZXJyb3IiLCJlbWVyZ2VuY3kiLCJ0aXRsZSIsImJyYWtlX2tlcHQiLCJMRVZFTF9USU5UIiwib2siLCJmZyIsImJnIiwiYm9yZGVyIiwid2FybiIsIm5nIiwiSWduT2ZmTm90aWNlIiwiX3JlZjIiLCJfcmVmMiRjb21wYWN0IiwiY29tcGFjdCIsIl9SZWFjdCIsIlJlYWN0IiwidXNlQ29udGV4dCIsInVzZVN0YXRlIiwiX3VzZUNvbnRleHQiLCJBcHBDb250ZXh0IiwiYXBpRmV0Y2giLCJfd2luZG93IiwiSU5LIiwiSU5LX1NPRlQiLCJCdG4iLCJfdXNlU3RhdGUiLCJfdXNlU3RhdGUyIiwiYnVzeSIsInNldEJ1c3kiLCJuZWVkc19pZ25fb2ZmIiwiaWduT2ZmIiwiX2lnbk9mZiIsIl9jYWxsZWUiLCJfY29udGV4dCIsInNob3dUb2FzdCIsImNyZWF0ZUVsZW1lbnQiLCJzdHlsZSIsImJhY2tncm91bmQiLCJib3JkZXJSYWRpdXMiLCJwYWRkaW5nIiwiZGlzcGxheSIsImdhcCIsImFsaWduSXRlbXMiLCJmbGV4IiwiZm9udFNpemUiLCJsaW5lSGVpZ2h0IiwiY29sb3IiLCJmb250V2VpZ2h0IiwicHJpbWFyeSIsImRpc2FibGVkIiwib25DbGljayIsIkpvYlJlc3VsdEJhbm5lciIsIl9yZWYzIiwiX3JlZjQiLCJfam9iJGV4aXRfY29kZTIiLCJfam9iJHJlc3VsdDMiLCJfTEVWRUxfVElOVCRyJGxldmVsIiwib25SZXRyeSIsIm9uRGlzbWlzcyIsIm9uTG9ncyIsIl9yZWYzJGNvbXBhY3QiLCJfd2luZG93MiIsIklOS19NVVRFIiwidXNlclN0b3BwZWQiLCJzdG9wX3JlcXVlc3RlZCIsImZsZXhEaXJlY3Rpb24iLCJtaW5XaWR0aCIsIm1hcmdpbiIsIm1heEhlaWdodCIsIm92ZXJmbG93Iiwid2hpdGVTcGFjZSIsIndvcmRCcmVhayIsImZvbnRGYW1pbHkiLCJmbGV4U2hyaW5rIiwiZ2hvc3QiLCJ1c2VEcml2ZUxvZ0xpbmVzIiwibWF4S2VlcCIsInVuZGVmaW5lZCIsIl9SZWFjdDIiLCJ1c2VFZmZlY3QiLCJ1c2VSZWYiLCJfdXNlU3RhdGUzIiwiX3VzZVN0YXRlNCIsImxpbmVzIiwic2V0TGluZXMiLCJsYXN0U2VxUmVmIiwiYWxpdmUiLCJ0aW1lciIsInBvbGwiLCJfcG9sbCIsIl9jYWxsZWUyIiwicSIsInJlcyIsImoiLCJfdCIsIl9jb250ZXh0MiIsImN1cnJlbnQiLCJmZXRjaCIsImpzb24iLCJsYXN0X3NlcSIsInByZXYiLCJzZXRUaW1lb3V0IiwiY2xlYXJUaW1lb3V0IiwidXNlTGFzdEpvYiIsImxpdmVKb2IiLCJfbGl2ZUpvYiRqb2JfaWQiLCJfUmVhY3QzIiwiX3VzZVN0YXRlNSIsIl91c2VTdGF0ZTYiLCJsYXN0Sm9iIiwic2V0TGFzdEpvYiIsInByZXZJZFJlZiIsImxvYWQiLCJfbG9hZCIsIl9jYWxsZWUzIiwiX2okbGFzdF9qb2IiLCJfdDIiLCJfY29udGV4dDMiLCJsYXN0X2pvYiIsImxpdmVJZCIsImpvYl9pZCIsInQxIiwidDIiLCJTRUNUSU9OX0xBQkVMIiwiUFJFX0RSSVZFX0NIRUNLIiwiUEVEQUxfU0VBUkNIIiwiUEFUVEVSTl9EUklWRSIsIkZFTF9EUklWRSIsIk1PREVfRFJJVkUiLCJERUNFTF9UT19TVE9QIiwiRVhDSVRFIiwiUEhBU0VfTEFCRUwiLCJzdGFydGluZyIsImluaXQiLCJwcmVwYXJlIiwicHJlX2NoZWNrIiwic3RlcCIsInN0ZXBfZW5kIiwic2h1dGRvd24iLCJyZWFkeSIsIkVNRVJHRU5DWV9TVEFHRV9MQUJFTCIsInN0YXJ0IiwiZGVjZWwiLCJuX3ByZXNzIiwicmVsZWFzZSIsImhvbWUiLCJidXR0b25zX3VuYXZhaWxhYmxlIiwiY2FuX2xvc3QiLCJicmFrZV9mYXVsdCIsImFjY2VsX2ZhdWx0IiwiUEhBU0VfU0hPUlQiLCJqb2JTdG9wcGluZ1RleHQiLCJwaGFzZSIsImpvYlBoYXNlU2hvcnQiLCJfam9iU3RvcHBpbmdUZXh0IiwiX1BIQVNFX1NIT1JUJGpvYiRwaGFzIiwiam9iUGhhc2VMYWJlbCIsIl9qb2JTdG9wcGluZ1RleHQyIiwiX1BIQVNFX0xBQkVMJGpvYiRwaGFzIiwiU1RHX0NISyIsImtleSIsImhpbnQiLCJzZWN0aW9ucyIsIlNUR19SRCIsIm1hcmtlciIsIlNUR19OIiwiU1RHX09GRiIsIkxFQVJOSU5HX0hFQUQiLCJMRUFSTklOR19UQUlMIiwiTEVBUk5JTkdfU1RBR0VTIiwiZnVsbCIsInBoYXNlcyIsInBhdHRlcm5SZSIsImZlbCIsImFmdGVyIiwiaG9sZCIsInN0b3AiLCJMRUFSTklOR19LSU5EX0JZX1NURVBTIiwiZGVyaXZlU3RhZ2VzIiwiX0xFQVJOSU5HX1NUQUdFUyRraW5kIiwiX2pvYiRzYW1wbGUkc2VjdGlvbiIsIl9qb2Ikc2FtcGxlIiwiX2pvYiRzYW1wbGUkcGhhc2UiLCJfam9iJHNhbXBsZTIiLCJfam9iJHNhbXBsZSRwYXR0ZXJuIiwiX2pvYiRzYW1wbGUzIiwiX2pvYiRleGl0X2NvZGU0IiwiX2pvYiRyZXN1bHQ1IiwiZGVmcyIsInN0YXRlIiwiZmluaXNoZWQiLCJlbmRlZF9hdCIsInNlYyIsInNhbXBsZSIsInNlY3Rpb24iLCJpZHgiLCJhdCIsImZpbmRJbmRleCIsImJ1bXAiLCJNYXRoIiwibWF4Iiwic2VjSWR4IiwiaW5jbHVkZXMiLCJwaHMiLCJwYXQiLCJwYXR0ZXJuIiwicGhJZHgiLCJfZCRwaGFzZXMiLCJwYXRJZHgiLCJfZCRwYXR0ZXJuUmUiLCJ0MCIsInN0YXJ0ZWRfYXQiLCJEYXRlIiwicGFyc2UiLCJtaW5lIiwidGltZSIsIk51bWJlciIsImlzTmFOIiwiX2l0ZXJhdG9yMiIsIl9zdGVwMiIsIl9sb29wIiwiZm9yRWFjaCIsImxhc3QiLCJzb21lIiwiX2pvYiRleGl0X2NvZGUzIiwiX2pvYiRyZXN1bHQ0IiwiY2kiLCJsZWFybmluZ0tpbmRPZiIsIl9MRUFSTklOR19LSU5EX0JZX1NURSIsInN0ZXBzIiwiU3RhZ2VSYWlsIiwiX3JlZjUiLCJfd2luZG93MyIsIkhBVENIIiwiZmxleFdyYXAiLCJub3ciLCJtYXJrIiwibWFyZ2luUmlnaHQiXSwic291cmNlcyI6WyIvc3RhdGljL2pzL2pvYi11dGlscy5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyDilIDilIAg44K444On44OW44G+44KP44KK44Gu5YWx6YCa6YOo5ZOB77yI5q61Ne+8iSDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIOODu2Rlc2NyaWJlQXBpRXJyb3I6IEFQSSDjga4gNDA5LzQyMi80MjMvNTAzIOOBquOBqeOBriBkZXRhaWwg44KS44CM5L2V44GM6LW344GN44Gf44GL44O75qyh44Gr5L2V44KS44GZ44KL44GL44CN44Gr44GZ44KLXG4vLyDjg7tFWElUX0NPREVfSU5GTyAvIGRlc2NyaWJlSm9iUmVzdWx0OiDjg6njg7Pjg4rjg7zjga7ntYLkuobjgrPjg7zjg4njga7mhI/lkbPvvIhzcmMvcm9ib3QvUkVBRE1FLm1kIOOBruihqO+8iVxuLy8g44O7dXNlRHJpdmVMb2dMaW5lczogR0VUIC9hcGkvdjEvZHJpdmUvbG9n77yI6YCy6KGM44Gu44Oh44OD44K744O844K477yJ44KSIDEg56eS44GU44Go44Gr5Y+W44KLXG4vLyDjg7t1c2VMYXN0Sm9iOiDlrp/ooYzkuK3jga7jgrjjg6fjg5bjgYzntYLjgo/jgaPjgZ/jgYLjgajjga7mnIDlvozjga7jgrjjg6fjg5bvvIhHRVQgL2FwaS92MS9kcml2ZS9zdGF0dXMg44GuIGxhc3Rfam9i77yJXG4vLyDjg7tkZXJpdmVTdGFnZXMgLyBTdGFnZVJhaWw6IOWtpue/kumBi+i7ouOBruautemajuihqOekuu+8iOaJi+mghjI6IOODmuODgOODq+aOoue0ouODu+S9jumAn+OBruS/neaMgeODu+WBnOatouaJi+WJjeODu+OCs+ODvOOCueODiOODgOOCpuODs+ODu0cg44Op44Oz44OX44O76YGF44KM44Gu5ris5a6a44O744Oi44OH44Or5L2c5oiQ44O744OB44Kn44OD44Kv77yJXG4vLyDjg7tKb2JSZXN1bHRCYW5uZXI6IOe1guOCj+OBo+OBn+OCuOODp+ODluOBrue1kOaenO+8iOe1guS6huOCs+ODvOODieOBruaEj+WRs+ODu+eQhueUseODu+asoeOBruaTjeS9nO+8iVxuXG4vLyDilIDilIAgQVBJIOOCqOODqeODvCDihpIg44CM5L2V44GM6LW344GN44Gf44GL44CN44CM5qyh44Gr44GZ44KL44GT44Go44CNIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuZnVuY3Rpb24gbm9ybWFsaXplRGV0YWlsKGRldGFpbCwgZmFsbGJhY2spIHtcbiAgaWYgKGRldGFpbCA9PSBudWxsIHx8IGRldGFpbCA9PT0gJycpIHJldHVybiBmYWxsYmFjayB8fCAnJztcbiAgaWYgKHR5cGVvZiBkZXRhaWwgPT09ICdzdHJpbmcnKSByZXR1cm4gZGV0YWlsO1xuICAvLyBGYXN0QVBJIOOBruWFpeWKm+aknOiovO+8iDQyMu+8ieOBryBbe2xvYywgbXNnfV0g44Gu6YWN5YiXXG4gIGlmIChBcnJheS5pc0FycmF5KGRldGFpbCkpIHtcbiAgICByZXR1cm4gZGV0YWlsLm1hcChkID0+IHtcbiAgICAgIGlmIChkICYmIHR5cGVvZiBkID09PSAnb2JqZWN0Jykge1xuICAgICAgICBjb25zdCBsb2MgPSBBcnJheS5pc0FycmF5KGQubG9jKSA/IGQubG9jLmZpbHRlcih4ID0+IHggIT09ICdib2R5Jykuam9pbignLicpIDogJyc7XG4gICAgICAgIHJldHVybiBsb2MgPyBgJHtsb2N9OiAke2QubXNnID8/ICcnfWAgOiBTdHJpbmcoZC5tc2cgPz8gJycpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIFN0cmluZyhkKTtcbiAgICB9KS5qb2luKCcgLyAnKTtcbiAgfVxuICBpZiAodHlwZW9mIGRldGFpbCA9PT0gJ29iamVjdCcpIHJldHVybiBkZXRhaWwubWVzc2FnZSA/PyBKU09OLnN0cmluZ2lmeShkZXRhaWwpO1xuICByZXR1cm4gU3RyaW5nKGRldGFpbCk7XG59XG5cbi8vIOi7iuS4oeODl+ODreODleOCoeOCpOODq+OBriA0MjIg44Gu5paH44Gr5Ye644KL5YaF6YOo44Kt44O85ZCN44KS44CB55S76Z2i44Gu44Op44OZ44Or44G455u044GZXG5jb25zdCBQUk9GSUxFX0tFWV9MQUJFTFMgPSBbXG4gIFsnbWluX2FjY2VsX29wZW5pbmdfcGN0JywgJ+OCouOCr+OCu+ODqyBtaW4nXSxcbiAgWydtYXhfYWNjZWxfb3BlbmluZ19wY3QnLCAn44Ki44Kv44K744OrIG1heCddLFxuICBbJ21pbl9icmFrZV9vcGVuaW5nX3BjdCcsICfjg5bjg6zjg7zjgq0gbWluJ10sXG4gIFsnbWF4X2JyYWtlX29wZW5pbmdfcGN0JywgJ+ODluODrOODvOOCrSBtYXgnXSxcbiAgWydtYXhfc3BlZWRfa21oJywgJ+acgOmrmOmAnyddLFxuICBbJ21heF9kZWNlbF9nJywgJ+acgOWkp+a4m+mAn0cnXSxcbiAgWydzdG9wX2RldmlhdGlvbl90aHJlc2hvbGRfa21oJywgJ+eVsOW4uOWBnOatouOBruWBj+W3ruOBl+OBjeOBhOWApCddLFxuICBbJ3N0b3BfZGV2aWF0aW9uX2R1cmF0aW9uX3MnLCAn44GX44GN44GE5YCk44GM57aa44GE44Gf44KJ5YGc5q2iJ10sXG4gIFsndGVzdF9tYXNzX2tnJywgJ+ippumok+izqumHjyddLFxuICBbJ3JvYWRfbG9hZF9hMF9uJywgJ+i1sOihjOaKteaKlyBhMCddLFxuICBbJ3JvYWRfbG9hZF9hMV9uX3Blcl9rbWgnLCAn6LWw6KGM5oq15oqXIGExJ10sXG4gIFsncm9hZF9sb2FkX2EyX25fcGVyX2ttaDInLCAn6LWw6KGM5oq15oqXIGEyJ10sXG5dO1xuZnVuY3Rpb24gdHJhbnNsYXRlUHJvZmlsZUtleXModGV4dCkge1xuICBsZXQgdCA9IFN0cmluZyh0ZXh0KTtcbiAgZm9yIChjb25zdCBbaywgbGFiZWxdIG9mIFBST0ZJTEVfS0VZX0xBQkVMUykgdCA9IHQuc3BsaXQoYHZlaGljbGUuJHtrfWApLmpvaW4obGFiZWwpLnNwbGl0KGspLmpvaW4obGFiZWwpO1xuICByZXR1cm4gdDtcbn1cblxuZnVuY3Rpb24gZGVzY3JpYmVBcGlFcnJvcihzdGF0dXMsIGRldGFpbCwgc3RhdHVzVGV4dCkge1xuICBsZXQgdGV4dCA9IG5vcm1hbGl6ZURldGFpbChkZXRhaWwsIHN0YXR1c1RleHQpO1xuICBpZiAoc3RhdHVzID09PSA0MjIpIHRleHQgPSB0cmFuc2xhdGVQcm9maWxlS2V5cyh0ZXh0KTtcbiAgbGV0IG5leHQgPSAnJztcbiAgc3dpdGNoIChzdGF0dXMpIHtcbiAgICBjYXNlIDQwOTpcbiAgICAgIGlmICgv5Yid5pyf5YyW44GM5riI44KT44Gn44GE44G+44Gb44KTLy50ZXN0KHRleHQpKSBuZXh0ID0gJ+OAjOWIneacn+WMluOAjeODmuODvOOCuOOBp+OAjOWIneacn+WMluOCkuWun+ihjOOAjeOCkuaKvOOBl+OAgee1guOCj+OBo+OBpuOBi+OCieOAgeOCguOBhuS4gOW6puaTjeS9nOOBl+OBpuOBj+OBoOOBleOBhOOAgic7XG4gICAgICBlbHNlIGlmICgv6LuK44GM6YG444Gw44KM44GmLy50ZXN0KHRleHQpKSBuZXh0ID0gJ+OAjOi7iuS4oeODl+ODreODleOCoeOCpOODq+OAjeOBp+i7iuOCkumBuOOCk+OBp+OBi+OCieOAgeOCguOBhuS4gOW6puaTjeS9nOOBl+OBpuOBj+OBoOOBleOBhOOAgic7XG4gICAgICBlbHNlIGlmICgv6Z2e5bi45YGc5q2iLy50ZXN0KHRleHQpKSBuZXh0ID0gJ+mdnuW4uOWBnOatouOCkuino+mZpOOBl+OBpuOBi+OCie+8iOmdnuW4uOWBnOatouOBrueUu+mdouOBruino+mZpOODnOOCv+ODs++8ieOAgeOCguOBhuS4gOW6puaTjeS9nOOBl+OBpuOBj+OBoOOBleOBhOOAgic7XG4gICAgICBlbHNlIGlmICgv5a6f6KGM5LitfOe1guS6huWHpueQhuS4rS8udGVzdCh0ZXh0KSkgbmV4dCA9ICflrp/ooYzkuK3jga7jgrjjg6fjg5bjgYzntYLjgo/jgovjgb7jgaflvoXjgaTjgYvjgIHlgZzmraLjgZfjgabjgYvjgonjgIHjgoLjgYbkuIDluqbmk43kvZzjgZfjgabjgY/jgaDjgZXjgYTjgIInO1xuICAgICAgZWxzZSBpZiAoL+aXouOBq+OBguOCiuOBvuOBmXzlkIzjgZjlkI3liY186YeN6KSHLy50ZXN0KHRleHQpKSBuZXh0ID0gJ+WIpeOBruWQjeWJje+8iElE77yJ44Gr44GX44Gm44GP44Gg44GV44GE44CCJztcbiAgICAgIGVsc2UgaWYgKC/liJ3mnJ/ljJYvLnRlc3QodGV4dCkpIG5leHQgPSAn6YCy6KGM44Gu44Oh44OD44K744O844K477yI44Ot44Kw77yJ44Gn5Y6f5Zug44KS56K66KqN44GX44CB6YCa5L+h44KE44Oa44OA44Or44Gu5o6l57aa44KS6KaL44Gm44GL44KJ44KE44KK55u044GX44Gm44GP44Gg44GV44GE44CCJztcbiAgICAgIGVsc2UgbmV4dCA9ICfku4rjga7nirbmhYvjgpLnorroqo3jgZfjgabjgYvjgonjgIHjgoLjgYbkuIDluqbmk43kvZzjgZfjgabjgY/jgaDjgZXjgYTjgIInO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSA0MjI6XG4gICAgICBuZXh0ID0gJ+WFpeWKm+OBl+OBn+WApOOCkuebtOOBl+OBpuOAgeOCguOBhuS4gOW6puS/neWtmOOBl+OBpuOBj+OBoOOBleOBhO+8iOeQhueUseOBr+S4iuOBruOBqOOBiuOCiuOBp+OBme+8ieOAguS9leOCguS/neWtmOOBleOCjOOBpuOBhOOBvuOBm+OCk+OAgic7XG4gICAgICBicmVhaztcbiAgICBjYXNlIDQyMzpcbiAgICAgIG5leHQgPSAn5pON5L2c44Ko44Oq44Ki44Gu6Z2e5bi45YGc5q2i44K544Kk44OD44OB44GM5oq844GV44KM44Gf44G+44G+44Gn44GZ44CC44K544Kk44OD44OB44KS5oi744GX44Gm44GL44KJ44CB44KC44GG5LiA5bqm6Kej6Zmk44GX44Gm44GP44Gg44GV44GE44CCJztcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgNTAzOlxuICAgICAgbmV4dCA9ICfjg4fjg7zjgr/jg5njg7zjgrnvvIhQb3N0Z3JlU1FM77yJ44KE44Op44Oz44OK44O844KS5L2/44GI44G+44Gb44KT44CC6KiY6Yyy44Gn44GN44Gq44GE44G+44G+6LWw44KJ44Gb44Gq44GE44Gf44KB44CB6ZaL5aeL44KS5q2i44KB44Gm44GE44G+44GZ44CC44K144O844OQ44O844Gu54q25oWL44KS56K66KqN44GX44Gm44GP44Gg44GV44GE44CCJztcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgNTAxOlxuICAgICAgbmV4dCA9ICfjgZPjga7mqZ/og73jga/mupblgpnkuK3jgafjgZnvvIjmrKHjga7mrrXjgaflrp/oo4XjgZfjgb7jgZnvvInjgIInO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSA0MDQ6XG4gICAgICBuZXh0ID0gJ+S4gOimp+OCkumWi+OBjeebtOOBl+OBpuOAgeWvvuixoeOBjOaui+OBo+OBpuOBhOOCi+OBi+eiuuiqjeOBl+OBpuOBj+OBoOOBleOBhOOAgic7XG4gICAgICBicmVhaztcbiAgICBkZWZhdWx0OlxuICAgICAgbmV4dCA9IHN0YXR1cyA+PSA1MDAgPyAn44K144O844OQ44O844Gu44Ot44Kw44KS56K66KqN44GX44Gm44GP44Gg44GV44GE44CC55u044KJ44Gq44GR44KM44Gw44K144O844OQ44O844KS5YaN6LW35YuV44GX44Gm44GP44Gg44GV44GE44CCJyA6ICcnO1xuICB9XG4gIHJldHVybiB7IHdoYXQ6IHRleHQgfHwgYOOCqOODqeODvCAke3N0YXR1c31gLCBuZXh0IH07XG59XG53aW5kb3cuZGVzY3JpYmVBcGlFcnJvciA9IGRlc2NyaWJlQXBpRXJyb3I7XG5cbi8vIOKUgOKUgCDntYLkuobjgrPjg7zjg4njga7mhI/lkbPvvIjjg6njg7Pjg4rjg7zjgIJzcmMvcm9ib3QvUkVBRE1FLm1k44CM57WC5LqG44Kz44O844OJ44CN77yJIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuY29uc3QgRVhJVF9DT0RFX0lORk8gPSB7XG4gIDA6ICAgeyBsYWJlbDogJ+aIkOWKnycsIGxldmVsOiAnb2snLCBuZXh0OiAnJyB9LFxuICAyOiAgIHsgbGFiZWw6ICfoqK3lrprjgqjjg6njg7wnLCBsZXZlbDogJ25nJywgd2hhdDogJ+i7iuS4oeOBruioreWumuOBjOWun+ihjOadoeS7tuOCkua6gOOBn+OBl+OBpuOBhOOBvuOBm+OCk+OAgicsIG5leHQ6ICfjgIzou4rkuKHjg5fjg63jg5XjgqHjgqTjg6vjgI3jgaflgKTjgpLnorroqo3jgZfjgabnm7TjgZfjgabjgYvjgonjgIHjgoTjgornm7TjgZfjgabjgY/jgaDjgZXjgYTjgIInIH0sXG4gIDM6ICAgeyBsYWJlbDogJ+acquWun+ijheOBruaJi+mghicsIGxldmVsOiAnbmcnLCB3aGF0OiAn5pyq5a6f6KOF44Gu5omL6aCG44Gr5Yiw6YGU44GX44G+44GX44Gf44CCJywgbmV4dDogJ+OCteODvOODkOODvOOCkueuoeeQhuOBl+OBpuOBhOOCi+S6uuOBq+mAo+e1oeOBl+OBpuOBj+OBoOOBleOBhOOAgicgfSxcbiAgNDogICB7IGxhYmVsOiAn5Yid5pyf5YyW44Ko44Op44O8JywgbGV2ZWw6ICduZycsIHdoYXQ6ICfliJ3mnJ/ljJbvvIjpgJrkv6Hnorroqo3jg7vjgqLjg6njg7zjg6Djg6rjgrvjg4Pjg4jjg7vjgrXjg7zjg5xPTuODu+WOn+eCueW+qeW4sO+8ieOBp+WkseaVl+OBl+OBvuOBl+OBn+OAgicsIG5leHQ6ICfjg5rjg4Djg6vjga7jgqLjgq/jg4Hjg6Xjgqjjg7zjgr/jgaggQ0FOIOOBruaOpee2muODu+mbu+a6kOOCkueiuuiqjeOBl+OAgeOAjOWIneacn+WMluOAjeeUu+mdouOBi+OCieOChOOCiuebtOOBl+OBpuOBj+OBoOOBleOBhOOAgicgfSxcbiAgNTogICB7IGxhYmVsOiAn6LWw6KGM44Ko44Op44O8JywgbGV2ZWw6ICduZycsIHdoYXQ6ICfotbDooYzkuK3jgavjgqjjg6njg7zjgafmraLjgb7jgorjgb7jgZfjgZ/jgILjg5rjg4Djg6vjga/ljp/ngrnjgbjmiLvjgaPjgabjgYTjgb7jgZnjgIInLCBuZXh0OiAn6YCy6KGM44Gu44Oh44OD44K744O844K477yI44Ot44Kw77yJ44Gn5Y6f5Zug44KS56K66KqN44GX44Gm44GL44KJ44CB44KE44KK55u044GX44Gm44GP44Gg44GV44GE44CCJyB9LFxuICA2OiAgIHsgbGFiZWw6ICfjg6Ljg4fjg6vkvZzmiJDjgqjjg6njg7wnLCBsZXZlbDogJ25nJywgd2hhdDogJ+Wtpue/kuODh+ODvOOCv+OBi+OCieOBruODouODh+ODq+S9nOaIkOOBq+WkseaVl+OBl+OBvuOBl+OBn+OAgicsIG5leHQ6ICfpgLLooYzjga7jg6Hjg4Pjgrvjg7zjgrjvvIjjg63jgrDvvInjgafljp/lm6DjgpLnorroqo3jgZfjgIHlrabnv5LpgYvou6LjgpLjgoTjgornm7TjgZfjgabjgY/jgaDjgZXjgYTjgIInIH0sXG4gIDc6ICAgeyBsYWJlbDogJ+i1sOihjOWJjeODgeOCp+ODg+OCr+OCqOODqeODvCcsIGxldmVsOiAnbmcnLCB3aGF0OiAn6LWw6KGM5YmN44OB44Kn44OD44Kv77yI44Oa44OA44Or44O76LuK6YCf44Gu56K66KqN77yJ44Gr6YCa44KK44G+44Gb44KT44Gn44GX44Gf44CCJywgbmV4dDogJ+ODmuODgOODq+OBruWPluOCiuS7mOOBkeOBqOi7iumAn+S/oeWPt+OCkueiuuiqjeOBl+OAgeOChOOCiuebtOOBl+OBpuOBj+OBoOOBleOBhOOAgicgfSxcbiAgODogICB7IGxhYmVsOiAn5a2m57+S57WQ5p6c44OB44Kn44OD44KvIE5HJywgbGV2ZWw6ICduZycsIHdoYXQ6ICflrabnv5LntZDmnpzjga7jg4Hjgqfjg4Pjgq/jgYwgTkcg44Gn44GX44Gf44CC6LuK5LihIHlhbWwg44Gv5pu444GN5o+b44GI44Gm44GE44G+44Gb44KT77yI5a2m57+S5YmN44Gu54q25oWL44Gu44G+44G+44Gn44GZ77yJ44CCJywgbmV4dDogJ+eQhueUseOCkueiuuiqjeOBl+OAgeOAjOOChOOCiuebtOOBmeOAjeOBp+Wtpue/kumBi+i7ouOCkuOCguOBhuS4gOW6pui1sOOCieOBm+OBpuOBj+OBoOOBleOBhOOAgicgfSxcbiAgMTMwOiB7IGxhYmVsOiAn5Lit5q2i77yIU0lHSU5U77yJJywgbGV2ZWw6ICd3YXJuJywgd2hhdDogJ+WIqeeUqOiAheOBruaTjeS9nOOBp+S4reatouOBl+OBvuOBl+OBn+OAgue1guS6huWHpueQhu+8iOWOn+eCueW+qeW4sOOBquOBqe+8ieOBr+a4iOOCk+OBp+OBhOOBvuOBmeOAgicsIG5leHQ6ICfntprjgZHjgovjgavjga/jgIHjgoLjgYbkuIDluqblp4vjgoHjgabjgY/jgaDjgZXjgYTjgIInIH0sXG4gIDE0MzogeyBsYWJlbDogJ+S4reatou+8iFNJR1RFUk3vvIknLCBsZXZlbDogJ3dhcm4nLCB3aGF0OiAn44K144O844OQ44O85YG044Gu5oyH56S644Gn5Lit5q2i44GX44G+44GX44Gf44CC57WC5LqG5Yem55CG44Gv5riI44KT44Gn44GE44G+44GZ44CCJywgbmV4dDogJ+e2muOBkeOCi+OBq+OBr+OAgeOCguOBhuS4gOW6puWni+OCgeOBpuOBj+OBoOOBleOBhOOAgicgfSxcbn07XG53aW5kb3cuRVhJVF9DT0RFX0lORk8gPSBFWElUX0NPREVfSU5GTztcblxuY29uc3QgSk9CX0tJTkRfTEFCRUwgPSB7XG4gIGxlYXJuaW5nOiAn5a2m57+S6YGL6LuiJywgbW9kZV9kcml2ZTogJ+iHquWLlemBi+i7oicsIHNjaGVkdWxlOiAn44K544Kx44K444Ol44O844Or6LWw6KGMJywgaW50ZXJhY3RpdmU6ICflr77oqbHmk43kvZwnLCBpbml0X29ubHk6ICfliJ3mnJ/ljJYnLCBpZ25fb2ZmOiAnSUdOLU9GRicsXG59O1xud2luZG93LkpPQl9LSU5EX0xBQkVMID0gSk9CX0tJTkRfTEFCRUw7XG5cbi8vIOe1guOCj+OBo+OBn+OCuOODp+ODlu+8iGxhc3Rfam9i77yJ4oaSIHtsZXZlbDogb2t8d2FybnxuZywgdGl0bGUsIHdoYXQsIG5leHQsIHJlYXNvbn1cbmZ1bmN0aW9uIGRlc2NyaWJlSm9iUmVzdWx0KGpvYikge1xuICBpZiAoIWpvYikgcmV0dXJuIG51bGw7XG4gIGNvbnN0IGNvZGUgPSBqb2IuZXhpdF9jb2RlID8/IGpvYi5yZXN1bHQ/LmV4aXRfY29kZSA/PyBudWxsO1xuICBjb25zdCBpbmZvID0gY29kZSAhPSBudWxsID8gRVhJVF9DT0RFX0lORk9bY29kZV0gOiBudWxsO1xuICBjb25zdCBraW5kID0gSk9CX0tJTkRfTEFCRUxbam9iLmtpbmRdID8/IGpvYi5raW5kO1xuICBjb25zdCByZWFzb24gPSBqb2IucmVzdWx0Py5lcnJvciA/PyBudWxsO1xuICBpZiAoam9iLmVtZXJnZW5jeSkge1xuICAgIHJldHVybiB7XG4gICAgICBsZXZlbDogJ25nJywgdGl0bGU6IGAke2tpbmR9OiDpnZ7luLjlgZzmraLjgafmraLjgb7jgorjgb7jgZfjgZ9gLFxuICAgICAgd2hhdDogam9iLmJyYWtlX2tlcHRcbiAgICAgICAgPyAn6Z2e5bi45YGc5q2i44GM5oq844GV44KM44G+44GX44Gf44GM44CB5YGc6LuK44KS56K66KqN44Gn44GN44G+44Gb44KT44Gn44GX44Gf44CC44OW44Os44O844Kt44KS5pyA5aSn6ZaL5bqm44Gn6LiP44KT44Gg44G+44G+57WC44GI44Gm44GE44G+44GZ77yI44K144O844OcIE9OIOOBruOBvuOBvuOAguWOn+eCueW+qeW4sOODu0lHTi1PRkYg44Gv44GX44Gm44GE44G+44Gb44KT77yJ44CCJ1xuICAgICAgICA6ICfpnZ7luLjlgZzmraLjgYzmirzjgZXjgozjgZ/jgZ/jgoHmraLjgb7jgorjgb7jgZfjgZ/jgILmuJvpgJ/jgZfjgablgZzou4og4oaSIE4g4oaSIOOCueOCv+ODvOODiCAxMCDnp5LvvIhJR04tT0ZG77yJ4oaSIOWOn+eCueW+qeW4sOOBrua1geOCjOOBr+a4iOOCk+OBp+OBhOOBvuOBmeOAgicsXG4gICAgICBuZXh0OiAn6Z2e5bi45YGc5q2i44KS6Kej6Zmk44GX44Gm44GL44KJ44CB44KC44GG5LiA5bqm5aeL44KB44Gm44GP44Gg44GV44GE44CCJywgcmVhc29uLCBjb2RlLFxuICAgIH07XG4gIH1cbiAgaWYgKGNvZGUgPT09IDApIHtcbiAgICByZXR1cm4geyBsZXZlbDogJ29rJywgdGl0bGU6IGAke2tpbmR9OiDlrozkuobjgZfjgb7jgZfjgZ9gLCB3aGF0OiAnJywgbmV4dDogJycsIHJlYXNvbjogbnVsbCwgY29kZSB9O1xuICB9XG4gIGlmIChpbmZvKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGxldmVsOiBpbmZvLmxldmVsLCB0aXRsZTogYCR7a2luZH06ICR7aW5mby5sYWJlbH3vvIjntYLkuobjgrPjg7zjg4kgJHtjb2Rlfe+8iWAsXG4gICAgICB3aGF0OiBpbmZvLndoYXQsIG5leHQ6IGluZm8ubmV4dCwgcmVhc29uLCBjb2RlLFxuICAgIH07XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBsZXZlbDogJ25nJywgdGl0bGU6IGAke2tpbmR9OiDntYLkuobjgrPjg7zjg4kgJHtjb2RlID8/ICfkuI3mmI4nfWAsXG4gICAgd2hhdDogJ+aDs+WumuWkluOBrue1guS6huOCs+ODvOODieOBp+e1guOCj+OCiuOBvuOBl+OBn+OAgicsIG5leHQ6ICfpgLLooYzjga7jg6Hjg4Pjgrvjg7zjgrjvvIjjg63jgrDvvInjgpLnorroqo3jgZfjgabjgY/jgaDjgZXjgYTjgIInLCByZWFzb24sIGNvZGUsXG4gIH07XG59XG53aW5kb3cuZGVzY3JpYmVKb2JSZXN1bHQgPSBkZXNjcmliZUpvYlJlc3VsdDtcblxuY29uc3QgTEVWRUxfVElOVCA9IHtcbiAgb2s6ICAgeyBmZzogJyM2OGQ0NjgnLCBiZzogJyMwZTIyMGUnLCBib3JkZXI6ICcjMmE2YzJhJyB9LFxuICB3YXJuOiB7IGZnOiAnI2YwYzg0YScsIGJnOiAnIzIyMWMwOCcsIGJvcmRlcjogJyNiODkwMzAnIH0sXG4gIG5nOiAgIHsgZmc6ICcjZjA3MDcwJywgYmc6ICcjMjIwZTBlJywgYm9yZGVyOiAnIzk0MzAzMCcgfSxcbn07XG5cbi8vIOi1sOihjOODu+Wtpue/kuOBjOOCqOODqeODvOODu+S4reaWreOBp+e1guOCj+OBo+OBpui7iuOBjCBSZWFkeSDjga7jgb7jgb7mrovjgaPjgZ/jgajjgY3jga7ms6jmhI/jgajjgIFJR04tT0ZGIOOBoOOBkeOCkuaKvOOBmeOCuOODp+ODlu+8iOaJi+mghiAyNe+8ieOBruODnOOCv+ODs++8iEQtMTVi77yJ44CCXG4vLyBqb2IubmVlZHNfaWduX29mZu+8iOOCteODvOODkOODvOOBjOOAgeaJi+mghiAyMeODuzIy44O7MjQg44KS5aeL44KB44Gf44Gu44Gr5omL6aCGIDI1IOOBvuOBp+ihjOOBi+OBquOBi+OBo+OBn+OCuOODp+ODluOBq+S7mOOBkeOCi++8ieOBruOBqOOBjeOBoOOBkeWHuuOBmeOAglxuZnVuY3Rpb24gSWduT2ZmTm90aWNlKHsgam9iLCBjb21wYWN0ID0gZmFsc2UgfSkge1xuICBjb25zdCB7IHVzZUNvbnRleHQsIHVzZVN0YXRlIH0gPSBSZWFjdDtcbiAgY29uc3QgeyBhcGlGZXRjaCB9ID0gdXNlQ29udGV4dCh3aW5kb3cuQXBwQ29udGV4dCk7XG4gIGNvbnN0IHsgSU5LLCBJTktfU09GVCwgQnRuIH0gPSB3aW5kb3c7XG4gIGNvbnN0IFtidXN5LCBzZXRCdXN5XSA9IHVzZVN0YXRlKGZhbHNlKTtcbiAgaWYgKCFqb2I/Lm5lZWRzX2lnbl9vZmYpIHJldHVybiBudWxsO1xuICBhc3luYyBmdW5jdGlvbiBpZ25PZmYoKSB7XG4gICAgc2V0QnVzeSh0cnVlKTtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9kcml2ZS9pZ24tb2ZmJyk7XG4gICAgc2V0QnVzeShmYWxzZSk7XG4gICAgaWYgKHIpIHdpbmRvdy5zaG93VG9hc3QoJ0lHTi1PRkYg44Gu44K444On44OW44KS5aeL44KB44G+44GX44GfJywgJ3N1Y2Nlc3MnKTtcbiAgfVxuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgYm9yZGVyOiAnMS4zcHggc29saWQgI2I4OTAzMCcsIGJhY2tncm91bmQ6ICcjMjIxYzA4JywgYm9yZGVyUmFkaXVzOiA0LCBwYWRkaW5nOiBjb21wYWN0ID8gJzRweCAxMHB4JyA6ICc2cHggMTJweCcsXG4gICAgICAgICAgICAgICAgICBkaXNwbGF5OiAnZmxleCcsIGdhcDogMTAsIGFsaWduSXRlbXM6ICdjZW50ZXInIH19PlxuICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxLCBmb250U2l6ZTogMTIuNSwgbGluZUhlaWdodDogMS41IH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGNvbG9yOiAnI2YwYzg0YScsIGZvbnRXZWlnaHQ6IDcwMCB9fT7ou4rjga8gUmVhZHkg44Gu44G+44G+PC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgY29sb3I6IElOSyB9fT7ou4rjga8gUmVhZHkg44Gu44G+44G+44Gn44GZ44CC5qyh44Gu6LWw6KGM44Gu5YmN44GrIElHTi1PRkYg44Gr44GX44Gm44GP44Gg44GV44GE77yI5LiL44Gu44Oc44K/44Oz77yJ44CCPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgY29sb3I6IElOS19TT0ZUIH19Pui7iuOBjOatouOBvuOBo+OBpuOBhOOCi+OBk+OBqOOCkueiuuOBi+OCgeOBpuOBi+OCieaKvOOBl+OBvuOBme+8iOWLleOBhOOBpuOBhOOCjOOBsOaKvOOBl+OBvuOBm+OCk++8ieOAgjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8QnRuIHByaW1hcnkgZGlzYWJsZWQ9e2J1c3l9IG9uQ2xpY2s9e2lnbk9mZn0+SUdOLU9GRiDjgavjgZnjgos8L0J0bj5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cbndpbmRvdy5JZ25PZmZOb3RpY2UgPSBJZ25PZmZOb3RpY2U7XG5cbi8vIOe1guOCj+OBo+OBn+OCuOODp+ODluOBrue1kOaenOOBruW4r+OAgm9uUmV0cnkg44GM44GC44KM44Gw44CM44KE44KK55u044GZ44CN44Oc44K/44Oz44KS5Ye644GZ44CCXG5mdW5jdGlvbiBKb2JSZXN1bHRCYW5uZXIoeyBqb2IsIG9uUmV0cnksIG9uRGlzbWlzcywgb25Mb2dzLCBjb21wYWN0ID0gZmFsc2UgfSkge1xuICBjb25zdCB7IElOSywgSU5LX1NPRlQsIElOS19NVVRFLCBCdG4gfSA9IHdpbmRvdztcbiAgY29uc3QgciA9IGRlc2NyaWJlSm9iUmVzdWx0KGpvYik7XG4gIGlmICghcikgcmV0dXJuIG51bGw7XG4gIC8vIOiHquWIhuOBp+atouOCgeOBn+OBqOOBje+8iOmdnuW4uOWBnOatouOBp+OBr+OBquOBj+OAgee1guS6huOCs+ODvOODiSAxMzDjg7sxNDMg44G+44Gf44GvIHN0b3BfcmVxdWVzdGVk77yJ44Gv5biv44KS5Ye644GV44Gq44GE44CCSWduT2ZmTm90aWNlIOOBr+WHuuOBmVxuICBjb25zdCBjb2RlID0gam9iLmV4aXRfY29kZSA/PyBqb2IucmVzdWx0Py5leGl0X2NvZGUgPz8gbnVsbDtcbiAgY29uc3QgdXNlclN0b3BwZWQgPSAham9iLmVtZXJnZW5jeSAmJiAoY29kZSA9PT0gMTMwIHx8IGNvZGUgPT09IDE0MyB8fCBqb2Iuc3RvcF9yZXF1ZXN0ZWQpO1xuICBpZiAodXNlclN0b3BwZWQpIHJldHVybiA8SWduT2ZmTm90aWNlIGpvYj17am9ifSBjb21wYWN0PXtjb21wYWN0fSAvPjtcbiAgY29uc3QgdCA9IExFVkVMX1RJTlRbci5sZXZlbF0gPz8gTEVWRUxfVElOVC5uZztcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogNCB9fT5cbiAgICA8ZGl2IHN0eWxlPXt7IGJvcmRlcjogYDEuM3B4IHNvbGlkICR7dC5ib3JkZXJ9YCwgYmFja2dyb3VuZDogdC5iZywgYm9yZGVyUmFkaXVzOiA0LCBwYWRkaW5nOiBjb21wYWN0ID8gJzRweCAxMHB4JyA6ICc2cHggMTJweCcsXG4gICAgICAgICAgICAgICAgICBkaXNwbGF5OiAnZmxleCcsIGdhcDogMTAsIGFsaWduSXRlbXM6ICdmbGV4LXN0YXJ0JyB9fT5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZmxleDogMSwgbWluV2lkdGg6IDAsIGZvbnRTaXplOiAxMi41LCBsaW5lSGVpZ2h0OiAxLjUgfX0+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgY29sb3I6IHQuZmcsIGZvbnRXZWlnaHQ6IDcwMCB9fT57ci50aXRsZX08L2Rpdj5cbiAgICAgICAge3Iud2hhdCAmJiA8ZGl2IHN0eWxlPXt7IGNvbG9yOiBJTksgfX0+e3Iud2hhdH08L2Rpdj59XG4gICAgICAgIHtyLnJlYXNvbiAmJiByLmxldmVsICE9PSAnb2snICYmIChcbiAgICAgICAgICA8cHJlIHN0eWxlPXt7IG1hcmdpbjogJzNweCAwJywgcGFkZGluZzogJzNweCA2cHgnLCBtYXhIZWlnaHQ6IDcwLCBvdmVyZmxvdzogJ2F1dG8nLCB3aGl0ZVNwYWNlOiAncHJlLXdyYXAnLCB3b3JkQnJlYWs6ICdicmVhay1hbGwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogJ3JnYmEoMCwwLDAsMC4yNSknLCBjb2xvcjogSU5LX1NPRlQsIGZvbnRTaXplOiAxMS41LCBmb250RmFtaWx5OiAndWktbW9ub3NwYWNlLCBNZW5sbywgQ29uc29sYXMsIG1vbm9zcGFjZScgfX0+e3IucmVhc29ufTwvcHJlPlxuICAgICAgICApfVxuICAgICAgICB7ci5uZXh0ICYmIDxkaXYgc3R5bGU9e3sgY29sb3I6IElOS19TT0ZUIH19PuasoeOBq+OBmeOCi+OBk+OBqDoge3IubmV4dH08L2Rpdj59XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDYsIGZsZXhTaHJpbms6IDAgfX0+XG4gICAgICAgIHtvblJldHJ5ICYmIHIubGV2ZWwgIT09ICdvaycgJiYgPEJ0biBwcmltYXJ5IG9uQ2xpY2s9e29uUmV0cnl9PuOChOOCiuebtOOBmTwvQnRuPn1cbiAgICAgICAge29uTG9ncyAmJiA8QnRuIG9uQ2xpY2s9e29uTG9nc30+44Ot44Kw44G4PC9CdG4+fVxuICAgICAgICB7b25EaXNtaXNzICYmIDxCdG4gZ2hvc3Qgb25DbGljaz17b25EaXNtaXNzfT7plonjgZjjgos8L0J0bj59XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgICA8SWduT2ZmTm90aWNlIGpvYj17am9ifSBjb21wYWN0PXtjb21wYWN0fSAvPlxuICAgIDwvZGl2PlxuICApO1xufVxud2luZG93LkpvYlJlc3VsdEJhbm5lciA9IEpvYlJlc3VsdEJhbm5lcjtcblxuLy8g4pSA4pSAIOmAsuihjOOBruODoeODg+OCu+ODvOOCuO+8iEdFVCAvYXBpL3YxL2RyaXZlL2xvZ++8ieOCkiAxIOenkuOBlOOBqOOBq+WPluOCiyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIHVzZURyaXZlTG9nTGluZXMobWF4S2VlcCA9IDUwMCkge1xuICBjb25zdCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QsIHVzZVJlZiB9ID0gUmVhY3Q7XG4gIGNvbnN0IFtsaW5lcywgc2V0TGluZXNdID0gdXNlU3RhdGUoW10pO1xuICBjb25zdCBsYXN0U2VxUmVmID0gdXNlUmVmKDApO1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGxldCBhbGl2ZSA9IHRydWU7XG4gICAgbGV0IHRpbWVyID0gbnVsbDtcbiAgICBhc3luYyBmdW5jdGlvbiBwb2xsKCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcSA9IGxhc3RTZXFSZWYuY3VycmVudCA+IDAgPyBgP2FmdGVyPSR7bGFzdFNlcVJlZi5jdXJyZW50fWAgOiAnJztcbiAgICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goYC9hcGkvdjEvZHJpdmUvbG9nJHtxfWApO1xuICAgICAgICBpZiAocmVzLm9rICYmIGFsaXZlKSB7XG4gICAgICAgICAgY29uc3QgaiA9IGF3YWl0IHJlcy5qc29uKCk7XG4gICAgICAgICAgaWYgKGoubGFzdF9zZXEgPCBsYXN0U2VxUmVmLmN1cnJlbnQpIHtcbiAgICAgICAgICAgIGxhc3RTZXFSZWYuY3VycmVudCA9IDA7ICAgLy8g44K144O844OQ44O85YaN6LW35YuV44Gq44Gp44Gn6YCj55Wq44GM5be744GN5oi744Gj44GfOiDlj5bjgornm7TjgZlcbiAgICAgICAgICAgIHNldExpbmVzKFtdKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKGoubGluZXMubGVuZ3RoID4gMCkgc2V0TGluZXMocHJldiA9PiBwcmV2LmNvbmNhdChqLmxpbmVzKS5zbGljZSgtbWF4S2VlcCkpO1xuICAgICAgICAgICAgbGFzdFNlcVJlZi5jdXJyZW50ID0gai5sYXN0X3NlcTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGUpIHsgLyog6YCa5L+h5aSx5pWX44Gv5qyh5Zue44Gr5YaN6Kmm6KGM77yI44OI44O844K544OI44Gv5Ye644GV44Gq44GE77yJICovIH1cbiAgICAgIGlmIChhbGl2ZSkgdGltZXIgPSBzZXRUaW1lb3V0KHBvbGwsIDEwMDApO1xuICAgIH1cbiAgICBwb2xsKCk7XG4gICAgcmV0dXJuICgpID0+IHsgYWxpdmUgPSBmYWxzZTsgaWYgKHRpbWVyKSBjbGVhclRpbWVvdXQodGltZXIpOyB9O1xuICB9LCBbXSk7XG4gIHJldHVybiBsaW5lcztcbn1cbndpbmRvdy51c2VEcml2ZUxvZ0xpbmVzID0gdXNlRHJpdmVMb2dMaW5lcztcblxuLy8g4pSA4pSAIOacgOW+jOOBruOCuOODp+ODlu+8iOWun+ihjOS4reOBruOCuOODp+ODluOBjOe1guOCj+OBo+OBn+OBguOBqOOBrue1kOaenO+8iSDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIFdlYlNvY2tldCDjga4gam9iIOOBr+e1guOCj+OCi+OBqCBudWxsIOOBq+OBquOCi+OAgue1guOCj+OBo+OBn+e1kOaenOOBryBHRVQgL2RyaXZlL3N0YXR1cyDjga4gbGFzdF9qb2Ig44Gr44GC44KL44CCXG5mdW5jdGlvbiB1c2VMYXN0Sm9iKGxpdmVKb2IpIHtcbiAgY29uc3QgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0LCB1c2VSZWYgfSA9IFJlYWN0O1xuICBjb25zdCBbbGFzdEpvYiwgc2V0TGFzdEpvYl0gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgcHJldklkUmVmID0gdXNlUmVmKG51bGwpO1xuICBhc3luYyBmdW5jdGlvbiBsb2FkKCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaCgnL2FwaS92MS9kcml2ZS9zdGF0dXMnKTtcbiAgICAgIGlmIChyZXMub2spIHtcbiAgICAgICAgY29uc3QgaiA9IGF3YWl0IHJlcy5qc29uKCk7XG4gICAgICAgIHNldExhc3RKb2Ioai5sYXN0X2pvYiA/PyBudWxsKTtcbiAgICAgICAgcmV0dXJuIGo7XG4gICAgICB9XG4gICAgfSBjYXRjaCAoZSkgeyAvKiDmrKHjga7mqZ/kvJrjgasgKi8gfVxuICAgIHJldHVybiBudWxsO1xuICB9XG4gIHVzZUVmZmVjdCgoKSA9PiB7IGxvYWQoKTsgfSwgW10pO1xuICBjb25zdCBsaXZlSWQgPSBsaXZlSm9iPy5qb2JfaWQgPz8gbnVsbDtcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICAvLyDlrp/ooYzkuK0g4oaSIOe1guS6hu+8iGpvYiDjgYwgbnVsbCDjgavjgarjgaPjgZ/vvInnnqzplpPjgavjgIHntZDmnpzjgpLlj5bjgorjgavooYzjgY/vvIjntYLkuoblh6bnkIbjga7mm7jjgY3ovrzjgb/jgpLlvoXjgaPjgaYgMiDlm57vvIlcbiAgICBpZiAocHJldklkUmVmLmN1cnJlbnQgJiYgIWxpdmVJZCkge1xuICAgICAgbG9hZCgpO1xuICAgICAgY29uc3QgdDEgPSBzZXRUaW1lb3V0KGxvYWQsIDgwMCk7XG4gICAgICBjb25zdCB0MiA9IHNldFRpbWVvdXQobG9hZCwgMjUwMCk7XG4gICAgICBwcmV2SWRSZWYuY3VycmVudCA9IGxpdmVJZDtcbiAgICAgIHJldHVybiAoKSA9PiB7IGNsZWFyVGltZW91dCh0MSk7IGNsZWFyVGltZW91dCh0Mik7IH07XG4gICAgfVxuICAgIHByZXZJZFJlZi5jdXJyZW50ID0gbGl2ZUlkO1xuICB9LCBbbGl2ZUlkXSk7XG4gIHJldHVybiBsYXN0Sm9iO1xufVxud2luZG93LnVzZUxhc3RKb2IgPSB1c2VMYXN0Sm9iO1xuXG4vLyDilIDilIAg5a2m57+S6YGL6Lui44Gu5q616ZqO6KGo56S6IOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8g5omL6aCGMu+8iGZ1bGzvvInjga7mrrXpmo46IOa6luWCmSDihpIg44Oa44OA44Or5o6i57SiKDItMCkg4oaSIOS9jumAn+OBruS/neaMgSg0IOeCuSkg4oaSIOWBnOatouaJi+WJjeOBrua4rOWumiDihpIg44Kz44O844K544OI44OA44Km44OzIOKGkiBHIOODqeODs+ODl+i1sOihjCDihpIg6YGF44KM44Gu5ris5a6aKDItMSkg4oaSIOODouODh+ODq+S9nOaIkCgyLTIpIOKGkiDlrabnv5LntZDmnpzjg4Hjgqfjg4Pjgq9cbi8vIOOCuOODp+ODluOBriBwaGFzZeODu3N0ZXAg44Go44CB6LWw6KGM44Ot44Kw44GuIHNlY3Rpb27vvIhQRURBTF9TRUFSQ0gg44Gq44Gp77yJ44O7cGhhc2XvvIhMT1dfSE9MROODu0hPTERfU1RFUO+8ieODu3BhdHRlcm7vvIhDT0FTVF9ET1dO77yJ44GL44KJ5rG644KB44KL44CCXG4vLyDlgZzmraLmiYvliY3jg7vpgYXjgozjga7muKzlrprjg7tHIOODqeODs+ODl+OBryBwYXR0ZXJuIOOBjOWQjOOBmCBHX1JBTVAg44Gq44Gu44Gn44CB44OR44K/44O844Oz6ZaL5aeL44Gu44Oh44OD44K744O844K477yIXCLilIDilIAg44OR44K/44O844OzIG4vTjog4oCmXCLvvInjgafjgoLopovliIbjgZHjgovjgIJcbi8vIOODouODh+ODq+S9nOaIkOODu+ODgeOCp+ODg+OCr+OBr+i1sOihjOODreOCsOOBruihjOOBjOeEoeOBhOOBruOBp+OAgemAsuihjOOBruODoeODg+OCu+ODvOOCuO+8iFwiMi0yLlwiIOOBruihjOODu+ODgeOCp+ODg+OCr+ihqOOBruimi+WHuuOBl++8ieOBp+imi+WIhuOBkeOCi+OAglxuY29uc3QgU0VDVElPTl9MQUJFTCA9IHtcbiAgUFJFX0RSSVZFX0NIRUNLOiAn6LWw6KGM5YmN44OB44Kn44OD44KvJyxcbiAgUEVEQUxfU0VBUkNIOiAn44Oa44OA44Or5o6i57SiJyxcbiAgUEFUVEVSTl9EUklWRTogJ0cg44Op44Oz44OX6LWw6KGM77yI44OR44K/44O844Oz6LWw6KGM77yJJyxcbiAgRkVMX0RSSVZFOiAn5a2m57+S55So44OR44K/44O844Oz6LWw6KGM77yI6KOc5q2j6KGo77yJJyxcbiAgTU9ERV9EUklWRTogJ+ODouODvOODiei1sOihjCcsXG4gIERFQ0VMX1RPX1NUT1A6ICflgZzou4rjgb7jgafmuJvpgJ8nLFxuICBFWENJVEU6ICfliqDmjK/otbDooYwnLFxufTtcbndpbmRvdy5TRUNUSU9OX0xBQkVMID0gU0VDVElPTl9MQUJFTDtcblxuY29uc3QgUEhBU0VfTEFCRUwgPSB7XG4gIHN0YXJ0aW5nOiAn44Op44Oz44OK44O844KS6LW35YuV5LitJywgaW5pdDogJ+WIneacn+WMluS4re+8iOmAmuS/oeeiuuiqjeODu+OCteODvOODnE9O44O75Y6f54K55b6p5biw77yJJywgcHJlcGFyZTogJ+a6luWCmeS4re+8iOODouODvOODieODu+ODouODh+ODq+OBruiqreOBv+i+vOOBv++8iScsXG4gIHByZV9jaGVjazogJ+i1sOihjOWJjeODgeOCp+ODg+OCr+S4rScsIHN0ZXA6ICflrp/ooYzkuK0nLCBzdGVwX2VuZDogJ+aJi+mghuOBrue1guOCj+OCiicsIHNodXRkb3duOiAn57WC5LqG5Yem55CG5Lit77yI5Y6f54K55b6p5biw44O744K144O844OcT0ZG44O75YiH5pat77yJJyxcbiAgcmVhZHk6ICdSZWFkeSDjgavjgZfjgabjgYTjgb7jgZnvvIjjg5bjg6zjg7zjgq3jgpLouI/jgpPjgafjgrnjgr/jg7zjg4jnn63mirzjgZfvvIknLCBkOiAnRCDjg6zjg7PjgrjjgavlhaXjgozjgabjgYTjgb7jgZknLCBuOiAn57WC44KP44KK44Gu5pON5L2c77yI44OW44Os44O844Kt44KS6LiP44KT44GnIE7vvIknLFxuICBkb25lOiAn5a6M5LqGJywgaW50ZXJhY3RpdmU6ICfjgrPjg57jg7Pjg4nlvoXjgaEnLFxuICBlbWVyZ2VuY3k6ICfpnZ7luLjlgZzmraLjga7mtYHjgozvvIjmuJvpgJ/jgZfjgablgZzou4og4oaSIE4g4oaSIOOCueOCv+ODvOODiCAxMCDnp5LvvIhJR04tT0ZG77yJ4oaSIOWOn+eCueW+qeW4sO+8iScsXG59O1xud2luZG93LlBIQVNFX0xBQkVMID0gUEhBU0VfTEFCRUw7XG5cbi8vIOmdnuW4uOWBnOatouOBrua1geOCjOOBruS7iuOBruaute+8iHN0YXRlIHBoYXNlPWVtZXJnZW5jeSDjga4gc3RhZ2XvvInjga7lkbzjgbPlkI1cbmNvbnN0IEVNRVJHRU5DWV9TVEFHRV9MQUJFTCA9IHtcbiAgc3RhcnQ6ICfnlbDluLjjga7norroqo3kuK0nLCBkZWNlbDogJzAuMkcg44Gn5YGc6LuK44GV44Gb44Gm44GE44G+44GZJywgbl9wcmVzczogJ04g44KS5oq844GX44Gm5YGc6LuK44KS56K644GL44KB44Gm44GE44G+44GZJyxcbiAgcmVsZWFzZTogJ+ODluODrOODvOOCreOCkumbouOBl+OBpuOBhOOBvuOBmScsIGlnbl9vZmY6ICfjgrnjgr/jg7zjg4jjgpLmirzjgZfjgb7jgZfjgZ/vvIhJR04tT0ZG77yJJywgaG9tZTogJ+WOn+eCueW+qeW4sOS4rScsXG4gIGRvbmU6ICfmtYHjgozjga/lrozkuoYnLCBicmFrZV9rZXB0OiAn5q2i44G+44KJ44Ga44CB44OW44Os44O844Kt44KS5pyA5aSn6ZaL5bqm44Gn6LiP44KT44Gg44G+44G+JywgYnV0dG9uc191bmF2YWlsYWJsZTogJ+ODnOOCv+ODs+OCkuaKvOOBm+OBvuOBm+OCk++8iOWBnOi7iuS/neaMgeOBruOBvuOBvu+8iScsIGNhbl9sb3N0OiAnQ0FOIOOCkuiqreOCgeOBmuOAgeODluODrOODvOOCreOCkuWIu+OCk+OBp+i4j+OCk+OBp+OBhOOBvuOBmScsXG4gIGJyYWtlX2ZhdWx0OiAn44OW44Os44O844Kt6Lu444Gu55Ww5bi4OiDljp/ngrnlvqnluLDjgZfjgabjgrnjgr/jg7zjg4jjgpLmirzjgZfjgabjgYTjgb7jgZknLCBhY2NlbF9mYXVsdDogJ+OCouOCr+OCu+ODq+i7uOOBrueVsOW4uDog44Ki44Kv44K744Or44KS5Y6f54K544G45oi744GX44Gm44GE44G+44GZJyxcbiAgZXJyb3I6ICfmtYHjgozjgYzpgJTkuK3jgaflpLHmlZfjgZfjgb7jgZfjgZ/vvIjntYLkuoblh6bnkIbjgbjpgLLjgb/jgb7jgZnvvIknLFxufTtcbndpbmRvdy5FTUVSR0VOQ1lfU1RBR0VfTEFCRUwgPSBFTUVSR0VOQ1lfU1RBR0VfTEFCRUw7XG5cbi8vIOeKtuaFi+OBruefreOBhOaWh++8iHBoYXNlIOKGkiAxIOiqnuOAgumVt+OBhOiqrOaYjuOBryBQSEFTRV9MQUJFTO+8iVxuY29uc3QgUEhBU0VfU0hPUlQgPSB7XG4gIHN0YXJ0aW5nOiAn6LW35YuV5LitJywgaW5pdDogJ+WIneacn+WMluS4rScsIHByZXBhcmU6ICfmupblgpnkuK0nLCBwcmVfY2hlY2s6ICfotbDooYzliY3jg4Hjgqfjg4Pjgq/kuK0nLCBzdGVwOiAn6LWw6KGM5LitJyxcbiAgc3RlcF9lbmQ6ICfmiYvpoIbntYLkuoYnLCBzaHV0ZG93bjogJ+e1guS6huWHpueQhuS4rScsIHJlYWR5OiAnUmVhZHkg44Gr44GX44Gm44GE44G+44GZJywgZDogJ0Qg44Gr5YWl44KM44Gm44GE44G+44GZJyxcbiAgbjogJ04g44Gr5YWl44KM44Gm44GE44G+44GZJywgZG9uZTogJ+WujOS6hicsIGludGVyYWN0aXZlOiAn44Kz44Oe44Oz44OJ5b6F44GhJyxcbn07XG53aW5kb3cuUEhBU0VfU0hPUlQgPSBQSEFTRV9TSE9SVDtcblxuLy8g5Lit5pat77yIc3RvcF9yZXF1ZXN0ZWTvvInlvozjga7lgZzmraLjga7mtYHjgozjgILmnKzlvZPjga7pnZ7luLjlgZzmraLvvIhzdG9wX3JlcXVlc3RlZCDjgafjgarjgYTvvInjga/ku4rjgb7jgafjganjgYrjgopcbmZ1bmN0aW9uIGpvYlN0b3BwaW5nVGV4dChqb2IpIHtcbiAgaWYgKCEoam9iICYmIGpvYi5waGFzZSA9PT0gJ2VtZXJnZW5jeScgJiYgam9iLnN0b3BfcmVxdWVzdGVkKSkgcmV0dXJuIG51bGw7XG4gIHJldHVybiAn5YGc5q2i5LitJztcbn1cbndpbmRvdy5qb2JQaGFzZVNob3J0ID0gam9iID0+IGpvYlN0b3BwaW5nVGV4dChqb2IpID8/IChQSEFTRV9TSE9SVFtqb2I/LnBoYXNlXSA/PyBqb2I/LnBoYXNlKTtcbndpbmRvdy5qb2JQaGFzZUxhYmVsID0gam9iID0+IGpvYlN0b3BwaW5nVGV4dChqb2IpID8/IChQSEFTRV9MQUJFTFtqb2I/LnBoYXNlXSA/PyBqb2I/LnBoYXNlKTtcblxuY29uc3QgU1RHX0NISyAgPSB7IGtleTogJ2NoaycsICAgbGFiZWw6ICfotbDooYzliY3jg4Hjgqfjg4Pjgq8nLCBoaW50OiAn6YCa5L+h44O76LuK6YCfIDDjg7vjg5bjg6zjg7zjgq3lgZzmraLjga7norroqo0nLCBzZWN0aW9uczogWydQUkVfRFJJVkVfQ0hFQ0snXSB9O1xuY29uc3QgU1RHX1JEICAgPSB7IGtleTogJ3JkJywgICAgbGFiZWw6ICdSZWFkeeODu0QnLCAgICAgICBoaW50OiAn44OW44Os44O844Kt44KS6LiP44KT44Gn44K544K/44O844OI55+t5oq844GXIOKGkiBEJywgc2VjdGlvbnM6IFtdLCBtYXJrZXI6IC9cXFvlrabnv5JcXF0gUmVhZHkg44Gu44Gf44KBLyB9O1xuY29uc3QgU1RHX04gICAgPSB7IGtleTogJ24nLCAgICAgbGFiZWw6ICdOJywgICAgICAgICAgICAgIGhpbnQ6ICfjg5bjg6zjg7zjgq3jgpLouI/jgpPjgacgTu+8iOWtpue/kuOBruOBguOBqOOBruaTjeS9nO+8iScsIHNlY3Rpb25zOiBbXSwgbWFya2VyOiAvXFxb5a2m57+SXFxdIOe1guOCj+OCii8gfTtcbmNvbnN0IFNUR19PRkYgID0geyBrZXk6ICdvZmYnLCAgIGxhYmVsOiAnSUdOLU9GRicsICAgICAgICBoaW50OiAn5YGc6LuK44KS56K644GL44KB44Gm44K544K/44O844OI55+t5oq844GXJywgc2VjdGlvbnM6IFtdIH07XG5jb25zdCBMRUFSTklOR19IRUFEID0gW1NUR19DSEssIFNUR19SRF07ICAvLyDliJ3mnJ/ljJbvvIjmiYvpoIYgMe+8ieOBr+WIneacn+WMluODmuODvOOCuOOBoOOBkeODuzIx44O7MjIg44Gv5aSW44GX44Gf77yIRC0xNWPjgIEyMDI2LTExLTE277yJXG5jb25zdCBMRUFSTklOR19UQUlMID0gW1NUR19OLCBTVEdfT0ZGXTtcblxuLy8g5rWB44KM77yIRC0xNWPvvIk6IOi1sOihjOWJjeODgeOCp+ODg+OCryDihpIgUmVhZHnjg7tEIOKGkiDlrabnv5Ig4oaSIE4g4oaSIElHTi1PRkYoMjUp44CC5Yid5pyf5YyW44Gv5Yid5pyf5YyW44Oa44O844K444Gn5riI44G+44Gb44Gm44GK44GPXG5jb25zdCBMRUFSTklOR19TVEFHRVMgPSB7XG4gIGZ1bGw6IFtcbiAgICAuLi5MRUFSTklOR19IRUFELFxuICAgIHsga2V5OiAncGVkYWwnLCBsYWJlbDogJ+ODmuODgOODq+aOoue0oicsICAgICBoaW50OiAnMi0wIOOCr+ODquODvOODl+i7iumAn+ODu+WBnOi7iuS/neaMgeOBrumWi+W6picsIHNlY3Rpb25zOiBbJ1BFREFMX1NFQVJDSCddLCBtYXJrZXI6IC8yLTBcXC4vIH0sXG4gICAgeyBrZXk6ICdob2xkJywgICAgIGxhYmVsOiAn5L2O6YCf44Gu5L+d5oyB77yINCDngrnvvIknLCBoaW50OiAnMi0wIOOCr+ODquODvOODl+OCiOOCiuS4i+OBriA0IOeCueOBrui7iumAn+OCkuS/neOBpCcsIHNlY3Rpb25zOiBbXSwgcGhhc2VzOiBbJ0xPV19IT0xEJ10sIG1hcmtlcjogLzQg54K544Gu5L+d5oyBOi8gfSxcbiAgICB7IGtleTogJ2FwcHJvYWNoJywgbGFiZWw6ICflgZzmraLmiYvliY3jga7muKzlrponLCAgIGhpbnQ6ICcyLTEg5LiA5a6aIEcg44Gn5YGc6LuK44G+44Gn5LiL44KK44KLJywgc2VjdGlvbnM6IFsnUEFUVEVSTl9EUklWRSddLCBtYXJrZXI6IC/ilIDilIAg44OR44K/44O844OzIFxcZCtcXC9cXGQrOiDlgZzmraLjga7miYvliY3jga7muKzlrpovIH0sXG4gICAgeyBrZXk6ICdjb2FzdCcsICAgIGxhYmVsOiAn44Kz44O844K544OI44OA44Km44OzJywgICBoaW50OiAnMi0xIOWKoOmAn+OBl+OBpuaDsOihjOOBp+a4m+mAnycsIHNlY3Rpb25zOiBbXSwgcGF0dGVyblJlOiAvQ09BU1RfRE9XTi8sIG1hcmtlcjogL+KUgOKUgCDjg5Hjgr/jg7zjg7MgXFxkK1xcL1xcZCs6IENPQVNUX0RPV04vIH0sXG4gICAgeyBrZXk6ICdyYW1wJywgICAgIGxhYmVsOiAnRyDjg6njg7Pjg5fotbDooYwnLCAgICAgaGludDogJzItMSDni5njgYTjga4gRyDjgafliqDpgJ/jg7vmuJvpgJ8nLCBzZWN0aW9uczogW10sIG1hcmtlcjogL+KUgOKUgCDjg5Hjgr/jg7zjg7MgXFxkK1xcL1xcZCs6IEcg44Op44Oz44OXLyB9LFxuICAgIHsga2V5OiAnbGFnJywgICAgICBsYWJlbDogJ+mBheOCjOOBrua4rOWumicsICAgICAgIGhpbnQ6ICcyLTEg5a6a6YCf44GL44KJ6ZaL5bqm44KS44K544OG44OD44OXIOKGkiDnt6nmuJvpgJ/jgaflgZzou4onLCBzZWN0aW9uczogWydERUNFTF9UT19TVE9QJ10sIHBoYXNlczogWydIT0xEX1NURVAnXSwgbWFya2VyOiAv4pSA4pSAIOODkeOCv+ODvOODsyBcXGQrXFwvXFxkKzog6YGF44KM44Gu5ris5a6aLyB9LFxuICAgIHsga2V5OiAnbW9kZWwnLCBsYWJlbDogJ+ODouODh+ODq+S9nOaIkCcsICAgICBoaW50OiAnMi0yIOeJqeeQhuWumuaVsOOBruaOqOWumuODu0ZGIOODouODh+ODq++8iOmghuODouODh+ODq++8iScsIHNlY3Rpb25zOiBbXSwgbWFya2VyOiAvMi0yXFwuLyB9LFxuICAgIHsga2V5OiAnY2hlY2snLCBsYWJlbDogJ+Wtpue/kue1kOaenOODgeOCp+ODg+OCrycsIGhpbnQ6ICcyLTIg44Gu44OB44Kn44OD44Kv77yITkcg44Gq44KJIHlhbWwg44KS5pu444GL44Gq44GE77yJJywgc2VjdGlvbnM6IFtdLCBtYXJrZXI6IC9pZCBcXHwg5ZCN5YmNIFxcfCDliKTlrpp85a2m57+S57WQ5p6c44Gu44OB44Kn44OD44KvLyB9LFxuICAgIC4uLkxFQVJOSU5HX1RBSUwsXG4gIF0sXG4gIGZlbDogW1xuICAgIC4uLkxFQVJOSU5HX0hFQUQsXG4gICAgeyBrZXk6ICdmZWwnLCAgIGxhYmVsOiAn5a2m57+S55So44OR44K/44O844Oz6LWw6KGMJywgaGludDogJ0ZFTCcsIHNlY3Rpb25zOiBbJ0ZFTF9EUklWRSddIH0sXG4gICAgeyBrZXk6ICdzYXZlJywgIGxhYmVsOiAn6KOc5q2j6KGo44Gu5L+d5a2YJywgICBoaW50OiAn5LuK44GuIHBrbCDjgavoo5zmraPooajjgpLku5jjgZHnm7TjgZknLCBzZWN0aW9uczogW10sIGFmdGVyOiB0cnVlIH0sXG4gICAgLi4uTEVBUk5JTkdfVEFJTCxcbiAgXSxcbiAgaG9sZDogW1xuICAgIC4uLkxFQVJOSU5HX0hFQUQsXG4gICAgeyBrZXk6ICdwZWRhbCcsIGxhYmVsOiAn44Oa44OA44Or5o6i57SiJywgICAgIGhpbnQ6ICfjg5rjg4Djg6vmjqLntKInLCBzZWN0aW9uczogWydQRURBTF9TRUFSQ0gnXSB9LFxuICAgIHsga2V5OiAnaG9sZCcsICBsYWJlbDogJ+S/neaMgeOBrueCueOCkui1sOOCiycsIGhpbnQ6ICc0IOeCueOBruS/neaMgScsIHNlY3Rpb25zOiBbJ1BBVFRFUk5fRFJJVkUnXSB9LFxuICAgIHsga2V5OiAnc2F2ZScsICBsYWJlbDogJ+WIpeWQjeOBp+S/neWtmCcsICAgICBoaW50OiAn5LuK44GuIHBrbCDjgavkv53mjIHjga7plovluqbjgpLku5jjgZHjgosnLCBzZWN0aW9uczogW10sIGFmdGVyOiB0cnVlIH0sXG4gICAgLi4uTEVBUk5JTkdfVEFJTCxcbiAgXSxcbiAgc3RvcDogW1xuICAgIC4uLkxFQVJOSU5HX0hFQUQsXG4gICAgeyBrZXk6ICdzdG9wJywgIGxhYmVsOiAn5YGc5q2i44Gu5omL5YmN44Gu5ris5a6aJywgaGludDogJ+S4gOWumiBHIOOBp+WBnOi7iuOBvuOBpyA0IOacrCcsIHNlY3Rpb25zOiBbJ1BBVFRFUk5fRFJJVkUnLCAnREVDRUxfVE9fU1RPUCddIH0sXG4gICAgeyBrZXk6ICdzYXZlJywgIGxhYmVsOiAn5Yil5ZCN44Gn5L+d5a2YJywgICAgIGhpbnQ6ICflgZzmraLlgbTjga7ooajjgpLkvZzjgornm7TjgZknLCBzZWN0aW9uczogW10sIGFmdGVyOiB0cnVlIH0sXG4gICAgLi4uTEVBUk5JTkdfVEFJTCxcbiAgXSxcbn07XG53aW5kb3cuTEVBUk5JTkdfU1RBR0VTID0gTEVBUk5JTkdfU1RBR0VTO1xuXG5jb25zdCBMRUFSTklOR19LSU5EX0JZX1NURVBTID0ge1xuICAnMiwyNSc6ICdmdWxsJywgJzEyLDI1JzogJ2ZlbCcsICcxMywyNSc6ICdob2xkJywgJzE0LDI1JzogJ3N0b3AnLFxuICAnMSwyLDI1JzogJ2Z1bGwnLCAnMSwxMiwyNSc6ICdmZWwnLCAnMSwxMywyNSc6ICdob2xkJywgJzEsMTQsMjUnOiAnc3RvcCcsICAvLyDml6fvvIjliJ3mnJ/ljJbjgpLlkITjgrjjg6fjg5bjgafooYzjgaPjgabjgYTjgZ/vvIlcbiAgJzEsMjEsMjIsMiwyNSc6ICdmdWxsJywgJzEsMjEsMjIsMTIsMjUnOiAnZmVsJywgJzEsMjEsMjIsMTMsMjUnOiAnaG9sZCcsICcxLDIxLDIyLDE0LDI1JzogJ3N0b3AnLCAgLy8g5pen77yIMjHjg7syMiDjgpLlpJbjgZnliY3vvIlcbiAgJzEsMic6ICdmdWxsJywgJzEsMTInOiAnZmVsJywgJzEsMTMnOiAnaG9sZCcsICcxLDE0JzogJ3N0b3AnLCAgLy8g5pen77yI6YCa44GX44Gu5rWB44KM44Gu5YmN77yJXG59O1xuXG4vLyBqb2LvvIjlrp/ooYzkuK0gb3Ig5pyA5b6M44Gu77yJ44O744Oh44OD44K744O844K444Gu6KGMIOKGkiB7c3RhZ2VzLCBjdXJyZW50KGluZGV4KSwgc3RhdGU6IHJ1bm5pbmd8b2t8bmd8c3RvcHBlZH1cbmZ1bmN0aW9uIGRlcml2ZVN0YWdlcyhraW5kLCBqb2IsIGxpbmVzKSB7XG4gIGNvbnN0IGRlZnMgPSBMRUFSTklOR19TVEFHRVNba2luZF0gPz8gTEVBUk5JTkdfU1RBR0VTLmZ1bGw7XG4gIGlmICgham9iKSByZXR1cm4geyBkZWZzLCBjdXJyZW50OiAtMSwgc3RhdGU6ICdpZGxlJyB9O1xuICBjb25zdCBmaW5pc2hlZCA9IGpvYi5waGFzZSA9PT0gJ2RvbmUnIHx8IGpvYi5lbmRlZF9hdCAhPSBudWxsIHx8IGpvYi5leGl0X2NvZGUgIT0gbnVsbDtcbiAgY29uc3Qgc2VjID0gam9iLnNhbXBsZT8uc2VjdGlvbiA/PyBudWxsO1xuICBsZXQgaWR4ID0gMDtcbiAgY29uc3QgYXQgPSBrZXkgPT4gZGVmcy5maW5kSW5kZXgoZCA9PiBkLmtleSA9PT0ga2V5KTtcbiAgY29uc3QgYnVtcCA9IGtleSA9PiB7IGNvbnN0IGkgPSBhdChrZXkpOyBpZiAoaSA+PSAwKSBpZHggPSBNYXRoLm1heChpZHgsIGkpOyB9O1xuICAvLyDmtYHjgozjga7mrrXvvIjmiYvpoIbnlarlj7fjg7twaGFzZSDjgYvjgonvvInjgILotbDooYzliY3jg4Hjgqfjg4Pjgq8g4oaSIFJlYWR544O7RCDihpIg5a2m57+SIOKGkiBOIOKGkiAyNVxuICBpZiAoam9iLnBoYXNlID09PSAncHJlX2NoZWNrJykgYnVtcCgnY2hrJyk7XG4gIGlmIChqb2IucGhhc2UgPT09ICdyZWFkeScgfHwgam9iLnBoYXNlID09PSAnZCcpIGJ1bXAoJ3JkJyk7XG4gIGNvbnN0IHNlY0lkeCA9IHNlYyA/IGRlZnMuZmluZEluZGV4KGQgPT4gZC5zZWN0aW9ucy5pbmNsdWRlcyhzZWMpKSA6IC0xO1xuICBjb25zdCBwaHMgPSBqb2Iuc2FtcGxlPy5waGFzZSA/PyBudWxsO1xuICBjb25zdCBwYXQgPSBqb2Iuc2FtcGxlPy5wYXR0ZXJuID8/IG51bGw7XG4gIGNvbnN0IHBoSWR4ID0gcGhzID8gZGVmcy5maW5kSW5kZXgoZCA9PiBkLnBoYXNlcz8uaW5jbHVkZXMocGhzKSkgOiAtMTtcbiAgY29uc3QgcGF0SWR4ID0gcGF0ID8gZGVmcy5maW5kSW5kZXgoZCA9PiBkLnBhdHRlcm5SZT8udGVzdChwYXQpKSA6IC0xO1xuICBpZiAoam9iLnN0ZXAgPT09IDIgfHwgKGpvYi5zdGVwID49IDEyICYmIGpvYi5zdGVwIDw9IDE0KSkge1xuICAgIC8vIOauteOBr+mAsuOCgOOBoOOBkeOBp+aIu+OCieOBquOBhO+8iHNlY3Rpb27jg7twaGFzZeODu3BhdHRlcm4g44Gu44Gp44KM44GL6YCy44KT44Gg5pa577yJXG4gICAgaWR4ID0gTWF0aC5tYXgoaWR4LCBzZWNJZHgsIHBoSWR4LCBwYXRJZHgpO1xuICB9XG4gIGlmIChqb2IucGhhc2UgPT09ICduJykgYnVtcCgnbicpO1xuICBpZiAoam9iLnN0ZXAgPT09IDI1KSBidW1wKCdvZmYnKTtcbiAgLy8g6YCy6KGM44Gu44Oh44OD44K744O844K477yI44GT44Gu44K444On44OW44Gu5YiG44Gg44GR77yJXG4gIGNvbnN0IHQwID0gam9iLnN0YXJ0ZWRfYXQgPyBEYXRlLnBhcnNlKGpvYi5zdGFydGVkX2F0KSAtIDUwMDAgOiAwO1xuICBjb25zdCBtaW5lID0gKGxpbmVzIHx8IFtdKS5maWx0ZXIobCA9PiB7XG4gICAgY29uc3QgdCA9IERhdGUucGFyc2UobC50aW1lKTtcbiAgICByZXR1cm4gTnVtYmVyLmlzTmFOKHQpIHx8IHQgPj0gdDA7XG4gIH0pO1xuICBmb3IgKGNvbnN0IGwgb2YgbWluZSkge1xuICAgIGRlZnMuZm9yRWFjaCgoZCwgaSkgPT4geyBpZiAoZC5tYXJrZXIgJiYgZC5tYXJrZXIudGVzdChsLm1lc3NhZ2UpKSBpZHggPSBNYXRoLm1heChpZHgsIGkpOyB9KTtcbiAgfVxuICAvLyDotbDooYzjga7miYvpoIbjgYzntYLjgo/jgaPjgZ/jgYLjgajvvIjkv53lrZjjgarjganvvIk6IOaJi+mghuOBrui1sOihjOODreOCsOOBjOatouOBvuOCiuOAgeacgOW+jOOBruauteOBjOOAjOS/neWtmOOAjeOBquOCiemAsuOCgeOCi1xuICBjb25zdCBsYXN0ID0gZGVmcy5maW5kSW5kZXgoZCA9PiBkLmFmdGVyKTsgIC8vIOOAjOS/neWtmOOAjeOBruaute+8iE4g44Gu5q6144Gv44Gd44Gu5b6M44KN77yJXG4gIGlmIChsYXN0ID49IDAgJiYgbWluZS5zb21lKGwgPT4gL+S/neWtmOOBl+OBvuOBl+OBn3zmm7jjgY3mj5vjgYjjgb7jgZvjgpN85LuY44GR44G+44GX44GffOWIpeWQjS8udGVzdChsLm1lc3NhZ2UpKSAmJiBpZHggPj0gbGFzdCAtIDEpIGlkeCA9IE1hdGgubWF4KGlkeCwgbGFzdCk7XG4gIGxldCBzdGF0ZSA9ICdydW5uaW5nJztcbiAgaWYgKGZpbmlzaGVkKSB7XG4gICAgY29uc3QgY29kZSA9IGpvYi5leGl0X2NvZGUgPz8gam9iLnJlc3VsdD8uZXhpdF9jb2RlO1xuICAgIHN0YXRlID0gY29kZSA9PT0gMCA/ICdvaycgOiAoY29kZSA9PT0gMTMwIHx8IGNvZGUgPT09IDE0MyB8fCBqb2Iuc3RvcF9yZXF1ZXN0ZWQgPyAnc3RvcHBlZCcgOiAnbmcnKTtcbiAgfVxuICAvLyDmiYvpoIYyIOOBp+ODgeOCp+ODg+OCryBOR++8iOe1guS6huOCs+ODvOODiSA477yJ4oaSIOatouOBvuOBo+OBn+auteOBr+ODgeOCp+ODg+OCr1xuICBpZiAoc3RhdGUgPT09ICduZycgJiYgKGpvYi5leGl0X2NvZGUgPz8gam9iLnJlc3VsdD8uZXhpdF9jb2RlKSA9PT0gOCkge1xuICAgIGNvbnN0IGNpID0gZGVmcy5maW5kSW5kZXgoZCA9PiBkLmtleSA9PT0gJ2NoZWNrJyk7XG4gICAgaWYgKGNpID49IDApIGlkeCA9IGNpO1xuICB9XG4gIHJldHVybiB7IGRlZnMsIGN1cnJlbnQ6IGlkeCwgc3RhdGUgfTtcbn1cbndpbmRvdy5kZXJpdmVTdGFnZXMgPSBkZXJpdmVTdGFnZXM7XG53aW5kb3cubGVhcm5pbmdLaW5kT2YgPSBqb2IgPT4gTEVBUk5JTkdfS0lORF9CWV9TVEVQU1tqb2I/LnN0ZXBzXSA/PyAnZnVsbCc7XG5cbmZ1bmN0aW9uIFN0YWdlUmFpbCh7IGRlZnMsIGN1cnJlbnQsIHN0YXRlIH0pIHtcbiAgY29uc3QgeyBJTkssIElOS19TT0ZULCBJTktfTVVURSwgSEFUQ0ggfSA9IHdpbmRvdztcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA0LCBhbGlnbkl0ZW1zOiAnc3RyZXRjaCcsIGZsZXhXcmFwOiAnd3JhcCcgfX0+XG4gICAgICB7ZGVmcy5tYXAoKGQsIGkpID0+IHtcbiAgICAgICAgY29uc3QgZG9uZSA9IHN0YXRlID09PSAnb2snIHx8IChjdXJyZW50ID49IDAgJiYgaSA8IGN1cnJlbnQpO1xuICAgICAgICBjb25zdCBub3cgPSAhZG9uZSAmJiBpID09PSBjdXJyZW50O1xuICAgICAgICBsZXQgY29sb3IgPSBJTktfTVVURSwgYm9yZGVyID0gSEFUQ0gsIGJnID0gJ3RyYW5zcGFyZW50JywgbWFyayA9IGAke2kgKyAxfWA7XG4gICAgICAgIGlmIChkb25lKSB7IGNvbG9yID0gJyM2OGQ0NjgnOyBib3JkZXIgPSAnIzJhNmMyYSc7IGJnID0gJyMwZTFlMGUnOyBtYXJrID0gJ+Kckyc7IH1cbiAgICAgICAgZWxzZSBpZiAobm93ICYmIHN0YXRlID09PSAncnVubmluZycpIHsgY29sb3IgPSAnIzc4YzhmMCc7IGJvcmRlciA9ICcjMzg4MGI4JzsgYmcgPSAnIzBlMWMyYSc7IG1hcmsgPSAn4pa2JzsgfVxuICAgICAgICBlbHNlIGlmIChub3cgJiYgc3RhdGUgPT09ICduZycpIHsgY29sb3IgPSAnI2YwNzA3MCc7IGJvcmRlciA9ICcjOTQzMDMwJzsgYmcgPSAnIzIyMGUwZSc7IG1hcmsgPSAn4pyXJzsgfVxuICAgICAgICBlbHNlIGlmIChub3cgJiYgc3RhdGUgPT09ICdzdG9wcGVkJykgeyBjb2xvciA9ICcjZjBjODRhJzsgYm9yZGVyID0gJyNiODkwMzAnOyBiZyA9ICcjMjIxYzA4JzsgbWFyayA9ICfilqAnOyB9XG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgPGRpdiBrZXk9e2Qua2V5fSB0aXRsZT17ZC5oaW50fSBzdHlsZT17eyBib3JkZXI6IGAxLjJweCBzb2xpZCAke2JvcmRlcn1gLCBiYWNrZ3JvdW5kOiBiZywgY29sb3IsIGJvcmRlclJhZGl1czogNCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6ICcycHggOHB4JywgZm9udFNpemU6IDEyLCBmb250V2VpZ2h0OiBub3cgPyA3MDAgOiA0MDAsIHdoaXRlU3BhY2U6ICdub3dyYXAnIH19PlxuICAgICAgICAgICAgPHNwYW4gc3R5bGU9e3sgbWFyZ2luUmlnaHQ6IDUgfX0+e21hcmt9PC9zcGFuPntkLmxhYmVsfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICApO1xuICAgICAgfSl9XG4gICAgPC9kaXY+XG4gICk7XG59XG53aW5kb3cuU3RhZ2VSYWlsID0gU3RhZ2VSYWlsO1xuIl0sIm1hcHBpbmdzIjoiOzswQkFDQSx1S0FBQUEsQ0FBQSxFQUFBQyxDQUFBLEVBQUFDLENBQUEsd0JBQUFDLE1BQUEsR0FBQUEsTUFBQSxPQUFBQyxDQUFBLEdBQUFGLENBQUEsQ0FBQUcsUUFBQSxrQkFBQUMsQ0FBQSxHQUFBSixDQUFBLENBQUFLLFdBQUEsOEJBQUFDLEVBQUFOLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsUUFBQUMsQ0FBQSxHQUFBTCxDQUFBLElBQUFBLENBQUEsQ0FBQU0sU0FBQSxZQUFBQyxTQUFBLEdBQUFQLENBQUEsR0FBQU8sU0FBQSxFQUFBQyxDQUFBLEdBQUFDLE1BQUEsQ0FBQUMsTUFBQSxDQUFBTCxDQUFBLENBQUFDLFNBQUEsVUFBQUssbUJBQUEsQ0FBQUgsQ0FBQSx1QkFBQVYsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsUUFBQUUsQ0FBQSxFQUFBQyxDQUFBLEVBQUFHLENBQUEsRUFBQUksQ0FBQSxNQUFBQyxDQUFBLEdBQUFYLENBQUEsUUFBQVksQ0FBQSxPQUFBQyxDQUFBLEtBQUFGLENBQUEsS0FBQWIsQ0FBQSxLQUFBZ0IsQ0FBQSxFQUFBcEIsQ0FBQSxFQUFBcUIsQ0FBQSxFQUFBQyxDQUFBLEVBQUFOLENBQUEsRUFBQU0sQ0FBQSxDQUFBQyxJQUFBLENBQUF2QixDQUFBLE1BQUFzQixDQUFBLFdBQUFBLEVBQUFyQixDQUFBLEVBQUFDLENBQUEsV0FBQU0sQ0FBQSxHQUFBUCxDQUFBLEVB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
