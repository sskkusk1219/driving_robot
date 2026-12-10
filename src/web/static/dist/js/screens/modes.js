// 自動生成: js/screens/modes.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
// ── Modes screens ─────────────────────────────────────────

// 終わりの車速 0 km/h が続いている長さ [s]（最後の行の時刻 − 末尾の 0 km/h の連なりの先頭の時刻。サーバーの検査と同じ条件で 1 秒以上）
function trailingZeroSpan(vals) {
  if (vals.length === 0 || vals[vals.length - 1].speed_kmh !== 0) return 0;
  var i = vals.length - 1;
  while (i > 0 && vals[i - 1].speed_kmh === 0) i--;
  return vals[vals.length - 1].time_s - vals[i].time_s;
}

// 一覧用ミニグラフ: 軸なし・ラベルなしで速度プロファイルの形だけ表示
function MiniSpeedGraph(_ref) {
  var rows = _ref.rows;
  var W = 200,
    H = 50;
  var pad = 3;
  var pw = W - pad * 2,
    ph = H - pad * 2;
  if (!rows || rows.length === 0) {
    return React.createElement('div', {
      style: {
        width: 160,
        height: 44,
        border: "1.4px dashed ".concat(window.HATCH),
        background: window.PAPER_2
      }
    });
  }
  var totalDur = rows[rows.length - 1].time_s;
  var maxSpeed = Math.max.apply(Math, _toConsumableArray(rows.map(function (r) {
    return r.speed_kmh;
  })).concat([1]));
  var xAt = function xAt(t) {
    return pad + t / totalDur * pw;
  };
  var yAt = function yAt(v) {
    return pad + ph - v / maxSpeed * ph;
  };

  // データ量が多い場合は間引いて描画
  var step = Math.max(1, Math.floor(rows.length / 200));
  var sampled = rows.filter(function (_, i) {
    return i % step === 0 || i === rows.length - 1;
  });
  var pts = sampled.map(function (r, i) {
    return "".concat(i === 0 ? 'M' : 'L').concat(xAt(r.time_s).toFixed(1), ",").concat(yAt(r.speed_kmh).toFixed(1));
  }).join(' ');
  return React.createElement('svg', {
    viewBox: "0 0 ".concat(W, " ").concat(H),
    width: 160,
    height: 44,
    style: {
      display: 'block'
    }
  }, React.createElement('rect', {
    x: 0,
    y: 0,
    width: W,
    height: H,
    fill: window.PAPER_2,
    stroke: window.HATCH,
    strokeWidth: 1
  }), React.createElement('path', {
    d: pts,
    fill: 'none',
    stroke: window.INK,
    strokeWidth: 2
  }));
}

// 新規作成画面用の大きなグラフ: 軸・ラベルあり
function CsvSpeedGraph(_ref2) {
  var _niceYSteps$find, _niceXIntervals$find, _React;
  var rows = _ref2.rows,
    _ref2$width = _ref2.width,
    width = _ref2$width === void 0 ? 600 : _ref2$width,
    _ref2$height = _ref2.height,
    height = _ref2$height === void 0 ? 220 : _ref2$height;
  var W = 600,
    H = 220;
  var padL = 40,
    padR = 14,
    padT = 14,
    padB = 36; // 下余白を増やしてラベル重なりを解消
  var pw = W - padL - padR,
    ph = H - padT - padB;
  if (!rows || rows.length === 0) {
    return React.createElement('div', {
      style: {
        width: '100%',
        height: height,
        border: "1.4px dashed ".concat(window.HATCH),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 13,
        color: window.INK_SOFT,
        background: window.PAPER_2
      }
    }, 'CSVをアップロードするとプレビューが表示されます');
  }

  // 数値に読めない行は描かない。有効な点が 2 つ未満（または時間が 0）なら枠だけ（NaN 座標を出さない）
  rows = rows.filter(function (r) {
    return Number.isFinite(r.time_s) && Number.isFinite(r.speed_kmh);
  });
  var totalDur = rows.length > 0 ? rows[rows.length - 1].time_s : 0;
  if (rows.length < 2 || !(totalDur > 0)) {
    return React.createElement('svg', {
      viewBox: "0 0 ".concat(W, " ").concat(H),
      width: width,
      height: height,
      style: {
        display: 'block'
      }
    }, React.createElement('rect', {
      x: padL,
      y: padT,
      width: pw,
      height: ph,
      fill: 'none',
      stroke: window.INK,
      strokeWidth: '1.2'
    }));
  }
  var maxSpeed = Math.max.apply(Math, _toConsumableArray(rows.map(function (r) {
    return r.speed_kmh;
  })).concat([1]));

  // Y軸最大値をキリの良い値に切り上げ
  var niceYSteps = [10, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 250, 300];
  var yMax = (_niceYSteps$find = niceYSteps.find(function (s) {
    return s >= maxSpeed;
  })) !== null && _niceYSteps$find !== void 0 ? _niceYSteps$find : Math.ceil(maxSpeed / 20) * 20;
  var xAt = function xAt(t) {
    return padL + t / totalDur * pw;
  };
  var yAt = function yAt(v) {
    return padT + ph - v / yMax * ph;
  };
  var pts = rows.map(function (r, i) {
    return "".concat(i === 0 ? 'M' : 'L').concat(xAt(r.time_s).toFixed(1), ",").concat(yAt(r.speed_kmh).toFixed(1));
  }).join(' ');

  // X軸目盛り (5〜7本になるよう自動調整)
  var niceXIntervals = [10, 30, 60, 120, 300, 600, 900, 1800];
  var tickInterval = (_niceXIntervals$find = niceXIntervals.find(function (v) {
    return v >= totalDur / 5;
  })) !== null && _niceXIntervals$find !== void 0 ? _niceXIntervals$find : niceXIntervals[niceXIntervals.length - 1];
  var ticks = [];
  for (var t = 0; t <= totalDur; t += tickInterval) {
    ticks.push({
      x: xAt(t),
      label: "".concat(Math.round(t), "s")
    });
  }

  // Y軸目盛り (0, 半分, 最大)
  var yTicks = [0, yMax / 2, yMax];
  return (_React = React).createElement.apply(_React, ['svg', {
    viewBox: "0 0 ".concat(W, " ").concat(H),
    width: width,
    height: height,
    style: {
      display: 'block'
    }
  },
  // 枠
  React.createElement('rect', {
    x: padL,
    y: padT,
    width: pw,
    height: ph,
    fill: 'none',
    stroke: window.INK,
    strokeWidth: '1.2'
  })].concat(_toConsumableArray(yTicks.map(function (v) {
    return React.createElement('line', {
      key: v,
      x1: padL,
      y1: yAt(v),
      x2: padL + pw,
      y2: yAt(v),
      stroke: window.HATCH,
      strokeWidth: 0.8,
      strokeDasharray: '2 3'
    });
  })), _toConsumableArray(yTicks.map(function (v) {
    return React.createElement('text', {
      key: "yl".concat(v),
      x: padL - 5,
      y: yAt(v) + 4,
      fontSize: 11,
      textAnchor: 'end',
      fontFamily: 'inherit',
      fill: window.INK
    }, "".concat(v));
  })), [
  // 速度ライン
  React.createElement('path', {
    d: pts,
    fill: 'none',
    stroke: window.INK,
    strokeWidth: 2
  })], _toConsumableArray(ticks.map(function (_ref3) {
    var x = _ref3.x,
      label = _ref3.label;
    return React.createElement('text', {
      key: label,
      x: x,
      y: padT + ph + 14,
      textAnchor: 'middle',
      fontSize: 10,
      fontFamily: 'inherit',
      fill: window.INK_SOFT
    }, label);
  })), [
  // X軸タイトル (目盛りの下、さらに +14px)
  React.createElement('text', {
    x: padL + pw / 2,
    y: padT + ph + 28,
    fontSize: 10,
    textAnchor: 'middle',
    fontFamily: 'inherit',
    fill: window.INK_SOFT
  }, 'time [s] →'), React.createElement('text', {
    x: 6,
    y: padT - 2,
    fontSize: 10,
    fontFamily: 'inherit',
    fill: window.INK_SOFT
  }, 'km/h')]));
}

// 一覧の列幅（ヘッダと各行で同じ値を使う。fr は minmax(0, …) にして中身の幅で列がずれないようにし、
// プレビュー（MiniSpeedGraph 200px）と操作（4 ボタン）は固定 px にする）
var MODE_LIST_COLS = ['minmax(0, 1fr)', '130px', '110px', '210px', '290px'];
function ModesScreen() {
  var _React3;
  var _React2 = React,
    useState = _React2.useState,
    useEffect = _React2.useEffect,
    useContext = _React2.useContext;
  var _useContext = useContext(window.AppContext),
    apiFetch = _useContext.apiFetch,
    activeModeId = _useContext.activeModeId,
    setActiveModeId = _useContext.setActiveModeId,
    activeModeName = _useContext.activeModeName,
    setActiveModeName = _useContext.setActiveModeName,
    activeModeKind = _useContext.activeModeKind,
    setActiveModeKind = _useContext.setActiveModeKind;
  var _window = window,
    INK = _window.INK,
    INK_SOFT = _window.INK_SOFT,
    INK_MUTE = _window.INK_MUTE,
    PAPER_2 = _window.PAPER_2,
    HATCH = _window.HATCH,
    Box = _window.Box,
    Btn = _window.Btn,
    H2 = _window.H2,
    Note = _window.Note,
    Pill = _window.Pill,
    Row = _window.Row,
    Hatch = _window.Hatch,
    RowActions = _window.RowActions;
  var _useState = useState([]),
    _useState2 = _slicedToArray(_useState, 2),
    modes = _useState2[0],
    setModes = _useState2[1];
  var _useState3 = useState({}),
    _useState4 = _slicedToArray(_useState3, 2),
    detailMap = _useState4[0],
    setDetailMap = _useState4[1]; // id -> reference_speed[]
  var _useState5 = useState(true),
    _useState6 = _slicedToArray(_useState5, 2),
    loading = _useState6[0],
    setLoading = _useState6[1];
  var _useState7 = useState('list'),
    _useState8 = _slicedToArray(_useState7, 2),
    mode = _useState8[0],
    setMode = _useState8[1]; // list | create | edit
  var _useState9 = useState(null),
    _useState0 = _slicedToArray(_useState9, 2),
    editTarget = _useState0[0],
    setEditTarget = _useState0[1];
  var _useState1 = useState(''),
    _useState10 = _slicedToArray(_useState1, 2),
    search = _useState10[0],
    setSearch = _useState10[1];
  var _useState11 = useState('name'),
    _useState12 = _slicedToArray(_useState11, 2),
    sortKey = _useState12[0],
    setSortKey = _useState12[1]; // 'name' | 'total_duration' | 'max_speed'
  var _useState13 = useState(true),
    _useState14 = _slicedToArray(_useState13, 2),
    sortAsc = _useState14[0],
    setSortAsc = _useState14[1];
  var _useState15 = useState(null),
    _useState16 = _slicedToArray(_useState15, 2),
    editingNameId = _useState16[0],
    setEditingNameId = _useState16[1];
  var _useState17 = useState(''),
    _useState18 = _slicedToArray(_useState17, 2),
    editingNameValue = _useState18[0],
    setEditingNameValue = _useState18[1];
  var _useState19 = useState(null),
    _useState20 = _slicedToArray(_useState19, 2),
    confirmDelete = _useState20[0],
    setConfirmDelete = _useState20[1]; // 削除確認中のモード

  useEffect(function () {
    loadModes();
  }, []);
  function loadModes() {
    return _loadModes.apply(this, arguments);
  }
  function _loadModes() {
    _loadModes = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var data, details, map;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            setLoading(true);
            _context2.n = 1;
            return apiFetch('GET', '/api/v1/modes/');
          case 1:
            data = _context2.v;
            if (data) {
              _context2.n = 2;
              break;
            }
            setLoading(false);
            return _context2.a(2);
          case 2:
            _context2.n = 3;
            return Promise.all(data.map(function (m) {
              return apiFetch('GET', "/api/v1/modes/".concat(m.id));
            }));
          case 3:
            details = _context2.v;
            map = {};
            details.forEach(function (d, i) {
              if (d !== null && d !== void 0 && d.reference_speed) map[data[i].id] = d.reference_speed;
            });
            setModes(data);
            setDetailMap(map);
            setLoading(false);
          case 4:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return _loadModes.apply(this, arguments);
  }
  function startEditName(m) {
    setEditingNameId(m.id);
    setEditingNameValue(m.name);
  }
  function cancelEditName() {
    setEditingNameId(null);
    setEditingNameValue('');
  }
  function handleSaveName(_x) {
    return _handleSaveName.apply(this, arguments);
  }
  function _handleSaveName() {
    _handleSaveName = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(m) {
      var trimmed, r;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            trimmed = editingNameValue.trim();
            if (trimmed) {
              _context3.n = 1;
              break;
            }
            window.showToast('モード名を入力してください', 'error');
            return _context3.a(2);
          case 1:
            if (!(trimmed === m.name)) {
              _context3.n = 2;
              break;
            }
            cancelEditName();
            return _context3.a(2);
          case 2:
            _context3.n = 3;
            return apiFetch('PATCH', "/api/v1/modes/".concat(m.id), {
              name: trimmed
            });
          case 3:
            r = _context3.v;
            if (r) {
              window.showToast('名前を更新しました', 'success');
              if (m.id === activeModeId) setActiveModeName(trimmed);
              setEditingNameId(null);
              setEditingNameValue('');
              loadModes();
            }
          case 4:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return _handleSaveName.apply(this, arguments);
  }
  function handleCopy(_x2) {
    return _handleCopy.apply(this, arguments);
  }
  function _handleCopy() {
    _handleCopy = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(m) {
      var speedRows, csv, blob, file, fd, r;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            speedRows = detailMap[m.id];
            if (speedRows) {
              _context4.n = 1;
              break;
            }
            window.showToast('データ読み込み中です。少し待ってから再試行してください', 'error');
            return _context4.a(2);
          case 1:
            csv = 'time_s,speed_kmh\n' + speedRows.map(function (r) {
              return "".concat(r.time_s, ",").concat(r.speed_kmh);
            }).join('\n');
            blob = new Blob([csv], {
              type: 'text/csv'
            });
            file = new File([blob], 'copy.csv', {
              type: 'text/csv'
            });
            fd = new FormData();
            fd.append('file', file);
            fd.append('name', "".concat(m.name, " \u306E\u30B3\u30D4\u30FC"));
            fd.append('description', m.description || '');
            _context4.n = 2;
            return apiFetch('POST', '/api/v1/modes/upload', fd, true);
          case 2:
            r = _context4.v;
            if (r) {
              window.showToast("\u300C".concat(r.name, "\u300D\u3092\u4F5C\u6210\u3057\u307E\u3057\u305F"), 'success');
              loadModes();
            }
          case 3:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return _handleCopy.apply(this, arguments);
  }
  function handleSelect(_x3) {
    return _handleSelect.apply(this, arguments);
  }
  function _handleSelect() {
    _handleSelect = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(m) {
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            setActiveModeId(m.id);
            setActiveModeName(m.name);
            setActiveModeKind('mode');
            window.showToast("\u300C".concat(m.name, "\u300D\u3092\u9078\u629E\u3057\u307E\u3057\u305F"), 'success');
          case 1:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    return _handleSelect.apply(this, arguments);
  }
  function doDelete(_x4) {
    return _doDelete.apply(this, arguments);
  }
  function _doDelete() {
    _doDelete = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(m) {
      var r;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _context6.n = 1;
            return apiFetch('DELETE', "/api/v1/modes/".concat(m.id));
          case 1:
            r = _context6.v;
            setConfirmDelete(null);
            if (r !== null) {
              window.showToast('走行モードを削除しました', 'success');
              if (activeModeKind === 'mode' && activeModeId === m.id) {
                setActiveModeId(null);
                setActiveModeName(null);
              }
              setMode('list');
              setEditTarget(null);
              loadModes();
            }
          case 2:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    return _doDelete.apply(this, arguments);
  }
  var deletePopup = confirmDelete && React.createElement(window.ConfirmStopPopup, {
    message: "\u300C".concat(confirmDelete.name, "\u300D\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F"),
    onYes: function onYes() {
      return doDelete(confirmDelete);
    },
    onNo: function onNo() {
      return setConfirmDelete(null);
    }
  });
  if (mode === 'create') {
    return React.createElement(ModeCreate, {
      onSave: function onSave() {
        setMode('list');
        loadModes();
      },
      onCancel: function onCancel() {
        return setMode('list');
      }
    });
  }
  if (mode === 'edit' && editTarget) {
    return React.createElement('div', {
      style: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0
      }
    }, React.createElement(ModeEdit, {
      initial: editTarget,
      referenceSpeed: detailMap[editTarget.id] || [],
      onSave: function () {
        var _onSave = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(name, description, file) {
          var r, fd;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                if (!file) {
                  _context.n = 2;
                  break;
                }
                fd = new FormData();
                fd.append('file', file);
                fd.append('name', name);
                fd.append('description', description);
                _context.n = 1;
                return apiFetch('PUT', "/api/v1/modes/".concat(editTarget.id), fd, true);
              case 1:
                r = _context.v;
                _context.n = 4;
                break;
              case 2:
                _context.n = 3;
                return apiFetch('PATCH', "/api/v1/modes/".concat(editTarget.id), {
                  name: name,
                  description: description
                });
              case 3:
                r = _context.v;
              case 4:
                if (r) {
                  window.showToast("\u300C".concat(r.name, "\u300D\u3092\u66F4\u65B0\u3057\u307E\u3057\u305F"), 'success');
                  if (editTarget.id === activeModeId) setActiveModeName(r.name);
                  setMode('list');
                  setEditTarget(null);
                  loadModes();
                }
              case 5:
                return _context.a(2);
            }
          }, _callee);
        }));
        function onSave(_x5, _x6, _x7) {
          return _onSave.apply(this, arguments);
        }
        return onSave;
      }(),
      onCancel: function onCancel() {
        setMode('list');
        setEditTarget(null);
      },
      onDelete: function onDelete() {
        return setConfirmDelete(editTarget);
      }
    }), deletePopup);
  }
  var fmtDuration = function fmtDuration(s) {
    var min = Math.round(s / 60);
    return "".concat(Math.round(s), "s (").concat(min, "\u5206)");
  };
  function handleSortClick(key) {
    if (sortKey === key) {
      setSortAsc(function (a) {
        return !a;
      });
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  }
  function sortIcon(key) {
    if (sortKey !== key) return ' ↕';
    return sortAsc ? ' ↑' : ' ↓';
  }
  var q = search.trim().toLowerCase();
  var filtered = modes.filter(function (m) {
    return m.name.toLowerCase().includes(q) || (m.description || '').toLowerCase().includes(q);
  });
  var sorted = sortKey ? _toConsumableArray(filtered).sort(function (a, b) {
    var va = a[sortKey],
      vb = b[sortKey];
    var cmp = typeof va === 'string' ? va.localeCompare(vb, 'ja') : va - vb;
    return sortAsc ? cmp : -cmp;
  }) : filtered;
  return React.createElement('div', {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      height: '100%'
    }
  },
  // ── ヘッダ ──────────────────────────────────────────────
  React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, React.createElement('div', {
    style: {
      flex: 1
    }
  }),
  // 検索ボックス
  React.createElement('input', {
    type: 'text',
    value: search,
    onChange: function onChange(e) {
      return setSearch(e.target.value);
    },
    placeholder: '名前・説明で検索…',
    style: {
      padding: '6px 12px',
      fontSize: 14,
      border: "1.3px solid ".concat(INK),
      borderRadius: 4,
      fontFamily: 'inherit',
      background: PAPER,
      color: INK,
      outline: 'none',
      width: 200
    }
  }), React.createElement(Btn, {
    primary: true,
    big: true,
    onClick: function onClick() {
      return setMode('create');
    }
  }, '＋ 新規作成')),
  // ── テーブル ─────────────────────────────────────────────
  React.createElement(Box, {
    style: {
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0
    }
  },
  // ヘッダ行 (ソート可能な列はクリッカブル)
  (_React3 = React).createElement.apply(_React3, ['div', {
    style: {
      display: 'grid',
      gridTemplateColumns: MODE_LIST_COLS.join(' '),
      borderBottom: "1px solid ".concat(INK),
      padding: '10px 14px',
      background: PAPER_2,
      fontSize: 14,
      fontWeight: 700,
      flexShrink: 0
    }
  }].concat(_toConsumableArray([['名前', 'name'], ['長さ', 'total_duration'], ['最高車速', 'max_speed'], ['プレビュー', null], ['操作', null]].map(function (_ref4) {
    var _ref5 = _slicedToArray(_ref4, 2),
      label = _ref5[0],
      key = _ref5[1];
    return React.createElement('div', {
      key: label,
      onClick: key ? function () {
        return handleSortClick(key);
      } : undefined,
      style: {
        cursor: key ? 'pointer' : 'default',
        userSelect: 'none'
      }
    }, label + (key ? sortIcon(key) : ''));
  })))), React.createElement('div', {
    style: {
      overflowY: 'auto',
      flex: 1,
      minHeight: 0
    }
  }, loading ? React.createElement('div', {
    style: {
      padding: '20px 14px',
      color: INK_SOFT,
      fontSize: 14
    }
  }, '読み込み中…') : sorted.length === 0 ? React.createElement('div', {
    style: {
      padding: '20px 14px',
      color: INK_SOFT,
      fontSize: 14
    }
  }, modes.length === 0 ? '走行モードがありません。CSV ファイルをアップロードして作成してください。' : "\u300C".concat(search, "\u300D\u306B\u4E00\u81F4\u3059\u308B\u30E2\u30FC\u30C9\u304C\u3042\u308A\u307E\u305B\u3093\u3002")) : sorted.map(function (m) {
    var isActive = activeModeKind === 'mode' && m.id === activeModeId;
    return React.createElement(Row, {
      key: m.id,
      cells: [
      // 名前 + 選択中バッジ / インライン編集
      [editingNameId === m.id ? React.createElement('div', {
        key: 'ne',
        style: {
          display: 'flex',
          gap: 4,
          alignItems: 'center'
        }
      }, React.createElement('input', {
        autoFocus: true,
        value: editingNameValue,
        onChange: function onChange(e) {
          return setEditingNameValue(e.target.value);
        },
        onKeyDown: function onKeyDown(e) {
          if (e.key === 'Enter') handleSaveName(m);
          if (e.key === 'Escape') cancelEditName();
        },
        style: {
          fontSize: 14,
          padding: '2px 6px',
          border: "1.3px solid ".concat(INK),
          borderRadius: 3,
          fontFamily: 'inherit',
          background: PAPER,
          color: INK,
          outline: 'none',
          width: '100%'
        }
      }), React.createElement('span', {
        onClick: function onClick() {
          return handleSaveName(m);
        },
        title: '保存',
        style: {
          cursor: 'pointer',
          fontSize: 16,
          userSelect: 'none'
        }
      }, '✓'), React.createElement('span', {
        onClick: cancelEditName,
        title: 'キャンセル',
        style: {
          cursor: 'pointer',
          fontSize: 16,
          userSelect: 'none'
        }
      }, '✗')) : React.createElement('div', {
        key: 'n',
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          minWidth: 0,
          overflow: 'hidden',
          paddingRight: 12
        }
      }, React.createElement('b', {
        title: m.name,
        style: {
          minWidth: 0,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }
      }, m.name), React.createElement('span', {
        onClick: function onClick() {
          return startEditName(m);
        },
        title: '名前を変更',
        style: {
          cursor: 'pointer',
          opacity: 0.5,
          fontSize: 13,
          userSelect: 'none',
          flexShrink: 0
        }
      }, '✎')), MODE_LIST_COLS[0]],
      // 長さ
      [fmtDuration(m.total_duration), MODE_LIST_COLS[1], 'mono'],
      // 最高車速
      ["".concat(m.max_speed.toFixed(1), " km/h"), MODE_LIST_COLS[2], 'mono'],
      // プレビュー (実データグラフ、ロード中は Hatch)
      [detailMap[m.id] ? React.createElement(MiniSpeedGraph, {
        key: 'g',
        rows: detailMap[m.id]
      }) : React.createElement(Hatch, {
        key: 'g',
        width: 160,
        height: 44
      }), MODE_LIST_COLS[3]],
      // 操作
      [React.createElement(RowActions, {
        key: 'b',
        isActive: isActive,
        onSelect: function onSelect() {
          return handleSelect(m);
        },
        onEdit: function onEdit() {
          setEditTarget(m);
          setMode('edit');
        },
        onCopy: function onCopy() {
          return handleCopy(m);
        },
        onDelete: function onDelete() {
          return setConfirmDelete(m);
        }
      }), MODE_LIST_COLS[4]]],
      style: {
        padding: '10px 14px',
        background: isActive ? '#201e16' : 'transparent',
        borderBottom: "1px dashed ".concat(HATCH)
      }
    });
  }))), deletePopup);
}

// ── ModeEdit — 新規作成と同じ UI で名前・説明・CSV差替えを編集 ──
function ModeEdit(_ref6) {
  var _React5, _React6;
  var initial = _ref6.initial,
    referenceSpeed = _ref6.referenceSpeed,
    onSave = _ref6.onSave,
    onCancel = _ref6.onCancel,
    onDelete = _ref6.onDelete;
  var _React4 = React,
    useState = _React4.useState;
  var _window2 = window,
    Box = _window2.Box,
    Btn = _window2.Btn,
    H2 = _window2.H2,
    Input = _window2.Input,
    Note = _window2.Note;
  var _window3 = window,
    INK = _window3.INK,
    INK_SOFT = _window3.INK_SOFT,
    INK_MUTE = _window3.INK_MUTE,
    PAPER = _window3.PAPER,
    PAPER_2 = _window3.PAPER_2,
    HATCH = _window3.HATCH;
  var _useState21 = useState(initial.name),
    _useState22 = _slicedToArray(_useState21, 2),
    name = _useState22[0],
    setName = _useState22[1];
  var _useState23 = useState(initial.description || ''),
    _useState24 = _slicedToArray(_useState23, 2),
    desc = _useState24[0],
    setDesc = _useState24[1];
  var _useState25 = useState(null),
    _useState26 = _slicedToArray(_useState25, 2),
    file = _useState26[0],
    setFile = _useState26[1];
  // 新CSVがあればそちら、なければ既存データをプレビューに使う
  var _useState27 = useState(referenceSpeed || []),
    _useState28 = _slicedToArray(_useState27, 2),
    csvRows = _useState28[0],
    setCsvRows = _useState28[1];
  var _useState29 = useState([]),
    _useState30 = _slicedToArray(_useState29, 2),
    csvSample = _useState30[0],
    setCsvSample = _useState30[1];
  var _useState31 = useState([]),
    _useState32 = _slicedToArray(_useState31, 2),
    validations = _useState32[0],
    setValidations = _useState32[1];
  var _useState33 = useState(false),
    _useState34 = _slicedToArray(_useState33, 2),
    saving = _useState34[0],
    setSaving = _useState34[1];

  // ModeCreate と同じパース関数
  function parseCsvClient(text) {
    var norm = function norm(s) {
      return s.toLowerCase().replace(/[^a-z0-9]/g, '');
    };
    var TIME_NORMS = new Set(['times', 'timesec', 'timesecs', 'time', 't', 'elapsed', 'elapseds', 'ts']);
    var SPEED_NORMS = new Set(['speedkmh', 'speedkm', 'speed', 'vkmh', 'v', 'vel', 'velocity', 'kmh', 'refspeed']);
    var lines = text.split('\n').map(function (l) {
      return l.trim();
    }).filter(function (l) {
      return l;
    });
    if (lines.length === 0) return {
      rows: [],
      sample: [],
      validations: []
    };
    var header = lines[0].split(',').map(function (h) {
      return h.replace(/^"|"$/g, '').trim();
    });
    var normed = header.map(function (h) {
      return norm(h);
    });
    var timeIdx = normed.findIndex(function (n) {
      return TIME_NORMS.has(n);
    });
    var speedIdx = normed.findIndex(function (n) {
      return SPEED_NORMS.has(n);
    });
    var ti = timeIdx >= 0 ? timeIdx : 0;
    var si = speedIdx >= 0 ? speedIdx : 1;
    var detected = timeIdx >= 0 && speedIdx >= 0;
    var vals = [];
    var sample = [lines[0]];
    var prevTime = -Infinity,
      hasNegSpeed = false,
      hasNonMono = false;
    for (var i = 1; i < lines.length; i++) {
      var cols = lines[i].split(',');
      var t = parseFloat(cols[ti]),
        s = parseFloat(cols[si]);
      if (isNaN(t) || isNaN(s)) continue;
      if (t <= prevTime) hasNonMono = true;
      if (s < 0) hasNegSpeed = true;
      vals.push({
        time_s: t,
        speed_kmh: s
      });
      if (sample.length <= 5) sample.push(lines[i]);
      prevTime = t;
    }
    var maxS = vals.length > 0 ? Math.max.apply(Math, _toConsumableArray(vals.map(function (r) {
      return r.speed_kmh;
    }))) : 0;
    var colInfo = detected ? "".concat(header[ti], " / ").concat(header[si]) : "\u5217".concat(ti + 1, " / \u5217").concat(si + 1, " (\u4F4D\u7F6E\u3067\u5224\u5B9A)");
    return {
      rows: vals,
      sample: sample,
      validations: [{
        ok: vals.length > 0,
        msg: "\u5217\u691C\u51FA: ".concat(colInfo)
      }, {
        ok: !hasNonMono,
        msg: '時刻 単調増加'
      }, {
        ok: !hasNegSpeed,
        msg: "\u8ECA\u901F\u7BC4\u56F2 0 \u2013 ".concat(maxS.toFixed(1), " km/h")
      }, {
        ok: vals.length > 0,
        msg: "\u30B5\u30F3\u30D7\u30EB\u6570 ".concat(vals.length, " \u884C")
      }, {
        ok: trailingZeroSpan(vals) >= 1.0,
        msg: '終わりの車速 0 km/h が 1 秒以上'
      }]
    };
  }
  function handleFileChange(e) {
    var f = e.target.files[0];
    if (!f) return;
    setFile(f);
    var reader = new FileReader();
    reader.onload = function (ev) {
      var _parseCsvClient = parseCsvClient(ev.target.result),
        rows = _parseCsvClient.rows,
        sample = _parseCsvClient.sample,
        v = _parseCsvClient.validations;
      setCsvRows(rows);
      setCsvSample(sample);
      setValidations(v);
    };
    reader.readAsText(f);
  }
  function handleSave() {
    return _handleSave.apply(this, arguments);
  } // 統計 (新CSVまたは既存データ)
  function _handleSave() {
    _handleSave = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            if (name.trim()) {
              _context7.n = 1;
              break;
            }
            window.showToast('モード名を入力してください', 'error');
            return _context7.a(2);
          case 1:
            setSaving(true);
            _context7.n = 2;
            return onSave(name.trim(), desc.trim(), file || null);
          case 2:
            setSaving(false);
          case 3:
            return _context7.a(2);
        }
      }, _callee7);
    }));
    return _handleSave.apply(this, arguments);
  }
  var rows = csvRows;
  var totalDur = rows.length > 0 ? rows[rows.length - 1].time_s : null;
  var maxSpeed = rows.length > 0 ? Math.max.apply(Math, _toConsumableArray(rows.map(function (r) {
    return r.speed_kmh;
  }))) : null;
  var avgSpeed = rows.length > 0 ? rows.reduce(function (s, r) {
    return s + r.speed_kmh;
  }, 0) / rows.length : null;
  var stopRatio = rows.length > 0 ? rows.filter(function (r) {
    return r.speed_kmh === 0;
  }).length / rows.length * 100 : null;
  var fmtDur = function fmtDur(s) {
    return s !== null ? "".concat(Math.round(s), " s (").concat(Math.round(s / 60), "\u5206)") : '—';
  };
  var fmtKmh = function fmtKmh(v) {
    return v !== null ? "".concat(v.toFixed(1), " km/h") : '—';
  };
  var fmtPct = function fmtPct(v) {
    return v !== null ? "".concat(v.toFixed(1), " %") : '—';
  };
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      height: '100%'
    }
  },
  // ── ヘッダ ──────────────────────────────────────────────
  React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, React.createElement(Btn, {
    onClick: onCancel
  }, '← 一覧に戻る'), React.createElement(H2, {
    sub: "\u8D70\u884C\u30E2\u30FC\u30C9\u300C".concat(initial.name, "\u300D\u3092\u7DE8\u96C6\u3057\u307E\u3059")
  }, '走行モード · 編集')),
  // ── 2カラム本体 ─────────────────────────────────────────
  React.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: '340px 1fr',
      gap: 14,
      flex: 1,
      minHeight: 0
    }
  },
  // ── 左: フォーム ──────────────────────────────────────
  React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  },
  // 基本情報
  React.createElement(Box, {
    label: '基本情報',
    style: {
      padding: 18
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, React.createElement(Input, {
    label: 'モード名',
    value: name,
    onChange: setName,
    width: '100%'
  }), React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, React.createElement('div', {
    style: {
      fontSize: 13,
      color: INK_SOFT
    }
  }, '説明'), React.createElement('textarea', {
    value: desc,
    onChange: function onChange(e) {
      return setDesc(e.target.value);
    },
    style: {
      width: '100%',
      padding: '6px 10px',
      border: "1px solid ".concat(window.HATCH),
      borderRadius: 4,
      fontFamily: "'Noto Sans JP', 'Meiryo UI', sans-serif",
      fontSize: 14,
      background: PAPER,
      color: INK,
      minHeight: 60,
      resize: 'vertical',
      outline: 'none',
      boxSizing: 'border-box'
    }
  })))),
  // CSV 差し替え
  React.createElement(Box, {
    label: 'CSVファイル（Time[s], Speed[km/h]）',
    style: {
      padding: 18
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: "1.5px solid ".concat(INK),
      borderRadius: 6,
      padding: '6px 14px',
      background: PAPER,
      fontSize: 15,
      cursor: 'pointer',
      fontFamily: 'inherit',
      whiteSpace: 'nowrap'
    }
  }, 'ファイルを選択', React.createElement('input', {
    type: 'file',
    accept: '.csv',
    onChange: handleFileChange,
    style: {
      display: 'none'
    }
  })), React.createElement('div', {
    style: {
      fontSize: 13,
      color: file ? INK : INK_MUTE,
      fontFamily: 'inherit',
      whiteSpace: file ? 'normal' : 'nowrap',
      wordBreak: 'break-all'
    }
  }, file ? file.name : '差し替えない場合は選択不要')), validations.length > 0 && (_React5 = React).createElement.apply(_React5, ['div', {
    style: {
      marginTop: 12,
      display: 'flex',
      flexDirection: 'column',
      gap: 5
    }
  }, React.createElement('div', {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: INK_SOFT,
      marginBottom: 2
    }
  }, 'バリデーション')].concat(_toConsumableArray(validations.map(function (_ref7) {
    var ok = _ref7.ok,
      msg = _ref7.msg;
    return React.createElement('div', {
      key: msg,
      style: {
        fontSize: 13,
        fontFamily: 'inherit',
        color: ok ? '#68d468' : '#f07070'
      }
    }, "".concat(ok ? '✓' : '✗', " ").concat(msg));
  }))))), React.createElement(Note, null, 'CSVを選択しない場合、名前と説明のみ更新されます。'), React.createElement('div', {
    style: {
      flex: 1
    }
  }),
  // ボタン
  React.createElement('div', {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end'
    }
  }, React.createElement(Btn, {
    danger: true,
    onClick: onDelete
  }, '削除'), React.createElement(Btn, {
    onClick: onCancel
  }, 'キャンセル'), React.createElement(Btn, {
    primary: true,
    big: true,
    onClick: handleSave,
    disabled: saving
  }, saving ? '保存中…' : '保存'))),
  // ── 右: プレビュー ────────────────────────────────────
  React.createElement(Box, {
    label: 'プレビュー',
    style: {
      padding: 20,
      paddingTop: 28,
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, React.createElement('div', {
    style: {
      fontSize: 14,
      color: INK_SOFT
    }
  }, file ? '新しい基準車速プロファイル' : '現在の基準車速プロファイル'), React.createElement(CsvSpeedGraph, {
    rows: csvRows,
    width: '100%',
    height: 280
  })), (_React6 = React).createElement.apply(_React6, ['div', {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 12,
      borderTop: "1px dashed ".concat(HATCH),
      paddingTop: 14
    }
  }].concat(_toConsumableArray([['総時間', fmtDur(totalDur)], ['最高車速', fmtKmh(maxSpeed)], ['平均車速', fmtKmh(avgSpeed)], ['停止比率', fmtPct(stopRatio)]].map(function (_ref8) {
    var _ref9 = _slicedToArray(_ref8, 2),
      label = _ref9[0],
      val = _ref9[1];
    return React.createElement('div', {
      key: label,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 2
      }
    }, React.createElement('div', {
      style: {
        fontSize: 12,
        color: INK_SOFT
      }
    }, label), React.createElement('div', {
      style: {
        fontSize: 18,
        fontWeight: 700,
        fontFamily: 'inherit'
      }
    }, val));
  })))), csvSample.length > 0 && React.createElement(Box, {
    label: 'CSVサンプル (先頭5行)',
    style: {
      padding: 12
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'inherit',
      fontSize: 13,
      lineHeight: 1.8,
      color: INK_SOFT
    }
  }, csvSample.map(function (line, i) {
    return React.createElement('div', {
      key: i,
      style: i === 0 ? {
        color: INK,
        fontWeight: 700
      } : {}
    }, line);
  }), csvRows.length > 5 && React.createElement('div', {
    style: {
      color: INK_MUTE
    }
  }, "\u2026 (".concat(csvRows.length - 5, "\u884C\u7701\u7565)")))))));
}
function ModeCreate(_ref0) {
  var _React8, _React9;
  var onSave = _ref0.onSave,
    onCancel = _ref0.onCancel;
  var _React7 = React,
    useState = _React7.useState,
    useContext = _React7.useContext;
  var _useContext2 = useContext(window.AppContext),
    apiFetch = _useContext2.apiFetch;
  var _window4 = window,
    Box = _window4.Box,
    Btn = _window4.Btn,
    H2 = _window4.H2,
    Input = _window4.Input,
    Note = _window4.Note;
  var _useState35 = useState(''),
    _useState36 = _slicedToArray(_useState35, 2),
    name = _useState36[0],
    setName = _useState36[1];
  var _useState37 = useState(''),
    _useState38 = _slicedToArray(_useState37, 2),
    desc = _useState38[0],
    setDesc = _useState38[1];
  var _useState39 = useState(null),
    _useState40 = _slicedToArray(_useState39, 2),
    file = _useState40[0],
    setFile = _useState40[1];
  var _useState41 = useState([]),
    _useState42 = _slicedToArray(_useState41, 2),
    csvRows = _useState42[0],
    setCsvRows = _useState42[1];
  var _useState43 = useState([]),
    _useState44 = _slicedToArray(_useState43, 2),
    csvSample = _useState44[0],
    setCsvSample = _useState44[1];
  var _useState45 = useState([]),
    _useState46 = _slicedToArray(_useState45, 2),
    validations = _useState46[0],
    setValidations = _useState46[1];
  var _useState47 = useState(false),
    _useState48 = _slicedToArray(_useState47, 2),
    uploading = _useState48[0],
    setUploading = _useState48[1];
  function detectColumns(header) {
    var _normed$findIndex, _normed$findIndex2;
    // 記号・空白を除去して小文字化
    var norm = function norm(s) {
      return s.toLowerCase().replace(/[^a-z0-9]/g, '');
    };
    var TIME_NORMS = new Set(['times', 'timesec', 'timesecs', 'time', 't', 'elapsed', 'elapseds', 'ts']);
    var SPEED_NORMS = new Set(['speedkmh', 'speedkm', 'speed', 'vkmh', 'v', 'vel', 'velocity', 'kmh', 'refspeed']);
    var normed = header.map(function (h) {
      return norm(h);
    });
    var timeIdx = (_normed$findIndex = normed.findIndex(function (n) {
      return TIME_NORMS.has(n);
    })) !== null && _normed$findIndex !== void 0 ? _normed$findIndex : -1;
    var speedIdx = (_normed$findIndex2 = normed.findIndex(function (n) {
      return SPEED_NORMS.has(n);
    })) !== null && _normed$findIndex2 !== void 0 ? _normed$findIndex2 : -1;
    // 見つからなければ位置フォールバック (1列目=時刻, 2列目=速度)
    return {
      timeIdx: timeIdx >= 0 ? timeIdx : 0,
      speedIdx: speedIdx >= 0 ? speedIdx : 1,
      detected: timeIdx >= 0 && speedIdx >= 0
    };
  }
  function parseCsvClient(text) {
    var lines = text.split('\n').map(function (l) {
      return l.trim();
    }).filter(function (l) {
      return l;
    });
    if (lines.length === 0) return {
      rows: [],
      sample: [],
      validations: []
    };
    var header = lines[0].split(',').map(function (h) {
      return h.replace(/^"|"$/g, '').trim();
    });
    var _detectColumns = detectColumns(header),
      timeIdx = _detectColumns.timeIdx,
      speedIdx = _detectColumns.speedIdx,
      detected = _detectColumns.detected;
    var vals = [];
    var sample = [lines[0]];
    var prevTime = -Infinity;
    var hasNegSpeed = false;
    var hasNonMono = false;
    for (var i = 1; i < lines.length; i++) {
      var cols = lines[i].split(',');
      var t = parseFloat(cols[timeIdx]);
      var s = parseFloat(cols[speedIdx]);
      if (isNaN(t) || isNaN(s)) continue;
      if (t <= prevTime) hasNonMono = true;
      if (s < 0) hasNegSpeed = true;
      vals.push({
        time_s: t,
        speed_kmh: s
      });
      if (sample.length <= 5) sample.push(lines[i]);
      prevTime = t;
    }
    var maxS = vals.length > 0 ? Math.max.apply(Math, _toConsumableArray(vals.map(function (r) {
      return r.speed_kmh;
    }))) : 0;
    var colInfo = detected ? "".concat(header[timeIdx], " / ").concat(header[speedIdx]) : "\u5217".concat(timeIdx + 1, " / \u5217").concat(speedIdx + 1, " (\u4F4D\u7F6E\u3067\u5224\u5B9A)");
    var results = [{
      ok: vals.length > 0,
      msg: "\u5217\u691C\u51FA: ".concat(colInfo)
    }, {
      ok: !hasNonMono,
      msg: '時刻 単調増加'
    }, {
      ok: !hasNegSpeed,
      msg: "\u8ECA\u901F\u7BC4\u56F2 0 \u2013 ".concat(maxS.toFixed(1), " km/h")
    }, {
      ok: vals.length > 0,
      msg: "\u30B5\u30F3\u30D7\u30EB\u6570 ".concat(vals.length, " \u884C")
    }, {
      ok: trailingZeroSpan(vals) >= 1.0,
      msg: '終わりの車速 0 km/h が 1 秒以上'
    }];
    return {
      rows: vals,
      sample: sample,
      validations: results
    };
  }
  function handleFileChange(e) {
    var f = e.target.files[0];
    if (!f) return;
    setFile(f);
    if (!name.trim()) {
      var base = f.name.replace(/\.[^.]+$/, '');
      setName(base);
    }
    var reader = new FileReader();
    reader.onload = function (ev) {
      var _parseCsvClient2 = parseCsvClient(ev.target.result),
        rows = _parseCsvClient2.rows,
        sample = _parseCsvClient2.sample,
        v = _parseCsvClient2.validations;
      setCsvRows(rows);
      setCsvSample(sample);
      setValidations(v);
    };
    reader.readAsText(f);
  }
  function handleUpload() {
    return _handleUpload.apply(this, arguments);
  } // 統計計算
  function _handleUpload() {
    _handleUpload = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
      var fd, r;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            if (name.trim()) {
              _context8.n = 1;
              break;
            }
            window.showToast('モード名を入力してください', 'error');
            return _context8.a(2);
          case 1:
            if (file) {
              _context8.n = 2;
              break;
            }
            window.showToast('CSV ファイルを選択してください', 'error');
            return _context8.a(2);
          case 2:
            setUploading(true);
            fd = new FormData();
            fd.append('file', file);
            fd.append('name', name.trim());
            fd.append('description', desc.trim());
            _context8.n = 3;
            return apiFetch('POST', '/api/v1/modes/upload', fd, true);
          case 3:
            r = _context8.v;
            setUploading(false);
            if (r) {
              window.showToast("\u300C".concat(r.name, "\u300D\u3092\u4F5C\u6210\u3057\u307E\u3057\u305F"), 'success');
              onSave();
            }
          case 4:
            return _context8.a(2);
        }
      }, _callee8);
    }));
    return _handleUpload.apply(this, arguments);
  }
  var totalDur = csvRows.length > 0 ? csvRows[csvRows.length - 1].time_s : null;
  var maxSpeed = csvRows.length > 0 ? Math.max.apply(Math, _toConsumableArray(csvRows.map(function (r) {
    return r.speed_kmh;
  }))) : null;
  var avgSpeed = csvRows.length > 0 ? csvRows.reduce(function (s, r) {
    return s + r.speed_kmh;
  }, 0) / csvRows.length : null;
  var stopRatio = csvRows.length > 0 ? csvRows.filter(function (r) {
    return r.speed_kmh === 0;
  }).length / csvRows.length * 100 : null;
  var fmtDur = function fmtDur(s) {
    return s !== null ? "".concat(Math.round(s), " s (").concat(Math.round(s / 60), "\u5206)") : '—';
  };
  var fmtKmh = function fmtKmh(v) {
    return v !== null ? "".concat(v.toFixed(1), " km/h") : '—';
  };
  var fmtPct = function fmtPct(v) {
    return v !== null ? "".concat(v.toFixed(1), " %") : '—';
  };
  var _window5 = window,
    INK = _window5.INK,
    INK_SOFT = _window5.INK_SOFT,
    INK_MUTE = _window5.INK_MUTE,
    PAPER = _window5.PAPER,
    PAPER_2 = _window5.PAPER_2,
    HATCH = _window5.HATCH;
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      height: '100%'
    }
  },
  // ── ヘッダ ──────────────────────────────────────────────
  React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, React.createElement(Btn, {
    onClick: onCancel
  }, '← 一覧に戻る'), React.createElement(H2, {
    sub: '基準車速CSVをアップロードして新しい走行モードを登録します'
  }, '走行モード · 新規作成')),
  // ── 2カラム本体 ─────────────────────────────────────────
  React.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: '340px 1fr',
      gap: 14,
      flex: 1,
      minHeight: 0
    }
  },
  // ── 左: フォーム ──────────────────────────────────────
  React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  },
  // 基本情報
  React.createElement(Box, {
    label: '基本情報',
    style: {
      padding: 18
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, React.createElement(Input, {
    label: 'モード名',
    value: name,
    onChange: setName,
    width: '100%'
  }), React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, React.createElement('div', {
    style: {
      fontSize: 13,
      color: INK_SOFT
    }
  }, '説明'), React.createElement('textarea', {
    value: desc,
    onChange: function onChange(e) {
      return setDesc(e.target.value);
    },
    placeholder: '例: 国際標準 WLTP クラス3',
    style: {
      width: '100%',
      padding: '6px 10px',
      border: "1px solid ".concat(window.HATCH),
      borderRadius: 4,
      fontFamily: "'Noto Sans JP', 'Meiryo UI', sans-serif",
      fontSize: 14,
      background: PAPER,
      color: INK,
      minHeight: 60,
      resize: 'vertical',
      outline: 'none',
      boxSizing: 'border-box'
    }
  })))),
  // CSV アップロード
  React.createElement(Box, {
    label: 'CSVファイル（Time[s], Speed[km/h]）',
    style: {
      padding: 18
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: "1.5px solid ".concat(INK),
      borderRadius: 6,
      padding: '6px 14px',
      background: PAPER,
      fontSize: 15,
      cursor: 'pointer',
      fontFamily: 'inherit',
      whiteSpace: 'nowrap'
    }
  }, 'ファイルを選択', React.createElement('input', {
    type: 'file',
    accept: '.csv',
    onChange: handleFileChange,
    style: {
      display: 'none'
    }
  })), React.createElement('div', {
    style: {
      fontSize: 13,
      color: file ? INK : INK_MUTE,
      fontFamily: 'inherit',
      whiteSpace: file ? 'normal' : 'nowrap',
      wordBreak: 'break-all'
    }
  }, file ? file.name : '.csv / UTF-8 / ヘッダ行あり')),
  // バリデーション結果
  validations.length > 0 && (_React8 = React).createElement.apply(_React8, ['div', {
    style: {
      marginTop: 12,
      display: 'flex',
      flexDirection: 'column',
      gap: 5
    }
  }, React.createElement('div', {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: INK_SOFT,
      marginBottom: 2
    }
  }, 'バリデーション')].concat(_toConsumableArray(validations.map(function (_ref1) {
    var ok = _ref1.ok,
      msg = _ref1.msg;
    return React.createElement('div', {
      key: msg,
      style: {
        fontSize: 13,
        fontFamily: 'inherit',
        color: ok ? '#68d468' : '#f07070'
      }
    }, "".concat(ok ? '✓' : '✗', " ").concat(msg));
  }))))), React.createElement(Note, null, 'CSVの1列目は秒単位の時刻、2列目は km/h の基準車速。ヘッダ行は必須です。最後は車速 0 km/h が 1 秒以上続くこと。'), React.createElement('div', {
    style: {
      flex: 1
    }
  }),
  // ボタン
  React.createElement('div', {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end'
    }
  }, React.createElement(Btn, {
    onClick: onCancel
  }, 'キャンセル'), React.createElement(Btn, {
    primary: true,
    big: true,
    onClick: handleUpload,
    disabled: uploading
  }, uploading ? 'アップロード中…' : '保存'))),
  // ── 右: プレビュー ────────────────────────────────────
  React.createElement(Box, {
    label: 'プレビュー',
    style: {
      padding: 20,
      paddingTop: 28,
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  },
  // 速度グラフ
  React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, React.createElement('div', {
    style: {
      fontSize: 14,
      color: INK_SOFT
    }
  }, '基準車速プロファイル'), React.createElement(CsvSpeedGraph, {
    rows: csvRows,
    width: '100%',
    height: 280
  })),
  // 統計サマリ
  (_React9 = React).createElement.apply(_React9, ['div', {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 12,
      borderTop: "1px dashed ".concat(HATCH),
      paddingTop: 14
    }
  }].concat(_toConsumableArray([['総時間', fmtDur(totalDur)], ['最高車速', fmtKmh(maxSpeed)], ['平均車速', fmtKmh(avgSpeed)], ['停止比率', fmtPct(stopRatio)]].map(function (_ref10) {
    var _ref11 = _slicedToArray(_ref10, 2),
      label = _ref11[0],
      val = _ref11[1];
    return React.createElement('div', {
      key: label,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 2
      }
    }, React.createElement('div', {
      style: {
        fontSize: 12,
        color: INK_SOFT
      }
    }, label), React.createElement('div', {
      style: {
        fontSize: 18,
        fontWeight: 700,
        fontFamily: 'inherit'
      }
    }, val));
  })))),
  // CSVサンプル
  React.createElement(Box, {
    label: 'CSVサンプル (先頭5行)',
    style: {
      padding: 12
    }
  }, csvSample.length > 0 ? React.createElement('div', {
    style: {
      fontFamily: 'inherit',
      fontSize: 13,
      lineHeight: 1.8,
      color: INK_SOFT
    }
  }, csvSample.map(function (line, i) {
    return React.createElement('div', {
      key: i,
      style: i === 0 ? {
        color: INK,
        fontWeight: 700
      } : {}
    }, line);
  }), csvRows.length > 5 && React.createElement('div', {
    style: {
      color: INK_MUTE
    }
  }, "\u2026 (".concat(csvRows.length - 5, "\u884C\u7701\u7565)"))) : React.createElement('div', {
    style: {
      fontSize: 13,
      color: INK_MUTE,
      fontFamily: 'inherit'
    }
  }, 'CSVをアップロードすると表示されます')))));
}
window.ModesScreen = ModesScreen;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl9zbGljZWRUb0FycmF5IiwiX2FycmF5V2l0aEhvbGVzIiwiX2l0ZXJhYmxlVG9BcnJheUxpbWl0IiwiX3Vuc3VwcG9ydGVkSXRlcmFibGVUb0FycmF5IiwiX25vbkl0ZXJhYmxlUmVzdCIsIm5leHQiLCJwdXNoIiwiQXJyYXkiLCJpc0FycmF5IiwiX3RvQ29uc3VtYWJsZUFycmF5IiwiX2FycmF5V2l0aG91dEhvbGVzIiwiX2l0ZXJhYmxlVG9BcnJheSIsIl9ub25JdGVyYWJsZVNwcmVhZCIsIl9hcnJheUxpa2VUb0FycmF5IiwidG9TdHJpbmciLCJzbGljZSIsImNvbnN0cnVjdG9yIiwibmFtZSIsImZyb20iLCJ0ZXN0IiwidHJhaWxpbmdaZXJvU3BhbiIsInZhbHMiLCJzcGVlZF9rbWgiLCJ0aW1lX3MiLCJNaW5pU3BlZWRHcmFwaCIsIl9yZWYiLCJyb3dzIiwiVyIsIkgiLCJwYWQiLCJwdyIsInBoIiwiUmVhY3QiLCJjcmVhdGVFbGVtZW50Iiwic3R5bGUiLCJ3aWR0aCIsImhlaWdodCIsImJvcmRlciIsImNvbmNhdCIsIndpbmRvdyIsIkhBVENIIiwiYmFja2dyb3VuZCIsIlBBUEVSXzIiLCJ0b3RhbER1ciIsIm1heFNwZWVkIiwiTWF0aCIsIm1heCIsIm1hcCIsInhBdCIsInlBdCIsInN0ZXAiLCJmbG9vciIsInNhbXBsZWQiLCJmaWx0ZXIiLCJfIiwicHRzIiwidG9GaXhlZCIsImpvaW4iLCJ2aWV3Qm94IiwiZGlzcGxheSIsIngiLCJmaWxsIiwic3Ryb2tlIiwic3Ryb2tlV2lkdGgiLCJJTksiLCJDc3ZTcGVlZEdyYXBoIiwiX3JlZjIiLCJfbmljZVlTdGVwcyRmaW5kIiwiX25pY2VYSW50ZXJ2YWxzJGZpbmQiLCJfUmVhY3QiLCJfcmVmMiR3aWR0aCIsIl9yZWYyJGhlaWdodCIsInBhZEwiLCJwYWRSIiwicGFkVCIsInBhZEIiLCJhbGlnbkl0ZW1zIiwianVzdGlmeUNvbnRlbnQiLCJmb250U2l6ZSIsImNvbG9yIiwiSU5LX1NPRlQiLCJOdW1iZXIiLCJpc0Zpbml0ZSIsIm5pY2VZU3RlcHMiLCJ5TWF4IiwiZmluZCIsInMiLCJjZWlsIiwibmljZVhJbnRlcnZhbHMiLCJ0aWNrSW50ZXJ2YWwiLCJ0aWNrcyIsImxhYmVsIiwicm91bmQiLCJ5VGlja3MiLCJrZXkiLCJ4MSIsInkxIiwieDIiLCJ5MiIsInN0cm9rZURhc2hhcnJheSIsInRleHRBbmNob3IiLCJmb250RmFtaWx5IiwiX3JlZjMiLCJNT0RFX0xJU1RfQ09MUyIsIk1vZGVzU2NyZWVuIiwiX1JlYWN0MyIsIl9SZWFjdDIiLCJ1c2VTdGF0ZSIsInVzZUVmZmVjdCIsInVzZUNvbnRleHQiLCJfdXNlQ29udGV4dCIsIkFwcENvbnRleHQiLCJhcGlGZXRjaCIsImFjdGl2ZU1vZGVJZCIsInNldEFjdGl2ZU1vZGVJZCIsImFjdGl2ZU1vZGVOYW1lIiwic2V0QWN0aXZlTW9kZU5hbWUiLCJhY3RpdmVNb2RlS2luZCIsInNldEFjdGl2ZU1vZGVLaW5kIiwiX3dpbmRvdyIsIklOS19NVVRFIiwiQm94IiwiQnRuIiwiSDIiLCJOb3RlIiwiUGlsbCIsIlJvdyIsIkhhdGNoIiwiUm93QWN0aW9ucyIsIl91c2VTdGF0ZSIsIl91c2VTdGF0ZTIiLCJtb2RlcyIsInNldE1vZGVzIiwiX3VzZVN0YXRlMyIsIl91c2VTdGF0ZTQiLCJkZXRhaWxNYXAiLCJzZXREZXRhaWxNYXAiLCJfdXNlU3RhdGU1IiwiX3VzZVN0YXRlNiIsImxvYWRpbmciLCJzZXRMb2FkaW5nIiwiX3VzZVN0YXRlNyIsIl91c2VTdGF0ZTgiLCJtb2RlIiwic2V0TW9kZSIsIl91c2VTdGF0ZTkiLCJfdXNlU3RhdGUwIiwiZWRpdFRhcmdldCIsInNldEVkaXRUYXJnZXQiLCJfdXNlU3RhdGUxIiwiX3VzZVN0YXRlMTAiLCJzZWFyY2giLCJzZXRTZWFyY2giLCJfdXNlU3RhdGUxMSIsIl91c2VTdGF0ZTEyIiwic29ydEtleSIsInNldFNvcnRLZXkiLCJfdXNlU3RhdGUxMyIsIl91c2VTdGF0ZTE0Iiwic29ydEFzYyIsInNldFNvcnRBc2MiLCJfdXNlU3RhdGUxNSIsIl91c2VTdGF0ZTE2IiwiZWRpdGluZ05hbWVJZCIsInNldEVkaXRpbmdOYW1lSWQiLCJfdXNlU3RhdGUxNyIsIl91c2VTdGF0ZTE4IiwiZWRpdGluZ05hbWVWYWx1ZSIsInNldEVkaXRpbmdOYW1lVmFsdWUiLCJfdXNlU3RhdGUxOSIsIl91c2VTdGF0ZTIwIiwiY29uZmlybURlbGV0ZSIsInNldENvbmZpcm1EZWxldGUiLCJsb2FkTW9kZXMiLCJfbG9hZE1vZGVzIiwiX2NhbGxlZTIiLCJkYXRhIiwiZGV0YWlscyIsIl9jb250ZXh0MiIsImFsbCIsImlkIiwiZm9yRWFjaCIsInJlZmVyZW5jZV9zcGVlZCIsInN0YXJ0RWRpdE5hbWUiLCJjYW5jZWxFZGl0TmFtZSIsImhhbmRsZVNhdmVOYW1lIiwiX3giLCJfaGFuZGxlU2F2ZU5hbWUiLCJfY2FsbGVlMyIsInRyaW1tZWQiLCJfY29udGV4dDMiLCJ0cmltIiwic2hvd1RvYXN0IiwiaGFuZGxlQ29weSIsIl94MiIsIl9oYW5kbGVDb3B5IiwiX2NhbGxlZTQiLCJzcGVlZFJvd3MiLCJjc3YiLCJibG9iIiwiZmlsZSIsImZkIiwiX2NvbnRleHQ0IiwiQmxvYiIsInR5cGUiLCJGaWxlIiwiRm9ybURhdGEiLCJhcHBlbmQiLCJkZXNjcmlwdGlvbiIsImhhbmRsZVNlbGVjdCIsIl94MyIsIl9oYW5kbGVTZWxlY3QiLCJfY2FsbGVlNSIsIl9jb250ZXh0NSIsImRvRGVsZXRlIiwiX3g0IiwiX2RvRGVsZXRlIiwiX2NhbGxlZTYiLCJfY29udGV4dDYiLCJkZWxldGVQb3B1cCIsIkNvbmZpcm1TdG9wUG9wdXAiLCJtZXNzYWdlIiwib25ZZXMiLCJvbk5vIiwiTW9kZUNyZWF0ZSIsIm9uU2F2ZSIsIm9uQ2FuY2VsIiwicG9zaXRpb24iLCJmbGV4RGlyZWN0aW9uIiwiZmxleCIsIm1pbkhlaWdodCIsIk1vZGVFZGl0IiwiaW5pdGlhbCIsInJlZmVyZW5jZVNwZWVkIiwiX29uU2F2ZSIsIl9jYWxsZWUiLCJfY29udGV4dCIsIl94NSIsIl94NiIsIl94NyIsIm9uRGVsZXRlIiwiZm10RHVyYXRpb24iLCJtaW4iLCJoYW5kbGVTb3J0Q2xpY2siLCJzb3J0SWNvbiIsInEiLCJ0b0xvd2VyQ2FzZSIsImZpbHRlcmVkIiwiaW5jbHVkZXMiLCJzb3J0ZWQiLCJzb3J0IiwiYiIsInZhIiwidmIiLCJjbXAiLCJsb2NhbGVDb21wYXJlIiwiZ2FwIiwib25DaGFuZ2UiLCJ0YXJnZXQiLCJwbGFjZWhvbGRlciIsInBhZGRpbmciLCJib3JkZXJSYWRpdXMiLCJQQVBFUiIsIm91dGxpbmUiLCJwcmltYXJ5IiwiYmlnIiwib25DbGljayIsImdyaWRUZW1wbGF0ZUNvbHVtbnMiLCJib3JkZXJCb3R0b20iLCJmb250V2VpZ2h0IiwiZmxleFNocmluayIsIl9yZWY0IiwiX3JlZjUiLCJ1bmRlZmluZWQiLCJjdXJzb3IiLCJ1c2VyU2VsZWN0Iiwib3ZlcmZsb3dZIiwiaXNBY3RpdmUiLCJjZWxscyIsImF1dG9Gb2N1cyIsIm9uS2V5RG93biIsInRpdGxlIiwibWluV2lkdGgiLCJvdmVyZmxvdyIsInBhZGRpbmdSaWdodCIsInRleHRPdmVyZmxvdyIsIndoaXRlU3BhY2UiLCJvcGFjaXR5IiwidG90YWxfZHVyYXRpb24iLCJtYXhfc3BlZWQiLCJvblNlbGVjdCIsIm9uRWRpdCIsIm9uQ29weSIsIl9yZWY2IiwiX1JlYWN0NSIsIl9SZWFjdDYiLCJfUmVhY3Q0IiwiX3dpbmRvdzIiLCJJbnB1dCIsIl93aW5kb3czIiwiX3VzZVN0YXRlMjEiLCJfdXNlU3RhdGUyMiIsInNldE5hbWUiLCJfdXNlU3RhdGUyMyIsIl91c2VTdGF0ZTI0IiwiZGVzYyIsInNldERlc2MiLCJfdXNlU3RhdGUyNSIsIl91c2VTdGF0ZTI2Iiwic2V0RmlsZSIsIl91c2VTdGF0ZTI3IiwiX3VzZVN0YXRlMjgiLCJjc3ZSb3dzIiwic2V0Q3N2Um93cyIsIl91c2VTdGF0ZTI5IiwiX3VzZVN0YXRlMzAiLCJjc3ZTYW1wbGUiLCJzZXRDc3ZTYW1wbGUiLCJfdXNlU3RhdGUzMSIsIl91c2VTdGF0ZTMyIiwidmFsaWRhdGlvbnMiLCJzZXRWYWxpZGF0aW9ucyIsIl91c2VTdGF0ZTMzIiwiX3VzZVN0YXRlMzQiLCJzYXZpbmciLCJzZXRTYXZpbmciLCJwYXJzZUNzdkNsaWVudCIsInRleHQiLCJub3JtIiwicmVwbGFjZSIsIlRJTUVfTk9STVMiLCJTZXQiLCJTUEVFRF9OT1JNUyIsImxpbmVzIiwic3BsaXQiLCJzYW1wbGUiLCJoZWFkZXIiLCJoIiwibm9ybWVkIiwidGltZUlkeCIsImZpbmRJbmRleCIsImhhcyIsInNwZWVkSWR4IiwidGkiLCJzaSIsImRldGVjdGVkIiwicHJldlRpbWUiLCJJbmZpbml0eSIsImhhc05lZ1NwZWVkIiwiaGFzTm9uTW9ubyIsImNvbHMiLCJwYXJzZUZsb2F0IiwiaXNOYU4iLCJtYXhTIiwiY29sSW5mbyIsIm9rIiwibXNnIiwiaGFuZGxlRmlsZUNoYW5nZSIsImZpbGVzIiwicmVhZGVyIiwiRmlsZVJlYWRlciIsIm9ubG9hZCIsImV2IiwiX3BhcnNlQ3N2Q2xpZW50IiwicmVzdWx0IiwicmVhZEFzVGV4dCIsImhhbmRsZVNhdmUiLCJfaGFuZGxlU2F2ZSIsIl9jYWxsZWU3IiwiX2NvbnRleHQ3IiwiYXZnU3BlZWQiLCJyZWR1Y2UiLCJzdG9wUmF0aW8iLCJmbXREdXIiLCJmbXRLbWgiLCJmbXRQY3QiLCJzdWIiLCJyZXNpemUiLCJib3hTaXppbmciLCJhY2NlcHQiLCJ3b3JkQnJlYWsiLCJtYXJnaW5Ub3AiLCJtYXJnaW5Cb3R0b20iLCJfcmVmNyIsImRhbmdlciIsImRpc2FibGVkIiwicGFkZGluZ1RvcCIsImJvcmRlclRvcCIsIl9yZWY4IiwiX3JlZjkiLCJ2YWwiLCJsaW5lSGVpZ2h0IiwibGluZSIsIl9yZWYwIiwiX1JlYWN0OCIsIl9SZWFjdDkiLCJfUmVhY3Q3IiwiX3VzZUNvbnRleHQyIiwiX3dpbmRvdzQiLCJfdXNlU3RhdGUzNSIsIl91c2VTdGF0ZTM2IiwiX3VzZVN0YXRlMzciLCJfdXNlU3RhdGUzOCIsIl91c2VTdGF0ZTM5IiwiX3VzZVN0YXRlNDAiLCJfdXNlU3RhdGU0MSIsIl91c2VTdGF0ZTQyIiwiX3VzZVN0YXRlNDMiLCJfdXNlU3RhdGU0NCIsIl91c2VTdGF0ZTQ1IiwiX3VzZVN0YXRlNDYiLCJfdXNlU3RhdGU0NyIsIl91c2VTdGF0ZTQ4IiwidXBsb2FkaW5nIiwic2V0VXBsb2FkaW5nIiwiZGV0ZWN0Q29sdW1ucyIsIl9ub3JtZWQkZmluZEluZGV4IiwiX25vcm1lZCRmaW5kSW5kZXgyIiwiX2RldGVjdENvbHVtbnMiLCJyZXN1bHRzIiwiYmFzZSIsIl9wYXJzZUNzdkNsaWVudDIiLCJoYW5kbGVVcGxvYWQiLCJfaGFuZGxlVXBsb2FkIiwiX2NhbGxlZTgiLCJfY29udGV4dDgiLCJfd2luZG93NSIsIl9yZWYxIiwiX3JlZjEwIiwiX3JlZjExIl0sInNvdXJjZXMiOlsiL3N0YXRpYy9qcy9zY3JlZW5zL21vZGVzLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIOKUgOKUgCBNb2RlcyBzY3JlZW5zIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuXG4vLyDntYLjgo/jgorjga7ou4rpgJ8gMCBrbS9oIOOBjOe2muOBhOOBpuOBhOOCi+mVt+OBlSBbc13vvIjmnIDlvozjga7ooYzjga7mmYLliLsg4oiSIOacq+WwvuOBriAwIGttL2gg44Gu6YCj44Gq44KK44Gu5YWI6aCt44Gu5pmC5Yi744CC44K144O844OQ44O844Gu5qSc5p+744Go5ZCM44GY5p2h5Lu244GnIDEg56eS5Lul5LiK77yJXG5mdW5jdGlvbiB0cmFpbGluZ1plcm9TcGFuKHZhbHMpIHtcbiAgaWYgKHZhbHMubGVuZ3RoID09PSAwIHx8IHZhbHNbdmFscy5sZW5ndGggLSAxXS5zcGVlZF9rbWggIT09IDApIHJldHVybiAwO1xuICBsZXQgaSA9IHZhbHMubGVuZ3RoIC0gMTtcbiAgd2hpbGUgKGkgPiAwICYmIHZhbHNbaSAtIDFdLnNwZWVkX2ttaCA9PT0gMCkgaS0tO1xuICByZXR1cm4gdmFsc1t2YWxzLmxlbmd0aCAtIDFdLnRpbWVfcyAtIHZhbHNbaV0udGltZV9zO1xufVxuXG4vLyDkuIDopqfnlKjjg5/jg4vjgrDjg6njg5U6IOi7uOOBquOBl+ODu+ODqeODmeODq+OBquOBl+OBp+mAn+W6puODl+ODreODleOCoeOCpOODq+OBruW9ouOBoOOBkeihqOekulxuZnVuY3Rpb24gTWluaVNwZWVkR3JhcGgoeyByb3dzIH0pIHtcbiAgY29uc3QgVyA9IDIwMCwgSCA9IDUwO1xuICBjb25zdCBwYWQgPSAzO1xuICBjb25zdCBwdyA9IFcgLSBwYWQgKiAyLCBwaCA9IEggLSBwYWQgKiAyO1xuXG4gIGlmICghcm93cyB8fCByb3dzLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICBzdHlsZToge1xuICAgICAgICB3aWR0aDogMTYwLCBoZWlnaHQ6IDQ0LFxuICAgICAgICBib3JkZXI6IGAxLjRweCBkYXNoZWQgJHt3aW5kb3cuSEFUQ0h9YCxcbiAgICAgICAgYmFja2dyb3VuZDogd2luZG93LlBBUEVSXzIsXG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBjb25zdCB0b3RhbER1ciA9IHJvd3Nbcm93cy5sZW5ndGggLSAxXS50aW1lX3M7XG4gIGNvbnN0IG1heFNwZWVkID0gTWF0aC5tYXgoLi4ucm93cy5tYXAociA9PiByLnNwZWVkX2ttaCksIDEpO1xuXG4gIGNvbnN0IHhBdCA9ICh0KSA9PiBwYWQgKyAodCAvIHRvdGFsRHVyKSAqIHB3O1xuICBjb25zdCB5QXQgPSAodikgPT4gcGFkICsgcGggLSAodiAvIG1heFNwZWVkKSAqIHBoO1xuXG4gIC8vIOODh+ODvOOCv+mHj+OBjOWkmuOBhOWgtOWQiOOBr+mWk+W8leOBhOOBpuaPj+eUu1xuICBjb25zdCBzdGVwID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcihyb3dzLmxlbmd0aCAvIDIwMCkpO1xuICBjb25zdCBzYW1wbGVkID0gcm93cy5maWx0ZXIoKF8sIGkpID0+IGkgJSBzdGVwID09PSAwIHx8IGkgPT09IHJvd3MubGVuZ3RoIC0gMSk7XG4gIGNvbnN0IHB0cyA9IHNhbXBsZWQubWFwKChyLCBpKSA9PlxuICAgIGAke2kgPT09IDAgPyAnTScgOiAnTCd9JHt4QXQoci50aW1lX3MpLnRvRml4ZWQoMSl9LCR7eUF0KHIuc3BlZWRfa21oKS50b0ZpeGVkKDEpfWBcbiAgKS5qb2luKCcgJyk7XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3N2ZycsIHtcbiAgICB2aWV3Qm94OiBgMCAwICR7V30gJHtIfWAsXG4gICAgd2lkdGg6IDE2MCxcbiAgICBoZWlnaHQ6IDQ0LFxuICAgIHN0eWxlOiB7IGRpc3BsYXk6ICdibG9jaycgfSxcbiAgfSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdyZWN0Jywge1xuICAgICAgeDogMCwgeTogMCwgd2lkdGg6IFcsIGhlaWdodDogSCxcbiAgICAgIGZpbGw6IHdpbmRvdy5QQVBFUl8yLCBzdHJva2U6IHdpbmRvdy5IQVRDSCwgc3Ryb2tlV2lkdGg6IDEsXG4gICAgfSksXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgncGF0aCcsIHtcbiAgICAgIGQ6IHB0cywgZmlsbDogJ25vbmUnLCBzdHJva2U6IHdpbmRvdy5JTkssIHN0cm9rZVdpZHRoOiAyLFxuICAgIH0pLFxuICApO1xufVxuXG4vLyDmlrDopo/kvZzmiJDnlLvpnaLnlKjjga7lpKfjgY3jgarjgrDjg6njg5U6IOi7uOODu+ODqeODmeODq+OBguOCilxuZnVuY3Rpb24gQ3N2U3BlZWRHcmFwaCh7IHJvd3MsIHdpZHRoID0gNjAwLCBoZWlnaHQgPSAyMjAgfSkge1xuICBjb25zdCBXID0gNjAwLCBIID0gMjIwO1xuICBjb25zdCBwYWRMID0gNDAsIHBhZFIgPSAxNCwgcGFkVCA9IDE0LCBwYWRCID0gMzY7ICAvLyDkuIvkvZnnmb3jgpLlopfjgoTjgZfjgabjg6njg5njg6vph43jgarjgorjgpLop6PmtohcbiAgY29uc3QgcHcgPSBXIC0gcGFkTCAtIHBhZFIsIHBoID0gSCAtIHBhZFQgLSBwYWRCO1xuXG4gIGlmICghcm93cyB8fCByb3dzLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICBzdHlsZToge1xuICAgICAgICB3aWR0aDogJzEwMCUnLCBoZWlnaHQsIGJvcmRlcjogYDEuNHB4IGRhc2hlZCAke3dpbmRvdy5IQVRDSH1gLFxuICAgICAgICBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsXG4gICAgICAgIGZvbnRTaXplOiAxMywgY29sb3I6IHdpbmRvdy5JTktfU09GVCwgYmFja2dyb3VuZDogd2luZG93LlBBUEVSXzIsXG4gICAgICB9XG4gICAgfSwgJ0NTVuOCkuOCouODg+ODl+ODreODvOODieOBmeOCi+OBqOODl+ODrOODk+ODpeODvOOBjOihqOekuuOBleOCjOOBvuOBmScpO1xuICB9XG5cbiAgLy8g5pWw5YCk44Gr6Kqt44KB44Gq44GE6KGM44Gv5o+P44GL44Gq44GE44CC5pyJ5Yq544Gq54K544GMIDIg44Gk5pyq5rqA77yI44G+44Gf44Gv5pmC6ZaT44GMIDDvvInjgarjgonmnqDjgaDjgZHvvIhOYU4g5bqn5qiZ44KS5Ye644GV44Gq44GE77yJXG4gIHJvd3MgPSByb3dzLmZpbHRlcihyID0+IE51bWJlci5pc0Zpbml0ZShyLnRpbWVfcykgJiYgTnVtYmVyLmlzRmluaXRlKHIuc3BlZWRfa21oKSk7XG4gIGNvbnN0IHRvdGFsRHVyID0gcm93cy5sZW5ndGggPiAwID8gcm93c1tyb3dzLmxlbmd0aCAtIDFdLnRpbWVfcyA6IDA7XG4gIGlmIChyb3dzLmxlbmd0aCA8IDIgfHwgISh0b3RhbER1ciA+IDApKSB7XG4gICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3N2ZycsIHsgdmlld0JveDogYDAgMCAke1d9ICR7SH1gLCB3aWR0aCwgaGVpZ2h0LCBzdHlsZTogeyBkaXNwbGF5OiAnYmxvY2snIH0gfSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3JlY3QnLCB7XG4gICAgICAgIHg6IHBhZEwsIHk6IHBhZFQsIHdpZHRoOiBwdywgaGVpZ2h0OiBwaCxcbiAgICAgICAgZmlsbDogJ25vbmUnLCBzdHJva2U6IHdpbmRvdy5JTkssIHN0cm9rZVdpZHRoOiAnMS4yJyxcbiAgICAgIH0pLFxuICAgICk7XG4gIH1cbiAgY29uc3QgbWF4U3BlZWQgPSBNYXRoLm1heCguLi5yb3dzLm1hcChyID0+IHIuc3BlZWRfa21oKSwgMSk7XG5cbiAgLy8gWei7uOacgOWkp+WApOOCkuOCreODquOBruiJr+OBhOWApOOBq+WIh+OCiuS4iuOBklxuICBjb25zdCBuaWNlWVN0ZXBzID0gWzEwLCAyMCwgNDAsIDYwLCA4MCwgMTAwLCAxMjAsIDE0MCwgMTYwLCAxODAsIDIwMCwgMjUwLCAzMDBdO1xuICBjb25zdCB5TWF4ID0gbmljZVlTdGVwcy5maW5kKHMgPT4gcyA+PSBtYXhTcGVlZCkgPz8gTWF0aC5jZWlsKG1heFNwZWVkIC8gMjApICogMjA7XG5cbiAgY29uc3QgeEF0ID0gKHQpID0+IHBhZEwgKyAodCAvIHRvdGFsRHVyKSAqIHB3O1xuICBjb25zdCB5QXQgPSAodikgPT4gcGFkVCArIHBoIC0gKHYgLyB5TWF4KSAqIHBoO1xuXG4gIGNvbnN0IHB0cyA9IHJvd3MubWFwKChyLCBpKSA9PiBgJHtpID09PSAwID8gJ00nIDogJ0wnfSR7eEF0KHIudGltZV9zKS50b0ZpeGVkKDEpfSwke3lBdChyLnNwZWVkX2ttaCkudG9GaXhlZCgxKX1gKS5qb2luKCcgJyk7XG5cbiAgLy8gWOi7uOebruebm+OCiiAoNeOAnDfmnKzjgavjgarjgovjgojjgYboh6rli5Xoqr/mlbQpXG4gIGNvbnN0IG5pY2VYSW50ZXJ2YWxzID0gWzEwLCAzMCwgNjAsIDEyMCwgMzAwLCA2MDAsIDkwMCwgMTgwMF07XG4gIGNvbnN0IHRpY2tJbnRlcnZhbCA9IG5pY2VYSW50ZXJ2YWxzLmZpbmQodiA9PiB2ID49IHRvdGFsRHVyIC8gNSkgPz8gbmljZVhJbnRlcnZhbHNbbmljZVhJbnRlcnZhbHMubGVuZ3RoIC0gMV07XG4gIGNvbnN0IHRpY2tzID0gW107XG4gIGZvciAobGV0IHQgPSAwOyB0IDw9IHRvdGFsRHVyOyB0ICs9IHRpY2tJbnRlcnZhbCkge1xuICAgIHRpY2tzLnB1c2goeyB4OiB4QXQodCksIGxhYmVsOiBgJHtNYXRoLnJvdW5kKHQpfXNgIH0pO1xuICB9XG5cbiAgLy8gWei7uOebruebm+OCiiAoMCwg5Y2K5YiGLCDmnIDlpKcpXG4gIGNvbnN0IHlUaWNrcyA9IFswLCB5TWF4IC8gMiwgeU1heF07XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3N2ZycsIHtcbiAgICB2aWV3Qm94OiBgMCAwICR7V30gJHtIfWAsXG4gICAgd2lkdGgsIGhlaWdodCxcbiAgICBzdHlsZTogeyBkaXNwbGF5OiAnYmxvY2snIH0sXG4gIH0sXG4gICAgLy8g5p6gXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgncmVjdCcsIHtcbiAgICAgIHg6IHBhZEwsIHk6IHBhZFQsIHdpZHRoOiBwdywgaGVpZ2h0OiBwaCxcbiAgICAgIGZpbGw6ICdub25lJywgc3Ryb2tlOiB3aW5kb3cuSU5LLCBzdHJva2VXaWR0aDogJzEuMicsXG4gICAgfSksXG4gICAgLy8g44Kw44Oq44OD44OJ57eaXG4gICAgLi4ueVRpY2tzLm1hcCh2ID0+XG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdsaW5lJywge1xuICAgICAgICBrZXk6IHYsXG4gICAgICAgIHgxOiBwYWRMLCB5MTogeUF0KHYpLCB4MjogcGFkTCArIHB3LCB5MjogeUF0KHYpLFxuICAgICAgICBzdHJva2U6IHdpbmRvdy5IQVRDSCwgc3Ryb2tlV2lkdGg6IDAuOCwgc3Ryb2tlRGFzaGFycmF5OiAnMiAzJyxcbiAgICAgIH0pXG4gICAgKSxcbiAgICAvLyBZ6Lu444Op44OZ44OrXG4gICAgLi4ueVRpY2tzLm1hcCh2ID0+XG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCd0ZXh0Jywge1xuICAgICAgICBrZXk6IGB5bCR7dn1gLFxuICAgICAgICB4OiBwYWRMIC0gNSwgeTogeUF0KHYpICsgNCxcbiAgICAgICAgZm9udFNpemU6IDExLCB0ZXh0QW5jaG9yOiAnZW5kJywgZm9udEZhbWlseTogJ2luaGVyaXQnLCBmaWxsOiB3aW5kb3cuSU5LLFxuICAgICAgfSwgYCR7dn1gKVxuICAgICksXG4gICAgLy8g6YCf5bqm44Op44Kk44OzXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgncGF0aCcsIHsgZDogcHRzLCBmaWxsOiAnbm9uZScsIHN0cm9rZTogd2luZG93LklOSywgc3Ryb2tlV2lkdGg6IDIgfSksXG4gICAgLy8gWOi7uOebruebm+OCiuODqeODmeODqyAo44OX44Ot44OD44OI44Ko44Oq44Ki5LiL56uvICsxNHB4KVxuICAgIC4uLnRpY2tzLm1hcCgoeyB4LCBsYWJlbCB9KSA9PlxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgndGV4dCcsIHtcbiAgICAgICAga2V5OiBsYWJlbCxcbiAgICAgICAgeCwgeTogcGFkVCArIHBoICsgMTQsXG4gICAgICAgIHRleHRBbmNob3I6ICdtaWRkbGUnLCBmb250U2l6ZTogMTAsIGZvbnRGYW1pbHk6ICdpbmhlcml0JywgZmlsbDogd2luZG93LklOS19TT0ZULFxuICAgICAgfSwgbGFiZWwpXG4gICAgKSxcbiAgICAvLyBY6Lu444K/44Kk44OI44OrICjnm67nm5vjgorjga7kuIvjgIHjgZXjgonjgasgKzE0cHgpXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgndGV4dCcsIHtcbiAgICAgIHg6IHBhZEwgKyBwdyAvIDIsIHk6IHBhZFQgKyBwaCArIDI4LFxuICAgICAgZm9udFNpemU6IDEwLCB0ZXh0QW5jaG9yOiAnbWlkZGxlJywgZm9udEZhbWlseTogJ2luaGVyaXQnLCBmaWxsOiB3aW5kb3cuSU5LX1NPRlQsXG4gICAgfSwgJ3RpbWUgW3NdIOKGkicpLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3RleHQnLCB7XG4gICAgICB4OiA2LCB5OiBwYWRUIC0gMixcbiAgICAgIGZvbnRTaXplOiAxMCwgZm9udEZhbWlseTogJ2luaGVyaXQnLCBmaWxsOiB3aW5kb3cuSU5LX1NPRlQsXG4gICAgfSwgJ2ttL2gnKSxcbiAgKTtcbn1cblxuLy8g5LiA6Kan44Gu5YiX5bmF77yI44OY44OD44OA44Go5ZCE6KGM44Gn5ZCM44GY5YCk44KS5L2/44GG44CCZnIg44GvIG1pbm1heCgwLCDigKYpIOOBq+OBl+OBpuS4rei6q+OBruW5heOBp+WIl+OBjOOBmuOCjOOBquOBhOOCiOOBhuOBq+OBl+OAgVxuLy8g44OX44Os44OT44Ol44O877yITWluaVNwZWVkR3JhcGggMjAwcHjvvInjgajmk43kvZzvvIg0IOODnOOCv+ODs++8ieOBr+WbuuWumiBweCDjgavjgZnjgovvvIlcbmNvbnN0IE1PREVfTElTVF9DT0xTID0gWydtaW5tYXgoMCwgMWZyKScsICcxMzBweCcsICcxMTBweCcsICcyMTBweCcsICcyOTBweCddO1xuXG5mdW5jdGlvbiBNb2Rlc1NjcmVlbigpIHtcbiAgY29uc3QgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0LCB1c2VDb250ZXh0IH0gPSBSZWFjdDtcbiAgY29uc3QgeyBhcGlGZXRjaCwgYWN0aXZlTW9kZUlkLCBzZXRBY3RpdmVNb2RlSWQsIGFjdGl2ZU1vZGVOYW1lLCBzZXRBY3RpdmVNb2RlTmFtZSwgYWN0aXZlTW9kZUtpbmQsIHNldEFjdGl2ZU1vZGVLaW5kIH0gPSB1c2VDb250ZXh0KHdpbmRvdy5BcHBDb250ZXh0KTtcbiAgY29uc3QgeyBJTkssIElOS19TT0ZULCBJTktfTVVURSwgUEFQRVJfMiwgSEFUQ0gsIEJveCwgQnRuLCBIMiwgTm90ZSwgUGlsbCwgUm93LCBIYXRjaCwgUm93QWN0aW9ucyB9ID0gd2luZG93O1xuXG4gIGNvbnN0IFttb2Rlcywgc2V0TW9kZXNdID0gdXNlU3RhdGUoW10pO1xuICBjb25zdCBbZGV0YWlsTWFwLCBzZXREZXRhaWxNYXBdID0gdXNlU3RhdGUoe30pOyAvLyBpZCAtPiByZWZlcmVuY2Vfc3BlZWRbXVxuICBjb25zdCBbbG9hZGluZywgc2V0TG9hZGluZ10gPSB1c2VTdGF0ZSh0cnVlKTtcbiAgY29uc3QgW21vZGUsIHNldE1vZGVdID0gdXNlU3RhdGUoJ2xpc3QnKTsgLy8gbGlzdCB8IGNyZWF0ZSB8IGVkaXRcbiAgY29uc3QgW2VkaXRUYXJnZXQsIHNldEVkaXRUYXJnZXRdID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IFtzZWFyY2gsIHNldFNlYXJjaF0gPSB1c2VTdGF0ZSgnJyk7XG4gIGNvbnN0IFtzb3J0S2V5LCBzZXRTb3J0S2V5XSA9IHVzZVN0YXRlKCduYW1lJyk7ICAgLy8gJ25hbWUnIHwgJ3RvdGFsX2R1cmF0aW9uJyB8ICdtYXhfc3BlZWQnXG4gIGNvbnN0IFtzb3J0QXNjLCBzZXRTb3J0QXNjXSA9IHVzZVN0YXRlKHRydWUpO1xuICBjb25zdCBbZWRpdGluZ05hbWVJZCwgc2V0RWRpdGluZ05hbWVJZF0gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgW2VkaXRpbmdOYW1lVmFsdWUsIHNldEVkaXRpbmdOYW1lVmFsdWVdID0gdXNlU3RhdGUoJycpO1xuICBjb25zdCBbY29uZmlybURlbGV0ZSwgc2V0Q29uZmlybURlbGV0ZV0gPSB1c2VTdGF0ZShudWxsKTsgLy8g5YmK6Zmk56K66KqN5Lit44Gu44Oi44O844OJXG5cbiAgdXNlRWZmZWN0KCgpID0+IHsgbG9hZE1vZGVzKCk7IH0sIFtdKTtcblxuICBhc3luYyBmdW5jdGlvbiBsb2FkTW9kZXMoKSB7XG4gICAgc2V0TG9hZGluZyh0cnVlKTtcbiAgICBjb25zdCBkYXRhID0gYXdhaXQgYXBpRmV0Y2goJ0dFVCcsICcvYXBpL3YxL21vZGVzLycpO1xuICAgIGlmICghZGF0YSkgeyBzZXRMb2FkaW5nKGZhbHNlKTsgcmV0dXJuOyB9XG4gICAgLy8g6Kmz57Sw44KS5YWI44Gr5Lim6KGM5Y+W5b6X44GX44Gm44GL44KJ5Lih5pa544G+44Go44KB44Gm5pu05pawIChSZWFjdCAxOCDoh6rli5Xjg5Djg4Pjg4Hjgacx5Zue44Gu44Os44Oz44OA44Oq44Oz44KwKVxuICAgIGNvbnN0IGRldGFpbHMgPSBhd2FpdCBQcm9taXNlLmFsbChkYXRhLm1hcChtID0+IGFwaUZldGNoKCdHRVQnLCBgL2FwaS92MS9tb2Rlcy8ke20uaWR9YCkpKTtcbiAgICBjb25zdCBtYXAgPSB7fTtcbiAgICBkZXRhaWxzLmZvckVhY2goKGQsIGkpID0+IHtcbiAgICAgIGlmIChkPy5yZWZlcmVuY2Vfc3BlZWQpIG1hcFtkYXRhW2ldLmlkXSA9IGQucmVmZXJlbmNlX3NwZWVkO1xuICAgIH0pO1xuICAgIHNldE1vZGVzKGRhdGEpO1xuICAgIHNldERldGFpbE1hcChtYXApO1xuICAgIHNldExvYWRpbmcoZmFsc2UpO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRFZGl0TmFtZShtKSB7XG4gICAgc2V0RWRpdGluZ05hbWVJZChtLmlkKTtcbiAgICBzZXRFZGl0aW5nTmFtZVZhbHVlKG0ubmFtZSk7XG4gIH1cblxuICBmdW5jdGlvbiBjYW5jZWxFZGl0TmFtZSgpIHtcbiAgICBzZXRFZGl0aW5nTmFtZUlkKG51bGwpO1xuICAgIHNldEVkaXRpbmdOYW1lVmFsdWUoJycpO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlU2F2ZU5hbWUobSkge1xuICAgIGNvbnN0IHRyaW1tZWQgPSBlZGl0aW5nTmFtZVZhbHVlLnRyaW0oKTtcbiAgICBpZiAoIXRyaW1tZWQpIHsgd2luZG93LnNob3dUb2FzdCgn44Oi44O844OJ5ZCN44KS5YWl5Yqb44GX44Gm44GP44Gg44GV44GEJywgJ2Vycm9yJyk7IHJldHVybjsgfVxuICAgIGlmICh0cmltbWVkID09PSBtLm5hbWUpIHsgY2FuY2VsRWRpdE5hbWUoKTsgcmV0dXJuOyB9XG4gICAgY29uc3QgciA9IGF3YWl0IGFwaUZldGNoKCdQQVRDSCcsIGAvYXBpL3YxL21vZGVzLyR7bS5pZH1gLCB7IG5hbWU6IHRyaW1tZWQgfSk7XG4gICAgaWYgKHIpIHtcbiAgICAgIHdpbmRvdy5zaG93VG9hc3QoJ+WQjeWJjeOCkuabtOaWsOOBl+OBvuOBl+OBnycsICdzdWNjZXNzJyk7XG4gICAgICBpZiAobS5pZCA9PT0gYWN0aXZlTW9kZUlkKSBzZXRBY3RpdmVNb2RlTmFtZSh0cmltbWVkKTtcbiAgICAgIHNldEVkaXRpbmdOYW1lSWQobnVsbCk7XG4gICAgICBzZXRFZGl0aW5nTmFtZVZhbHVlKCcnKTtcbiAgICAgIGxvYWRNb2RlcygpO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGhhbmRsZUNvcHkobSkge1xuICAgIGNvbnN0IHNwZWVkUm93cyA9IGRldGFpbE1hcFttLmlkXTtcbiAgICBpZiAoIXNwZWVkUm93cykge1xuICAgICAgd2luZG93LnNob3dUb2FzdCgn44OH44O844K/6Kqt44G/6L6844G/5Lit44Gn44GZ44CC5bCR44GX5b6F44Gj44Gm44GL44KJ5YaN6Kmm6KGM44GX44Gm44GP44Gg44GV44GEJywgJ2Vycm9yJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGNzdiA9ICd0aW1lX3Msc3BlZWRfa21oXFxuJyArIHNwZWVkUm93cy5tYXAociA9PiBgJHtyLnRpbWVfc30sJHtyLnNwZWVkX2ttaH1gKS5qb2luKCdcXG4nKTtcbiAgICBjb25zdCBibG9iID0gbmV3IEJsb2IoW2Nzdl0sIHsgdHlwZTogJ3RleHQvY3N2JyB9KTtcbiAgICBjb25zdCBmaWxlID0gbmV3IEZpbGUoW2Jsb2JdLCAnY29weS5jc3YnLCB7IHR5cGU6ICd0ZXh0L2NzdicgfSk7XG4gICAgY29uc3QgZmQgPSBuZXcgRm9ybURhdGEoKTtcbiAgICBmZC5hcHBlbmQoJ2ZpbGUnLCBmaWxlKTtcbiAgICBmZC5hcHBlbmQoJ25hbWUnLCBgJHttLm5hbWV9IOOBruOCs+ODlOODvGApO1xuICAgIGZkLmFwcGVuZCgnZGVzY3JpcHRpb24nLCBtLmRlc2NyaXB0aW9uIHx8ICcnKTtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9tb2Rlcy91cGxvYWQnLCBmZCwgdHJ1ZSk7XG4gICAgaWYgKHIpIHtcbiAgICAgIHdpbmRvdy5zaG93VG9hc3QoYOOAjCR7ci5uYW1lfeOAjeOCkuS9nOaIkOOBl+OBvuOBl+OBn2AsICdzdWNjZXNzJyk7XG4gICAgICBsb2FkTW9kZXMoKTtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVTZWxlY3QobSkge1xuICAgIHNldEFjdGl2ZU1vZGVJZChtLmlkKTtcbiAgICBzZXRBY3RpdmVNb2RlTmFtZShtLm5hbWUpO1xuICAgIHNldEFjdGl2ZU1vZGVLaW5kKCdtb2RlJyk7XG4gICAgd2luZG93LnNob3dUb2FzdChg44CMJHttLm5hbWV944CN44KS6YG45oqe44GX44G+44GX44GfYCwgJ3N1Y2Nlc3MnKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGRvRGVsZXRlKG0pIHtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ0RFTEVURScsIGAvYXBpL3YxL21vZGVzLyR7bS5pZH1gKTtcbiAgICBzZXRDb25maXJtRGVsZXRlKG51bGwpO1xuICAgIGlmIChyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuc2hvd1RvYXN0KCfotbDooYzjg6Ljg7zjg4njgpLliYrpmaTjgZfjgb7jgZfjgZ8nLCAnc3VjY2VzcycpO1xuICAgICAgaWYgKGFjdGl2ZU1vZGVLaW5kID09PSAnbW9kZScgJiYgYWN0aXZlTW9kZUlkID09PSBtLmlkKSB7XG4gICAgICAgIHNldEFjdGl2ZU1vZGVJZChudWxsKTtcbiAgICAgICAgc2V0QWN0aXZlTW9kZU5hbWUobnVsbCk7XG4gICAgICB9XG4gICAgICBzZXRNb2RlKCdsaXN0Jyk7XG4gICAgICBzZXRFZGl0VGFyZ2V0KG51bGwpO1xuICAgICAgbG9hZE1vZGVzKCk7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgZGVsZXRlUG9wdXAgPSBjb25maXJtRGVsZXRlICYmIFJlYWN0LmNyZWF0ZUVsZW1lbnQod2luZG93LkNvbmZpcm1TdG9wUG9wdXAsIHtcbiAgICBtZXNzYWdlOiBg44CMJHtjb25maXJtRGVsZXRlLm5hbWV944CN44KS5YmK6Zmk44GX44G+44GZ44GL77yfYCxcbiAgICBvblllczogKCkgPT4gZG9EZWxldGUoY29uZmlybURlbGV0ZSksXG4gICAgb25ObzogKCkgPT4gc2V0Q29uZmlybURlbGV0ZShudWxsKSxcbiAgfSk7XG5cbiAgaWYgKG1vZGUgPT09ICdjcmVhdGUnKSB7XG4gICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoTW9kZUNyZWF0ZSwge1xuICAgICAgb25TYXZlOiAoKSA9PiB7IHNldE1vZGUoJ2xpc3QnKTsgbG9hZE1vZGVzKCk7IH0sXG4gICAgICBvbkNhbmNlbDogKCkgPT4gc2V0TW9kZSgnbGlzdCcpLFxuICAgIH0pO1xuICB9XG5cbiAgaWYgKG1vZGUgPT09ICdlZGl0JyAmJiBlZGl0VGFyZ2V0KSB7XG4gICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgcG9zaXRpb246ICdyZWxhdGl2ZScsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGZsZXg6IDEsIG1pbkhlaWdodDogMCB9IH0sIFJlYWN0LmNyZWF0ZUVsZW1lbnQoTW9kZUVkaXQsIHtcbiAgICAgIGluaXRpYWw6IGVkaXRUYXJnZXQsXG4gICAgICByZWZlcmVuY2VTcGVlZDogZGV0YWlsTWFwW2VkaXRUYXJnZXQuaWRdIHx8IFtdLFxuICAgICAgb25TYXZlOiBhc3luYyAobmFtZSwgZGVzY3JpcHRpb24sIGZpbGUpID0+IHtcbiAgICAgICAgbGV0IHI7XG4gICAgICAgIGlmIChmaWxlKSB7XG4gICAgICAgICAgY29uc3QgZmQgPSBuZXcgRm9ybURhdGEoKTtcbiAgICAgICAgICBmZC5hcHBlbmQoJ2ZpbGUnLCBmaWxlKTtcbiAgICAgICAgICBmZC5hcHBlbmQoJ25hbWUnLCBuYW1lKTtcbiAgICAgICAgICBmZC5hcHBlbmQoJ2Rlc2NyaXB0aW9uJywgZGVzY3JpcHRpb24pO1xuICAgICAgICAgIHIgPSBhd2FpdCBhcGlGZXRjaCgnUFVUJywgYC9hcGkvdjEvbW9kZXMvJHtlZGl0VGFyZ2V0LmlkfWAsIGZkLCB0cnVlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByID0gYXdhaXQgYXBpRmV0Y2goJ1BBVENIJywgYC9hcGkvdjEvbW9kZXMvJHtlZGl0VGFyZ2V0LmlkfWAsIHsgbmFtZSwgZGVzY3JpcHRpb24gfSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHIpIHtcbiAgICAgICAgICB3aW5kb3cuc2hvd1RvYXN0KGDjgIwke3IubmFtZX3jgI3jgpLmm7TmlrDjgZfjgb7jgZfjgZ9gLCAnc3VjY2VzcycpO1xuICAgICAgICAgIGlmIChlZGl0VGFyZ2V0LmlkID09PSBhY3RpdmVNb2RlSWQpIHNldEFjdGl2ZU1vZGVOYW1lKHIubmFtZSk7XG4gICAgICAgICAgc2V0TW9kZSgnbGlzdCcpO1xuICAgICAgICAgIHNldEVkaXRUYXJnZXQobnVsbCk7XG4gICAgICAgICAgbG9hZE1vZGVzKCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBvbkNhbmNlbDogKCkgPT4geyBzZXRNb2RlKCdsaXN0Jyk7IHNldEVkaXRUYXJnZXQobnVsbCk7IH0sXG4gICAgICBvbkRlbGV0ZTogKCkgPT4gc2V0Q29uZmlybURlbGV0ZShlZGl0VGFyZ2V0KSxcbiAgICB9KSwgZGVsZXRlUG9wdXApO1xuICB9XG5cbiAgY29uc3QgZm10RHVyYXRpb24gPSAocykgPT4ge1xuICAgIGNvbnN0IG1pbiA9IE1hdGgucm91bmQocyAvIDYwKTtcbiAgICByZXR1cm4gYCR7TWF0aC5yb3VuZChzKX1zICgke21pbn3liIYpYDtcbiAgfTtcblxuICBmdW5jdGlvbiBoYW5kbGVTb3J0Q2xpY2soa2V5KSB7XG4gICAgaWYgKHNvcnRLZXkgPT09IGtleSkge1xuICAgICAgc2V0U29ydEFzYyhhID0+ICFhKTtcbiAgICB9IGVsc2Uge1xuICAgICAgc2V0U29ydEtleShrZXkpO1xuICAgICAgc2V0U29ydEFzYyh0cnVlKTtcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzb3J0SWNvbihrZXkpIHtcbiAgICBpZiAoc29ydEtleSAhPT0ga2V5KSByZXR1cm4gJyDihpUnO1xuICAgIHJldHVybiBzb3J0QXNjID8gJyDihpEnIDogJyDihpMnO1xuICB9XG5cbiAgY29uc3QgcSA9IHNlYXJjaC50cmltKCkudG9Mb3dlckNhc2UoKTtcbiAgY29uc3QgZmlsdGVyZWQgPSBtb2Rlcy5maWx0ZXIobSA9PlxuICAgIG0ubmFtZS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKHEpIHx8XG4gICAgKG0uZGVzY3JpcHRpb24gfHwgJycpLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMocSlcbiAgKTtcbiAgY29uc3Qgc29ydGVkID0gc29ydEtleVxuICAgID8gWy4uLmZpbHRlcmVkXS5zb3J0KChhLCBiKSA9PiB7XG4gICAgICAgIGNvbnN0IHZhID0gYVtzb3J0S2V5XSwgdmIgPSBiW3NvcnRLZXldO1xuICAgICAgICBjb25zdCBjbXAgPSB0eXBlb2YgdmEgPT09ICdzdHJpbmcnID8gdmEubG9jYWxlQ29tcGFyZSh2YiwgJ2phJykgOiB2YSAtIHZiO1xuICAgICAgICByZXR1cm4gc29ydEFzYyA/IGNtcCA6IC1jbXA7XG4gICAgICB9KVxuICAgIDogZmlsdGVyZWQ7XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgcG9zaXRpb246ICdyZWxhdGl2ZScsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogMTQsIGhlaWdodDogJzEwMCUnIH0gfSxcblxuICAgIC8vIOKUgOKUgCDjg5jjg4Pjg4Ag4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDEyIH0gfSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgZmxleDogMSB9IH0pLFxuICAgICAgLy8g5qSc57Si44Oc44OD44Kv44K5XG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdpbnB1dCcsIHtcbiAgICAgICAgdHlwZTogJ3RleHQnLFxuICAgICAgICB2YWx1ZTogc2VhcmNoLFxuICAgICAgICBvbkNoYW5nZTogZSA9PiBzZXRTZWFyY2goZS50YXJnZXQudmFsdWUpLFxuICAgICAgICBwbGFjZWhvbGRlcjogJ+WQjeWJjeODu+iqrOaYjuOBp+aknOe0ouKApicsXG4gICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgcGFkZGluZzogJzZweCAxMnB4JywgZm9udFNpemU6IDE0LFxuICAgICAgICAgIGJvcmRlcjogYDEuM3B4IHNvbGlkICR7SU5LfWAsIGJvcmRlclJhZGl1czogNCxcbiAgICAgICAgICBmb250RmFtaWx5OiAnaW5oZXJpdCcsIGJhY2tncm91bmQ6IFBBUEVSLCBjb2xvcjogSU5LLCBvdXRsaW5lOiAnbm9uZScsXG4gICAgICAgICAgd2lkdGg6IDIwMCxcbiAgICAgICAgfSxcbiAgICAgIH0pLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChCdG4sIHsgcHJpbWFyeTogdHJ1ZSwgYmlnOiB0cnVlLCBvbkNsaWNrOiAoKSA9PiBzZXRNb2RlKCdjcmVhdGUnKSB9LCAn77yLIOaWsOimj+S9nOaIkCcpLFxuICAgICksXG5cbiAgICAvLyDilIDilIAg44OG44O844OW44OrIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoQm94LCB7IHN0eWxlOiB7IHBhZGRpbmc6IDAsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGZsZXg6IDEsIG1pbkhlaWdodDogMCB9IH0sXG4gICAgICAvLyDjg5jjg4Pjg4DooYwgKOOCveODvOODiOWPr+iDveOBquWIl+OBr+OCr+ODquODg+OCq+ODluODqylcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgICAgc3R5bGU6IHtcbiAgICAgICAgICBkaXNwbGF5OiAnZ3JpZCcsXG4gICAgICAgICAgZ3JpZFRlbXBsYXRlQ29sdW1uczogTU9ERV9MSVNUX0NPTFMuam9pbignICcpLFxuICAgICAgICAgIGJvcmRlckJvdHRvbTogYDFweCBzb2xpZCAke0lOS31gLFxuICAgICAgICAgIHBhZGRpbmc6ICcxMHB4IDE0cHgnLFxuICAgICAgICAgIGJhY2tncm91bmQ6IFBBUEVSXzIsXG4gICAgICAgICAgZm9udFNpemU6IDE0LCBmb250V2VpZ2h0OiA3MDAsXG4gICAgICAgICAgZmxleFNocmluazogMCxcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgICAgLi4uW1xuICAgICAgICAgIFsn5ZCN5YmNJywgICAgICduYW1lJ10sXG4gICAgICAgICAgWyfplbfjgZUnLCAgICAgJ3RvdGFsX2R1cmF0aW9uJ10sXG4gICAgICAgICAgWyfmnIDpq5jou4rpgJ8nLCAnbWF4X3NwZWVkJ10sXG4gICAgICAgICAgWyfjg5fjg6zjg5Pjg6Xjg7wnLCBudWxsXSxcbiAgICAgICAgICBbJ+aTjeS9nCcsICAgICBudWxsXSxcbiAgICAgICAgXS5tYXAoKFtsYWJlbCwga2V5XSkgPT5cbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgICAgICBrZXk6IGxhYmVsLFxuICAgICAgICAgICAgb25DbGljazoga2V5ID8gKCkgPT4gaGFuZGxlU29ydENsaWNrKGtleSkgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICBzdHlsZToge1xuICAgICAgICAgICAgICBjdXJzb3I6IGtleSA/ICdwb2ludGVyJyA6ICdkZWZhdWx0JyxcbiAgICAgICAgICAgICAgdXNlclNlbGVjdDogJ25vbmUnLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LCBsYWJlbCArIChrZXkgPyBzb3J0SWNvbihrZXkpIDogJycpKVxuICAgICAgICApLFxuICAgICAgKSxcblxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBvdmVyZmxvd1k6ICdhdXRvJywgZmxleDogMSwgbWluSGVpZ2h0OiAwIH0gfSxcbiAgICAgIGxvYWRpbmdcbiAgICAgICAgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgICAgICBzdHlsZTogeyBwYWRkaW5nOiAnMjBweCAxNHB4JywgY29sb3I6IElOS19TT0ZULCBmb250U2l6ZTogMTQgfVxuICAgICAgICAgIH0sICfoqq3jgb/ovrzjgb/kuK3igKYnKVxuICAgICAgICA6IHNvcnRlZC5sZW5ndGggPT09IDBcbiAgICAgICAgPyBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgICAgICBzdHlsZTogeyBwYWRkaW5nOiAnMjBweCAxNHB4JywgY29sb3I6IElOS19TT0ZULCBmb250U2l6ZTogMTQgfVxuICAgICAgICAgIH0sIG1vZGVzLmxlbmd0aCA9PT0gMFxuICAgICAgICAgICAgICA/ICfotbDooYzjg6Ljg7zjg4njgYzjgYLjgorjgb7jgZvjgpPjgIJDU1Yg44OV44Kh44Kk44Or44KS44Ki44OD44OX44Ot44O844OJ44GX44Gm5L2c5oiQ44GX44Gm44GP44Gg44GV44GE44CCJ1xuICAgICAgICAgICAgICA6IGDjgIwke3NlYXJjaH3jgI3jgavkuIDoh7TjgZnjgovjg6Ljg7zjg4njgYzjgYLjgorjgb7jgZvjgpPjgIJgKVxuICAgICAgICA6IHNvcnRlZC5tYXAoKG0pID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGlzQWN0aXZlID0gYWN0aXZlTW9kZUtpbmQgPT09ICdtb2RlJyAmJiBtLmlkID09PSBhY3RpdmVNb2RlSWQ7XG4gICAgICAgICAgICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChSb3csIHtcbiAgICAgICAgICAgICAga2V5OiBtLmlkLFxuICAgICAgICAgICAgICBjZWxsczogW1xuICAgICAgICAgICAgICAgIC8vIOWQjeWJjSArIOmBuOaKnuS4reODkOODg+OCuCAvIOOCpOODs+ODqeOCpOODs+e3qOmbhlxuICAgICAgICAgICAgICAgIFtlZGl0aW5nTmFtZUlkID09PSBtLmlkXG4gICAgICAgICAgICAgICAgICA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsga2V5OiAnbmUnLCBzdHlsZTogeyBkaXNwbGF5OiAnZmxleCcsIGdhcDogNCwgYWxpZ25JdGVtczogJ2NlbnRlcicgfSB9LFxuICAgICAgICAgICAgICAgICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jywge1xuICAgICAgICAgICAgICAgICAgICAgICAgYXV0b0ZvY3VzOiB0cnVlLFxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU6IGVkaXRpbmdOYW1lVmFsdWUsXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZTogZSA9PiBzZXRFZGl0aW5nTmFtZVZhbHVlKGUudGFyZ2V0LnZhbHVlKSxcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uS2V5RG93bjogZSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChlLmtleSA9PT0gJ0VudGVyJykgaGFuZGxlU2F2ZU5hbWUobSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChlLmtleSA9PT0gJ0VzY2FwZScpIGNhbmNlbEVkaXROYW1lKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgc3R5bGU6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZm9udFNpemU6IDE0LCBwYWRkaW5nOiAnMnB4IDZweCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogYDEuM3B4IHNvbGlkICR7SU5LfWAsIGJvcmRlclJhZGl1czogMyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZm9udEZhbWlseTogJ2luaGVyaXQnLCBiYWNrZ3JvdW5kOiBQQVBFUiwgY29sb3I6IElOSyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgb3V0bGluZTogJ25vbmUnLCB3aWR0aDogJzEwMCUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywge1xuICAgICAgICAgICAgICAgICAgICAgICAgb25DbGljazogKCkgPT4gaGFuZGxlU2F2ZU5hbWUobSksXG4gICAgICAgICAgICAgICAgICAgICAgICB0aXRsZTogJ+S/neWtmCcsXG4gICAgICAgICAgICAgICAgICAgICAgICBzdHlsZTogeyBjdXJzb3I6ICdwb2ludGVyJywgZm9udFNpemU6IDE2LCB1c2VyU2VsZWN0OiAnbm9uZScgfSxcbiAgICAgICAgICAgICAgICAgICAgICB9LCAn4pyTJyksXG4gICAgICAgICAgICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2xpY2s6IGNhbmNlbEVkaXROYW1lLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGl0bGU6ICfjgq3jg6Pjg7Pjgrvjg6snLFxuICAgICAgICAgICAgICAgICAgICAgICAgc3R5bGU6IHsgY3Vyc29yOiAncG9pbnRlcicsIGZvbnRTaXplOiAxNiwgdXNlclNlbGVjdDogJ25vbmUnIH0sXG4gICAgICAgICAgICAgICAgICAgICAgfSwgJ+KclycpLFxuICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgICA6IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsga2V5OiAnbicsIHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGdhcDogNiwgbWluV2lkdGg6IDAsIG92ZXJmbG93OiAnaGlkZGVuJywgcGFkZGluZ1JpZ2h0OiAxMiB9IH0sXG4gICAgICAgICAgICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnYicsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRpdGxlOiBtLm5hbWUsXG4gICAgICAgICAgICAgICAgICAgICAgICBzdHlsZTogeyBtaW5XaWR0aDogMCwgb3ZlcmZsb3c6ICdoaWRkZW4nLCB0ZXh0T3ZlcmZsb3c6ICdlbGxpcHNpcycsIHdoaXRlU3BhY2U6ICdub3dyYXAnIH0sXG4gICAgICAgICAgICAgICAgICAgICAgfSwgbS5uYW1lKSxcbiAgICAgICAgICAgICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywge1xuICAgICAgICAgICAgICAgICAgICAgICAgb25DbGljazogKCkgPT4gc3RhcnRFZGl0TmFtZShtKSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRpdGxlOiAn5ZCN5YmN44KS5aSJ5pu0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHN0eWxlOiB7IGN1cnNvcjogJ3BvaW50ZXInLCBvcGFjaXR5OiAwLjUsIGZvbnRTaXplOiAxMywgdXNlclNlbGVjdDogJ25vbmUnLCBmbGV4U2hyaW5rOiAwIH0sXG4gICAgICAgICAgICAgICAgICAgICAgfSwgJ+KcjicpLFxuICAgICAgICAgICAgICAgICAgICApLFxuICAgICAgICAgICAgICAgICAgTU9ERV9MSVNUX0NPTFNbMF1dLFxuICAgICAgICAgICAgICAgIC8vIOmVt+OBlVxuICAgICAgICAgICAgICAgIFtmbXREdXJhdGlvbihtLnRvdGFsX2R1cmF0aW9uKSwgTU9ERV9MSVNUX0NPTFNbMV0sICdtb25vJ10sXG4gICAgICAgICAgICAgICAgLy8g5pyA6auY6LuK6YCfXG4gICAgICAgICAgICAgICAgW2Ake20ubWF4X3NwZWVkLnRvRml4ZWQoMSl9IGttL2hgLCBNT0RFX0xJU1RfQ09MU1syXSwgJ21vbm8nXSxcbiAgICAgICAgICAgICAgICAvLyDjg5fjg6zjg5Pjg6Xjg7wgKOWun+ODh+ODvOOCv+OCsOODqeODleOAgeODreODvOODieS4reOBryBIYXRjaClcbiAgICAgICAgICAgICAgICBbZGV0YWlsTWFwW20uaWRdXG4gICAgICAgICAgICAgICAgICA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoTWluaVNwZWVkR3JhcGgsIHsga2V5OiAnZycsIHJvd3M6IGRldGFpbE1hcFttLmlkXSB9KVxuICAgICAgICAgICAgICAgICAgOiBSZWFjdC5jcmVhdGVFbGVtZW50KEhhdGNoLCB7IGtleTogJ2cnLCB3aWR0aDogMTYwLCBoZWlnaHQ6IDQ0IH0pLFxuICAgICAgICAgICAgICAgIE1PREVfTElTVF9DT0xTWzNdXSxcbiAgICAgICAgICAgICAgICAvLyDmk43kvZxcbiAgICAgICAgICAgICAgICBbUmVhY3QuY3JlYXRlRWxlbWVudChSb3dBY3Rpb25zLCB7XG4gICAgICAgICAgICAgICAgICBrZXk6ICdiJyxcbiAgICAgICAgICAgICAgICAgIGlzQWN0aXZlLFxuICAgICAgICAgICAgICAgICAgb25TZWxlY3Q6ICgpID0+IGhhbmRsZVNlbGVjdChtKSxcbiAgICAgICAgICAgICAgICAgIG9uRWRpdDogICAoKSA9PiB7IHNldEVkaXRUYXJnZXQobSk7IHNldE1vZGUoJ2VkaXQnKTsgfSxcbiAgICAgICAgICAgICAgICAgIG9uQ29weTogICAoKSA9PiBoYW5kbGVDb3B5KG0pLFxuICAgICAgICAgICAgICAgICAgb25EZWxldGU6ICgpID0+IHNldENvbmZpcm1EZWxldGUobSksXG4gICAgICAgICAgICAgICAgfSksIE1PREVfTElTVF9DT0xTWzRdXSxcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgc3R5bGU6IHtcbiAgICAgICAgICAgICAgICBwYWRkaW5nOiAnMTBweCAxNHB4JyxcbiAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiBpc0FjdGl2ZSA/ICcjMjAxZTE2JyA6ICd0cmFuc3BhcmVudCcsXG4gICAgICAgICAgICAgICAgYm9yZGVyQm90dG9tOiBgMXB4IGRhc2hlZCAke0hBVENIfWAsXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KSxcbiAgICAgICksXG4gICAgKSxcbiAgICBkZWxldGVQb3B1cCxcbiAgKTtcbn1cblxuLy8g4pSA4pSAIE1vZGVFZGl0IOKAlCDmlrDopo/kvZzmiJDjgajlkIzjgZggVUkg44Gn5ZCN5YmN44O76Kqs5piO44O7Q1NW5beu5pu/44GI44KS57eo6ZuGIOKUgOKUgFxuZnVuY3Rpb24gTW9kZUVkaXQoeyBpbml0aWFsLCByZWZlcmVuY2VTcGVlZCwgb25TYXZlLCBvbkNhbmNlbCwgb25EZWxldGUgfSkge1xuICBjb25zdCB7IHVzZVN0YXRlIH0gPSBSZWFjdDtcbiAgY29uc3QgeyBCb3gsIEJ0biwgSDIsIElucHV0LCBOb3RlIH0gPSB3aW5kb3c7XG4gIGNvbnN0IHsgSU5LLCBJTktfU09GVCwgSU5LX01VVEUsIFBBUEVSLCBQQVBFUl8yLCBIQVRDSCB9ID0gd2luZG93O1xuXG4gIGNvbnN0IFtuYW1lLCBzZXROYW1lXSA9IHVzZVN0YXRlKGluaXRpYWwubmFtZSk7XG4gIGNvbnN0IFtkZXNjLCBzZXREZXNjXSA9IHVzZVN0YXRlKGluaXRpYWwuZGVzY3JpcHRpb24gfHwgJycpO1xuICBjb25zdCBbZmlsZSwgc2V0RmlsZV0gPSB1c2VTdGF0ZShudWxsKTtcbiAgLy8g5pawQ1NW44GM44GC44KM44Gw44Gd44Gh44KJ44CB44Gq44GR44KM44Gw5pei5a2Y44OH44O844K/44KS44OX44Os44OT44Ol44O844Gr5L2/44GGXG4gIGNvbnN0IFtjc3ZSb3dzLCBzZXRDc3ZSb3dzXSA9IHVzZVN0YXRlKHJlZmVyZW5jZVNwZWVkIHx8IFtdKTtcbiAgY29uc3QgW2NzdlNhbXBsZSwgc2V0Q3N2U2FtcGxlXSA9IHVzZVN0YXRlKFtdKTtcbiAgY29uc3QgW3ZhbGlkYXRpb25zLCBzZXRWYWxpZGF0aW9uc10gPSB1c2VTdGF0ZShbXSk7XG4gIGNvbnN0IFtzYXZpbmcsIHNldFNhdmluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG5cbiAgLy8gTW9kZUNyZWF0ZSDjgajlkIzjgZjjg5Hjg7zjgrnplqLmlbBcbiAgZnVuY3Rpb24gcGFyc2VDc3ZDbGllbnQodGV4dCkge1xuICAgIGNvbnN0IG5vcm0gPSBzID0+IHMudG9Mb3dlckNhc2UoKS5yZXBsYWNlKC9bXmEtejAtOV0vZywgJycpO1xuICAgIGNvbnN0IFRJTUVfTk9STVMgID0gbmV3IFNldChbJ3RpbWVzJywndGltZXNlYycsJ3RpbWVzZWNzJywndGltZScsJ3QnLCdlbGFwc2VkJywnZWxhcHNlZHMnLCd0cyddKTtcbiAgICBjb25zdCBTUEVFRF9OT1JNUyA9IG5ldyBTZXQoWydzcGVlZGttaCcsJ3NwZWVka20nLCdzcGVlZCcsJ3ZrbWgnLCd2JywndmVsJywndmVsb2NpdHknLCdrbWgnLCdyZWZzcGVlZCddKTtcbiAgICBjb25zdCBsaW5lcyA9IHRleHQuc3BsaXQoJ1xcbicpLm1hcChsID0+IGwudHJpbSgpKS5maWx0ZXIobCA9PiBsKTtcbiAgICBpZiAobGluZXMubGVuZ3RoID09PSAwKSByZXR1cm4geyByb3dzOiBbXSwgc2FtcGxlOiBbXSwgdmFsaWRhdGlvbnM6IFtdIH07XG4gICAgY29uc3QgaGVhZGVyID0gbGluZXNbMF0uc3BsaXQoJywnKS5tYXAoaCA9PiBoLnJlcGxhY2UoL15cInxcIiQvZywgJycpLnRyaW0oKSk7XG4gICAgY29uc3Qgbm9ybWVkID0gaGVhZGVyLm1hcChoID0+IG5vcm0oaCkpO1xuICAgIGNvbnN0IHRpbWVJZHggID0gbm9ybWVkLmZpbmRJbmRleChuID0+IFRJTUVfTk9STVMuaGFzKG4pKTtcbiAgICBjb25zdCBzcGVlZElkeCA9IG5vcm1lZC5maW5kSW5kZXgobiA9PiBTUEVFRF9OT1JNUy5oYXMobikpO1xuICAgIGNvbnN0IHRpID0gdGltZUlkeCAgPj0gMCA/IHRpbWVJZHggIDogMDtcbiAgICBjb25zdCBzaSA9IHNwZWVkSWR4ID49IDAgPyBzcGVlZElkeCA6IDE7XG4gICAgY29uc3QgZGV0ZWN0ZWQgPSB0aW1lSWR4ID49IDAgJiYgc3BlZWRJZHggPj0gMDtcbiAgICBjb25zdCB2YWxzID0gW107IGNvbnN0IHNhbXBsZSA9IFtsaW5lc1swXV07XG4gICAgbGV0IHByZXZUaW1lID0gLUluZmluaXR5LCBoYXNOZWdTcGVlZCA9IGZhbHNlLCBoYXNOb25Nb25vID0gZmFsc2U7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPCBsaW5lcy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgY29scyA9IGxpbmVzW2ldLnNwbGl0KCcsJyk7XG4gICAgICBjb25zdCB0ID0gcGFyc2VGbG9hdChjb2xzW3RpXSksIHMgPSBwYXJzZUZsb2F0KGNvbHNbc2ldKTtcbiAgICAgIGlmIChpc05hTih0KSB8fCBpc05hTihzKSkgY29udGludWU7XG4gICAgICBpZiAodCA8PSBwcmV2VGltZSkgaGFzTm9uTW9ubyA9IHRydWU7XG4gICAgICBpZiAocyA8IDApIGhhc05lZ1NwZWVkID0gdHJ1ZTtcbiAgICAgIHZhbHMucHVzaCh7IHRpbWVfczogdCwgc3BlZWRfa21oOiBzIH0pO1xuICAgICAgaWYgKHNhbXBsZS5sZW5ndGggPD0gNSkgc2FtcGxlLnB1c2gobGluZXNbaV0pO1xuICAgICAgcHJldlRpbWUgPSB0O1xuICAgIH1cbiAgICBjb25zdCBtYXhTID0gdmFscy5sZW5ndGggPiAwID8gTWF0aC5tYXgoLi4udmFscy5tYXAociA9PiByLnNwZWVkX2ttaCkpIDogMDtcbiAgICBjb25zdCBjb2xJbmZvID0gZGV0ZWN0ZWQgPyBgJHtoZWFkZXJbdGldfSAvICR7aGVhZGVyW3NpXX1gIDogYOWIlyR7dGkrMX0gLyDliJcke3NpKzF9ICjkvY3nva7jgafliKTlrpopYDtcbiAgICByZXR1cm4ge1xuICAgICAgcm93czogdmFscywgc2FtcGxlLFxuICAgICAgdmFsaWRhdGlvbnM6IFtcbiAgICAgICAgeyBvazogdmFscy5sZW5ndGggPiAwLCBtc2c6IGDliJfmpJzlh7o6ICR7Y29sSW5mb31gIH0sXG4gICAgICAgIHsgb2s6ICFoYXNOb25Nb25vLCAgICAgbXNnOiAn5pmC5Yi7IOWNmOiqv+Wil+WKoCcgfSxcbiAgICAgICAgeyBvazogIWhhc05lZ1NwZWVkLCAgICBtc2c6IGDou4rpgJ/nr4Tlm7IgMCDigJMgJHttYXhTLnRvRml4ZWQoMSl9IGttL2hgIH0sXG4gICAgICAgIHsgb2s6IHZhbHMubGVuZ3RoID4gMCwgbXNnOiBg44K144Oz44OX44Or5pWwICR7dmFscy5sZW5ndGh9IOihjGAgfSxcbiAgICAgICAgeyBvazogdHJhaWxpbmdaZXJvU3Bhbih2YWxzKSA+PSAxLjAsIG1zZzogJ+e1guOCj+OCiuOBrui7iumAnyAwIGttL2gg44GMIDEg56eS5Lul5LiKJyB9LFxuICAgICAgXSxcbiAgICB9O1xuICB9XG5cbiAgZnVuY3Rpb24gaGFuZGxlRmlsZUNoYW5nZShlKSB7XG4gICAgY29uc3QgZiA9IGUudGFyZ2V0LmZpbGVzWzBdO1xuICAgIGlmICghZikgcmV0dXJuO1xuICAgIHNldEZpbGUoZik7XG4gICAgY29uc3QgcmVhZGVyID0gbmV3IEZpbGVSZWFkZXIoKTtcbiAgICByZWFkZXIub25sb2FkID0gZXYgPT4ge1xuICAgICAgY29uc3QgeyByb3dzLCBzYW1wbGUsIHZhbGlkYXRpb25zOiB2IH0gPSBwYXJzZUNzdkNsaWVudChldi50YXJnZXQucmVzdWx0KTtcbiAgICAgIHNldENzdlJvd3Mocm93cyk7XG4gICAgICBzZXRDc3ZTYW1wbGUoc2FtcGxlKTtcbiAgICAgIHNldFZhbGlkYXRpb25zKHYpO1xuICAgIH07XG4gICAgcmVhZGVyLnJlYWRBc1RleHQoZik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVTYXZlKCkge1xuICAgIGlmICghbmFtZS50cmltKCkpIHsgd2luZG93LnNob3dUb2FzdCgn44Oi44O844OJ5ZCN44KS5YWl5Yqb44GX44Gm44GP44Gg44GV44GEJywgJ2Vycm9yJyk7IHJldHVybjsgfVxuICAgIHNldFNhdmluZyh0cnVlKTtcbiAgICBhd2FpdCBvblNhdmUobmFtZS50cmltKCksIGRlc2MudHJpbSgpLCBmaWxlIHx8IG51bGwpO1xuICAgIHNldFNhdmluZyhmYWxzZSk7XG4gIH1cblxuICAvLyDntbHoqIggKOaWsENTVuOBvuOBn+OBr+aXouWtmOODh+ODvOOCvylcbiAgY29uc3Qgcm93cyA9IGNzdlJvd3M7XG4gIGNvbnN0IHRvdGFsRHVyICA9IHJvd3MubGVuZ3RoID4gMCA/IHJvd3Nbcm93cy5sZW5ndGggLSAxXS50aW1lX3MgOiBudWxsO1xuICBjb25zdCBtYXhTcGVlZCAgPSByb3dzLmxlbmd0aCA+IDAgPyBNYXRoLm1heCguLi5yb3dzLm1hcChyID0+IHIuc3BlZWRfa21oKSkgOiBudWxsO1xuICBjb25zdCBhdmdTcGVlZCAgPSByb3dzLmxlbmd0aCA+IDAgPyByb3dzLnJlZHVjZSgocywgcikgPT4gcyArIHIuc3BlZWRfa21oLCAwKSAvIHJvd3MubGVuZ3RoIDogbnVsbDtcbiAgY29uc3Qgc3RvcFJhdGlvID0gcm93cy5sZW5ndGggPiAwID8gcm93cy5maWx0ZXIociA9PiByLnNwZWVkX2ttaCA9PT0gMCkubGVuZ3RoIC8gcm93cy5sZW5ndGggKiAxMDAgOiBudWxsO1xuICBjb25zdCBmbXREdXIgPSAocykgPT4gcyAhPT0gbnVsbCA/IGAke01hdGgucm91bmQocyl9IHMgKCR7TWF0aC5yb3VuZChzIC8gNjApfeWIhilgIDogJ+KAlCc7XG4gIGNvbnN0IGZtdEttaCA9ICh2KSA9PiB2ICE9PSBudWxsID8gYCR7di50b0ZpeGVkKDEpfSBrbS9oYCA6ICfigJQnO1xuICBjb25zdCBmbXRQY3QgPSAodikgPT4gdiAhPT0gbnVsbCA/IGAke3YudG9GaXhlZCgxKX0gJWAgOiAn4oCUJztcblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDE0LCBoZWlnaHQ6ICcxMDAlJyB9IH0sXG5cbiAgICAvLyDilIDilIAg44OY44OD44OAIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxMiB9IH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KEJ0biwgeyBvbkNsaWNrOiBvbkNhbmNlbCB9LCAn4oaQIOS4gOimp+OBq+aIu+OCiycpLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChIMiwge1xuICAgICAgICBzdWI6IGDotbDooYzjg6Ljg7zjg4njgIwke2luaXRpYWwubmFtZX3jgI3jgpLnt6jpm4bjgZfjgb7jgZlgLFxuICAgICAgfSwgJ+i1sOihjOODouODvOODiSDCtyDnt6jpm4YnKSxcbiAgICApLFxuXG4gICAgLy8g4pSA4pSAIDLjgqvjg6njg6DmnKzkvZMg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgc3R5bGU6IHsgZGlzcGxheTogJ2dyaWQnLCBncmlkVGVtcGxhdGVDb2x1bW5zOiAnMzQwcHggMWZyJywgZ2FwOiAxNCwgZmxleDogMSwgbWluSGVpZ2h0OiAwIH1cbiAgICB9LFxuXG4gICAgICAvLyDilIDilIAg5bemOiDjg5Xjgqnjg7zjg6Ag4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogMTQgfSB9LFxuXG4gICAgICAgIC8vIOWfuuacrOaDheWgsVxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KEJveCwgeyBsYWJlbDogJ+WfuuacrOaDheWgsScsIHN0eWxlOiB7IHBhZGRpbmc6IDE4IH0gfSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogMTQgfSB9LFxuICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChJbnB1dCwgeyBsYWJlbDogJ+ODouODvOODieWQjScsIHZhbHVlOiBuYW1lLCBvbkNoYW5nZTogc2V0TmFtZSwgd2lkdGg6ICcxMDAlJyB9KSxcbiAgICAgICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiAzIH0gfSxcbiAgICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBmb250U2l6ZTogMTMsIGNvbG9yOiBJTktfU09GVCB9IH0sICfoqqzmmI4nKSxcbiAgICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgndGV4dGFyZWEnLCB7XG4gICAgICAgICAgICAgICAgdmFsdWU6IGRlc2MsXG4gICAgICAgICAgICAgICAgb25DaGFuZ2U6IGUgPT4gc2V0RGVzYyhlLnRhcmdldC52YWx1ZSksXG4gICAgICAgICAgICAgICAgc3R5bGU6IHtcbiAgICAgICAgICAgICAgICAgIHdpZHRoOiAnMTAwJScsIHBhZGRpbmc6ICc2cHggMTBweCcsXG4gICAgICAgICAgICAgICAgICBib3JkZXI6IGAxcHggc29saWQgJHt3aW5kb3cuSEFUQ0h9YCwgYm9yZGVyUmFkaXVzOiA0LFxuICAgICAgICAgICAgICAgICAgZm9udEZhbWlseTogXCInTm90byBTYW5zIEpQJywgJ01laXJ5byBVSScsIHNhbnMtc2VyaWZcIixcbiAgICAgICAgICAgICAgICAgIGZvbnRTaXplOiAxNCwgYmFja2dyb3VuZDogUEFQRVIsIGNvbG9yOiBJTkssXG4gICAgICAgICAgICAgICAgICBtaW5IZWlnaHQ6IDYwLCByZXNpemU6ICd2ZXJ0aWNhbCcsIG91dGxpbmU6ICdub25lJyxcbiAgICAgICAgICAgICAgICAgIGJveFNpemluZzogJ2JvcmRlci1ib3gnLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgKSxcbiAgICAgICAgICApLFxuICAgICAgICApLFxuXG4gICAgICAgIC8vIENTViDlt67jgZfmm7/jgYhcbiAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChCb3gsIHtcbiAgICAgICAgICBsYWJlbDogJ0NTVuODleOCoeOCpOODq++8iFRpbWVbc10sIFNwZWVkW2ttL2hd77yJJywgc3R5bGU6IHsgcGFkZGluZzogMTggfSxcbiAgICAgICAgfSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGdhcDogMTAgfSB9LFxuICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnbGFiZWwnLCB7XG4gICAgICAgICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgICAgICAgZGlzcGxheTogJ2lubGluZS1mbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJyxcbiAgICAgICAgICAgICAgICBib3JkZXI6IGAxLjVweCBzb2xpZCAke0lOS31gLCBib3JkZXJSYWRpdXM6IDYsXG4gICAgICAgICAgICAgICAgcGFkZGluZzogJzZweCAxNHB4JywgYmFja2dyb3VuZDogUEFQRVIsXG4gICAgICAgICAgICAgICAgZm9udFNpemU6IDE1LCBjdXJzb3I6ICdwb2ludGVyJywgZm9udEZhbWlseTogJ2luaGVyaXQnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyxcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgJ+ODleOCoeOCpOODq+OCkumBuOaKnicsXG4gICAgICAgICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jywge1xuICAgICAgICAgICAgICAgIHR5cGU6ICdmaWxlJywgYWNjZXB0OiAnLmNzdicsXG4gICAgICAgICAgICAgICAgb25DaGFuZ2U6IGhhbmRsZUZpbGVDaGFuZ2UsXG4gICAgICAgICAgICAgICAgc3R5bGU6IHsgZGlzcGxheTogJ25vbmUnIH0sXG4gICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgKSxcbiAgICAgICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgICAgICAgICAgc3R5bGU6IHsgZm9udFNpemU6IDEzLCBjb2xvcjogZmlsZSA/IElOSyA6IElOS19NVVRFLCBmb250RmFtaWx5OiAnaW5oZXJpdCcsIHdoaXRlU3BhY2U6IGZpbGUgPyAnbm9ybWFsJyA6ICdub3dyYXAnLCB3b3JkQnJlYWs6ICdicmVhay1hbGwnIH1cbiAgICAgICAgICAgIH0sIGZpbGUgPyBmaWxlLm5hbWUgOiAn5beu44GX5pu/44GI44Gq44GE5aC05ZCI44Gv6YG45oqe5LiN6KaBJyksXG4gICAgICAgICAgKSxcblxuICAgICAgICAgIHZhbGlkYXRpb25zLmxlbmd0aCA+IDAgJiYgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgICAgICAgc3R5bGU6IHsgbWFyZ2luVG9wOiAxMiwgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA1IH1cbiAgICAgICAgICB9LFxuICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBmb250U2l6ZTogMTMsIGZvbnRXZWlnaHQ6IDcwMCwgY29sb3I6IElOS19TT0ZULCBtYXJnaW5Cb3R0b206IDIgfSB9LCAn44OQ44Oq44OH44O844K344On44OzJyksXG4gICAgICAgICAgICAuLi52YWxpZGF0aW9ucy5tYXAoKHsgb2ssIG1zZyB9KSA9PlxuICAgICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgICAgICAgICAga2V5OiBtc2csXG4gICAgICAgICAgICAgICAgc3R5bGU6IHsgZm9udFNpemU6IDEzLCBmb250RmFtaWx5OiAnaW5oZXJpdCcsIGNvbG9yOiBvayA/ICcjNjhkNDY4JyA6ICcjZjA3MDcwJyB9XG4gICAgICAgICAgICAgIH0sIGAke29rID8gJ+KckycgOiAn4pyXJ30gJHttc2d9YClcbiAgICAgICAgICAgICksXG4gICAgICAgICAgKSxcbiAgICAgICAgKSxcblxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KE5vdGUsIG51bGwsICdDU1bjgpLpgbjmip7jgZfjgarjgYTloLTlkIjjgIHlkI3liY3jgajoqqzmmI7jga7jgb/mm7TmlrDjgZXjgozjgb7jgZnjgIInKSxcblxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGZsZXg6IDEgfSB9KSxcblxuICAgICAgICAvLyDjg5zjgr/jg7NcbiAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBkaXNwbGF5OiAnZmxleCcsIGdhcDogMTAsIGp1c3RpZnlDb250ZW50OiAnZmxleC1lbmQnIH0gfSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KEJ0biwgeyBkYW5nZXI6IHRydWUsIG9uQ2xpY2s6IG9uRGVsZXRlIH0sICfliYrpmaQnKSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KEJ0biwgeyBvbkNsaWNrOiBvbkNhbmNlbCB9LCAn44Kt44Oj44Oz44K744OrJyksXG4gICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChCdG4sIHsgcHJpbWFyeTogdHJ1ZSwgYmlnOiB0cnVlLCBvbkNsaWNrOiBoYW5kbGVTYXZlLCBkaXNhYmxlZDogc2F2aW5nIH0sXG4gICAgICAgICAgICBzYXZpbmcgPyAn5L+d5a2Y5Lit4oCmJyA6ICfkv53lrZgnXG4gICAgICAgICAgKSxcbiAgICAgICAgKSxcbiAgICAgICksXG5cbiAgICAgIC8vIOKUgOKUgCDlj7M6IOODl+ODrOODk+ODpeODvCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoQm94LCB7XG4gICAgICAgIGxhYmVsOiAn44OX44Os44OT44Ol44O8JyxcbiAgICAgICAgc3R5bGU6IHsgcGFkZGluZzogMjAsIHBhZGRpbmdUb3A6IDI4LCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDE2IH0sXG4gICAgICB9LFxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogOCB9IH0sXG4gICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBmb250U2l6ZTogMTQsIGNvbG9yOiBJTktfU09GVCB9IH0sXG4gICAgICAgICAgICBmaWxlID8gJ+aWsOOBl+OBhOWfuua6lui7iumAn+ODl+ODreODleOCoeOCpOODqycgOiAn54++5Zyo44Gu5Z+65rqW6LuK6YCf44OX44Ot44OV44Kh44Kk44OrJ1xuICAgICAgICAgICksXG4gICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChDc3ZTcGVlZEdyYXBoLCB7IHJvd3M6IGNzdlJvd3MsIHdpZHRoOiAnMTAwJScsIGhlaWdodDogMjgwIH0pLFxuICAgICAgICApLFxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgICAgc3R5bGU6IHtcbiAgICAgICAgICAgIGRpc3BsYXk6ICdncmlkJywgZ3JpZFRlbXBsYXRlQ29sdW1uczogJ3JlcGVhdCg0LCAxZnIpJywgZ2FwOiAxMixcbiAgICAgICAgICAgIGJvcmRlclRvcDogYDFweCBkYXNoZWQgJHtIQVRDSH1gLCBwYWRkaW5nVG9wOiAxNCxcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgICAgLi4uW1xuICAgICAgICAgICAgWyfnt4/mmYLplpMnLCAgIGZtdER1cih0b3RhbER1cildLFxuICAgICAgICAgICAgWyfmnIDpq5jou4rpgJ8nLCBmbXRLbWgobWF4U3BlZWQpXSxcbiAgICAgICAgICAgIFsn5bmz5Z2H6LuK6YCfJywgZm10S21oKGF2Z1NwZWVkKV0sXG4gICAgICAgICAgICBbJ+WBnOatouavlOeOhycsIGZtdFBjdChzdG9wUmF0aW8pXSxcbiAgICAgICAgICBdLm1hcCgoW2xhYmVsLCB2YWxdKSA9PlxuICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBrZXk6IGxhYmVsLCBzdHlsZTogeyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDIgfSB9LFxuICAgICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZUIH0gfSwgbGFiZWwpLFxuICAgICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGZvbnRTaXplOiAxOCwgZm9udFdlaWdodDogNzAwLCBmb250RmFtaWx5OiAnaW5oZXJpdCcgfSB9LCB2YWwpLFxuICAgICAgICAgICAgKVxuICAgICAgICAgICksXG4gICAgICAgICksXG4gICAgICAgIGNzdlNhbXBsZS5sZW5ndGggPiAwICYmIFJlYWN0LmNyZWF0ZUVsZW1lbnQoQm94LCB7IGxhYmVsOiAnQ1NW44K144Oz44OX44OrICjlhYjpoK016KGMKScsIHN0eWxlOiB7IHBhZGRpbmc6IDEyIH0gfSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGZvbnRGYW1pbHk6ICdpbmhlcml0JywgZm9udFNpemU6IDEzLCBsaW5lSGVpZ2h0OiAxLjgsIGNvbG9yOiBJTktfU09GVCB9IH0sXG4gICAgICAgICAgICBjc3ZTYW1wbGUubWFwKChsaW5lLCBpKSA9PlxuICAgICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IGtleTogaSwgc3R5bGU6IGkgPT09IDAgPyB7IGNvbG9yOiBJTkssIGZvbnRXZWlnaHQ6IDcwMCB9IDoge30gfSwgbGluZSlcbiAgICAgICAgICAgICksXG4gICAgICAgICAgICBjc3ZSb3dzLmxlbmd0aCA+IDUgJiYgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBjb2xvcjogSU5LX01VVEUgfSB9LCBg4oCmICgke2NzdlJvd3MubGVuZ3RoIC0gNX3ooYznnIHnlaUpYCksXG4gICAgICAgICAgKSxcbiAgICAgICAgKSxcbiAgICAgICksXG4gICAgKSxcbiAgKTtcbn1cblxuZnVuY3Rpb24gTW9kZUNyZWF0ZSh7IG9uU2F2ZSwgb25DYW5jZWwgfSkge1xuICBjb25zdCB7IHVzZVN0YXRlLCB1c2VDb250ZXh0IH0gPSBSZWFjdDtcbiAgY29uc3QgeyBhcGlGZXRjaCB9ID0gdXNlQ29udGV4dCh3aW5kb3cuQXBwQ29udGV4dCk7XG4gIGNvbnN0IHsgQm94LCBCdG4sIEgyLCBJbnB1dCwgTm90ZSB9ID0gd2luZG93O1xuXG4gIGNvbnN0IFtuYW1lLCBzZXROYW1lXSA9IHVzZVN0YXRlKCcnKTtcbiAgY29uc3QgW2Rlc2MsIHNldERlc2NdID0gdXNlU3RhdGUoJycpO1xuICBjb25zdCBbZmlsZSwgc2V0RmlsZV0gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgW2NzdlJvd3MsIHNldENzdlJvd3NdID0gdXNlU3RhdGUoW10pO1xuICBjb25zdCBbY3N2U2FtcGxlLCBzZXRDc3ZTYW1wbGVdID0gdXNlU3RhdGUoW10pO1xuICBjb25zdCBbdmFsaWRhdGlvbnMsIHNldFZhbGlkYXRpb25zXSA9IHVzZVN0YXRlKFtdKTtcbiAgY29uc3QgW3VwbG9hZGluZywgc2V0VXBsb2FkaW5nXSA9IHVzZVN0YXRlKGZhbHNlKTtcblxuICBmdW5jdGlvbiBkZXRlY3RDb2x1bW5zKGhlYWRlcikge1xuICAgIC8vIOiomOWPt+ODu+epuueZveOCkumZpOWOu+OBl+OBpuWwj+aWh+Wtl+WMllxuICAgIGNvbnN0IG5vcm0gPSBzID0+IHMudG9Mb3dlckNhc2UoKS5yZXBsYWNlKC9bXmEtejAtOV0vZywgJycpO1xuICAgIGNvbnN0IFRJTUVfTk9STVMgID0gbmV3IFNldChbJ3RpbWVzJywndGltZXNlYycsJ3RpbWVzZWNzJywndGltZScsJ3QnLCdlbGFwc2VkJywnZWxhcHNlZHMnLCd0cyddKTtcbiAgICBjb25zdCBTUEVFRF9OT1JNUyA9IG5ldyBTZXQoWydzcGVlZGttaCcsJ3NwZWVka20nLCdzcGVlZCcsJ3ZrbWgnLCd2JywndmVsJywndmVsb2NpdHknLCdrbWgnLCdyZWZzcGVlZCddKTtcbiAgICBjb25zdCBub3JtZWQgPSBoZWFkZXIubWFwKGggPT4gbm9ybShoKSk7XG4gICAgY29uc3QgdGltZUlkeCAgPSBub3JtZWQuZmluZEluZGV4KG4gPT4gVElNRV9OT1JNUy5oYXMobikpICA/PyAtMTtcbiAgICBjb25zdCBzcGVlZElkeCA9IG5vcm1lZC5maW5kSW5kZXgobiA9PiBTUEVFRF9OT1JNUy5oYXMobikpID8/IC0xO1xuICAgIC8vIOimi+OBpOOBi+OCieOBquOBkeOCjOOBsOS9jee9ruODleOCqeODvOODq+ODkOODg+OCryAoMeWIl+ebrj3mmYLliLssIDLliJfnm6496YCf5bqmKVxuICAgIHJldHVybiB7XG4gICAgICB0aW1lSWR4OiAgdGltZUlkeCAgPj0gMCA/IHRpbWVJZHggIDogMCxcbiAgICAgIHNwZWVkSWR4OiBzcGVlZElkeCA+PSAwID8gc3BlZWRJZHggOiAxLFxuICAgICAgZGV0ZWN0ZWQ6IHRpbWVJZHggPj0gMCAmJiBzcGVlZElkeCA+PSAwLFxuICAgIH07XG4gIH1cblxuICBmdW5jdGlvbiBwYXJzZUNzdkNsaWVudCh0ZXh0KSB7XG4gICAgY29uc3QgbGluZXMgPSB0ZXh0LnNwbGl0KCdcXG4nKS5tYXAobCA9PiBsLnRyaW0oKSkuZmlsdGVyKGwgPT4gbCk7XG4gICAgaWYgKGxpbmVzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIHsgcm93czogW10sIHNhbXBsZTogW10sIHZhbGlkYXRpb25zOiBbXSB9O1xuXG4gICAgY29uc3QgaGVhZGVyID0gbGluZXNbMF0uc3BsaXQoJywnKS5tYXAoaCA9PiBoLnJlcGxhY2UoL15cInxcIiQvZywgJycpLnRyaW0oKSk7XG4gICAgY29uc3QgeyB0aW1lSWR4LCBzcGVlZElkeCwgZGV0ZWN0ZWQgfSA9IGRldGVjdENvbHVtbnMoaGVhZGVyKTtcblxuICAgIGNvbnN0IHZhbHMgPSBbXTtcbiAgICBjb25zdCBzYW1wbGUgPSBbbGluZXNbMF1dO1xuICAgIGxldCBwcmV2VGltZSA9IC1JbmZpbml0eTtcbiAgICBsZXQgaGFzTmVnU3BlZWQgPSBmYWxzZTtcbiAgICBsZXQgaGFzTm9uTW9ubyA9IGZhbHNlO1xuXG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPCBsaW5lcy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgY29scyA9IGxpbmVzW2ldLnNwbGl0KCcsJyk7XG4gICAgICBjb25zdCB0ID0gcGFyc2VGbG9hdChjb2xzW3RpbWVJZHhdKTtcbiAgICAgIGNvbnN0IHMgPSBwYXJzZUZsb2F0KGNvbHNbc3BlZWRJZHhdKTtcbiAgICAgIGlmIChpc05hTih0KSB8fCBpc05hTihzKSkgY29udGludWU7XG4gICAgICBpZiAodCA8PSBwcmV2VGltZSkgaGFzTm9uTW9ubyA9IHRydWU7XG4gICAgICBpZiAocyA8IDApIGhhc05lZ1NwZWVkID0gdHJ1ZTtcbiAgICAgIHZhbHMucHVzaCh7IHRpbWVfczogdCwgc3BlZWRfa21oOiBzIH0pO1xuICAgICAgaWYgKHNhbXBsZS5sZW5ndGggPD0gNSkgc2FtcGxlLnB1c2gobGluZXNbaV0pO1xuICAgICAgcHJldlRpbWUgPSB0O1xuICAgIH1cblxuICAgIGNvbnN0IG1heFMgPSB2YWxzLmxlbmd0aCA+IDAgPyBNYXRoLm1heCguLi52YWxzLm1hcChyID0+IHIuc3BlZWRfa21oKSkgOiAwO1xuICAgIGNvbnN0IGNvbEluZm8gPSBkZXRlY3RlZFxuICAgICAgPyBgJHtoZWFkZXJbdGltZUlkeF19IC8gJHtoZWFkZXJbc3BlZWRJZHhdfWBcbiAgICAgIDogYOWIlyR7dGltZUlkeCArIDF9IC8g5YiXJHtzcGVlZElkeCArIDF9ICjkvY3nva7jgafliKTlrpopYDtcbiAgICBjb25zdCByZXN1bHRzID0gW1xuICAgICAgeyBvazogdmFscy5sZW5ndGggPiAwLCBtc2c6IGDliJfmpJzlh7o6ICR7Y29sSW5mb31gIH0sXG4gICAgICB7IG9rOiAhaGFzTm9uTW9ubywgbXNnOiAn5pmC5Yi7IOWNmOiqv+Wil+WKoCcgfSxcbiAgICAgIHsgb2s6ICFoYXNOZWdTcGVlZCwgbXNnOiBg6LuK6YCf56+E5ZuyIDAg4oCTICR7bWF4Uy50b0ZpeGVkKDEpfSBrbS9oYCB9LFxuICAgICAgeyBvazogdmFscy5sZW5ndGggPiAwLCBtc2c6IGDjgrXjg7Pjg5fjg6vmlbAgJHt2YWxzLmxlbmd0aH0g6KGMYCB9LFxuICAgICAgeyBvazogdHJhaWxpbmdaZXJvU3Bhbih2YWxzKSA+PSAxLjAsIG1zZzogJ+e1guOCj+OCiuOBrui7iumAnyAwIGttL2gg44GMIDEg56eS5Lul5LiKJyB9LFxuICAgIF07XG5cbiAgICByZXR1cm4geyByb3dzOiB2YWxzLCBzYW1wbGUsIHZhbGlkYXRpb25zOiByZXN1bHRzIH07XG4gIH1cblxuICBmdW5jdGlvbiBoYW5kbGVGaWxlQ2hhbmdlKGUpIHtcbiAgICBjb25zdCBmID0gZS50YXJnZXQuZmlsZXNbMF07XG4gICAgaWYgKCFmKSByZXR1cm47XG4gICAgc2V0RmlsZShmKTtcbiAgICBpZiAoIW5hbWUudHJpbSgpKSB7XG4gICAgICBjb25zdCBiYXNlID0gZi5uYW1lLnJlcGxhY2UoL1xcLlteLl0rJC8sICcnKTtcbiAgICAgIHNldE5hbWUoYmFzZSk7XG4gICAgfVxuICAgIGNvbnN0IHJlYWRlciA9IG5ldyBGaWxlUmVhZGVyKCk7XG4gICAgcmVhZGVyLm9ubG9hZCA9IGV2ID0+IHtcbiAgICAgIGNvbnN0IHsgcm93cywgc2FtcGxlLCB2YWxpZGF0aW9uczogdiB9ID0gcGFyc2VDc3ZDbGllbnQoZXYudGFyZ2V0LnJlc3VsdCk7XG4gICAgICBzZXRDc3ZSb3dzKHJvd3MpO1xuICAgICAgc2V0Q3N2U2FtcGxlKHNhbXBsZSk7XG4gICAgICBzZXRWYWxpZGF0aW9ucyh2KTtcbiAgICB9O1xuICAgIHJlYWRlci5yZWFkQXNUZXh0KGYpO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlVXBsb2FkKCkge1xuICAgIGlmICghbmFtZS50cmltKCkpIHsgd2luZG93LnNob3dUb2FzdCgn44Oi44O844OJ5ZCN44KS5YWl5Yqb44GX44Gm44GP44Gg44GV44GEJywgJ2Vycm9yJyk7IHJldHVybjsgfVxuICAgIGlmICghZmlsZSkgeyB3aW5kb3cuc2hvd1RvYXN0KCdDU1Yg44OV44Kh44Kk44Or44KS6YG45oqe44GX44Gm44GP44Gg44GV44GEJywgJ2Vycm9yJyk7IHJldHVybjsgfVxuICAgIHNldFVwbG9hZGluZyh0cnVlKTtcbiAgICBjb25zdCBmZCA9IG5ldyBGb3JtRGF0YSgpO1xuICAgIGZkLmFwcGVuZCgnZmlsZScsIGZpbGUpO1xuICAgIGZkLmFwcGVuZCgnbmFtZScsIG5hbWUudHJpbSgpKTtcbiAgICBmZC5hcHBlbmQoJ2Rlc2NyaXB0aW9uJywgZGVzYy50cmltKCkpO1xuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL21vZGVzL3VwbG9hZCcsIGZkLCB0cnVlKTtcbiAgICBzZXRVcGxvYWRpbmcoZmFsc2UpO1xuICAgIGlmIChyKSB7IHdpbmRvdy5zaG93VG9hc3QoYOOAjCR7ci5uYW1lfeOAjeOCkuS9nOaIkOOBl+OBvuOBl+OBn2AsICdzdWNjZXNzJyk7IG9uU2F2ZSgpOyB9XG4gIH1cblxuICAvLyDntbHoqIjoqIjnrpdcbiAgY29uc3QgdG90YWxEdXIgPSBjc3ZSb3dzLmxlbmd0aCA+IDAgPyBjc3ZSb3dzW2NzdlJvd3MubGVuZ3RoIC0gMV0udGltZV9zIDogbnVsbDtcbiAgY29uc3QgbWF4U3BlZWQgPSBjc3ZSb3dzLmxlbmd0aCA+IDAgPyBNYXRoLm1heCguLi5jc3ZSb3dzLm1hcChyID0+IHIuc3BlZWRfa21oKSkgOiBudWxsO1xuICBjb25zdCBhdmdTcGVlZCA9IGNzdlJvd3MubGVuZ3RoID4gMFxuICAgID8gKGNzdlJvd3MucmVkdWNlKChzLCByKSA9PiBzICsgci5zcGVlZF9rbWgsIDApIC8gY3N2Um93cy5sZW5ndGgpXG4gICAgOiBudWxsO1xuICBjb25zdCBzdG9wUmF0aW8gPSBjc3ZSb3dzLmxlbmd0aCA+IDBcbiAgICA/IChjc3ZSb3dzLmZpbHRlcihyID0+IHIuc3BlZWRfa21oID09PSAwKS5sZW5ndGggLyBjc3ZSb3dzLmxlbmd0aCAqIDEwMClcbiAgICA6IG51bGw7XG5cbiAgY29uc3QgZm10RHVyID0gKHMpID0+IHMgIT09IG51bGwgPyBgJHtNYXRoLnJvdW5kKHMpfSBzICgke01hdGgucm91bmQocyAvIDYwKX3liIYpYCA6ICfigJQnO1xuICBjb25zdCBmbXRLbWggPSAodikgPT4gdiAhPT0gbnVsbCA/IGAke3YudG9GaXhlZCgxKX0ga20vaGAgOiAn4oCUJztcbiAgY29uc3QgZm10UGN0ID0gKHYpID0+IHYgIT09IG51bGwgPyBgJHt2LnRvRml4ZWQoMSl9ICVgIDogJ+KAlCc7XG5cbiAgY29uc3QgeyBJTkssIElOS19TT0ZULCBJTktfTVVURSwgUEFQRVIsIFBBUEVSXzIsIEhBVENIIH0gPSB3aW5kb3c7XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiAxNCwgaGVpZ2h0OiAnMTAwJScgfSB9LFxuXG4gICAgLy8g4pSA4pSAIOODmOODg+ODgCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGdhcDogMTIgfSB9LFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChCdG4sIHsgb25DbGljazogb25DYW5jZWwgfSwgJ+KGkCDkuIDopqfjgavmiLvjgosnKSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoSDIsIHtcbiAgICAgICAgc3ViOiAn5Z+65rqW6LuK6YCfQ1NW44KS44Ki44OD44OX44Ot44O844OJ44GX44Gm5paw44GX44GE6LWw6KGM44Oi44O844OJ44KS55m76Yyy44GX44G+44GZJyxcbiAgICAgIH0sICfotbDooYzjg6Ljg7zjg4kgwrcg5paw6KaP5L2c5oiQJyksXG4gICAgKSxcblxuICAgIC8vIOKUgOKUgCAy44Kr44Op44Og5pys5L2TIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgIHN0eWxlOiB7XG4gICAgICAgIGRpc3BsYXk6ICdncmlkJywgZ3JpZFRlbXBsYXRlQ29sdW1uczogJzM0MHB4IDFmcicsXG4gICAgICAgIGdhcDogMTQsIGZsZXg6IDEsIG1pbkhlaWdodDogMCxcbiAgICAgIH1cbiAgICB9LFxuXG4gICAgICAvLyDilIDilIAg5bemOiDjg5Xjgqnjg7zjg6Ag4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogMTQgfSB9LFxuXG4gICAgICAgIC8vIOWfuuacrOaDheWgsVxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KEJveCwgeyBsYWJlbDogJ+WfuuacrOaDheWgsScsIHN0eWxlOiB7IHBhZGRpbmc6IDE4IH0gfSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogMTQgfSB9LFxuICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChJbnB1dCwge1xuICAgICAgICAgICAgICBsYWJlbDogJ+ODouODvOODieWQjScsIHZhbHVlOiBuYW1lLFxuICAgICAgICAgICAgICBvbkNoYW5nZTogc2V0TmFtZSwgd2lkdGg6ICcxMDAlJyxcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDMgfSB9LFxuICAgICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGZvbnRTaXplOiAxMywgY29sb3I6IElOS19TT0ZUIH0gfSwgJ+iqrOaYjicpLFxuICAgICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCd0ZXh0YXJlYScsIHtcbiAgICAgICAgICAgICAgICB2YWx1ZTogZGVzYyxcbiAgICAgICAgICAgICAgICBvbkNoYW5nZTogZSA9PiBzZXREZXNjKGUudGFyZ2V0LnZhbHVlKSxcbiAgICAgICAgICAgICAgICBwbGFjZWhvbGRlcjogJ+S+izog5Zu96Zqb5qiZ5rqWIFdMVFAg44Kv44Op44K5MycsXG4gICAgICAgICAgICAgICAgc3R5bGU6IHtcbiAgICAgICAgICAgICAgICAgIHdpZHRoOiAnMTAwJScsIHBhZGRpbmc6ICc2cHggMTBweCcsXG4gICAgICAgICAgICAgICAgICBib3JkZXI6IGAxcHggc29saWQgJHt3aW5kb3cuSEFUQ0h9YCwgYm9yZGVyUmFkaXVzOiA0LFxuICAgICAgICAgICAgICAgICAgZm9udEZhbWlseTogXCInTm90byBTYW5zIEpQJywgJ01laXJ5byBVSScsIHNhbnMtc2VyaWZcIixcbiAgICAgICAgICAgICAgICAgIGZvbnRTaXplOiAxNCwgYmFja2dyb3VuZDogUEFQRVIsIGNvbG9yOiBJTkssXG4gICAgICAgICAgICAgICAgICBtaW5IZWlnaHQ6IDYwLCByZXNpemU6ICd2ZXJ0aWNhbCcsIG91dGxpbmU6ICdub25lJyxcbiAgICAgICAgICAgICAgICAgIGJveFNpemluZzogJ2JvcmRlci1ib3gnLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgKSxcbiAgICAgICAgICApLFxuICAgICAgICApLFxuXG4gICAgICAgIC8vIENTViDjgqLjg4Pjg5fjg63jg7zjg4lcbiAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChCb3gsIHtcbiAgICAgICAgICBsYWJlbDogJ0NTVuODleOCoeOCpOODq++8iFRpbWVbc10sIFNwZWVkW2ttL2hd77yJJywgc3R5bGU6IHsgcGFkZGluZzogMTggfSxcbiAgICAgICAgfSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGdhcDogMTAgfSB9LFxuICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnbGFiZWwnLCB7XG4gICAgICAgICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgICAgICAgZGlzcGxheTogJ2lubGluZS1mbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJyxcbiAgICAgICAgICAgICAgICBib3JkZXI6IGAxLjVweCBzb2xpZCAke0lOS31gLCBib3JkZXJSYWRpdXM6IDYsXG4gICAgICAgICAgICAgICAgcGFkZGluZzogJzZweCAxNHB4JywgYmFja2dyb3VuZDogUEFQRVIsXG4gICAgICAgICAgICAgICAgZm9udFNpemU6IDE1LCBjdXJzb3I6ICdwb2ludGVyJywgZm9udEZhbWlseTogJ2luaGVyaXQnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyxcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgJ+ODleOCoeOCpOODq+OCkumBuOaKnicsXG4gICAgICAgICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jywge1xuICAgICAgICAgICAgICAgIHR5cGU6ICdmaWxlJywgYWNjZXB0OiAnLmNzdicsXG4gICAgICAgICAgICAgICAgb25DaGFuZ2U6IGhhbmRsZUZpbGVDaGFuZ2UsXG4gICAgICAgICAgICAgICAgc3R5bGU6IHsgZGlzcGxheTogJ25vbmUnIH0sXG4gICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgKSxcbiAgICAgICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgICAgICAgICAgc3R5bGU6IHsgZm9udFNpemU6IDEzLCBjb2xvcjogZmlsZSA/IElOSyA6IElOS19NVVRFLCBmb250RmFtaWx5OiAnaW5oZXJpdCcsIHdoaXRlU3BhY2U6IGZpbGUgPyAnbm9ybWFsJyA6ICdub3dyYXAnLCB3b3JkQnJlYWs6ICdicmVhay1hbGwnIH1cbiAgICAgICAgICAgIH0sIGZpbGUgPyBmaWxlLm5hbWUgOiAnLmNzdiAvIFVURi04IC8g44OY44OD44OA6KGM44GC44KKJyksXG4gICAgICAgICAgKSxcblxuICAgICAgICAgIC8vIOODkOODquODh+ODvOOCt+ODp+ODs+e1kOaenFxuICAgICAgICAgIHZhbGlkYXRpb25zLmxlbmd0aCA+IDAgJiYgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgICAgICAgc3R5bGU6IHsgbWFyZ2luVG9wOiAxMiwgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA1IH1cbiAgICAgICAgICB9LFxuICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgICAgICAgICBzdHlsZTogeyBmb250U2l6ZTogMTMsIGZvbnRXZWlnaHQ6IDcwMCwgY29sb3I6IElOS19TT0ZULCBtYXJnaW5Cb3R0b206IDIgfVxuICAgICAgICAgICAgfSwgJ+ODkOODquODh+ODvOOCt+ODp+ODsycpLFxuICAgICAgICAgICAgLi4udmFsaWRhdGlvbnMubWFwKCh7IG9rLCBtc2cgfSkgPT5cbiAgICAgICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgICAgICAgICAgIGtleTogbXNnLFxuICAgICAgICAgICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgICAgICAgICBmb250U2l6ZTogMTMsIGZvbnRGYW1pbHk6ICdpbmhlcml0JyxcbiAgICAgICAgICAgICAgICAgIGNvbG9yOiBvayA/ICcjNjhkNDY4JyA6ICcjZjA3MDcwJyxcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH0sIGAke29rID8gJ+KckycgOiAn4pyXJ30gJHttc2d9YClcbiAgICAgICAgICAgICksXG4gICAgICAgICAgKSxcbiAgICAgICAgKSxcblxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KE5vdGUsIG51bGwsICdDU1bjga4x5YiX55uu44Gv56eS5Y2Y5L2N44Gu5pmC5Yi744CBMuWIl+ebruOBryBrbS9oIOOBruWfuua6lui7iumAn+OAguODmOODg+ODgOihjOOBr+W/hemgiOOBp+OBmeOAguacgOW+jOOBr+i7iumAnyAwIGttL2gg44GMIDEg56eS5Lul5LiK57aa44GP44GT44Go44CCJyksXG5cbiAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2JywgeyBzdHlsZTogeyBmbGV4OiAxIH0gfSksXG5cbiAgICAgICAgLy8g44Oc44K/44OzXG4gICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgICAgICBzdHlsZTogeyBkaXNwbGF5OiAnZmxleCcsIGdhcDogMTAsIGp1c3RpZnlDb250ZW50OiAnZmxleC1lbmQnIH1cbiAgICAgICAgfSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KEJ0biwgeyBvbkNsaWNrOiBvbkNhbmNlbCB9LCAn44Kt44Oj44Oz44K744OrJyksXG4gICAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChCdG4sIHtcbiAgICAgICAgICAgIHByaW1hcnk6IHRydWUsIGJpZzogdHJ1ZSxcbiAgICAgICAgICAgIG9uQ2xpY2s6IGhhbmRsZVVwbG9hZCwgZGlzYWJsZWQ6IHVwbG9hZGluZyxcbiAgICAgICAgICB9LCB1cGxvYWRpbmcgPyAn44Ki44OD44OX44Ot44O844OJ5Lit4oCmJyA6ICfkv53lrZgnKSxcbiAgICAgICAgKSxcbiAgICAgICksXG5cbiAgICAgIC8vIOKUgOKUgCDlj7M6IOODl+ODrOODk+ODpeODvCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoQm94LCB7XG4gICAgICAgIGxhYmVsOiAn44OX44Os44OT44Ol44O8JyxcbiAgICAgICAgc3R5bGU6IHsgcGFkZGluZzogMjAsIHBhZGRpbmdUb3A6IDI4LCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDE2IH0sXG4gICAgICB9LFxuXG4gICAgICAgIC8vIOmAn+W6puOCsOODqeODlVxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgICAgc3R5bGU6IHsgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA4IH1cbiAgICAgICAgfSxcbiAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGZvbnRTaXplOiAxNCwgY29sb3I6IElOS19TT0ZUIH0gfSwgJ+Wfuua6lui7iumAn+ODl+ODreODleOCoeOCpOODqycpLFxuICAgICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoQ3N2U3BlZWRHcmFwaCwgeyByb3dzOiBjc3ZSb3dzLCB3aWR0aDogJzEwMCUnLCBoZWlnaHQ6IDI4MCB9KSxcbiAgICAgICAgKSxcblxuICAgICAgICAvLyDntbHoqIjjgrXjg57jg6pcbiAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgICBkaXNwbGF5OiAnZ3JpZCcsIGdyaWRUZW1wbGF0ZUNvbHVtbnM6ICdyZXBlYXQoNCwgMWZyKScsIGdhcDogMTIsXG4gICAgICAgICAgICBib3JkZXJUb3A6IGAxcHggZGFzaGVkICR7SEFUQ0h9YCwgcGFkZGluZ1RvcDogMTQsXG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAgIC4uLltcbiAgICAgICAgICAgIFsn57eP5pmC6ZaTJywgZm10RHVyKHRvdGFsRHVyKV0sXG4gICAgICAgICAgICBbJ+acgOmrmOi7iumAnycsIGZtdEttaChtYXhTcGVlZCldLFxuICAgICAgICAgICAgWyflubPlnYfou4rpgJ8nLCBmbXRLbWgoYXZnU3BlZWQpXSxcbiAgICAgICAgICAgIFsn5YGc5q2i5q+U546HJywgZm10UGN0KHN0b3BSYXRpbyldLFxuICAgICAgICAgIF0ubWFwKChbbGFiZWwsIHZhbF0pID0+XG4gICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgICAgICAgIGtleTogbGFiZWwsXG4gICAgICAgICAgICAgIHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogMiB9XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZUIH0gfSwgbGFiZWwpLFxuICAgICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgICAgICAgICAgc3R5bGU6IHsgZm9udFNpemU6IDE4LCBmb250V2VpZ2h0OiA3MDAsIGZvbnRGYW1pbHk6ICdpbmhlcml0JyB9XG4gICAgICAgICAgICAgIH0sIHZhbCksXG4gICAgICAgICAgICApXG4gICAgICAgICAgKSxcbiAgICAgICAgKSxcblxuICAgICAgICAvLyBDU1bjgrXjg7Pjg5fjg6tcbiAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChCb3gsIHsgbGFiZWw6ICdDU1bjgrXjg7Pjg5fjg6sgKOWFiOmgrTXooYwpJywgc3R5bGU6IHsgcGFkZGluZzogMTIgfSB9LFxuICAgICAgICAgIGNzdlNhbXBsZS5sZW5ndGggPiAwXG4gICAgICAgICAgICA/IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgICAgICAgICAgICBzdHlsZTogeyBmb250RmFtaWx5OiAnaW5oZXJpdCcsIGZvbnRTaXplOiAxMywgbGluZUhlaWdodDogMS44LCBjb2xvcjogSU5LX1NPRlQgfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGNzdlNhbXBsZS5tYXAoKGxpbmUsIGkpID0+XG4gICAgICAgICAgICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgICAgICAgICAgICAgIGtleTogaSxcbiAgICAgICAgICAgICAgICAgICAgc3R5bGU6IGkgPT09IDAgPyB7IGNvbG9yOiBJTkssIGZvbnRXZWlnaHQ6IDcwMCB9IDoge30sXG4gICAgICAgICAgICAgICAgICB9LCBsaW5lKVxuICAgICAgICAgICAgICAgICksXG4gICAgICAgICAgICAgICAgY3N2Um93cy5sZW5ndGggPiA1ICYmIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgICAgICAgICAgICAgIHN0eWxlOiB7IGNvbG9yOiBJTktfTVVURSB9XG4gICAgICAgICAgICAgICAgfSwgYOKApiAoJHtjc3ZSb3dzLmxlbmd0aCAtIDV96KGM55yB55WlKWApLFxuICAgICAgICAgICAgICApXG4gICAgICAgICAgICA6IFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICAgICAgICAgICAgICBzdHlsZTogeyBmb250U2l6ZTogMTMsIGNvbG9yOiBJTktfTVVURSwgZm9udEZhbWlseTogJ2luaGVyaXQnIH1cbiAgICAgICAgICAgICAgfSwgJ0NTVuOCkuOCouODg+ODl+ODreODvOODieOBmeOCi+OBqOihqOekuuOBleOCjOOBvuOBmScpLFxuICAgICAgICApLFxuICAgICAgKSxcbiAgICApLFxuICApO1xufVxuXG53aW5kb3cuTW9kZXNTY3JlZW4gPSBNb2Rlc1NjcmVlbjtcbiJdLCJtYXBwaW5ncyI6Ijs7MEJBQ0EsdUtBQUFBLENBQUEsRUFBQUMsQ0FBQSxFQUFBQyxDQUFBLHdCQUFBQyxNQUFBLEdBQUFBLE1BQUEsT0FBQUMsQ0FBQSxHQUFBRixDQUFBLENBQUFHLFFBQUEsa0JBQUFDLENBQUEsR0FBQUosQ0FBQSxDQUFBSyxXQUFBLDhCQUFBQyxFQUFBTixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFDLENBQUEsR0FBQUwsQ0FBQSxJQUFBQSxDQUFBLENBQUFNLFNBQUEsWUFBQUMsU0FBQSxHQUFBUCxDQUFBLEdBQUFPLFNBQUEsRUFBQUMsQ0FBQSxHQUFBQyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxDQUFBQyxTQUFBLFVBQUFLLG1CQUFBLENBQUFILENBQUEsdUJBQUFWLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFFLENBQUEsRUFBQUMsQ0FBQSxFQUFBRyxDQUFBLEVBQUFJLENBQUEsTUFBQUMsQ0FBQSxHQUFBWCxDQUFBLFFBQUFZLENBQUEsT0FBQUMsQ0FBQSxLQUFBRixDQUFBLEtBQUFiLENBQUEsS0FBQWdCLENBQUEsRUFBQXBCLENBQUEsRUFBQXFCLENBQUEsRUFBQUMsQ0FBQSxFQUFBTixDQUFBLEVBQUFNLENBQUEsQ0FBQUMsSUFBQSxDQUFBdkIsQ0FBQSxNQUFBc0IsQ0FBQSxXQUFBQSxFQUFBckIsQ0FBQSxFQUFBQyxDQUFBLFdBQUFNLENBQUEsR0FBQVAsQ0FBQSxFQUFBUSxDQUFBLE1BQUFHLENBQUEsR0FBQVosQ0FBQSxFQUFBbUIsQ0FBQSxDQUFBZixDQUFBLEdBQUFGLENBQUEsRUFBQW1CLENBQUEsZ0JBQUFDLEVBQUFwQixDQUFBLEVBQUFFLENBQUEsU0FBQUssQ0FBQSxHQUFBUCxDQUFBLEVBQUFVLENBQUEsR0FBQVIsQ0FBQSxFQUFBSCxDQUFBLE9BQUFpQixDQUFBLElBQUFGLENBQUEsS0FBQVYsQ0FBQSxJQUFBTCxDQUFBLEdBQUFnQixDQUFBLENBQUFPLE1BQUEsRUFBQXZCLENBQUEsVUFBQUssQ0FBQSxFQUFBRSxDQUFBLEdBQUFTLENBQUEsQ0FBQWhCLENBQUEsR0FBQXFCLENBQUEsR0FBQUgsQ0FBQSxDQUFBRixDQUFBLEVBQUFRLENBQUEsR0FBQWpCLENBQUEsS0FBQU4sQ0FBQSxRQUFBSSxDQUFBLEdBQUFtQixDQUFBLEtBQUFyQixDQUFBLE1BQUFRLENBQUEsR0FBQUosQ0FBQSxFQUFBQyxDQUFBLEdBQUFELENBQUEsWUFBQUMsQ0FBQSxXQUFBRCxDQUFBLE1BQUFBLENBQUEsTUFBQVIsQ0FBQSxJQUFBUSxDQUFBLE9BQUFjLENBQUEsTUFBQWhCLENBQUEsR0FBQUosQ0FBQSxRQUFBb0IsQ0FBQSxHQUFBZCxDQUFBLFFBQUFDLENBQUEsTUFBQVUsQ0FBQSxDQUFBQyxDQUFBLEdBQUFoQixDQUFBLEVBQUFlLENBQUEsQ0FBQWYsQ0FBQSxHQUFBSSxDQUFBLE9BQUFjLENBQUEsR0FBQUcsQ0FBQSxLQUFBbkIsQ0FBQSxHQUFBSixDQUFBLFFBQUFNLENBQUEsTUFBQUosQ0FBQSxJQUFBQSxDQUFBLEdBQUFxQixDQUFBLE1BQUFqQixDQUFBLE1BQUFOLENBQUEsRUFBQU0sQ0FBQSxNQUFBSixDQUFBLEVBQUFlLENBQUEsQ0FBQWYsQ0FBQSxHQUFBcUIsQ0FBQSxFQUFBaEIsQ0FBQSxjQUFBSCxDQUFBLElBQUFKLENBQUEsYUFBQW1CLENBQUEsUUFBQUgsQ0FBQSxPQUFBZCxDQUFBLHFCQUFBRSxDQUFBLEVBQUFXLENBQUEsRUFBQVEsQ0FBQSxRQUFBVCxDQUFBLFlBQUFVLFNBQUEsdUNBQUFSLENBQUEsVUFBQUQsQ0FBQSxJQUFBSyxDQUFBLENBQUFMLENBQUEsRUFBQVEsQ0FBQSxHQUFBaEIsQ0FBQSxHQUFBUSxDQUFBLEVBQUFMLENBQUEsR0FBQWEsQ0FBQSxHQUFBeEIsQ0FBQSxHQUFBUSxDQUFBLE9BQUFULENBQUEsR0FBQVksQ0FBQSxNQUFBTSxDQUFBLEtBQUFWLENBQUEsS0FBQUMsQ0FBQSxHQUFBQSxDQUFBLFFBQUFBLENBQUEsU0FBQVUsQ0FBQSxDQUFBZixDQUFBLFFBQUFrQixDQUFBLENBQUFiLENBQUEsRUFBQUcsQ0FBQSxLQUFBTyxDQUFBLENBQUFmLENBQUEsR0FBQVEsQ0FBQSxHQUFBTyxDQUFBLENBQUFDLENBQUEsR0FBQVIsQ0FBQSxhQUFBSSxDQUFBLE1BQUFSLENBQUEsUUFBQUMsQ0FBQSxLQUFBSCxDQUFBLFlBQUFMLENBQUEsR0FBQU8sQ0FBQSxDQUFBRixDQUFBLFdBQUFMLENBQUEsR0FBQUEsQ0FBQSxDQUFBMEIsSUFBQSxDQUFBbkIsQ0FBQSxFQUFBSSxDQUFBLFVBQUFjLFNBQUEsMkNBQUF6QixDQUFBLENBQUEyQixJQUFBLFNBQUEzQixDQUFBLEVBQUFXLENBQUEsR0FBQVgsQ0FBQSxDQUFBNEIsS0FBQSxFQUFBcEIsQ0FBQSxTQUFBQSxDQUFBLG9CQUFBQSxDQUFBLEtBQUFSLENBQUEsR0FBQU8sQ0FBQSxlQUFBUCxDQUFBLENBQUEwQixJQUFBLENBQUFuQixDQUFBLEdBQUFDLENBQUEsU0FBQUcsQ0FBQSxHQUFBYyxTQUFBLHVDQUFBcEIsQ0FBQSxnQkFBQUcsQ0FBQSxPQUFBRCxDQUFBLEdBQUFSLENBQUEsY0FBQUMsQ0FBQSxJQUFBaUIsQ0FBQSxHQUFBQyxDQUFBLENBQUFmLENBQUEsUUFBQVEsQ0FBQSxHQUFBVixDQUFBLENBQUF5QixJQUFBLENBQUF2QixDQUFBLEVBQUFlLENBQUEsT0FBQUUsQ0FBQSxrQkFBQXBCLENBQUEsSUFBQU8sQ0FBQSxHQUFBUixDQUFBLEVBQUFTLENBQUEsTUFBQUcsQ0FBQSxHQUFBWCxDQUFBLGNBQUFlLENBQUEsbUJBQUFhLEtBQUEsRUFBQTVCLENBQUEsRUFBQTJCLElBQUEsRUFBQVYsQ0FBQSxTQUFBaEIsQ0FBQSxFQUFBSSxDQUFBLEVBQUFFLENBQUEsUUFBQUksQ0FBQSxRQUFBUyxDQUFBLGdCQUFBVixVQUFBLGNBQUFtQixrQkFBQSxjQUFBQywyQkFBQSxLQUFBOUIsQ0FBQSxHQUFBWSxNQUFBLENBQUFtQixjQUFBLE1BQUF2QixDQUFBLE1BQUFMLENBQUEsSUFBQUgsQ0FBQSxDQUFBQSxDQUFBLElBQUFHLENBQUEsU0FBQVcsbUJBQUEsQ0FBQWQsQ0FBQSxPQUFBRyxDQUFBLGlDQUFBSCxDQUFBLEdBQUFXLENBQUEsR0FBQW1CLDBCQUFBLENBQUFyQixTQUFBLEdBQUFDLFNBQUEsQ0FBQUQsU0FBQSxHQUFBRyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxZQUFBTyxFQUFBaEIsQ0FBQSxXQUFBYSxNQUFBLENBQUFvQixjQUFBLEdBQUFwQixNQUFBLENBQUFvQixjQUFBLENBQUFqQyxDQUFBLEVBQUErQiwwQkFBQSxLQUFBL0IsQ0FBQSxDQUFBa0MsU0FBQSxHQUFBSCwwQkFBQSxFQUFBaEIsbUJBQUEsQ0FBQWYsQ0FBQSxFQUFBTSxDQUFBLHlCQUFBTixDQUFBLENBQUFVLFNBQUEsR0FBQUcsTUFBQSxDQUFBQyxNQUFBLENBQUFGLENBQUEsR0FBQVosQ0FBQSxXQUFBOEIsaUJBQUEsQ0FBQXBCLFNBQUEsR0FBQXFCLDBCQUFBLEVBQUFoQixtQkFBQSxDQUFBSCxDQUFBLGlCQUFBbUIsMEJBQUEsR0FBQWhCLG1CQUFBLENBQUFnQiwwQkFBQSxpQkFBQUQsaUJBQUEsR0FBQUEsaUJBQUEsQ0FBQUssV0FBQSx3QkFBQXBCLG1CQUFBLENBQUFnQiwwQkFBQSxFQUFBekIsQ0FBQSx3QkFBQVMsbUJBQUEsQ0FBQUgsQ0FBQSxHQUFBRyxtQkFBQSxDQUFBSCxDQUFBLEVBQUFOLENBQUEsZ0JBQUFTLG1CQUFBLENBQUFILENBQUEsRUFBQVIsQ0FBQSxpQ0FBQVcsbUJBQUEsQ0FBQUgsQ0FBQSw4REFBQXdCLFlBQUEsWUFBQUEsYUFBQSxhQUFBQyxDQUFBLEVBQUE3QixDQUFBLEVBQUE4QixDQUFBLEVBQUF0QixDQUFBO0FBQUEsU0FBQUQsb0JBQUFmLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFILENBQUEsUUFBQU8sQ0FBQSxHQUFBSyxNQUFBLENBQUEwQixjQUFBLFFBQUEvQixDQUFBLHVCQUFBUixDQUFBLElBQUFRLENBQUEsUUFBQU8sbUJBQUEsWUFBQXlCLG1CQUFBeEMsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsRUFBQUgsQ0FBQSxhQUFBSyxFQUFBSixDQUFBLEVBQUFFLENBQUEsSUFBQVcsbUJBQUEsQ0FBQWYsQ0FBQSxFQUFBRSxDQUFBLFlBQUFGLENBQUEsZ0JBQUF5QyxPQUFBLENBQUF2QyxDQUFBLEVBQUFFLENBQUEsRUFBQUosQ0FBQSxTQUFBRSxDQUFBLEdBQUFNLENBQUEsR0FBQUEsQ0FBQSxDQUFBUixDQUFBLEVBQUFFLENBQUEsSUFBQTJCLEtBQUEsRUFBQXpCLENBQUEsRUFBQXNDLFVBQUEsR0FBQXpDLENBQUEsRUFBQTBDLFlBQUEsR0FBQTFDLENBQUEsRUFBQTJDLFFBQUEsR0FBQTNDLENBQUEsTUFBQUQsQ0FBQSxDQUFBRSxDQUFBLElBQUFFLENBQUEsSUFBQUUsQ0FBQSxhQUFBQSxDQUFBLGNBQUFBLENBQUEsbUJBQUFTLG1CQUFBLENBQUFmLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFILENBQUE7QUFBQSxTQUFBNEMsbUJBQUF6QyxDQUFBLEVBQUFILENBQUEsRUFBQUQsQ0FBQSxFQUFBRSxDQUFBLEVBQUFJLENBQUEsRUFBQWUsQ0FBQSxFQUFBWixDQUFBLGNBQUFELENBQUEsR0FBQUosQ0FBQSxDQUFBaUIsQ0FBQSxFQUFBWixDQUFBLEdBQUFHLENBQUEsR0FBQUosQ0FBQSxDQUFBcUIsS0FBQSxXQUFBekIsQ0FBQSxnQkFBQUosQ0FBQSxDQUFBSSxDQUFBLEtBQUFJLENBQUEsQ0FBQW9CLElBQUEsR0FBQTNCLENBQUEsQ0FBQVcsQ0FBQSxJQUFBa0MsT0FBQSxDQUFBQyxPQUFBLENBQUFuQyxDQUFBLEVBQUFvQyxJQUFBLENBQUE5QyxDQUFBLEVBQUFJLENBQUE7QUFBQSxTQUFBMkMsa0JBQUE3QyxDQUFBLDZCQUFBSCxDQUFBLFNBQUFELENBQUEsR0FBQWtELFNBQUEsYUFBQUosT0FBQSxXQUFBNUMsQ0FBQSxFQUFBSSxDQUFBLFFBQUFlLENBQUEsR0FBQWpCLENBQUEsQ0FBQStDLEtBQUEsQ0FBQWxELENBQUEsRUFBQUQsQ0FBQSxZQUFBb0QsTUFBQWhELENBQUEsSUFBQXlDLGtCQUFBLENBQUF4QixDQUFBLEVBQUFuQixDQUFBLEVBQUFJLENBQUEsRUFBQThDLEtBQUEsRUFBQUMsTUFBQSxVQUFBakQsQ0FBQSxjQUFBaUQsT0FBQWpELENBQUEsSUFBQXlDLGtCQUFBLENBQUF4QixDQUFBLEVBQUFuQixDQUFBLEVBQUFJLENBQUEsRUFBQThDLEtBQUEsRUFBQUMsTUFBQSxXQUFBakQsQ0FBQSxLQUFBZ0QsS0FBQTtBQUFBLFNBQUFFLGVBQUFwRCxDQUFBLEVBQUFGLENBQUEsV0FBQXVELGVBQUEsQ0FBQXJELENBQUEsS0FBQXNELHFCQUFBLENBQUF0RCxDQUFBLEVBQUFGLENBQUEsS0FBQXlELDJCQUFBLENBQUF2RCxDQUFBLEVBQUFGLENBQUEsS0FBQTBELGdCQUFBO0FBQUEsU0FBQUEsaUJBQUEsY0FBQWhDLFNBQUE7QUFBQSxTQUFBOEIsc0JBQUF0RCxDQUFBLEVBQUF1QixDQUFBLFFBQUF4QixDQUFBLFdBQUFDLENBQUEsZ0NBQUFDLE1BQUEsSUFBQUQsQ0FBQSxDQUFBQyxNQUFBLENBQUFFLFFBQUEsS0FBQUgsQ0FBQSw0QkFBQUQsQ0FBQSxRQUFBRCxDQUFBLEVBQUFJLENBQUEsRUFBQUksQ0FBQSxFQUFBSSxDQUFBLEVBQUFTLENBQUEsT0FBQUwsQ0FBQSxPQUFBVixDQUFBLGlCQUFBRSxDQUFBLElBQUFQLENBQUEsR0FBQUEsQ0FBQSxDQUFBMEIsSUFBQSxDQUFBekIsQ0FBQSxHQUFBeUQsSUFBQSxRQUFBbEMsQ0FBQSxRQUFBWixNQUFBLENBQUFaLENBQUEsTUFBQUEsQ0FBQSxVQUFBZSxDQUFBLHVCQUFBQSxDQUFBLElBQUFoQixDQUFBLEdBQUFRLENBQUEsQ0FBQW1CLElBQUEsQ0FBQTFCLENBQUEsR0FBQTJCLElBQUEsTUFBQVAsQ0FBQSxDQUFBdUMsSUFBQSxDQUFBNUQsQ0FBQSxDQUFBNkIsS0FBQSxHQUFBUixDQUFBLENBQUFHLE1BQUEsS0FBQUMsQ0FBQSxHQUFBVCxDQUFBLGlCQUFBZCxDQUFBLElBQUFJLENBQUEsT0FBQUYsQ0FBQSxHQUFBRixDQUFBLHlCQUFBYyxDQUFBLFlBQUFmLENBQUEsZUFBQVcsQ0FBQSxHQUFBWCxDQUFBLGNBQUFZLE1BQUEsQ0FBQUQsQ0FBQSxNQUFBQSxDQUFBLDJCQUFBTixDQUFBLFFBQUFGLENBQUEsYUFBQWlCLENBQUE7QUFBQSxTQUFBa0MsZ0JBQUFyRCxDQUFBLFFBQUEyRCxLQUFBLENBQUFDLE9BQUEsQ0FBQTVELENBQUEsVUFBQUEsQ0FBQTtBQUFBLFNBQUE2RCxtQkFBQTdELENBQUEsV0FBQThELGtCQUFBLENBQUE5RCxDQUFBLEtBQUErRCxnQkFBQSxDQUFBL0QsQ0FBQSxLQUFBdUQsMkJBQUEsQ0FBQXZELENBQUEsS0FBQWdFLGtCQUFBO0FBQUEsU0FBQUEsbUJBQUEsY0FBQXhDLFNBQUE7QUFBQSxTQUFBK0IsNEJBQUF2RCxDQUFBLEVBQUFtQixDQUFBLFFBQUFuQixDQUFBLDJCQUFBQSxDQUFBLFNBQUFpRSxpQkFBQSxDQUFBakUsQ0FBQSxFQUFBbUIsQ0FBQSxPQUFBcEIsQ0FBQSxNQUFBbUUsUUFBQSxDQUFBekMsSUFBQSxDQUFBekIsQ0FBQSxFQUFBbUUsS0FBQSw2QkFBQXBFLENBQUEsSUFBQUMsQ0FBQSxDQUFBb0UsV0FBQSxLQUFBckUsQ0FBQSxHQUFBQyxDQUFBLENBQUFvRSxXQUFBLENBQUFDLElBQUEsYUFBQXRFLENBQUEsY0FBQUEsQ0FBQSxHQUFBNEQsS0FBQSxDQUFBVyxJQUFBLENBQUF0RSxDQUFBLG9CQUFBRCxDQUFBLCtDQUFBd0UsSUFBQSxDQUFBeEUsQ0FBQSxJQUFBa0UsaUJBQUEsQ0FBQWpFLENBQUEsRUFBQW1CLENBQUE7QUFBQSxTQUFBNEMsaUJBQUEvRCxDQUFBLDhCQUFBQyxNQUFBLFlBQUFELENBQUEsQ0FBQUMsTUFBQSxDQUFBRSxRQUFBLGFBQUFILENBQUEsdUJBQUEyRCxLQUFBLENBQUFXLElBQUEsQ0FBQXRFLENBQUE7QUFBQSxTQUFBOEQsbUJBQUE5RCxDQUFBLFFBQUEyRCxLQUFBLENBQUFDLE9BQUEsQ0FBQTVELENBQUEsVUFBQWlFLGlCQUFBLENBQUFqRSxDQUFBO0FBQUEsU0FBQWlFLGtCQUFBakUsQ0FBQSxFQUFBbUIsQ0FBQSxhQUFBQSxDQUFBLElBQUFBLENBQUEsR0FBQW5CLENBQUEsQ0FBQXNCLE1BQUEsTUFBQUgsQ0FBQSxHQUFBbkIsQ0FBQSxDQUFBc0IsTUFBQSxZQUFBeEIsQ0FBQSxNQUFBSSxDQUFBLEdBQUF5RCxLQUFBLENBQUF4QyxDQUFBLEdBQUFyQixDQUFBLEdBQUFxQixDQUFBLEVBQUFyQixDQUFBLElBQUFJLENBQUEsQ0FBQUosQ0FBQSxJQUFBRSxDQUFBLENBQUFGLENBQUEsVUFBQUksQ0FBQTtBQURBOztBQUVBO0FBQ0EsU0FBU3NFLGdCQUFnQkEsQ0FBQ0MsSUFBSSxFQUFFO0VBQzlCLElBQUlBLElBQUksQ0FBQ25ELE1BQU0sS0FBSyxDQUFDLElBQUltRCxJQUFJLENBQUNBLElBQUksQ0FBQ25ELE1BQU0sR0FBRyxDQUFDLENBQUMsQ0FBQ29ELFNBQVMsS0FBSyxDQUFDLEVBQUUsT0FBTyxDQUFDO0VBQ3hFLElBQUlwRSxDQUFDLEdBQUdtRSxJQUFJLENBQUNuRCxNQUFNLEdBQUcsQ0FBQztFQUN2QixPQUFPaEIsQ0FBQyxHQUFHLENBQUMsSUFBSW1FLElBQUksQ0FBQ25FLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQ29FLFNBQVMsS0FBSyxDQUFDLEVBQUVwRSxDQUFDLEVBQUU7RUFDaEQsT0FBT21FLElBQUksQ0FBQ0EsSUFBSSxDQUFDbkQsTUFBTSxHQUFHLENBQUMsQ0FBQyxDQUFDcUQsTUFBTSxHQUFHRixJQUFJLENBQUNuRSxDQUFDLENBQUMsQ0FBQ3FFLE1BQU07QUFDdEQ7O0FBRUE7QUFDQSxTQUFTQyxjQUFjQSxDQUFBQyxJQUFBLEVBQVc7RUFBQSxJQUFSQyxJQUFJLEdBQUFELElBQUEsQ0FBSkMsSUFBSTtFQUM1QixJQUFNQyxDQUFDLEdBQUcsR0FBRztJQUFFQyxDQUFDLEdBQUcsRUFBRTtFQUNyQixJQUFNQyxHQUFHLEdBQUcsQ0FBQztFQUNiLElBQU1DLEVBQUUsR0FBR0gsQ0FBQyxHQUFHRSxHQUFHLEdBQUcsQ0FBQztJQUFFRSxFQUFFLEdBQUdILENBQUMsR0FBR0MsR0FBRyxHQUFHLENBQUM7RUFFeEMsSUFBSSxDQUFDSCxJQUFJLElBQUlBLElBQUksQ0FBQ3hELE1BQU0sS0FBSyxDQUFDLEVBQUU7SUFDOUIsT0FBTzhELEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUNoQ0MsS0FBSyxFQUFFO1FBQ0xDLEtBQUssRUFBRSxHQUFHO1FBQUVDLE1BQU0sRUFBRSxFQUFFO1FBQ3RCQyxNQUFNLGtCQUFBQyxNQUFBLENBQWtCQyxNQUFNLENBQUNDLEtBQUssQ0FBRTtRQUN0Q0MsVUFBVSxFQUFFRixNQUFNLENBQUNHO01BQ3JCO0lBQ0YsQ0FBQyxDQUFDO0VBQ0o7RUFFQSxJQUFNQyxRQUFRLEdBQUdqQixJQUFJLENBQUNBLElBQUksQ0FBQ3hELE1BQU0sR0FBRyxDQUFDLENBQUMsQ0FBQ3FELE1BQU07RUFDN0MsSUFBTXFCLFFBQVEsR0FBR0MsSUFBSSxDQUFDQyxHQUFHLENBQUFqRCxLQUFBLENBQVJnRCxJQUFJLEVBQUFwQyxrQkFBQSxDQUFRaUIsSUFBSSxDQUFDcUIsR0FBRyxDQUFDLFVBQUFuRyxDQUFDO0lBQUEsT0FBSUEsQ0FBQyxDQUFDMEUsU0FBUztFQUFBLEVBQUMsRUFBQWdCLE1BQUEsRUFBRSxDQUFDLEdBQUM7RUFFM0QsSUFBTVUsR0FBRyxHQUFHLFNBQU5BLEdBQUdBLENBQUlyRyxDQUFDO0lBQUEsT0FBS2tGLEdBQUcsR0FBSWxGLENBQUMsR0FBR2dHLFFBQVEsR0FBSWIsRUFBRTtFQUFBO0VBQzVDLElBQU1tQixHQUFHLEdBQUcsU0FBTkEsR0FBR0EsQ0FBSW5GLENBQUM7SUFBQSxPQUFLK0QsR0FBRyxHQUFHRSxFQUFFLEdBQUlqRSxDQUFDLEdBQUc4RSxRQUFRLEdBQUliLEVBQUU7RUFBQTs7RUFFakQ7RUFDQSxJQUFNbUIsSUFBSSxHQUFHTCxJQUFJLENBQUNDLEdBQUcsQ0FBQyxDQUFDLEVBQUVELElBQUksQ0FBQ00sS0FBSyxDQUFDekIsSUFBSSxDQUFDeEQsTUFBTSxHQUFHLEdBQUcsQ0FBQyxDQUFDO0VBQ3ZELElBQU1rRixPQUFPLEdBQUcxQixJQUFJLENBQUMyQixNQUFNLENBQUMsVUFBQ0MsQ0FBQyxFQUFFcEcsQ0FBQztJQUFBLE9BQUtBLENBQUMsR0FBR2dHLElBQUksS0FBSyxDQUFDLElBQUloRyxDQUFDLEtBQUt3RSxJQUFJLENBQUN4RCxNQUFNLEdBQUcsQ0FBQztFQUFBLEVBQUM7RUFDOUUsSUFBTXFGLEdBQUcsR0FBR0gsT0FBTyxDQUFDTCxHQUFHLENBQUMsVUFBQ25HLENBQUMsRUFBRU0sQ0FBQztJQUFBLFVBQUFvRixNQUFBLENBQ3hCcEYsQ0FBQyxLQUFLLENBQUMsR0FBRyxHQUFHLEdBQUcsR0FBRyxFQUFBb0YsTUFBQSxDQUFHVSxHQUFHLENBQUNwRyxDQUFDLENBQUMyRSxNQUFNLENBQUMsQ0FBQ2lDLE9BQU8sQ0FBQyxDQUFDLENBQUMsT0FBQWxCLE1BQUEsQ0FBSVcsR0FBRyxDQUFDckcsQ0FBQyxDQUFDMEUsU0FBUyxDQUFDLENBQUNrQyxPQUFPLENBQUMsQ0FBQyxDQUFDO0VBQUEsQ0FDbEYsQ0FBQyxDQUFDQyxJQUFJLENBQUMsR0FBRyxDQUFDO0VBRVgsT0FBT3pCLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUNoQ3lCLE9BQU8sU0FBQXBCLE1BQUEsQ0FBU1gsQ0FBQyxPQUFBVyxNQUFBLENBQUlWLENBQUMsQ0FBRTtJQUN4Qk8sS0FBSyxFQUFFLEdBQUc7SUFDVkMsTUFBTSxFQUFFLEVBQUU7SUFDVkYsS0FBSyxFQUFFO01BQUV5QixPQUFPLEVBQUU7SUFBUTtFQUM1QixDQUFDLEVBQ0MzQixLQUFLLENBQUNDLGFBQWEsQ0FBQyxNQUFNLEVBQUU7SUFDMUIyQixDQUFDLEVBQUUsQ0FBQztJQUFFaEcsQ0FBQyxFQUFFLENBQUM7SUFBRXVFLEtBQUssRUFBRVIsQ0FBQztJQUFFUyxNQUFNLEVBQUVSLENBQUM7SUFDL0JpQyxJQUFJLEVBQUV0QixNQUFNLENBQUNHLE9BQU87SUFBRW9CLE1BQU0sRUFBRXZCLE1BQU0sQ0FBQ0MsS0FBSztJQUFFdUIsV0FBVyxFQUFFO0VBQzNELENBQUMsQ0FBQyxFQUNGL0IsS0FBSyxDQUFDQyxhQUFhLENBQUMsTUFBTSxFQUFFO0lBQzFCakUsQ0FBQyxFQUFFdUYsR0FBRztJQUFFTSxJQUFJLEVBQUUsTUFBTTtJQUFFQyxNQUFNLEVBQUV2QixNQUFNLENBQUN5QixHQUFHO0lBQUVELFdBQVcsRUFBRTtFQUN6RCxDQUFDLENBQ0gsQ0FBQztBQUNIOztBQUVBO0FBQ0EsU0FBU0UsYUFBYUEsQ0FBQUMsS0FBQSxFQUFzQztFQUFBLElBQUFDLGdCQUFBLEVBQUFDLG9CQUFBLEVBQUFDLE1BQUE7RUFBQSxJQUFuQzNDLElBQUksR0FBQXdDLEtBQUEsQ0FBSnhDLElBQUk7SUFBQTRDLFdBQUEsR0FBQUosS0FBQSxDQUFFL0IsS0FBSztJQUFMQSxLQUFLLEdBQUFtQyxXQUFBLGNBQUcsR0FBRyxHQUFBQSxXQUFBO0lBQUFDLFlBQUEsR0FBQUwsS0FBQSxDQUFFOUIsTUFBTTtJQUFOQSxNQUFNLEdBQUFtQyxZQUFBLGNBQUcsR0FBRyxHQUFBQSxZQUFBO0VBQ3RELElBQU01QyxDQUFDLEdBQUcsR0FBRztJQUFFQyxDQUFDLEdBQUcsR0FBRztFQUN0QixJQUFNNEMsSUFBSSxHQUFHLEVBQUU7SUFBRUMsSUFBSSxHQUFHLEVBQUU7SUFBRUMsSUFBSSxHQUFHLEVBQUU7SUFBRUMsSUFBSSxHQUFHLEVBQUUsQ0FBQyxDQUFFO0VBQ25ELElBQU03QyxFQUFFLEdBQUdILENBQUMsR0FBRzZDLElBQUksR0FBR0MsSUFBSTtJQUFFMUMsRUFBRSxHQUFHSCxDQUFDLEdBQUc4QyxJQUFJLEdBQUdDLElBQUk7RUFFaEQsSUFBSSxDQUFDakQsSUFBSSxJQUFJQSxJQUFJLENBQUN4RCxNQUFNLEtBQUssQ0FBQyxFQUFFO0lBQzlCLE9BQU84RCxLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7TUFDaENDLEtBQUssRUFBRTtRQUNMQyxLQUFLLEVBQUUsTUFBTTtRQUFFQyxNQUFNLEVBQU5BLE1BQU07UUFBRUMsTUFBTSxrQkFBQUMsTUFBQSxDQUFrQkMsTUFBTSxDQUFDQyxLQUFLLENBQUU7UUFDN0RtQixPQUFPLEVBQUUsTUFBTTtRQUFFaUIsVUFBVSxFQUFFLFFBQVE7UUFBRUMsY0FBYyxFQUFFLFFBQVE7UUFDL0RDLFFBQVEsRUFBRSxFQUFFO1FBQUVDLEtBQUssRUFBRXhDLE1BQU0sQ0FBQ3lDLFFBQVE7UUFBRXZDLFVBQVUsRUFBRUYsTUFBTSxDQUFDRztNQUMzRDtJQUNGLENBQUMsRUFBRSwyQkFBMkIsQ0FBQztFQUNqQzs7RUFFQTtFQUNBaEIsSUFBSSxHQUFHQSxJQUFJLENBQUMyQixNQUFNLENBQUMsVUFBQXpHLENBQUM7SUFBQSxPQUFJcUksTUFBTSxDQUFDQyxRQUFRLENBQUN0SSxDQUFDLENBQUMyRSxNQUFNLENBQUMsSUFBSTBELE1BQU0sQ0FBQ0MsUUFBUSxDQUFDdEksQ0FBQyxDQUFDMEUsU0FBUyxDQUFDO0VBQUEsRUFBQztFQUNsRixJQUFNcUIsUUFBUSxHQUFHakIsSUFBSSxDQUFDeEQsTUFBTSxHQUFHLENBQUMsR0FBR3dELElBQUksQ0FBQ0EsSUFBSSxDQUFDeEQsTUFBTSxHQUFHLENBQUMsQ0FBQyxDQUFDcUQsTUFBTSxHQUFHLENBQUM7RUFDbkUsSUFBSUcsSUFBSSxDQUFDeEQsTUFBTSxHQUFHLENBQUMsSUFBSSxFQUFFeUUsUUFBUSxHQUFHLENBQUMsQ0FBQyxFQUFFO0lBQ3RDLE9BQU9YLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUFFeUIsT0FBTyxTQUFBcEIsTUFBQSxDQUFTWCxDQUFDLE9BQUFXLE1BQUEsQ0FBSVYsQ0FBQyxDQUFFO01BQUVPLEtBQUssRUFBTEEsS0FBSztNQUFFQyxNQUFNLEVBQU5BLE1BQU07TUFBRUYsS0FBSyxFQUFFO1FBQUV5QixPQUFPLEVBQUU7TUFBUTtJQUFFLENBQUMsRUFDeEczQixLQUFLLENBQUNDLGFBQWEsQ0FBQyxNQUFNLEVBQUU7TUFDMUIyQixDQUFDLEVBQUVZLElBQUk7TUFBRTVHLENBQUMsRUFBRThHLElBQUk7TUFBRXZDLEtBQUssRUFBRUwsRUFBRTtNQUFFTSxNQUFNLEVBQUVMLEVBQUU7TUFDdkM4QixJQUFJLEVBQUUsTUFBTTtNQUFFQyxNQUFNLEVBQUV2QixNQUFNLENBQUN5QixHQUFHO01BQUVELFdBQVcsRUFBRTtJQUNqRCxDQUFDLENBQ0gsQ0FBQztFQUNIO0VBQ0EsSUFBTW5CLFFBQVEsR0FBR0MsSUFBSSxDQUFDQyxHQUFHLENBQUFqRCxLQUFBLENBQVJnRCxJQUFJLEVBQUFwQyxrQkFBQSxDQUFRaUIsSUFBSSxDQUFDcUIsR0FBRyxDQUFDLFVBQUFuRyxDQUFDO0lBQUEsT0FBSUEsQ0FBQyxDQUFDMEUsU0FBUztFQUFBLEVBQUMsRUFBQWdCLE1BQUEsRUFBRSxDQUFDLEdBQUM7O0VBRTNEO0VBQ0EsSUFBTTZDLFVBQVUsR0FBRyxDQUFDLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQztFQUMvRSxJQUFNQyxJQUFJLElBQUFqQixnQkFBQSxHQUFHZ0IsVUFBVSxDQUFDRSxJQUFJLENBQUMsVUFBQUMsQ0FBQztJQUFBLE9BQUlBLENBQUMsSUFBSTFDLFFBQVE7RUFBQSxFQUFDLGNBQUF1QixnQkFBQSxjQUFBQSxnQkFBQSxHQUFJdEIsSUFBSSxDQUFDMEMsSUFBSSxDQUFDM0MsUUFBUSxHQUFHLEVBQUUsQ0FBQyxHQUFHLEVBQUU7RUFFakYsSUFBTUksR0FBRyxHQUFHLFNBQU5BLEdBQUdBLENBQUlyRyxDQUFDO0lBQUEsT0FBSzZILElBQUksR0FBSTdILENBQUMsR0FBR2dHLFFBQVEsR0FBSWIsRUFBRTtFQUFBO0VBQzdDLElBQU1tQixHQUFHLEdBQUcsU0FBTkEsR0FBR0EsQ0FBSW5GLENBQUM7SUFBQSxPQUFLNEcsSUFBSSxHQUFHM0MsRUFBRSxHQUFJakUsQ0FBQyxHQUFHc0gsSUFBSSxHQUFJckQsRUFBRTtFQUFBO0VBRTlDLElBQU13QixHQUFHLEdBQUc3QixJQUFJLENBQUNxQixHQUFHLENBQUMsVUFBQ25HLENBQUMsRUFBRU0sQ0FBQztJQUFBLFVBQUFvRixNQUFBLENBQVFwRixDQUFDLEtBQUssQ0FBQyxHQUFHLEdBQUcsR0FBRyxHQUFHLEVBQUFvRixNQUFBLENBQUdVLEdBQUcsQ0FBQ3BHLENBQUMsQ0FBQzJFLE1BQU0sQ0FBQyxDQUFDaUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxPQUFBbEIsTUFBQSxDQUFJVyxHQUFHLENBQUNyRyxDQUFDLENBQUMwRSxTQUFTLENBQUMsQ0FBQ2tDLE9BQU8sQ0FBQyxDQUFDLENBQUM7RUFBQSxDQUFFLENBQUMsQ0FBQ0MsSUFBSSxDQUFDLEdBQUcsQ0FBQzs7RUFFNUg7RUFDQSxJQUFNK0IsY0FBYyxHQUFHLENBQUMsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQztFQUM3RCxJQUFNQyxZQUFZLElBQUFyQixvQkFBQSxHQUFHb0IsY0FBYyxDQUFDSCxJQUFJLENBQUMsVUFBQXZILENBQUM7SUFBQSxPQUFJQSxDQUFDLElBQUk2RSxRQUFRLEdBQUcsQ0FBQztFQUFBLEVBQUMsY0FBQXlCLG9CQUFBLGNBQUFBLG9CQUFBLEdBQUlvQixjQUFjLENBQUNBLGNBQWMsQ0FBQ3RILE1BQU0sR0FBRyxDQUFDLENBQUM7RUFDN0csSUFBTXdILEtBQUssR0FBRyxFQUFFO0VBQ2hCLEtBQUssSUFBSS9JLENBQUMsR0FBRyxDQUFDLEVBQUVBLENBQUMsSUFBSWdHLFFBQVEsRUFBRWhHLENBQUMsSUFBSThJLFlBQVksRUFBRTtJQUNoREMsS0FBSyxDQUFDcEYsSUFBSSxDQUFDO01BQUVzRCxDQUFDLEVBQUVaLEdBQUcsQ0FBQ3JHLENBQUMsQ0FBQztNQUFFZ0osS0FBSyxLQUFBckQsTUFBQSxDQUFLTyxJQUFJLENBQUMrQyxLQUFLLENBQUNqSixDQUFDLENBQUM7SUFBSSxDQUFDLENBQUM7RUFDdkQ7O0VBRUE7RUFDQSxJQUFNa0osTUFBTSxHQUFHLENBQUMsQ0FBQyxFQUFFVCxJQUFJLEdBQUcsQ0FBQyxFQUFFQSxJQUFJLENBQUM7RUFFbEMsT0FBTyxDQUFBZixNQUFBLEdBQUFyQyxLQUFLLEVBQUNDLGFBQWEsQ0FBQXBDLEtBQUEsQ0FBQXdFLE1BQUEsR0FBQyxLQUFLLEVBQUU7SUFDaENYLE9BQU8sU0FBQXBCLE1BQUEsQ0FBU1gsQ0FBQyxPQUFBVyxNQUFBLENBQUlWLENBQUMsQ0FBRTtJQUN4Qk8sS0FBSyxFQUFMQSxLQUFLO0lBQUVDLE1BQU0sRUFBTkEsTUFBTTtJQUNiRixLQUFLLEVBQUU7TUFBRXlCLE9BQU8sRUFBRTtJQUFRO0VBQzVCLENBQUM7RUFDQztFQUNBM0IsS0FBSyxDQUFDQyxhQUFhLENBQUMsTUFBTSxFQUFFO0lBQzFCMkIsQ0FBQyxFQUFFWSxJQUFJO0lBQUU1RyxDQUFDLEVBQUU4RyxJQUFJO0lBQUV2QyxLQUFLLEVBQUVMLEVBQUU7SUFBRU0sTUFBTSxFQUFFTCxFQUFFO0lBQ3ZDOEIsSUFBSSxFQUFFLE1BQU07SUFBRUMsTUFBTSxFQUFFdkIsTUFBTSxDQUFDeUIsR0FBRztJQUFFRCxXQUFXLEVBQUU7RUFDakQsQ0FBQyxDQUFDLEVBQUF6QixNQUFBLENBQUE3QixrQkFBQSxDQUVDb0YsTUFBTSxDQUFDOUMsR0FBRyxDQUFDLFVBQUFqRixDQUFDO0lBQUEsT0FDYmtFLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLE1BQU0sRUFBRTtNQUMxQjZELEdBQUcsRUFBRWhJLENBQUM7TUFDTmlJLEVBQUUsRUFBRXZCLElBQUk7TUFBRXdCLEVBQUUsRUFBRS9DLEdBQUcsQ0FBQ25GLENBQUMsQ0FBQztNQUFFbUksRUFBRSxFQUFFekIsSUFBSSxHQUFHMUMsRUFBRTtNQUFFb0UsRUFBRSxFQUFFakQsR0FBRyxDQUFDbkYsQ0FBQyxDQUFDO01BQy9DZ0csTUFBTSxFQUFFdkIsTUFBTSxDQUFDQyxLQUFLO01BQUV1QixXQUFXLEVBQUUsR0FBRztNQUFFb0MsZUFBZSxFQUFFO0lBQzNELENBQUMsQ0FBQztFQUFBLENBQ0osQ0FBQyxHQUFBMUYsa0JBQUEsQ0FFRW9GLE1BQU0sQ0FBQzlDLEdBQUcsQ0FBQyxVQUFBakYsQ0FBQztJQUFBLE9BQ2JrRSxLQUFLLENBQUNDLGFBQWEsQ0FBQyxNQUFNLEVBQUU7TUFDMUI2RCxHQUFHLE9BQUF4RCxNQUFBLENBQU94RSxDQUFDLENBQUU7TUFDYjhGLENBQUMsRUFBRVksSUFBSSxHQUFHLENBQUM7TUFBRTVHLENBQUMsRUFBRXFGLEdBQUcsQ0FBQ25GLENBQUMsQ0FBQyxHQUFHLENBQUM7TUFDMUJnSCxRQUFRLEVBQUUsRUFBRTtNQUFFc0IsVUFBVSxFQUFFLEtBQUs7TUFBRUMsVUFBVSxFQUFFLFNBQVM7TUFBRXhDLElBQUksRUFBRXRCLE1BQU0sQ0FBQ3lCO0lBQ3ZFLENBQUMsS0FBQTFCLE1BQUEsQ0FBS3hFLENBQUMsQ0FBRSxDQUFDO0VBQUEsQ0FDWixDQUFDO0VBQ0Q7RUFDQWtFLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLE1BQU0sRUFBRTtJQUFFakUsQ0FBQyxFQUFFdUYsR0FBRztJQUFFTSxJQUFJLEVBQUUsTUFBTTtJQUFFQyxNQUFNLEVBQUV2QixNQUFNLENBQUN5QixHQUFHO0lBQUVELFdBQVcsRUFBRTtFQUFFLENBQUMsQ0FBQyxHQUFBdEQsa0JBQUEsQ0FFdEZpRixLQUFLLENBQUMzQyxHQUFHLENBQUMsVUFBQXVELEtBQUE7SUFBQSxJQUFHMUMsQ0FBQyxHQUFBMEMsS0FBQSxDQUFEMUMsQ0FBQztNQUFFK0IsS0FBSyxHQUFBVyxLQUFBLENBQUxYLEtBQUs7SUFBQSxPQUN0QjNELEtBQUssQ0FBQ0MsYUFBYSxDQUFDLE1BQU0sRUFBRTtNQUMxQjZELEdBQUcsRUFBRUgsS0FBSztNQUNWL0IsQ0FBQyxFQUFEQSxDQUFDO01BQUVoRyxDQUFDLEVBQUU4RyxJQUFJLEdBQUczQyxFQUFFLEdBQUcsRUFBRTtNQUNwQnFFLFVBQVUsRUFBRSxRQUFRO01BQUV0QixRQUFRLEVBQUUsRUFBRTtNQUFFdUIsVUFBVSxFQUFFLFNBQVM7TUFBRXhDLElBQUksRUFBRXRCLE1BQU0sQ0FBQ3lDO0lBQzFFLENBQUMsRUFBRVcsS0FBSyxDQUFDO0VBQUEsQ0FDWCxDQUFDO0VBQ0Q7RUFDQTNELEtBQUssQ0FBQ0MsYUFBYSxDQUFDLE1BQU0sRUFBRTtJQUMxQjJCLENBQUMsRUFBRVksSUFBSSxHQUFHMUMsRUFBRSxHQUFHLENBQUM7SUFBRWxFLENBQUMsRUFBRThHLElBQUksR0FBRzNDLEVBQUUsR0FBRyxFQUFFO0lBQ25DK0MsUUFBUSxFQUFFLEVBQUU7SUFBRXNCLFVBQVUsRUFBRSxRQUFRO0lBQUVDLFVBQVUsRUFBRSxTQUFTO0lBQUV4QyxJQUFJLEVBQUV0QixNQUFNLENBQUN5QztFQUMxRSxDQUFDLEVBQUUsWUFBWSxDQUFDLEVBQ2hCaEQsS0FBSyxDQUFDQyxhQUFhLENBQUMsTUFBTSxFQUFFO0lBQzFCMkIsQ0FBQyxFQUFFLENBQUM7SUFBRWhHLENBQUMsRUFBRThHLElBQUksR0FBRyxDQUFDO0lBQ2pCSSxRQUFRLEVBQUUsRUFBRTtJQUFFdUIsVUFBVSxFQUFFLFNBQVM7SUFBRXhDLElBQUksRUFBRXRCLE1BQU0sQ0FBQ3lDO0VBQ3BELENBQUMsRUFBRSxNQUFNLENBQUMsRUFDWixDQUFDO0FBQ0g7O0FBRUE7QUFDQTtBQUNBLElBQU11QixjQUFjLEdBQUcsQ0FBQyxnQkFBZ0IsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxPQUFPLENBQUM7QUFFN0UsU0FBU0MsV0FBV0EsQ0FBQSxFQUFHO0VBQUEsSUFBQUMsT0FBQTtFQUNyQixJQUFBQyxPQUFBLEdBQTRDMUUsS0FBSztJQUF6QzJFLFFBQVEsR0FBQUQsT0FBQSxDQUFSQyxRQUFRO0lBQUVDLFNBQVMsR0FBQUYsT0FBQSxDQUFURSxTQUFTO0lBQUVDLFVBQVUsR0FBQUgsT0FBQSxDQUFWRyxVQUFVO0VBQ3ZDLElBQUFDLFdBQUEsR0FBMEhELFVBQVUsQ0FBQ3RFLE1BQU0sQ0FBQ3dFLFVBQVUsQ0FBQztJQUEvSUMsUUFBUSxHQUFBRixXQUFBLENBQVJFLFFBQVE7SUFBRUMsWUFBWSxHQUFBSCxXQUFBLENBQVpHLFlBQVk7SUFBRUMsZUFBZSxHQUFBSixXQUFBLENBQWZJLGVBQWU7SUFBRUMsY0FBYyxHQUFBTCxXQUFBLENBQWRLLGNBQWM7SUFBRUMsaUJBQWlCLEdBQUFOLFdBQUEsQ0FBakJNLGlCQUFpQjtJQUFFQyxjQUFjLEdBQUFQLFdBQUEsQ0FBZE8sY0FBYztJQUFFQyxpQkFBaUIsR0FBQVIsV0FBQSxDQUFqQlEsaUJBQWlCO0VBQ3JILElBQUFDLE9BQUEsR0FBc0doRixNQUFNO0lBQXBHeUIsR0FBRyxHQUFBdUQsT0FBQSxDQUFIdkQsR0FBRztJQUFFZ0IsUUFBUSxHQUFBdUMsT0FBQSxDQUFSdkMsUUFBUTtJQUFFd0MsUUFBUSxHQUFBRCxPQUFBLENBQVJDLFFBQVE7SUFBRTlFLE9BQU8sR0FBQTZFLE9BQUEsQ0FBUDdFLE9BQU87SUFBRUYsS0FBSyxHQUFBK0UsT0FBQSxDQUFML0UsS0FBSztJQUFFaUYsR0FBRyxHQUFBRixPQUFBLENBQUhFLEdBQUc7SUFBRUMsR0FBRyxHQUFBSCxPQUFBLENBQUhHLEdBQUc7SUFBRUMsRUFBRSxHQUFBSixPQUFBLENBQUZJLEVBQUU7SUFBRUMsSUFBSSxHQUFBTCxPQUFBLENBQUpLLElBQUk7SUFBRUMsSUFBSSxHQUFBTixPQUFBLENBQUpNLElBQUk7SUFBRUMsR0FBRyxHQUFBUCxPQUFBLENBQUhPLEdBQUc7SUFBRUMsS0FBSyxHQUFBUixPQUFBLENBQUxRLEtBQUs7SUFBRUMsVUFBVSxHQUFBVCxPQUFBLENBQVZTLFVBQVU7RUFFakcsSUFBQUMsU0FBQSxHQUEwQnRCLFFBQVEsQ0FBQyxFQUFFLENBQUM7SUFBQXVCLFVBQUEsR0FBQWxJLGNBQUEsQ0FBQWlJLFNBQUE7SUFBL0JFLEtBQUssR0FBQUQsVUFBQTtJQUFFRSxRQUFRLEdBQUFGLFVBQUE7RUFDdEIsSUFBQUcsVUFBQSxHQUFrQzFCLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUFBMkIsVUFBQSxHQUFBdEksY0FBQSxDQUFBcUksVUFBQTtJQUF2Q0UsU0FBUyxHQUFBRCxVQUFBO0lBQUVFLFlBQVksR0FBQUYsVUFBQSxJQUFpQixDQUFDO0VBQ2hELElBQUFHLFVBQUEsR0FBOEI5QixRQUFRLENBQUMsSUFBSSxDQUFDO0lBQUErQixVQUFBLEdBQUExSSxjQUFBLENBQUF5SSxVQUFBO0lBQXJDRSxPQUFPLEdBQUFELFVBQUE7SUFBRUUsVUFBVSxHQUFBRixVQUFBO0VBQzFCLElBQUFHLFVBQUEsR0FBd0JsQyxRQUFRLENBQUMsTUFBTSxDQUFDO0lBQUFtQyxVQUFBLEdBQUE5SSxjQUFBLENBQUE2SSxVQUFBO0lBQWpDRSxJQUFJLEdBQUFELFVBQUE7SUFBRUUsT0FBTyxHQUFBRixVQUFBLElBQXFCLENBQUM7RUFDMUMsSUFBQUcsVUFBQSxHQUFvQ3RDLFFBQVEsQ0FBQyxJQUFJLENBQUM7SUFBQXVDLFVBQUEsR0FBQWxKLGNBQUEsQ0FBQWlKLFVBQUE7SUFBM0NFLFVBQVUsR0FBQUQsVUFBQTtJQUFFRSxhQUFhLEdBQUFGLFVBQUE7RUFDaEMsSUFBQUcsVUFBQSxHQUE0QjFDLFFBQVEsQ0FBQyxFQUFFLENBQUM7SUFBQTJDLFdBQUEsR0FBQXRKLGNBQUEsQ0FBQXFKLFVBQUE7SUFBakNFLE1BQU0sR0FBQUQsV0FBQTtJQUFFRSxTQUFTLEdBQUFGLFdBQUE7RUFDeEIsSUFBQUcsV0FBQSxHQUE4QjlDLFFBQVEsQ0FBQyxNQUFNLENBQUM7SUFBQStDLFdBQUEsR0FBQTFKLGNBQUEsQ0FBQXlKLFdBQUE7SUFBdkNFLE9BQU8sR0FBQUQsV0FBQTtJQUFFRSxVQUFVLEdBQUFGLFdBQUEsSUFBcUIsQ0FBRztFQUNsRCxJQUFBRyxXQUFBLEdBQThCbEQsUUFBUSxDQUFDLElBQUksQ0FBQztJQUFBbUQsV0FBQSxHQUFBOUosY0FBQSxDQUFBNkosV0FBQTtJQUFyQ0UsT0FBTyxHQUFBRCxXQUFBO0lBQUVFLFVBQVUsR0FBQUYsV0FBQTtFQUMxQixJQUFBRyxXQUFBLEdBQTBDdEQsUUFBUSxDQUFDLElBQUksQ0FBQztJQUFBdUQsV0FBQSxHQUFBbEssY0FBQSxDQUFBaUssV0FBQTtJQUFqREUsYUFBYSxHQUFBRCxXQUFBO0lBQUVFLGdCQUFnQixHQUFBRixXQUFBO0VBQ3RDLElBQUFHLFdBQUEsR0FBZ0QxRCxRQUFRLENBQUMsRUFBRSxDQUFDO0lBQUEyRCxXQUFBLEdBQUF0SyxjQUFBLENBQUFxSyxXQUFBO0lBQXJERSxnQkFBZ0IsR0FBQUQsV0FBQTtJQUFFRSxtQkFBbUIsR0FBQUYsV0FBQTtFQUM1QyxJQUFBRyxXQUFBLEdBQTBDOUQsUUFBUSxDQUFDLElBQUksQ0FBQztJQUFBK0QsV0FBQSxHQUFBMUssY0FBQSxDQUFBeUssV0FBQTtJQUFqREUsYUFBYSxHQUFBRCxXQUFBO0lBQUVFLGdCQUFnQixHQUFBRixXQUFBLElBQW1CLENBQUM7O0VBRTFEOUQsU0FBUyxDQUFDLFlBQU07SUFBRWlFLFNBQVMsQ0FBQyxDQUFDO0VBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztFQUFDLFNBRXZCQSxTQUFTQSxDQUFBO0lBQUEsT0FBQUMsVUFBQSxDQUFBakwsS0FBQSxPQUFBRCxTQUFBO0VBQUE7RUFBQSxTQUFBa0wsV0FBQTtJQUFBQSxVQUFBLEdBQUFuTCxpQkFBQSxjQUFBYixZQUFBLEdBQUFFLENBQUEsQ0FBeEIsU0FBQStMLFNBQUE7TUFBQSxJQUFBQyxJQUFBLEVBQUFDLE9BQUEsRUFBQWxJLEdBQUE7TUFBQSxPQUFBakUsWUFBQSxHQUFBQyxDQUFBLFdBQUFtTSxTQUFBO1FBQUEsa0JBQUFBLFNBQUEsQ0FBQXBPLENBQUE7VUFBQTtZQUNFOEwsVUFBVSxDQUFDLElBQUksQ0FBQztZQUFDc0MsU0FBQSxDQUFBcE8sQ0FBQTtZQUFBLE9BQ0VrSyxRQUFRLENBQUMsS0FBSyxFQUFFLGdCQUFnQixDQUFDO1VBQUE7WUFBOUNnRSxJQUFJLEdBQUFFLFNBQUEsQ0FBQXBOLENBQUE7WUFBQSxJQUNMa04sSUFBSTtjQUFBRSxTQUFBLENBQUFwTyxDQUFBO2NBQUE7WUFBQTtZQUFJOEwsVUFBVSxDQUFDLEtBQUssQ0FBQztZQUFDLE9BQUFzQyxTQUFBLENBQUFuTixDQUFBO1VBQUE7WUFBQW1OLFNBQUEsQ0FBQXBPLENBQUE7WUFBQSxPQUVUMEMsT0FBTyxDQUFDMkwsR0FBRyxDQUFDSCxJQUFJLENBQUNqSSxHQUFHLENBQUMsVUFBQS9ELENBQUM7Y0FBQSxPQUFJZ0ksUUFBUSxDQUFDLEtBQUssbUJBQUExRSxNQUFBLENBQW1CdEQsQ0FBQyxDQUFDb00sRUFBRSxDQUFFLENBQUM7WUFBQSxFQUFDLENBQUM7VUFBQTtZQUFwRkgsT0FBTyxHQUFBQyxTQUFBLENBQUFwTixDQUFBO1lBQ1BpRixHQUFHLEdBQUcsQ0FBQyxDQUFDO1lBQ2RrSSxPQUFPLENBQUNJLE9BQU8sQ0FBQyxVQUFDck4sQ0FBQyxFQUFFZCxDQUFDLEVBQUs7Y0FDeEIsSUFBSWMsQ0FBQyxhQUFEQSxDQUFDLGVBQURBLENBQUMsQ0FBRXNOLGVBQWUsRUFBRXZJLEdBQUcsQ0FBQ2lJLElBQUksQ0FBQzlOLENBQUMsQ0FBQyxDQUFDa08sRUFBRSxDQUFDLEdBQUdwTixDQUFDLENBQUNzTixlQUFlO1lBQzdELENBQUMsQ0FBQztZQUNGbEQsUUFBUSxDQUFDNEMsSUFBSSxDQUFDO1lBQ2R4QyxZQUFZLENBQUN6RixHQUFHLENBQUM7WUFDakI2RixVQUFVLENBQUMsS0FBSyxDQUFDO1VBQUM7WUFBQSxPQUFBc0MsU0FBQSxDQUFBbk4sQ0FBQTtRQUFBO01BQUEsR0FBQWdOLFFBQUE7SUFBQSxDQUNuQjtJQUFBLE9BQUFELFVBQUEsQ0FBQWpMLEtBQUEsT0FBQUQsU0FBQTtFQUFBO0VBRUQsU0FBUzJMLGFBQWFBLENBQUN2TSxDQUFDLEVBQUU7SUFDeEJvTCxnQkFBZ0IsQ0FBQ3BMLENBQUMsQ0FBQ29NLEVBQUUsQ0FBQztJQUN0QlosbUJBQW1CLENBQUN4TCxDQUFDLENBQUNpQyxJQUFJLENBQUM7RUFDN0I7RUFFQSxTQUFTdUssY0FBY0EsQ0FBQSxFQUFHO0lBQ3hCcEIsZ0JBQWdCLENBQUMsSUFBSSxDQUFDO0lBQ3RCSSxtQkFBbUIsQ0FBQyxFQUFFLENBQUM7RUFDekI7RUFBQyxTQUVjaUIsY0FBY0EsQ0FBQUMsRUFBQTtJQUFBLE9BQUFDLGVBQUEsQ0FBQTlMLEtBQUEsT0FBQUQsU0FBQTtFQUFBO0VBQUEsU0FBQStMLGdCQUFBO0lBQUFBLGVBQUEsR0FBQWhNLGlCQUFBLGNBQUFiLFlBQUEsR0FBQUUsQ0FBQSxDQUE3QixTQUFBNE0sU0FBOEI1TSxDQUFDO01BQUEsSUFBQTZNLE9BQUEsRUFBQWpQLENBQUE7TUFBQSxPQUFBa0MsWUFBQSxHQUFBQyxDQUFBLFdBQUErTSxTQUFBO1FBQUEsa0JBQUFBLFNBQUEsQ0FBQWhQLENBQUE7VUFBQTtZQUN2QitPLE9BQU8sR0FBR3RCLGdCQUFnQixDQUFDd0IsSUFBSSxDQUFDLENBQUM7WUFBQSxJQUNsQ0YsT0FBTztjQUFBQyxTQUFBLENBQUFoUCxDQUFBO2NBQUE7WUFBQTtZQUFJeUYsTUFBTSxDQUFDeUosU0FBUyxDQUFDLGVBQWUsRUFBRSxPQUFPLENBQUM7WUFBQyxPQUFBRixTQUFBLENBQUEvTixDQUFBO1VBQUE7WUFBQSxNQUN2RDhOLE9BQU8sS0FBSzdNLENBQUMsQ0FBQ2lDLElBQUk7Y0FBQTZLLFNBQUEsQ0FBQWhQLENBQUE7Y0FBQTtZQUFBO1lBQUkwTyxjQUFjLENBQUMsQ0FBQztZQUFDLE9BQUFNLFNBQUEsQ0FBQS9OLENBQUE7VUFBQTtZQUFBK04sU0FBQSxDQUFBaFAsQ0FBQTtZQUFBLE9BQzNCa0ssUUFBUSxDQUFDLE9BQU8sbUJBQUExRSxNQUFBLENBQW1CdEQsQ0FBQyxDQUFDb00sRUFBRSxHQUFJO2NBQUVuSyxJQUFJLEVBQUU0SztZQUFRLENBQUMsQ0FBQztVQUFBO1lBQXZFalAsQ0FBQyxHQUFBa1AsU0FBQSxDQUFBaE8sQ0FBQTtZQUNQLElBQUlsQixDQUFDLEVBQUU7Y0FDTDJGLE1BQU0sQ0FBQ3lKLFNBQVMsQ0FBQyxXQUFXLEVBQUUsU0FBUyxDQUFDO2NBQ3hDLElBQUloTixDQUFDLENBQUNvTSxFQUFFLEtBQUtuRSxZQUFZLEVBQUVHLGlCQUFpQixDQUFDeUUsT0FBTyxDQUFDO2NBQ3JEekIsZ0JBQWdCLENBQUMsSUFBSSxDQUFDO2NBQ3RCSSxtQkFBbUIsQ0FBQyxFQUFFLENBQUM7Y0FDdkJLLFNBQVMsQ0FBQyxDQUFDO1lBQ2I7VUFBQztZQUFBLE9BQUFpQixTQUFBLENBQUEvTixDQUFBO1FBQUE7TUFBQSxHQUFBNk4sUUFBQTtJQUFBLENBQ0Y7SUFBQSxPQUFBRCxlQUFBLENBQUE5TCxLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUFBLFNBRWNxTSxVQUFVQSxDQUFBQyxHQUFBO0lBQUEsT0FBQUMsV0FBQSxDQUFBdE0sS0FBQSxPQUFBRCxTQUFBO0VBQUE7RUFBQSxTQUFBdU0sWUFBQTtJQUFBQSxXQUFBLEdBQUF4TSxpQkFBQSxjQUFBYixZQUFBLEdBQUFFLENBQUEsQ0FBekIsU0FBQW9OLFNBQTBCcE4sQ0FBQztNQUFBLElBQUFxTixTQUFBLEVBQUFDLEdBQUEsRUFBQUMsSUFBQSxFQUFBQyxJQUFBLEVBQUFDLEVBQUEsRUFBQTdQLENBQUE7TUFBQSxPQUFBa0MsWUFBQSxHQUFBQyxDQUFBLFdBQUEyTixTQUFBO1FBQUEsa0JBQUFBLFNBQUEsQ0FBQTVQLENBQUE7VUFBQTtZQUNuQnVQLFNBQVMsR0FBRzlELFNBQVMsQ0FBQ3ZKLENBQUMsQ0FBQ29NLEVBQUUsQ0FBQztZQUFBLElBQzVCaUIsU0FBUztjQUFBSyxTQUFBLENBQUE1UCxDQUFBO2NBQUE7WUFBQTtZQUNaeUYsTUFBTSxDQUFDeUosU0FBUyxDQUFDLDZCQUE2QixFQUFFLE9BQU8sQ0FBQztZQUFDLE9BQUFVLFNBQUEsQ0FBQTNPLENBQUE7VUFBQTtZQUdyRHVPLEdBQUcsR0FBRyxvQkFBb0IsR0FBR0QsU0FBUyxDQUFDdEosR0FBRyxDQUFDLFVBQUFuRyxDQUFDO2NBQUEsVUFBQTBGLE1BQUEsQ0FBTzFGLENBQUMsQ0FBQzJFLE1BQU0sT0FBQWUsTUFBQSxDQUFJMUYsQ0FBQyxDQUFDMEUsU0FBUztZQUFBLENBQUUsQ0FBQyxDQUFDbUMsSUFBSSxDQUFDLElBQUksQ0FBQztZQUN4RjhJLElBQUksR0FBRyxJQUFJSSxJQUFJLENBQUMsQ0FBQ0wsR0FBRyxDQUFDLEVBQUU7Y0FBRU0sSUFBSSxFQUFFO1lBQVcsQ0FBQyxDQUFDO1lBQzVDSixJQUFJLEdBQUcsSUFBSUssSUFBSSxDQUFDLENBQUNOLElBQUksQ0FBQyxFQUFFLFVBQVUsRUFBRTtjQUFFSyxJQUFJLEVBQUU7WUFBVyxDQUFDLENBQUM7WUFDekRILEVBQUUsR0FBRyxJQUFJSyxRQUFRLENBQUMsQ0FBQztZQUN6QkwsRUFBRSxDQUFDTSxNQUFNLENBQUMsTUFBTSxFQUFFUCxJQUFJLENBQUM7WUFDdkJDLEVBQUUsQ0FBQ00sTUFBTSxDQUFDLE1BQU0sS0FBQXpLLE1BQUEsQ0FBS3RELENBQUMsQ0FBQ2lDLElBQUksOEJBQU8sQ0FBQztZQUNuQ3dMLEVBQUUsQ0FBQ00sTUFBTSxDQUFDLGFBQWEsRUFBRS9OLENBQUMsQ0FBQ2dPLFdBQVcsSUFBSSxFQUFFLENBQUM7WUFBQ04sU0FBQSxDQUFBNVAsQ0FBQTtZQUFBLE9BQzlCa0ssUUFBUSxDQUFDLE1BQU0sRUFBRSxzQkFBc0IsRUFBRXlGLEVBQUUsRUFBRSxJQUFJLENBQUM7VUFBQTtZQUE1RDdQLENBQUMsR0FBQThQLFNBQUEsQ0FBQTVPLENBQUE7WUFDUCxJQUFJbEIsQ0FBQyxFQUFFO2NBQ0wyRixNQUFNLENBQUN5SixTQUFTLFVBQUExSixNQUFBLENBQUsxRixDQUFDLENBQUNxRSxJQUFJLHVEQUFZLFNBQVMsQ0FBQztjQUNqRDRKLFNBQVMsQ0FBQyxDQUFDO1lBQ2I7VUFBQztZQUFBLE9BQUE2QixTQUFBLENBQUEzTyxDQUFBO1FBQUE7TUFBQSxHQUFBcU8sUUFBQTtJQUFBLENBQ0Y7SUFBQSxPQUFBRCxXQUFBLENBQUF0TSxLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUFBLFNBRWNxTixZQUFZQSxDQUFBQyxHQUFBO0lBQUEsT0FBQUMsYUFBQSxDQUFBdE4sS0FBQSxPQUFBRCxTQUFBO0VBQUE7RUFBQSxTQUFBdU4sY0FBQTtJQUFBQSxhQUFBLEdBQUF4TixpQkFBQSxjQUFBYixZQUFBLEdBQUFFLENBQUEsQ0FBM0IsU0FBQW9PLFNBQTRCcE8sQ0FBQztNQUFBLE9BQUFGLFlBQUEsR0FBQUMsQ0FBQSxXQUFBc08sU0FBQTtRQUFBLGtCQUFBQSxTQUFBLENBQUF2USxDQUFBO1VBQUE7WUFDM0JvSyxlQUFlLENBQUNsSSxDQUFDLENBQUNvTSxFQUFFLENBQUM7WUFDckJoRSxpQkFBaUIsQ0FBQ3BJLENBQUMsQ0FBQ2lDLElBQUksQ0FBQztZQUN6QnFHLGlCQUFpQixDQUFDLE1BQU0sQ0FBQztZQUN6Qi9FLE1BQU0sQ0FBQ3lKLFNBQVMsVUFBQTFKLE1BQUEsQ0FBS3RELENBQUMsQ0FBQ2lDLElBQUksdURBQVksU0FBUyxDQUFDO1VBQUM7WUFBQSxPQUFBb00sU0FBQSxDQUFBdFAsQ0FBQTtRQUFBO01BQUEsR0FBQXFQLFFBQUE7SUFBQSxDQUNuRDtJQUFBLE9BQUFELGFBQUEsQ0FBQXROLEtBQUEsT0FBQUQsU0FBQTtFQUFBO0VBQUEsU0FFYzBOLFFBQVFBLENBQUFDLEdBQUE7SUFBQSxPQUFBQyxTQUFBLENBQUEzTixLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUFBLFNBQUE0TixVQUFBO0lBQUFBLFNBQUEsR0FBQTdOLGlCQUFBLGNBQUFiLFlBQUEsR0FBQUUsQ0FBQSxDQUF2QixTQUFBeU8sU0FBd0J6TyxDQUFDO01BQUEsSUFBQXBDLENBQUE7TUFBQSxPQUFBa0MsWUFBQSxHQUFBQyxDQUFBLFdBQUEyTyxTQUFBO1FBQUEsa0JBQUFBLFNBQUEsQ0FBQTVRLENBQUE7VUFBQTtZQUFBNFEsU0FBQSxDQUFBNVEsQ0FBQTtZQUFBLE9BQ1BrSyxRQUFRLENBQUMsUUFBUSxtQkFBQTFFLE1BQUEsQ0FBbUJ0RCxDQUFDLENBQUNvTSxFQUFFLENBQUUsQ0FBQztVQUFBO1lBQXJEeE8sQ0FBQyxHQUFBOFEsU0FBQSxDQUFBNVAsQ0FBQTtZQUNQOE0sZ0JBQWdCLENBQUMsSUFBSSxDQUFDO1lBQ3RCLElBQUloTyxDQUFDLEtBQUssSUFBSSxFQUFFO2NBQ2QyRixNQUFNLENBQUN5SixTQUFTLENBQUMsY0FBYyxFQUFFLFNBQVMsQ0FBQztjQUMzQyxJQUFJM0UsY0FBYyxLQUFLLE1BQU0sSUFBSUosWUFBWSxLQUFLakksQ0FBQyxDQUFDb00sRUFBRSxFQUFFO2dCQUN0RGxFLGVBQWUsQ0FBQyxJQUFJLENBQUM7Z0JBQ3JCRSxpQkFBaUIsQ0FBQyxJQUFJLENBQUM7Y0FDekI7Y0FDQTRCLE9BQU8sQ0FBQyxNQUFNLENBQUM7Y0FDZkksYUFBYSxDQUFDLElBQUksQ0FBQztjQUNuQnlCLFNBQVMsQ0FBQyxDQUFDO1lBQ2I7VUFBQztZQUFBLE9BQUE2QyxTQUFBLENBQUEzUCxDQUFBO1FBQUE7TUFBQSxHQUFBMFAsUUFBQTtJQUFBLENBQ0Y7SUFBQSxPQUFBRCxTQUFBLENBQUEzTixLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUVELElBQU0rTixXQUFXLEdBQUdoRCxhQUFhLElBQUkzSSxLQUFLLENBQUNDLGFBQWEsQ0FBQ00sTUFBTSxDQUFDcUwsZ0JBQWdCLEVBQUU7SUFDaEZDLE9BQU8sV0FBQXZMLE1BQUEsQ0FBTXFJLGFBQWEsQ0FBQzFKLElBQUksMkRBQVc7SUFDMUM2TSxLQUFLLEVBQUUsU0FBUEEsS0FBS0EsQ0FBQTtNQUFBLE9BQVFSLFFBQVEsQ0FBQzNDLGFBQWEsQ0FBQztJQUFBO0lBQ3BDb0QsSUFBSSxFQUFFLFNBQU5BLElBQUlBLENBQUE7TUFBQSxPQUFRbkQsZ0JBQWdCLENBQUMsSUFBSSxDQUFDO0lBQUE7RUFDcEMsQ0FBQyxDQUFDO0VBRUYsSUFBSTdCLElBQUksS0FBSyxRQUFRLEVBQUU7SUFDckIsT0FBTy9HLEtBQUssQ0FBQ0MsYUFBYSxDQUFDK0wsVUFBVSxFQUFFO01BQ3JDQyxNQUFNLEVBQUUsU0FBUkEsTUFBTUEsQ0FBQSxFQUFRO1FBQUVqRixPQUFPLENBQUMsTUFBTSxDQUFDO1FBQUU2QixTQUFTLENBQUMsQ0FBQztNQUFFLENBQUM7TUFDL0NxRCxRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBQTtRQUFBLE9BQVFsRixPQUFPLENBQUMsTUFBTSxDQUFDO01BQUE7SUFDakMsQ0FBQyxDQUFDO0VBQ0o7RUFFQSxJQUFJRCxJQUFJLEtBQUssTUFBTSxJQUFJSSxVQUFVLEVBQUU7SUFDakMsT0FBT25ILEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUFFQyxLQUFLLEVBQUU7UUFBRWlNLFFBQVEsRUFBRSxVQUFVO1FBQUV4SyxPQUFPLEVBQUUsTUFBTTtRQUFFeUssYUFBYSxFQUFFLFFBQVE7UUFBRUMsSUFBSSxFQUFFLENBQUM7UUFBRUMsU0FBUyxFQUFFO01BQUU7SUFBRSxDQUFDLEVBQUV0TSxLQUFLLENBQUNDLGFBQWEsQ0FBQ3NNLFFBQVEsRUFBRTtNQUNwS0MsT0FBTyxFQUFFckYsVUFBVTtNQUNuQnNGLGNBQWMsRUFBRWxHLFNBQVMsQ0FBQ1ksVUFBVSxDQUFDaUMsRUFBRSxDQUFDLElBQUksRUFBRTtNQUM5QzZDLE1BQU07UUFBQSxJQUFBUyxPQUFBLEdBQUEvTyxpQkFBQSxjQUFBYixZQUFBLEdBQUFFLENBQUEsQ0FBRSxTQUFBMlAsUUFBTzFOLElBQUksRUFBRStMLFdBQVcsRUFBRVIsSUFBSTtVQUFBLElBQUE1UCxDQUFBLEVBQUE2UCxFQUFBO1VBQUEsT0FBQTNOLFlBQUEsR0FBQUMsQ0FBQSxXQUFBNlAsUUFBQTtZQUFBLGtCQUFBQSxRQUFBLENBQUE5UixDQUFBO2NBQUE7Z0JBQUEsS0FFaEMwUCxJQUFJO2tCQUFBb0MsUUFBQSxDQUFBOVIsQ0FBQTtrQkFBQTtnQkFBQTtnQkFDQTJQLEVBQUUsR0FBRyxJQUFJSyxRQUFRLENBQUMsQ0FBQztnQkFDekJMLEVBQUUsQ0FBQ00sTUFBTSxDQUFDLE1BQU0sRUFBRVAsSUFBSSxDQUFDO2dCQUN2QkMsRUFBRSxDQUFDTSxNQUFNLENBQUMsTUFBTSxFQUFFOUwsSUFBSSxDQUFDO2dCQUN2QndMLEVBQUUsQ0FBQ00sTUFBTSxDQUFDLGFBQWEsRUFBRUMsV0FBVyxDQUFDO2dCQUFDNEIsUUFBQSxDQUFBOVIsQ0FBQTtnQkFBQSxPQUM1QmtLLFFBQVEsQ0FBQyxLQUFLLG1CQUFBMUUsTUFBQSxDQUFtQjZHLFVBQVUsQ0FBQ2lDLEVBQUUsR0FBSXFCLEVBQUUsRUFBRSxJQUFJLENBQUM7Y0FBQTtnQkFBckU3UCxDQUFDLEdBQUFnUyxRQUFBLENBQUE5USxDQUFBO2dCQUFBOFEsUUFBQSxDQUFBOVIsQ0FBQTtnQkFBQTtjQUFBO2dCQUFBOFIsUUFBQSxDQUFBOVIsQ0FBQTtnQkFBQSxPQUVTa0ssUUFBUSxDQUFDLE9BQU8sbUJBQUExRSxNQUFBLENBQW1CNkcsVUFBVSxDQUFDaUMsRUFBRSxHQUFJO2tCQUFFbkssSUFBSSxFQUFKQSxJQUFJO2tCQUFFK0wsV0FBVyxFQUFYQTtnQkFBWSxDQUFDLENBQUM7Y0FBQTtnQkFBcEZwUSxDQUFDLEdBQUFnUyxRQUFBLENBQUE5USxDQUFBO2NBQUE7Z0JBRUgsSUFBSWxCLENBQUMsRUFBRTtrQkFDTDJGLE1BQU0sQ0FBQ3lKLFNBQVMsVUFBQTFKLE1BQUEsQ0FBSzFGLENBQUMsQ0FBQ3FFLElBQUksdURBQVksU0FBUyxDQUFDO2tCQUNqRCxJQUFJa0ksVUFBVSxDQUFDaUMsRUFBRSxLQUFLbkUsWUFBWSxFQUFFRyxpQkFBaUIsQ0FBQ3hLLENBQUMsQ0FBQ3FFLElBQUksQ0FBQztrQkFDN0QrSCxPQUFPLENBQUMsTUFBTSxDQUFDO2tCQUNmSSxhQUFhLENBQUMsSUFBSSxDQUFDO2tCQUNuQnlCLFNBQVMsQ0FBQyxDQUFDO2dCQUNiO2NBQUM7Z0JBQUEsT0FBQStELFFBQUEsQ0FBQTdRLENBQUE7WUFBQTtVQUFBLEdBQUE0USxPQUFBO1FBQUEsQ0FDRjtRQUFBLFNBbEJEVixNQUFNQSxDQUFBWSxHQUFBLEVBQUFDLEdBQUEsRUFBQUMsR0FBQTtVQUFBLE9BQUFMLE9BQUEsQ0FBQTdPLEtBQUEsT0FBQUQsU0FBQTtRQUFBO1FBQUEsT0FBTnFPLE1BQU07TUFBQSxHQWtCTDtNQUNEQyxRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBQSxFQUFRO1FBQUVsRixPQUFPLENBQUMsTUFBTSxDQUFDO1FBQUVJLGFBQWEsQ0FBQyxJQUFJLENBQUM7TUFBRSxDQUFDO01BQ3pENEYsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUE7UUFBQSxPQUFRcEUsZ0JBQWdCLENBQUN6QixVQUFVLENBQUM7TUFBQTtJQUM5QyxDQUFDLENBQUMsRUFBRXdFLFdBQVcsQ0FBQztFQUNsQjtFQUVBLElBQU1zQixXQUFXLEdBQUcsU0FBZEEsV0FBV0EsQ0FBSTNKLENBQUMsRUFBSztJQUN6QixJQUFNNEosR0FBRyxHQUFHck0sSUFBSSxDQUFDK0MsS0FBSyxDQUFDTixDQUFDLEdBQUcsRUFBRSxDQUFDO0lBQzlCLFVBQUFoRCxNQUFBLENBQVVPLElBQUksQ0FBQytDLEtBQUssQ0FBQ04sQ0FBQyxDQUFDLFNBQUFoRCxNQUFBLENBQU00TSxHQUFHO0VBQ2xDLENBQUM7RUFFRCxTQUFTQyxlQUFlQSxDQUFDckosR0FBRyxFQUFFO0lBQzVCLElBQUk2RCxPQUFPLEtBQUs3RCxHQUFHLEVBQUU7TUFDbkJrRSxVQUFVLENBQUMsVUFBQWpNLENBQUM7UUFBQSxPQUFJLENBQUNBLENBQUM7TUFBQSxFQUFDO0lBQ3JCLENBQUMsTUFBTTtNQUNMNkwsVUFBVSxDQUFDOUQsR0FBRyxDQUFDO01BQ2ZrRSxVQUFVLENBQUMsSUFBSSxDQUFDO0lBQ2xCO0VBQ0Y7RUFFQSxTQUFTb0YsUUFBUUEsQ0FBQ3RKLEdBQUcsRUFBRTtJQUNyQixJQUFJNkQsT0FBTyxLQUFLN0QsR0FBRyxFQUFFLE9BQU8sSUFBSTtJQUNoQyxPQUFPaUUsT0FBTyxHQUFHLElBQUksR0FBRyxJQUFJO0VBQzlCO0VBRUEsSUFBTXNGLENBQUMsR0FBRzlGLE1BQU0sQ0FBQ3dDLElBQUksQ0FBQyxDQUFDLENBQUN1RCxXQUFXLENBQUMsQ0FBQztFQUNyQyxJQUFNQyxRQUFRLEdBQUdwSCxLQUFLLENBQUM5RSxNQUFNLENBQUMsVUFBQXJFLENBQUM7SUFBQSxPQUM3QkEsQ0FBQyxDQUFDaUMsSUFBSSxDQUFDcU8sV0FBVyxDQUFDLENBQUMsQ0FBQ0UsUUFBUSxDQUFDSCxDQUFDLENBQUMsSUFDaEMsQ0FBQ3JRLENBQUMsQ0FBQ2dPLFdBQVcsSUFBSSxFQUFFLEVBQUVzQyxXQUFXLENBQUMsQ0FBQyxDQUFDRSxRQUFRLENBQUNILENBQUMsQ0FBQztFQUFBLENBQ2pELENBQUM7RUFDRCxJQUFNSSxNQUFNLEdBQUc5RixPQUFPLEdBQ2xCbEosa0JBQUEsQ0FBSThPLFFBQVEsRUFBRUcsSUFBSSxDQUFDLFVBQUMzUixDQUFDLEVBQUU0UixDQUFDLEVBQUs7SUFDM0IsSUFBTUMsRUFBRSxHQUFHN1IsQ0FBQyxDQUFDNEwsT0FBTyxDQUFDO01BQUVrRyxFQUFFLEdBQUdGLENBQUMsQ0FBQ2hHLE9BQU8sQ0FBQztJQUN0QyxJQUFNbUcsR0FBRyxHQUFHLE9BQU9GLEVBQUUsS0FBSyxRQUFRLEdBQUdBLEVBQUUsQ0FBQ0csYUFBYSxDQUFDRixFQUFFLEVBQUUsSUFBSSxDQUFDLEdBQUdELEVBQUUsR0FBR0MsRUFBRTtJQUN6RSxPQUFPOUYsT0FBTyxHQUFHK0YsR0FBRyxHQUFHLENBQUNBLEdBQUc7RUFDN0IsQ0FBQyxDQUFDLEdBQ0ZQLFFBQVE7RUFFWixPQUFPdk4sS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVDLEtBQUssRUFBRTtNQUFFaU0sUUFBUSxFQUFFLFVBQVU7TUFBRXhLLE9BQU8sRUFBRSxNQUFNO01BQUV5SyxhQUFhLEVBQUUsUUFBUTtNQUFFNEIsR0FBRyxFQUFFLEVBQUU7TUFBRTVOLE1BQU0sRUFBRTtJQUFPO0VBQUUsQ0FBQztFQUV0STtFQUNBSixLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7SUFBRUMsS0FBSyxFQUFFO01BQUV5QixPQUFPLEVBQUUsTUFBTTtNQUFFaUIsVUFBVSxFQUFFLFFBQVE7TUFBRW9MLEdBQUcsRUFBRTtJQUFHO0VBQUUsQ0FBQyxFQUN0RmhPLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRW1NLElBQUksRUFBRTtJQUFFO0VBQUUsQ0FBQyxDQUFDO0VBQ2xEO0VBQ0FyTSxLQUFLLENBQUNDLGFBQWEsQ0FBQyxPQUFPLEVBQUU7SUFDM0IySyxJQUFJLEVBQUUsTUFBTTtJQUNack8sS0FBSyxFQUFFZ0wsTUFBTTtJQUNiMEcsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUV2VCxDQUFDO01BQUEsT0FBSThNLFNBQVMsQ0FBQzlNLENBQUMsQ0FBQ3dULE1BQU0sQ0FBQzNSLEtBQUssQ0FBQztJQUFBO0lBQ3hDNFIsV0FBVyxFQUFFLFdBQVc7SUFDeEJqTyxLQUFLLEVBQUU7TUFDTGtPLE9BQU8sRUFBRSxVQUFVO01BQUV0TCxRQUFRLEVBQUUsRUFBRTtNQUNqQ3pDLE1BQU0saUJBQUFDLE1BQUEsQ0FBaUIwQixHQUFHLENBQUU7TUFBRXFNLFlBQVksRUFBRSxDQUFDO01BQzdDaEssVUFBVSxFQUFFLFNBQVM7TUFBRTVELFVBQVUsRUFBRTZOLEtBQUs7TUFBRXZMLEtBQUssRUFBRWYsR0FBRztNQUFFdU0sT0FBTyxFQUFFLE1BQU07TUFDckVwTyxLQUFLLEVBQUU7SUFDVDtFQUNGLENBQUMsQ0FBQyxFQUNGSCxLQUFLLENBQUNDLGFBQWEsQ0FBQ3lGLEdBQUcsRUFBRTtJQUFFOEksT0FBTyxFQUFFLElBQUk7SUFBRUMsR0FBRyxFQUFFLElBQUk7SUFBRUMsT0FBTyxFQUFFLFNBQVRBLE9BQU9BLENBQUE7TUFBQSxPQUFRMUgsT0FBTyxDQUFDLFFBQVEsQ0FBQztJQUFBO0VBQUMsQ0FBQyxFQUFFLFFBQVEsQ0FDbkcsQ0FBQztFQUVEO0VBQ0FoSCxLQUFLLENBQUNDLGFBQWEsQ0FBQ3dGLEdBQUcsRUFBRTtJQUFFdkYsS0FBSyxFQUFFO01BQUVrTyxPQUFPLEVBQUUsQ0FBQztNQUFFek0sT0FBTyxFQUFFLE1BQU07TUFBRXlLLGFBQWEsRUFBRSxRQUFRO01BQUVDLElBQUksRUFBRSxDQUFDO01BQUVDLFNBQVMsRUFBRTtJQUFFO0VBQUUsQ0FBQztFQUNqSDtFQUNBLENBQUE3SCxPQUFBLEdBQUF6RSxLQUFLLEVBQUNDLGFBQWEsQ0FBQXBDLEtBQUEsQ0FBQTRHLE9BQUEsR0FBQyxLQUFLLEVBQUU7SUFDekJ2RSxLQUFLLEVBQUU7TUFDTHlCLE9BQU8sRUFBRSxNQUFNO01BQ2ZnTixtQkFBbUIsRUFBRXBLLGNBQWMsQ0FBQzlDLElBQUksQ0FBQyxHQUFHLENBQUM7TUFDN0NtTixZQUFZLGVBQUF0TyxNQUFBLENBQWUwQixHQUFHLENBQUU7TUFDaENvTSxPQUFPLEVBQUUsV0FBVztNQUNwQjNOLFVBQVUsRUFBRUMsT0FBTztNQUNuQm9DLFFBQVEsRUFBRSxFQUFFO01BQUUrTCxVQUFVLEVBQUUsR0FBRztNQUM3QkMsVUFBVSxFQUFFO0lBQ2Q7RUFDRixDQUFDLEVBQUF4TyxNQUFBLENBQUE3QixrQkFBQSxDQUNJLENBQ0QsQ0FBQyxJQUFJLEVBQU0sTUFBTSxDQUFDLEVBQ2xCLENBQUMsSUFBSSxFQUFNLGdCQUFnQixDQUFDLEVBQzVCLENBQUMsTUFBTSxFQUFFLFdBQVcsQ0FBQyxFQUNyQixDQUFDLE9BQU8sRUFBRSxJQUFJLENBQUMsRUFDZixDQUFDLElBQUksRUFBTSxJQUFJLENBQUMsQ0FDakIsQ0FBQ3NDLEdBQUcsQ0FBQyxVQUFBZ08sS0FBQTtJQUFBLElBQUFDLEtBQUEsR0FBQWhSLGNBQUEsQ0FBQStRLEtBQUE7TUFBRXBMLEtBQUssR0FBQXFMLEtBQUE7TUFBRWxMLEdBQUcsR0FBQWtMLEtBQUE7SUFBQSxPQUNoQmhQLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUN6QjZELEdBQUcsRUFBRUgsS0FBSztNQUNWK0ssT0FBTyxFQUFFNUssR0FBRyxHQUFHO1FBQUEsT0FBTXFKLGVBQWUsQ0FBQ3JKLEdBQUcsQ0FBQztNQUFBLElBQUdtTCxTQUFTO01BQ3JEL08sS0FBSyxFQUFFO1FBQ0xnUCxNQUFNLEVBQUVwTCxHQUFHLEdBQUcsU0FBUyxHQUFHLFNBQVM7UUFDbkNxTCxVQUFVLEVBQUU7TUFDZDtJQUNGLENBQUMsRUFBRXhMLEtBQUssSUFBSUcsR0FBRyxHQUFHc0osUUFBUSxDQUFDdEosR0FBRyxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUM7RUFBQSxDQUN4QyxDQUFDLEVBQ0gsQ0FBQyxFQUVEOUQsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVDLEtBQUssRUFBRTtNQUFFa1AsU0FBUyxFQUFFLE1BQU07TUFBRS9DLElBQUksRUFBRSxDQUFDO01BQUVDLFNBQVMsRUFBRTtJQUFFO0VBQUUsQ0FBQyxFQUNsRjNGLE9BQU8sR0FDSDNHLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUN6QkMsS0FBSyxFQUFFO01BQUVrTyxPQUFPLEVBQUUsV0FBVztNQUFFckwsS0FBSyxFQUFFQyxRQUFRO01BQUVGLFFBQVEsRUFBRTtJQUFHO0VBQy9ELENBQUMsRUFBRSxRQUFRLENBQUMsR0FDWjJLLE1BQU0sQ0FBQ3ZSLE1BQU0sS0FBSyxDQUFDLEdBQ25COEQsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQ3pCQyxLQUFLLEVBQUU7TUFBRWtPLE9BQU8sRUFBRSxXQUFXO01BQUVyTCxLQUFLLEVBQUVDLFFBQVE7TUFBRUYsUUFBUSxFQUFFO0lBQUc7RUFDL0QsQ0FBQyxFQUFFcUQsS0FBSyxDQUFDakssTUFBTSxLQUFLLENBQUMsR0FDZix3Q0FBd0MsWUFBQW9FLE1BQUEsQ0FDcENpSCxNQUFNLHFHQUFrQixDQUFDLEdBQ25Da0csTUFBTSxDQUFDMU0sR0FBRyxDQUFDLFVBQUMvRCxDQUFDLEVBQUs7SUFDaEIsSUFBTXFTLFFBQVEsR0FBR2hLLGNBQWMsS0FBSyxNQUFNLElBQUlySSxDQUFDLENBQUNvTSxFQUFFLEtBQUtuRSxZQUFZO0lBQ25FLE9BQU9qRixLQUFLLENBQUNDLGFBQWEsQ0FBQzZGLEdBQUcsRUFBRTtNQUM5QmhDLEdBQUcsRUFBRTlHLENBQUMsQ0FBQ29NLEVBQUU7TUFDVGtHLEtBQUssRUFBRTtNQUNMO01BQ0EsQ0FBQ25ILGFBQWEsS0FBS25MLENBQUMsQ0FBQ29NLEVBQUUsR0FDbkJwSixLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7UUFBRTZELEdBQUcsRUFBRSxJQUFJO1FBQUU1RCxLQUFLLEVBQUU7VUFBRXlCLE9BQU8sRUFBRSxNQUFNO1VBQUVxTSxHQUFHLEVBQUUsQ0FBQztVQUFFcEwsVUFBVSxFQUFFO1FBQVM7TUFBRSxDQUFDLEVBQ2hHNUMsS0FBSyxDQUFDQyxhQUFhLENBQUMsT0FBTyxFQUFFO1FBQzNCc1AsU0FBUyxFQUFFLElBQUk7UUFDZmhULEtBQUssRUFBRWdNLGdCQUFnQjtRQUN2QjBGLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFFdlQsQ0FBQztVQUFBLE9BQUk4TixtQkFBbUIsQ0FBQzlOLENBQUMsQ0FBQ3dULE1BQU0sQ0FBQzNSLEtBQUssQ0FBQztRQUFBO1FBQ2xEaVQsU0FBUyxFQUFFLFNBQVhBLFNBQVNBLENBQUU5VSxDQUFDLEVBQUk7VUFDZCxJQUFJQSxDQUFDLENBQUNvSixHQUFHLEtBQUssT0FBTyxFQUFFMkYsY0FBYyxDQUFDek0sQ0FBQyxDQUFDO1VBQ3hDLElBQUl0QyxDQUFDLENBQUNvSixHQUFHLEtBQUssUUFBUSxFQUFFMEYsY0FBYyxDQUFDLENBQUM7UUFDMUMsQ0FBQztRQUNEdEosS0FBSyxFQUFFO1VBQ0w0QyxRQUFRLEVBQUUsRUFBRTtVQUFFc0wsT0FBTyxFQUFFLFNBQVM7VUFDaEMvTixNQUFNLGlCQUFBQyxNQUFBLENBQWlCMEIsR0FBRyxDQUFFO1VBQUVxTSxZQUFZLEVBQUUsQ0FBQztVQUM3Q2hLLFVBQVUsRUFBRSxTQUFTO1VBQUU1RCxVQUFVLEVBQUU2TixLQUFLO1VBQUV2TCxLQUFLLEVBQUVmLEdBQUc7VUFDcER1TSxPQUFPLEVBQUUsTUFBTTtVQUFFcE8sS0FBSyxFQUFFO1FBQzFCO01BQ0YsQ0FBQyxDQUFDLEVBQ0ZILEtBQUssQ0FBQ0MsYUFBYSxDQUFDLE1BQU0sRUFBRTtRQUMxQnlPLE9BQU8sRUFBRSxTQUFUQSxPQUFPQSxDQUFBO1VBQUEsT0FBUWpGLGNBQWMsQ0FBQ3pNLENBQUMsQ0FBQztRQUFBO1FBQ2hDeVMsS0FBSyxFQUFFLElBQUk7UUFDWHZQLEtBQUssRUFBRTtVQUFFZ1AsTUFBTSxFQUFFLFNBQVM7VUFBRXBNLFFBQVEsRUFBRSxFQUFFO1VBQUVxTSxVQUFVLEVBQUU7UUFBTztNQUMvRCxDQUFDLEVBQUUsR0FBRyxDQUFDLEVBQ1BuUCxLQUFLLENBQUNDLGFBQWEsQ0FBQyxNQUFNLEVBQUU7UUFDMUJ5TyxPQUFPLEVBQUVsRixjQUFjO1FBQ3ZCaUcsS0FBSyxFQUFFLE9BQU87UUFDZHZQLEtBQUssRUFBRTtVQUFFZ1AsTUFBTSxFQUFFLFNBQVM7VUFBRXBNLFFBQVEsRUFBRSxFQUFFO1VBQUVxTSxVQUFVLEVBQUU7UUFBTztNQUMvRCxDQUFDLEVBQUUsR0FBRyxDQUNSLENBQUMsR0FDRG5QLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtRQUFFNkQsR0FBRyxFQUFFLEdBQUc7UUFBRTVELEtBQUssRUFBRTtVQUFFeUIsT0FBTyxFQUFFLE1BQU07VUFBRWlCLFVBQVUsRUFBRSxRQUFRO1VBQUVvTCxHQUFHLEVBQUUsQ0FBQztVQUFFMEIsUUFBUSxFQUFFLENBQUM7VUFBRUMsUUFBUSxFQUFFLFFBQVE7VUFBRUMsWUFBWSxFQUFFO1FBQUc7TUFBRSxDQUFDLEVBQ2xKNVAsS0FBSyxDQUFDQyxhQUFhLENBQUMsR0FBRyxFQUFFO1FBQ3ZCd1AsS0FBSyxFQUFFelMsQ0FBQyxDQUFDaUMsSUFBSTtRQUNiaUIsS0FBSyxFQUFFO1VBQUV3UCxRQUFRLEVBQUUsQ0FBQztVQUFFQyxRQUFRLEVBQUUsUUFBUTtVQUFFRSxZQUFZLEVBQUUsVUFBVTtVQUFFQyxVQUFVLEVBQUU7UUFBUztNQUMzRixDQUFDLEVBQUU5UyxDQUFDLENBQUNpQyxJQUFJLENBQUMsRUFDVmUsS0FBSyxDQUFDQyxhQUFhLENBQUMsTUFBTSxFQUFFO1FBQzFCeU8sT0FBTyxFQUFFLFNBQVRBLE9BQU9BLENBQUE7VUFBQSxPQUFRbkYsYUFBYSxDQUFDdk0sQ0FBQyxDQUFDO1FBQUE7UUFDL0J5UyxLQUFLLEVBQUUsT0FBTztRQUNkdlAsS0FBSyxFQUFFO1VBQUVnUCxNQUFNLEVBQUUsU0FBUztVQUFFYSxPQUFPLEVBQUUsR0FBRztVQUFFak4sUUFBUSxFQUFFLEVBQUU7VUFBRXFNLFVBQVUsRUFBRSxNQUFNO1VBQUVMLFVBQVUsRUFBRTtRQUFFO01BQzVGLENBQUMsRUFBRSxHQUFHLENBQ1IsQ0FBQyxFQUNIdkssY0FBYyxDQUFDLENBQUMsQ0FBQyxDQUFDO01BQ3BCO01BQ0EsQ0FBQzBJLFdBQVcsQ0FBQ2pRLENBQUMsQ0FBQ2dULGNBQWMsQ0FBQyxFQUFFekwsY0FBYyxDQUFDLENBQUMsQ0FBQyxFQUFFLE1BQU0sQ0FBQztNQUMxRDtNQUNBLElBQUFqRSxNQUFBLENBQUl0RCxDQUFDLENBQUNpVCxTQUFTLENBQUN6TyxPQUFPLENBQUMsQ0FBQyxDQUFDLFlBQVMrQyxjQUFjLENBQUMsQ0FBQyxDQUFDLEVBQUUsTUFBTSxDQUFDO01BQzdEO01BQ0EsQ0FBQ2dDLFNBQVMsQ0FBQ3ZKLENBQUMsQ0FBQ29NLEVBQUUsQ0FBQyxHQUNacEosS0FBSyxDQUFDQyxhQUFhLENBQUNULGNBQWMsRUFBRTtRQUFFc0UsR0FBRyxFQUFFLEdBQUc7UUFBRXBFLElBQUksRUFBRTZHLFNBQVMsQ0FBQ3ZKLENBQUMsQ0FBQ29NLEVBQUU7TUFBRSxDQUFDLENBQUMsR0FDeEVwSixLQUFLLENBQUNDLGFBQWEsQ0FBQzhGLEtBQUssRUFBRTtRQUFFakMsR0FBRyxFQUFFLEdBQUc7UUFBRTNELEtBQUssRUFBRSxHQUFHO1FBQUVDLE1BQU0sRUFBRTtNQUFHLENBQUMsQ0FBQyxFQUNwRW1FLGNBQWMsQ0FBQyxDQUFDLENBQUMsQ0FBQztNQUNsQjtNQUNBLENBQUN2RSxLQUFLLENBQUNDLGFBQWEsQ0FBQytGLFVBQVUsRUFBRTtRQUMvQmxDLEdBQUcsRUFBRSxHQUFHO1FBQ1J1TCxRQUFRLEVBQVJBLFFBQVE7UUFDUmEsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUE7VUFBQSxPQUFRakYsWUFBWSxDQUFDak8sQ0FBQyxDQUFDO1FBQUE7UUFDL0JtVCxNQUFNLEVBQUksU0FBVkEsTUFBTUEsQ0FBQSxFQUFVO1VBQUUvSSxhQUFhLENBQUNwSyxDQUFDLENBQUM7VUFBRWdLLE9BQU8sQ0FBQyxNQUFNLENBQUM7UUFBRSxDQUFDO1FBQ3REb0osTUFBTSxFQUFJLFNBQVZBLE1BQU1BLENBQUE7VUFBQSxPQUFVbkcsVUFBVSxDQUFDak4sQ0FBQyxDQUFDO1FBQUE7UUFDN0JnUSxRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBQTtVQUFBLE9BQVFwRSxnQkFBZ0IsQ0FBQzVMLENBQUMsQ0FBQztRQUFBO01BQ3JDLENBQUMsQ0FBQyxFQUFFdUgsY0FBYyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQ3ZCO01BQ0RyRSxLQUFLLEVBQUU7UUFDTGtPLE9BQU8sRUFBRSxXQUFXO1FBQ3BCM04sVUFBVSxFQUFFNE8sUUFBUSxHQUFHLFNBQVMsR0FBRyxhQUFhO1FBQ2hEVCxZQUFZLGdCQUFBdE8sTUFBQSxDQUFnQkUsS0FBSztNQUNuQztJQUNGLENBQUMsQ0FBQztFQUNKLENBQUMsQ0FDTCxDQUNGLENBQUMsRUFDRG1MLFdBQ0YsQ0FBQztBQUNIOztBQUVBO0FBQ0EsU0FBU1ksUUFBUUEsQ0FBQThELEtBQUEsRUFBMEQ7RUFBQSxJQUFBQyxPQUFBLEVBQUFDLE9BQUE7RUFBQSxJQUF2RC9ELE9BQU8sR0FBQTZELEtBQUEsQ0FBUDdELE9BQU87SUFBRUMsY0FBYyxHQUFBNEQsS0FBQSxDQUFkNUQsY0FBYztJQUFFUixNQUFNLEdBQUFvRSxLQUFBLENBQU5wRSxNQUFNO0lBQUVDLFFBQVEsR0FBQW1FLEtBQUEsQ0FBUm5FLFFBQVE7SUFBRWMsUUFBUSxHQUFBcUQsS0FBQSxDQUFSckQsUUFBUTtFQUNyRSxJQUFBd0QsT0FBQSxHQUFxQnhRLEtBQUs7SUFBbEIyRSxRQUFRLEdBQUE2TCxPQUFBLENBQVI3TCxRQUFRO0VBQ2hCLElBQUE4TCxRQUFBLEdBQXNDbFEsTUFBTTtJQUFwQ2tGLEdBQUcsR0FBQWdMLFFBQUEsQ0FBSGhMLEdBQUc7SUFBRUMsR0FBRyxHQUFBK0ssUUFBQSxDQUFIL0ssR0FBRztJQUFFQyxFQUFFLEdBQUE4SyxRQUFBLENBQUY5SyxFQUFFO0lBQUUrSyxLQUFLLEdBQUFELFFBQUEsQ0FBTEMsS0FBSztJQUFFOUssSUFBSSxHQUFBNkssUUFBQSxDQUFKN0ssSUFBSTtFQUNqQyxJQUFBK0ssUUFBQSxHQUEyRHBRLE1BQU07SUFBekR5QixHQUFHLEdBQUEyTyxRQUFBLENBQUgzTyxHQUFHO0lBQUVnQixRQUFRLEdBQUEyTixRQUFBLENBQVIzTixRQUFRO0lBQUV3QyxRQUFRLEdBQUFtTCxRQUFBLENBQVJuTCxRQUFRO0lBQUU4SSxLQUFLLEdBQUFxQyxRQUFBLENBQUxyQyxLQUFLO0lBQUU1TixPQUFPLEdBQUFpUSxRQUFBLENBQVBqUSxPQUFPO0lBQUVGLEtBQUssR0FBQW1RLFFBQUEsQ0FBTG5RLEtBQUs7RUFFdEQsSUFBQW9RLFdBQUEsR0FBd0JqTSxRQUFRLENBQUM2SCxPQUFPLENBQUN2TixJQUFJLENBQUM7SUFBQTRSLFdBQUEsR0FBQTdTLGNBQUEsQ0FBQTRTLFdBQUE7SUFBdkMzUixJQUFJLEdBQUE0UixXQUFBO0lBQUVDLE9BQU8sR0FBQUQsV0FBQTtFQUNwQixJQUFBRSxXQUFBLEdBQXdCcE0sUUFBUSxDQUFDNkgsT0FBTyxDQUFDeEIsV0FBVyxJQUFJLEVBQUUsQ0FBQztJQUFBZ0csV0FBQSxHQUFBaFQsY0FBQSxDQUFBK1MsV0FBQTtJQUFwREUsSUFBSSxHQUFBRCxXQUFBO0lBQUVFLE9BQU8sR0FBQUYsV0FBQTtFQUNwQixJQUFBRyxXQUFBLEdBQXdCeE0sUUFBUSxDQUFDLElBQUksQ0FBQztJQUFBeU0sV0FBQSxHQUFBcFQsY0FBQSxDQUFBbVQsV0FBQTtJQUEvQjNHLElBQUksR0FBQTRHLFdBQUE7SUFBRUMsT0FBTyxHQUFBRCxXQUFBO0VBQ3BCO0VBQ0EsSUFBQUUsV0FBQSxHQUE4QjNNLFFBQVEsQ0FBQzhILGNBQWMsSUFBSSxFQUFFLENBQUM7SUFBQThFLFdBQUEsR0FBQXZULGNBQUEsQ0FBQXNULFdBQUE7SUFBckRFLE9BQU8sR0FBQUQsV0FBQTtJQUFFRSxVQUFVLEdBQUFGLFdBQUE7RUFDMUIsSUFBQUcsV0FBQSxHQUFrQy9NLFFBQVEsQ0FBQyxFQUFFLENBQUM7SUFBQWdOLFdBQUEsR0FBQTNULGNBQUEsQ0FBQTBULFdBQUE7SUFBdkNFLFNBQVMsR0FBQUQsV0FBQTtJQUFFRSxZQUFZLEdBQUFGLFdBQUE7RUFDOUIsSUFBQUcsV0FBQSxHQUFzQ25OLFFBQVEsQ0FBQyxFQUFFLENBQUM7SUFBQW9OLFdBQUEsR0FBQS9ULGNBQUEsQ0FBQThULFdBQUE7SUFBM0NFLFdBQVcsR0FBQUQsV0FBQTtJQUFFRSxjQUFjLEdBQUFGLFdBQUE7RUFDbEMsSUFBQUcsV0FBQSxHQUE0QnZOLFFBQVEsQ0FBQyxLQUFLLENBQUM7SUFBQXdOLFdBQUEsR0FBQW5VLGNBQUEsQ0FBQWtVLFdBQUE7SUFBcENFLE1BQU0sR0FBQUQsV0FBQTtJQUFFRSxTQUFTLEdBQUFGLFdBQUE7O0VBRXhCO0VBQ0EsU0FBU0csY0FBY0EsQ0FBQ0MsSUFBSSxFQUFFO0lBQzVCLElBQU1DLElBQUksR0FBRyxTQUFQQSxJQUFJQSxDQUFHbFAsQ0FBQztNQUFBLE9BQUlBLENBQUMsQ0FBQ2dLLFdBQVcsQ0FBQyxDQUFDLENBQUNtRixPQUFPLENBQUMsWUFBWSxFQUFFLEVBQUUsQ0FBQztJQUFBO0lBQzNELElBQU1DLFVBQVUsR0FBSSxJQUFJQyxHQUFHLENBQUMsQ0FBQyxPQUFPLEVBQUMsU0FBUyxFQUFDLFVBQVUsRUFBQyxNQUFNLEVBQUMsR0FBRyxFQUFDLFNBQVMsRUFBQyxVQUFVLEVBQUMsSUFBSSxDQUFDLENBQUM7SUFDaEcsSUFBTUMsV0FBVyxHQUFHLElBQUlELEdBQUcsQ0FBQyxDQUFDLFVBQVUsRUFBQyxTQUFTLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxHQUFHLEVBQUMsS0FBSyxFQUFDLFVBQVUsRUFBQyxLQUFLLEVBQUMsVUFBVSxDQUFDLENBQUM7SUFDeEcsSUFBTUUsS0FBSyxHQUFHTixJQUFJLENBQUNPLEtBQUssQ0FBQyxJQUFJLENBQUMsQ0FBQy9SLEdBQUcsQ0FBQyxVQUFBNUUsQ0FBQztNQUFBLE9BQUlBLENBQUMsQ0FBQzROLElBQUksQ0FBQyxDQUFDO0lBQUEsRUFBQyxDQUFDMUksTUFBTSxDQUFDLFVBQUFsRixDQUFDO01BQUEsT0FBSUEsQ0FBQztJQUFBLEVBQUM7SUFDaEUsSUFBSTBXLEtBQUssQ0FBQzNXLE1BQU0sS0FBSyxDQUFDLEVBQUUsT0FBTztNQUFFd0QsSUFBSSxFQUFFLEVBQUU7TUFBRXFULE1BQU0sRUFBRSxFQUFFO01BQUVmLFdBQVcsRUFBRTtJQUFHLENBQUM7SUFDeEUsSUFBTWdCLE1BQU0sR0FBR0gsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMvUixHQUFHLENBQUMsVUFBQWtTLENBQUM7TUFBQSxPQUFJQSxDQUFDLENBQUNSLE9BQU8sQ0FBQyxRQUFRLEVBQUUsRUFBRSxDQUFDLENBQUMxSSxJQUFJLENBQUMsQ0FBQztJQUFBLEVBQUM7SUFDM0UsSUFBTW1KLE1BQU0sR0FBR0YsTUFBTSxDQUFDalMsR0FBRyxDQUFDLFVBQUFrUyxDQUFDO01BQUEsT0FBSVQsSUFBSSxDQUFDUyxDQUFDLENBQUM7SUFBQSxFQUFDO0lBQ3ZDLElBQU1FLE9BQU8sR0FBSUQsTUFBTSxDQUFDRSxTQUFTLENBQUMsVUFBQXRZLENBQUM7TUFBQSxPQUFJNFgsVUFBVSxDQUFDVyxHQUFHLENBQUN2WSxDQUFDLENBQUM7SUFBQSxFQUFDO0lBQ3pELElBQU13WSxRQUFRLEdBQUdKLE1BQU0sQ0FBQ0UsU0FBUyxDQUFDLFVBQUF0WSxDQUFDO01BQUEsT0FBSThYLFdBQVcsQ0FBQ1MsR0FBRyxDQUFDdlksQ0FBQyxDQUFDO0lBQUEsRUFBQztJQUMxRCxJQUFNeVksRUFBRSxHQUFHSixPQUFPLElBQUssQ0FBQyxHQUFHQSxPQUFPLEdBQUksQ0FBQztJQUN2QyxJQUFNSyxFQUFFLEdBQUdGLFFBQVEsSUFBSSxDQUFDLEdBQUdBLFFBQVEsR0FBRyxDQUFDO0lBQ3ZDLElBQU1HLFFBQVEsR0FBR04sT0FBTyxJQUFJLENBQUMsSUFBSUcsUUFBUSxJQUFJLENBQUM7SUFDOUMsSUFBTWpVLElBQUksR0FBRyxFQUFFO0lBQUUsSUFBTTBULE1BQU0sR0FBRyxDQUFDRixLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDMUMsSUFBSWEsUUFBUSxHQUFHLENBQUNDLFFBQVE7TUFBRUMsV0FBVyxHQUFHLEtBQUs7TUFBRUMsVUFBVSxHQUFHLEtBQUs7SUFDakUsS0FBSyxJQUFJM1ksQ0FBQyxHQUFHLENBQUMsRUFBRUEsQ0FBQyxHQUFHMlgsS0FBSyxDQUFDM1csTUFBTSxFQUFFaEIsQ0FBQyxFQUFFLEVBQUU7TUFDckMsSUFBTTRZLElBQUksR0FBR2pCLEtBQUssQ0FBQzNYLENBQUMsQ0FBQyxDQUFDNFgsS0FBSyxDQUFDLEdBQUcsQ0FBQztNQUNoQyxJQUFNblksQ0FBQyxHQUFHb1osVUFBVSxDQUFDRCxJQUFJLENBQUNQLEVBQUUsQ0FBQyxDQUFDO1FBQUVqUSxDQUFDLEdBQUd5USxVQUFVLENBQUNELElBQUksQ0FBQ04sRUFBRSxDQUFDLENBQUM7TUFDeEQsSUFBSVEsS0FBSyxDQUFDclosQ0FBQyxDQUFDLElBQUlxWixLQUFLLENBQUMxUSxDQUFDLENBQUMsRUFBRTtNQUMxQixJQUFJM0ksQ0FBQyxJQUFJK1ksUUFBUSxFQUFFRyxVQUFVLEdBQUcsSUFBSTtNQUNwQyxJQUFJdlEsQ0FBQyxHQUFHLENBQUMsRUFBRXNRLFdBQVcsR0FBRyxJQUFJO01BQzdCdlUsSUFBSSxDQUFDZixJQUFJLENBQUM7UUFBRWlCLE1BQU0sRUFBRTVFLENBQUM7UUFBRTJFLFNBQVMsRUFBRWdFO01BQUUsQ0FBQyxDQUFDO01BQ3RDLElBQUl5UCxNQUFNLENBQUM3VyxNQUFNLElBQUksQ0FBQyxFQUFFNlcsTUFBTSxDQUFDelUsSUFBSSxDQUFDdVUsS0FBSyxDQUFDM1gsQ0FBQyxDQUFDLENBQUM7TUFDN0N3WSxRQUFRLEdBQUcvWSxDQUFDO0lBQ2Q7SUFDQSxJQUFNc1osSUFBSSxHQUFHNVUsSUFBSSxDQUFDbkQsTUFBTSxHQUFHLENBQUMsR0FBRzJFLElBQUksQ0FBQ0MsR0FBRyxDQUFBakQsS0FBQSxDQUFSZ0QsSUFBSSxFQUFBcEMsa0JBQUEsQ0FBUVksSUFBSSxDQUFDMEIsR0FBRyxDQUFDLFVBQUFuRyxDQUFDO01BQUEsT0FBSUEsQ0FBQyxDQUFDMEUsU0FBUztJQUFBLEVBQUMsRUFBQyxHQUFHLENBQUM7SUFDMUUsSUFBTTRVLE9BQU8sR0FBR1QsUUFBUSxNQUFBblQsTUFBQSxDQUFNMFMsTUFBTSxDQUFDTyxFQUFFLENBQUMsU0FBQWpULE1BQUEsQ0FBTTBTLE1BQU0sQ0FBQ1EsRUFBRSxDQUFDLGFBQUFsVCxNQUFBLENBQVNpVCxFQUFFLEdBQUMsQ0FBQyxlQUFBalQsTUFBQSxDQUFPa1QsRUFBRSxHQUFDLENBQUMsc0NBQVU7SUFDMUYsT0FBTztNQUNMOVQsSUFBSSxFQUFFTCxJQUFJO01BQUUwVCxNQUFNLEVBQU5BLE1BQU07TUFDbEJmLFdBQVcsRUFBRSxDQUNYO1FBQUVtQyxFQUFFLEVBQUU5VSxJQUFJLENBQUNuRCxNQUFNLEdBQUcsQ0FBQztRQUFFa1ksR0FBRyx5QkFBQTlULE1BQUEsQ0FBVTRULE9BQU87TUFBRyxDQUFDLEVBQy9DO1FBQUVDLEVBQUUsRUFBRSxDQUFDTixVQUFVO1FBQU1PLEdBQUcsRUFBRTtNQUFVLENBQUMsRUFDdkM7UUFBRUQsRUFBRSxFQUFFLENBQUNQLFdBQVc7UUFBS1EsR0FBRyx1Q0FBQTlULE1BQUEsQ0FBYzJULElBQUksQ0FBQ3pTLE9BQU8sQ0FBQyxDQUFDLENBQUM7TUFBUSxDQUFDLEVBQ2hFO1FBQUUyUyxFQUFFLEVBQUU5VSxJQUFJLENBQUNuRCxNQUFNLEdBQUcsQ0FBQztRQUFFa1ksR0FBRyxvQ0FBQTlULE1BQUEsQ0FBV2pCLElBQUksQ0FBQ25ELE1BQU07TUFBSyxDQUFDLEVBQ3REO1FBQUVpWSxFQUFFLEVBQUUvVSxnQkFBZ0IsQ0FBQ0MsSUFBSSxDQUFDLElBQUksR0FBRztRQUFFK1UsR0FBRyxFQUFFO01BQXdCLENBQUM7SUFFdkUsQ0FBQztFQUNIO0VBRUEsU0FBU0MsZ0JBQWdCQSxDQUFDM1osQ0FBQyxFQUFFO0lBQzNCLElBQU1nQixDQUFDLEdBQUdoQixDQUFDLENBQUN3VCxNQUFNLENBQUNvRyxLQUFLLENBQUMsQ0FBQyxDQUFDO0lBQzNCLElBQUksQ0FBQzVZLENBQUMsRUFBRTtJQUNSMlYsT0FBTyxDQUFDM1YsQ0FBQyxDQUFDO0lBQ1YsSUFBTTZZLE1BQU0sR0FBRyxJQUFJQyxVQUFVLENBQUMsQ0FBQztJQUMvQkQsTUFBTSxDQUFDRSxNQUFNLEdBQUcsVUFBQUMsRUFBRSxFQUFJO01BQ3BCLElBQUFDLGVBQUEsR0FBeUNyQyxjQUFjLENBQUNvQyxFQUFFLENBQUN4RyxNQUFNLENBQUMwRyxNQUFNLENBQUM7UUFBakVsVixJQUFJLEdBQUFpVixlQUFBLENBQUpqVixJQUFJO1FBQUVxVCxNQUFNLEdBQUE0QixlQUFBLENBQU41QixNQUFNO1FBQWVqWCxDQUFDLEdBQUE2WSxlQUFBLENBQWQzQyxXQUFXO01BQ2pDUCxVQUFVLENBQUMvUixJQUFJLENBQUM7TUFDaEJtUyxZQUFZLENBQUNrQixNQUFNLENBQUM7TUFDcEJkLGNBQWMsQ0FBQ25XLENBQUMsQ0FBQztJQUNuQixDQUFDO0lBQ0R5WSxNQUFNLENBQUNNLFVBQVUsQ0FBQ25aLENBQUMsQ0FBQztFQUN0QjtFQUFDLFNBRWNvWixVQUFVQSxDQUFBO0lBQUEsT0FBQUMsV0FBQSxDQUFBbFgsS0FBQSxPQUFBRCxTQUFBO0VBQUEsRUFPekI7RUFBQSxTQUFBbVgsWUFBQTtJQUFBQSxXQUFBLEdBQUFwWCxpQkFBQSxjQUFBYixZQUFBLEdBQUFFLENBQUEsQ0FQQSxTQUFBZ1ksU0FBQTtNQUFBLE9BQUFsWSxZQUFBLEdBQUFDLENBQUEsV0FBQWtZLFNBQUE7UUFBQSxrQkFBQUEsU0FBQSxDQUFBbmEsQ0FBQTtVQUFBO1lBQUEsSUFDT21FLElBQUksQ0FBQzhLLElBQUksQ0FBQyxDQUFDO2NBQUFrTCxTQUFBLENBQUFuYSxDQUFBO2NBQUE7WUFBQTtZQUFJeUYsTUFBTSxDQUFDeUosU0FBUyxDQUFDLGVBQWUsRUFBRSxPQUFPLENBQUM7WUFBQyxPQUFBaUwsU0FBQSxDQUFBbFosQ0FBQTtVQUFBO1lBQy9Ec1csU0FBUyxDQUFDLElBQUksQ0FBQztZQUFDNEMsU0FBQSxDQUFBbmEsQ0FBQTtZQUFBLE9BQ1ZtUixNQUFNLENBQUNoTixJQUFJLENBQUM4SyxJQUFJLENBQUMsQ0FBQyxFQUFFa0gsSUFBSSxDQUFDbEgsSUFBSSxDQUFDLENBQUMsRUFBRVMsSUFBSSxJQUFJLElBQUksQ0FBQztVQUFBO1lBQ3BENkgsU0FBUyxDQUFDLEtBQUssQ0FBQztVQUFDO1lBQUEsT0FBQTRDLFNBQUEsQ0FBQWxaLENBQUE7UUFBQTtNQUFBLEdBQUFpWixRQUFBO0lBQUEsQ0FDbEI7SUFBQSxPQUFBRCxXQUFBLENBQUFsWCxLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUdELElBQU04QixJQUFJLEdBQUc4UixPQUFPO0VBQ3BCLElBQU03USxRQUFRLEdBQUlqQixJQUFJLENBQUN4RCxNQUFNLEdBQUcsQ0FBQyxHQUFHd0QsSUFBSSxDQUFDQSxJQUFJLENBQUN4RCxNQUFNLEdBQUcsQ0FBQyxDQUFDLENBQUNxRCxNQUFNLEdBQUcsSUFBSTtFQUN2RSxJQUFNcUIsUUFBUSxHQUFJbEIsSUFBSSxDQUFDeEQsTUFBTSxHQUFHLENBQUMsR0FBRzJFLElBQUksQ0FBQ0MsR0FBRyxDQUFBakQsS0FBQSxDQUFSZ0QsSUFBSSxFQUFBcEMsa0JBQUEsQ0FBUWlCLElBQUksQ0FBQ3FCLEdBQUcsQ0FBQyxVQUFBbkcsQ0FBQztJQUFBLE9BQUlBLENBQUMsQ0FBQzBFLFNBQVM7RUFBQSxFQUFDLEVBQUMsR0FBRyxJQUFJO0VBQ2xGLElBQU00VixRQUFRLEdBQUl4VixJQUFJLENBQUN4RCxNQUFNLEdBQUcsQ0FBQyxHQUFHd0QsSUFBSSxDQUFDeVYsTUFBTSxDQUFDLFVBQUM3UixDQUFDLEVBQUUxSSxDQUFDO0lBQUEsT0FBSzBJLENBQUMsR0FBRzFJLENBQUMsQ0FBQzBFLFNBQVM7RUFBQSxHQUFFLENBQUMsQ0FBQyxHQUFHSSxJQUFJLENBQUN4RCxNQUFNLEdBQUcsSUFBSTtFQUNsRyxJQUFNa1osU0FBUyxHQUFHMVYsSUFBSSxDQUFDeEQsTUFBTSxHQUFHLENBQUMsR0FBR3dELElBQUksQ0FBQzJCLE1BQU0sQ0FBQyxVQUFBekcsQ0FBQztJQUFBLE9BQUlBLENBQUMsQ0FBQzBFLFNBQVMsS0FBSyxDQUFDO0VBQUEsRUFBQyxDQUFDcEQsTUFBTSxHQUFHd0QsSUFBSSxDQUFDeEQsTUFBTSxHQUFHLEdBQUcsR0FBRyxJQUFJO0VBQ3pHLElBQU1tWixNQUFNLEdBQUcsU0FBVEEsTUFBTUEsQ0FBSS9SLENBQUM7SUFBQSxPQUFLQSxDQUFDLEtBQUssSUFBSSxNQUFBaEQsTUFBQSxDQUFNTyxJQUFJLENBQUMrQyxLQUFLLENBQUNOLENBQUMsQ0FBQyxVQUFBaEQsTUFBQSxDQUFPTyxJQUFJLENBQUMrQyxLQUFLLENBQUNOLENBQUMsR0FBRyxFQUFFLENBQUMsZUFBTyxHQUFHO0VBQUE7RUFDdEYsSUFBTWdTLE1BQU0sR0FBRyxTQUFUQSxNQUFNQSxDQUFJeFosQ0FBQztJQUFBLE9BQUtBLENBQUMsS0FBSyxJQUFJLE1BQUF3RSxNQUFBLENBQU14RSxDQUFDLENBQUMwRixPQUFPLENBQUMsQ0FBQyxDQUFDLGFBQVUsR0FBRztFQUFBO0VBQy9ELElBQU0rVCxNQUFNLEdBQUcsU0FBVEEsTUFBTUEsQ0FBSXpaLENBQUM7SUFBQSxPQUFLQSxDQUFDLEtBQUssSUFBSSxNQUFBd0UsTUFBQSxDQUFNeEUsQ0FBQyxDQUFDMEYsT0FBTyxDQUFDLENBQUMsQ0FBQyxVQUFPLEdBQUc7RUFBQTtFQUU1RCxPQUFPeEIsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVDLEtBQUssRUFBRTtNQUFFeUIsT0FBTyxFQUFFLE1BQU07TUFBRXlLLGFBQWEsRUFBRSxRQUFRO01BQUU0QixHQUFHLEVBQUUsRUFBRTtNQUFFNU4sTUFBTSxFQUFFO0lBQU87RUFBRSxDQUFDO0VBRWhIO0VBQ0FKLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRXlCLE9BQU8sRUFBRSxNQUFNO01BQUVpQixVQUFVLEVBQUUsUUFBUTtNQUFFb0wsR0FBRyxFQUFFO0lBQUc7RUFBRSxDQUFDLEVBQ3RGaE8sS0FBSyxDQUFDQyxhQUFhLENBQUN5RixHQUFHLEVBQUU7SUFBRWdKLE9BQU8sRUFBRXhDO0VBQVMsQ0FBQyxFQUFFLFNBQVMsQ0FBQyxFQUMxRGxNLEtBQUssQ0FBQ0MsYUFBYSxDQUFDMEYsRUFBRSxFQUFFO0lBQ3RCNlAsR0FBRyx5Q0FBQWxWLE1BQUEsQ0FBV2tNLE9BQU8sQ0FBQ3ZOLElBQUk7RUFDNUIsQ0FBQyxFQUFFLFlBQVksQ0FDakIsQ0FBQztFQUVEO0VBQ0FlLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUN6QkMsS0FBSyxFQUFFO01BQUV5QixPQUFPLEVBQUUsTUFBTTtNQUFFZ04sbUJBQW1CLEVBQUUsV0FBVztNQUFFWCxHQUFHLEVBQUUsRUFBRTtNQUFFM0IsSUFBSSxFQUFFLENBQUM7TUFBRUMsU0FBUyxFQUFFO0lBQUU7RUFDN0YsQ0FBQztFQUVDO0VBQ0F0TSxLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7SUFBRUMsS0FBSyxFQUFFO01BQUV5QixPQUFPLEVBQUUsTUFBTTtNQUFFeUssYUFBYSxFQUFFLFFBQVE7TUFBRTRCLEdBQUcsRUFBRTtJQUFHO0VBQUUsQ0FBQztFQUV6RjtFQUNBaE8sS0FBSyxDQUFDQyxhQUFhLENBQUN3RixHQUFHLEVBQUU7SUFBRTlCLEtBQUssRUFBRSxNQUFNO0lBQUV6RCxLQUFLLEVBQUU7TUFBRWtPLE9BQU8sRUFBRTtJQUFHO0VBQUUsQ0FBQyxFQUNoRXBPLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRXlCLE9BQU8sRUFBRSxNQUFNO01BQUV5SyxhQUFhLEVBQUUsUUFBUTtNQUFFNEIsR0FBRyxFQUFFO0lBQUc7RUFBRSxDQUFDLEVBQ3pGaE8sS0FBSyxDQUFDQyxhQUFhLENBQUN5USxLQUFLLEVBQUU7SUFBRS9NLEtBQUssRUFBRSxNQUFNO0lBQUVwSCxLQUFLLEVBQUUwQyxJQUFJO0lBQUVnUCxRQUFRLEVBQUU2QyxPQUFPO0lBQUUzUSxLQUFLLEVBQUU7RUFBTyxDQUFDLENBQUMsRUFDNUZILEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRXlCLE9BQU8sRUFBRSxNQUFNO01BQUV5SyxhQUFhLEVBQUUsUUFBUTtNQUFFNEIsR0FBRyxFQUFFO0lBQUU7RUFBRSxDQUFDLEVBQ3hGaE8sS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVDLEtBQUssRUFBRTtNQUFFNEMsUUFBUSxFQUFFLEVBQUU7TUFBRUMsS0FBSyxFQUFFQztJQUFTO0VBQUUsQ0FBQyxFQUFFLElBQUksQ0FBQyxFQUM5RWhELEtBQUssQ0FBQ0MsYUFBYSxDQUFDLFVBQVUsRUFBRTtJQUM5QjFELEtBQUssRUFBRTBVLElBQUk7SUFDWGhELFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFFdlQsQ0FBQztNQUFBLE9BQUl3VyxPQUFPLENBQUN4VyxDQUFDLENBQUN3VCxNQUFNLENBQUMzUixLQUFLLENBQUM7SUFBQTtJQUN0QzJELEtBQUssRUFBRTtNQUNMQyxLQUFLLEVBQUUsTUFBTTtNQUFFaU8sT0FBTyxFQUFFLFVBQVU7TUFDbEMvTixNQUFNLGVBQUFDLE1BQUEsQ0FBZUMsTUFBTSxDQUFDQyxLQUFLLENBQUU7TUFBRTZOLFlBQVksRUFBRSxDQUFDO01BQ3BEaEssVUFBVSxFQUFFLHlDQUF5QztNQUNyRHZCLFFBQVEsRUFBRSxFQUFFO01BQUVyQyxVQUFVLEVBQUU2TixLQUFLO01BQUV2TCxLQUFLLEVBQUVmLEdBQUc7TUFDM0NzSyxTQUFTLEVBQUUsRUFBRTtNQUFFbUosTUFBTSxFQUFFLFVBQVU7TUFBRWxILE9BQU8sRUFBRSxNQUFNO01BQ2xEbUgsU0FBUyxFQUFFO0lBQ2I7RUFDRixDQUFDLENBQ0gsQ0FDRixDQUNGLENBQUM7RUFFRDtFQUNBMVYsS0FBSyxDQUFDQyxhQUFhLENBQUN3RixHQUFHLEVBQUU7SUFDdkI5QixLQUFLLEVBQUUsK0JBQStCO0lBQUV6RCxLQUFLLEVBQUU7TUFBRWtPLE9BQU8sRUFBRTtJQUFHO0VBQy9ELENBQUMsRUFDQ3BPLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRXlCLE9BQU8sRUFBRSxNQUFNO01BQUVpQixVQUFVLEVBQUUsUUFBUTtNQUFFb0wsR0FBRyxFQUFFO0lBQUc7RUFBRSxDQUFDLEVBQ3RGaE8sS0FBSyxDQUFDQyxhQUFhLENBQUMsT0FBTyxFQUFFO0lBQzNCQyxLQUFLLEVBQUU7TUFDTHlCLE9BQU8sRUFBRSxhQUFhO01BQUVpQixVQUFVLEVBQUUsUUFBUTtNQUFFQyxjQUFjLEVBQUUsUUFBUTtNQUN0RXhDLE1BQU0saUJBQUFDLE1BQUEsQ0FBaUIwQixHQUFHLENBQUU7TUFBRXFNLFlBQVksRUFBRSxDQUFDO01BQzdDRCxPQUFPLEVBQUUsVUFBVTtNQUFFM04sVUFBVSxFQUFFNk4sS0FBSztNQUN0Q3hMLFFBQVEsRUFBRSxFQUFFO01BQUVvTSxNQUFNLEVBQUUsU0FBUztNQUFFN0ssVUFBVSxFQUFFLFNBQVM7TUFBRXlMLFVBQVUsRUFBRTtJQUN0RTtFQUNGLENBQUMsRUFDQyxTQUFTLEVBQ1Q5UCxLQUFLLENBQUNDLGFBQWEsQ0FBQyxPQUFPLEVBQUU7SUFDM0IySyxJQUFJLEVBQUUsTUFBTTtJQUFFK0ssTUFBTSxFQUFFLE1BQU07SUFDNUIxSCxRQUFRLEVBQUVvRyxnQkFBZ0I7SUFDMUJuVSxLQUFLLEVBQUU7TUFBRXlCLE9BQU8sRUFBRTtJQUFPO0VBQzNCLENBQUMsQ0FDSCxDQUFDLEVBQ0QzQixLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7SUFDekJDLEtBQUssRUFBRTtNQUFFNEMsUUFBUSxFQUFFLEVBQUU7TUFBRUMsS0FBSyxFQUFFeUgsSUFBSSxHQUFHeEksR0FBRyxHQUFHd0QsUUFBUTtNQUFFbkIsVUFBVSxFQUFFLFNBQVM7TUFBRXlMLFVBQVUsRUFBRXRGLElBQUksR0FBRyxRQUFRLEdBQUcsUUFBUTtNQUFFb0wsU0FBUyxFQUFFO0lBQVk7RUFDN0ksQ0FBQyxFQUFFcEwsSUFBSSxHQUFHQSxJQUFJLENBQUN2TCxJQUFJLEdBQUcsZUFBZSxDQUN2QyxDQUFDLEVBRUQrUyxXQUFXLENBQUM5VixNQUFNLEdBQUcsQ0FBQyxJQUFJLENBQUFvVSxPQUFBLEdBQUF0USxLQUFLLEVBQUNDLGFBQWEsQ0FBQXBDLEtBQUEsQ0FBQXlTLE9BQUEsR0FBQyxLQUFLLEVBQUU7SUFDbkRwUSxLQUFLLEVBQUU7TUFBRTJWLFNBQVMsRUFBRSxFQUFFO01BQUVsVSxPQUFPLEVBQUUsTUFBTTtNQUFFeUssYUFBYSxFQUFFLFFBQVE7TUFBRTRCLEdBQUcsRUFBRTtJQUFFO0VBQzNFLENBQUMsRUFDQ2hPLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRTRDLFFBQVEsRUFBRSxFQUFFO01BQUUrTCxVQUFVLEVBQUUsR0FBRztNQUFFOUwsS0FBSyxFQUFFQyxRQUFRO01BQUU4UyxZQUFZLEVBQUU7SUFBRTtFQUFFLENBQUMsRUFBRSxTQUFTLENBQUMsRUFBQXhWLE1BQUEsQ0FBQTdCLGtCQUFBLENBQ2xIdVQsV0FBVyxDQUFDalIsR0FBRyxDQUFDLFVBQUFnVixLQUFBO0lBQUEsSUFBRzVCLEVBQUUsR0FBQTRCLEtBQUEsQ0FBRjVCLEVBQUU7TUFBRUMsR0FBRyxHQUFBMkIsS0FBQSxDQUFIM0IsR0FBRztJQUFBLE9BQzNCcFUsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO01BQ3pCNkQsR0FBRyxFQUFFc1EsR0FBRztNQUNSbFUsS0FBSyxFQUFFO1FBQUU0QyxRQUFRLEVBQUUsRUFBRTtRQUFFdUIsVUFBVSxFQUFFLFNBQVM7UUFBRXRCLEtBQUssRUFBRW9SLEVBQUUsR0FBRyxTQUFTLEdBQUc7TUFBVTtJQUNsRixDQUFDLEtBQUE3VCxNQUFBLENBQUs2VCxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsT0FBQTdULE1BQUEsQ0FBSThULEdBQUcsQ0FBRSxDQUFDO0VBQUEsQ0FDaEMsQ0FBQyxFQUNILENBQ0YsQ0FBQyxFQUVEcFUsS0FBSyxDQUFDQyxhQUFhLENBQUMyRixJQUFJLEVBQUUsSUFBSSxFQUFFLDRCQUE0QixDQUFDLEVBRTdENUYsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVDLEtBQUssRUFBRTtNQUFFbU0sSUFBSSxFQUFFO0lBQUU7RUFBRSxDQUFDLENBQUM7RUFFbEQ7RUFDQXJNLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRXlCLE9BQU8sRUFBRSxNQUFNO01BQUVxTSxHQUFHLEVBQUUsRUFBRTtNQUFFbkwsY0FBYyxFQUFFO0lBQVc7RUFBRSxDQUFDLEVBQzVGN0MsS0FBSyxDQUFDQyxhQUFhLENBQUN5RixHQUFHLEVBQUU7SUFBRXNRLE1BQU0sRUFBRSxJQUFJO0lBQUV0SCxPQUFPLEVBQUUxQjtFQUFTLENBQUMsRUFBRSxJQUFJLENBQUMsRUFDbkVoTixLQUFLLENBQUNDLGFBQWEsQ0FBQ3lGLEdBQUcsRUFBRTtJQUFFZ0osT0FBTyxFQUFFeEM7RUFBUyxDQUFDLEVBQUUsT0FBTyxDQUFDLEVBQ3hEbE0sS0FBSyxDQUFDQyxhQUFhLENBQUN5RixHQUFHLEVBQUU7SUFBRThJLE9BQU8sRUFBRSxJQUFJO0lBQUVDLEdBQUcsRUFBRSxJQUFJO0lBQUVDLE9BQU8sRUFBRW9HLFVBQVU7SUFBRW1CLFFBQVEsRUFBRTdEO0VBQU8sQ0FBQyxFQUMxRkEsTUFBTSxHQUFHLE1BQU0sR0FBRyxJQUNwQixDQUNGLENBQ0YsQ0FBQztFQUVEO0VBQ0FwUyxLQUFLLENBQUNDLGFBQWEsQ0FBQ3dGLEdBQUcsRUFBRTtJQUN2QjlCLEtBQUssRUFBRSxPQUFPO0lBQ2R6RCxLQUFLLEVBQUU7TUFBRWtPLE9BQU8sRUFBRSxFQUFFO01BQUU4SCxVQUFVLEVBQUUsRUFBRTtNQUFFdlUsT0FBTyxFQUFFLE1BQU07TUFBRXlLLGFBQWEsRUFBRSxRQUFRO01BQUU0QixHQUFHLEVBQUU7SUFBRztFQUMxRixDQUFDLEVBQ0NoTyxLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7SUFBRUMsS0FBSyxFQUFFO01BQUV5QixPQUFPLEVBQUUsTUFBTTtNQUFFeUssYUFBYSxFQUFFLFFBQVE7TUFBRTRCLEdBQUcsRUFBRTtJQUFFO0VBQUUsQ0FBQyxFQUN4RmhPLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRTRDLFFBQVEsRUFBRSxFQUFFO01BQUVDLEtBQUssRUFBRUM7SUFBUztFQUFFLENBQUMsRUFDckV3SCxJQUFJLEdBQUcsZUFBZSxHQUFHLGVBQzNCLENBQUMsRUFDRHhLLEtBQUssQ0FBQ0MsYUFBYSxDQUFDZ0MsYUFBYSxFQUFFO0lBQUV2QyxJQUFJLEVBQUU4UixPQUFPO0lBQUVyUixLQUFLLEVBQUUsTUFBTTtJQUFFQyxNQUFNLEVBQUU7RUFBSSxDQUFDLENBQ2xGLENBQUMsRUFDRCxDQUFBbVEsT0FBQSxHQUFBdlEsS0FBSyxFQUFDQyxhQUFhLENBQUFwQyxLQUFBLENBQUEwUyxPQUFBLEdBQUMsS0FBSyxFQUFFO0lBQ3pCclEsS0FBSyxFQUFFO01BQ0x5QixPQUFPLEVBQUUsTUFBTTtNQUFFZ04sbUJBQW1CLEVBQUUsZ0JBQWdCO01BQUVYLEdBQUcsRUFBRSxFQUFFO01BQy9EbUksU0FBUyxnQkFBQTdWLE1BQUEsQ0FBZ0JFLEtBQUssQ0FBRTtNQUFFMFYsVUFBVSxFQUFFO0lBQ2hEO0VBQ0YsQ0FBQyxFQUFBNVYsTUFBQSxDQUFBN0Isa0JBQUEsQ0FDSSxDQUNELENBQUMsS0FBSyxFQUFJNFcsTUFBTSxDQUFDMVUsUUFBUSxDQUFDLENBQUMsRUFDM0IsQ0FBQyxNQUFNLEVBQUUyVSxNQUFNLENBQUMxVSxRQUFRLENBQUMsQ0FBQyxFQUMxQixDQUFDLE1BQU0sRUFBRTBVLE1BQU0sQ0FBQ0osUUFBUSxDQUFDLENBQUMsRUFDMUIsQ0FBQyxNQUFNLEVBQUVLLE1BQU0sQ0FBQ0gsU0FBUyxDQUFDLENBQUMsQ0FDNUIsQ0FBQ3JVLEdBQUcsQ0FBQyxVQUFBcVYsS0FBQTtJQUFBLElBQUFDLEtBQUEsR0FBQXJZLGNBQUEsQ0FBQW9ZLEtBQUE7TUFBRXpTLEtBQUssR0FBQTBTLEtBQUE7TUFBRUMsR0FBRyxHQUFBRCxLQUFBO0lBQUEsT0FDaEJyVyxLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7TUFBRTZELEdBQUcsRUFBRUgsS0FBSztNQUFFekQsS0FBSyxFQUFFO1FBQUV5QixPQUFPLEVBQUUsTUFBTTtRQUFFeUssYUFBYSxFQUFFLFFBQVE7UUFBRTRCLEdBQUcsRUFBRTtNQUFFO0lBQUUsQ0FBQyxFQUNwR2hPLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUFFQyxLQUFLLEVBQUU7UUFBRTRDLFFBQVEsRUFBRSxFQUFFO1FBQUVDLEtBQUssRUFBRUM7TUFBUztJQUFFLENBQUMsRUFBRVcsS0FBSyxDQUFDLEVBQy9FM0QsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO01BQUVDLEtBQUssRUFBRTtRQUFFNEMsUUFBUSxFQUFFLEVBQUU7UUFBRStMLFVBQVUsRUFBRSxHQUFHO1FBQUV4SyxVQUFVLEVBQUU7TUFBVTtJQUFFLENBQUMsRUFBRWlTLEdBQUcsQ0FDckcsQ0FBQztFQUFBLENBQ0gsQ0FBQyxFQUNILENBQUMsRUFDRDFFLFNBQVMsQ0FBQzFWLE1BQU0sR0FBRyxDQUFDLElBQUk4RCxLQUFLLENBQUNDLGFBQWEsQ0FBQ3dGLEdBQUcsRUFBRTtJQUFFOUIsS0FBSyxFQUFFLGdCQUFnQjtJQUFFekQsS0FBSyxFQUFFO01BQUVrTyxPQUFPLEVBQUU7SUFBRztFQUFFLENBQUMsRUFDbEdwTyxLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7SUFBRUMsS0FBSyxFQUFFO01BQUVtRSxVQUFVLEVBQUUsU0FBUztNQUFFdkIsUUFBUSxFQUFFLEVBQUU7TUFBRXlULFVBQVUsRUFBRSxHQUFHO01BQUV4VCxLQUFLLEVBQUVDO0lBQVM7RUFBRSxDQUFDLEVBQzdHNE8sU0FBUyxDQUFDN1EsR0FBRyxDQUFDLFVBQUN5VixJQUFJLEVBQUV0YixDQUFDO0lBQUEsT0FDcEI4RSxLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7TUFBRTZELEdBQUcsRUFBRTVJLENBQUM7TUFBRWdGLEtBQUssRUFBRWhGLENBQUMsS0FBSyxDQUFDLEdBQUc7UUFBRTZILEtBQUssRUFBRWYsR0FBRztRQUFFNk0sVUFBVSxFQUFFO01BQUksQ0FBQyxHQUFHLENBQUM7SUFBRSxDQUFDLEVBQUUySCxJQUFJLENBQUM7RUFBQSxDQUNyRyxDQUFDLEVBQ0RoRixPQUFPLENBQUN0VixNQUFNLEdBQUcsQ0FBQyxJQUFJOEQsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVDLEtBQUssRUFBRTtNQUFFNkMsS0FBSyxFQUFFeUM7SUFBUztFQUFFLENBQUMsYUFBQWxGLE1BQUEsQ0FBUWtSLE9BQU8sQ0FBQ3RWLE1BQU0sR0FBRyxDQUFDLHdCQUFNLENBQ2pILENBQ0YsQ0FDRixDQUNGLENBQ0YsQ0FBQztBQUNIO0FBRUEsU0FBUzhQLFVBQVVBLENBQUF5SyxLQUFBLEVBQXVCO0VBQUEsSUFBQUMsT0FBQSxFQUFBQyxPQUFBO0VBQUEsSUFBcEIxSyxNQUFNLEdBQUF3SyxLQUFBLENBQU54SyxNQUFNO0lBQUVDLFFBQVEsR0FBQXVLLEtBQUEsQ0FBUnZLLFFBQVE7RUFDcEMsSUFBQTBLLE9BQUEsR0FBaUM1VyxLQUFLO0lBQTlCMkUsUUFBUSxHQUFBaVMsT0FBQSxDQUFSalMsUUFBUTtJQUFFRSxVQUFVLEdBQUErUixPQUFBLENBQVYvUixVQUFVO0VBQzVCLElBQUFnUyxZQUFBLEdBQXFCaFMsVUFBVSxDQUFDdEUsTUFBTSxDQUFDd0UsVUFBVSxDQUFDO0lBQTFDQyxRQUFRLEdBQUE2UixZQUFBLENBQVI3UixRQUFRO0VBQ2hCLElBQUE4UixRQUFBLEdBQXNDdlcsTUFBTTtJQUFwQ2tGLEdBQUcsR0FBQXFSLFFBQUEsQ0FBSHJSLEdBQUc7SUFBRUMsR0FBRyxHQUFBb1IsUUFBQSxDQUFIcFIsR0FBRztJQUFFQyxFQUFFLEdBQUFtUixRQUFBLENBQUZuUixFQUFFO0lBQUUrSyxLQUFLLEdBQUFvRyxRQUFBLENBQUxwRyxLQUFLO0lBQUU5SyxJQUFJLEdBQUFrUixRQUFBLENBQUpsUixJQUFJO0VBRWpDLElBQUFtUixXQUFBLEdBQXdCcFMsUUFBUSxDQUFDLEVBQUUsQ0FBQztJQUFBcVMsV0FBQSxHQUFBaFosY0FBQSxDQUFBK1ksV0FBQTtJQUE3QjlYLElBQUksR0FBQStYLFdBQUE7SUFBRWxHLE9BQU8sR0FBQWtHLFdBQUE7RUFDcEIsSUFBQUMsV0FBQSxHQUF3QnRTLFFBQVEsQ0FBQyxFQUFFLENBQUM7SUFBQXVTLFdBQUEsR0FBQWxaLGNBQUEsQ0FBQWlaLFdBQUE7SUFBN0JoRyxJQUFJLEdBQUFpRyxXQUFBO0lBQUVoRyxPQUFPLEdBQUFnRyxXQUFBO0VBQ3BCLElBQUFDLFdBQUEsR0FBd0J4UyxRQUFRLENBQUMsSUFBSSxDQUFDO0lBQUF5UyxXQUFBLEdBQUFwWixjQUFBLENBQUFtWixXQUFBO0lBQS9CM00sSUFBSSxHQUFBNE0sV0FBQTtJQUFFL0YsT0FBTyxHQUFBK0YsV0FBQTtFQUNwQixJQUFBQyxXQUFBLEdBQThCMVMsUUFBUSxDQUFDLEVBQUUsQ0FBQztJQUFBMlMsV0FBQSxHQUFBdFosY0FBQSxDQUFBcVosV0FBQTtJQUFuQzdGLE9BQU8sR0FBQThGLFdBQUE7SUFBRTdGLFVBQVUsR0FBQTZGLFdBQUE7RUFDMUIsSUFBQUMsV0FBQSxHQUFrQzVTLFFBQVEsQ0FBQyxFQUFFLENBQUM7SUFBQTZTLFdBQUEsR0FBQXhaLGNBQUEsQ0FBQXVaLFdBQUE7SUFBdkMzRixTQUFTLEdBQUE0RixXQUFBO0lBQUUzRixZQUFZLEdBQUEyRixXQUFBO0VBQzlCLElBQUFDLFdBQUEsR0FBc0M5UyxRQUFRLENBQUMsRUFBRSxDQUFDO0lBQUErUyxXQUFBLEdBQUExWixjQUFBLENBQUF5WixXQUFBO0lBQTNDekYsV0FBVyxHQUFBMEYsV0FBQTtJQUFFekYsY0FBYyxHQUFBeUYsV0FBQTtFQUNsQyxJQUFBQyxXQUFBLEdBQWtDaFQsUUFBUSxDQUFDLEtBQUssQ0FBQztJQUFBaVQsV0FBQSxHQUFBNVosY0FBQSxDQUFBMlosV0FBQTtJQUExQ0UsU0FBUyxHQUFBRCxXQUFBO0lBQUVFLFlBQVksR0FBQUYsV0FBQTtFQUU5QixTQUFTRyxhQUFhQSxDQUFDL0UsTUFBTSxFQUFFO0lBQUEsSUFBQWdGLGlCQUFBLEVBQUFDLGtCQUFBO0lBQzdCO0lBQ0EsSUFBTXpGLElBQUksR0FBRyxTQUFQQSxJQUFJQSxDQUFHbFAsQ0FBQztNQUFBLE9BQUlBLENBQUMsQ0FBQ2dLLFdBQVcsQ0FBQyxDQUFDLENBQUNtRixPQUFPLENBQUMsWUFBWSxFQUFFLEVBQUUsQ0FBQztJQUFBO0lBQzNELElBQU1DLFVBQVUsR0FBSSxJQUFJQyxHQUFHLENBQUMsQ0FBQyxPQUFPLEVBQUMsU0FBUyxFQUFDLFVBQVUsRUFBQyxNQUFNLEVBQUMsR0FBRyxFQUFDLFNBQVMsRUFBQyxVQUFVLEVBQUMsSUFBSSxDQUFDLENBQUM7SUFDaEcsSUFBTUMsV0FBVyxHQUFHLElBQUlELEdBQUcsQ0FBQyxDQUFDLFVBQVUsRUFBQyxTQUFTLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxHQUFHLEVBQUMsS0FBSyxFQUFDLFVBQVUsRUFBQyxLQUFLLEVBQUMsVUFBVSxDQUFDLENBQUM7SUFDeEcsSUFBTU8sTUFBTSxHQUFHRixNQUFNLENBQUNqUyxHQUFHLENBQUMsVUFBQWtTLENBQUM7TUFBQSxPQUFJVCxJQUFJLENBQUNTLENBQUMsQ0FBQztJQUFBLEVBQUM7SUFDdkMsSUFBTUUsT0FBTyxJQUFBNkUsaUJBQUEsR0FBSTlFLE1BQU0sQ0FBQ0UsU0FBUyxDQUFDLFVBQUF0WSxDQUFDO01BQUEsT0FBSTRYLFVBQVUsQ0FBQ1csR0FBRyxDQUFDdlksQ0FBQyxDQUFDO0lBQUEsRUFBQyxjQUFBa2QsaUJBQUEsY0FBQUEsaUJBQUEsR0FBSyxDQUFDLENBQUM7SUFDaEUsSUFBTTFFLFFBQVEsSUFBQTJFLGtCQUFBLEdBQUcvRSxNQUFNLENBQUNFLFNBQVMsQ0FBQyxVQUFBdFksQ0FBQztNQUFBLE9BQUk4WCxXQUFXLENBQUNTLEdBQUcsQ0FBQ3ZZLENBQUMsQ0FBQztJQUFBLEVBQUMsY0FBQW1kLGtCQUFBLGNBQUFBLGtCQUFBLEdBQUksQ0FBQyxDQUFDO0lBQ2hFO0lBQ0EsT0FBTztNQUNMOUUsT0FBTyxFQUFHQSxPQUFPLElBQUssQ0FBQyxHQUFHQSxPQUFPLEdBQUksQ0FBQztNQUN0Q0csUUFBUSxFQUFFQSxRQUFRLElBQUksQ0FBQyxHQUFHQSxRQUFRLEdBQUcsQ0FBQztNQUN0Q0csUUFBUSxFQUFFTixPQUFPLElBQUksQ0FBQyxJQUFJRyxRQUFRLElBQUk7SUFDeEMsQ0FBQztFQUNIO0VBRUEsU0FBU2hCLGNBQWNBLENBQUNDLElBQUksRUFBRTtJQUM1QixJQUFNTSxLQUFLLEdBQUdOLElBQUksQ0FBQ08sS0FBSyxDQUFDLElBQUksQ0FBQyxDQUFDL1IsR0FBRyxDQUFDLFVBQUE1RSxDQUFDO01BQUEsT0FBSUEsQ0FBQyxDQUFDNE4sSUFBSSxDQUFDLENBQUM7SUFBQSxFQUFDLENBQUMxSSxNQUFNLENBQUMsVUFBQWxGLENBQUM7TUFBQSxPQUFJQSxDQUFDO0lBQUEsRUFBQztJQUNoRSxJQUFJMFcsS0FBSyxDQUFDM1csTUFBTSxLQUFLLENBQUMsRUFBRSxPQUFPO01BQUV3RCxJQUFJLEVBQUUsRUFBRTtNQUFFcVQsTUFBTSxFQUFFLEVBQUU7TUFBRWYsV0FBVyxFQUFFO0lBQUcsQ0FBQztJQUV4RSxJQUFNZ0IsTUFBTSxHQUFHSCxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUNDLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQy9SLEdBQUcsQ0FBQyxVQUFBa1MsQ0FBQztNQUFBLE9BQUlBLENBQUMsQ0FBQ1IsT0FBTyxDQUFDLFFBQVEsRUFBRSxFQUFFLENBQUMsQ0FBQzFJLElBQUksQ0FBQyxDQUFDO0lBQUEsRUFBQztJQUMzRSxJQUFBbU8sY0FBQSxHQUF3Q0gsYUFBYSxDQUFDL0UsTUFBTSxDQUFDO01BQXJERyxPQUFPLEdBQUErRSxjQUFBLENBQVAvRSxPQUFPO01BQUVHLFFBQVEsR0FBQTRFLGNBQUEsQ0FBUjVFLFFBQVE7TUFBRUcsUUFBUSxHQUFBeUUsY0FBQSxDQUFSekUsUUFBUTtJQUVuQyxJQUFNcFUsSUFBSSxHQUFHLEVBQUU7SUFDZixJQUFNMFQsTUFBTSxHQUFHLENBQUNGLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUN6QixJQUFJYSxRQUFRLEdBQUcsQ0FBQ0MsUUFBUTtJQUN4QixJQUFJQyxXQUFXLEdBQUcsS0FBSztJQUN2QixJQUFJQyxVQUFVLEdBQUcsS0FBSztJQUV0QixLQUFLLElBQUkzWSxDQUFDLEdBQUcsQ0FBQyxFQUFFQSxDQUFDLEdBQUcyWCxLQUFLLENBQUMzVyxNQUFNLEVBQUVoQixDQUFDLEVBQUUsRUFBRTtNQUNyQyxJQUFNNFksSUFBSSxHQUFHakIsS0FBSyxDQUFDM1gsQ0FBQyxDQUFDLENBQUM0WCxLQUFLLENBQUMsR0FBRyxDQUFDO01BQ2hDLElBQU1uWSxDQUFDLEdBQUdvWixVQUFVLENBQUNELElBQUksQ0FBQ1gsT0FBTyxDQUFDLENBQUM7TUFDbkMsSUFBTTdQLENBQUMsR0FBR3lRLFVBQVUsQ0FBQ0QsSUFBSSxDQUFDUixRQUFRLENBQUMsQ0FBQztNQUNwQyxJQUFJVSxLQUFLLENBQUNyWixDQUFDLENBQUMsSUFBSXFaLEtBQUssQ0FBQzFRLENBQUMsQ0FBQyxFQUFFO01BQzFCLElBQUkzSSxDQUFDLElBQUkrWSxRQUFRLEVBQUVHLFVBQVUsR0FBRyxJQUFJO01BQ3BDLElBQUl2USxDQUFDLEdBQUcsQ0FBQyxFQUFFc1EsV0FBVyxHQUFHLElBQUk7TUFDN0J2VSxJQUFJLENBQUNmLElBQUksQ0FBQztRQUFFaUIsTUFBTSxFQUFFNUUsQ0FBQztRQUFFMkUsU0FBUyxFQUFFZ0U7TUFBRSxDQUFDLENBQUM7TUFDdEMsSUFBSXlQLE1BQU0sQ0FBQzdXLE1BQU0sSUFBSSxDQUFDLEVBQUU2VyxNQUFNLENBQUN6VSxJQUFJLENBQUN1VSxLQUFLLENBQUMzWCxDQUFDLENBQUMsQ0FBQztNQUM3Q3dZLFFBQVEsR0FBRy9ZLENBQUM7SUFDZDtJQUVBLElBQU1zWixJQUFJLEdBQUc1VSxJQUFJLENBQUNuRCxNQUFNLEdBQUcsQ0FBQyxHQUFHMkUsSUFBSSxDQUFDQyxHQUFHLENBQUFqRCxLQUFBLENBQVJnRCxJQUFJLEVBQUFwQyxrQkFBQSxDQUFRWSxJQUFJLENBQUMwQixHQUFHLENBQUMsVUFBQW5HLENBQUM7TUFBQSxPQUFJQSxDQUFDLENBQUMwRSxTQUFTO0lBQUEsRUFBQyxFQUFDLEdBQUcsQ0FBQztJQUMxRSxJQUFNNFUsT0FBTyxHQUFHVCxRQUFRLE1BQUFuVCxNQUFBLENBQ2pCMFMsTUFBTSxDQUFDRyxPQUFPLENBQUMsU0FBQTdTLE1BQUEsQ0FBTTBTLE1BQU0sQ0FBQ00sUUFBUSxDQUFDLGFBQUFoVCxNQUFBLENBQ3BDNlMsT0FBTyxHQUFHLENBQUMsZUFBQTdTLE1BQUEsQ0FBT2dULFFBQVEsR0FBRyxDQUFDLHNDQUFVO0lBQ2hELElBQU02RSxPQUFPLEdBQUcsQ0FDZDtNQUFFaEUsRUFBRSxFQUFFOVUsSUFBSSxDQUFDbkQsTUFBTSxHQUFHLENBQUM7TUFBRWtZLEdBQUcseUJBQUE5VCxNQUFBLENBQVU0VCxPQUFPO0lBQUcsQ0FBQyxFQUMvQztNQUFFQyxFQUFFLEVBQUUsQ0FBQ04sVUFBVTtNQUFFTyxHQUFHLEVBQUU7SUFBVSxDQUFDLEVBQ25DO01BQUVELEVBQUUsRUFBRSxDQUFDUCxXQUFXO01BQUVRLEdBQUcsdUNBQUE5VCxNQUFBLENBQWMyVCxJQUFJLENBQUN6UyxPQUFPLENBQUMsQ0FBQyxDQUFDO0lBQVEsQ0FBQyxFQUM3RDtNQUFFMlMsRUFBRSxFQUFFOVUsSUFBSSxDQUFDbkQsTUFBTSxHQUFHLENBQUM7TUFBRWtZLEdBQUcsb0NBQUE5VCxNQUFBLENBQVdqQixJQUFJLENBQUNuRCxNQUFNO0lBQUssQ0FBQyxFQUN0RDtNQUFFaVksRUFBRSxFQUFFL1UsZ0JBQWdCLENBQUNDLElBQUksQ0FBQyxJQUFJLEdBQUc7TUFBRStVLEdBQUcsRUFBRTtJQUF3QixDQUFDLENBQ3BFO0lBRUQsT0FBTztNQUFFMVUsSUFBSSxFQUFFTCxJQUFJO01BQUUwVCxNQUFNLEVBQU5BLE1BQU07TUFBRWYsV0FBVyxFQUFFbUc7SUFBUSxDQUFDO0VBQ3JEO0VBRUEsU0FBUzlELGdCQUFnQkEsQ0FBQzNaLENBQUMsRUFBRTtJQUMzQixJQUFNZ0IsQ0FBQyxHQUFHaEIsQ0FBQyxDQUFDd1QsTUFBTSxDQUFDb0csS0FBSyxDQUFDLENBQUMsQ0FBQztJQUMzQixJQUFJLENBQUM1WSxDQUFDLEVBQUU7SUFDUjJWLE9BQU8sQ0FBQzNWLENBQUMsQ0FBQztJQUNWLElBQUksQ0FBQ3VELElBQUksQ0FBQzhLLElBQUksQ0FBQyxDQUFDLEVBQUU7TUFDaEIsSUFBTXFPLElBQUksR0FBRzFjLENBQUMsQ0FBQ3VELElBQUksQ0FBQ3dULE9BQU8sQ0FBQyxVQUFVLEVBQUUsRUFBRSxDQUFDO01BQzNDM0IsT0FBTyxDQUFDc0gsSUFBSSxDQUFDO0lBQ2Y7SUFDQSxJQUFNN0QsTUFBTSxHQUFHLElBQUlDLFVBQVUsQ0FBQyxDQUFDO0lBQy9CRCxNQUFNLENBQUNFLE1BQU0sR0FBRyxVQUFBQyxFQUFFLEVBQUk7TUFDcEIsSUFBQTJELGdCQUFBLEdBQXlDL0YsY0FBYyxDQUFDb0MsRUFBRSxDQUFDeEcsTUFBTSxDQUFDMEcsTUFBTSxDQUFDO1FBQWpFbFYsSUFBSSxHQUFBMlksZ0JBQUEsQ0FBSjNZLElBQUk7UUFBRXFULE1BQU0sR0FBQXNGLGdCQUFBLENBQU50RixNQUFNO1FBQWVqWCxDQUFDLEdBQUF1YyxnQkFBQSxDQUFkckcsV0FBVztNQUNqQ1AsVUFBVSxDQUFDL1IsSUFBSSxDQUFDO01BQ2hCbVMsWUFBWSxDQUFDa0IsTUFBTSxDQUFDO01BQ3BCZCxjQUFjLENBQUNuVyxDQUFDLENBQUM7SUFDbkIsQ0FBQztJQUNEeVksTUFBTSxDQUFDTSxVQUFVLENBQUNuWixDQUFDLENBQUM7RUFDdEI7RUFBQyxTQUVjNGMsWUFBWUEsQ0FBQTtJQUFBLE9BQUFDLGFBQUEsQ0FBQTFhLEtBQUEsT0FBQUQsU0FBQTtFQUFBLEVBYTNCO0VBQUEsU0FBQTJhLGNBQUE7SUFBQUEsYUFBQSxHQUFBNWEsaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBYkEsU0FBQXdiLFNBQUE7TUFBQSxJQUFBL04sRUFBQSxFQUFBN1AsQ0FBQTtNQUFBLE9BQUFrQyxZQUFBLEdBQUFDLENBQUEsV0FBQTBiLFNBQUE7UUFBQSxrQkFBQUEsU0FBQSxDQUFBM2QsQ0FBQTtVQUFBO1lBQUEsSUFDT21FLElBQUksQ0FBQzhLLElBQUksQ0FBQyxDQUFDO2NBQUEwTyxTQUFBLENBQUEzZCxDQUFBO2NBQUE7WUFBQTtZQUFJeUYsTUFBTSxDQUFDeUosU0FBUyxDQUFDLGVBQWUsRUFBRSxPQUFPLENBQUM7WUFBQyxPQUFBeU8sU0FBQSxDQUFBMWMsQ0FBQTtVQUFBO1lBQUEsSUFDMUR5TyxJQUFJO2NBQUFpTyxTQUFBLENBQUEzZCxDQUFBO2NBQUE7WUFBQTtZQUFJeUYsTUFBTSxDQUFDeUosU0FBUyxDQUFDLG1CQUFtQixFQUFFLE9BQU8sQ0FBQztZQUFDLE9BQUF5TyxTQUFBLENBQUExYyxDQUFBO1VBQUE7WUFDNUQrYixZQUFZLENBQUMsSUFBSSxDQUFDO1lBQ1pyTixFQUFFLEdBQUcsSUFBSUssUUFBUSxDQUFDLENBQUM7WUFDekJMLEVBQUUsQ0FBQ00sTUFBTSxDQUFDLE1BQU0sRUFBRVAsSUFBSSxDQUFDO1lBQ3ZCQyxFQUFFLENBQUNNLE1BQU0sQ0FBQyxNQUFNLEVBQUU5TCxJQUFJLENBQUM4SyxJQUFJLENBQUMsQ0FBQyxDQUFDO1lBQzlCVSxFQUFFLENBQUNNLE1BQU0sQ0FBQyxhQUFhLEVBQUVrRyxJQUFJLENBQUNsSCxJQUFJLENBQUMsQ0FBQyxDQUFDO1lBQUMwTyxTQUFBLENBQUEzZCxDQUFBO1lBQUEsT0FDdEJrSyxRQUFRLENBQUMsTUFBTSxFQUFFLHNCQUFzQixFQUFFeUYsRUFBRSxFQUFFLElBQUksQ0FBQztVQUFBO1lBQTVEN1AsQ0FBQyxHQUFBNmQsU0FBQSxDQUFBM2MsQ0FBQTtZQUNQZ2MsWUFBWSxDQUFDLEtBQUssQ0FBQztZQUNuQixJQUFJbGQsQ0FBQyxFQUFFO2NBQUUyRixNQUFNLENBQUN5SixTQUFTLFVBQUExSixNQUFBLENBQUsxRixDQUFDLENBQUNxRSxJQUFJLHVEQUFZLFNBQVMsQ0FBQztjQUFFZ04sTUFBTSxDQUFDLENBQUM7WUFBRTtVQUFDO1lBQUEsT0FBQXdNLFNBQUEsQ0FBQTFjLENBQUE7UUFBQTtNQUFBLEdBQUF5YyxRQUFBO0lBQUEsQ0FDeEU7SUFBQSxPQUFBRCxhQUFBLENBQUExYSxLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUdELElBQU0rQyxRQUFRLEdBQUc2USxPQUFPLENBQUN0VixNQUFNLEdBQUcsQ0FBQyxHQUFHc1YsT0FBTyxDQUFDQSxPQUFPLENBQUN0VixNQUFNLEdBQUcsQ0FBQyxDQUFDLENBQUNxRCxNQUFNLEdBQUcsSUFBSTtFQUMvRSxJQUFNcUIsUUFBUSxHQUFHNFEsT0FBTyxDQUFDdFYsTUFBTSxHQUFHLENBQUMsR0FBRzJFLElBQUksQ0FBQ0MsR0FBRyxDQUFBakQsS0FBQSxDQUFSZ0QsSUFBSSxFQUFBcEMsa0JBQUEsQ0FBUStTLE9BQU8sQ0FBQ3pRLEdBQUcsQ0FBQyxVQUFBbkcsQ0FBQztJQUFBLE9BQUlBLENBQUMsQ0FBQzBFLFNBQVM7RUFBQSxFQUFDLEVBQUMsR0FBRyxJQUFJO0VBQ3ZGLElBQU00VixRQUFRLEdBQUcxRCxPQUFPLENBQUN0VixNQUFNLEdBQUcsQ0FBQyxHQUM5QnNWLE9BQU8sQ0FBQzJELE1BQU0sQ0FBQyxVQUFDN1IsQ0FBQyxFQUFFMUksQ0FBQztJQUFBLE9BQUswSSxDQUFDLEdBQUcxSSxDQUFDLENBQUMwRSxTQUFTO0VBQUEsR0FBRSxDQUFDLENBQUMsR0FBR2tTLE9BQU8sQ0FBQ3RWLE1BQU0sR0FDOUQsSUFBSTtFQUNSLElBQU1rWixTQUFTLEdBQUc1RCxPQUFPLENBQUN0VixNQUFNLEdBQUcsQ0FBQyxHQUMvQnNWLE9BQU8sQ0FBQ25RLE1BQU0sQ0FBQyxVQUFBekcsQ0FBQztJQUFBLE9BQUlBLENBQUMsQ0FBQzBFLFNBQVMsS0FBSyxDQUFDO0VBQUEsRUFBQyxDQUFDcEQsTUFBTSxHQUFHc1YsT0FBTyxDQUFDdFYsTUFBTSxHQUFHLEdBQUcsR0FDckUsSUFBSTtFQUVSLElBQU1tWixNQUFNLEdBQUcsU0FBVEEsTUFBTUEsQ0FBSS9SLENBQUM7SUFBQSxPQUFLQSxDQUFDLEtBQUssSUFBSSxNQUFBaEQsTUFBQSxDQUFNTyxJQUFJLENBQUMrQyxLQUFLLENBQUNOLENBQUMsQ0FBQyxVQUFBaEQsTUFBQSxDQUFPTyxJQUFJLENBQUMrQyxLQUFLLENBQUNOLENBQUMsR0FBRyxFQUFFLENBQUMsZUFBTyxHQUFHO0VBQUE7RUFDdEYsSUFBTWdTLE1BQU0sR0FBRyxTQUFUQSxNQUFNQSxDQUFJeFosQ0FBQztJQUFBLE9BQUtBLENBQUMsS0FBSyxJQUFJLE1BQUF3RSxNQUFBLENBQU14RSxDQUFDLENBQUMwRixPQUFPLENBQUMsQ0FBQyxDQUFDLGFBQVUsR0FBRztFQUFBO0VBQy9ELElBQU0rVCxNQUFNLEdBQUcsU0FBVEEsTUFBTUEsQ0FBSXpaLENBQUM7SUFBQSxPQUFLQSxDQUFDLEtBQUssSUFBSSxNQUFBd0UsTUFBQSxDQUFNeEUsQ0FBQyxDQUFDMEYsT0FBTyxDQUFDLENBQUMsQ0FBQyxVQUFPLEdBQUc7RUFBQTtFQUU1RCxJQUFBa1gsUUFBQSxHQUEyRG5ZLE1BQU07SUFBekR5QixHQUFHLEdBQUEwVyxRQUFBLENBQUgxVyxHQUFHO0lBQUVnQixRQUFRLEdBQUEwVixRQUFBLENBQVIxVixRQUFRO0lBQUV3QyxRQUFRLEdBQUFrVCxRQUFBLENBQVJsVCxRQUFRO0lBQUU4SSxLQUFLLEdBQUFvSyxRQUFBLENBQUxwSyxLQUFLO0lBQUU1TixPQUFPLEdBQUFnWSxRQUFBLENBQVBoWSxPQUFPO0lBQUVGLEtBQUssR0FBQWtZLFFBQUEsQ0FBTGxZLEtBQUs7RUFFdEQsT0FBT1IsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVDLEtBQUssRUFBRTtNQUFFeUIsT0FBTyxFQUFFLE1BQU07TUFBRXlLLGFBQWEsRUFBRSxRQUFRO01BQUU0QixHQUFHLEVBQUUsRUFBRTtNQUFFNU4sTUFBTSxFQUFFO0lBQU87RUFBRSxDQUFDO0VBRWhIO0VBQ0FKLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRXlCLE9BQU8sRUFBRSxNQUFNO01BQUVpQixVQUFVLEVBQUUsUUFBUTtNQUFFb0wsR0FBRyxFQUFFO0lBQUc7RUFBRSxDQUFDLEVBQ3RGaE8sS0FBSyxDQUFDQyxhQUFhLENBQUN5RixHQUFHLEVBQUU7SUFBRWdKLE9BQU8sRUFBRXhDO0VBQVMsQ0FBQyxFQUFFLFNBQVMsQ0FBQyxFQUMxRGxNLEtBQUssQ0FBQ0MsYUFBYSxDQUFDMEYsRUFBRSxFQUFFO0lBQ3RCNlAsR0FBRyxFQUFFO0VBQ1AsQ0FBQyxFQUFFLGNBQWMsQ0FDbkIsQ0FBQztFQUVEO0VBQ0F4VixLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7SUFDekJDLEtBQUssRUFBRTtNQUNMeUIsT0FBTyxFQUFFLE1BQU07TUFBRWdOLG1CQUFtQixFQUFFLFdBQVc7TUFDakRYLEdBQUcsRUFBRSxFQUFFO01BQUUzQixJQUFJLEVBQUUsQ0FBQztNQUFFQyxTQUFTLEVBQUU7SUFDL0I7RUFDRixDQUFDO0VBRUM7RUFDQXRNLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRXlCLE9BQU8sRUFBRSxNQUFNO01BQUV5SyxhQUFhLEVBQUUsUUFBUTtNQUFFNEIsR0FBRyxFQUFFO0lBQUc7RUFBRSxDQUFDO0VBRXpGO0VBQ0FoTyxLQUFLLENBQUNDLGFBQWEsQ0FBQ3dGLEdBQUcsRUFBRTtJQUFFOUIsS0FBSyxFQUFFLE1BQU07SUFBRXpELEtBQUssRUFBRTtNQUFFa08sT0FBTyxFQUFFO0lBQUc7RUFBRSxDQUFDLEVBQ2hFcE8sS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVDLEtBQUssRUFBRTtNQUFFeUIsT0FBTyxFQUFFLE1BQU07TUFBRXlLLGFBQWEsRUFBRSxRQUFRO01BQUU0QixHQUFHLEVBQUU7SUFBRztFQUFFLENBQUMsRUFDekZoTyxLQUFLLENBQUNDLGFBQWEsQ0FBQ3lRLEtBQUssRUFBRTtJQUN6Qi9NLEtBQUssRUFBRSxNQUFNO0lBQUVwSCxLQUFLLEVBQUUwQyxJQUFJO0lBQzFCZ1AsUUFBUSxFQUFFNkMsT0FBTztJQUFFM1EsS0FBSyxFQUFFO0VBQzVCLENBQUMsQ0FBQyxFQUNGSCxLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7SUFBRUMsS0FBSyxFQUFFO01BQUV5QixPQUFPLEVBQUUsTUFBTTtNQUFFeUssYUFBYSxFQUFFLFFBQVE7TUFBRTRCLEdBQUcsRUFBRTtJQUFFO0VBQUUsQ0FBQyxFQUN4RmhPLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRTRDLFFBQVEsRUFBRSxFQUFFO01BQUVDLEtBQUssRUFBRUM7SUFBUztFQUFFLENBQUMsRUFBRSxJQUFJLENBQUMsRUFDOUVoRCxLQUFLLENBQUNDLGFBQWEsQ0FBQyxVQUFVLEVBQUU7SUFDOUIxRCxLQUFLLEVBQUUwVSxJQUFJO0lBQ1hoRCxRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBRXZULENBQUM7TUFBQSxPQUFJd1csT0FBTyxDQUFDeFcsQ0FBQyxDQUFDd1QsTUFBTSxDQUFDM1IsS0FBSyxDQUFDO0lBQUE7SUFDdEM0UixXQUFXLEVBQUUsbUJBQW1CO0lBQ2hDak8sS0FBSyxFQUFFO01BQ0xDLEtBQUssRUFBRSxNQUFNO01BQUVpTyxPQUFPLEVBQUUsVUFBVTtNQUNsQy9OLE1BQU0sZUFBQUMsTUFBQSxDQUFlQyxNQUFNLENBQUNDLEtBQUssQ0FBRTtNQUFFNk4sWUFBWSxFQUFFLENBQUM7TUFDcERoSyxVQUFVLEVBQUUseUNBQXlDO01BQ3JEdkIsUUFBUSxFQUFFLEVBQUU7TUFBRXJDLFVBQVUsRUFBRTZOLEtBQUs7TUFBRXZMLEtBQUssRUFBRWYsR0FBRztNQUMzQ3NLLFNBQVMsRUFBRSxFQUFFO01BQUVtSixNQUFNLEVBQUUsVUFBVTtNQUFFbEgsT0FBTyxFQUFFLE1BQU07TUFDbERtSCxTQUFTLEVBQUU7SUFDYjtFQUNGLENBQUMsQ0FDSCxDQUNGLENBQ0YsQ0FBQztFQUVEO0VBQ0ExVixLQUFLLENBQUNDLGFBQWEsQ0FBQ3dGLEdBQUcsRUFBRTtJQUN2QjlCLEtBQUssRUFBRSwrQkFBK0I7SUFBRXpELEtBQUssRUFBRTtNQUFFa08sT0FBTyxFQUFFO0lBQUc7RUFDL0QsQ0FBQyxFQUNDcE8sS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQUVDLEtBQUssRUFBRTtNQUFFeUIsT0FBTyxFQUFFLE1BQU07TUFBRWlCLFVBQVUsRUFBRSxRQUFRO01BQUVvTCxHQUFHLEVBQUU7SUFBRztFQUFFLENBQUMsRUFDdEZoTyxLQUFLLENBQUNDLGFBQWEsQ0FBQyxPQUFPLEVBQUU7SUFDM0JDLEtBQUssRUFBRTtNQUNMeUIsT0FBTyxFQUFFLGFBQWE7TUFBRWlCLFVBQVUsRUFBRSxRQUFRO01BQUVDLGNBQWMsRUFBRSxRQUFRO01BQ3RFeEMsTUFBTSxpQkFBQUMsTUFBQSxDQUFpQjBCLEdBQUcsQ0FBRTtNQUFFcU0sWUFBWSxFQUFFLENBQUM7TUFDN0NELE9BQU8sRUFBRSxVQUFVO01BQUUzTixVQUFVLEVBQUU2TixLQUFLO01BQ3RDeEwsUUFBUSxFQUFFLEVBQUU7TUFBRW9NLE1BQU0sRUFBRSxTQUFTO01BQUU3SyxVQUFVLEVBQUUsU0FBUztNQUFFeUwsVUFBVSxFQUFFO0lBQ3RFO0VBQ0YsQ0FBQyxFQUNDLFNBQVMsRUFDVDlQLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLE9BQU8sRUFBRTtJQUMzQjJLLElBQUksRUFBRSxNQUFNO0lBQUUrSyxNQUFNLEVBQUUsTUFBTTtJQUM1QjFILFFBQVEsRUFBRW9HLGdCQUFnQjtJQUMxQm5VLEtBQUssRUFBRTtNQUFFeUIsT0FBTyxFQUFFO0lBQU87RUFDM0IsQ0FBQyxDQUNILENBQUMsRUFDRDNCLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUN6QkMsS0FBSyxFQUFFO01BQUU0QyxRQUFRLEVBQUUsRUFBRTtNQUFFQyxLQUFLLEVBQUV5SCxJQUFJLEdBQUd4SSxHQUFHLEdBQUd3RCxRQUFRO01BQUVuQixVQUFVLEVBQUUsU0FBUztNQUFFeUwsVUFBVSxFQUFFdEYsSUFBSSxHQUFHLFFBQVEsR0FBRyxRQUFRO01BQUVvTCxTQUFTLEVBQUU7SUFBWTtFQUM3SSxDQUFDLEVBQUVwTCxJQUFJLEdBQUdBLElBQUksQ0FBQ3ZMLElBQUksR0FBRyx1QkFBdUIsQ0FDL0MsQ0FBQztFQUVEO0VBQ0ErUyxXQUFXLENBQUM5VixNQUFNLEdBQUcsQ0FBQyxJQUFJLENBQUF3YSxPQUFBLEdBQUExVyxLQUFLLEVBQUNDLGFBQWEsQ0FBQXBDLEtBQUEsQ0FBQTZZLE9BQUEsR0FBQyxLQUFLLEVBQUU7SUFDbkR4VyxLQUFLLEVBQUU7TUFBRTJWLFNBQVMsRUFBRSxFQUFFO01BQUVsVSxPQUFPLEVBQUUsTUFBTTtNQUFFeUssYUFBYSxFQUFFLFFBQVE7TUFBRTRCLEdBQUcsRUFBRTtJQUFFO0VBQzNFLENBQUMsRUFDQ2hPLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUN6QkMsS0FBSyxFQUFFO01BQUU0QyxRQUFRLEVBQUUsRUFBRTtNQUFFK0wsVUFBVSxFQUFFLEdBQUc7TUFBRTlMLEtBQUssRUFBRUMsUUFBUTtNQUFFOFMsWUFBWSxFQUFFO0lBQUU7RUFDM0UsQ0FBQyxFQUFFLFNBQVMsQ0FBQyxFQUFBeFYsTUFBQSxDQUFBN0Isa0JBQUEsQ0FDVnVULFdBQVcsQ0FBQ2pSLEdBQUcsQ0FBQyxVQUFBNFgsS0FBQTtJQUFBLElBQUd4RSxFQUFFLEdBQUF3RSxLQUFBLENBQUZ4RSxFQUFFO01BQUVDLEdBQUcsR0FBQXVFLEtBQUEsQ0FBSHZFLEdBQUc7SUFBQSxPQUMzQnBVLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUN6QjZELEdBQUcsRUFBRXNRLEdBQUc7TUFDUmxVLEtBQUssRUFBRTtRQUNMNEMsUUFBUSxFQUFFLEVBQUU7UUFBRXVCLFVBQVUsRUFBRSxTQUFTO1FBQ25DdEIsS0FBSyxFQUFFb1IsRUFBRSxHQUFHLFNBQVMsR0FBRztNQUMxQjtJQUNGLENBQUMsS0FBQTdULE1BQUEsQ0FBSzZULEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxPQUFBN1QsTUFBQSxDQUFJOFQsR0FBRyxDQUFFLENBQUM7RUFBQSxDQUNoQyxDQUFDLEVBQ0gsQ0FDRixDQUFDLEVBRURwVSxLQUFLLENBQUNDLGFBQWEsQ0FBQzJGLElBQUksRUFBRSxJQUFJLEVBQUUsb0VBQW9FLENBQUMsRUFFckc1RixLQUFLLENBQUNDLGFBQWEsQ0FBQyxLQUFLLEVBQUU7SUFBRUMsS0FBSyxFQUFFO01BQUVtTSxJQUFJLEVBQUU7SUFBRTtFQUFFLENBQUMsQ0FBQztFQUVsRDtFQUNBck0sS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQ3pCQyxLQUFLLEVBQUU7TUFBRXlCLE9BQU8sRUFBRSxNQUFNO01BQUVxTSxHQUFHLEVBQUUsRUFBRTtNQUFFbkwsY0FBYyxFQUFFO0lBQVc7RUFDaEUsQ0FBQyxFQUNDN0MsS0FBSyxDQUFDQyxhQUFhLENBQUN5RixHQUFHLEVBQUU7SUFBRWdKLE9BQU8sRUFBRXhDO0VBQVMsQ0FBQyxFQUFFLE9BQU8sQ0FBQyxFQUN4RGxNLEtBQUssQ0FBQ0MsYUFBYSxDQUFDeUYsR0FBRyxFQUFFO0lBQ3ZCOEksT0FBTyxFQUFFLElBQUk7SUFBRUMsR0FBRyxFQUFFLElBQUk7SUFDeEJDLE9BQU8sRUFBRTRKLFlBQVk7SUFBRXJDLFFBQVEsRUFBRTRCO0VBQ25DLENBQUMsRUFBRUEsU0FBUyxHQUFHLFVBQVUsR0FBRyxJQUFJLENBQ2xDLENBQ0YsQ0FBQztFQUVEO0VBQ0E3WCxLQUFLLENBQUNDLGFBQWEsQ0FBQ3dGLEdBQUcsRUFBRTtJQUN2QjlCLEtBQUssRUFBRSxPQUFPO0lBQ2R6RCxLQUFLLEVBQUU7TUFBRWtPLE9BQU8sRUFBRSxFQUFFO01BQUU4SCxVQUFVLEVBQUUsRUFBRTtNQUFFdlUsT0FBTyxFQUFFLE1BQU07TUFBRXlLLGFBQWEsRUFBRSxRQUFRO01BQUU0QixHQUFHLEVBQUU7SUFBRztFQUMxRixDQUFDO0VBRUM7RUFDQWhPLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUN6QkMsS0FBSyxFQUFFO01BQUV5QixPQUFPLEVBQUUsTUFBTTtNQUFFeUssYUFBYSxFQUFFLFFBQVE7TUFBRTRCLEdBQUcsRUFBRTtJQUFFO0VBQzVELENBQUMsRUFDQ2hPLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtJQUFFQyxLQUFLLEVBQUU7TUFBRTRDLFFBQVEsRUFBRSxFQUFFO01BQUVDLEtBQUssRUFBRUM7SUFBUztFQUFFLENBQUMsRUFBRSxZQUFZLENBQUMsRUFDdEZoRCxLQUFLLENBQUNDLGFBQWEsQ0FBQ2dDLGFBQWEsRUFBRTtJQUFFdkMsSUFBSSxFQUFFOFIsT0FBTztJQUFFclIsS0FBSyxFQUFFLE1BQU07SUFBRUMsTUFBTSxFQUFFO0VBQUksQ0FBQyxDQUNsRixDQUFDO0VBRUQ7RUFDQSxDQUFBdVcsT0FBQSxHQUFBM1csS0FBSyxFQUFDQyxhQUFhLENBQUFwQyxLQUFBLENBQUE4WSxPQUFBLEdBQUMsS0FBSyxFQUFFO0lBQ3pCelcsS0FBSyxFQUFFO01BQ0x5QixPQUFPLEVBQUUsTUFBTTtNQUFFZ04sbUJBQW1CLEVBQUUsZ0JBQWdCO01BQUVYLEdBQUcsRUFBRSxFQUFFO01BQy9EbUksU0FBUyxnQkFBQTdWLE1BQUEsQ0FBZ0JFLEtBQUssQ0FBRTtNQUFFMFYsVUFBVSxFQUFFO0lBQ2hEO0VBQ0YsQ0FBQyxFQUFBNVYsTUFBQSxDQUFBN0Isa0JBQUEsQ0FDSSxDQUNELENBQUMsS0FBSyxFQUFFNFcsTUFBTSxDQUFDMVUsUUFBUSxDQUFDLENBQUMsRUFDekIsQ0FBQyxNQUFNLEVBQUUyVSxNQUFNLENBQUMxVSxRQUFRLENBQUMsQ0FBQyxFQUMxQixDQUFDLE1BQU0sRUFBRTBVLE1BQU0sQ0FBQ0osUUFBUSxDQUFDLENBQUMsRUFDMUIsQ0FBQyxNQUFNLEVBQUVLLE1BQU0sQ0FBQ0gsU0FBUyxDQUFDLENBQUMsQ0FDNUIsQ0FBQ3JVLEdBQUcsQ0FBQyxVQUFBNlgsTUFBQTtJQUFBLElBQUFDLE1BQUEsR0FBQTdhLGNBQUEsQ0FBQTRhLE1BQUE7TUFBRWpWLEtBQUssR0FBQWtWLE1BQUE7TUFBRXZDLEdBQUcsR0FBQXVDLE1BQUE7SUFBQSxPQUNoQjdZLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUN6QjZELEdBQUcsRUFBRUgsS0FBSztNQUNWekQsS0FBSyxFQUFFO1FBQUV5QixPQUFPLEVBQUUsTUFBTTtRQUFFeUssYUFBYSxFQUFFLFFBQVE7UUFBRTRCLEdBQUcsRUFBRTtNQUFFO0lBQzVELENBQUMsRUFDQ2hPLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUFFQyxLQUFLLEVBQUU7UUFBRTRDLFFBQVEsRUFBRSxFQUFFO1FBQUVDLEtBQUssRUFBRUM7TUFBUztJQUFFLENBQUMsRUFBRVcsS0FBSyxDQUFDLEVBQy9FM0QsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO01BQ3pCQyxLQUFLLEVBQUU7UUFBRTRDLFFBQVEsRUFBRSxFQUFFO1FBQUUrTCxVQUFVLEVBQUUsR0FBRztRQUFFeEssVUFBVSxFQUFFO01BQVU7SUFDaEUsQ0FBQyxFQUFFaVMsR0FBRyxDQUNSLENBQUM7RUFBQSxDQUNILENBQUMsRUFDSCxDQUFDO0VBRUQ7RUFDQXRXLEtBQUssQ0FBQ0MsYUFBYSxDQUFDd0YsR0FBRyxFQUFFO0lBQUU5QixLQUFLLEVBQUUsZ0JBQWdCO0lBQUV6RCxLQUFLLEVBQUU7TUFBRWtPLE9BQU8sRUFBRTtJQUFHO0VBQUUsQ0FBQyxFQUMxRXdELFNBQVMsQ0FBQzFWLE1BQU0sR0FBRyxDQUFDLEdBQ2hCOEQsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQ3pCQyxLQUFLLEVBQUU7TUFBRW1FLFVBQVUsRUFBRSxTQUFTO01BQUV2QixRQUFRLEVBQUUsRUFBRTtNQUFFeVQsVUFBVSxFQUFFLEdBQUc7TUFBRXhULEtBQUssRUFBRUM7SUFBUztFQUNqRixDQUFDLEVBQ0M0TyxTQUFTLENBQUM3USxHQUFHLENBQUMsVUFBQ3lWLElBQUksRUFBRXRiLENBQUM7SUFBQSxPQUNwQjhFLEtBQUssQ0FBQ0MsYUFBYSxDQUFDLEtBQUssRUFBRTtNQUN6QjZELEdBQUcsRUFBRTVJLENBQUM7TUFDTmdGLEtBQUssRUFBRWhGLENBQUMsS0FBSyxDQUFDLEdBQUc7UUFBRTZILEtBQUssRUFBRWYsR0FBRztRQUFFNk0sVUFBVSxFQUFFO01BQUksQ0FBQyxHQUFHLENBQUM7SUFDdEQsQ0FBQyxFQUFFMkgsSUFBSSxDQUFDO0VBQUEsQ0FDVixDQUFDLEVBQ0RoRixPQUFPLENBQUN0VixNQUFNLEdBQUcsQ0FBQyxJQUFJOEQsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQy9DQyxLQUFLLEVBQUU7TUFBRTZDLEtBQUssRUFBRXlDO0lBQVM7RUFDM0IsQ0FBQyxhQUFBbEYsTUFBQSxDQUFRa1IsT0FBTyxDQUFDdFYsTUFBTSxHQUFHLENBQUMsd0JBQU0sQ0FDbkMsQ0FBQyxHQUNEOEQsS0FBSyxDQUFDQyxhQUFhLENBQUMsS0FBSyxFQUFFO0lBQ3pCQyxLQUFLLEVBQUU7TUFBRTRDLFFBQVEsRUFBRSxFQUFFO01BQUVDLEtBQUssRUFBRXlDLFFBQVE7TUFBRW5CLFVBQVUsRUFBRTtJQUFVO0VBQ2hFLENBQUMsRUFBRSxxQkFBcUIsQ0FDOUIsQ0FDRixDQUNGLENBQ0YsQ0FBQztBQUNIO0FBRUE5RCxNQUFNLENBQUNpRSxXQUFXLEdBQUdBLFdBQVciLCJpZ25vcmVMaXN0IjpbXX0=
