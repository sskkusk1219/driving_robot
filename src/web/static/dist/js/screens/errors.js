// 自動生成: js/screens/errors.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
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
// ── Errors screen（RPD_Phase_20261120_ErrorLog）─────────────────────────
// 左: エラーのできごと一覧（新しい順。日時・赤/黄・きっかけ・題名・回数。確認済みは薄く）。上に絞り込みと一括操作。
// 右: 選んだ 1 件の詳細（題名・日時・きっかけ・本文・関連・直前の進行メッセージ）。確認済み・削除・セッションのログへ。
// サーバーが error_events に記録したものを GET /api/v1/errors で読む。

var ERR_SOURCE_LABEL = {
  job: 'ジョブ',
  emergency: '非常停止',
  idle: '待機中',
  prepare: '計画の準備',
  sequence: 'シーケンス',
  server: 'サーバー',
  browser: '画面'
};
var ERR_JOB_KIND_LABEL = {
  learning: '学習運転',
  mode_drive: '自動運転（モード走行）',
  schedule: '自動運転（スケジュール）',
  interactive: '対話ジョブ',
  init_only: '初期化',
  ign_off: 'IGN-OFF'
};
var ERR_PAGE = 50;
var ERR_RED = '#e06666';
var ERR_YELLOW = '#f0c84a';
function errLevelColor(level) {
  return level === 'ERROR' ? ERR_RED : ERR_YELLOW;
}
function errLevelLabel(level) {
  return level === 'ERROR' ? 'エラー' : '警告';
}
function errFmt(t) {
  return t ? new Date(t).toLocaleString('ja-JP') : '';
}
function ErrorsScreen() {
  var _React = React,
    useState = _React.useState,
    useEffect = _React.useEffect,
    useContext = _React.useContext;
  var _useContext = useContext(window.AppContext),
    apiFetch = _useContext.apiFetch,
    setNav = _useContext.setNav,
    controlRole = _useContext.controlRole;
  var isViewer = controlRole === 'viewer'; // 閲覧中はエラーの削除を押せない
  var _window = window,
    Btn = _window.Btn,
    Note = _window.Note,
    ConfirmStopPopup = _window.ConfirmStopPopup,
    INK = _window.INK,
    PAPER_2 = _window.PAPER_2,
    HATCH = _window.HATCH;
  var _useState = useState(null),
    _useState2 = _slicedToArray(_useState, 2),
    items = _useState2[0],
    setItems = _useState2[1]; // null = 読み込み中
  var _useState3 = useState(0),
    _useState4 = _slicedToArray(_useState3, 2),
    total = _useState4[0],
    setTotal = _useState4[1];
  var _useState5 = useState(''),
    _useState6 = _slicedToArray(_useState5, 2),
    level = _useState6[0],
    setLevel = _useState6[1]; // '' = すべて / 'ERROR' / 'WARNING'
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    unackOnly = _useState8[0],
    setUnackOnly = _useState8[1];
  var _useState9 = useState(null),
    _useState0 = _slicedToArray(_useState9, 2),
    selectedId = _useState0[0],
    setSelectedId = _useState0[1];
  var _useState1 = useState(null),
    _useState10 = _slicedToArray(_useState1, 2),
    confirm = _useState10[0],
    setConfirm = _useState10[1]; // { message, onYes }

  function query(offset) {
    var p = new URLSearchParams({
      limit: String(ERR_PAGE),
      offset: String(offset)
    });
    if (level) p.set('level', level);
    if (unackOnly) p.set('unacknowledged', 'true');
    return "/api/v1/errors?".concat(p.toString());
  }
  function load() {
    return _load.apply(this, arguments);
  }
  function _load() {
    _load = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var d;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return apiFetch('GET', query(0));
          case 1:
            d = _context.v;
            if (d) {
              setItems(d.items);
              setTotal(d.total);
            } else if (items === null) {
              setItems([]);
            }
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }));
    return _load.apply(this, arguments);
  }
  function loadMore() {
    return _loadMore.apply(this, arguments);
  }
  function _loadMore() {
    _loadMore = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var d;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return apiFetch('GET', query(items.length));
          case 1:
            d = _context2.v;
            if (d) {
              setItems(function (prev) {
                return [].concat(_toConsumableArray(prev), _toConsumableArray(d.items));
              });
              setTotal(d.total);
            }
          case 2:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return _loadMore.apply(this, arguments);
  }
  useEffect(function () {
    load();
  }, [level, unackOnly]);
  function acknowledgeAll() {
    return _acknowledgeAll.apply(this, arguments);
  }
  function _acknowledgeAll() {
    _acknowledgeAll = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var r;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return apiFetch('POST', '/api/v1/errors/acknowledge-all');
          case 1:
            r = _context3.v;
            if (r) load();
          case 2:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return _acknowledgeAll.apply(this, arguments);
  }
  function deleteAcknowledged() {
    return _deleteAcknowledged.apply(this, arguments);
  }
  function _deleteAcknowledged() {
    _deleteAcknowledged = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var r;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            setConfirm(null);
            _context4.n = 1;
            return apiFetch('DELETE', '/api/v1/errors/acknowledged');
          case 1:
            r = _context4.v;
            if (r) {
              setSelectedId(null);
              load();
            }
          case 2:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return _deleteAcknowledged.apply(this, arguments);
  }
  var rowStyle = function rowStyle(on) {
    return {
      padding: '8px 12px',
      borderRadius: 4,
      cursor: 'pointer',
      background: on ? 'rgba(200,146,42,0.14)' : PAPER_2,
      border: "".concat(on ? 2 : 1, "px solid ").concat(on ? INK : HATCH)
    };
  };
  var filterBtn = function filterBtn(label, on, onClick) {
    return /*#__PURE__*/React.createElement(Btn, {
      primary: on,
      onClick: onClick
    }, label);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flex: 1,
      minHeight: 0,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 clamp(240px, 26%, 340px)',
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      flexShrink: 0
    }
  }, filterBtn('すべて', level === '', function () {
    return setLevel('');
  }), filterBtn('エラー', level === 'ERROR', function () {
    return setLevel('ERROR');
  }), filterBtn('警告', level === 'WARNING', function () {
    return setLevel('WARNING');
  }), filterBtn('未確認のみ', unackOnly, function () {
    return setUnackOnly(function (v) {
      return !v;
    });
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: acknowledgeAll
  }, "\u3059\u3079\u3066\u78BA\u8A8D\u6E08\u307F\u306B\u3059\u308B"), /*#__PURE__*/React.createElement(Btn, {
    danger: true,
    disabled: isViewer,
    onClick: function onClick() {
      return setConfirm({
        message: '確認済みのエラーをすべて削除しますか？',
        onYes: deleteAcknowledged
      });
    }
  }, "\u78BA\u8A8D\u6E08\u307F\u3092\u524A\u9664")), items === null ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026") : items.length === 0 ? /*#__PURE__*/React.createElement(Note, null, "\u30A8\u30E9\u30FC\u306E\u8A18\u9332\u304C\u3042\u308A\u307E\u305B\u3093\u3002") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      overflowY: 'auto',
      flex: 1,
      minHeight: 0
    }
  }, items.map(function (e) {
    var _ERR_SOURCE_LABEL$e$s;
    return /*#__PURE__*/React.createElement("div", {
      key: e.id,
      onClick: function onClick() {
        return setSelectedId(e.id);
      },
      style: _objectSpread(_objectSpread({}, rowStyle(selectedId === e.id)), {}, {
        opacity: e.acknowledged_at ? 0.5 : 1
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: '#888'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: errLevelColor(e.level),
        fontWeight: 700
      }
    }, errLevelLabel(e.level)), "\u3000".concat((_ERR_SOURCE_LABEL$e$s = ERR_SOURCE_LABEL[e.source]) !== null && _ERR_SOURCE_LABEL$e$s !== void 0 ? _ERR_SOURCE_LABEL$e$s : e.source, "\u3000").concat(errFmt(e.last_at)), e.count > 1 ? "\u3000\xD7".concat(e.count) : ''), /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 13,
        lineHeight: 1.35,
        wordBreak: 'break-all'
      }
    }, e.title));
  }), items.length < total && /*#__PURE__*/React.createElement(Btn, {
    onClick: loadMore
  }, "\u3055\u3089\u306B\u8AAD\u307F\u8FBC\u3080\uFF08", items.length, " / ", total, " \u4EF6\uFF09"))), /*#__PURE__*/React.createElement("div", {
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
  }, selectedId !== null ? /*#__PURE__*/React.createElement(ErrorDetail, {
    key: selectedId,
    eventId: selectedId,
    setConfirm: setConfirm,
    onChanged: load,
    onDeleted: function onDeleted() {
      setSelectedId(null);
      load();
    },
    onOpenSession: function onOpenSession(sid) {
      try {
        localStorage.setItem('drv_logs_open_session', sid);
      } catch (e) {/* 保存できなければログページを開くだけ */}
      setNav('logs');
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u5DE6\u306E\u4E00\u89A7\u304B\u3089\u30A8\u30E9\u30FC\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002")), confirm && /*#__PURE__*/React.createElement(ConfirmStopPopup, {
    message: confirm.message,
    onYes: confirm.onYes,
    onNo: function onNo() {
      return setConfirm(null);
    }
  }));
}
function ErrorDetail(_ref) {
  var _ERR_JOB_KIND_LABEL$e, _ERR_SOURCE_LABEL$e$s2;
  var eventId = _ref.eventId,
    setConfirm = _ref.setConfirm,
    onChanged = _ref.onChanged,
    onDeleted = _ref.onDeleted,
    onOpenSession = _ref.onOpenSession;
  var _React2 = React,
    useState = _React2.useState,
    useEffect = _React2.useEffect,
    useContext = _React2.useContext;
  var _useContext2 = useContext(window.AppContext),
    apiFetch = _useContext2.apiFetch,
    controlRole = _useContext2.controlRole;
  var isViewer = controlRole === 'viewer';
  var _window2 = window,
    Btn = _window2.Btn,
    INK = _window2.INK,
    INK_SOFT = _window2.INK_SOFT,
    INK_MUTE = _window2.INK_MUTE,
    HATCH = _window2.HATCH,
    PAPER = _window2.PAPER;
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    e = _useState12[0],
    setE = _useState12[1]; // null = 読み込み中

  useEffect(function () {
    var alive = true;
    apiFetch('GET', "/api/v1/errors/".concat(eventId)).then(function (d) {
      if (alive && d) setE(d);
    });
    return function () {
      alive = false;
    };
  }, [eventId]);
  if (e === null) return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#888'
    }
  }, "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026");
  function toggleAck() {
    return _toggleAck.apply(this, arguments);
  }
  function _toggleAck() {
    _toggleAck = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var r;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            _context5.n = 1;
            return apiFetch('POST', "/api/v1/errors/".concat(e.id, "/").concat(e.acknowledged_at ? 'unacknowledge' : 'acknowledge'));
          case 1:
            r = _context5.v;
            if (r) {
              setE(r);
              onChanged();
            }
          case 2:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    return _toggleAck.apply(this, arguments);
  }
  function remove() {
    return _remove.apply(this, arguments);
  }
  function _remove() {
    _remove = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
      var r;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            setConfirm(null);
            _context6.n = 1;
            return apiFetch('DELETE', "/api/v1/errors/".concat(e.id));
          case 1:
            r = _context6.v;
            if (r) onDeleted();
          case 2:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    return _remove.apply(this, arguments);
  }
  var msgs = e.context && e.context.messages || [];
  var colorOf = function colorOf(lv) {
    return lv === 'ERROR' || lv === 'CRITICAL' ? '#f07070' : lv === 'WARNING' ? '#f0c84a' : INK;
  };
  var related = [e.job_kind ? ['ジョブの種類', (_ERR_JOB_KIND_LABEL$e = ERR_JOB_KIND_LABEL[e.job_kind]) !== null && _ERR_JOB_KIND_LABEL$e !== void 0 ? _ERR_JOB_KIND_LABEL$e : e.job_kind] : null, e.job_id ? ['ジョブ ID', e.job_id] : null, e.vehicle_id ? ['車', e.vehicle_id] : null, e.session_id ? ['セッション ID', e.session_id] : null, e.sequence_name ? ['シーケンス', e.sequence_name] : null].filter(Boolean);
  var timeOf = function timeOf(m) {
    try {
      return new Date(m.time).toLocaleTimeString('ja-JP');
    } catch (x) {
      return '';
    }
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
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      wordBreak: 'break-all'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: errLevelColor(e.level),
      marginRight: 8
    }
  }, errLevelLabel(e.level)), e.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: INK_SOFT,
      marginTop: 2
    }
  }, "".concat((_ERR_SOURCE_LABEL$e$s2 = ERR_SOURCE_LABEL[e.source]) !== null && _ERR_SOURCE_LABEL$e$s2 !== void 0 ? _ERR_SOURCE_LABEL$e$s2 : e.source, "\u3000\u6700\u521D ").concat(errFmt(e.first_at), "\u3000\u6700\u5F8C ").concat(errFmt(e.last_at), "\u3000").concat(e.count, " \u56DE"), e.acknowledged_at ? "\u3000\u78BA\u8A8D\u6E08\u307F ".concat(errFmt(e.acknowledged_at)) : ''), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 6,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: toggleAck
  }, e.acknowledged_at ? '確認済みを戻す' : '確認済みにする'), /*#__PURE__*/React.createElement(Btn, {
    danger: true,
    disabled: isViewer,
    onClick: function onClick() {
      return setConfirm({
        message: 'このエラーを削除しますか？',
        onYes: remove
      });
    }
  }, "\u524A\u9664"), e.session_id && /*#__PURE__*/React.createElement(Btn, {
    onClick: function onClick() {
      return onOpenSession(e.session_id);
    }
  }, "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u30ED\u30B0\u3092\u958B\u304F"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      marginBottom: 4
    }
  }, "\u672C\u6587"), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1px solid ".concat(HATCH),
      borderRadius: 3,
      padding: '6px 10px',
      background: PAPER,
      fontSize: 13,
      lineHeight: 1.5,
      whiteSpace: 'pre-wrap',
      wordBreak: 'break-all'
    }
  }, e.detail || '（本文なし）')), related.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      marginBottom: 4
    }
  }, "\u95A2\u9023"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.6
    }
  }, related.map(function (_ref2) {
    var _ref3 = _slicedToArray(_ref2, 2),
      k = _ref3[0],
      v = _ref3[1];
    return /*#__PURE__*/React.createElement("div", {
      key: k
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: INK_SOFT,
        display: 'inline-block',
        minWidth: 110
      }
    }, k), v);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: 120
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      marginBottom: 4
    }
  }, "\u76F4\u524D\u306E\u9032\u884C\u30E1\u30C3\u30BB\u30FC\u30B8", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: INK_SOFT,
      marginLeft: 8
    }
  }, msgs.length, " \u884C")), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1px solid ".concat(HATCH),
      borderRadius: 3,
      padding: '6px 10px',
      background: PAPER,
      fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
      fontSize: 12,
      lineHeight: 1.45
    }
  }, msgs.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: INK_MUTE
    }
  }, "\u30E1\u30C3\u30BB\u30FC\u30B8\u306F\u3042\u308A\u307E\u305B\u3093") : msgs.map(function (m, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-all',
        color: colorOf(m.level)
      }
    }, "[".concat(timeOf(m), "] ").concat(m.text));
  })))));
}
window.ErrorsScreen = ErrorsScreen;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsIm93bktleXMiLCJrZXlzIiwiZ2V0T3duUHJvcGVydHlTeW1ib2xzIiwiZmlsdGVyIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yIiwicHVzaCIsImFwcGx5IiwiX29iamVjdFNwcmVhZCIsImFyZ3VtZW50cyIsImZvckVhY2giLCJfZGVmaW5lUHJvcGVydHkiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JzIiwiZGVmaW5lUHJvcGVydGllcyIsIl90b1Byb3BlcnR5S2V5IiwiX3RvUHJpbWl0aXZlIiwiX3R5cGVvZiIsInRvUHJpbWl0aXZlIiwiU3RyaW5nIiwiTnVtYmVyIiwiYXN5bmNHZW5lcmF0b3JTdGVwIiwiUHJvbWlzZSIsInJlc29sdmUiLCJ0aGVuIiwiX2FzeW5jVG9HZW5lcmF0b3IiLCJfbmV4dCIsIl90aHJvdyIsIl9zbGljZWRUb0FycmF5IiwiX2FycmF5V2l0aEhvbGVzIiwiX2l0ZXJhYmxlVG9BcnJheUxpbWl0IiwiX3Vuc3VwcG9ydGVkSXRlcmFibGVUb0FycmF5IiwiX25vbkl0ZXJhYmxlUmVzdCIsIl9hcnJheUxpa2VUb0FycmF5IiwidG9TdHJpbmciLCJzbGljZSIsImNvbnN0cnVjdG9yIiwibmFtZSIsIkFycmF5IiwiZnJvbSIsInRlc3QiLCJuZXh0IiwiaXNBcnJheSIsIkVSUl9TT1VSQ0VfTEFCRUwiLCJqb2IiLCJlbWVyZ2VuY3kiLCJpZGxlIiwicHJlcGFyZSIsInNlcXVlbmNlIiwic2VydmVyIiwiYnJvd3NlciIsIkVSUl9KT0JfS0lORF9MQUJFTCIsImxlYXJuaW5nIiwibW9kZV9kcml2ZSIsInNjaGVkdWxlIiwiaW50ZXJhY3RpdmUiLCJpbml0X29ubHkiLCJpZ25fb2ZmIiwiRVJSX1BBR0UiLCJFUlJfUkVEIiwiRVJSX1lFTExPVyIsImVyckxldmVsQ29sb3IiLCJsZXZlbCIsImVyckxldmVsTGFiZWwiLCJlcnJGbXQiLCJEYXRlIiwidG9Mb2NhbGVTdHJpbmciLCJFcnJvcnNTY3JlZW4iLCJfUmVhY3QiLCJSZWFjdCIsInVzZVN0YXRlIiwidXNlRWZmZWN0IiwidXNlQ29udGV4dCIsIl91c2VDb250ZXh0Iiwid2luZG93IiwiQXBwQ29udGV4dCIsImFwaUZldGNoIiwic2V0TmF2IiwiY29udHJvbFJvbGUiLCJpc1ZpZXdlciIsIl93aW5kb3ciLCJCdG4iLCJOb3RlIiwiQ29uZmlybVN0b3BQb3B1cCIsIklOSyIsIlBBUEVSXzIiLCJIQVRDSCIsIl91c2VTdGF0ZSIsIl91c2VTdGF0ZTIiLCJpdGVtcyIsInNldEl0ZW1zIiwiX3VzZVN0YXRlMyIsIl91c2VTdGF0ZTQiLCJ0b3RhbCIsInNldFRvdGFsIiwiX3VzZVN0YXRlNSIsIl91c2VTdGF0ZTYiLCJzZXRMZXZlbCIsIl91c2VTdGF0ZTciLCJfdXNlU3RhdGU4IiwidW5hY2tPbmx5Iiwic2V0VW5hY2tPbmx5IiwiX3VzZVN0YXRlOSIsIl91c2VTdGF0ZTAiLCJzZWxlY3RlZElkIiwic2V0U2VsZWN0ZWRJZCIsIl91c2VTdGF0ZTEiLCJfdXNlU3RhdGUxMCIsImNvbmZpcm0iLCJzZXRDb25maXJtIiwicXVlcnkiLCJvZmZzZXQiLCJVUkxTZWFyY2hQYXJhbXMiLCJsaW1pdCIsInNldCIsImNvbmNhdCIsImxvYWQiLCJfbG9hZCIsIl9jYWxsZWUiLCJfY29udGV4dCIsImxvYWRNb3JlIiwiX2xvYWRNb3JlIiwiX2NhbGxlZTIiLCJfY29udGV4dDIiLCJwcmV2IiwiX3RvQ29uc3VtYWJsZUFycmF5IiwiYWNrbm93bGVkZ2VBbGwiLCJfYWNrbm93bGVkZ2VBbGwiLCJfY2FsbGVlMyIsIl9jb250ZXh0MyIsImRlbGV0ZUFja25vd2xlZGdlZCIsIl9kZWxldGVBY2tub3dsZWRnZWQiLCJfY2FsbGVlNCIsIl9jb250ZXh0NCIsInJvd1N0eWxlIiwib24iLCJwYWRkaW5nIiwiYm9yZGVyUmFkaXVzIiwiY3Vyc29yIiwiYmFja2dyb3VuZCIsImJvcmRlciIsImZpbHRlckJ0biIsImxhYmVsIiwib25DbGljayIsImNyZWF0ZUVsZW1lbnQiLCJwcmltYXJ5Iiwic3R5bGUiLCJkaXNwbGF5IiwiZ2FwIiwiZmxleCIsIm1pbkhlaWdodCIsInBvc2l0aW9uIiwiZmxleERpcmVjdGlvbiIsImZsZXhXcmFwIiwiZmxleFNocmluayIsImRhbmdlciIsImRpc2FibGVkIiwibWVzc2FnZSIsIm9uWWVzIiwiZm9udFNpemUiLCJjb2xvciIsIm92ZXJmbG93WSIsIm1hcCIsIl9FUlJfU09VUkNFX0xBQkVMJGUkcyIsImtleSIsImlkIiwib3BhY2l0eSIsImFja25vd2xlZGdlZF9hdCIsImZvbnRXZWlnaHQiLCJzb3VyY2UiLCJsYXN0X2F0IiwiY291bnQiLCJsaW5lSGVpZ2h0Iiwid29yZEJyZWFrIiwidGl0bGUiLCJtaW5XaWR0aCIsIkVycm9yRGV0YWlsIiwiZXZlbnRJZCIsIm9uQ2hhbmdlZCIsIm9uRGVsZXRlZCIsIm9uT3BlblNlc3Npb24iLCJzaWQiLCJsb2NhbFN0b3JhZ2UiLCJzZXRJdGVtIiwib25ObyIsIl9yZWYiLCJfRVJSX0pPQl9LSU5EX0xBQkVMJGUiLCJfRVJSX1NPVVJDRV9MQUJFTCRlJHMyIiwiX1JlYWN0MiIsIl91c2VDb250ZXh0MiIsIl93aW5kb3cyIiwiSU5LX1NPRlQiLCJJTktfTVVURSIsIlBBUEVSIiwiX3VzZVN0YXRlMTEiLCJfdXNlU3RhdGUxMiIsInNldEUiLCJhbGl2ZSIsInRvZ2dsZUFjayIsIl90b2dnbGVBY2siLCJfY2FsbGVlNSIsIl9jb250ZXh0NSIsInJlbW92ZSIsIl9yZW1vdmUiLCJfY2FsbGVlNiIsIl9jb250ZXh0NiIsIm1zZ3MiLCJjb250ZXh0IiwibWVzc2FnZXMiLCJjb2xvck9mIiwibHYiLCJyZWxhdGVkIiwiam9iX2tpbmQiLCJqb2JfaWQiLCJ2ZWhpY2xlX2lkIiwic2Vzc2lvbl9pZCIsInNlcXVlbmNlX25hbWUiLCJCb29sZWFuIiwidGltZU9mIiwidGltZSIsInRvTG9jYWxlVGltZVN0cmluZyIsIngiLCJtYXJnaW5SaWdodCIsIm1hcmdpblRvcCIsImZpcnN0X2F0IiwibWFyZ2luQm90dG9tIiwid2hpdGVTcGFjZSIsImRldGFpbCIsIl9yZWYyIiwiX3JlZjMiLCJrIiwibWFyZ2luTGVmdCIsImZvbnRGYW1pbHkiLCJ0ZXh0Il0sInNvdXJjZXMiOlsiL3N0YXRpYy9qcy9zY3JlZW5zL2Vycm9ycy5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyDilIDilIAgRXJyb3JzIHNjcmVlbu+8iFJQRF9QaGFzZV8yMDI2MTEyMF9FcnJvckxvZ++8ieKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8g5bemOiDjgqjjg6njg7zjga7jgafjgY3jgZTjgajkuIDopqfvvIjmlrDjgZfjgYTpoIbjgILml6XmmYLjg7votaQv6buE44O744GN44Gj44GL44GR44O76aGM5ZCN44O75Zue5pWw44CC56K66KqN5riI44G/44Gv6JaE44GP77yJ44CC5LiK44Gr57We44KK6L6844G/44Go5LiA5ous5pON5L2c44CCXG4vLyDlj7M6IOmBuOOCk+OBoCAxIOS7tuOBruips+e0sO+8iOmhjOWQjeODu+aXpeaZguODu+OBjeOBo+OBi+OBkeODu+acrOaWh+ODu+mWoumAo+ODu+ebtOWJjeOBrumAsuihjOODoeODg+OCu+ODvOOCuO+8ieOAgueiuuiqjea4iOOBv+ODu+WJiumZpOODu+OCu+ODg+OCt+ODp+ODs+OBruODreOCsOOBuOOAglxuLy8g44K144O844OQ44O844GMIGVycm9yX2V2ZW50cyDjgavoqJjpjLLjgZfjgZ/jgoLjga7jgpIgR0VUIC9hcGkvdjEvZXJyb3JzIOOBp+iqreOCgOOAglxuXG5jb25zdCBFUlJfU09VUkNFX0xBQkVMID0ge1xuICBqb2I6ICfjgrjjg6fjg5YnLFxuICBlbWVyZ2VuY3k6ICfpnZ7luLjlgZzmraInLFxuICBpZGxlOiAn5b6F5qmf5LitJyxcbiAgcHJlcGFyZTogJ+ioiOeUu+OBrua6luWCmScsXG4gIHNlcXVlbmNlOiAn44K344O844Kx44Oz44K5JyxcbiAgc2VydmVyOiAn44K144O844OQ44O8JyxcbiAgYnJvd3NlcjogJ+eUu+mdoicsXG59O1xuXG5jb25zdCBFUlJfSk9CX0tJTkRfTEFCRUwgPSB7XG4gIGxlYXJuaW5nOiAn5a2m57+S6YGL6LuiJyxcbiAgbW9kZV9kcml2ZTogJ+iHquWLlemBi+i7ou+8iOODouODvOODiei1sOihjO+8iScsXG4gIHNjaGVkdWxlOiAn6Ieq5YuV6YGL6Lui77yI44K544Kx44K444Ol44O844Or77yJJyxcbiAgaW50ZXJhY3RpdmU6ICflr77oqbHjgrjjg6fjg5YnLFxuICBpbml0X29ubHk6ICfliJ3mnJ/ljJYnLFxuICBpZ25fb2ZmOiAnSUdOLU9GRicsXG59O1xuXG5jb25zdCBFUlJfUEFHRSA9IDUwO1xuY29uc3QgRVJSX1JFRCA9ICcjZTA2NjY2JztcbmNvbnN0IEVSUl9ZRUxMT1cgPSAnI2YwYzg0YSc7XG5cbmZ1bmN0aW9uIGVyckxldmVsQ29sb3IobGV2ZWwpIHsgcmV0dXJuIGxldmVsID09PSAnRVJST1InID8gRVJSX1JFRCA6IEVSUl9ZRUxMT1c7IH1cbmZ1bmN0aW9uIGVyckxldmVsTGFiZWwobGV2ZWwpIHsgcmV0dXJuIGxldmVsID09PSAnRVJST1InID8gJ+OCqOODqeODvCcgOiAn6K2m5ZGKJzsgfVxuZnVuY3Rpb24gZXJyRm10KHQpIHsgcmV0dXJuIHQgPyBuZXcgRGF0ZSh0KS50b0xvY2FsZVN0cmluZygnamEtSlAnKSA6ICcnOyB9XG5cbmZ1bmN0aW9uIEVycm9yc1NjcmVlbigpIHtcbiAgY29uc3QgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0LCB1c2VDb250ZXh0IH0gPSBSZWFjdDtcbiAgY29uc3QgeyBhcGlGZXRjaCwgc2V0TmF2LCBjb250cm9sUm9sZSB9ID0gdXNlQ29udGV4dCh3aW5kb3cuQXBwQ29udGV4dCk7XG4gIGNvbnN0IGlzVmlld2VyID0gY29udHJvbFJvbGUgPT09ICd2aWV3ZXInOyAvLyDplrLopqfkuK3jga/jgqjjg6njg7zjga7liYrpmaTjgpLmirzjgZvjgarjgYRcbiAgY29uc3QgeyBCdG4sIE5vdGUsIENvbmZpcm1TdG9wUG9wdXAsIElOSywgUEFQRVJfMiwgSEFUQ0ggfSA9IHdpbmRvdztcblxuICBjb25zdCBbaXRlbXMsIHNldEl0ZW1zXSA9IHVzZVN0YXRlKG51bGwpOyAgICAgICAgICAvLyBudWxsID0g6Kqt44G/6L6844G/5LitXG4gIGNvbnN0IFt0b3RhbCwgc2V0VG90YWxdID0gdXNlU3RhdGUoMCk7XG4gIGNvbnN0IFtsZXZlbCwgc2V0TGV2ZWxdID0gdXNlU3RhdGUoJycpOyAgICAgICAgICAgLy8gJycgPSDjgZnjgbnjgaYgLyAnRVJST1InIC8gJ1dBUk5JTkcnXG4gIGNvbnN0IFt1bmFja09ubHksIHNldFVuYWNrT25seV0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtzZWxlY3RlZElkLCBzZXRTZWxlY3RlZElkXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbY29uZmlybSwgc2V0Q29uZmlybV0gPSB1c2VTdGF0ZShudWxsKTsgICAgICAvLyB7IG1lc3NhZ2UsIG9uWWVzIH1cblxuICBmdW5jdGlvbiBxdWVyeShvZmZzZXQpIHtcbiAgICBjb25zdCBwID0gbmV3IFVSTFNlYXJjaFBhcmFtcyh7IGxpbWl0OiBTdHJpbmcoRVJSX1BBR0UpLCBvZmZzZXQ6IFN0cmluZyhvZmZzZXQpIH0pO1xuICAgIGlmIChsZXZlbCkgcC5zZXQoJ2xldmVsJywgbGV2ZWwpO1xuICAgIGlmICh1bmFja09ubHkpIHAuc2V0KCd1bmFja25vd2xlZGdlZCcsICd0cnVlJyk7XG4gICAgcmV0dXJuIGAvYXBpL3YxL2Vycm9ycz8ke3AudG9TdHJpbmcoKX1gO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gbG9hZCgpIHtcbiAgICBjb25zdCBkID0gYXdhaXQgYXBpRmV0Y2goJ0dFVCcsIHF1ZXJ5KDApKTtcbiAgICBpZiAoZCkgeyBzZXRJdGVtcyhkLml0ZW1zKTsgc2V0VG90YWwoZC50b3RhbCk7IH0gZWxzZSBpZiAoaXRlbXMgPT09IG51bGwpIHsgc2V0SXRlbXMoW10pOyB9XG4gIH1cbiAgYXN5bmMgZnVuY3Rpb24gbG9hZE1vcmUoKSB7XG4gICAgY29uc3QgZCA9IGF3YWl0IGFwaUZldGNoKCdHRVQnLCBxdWVyeShpdGVtcy5sZW5ndGgpKTtcbiAgICBpZiAoZCkgeyBzZXRJdGVtcyhwcmV2ID0+IFsuLi5wcmV2LCAuLi5kLml0ZW1zXSk7IHNldFRvdGFsKGQudG90YWwpOyB9XG4gIH1cbiAgdXNlRWZmZWN0KCgpID0+IHsgbG9hZCgpOyB9LCBbbGV2ZWwsIHVuYWNrT25seV0pO1xuXG4gIGFzeW5jIGZ1bmN0aW9uIGFja25vd2xlZGdlQWxsKCkge1xuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL2Vycm9ycy9hY2tub3dsZWRnZS1hbGwnKTtcbiAgICBpZiAocikgbG9hZCgpO1xuICB9XG4gIGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZUFja25vd2xlZGdlZCgpIHtcbiAgICBzZXRDb25maXJtKG51bGwpO1xuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnREVMRVRFJywgJy9hcGkvdjEvZXJyb3JzL2Fja25vd2xlZGdlZCcpO1xuICAgIGlmIChyKSB7IHNldFNlbGVjdGVkSWQobnVsbCk7IGxvYWQoKTsgfVxuICB9XG5cbiAgY29uc3Qgcm93U3R5bGUgPSBvbiA9PiAoe1xuICAgIHBhZGRpbmc6ICc4cHggMTJweCcsIGJvcmRlclJhZGl1czogNCwgY3Vyc29yOiAncG9pbnRlcicsXG4gICAgYmFja2dyb3VuZDogb24gPyAncmdiYSgyMDAsMTQ2LDQyLDAuMTQpJyA6IFBBUEVSXzIsXG4gICAgYm9yZGVyOiBgJHtvbiA/IDIgOiAxfXB4IHNvbGlkICR7b24gPyBJTksgOiBIQVRDSH1gLFxuICB9KTtcbiAgY29uc3QgZmlsdGVyQnRuID0gKGxhYmVsLCBvbiwgb25DbGljaykgPT4gKFxuICAgIDxCdG4gcHJpbWFyeT17b259IG9uQ2xpY2s9e29uQ2xpY2t9PntsYWJlbH08L0J0bj5cbiAgKTtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDEyLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAsIHBvc2l0aW9uOiAncmVsYXRpdmUnIH19PlxuICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAnMCAwIGNsYW1wKDI0MHB4LCAyNiUsIDM0MHB4KScsIG1pbkhlaWdodDogMCwgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA4IH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA2LCBmbGV4V3JhcDogJ3dyYXAnLCBmbGV4U2hyaW5rOiAwIH19PlxuICAgICAgICAgIHtmaWx0ZXJCdG4oJ+OBmeOBueOBpicsIGxldmVsID09PSAnJywgKCkgPT4gc2V0TGV2ZWwoJycpKX1cbiAgICAgICAgICB7ZmlsdGVyQnRuKCfjgqjjg6njg7wnLCBsZXZlbCA9PT0gJ0VSUk9SJywgKCkgPT4gc2V0TGV2ZWwoJ0VSUk9SJykpfVxuICAgICAgICAgIHtmaWx0ZXJCdG4oJ+itpuWRiicsIGxldmVsID09PSAnV0FSTklORycsICgpID0+IHNldExldmVsKCdXQVJOSU5HJykpfVxuICAgICAgICAgIHtmaWx0ZXJCdG4oJ+acqueiuuiqjeOBruOBvycsIHVuYWNrT25seSwgKCkgPT4gc2V0VW5hY2tPbmx5KHYgPT4gIXYpKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDYsIGZsZXhXcmFwOiAnd3JhcCcsIGZsZXhTaHJpbms6IDAgfX0+XG4gICAgICAgICAgPEJ0biBvbkNsaWNrPXthY2tub3dsZWRnZUFsbH0+44GZ44G544Gm56K66KqN5riI44G/44Gr44GZ44KLPC9CdG4+XG4gICAgICAgICAgPEJ0biBkYW5nZXIgZGlzYWJsZWQ9e2lzVmlld2VyfSBvbkNsaWNrPXsoKSA9PiBzZXRDb25maXJtKHsgbWVzc2FnZTogJ+eiuuiqjea4iOOBv+OBruOCqOODqeODvOOCkuOBmeOBueOBpuWJiumZpOOBl+OBvuOBmeOBi++8nycsIG9uWWVzOiBkZWxldGVBY2tub3dsZWRnZWQgfSl9Pueiuuiqjea4iOOBv+OCkuWJiumZpDwvQnRuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAge2l0ZW1zID09PSBudWxsXG4gICAgICAgICAgPyA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMywgY29sb3I6ICcjODg4JyB9fT7oqq3jgb/ovrzjgb/kuK3igKY8L2Rpdj5cbiAgICAgICAgICA6IGl0ZW1zLmxlbmd0aCA9PT0gMFxuICAgICAgICAgICAgPyA8Tm90ZT7jgqjjg6njg7zjga7oqJjpjLLjgYzjgYLjgorjgb7jgZvjgpPjgII8L05vdGU+XG4gICAgICAgICAgICA6IChcbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDYsIG92ZXJmbG93WTogJ2F1dG8nLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG4gICAgICAgICAgICAgICAge2l0ZW1zLm1hcChlID0+IChcbiAgICAgICAgICAgICAgICAgIDxkaXYga2V5PXtlLmlkfSBvbkNsaWNrPXsoKSA9PiBzZXRTZWxlY3RlZElkKGUuaWQpfSBzdHlsZT17eyAuLi5yb3dTdHlsZShzZWxlY3RlZElkID09PSBlLmlkKSwgb3BhY2l0eTogZS5hY2tub3dsZWRnZWRfYXQgPyAwLjUgOiAxIH19PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMSwgY29sb3I6ICcjODg4JyB9fT5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBjb2xvcjogZXJyTGV2ZWxDb2xvcihlLmxldmVsKSwgZm9udFdlaWdodDogNzAwIH19PntlcnJMZXZlbExhYmVsKGUubGV2ZWwpfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICB7YOOAgCR7RVJSX1NPVVJDRV9MQUJFTFtlLnNvdXJjZV0gPz8gZS5zb3VyY2V944CAJHtlcnJGbXQoZS5sYXN0X2F0KX1gfVxuICAgICAgICAgICAgICAgICAgICAgIHtlLmNvdW50ID4gMSA/IGDjgIDDlyR7ZS5jb3VudH1gIDogJyd9XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRXZWlnaHQ6IDcwMCwgZm9udFNpemU6IDEzLCBsaW5lSGVpZ2h0OiAxLjM1LCB3b3JkQnJlYWs6ICdicmVhay1hbGwnIH19PntlLnRpdGxlfTwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgICAge2l0ZW1zLmxlbmd0aCA8IHRvdGFsICYmIDxCdG4gb25DbGljaz17bG9hZE1vcmV9PuOBleOCieOBq+iqreOBv+i+vOOCgO+8iHtpdGVtcy5sZW5ndGh9IC8ge3RvdGFsfSDku7bvvIk8L0J0bj59XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgKX1cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxLCBtaW5XaWR0aDogMCwgbWluSGVpZ2h0OiAwLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLFxuICAgICAgICAgICAgICAgICAgICBib3JkZXI6IGAxcHggc29saWQgJHtIQVRDSH1gLCBib3JkZXJSYWRpdXM6IDQsIGJhY2tncm91bmQ6IFBBUEVSXzIsIHBhZGRpbmc6ICc4cHggMTJweCcgfX0+XG4gICAgICAgIHtzZWxlY3RlZElkICE9PSBudWxsXG4gICAgICAgICAgPyA8RXJyb3JEZXRhaWwga2V5PXtzZWxlY3RlZElkfSBldmVudElkPXtzZWxlY3RlZElkfSBzZXRDb25maXJtPXtzZXRDb25maXJtfVxuICAgICAgICAgICAgICBvbkNoYW5nZWQ9e2xvYWR9IG9uRGVsZXRlZD17KCkgPT4geyBzZXRTZWxlY3RlZElkKG51bGwpOyBsb2FkKCk7IH19XG4gICAgICAgICAgICAgIG9uT3BlblNlc3Npb249e3NpZCA9PiB7XG4gICAgICAgICAgICAgICAgdHJ5IHsgbG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2Rydl9sb2dzX29wZW5fc2Vzc2lvbicsIHNpZCk7IH0gY2F0Y2ggKGUpIHsgLyog5L+d5a2Y44Gn44GN44Gq44GR44KM44Gw44Ot44Kw44Oa44O844K444KS6ZaL44GP44Gg44GRICovIH1cbiAgICAgICAgICAgICAgICBzZXROYXYoJ2xvZ3MnKTtcbiAgICAgICAgICAgICAgfX0gLz5cbiAgICAgICAgICA6IDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEzLCBjb2xvcjogJyM4ODgnIH19PuW3puOBruS4gOimp+OBi+OCieOCqOODqeODvOOCkumBuOOCk+OBp+OBj+OBoOOBleOBhOOAgjwvZGl2Pn1cbiAgICAgIDwvZGl2PlxuICAgICAge2NvbmZpcm0gJiYgPENvbmZpcm1TdG9wUG9wdXAgbWVzc2FnZT17Y29uZmlybS5tZXNzYWdlfSBvblllcz17Y29uZmlybS5vblllc30gb25Obz17KCkgPT4gc2V0Q29uZmlybShudWxsKX0gLz59XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbmZ1bmN0aW9uIEVycm9yRGV0YWlsKHsgZXZlbnRJZCwgc2V0Q29uZmlybSwgb25DaGFuZ2VkLCBvbkRlbGV0ZWQsIG9uT3BlblNlc3Npb24gfSkge1xuICBjb25zdCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QsIHVzZUNvbnRleHQgfSA9IFJlYWN0O1xuICBjb25zdCB7IGFwaUZldGNoLCBjb250cm9sUm9sZSB9ID0gdXNlQ29udGV4dCh3aW5kb3cuQXBwQ29udGV4dCk7XG4gIGNvbnN0IGlzVmlld2VyID0gY29udHJvbFJvbGUgPT09ICd2aWV3ZXInO1xuICBjb25zdCB7IEJ0biwgSU5LLCBJTktfU09GVCwgSU5LX01VVEUsIEhBVENILCBQQVBFUiB9ID0gd2luZG93O1xuICBjb25zdCBbZSwgc2V0RV0gPSB1c2VTdGF0ZShudWxsKTsgICAvLyBudWxsID0g6Kqt44G/6L6844G/5LitXG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBsZXQgYWxpdmUgPSB0cnVlO1xuICAgIGFwaUZldGNoKCdHRVQnLCBgL2FwaS92MS9lcnJvcnMvJHtldmVudElkfWApLnRoZW4oZCA9PiB7IGlmIChhbGl2ZSAmJiBkKSBzZXRFKGQpOyB9KTtcbiAgICByZXR1cm4gKCkgPT4geyBhbGl2ZSA9IGZhbHNlOyB9O1xuICB9LCBbZXZlbnRJZF0pO1xuXG4gIGlmIChlID09PSBudWxsKSByZXR1cm4gPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTMsIGNvbG9yOiAnIzg4OCcgfX0+6Kqt44G/6L6844G/5Lit4oCmPC9kaXY+O1xuXG4gIGFzeW5jIGZ1bmN0aW9uIHRvZ2dsZUFjaygpIHtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCBgL2FwaS92MS9lcnJvcnMvJHtlLmlkfS8ke2UuYWNrbm93bGVkZ2VkX2F0ID8gJ3VuYWNrbm93bGVkZ2UnIDogJ2Fja25vd2xlZGdlJ31gKTtcbiAgICBpZiAocikgeyBzZXRFKHIpOyBvbkNoYW5nZWQoKTsgfVxuICB9XG4gIGFzeW5jIGZ1bmN0aW9uIHJlbW92ZSgpIHtcbiAgICBzZXRDb25maXJtKG51bGwpO1xuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnREVMRVRFJywgYC9hcGkvdjEvZXJyb3JzLyR7ZS5pZH1gKTtcbiAgICBpZiAocikgb25EZWxldGVkKCk7XG4gIH1cblxuICBjb25zdCBtc2dzID0gKGUuY29udGV4dCAmJiBlLmNvbnRleHQubWVzc2FnZXMpIHx8IFtdO1xuICBjb25zdCBjb2xvck9mID0gbHYgPT4gKGx2ID09PSAnRVJST1InIHx8IGx2ID09PSAnQ1JJVElDQUwnID8gJyNmMDcwNzAnIDogbHYgPT09ICdXQVJOSU5HJyA/ICcjZjBjODRhJyA6IElOSyk7XG4gIGNvbnN0IHJlbGF0ZWQgPSBbXG4gICAgZS5qb2Jfa2luZCA/IFsn44K444On44OW44Gu56iu6aGeJywgRVJSX0pPQl9LSU5EX0xBQkVMW2Uuam9iX2tpbmRdID8/IGUuam9iX2tpbmRdIDogbnVsbCxcbiAgICBlLmpvYl9pZCA/IFsn44K444On44OWIElEJywgZS5qb2JfaWRdIDogbnVsbCxcbiAgICBlLnZlaGljbGVfaWQgPyBbJ+i7iicsIGUudmVoaWNsZV9pZF0gOiBudWxsLFxuICAgIGUuc2Vzc2lvbl9pZCA/IFsn44K744OD44K344On44OzIElEJywgZS5zZXNzaW9uX2lkXSA6IG51bGwsXG4gICAgZS5zZXF1ZW5jZV9uYW1lID8gWyfjgrfjg7zjgrHjg7PjgrknLCBlLnNlcXVlbmNlX25hbWVdIDogbnVsbCxcbiAgXS5maWx0ZXIoQm9vbGVhbik7XG4gIGNvbnN0IHRpbWVPZiA9IG0gPT4geyB0cnkgeyByZXR1cm4gbmV3IERhdGUobS50aW1lKS50b0xvY2FsZVRpbWVTdHJpbmcoJ2phLUpQJyk7IH0gY2F0Y2ggKHgpIHsgcmV0dXJuICcnOyB9IH07XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGZsZXg6IDEsIG1pbkhlaWdodDogMCwgZ2FwOiA4IH19PlxuICAgICAgPGRpdiBzdHlsZT17eyBmbGV4U2hyaW5rOiAwIH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxNiwgZm9udFdlaWdodDogNzAwLCB3b3JkQnJlYWs6ICdicmVhay1hbGwnIH19PlxuICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGNvbG9yOiBlcnJMZXZlbENvbG9yKGUubGV2ZWwpLCBtYXJnaW5SaWdodDogOCB9fT57ZXJyTGV2ZWxMYWJlbChlLmxldmVsKX08L3NwYW4+e2UudGl0bGV9XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZULCBtYXJnaW5Ub3A6IDIgfX0+XG4gICAgICAgICAge2Ake0VSUl9TT1VSQ0VfTEFCRUxbZS5zb3VyY2VdID8/IGUuc291cmNlfeOAgOacgOWInSAke2VyckZtdChlLmZpcnN0X2F0KX3jgIDmnIDlvowgJHtlcnJGbXQoZS5sYXN0X2F0KX3jgIAke2UuY291bnR9IOWbnmB9XG4gICAgICAgICAge2UuYWNrbm93bGVkZ2VkX2F0ID8gYOOAgOeiuuiqjea4iOOBvyAke2VyckZtdChlLmFja25vd2xlZGdlZF9hdCl9YCA6ICcnfVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogNiwgbWFyZ2luVG9wOiA2LCBmbGV4V3JhcDogJ3dyYXAnIH19PlxuICAgICAgICAgIDxCdG4gb25DbGljaz17dG9nZ2xlQWNrfT57ZS5hY2tub3dsZWRnZWRfYXQgPyAn56K66KqN5riI44G/44KS5oi744GZJyA6ICfnorroqo3muIjjgb/jgavjgZnjgosnfTwvQnRuPlxuICAgICAgICAgIDxCdG4gZGFuZ2VyIGRpc2FibGVkPXtpc1ZpZXdlcn0gb25DbGljaz17KCkgPT4gc2V0Q29uZmlybSh7IG1lc3NhZ2U6ICfjgZPjga7jgqjjg6njg7zjgpLliYrpmaTjgZfjgb7jgZnjgYvvvJ8nLCBvblllczogcmVtb3ZlIH0pfT7liYrpmaQ8L0J0bj5cbiAgICAgICAgICB7ZS5zZXNzaW9uX2lkICYmIDxCdG4gb25DbGljaz17KCkgPT4gb25PcGVuU2Vzc2lvbihlLnNlc3Npb25faWQpfT7jgZPjga7jgrvjg4Pjgrfjg6fjg7Pjga7jg63jgrDjgpLplovjgY88L0J0bj59XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIG1pbkhlaWdodDogMCwgb3ZlcmZsb3dZOiAnYXV0bycsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogOCB9fT5cbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMywgZm9udFdlaWdodDogNzAwLCBtYXJnaW5Cb3R0b206IDQgfX0+5pys5paHPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBib3JkZXI6IGAxcHggc29saWQgJHtIQVRDSH1gLCBib3JkZXJSYWRpdXM6IDMsIHBhZGRpbmc6ICc2cHggMTBweCcsIGJhY2tncm91bmQ6IFBBUEVSLCBmb250U2l6ZTogMTMsIGxpbmVIZWlnaHQ6IDEuNSwgd2hpdGVTcGFjZTogJ3ByZS13cmFwJywgd29yZEJyZWFrOiAnYnJlYWstYWxsJyB9fT5cbiAgICAgICAgICAgIHtlLmRldGFpbCB8fCAn77yI5pys5paH44Gq44GX77yJJ31cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIHtyZWxhdGVkLmxlbmd0aCA+IDAgJiYgKFxuICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMywgZm9udFdlaWdodDogNzAwLCBtYXJnaW5Cb3R0b206IDQgfX0+6Zai6YCjPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMywgbGluZUhlaWdodDogMS42IH19PlxuICAgICAgICAgICAgICB7cmVsYXRlZC5tYXAoKFtrLCB2XSkgPT4gKFxuICAgICAgICAgICAgICAgIDxkaXYga2V5PXtrfT48c3BhbiBzdHlsZT17eyBjb2xvcjogSU5LX1NPRlQsIGRpc3BsYXk6ICdpbmxpbmUtYmxvY2snLCBtaW5XaWR0aDogMTEwIH19PntrfTwvc3Bhbj57dn08L2Rpdj5cbiAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKX1cbiAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBtaW5IZWlnaHQ6IDEyMCB9fT5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMywgZm9udFdlaWdodDogNzAwLCBtYXJnaW5Cb3R0b206IDQgfX0+XG4gICAgICAgICAgICDnm7TliY3jga7pgLLooYzjg6Hjg4Pjgrvjg7zjgrg8c3BhbiBzdHlsZT17eyBmb250V2VpZ2h0OiA0MDAsIGNvbG9yOiBJTktfU09GVCwgbWFyZ2luTGVmdDogOCB9fT57bXNncy5sZW5ndGh9IOihjDwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGJvcmRlcjogYDFweCBzb2xpZCAke0hBVENIfWAsIGJvcmRlclJhZGl1czogMywgcGFkZGluZzogJzZweCAxMHB4JywgYmFja2dyb3VuZDogUEFQRVIsXG4gICAgICAgICAgICAgICAgICAgICAgICBmb250RmFtaWx5OiAndWktbW9ub3NwYWNlLCBNZW5sbywgQ29uc29sYXMsIG1vbm9zcGFjZScsIGZvbnRTaXplOiAxMiwgbGluZUhlaWdodDogMS40NSB9fT5cbiAgICAgICAgICAgIHttc2dzLmxlbmd0aCA9PT0gMFxuICAgICAgICAgICAgICA/IDxkaXYgc3R5bGU9e3sgY29sb3I6IElOS19NVVRFIH19PuODoeODg+OCu+ODvOOCuOOBr+OBguOCiuOBvuOBm+OCkzwvZGl2PlxuICAgICAgICAgICAgICA6IG1zZ3MubWFwKChtLCBpKSA9PiAoXG4gICAgICAgICAgICAgICAgPGRpdiBrZXk9e2l9IHN0eWxlPXt7IHdoaXRlU3BhY2U6ICdwcmUtd3JhcCcsIHdvcmRCcmVhazogJ2JyZWFrLWFsbCcsIGNvbG9yOiBjb2xvck9mKG0ubGV2ZWwpIH19PlxuICAgICAgICAgICAgICAgICAge2BbJHt0aW1lT2YobSl9XSAke20udGV4dH1gfVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICApKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxud2luZG93LkVycm9yc1NjcmVlbiA9IEVycm9yc1NjcmVlbjtcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7OzswQkFDQSx1S0FBQUEsQ0FBQSxFQUFBQyxDQUFBLEVBQUFDLENBQUEsd0JBQUFDLE1BQUEsR0FBQUEsTUFBQSxPQUFBQyxDQUFBLEdBQUFGLENBQUEsQ0FBQUcsUUFBQSxrQkFBQUMsQ0FBQSxHQUFBSixDQUFBLENBQUFLLFdBQUEsOEJBQUFDLEVBQUFOLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsUUFBQUMsQ0FBQSxHQUFBTCxDQUFBLElBQUFBLENBQUEsQ0FBQU0sU0FBQSxZQUFBQyxTQUFBLEdBQUFQLENBQUEsR0FBQU8sU0FBQSxFQUFBQyxDQUFBLEdBQUFDLE1BQUEsQ0FBQUMsTUFBQSxDQUFBTCxDQUFBLENBQUFDLFNBQUEsVUFBQUssbUJBQUEsQ0FBQUgsQ0FBQSx1QkFBQVYsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsUUFBQUUsQ0FBQSxFQUFBQyxDQUFBLEVBQUFHLENBQUEsRUFBQUksQ0FBQSxNQUFBQyxDQUFBLEdBQUFYLENBQUEsUUFBQVksQ0FBQSxPQUFBQyxDQUFBLEtBQUFGLENBQUEsS0FBQWIsQ0FBQSxLQUFBZ0IsQ0FBQSxFQUFBcEIsQ0FBQSxFQUFBcUIsQ0FBQSxFQUFBQyxDQUFBLEVBQUFOLENBQUEsRUFBQU0sQ0FBQSxDQUFBQyxJQUFBLENBQUF2QixDQUFBLE1BQUFzQixDQUFBLFdBQUFBLEVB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
