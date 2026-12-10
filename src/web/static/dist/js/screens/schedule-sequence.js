// 自動生成: js/screens/schedule-sequence.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
// ── Schedule (タイムスケジュール) & Sequence screens ────────

// タイムスケジュール: ペダル開度とボタン押下を統合タイムラインで再生する。
// 1行=1時刻点の表エディタで編集し、保存時に pedal_points / button_events へ変換する。

// ボタンは ch ではなくボタン名（車両 yaml の servo_map のキー）で指す（段6）。
// ボタン名のない旧イベント（ch だけ）は読み込み時に捨てる（列は常にスタート・P・N・D）。
var BUTTON_NAMES = {
  start: 'スタート',
  P: 'P',
  N: 'N',
  D: 'D'
};
var DEFAULT_COLUMNS = ['start', 'P', 'N', 'D'];
var EXCLUSIVE_COLUMNS = ['P', 'N', 'D']; // P/N/D は同一行で排他（最後に押したONを優先）
var columnLabel = function columnLabel(key) {
  return BUTTON_NAMES[key] || key;
};
var columnOrder = function columnOrder(a, b) {
  var ia = DEFAULT_COLUMNS.indexOf(a),
    ib = DEFAULT_COLUMNS.indexOf(b);
  if (ia >= 0 && ib >= 0) return ia - ib;
  if (ia >= 0) return -1;
  if (ib >= 0) return 1;
  return String(a).localeCompare(String(b));
};
var round2 = function round2(v) {
  return Math.round(v * 100) / 100;
};

// ── 表 ⇔ APIモデル 変換 ───────────────────────────────────────

// rows: [{ time_s, accel, brake, buttons: { [列キー]: boolean } }]（列キーはボタン名）
function rowsToApi(rows, visibleChannels) {
  var pedal_points = rows.map(function (r) {
    return {
      time_s: r.time_s,
      accel_opening: r.accel,
      brake_opening: r.brake
    };
  });
  var button_events = [];
  visibleChannels.forEach(function (ch) {
    var onStart = null;
    var _iterator = _createForOfIteratorHelper(rows),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var r = _step.value;
        var on = !!r.buttons[ch];
        if (on && onStart === null) {
          onStart = r.time_s;
        } else if (!on && onStart !== null) {
          button_events.push({
            time_s: onStart,
            button: ch,
            press_duration_s: round2(r.time_s - onStart)
          });
          onStart = null;
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  });
  button_events.sort(function (a, b) {
    return a.time_s - b.time_s || columnOrder(a.button, b.button);
  });
  return {
    pedal_points: pedal_points,
    button_events: button_events
  };
}

// detail: ScheduleDetailResponse（pedal_points / button_events）
function apiToRows(detail) {
  var pedalPoints = (detail.pedal_points || []).slice().sort(function (a, b) {
    return a.time_s - b.time_s;
  });
  // ボタン名のない旧イベントは捨てる
  var buttonEvents = (detail.button_events || []).filter(function (e) {
    return e.button;
  });
  var times = new Set(pedalPoints.map(function (p) {
    return p.time_s;
  }));
  // 押す時間が無いイベント（車両の既定秒数で押す）は、表示のうえでは 1 秒として扱う
  var pressOf = function pressOf(e) {
    var _e$press_duration_s;
    return (_e$press_duration_s = e.press_duration_s) !== null && _e$press_duration_s !== void 0 ? _e$press_duration_s : 1.0;
  };
  var keyOf = function keyOf(e) {
    return e.button;
  };
  buttonEvents.forEach(function (e) {
    times.add(e.time_s);
    times.add(round2(e.time_s + pressOf(e)));
  });
  var sortedTimes = Array.from(times).sort(function (a, b) {
    return a - b;
  });
  function interp(t) {
    if (pedalPoints.length === 0) return {
      accel: 0,
      brake: 0
    };
    if (t <= pedalPoints[0].time_s) {
      return {
        accel: pedalPoints[0].accel_opening,
        brake: pedalPoints[0].brake_opening
      };
    }
    var last = pedalPoints[pedalPoints.length - 1];
    if (t >= last.time_s) return {
      accel: last.accel_opening,
      brake: last.brake_opening
    };
    for (var i = 0; i < pedalPoints.length - 1; i++) {
      var a = pedalPoints[i],
        b = pedalPoints[i + 1];
      if (t >= a.time_s && t <= b.time_s) {
        var f = (t - a.time_s) / (b.time_s - a.time_s);
        return {
          accel: round2(a.accel_opening + (b.accel_opening - a.accel_opening) * f),
          brake: round2(a.brake_opening + (b.brake_opening - a.brake_opening) * f)
        };
      }
    }
    return {
      accel: 0,
      brake: 0
    };
  }
  var rows = sortedTimes.map(function (t) {
    return _objectSpread(_objectSpread({
      time_s: t
    }, interp(t)), {}, {
      buttons: {}
    });
  });
  if (rows.length === 0) rows.push({
    time_s: 0,
    accel: 0,
    brake: 0,
    buttons: {}
  });
  var channelsUsed = new Set(DEFAULT_COLUMNS);
  buttonEvents.forEach(function (e) {
    var key = keyOf(e);
    channelsUsed.add(key);
    var start = e.time_s,
      end = round2(e.time_s + pressOf(e));
    rows.forEach(function (row) {
      if (row.time_s >= start && row.time_s < end) row.buttons[key] = true;
    });
  });
  return {
    rows: rows,
    visibleChannels: Array.from(channelsUsed).sort(columnOrder)
  };
}

// 各列（ボタン）の連続 ON 区間（保存前プレビュー用。未終端の ON も含めて返す）
function computeIntervals(rows, visibleChannels) {
  var result = [];
  visibleChannels.forEach(function (ch) {
    var start = null;
    var _iterator2 = _createForOfIteratorHelper(rows),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var r = _step2.value;
        var on = !!r.buttons[ch];
        if (on && start === null) {
          start = r.time_s;
        } else if (!on && start !== null) {
          result.push({
            channel: ch,
            start: start,
            end: r.time_s
          });
          start = null;
        }
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    if (start !== null) result.push({
      channel: ch,
      start: start,
      end: null
    });
  });
  return result.sort(function (a, b) {
    return a.start - b.start;
  });
}

// 隣接する行ペアごとの開度区間（アクセル・ブレーキ開度プレビュー用）
function computePedalSegments(rows) {
  var segments = [];
  for (var i = 0; i < rows.length - 1; i++) {
    var a = rows[i],
      b = rows[i + 1];
    segments.push({
      start: a.time_s,
      end: b.time_s,
      accelStart: a.accel,
      accelEnd: b.accel,
      brakeStart: a.brake,
      brakeEnd: b.brake
    });
  }
  return segments;
}
function validateSchedule(name, rows) {
  var errors = [];
  if (!name.trim()) errors.push({
    message: 'スケジュール名を入力してください'
  });
  if (rows.length === 0) errors.push({
    message: '行を1つ以上追加してください'
  });
  rows.forEach(function (r, i) {
    if (!(r.time_s >= 0)) {
      errors.push({
        rowIdx: i,
        field: 'time_s',
        message: "".concat(i + 1, "\u884C\u76EE: \u6642\u523B\u306F 0 \u4EE5\u4E0A\u306B\u3057\u3066\u304F\u3060\u3055\u3044")
      });
    }
    if (i > 0 && r.time_s <= rows[i - 1].time_s) {
      errors.push({
        rowIdx: i,
        field: 'time_s',
        message: "".concat(i + 1, "\u884C\u76EE: \u6642\u523B\u306F\u524D\u306E\u884C\u3088\u308A\u5927\u304D\u3044\u5024\u306B\u3057\u3066\u304F\u3060\u3055\u3044")
      });
    }
    if (r.accel < 0 || r.accel > 100) {
      errors.push({
        rowIdx: i,
        field: 'accel',
        message: "".concat(i + 1, "\u884C\u76EE: Acc\u306F0\u301C100\u306E\u7BC4\u56F2\u306B\u3057\u3066\u304F\u3060\u3055\u3044")
      });
    }
    if (r.brake < 0 || r.brake > 100) {
      errors.push({
        rowIdx: i,
        field: 'brake',
        message: "".concat(i + 1, "\u884C\u76EE: Brk\u306F0\u301C100\u306E\u7BC4\u56F2\u306B\u3057\u3066\u304F\u3060\u3055\u3044")
      });
    }
  });
  var last = rows[rows.length - 1];
  if (last && Object.values(last.buttons).some(Boolean)) {
    errors.push({
      rowIdx: rows.length - 1,
      message: '最終行はすべてのボタンをOFFにしてください（押下終了時刻が確定しません）'
    });
  }
  return {
    errors: errors
  };
}
function ScheduleScreen() {
  var _React = React,
    useState = _React.useState,
    useEffect = _React.useEffect,
    useContext = _React.useContext;
  var _useContext = useContext(window.AppContext),
    apiFetch = _useContext.apiFetch,
    robotState = _useContext.robotState,
    activeModeId = _useContext.activeModeId,
    activeModeKind = _useContext.activeModeKind,
    setActiveModeId = _useContext.setActiveModeId,
    setActiveModeName = _useContext.setActiveModeName,
    setActiveModeKind = _useContext.setActiveModeKind;
  var _window = window,
    INK = _window.INK,
    INK_SOFT = _window.INK_SOFT,
    INK_MUTE = _window.INK_MUTE,
    PAPER = _window.PAPER,
    PAPER_2 = _window.PAPER_2,
    HATCH = _window.HATCH,
    Box = _window.Box,
    Btn = _window.Btn,
    RowActions = _window.RowActions;
  var _useState = useState([]),
    _useState2 = _slicedToArray(_useState, 2),
    schedules = _useState2[0],
    setSchedules = _useState2[1];
  var _useState3 = useState(true),
    _useState4 = _slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = useState('list'),
    _useState6 = _slicedToArray(_useState5, 2),
    mode = _useState6[0],
    setMode = _useState6[1]; // list | create | edit
  var _useState7 = useState(null),
    _useState8 = _slicedToArray(_useState7, 2),
    editTarget = _useState8[0],
    setEditTarget = _useState8[1];
  var _useState9 = useState(''),
    _useState0 = _slicedToArray(_useState9, 2),
    search = _useState0[0],
    setSearch = _useState0[1];
  var _useState1 = useState(null),
    _useState10 = _slicedToArray(_useState1, 2),
    confirmDelete = _useState10[0],
    setConfirmDelete = _useState10[1]; // 削除確認中の行

  var running = robotState === 'RUNNING';
  var selectedId = activeModeKind === 'schedule' ? activeModeId : null;
  function refresh() {
    return _refresh.apply(this, arguments);
  }
  function _refresh() {
    _refresh = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var data;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            setLoading(true);
            _context.n = 1;
            return apiFetch('GET', '/api/v1/schedules/');
          case 1:
            data = _context.v;
            setSchedules(data || []);
            setLoading(false);
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }));
    return _refresh.apply(this, arguments);
  }
  useEffect(function () {
    refresh();
  }, []);
  function handleSelect(s) {
    setActiveModeId(s.id);
    setActiveModeName(s.name);
    setActiveModeKind('schedule');
    window.showToast("\u300C".concat(s.name, "\u300D\u3092\u9078\u629E\u3057\u307E\u3057\u305F\u3002\u81EA\u52D5\u904B\u8EE2\u30DA\u30FC\u30B8\u3067\u958B\u59CB\u3067\u304D\u307E\u3059"), 'success');
  }
  function doDelete(_x) {
    return _doDelete.apply(this, arguments);
  }
  function _doDelete() {
    _doDelete = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(s) {
      var r;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return apiFetch('DELETE', "/api/v1/schedules/".concat(s.id));
          case 1:
            r = _context2.v;
            setConfirmDelete(null);
            if (r !== null) {
              window.showToast('スケジュールを削除しました', 'success');
              if (activeModeKind === 'schedule' && activeModeId === s.id) {
                setActiveModeId(null);
                setActiveModeName(null);
              }
              refresh();
            }
          case 2:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return _doDelete.apply(this, arguments);
  }
  function handleCopy(_x2) {
    return _handleCopy.apply(this, arguments);
  }
  function _handleCopy() {
    _handleCopy = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(s) {
      var detail, r;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return apiFetch('GET', "/api/v1/schedules/".concat(s.id));
          case 1:
            detail = _context3.v;
            if (detail) {
              _context3.n = 2;
              break;
            }
            return _context3.a(2);
          case 2:
            _context3.n = 3;
            return apiFetch('POST', '/api/v1/schedules/', {
              name: "".concat(s.name, " \u306E\u30B3\u30D4\u30FC"),
              description: detail.description || '',
              pedal_points: detail.pedal_points || [],
              button_events: detail.button_events || []
            });
          case 3:
            r = _context3.v;
            if (r) {
              window.showToast("\u300C".concat(r.name, "\u300D\u3092\u4F5C\u6210\u3057\u307E\u3057\u305F"), 'success');
              refresh();
            }
          case 4:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return _handleCopy.apply(this, arguments);
  }
  function handleEdit(_x3) {
    return _handleEdit.apply(this, arguments);
  }
  function _handleEdit() {
    _handleEdit = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(s) {
      var detail;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.n = 1;
            return apiFetch('GET', "/api/v1/schedules/".concat(s.id));
          case 1:
            detail = _context4.v;
            if (detail) {
              setEditTarget(detail);
              setMode('edit');
            }
          case 2:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return _handleEdit.apply(this, arguments);
  }
  if (mode === 'create' || mode === 'edit') {
    return /*#__PURE__*/React.createElement(ScheduleEditForm, {
      initial: mode === 'edit' ? editTarget : null,
      onCancel: function onCancel() {
        setMode('list');
        setEditTarget(null);
      },
      onSaved: function onSaved() {
        setMode('list');
        setEditTarget(null);
        refresh();
      }
    });
  }
  var gridCols = 'minmax(0, 2fr) minmax(0, 1.6fr) minmax(0, 0.9fr) minmax(0, 0.8fr) minmax(0, 0.8fr) 290px';
  var q = search.trim().toLowerCase();
  var filtered = schedules.filter(function (s) {
    return s.name.toLowerCase().includes(q) || (s.description || '').toLowerCase().includes(q);
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: search,
    onChange: function onChange(e) {
      return setSearch(e.target.value);
    },
    placeholder: "\u540D\u524D\u30FB\u8AAC\u660E\u3067\u691C\u7D22\u2026",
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
  }), /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    big: true,
    onClick: function onClick() {
      return setMode('create');
    },
    disabled: running
  }, "\uFF0B \u65B0\u898F\u4F5C\u6210")), /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: gridCols,
      borderBottom: "1px solid ".concat(INK),
      padding: '10px 14px',
      background: PAPER_2,
      fontSize: 14,
      fontWeight: 700,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", null, "\u540D\u524D"), /*#__PURE__*/React.createElement("div", null, "\u8AAC\u660E"), /*#__PURE__*/React.createElement("div", null, "\u7DCF\u6642\u9593[s]"), /*#__PURE__*/React.createElement("div", null, "\u30DA\u30C0\u30EB\u70B9"), /*#__PURE__*/React.createElement("div", null, "\u30DC\u30BF\u30F3"), /*#__PURE__*/React.createElement("div", null, "\u64CD\u4F5C")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1,
      minHeight: 0
    }
  }, loading ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 14px',
      color: INK_SOFT,
      fontSize: 14
    }
  }, "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026") : filtered.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 14px',
      color: INK_SOFT,
      fontSize: 14
    }
  }, schedules.length === 0 ? 'スケジュールがありません。「新規作成」から追加してください。' : "\u300C".concat(search, "\u300D\u306B\u4E00\u81F4\u3059\u308B\u30B9\u30B1\u30B8\u30E5\u30FC\u30EB\u304C\u3042\u308A\u307E\u305B\u3093\u3002")) : filtered.map(function (s) {
    var isActive = selectedId === s.id;
    return /*#__PURE__*/React.createElement("div", {
      key: s.id,
      style: {
        display: 'grid',
        gridTemplateColumns: gridCols,
        padding: '10px 14px',
        alignItems: 'center',
        background: isActive ? '#201e16' : 'transparent',
        borderBottom: "1px dashed ".concat(HATCH)
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, s.name)), /*#__PURE__*/React.createElement("div", {
      style: {
        color: s.description ? INK : INK_MUTE
      }
    }, s.description || '—'), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'monospace'
      }
    }, s.total_duration.toFixed(1)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'monospace'
      }
    }, s.pedal_point_count), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'monospace'
      }
    }, s.button_event_count), /*#__PURE__*/React.createElement(RowActions, {
      isActive: isActive,
      onSelect: function onSelect() {
        return handleSelect(s);
      },
      onEdit: running ? null : function () {
        return handleEdit(s);
      },
      onCopy: function onCopy() {
        return handleCopy(s);
      },
      onDelete: running ? null : function () {
        return setConfirmDelete(s);
      }
    }));
  }))), confirmDelete && /*#__PURE__*/React.createElement(window.ConfirmStopPopup, {
    message: "\u300C".concat(confirmDelete.name, "\u300D\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F"),
    onYes: function onYes() {
      return doDelete(confirmDelete);
    },
    onNo: function onNo() {
      return setConfirmDelete(null);
    }
  }));
}

// 新規作成・編集共通の統合タイムライン表エディタ
// initial: ScheduleDetailResponse | null（あり=編集/PUT、なし=新規/POST）
function ScheduleEditForm(_ref) {
  var _initial$name, _initial$description;
  var initial = _ref.initial,
    onCancel = _ref.onCancel,
    onSaved = _ref.onSaved;
  var _React2 = React,
    useState = _React2.useState;
  var _window2 = window,
    INK = _window2.INK,
    INK_SOFT = _window2.INK_SOFT,
    INK_MUTE = _window2.INK_MUTE,
    PAPER = _window2.PAPER,
    PAPER_2 = _window2.PAPER_2,
    HATCH = _window2.HATCH,
    Box = _window2.Box,
    Btn = _window2.Btn,
    H2 = _window2.H2,
    Note = _window2.Note,
    Input = _window2.Input;
  var isEdit = !!initial;
  var initialConverted = initial ? apiToRows(initial) : null;
  var _useState11 = useState((_initial$name = initial === null || initial === void 0 ? void 0 : initial.name) !== null && _initial$name !== void 0 ? _initial$name : ''),
    _useState12 = _slicedToArray(_useState11, 2),
    name = _useState12[0],
    setName = _useState12[1];
  var _useState13 = useState((_initial$description = initial === null || initial === void 0 ? void 0 : initial.description) !== null && _initial$description !== void 0 ? _initial$description : ''),
    _useState14 = _slicedToArray(_useState13, 2),
    desc = _useState14[0],
    setDesc = _useState14[1];
  var _useState15 = useState(function () {
      return initialConverted ? initialConverted.rows : [{
        time_s: 0,
        accel: 0,
        brake: 0,
        buttons: {}
      }];
    }),
    _useState16 = _slicedToArray(_useState15, 2),
    rows = _useState16[0],
    setRows = _useState16[1];
  var _useState17 = useState(function () {
      return initialConverted ? initialConverted.visibleChannels : DEFAULT_COLUMNS.slice();
    }),
    _useState18 = _slicedToArray(_useState17, 2),
    visibleChannels = _useState18[0],
    setVisibleChannels = _useState18[1];
  var _useState19 = useState([]),
    _useState20 = _slicedToArray(_useState19, 2),
    errors = _useState20[0],
    setErrors = _useState20[1];
  var _useState21 = useState(false),
    _useState22 = _slicedToArray(_useState21, 2),
    saving = _useState22[0],
    setSaving = _useState22[1];
  var errorSet = new Set(errors.filter(function (e) {
    return e.rowIdx !== undefined;
  }).map(function (e) {
    return "".concat(e.rowIdx, ":").concat(e.field || '');
  }));
  var cellStyle = function cellStyle(rowIdx, field) {
    return _objectSpread(_objectSpread({}, numberInputStyle), {}, {
      borderColor: errorSet.has("".concat(rowIdx, ":").concat(field)) ? '#b04040' : HATCH
    });
  };
  function updateRow(idx, patch) {
    setRows(function (rs) {
      return rs.map(function (r, i) {
        return i === idx ? _objectSpread(_objectSpread({}, r), patch) : r;
      });
    });
  }
  function toggleButton(idx, ch) {
    setRows(function (rs) {
      return rs.map(function (r, i) {
        if (i !== idx) return r;
        var turningOn = !r.buttons[ch];
        var buttons = _objectSpread({}, r.buttons);
        if (turningOn && EXCLUSIVE_COLUMNS.includes(ch)) {
          // P/N/D は同一行で共存不可。最後に押したONを優先し他は自動OFF
          EXCLUSIVE_COLUMNS.forEach(function (c) {
            if (c !== ch) buttons[c] = false;
          });
        }
        buttons[ch] = turningOn;
        return _objectSpread(_objectSpread({}, r), {}, {
          buttons: buttons
        });
      });
    });
  }
  function insertRowBelow(idx) {
    setRows(function (rs) {
      var prev = rs[idx];
      var newRow = {
        time_s: round2(prev.time_s + 1.0),
        accel: prev.accel,
        brake: prev.brake,
        buttons: _objectSpread({}, prev.buttons)
      };
      var copy = rs.slice();
      copy.splice(idx + 1, 0, newRow);
      return copy;
    });
  }
  function deleteRow(idx) {
    setRows(function (rs) {
      return rs.length <= 1 ? rs : rs.filter(function (_, i) {
        return i !== idx;
      });
    });
  }
  function handleSave() {
    return _handleSave.apply(this, arguments);
  }
  function _handleSave() {
    _handleSave = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var _validateSchedule, errs, _rowsToApi, pedal_points, button_events, payload, r, _t;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            _validateSchedule = validateSchedule(name, rows), errs = _validateSchedule.errors;
            setErrors(errs);
            if (!(errs.length > 0)) {
              _context5.n = 1;
              break;
            }
            window.showToast(errs[0].message, 'error');
            return _context5.a(2);
          case 1:
            _rowsToApi = rowsToApi(rows, visibleChannels), pedal_points = _rowsToApi.pedal_points, button_events = _rowsToApi.button_events;
            payload = {
              name: name.trim(),
              description: desc,
              pedal_points: pedal_points,
              button_events: button_events
            };
            setSaving(true);
            if (!isEdit) {
              _context5.n = 3;
              break;
            }
            _context5.n = 2;
            return window.apiFetch('PUT', "/api/v1/schedules/".concat(initial.id), payload);
          case 2:
            _t = _context5.v;
            _context5.n = 5;
            break;
          case 3:
            _context5.n = 4;
            return window.apiFetch('POST', '/api/v1/schedules/', payload);
          case 4:
            _t = _context5.v;
          case 5:
            r = _t;
            setSaving(false);
            if (r) {
              window.showToast("\u300C".concat(r.name, "\u300D\u3092").concat(isEdit ? '更新' : '作成', "\u3057\u307E\u3057\u305F"), 'success');
              onSaved();
            }
          case 6:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    return _handleSave.apply(this, arguments);
  }
  var totalDuration = rows.length ? rows[rows.length - 1].time_s : 0;
  var intervals = computeIntervals(rows, visibleChannels);
  var pedalSegments = computePedalSegments(rows);
  var gridCols = "84px 84px 84px ".concat(visibleChannels.map(function () {
    return '92px';
  }).join(' '), " 1fr");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: onCancel
  }, "\u2190 \u4E00\u89A7\u306B\u623B\u308B"), /*#__PURE__*/React.createElement(H2, null, isEdit ? 'スケジュール編集' : 'スケジュール新規作成')), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "\u540D\u524D",
    value: name,
    onChange: function onChange(v) {
      return setName(v);
    },
    width: 260
  }), /*#__PURE__*/React.createElement(Input, {
    label: "\u8AAC\u660E",
    value: desc,
    onChange: function onChange(v) {
      return setDesc(v);
    },
    width: 360
  }))), /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: 16,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: INK_SOFT
    }
  }, "\u30BF\u30A4\u30E0\u30E9\u30A4\u30F3\uFF08", rows.length, " \u884C / \u7DCF\u6642\u9593 ", totalDuration.toFixed(1), "s\uFF09")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 'fit-content'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: gridCols,
      gap: 6,
      borderBottom: "1px solid ".concat(INK),
      padding: '4px 4px 8px',
      fontSize: 13,
      fontWeight: 700,
      color: INK_SOFT
    }
  }, /*#__PURE__*/React.createElement("div", null, "\u6642\u523B[s]"), /*#__PURE__*/React.createElement("div", null, "Acc[%]"), /*#__PURE__*/React.createElement("div", null, "Brk[%]"), visibleChannels.map(function (ch) {
    return /*#__PURE__*/React.createElement("div", {
      key: ch,
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", null, columnLabel(ch)));
  }), /*#__PURE__*/React.createElement("div", null, "\u64CD\u4F5C")), rows.map(function (r, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      style: {
        display: 'grid',
        gridTemplateColumns: gridCols,
        gap: 6,
        padding: '6px 4px',
        borderBottom: "1px dashed ".concat(HATCH),
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "0",
      step: "0.1",
      value: r.time_s,
      onChange: function onChange(e) {
        return updateRow(idx, {
          time_s: Number(e.target.value)
        });
      },
      style: cellStyle(idx, 'time_s')
    }), /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "0",
      max: "100",
      step: "1",
      value: r.accel,
      onChange: function onChange(e) {
        return updateRow(idx, {
          accel: Number(e.target.value)
        });
      },
      style: cellStyle(idx, 'accel')
    }), /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "0",
      max: "100",
      step: "1",
      value: r.brake,
      onChange: function onChange(e) {
        return updateRow(idx, {
          brake: Number(e.target.value)
        });
      },
      style: cellStyle(idx, 'brake')
    }), visibleChannels.map(function (ch) {
      var on = !!r.buttons[ch];
      return /*#__PURE__*/React.createElement("div", {
        key: ch,
        onClick: function onClick() {
          return toggleButton(idx, ch);
        },
        style: {
          cursor: 'pointer',
          textAlign: 'center',
          padding: '5px 4px',
          borderRadius: 4,
          userSelect: 'none',
          fontSize: 13,
          fontWeight: on ? 700 : 400,
          background: on ? 'rgba(200,146,42,0.16)' : 'transparent',
          border: "1px solid ".concat(on ? '#c8922a' : 'transparent'),
          color: on ? '#c8922a' : INK_MUTE
        }
      }, on ? '● ON' : '—');
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(Btn, {
      onClick: function onClick() {
        return insertRowBelow(idx);
      },
      style: {
        padding: '4px 10px'
      }
    }, "\uFF0B"), /*#__PURE__*/React.createElement(Btn, {
      danger: true,
      disabled: rows.length <= 1,
      onClick: function onClick() {
        return deleteRow(idx);
      },
      style: {
        padding: '4px 10px'
      }
    }, "\u2715")));
  })))), /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: 16,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: INK_SOFT,
      marginBottom: 10
    }
  }, "\u30DA\u30C0\u30EB\u958B\u5EA6\u30FB\u30DC\u30BF\u30F3\u62BC\u4E0B\u30D7\u30EC\u30D3\u30E5\u30FC"), [{
    key: 'accel',
    label: 'Acc',
    color: '#78c8f0'
  }, {
    key: 'brake',
    label: 'Brk',
    color: '#f07070'
  }].map(function (_ref2) {
    var key = _ref2.key,
      label = _ref2.label,
      color = _ref2.color;
    var span = Math.max(totalDuration, 0.001);
    var startKey = "".concat(key, "Start"),
      endKey = "".concat(key, "End");
    return /*#__PURE__*/React.createElement("div", {
      key: key,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 84,
        fontSize: 13,
        color: INK_SOFT,
        flexShrink: 0
      }
    }, label), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        flex: 1,
        height: 18,
        background: PAPER,
        border: "1px solid ".concat(HATCH),
        borderRadius: 3
      }
    }, pedalSegments.map(function (seg, i) {
      var left = seg.start / span * 100;
      var width = (seg.end - seg.start) / span * 100;
      var opStart = Math.max(0, Math.min(1, seg[startKey] / 100));
      var opEnd = Math.max(0, Math.min(1, seg[endKey] / 100));
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        title: "".concat(seg.start.toFixed(1), "s: ").concat(seg[startKey].toFixed(0), "% \u2192 ").concat(seg.end.toFixed(1), "s: ").concat(seg[endKey].toFixed(0), "%"),
        style: {
          position: 'absolute',
          left: "".concat(left, "%"),
          width: "".concat(Math.max(width, 0.6), "%"),
          top: 0,
          bottom: 0,
          background: "linear-gradient(to right, ".concat(color).concat(Math.round(opStart * 255).toString(16).padStart(2, '0'), ", ").concat(color).concat(Math.round(opEnd * 255).toString(16).padStart(2, '0'), ")")
        }
      });
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 190,
        fontSize: 12,
        color: INK_SOFT,
        flexShrink: 0
      }
    }, rows.length ? "".concat(Math.min.apply(Math, _toConsumableArray(rows.map(function (r) {
      return r[key];
    }))).toFixed(0), "\u301C").concat(Math.max.apply(Math, _toConsumableArray(rows.map(function (r) {
      return r[key];
    }))).toFixed(0), "%") : '—'));
  }), visibleChannels.map(function (ch) {
    var chIntervals = intervals.filter(function (iv) {
      return iv.channel === ch;
    });
    var span = Math.max(totalDuration, 0.001);
    return /*#__PURE__*/React.createElement("div", {
      key: ch,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 84,
        fontSize: 13,
        color: INK_SOFT,
        flexShrink: 0
      }
    }, columnLabel(ch)), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        flex: 1,
        height: 18,
        background: PAPER,
        border: "1px solid ".concat(HATCH),
        borderRadius: 3
      }
    }, chIntervals.map(function (iv, i) {
      var left = iv.start / span * 100;
      var width = iv.end === null ? 100 - left : (iv.end - iv.start) / span * 100;
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        title: "".concat(iv.start.toFixed(1), "s\u301C").concat(iv.end === null ? '?' : iv.end.toFixed(1) + 's'),
        style: {
          position: 'absolute',
          left: "".concat(left, "%"),
          width: "".concat(Math.max(width, 0.6), "%"),
          top: 0,
          bottom: 0,
          background: iv.end === null ? '#b04040' : '#c8922a',
          opacity: 0.85,
          borderRadius: 2
        }
      });
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 190,
        fontSize: 12,
        color: INK_SOFT,
        flexShrink: 0
      }
    }, chIntervals.length === 0 ? '—' : chIntervals.map(function (iv) {
      return "".concat(iv.start.toFixed(1), "\u301C").concat(iv.end === null ? '未終了' : iv.end.toFixed(1) + 's');
    }).join(', ')));
  })), errors.length > 0 && /*#__PURE__*/React.createElement(Note, {
    style: {
      marginTop: 16
    }
  }, errors[0].message)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: onCancel
  }, "\u30AD\u30E3\u30F3\u30BB\u30EB"), /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    big: true,
    disabled: saving,
    onClick: handleSave
  }, saving ? '保存中…' : '保存')));
}
var numberInputStyle = {
  width: '100%',
  padding: '5px 6px',
  textAlign: 'right',
  border: "1px solid ".concat(window.HATCH),
  borderRadius: 4,
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 13,
  background: window.PAPER,
  color: window.INK,
  outline: 'none'
};
var selectStyle = {
  padding: '5px 10px',
  fontSize: 13,
  border: "1px solid ".concat(window.HATCH),
  borderRadius: 4,
  fontFamily: 'inherit',
  background: window.PAPER,
  color: window.INK,
  outline: 'none'
};

// ── シーケンス（走行モード／タイムスケジュールを順に並べる） ────────
// 作成・編集・一覧・削除・保存。実行は自動運転画面（段6）。

var SEQ_KIND_LABEL = {
  mode: '走行モード',
  schedule: 'スケジュール'
};
var SEQ_KIND_COLOR = {
  mode: '#78c8f0',
  schedule: '#c8922a'
};

// 秒を mm:ss に整形
function fmtMMSS(sec) {
  var s = Math.round(sec);
  var m = Math.floor(s / 60);
  return "".concat(String(m).padStart(2, '0'), ":").concat(String(s % 60).padStart(2, '0'));
}
function SequenceScreen() {
  var _React3 = React,
    useState = _React3.useState,
    useEffect = _React3.useEffect,
    useContext = _React3.useContext;
  var _window3 = window,
    INK = _window3.INK,
    INK_SOFT = _window3.INK_SOFT,
    INK_MUTE = _window3.INK_MUTE,
    PAPER = _window3.PAPER,
    PAPER_2 = _window3.PAPER_2,
    HATCH = _window3.HATCH,
    Box = _window3.Box,
    Btn = _window3.Btn;
  var _useContext2 = useContext(window.AppContext),
    activeModeId = _useContext2.activeModeId,
    activeModeKind = _useContext2.activeModeKind,
    setActiveModeId = _useContext2.setActiveModeId,
    setActiveModeName = _useContext2.setActiveModeName,
    setActiveModeKind = _useContext2.setActiveModeKind;
  var selectedId = activeModeKind === 'sequence' ? activeModeId : null;
  function handleSelect(s) {
    setActiveModeId(s.id);
    setActiveModeName(s.name);
    setActiveModeKind('sequence');
    window.showToast("\u300C".concat(s.name, "\u300D\u3092\u9078\u629E\u3057\u307E\u3057\u305F\u3002\u81EA\u52D5\u904B\u8EE2\u30DA\u30FC\u30B8\u3067\u958B\u59CB\u3067\u304D\u307E\u3059"), 'success');
  }
  var _useState23 = useState([]),
    _useState24 = _slicedToArray(_useState23, 2),
    sequences = _useState24[0],
    setSequences = _useState24[1];
  var _useState25 = useState(true),
    _useState26 = _slicedToArray(_useState25, 2),
    loading = _useState26[0],
    setLoading = _useState26[1];
  var _useState27 = useState('list'),
    _useState28 = _slicedToArray(_useState27, 2),
    mode = _useState28[0],
    setMode = _useState28[1]; // list | create | edit
  var _useState29 = useState(null),
    _useState30 = _slicedToArray(_useState29, 2),
    editTarget = _useState30[0],
    setEditTarget = _useState30[1];
  var _useState31 = useState(''),
    _useState32 = _slicedToArray(_useState31, 2),
    search = _useState32[0],
    setSearch = _useState32[1];
  var _useState33 = useState(null),
    _useState34 = _slicedToArray(_useState33, 2),
    confirmDelete = _useState34[0],
    setConfirmDelete = _useState34[1]; // 削除確認中の行
  function refresh() {
    return _refresh2.apply(this, arguments);
  }
  function _refresh2() {
    _refresh2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
      var data;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            setLoading(true);
            _context6.n = 1;
            return window.apiFetch('GET', '/api/v1/sequences/');
          case 1:
            data = _context6.v;
            setSequences(data || []);
            setLoading(false);
          case 2:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    return _refresh2.apply(this, arguments);
  }
  useEffect(function () {
    refresh();
  }, []);
  function doDelete(_x4) {
    return _doDelete2.apply(this, arguments);
  }
  function _doDelete2() {
    _doDelete2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(s) {
      var r;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            _context7.n = 1;
            return window.apiFetch('DELETE', "/api/v1/sequences/".concat(s.id));
          case 1:
            r = _context7.v;
            setConfirmDelete(null);
            if (r !== null) {
              window.showToast('シーケンスを削除しました', 'success');
              if (activeModeKind === 'sequence' && activeModeId === s.id) {
                setActiveModeId(null);
                setActiveModeName(null);
              }
              refresh();
            }
          case 2:
            return _context7.a(2);
        }
      }, _callee7);
    }));
    return _doDelete2.apply(this, arguments);
  }
  function handleEdit(_x5) {
    return _handleEdit2.apply(this, arguments);
  }
  function _handleEdit2() {
    _handleEdit2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(s) {
      var detail;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            _context8.n = 1;
            return window.apiFetch('GET', "/api/v1/sequences/".concat(s.id));
          case 1:
            detail = _context8.v;
            if (detail) {
              setEditTarget(detail);
              setMode('edit');
            }
          case 2:
            return _context8.a(2);
        }
      }, _callee8);
    }));
    return _handleEdit2.apply(this, arguments);
  }
  if (mode === 'create' || mode === 'edit') {
    return /*#__PURE__*/React.createElement(SequenceEditForm, {
      initial: mode === 'edit' ? editTarget : null,
      onCancel: function onCancel() {
        setMode('list');
        setEditTarget(null);
      },
      onSaved: function onSaved() {
        setMode('list');
        setEditTarget(null);
        refresh();
      }
    });
  }
  var gridCols = 'minmax(0, 2fr) minmax(0, 1.8fr) minmax(0, 0.7fr) minmax(0, 1.2fr) minmax(0, 0.9fr) 220px';
  var q = search.trim().toLowerCase();
  var filtered = sequences.filter(function (s) {
    return s.name.toLowerCase().includes(q) || (s.description || '').toLowerCase().includes(q);
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: search,
    onChange: function onChange(e) {
      return setSearch(e.target.value);
    },
    placeholder: "\u540D\u524D\u30FB\u8AAC\u660E\u3067\u691C\u7D22\u2026",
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
  }), /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    big: true,
    onClick: function onClick() {
      return setMode('create');
    }
  }, "\uFF0B \u65B0\u898F\u4F5C\u6210")), /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: gridCols,
      borderBottom: "1px solid ".concat(INK),
      padding: '10px 14px',
      background: PAPER_2,
      fontSize: 14,
      fontWeight: 700,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", null, "\u540D\u524D"), /*#__PURE__*/React.createElement("div", null, "\u8AAC\u660E"), /*#__PURE__*/React.createElement("div", null, "\u6BB5\u6570"), /*#__PURE__*/React.createElement("div", null, "\u5408\u8A08\u6642\u9593"), /*#__PURE__*/React.createElement("div", null, "\u7E70\u308A\u8FD4\u3057"), /*#__PURE__*/React.createElement("div", null, "\u64CD\u4F5C")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1,
      minHeight: 0
    }
  }, loading ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 14px',
      color: INK_SOFT,
      fontSize: 14
    }
  }, "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026") : filtered.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 14px',
      color: INK_SOFT,
      fontSize: 14
    }
  }, sequences.length === 0 ? 'シーケンスがありません。「新規作成」から追加してください。' : "\u300C".concat(search, "\u300D\u306B\u4E00\u81F4\u3059\u308B\u30B7\u30FC\u30B1\u30F3\u30B9\u304C\u3042\u308A\u307E\u305B\u3093\u3002")) : filtered.map(function (s) {
    return /*#__PURE__*/React.createElement("div", {
      key: s.id,
      style: {
        display: 'grid',
        gridTemplateColumns: gridCols,
        padding: '10px 14px',
        alignItems: 'center',
        borderBottom: "1px dashed ".concat(HATCH)
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, s.name), s.has_missing && /*#__PURE__*/React.createElement("div", {
      style: {
        color: '#f07070',
        fontSize: 12,
        fontWeight: 700
      }
    }, "\u898B\u3064\u304B\u3089\u306A\u3044\u6BB5\u3042\u308A")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: s.description ? INK : INK_MUTE
      }
    }, s.description || '—'), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'monospace'
      }
    }, s.steps.length), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'monospace'
      }
    }, fmtMMSS(s.total_duration), "\uFF08", s.total_duration.toFixed(1), "s\uFF09"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'monospace'
      }
    }, "\xD7 ", s.repeat), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(Btn, {
      primary: selectedId === s.id,
      disabled: s.has_missing,
      onClick: function onClick() {
        return handleSelect(s);
      }
    }, "\u9078\u629E"), /*#__PURE__*/React.createElement(Btn, {
      onClick: function onClick() {
        return handleEdit(s);
      }
    }, "\u7DE8\u96C6"), /*#__PURE__*/React.createElement(Btn, {
      danger: true,
      onClick: function onClick() {
        return setConfirmDelete(s);
      }
    }, "\u524A\u9664")));
  }))), confirmDelete && /*#__PURE__*/React.createElement(window.ConfirmStopPopup, {
    message: "\u300C".concat(confirmDelete.name, "\u300D\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F"),
    onYes: function onYes() {
      return doDelete(confirmDelete);
    },
    onNo: function onNo() {
      return setConfirmDelete(null);
    }
  }));
}

// 新規作成・編集共通のシーケンスエディタ
// initial: SequenceResponse | null（あり=編集/PUT、なし=新規/POST）
// 繰り返し回数として有効か（1 以上の整数。空・0・負・小数は無効）
var isValidRepeat = function isValidRepeat(v) {
  return v !== '' && Number.isInteger(Number(v)) && Number(v) >= 1;
};
function SequenceEditForm(_ref3) {
  var _initial$name2, _initial$description2, _initial$repeat;
  var initial = _ref3.initial,
    onCancel = _ref3.onCancel,
    onSaved = _ref3.onSaved;
  var _React4 = React,
    useState = _React4.useState,
    useEffect = _React4.useEffect;
  var _window4 = window,
    INK = _window4.INK,
    INK_SOFT = _window4.INK_SOFT,
    PAPER = _window4.PAPER,
    PAPER_2 = _window4.PAPER_2,
    HATCH = _window4.HATCH,
    Box = _window4.Box,
    Btn = _window4.Btn,
    H2 = _window4.H2,
    Note = _window4.Note,
    Input = _window4.Input;
  var isEdit = !!initial;
  var _useState35 = useState((_initial$name2 = initial === null || initial === void 0 ? void 0 : initial.name) !== null && _initial$name2 !== void 0 ? _initial$name2 : ''),
    _useState36 = _slicedToArray(_useState35, 2),
    name = _useState36[0],
    setName = _useState36[1];
  var _useState37 = useState((_initial$description2 = initial === null || initial === void 0 ? void 0 : initial.description) !== null && _initial$description2 !== void 0 ? _initial$description2 : ''),
    _useState38 = _slicedToArray(_useState37, 2),
    desc = _useState38[0],
    setDesc = _useState38[1];
  var _useState39 = useState((_initial$repeat = initial === null || initial === void 0 ? void 0 : initial.repeat) !== null && _initial$repeat !== void 0 ? _initial$repeat : 1),
    _useState40 = _slicedToArray(_useState39, 2),
    repeat = _useState40[0],
    setRepeat = _useState40[1];
  var _useState41 = useState(function () {
      return initial ? initial.steps.map(function (s) {
        return {
          kind: s.kind,
          ref_id: s.ref_id,
          repeat: s.repeat
        };
      }) : [];
    }),
    _useState42 = _slicedToArray(_useState41, 2),
    steps = _useState42[0],
    setSteps = _useState42[1];
  var _useState43 = useState(null),
    _useState44 = _slicedToArray(_useState43, 2),
    modes = _useState44[0],
    setModes = _useState44[1]; // null=読み込み中
  var _useState45 = useState(null),
    _useState46 = _slicedToArray(_useState45, 2),
    schedules = _useState46[0],
    setSchedules = _useState46[1];
  var _useState47 = useState(false),
    _useState48 = _slicedToArray(_useState47, 2),
    saving = _useState48[0],
    setSaving = _useState48[1];
  var _useState49 = useState(''),
    _useState50 = _slicedToArray(_useState49, 2),
    refQuery = _useState50[0],
    setRefQuery = _useState50[1]; // 参照先の検索
  var _useState51 = useState(false),
    _useState52 = _slicedToArray(_useState51, 2),
    refAsc = _useState52[0],
    setRefAsc = _useState52[1]; // 参照先の並び（名前。既定は降順）

  useEffect(function () {
    _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
      var m, s;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            _context9.n = 1;
            return window.apiFetch('GET', '/api/v1/modes/');
          case 1:
            m = _context9.v;
            _context9.n = 2;
            return window.apiFetch('GET', '/api/v1/schedules/');
          case 2:
            s = _context9.v;
            setModes(m || []);
            setSchedules(s || []);
          case 3:
            return _context9.a(2);
        }
      }, _callee9);
    }))();
  }, []);
  var loaded = modes !== null && schedules !== null;
  var optionsOf = function optionsOf(kind) {
    return (kind === 'mode' ? modes : schedules) || [];
  };
  // 参照先の選択肢: 名前で並べ替え・検索（選択中のものは絞り込みで消えても残す）
  var refOptionsOf = function refOptionsOf(kind, selectedId) {
    var q = refQuery.trim().toLowerCase();
    var list = optionsOf(kind).filter(function (o) {
      return o.id === selectedId || !q || o.name.toLowerCase().includes(q);
    }).slice().sort(function (a, b) {
      return (refAsc ? 1 : -1) * a.name.localeCompare(b.name, 'ja', {
        numeric: true
      });
    });
    return list;
  };

  // 参照先の解決（一覧にある=存在。長さは現在の値）
  function resolve(step) {
    var found = optionsOf(step.kind).find(function (o) {
      return o.id === step.ref_id;
    });
    return found ? {
      name: found.name,
      duration: found.total_duration,
      missing: false
    } : {
      name: '（見つからない）',
      duration: 0,
      missing: true
    };
  }
  function addStep(kind) {
    var opts = optionsOf(kind);
    if (opts.length === 0) {
      window.showToast("\u8FFD\u52A0\u3067\u304D\u308B".concat(SEQ_KIND_LABEL[kind], "\u304C\u3042\u308A\u307E\u305B\u3093"), 'error');
      return;
    }
    setSteps(function (ss) {
      return [].concat(_toConsumableArray(ss), [{
        kind: kind,
        ref_id: opts[0].id,
        repeat: 1
      }]);
    });
  }
  function updateStep(idx, patch) {
    setSteps(function (ss) {
      return ss.map(function (s, i) {
        return i === idx ? _objectSpread(_objectSpread({}, s), patch) : s;
      });
    });
  }

  // 種類を切り替えたら参照先はその種類の先頭にする
  function changeKind(idx, kind) {
    var opts = optionsOf(kind);
    updateStep(idx, {
      kind: kind,
      ref_id: opts.length ? opts[0].id : ''
    });
  }
  function moveStep(idx, delta) {
    setSteps(function (ss) {
      var to = idx + delta;
      if (to < 0 || to >= ss.length) return ss;
      var copy = ss.slice();
      var _ref5 = [copy[to], copy[idx]];
      copy[idx] = _ref5[0];
      copy[to] = _ref5[1];
      return copy;
    });
  }
  function deleteStep(idx) {
    setSteps(function (ss) {
      return ss.filter(function (_, i) {
        return i !== idx;
      });
    });
  }
  var resolved = steps.map(resolve);
  var onePass = steps.reduce(function (acc, s, i) {
    return acc + resolved[i].duration * Number(s.repeat);
  }, 0);
  var totalDuration = onePass * Number(repeat);
  var repeatInvalid = !isValidRepeat(repeat);
  var stepRepeatInvalid = function stepRepeatInvalid(s) {
    return !isValidRepeat(s.repeat);
  };
  var hasMissing = loaded && resolved.some(function (r) {
    return r.missing;
  });
  function handleSave() {
    return _handleSave2.apply(this, arguments);
  }
  function _handleSave2() {
    _handleSave2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
      var i, payload, r, _t2;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            if (name.trim()) {
              _context0.n = 1;
              break;
            }
            window.showToast('名前を入力してください', 'error');
            return _context0.a(2);
          case 1:
            if (!(steps.length === 0)) {
              _context0.n = 2;
              break;
            }
            window.showToast('段を 1 つ以上追加してください', 'error');
            return _context0.a(2);
          case 2:
            if (!hasMissing) {
              _context0.n = 3;
              break;
            }
            i = resolved.findIndex(function (r) {
              return r.missing;
            });
            window.showToast("".concat(i + 1, " \u6BB5\u76EE\u306E\u53C2\u7167\u5148\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u9078\u3073\u76F4\u3059\u304B\u524A\u9664\u3057\u3066\u304F\u3060\u3055\u3044"), 'error');
            return _context0.a(2);
          case 3:
            if (!(repeatInvalid || steps.some(stepRepeatInvalid))) {
              _context0.n = 4;
              break;
            }
            window.showToast('繰り返し回数は 1 以上の整数にしてください', 'error');
            return _context0.a(2);
          case 4:
            payload = {
              name: name.trim(),
              description: desc,
              repeat: Number(repeat),
              steps: steps.map(function (s) {
                return {
                  kind: s.kind,
                  ref_id: s.ref_id,
                  repeat: Number(s.repeat)
                };
              })
            };
            setSaving(true);
            if (!isEdit) {
              _context0.n = 6;
              break;
            }
            _context0.n = 5;
            return window.apiFetch('PUT', "/api/v1/sequences/".concat(initial.id), payload);
          case 5:
            _t2 = _context0.v;
            _context0.n = 8;
            break;
          case 6:
            _context0.n = 7;
            return window.apiFetch('POST', '/api/v1/sequences/', payload);
          case 7:
            _t2 = _context0.v;
          case 8:
            r = _t2;
            setSaving(false);
            if (r) {
              window.showToast("\u300C".concat(r.name, "\u300D\u3092").concat(isEdit ? '更新' : '作成', "\u3057\u307E\u3057\u305F"), 'success');
              onSaved();
            }
          case 9:
            return _context0.a(2);
        }
      }, _callee0);
    }));
    return _handleSave2.apply(this, arguments);
  }
  var gridCols = '130px minmax(200px, 1fr) 90px 150px 150px';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: onCancel
  }, "\u2190 \u4E00\u89A7\u306B\u623B\u308B"), /*#__PURE__*/React.createElement(H2, null, isEdit ? 'シーケンス編集' : 'シーケンス新規作成')), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "\u540D\u524D",
    value: name,
    onChange: function onChange(v) {
      return setName(v);
    },
    width: 260
  }), /*#__PURE__*/React.createElement(Input, {
    label: "\u8AAC\u660E",
    value: desc,
    onChange: function onChange(v) {
      return setDesc(v);
    },
    width: 360
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3,
      width: 160
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: INK_SOFT
    }
  }, "\u5168\u4F53\u306E\u7E70\u308A\u8FD4\u3057\u56DE\u6570"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: "1",
    step: "1",
    value: repeat,
    onChange: function onChange(e) {
      return setRepeat(e.target.value === '' ? '' : Number(e.target.value));
    },
    style: {
      width: '100%',
      padding: '6px 10px',
      borderRadius: 4,
      fontSize: 14,
      border: "1px solid ".concat(repeatInvalid ? '#b04040' : HATCH),
      fontFamily: "'JetBrains Mono', monospace",
      background: PAPER,
      color: window.INK,
      outline: 'none'
    }
  })))), /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: 16,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: INK_SOFT
    }
  }, "\u6BB5\uFF08", steps.length, " \u6BB5\uFF09"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    disabled: !loaded,
    onClick: function onClick() {
      return addStep('mode');
    }
  }, "\uFF0B \u8D70\u884C\u30E2\u30FC\u30C9\u3092\u8FFD\u52A0"), /*#__PURE__*/React.createElement(Btn, {
    disabled: !loaded,
    onClick: function onClick() {
      return addStep('schedule');
    }
  }, "\uFF0B \u30B9\u30B1\u30B8\u30E5\u30FC\u30EB\u3092\u8FFD\u52A0"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: INK_SOFT
    }
  }, "\u53C2\u7167\u5148\u306E\u9078\u629E\u80A2"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: refQuery,
    onChange: function onChange(e) {
      return setRefQuery(e.target.value);
    },
    placeholder: "\u540D\u524D\u3067\u691C\u7D22\u2026",
    style: _objectSpread(_objectSpread({}, selectStyle), {}, {
      width: 200,
      padding: '5px 10px'
    })
  }), /*#__PURE__*/React.createElement(Btn, {
    onClick: function onClick() {
      return setRefAsc(function (a) {
        return !a;
      });
    },
    style: {
      padding: '4px 10px'
    }
  }, "\u53C2\u7167\u5148\u306E\u4E26\u3073: \u540D\u524D", refAsc ? ' ↑' : ' ↓')), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 'fit-content'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: gridCols,
      gap: 8,
      borderBottom: "1px solid ".concat(INK),
      padding: '4px 4px 8px',
      fontSize: 13,
      fontWeight: 700,
      color: INK_SOFT
    }
  }, /*#__PURE__*/React.createElement("div", null, "\u7A2E\u985E"), /*#__PURE__*/React.createElement("div", null, "\u53C2\u7167\u5148"), /*#__PURE__*/React.createElement("div", null, "\u7E70\u308A\u8FD4\u3057"), /*#__PURE__*/React.createElement("div", null, "\u9577\u3055"), /*#__PURE__*/React.createElement("div", null, "\u64CD\u4F5C")), steps.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 4px',
      color: INK_SOFT,
      fontSize: 14
    }
  }, "\u6BB5\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u4E0A\u306E\u30DC\u30BF\u30F3\u304B\u3089\u8FFD\u52A0\u3057\u3066\u304F\u3060\u3055\u3044\u3002"), steps.map(function (s, idx) {
    var r = resolved[idx];
    var missing = loaded && r.missing;
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      style: {
        display: 'grid',
        gridTemplateColumns: gridCols,
        gap: 8,
        padding: '6px 4px',
        borderBottom: "1px dashed ".concat(HATCH),
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("select", {
      value: s.kind,
      onChange: function onChange(e) {
        return changeKind(idx, e.target.value);
      },
      style: selectStyle
    }, /*#__PURE__*/React.createElement("option", {
      value: "mode"
    }, SEQ_KIND_LABEL.mode), /*#__PURE__*/React.createElement("option", {
      value: "schedule"
    }, SEQ_KIND_LABEL.schedule)), /*#__PURE__*/React.createElement("select", {
      value: s.ref_id,
      onChange: function onChange(e) {
        return updateStep(idx, {
          ref_id: e.target.value
        });
      },
      style: _objectSpread(_objectSpread({}, selectStyle), {}, {
        borderColor: missing ? '#b04040' : HATCH,
        color: missing ? '#f07070' : window.INK
      })
    }, missing && /*#__PURE__*/React.createElement("option", {
      value: s.ref_id
    }, "\uFF08\u898B\u3064\u304B\u3089\u306A\u3044\uFF09"), refOptionsOf(s.kind, s.ref_id).map(function (o) {
      return /*#__PURE__*/React.createElement("option", {
        key: o.id,
        value: o.id
      }, o.name);
    })), /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "1",
      step: "1",
      value: s.repeat,
      onChange: function onChange(e) {
        return updateStep(idx, {
          repeat: e.target.value === '' ? '' : Number(e.target.value)
        });
      },
      style: _objectSpread(_objectSpread({}, numberInputStyle), {}, {
        borderColor: stepRepeatInvalid(s) ? '#b04040' : window.HATCH
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'monospace',
        fontSize: 13,
        color: missing ? '#f07070' : INK
      }
    }, missing ? '—' : "".concat(fmtMMSS(r.duration * Number(s.repeat)), "\uFF08").concat((r.duration * Number(s.repeat)).toFixed(1), "s\uFF09")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(Btn, {
      disabled: idx === 0,
      onClick: function onClick() {
        return moveStep(idx, -1);
      },
      style: {
        padding: '4px 10px'
      }
    }, "\u2191"), /*#__PURE__*/React.createElement(Btn, {
      disabled: idx === steps.length - 1,
      onClick: function onClick() {
        return moveStep(idx, 1);
      },
      style: {
        padding: '4px 10px'
      }
    }, "\u2193"), /*#__PURE__*/React.createElement(Btn, {
      danger: true,
      onClick: function onClick() {
        return deleteStep(idx);
      },
      style: {
        padding: '4px 10px'
      }
    }, "\u2715")));
  })))), /*#__PURE__*/React.createElement(Box, {
    style: {
      padding: 16,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: INK_SOFT
    }
  }, "\u30D7\u30EC\u30D3\u30E5\u30FC\uFF081 \u5468\u3076\u3093\u3002\u6BB5\u306E\u5E45\u306F \u9577\u3055\xD7\u7E70\u308A\u8FD4\u3057 \u306B\u6BD4\u4F8B\uFF09"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14
    }
  }, "\u5408\u8A08\u6642\u9593\uFF08\xD7 ", repeat === '' ? '—' : repeat, " \u5468\uFF09\uFF1A", /*#__PURE__*/React.createElement("b", {
    style: {
      fontFamily: 'monospace'
    }
  }, " ", fmtMMSS(totalDuration), "\uFF08", totalDuration.toFixed(1), "s\uFF09"))), steps.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: INK_SOFT,
      fontSize: 13
    }
  }, "\u2014") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height: 36,
      border: "1px solid ".concat(HATCH),
      borderRadius: 3,
      background: PAPER,
      overflow: 'hidden'
    }
  }, steps.map(function (s, idx) {
    var r = resolved[idx];
    var w = r.duration * Number(s.repeat);
    var missing = loaded && r.missing;
    var label = "".concat(r.name, " \xD7").concat(s.repeat === '' ? '—' : s.repeat);
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      title: "".concat(idx + 1, " \u6BB5\u76EE ").concat(SEQ_KIND_LABEL[s.kind], ": ").concat(label, "\uFF08").concat(w.toFixed(1), "s\uFF09"),
      style: {
        flex: "".concat(Math.max(w, 0.001), " 1 0"),
        minWidth: 40,
        background: missing ? '#b04040' : SEQ_KIND_COLOR[s.kind],
        color: '#14110a',
        fontSize: 12,
        fontWeight: 700,
        display: 'flex',
        alignItems: 'center',
        padding: '0 6px',
        borderRight: "1px solid ".concat(PAPER),
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis'
      }
    }, label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      marginTop: 8,
      fontSize: 12,
      color: INK_SOFT
    }
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: SEQ_KIND_COLOR.mode
    }
  }, "\u25A0"), " \u8D70\u884C\u30E2\u30FC\u30C9"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: SEQ_KIND_COLOR.schedule
    }
  }, "\u25A0"), " \u30B9\u30B1\u30B8\u30E5\u30FC\u30EB"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#b04040'
    }
  }, "\u25A0"), " \u898B\u3064\u304B\u3089\u306A\u3044"))), hasMissing && /*#__PURE__*/React.createElement(Note, {
    style: {
      marginTop: 16
    }
  }, "\u53C2\u7167\u5148\u304C\u898B\u3064\u304B\u3089\u306A\u3044\u6BB5\u304C\u3042\u308A\u307E\u3059\u3002\u9078\u3073\u76F4\u3059\u304B\u524A\u9664\u3059\u308B\u3068\u4FDD\u5B58\u3067\u304D\u307E\u3059\u3002")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: onCancel
  }, "\u30AD\u30E3\u30F3\u30BB\u30EB"), /*#__PURE__*/React.createElement(Btn, {
    primary: true,
    big: true,
    disabled: saving,
    onClick: handleSave
  }, saving ? '保存中…' : '保存')));
}
window.ScheduleScreen = ScheduleScreen;
window.ScheduleEditForm = ScheduleEditForm;
window.SequenceScreen = SequenceScreen;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl9zbGljZWRUb0FycmF5IiwiX2FycmF5V2l0aEhvbGVzIiwiX2l0ZXJhYmxlVG9BcnJheUxpbWl0IiwiX3Vuc3VwcG9ydGVkSXRlcmFibGVUb0FycmF5IiwiX25vbkl0ZXJhYmxlUmVzdCIsIm5leHQiLCJwdXNoIiwiQXJyYXkiLCJpc0FycmF5Iiwib3duS2V5cyIsImtleXMiLCJnZXRPd25Qcm9wZXJ0eVN5bWJvbHMiLCJmaWx0ZXIiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IiLCJfb2JqZWN0U3ByZWFkIiwiZm9yRWFjaCIsIl9kZWZpbmVQcm9wZXJ0eSIsImdldE93blByb3BlcnR5RGVzY3JpcHRvcnMiLCJkZWZpbmVQcm9wZXJ0aWVzIiwiX3RvUHJvcGVydHlLZXkiLCJfdG9QcmltaXRpdmUiLCJfdHlwZW9mIiwidG9QcmltaXRpdmUiLCJTdHJpbmciLCJOdW1iZXIiLCJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlciIsIl9uIiwiRiIsInMiLCJfYXJyYXlMaWtlVG9BcnJheSIsInRvU3RyaW5nIiwic2xpY2UiLCJjb25zdHJ1Y3RvciIsIm5hbWUiLCJmcm9tIiwidGVzdCIsIkJVVFRPTl9OQU1FUyIsInN0YXJ0IiwiUCIsIk4iLCJEIiwiREVGQVVMVF9DT0xVTU5TIiwiRVhDTFVTSVZFX0NPTFVNTlMiLCJjb2x1bW5MYWJlbCIsImtleSIsImNvbHVtbk9yZGVyIiwiYiIsImlhIiwiaW5kZXhPZiIsImliIiwibG9jYWxlQ29tcGFyZSIsInJvdW5kMiIsIk1hdGgiLCJyb3VuZCIsInJvd3NUb0FwaSIsInJvd3MiLCJ2aXNpYmxlQ2hhbm5lbHMiLCJwZWRhbF9wb2ludHMiLCJtYXAiLCJ0aW1lX3MiLCJhY2NlbF9vcGVuaW5nIiwiYWNjZWwiLCJicmFrZV9vcGVuaW5nIiwiYnJha2UiLCJidXR0b25fZXZlbnRzIiwiY2giLCJvblN0YXJ0IiwiX2l0ZXJhdG9yIiwiX3N0ZXAiLCJvbiIsImJ1dHRvbnMiLCJidXR0b24iLCJwcmVzc19kdXJhdGlvbl9zIiwiZXJyIiwic29ydCIsImFwaVRvUm93cyIsImRldGFpbCIsInBlZGFsUG9pbnRzIiwiYnV0dG9uRXZlbnRzIiwidGltZXMiLCJTZXQiLCJwcmVzc09mIiwiX2UkcHJlc3NfZHVyYXRpb25fcyIsImtleU9mIiwiYWRkIiwic29ydGVkVGltZXMiLCJpbnRlcnAiLCJsYXN0IiwiY2hhbm5lbHNVc2VkIiwiZW5kIiwicm93IiwiY29tcHV0ZUludGVydmFscyIsInJlc3VsdCIsIl9pdGVyYXRvcjIiLCJfc3RlcDIiLCJjaGFubmVsIiwiY29tcHV0ZVBlZGFsU2VnbWVudHMiLCJzZWdtZW50cyIsImFjY2VsU3RhcnQiLCJhY2NlbEVuZCIsImJyYWtlU3RhcnQiLCJicmFrZUVuZCIsInZhbGlkYXRlU2NoZWR1bGUiLCJlcnJvcnMiLCJ0cmltIiwibWVzc2FnZSIsInJvd0lkeCIsImZpZWxkIiwiY29uY2F0IiwidmFsdWVzIiwic29tZSIsIkJvb2xlYW4iLCJTY2hlZHVsZVNjcmVlbiIsIl9SZWFjdCIsIlJlYWN0IiwidXNlU3RhdGUiLCJ1c2VFZmZlY3QiLCJ1c2VDb250ZXh0IiwiX3VzZUNvbnRleHQiLCJ3aW5kb3ciLCJBcHBDb250ZXh0IiwiYXBpRmV0Y2giLCJyb2JvdFN0YXRlIiwiYWN0aXZlTW9kZUlkIiwiYWN0aXZlTW9kZUtpbmQiLCJzZXRBY3RpdmVNb2RlSWQiLCJzZXRBY3RpdmVNb2RlTmFtZSIsInNldEFjdGl2ZU1vZGVLaW5kIiwiX3dpbmRvdyIsIklOSyIsIklOS19TT0ZUIiwiSU5LX01VVEUiLCJQQVBFUiIsIlBBUEVSXzIiLCJIQVRDSCIsIkJveCIsIkJ0biIsIlJvd0FjdGlvbnMiLCJfdXNlU3RhdGUiLCJfdXNlU3RhdGUyIiwic2NoZWR1bGVzIiwic2V0U2NoZWR1bGVzIiwiX3VzZVN0YXRlMyIsIl91c2VTdGF0ZTQiLCJsb2FkaW5nIiwic2V0TG9hZGluZyIsIl91c2VTdGF0ZTUiLCJfdXNlU3RhdGU2IiwibW9kZSIsInNldE1vZGUiLCJfdXNlU3RhdGU3IiwiX3VzZVN0YXRlOCIsImVkaXRUYXJnZXQiLCJzZXRFZGl0VGFyZ2V0IiwiX3VzZVN0YXRlOSIsIl91c2VTdGF0ZTAiLCJzZWFyY2giLCJzZXRTZWFyY2giLCJfdXNlU3RhdGUxIiwiX3VzZVN0YXRlMTAiLCJjb25maXJtRGVsZXRlIiwic2V0Q29uZmlybURlbGV0ZSIsInJ1bm5pbmciLCJzZWxlY3RlZElkIiwicmVmcmVzaCIsIl9yZWZyZXNoIiwiX2NhbGxlZSIsImRhdGEiLCJfY29udGV4dCIsImhhbmRsZVNlbGVjdCIsImlkIiwic2hvd1RvYXN0IiwiZG9EZWxldGUiLCJfeCIsIl9kb0RlbGV0ZSIsIl9jYWxsZWUyIiwiX2NvbnRleHQyIiwiaGFuZGxlQ29weSIsIl94MiIsIl9oYW5kbGVDb3B5IiwiX2NhbGxlZTMiLCJfY29udGV4dDMiLCJkZXNjcmlwdGlvbiIsImhhbmRsZUVkaXQiLCJfeDMiLCJfaGFuZGxlRWRpdCIsIl9jYWxsZWU0IiwiX2NvbnRleHQ0IiwiY3JlYXRlRWxlbWVudCIsIlNjaGVkdWxlRWRpdEZvcm0iLCJpbml0aWFsIiwib25DYW5jZWwiLCJvblNhdmVkIiwiZ3JpZENvbHMiLCJxIiwidG9Mb3dlckNhc2UiLCJmaWx0ZXJlZCIsImluY2x1ZGVzIiwic3R5bGUiLCJwb3NpdGlvbiIsImRpc3BsYXkiLCJmbGV4RGlyZWN0aW9uIiwiZ2FwIiwiaGVpZ2h0IiwiYWxpZ25JdGVtcyIsImZsZXgiLCJ0eXBlIiwib25DaGFuZ2UiLCJ0YXJnZXQiLCJwbGFjZWhvbGRlciIsInBhZGRpbmciLCJmb250U2l6ZSIsImJvcmRlciIsImJvcmRlclJhZGl1cyIsImZvbnRGYW1pbHkiLCJiYWNrZ3JvdW5kIiwiY29sb3IiLCJvdXRsaW5lIiwid2lkdGgiLCJwcmltYXJ5IiwiYmlnIiwib25DbGljayIsImRpc2FibGVkIiwibWluSGVpZ2h0IiwiZ3JpZFRlbXBsYXRlQ29sdW1ucyIsImJvcmRlckJvdHRvbSIsImZvbnRXZWlnaHQiLCJmbGV4U2hyaW5rIiwib3ZlcmZsb3dZIiwiaXNBY3RpdmUiLCJ0b3RhbF9kdXJhdGlvbiIsInRvRml4ZWQiLCJwZWRhbF9wb2ludF9jb3VudCIsImJ1dHRvbl9ldmVudF9jb3VudCIsIm9uU2VsZWN0Iiwib25FZGl0Iiwib25Db3B5Iiwib25EZWxldGUiLCJDb25maXJtU3RvcFBvcHVwIiwib25ZZXMiLCJvbk5vIiwiX3JlZiIsIl9pbml0aWFsJG5hbWUiLCJfaW5pdGlhbCRkZXNjcmlwdGlvbiIsIl9SZWFjdDIiLCJfd2luZG93MiIsIkgyIiwiTm90ZSIsIklucHV0IiwiaXNFZGl0IiwiaW5pdGlhbENvbnZlcnRlZCIsIl91c2VTdGF0ZTExIiwiX3VzZVN0YXRlMTIiLCJzZXROYW1lIiwiX3VzZVN0YXRlMTMiLCJfdXNlU3RhdGUxNCIsImRlc2MiLCJzZXREZXNjIiwiX3VzZVN0YXRlMTUiLCJfdXNlU3RhdGUxNiIsInNldFJvd3MiLCJfdXNlU3RhdGUxNyIsIl91c2VTdGF0ZTE4Iiwic2V0VmlzaWJsZUNoYW5uZWxzIiwiX3VzZVN0YXRlMTkiLCJfdXNlU3RhdGUyMCIsInNldEVycm9ycyIsIl91c2VTdGF0ZTIxIiwiX3VzZVN0YXRlMjIiLCJzYXZpbmciLCJzZXRTYXZpbmciLCJlcnJvclNldCIsInVuZGVmaW5lZCIsImNlbGxTdHlsZSIsIm51bWJlcklucHV0U3R5bGUiLCJib3JkZXJDb2xvciIsImhhcyIsInVwZGF0ZVJvdyIsImlkeCIsInBhdGNoIiwicnMiLCJ0b2dnbGVCdXR0b24iLCJ0dXJuaW5nT24iLCJpbnNlcnRSb3dCZWxvdyIsInByZXYiLCJuZXdSb3ciLCJjb3B5Iiwic3BsaWNlIiwiZGVsZXRlUm93IiwiXyIsImhhbmRsZVNhdmUiLCJfaGFuZGxlU2F2ZSIsIl9jYWxsZWU1IiwiX3ZhbGlkYXRlU2NoZWR1bGUiLCJlcnJzIiwiX3Jvd3NUb0FwaSIsInBheWxvYWQiLCJfdCIsIl9jb250ZXh0NSIsInRvdGFsRHVyYXRpb24iLCJpbnRlcnZhbHMiLCJwZWRhbFNlZ21lbnRzIiwiam9pbiIsImZsZXhXcmFwIiwibGFiZWwiLCJtYXJnaW5Ub3AiLCJqdXN0aWZ5Q29udGVudCIsIm1hcmdpbkJvdHRvbSIsIm92ZXJmbG93WCIsIm1pbldpZHRoIiwibWluIiwic3RlcCIsIm1heCIsImN1cnNvciIsInRleHRBbGlnbiIsInVzZXJTZWxlY3QiLCJkYW5nZXIiLCJfcmVmMiIsInNwYW4iLCJzdGFydEtleSIsImVuZEtleSIsInNlZyIsImxlZnQiLCJvcFN0YXJ0Iiwib3BFbmQiLCJ0aXRsZSIsInRvcCIsImJvdHRvbSIsInBhZFN0YXJ0IiwiX3RvQ29uc3VtYWJsZUFycmF5IiwiY2hJbnRlcnZhbHMiLCJpdiIsIm9wYWNpdHkiLCJzZWxlY3RTdHlsZSIsIlNFUV9LSU5EX0xBQkVMIiwic2NoZWR1bGUiLCJTRVFfS0lORF9DT0xPUiIsImZtdE1NU1MiLCJzZWMiLCJmbG9vciIsIlNlcXVlbmNlU2NyZWVuIiwiX1JlYWN0MyIsIl93aW5kb3czIiwiX3VzZUNvbnRleHQyIiwiX3VzZVN0YXRlMjMiLCJfdXNlU3RhdGUyNCIsInNlcXVlbmNlcyIsInNldFNlcXVlbmNlcyIsIl91c2VTdGF0ZTI1IiwiX3VzZVN0YXRlMjYiLCJfdXNlU3RhdGUyNyIsIl91c2VTdGF0ZTI4IiwiX3VzZVN0YXRlMjkiLCJfdXNlU3RhdGUzMCIsIl91c2VTdGF0ZTMxIiwiX3VzZVN0YXRlMzIiLCJfdXNlU3RhdGUzMyIsIl91c2VTdGF0ZTM0IiwiX3JlZnJlc2gyIiwiX2NhbGxlZTYiLCJfY29udGV4dDYiLCJfeDQiLCJfZG9EZWxldGUyIiwiX2NhbGxlZTciLCJfY29udGV4dDciLCJfeDUiLCJfaGFuZGxlRWRpdDIiLCJfY2FsbGVlOCIsIl9jb250ZXh0OCIsIlNlcXVlbmNlRWRpdEZvcm0iLCJoYXNfbWlzc2luZyIsInN0ZXBzIiwicmVwZWF0IiwiaXNWYWxpZFJlcGVhdCIsImlzSW50ZWdlciIsIl9yZWYzIiwiX2luaXRpYWwkbmFtZTIiLCJfaW5pdGlhbCRkZXNjcmlwdGlvbjIiLCJfaW5pdGlhbCRyZXBlYXQiLCJfUmVhY3Q0IiwiX3dpbmRvdzQiLCJfdXNlU3RhdGUzNSIsIl91c2VTdGF0ZTM2IiwiX3VzZVN0YXRlMzciLCJfdXNlU3RhdGUzOCIsIl91c2VTdGF0ZTM5IiwiX3VzZVN0YXRlNDAiLCJzZXRSZXBlYXQiLCJfdXNlU3RhdGU0MSIsImtpbmQiLCJyZWZfaWQiLCJfdXNlU3RhdGU0MiIsInNldFN0ZXBzIiwiX3VzZVN0YXRlNDMiLCJfdXNlU3RhdGU0NCIsIm1vZGVzIiwic2V0TW9kZXMiLCJfdXNlU3RhdGU0NSIsIl91c2VTdGF0ZTQ2IiwiX3VzZVN0YXRlNDciLCJfdXNlU3RhdGU0OCIsIl91c2VTdGF0ZTQ5IiwiX3VzZVN0YXRlNTAiLCJyZWZRdWVyeSIsInNldFJlZlF1ZXJ5IiwiX3VzZVN0YXRlNTEiLCJfdXNlU3RhdGU1MiIsInJlZkFzYyIsInNldFJlZkFzYyIsIl9jYWxsZWU5IiwiX2NvbnRleHQ5IiwibG9hZGVkIiwib3B0aW9uc09mIiwicmVmT3B0aW9uc09mIiwibGlzdCIsIm51bWVyaWMiLCJmb3VuZCIsImZpbmQiLCJkdXJhdGlvbiIsIm1pc3NpbmciLCJhZGRTdGVwIiwib3B0cyIsInNzIiwidXBkYXRlU3RlcCIsImNoYW5nZUtpbmQiLCJtb3ZlU3RlcCIsImRlbHRhIiwidG8iLCJfcmVmNSIsImRlbGV0ZVN0ZXAiLCJyZXNvbHZlZCIsIm9uZVBhc3MiLCJyZWR1Y2UiLCJhY2MiLCJyZXBlYXRJbnZhbGlkIiwic3RlcFJlcGVhdEludmFsaWQiLCJoYXNNaXNzaW5nIiwiX2hhbmRsZVNhdmUyIiwiX2NhbGxlZTAiLCJfdDIiLCJfY29udGV4dDAiLCJmaW5kSW5kZXgiLCJvdmVyZmxvdyIsImJvcmRlclJpZ2h0Iiwid2hpdGVTcGFjZSIsInRleHRPdmVyZmxvdyJdLCJzb3VyY2VzIjpbIi9zdGF0aWMvanMvc2NyZWVucy9zY2hlZHVsZS1zZXF1ZW5jZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyDilIDilIAgU2NoZWR1bGUgKOOCv+OCpOODoOOCueOCseOCuOODpeODvOODqykgJiBTZXF1ZW5jZSBzY3JlZW5zIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuXG4vLyDjgr/jgqTjg6DjgrnjgrHjgrjjg6Xjg7zjg6s6IOODmuODgOODq+mWi+W6puOBqOODnOOCv+ODs+aKvOS4i+OCkue1seWQiOOCv+OCpOODoOODqeOCpOODs+OBp+WGjeeUn+OBmeOCi+OAglxuLy8gMeihjD0x5pmC5Yi754K544Gu6KGo44Ko44OH44Kj44K/44Gn57eo6ZuG44GX44CB5L+d5a2Y5pmC44GrIHBlZGFsX3BvaW50cyAvIGJ1dHRvbl9ldmVudHMg44G45aSJ5o+b44GZ44KL44CCXG5cbi8vIOODnOOCv+ODs+OBryBjaCDjgafjga/jgarjgY/jg5zjgr/jg7PlkI3vvIjou4rkuKEgeWFtbCDjga4gc2Vydm9fbWFwIOOBruOCreODvO+8ieOBp+aMh+OBme+8iOautTbvvInjgIJcbi8vIOODnOOCv+ODs+WQjeOBruOBquOBhOaXp+OCpOODmeODs+ODiO+8iGNoIOOBoOOBke+8ieOBr+iqreOBv+i+vOOBv+aZguOBq+aNqOOBpuOCi++8iOWIl+OBr+W4uOOBq+OCueOCv+ODvOODiOODu1Djg7tO44O7RO+8ieOAglxuY29uc3QgQlVUVE9OX05BTUVTID0geyBzdGFydDogJ+OCueOCv+ODvOODiCcsIFA6ICdQJywgTjogJ04nLCBEOiAnRCcgfTtcbmNvbnN0IERFRkFVTFRfQ09MVU1OUyA9IFsnc3RhcnQnLCAnUCcsICdOJywgJ0QnXTtcbmNvbnN0IEVYQ0xVU0lWRV9DT0xVTU5TID0gWydQJywgJ04nLCAnRCddOyAvLyBQL04vRCDjga/lkIzkuIDooYzjgafmjpLku5bvvIjmnIDlvozjgavmirzjgZfjgZ9PTuOCkuWEquWFiO+8iVxuY29uc3QgY29sdW1uTGFiZWwgPSAoa2V5KSA9PiBCVVRUT05fTkFNRVNba2V5XSB8fCBrZXk7XG5jb25zdCBjb2x1bW5PcmRlciA9IChhLCBiKSA9PiB7XG4gIGNvbnN0IGlhID0gREVGQVVMVF9DT0xVTU5TLmluZGV4T2YoYSksIGliID0gREVGQVVMVF9DT0xVTU5TLmluZGV4T2YoYik7XG4gIGlmIChpYSA+PSAwICYmIGliID49IDApIHJldHVybiBpYSAtIGliO1xuICBpZiAoaWEgPj0gMCkgcmV0dXJuIC0xO1xuICBpZiAoaWIgPj0gMCkgcmV0dXJuIDE7XG4gIHJldHVybiBTdHJpbmcoYSkubG9jYWxlQ29tcGFyZShTdHJpbmcoYikpO1xufTtcbmNvbnN0IHJvdW5kMiA9ICh2KSA9PiBNYXRoLnJvdW5kKHYgKiAxMDApIC8gMTAwO1xuXG4vLyDilIDilIAg6KGoIOKHlCBBUEnjg6Ljg4fjg6sg5aSJ5o+bIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuXG4vLyByb3dzOiBbeyB0aW1lX3MsIGFjY2VsLCBicmFrZSwgYnV0dG9uczogeyBb5YiX44Kt44O8XTogYm9vbGVhbiB9IH1d77yI5YiX44Kt44O844Gv44Oc44K/44Oz5ZCN77yJXG5mdW5jdGlvbiByb3dzVG9BcGkocm93cywgdmlzaWJsZUNoYW5uZWxzKSB7XG4gIGNvbnN0IHBlZGFsX3BvaW50cyA9IHJvd3MubWFwKHIgPT4gKHtcbiAgICB0aW1lX3M6IHIudGltZV9zLCBhY2NlbF9vcGVuaW5nOiByLmFjY2VsLCBicmFrZV9vcGVuaW5nOiByLmJyYWtlLFxuICB9KSk7XG4gIGNvbnN0IGJ1dHRvbl9ldmVudHMgPSBbXTtcbiAgdmlzaWJsZUNoYW5uZWxzLmZvckVhY2goY2ggPT4ge1xuICAgIGxldCBvblN0YXJ0ID0gbnVsbDtcbiAgICBmb3IgKGNvbnN0IHIgb2Ygcm93cykge1xuICAgICAgY29uc3Qgb24gPSAhIXIuYnV0dG9uc1tjaF07XG4gICAgICBpZiAob24gJiYgb25TdGFydCA9PT0gbnVsbCkge1xuICAgICAgICBvblN0YXJ0ID0gci50aW1lX3M7XG4gICAgICB9IGVsc2UgaWYgKCFvbiAmJiBvblN0YXJ0ICE9PSBudWxsKSB7XG4gICAgICAgIGJ1dHRvbl9ldmVudHMucHVzaCh7IHRpbWVfczogb25TdGFydCwgYnV0dG9uOiBjaCwgcHJlc3NfZHVyYXRpb25fczogcm91bmQyKHIudGltZV9zIC0gb25TdGFydCkgfSk7XG4gICAgICAgIG9uU3RhcnQgPSBudWxsO1xuICAgICAgfVxuICAgIH1cbiAgfSk7XG4gIGJ1dHRvbl9ldmVudHMuc29ydCgoYSwgYikgPT4gYS50aW1lX3MgLSBiLnRpbWVfcyB8fCBjb2x1bW5PcmRlcihhLmJ1dHRvbiwgYi5idXR0b24pKTtcbiAgcmV0dXJuIHsgcGVkYWxfcG9pbnRzLCBidXR0b25fZXZlbnRzIH07XG59XG5cbi8vIGRldGFpbDogU2NoZWR1bGVEZXRhaWxSZXNwb25zZe+8iHBlZGFsX3BvaW50cyAvIGJ1dHRvbl9ldmVudHPvvIlcbmZ1bmN0aW9uIGFwaVRvUm93cyhkZXRhaWwpIHtcbiAgY29uc3QgcGVkYWxQb2ludHMgPSAoZGV0YWlsLnBlZGFsX3BvaW50cyB8fCBbXSkuc2xpY2UoKS5zb3J0KChhLCBiKSA9PiBhLnRpbWVfcyAtIGIudGltZV9zKTtcbiAgLy8g44Oc44K/44Oz5ZCN44Gu44Gq44GE5pen44Kk44OZ44Oz44OI44Gv5o2o44Gm44KLXG4gIGNvbnN0IGJ1dHRvbkV2ZW50cyA9IChkZXRhaWwuYnV0dG9uX2V2ZW50cyB8fCBbXSkuZmlsdGVyKGUgPT4gZS5idXR0b24pO1xuXG4gIGNvbnN0IHRpbWVzID0gbmV3IFNldChwZWRhbFBvaW50cy5tYXAocCA9PiBwLnRpbWVfcykpO1xuICAvLyDmirzjgZnmmYLplpPjgYznhKHjgYTjgqTjg5njg7Pjg4jvvIjou4rkuKHjga7ml6Llrprnp5LmlbDjgafmirzjgZnvvInjga/jgIHooajnpLrjga7jgYbjgYjjgafjga8gMSDnp5LjgajjgZfjgabmibHjgYZcbiAgY29uc3QgcHJlc3NPZiA9IChlKSA9PiAoZS5wcmVzc19kdXJhdGlvbl9zID8/IDEuMCk7XG4gIGNvbnN0IGtleU9mID0gKGUpID0+IGUuYnV0dG9uO1xuICBidXR0b25FdmVudHMuZm9yRWFjaChlID0+IHtcbiAgICB0aW1lcy5hZGQoZS50aW1lX3MpO1xuICAgIHRpbWVzLmFkZChyb3VuZDIoZS50aW1lX3MgKyBwcmVzc09mKGUpKSk7XG4gIH0pO1xuICBjb25zdCBzb3J0ZWRUaW1lcyA9IEFycmF5LmZyb20odGltZXMpLnNvcnQoKGEsIGIpID0+IGEgLSBiKTtcblxuICBmdW5jdGlvbiBpbnRlcnAodCkge1xuICAgIGlmIChwZWRhbFBvaW50cy5sZW5ndGggPT09IDApIHJldHVybiB7IGFjY2VsOiAwLCBicmFrZTogMCB9O1xuICAgIGlmICh0IDw9IHBlZGFsUG9pbnRzWzBdLnRpbWVfcykge1xuICAgICAgcmV0dXJuIHsgYWNjZWw6IHBlZGFsUG9pbnRzWzBdLmFjY2VsX29wZW5pbmcsIGJyYWtlOiBwZWRhbFBvaW50c1swXS5icmFrZV9vcGVuaW5nIH07XG4gICAgfVxuICAgIGNvbnN0IGxhc3QgPSBwZWRhbFBvaW50c1twZWRhbFBvaW50cy5sZW5ndGggLSAxXTtcbiAgICBpZiAodCA+PSBsYXN0LnRpbWVfcykgcmV0dXJuIHsgYWNjZWw6IGxhc3QuYWNjZWxfb3BlbmluZywgYnJha2U6IGxhc3QuYnJha2Vfb3BlbmluZyB9O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcGVkYWxQb2ludHMubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgICBjb25zdCBhID0gcGVkYWxQb2ludHNbaV0sIGIgPSBwZWRhbFBvaW50c1tpICsgMV07XG4gICAgICBpZiAodCA+PSBhLnRpbWVfcyAmJiB0IDw9IGIudGltZV9zKSB7XG4gICAgICAgIGNvbnN0IGYgPSAodCAtIGEudGltZV9zKSAvIChiLnRpbWVfcyAtIGEudGltZV9zKTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBhY2NlbDogcm91bmQyKGEuYWNjZWxfb3BlbmluZyArIChiLmFjY2VsX29wZW5pbmcgLSBhLmFjY2VsX29wZW5pbmcpICogZiksXG4gICAgICAgICAgYnJha2U6IHJvdW5kMihhLmJyYWtlX29wZW5pbmcgKyAoYi5icmFrZV9vcGVuaW5nIC0gYS5icmFrZV9vcGVuaW5nKSAqIGYpLFxuICAgICAgICB9O1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4geyBhY2NlbDogMCwgYnJha2U6IDAgfTtcbiAgfVxuXG4gIGNvbnN0IHJvd3MgPSBzb3J0ZWRUaW1lcy5tYXAodCA9PiAoeyB0aW1lX3M6IHQsIC4uLmludGVycCh0KSwgYnV0dG9uczoge30gfSkpO1xuICBpZiAocm93cy5sZW5ndGggPT09IDApIHJvd3MucHVzaCh7IHRpbWVfczogMCwgYWNjZWw6IDAsIGJyYWtlOiAwLCBidXR0b25zOiB7fSB9KTtcblxuICBjb25zdCBjaGFubmVsc1VzZWQgPSBuZXcgU2V0KERFRkFVTFRfQ09MVU1OUyk7XG4gIGJ1dHRvbkV2ZW50cy5mb3JFYWNoKGUgPT4ge1xuICAgIGNvbnN0IGtleSA9IGtleU9mKGUpO1xuICAgIGNoYW5uZWxzVXNlZC5hZGQoa2V5KTtcbiAgICBjb25zdCBzdGFydCA9IGUudGltZV9zLCBlbmQgPSByb3VuZDIoZS50aW1lX3MgKyBwcmVzc09mKGUpKTtcbiAgICByb3dzLmZvckVhY2gocm93ID0+IHtcbiAgICAgIGlmIChyb3cudGltZV9zID49IHN0YXJ0ICYmIHJvdy50aW1lX3MgPCBlbmQpIHJvdy5idXR0b25zW2tleV0gPSB0cnVlO1xuICAgIH0pO1xuICB9KTtcblxuICByZXR1cm4geyByb3dzLCB2aXNpYmxlQ2hhbm5lbHM6IEFycmF5LmZyb20oY2hhbm5lbHNVc2VkKS5zb3J0KGNvbHVtbk9yZGVyKSB9O1xufVxuXG4vLyDlkITliJfvvIjjg5zjgr/jg7PvvInjga7pgKPntpogT04g5Yy66ZaT77yI5L+d5a2Y5YmN44OX44Os44OT44Ol44O855So44CC5pyq57WC56uv44GuIE9OIOOCguWQq+OCgeOBpui/lOOBme+8iVxuZnVuY3Rpb24gY29tcHV0ZUludGVydmFscyhyb3dzLCB2aXNpYmxlQ2hhbm5lbHMpIHtcbiAgY29uc3QgcmVzdWx0ID0gW107XG4gIHZpc2libGVDaGFubmVscy5mb3JFYWNoKGNoID0+IHtcbiAgICBsZXQgc3RhcnQgPSBudWxsO1xuICAgIGZvciAoY29uc3QgciBvZiByb3dzKSB7XG4gICAgICBjb25zdCBvbiA9ICEhci5idXR0b25zW2NoXTtcbiAgICAgIGlmIChvbiAmJiBzdGFydCA9PT0gbnVsbCkge1xuICAgICAgICBzdGFydCA9IHIudGltZV9zO1xuICAgICAgfSBlbHNlIGlmICghb24gJiYgc3RhcnQgIT09IG51bGwpIHtcbiAgICAgICAgcmVzdWx0LnB1c2goeyBjaGFubmVsOiBjaCwgc3RhcnQsIGVuZDogci50aW1lX3MgfSk7XG4gICAgICAgIHN0YXJ0ID0gbnVsbDtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHN0YXJ0ICE9PSBudWxsKSByZXN1bHQucHVzaCh7IGNoYW5uZWw6IGNoLCBzdGFydCwgZW5kOiBudWxsIH0pO1xuICB9KTtcbiAgcmV0dXJuIHJlc3VsdC5zb3J0KChhLCBiKSA9PiBhLnN0YXJ0IC0gYi5zdGFydCk7XG59XG5cbi8vIOmao+aOpeOBmeOCi+ihjOODmuOCouOBlOOBqOOBrumWi+W6puWMuumWk++8iOOCouOCr+OCu+ODq+ODu+ODluODrOODvOOCremWi+W6puODl+ODrOODk+ODpeODvOeUqO+8iVxuZnVuY3Rpb24gY29tcHV0ZVBlZGFsU2VnbWVudHMocm93cykge1xuICBjb25zdCBzZWdtZW50cyA9IFtdO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IHJvd3MubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgY29uc3QgYSA9IHJvd3NbaV0sIGIgPSByb3dzW2kgKyAxXTtcbiAgICBzZWdtZW50cy5wdXNoKHtcbiAgICAgIHN0YXJ0OiBhLnRpbWVfcywgZW5kOiBiLnRpbWVfcyxcbiAgICAgIGFjY2VsU3RhcnQ6IGEuYWNjZWwsIGFjY2VsRW5kOiBiLmFjY2VsLFxuICAgICAgYnJha2VTdGFydDogYS5icmFrZSwgYnJha2VFbmQ6IGIuYnJha2UsXG4gICAgfSk7XG4gIH1cbiAgcmV0dXJuIHNlZ21lbnRzO1xufVxuXG5mdW5jdGlvbiB2YWxpZGF0ZVNjaGVkdWxlKG5hbWUsIHJvd3MpIHtcbiAgY29uc3QgZXJyb3JzID0gW107XG4gIGlmICghbmFtZS50cmltKCkpIGVycm9ycy5wdXNoKHsgbWVzc2FnZTogJ+OCueOCseOCuOODpeODvOODq+WQjeOCkuWFpeWKm+OBl+OBpuOBj+OBoOOBleOBhCcgfSk7XG4gIGlmIChyb3dzLmxlbmd0aCA9PT0gMCkgZXJyb3JzLnB1c2goeyBtZXNzYWdlOiAn6KGM44KSMeOBpOS7peS4iui/veWKoOOBl+OBpuOBj+OBoOOBleOBhCcgfSk7XG5cbiAgcm93cy5mb3JFYWNoKChyLCBpKSA9PiB7XG4gICAgaWYgKCEoci50aW1lX3MgPj0gMCkpIHtcbiAgICAgIGVycm9ycy5wdXNoKHsgcm93SWR4OiBpLCBmaWVsZDogJ3RpbWVfcycsIG1lc3NhZ2U6IGAke2kgKyAxfeihjOebrjog5pmC5Yi744GvIDAg5Lul5LiK44Gr44GX44Gm44GP44Gg44GV44GEYCB9KTtcbiAgICB9XG4gICAgaWYgKGkgPiAwICYmIHIudGltZV9zIDw9IHJvd3NbaSAtIDFdLnRpbWVfcykge1xuICAgICAgZXJyb3JzLnB1c2goeyByb3dJZHg6IGksIGZpZWxkOiAndGltZV9zJywgbWVzc2FnZTogYCR7aSArIDF96KGM55uuOiDmmYLliLvjga/liY3jga7ooYzjgojjgorlpKfjgY3jgYTlgKTjgavjgZfjgabjgY/jgaDjgZXjgYRgIH0pO1xuICAgIH1cbiAgICBpZiAoci5hY2NlbCA8IDAgfHwgci5hY2NlbCA+IDEwMCkge1xuICAgICAgZXJyb3JzLnB1c2goeyByb3dJZHg6IGksIGZpZWxkOiAnYWNjZWwnLCBtZXNzYWdlOiBgJHtpICsgMX3ooYznm646IEFjY+OBrzDjgJwxMDDjga7nr4Tlm7LjgavjgZfjgabjgY/jgaDjgZXjgYRgIH0pO1xuICAgIH1cbiAgICBpZiAoci5icmFrZSA8IDAgfHwgci5icmFrZSA+IDEwMCkge1xuICAgICAgZXJyb3JzLnB1c2goeyByb3dJZHg6IGksIGZpZWxkOiAnYnJha2UnLCBtZXNzYWdlOiBgJHtpICsgMX3ooYznm646IEJya+OBrzDjgJwxMDDjga7nr4Tlm7LjgavjgZfjgabjgY/jgaDjgZXjgYRgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgY29uc3QgbGFzdCA9IHJvd3Nbcm93cy5sZW5ndGggLSAxXTtcbiAgaWYgKGxhc3QgJiYgT2JqZWN0LnZhbHVlcyhsYXN0LmJ1dHRvbnMpLnNvbWUoQm9vbGVhbikpIHtcbiAgICBlcnJvcnMucHVzaCh7IHJvd0lkeDogcm93cy5sZW5ndGggLSAxLCBtZXNzYWdlOiAn5pyA57WC6KGM44Gv44GZ44G544Gm44Gu44Oc44K/44Oz44KST0ZG44Gr44GX44Gm44GP44Gg44GV44GE77yI5oq85LiL57WC5LqG5pmC5Yi744GM56K65a6a44GX44G+44Gb44KT77yJJyB9KTtcbiAgfVxuXG4gIHJldHVybiB7IGVycm9ycyB9O1xufVxuXG5mdW5jdGlvbiBTY2hlZHVsZVNjcmVlbigpIHtcbiAgY29uc3QgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0LCB1c2VDb250ZXh0IH0gPSBSZWFjdDtcbiAgY29uc3Qge1xuICAgIGFwaUZldGNoLCByb2JvdFN0YXRlLFxuICAgIGFjdGl2ZU1vZGVJZCwgYWN0aXZlTW9kZUtpbmQsXG4gICAgc2V0QWN0aXZlTW9kZUlkLCBzZXRBY3RpdmVNb2RlTmFtZSwgc2V0QWN0aXZlTW9kZUtpbmQsXG4gIH0gPSB1c2VDb250ZXh0KHdpbmRvdy5BcHBDb250ZXh0KTtcbiAgY29uc3QgeyBJTkssIElOS19TT0ZULCBJTktfTVVURSwgUEFQRVIsIFBBUEVSXzIsIEhBVENILCBCb3gsIEJ0biwgUm93QWN0aW9ucyB9ID0gd2luZG93O1xuXG4gIGNvbnN0IFtzY2hlZHVsZXMsIHNldFNjaGVkdWxlc10gPSB1c2VTdGF0ZShbXSk7XG4gIGNvbnN0IFtsb2FkaW5nLCBzZXRMb2FkaW5nXSA9IHVzZVN0YXRlKHRydWUpO1xuICBjb25zdCBbbW9kZSwgc2V0TW9kZV0gPSB1c2VTdGF0ZSgnbGlzdCcpOyAvLyBsaXN0IHwgY3JlYXRlIHwgZWRpdFxuICBjb25zdCBbZWRpdFRhcmdldCwgc2V0RWRpdFRhcmdldF0gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgW3NlYXJjaCwgc2V0U2VhcmNoXSA9IHVzZVN0YXRlKCcnKTtcbiAgY29uc3QgW2NvbmZpcm1EZWxldGUsIHNldENvbmZpcm1EZWxldGVdID0gdXNlU3RhdGUobnVsbCk7IC8vIOWJiumZpOeiuuiqjeS4reOBruihjFxuXG4gIGNvbnN0IHJ1bm5pbmcgPSByb2JvdFN0YXRlID09PSAnUlVOTklORyc7XG4gIGNvbnN0IHNlbGVjdGVkSWQgPSBhY3RpdmVNb2RlS2luZCA9PT0gJ3NjaGVkdWxlJyA/IGFjdGl2ZU1vZGVJZCA6IG51bGw7XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVmcmVzaCgpIHtcbiAgICBzZXRMb2FkaW5nKHRydWUpO1xuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBhcGlGZXRjaCgnR0VUJywgJy9hcGkvdjEvc2NoZWR1bGVzLycpO1xuICAgIHNldFNjaGVkdWxlcyhkYXRhIHx8IFtdKTtcbiAgICBzZXRMb2FkaW5nKGZhbHNlKTtcbiAgfVxuXG4gIHVzZUVmZmVjdCgoKSA9PiB7IHJlZnJlc2goKTsgfSwgW10pO1xuXG4gIGZ1bmN0aW9uIGhhbmRsZVNlbGVjdChzKSB7XG4gICAgc2V0QWN0aXZlTW9kZUlkKHMuaWQpO1xuICAgIHNldEFjdGl2ZU1vZGVOYW1lKHMubmFtZSk7XG4gICAgc2V0QWN0aXZlTW9kZUtpbmQoJ3NjaGVkdWxlJyk7XG4gICAgd2luZG93LnNob3dUb2FzdChg44CMJHtzLm5hbWV944CN44KS6YG45oqe44GX44G+44GX44Gf44CC6Ieq5YuV6YGL6Lui44Oa44O844K444Gn6ZaL5aeL44Gn44GN44G+44GZYCwgJ3N1Y2Nlc3MnKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGRvRGVsZXRlKHMpIHtcbiAgICBjb25zdCByID0gYXdhaXQgYXBpRmV0Y2goJ0RFTEVURScsIGAvYXBpL3YxL3NjaGVkdWxlcy8ke3MuaWR9YCk7XG4gICAgc2V0Q29uZmlybURlbGV0ZShudWxsKTtcbiAgICBpZiAociAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LnNob3dUb2FzdCgn44K544Kx44K444Ol44O844Or44KS5YmK6Zmk44GX44G+44GX44GfJywgJ3N1Y2Nlc3MnKTtcbiAgICAgIGlmIChhY3RpdmVNb2RlS2luZCA9PT0gJ3NjaGVkdWxlJyAmJiBhY3RpdmVNb2RlSWQgPT09IHMuaWQpIHtcbiAgICAgICAgc2V0QWN0aXZlTW9kZUlkKG51bGwpO1xuICAgICAgICBzZXRBY3RpdmVNb2RlTmFtZShudWxsKTtcbiAgICAgIH1cbiAgICAgIHJlZnJlc2goKTtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVDb3B5KHMpIHtcbiAgICBjb25zdCBkZXRhaWwgPSBhd2FpdCBhcGlGZXRjaCgnR0VUJywgYC9hcGkvdjEvc2NoZWR1bGVzLyR7cy5pZH1gKTtcbiAgICBpZiAoIWRldGFpbCkgcmV0dXJuO1xuICAgIGNvbnN0IHIgPSBhd2FpdCBhcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL3NjaGVkdWxlcy8nLCB7XG4gICAgICBuYW1lOiBgJHtzLm5hbWV9IOOBruOCs+ODlOODvGAsXG4gICAgICBkZXNjcmlwdGlvbjogZGV0YWlsLmRlc2NyaXB0aW9uIHx8ICcnLFxuICAgICAgcGVkYWxfcG9pbnRzOiBkZXRhaWwucGVkYWxfcG9pbnRzIHx8IFtdLFxuICAgICAgYnV0dG9uX2V2ZW50czogZGV0YWlsLmJ1dHRvbl9ldmVudHMgfHwgW10sXG4gICAgfSk7XG4gICAgaWYgKHIpIHtcbiAgICAgIHdpbmRvdy5zaG93VG9hc3QoYOOAjCR7ci5uYW1lfeOAjeOCkuS9nOaIkOOBl+OBvuOBl+OBn2AsICdzdWNjZXNzJyk7XG4gICAgICByZWZyZXNoKCk7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlRWRpdChzKSB7XG4gICAgY29uc3QgZGV0YWlsID0gYXdhaXQgYXBpRmV0Y2goJ0dFVCcsIGAvYXBpL3YxL3NjaGVkdWxlcy8ke3MuaWR9YCk7XG4gICAgaWYgKGRldGFpbCkgeyBzZXRFZGl0VGFyZ2V0KGRldGFpbCk7IHNldE1vZGUoJ2VkaXQnKTsgfVxuICB9XG5cbiAgaWYgKG1vZGUgPT09ICdjcmVhdGUnIHx8IG1vZGUgPT09ICdlZGl0Jykge1xuICAgIHJldHVybiAoXG4gICAgICA8U2NoZWR1bGVFZGl0Rm9ybVxuICAgICAgICBpbml0aWFsPXttb2RlID09PSAnZWRpdCcgPyBlZGl0VGFyZ2V0IDogbnVsbH1cbiAgICAgICAgb25DYW5jZWw9eygpID0+IHsgc2V0TW9kZSgnbGlzdCcpOyBzZXRFZGl0VGFyZ2V0KG51bGwpOyB9fVxuICAgICAgICBvblNhdmVkPXsoKSA9PiB7IHNldE1vZGUoJ2xpc3QnKTsgc2V0RWRpdFRhcmdldChudWxsKTsgcmVmcmVzaCgpOyB9fVxuICAgICAgLz5cbiAgICApO1xuICB9XG5cbiAgY29uc3QgZ3JpZENvbHMgPSAnbWlubWF4KDAsIDJmcikgbWlubWF4KDAsIDEuNmZyKSBtaW5tYXgoMCwgMC45ZnIpIG1pbm1heCgwLCAwLjhmcikgbWlubWF4KDAsIDAuOGZyKSAyOTBweCc7XG4gIGNvbnN0IHEgPSBzZWFyY2gudHJpbSgpLnRvTG93ZXJDYXNlKCk7XG4gIGNvbnN0IGZpbHRlcmVkID0gc2NoZWR1bGVzLmZpbHRlcihzID0+XG4gICAgcy5uYW1lLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMocSkgfHxcbiAgICAocy5kZXNjcmlwdGlvbiB8fCAnJykudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhxKVxuICApO1xuXG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBwb3NpdGlvbjogJ3JlbGF0aXZlJywgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiAxNCwgaGVpZ2h0OiAnMTAwJScgfX0+XG5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxMiB9fT5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxIH19IC8+XG4gICAgICAgIDxpbnB1dFxuICAgICAgICAgIHR5cGU9XCJ0ZXh0XCJcbiAgICAgICAgICB2YWx1ZT17c2VhcmNofVxuICAgICAgICAgIG9uQ2hhbmdlPXtlID0+IHNldFNlYXJjaChlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgcGxhY2Vob2xkZXI9XCLlkI3liY3jg7voqqzmmI7jgafmpJzntKLigKZcIlxuICAgICAgICAgIHN0eWxlPXt7XG4gICAgICAgICAgICBwYWRkaW5nOiAnNnB4IDEycHgnLCBmb250U2l6ZTogMTQsXG4gICAgICAgICAgICBib3JkZXI6IGAxLjNweCBzb2xpZCAke0lOS31gLCBib3JkZXJSYWRpdXM6IDQsXG4gICAgICAgICAgICBmb250RmFtaWx5OiAnaW5oZXJpdCcsIGJhY2tncm91bmQ6IFBBUEVSLCBjb2xvcjogSU5LLCBvdXRsaW5lOiAnbm9uZScsXG4gICAgICAgICAgICB3aWR0aDogMjAwLFxuICAgICAgICAgIH19XG4gICAgICAgIC8+XG4gICAgICAgIDxCdG4gcHJpbWFyeSBiaWcgb25DbGljaz17KCkgPT4gc2V0TW9kZSgnY3JlYXRlJyl9IGRpc2FibGVkPXtydW5uaW5nfT7vvIsg5paw6KaP5L2c5oiQPC9CdG4+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPEJveCBzdHlsZT17eyBwYWRkaW5nOiAwLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAgfX0+XG4gICAgICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgICAgICBkaXNwbGF5OiAnZ3JpZCcsIGdyaWRUZW1wbGF0ZUNvbHVtbnM6IGdyaWRDb2xzLFxuICAgICAgICAgIGJvcmRlckJvdHRvbTogYDFweCBzb2xpZCAke0lOS31gLCBwYWRkaW5nOiAnMTBweCAxNHB4JyxcbiAgICAgICAgICBiYWNrZ3JvdW5kOiBQQVBFUl8yLCBmb250U2l6ZTogMTQsIGZvbnRXZWlnaHQ6IDcwMCwgZmxleFNocmluazogMCxcbiAgICAgICAgfX0+XG4gICAgICAgICAgPGRpdj7lkI3liY08L2Rpdj5cbiAgICAgICAgICA8ZGl2PuiqrOaYjjwvZGl2PlxuICAgICAgICAgIDxkaXY+57eP5pmC6ZaTW3NdPC9kaXY+XG4gICAgICAgICAgPGRpdj7jg5rjg4Djg6vngrk8L2Rpdj5cbiAgICAgICAgICA8ZGl2PuODnOOCv+ODszwvZGl2PlxuICAgICAgICAgIDxkaXY+5pON5L2cPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgb3ZlcmZsb3dZOiAnYXV0bycsIGZsZXg6IDEsIG1pbkhlaWdodDogMCB9fT5cbiAgICAgICAgICB7bG9hZGluZyA/IChcbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgcGFkZGluZzogJzIwcHggMTRweCcsIGNvbG9yOiBJTktfU09GVCwgZm9udFNpemU6IDE0IH19PuiqreOBv+i+vOOBv+S4reKApjwvZGl2PlxuICAgICAgICAgICkgOiBmaWx0ZXJlZC5sZW5ndGggPT09IDAgPyAoXG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBhZGRpbmc6ICcyMHB4IDE0cHgnLCBjb2xvcjogSU5LX1NPRlQsIGZvbnRTaXplOiAxNCB9fT5cbiAgICAgICAgICAgICAge3NjaGVkdWxlcy5sZW5ndGggPT09IDBcbiAgICAgICAgICAgICAgICA/ICfjgrnjgrHjgrjjg6Xjg7zjg6vjgYzjgYLjgorjgb7jgZvjgpPjgILjgIzmlrDopo/kvZzmiJDjgI3jgYvjgonov73liqDjgZfjgabjgY/jgaDjgZXjgYTjgIInXG4gICAgICAgICAgICAgICAgOiBg44CMJHtzZWFyY2h944CN44Gr5LiA6Ie044GZ44KL44K544Kx44K444Ol44O844Or44GM44GC44KK44G+44Gb44KT44CCYH1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICBmaWx0ZXJlZC5tYXAocyA9PiB7XG4gICAgICAgICAgICAgIGNvbnN0IGlzQWN0aXZlID0gc2VsZWN0ZWRJZCA9PT0gcy5pZDtcbiAgICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgICA8ZGl2IGtleT17cy5pZH0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgIGRpc3BsYXk6ICdncmlkJywgZ3JpZFRlbXBsYXRlQ29sdW1uczogZ3JpZENvbHMsXG4gICAgICAgICAgICAgICAgICBwYWRkaW5nOiAnMTBweCAxNHB4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsXG4gICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiBpc0FjdGl2ZSA/ICcjMjAxZTE2JyA6ICd0cmFuc3BhcmVudCcsXG4gICAgICAgICAgICAgICAgICBib3JkZXJCb3R0b206IGAxcHggZGFzaGVkICR7SEFUQ0h9YCxcbiAgICAgICAgICAgICAgICB9fT5cbiAgICAgICAgICAgICAgICAgIDxkaXY+PGI+e3MubmFtZX08L2I+PC9kaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGNvbG9yOiBzLmRlc2NyaXB0aW9uID8gSU5LIDogSU5LX01VVEUgfX0+e3MuZGVzY3JpcHRpb24gfHwgJ+KAlCd9PC9kaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRGYW1pbHk6ICdtb25vc3BhY2UnIH19PntzLnRvdGFsX2R1cmF0aW9uLnRvRml4ZWQoMSl9PC9kaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRGYW1pbHk6ICdtb25vc3BhY2UnIH19PntzLnBlZGFsX3BvaW50X2NvdW50fTwvZGl2PlxuICAgICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250RmFtaWx5OiAnbW9ub3NwYWNlJyB9fT57cy5idXR0b25fZXZlbnRfY291bnR9PC9kaXY+XG4gICAgICAgICAgICAgICAgICA8Um93QWN0aW9uc1xuICAgICAgICAgICAgICAgICAgICBpc0FjdGl2ZT17aXNBY3RpdmV9XG4gICAgICAgICAgICAgICAgICAgIG9uU2VsZWN0PXsoKSA9PiBoYW5kbGVTZWxlY3Qocyl9XG4gICAgICAgICAgICAgICAgICAgIG9uRWRpdD17cnVubmluZyA/IG51bGwgOiAoKSA9PiBoYW5kbGVFZGl0KHMpfVxuICAgICAgICAgICAgICAgICAgICBvbkNvcHk9eygpID0+IGhhbmRsZUNvcHkocyl9XG4gICAgICAgICAgICAgICAgICAgIG9uRGVsZXRlPXtydW5uaW5nID8gbnVsbCA6ICgpID0+IHNldENvbmZpcm1EZWxldGUocyl9XG4gICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfSlcbiAgICAgICAgICApfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvQm94PlxuICAgICAge2NvbmZpcm1EZWxldGUgJiYgKFxuICAgICAgICA8d2luZG93LkNvbmZpcm1TdG9wUG9wdXBcbiAgICAgICAgICBtZXNzYWdlPXtg44CMJHtjb25maXJtRGVsZXRlLm5hbWV944CN44KS5YmK6Zmk44GX44G+44GZ44GL77yfYH1cbiAgICAgICAgICBvblllcz17KCkgPT4gZG9EZWxldGUoY29uZmlybURlbGV0ZSl9XG4gICAgICAgICAgb25Obz17KCkgPT4gc2V0Q29uZmlybURlbGV0ZShudWxsKX1cbiAgICAgICAgLz5cbiAgICAgICl9XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOaWsOimj+S9nOaIkOODu+e3qOmbhuWFsemAmuOBrue1seWQiOOCv+OCpOODoOODqeOCpOODs+ihqOOCqOODh+OCo+OCv1xuLy8gaW5pdGlhbDogU2NoZWR1bGVEZXRhaWxSZXNwb25zZSB8IG51bGzvvIjjgYLjgoo957eo6ZuGL1BVVOOAgeOBquOBlz3mlrDopo8vUE9TVO+8iVxuZnVuY3Rpb24gU2NoZWR1bGVFZGl0Rm9ybSh7IGluaXRpYWwsIG9uQ2FuY2VsLCBvblNhdmVkIH0pIHtcbiAgY29uc3QgeyB1c2VTdGF0ZSB9ID0gUmVhY3Q7XG4gIGNvbnN0IHsgSU5LLCBJTktfU09GVCwgSU5LX01VVEUsIFBBUEVSLCBQQVBFUl8yLCBIQVRDSCwgQm94LCBCdG4sIEgyLCBOb3RlLCBJbnB1dCB9ID0gd2luZG93O1xuICBjb25zdCBpc0VkaXQgPSAhIWluaXRpYWw7XG5cbiAgY29uc3QgaW5pdGlhbENvbnZlcnRlZCA9IGluaXRpYWwgPyBhcGlUb1Jvd3MoaW5pdGlhbCkgOiBudWxsO1xuXG4gIGNvbnN0IFtuYW1lLCBzZXROYW1lXSA9IHVzZVN0YXRlKGluaXRpYWw/Lm5hbWUgPz8gJycpO1xuICBjb25zdCBbZGVzYywgc2V0RGVzY10gPSB1c2VTdGF0ZShpbml0aWFsPy5kZXNjcmlwdGlvbiA/PyAnJyk7XG4gIGNvbnN0IFtyb3dzLCBzZXRSb3dzXSA9IHVzZVN0YXRlKCgpID0+XG4gICAgaW5pdGlhbENvbnZlcnRlZCA/IGluaXRpYWxDb252ZXJ0ZWQucm93cyA6IFt7IHRpbWVfczogMCwgYWNjZWw6IDAsIGJyYWtlOiAwLCBidXR0b25zOiB7fSB9XSk7XG4gIGNvbnN0IFt2aXNpYmxlQ2hhbm5lbHMsIHNldFZpc2libGVDaGFubmVsc10gPSB1c2VTdGF0ZSgoKSA9PlxuICAgIGluaXRpYWxDb252ZXJ0ZWQgPyBpbml0aWFsQ29udmVydGVkLnZpc2libGVDaGFubmVscyA6IERFRkFVTFRfQ09MVU1OUy5zbGljZSgpKTtcbiAgY29uc3QgW2Vycm9ycywgc2V0RXJyb3JzXSA9IHVzZVN0YXRlKFtdKTtcbiAgY29uc3QgW3NhdmluZywgc2V0U2F2aW5nXSA9IHVzZVN0YXRlKGZhbHNlKTtcblxuICBjb25zdCBlcnJvclNldCA9IG5ldyBTZXQoZXJyb3JzLmZpbHRlcihlID0+IGUucm93SWR4ICE9PSB1bmRlZmluZWQpLm1hcChlID0+IGAke2Uucm93SWR4fToke2UuZmllbGQgfHwgJyd9YCkpO1xuICBjb25zdCBjZWxsU3R5bGUgPSAocm93SWR4LCBmaWVsZCkgPT4gKHtcbiAgICAuLi5udW1iZXJJbnB1dFN0eWxlLFxuICAgIGJvcmRlckNvbG9yOiBlcnJvclNldC5oYXMoYCR7cm93SWR4fToke2ZpZWxkfWApID8gJyNiMDQwNDAnIDogSEFUQ0gsXG4gIH0pO1xuXG4gIGZ1bmN0aW9uIHVwZGF0ZVJvdyhpZHgsIHBhdGNoKSB7XG4gICAgc2V0Um93cyhycyA9PiBycy5tYXAoKHIsIGkpID0+IChpID09PSBpZHggPyB7IC4uLnIsIC4uLnBhdGNoIH0gOiByKSkpO1xuICB9XG5cbiAgZnVuY3Rpb24gdG9nZ2xlQnV0dG9uKGlkeCwgY2gpIHtcbiAgICBzZXRSb3dzKHJzID0+IHJzLm1hcCgociwgaSkgPT4ge1xuICAgICAgaWYgKGkgIT09IGlkeCkgcmV0dXJuIHI7XG4gICAgICBjb25zdCB0dXJuaW5nT24gPSAhci5idXR0b25zW2NoXTtcbiAgICAgIGNvbnN0IGJ1dHRvbnMgPSB7IC4uLnIuYnV0dG9ucyB9O1xuICAgICAgaWYgKHR1cm5pbmdPbiAmJiBFWENMVVNJVkVfQ09MVU1OUy5pbmNsdWRlcyhjaCkpIHtcbiAgICAgICAgLy8gUC9OL0Qg44Gv5ZCM5LiA6KGM44Gn5YWx5a2Y5LiN5Y+v44CC5pyA5b6M44Gr5oq844GX44GfT07jgpLlhKrlhYjjgZfku5bjga/oh6rli5VPRkZcbiAgICAgICAgRVhDTFVTSVZFX0NPTFVNTlMuZm9yRWFjaChjID0+IHsgaWYgKGMgIT09IGNoKSBidXR0b25zW2NdID0gZmFsc2U7IH0pO1xuICAgICAgfVxuICAgICAgYnV0dG9uc1tjaF0gPSB0dXJuaW5nT247XG4gICAgICByZXR1cm4geyAuLi5yLCBidXR0b25zIH07XG4gICAgfSkpO1xuICB9XG5cbiAgZnVuY3Rpb24gaW5zZXJ0Um93QmVsb3coaWR4KSB7XG4gICAgc2V0Um93cyhycyA9PiB7XG4gICAgICBjb25zdCBwcmV2ID0gcnNbaWR4XTtcbiAgICAgIGNvbnN0IG5ld1JvdyA9IHsgdGltZV9zOiByb3VuZDIocHJldi50aW1lX3MgKyAxLjApLCBhY2NlbDogcHJldi5hY2NlbCwgYnJha2U6IHByZXYuYnJha2UsIGJ1dHRvbnM6IHsgLi4ucHJldi5idXR0b25zIH0gfTtcbiAgICAgIGNvbnN0IGNvcHkgPSBycy5zbGljZSgpO1xuICAgICAgY29weS5zcGxpY2UoaWR4ICsgMSwgMCwgbmV3Um93KTtcbiAgICAgIHJldHVybiBjb3B5O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gZGVsZXRlUm93KGlkeCkge1xuICAgIHNldFJvd3MocnMgPT4gKHJzLmxlbmd0aCA8PSAxID8gcnMgOiBycy5maWx0ZXIoKF8sIGkpID0+IGkgIT09IGlkeCkpKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGhhbmRsZVNhdmUoKSB7XG4gICAgY29uc3QgeyBlcnJvcnM6IGVycnMgfSA9IHZhbGlkYXRlU2NoZWR1bGUobmFtZSwgcm93cyk7XG4gICAgc2V0RXJyb3JzKGVycnMpO1xuICAgIGlmIChlcnJzLmxlbmd0aCA+IDApIHsgd2luZG93LnNob3dUb2FzdChlcnJzWzBdLm1lc3NhZ2UsICdlcnJvcicpOyByZXR1cm47IH1cblxuICAgIGNvbnN0IHsgcGVkYWxfcG9pbnRzLCBidXR0b25fZXZlbnRzIH0gPSByb3dzVG9BcGkocm93cywgdmlzaWJsZUNoYW5uZWxzKTtcbiAgICBjb25zdCBwYXlsb2FkID0geyBuYW1lOiBuYW1lLnRyaW0oKSwgZGVzY3JpcHRpb246IGRlc2MsIHBlZGFsX3BvaW50cywgYnV0dG9uX2V2ZW50cyB9O1xuICAgIHNldFNhdmluZyh0cnVlKTtcbiAgICBjb25zdCByID0gaXNFZGl0XG4gICAgICA/IGF3YWl0IHdpbmRvdy5hcGlGZXRjaCgnUFVUJywgYC9hcGkvdjEvc2NoZWR1bGVzLyR7aW5pdGlhbC5pZH1gLCBwYXlsb2FkKVxuICAgICAgOiBhd2FpdCB3aW5kb3cuYXBpRmV0Y2goJ1BPU1QnLCAnL2FwaS92MS9zY2hlZHVsZXMvJywgcGF5bG9hZCk7XG4gICAgc2V0U2F2aW5nKGZhbHNlKTtcbiAgICBpZiAocikge1xuICAgICAgd2luZG93LnNob3dUb2FzdChg44CMJHtyLm5hbWV944CN44KSJHtpc0VkaXQgPyAn5pu05pawJyA6ICfkvZzmiJAnfeOBl+OBvuOBl+OBn2AsICdzdWNjZXNzJyk7XG4gICAgICBvblNhdmVkKCk7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgdG90YWxEdXJhdGlvbiA9IHJvd3MubGVuZ3RoID8gcm93c1tyb3dzLmxlbmd0aCAtIDFdLnRpbWVfcyA6IDA7XG4gIGNvbnN0IGludGVydmFscyA9IGNvbXB1dGVJbnRlcnZhbHMocm93cywgdmlzaWJsZUNoYW5uZWxzKTtcbiAgY29uc3QgcGVkYWxTZWdtZW50cyA9IGNvbXB1dGVQZWRhbFNlZ21lbnRzKHJvd3MpO1xuICBjb25zdCBncmlkQ29scyA9IGA4NHB4IDg0cHggODRweCAke3Zpc2libGVDaGFubmVscy5tYXAoKCkgPT4gJzkycHgnKS5qb2luKCcgJyl9IDFmcmA7XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogMTQsIGhlaWdodDogJzEwMCUnIH19PlxuICAgICAgey8qIOODmOODg+ODgO+8iOi1sOihjOODouODvOODieODu+ODl+ODreODleOCoeOCpOODq+OBruODleOCqeODvOODoOOBqOWQjOOBmOS4puOBs++8iSAqL31cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxMiB9fT5cbiAgICAgICAgPEJ0biBvbkNsaWNrPXtvbkNhbmNlbH0+4oaQIOS4gOimp+OBq+aIu+OCizwvQnRuPlxuICAgICAgICA8SDI+XG4gICAgICAgICAge2lzRWRpdCA/ICfjgrnjgrHjgrjjg6Xjg7zjg6vnt6jpm4YnIDogJ+OCueOCseOCuOODpeODvOODq+aWsOimj+S9nOaIkCd9XG4gICAgICAgIDwvSDI+XG4gICAgICA8L2Rpdj5cblxuICAgICAgey8qIOacrOS9k++8iOOBk+OBk+OBoOOBkeOCueOCr+ODreODvOODq+OAguS/neWtmOODu+OCreODo+ODs+OCu+ODq+OBr+W4uOOBq+imi+OBiOOCi++8iSAqL31cbiAgICAgIDxkaXYgc3R5bGU9e3sgZmxleDogMSwgbWluSGVpZ2h0OiAwLCBvdmVyZmxvd1k6ICdhdXRvJyB9fT5cbiAgICAgIDxCb3ggc3R5bGU9e3sgcGFkZGluZzogMjAgfX0+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDE2LCBmbGV4V3JhcDogJ3dyYXAnIH19PlxuICAgICAgICAgIDxJbnB1dCBsYWJlbD1cIuWQjeWJjVwiIHZhbHVlPXtuYW1lfSBvbkNoYW5nZT17diA9PiBzZXROYW1lKHYpfSB3aWR0aD17MjYwfSAvPlxuICAgICAgICAgIDxJbnB1dCBsYWJlbD1cIuiqrOaYjlwiIHZhbHVlPXtkZXNjfSBvbkNoYW5nZT17diA9PiBzZXREZXNjKHYpfSB3aWR0aD17MzYwfSAvPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvQm94PlxuXG4gICAgICA8Qm94IHN0eWxlPXt7IHBhZGRpbmc6IDE2LCBtYXJnaW5Ub3A6IDE2IH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywganVzdGlmeUNvbnRlbnQ6ICdzcGFjZS1iZXR3ZWVuJywgYWxpZ25JdGVtczogJ2NlbnRlcicsIG1hcmdpbkJvdHRvbTogMTAgfX0+XG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTQsIGNvbG9yOiBJTktfU09GVCB9fT7jgr/jgqTjg6Djg6njgqTjg7PvvIh7cm93cy5sZW5ndGh9IOihjCAvIOe3j+aZgumWkyB7dG90YWxEdXJhdGlvbi50b0ZpeGVkKDEpfXPvvIk8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBvdmVyZmxvd1g6ICdhdXRvJyB9fT5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IG1pbldpZHRoOiAnZml0LWNvbnRlbnQnIH19PlxuICAgICAgICAgICAgPGRpdiBzdHlsZT17e1xuICAgICAgICAgICAgICBkaXNwbGF5OiAnZ3JpZCcsIGdyaWRUZW1wbGF0ZUNvbHVtbnM6IGdyaWRDb2xzLCBnYXA6IDYsXG4gICAgICAgICAgICAgIGJvcmRlckJvdHRvbTogYDFweCBzb2xpZCAke0lOS31gLCBwYWRkaW5nOiAnNHB4IDRweCA4cHgnLCBmb250U2l6ZTogMTMsXG4gICAgICAgICAgICAgIGZvbnRXZWlnaHQ6IDcwMCwgY29sb3I6IElOS19TT0ZULFxuICAgICAgICAgICAgfX0+XG4gICAgICAgICAgICAgIDxkaXY+5pmC5Yi7W3NdPC9kaXY+PGRpdj5BY2NbJV08L2Rpdj48ZGl2PkJya1slXTwvZGl2PlxuICAgICAgICAgICAgICB7dmlzaWJsZUNoYW5uZWxzLm1hcChjaCA9PiAoXG4gICAgICAgICAgICAgICAgPGRpdiBrZXk9e2NofSBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ3NwYWNlLWJldHdlZW4nLCBnYXA6IDQgfX0+XG4gICAgICAgICAgICAgICAgICA8c3Bhbj57Y29sdW1uTGFiZWwoY2gpfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgIDxkaXY+5pON5L2cPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAge3Jvd3MubWFwKChyLCBpZHgpID0+IChcbiAgICAgICAgICAgICAgPGRpdiBrZXk9e2lkeH0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiAnZ3JpZCcsIGdyaWRUZW1wbGF0ZUNvbHVtbnM6IGdyaWRDb2xzLCBnYXA6IDYsXG4gICAgICAgICAgICAgICAgcGFkZGluZzogJzZweCA0cHgnLCBib3JkZXJCb3R0b206IGAxcHggZGFzaGVkICR7SEFUQ0h9YCwgYWxpZ25JdGVtczogJ2NlbnRlcicsXG4gICAgICAgICAgICAgIH19PlxuICAgICAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwibnVtYmVyXCIgbWluPVwiMFwiIHN0ZXA9XCIwLjFcIiB2YWx1ZT17ci50aW1lX3N9XG4gICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtlID0+IHVwZGF0ZVJvdyhpZHgsIHsgdGltZV9zOiBOdW1iZXIoZS50YXJnZXQudmFsdWUpIH0pfVxuICAgICAgICAgICAgICAgICAgICAgICBzdHlsZT17Y2VsbFN0eWxlKGlkeCwgJ3RpbWVfcycpfSAvPlxuICAgICAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwibnVtYmVyXCIgbWluPVwiMFwiIG1heD1cIjEwMFwiIHN0ZXA9XCIxXCIgdmFsdWU9e3IuYWNjZWx9XG4gICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtlID0+IHVwZGF0ZVJvdyhpZHgsIHsgYWNjZWw6IE51bWJlcihlLnRhcmdldC52YWx1ZSkgfSl9XG4gICAgICAgICAgICAgICAgICAgICAgIHN0eWxlPXtjZWxsU3R5bGUoaWR4LCAnYWNjZWwnKX0gLz5cbiAgICAgICAgICAgICAgICA8aW5wdXQgdHlwZT1cIm51bWJlclwiIG1pbj1cIjBcIiBtYXg9XCIxMDBcIiBzdGVwPVwiMVwiIHZhbHVlPXtyLmJyYWtlfVxuICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ZSA9PiB1cGRhdGVSb3coaWR4LCB7IGJyYWtlOiBOdW1iZXIoZS50YXJnZXQudmFsdWUpIH0pfVxuICAgICAgICAgICAgICAgICAgICAgICBzdHlsZT17Y2VsbFN0eWxlKGlkeCwgJ2JyYWtlJyl9IC8+XG4gICAgICAgICAgICAgICAge3Zpc2libGVDaGFubmVscy5tYXAoY2ggPT4ge1xuICAgICAgICAgICAgICAgICAgY29uc3Qgb24gPSAhIXIuYnV0dG9uc1tjaF07XG4gICAgICAgICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT17Y2h9IG9uQ2xpY2s9eygpID0+IHRvZ2dsZUJ1dHRvbihpZHgsIGNoKX0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICBjdXJzb3I6ICdwb2ludGVyJywgdGV4dEFsaWduOiAnY2VudGVyJywgcGFkZGluZzogJzVweCA0cHgnLCBib3JkZXJSYWRpdXM6IDQsXG4gICAgICAgICAgICAgICAgICAgICAgdXNlclNlbGVjdDogJ25vbmUnLCBmb250U2l6ZTogMTMsIGZvbnRXZWlnaHQ6IG9uID8gNzAwIDogNDAwLFxuICAgICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmQ6IG9uID8gJ3JnYmEoMjAwLDE0Niw0MiwwLjE2KScgOiAndHJhbnNwYXJlbnQnLFxuICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogYDFweCBzb2xpZCAke29uID8gJyNjODkyMmEnIDogJ3RyYW5zcGFyZW50J31gLFxuICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiBvbiA/ICcjYzg5MjJhJyA6IElOS19NVVRFLFxuICAgICAgICAgICAgICAgICAgICB9fT57b24gPyAn4pePIE9OJyA6ICfigJQnfTwvZGl2PlxuICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICB9KX1cbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA2IH19PlxuICAgICAgICAgICAgICAgICAgPEJ0biBvbkNsaWNrPXsoKSA9PiBpbnNlcnRSb3dCZWxvdyhpZHgpfSBzdHlsZT17eyBwYWRkaW5nOiAnNHB4IDEwcHgnIH19Pu+8izwvQnRuPlxuICAgICAgICAgICAgICAgICAgPEJ0biBkYW5nZXIgZGlzYWJsZWQ9e3Jvd3MubGVuZ3RoIDw9IDF9IG9uQ2xpY2s9eygpID0+IGRlbGV0ZVJvdyhpZHgpfSBzdHlsZT17eyBwYWRkaW5nOiAnNHB4IDEwcHgnIH19PuKclTwvQnRuPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICkpfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvQm94PlxuXG4gICAgICA8Qm94IHN0eWxlPXt7IHBhZGRpbmc6IDE2LCBtYXJnaW5Ub3A6IDE2IH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxNCwgY29sb3I6IElOS19TT0ZULCBtYXJnaW5Cb3R0b206IDEwIH19PuODmuODgOODq+mWi+W6puODu+ODnOOCv+ODs+aKvOS4i+ODl+ODrOODk+ODpeODvDwvZGl2PlxuICAgICAgICB7W3sga2V5OiAnYWNjZWwnLCBsYWJlbDogJ0FjYycsIGNvbG9yOiAnIzc4YzhmMCcgfSwgeyBrZXk6ICdicmFrZScsIGxhYmVsOiAnQnJrJywgY29sb3I6ICcjZjA3MDcwJyB9XS5tYXAoKHsga2V5LCBsYWJlbCwgY29sb3IgfSkgPT4ge1xuICAgICAgICAgIGNvbnN0IHNwYW4gPSBNYXRoLm1heCh0b3RhbER1cmF0aW9uLCAwLjAwMSk7XG4gICAgICAgICAgY29uc3Qgc3RhcnRLZXkgPSBgJHtrZXl9U3RhcnRgLCBlbmRLZXkgPSBgJHtrZXl9RW5kYDtcbiAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgPGRpdiBrZXk9e2tleX0gc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxMCwgbWFyZ2luQm90dG9tOiA2IH19PlxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHdpZHRoOiA4NCwgZm9udFNpemU6IDEzLCBjb2xvcjogSU5LX1NPRlQsIGZsZXhTaHJpbms6IDAgfX0+e2xhYmVsfTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAncmVsYXRpdmUnLCBmbGV4OiAxLCBoZWlnaHQ6IDE4LCBiYWNrZ3JvdW5kOiBQQVBFUiwgYm9yZGVyOiBgMXB4IHNvbGlkICR7SEFUQ0h9YCwgYm9yZGVyUmFkaXVzOiAzIH19PlxuICAgICAgICAgICAgICAgIHtwZWRhbFNlZ21lbnRzLm1hcCgoc2VnLCBpKSA9PiB7XG4gICAgICAgICAgICAgICAgICBjb25zdCBsZWZ0ID0gKHNlZy5zdGFydCAvIHNwYW4pICogMTAwO1xuICAgICAgICAgICAgICAgICAgY29uc3Qgd2lkdGggPSAoKHNlZy5lbmQgLSBzZWcuc3RhcnQpIC8gc3BhbikgKiAxMDA7XG4gICAgICAgICAgICAgICAgICBjb25zdCBvcFN0YXJ0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgc2VnW3N0YXJ0S2V5XSAvIDEwMCkpO1xuICAgICAgICAgICAgICAgICAgY29uc3Qgb3BFbmQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBzZWdbZW5kS2V5XSAvIDEwMCkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9e2l9IHRpdGxlPXtgJHtzZWcuc3RhcnQudG9GaXhlZCgxKX1zOiAke3NlZ1tzdGFydEtleV0udG9GaXhlZCgwKX0lIOKGkiAke3NlZy5lbmQudG9GaXhlZCgxKX1zOiAke3NlZ1tlbmRLZXldLnRvRml4ZWQoMCl9JWB9IHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246ICdhYnNvbHV0ZScsIGxlZnQ6IGAke2xlZnR9JWAsIHdpZHRoOiBgJHtNYXRoLm1heCh3aWR0aCwgMC42KX0lYCwgdG9wOiAwLCBib3R0b206IDAsXG4gICAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogYGxpbmVhci1ncmFkaWVudCh0byByaWdodCwgJHtjb2xvcn0ke01hdGgucm91bmQob3BTdGFydCAqIDI1NSkudG9TdHJpbmcoMTYpLnBhZFN0YXJ0KDIsICcwJyl9LCAke2NvbG9yfSR7TWF0aC5yb3VuZChvcEVuZCAqIDI1NSkudG9TdHJpbmcoMTYpLnBhZFN0YXJ0KDIsICcwJyl9KWAsXG4gICAgICAgICAgICAgICAgICAgIH19IC8+XG4gICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIH0pfVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyB3aWR0aDogMTkwLCBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCwgZmxleFNocmluazogMCB9fT5cbiAgICAgICAgICAgICAgICB7cm93cy5sZW5ndGggPyBgJHtNYXRoLm1pbiguLi5yb3dzLm1hcChyID0+IHJba2V5XSkpLnRvRml4ZWQoMCl944CcJHtNYXRoLm1heCguLi5yb3dzLm1hcChyID0+IHJba2V5XSkpLnRvRml4ZWQoMCl9JWAgOiAn4oCUJ31cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICApO1xuICAgICAgICB9KX1cbiAgICAgICAge3Zpc2libGVDaGFubmVscy5tYXAoY2ggPT4ge1xuICAgICAgICAgIGNvbnN0IGNoSW50ZXJ2YWxzID0gaW50ZXJ2YWxzLmZpbHRlcihpdiA9PiBpdi5jaGFubmVsID09PSBjaCk7XG4gICAgICAgICAgY29uc3Qgc3BhbiA9IE1hdGgubWF4KHRvdGFsRHVyYXRpb24sIDAuMDAxKTtcbiAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgPGRpdiBrZXk9e2NofSBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDEwLCBtYXJnaW5Cb3R0b206IDYgfX0+XG4gICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgd2lkdGg6IDg0LCBmb250U2l6ZTogMTMsIGNvbG9yOiBJTktfU09GVCwgZmxleFNocmluazogMCB9fT57Y29sdW1uTGFiZWwoY2gpfTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAncmVsYXRpdmUnLCBmbGV4OiAxLCBoZWlnaHQ6IDE4LCBiYWNrZ3JvdW5kOiBQQVBFUiwgYm9yZGVyOiBgMXB4IHNvbGlkICR7SEFUQ0h9YCwgYm9yZGVyUmFkaXVzOiAzIH19PlxuICAgICAgICAgICAgICAgIHtjaEludGVydmFscy5tYXAoKGl2LCBpKSA9PiB7XG4gICAgICAgICAgICAgICAgICBjb25zdCBsZWZ0ID0gKGl2LnN0YXJ0IC8gc3BhbikgKiAxMDA7XG4gICAgICAgICAgICAgICAgICBjb25zdCB3aWR0aCA9IGl2LmVuZCA9PT0gbnVsbCA/ICgxMDAgLSBsZWZ0KSA6ICgoaXYuZW5kIC0gaXYuc3RhcnQpIC8gc3BhbikgKiAxMDA7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT17aX0gdGl0bGU9e2Ake2l2LnN0YXJ0LnRvRml4ZWQoMSl9c+OAnCR7aXYuZW5kID09PSBudWxsID8gJz8nIDogaXYuZW5kLnRvRml4ZWQoMSkgKyAncyd9YH0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogJ2Fic29sdXRlJywgbGVmdDogYCR7bGVmdH0lYCwgd2lkdGg6IGAke01hdGgubWF4KHdpZHRoLCAwLjYpfSVgLCB0b3A6IDAsIGJvdHRvbTogMCxcbiAgICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiBpdi5lbmQgPT09IG51bGwgPyAnI2IwNDA0MCcgOiAnI2M4OTIyYScsIG9wYWNpdHk6IDAuODUsIGJvcmRlclJhZGl1czogMixcbiAgICAgICAgICAgICAgICAgICAgfX0gLz5cbiAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgfSl9XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHdpZHRoOiAxOTAsIGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZULCBmbGV4U2hyaW5rOiAwIH19PlxuICAgICAgICAgICAgICAgIHtjaEludGVydmFscy5sZW5ndGggPT09IDBcbiAgICAgICAgICAgICAgICAgID8gJ+KAlCdcbiAgICAgICAgICAgICAgICAgIDogY2hJbnRlcnZhbHMubWFwKGl2ID0+IGAke2l2LnN0YXJ0LnRvRml4ZWQoMSl944CcJHtpdi5lbmQgPT09IG51bGwgPyAn5pyq57WC5LqGJyA6IGl2LmVuZC50b0ZpeGVkKDEpICsgJ3MnfWApLmpvaW4oJywgJyl9XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgKTtcbiAgICAgICAgfSl9XG4gICAgICA8L0JveD5cblxuICAgICAge2Vycm9ycy5sZW5ndGggPiAwICYmIChcbiAgICAgICAgPE5vdGUgc3R5bGU9e3sgbWFyZ2luVG9wOiAxNiB9fT57ZXJyb3JzWzBdLm1lc3NhZ2V9PC9Ob3RlPlxuICAgICAgKX1cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxMCwganVzdGlmeUNvbnRlbnQ6ICdmbGV4LWVuZCcsIGZsZXhTaHJpbms6IDAgfX0+XG4gICAgICAgIDxCdG4gb25DbGljaz17b25DYW5jZWx9PuOCreODo+ODs+OCu+ODqzwvQnRuPlxuICAgICAgICA8QnRuIHByaW1hcnkgYmlnIGRpc2FibGVkPXtzYXZpbmd9IG9uQ2xpY2s9e2hhbmRsZVNhdmV9PntzYXZpbmcgPyAn5L+d5a2Y5Lit4oCmJyA6ICfkv53lrZgnfTwvQnRuPlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbmNvbnN0IG51bWJlcklucHV0U3R5bGUgPSB7XG4gIHdpZHRoOiAnMTAwJScsIHBhZGRpbmc6ICc1cHggNnB4JywgdGV4dEFsaWduOiAncmlnaHQnLFxuICBib3JkZXI6IGAxcHggc29saWQgJHt3aW5kb3cuSEFUQ0h9YCwgYm9yZGVyUmFkaXVzOiA0LFxuICBmb250RmFtaWx5OiBcIidKZXRCcmFpbnMgTW9ubycsIG1vbm9zcGFjZVwiLCBmb250U2l6ZTogMTMsXG4gIGJhY2tncm91bmQ6IHdpbmRvdy5QQVBFUiwgY29sb3I6IHdpbmRvdy5JTkssXG4gIG91dGxpbmU6ICdub25lJyxcbn07XG5cbmNvbnN0IHNlbGVjdFN0eWxlID0ge1xuICBwYWRkaW5nOiAnNXB4IDEwcHgnLCBmb250U2l6ZTogMTMsXG4gIGJvcmRlcjogYDFweCBzb2xpZCAke3dpbmRvdy5IQVRDSH1gLCBib3JkZXJSYWRpdXM6IDQsXG4gIGZvbnRGYW1pbHk6ICdpbmhlcml0JywgYmFja2dyb3VuZDogd2luZG93LlBBUEVSLCBjb2xvcjogd2luZG93LklOSyxcbiAgb3V0bGluZTogJ25vbmUnLFxufTtcblxuLy8g4pSA4pSAIOOCt+ODvOOCseODs+OCue+8iOi1sOihjOODouODvOODie+8j+OCv+OCpOODoOOCueOCseOCuOODpeODvOODq+OCkumghuOBq+S4puOBueOCi++8iSDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIOS9nOaIkOODu+e3qOmbhuODu+S4gOimp+ODu+WJiumZpOODu+S/neWtmOOAguWun+ihjOOBr+iHquWLlemBi+i7oueUu+mdou+8iOautTbvvInjgIJcblxuY29uc3QgU0VRX0tJTkRfTEFCRUwgPSB7IG1vZGU6ICfotbDooYzjg6Ljg7zjg4knLCBzY2hlZHVsZTogJ+OCueOCseOCuOODpeODvOODqycgfTtcbmNvbnN0IFNFUV9LSU5EX0NPTE9SID0geyBtb2RlOiAnIzc4YzhmMCcsIHNjaGVkdWxlOiAnI2M4OTIyYScgfTtcblxuLy8g56eS44KSIG1tOnNzIOOBq+aVtOW9olxuZnVuY3Rpb24gZm10TU1TUyhzZWMpIHtcbiAgY29uc3QgcyA9IE1hdGgucm91bmQoc2VjKTtcbiAgY29uc3QgbSA9IE1hdGguZmxvb3IocyAvIDYwKTtcbiAgcmV0dXJuIGAke1N0cmluZyhtKS5wYWRTdGFydCgyLCAnMCcpfToke1N0cmluZyhzICUgNjApLnBhZFN0YXJ0KDIsICcwJyl9YDtcbn1cblxuZnVuY3Rpb24gU2VxdWVuY2VTY3JlZW4oKSB7XG4gIGNvbnN0IHsgdXNlU3RhdGUsIHVzZUVmZmVjdCwgdXNlQ29udGV4dCB9ID0gUmVhY3Q7XG4gIGNvbnN0IHsgSU5LLCBJTktfU09GVCwgSU5LX01VVEUsIFBBUEVSLCBQQVBFUl8yLCBIQVRDSCwgQm94LCBCdG4gfSA9IHdpbmRvdztcbiAgY29uc3Qge1xuICAgIGFjdGl2ZU1vZGVJZCwgYWN0aXZlTW9kZUtpbmQsXG4gICAgc2V0QWN0aXZlTW9kZUlkLCBzZXRBY3RpdmVNb2RlTmFtZSwgc2V0QWN0aXZlTW9kZUtpbmQsXG4gIH0gPSB1c2VDb250ZXh0KHdpbmRvdy5BcHBDb250ZXh0KTtcbiAgY29uc3Qgc2VsZWN0ZWRJZCA9IGFjdGl2ZU1vZGVLaW5kID09PSAnc2VxdWVuY2UnID8gYWN0aXZlTW9kZUlkIDogbnVsbDtcblxuICBmdW5jdGlvbiBoYW5kbGVTZWxlY3Qocykge1xuICAgIHNldEFjdGl2ZU1vZGVJZChzLmlkKTtcbiAgICBzZXRBY3RpdmVNb2RlTmFtZShzLm5hbWUpO1xuICAgIHNldEFjdGl2ZU1vZGVLaW5kKCdzZXF1ZW5jZScpO1xuICAgIHdpbmRvdy5zaG93VG9hc3QoYOOAjCR7cy5uYW1lfeOAjeOCkumBuOaKnuOBl+OBvuOBl+OBn+OAguiHquWLlemBi+i7ouODmuODvOOCuOOBp+mWi+Wni+OBp+OBjeOBvuOBmWAsICdzdWNjZXNzJyk7XG4gIH1cblxuICBjb25zdCBbc2VxdWVuY2VzLCBzZXRTZXF1ZW5jZXNdID0gdXNlU3RhdGUoW10pO1xuICBjb25zdCBbbG9hZGluZywgc2V0TG9hZGluZ10gPSB1c2VTdGF0ZSh0cnVlKTtcbiAgY29uc3QgW21vZGUsIHNldE1vZGVdID0gdXNlU3RhdGUoJ2xpc3QnKTsgLy8gbGlzdCB8IGNyZWF0ZSB8IGVkaXRcbiAgY29uc3QgW2VkaXRUYXJnZXQsIHNldEVkaXRUYXJnZXRdID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IFtzZWFyY2gsIHNldFNlYXJjaF0gPSB1c2VTdGF0ZSgnJyk7XG4gIGNvbnN0IFtjb25maXJtRGVsZXRlLCBzZXRDb25maXJtRGVsZXRlXSA9IHVzZVN0YXRlKG51bGwpOyAvLyDliYrpmaTnorroqo3kuK3jga7ooYxcblxuICBhc3luYyBmdW5jdGlvbiByZWZyZXNoKCkge1xuICAgIHNldExvYWRpbmcodHJ1ZSk7XG4gICAgY29uc3QgZGF0YSA9IGF3YWl0IHdpbmRvdy5hcGlGZXRjaCgnR0VUJywgJy9hcGkvdjEvc2VxdWVuY2VzLycpO1xuICAgIHNldFNlcXVlbmNlcyhkYXRhIHx8IFtdKTtcbiAgICBzZXRMb2FkaW5nKGZhbHNlKTtcbiAgfVxuXG4gIHVzZUVmZmVjdCgoKSA9PiB7IHJlZnJlc2goKTsgfSwgW10pO1xuXG4gIGFzeW5jIGZ1bmN0aW9uIGRvRGVsZXRlKHMpIHtcbiAgICBjb25zdCByID0gYXdhaXQgd2luZG93LmFwaUZldGNoKCdERUxFVEUnLCBgL2FwaS92MS9zZXF1ZW5jZXMvJHtzLmlkfWApO1xuICAgIHNldENvbmZpcm1EZWxldGUobnVsbCk7XG4gICAgaWYgKHIgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5zaG93VG9hc3QoJ+OCt+ODvOOCseODs+OCueOCkuWJiumZpOOBl+OBvuOBl+OBnycsICdzdWNjZXNzJyk7XG4gICAgICBpZiAoYWN0aXZlTW9kZUtpbmQgPT09ICdzZXF1ZW5jZScgJiYgYWN0aXZlTW9kZUlkID09PSBzLmlkKSB7XG4gICAgICAgIHNldEFjdGl2ZU1vZGVJZChudWxsKTtcbiAgICAgICAgc2V0QWN0aXZlTW9kZU5hbWUobnVsbCk7XG4gICAgICB9XG4gICAgICByZWZyZXNoKCk7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gaGFuZGxlRWRpdChzKSB7XG4gICAgY29uc3QgZGV0YWlsID0gYXdhaXQgd2luZG93LmFwaUZldGNoKCdHRVQnLCBgL2FwaS92MS9zZXF1ZW5jZXMvJHtzLmlkfWApO1xuICAgIGlmIChkZXRhaWwpIHsgc2V0RWRpdFRhcmdldChkZXRhaWwpOyBzZXRNb2RlKCdlZGl0Jyk7IH1cbiAgfVxuXG4gIGlmIChtb2RlID09PSAnY3JlYXRlJyB8fCBtb2RlID09PSAnZWRpdCcpIHtcbiAgICByZXR1cm4gKFxuICAgICAgPFNlcXVlbmNlRWRpdEZvcm1cbiAgICAgICAgaW5pdGlhbD17bW9kZSA9PT0gJ2VkaXQnID8gZWRpdFRhcmdldCA6IG51bGx9XG4gICAgICAgIG9uQ2FuY2VsPXsoKSA9PiB7IHNldE1vZGUoJ2xpc3QnKTsgc2V0RWRpdFRhcmdldChudWxsKTsgfX1cbiAgICAgICAgb25TYXZlZD17KCkgPT4geyBzZXRNb2RlKCdsaXN0Jyk7IHNldEVkaXRUYXJnZXQobnVsbCk7IHJlZnJlc2goKTsgfX1cbiAgICAgIC8+XG4gICAgKTtcbiAgfVxuXG4gIGNvbnN0IGdyaWRDb2xzID0gJ21pbm1heCgwLCAyZnIpIG1pbm1heCgwLCAxLjhmcikgbWlubWF4KDAsIDAuN2ZyKSBtaW5tYXgoMCwgMS4yZnIpIG1pbm1heCgwLCAwLjlmcikgMjIwcHgnO1xuICBjb25zdCBxID0gc2VhcmNoLnRyaW0oKS50b0xvd2VyQ2FzZSgpO1xuICBjb25zdCBmaWx0ZXJlZCA9IHNlcXVlbmNlcy5maWx0ZXIocyA9PlxuICAgIHMubmFtZS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKHEpIHx8XG4gICAgKHMuZGVzY3JpcHRpb24gfHwgJycpLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMocSlcbiAgKTtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiAxNCwgaGVpZ2h0OiAnMTAwJScgfX0+XG5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiAxMiB9fT5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxIH19IC8+XG4gICAgICAgIDxpbnB1dFxuICAgICAgICAgIHR5cGU9XCJ0ZXh0XCJcbiAgICAgICAgICB2YWx1ZT17c2VhcmNofVxuICAgICAgICAgIG9uQ2hhbmdlPXtlID0+IHNldFNlYXJjaChlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgcGxhY2Vob2xkZXI9XCLlkI3liY3jg7voqqzmmI7jgafmpJzntKLigKZcIlxuICAgICAgICAgIHN0eWxlPXt7XG4gICAgICAgICAgICBwYWRkaW5nOiAnNnB4IDEycHgnLCBmb250U2l6ZTogMTQsXG4gICAgICAgICAgICBib3JkZXI6IGAxLjNweCBzb2xpZCAke0lOS31gLCBib3JkZXJSYWRpdXM6IDQsXG4gICAgICAgICAgICBmb250RmFtaWx5OiAnaW5oZXJpdCcsIGJhY2tncm91bmQ6IFBBUEVSLCBjb2xvcjogSU5LLCBvdXRsaW5lOiAnbm9uZScsXG4gICAgICAgICAgICB3aWR0aDogMjAwLFxuICAgICAgICAgIH19XG4gICAgICAgIC8+XG4gICAgICAgIDxCdG4gcHJpbWFyeSBiaWcgb25DbGljaz17KCkgPT4gc2V0TW9kZSgnY3JlYXRlJyl9Pu+8iyDmlrDopo/kvZzmiJA8L0J0bj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8Qm94IHN0eWxlPXt7IHBhZGRpbmc6IDAsIGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGZsZXg6IDEsIG1pbkhlaWdodDogMCB9fT5cbiAgICAgICAgPGRpdiBzdHlsZT17e1xuICAgICAgICAgIGRpc3BsYXk6ICdncmlkJywgZ3JpZFRlbXBsYXRlQ29sdW1uczogZ3JpZENvbHMsXG4gICAgICAgICAgYm9yZGVyQm90dG9tOiBgMXB4IHNvbGlkICR7SU5LfWAsIHBhZGRpbmc6ICcxMHB4IDE0cHgnLFxuICAgICAgICAgIGJhY2tncm91bmQ6IFBBUEVSXzIsIGZvbnRTaXplOiAxNCwgZm9udFdlaWdodDogNzAwLCBmbGV4U2hyaW5rOiAwLFxuICAgICAgICB9fT5cbiAgICAgICAgICA8ZGl2PuWQjeWJjTwvZGl2PlxuICAgICAgICAgIDxkaXY+6Kqs5piOPC9kaXY+XG4gICAgICAgICAgPGRpdj7mrrXmlbA8L2Rpdj5cbiAgICAgICAgICA8ZGl2PuWQiOioiOaZgumWkzwvZGl2PlxuICAgICAgICAgIDxkaXY+57mw44KK6L+U44GXPC9kaXY+XG4gICAgICAgICAgPGRpdj7mk43kvZw8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBvdmVyZmxvd1k6ICdhdXRvJywgZmxleDogMSwgbWluSGVpZ2h0OiAwIH19PlxuICAgICAgICAgIHtsb2FkaW5nID8gKFxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBwYWRkaW5nOiAnMjBweCAxNHB4JywgY29sb3I6IElOS19TT0ZULCBmb250U2l6ZTogMTQgfX0+6Kqt44G/6L6844G/5Lit4oCmPC9kaXY+XG4gICAgICAgICAgKSA6IGZpbHRlcmVkLmxlbmd0aCA9PT0gMCA/IChcbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgcGFkZGluZzogJzIwcHggMTRweCcsIGNvbG9yOiBJTktfU09GVCwgZm9udFNpemU6IDE0IH19PlxuICAgICAgICAgICAgICB7c2VxdWVuY2VzLmxlbmd0aCA9PT0gMFxuICAgICAgICAgICAgICAgID8gJ+OCt+ODvOOCseODs+OCueOBjOOBguOCiuOBvuOBm+OCk+OAguOAjOaWsOimj+S9nOaIkOOAjeOBi+OCiei/veWKoOOBl+OBpuOBj+OBoOOBleOBhOOAgidcbiAgICAgICAgICAgICAgICA6IGDjgIwke3NlYXJjaH3jgI3jgavkuIDoh7TjgZnjgovjgrfjg7zjgrHjg7PjgrnjgYzjgYLjgorjgb7jgZvjgpPjgIJgfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgKSA6IChcbiAgICAgICAgICAgIGZpbHRlcmVkLm1hcChzID0+IChcbiAgICAgICAgICAgICAgPGRpdiBrZXk9e3MuaWR9IHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgZGlzcGxheTogJ2dyaWQnLCBncmlkVGVtcGxhdGVDb2x1bW5zOiBncmlkQ29scyxcbiAgICAgICAgICAgICAgICBwYWRkaW5nOiAnMTBweCAxNHB4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsXG4gICAgICAgICAgICAgICAgYm9yZGVyQm90dG9tOiBgMXB4IGRhc2hlZCAke0hBVENIfWAsXG4gICAgICAgICAgICAgIH19PlxuICAgICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgICA8Yj57cy5uYW1lfTwvYj5cbiAgICAgICAgICAgICAgICAgIHtzLmhhc19taXNzaW5nICYmIChcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBjb2xvcjogJyNmMDcwNzAnLCBmb250U2l6ZTogMTIsIGZvbnRXZWlnaHQ6IDcwMCB9fT7opovjgaTjgYvjgonjgarjgYTmrrXjgYLjgoo8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBjb2xvcjogcy5kZXNjcmlwdGlvbiA/IElOSyA6IElOS19NVVRFIH19PntzLmRlc2NyaXB0aW9uIHx8ICfigJQnfTwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udEZhbWlseTogJ21vbm9zcGFjZScgfX0+e3Muc3RlcHMubGVuZ3RofTwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udEZhbWlseTogJ21vbm9zcGFjZScgfX0+XG4gICAgICAgICAgICAgICAgICB7Zm10TU1TUyhzLnRvdGFsX2R1cmF0aW9uKX3vvIh7cy50b3RhbF9kdXJhdGlvbi50b0ZpeGVkKDEpfXPvvIlcbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRGYW1pbHk6ICdtb25vc3BhY2UnIH19PsOXIHtzLnJlcGVhdH08L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA2IH19PlxuICAgICAgICAgICAgICAgICAgPEJ0biBwcmltYXJ5PXtzZWxlY3RlZElkID09PSBzLmlkfSBkaXNhYmxlZD17cy5oYXNfbWlzc2luZ30gb25DbGljaz17KCkgPT4gaGFuZGxlU2VsZWN0KHMpfT7pgbjmip48L0J0bj5cbiAgICAgICAgICAgICAgICAgIDxCdG4gb25DbGljaz17KCkgPT4gaGFuZGxlRWRpdChzKX0+57eo6ZuGPC9CdG4+XG4gICAgICAgICAgICAgICAgICA8QnRuIGRhbmdlciBvbkNsaWNrPXsoKSA9PiBzZXRDb25maXJtRGVsZXRlKHMpfT7liYrpmaQ8L0J0bj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApKVxuICAgICAgICAgICl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9Cb3g+XG4gICAgICB7Y29uZmlybURlbGV0ZSAmJiAoXG4gICAgICAgIDx3aW5kb3cuQ29uZmlybVN0b3BQb3B1cFxuICAgICAgICAgIG1lc3NhZ2U9e2DjgIwke2NvbmZpcm1EZWxldGUubmFtZX3jgI3jgpLliYrpmaTjgZfjgb7jgZnjgYvvvJ9gfVxuICAgICAgICAgIG9uWWVzPXsoKSA9PiBkb0RlbGV0ZShjb25maXJtRGVsZXRlKX1cbiAgICAgICAgICBvbk5vPXsoKSA9PiBzZXRDb25maXJtRGVsZXRlKG51bGwpfVxuICAgICAgICAvPlxuICAgICAgKX1cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g5paw6KaP5L2c5oiQ44O757eo6ZuG5YWx6YCa44Gu44K344O844Kx44Oz44K544Ko44OH44Kj44K/XG4vLyBpbml0aWFsOiBTZXF1ZW5jZVJlc3BvbnNlIHwgbnVsbO+8iOOBguOCij3nt6jpm4YvUFVU44CB44Gq44GXPeaWsOimjy9QT1NU77yJXG4vLyDnubDjgorov5TjgZflm57mlbDjgajjgZfjgabmnInlirnjgYvvvIgxIOS7peS4iuOBruaVtOaVsOOAguepuuODuzDjg7vosqDjg7vlsI/mlbDjga/nhKHlirnvvIlcbmNvbnN0IGlzVmFsaWRSZXBlYXQgPSAodikgPT4gdiAhPT0gJycgJiYgTnVtYmVyLmlzSW50ZWdlcihOdW1iZXIodikpICYmIE51bWJlcih2KSA+PSAxO1xuXG5mdW5jdGlvbiBTZXF1ZW5jZUVkaXRGb3JtKHsgaW5pdGlhbCwgb25DYW5jZWwsIG9uU2F2ZWQgfSkge1xuICBjb25zdCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QgfSA9IFJlYWN0O1xuICBjb25zdCB7IElOSywgSU5LX1NPRlQsIFBBUEVSLCBQQVBFUl8yLCBIQVRDSCwgQm94LCBCdG4sIEgyLCBOb3RlLCBJbnB1dCB9ID0gd2luZG93O1xuICBjb25zdCBpc0VkaXQgPSAhIWluaXRpYWw7XG5cbiAgY29uc3QgW25hbWUsIHNldE5hbWVdID0gdXNlU3RhdGUoaW5pdGlhbD8ubmFtZSA/PyAnJyk7XG4gIGNvbnN0IFtkZXNjLCBzZXREZXNjXSA9IHVzZVN0YXRlKGluaXRpYWw/LmRlc2NyaXB0aW9uID8/ICcnKTtcbiAgY29uc3QgW3JlcGVhdCwgc2V0UmVwZWF0XSA9IHVzZVN0YXRlKGluaXRpYWw/LnJlcGVhdCA/PyAxKTtcbiAgY29uc3QgW3N0ZXBzLCBzZXRTdGVwc10gPSB1c2VTdGF0ZSgoKSA9PlxuICAgIGluaXRpYWwgPyBpbml0aWFsLnN0ZXBzLm1hcChzID0+ICh7IGtpbmQ6IHMua2luZCwgcmVmX2lkOiBzLnJlZl9pZCwgcmVwZWF0OiBzLnJlcGVhdCB9KSkgOiBbXSk7XG4gIGNvbnN0IFttb2Rlcywgc2V0TW9kZXNdID0gdXNlU3RhdGUobnVsbCk7ICAgICAgIC8vIG51bGw96Kqt44G/6L6844G/5LitXG4gIGNvbnN0IFtzY2hlZHVsZXMsIHNldFNjaGVkdWxlc10gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgW3NhdmluZywgc2V0U2F2aW5nXSA9IHVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgW3JlZlF1ZXJ5LCBzZXRSZWZRdWVyeV0gPSB1c2VTdGF0ZSgnJyk7ICAgICAvLyDlj4LnhaflhYjjga7mpJzntKJcbiAgY29uc3QgW3JlZkFzYywgc2V0UmVmQXNjXSA9IHVzZVN0YXRlKGZhbHNlKTsgICAgICAvLyDlj4LnhaflhYjjga7kuKbjgbPvvIjlkI3liY3jgILml6Llrprjga/pmY3poIbvvIlcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIChhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBtID0gYXdhaXQgd2luZG93LmFwaUZldGNoKCdHRVQnLCAnL2FwaS92MS9tb2Rlcy8nKTtcbiAgICAgIGNvbnN0IHMgPSBhd2FpdCB3aW5kb3cuYXBpRmV0Y2goJ0dFVCcsICcvYXBpL3YxL3NjaGVkdWxlcy8nKTtcbiAgICAgIHNldE1vZGVzKG0gfHwgW10pO1xuICAgICAgc2V0U2NoZWR1bGVzKHMgfHwgW10pO1xuICAgIH0pKCk7XG4gIH0sIFtdKTtcblxuICBjb25zdCBsb2FkZWQgPSBtb2RlcyAhPT0gbnVsbCAmJiBzY2hlZHVsZXMgIT09IG51bGw7XG4gIGNvbnN0IG9wdGlvbnNPZiA9IChraW5kKSA9PiAoa2luZCA9PT0gJ21vZGUnID8gbW9kZXMgOiBzY2hlZHVsZXMpIHx8IFtdO1xuICAvLyDlj4LnhaflhYjjga7pgbjmip7ogqI6IOWQjeWJjeOBp+S4puOBueabv+OBiOODu+aknOe0ou+8iOmBuOaKnuS4reOBruOCguOBruOBr+e1nuOCiui+vOOBv+OBp+a2iOOBiOOBpuOCguaui+OBme+8iVxuICBjb25zdCByZWZPcHRpb25zT2YgPSAoa2luZCwgc2VsZWN0ZWRJZCkgPT4ge1xuICAgIGNvbnN0IHEgPSByZWZRdWVyeS50cmltKCkudG9Mb3dlckNhc2UoKTtcbiAgICBjb25zdCBsaXN0ID0gb3B0aW9uc09mKGtpbmQpXG4gICAgICAuZmlsdGVyKG8gPT4gby5pZCA9PT0gc2VsZWN0ZWRJZCB8fCAhcSB8fCBvLm5hbWUudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhxKSlcbiAgICAgIC5zbGljZSgpXG4gICAgICAuc29ydCgoYSwgYikgPT4gKHJlZkFzYyA/IDEgOiAtMSkgKiBhLm5hbWUubG9jYWxlQ29tcGFyZShiLm5hbWUsICdqYScsIHsgbnVtZXJpYzogdHJ1ZSB9KSk7XG4gICAgcmV0dXJuIGxpc3Q7XG4gIH07XG5cbiAgLy8g5Y+C54Wn5YWI44Gu6Kej5rG677yI5LiA6Kan44Gr44GC44KLPeWtmOWcqOOAgumVt+OBleOBr+ePvuWcqOOBruWApO+8iVxuICBmdW5jdGlvbiByZXNvbHZlKHN0ZXApIHtcbiAgICBjb25zdCBmb3VuZCA9IG9wdGlvbnNPZihzdGVwLmtpbmQpLmZpbmQobyA9PiBvLmlkID09PSBzdGVwLnJlZl9pZCk7XG4gICAgcmV0dXJuIGZvdW5kXG4gICAgICA/IHsgbmFtZTogZm91bmQubmFtZSwgZHVyYXRpb246IGZvdW5kLnRvdGFsX2R1cmF0aW9uLCBtaXNzaW5nOiBmYWxzZSB9XG4gICAgICA6IHsgbmFtZTogJ++8iOimi+OBpOOBi+OCieOBquOBhO+8iScsIGR1cmF0aW9uOiAwLCBtaXNzaW5nOiB0cnVlIH07XG4gIH1cblxuICBmdW5jdGlvbiBhZGRTdGVwKGtpbmQpIHtcbiAgICBjb25zdCBvcHRzID0gb3B0aW9uc09mKGtpbmQpO1xuICAgIGlmIChvcHRzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgd2luZG93LnNob3dUb2FzdChg6L+95Yqg44Gn44GN44KLJHtTRVFfS0lORF9MQUJFTFtraW5kXX3jgYzjgYLjgorjgb7jgZvjgpNgLCAnZXJyb3InKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc2V0U3RlcHMoc3MgPT4gWy4uLnNzLCB7IGtpbmQsIHJlZl9pZDogb3B0c1swXS5pZCwgcmVwZWF0OiAxIH1dKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHVwZGF0ZVN0ZXAoaWR4LCBwYXRjaCkge1xuICAgIHNldFN0ZXBzKHNzID0+IHNzLm1hcCgocywgaSkgPT4gKGkgPT09IGlkeCA/IHsgLi4ucywgLi4ucGF0Y2ggfSA6IHMpKSk7XG4gIH1cblxuICAvLyDnqK7poZ7jgpLliIfjgormm7/jgYjjgZ/jgonlj4LnhaflhYjjga/jgZ3jga7nqK7poZ7jga7lhYjpoK3jgavjgZnjgotcbiAgZnVuY3Rpb24gY2hhbmdlS2luZChpZHgsIGtpbmQpIHtcbiAgICBjb25zdCBvcHRzID0gb3B0aW9uc09mKGtpbmQpO1xuICAgIHVwZGF0ZVN0ZXAoaWR4LCB7IGtpbmQsIHJlZl9pZDogb3B0cy5sZW5ndGggPyBvcHRzWzBdLmlkIDogJycgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBtb3ZlU3RlcChpZHgsIGRlbHRhKSB7XG4gICAgc2V0U3RlcHMoc3MgPT4ge1xuICAgICAgY29uc3QgdG8gPSBpZHggKyBkZWx0YTtcbiAgICAgIGlmICh0byA8IDAgfHwgdG8gPj0gc3MubGVuZ3RoKSByZXR1cm4gc3M7XG4gICAgICBjb25zdCBjb3B5ID0gc3Muc2xpY2UoKTtcbiAgICAgIFtjb3B5W2lkeF0sIGNvcHlbdG9dXSA9IFtjb3B5W3RvXSwgY29weVtpZHhdXTtcbiAgICAgIHJldHVybiBjb3B5O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gZGVsZXRlU3RlcChpZHgpIHtcbiAgICBzZXRTdGVwcyhzcyA9PiBzcy5maWx0ZXIoKF8sIGkpID0+IGkgIT09IGlkeCkpO1xuICB9XG5cbiAgY29uc3QgcmVzb2x2ZWQgPSBzdGVwcy5tYXAocmVzb2x2ZSk7XG4gIGNvbnN0IG9uZVBhc3MgPSBzdGVwcy5yZWR1Y2UoKGFjYywgcywgaSkgPT4gYWNjICsgcmVzb2x2ZWRbaV0uZHVyYXRpb24gKiBOdW1iZXIocy5yZXBlYXQpLCAwKTtcbiAgY29uc3QgdG90YWxEdXJhdGlvbiA9IG9uZVBhc3MgKiBOdW1iZXIocmVwZWF0KTtcbiAgY29uc3QgcmVwZWF0SW52YWxpZCA9ICFpc1ZhbGlkUmVwZWF0KHJlcGVhdCk7XG4gIGNvbnN0IHN0ZXBSZXBlYXRJbnZhbGlkID0gKHMpID0+ICFpc1ZhbGlkUmVwZWF0KHMucmVwZWF0KTtcbiAgY29uc3QgaGFzTWlzc2luZyA9IGxvYWRlZCAmJiByZXNvbHZlZC5zb21lKHIgPT4gci5taXNzaW5nKTtcblxuICBhc3luYyBmdW5jdGlvbiBoYW5kbGVTYXZlKCkge1xuICAgIGlmICghbmFtZS50cmltKCkpIHsgd2luZG93LnNob3dUb2FzdCgn5ZCN5YmN44KS5YWl5Yqb44GX44Gm44GP44Gg44GV44GEJywgJ2Vycm9yJyk7IHJldHVybjsgfVxuICAgIGlmIChzdGVwcy5sZW5ndGggPT09IDApIHsgd2luZG93LnNob3dUb2FzdCgn5q6144KSIDEg44Gk5Lul5LiK6L+95Yqg44GX44Gm44GP44Gg44GV44GEJywgJ2Vycm9yJyk7IHJldHVybjsgfVxuICAgIGlmIChoYXNNaXNzaW5nKSB7XG4gICAgICBjb25zdCBpID0gcmVzb2x2ZWQuZmluZEluZGV4KHIgPT4gci5taXNzaW5nKTtcbiAgICAgIHdpbmRvdy5zaG93VG9hc3QoYCR7aSArIDF9IOauteebruOBruWPgueFp+WFiOOBjOimi+OBpOOBi+OCiuOBvuOBm+OCk+OAgumBuOOBs+ebtOOBmeOBi+WJiumZpOOBl+OBpuOBj+OBoOOBleOBhGAsICdlcnJvcicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAocmVwZWF0SW52YWxpZCB8fCBzdGVwcy5zb21lKHN0ZXBSZXBlYXRJbnZhbGlkKSkge1xuICAgICAgd2luZG93LnNob3dUb2FzdCgn57mw44KK6L+U44GX5Zue5pWw44GvIDEg5Lul5LiK44Gu5pW05pWw44Gr44GX44Gm44GP44Gg44GV44GEJywgJ2Vycm9yJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHBheWxvYWQgPSB7XG4gICAgICBuYW1lOiBuYW1lLnRyaW0oKSwgZGVzY3JpcHRpb246IGRlc2MsIHJlcGVhdDogTnVtYmVyKHJlcGVhdCksXG4gICAgICBzdGVwczogc3RlcHMubWFwKHMgPT4gKHsga2luZDogcy5raW5kLCByZWZfaWQ6IHMucmVmX2lkLCByZXBlYXQ6IE51bWJlcihzLnJlcGVhdCkgfSkpLFxuICAgIH07XG4gICAgc2V0U2F2aW5nKHRydWUpO1xuICAgIGNvbnN0IHIgPSBpc0VkaXRcbiAgICAgID8gYXdhaXQgd2luZG93LmFwaUZldGNoKCdQVVQnLCBgL2FwaS92MS9zZXF1ZW5jZXMvJHtpbml0aWFsLmlkfWAsIHBheWxvYWQpXG4gICAgICA6IGF3YWl0IHdpbmRvdy5hcGlGZXRjaCgnUE9TVCcsICcvYXBpL3YxL3NlcXVlbmNlcy8nLCBwYXlsb2FkKTtcbiAgICBzZXRTYXZpbmcoZmFsc2UpO1xuICAgIGlmIChyKSB7XG4gICAgICB3aW5kb3cuc2hvd1RvYXN0KGDjgIwke3IubmFtZX3jgI3jgpIke2lzRWRpdCA/ICfmm7TmlrAnIDogJ+S9nOaIkCd944GX44G+44GX44GfYCwgJ3N1Y2Nlc3MnKTtcbiAgICAgIG9uU2F2ZWQoKTtcbiAgICB9XG4gIH1cblxuICBjb25zdCBncmlkQ29scyA9ICcxMzBweCBtaW5tYXgoMjAwcHgsIDFmcikgOTBweCAxNTBweCAxNTBweCc7XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogMTQsIGhlaWdodDogJzEwMCUnIH19PlxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDEyIH19PlxuICAgICAgICA8QnRuIG9uQ2xpY2s9e29uQ2FuY2VsfT7ihpAg5LiA6Kan44Gr5oi744KLPC9CdG4+XG4gICAgICAgIDxIMj5cbiAgICAgICAgICB7aXNFZGl0ID8gJ+OCt+ODvOOCseODs+OCuee3qOmbhicgOiAn44K344O844Kx44Oz44K55paw6KaP5L2c5oiQJ31cbiAgICAgICAgPC9IMj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEsIG1pbkhlaWdodDogMCwgb3ZlcmZsb3dZOiAnYXV0bycgfX0+XG4gICAgICAgIDxCb3ggc3R5bGU9e3sgcGFkZGluZzogMjAgfX0+XG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogMTYsIGZsZXhXcmFwOiAnd3JhcCcgfX0+XG4gICAgICAgICAgICA8SW5wdXQgbGFiZWw9XCLlkI3liY1cIiB2YWx1ZT17bmFtZX0gb25DaGFuZ2U9e3YgPT4gc2V0TmFtZSh2KX0gd2lkdGg9ezI2MH0gLz5cbiAgICAgICAgICAgIDxJbnB1dCBsYWJlbD1cIuiqrOaYjlwiIHZhbHVlPXtkZXNjfSBvbkNoYW5nZT17diA9PiBzZXREZXNjKHYpfSB3aWR0aD17MzYwfSAvPlxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDMsIHdpZHRoOiAxNjAgfX0+XG4gICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEzLCBjb2xvcjogSU5LX1NPRlQgfX0+5YWo5L2T44Gu57mw44KK6L+U44GX5Zue5pWwPC9kaXY+XG4gICAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwibnVtYmVyXCIgbWluPVwiMVwiIHN0ZXA9XCIxXCIgdmFsdWU9e3JlcGVhdH1cbiAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtlID0+IHNldFJlcGVhdChlLnRhcmdldC52YWx1ZSA9PT0gJycgPyAnJyA6IE51bWJlcihlLnRhcmdldC52YWx1ZSkpfVxuICAgICAgICAgICAgICAgICAgICAgc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgd2lkdGg6ICcxMDAlJywgcGFkZGluZzogJzZweCAxMHB4JywgYm9yZGVyUmFkaXVzOiA0LCBmb250U2l6ZTogMTQsXG4gICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogYDFweCBzb2xpZCAke3JlcGVhdEludmFsaWQgPyAnI2IwNDA0MCcgOiBIQVRDSH1gLFxuICAgICAgICAgICAgICAgICAgICAgICBmb250RmFtaWx5OiBcIidKZXRCcmFpbnMgTW9ubycsIG1vbm9zcGFjZVwiLFxuICAgICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiBQQVBFUiwgY29sb3I6IHdpbmRvdy5JTkssIG91dGxpbmU6ICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgIH19IC8+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9Cb3g+XG5cbiAgICAgICAgPEJveCBzdHlsZT17eyBwYWRkaW5nOiAxNiwgbWFyZ2luVG9wOiAxNiB9fT5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywganVzdGlmeUNvbnRlbnQ6ICdzcGFjZS1iZXR3ZWVuJywgYWxpZ25JdGVtczogJ2NlbnRlcicsIG1hcmdpbkJvdHRvbTogMTAgfX0+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxNCwgY29sb3I6IElOS19TT0ZUIH19Puaute+8iHtzdGVwcy5sZW5ndGh9IOaute+8iTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogOCB9fT5cbiAgICAgICAgICAgICAgPEJ0biBkaXNhYmxlZD17IWxvYWRlZH0gb25DbGljaz17KCkgPT4gYWRkU3RlcCgnbW9kZScpfT7vvIsg6LWw6KGM44Oi44O844OJ44KS6L+95YqgPC9CdG4+XG4gICAgICAgICAgICAgIDxCdG4gZGlzYWJsZWQ9eyFsb2FkZWR9IG9uQ2xpY2s9eygpID0+IGFkZFN0ZXAoJ3NjaGVkdWxlJyl9Pu+8iyDjgrnjgrHjgrjjg6Xjg7zjg6vjgpLov73liqA8L0J0bj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDEwLCBtYXJnaW5Cb3R0b206IDEwIH19PlxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTMsIGNvbG9yOiBJTktfU09GVCB9fT7lj4LnhaflhYjjga7pgbjmip7ogqI8L2Rpdj5cbiAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwidGV4dFwiIHZhbHVlPXtyZWZRdWVyeX0gb25DaGFuZ2U9e2UgPT4gc2V0UmVmUXVlcnkoZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwi5ZCN5YmN44Gn5qSc57Si4oCmXCJcbiAgICAgICAgICAgICAgICAgICBzdHlsZT17eyAuLi5zZWxlY3RTdHlsZSwgd2lkdGg6IDIwMCwgcGFkZGluZzogJzVweCAxMHB4JyB9fSAvPlxuICAgICAgICAgICAgPEJ0biBvbkNsaWNrPXsoKSA9PiBzZXRSZWZBc2MoYSA9PiAhYSl9IHN0eWxlPXt7IHBhZGRpbmc6ICc0cHggMTBweCcgfX0+XG4gICAgICAgICAgICAgIOWPgueFp+WFiOOBruS4puOBszog5ZCN5YmNe3JlZkFzYyA/ICcg4oaRJyA6ICcg4oaTJ31cbiAgICAgICAgICAgIDwvQnRuPlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBvdmVyZmxvd1g6ICdhdXRvJyB9fT5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgbWluV2lkdGg6ICdmaXQtY29udGVudCcgfX0+XG4gICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiAnZ3JpZCcsIGdyaWRUZW1wbGF0ZUNvbHVtbnM6IGdyaWRDb2xzLCBnYXA6IDgsXG4gICAgICAgICAgICAgICAgYm9yZGVyQm90dG9tOiBgMXB4IHNvbGlkICR7SU5LfWAsIHBhZGRpbmc6ICc0cHggNHB4IDhweCcsIGZvbnRTaXplOiAxMyxcbiAgICAgICAgICAgICAgICBmb250V2VpZ2h0OiA3MDAsIGNvbG9yOiBJTktfU09GVCxcbiAgICAgICAgICAgICAgfX0+XG4gICAgICAgICAgICAgICAgPGRpdj7nqK7poZ48L2Rpdj48ZGl2PuWPgueFp+WFiDwvZGl2PjxkaXY+57mw44KK6L+U44GXPC9kaXY+PGRpdj7plbfjgZU8L2Rpdj48ZGl2PuaTjeS9nDwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICB7c3RlcHMubGVuZ3RoID09PSAwICYmIChcbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBhZGRpbmc6ICcxNHB4IDRweCcsIGNvbG9yOiBJTktfU09GVCwgZm9udFNpemU6IDE0IH19PlxuICAgICAgICAgICAgICAgICAg5q6144GM44GC44KK44G+44Gb44KT44CC5LiK44Gu44Oc44K/44Oz44GL44KJ6L+95Yqg44GX44Gm44GP44Gg44GV44GE44CCXG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICl9XG5cbiAgICAgICAgICAgICAge3N0ZXBzLm1hcCgocywgaWR4KSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgciA9IHJlc29sdmVkW2lkeF07XG4gICAgICAgICAgICAgICAgY29uc3QgbWlzc2luZyA9IGxvYWRlZCAmJiByLm1pc3Npbmc7XG4gICAgICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgICAgIDxkaXYga2V5PXtpZHh9IHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6ICdncmlkJywgZ3JpZFRlbXBsYXRlQ29sdW1uczogZ3JpZENvbHMsIGdhcDogOCxcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogJzZweCA0cHgnLCBib3JkZXJCb3R0b206IGAxcHggZGFzaGVkICR7SEFUQ0h9YCwgYWxpZ25JdGVtczogJ2NlbnRlcicsXG4gICAgICAgICAgICAgICAgICB9fT5cbiAgICAgICAgICAgICAgICAgICAgPHNlbGVjdCB2YWx1ZT17cy5raW5kfSBvbkNoYW5nZT17ZSA9PiBjaGFuZ2VLaW5kKGlkeCwgZS50YXJnZXQudmFsdWUpfSBzdHlsZT17c2VsZWN0U3R5bGV9PlxuICAgICAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJtb2RlXCI+e1NFUV9LSU5EX0xBQkVMLm1vZGV9PC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cInNjaGVkdWxlXCI+e1NFUV9LSU5EX0xBQkVMLnNjaGVkdWxlfTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgICAgICAgICAgICAgPHNlbGVjdCB2YWx1ZT17cy5yZWZfaWR9IG9uQ2hhbmdlPXtlID0+IHVwZGF0ZVN0ZXAoaWR4LCB7IHJlZl9pZDogZS50YXJnZXQudmFsdWUgfSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc3R5bGU9e3sgLi4uc2VsZWN0U3R5bGUsIGJvcmRlckNvbG9yOiBtaXNzaW5nID8gJyNiMDQwNDAnIDogSEFUQ0gsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29sb3I6IG1pc3NpbmcgPyAnI2YwNzA3MCcgOiB3aW5kb3cuSU5LIH19PlxuICAgICAgICAgICAgICAgICAgICAgIHttaXNzaW5nICYmIDxvcHRpb24gdmFsdWU9e3MucmVmX2lkfT7vvIjopovjgaTjgYvjgonjgarjgYTvvIk8L29wdGlvbj59XG4gICAgICAgICAgICAgICAgICAgICAge3JlZk9wdGlvbnNPZihzLmtpbmQsIHMucmVmX2lkKS5tYXAobyA9PiAoXG4gICAgICAgICAgICAgICAgICAgICAgICA8b3B0aW9uIGtleT17by5pZH0gdmFsdWU9e28uaWR9PntvLm5hbWV9PC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXQgdHlwZT1cIm51bWJlclwiIG1pbj1cIjFcIiBzdGVwPVwiMVwiIHZhbHVlPXtzLnJlcGVhdH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtlID0+IHVwZGF0ZVN0ZXAoaWR4LCB7IHJlcGVhdDogZS50YXJnZXQudmFsdWUgPT09ICcnID8gJycgOiBOdW1iZXIoZS50YXJnZXQudmFsdWUpIH0pfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgc3R5bGU9e3sgLi4ubnVtYmVySW5wdXRTdHlsZSwgYm9yZGVyQ29sb3I6IHN0ZXBSZXBlYXRJbnZhbGlkKHMpID8gJyNiMDQwNDAnIDogd2luZG93LkhBVENIIH19IC8+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udEZhbWlseTogJ21vbm9zcGFjZScsIGZvbnRTaXplOiAxMywgY29sb3I6IG1pc3NpbmcgPyAnI2YwNzA3MCcgOiBJTksgfX0+XG4gICAgICAgICAgICAgICAgICAgICAge21pc3NpbmcgPyAn4oCUJyA6IGAke2ZtdE1NU1Moci5kdXJhdGlvbiAqIE51bWJlcihzLnJlcGVhdCkpfe+8iCR7KHIuZHVyYXRpb24gKiBOdW1iZXIocy5yZXBlYXQpKS50b0ZpeGVkKDEpfXPvvIlgfVxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogNiB9fT5cbiAgICAgICAgICAgICAgICAgICAgICA8QnRuIGRpc2FibGVkPXtpZHggPT09IDB9IG9uQ2xpY2s9eygpID0+IG1vdmVTdGVwKGlkeCwgLTEpfSBzdHlsZT17eyBwYWRkaW5nOiAnNHB4IDEwcHgnIH19PuKGkTwvQnRuPlxuICAgICAgICAgICAgICAgICAgICAgIDxCdG4gZGlzYWJsZWQ9e2lkeCA9PT0gc3RlcHMubGVuZ3RoIC0gMX0gb25DbGljaz17KCkgPT4gbW92ZVN0ZXAoaWR4LCAxKX0gc3R5bGU9e3sgcGFkZGluZzogJzRweCAxMHB4JyB9fT7ihpM8L0J0bj5cbiAgICAgICAgICAgICAgICAgICAgICA8QnRuIGRhbmdlciBvbkNsaWNrPXsoKSA9PiBkZWxldGVTdGVwKGlkeCl9IHN0eWxlPXt7IHBhZGRpbmc6ICc0cHggMTBweCcgfX0+4pyVPC9CdG4+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgfSl9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9Cb3g+XG5cbiAgICAgICAgPEJveCBzdHlsZT17eyBwYWRkaW5nOiAxNiwgbWFyZ2luVG9wOiAxNiB9fT5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywganVzdGlmeUNvbnRlbnQ6ICdzcGFjZS1iZXR3ZWVuJywgYWxpZ25JdGVtczogJ2Jhc2VsaW5lJywgbWFyZ2luQm90dG9tOiAxMCB9fT5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDE0LCBjb2xvcjogSU5LX1NPRlQgfX0+44OX44Os44OT44Ol44O877yIMSDlkajjgbbjgpPjgILmrrXjga7luYXjga8g6ZW344GVw5fnubDjgorov5TjgZcg44Gr5q+U5L6L77yJPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxNCB9fT5cbiAgICAgICAgICAgICAg5ZCI6KiI5pmC6ZaT77yIw5cge3JlcGVhdCA9PT0gJycgPyAn4oCUJyA6IHJlcGVhdH0g5ZGo77yJ77yaXG4gICAgICAgICAgICAgIDxiIHN0eWxlPXt7IGZvbnRGYW1pbHk6ICdtb25vc3BhY2UnIH19PiB7Zm10TU1TUyh0b3RhbER1cmF0aW9uKX3vvIh7dG90YWxEdXJhdGlvbi50b0ZpeGVkKDEpfXPvvIk8L2I+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICB7c3RlcHMubGVuZ3RoID09PSAwID8gKFxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBjb2xvcjogSU5LX1NPRlQsIGZvbnRTaXplOiAxMyB9fT7igJQ8L2Rpdj5cbiAgICAgICAgICApIDogKFxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGhlaWdodDogMzYsIGJvcmRlcjogYDFweCBzb2xpZCAke0hBVENIfWAsIGJvcmRlclJhZGl1czogMywgYmFja2dyb3VuZDogUEFQRVIsIG92ZXJmbG93OiAnaGlkZGVuJyB9fT5cbiAgICAgICAgICAgICAge3N0ZXBzLm1hcCgocywgaWR4KSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgciA9IHJlc29sdmVkW2lkeF07XG4gICAgICAgICAgICAgICAgY29uc3QgdyA9IHIuZHVyYXRpb24gKiBOdW1iZXIocy5yZXBlYXQpO1xuICAgICAgICAgICAgICAgIGNvbnN0IG1pc3NpbmcgPSBsb2FkZWQgJiYgci5taXNzaW5nO1xuICAgICAgICAgICAgICAgIGNvbnN0IGxhYmVsID0gYCR7ci5uYW1lfSDDlyR7cy5yZXBlYXQgPT09ICcnID8gJ+KAlCcgOiBzLnJlcGVhdH1gO1xuICAgICAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgICA8ZGl2IGtleT17aWR4fVxuICAgICAgICAgICAgICAgICAgICAgICB0aXRsZT17YCR7aWR4ICsgMX0g5q6155uuICR7U0VRX0tJTkRfTEFCRUxbcy5raW5kXX06ICR7bGFiZWx977yIJHt3LnRvRml4ZWQoMSl9c++8iWB9XG4gICAgICAgICAgICAgICAgICAgICAgIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgZmxleDogYCR7TWF0aC5tYXgodywgMC4wMDEpfSAxIDBgLCBtaW5XaWR0aDogNDAsXG4gICAgICAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogbWlzc2luZyA/ICcjYjA0MDQwJyA6IFNFUV9LSU5EX0NPTE9SW3Mua2luZF0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgY29sb3I6ICcjMTQxMTBhJywgZm9udFNpemU6IDEyLCBmb250V2VpZ2h0OiA3MDAsXG4gICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgcGFkZGluZzogJzAgNnB4JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICBib3JkZXJSaWdodDogYDFweCBzb2xpZCAke1BBUEVSfWAsIG92ZXJmbG93OiAnaGlkZGVuJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICB3aGl0ZVNwYWNlOiAnbm93cmFwJywgdGV4dE92ZXJmbG93OiAnZWxsaXBzaXMnLFxuICAgICAgICAgICAgICAgICAgICAgICB9fT57bGFiZWx9PC9kaXY+XG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgfSl9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICApfVxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDE2LCBtYXJnaW5Ub3A6IDgsIGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZUIH19PlxuICAgICAgICAgICAgPHNwYW4+PHNwYW4gc3R5bGU9e3sgY29sb3I6IFNFUV9LSU5EX0NPTE9SLm1vZGUgfX0+4pagPC9zcGFuPiDotbDooYzjg6Ljg7zjg4k8L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj48c3BhbiBzdHlsZT17eyBjb2xvcjogU0VRX0tJTkRfQ09MT1Iuc2NoZWR1bGUgfX0+4pagPC9zcGFuPiDjgrnjgrHjgrjjg6Xjg7zjg6s8L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj48c3BhbiBzdHlsZT17eyBjb2xvcjogJyNiMDQwNDAnIH19PuKWoDwvc3Bhbj4g6KaL44Gk44GL44KJ44Gq44GEPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L0JveD5cblxuICAgICAgICB7aGFzTWlzc2luZyAmJiAoXG4gICAgICAgICAgPE5vdGUgc3R5bGU9e3sgbWFyZ2luVG9wOiAxNiB9fT7lj4LnhaflhYjjgYzopovjgaTjgYvjgonjgarjgYTmrrXjgYzjgYLjgorjgb7jgZnjgILpgbjjgbPnm7TjgZnjgYvliYrpmaTjgZnjgovjgajkv53lrZjjgafjgY3jgb7jgZnjgII8L05vdGU+XG4gICAgICAgICl9XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogMTAsIGp1c3RpZnlDb250ZW50OiAnZmxleC1lbmQnLCBmbGV4U2hyaW5rOiAwIH19PlxuICAgICAgICA8QnRuIG9uQ2xpY2s9e29uQ2FuY2VsfT7jgq3jg6Pjg7Pjgrvjg6s8L0J0bj5cbiAgICAgICAgPEJ0biBwcmltYXJ5IGJpZyBkaXNhYmxlZD17c2F2aW5nfSBvbkNsaWNrPXtoYW5kbGVTYXZlfT57c2F2aW5nID8gJ+S/neWtmOS4reKApicgOiAn5L+d5a2YJ308L0J0bj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufVxuXG53aW5kb3cuU2NoZWR1bGVTY3JlZW4gPSBTY2hlZHVsZVNjcmVlbjtcbndpbmRvdy5TY2hlZHVsZUVkaXRGb3JtID0gU2NoZWR1bGVFZGl0Rm9ybTtcbndpbmRvdy5TZXF1ZW5jZVNjcmVlbiA9IFNlcXVlbmNlU2NyZWVuO1xuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7OzBCQUNBLHVLQUFBQSxDQUFBLEVBQUFDLENBQUEsRUFBQUMsQ0FBQSx3QkFBQUMsTUFBQSxHQUFBQSxNQUFBLE9BQUFDLENBQUEsR0FBQUYsQ0FBQSxDQUFBRyxRQUFBLGtCQUFBQyxDQUFBLEdBQUFKLENBQUEsQ0FBQUssV0FBQSw4QkFBQUMsRUFBQU4sQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxRQUFBQyxDQUFBLEdBQUFMLENBQUEsSUFBQUEsQ0FBQSxDQUFBTSxTQUFBLFlBQUFDLFNBQUEsR0FBQVAsQ0FBQSxHQUFBTyxTQUFBLEVBQUFDLENBQUEsR0FBQUMsTUFBQSxDQUFBQyxNQUFBLENBQUFMLENBQUEsQ0FBQUMsU0FBQSxVQUFBSyxtQkFBQSxDQUFBSCxDQUFBLHVCQUFBVixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxRQUFBRSxDQUFBLEVBQUFDLENBQUEsRUFBQUcsQ0FBQSxFQUFBSSxDQUFBLE1BQUFDLENBQUEsR0FBQVgsQ0FBQSxRQUFBWSxDQUFBLE9BQUFDLENBQUEsS0FBQUYsQ0FBQSxLQUFBYixDQUFBLEtBQUFnQixDQUFBLEVBQUFwQixDQUFBLEVBQUFxQixDQUFBLEVBQUFDLENBQUEsRUFBQU4sQ0FBQSxFQUFBTSxDQUFBLENBQUFDLElBQUEsQ0FBQXZCLENBQUEsTUFBQXNCLENBQUEsV0FBQUEsRUFBQXJCLENBQUEsRUFBQUMsQ0FBQSxXQUFBTSxDQUFBLEdBQUFQLENBQUEsRUFBQVEsQ0FBQSxNQUFBRyxDQUFBLEdBQUFaLENBQUEsRUFBQW1CLENBQUEsQ0FBQWYsQ0FBQSxHQUFBRixDQUFBLEVBQUFtQixDQUFBLGdCQUFBQyxFQUFBcEIsQ0FBQSxFQUFBRSxDQUFBLFNBQUFLLENBQUEsR0FBQVAsQ0FBQSxFQUFBVSxDQUFBLEdBQUFSLENBQUEsRUFBQUgsQ0FBQSxPQUFBaUIsQ0FBQSxJQUFBRixDQUFBLEtBQUFWLENBQUEsSUFBQUwsQ0FBQSxHQUFBZ0IsQ0FBQSxDQUFBTyxNQUFBLEVBQUF2QixDQUFBLFVBQUFLLENBQUEsRUFBQUUsQ0FBQSxHQUFBUyxDQUFBLENBQUFoQixDQUFBLEdBQUFxQixDQUFBLEdBQUFILENBQUEsQ0FBQUYsQ0FBQSxFQUFBUSxDQUFBLEdBQUFqQixDQUFBLEtBQUFOLENBQUEsUUFBQUksQ0FBQSxHQUFBbUIsQ0FBQSxLQUFBckIsQ0FBQSxNQUFBUSxDQUFBLEdBQUFKLENBQUEsRUFBQUMsQ0FBQSxHQUFBRCxDQUFBLFlBQUFDLENBQUEsV0FBQUQsQ0FBQSxNQUFBQSxDQUFBLE1BQUFSLENBQUEsSUFBQVEsQ0FBQSxPQUFBYyxDQUFBLE1BQUFoQixDQUFBLEdBQUFKLENBQUEsUUFBQW9CLENBQUEsR0FBQWQsQ0FBQSxRQUFBQyxDQUFBLE1BQUFVLENBQUEsQ0FBQUMsQ0FBQSxHQUFBaEIsQ0FBQSxFQUFBZSxDQUFBLENBQUFmLENBQUEsR0FBQUksQ0FBQSxPQUFBYyxDQUFBLEdBQUFHLENBQUEsS0FBQW5CLENBQUEsR0FBQUosQ0FBQSxRQUFBTSxDQUFBLE1BQUFKLENBQUEsSUFBQUEsQ0FBQSxHQUFBcUIsQ0FBQSxNQUFBakIsQ0FBQSxNQUFBTixDQUFBLEVBQUFNLENBQUEsTUFBQUosQ0FBQSxFQUFBZSxDQUFBLENBQUFmLENBQUEsR0FBQXFCLENBQUEsRUFBQWhCLENBQUEsY0FBQUgsQ0FBQSxJQUFBSixDQUFBLGFBQUFtQixDQUFBLFFBQUFILENBQUEsT0FBQWQsQ0FBQSxxQkFBQUUsQ0FBQSxFQUFBVyxDQUFBLEVBQUFRLENBQUEsUUFBQVQsQ0FBQSxZQUFBVSxTQUFBLHVDQUFBUixDQUFBLFVBQUFELENBQUEsSUFBQUssQ0FBQSxDQUFBTCxDQUFBLEVBQUFRLENBQUEsR0FBQWhCLENBQUEsR0FBQVEsQ0FBQSxFQUFBTCxDQUFBLEdBQUFhLENBQUEsR0FBQXhCLENBQUEsR0FBQVEsQ0FBQSxPQUFBVCxDQUFBLEdBQUFZLENBQUEsTUFBQU0sQ0FBQSxLQUFBVixDQUFBLEtBQUFDLENBQUEsR0FBQUEsQ0FBQSxRQUFBQSxDQUFBLFNBQUFVLENBQUEsQ0FBQWYsQ0FBQSxRQUFBa0IsQ0FBQSxDQUFBYixDQUFBLEVBQUFHLENBQUEsS0FBQU8sQ0FBQSxDQUFBZixDQUFBLEdBQUFRLENBQUEsR0FBQU8sQ0FBQSxDQUFBQyxDQUFBLEdBQUFSLENBQUEsYUFBQUksQ0FBQSxNQUFBUixDQUFBLFFBQUFDLENBQUEsS0FBQUgsQ0FBQSxZQUFBTCxDQUFBLEdBQUFPLENBQUEsQ0FBQUYsQ0FBQSxXQUFBTCxDQUFBLEdBQUFBLENBQUEsQ0FBQTBCLElBQUEsQ0FBQW5CLENBQUEsRUFBQUksQ0FBQSxVQUFBYyxTQUFBLDJDQUFBekIsQ0FBQSxDQUFBMkIsSUFBQSxTQUFBM0IsQ0FBQSxFQUFBVyxDQUFBLEdBQUFYLENBQUEsQ0FBQTRCLEtBQUEsRUFBQXBCLENBQUEsU0FBQUEsQ0FBQSxvQkFBQUEsQ0FBQSxLQUFBUixDQUFBLEdBQUFPLENBQUEsZUFBQVAsQ0FBQSxDQUFBMEIsSUFBQSxDQUFBbkIsQ0FBQSxHQUFBQyxDQUFBLFNBQUFHLENBQUEsR0FBQWMsU0FBQSx1Q0FBQXBCLENBQUEsZ0JBQUFHLENBQUEsT0FBQUQsQ0FBQSxHQUFBUixDQUFBLGNBQUFDLENBQUEsSUFBQWlCLENBQUEsR0FBQUMsQ0FBQSxDQUFBZixDQUFBLFFBQUFRLENBQUEsR0FBQVYsQ0FBQSxDQUFBeUIsSUFBQSxDQUFBdkIsQ0FBQSxFQUFBZSxDQUFBLE9BQUFFLENBQUEsa0JBQUFwQixDQUFBLElBQUFPLENBQUEsR0FBQVIsQ0FBQSxFQUFBUyxDQUFBLE1BQUFHLENBQUEsR0FBQVgsQ0FBQSxjQUFBZSxDQUFBLG1CQUFBYSxLQUFBLEVBQUE1QixDQUFBLEVBQUEyQixJQUFBLEVBQUFWLENBQUEsU0FBQWhCLENBQUEsRUFBQUksQ0FBQSxFQUFBRSxDQUFBLFFBQUFJLENBQUEsUUFBQVMsQ0FBQSxnQkFBQVYsVUFBQSxjQUFBbUIsa0JBQUEsY0FBQUMsMkJBQUEsS0FBQTlCLENBQUEsR0FBQVksTUFBQSxDQUFBbUIsY0FBQSxNQUFBdkIsQ0FBQSxNQUFBTCxDQUFBLElBQUFILENBQUEsQ0FBQUEsQ0FBQSxJQUFBRyxDQUFBLFNBQUFXLG1CQUFBLENBQUFkLENBQUEsT0FBQUcsQ0FBQSxpQ0FBQUgsQ0FBQSxHQUFBVyxDQUFBLEdBQUFtQiwwQkFBQSxDQUFBckIsU0FBQSxHQUFBQyxTQUFBLENBQUFELFNBQUEsR0FBQUcsTUFBQSxDQUFBQyxNQUFBLENBQUFMLENBQUEsWUFBQU8sRUFBQWhCLENBQUEsV0FBQWEsTUFBQSxDQUFBb0IsY0FBQSxHQUFBcEIsTUFBQSxDQUFBb0IsY0FBQSxDQUFBakMsQ0FBQSxFQUFBK0IsMEJBQUEsS0FBQS9CLENBQUEsQ0FBQWtDLFNBQUEsR0FBQUgsMEJBQUEsRUFBQWhCLG1CQUFBLENBQUFmLENBQUEsRUFBQU0sQ0FBQSx5QkFBQU4sQ0FBQSxDQUFBVSxTQUFBLEdBQUFHLE1BQUEsQ0FBQUMsTUFBQSxDQUFBRixDQUFBLEdBQUFaLENBQUEsV0FBQThCLGlCQUFBLENBQUFwQixTQUFBLEdBQUFxQiwwQkFBQSxFQUFBaEIsbUJBQUEsQ0FBQUgsQ0FBQSxpQkFBQW1CLDBCQUFBLEdBQUFoQixtQkFBQSxDQUFBZ0IsMEJBQUEsaUJBQUFELGlCQUFBLEdBQUFBLGlCQUFBLENBQUFLLFdBQUEsd0JBQUFwQixtQkFBQSxDQUFBZ0IsMEJBQUEsRUFBQXpCLENBQUEsd0JBQUFTLG1CQUFBLENBQUFILENBQUEsR0FBQUcsbUJBQUEsQ0FBQUgsQ0FBQSxFQUFBTixDQUFBLGdCQUFBUyxtQkFBQSxDQUFBSCxDQUFBLEVBQUFSLENBQUEsaUNBQUFXLG1CQUFBLENBQUFILENBQUEsOERBQUF3QixZQUFBLFlBQUFBLGFBQUEsYUFBQUMsQ0FBQSxFQUFBN0IsQ0FBQSxFQUFBOEIsQ0FBQSxFQUFBdEIsQ0FBQTtBQUFBLFNBQUFELG9CQUFBZixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBSCxDQUFBLFFBQUFPLENBQUEsR0FBQUssTUFBQSxDQUFBMEIsY0FBQSxRQUFBL0IsQ0FBQSx1QkFBQVIsQ0FBQSxJQUFBUSxDQUFBLFFBQUFPLG1CQUFBLFlBQUF5QixtQkFBQXhDLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFILENBQUEsYUFBQUssRUFBQUosQ0FBQSxFQUFBRSxDQUFBLElBQUFXLG1CQUFBLENBQUFmLENBQUEsRUFBQUUsQ0FBQSxZQUFBRixDQUFBLGdCQUFBeUMsT0FBQSxDQUFBdkMsQ0FBQSxFQUFBRSxDQUFBLEVBQUFKLENBQUEsU0FBQUUsQ0FBQSxHQUFBTSxDQUFBLEdBQUFBLENBQUEsQ0FBQVIsQ0FBQSxFQUFBRSxDQUFBLElBQUEyQixLQUFBLEVBQUF6QixDQUFBLEVBQUFzQyxVQUFBLEdBQUF6QyxDQUFBLEVBQUEwQyxZQUFBLEdBQUExQyxDQUFBLEVBQUEyQyxRQUFBLEdBQUEzQyxDQUFBLE1BQUFELENBQUEsQ0FBQUUsQ0FBQSxJQUFBRSxDQUFBLElBQUFFLENBQUEsYUFBQUEsQ0FBQSxjQUFBQSxDQUFBLG1CQUFBUyxtQkFBQSxDQUFBZixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBSCxDQUFBO0FBQUEsU0FBQTRDLG1CQUFBekMsQ0FBQSxFQUFBSCxDQUFBLEVBQUFELENBQUEsRUFBQUUsQ0FBQSxFQUFBSSxDQUFBLEVBQUFlLENBQUEsRUFBQVosQ0FBQSxjQUFBRCxDQUFBLEdBQUFKLENBQUEsQ0FBQWlCLENBQUEsRUFBQVosQ0FBQSxHQUFBRyxDQUFBLEdBQUFKLENBQUEsQ0FBQXFCLEtBQUEsV0FBQXpCLENBQUEsZ0JBQUFKLENBQUEsQ0FBQUksQ0FBQSxLQUFBSSxDQUFBLENBQUFvQixJQUFBLEdBQUEzQixDQUFBLENBQUFXLENBQUEsSUFBQWtDLE9BQUEsQ0FBQUMsT0FBQSxDQUFBbkMsQ0FBQSxFQUFBb0MsSUFBQSxDQUFBOUMsQ0FBQSxFQUFBSSxDQUFBO0FBQUEsU0FBQTJDLGtCQUFBN0MsQ0FBQSw2QkFBQUgsQ0FBQSxTQUFBRCxDQUFBLEdBQUFrRCxTQUFBLGFBQUFKLE9BQUEsV0FBQTVDLENBQUEsRUFBQUksQ0FBQSxRQUFBZSxDQUFBLEdBQUFqQixDQUFBLENBQUErQyxLQUFBLENBQUFsRCxDQUFBLEVBQUFELENBQUEsWUFBQW9ELE1BQUFoRCxDQUFBLElBQUF5QyxrQkFBQSxDQUFBeEIsQ0FBQSxFQUFBbkIsQ0FBQSxFQUFBSSxDQUFBLEVBQUE4QyxLQUFBLEVBQUFDLE1BQUEsVUFBQWpELENBQUEsY0FBQWlELE9BQUFqRCxDQUFBLElBQUF5QyxrQkFBQSxDQUFBeEIsQ0FBQSxFQUFBbkIsQ0FBQSxFQUFBSSxDQUFBLEVBQUE4QyxLQUFBLEVBQUFDLE1BQUEsV0FBQWpELENBQUEsS0FBQWdELEtBQUE7QUFBQSxTQUFBRSxlQUFBcEQsQ0FBQSxFQUFBRixDQUFBLFdBQUF1RCxlQUFBLENBQUFyRCxDQUFBLEtBQUFzRCxxQkFBQSxDQUFBdEQsQ0FBQSxFQUFBRixDQUFBLEtBQUF5RCwyQkFBQSxDQUFBdkQsQ0FBQSxFQUFBRixDQUFBLEtBQUEwRCxnQkFBQTtBQUFBLFNBQUFBLGlCQUFBLGNBQUFoQyxTQUFBO0FBQUEsU0FBQThCLHNCQUFBdEQsQ0FBQSxFQUFBdUIsQ0FBQSxRQUFBeEIsQ0FBQSxXQUFBQyxDQUFBLGdDQUFBQyxNQUFBLElBQUFELENBQUEsQ0FBQUMsTUFBQSxDQUFBRSxRQUFBLEtBQUFILENBQUEsNEJBQUFELENBQUEsUUFBQUQsQ0FBQSxFQUFBSSxDQUFBLEVBQUFJLENBQUEsRUFBQUksQ0FBQSxFQUFBUyxDQUFBLE9BQUFMLENBQUEsT0FBQVYsQ0FBQSxpQkFBQUUsQ0FBQSxJQUFBUCxDQUFBLEdBQUFBLENBQUEsQ0FBQTBCLElBQUEsQ0FBQXpCLENBQUEsR0FBQXlELElBQUEsUUFBQWxDLENBQUEsUUFBQVosTUFBQSxDQUFBWixDQUFBLE1BQUFBLENBQUEsVUFBQWUsQ0FBQSx1QkFBQUEsQ0FBQSxJQUFBaEIsQ0FBQSxHQUFBUSxDQUFBLENBQUFtQixJQUFBLENBQUExQixDQUFBLEdBQUEyQixJQUFBLE1BQUFQLENBQUEsQ0FBQXVDLElBQUEsQ0FBQTVELENBQUEsQ0FBQTZCLEtBQUEsR0FBQVIsQ0FBQSxDQUFBRyxNQUFBLEtBQUFDLENBQUEsR0FBQVQsQ0FBQSxpQkFBQWQsQ0FBQSxJQUFBSSxDQUFBLE9BQUFGLENBQUEsR0FBQUYsQ0FBQSx5QkFBQWMsQ0FBQSxZQUFBZixDQUFBLGVBQUFXLENBQUEsR0FBQVgsQ0FBQSxjQUFBWSxNQUFBLENBQUFELENBQUEsTUFBQUEsQ0FBQSwyQkFBQU4sQ0FBQSxRQUFBRixDQUFBLGFBQUFpQixDQUFBO0FBQUEsU0FBQWtDLGdCQUFBckQsQ0FBQSxRQUFBMkQsS0FBQSxDQUFBQyxPQUFBLENBQUE1RCxDQUFBLFVBQUFBLENBQUE7QUFBQSxTQUFBNkQsUUFBQS9ELENBQUEsRUFBQUUsQ0FBQSxRQUFBRCxDQUFBLEdBQUFZLE1BQUEsQ0FBQW1ELElBQUEsQ0FBQWhFLENBQUEsT0FBQWEsTUFBQSxDQUFBb0QscUJBQUEsUUFBQTNELENBQUEsR0FBQU8sTUFBQSxDQUFBb0QscUJBQUEsQ0FBQWpFLENBQUEsR0FBQUUsQ0FBQSxLQUFBSSxDQUFBLEdBQUFBLENBQUEsQ0FBQTRELE1BQUEsV0FBQWhFLENBQUEsV0FBQVcsTUFBQSxDQUFBc0Qsd0JBQUEsQ0FBQW5FLENBQUEsRUFBQUUsQ0FBQSxFQUFBd0MsVUFBQSxPQUFBekMsQ0FBQSxDQUFBMkQsSUFBQSxDQUFBVCxLQUFBLENBQUFsRCxDQUFBLEVBQUFLLENBQUEsWUFBQUwsQ0FBQTtBQUFBLFNBQUFtRSxjQUFBcEUsQ0FBQSxhQUFBRSxDQUFBLE1BQUFBLENBQUEsR0FBQWdELFNBQUEsQ0FBQTFCLE1BQUEsRUFBQXRCLENBQUEsVUFBQUQsQ0FBQSxXQUFBaUQsU0FBQSxDQUFBaEQsQ0FBQSxJQUFBZ0QsU0FBQSxDQUFBaEQsQ0FBQSxRQUFBQSxDQUFBLE9BQUE2RCxPQUFBLENBQUFsRCxNQUFBLENBQUFaLENBQUEsT0FBQW9FLE9BQUEsV0FBQW5FLENBQUEsSUFBQW9FLGVBQUEsQ0FBQXRFLENBQUEsRUFBQUUsQ0FBQSxFQUFBRCxDQUFBLENBQUFDLENBQUEsU0FBQVcsTUFBQSxDQUFBMEQseUJBQUEsR0FBQTFELE1BQUEsQ0FBQTJELGdCQUFBLENBQUF4RSxDQUFBLEVBQUFhLE1BQUEsQ0FBQTBELHlCQUFBLENBQUF0RSxDQUFBLEtBQUE4RCxPQUFBLENBQUFsRCxNQUFBLENBQUFaLENBQUEsR0FBQW9FLE9BQUEsV0FBQW5FLENBQUEsSUFBQVcsTUFBQSxDQUFBMEIsY0FBQSxDQUFBdkMsQ0FBQSxFQUFBRSxDQUFBLEVBQUFXLE1BQUEsQ0FBQXNELHdCQUFBLENBQUFsRSxDQUFBLEVBQUFDLENBQUEsaUJBQUFGLENBQUE7QUFBQSxTQUFBc0UsZ0JBQUF0RSxDQUFBLEVBQUFFLENBQUEsRUFBQUQsQ0FBQSxZQUFBQyxDQUFBLEdBQUF1RSxjQUFBLENBQUF2RSxDQUFBLE1BQUFGLENBQUEsR0FBQWEsTUFBQSxDQUFBMEIsY0FBQSxDQUFBdkMsQ0FBQSxFQUFBRSxDQUFBLElBQUEyQixLQUFBLEVBQUE1QixDQUFBLEVBQUF5QyxVQUFBLE1BQUFDLFlBQUEsTUFBQUMsUUFBQSxVQUFBNUMsQ0FBQSxDQUFBRSxDQUFBLElBQUFELENBQUEsRUFBQUQsQ0FBQTtBQUFBLFNBQUF5RSxlQUFBeEUsQ0FBQSxRQUFBTyxDQUFBLEdBQUFrRSxZQUFBLENBQUF6RSxDQUFBLGdDQUFBMEUsT0FBQSxDQUFBbkUsQ0FBQSxJQUFBQSxDQUFBLEdBQUFBLENBQUE7QUFBQSxTQUFBa0UsYUFBQXpFLENBQUEsRUFBQUMsQ0FBQSxvQkFBQXlFLE9BQUEsQ0FBQTFFLENBQUEsTUFBQUEsQ0FBQSxTQUFBQSxDQUFBLE1BQUFELENBQUEsR0FBQUMsQ0FBQSxDQUFBRSxNQUFBLENBQUF5RSxXQUFBLGtCQUFBNUUsQ0FBQSxRQUFBUSxDQUFBLEdBQUFSLENBQUEsQ0FBQTJCLElBQUEsQ0FBQTFCLENBQUEsRUFBQUMsQ0FBQSxnQ0FBQXlFLE9BQUEsQ0FBQW5FLENBQUEsVUFBQUEsQ0FBQSxZQUFBa0IsU0FBQSx5RUFBQXhCLENBQUEsR0FBQTJFLE1BQUEsR0FBQUMsTUFBQSxFQUFBN0UsQ0FBQTtBQUFBLFNBQUE4RSwyQkFBQTdFLENBQUEsRUFBQUYsQ0FBQSxRQUFBQyxDQUFBLHlCQUFBRSxNQUFBLElBQUFELENBQUEsQ0FBQUMsTUFBQSxDQUFBRSxRQUFBLEtBQUFILENBQUEscUJBQUFELENBQUEsUUFBQTRELEtBQUEsQ0FBQUMsT0FBQSxDQUFBNUQsQ0FBQSxNQUFBRCxDQUFBLEdBQUF3RCwyQkFBQSxDQUFBdkQsQ0FBQSxNQUFBRixDQUFBLElBQUFFLENBQUEsdUJBQUFBLENBQUEsQ0FBQXNCLE1BQUEsSUFBQXZCLENBQUEsS0FBQUMsQ0FBQSxHQUFBRCxDQUFBLE9BQUErRSxFQUFBLE1BQUFDLENBQUEsWUFBQUEsRUFBQSxlQUFBQyxDQUFBLEVBQUFELENBQUEsRUFBQTdFLENBQUEsV0FBQUEsRUFBQSxXQUFBNEUsRUFBQSxJQUFBOUUsQ0FBQSxDQUFBc0IsTUFBQSxLQUFBSSxJQUFBLFdBQUFBLElBQUEsTUFBQUMsS0FBQSxFQUFBM0IsQ0FBQSxDQUFBOEUsRUFBQSxVQUFBaEYsQ0FBQSxXQUFBQSxFQUFBRSxDQUFBLFVBQUFBLENBQUEsS0FBQWMsQ0FBQSxFQUFBaUUsQ0FBQSxnQkFBQXZELFNBQUEsaUpBQUFwQixDQUFBLEVBQUFlLENBQUEsT0FBQVQsQ0FBQSxnQkFBQXNFLENBQUEsV0FBQUEsRUFBQSxJQUFBakYsQ0FBQSxHQUFBQSxDQUFBLENBQUEwQixJQUFBLENBQUF6QixDQUFBLE1BQUFFLENBQUEsV0FBQUEsRUFBQSxRQUFBRixDQUFBLEdBQUFELENBQUEsQ0FBQTBELElBQUEsV0FBQXRDLENBQUEsR0FBQW5CLENBQUEsQ0FBQTBCLElBQUEsRUFBQTFCLENBQUEsS0FBQUYsQ0FBQSxXQUFBQSxFQUFBRSxDQUFBLElBQUFVLENBQUEsT0FBQU4sQ0FBQSxHQUFBSixDQUFBLEtBQUFjLENBQUEsV0FBQUEsRUFBQSxVQUFBSyxDQUFBLFlBQUFwQixDQUFBLGNBQUFBLENBQUEsOEJBQUFXLENBQUEsUUFBQU4sQ0FBQTtBQUFBLFNBQUFtRCw0QkFBQXZELENBQUEsRUFBQW1CLENBQUEsUUFBQW5CLENBQUEsMkJBQUFBLENBQUEsU0FBQWlGLGlCQUFBLENBQUFqRixDQUFBLEVBQUFtQixDQUFBLE9BQUFwQixDQUFBLE1BQUFtRixRQUFBLENBQUF6RCxJQUFBLENBQUF6QixDQUFBLEVBQUFtRixLQUFBLDZCQUFBcEYsQ0FBQSxJQUFBQyxDQUFBLENBQUFvRixXQUFBLEtBQUFyRixDQUFBLEdBQUFDLENBQUEsQ0FBQW9GLFdBQUEsQ0FBQUMsSUFBQSxhQUFBdEYsQ0FBQSxjQUFBQSxDQUFBLEdBQUE0RCxLQUFBLENBQUEyQixJQUFBLENBQUF0RixDQUFBLG9CQUFBRCxDQUFBLCtDQUFBd0YsSUFBQSxDQUFBeEYsQ0FBQSxJQUFBa0YsaUJBQUEsQ0FBQWpGLENBQUEsRUFBQW1CLENBQUE7QUFBQSxTQUFBOEQsa0JBQUFqRixDQUFBLEVBQUFtQixDQUFBLGFBQUFBLENBQUEsSUFBQUEsQ0FBQSxHQUFBbkIsQ0FBQSxDQUFBc0IsTUFBQSxNQUFBSCxDQUFBLEdBQUFuQixDQUFBLENBQUFzQixNQUFBLFlBQUF4QixDQUFBLE1BQUFJLENBQUEsR0FBQXlELEtBQUEsQ0FBQXhDLENBQUEsR0FBQXJCLENBQUEsR0FBQXFCLENBQUEsRUFBQXJCLENBQUEsSUFBQUksQ0FBQSxDQUFBSixDQUFBLElBQUFFLENBQUEsQ0FBQUYsQ0FBQSxVQUFBSSxDQUFBO0FBREE7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsSUFBTXNGLFlBQVksR0FBRztFQUFFQyxLQUFLLEVBQUUsTUFBTTtFQUFFQyxDQUFDLEVBQUUsR0FBRztFQUFFQyxDQUFDLEVBQUUsR0FBRztFQUFFQyxDQUFDLEVBQUU7QUFBSSxDQUFDO0FBQzlELElBQU1DLGVBQWUsR0FBRyxDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQztBQUNoRCxJQUFNQyxpQkFBaUIsR0FBRyxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQztBQUMzQyxJQUFNQyxXQUFXLEdBQUcsU0FBZEEsV0FBV0EsQ0FBSUMsR0FBRztFQUFBLE9BQUtSLFlBQVksQ0FBQ1EsR0FBRyxDQUFDLElBQUlBLEdBQUc7QUFBQTtBQUNyRCxJQUFNQyxXQUFXLEdBQUcsU0FBZEEsV0FBV0EsQ0FBSTlFLENBQUMsRUFBRStFLENBQUMsRUFBSztFQUM1QixJQUFNQyxFQUFFLEdBQUdOLGVBQWUsQ0FBQ08sT0FBTyxDQUFDakYsQ0FBQyxDQUFDO0lBQUVrRixFQUFFLEdBQUdSLGVBQWUsQ0FBQ08sT0FBTyxDQUFDRixDQUFDLENBQUM7RUFDdEUsSUFBSUMsRUFBRSxJQUFJLENBQUMsSUFBSUUsRUFBRSxJQUFJLENBQUMsRUFBRSxPQUFPRixFQUFFLEdBQUdFLEVBQUU7RUFDdEMsSUFBSUYsRUFBRSxJQUFJLENBQUMsRUFBRSxPQUFPLENBQUMsQ0FBQztFQUN0QixJQUFJRSxFQUFFLElBQUksQ0FBQyxFQUFFLE9BQU8sQ0FBQztFQUNyQixPQUFPMUIsTUFBTSxDQUFDeEQsQ0FBQyxDQUFDLENBQUNtRixhQUFhLENBQUMzQixNQUFNLENBQUN1QixDQUFDLENBQUMsQ0FBQztBQUMzQyxDQUFDO0FBQ0QsSUFBTUssTUFBTSxHQUFHLFNBQVRBLE1BQU1BLENBQUlyRixDQUFDO0VBQUEsT0FBS3NGLElBQUksQ0FBQ0MsS0FBSyxDQUFDdkYsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxHQUFHLEdBQUc7QUFBQTs7QUFFL0M7O0FBRUE7QUFDQSxTQUFTd0YsU0FBU0EsQ0FBQ0MsSUFBSSxFQUFFQyxlQUFlLEVBQUU7RUFDeEMsSUFBTUMsWUFBWSxHQUFHRixJQUFJLENBQUNHLEdBQUcsQ0FBQyxVQUFBOUcsQ0FBQztJQUFBLE9BQUs7TUFDbEMrRyxNQUFNLEVBQUUvRyxDQUFDLENBQUMrRyxNQUFNO01BQUVDLGFBQWEsRUFBRWhILENBQUMsQ0FBQ2lILEtBQUs7TUFBRUMsYUFBYSxFQUFFbEgsQ0FBQyxDQUFDbUg7SUFDN0QsQ0FBQztFQUFBLENBQUMsQ0FBQztFQUNILElBQU1DLGFBQWEsR0FBRyxFQUFFO0VBQ3hCUixlQUFlLENBQUN6QyxPQUFPLENBQUMsVUFBQWtELEVBQUUsRUFBSTtJQUM1QixJQUFJQyxPQUFPLEdBQUcsSUFBSTtJQUFDLElBQUFDLFNBQUEsR0FBQTFDLDBCQUFBLENBQ0g4QixJQUFJO01BQUFhLEtBQUE7SUFBQTtNQUFwQixLQUFBRCxTQUFBLENBQUF2QyxDQUFBLE1BQUF3QyxLQUFBLEdBQUFELFNBQUEsQ0FBQXJILENBQUEsSUFBQXdCLElBQUEsR0FBc0I7UUFBQSxJQUFYMUIsQ0FBQyxHQUFBd0gsS0FBQSxDQUFBN0YsS0FBQTtRQUNWLElBQU04RixFQUFFLEdBQUcsQ0FBQyxDQUFDekgsQ0FBQyxDQUFDMEgsT0FBTyxDQUFDTCxFQUFFLENBQUM7UUFDMUIsSUFBSUksRUFBRSxJQUFJSCxPQUFPLEtBQUssSUFBSSxFQUFFO1VBQzFCQSxPQUFPLEdBQUd0SCxDQUFDLENBQUMrRyxNQUFNO1FBQ3BCLENBQUMsTUFBTSxJQUFJLENBQUNVLEVBQUUsSUFBSUgsT0FBTyxLQUFLLElBQUksRUFBRTtVQUNsQ0YsYUFBYSxDQUFDMUQsSUFBSSxDQUFDO1lBQUVxRCxNQUFNLEVBQUVPLE9BQU87WUFBRUssTUFBTSxFQUFFTixFQUFFO1lBQUVPLGdCQUFnQixFQUFFckIsTUFBTSxDQUFDdkcsQ0FBQyxDQUFDK0csTUFBTSxHQUFHTyxPQUFPO1VBQUUsQ0FBQyxDQUFDO1VBQ2pHQSxPQUFPLEdBQUcsSUFBSTtRQUNoQjtNQUNGO0lBQUMsU0FBQU8sR0FBQTtNQUFBTixTQUFBLENBQUF6SCxDQUFBLENBQUErSCxHQUFBO0lBQUE7TUFBQU4sU0FBQSxDQUFBekcsQ0FBQTtJQUFBO0VBQ0gsQ0FBQyxDQUFDO0VBQ0ZzRyxhQUFhLENBQUNVLElBQUksQ0FBQyxVQUFDM0csQ0FBQyxFQUFFK0UsQ0FBQztJQUFBLE9BQUsvRSxDQUFDLENBQUM0RixNQUFNLEdBQUdiLENBQUMsQ0FBQ2EsTUFBTSxJQUFJZCxXQUFXLENBQUM5RSxDQUFDLENBQUN3RyxNQUFNLEVBQUV6QixDQUFDLENBQUN5QixNQUFNLENBQUM7RUFBQSxFQUFDO0VBQ3BGLE9BQU87SUFBRWQsWUFBWSxFQUFaQSxZQUFZO0lBQUVPLGFBQWEsRUFBYkE7RUFBYyxDQUFDO0FBQ3hDOztBQUVBO0FBQ0EsU0FBU1csU0FBU0EsQ0FBQ0MsTUFBTSxFQUFFO0VBQ3pCLElBQU1DLFdBQVcsR0FBRyxDQUFDRCxNQUFNLENBQUNuQixZQUFZLElBQUksRUFBRSxFQUFFMUIsS0FBSyxDQUFDLENBQUMsQ0FBQzJDLElBQUksQ0FBQyxVQUFDM0csQ0FBQyxFQUFFK0UsQ0FBQztJQUFBLE9BQUsvRSxDQUFDLENBQUM0RixNQUFNLEdBQUdiLENBQUMsQ0FBQ2EsTUFBTTtFQUFBLEVBQUM7RUFDM0Y7RUFDQSxJQUFNbUIsWUFBWSxHQUFHLENBQUNGLE1BQU0sQ0FBQ1osYUFBYSxJQUFJLEVBQUUsRUFBRXBELE1BQU0sQ0FBQyxVQUFBbEUsQ0FBQztJQUFBLE9BQUlBLENBQUMsQ0FBQzZILE1BQU07RUFBQSxFQUFDO0VBRXZFLElBQU1RLEtBQUssR0FBRyxJQUFJQyxHQUFHLENBQUNILFdBQVcsQ0FBQ25CLEdBQUcsQ0FBQyxVQUFBL0YsQ0FBQztJQUFBLE9BQUlBLENBQUMsQ0FBQ2dHLE1BQU07RUFBQSxFQUFDLENBQUM7RUFDckQ7RUFDQSxJQUFNc0IsT0FBTyxHQUFHLFNBQVZBLE9BQU9BLENBQUl2SSxDQUFDO0lBQUEsSUFBQXdJLG1CQUFBO0lBQUEsUUFBQUEsbUJBQUEsR0FBTXhJLENBQUMsQ0FBQzhILGdCQUFnQixjQUFBVSxtQkFBQSxjQUFBQSxtQkFBQSxHQUFJLEdBQUc7RUFBQSxDQUFDO0VBQ2xELElBQU1DLEtBQUssR0FBRyxTQUFSQSxLQUFLQSxDQUFJekksQ0FBQztJQUFBLE9BQUtBLENBQUMsQ0FBQzZILE1BQU07RUFBQTtFQUM3Qk8sWUFBWSxDQUFDL0QsT0FBTyxDQUFDLFVBQUFyRSxDQUFDLEVBQUk7SUFDeEJxSSxLQUFLLENBQUNLLEdBQUcsQ0FBQzFJLENBQUMsQ0FBQ2lILE1BQU0sQ0FBQztJQUNuQm9CLEtBQUssQ0FBQ0ssR0FBRyxDQUFDakMsTUFBTSxDQUFDekcsQ0FBQyxDQUFDaUgsTUFBTSxHQUFHc0IsT0FBTyxDQUFDdkksQ0FBQyxDQUFDLENBQUMsQ0FBQztFQUMxQyxDQUFDLENBQUM7RUFDRixJQUFNMkksV0FBVyxHQUFHOUUsS0FBSyxDQUFDMkIsSUFBSSxDQUFDNkMsS0FBSyxDQUFDLENBQUNMLElBQUksQ0FBQyxVQUFDM0csQ0FBQyxFQUFFK0UsQ0FBQztJQUFBLE9BQUsvRSxDQUFDLEdBQUcrRSxDQUFDO0VBQUEsRUFBQztFQUUzRCxTQUFTd0MsTUFBTUEsQ0FBQzNJLENBQUMsRUFBRTtJQUNqQixJQUFJa0ksV0FBVyxDQUFDM0csTUFBTSxLQUFLLENBQUMsRUFBRSxPQUFPO01BQUUyRixLQUFLLEVBQUUsQ0FBQztNQUFFRSxLQUFLLEVBQUU7SUFBRSxDQUFDO0lBQzNELElBQUlwSCxDQUFDLElBQUlrSSxXQUFXLENBQUMsQ0FBQyxDQUFDLENBQUNsQixNQUFNLEVBQUU7TUFDOUIsT0FBTztRQUFFRSxLQUFLLEVBQUVnQixXQUFXLENBQUMsQ0FBQyxDQUFDLENBQUNqQixhQUFhO1FBQUVHLEtBQUssRUFBRWMsV0FBVyxDQUFDLENBQUMsQ0FBQyxDQUFDZjtNQUFjLENBQUM7SUFDckY7SUFDQSxJQUFNeUIsSUFBSSxHQUFHVixXQUFXLENBQUNBLFdBQVcsQ0FBQzNHLE1BQU0sR0FBRyxDQUFDLENBQUM7SUFDaEQsSUFBSXZCLENBQUMsSUFBSTRJLElBQUksQ0FBQzVCLE1BQU0sRUFBRSxPQUFPO01BQUVFLEtBQUssRUFBRTBCLElBQUksQ0FBQzNCLGFBQWE7TUFBRUcsS0FBSyxFQUFFd0IsSUFBSSxDQUFDekI7SUFBYyxDQUFDO0lBQ3JGLEtBQUssSUFBSTVHLENBQUMsR0FBRyxDQUFDLEVBQUVBLENBQUMsR0FBRzJILFdBQVcsQ0FBQzNHLE1BQU0sR0FBRyxDQUFDLEVBQUVoQixDQUFDLEVBQUUsRUFBRTtNQUMvQyxJQUFNYSxDQUFDLEdBQUc4RyxXQUFXLENBQUMzSCxDQUFDLENBQUM7UUFBRTRGLENBQUMsR0FBRytCLFdBQVcsQ0FBQzNILENBQUMsR0FBRyxDQUFDLENBQUM7TUFDaEQsSUFBSVAsQ0FBQyxJQUFJb0IsQ0FBQyxDQUFDNEYsTUFBTSxJQUFJaEgsQ0FBQyxJQUFJbUcsQ0FBQyxDQUFDYSxNQUFNLEVBQUU7UUFDbEMsSUFBTWpHLENBQUMsR0FBRyxDQUFDZixDQUFDLEdBQUdvQixDQUFDLENBQUM0RixNQUFNLEtBQUtiLENBQUMsQ0FBQ2EsTUFBTSxHQUFHNUYsQ0FBQyxDQUFDNEYsTUFBTSxDQUFDO1FBQ2hELE9BQU87VUFDTEUsS0FBSyxFQUFFVixNQUFNLENBQUNwRixDQUFDLENBQUM2RixhQUFhLEdBQUcsQ0FBQ2QsQ0FBQyxDQUFDYyxhQUFhLEdBQUc3RixDQUFDLENBQUM2RixhQUFhLElBQUlsRyxDQUFDLENBQUM7VUFDeEVxRyxLQUFLLEVBQUVaLE1BQU0sQ0FBQ3BGLENBQUMsQ0FBQytGLGFBQWEsR0FBRyxDQUFDaEIsQ0FBQyxDQUFDZ0IsYUFBYSxHQUFHL0YsQ0FBQyxDQUFDK0YsYUFBYSxJQUFJcEcsQ0FBQztRQUN6RSxDQUFDO01BQ0g7SUFDRjtJQUNBLE9BQU87TUFBRW1HLEtBQUssRUFBRSxDQUFDO01BQUVFLEtBQUssRUFBRTtJQUFFLENBQUM7RUFDL0I7RUFFQSxJQUFNUixJQUFJLEdBQUc4QixXQUFXLENBQUMzQixHQUFHLENBQUMsVUFBQS9HLENBQUM7SUFBQSxPQUFBbUUsYUFBQSxDQUFBQSxhQUFBO01BQU82QyxNQUFNLEVBQUVoSDtJQUFDLEdBQUsySSxNQUFNLENBQUMzSSxDQUFDLENBQUM7TUFBRTJILE9BQU8sRUFBRSxDQUFDO0lBQUM7RUFBQSxDQUFHLENBQUM7RUFDN0UsSUFBSWYsSUFBSSxDQUFDckYsTUFBTSxLQUFLLENBQUMsRUFBRXFGLElBQUksQ0FBQ2pELElBQUksQ0FBQztJQUFFcUQsTUFBTSxFQUFFLENBQUM7SUFBRUUsS0FBSyxFQUFFLENBQUM7SUFBRUUsS0FBSyxFQUFFLENBQUM7SUFBRU8sT0FBTyxFQUFFLENBQUM7RUFBRSxDQUFDLENBQUM7RUFFaEYsSUFBTWtCLFlBQVksR0FBRyxJQUFJUixHQUFHLENBQUN2QyxlQUFlLENBQUM7RUFDN0NxQyxZQUFZLENBQUMvRCxPQUFPLENBQUMsVUFBQXJFLENBQUMsRUFBSTtJQUN4QixJQUFNa0csR0FBRyxHQUFHdUMsS0FBSyxDQUFDekksQ0FBQyxDQUFDO0lBQ3BCOEksWUFBWSxDQUFDSixHQUFHLENBQUN4QyxHQUFHLENBQUM7SUFDckIsSUFBTVAsS0FBSyxHQUFHM0YsQ0FBQyxDQUFDaUgsTUFBTTtNQUFFOEIsR0FBRyxHQUFHdEMsTUFBTSxDQUFDekcsQ0FBQyxDQUFDaUgsTUFBTSxHQUFHc0IsT0FBTyxDQUFDdkksQ0FBQyxDQUFDLENBQUM7SUFDM0Q2RyxJQUFJLENBQUN4QyxPQUFPLENBQUMsVUFBQTJFLEdBQUcsRUFBSTtNQUNsQixJQUFJQSxHQUFHLENBQUMvQixNQUFNLElBQUl0QixLQUFLLElBQUlxRCxHQUFHLENBQUMvQixNQUFNLEdBQUc4QixHQUFHLEVBQUVDLEdBQUcsQ0FBQ3BCLE9BQU8sQ0FBQzFCLEdBQUcsQ0FBQyxHQUFHLElBQUk7SUFDdEUsQ0FBQyxDQUFDO0VBQ0osQ0FBQyxDQUFDO0VBRUYsT0FBTztJQUFFVyxJQUFJLEVBQUpBLElBQUk7SUFBRUMsZUFBZSxFQUFFakQsS0FBSyxDQUFDMkIsSUFBSSxDQUFDc0QsWUFBWSxDQUFDLENBQUNkLElBQUksQ0FBQzdCLFdBQVc7RUFBRSxDQUFDO0FBQzlFOztBQUVBO0FBQ0EsU0FBUzhDLGdCQUFnQkEsQ0FBQ3BDLElBQUksRUFBRUMsZUFBZSxFQUFFO0VBQy9DLElBQU1vQyxNQUFNLEdBQUcsRUFBRTtFQUNqQnBDLGVBQWUsQ0FBQ3pDLE9BQU8sQ0FBQyxVQUFBa0QsRUFBRSxFQUFJO0lBQzVCLElBQUk1QixLQUFLLEdBQUcsSUFBSTtJQUFDLElBQUF3RCxVQUFBLEdBQUFwRSwwQkFBQSxDQUNEOEIsSUFBSTtNQUFBdUMsTUFBQTtJQUFBO01BQXBCLEtBQUFELFVBQUEsQ0FBQWpFLENBQUEsTUFBQWtFLE1BQUEsR0FBQUQsVUFBQSxDQUFBL0ksQ0FBQSxJQUFBd0IsSUFBQSxHQUFzQjtRQUFBLElBQVgxQixDQUFDLEdBQUFrSixNQUFBLENBQUF2SCxLQUFBO1FBQ1YsSUFBTThGLEVBQUUsR0FBRyxDQUFDLENBQUN6SCxDQUFDLENBQUMwSCxPQUFPLENBQUNMLEVBQUUsQ0FBQztRQUMxQixJQUFJSSxFQUFFLElBQUloQyxLQUFLLEtBQUssSUFBSSxFQUFFO1VBQ3hCQSxLQUFLLEdBQUd6RixDQUFDLENBQUMrRyxNQUFNO1FBQ2xCLENBQUMsTUFBTSxJQUFJLENBQUNVLEVBQUUsSUFBSWhDLEtBQUssS0FBSyxJQUFJLEVBQUU7VUFDaEN1RCxNQUFNLENBQUN0RixJQUFJLENBQUM7WUFBRXlGLE9BQU8sRUFBRTlCLEVBQUU7WUFBRTVCLEtBQUssRUFBTEEsS0FBSztZQUFFb0QsR0FBRyxFQUFFN0ksQ0FBQyxDQUFDK0c7VUFBTyxDQUFDLENBQUM7VUFDbER0QixLQUFLLEdBQUcsSUFBSTtRQUNkO01BQ0Y7SUFBQyxTQUFBb0MsR0FBQTtNQUFBb0IsVUFBQSxDQUFBbkosQ0FBQSxDQUFBK0gsR0FBQTtJQUFBO01BQUFvQixVQUFBLENBQUFuSSxDQUFBO0lBQUE7SUFDRCxJQUFJMkUsS0FBSyxLQUFLLElBQUksRUFBRXVELE1BQU0sQ0FBQ3RGLElBQUksQ0FBQztNQUFFeUYsT0FBTyxFQUFFOUIsRUFBRTtNQUFFNUIsS0FBSyxFQUFMQSxLQUFLO01BQUVvRCxHQUFHLEVBQUU7SUFBSyxDQUFDLENBQUM7RUFDcEUsQ0FBQyxDQUFDO0VBQ0YsT0FBT0csTUFBTSxDQUFDbEIsSUFBSSxDQUFDLFVBQUMzRyxDQUFDLEVBQUUrRSxDQUFDO0lBQUEsT0FBSy9FLENBQUMsQ0FBQ3NFLEtBQUssR0FBR1MsQ0FBQyxDQUFDVCxLQUFLO0VBQUEsRUFBQztBQUNqRDs7QUFFQTtBQUNBLFNBQVMyRCxvQkFBb0JBLENBQUN6QyxJQUFJLEVBQUU7RUFDbEMsSUFBTTBDLFFBQVEsR0FBRyxFQUFFO0VBQ25CLEtBQUssSUFBSS9JLENBQUMsR0FBRyxDQUFDLEVBQUVBLENBQUMsR0FBR3FHLElBQUksQ0FBQ3JGLE1BQU0sR0FBRyxDQUFDLEVBQUVoQixDQUFDLEVBQUUsRUFBRTtJQUN4QyxJQUFNYSxDQUFDLEdBQUd3RixJQUFJLENBQUNyRyxDQUFDLENBQUM7TUFBRTRGLENBQUMsR0FBR1MsSUFBSSxDQUFDckcsQ0FBQyxHQUFHLENBQUMsQ0FBQztJQUNsQytJLFFBQVEsQ0FBQzNGLElBQUksQ0FBQztNQUNaK0IsS0FBSyxFQUFFdEUsQ0FBQyxDQUFDNEYsTUFBTTtNQUFFOEIsR0FBRyxFQUFFM0MsQ0FBQyxDQUFDYSxNQUFNO01BQzlCdUMsVUFBVSxFQUFFbkksQ0FBQyxDQUFDOEYsS0FBSztNQUFFc0MsUUFBUSxFQUFFckQsQ0FBQyxDQUFDZSxLQUFLO01BQ3RDdUMsVUFBVSxFQUFFckksQ0FBQyxDQUFDZ0csS0FBSztNQUFFc0MsUUFBUSxFQUFFdkQsQ0FBQyxDQUFDaUI7SUFDbkMsQ0FBQyxDQUFDO0VBQ0o7RUFDQSxPQUFPa0MsUUFBUTtBQUNqQjtBQUVBLFNBQVNLLGdCQUFnQkEsQ0FBQ3JFLElBQUksRUFBRXNCLElBQUksRUFBRTtFQUNwQyxJQUFNZ0QsTUFBTSxHQUFHLEVBQUU7RUFDakIsSUFBSSxDQUFDdEUsSUFBSSxDQUFDdUUsSUFBSSxDQUFDLENBQUMsRUFBRUQsTUFBTSxDQUFDakcsSUFBSSxDQUFDO0lBQUVtRyxPQUFPLEVBQUU7RUFBbUIsQ0FBQyxDQUFDO0VBQzlELElBQUlsRCxJQUFJLENBQUNyRixNQUFNLEtBQUssQ0FBQyxFQUFFcUksTUFBTSxDQUFDakcsSUFBSSxDQUFDO0lBQUVtRyxPQUFPLEVBQUU7RUFBaUIsQ0FBQyxDQUFDO0VBRWpFbEQsSUFBSSxDQUFDeEMsT0FBTyxDQUFDLFVBQUNuRSxDQUFDLEVBQUVNLENBQUMsRUFBSztJQUNyQixJQUFJLEVBQUVOLENBQUMsQ0FBQytHLE1BQU0sSUFBSSxDQUFDLENBQUMsRUFBRTtNQUNwQjRDLE1BQU0sQ0FBQ2pHLElBQUksQ0FBQztRQUFFb0csTUFBTSxFQUFFeEosQ0FBQztRQUFFeUosS0FBSyxFQUFFLFFBQVE7UUFBRUYsT0FBTyxLQUFBRyxNQUFBLENBQUsxSixDQUFDLEdBQUcsQ0FBQztNQUFzQixDQUFDLENBQUM7SUFDckY7SUFDQSxJQUFJQSxDQUFDLEdBQUcsQ0FBQyxJQUFJTixDQUFDLENBQUMrRyxNQUFNLElBQUlKLElBQUksQ0FBQ3JHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQ3lHLE1BQU0sRUFBRTtNQUMzQzRDLE1BQU0sQ0FBQ2pHLElBQUksQ0FBQztRQUFFb0csTUFBTSxFQUFFeEosQ0FBQztRQUFFeUosS0FBSyxFQUFFLFFBQVE7UUFBRUYsT0FBTyxLQUFBRyxNQUFBLENBQUsxSixDQUFDLEdBQUcsQ0FBQztNQUEwQixDQUFDLENBQUM7SUFDekY7SUFDQSxJQUFJTixDQUFDLENBQUNpSCxLQUFLLEdBQUcsQ0FBQyxJQUFJakgsQ0FBQyxDQUFDaUgsS0FBSyxHQUFHLEdBQUcsRUFBRTtNQUNoQzBDLE1BQU0sQ0FBQ2pHLElBQUksQ0FBQztRQUFFb0csTUFBTSxFQUFFeEosQ0FBQztRQUFFeUosS0FBSyxFQUFFLE9BQU87UUFBRUYsT0FBTyxLQUFBRyxNQUFBLENBQUsxSixDQUFDLEdBQUcsQ0FBQztNQUEwQixDQUFDLENBQUM7SUFDeEY7SUFDQSxJQUFJTixDQUFDLENBQUNtSCxLQUFLLEdBQUcsQ0FBQyxJQUFJbkgsQ0FBQyxDQUFDbUgsS0FBSyxHQUFHLEdBQUcsRUFBRTtNQUNoQ3dDLE1BQU0sQ0FBQ2pHLElBQUksQ0FBQztRQUFFb0csTUFBTSxFQUFFeEosQ0FBQztRQUFFeUosS0FBSyxFQUFFLE9BQU87UUFBRUYsT0FBTyxLQUFBRyxNQUFBLENBQUsxSixDQUFDLEdBQUcsQ0FBQztNQUEwQixDQUFDLENBQUM7SUFDeEY7RUFDRixDQUFDLENBQUM7RUFFRixJQUFNcUksSUFBSSxHQUFHaEMsSUFBSSxDQUFDQSxJQUFJLENBQUNyRixNQUFNLEdBQUcsQ0FBQyxDQUFDO0VBQ2xDLElBQUlxSCxJQUFJLElBQUloSSxNQUFNLENBQUNzSixNQUFNLENBQUN0QixJQUFJLENBQUNqQixPQUFPLENBQUMsQ0FBQ3dDLElBQUksQ0FBQ0MsT0FBTyxDQUFDLEVBQUU7SUFDckRSLE1BQU0sQ0FBQ2pHLElBQUksQ0FBQztNQUFFb0csTUFBTSxFQUFFbkQsSUFBSSxDQUFDckYsTUFBTSxHQUFHLENBQUM7TUFBRXVJLE9BQU8sRUFBRTtJQUF3QyxDQUFDLENBQUM7RUFDNUY7RUFFQSxPQUFPO0lBQUVGLE1BQU0sRUFBTkE7RUFBTyxDQUFDO0FBQ25CO0FBRUEsU0FBU1MsY0FBY0EsQ0FBQSxFQUFHO0VBQ3hCLElBQUFDLE1BQUEsR0FBNENDLEtBQUs7SUFBekNDLFFBQVEsR0FBQUYsTUFBQSxDQUFSRSxRQUFRO0lBQUVDLFNBQVMsR0FBQUgsTUFBQSxDQUFURyxTQUFTO0lBQUVDLFVBQVUsR0FBQUosTUFBQSxDQUFWSSxVQUFVO0VBQ3ZDLElBQUFDLFdBQUEsR0FJSUQsVUFBVSxDQUFDRSxNQUFNLENBQUNDLFVBQVUsQ0FBQztJQUgvQkMsUUFBUSxHQUFBSCxXQUFBLENBQVJHLFFBQVE7SUFBRUMsVUFBVSxHQUFBSixXQUFBLENBQVZJLFVBQVU7SUFDcEJDLFlBQVksR0FBQUwsV0FBQSxDQUFaSyxZQUFZO0lBQUVDLGNBQWMsR0FBQU4sV0FBQSxDQUFkTSxjQUFjO0lBQzVCQyxlQUFlLEdBQUFQLFdBQUEsQ0FBZk8sZUFBZTtJQUFFQyxpQkFBaUIsR0FBQVIsV0FBQSxDQUFqQlEsaUJBQWlCO0lBQUVDLGlCQUFpQixHQUFBVCxXQUFBLENBQWpCUyxpQkFBaUI7RUFFdkQsSUFBQUMsT0FBQSxHQUFpRlQsTUFBTTtJQUEvRVUsR0FBRyxHQUFBRCxPQUFBLENBQUhDLEdBQUc7SUFBRUMsUUFBUSxHQUFBRixPQUFBLENBQVJFLFFBQVE7SUFBRUMsUUFBUSxHQUFBSCxPQUFBLENBQVJHLFFBQVE7SUFBRUMsS0FBSyxHQUFBSixPQUFBLENBQUxJLEtBQUs7SUFBRUMsT0FBTyxHQUFBTCxPQUFBLENBQVBLLE9BQU87SUFBRUMsS0FBSyxHQUFBTixPQUFBLENBQUxNLEtBQUs7SUFBRUMsR0FBRyxHQUFBUCxPQUFBLENBQUhPLEdBQUc7SUFBRUMsR0FBRyxHQUFBUixPQUFBLENBQUhRLEdBQUc7SUFBRUMsVUFBVSxHQUFBVCxPQUFBLENBQVZTLFVBQVU7RUFFNUUsSUFBQUMsU0FBQSxHQUFrQ3ZCLFFBQVEsQ0FBQyxFQUFFLENBQUM7SUFBQXdCLFVBQUEsR0FBQTNJLGNBQUEsQ0FBQTBJLFNBQUE7SUFBdkNFLFNBQVMsR0FBQUQsVUFBQTtJQUFFRSxZQUFZLEdBQUFGLFVBQUE7RUFDOUIsSUFBQUcsVUFBQSxHQUE4QjNCLFFBQVEsQ0FBQyxJQUFJLENBQUM7SUFBQTRCLFVBQUEsR0FBQS9JLGNBQUEsQ0FBQThJLFVBQUE7SUFBckNFLE9BQU8sR0FBQUQsVUFBQTtJQUFFRSxVQUFVLEdBQUFGLFVBQUE7RUFDMUIsSUFBQUcsVUFBQSxHQUF3Qi9CLFFBQVEsQ0FBQyxNQUFNLENBQUM7SUFBQWdDLFVBQUEsR0FBQW5KLGNBQUEsQ0FBQWtKLFVBQUE7SUFBakNFLElBQUksR0FBQUQsVUFBQTtJQUFFRSxPQUFPLEdBQUFGLFVBQUEsSUFBcUIsQ0FBQztFQUMxQyxJQUFBRyxVQUFBLEdBQW9DbkMsUUFBUSxDQUFDLElBQUksQ0FBQztJQUFBb0MsVUFBQSxHQUFBdkosY0FBQSxDQUFBc0osVUFBQTtJQUEzQ0UsVUFBVSxHQUFBRCxVQUFBO0lBQUVFLGFBQWEsR0FBQUYsVUFBQTtFQUNoQyxJQUFBRyxVQUFBLEdBQTRCdkMsUUFBUSxDQUFDLEVBQUUsQ0FBQztJQUFBd0MsVUFBQSxHQUFBM0osY0FBQSxDQUFBMEosVUFBQTtJQUFqQ0UsTUFBTSxHQUFBRCxVQUFBO0lBQUVFLFNBQVMsR0FBQUYsVUFBQTtFQUN4QixJQUFBRyxVQUFBLEdBQTBDM0MsUUFBUSxDQUFDLElBQUksQ0FBQztJQUFBNEMsV0FBQSxHQUFBL0osY0FBQSxDQUFBOEosVUFBQTtJQUFqREUsYUFBYSxHQUFBRCxXQUFBO0lBQUVFLGdCQUFnQixHQUFBRixXQUFBLElBQW1CLENBQUM7O0VBRTFELElBQU1HLE9BQU8sR0FBR3hDLFVBQVUsS0FBSyxTQUFTO0VBQ3hDLElBQU15QyxVQUFVLEdBQUd2QyxjQUFjLEtBQUssVUFBVSxHQUFHRCxZQUFZLEdBQUcsSUFBSTtFQUFDLFNBRXhEeUMsT0FBT0EsQ0FBQTtJQUFBLE9BQUFDLFFBQUEsQ0FBQXhLLEtBQUEsT0FBQUQsU0FBQTtFQUFBO0VBQUEsU0FBQXlLLFNBQUE7SUFBQUEsUUFBQSxHQUFBMUssaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBQXRCLFNBQUFzTCxRQUFBO01BQUEsSUFBQUMsSUFBQTtNQUFBLE9BQUF6TCxZQUFBLEdBQUFDLENBQUEsV0FBQXlMLFFBQUE7UUFBQSxrQkFBQUEsUUFBQSxDQUFBMU4sQ0FBQTtVQUFBO1lBQ0VtTSxVQUFVLENBQUMsSUFBSSxDQUFDO1lBQUN1QixRQUFBLENBQUExTixDQUFBO1lBQUEsT0FDRTJLLFFBQVEsQ0FBQyxLQUFLLEVBQUUsb0JBQW9CLENBQUM7VUFBQTtZQUFsRDhDLElBQUksR0FBQUMsUUFBQSxDQUFBMU0sQ0FBQTtZQUNWK0ssWUFBWSxDQUFDMEIsSUFBSSxJQUFJLEVBQUUsQ0FBQztZQUN4QnRCLFVBQVUsQ0FBQyxLQUFLLENBQUM7VUFBQztZQUFBLE9BQUF1QixRQUFBLENBQUF6TSxDQUFBO1FBQUE7TUFBQSxHQUFBdU0sT0FBQTtJQUFBLENBQ25CO0lBQUEsT0FBQUQsUUFBQSxDQUFBeEssS0FBQSxPQUFBRCxTQUFBO0VBQUE7RUFFRHdILFNBQVMsQ0FBQyxZQUFNO0lBQUVnRCxPQUFPLENBQUMsQ0FBQztFQUFFLENBQUMsRUFBRSxFQUFFLENBQUM7RUFFbkMsU0FBU0ssWUFBWUEsQ0FBQzdJLENBQUMsRUFBRTtJQUN2QmlHLGVBQWUsQ0FBQ2pHLENBQUMsQ0FBQzhJLEVBQUUsQ0FBQztJQUNyQjVDLGlCQUFpQixDQUFDbEcsQ0FBQyxDQUFDSyxJQUFJLENBQUM7SUFDekI4RixpQkFBaUIsQ0FBQyxVQUFVLENBQUM7SUFDN0JSLE1BQU0sQ0FBQ29ELFNBQVMsVUFBQS9ELE1BQUEsQ0FBS2hGLENBQUMsQ0FBQ0ssSUFBSSxpSkFBMkIsU0FBUyxDQUFDO0VBQ2xFO0VBQUMsU0FFYzJJLFFBQVFBLENBQUFDLEVBQUE7SUFBQSxPQUFBQyxTQUFBLENBQUFqTCxLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUFBLFNBQUFrTCxVQUFBO0lBQUFBLFNBQUEsR0FBQW5MLGlCQUFBLGNBQUFiLFlBQUEsR0FBQUUsQ0FBQSxDQUF2QixTQUFBK0wsU0FBd0JuSixDQUFDO01BQUEsSUFBQWhGLENBQUE7TUFBQSxPQUFBa0MsWUFBQSxHQUFBQyxDQUFBLFdBQUFpTSxTQUFBO1FBQUEsa0JBQUFBLFNBQUEsQ0FBQWxPLENBQUE7VUFBQTtZQUFBa08sU0FBQSxDQUFBbE8sQ0FBQTtZQUFBLE9BQ1AySyxRQUFRLENBQUMsUUFBUSx1QkFBQWIsTUFBQSxDQUF1QmhGLENBQUMsQ0FBQzhJLEVBQUUsQ0FBRSxDQUFDO1VBQUE7WUFBekQ5TixDQUFDLEdBQUFvTyxTQUFBLENBQUFsTixDQUFBO1lBQ1BtTSxnQkFBZ0IsQ0FBQyxJQUFJLENBQUM7WUFDdEIsSUFBSXJOLENBQUMsS0FBSyxJQUFJLEVBQUU7Y0FDZDJLLE1BQU0sQ0FBQ29ELFNBQVMsQ0FBQyxlQUFlLEVBQUUsU0FBUyxDQUFDO2NBQzVDLElBQUkvQyxjQUFjLEtBQUssVUFBVSxJQUFJRCxZQUFZLEtBQUsvRixDQUFDLENBQUM4SSxFQUFFLEVBQUU7Z0JBQzFEN0MsZUFBZSxDQUFDLElBQUksQ0FBQztnQkFDckJDLGlCQUFpQixDQUFDLElBQUksQ0FBQztjQUN6QjtjQUNBc0MsT0FBTyxDQUFDLENBQUM7WUFDWDtVQUFDO1lBQUEsT0FBQVksU0FBQSxDQUFBak4sQ0FBQTtRQUFBO01BQUEsR0FBQWdOLFFBQUE7SUFBQSxDQUNGO0lBQUEsT0FBQUQsU0FBQSxDQUFBakwsS0FBQSxPQUFBRCxTQUFBO0VBQUE7RUFBQSxTQUVjcUwsVUFBVUEsQ0FBQUMsR0FBQTtJQUFBLE9BQUFDLFdBQUEsQ0FBQXRMLEtBQUEsT0FBQUQsU0FBQTtFQUFBO0VBQUEsU0FBQXVMLFlBQUE7SUFBQUEsV0FBQSxHQUFBeEwsaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBQXpCLFNBQUFvTSxTQUEwQnhKLENBQUM7TUFBQSxJQUFBZ0QsTUFBQSxFQUFBaEksQ0FBQTtNQUFBLE9BQUFrQyxZQUFBLEdBQUFDLENBQUEsV0FBQXNNLFNBQUE7UUFBQSxrQkFBQUEsU0FBQSxDQUFBdk8sQ0FBQTtVQUFBO1lBQUF1TyxTQUFBLENBQUF2TyxDQUFBO1lBQUEsT0FDSjJLLFFBQVEsQ0FBQyxLQUFLLHVCQUFBYixNQUFBLENBQXVCaEYsQ0FBQyxDQUFDOEksRUFBRSxDQUFFLENBQUM7VUFBQTtZQUEzRDlGLE1BQU0sR0FBQXlHLFNBQUEsQ0FBQXZOLENBQUE7WUFBQSxJQUNQOEcsTUFBTTtjQUFBeUcsU0FBQSxDQUFBdk8sQ0FBQTtjQUFBO1lBQUE7WUFBQSxPQUFBdU8sU0FBQSxDQUFBdE4sQ0FBQTtVQUFBO1lBQUFzTixTQUFBLENBQUF2TyxDQUFBO1lBQUEsT0FDSzJLLFFBQVEsQ0FBQyxNQUFNLEVBQUUsb0JBQW9CLEVBQUU7Y0FDckR4RixJQUFJLEtBQUEyRSxNQUFBLENBQUtoRixDQUFDLENBQUNLLElBQUksOEJBQU87Y0FDdEJxSixXQUFXLEVBQUUxRyxNQUFNLENBQUMwRyxXQUFXLElBQUksRUFBRTtjQUNyQzdILFlBQVksRUFBRW1CLE1BQU0sQ0FBQ25CLFlBQVksSUFBSSxFQUFFO2NBQ3ZDTyxhQUFhLEVBQUVZLE1BQU0sQ0FBQ1osYUFBYSxJQUFJO1lBQ3pDLENBQUMsQ0FBQztVQUFBO1lBTElwSCxDQUFDLEdBQUF5TyxTQUFBLENBQUF2TixDQUFBO1lBTVAsSUFBSWxCLENBQUMsRUFBRTtjQUNMMkssTUFBTSxDQUFDb0QsU0FBUyxVQUFBL0QsTUFBQSxDQUFLaEssQ0FBQyxDQUFDcUYsSUFBSSx1REFBWSxTQUFTLENBQUM7Y0FDakRtSSxPQUFPLENBQUMsQ0FBQztZQUNYO1VBQUM7WUFBQSxPQUFBaUIsU0FBQSxDQUFBdE4sQ0FBQTtRQUFBO01BQUEsR0FBQXFOLFFBQUE7SUFBQSxDQUNGO0lBQUEsT0FBQUQsV0FBQSxDQUFBdEwsS0FBQSxPQUFBRCxTQUFBO0VBQUE7RUFBQSxTQUVjMkwsVUFBVUEsQ0FBQUMsR0FBQTtJQUFBLE9BQUFDLFdBQUEsQ0FBQTVMLEtBQUEsT0FBQUQsU0FBQTtFQUFBO0VBQUEsU0FBQTZMLFlBQUE7SUFBQUEsV0FBQSxHQUFBOUwsaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBQXpCLFNBQUEwTSxTQUEwQjlKLENBQUM7TUFBQSxJQUFBZ0QsTUFBQTtNQUFBLE9BQUE5RixZQUFBLEdBQUFDLENBQUEsV0FBQTRNLFNBQUE7UUFBQSxrQkFBQUEsU0FBQSxDQUFBN08sQ0FBQTtVQUFBO1lBQUE2TyxTQUFBLENBQUE3TyxDQUFBO1lBQUEsT0FDSjJLLFFBQVEsQ0FBQyxLQUFLLHVCQUFBYixNQUFBLENBQXVCaEYsQ0FBQyxDQUFDOEksRUFBRSxDQUFFLENBQUM7VUFBQTtZQUEzRDlGLE1BQU0sR0FBQStHLFNBQUEsQ0FBQTdOLENBQUE7WUFDWixJQUFJOEcsTUFBTSxFQUFFO2NBQUU2RSxhQUFhLENBQUM3RSxNQUFNLENBQUM7Y0FBRXlFLE9BQU8sQ0FBQyxNQUFNLENBQUM7WUFBRTtVQUFDO1lBQUEsT0FBQXNDLFNBQUEsQ0FBQTVOLENBQUE7UUFBQTtNQUFBLEdBQUEyTixRQUFBO0lBQUEsQ0FDeEQ7SUFBQSxPQUFBRCxXQUFBLENBQUE1TCxLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUVELElBQUl3SixJQUFJLEtBQUssUUFBUSxJQUFJQSxJQUFJLEtBQUssTUFBTSxFQUFFO0lBQ3hDLG9CQUNFbEMsS0FBQSxDQUFBMEUsYUFBQSxDQUFDQyxnQkFBZ0I7TUFDZkMsT0FBTyxFQUFFMUMsSUFBSSxLQUFLLE1BQU0sR0FBR0ksVUFBVSxHQUFHLElBQUs7TUFDN0N1QyxRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBQSxFQUFRO1FBQUUxQyxPQUFPLENBQUMsTUFBTSxDQUFDO1FBQUVJLGFBQWEsQ0FBQyxJQUFJLENBQUM7TUFBRSxDQUFFO01BQzFEdUMsT0FBTyxFQUFFLFNBQVRBLE9BQU9BLENBQUEsRUFBUTtRQUFFM0MsT0FBTyxDQUFDLE1BQU0sQ0FBQztRQUFFSSxhQUFhLENBQUMsSUFBSSxDQUFDO1FBQUVXLE9BQU8sQ0FBQyxDQUFDO01BQUU7SUFBRSxDQUNyRSxDQUFDO0VBRU47RUFFQSxJQUFNNkIsUUFBUSxHQUFHLDBGQUEwRjtFQUMzRyxJQUFNQyxDQUFDLEdBQUd0QyxNQUFNLENBQUNwRCxJQUFJLENBQUMsQ0FBQyxDQUFDMkYsV0FBVyxDQUFDLENBQUM7RUFDckMsSUFBTUMsUUFBUSxHQUFHeEQsU0FBUyxDQUFDaEksTUFBTSxDQUFDLFVBQUFnQixDQUFDO0lBQUEsT0FDakNBLENBQUMsQ0FBQ0ssSUFBSSxDQUFDa0ssV0FBVyxDQUFDLENBQUMsQ0FBQ0UsUUFBUSxDQUFDSCxDQUFDLENBQUMsSUFDaEMsQ0FBQ3RLLENBQUMsQ0FBQzBKLFdBQVcsSUFBSSxFQUFFLEVBQUVhLFdBQVcsQ0FBQyxDQUFDLENBQUNFLFFBQVEsQ0FBQ0gsQ0FBQyxDQUFDO0VBQUEsQ0FDakQsQ0FBQztFQUVELG9CQUNFaEYsS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRUMsUUFBUSxFQUFFLFVBQVU7TUFBRUMsT0FBTyxFQUFFLE1BQU07TUFBRUMsYUFBYSxFQUFFLFFBQVE7TUFBRUMsR0FBRyxFQUFFLEVBQUU7TUFBRUMsTUFBTSxFQUFFO0lBQU87RUFBRSxnQkFFdEd6RixLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFRSxPQUFPLEVBQUUsTUFBTTtNQUFFSSxVQUFVLEVBQUUsUUFBUTtNQUFFRixHQUFHLEVBQUU7SUFBRztFQUFFLGdCQUM3RHhGLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQUVPLElBQUksRUFBRTtJQUFFO0VBQUUsQ0FBRSxDQUFDLGVBQzNCM0YsS0FBQSxDQUFBMEUsYUFBQTtJQUNFa0IsSUFBSSxFQUFDLE1BQU07SUFDWHZPLEtBQUssRUFBRXFMLE1BQU87SUFDZG1ELFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFFclEsQ0FBQztNQUFBLE9BQUltTixTQUFTLENBQUNuTixDQUFDLENBQUNzUSxNQUFNLENBQUN6TyxLQUFLLENBQUM7SUFBQSxDQUFDO0lBQ3pDME8sV0FBVyxFQUFDLHdEQUFXO0lBQ3ZCWCxLQUFLLEVBQUU7TUFDTFksT0FBTyxFQUFFLFVBQVU7TUFBRUMsUUFBUSxFQUFFLEVBQUU7TUFDakNDLE1BQU0saUJBQUF4RyxNQUFBLENBQWlCcUIsR0FBRyxDQUFFO01BQUVvRixZQUFZLEVBQUUsQ0FBQztNQUM3Q0MsVUFBVSxFQUFFLFNBQVM7TUFBRUMsVUFBVSxFQUFFbkYsS0FBSztNQUFFb0YsS0FBSyxFQUFFdkYsR0FBRztNQUFFd0YsT0FBTyxFQUFFLE1BQU07TUFDckVDLEtBQUssRUFBRTtJQUNUO0VBQUUsQ0FDSCxDQUFDLGVBQ0Z4RyxLQUFBLENBQUEwRSxhQUFBLENBQUNwRCxHQUFHO0lBQUNtRixPQUFPO0lBQUNDLEdBQUc7SUFBQ0MsT0FBTyxFQUFFLFNBQVRBLE9BQU9BLENBQUE7TUFBQSxPQUFReEUsT0FBTyxDQUFDLFFBQVEsQ0FBQztJQUFBLENBQUM7SUFBQ3lFLFFBQVEsRUFBRTVEO0VBQVEsR0FBQyxpQ0FBVyxDQUM5RSxDQUFDLGVBRU5oRCxLQUFBLENBQUEwRSxhQUFBLENBQUNyRCxHQUFHO0lBQUMrRCxLQUFLLEVBQUU7TUFBRVksT0FBTyxFQUFFLENBQUM7TUFBRVYsT0FBTyxFQUFFLE1BQU07TUFBRUMsYUFBYSxFQUFFLFFBQVE7TUFBRUksSUFBSSxFQUFFLENBQUM7TUFBRWtCLFNBQVMsRUFBRTtJQUFFO0VBQUUsZ0JBQzFGN0csS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFDVkUsT0FBTyxFQUFFLE1BQU07TUFBRXdCLG1CQUFtQixFQUFFL0IsUUFBUTtNQUM5Q2dDLFlBQVksZUFBQXJILE1BQUEsQ0FBZXFCLEdBQUcsQ0FBRTtNQUFFaUYsT0FBTyxFQUFFLFdBQVc7TUFDdERLLFVBQVUsRUFBRWxGLE9BQU87TUFBRThFLFFBQVEsRUFBRSxFQUFFO01BQUVlLFVBQVUsRUFBRSxHQUFHO01BQUVDLFVBQVUsRUFBRTtJQUNsRTtFQUFFLGdCQUNBakgsS0FBQSxDQUFBMEUsYUFBQSxjQUFLLGNBQU8sQ0FBQyxlQUNiMUUsS0FBQSxDQUFBMEUsYUFBQSxjQUFLLGNBQU8sQ0FBQyxlQUNiMUUsS0FBQSxDQUFBMEUsYUFBQSxjQUFLLHVCQUFXLENBQUMsZUFDakIxRSxLQUFBLENBQUEwRSxhQUFBLGNBQUssMEJBQVMsQ0FBQyxlQUNmMUUsS0FBQSxDQUFBMEUsYUFBQSxjQUFLLG9CQUFRLENBQUMsZUFDZDFFLEtBQUEsQ0FBQTBFLGFBQUEsY0FBSyxjQUFPLENBQ1QsQ0FBQyxlQUVOMUUsS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRThCLFNBQVMsRUFBRSxNQUFNO01BQUV2QixJQUFJLEVBQUUsQ0FBQztNQUFFa0IsU0FBUyxFQUFFO0lBQUU7RUFBRSxHQUN0RC9FLE9BQU8sZ0JBQ045QixLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFWSxPQUFPLEVBQUUsV0FBVztNQUFFTSxLQUFLLEVBQUV0RixRQUFRO01BQUVpRixRQUFRLEVBQUU7SUFBRztFQUFFLEdBQUMsc0NBQVcsQ0FBQyxHQUMvRWYsUUFBUSxDQUFDbE8sTUFBTSxLQUFLLENBQUMsZ0JBQ3ZCZ0osS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRVksT0FBTyxFQUFFLFdBQVc7TUFBRU0sS0FBSyxFQUFFdEYsUUFBUTtNQUFFaUYsUUFBUSxFQUFFO0lBQUc7RUFBRSxHQUNqRXZFLFNBQVMsQ0FBQzFLLE1BQU0sS0FBSyxDQUFDLEdBQ25CLGdDQUFnQyxZQUFBMEksTUFBQSxDQUM1QmdELE1BQU0sdUhBQ1gsQ0FBQyxHQUVOd0MsUUFBUSxDQUFDMUksR0FBRyxDQUFDLFVBQUE5QixDQUFDLEVBQUk7SUFDaEIsSUFBTXlNLFFBQVEsR0FBR2xFLFVBQVUsS0FBS3ZJLENBQUMsQ0FBQzhJLEVBQUU7SUFDcEMsb0JBQ0V4RCxLQUFBLENBQUEwRSxhQUFBO01BQUtoSixHQUFHLEVBQUVoQixDQUFDLENBQUM4SSxFQUFHO01BQUM0QixLQUFLLEVBQUU7UUFDckJFLE9BQU8sRUFBRSxNQUFNO1FBQUV3QixtQkFBbUIsRUFBRS9CLFFBQVE7UUFDOUNpQixPQUFPLEVBQUUsV0FBVztRQUFFTixVQUFVLEVBQUUsUUFBUTtRQUMxQ1csVUFBVSxFQUFFYyxRQUFRLEdBQUcsU0FBUyxHQUFHLGFBQWE7UUFDaERKLFlBQVksZ0JBQUFySCxNQUFBLENBQWdCMEIsS0FBSztNQUNuQztJQUFFLGdCQUNBcEIsS0FBQSxDQUFBMEUsYUFBQSwyQkFBSzFFLEtBQUEsQ0FBQTBFLGFBQUEsWUFBSWhLLENBQUMsQ0FBQ0ssSUFBUSxDQUFNLENBQUMsZUFDMUJpRixLQUFBLENBQUEwRSxhQUFBO01BQUtVLEtBQUssRUFBRTtRQUFFa0IsS0FBSyxFQUFFNUwsQ0FBQyxDQUFDMEosV0FBVyxHQUFHckQsR0FBRyxHQUFHRTtNQUFTO0lBQUUsR0FBRXZHLENBQUMsQ0FBQzBKLFdBQVcsSUFBSSxHQUFTLENBQUMsZUFDbkZwRSxLQUFBLENBQUEwRSxhQUFBO01BQUtVLEtBQUssRUFBRTtRQUFFZ0IsVUFBVSxFQUFFO01BQVk7SUFBRSxHQUFFMUwsQ0FBQyxDQUFDME0sY0FBYyxDQUFDQyxPQUFPLENBQUMsQ0FBQyxDQUFPLENBQUMsZUFDNUVySCxLQUFBLENBQUEwRSxhQUFBO01BQUtVLEtBQUssRUFBRTtRQUFFZ0IsVUFBVSxFQUFFO01BQVk7SUFBRSxHQUFFMUwsQ0FBQyxDQUFDNE0saUJBQXVCLENBQUMsZUFDcEV0SCxLQUFBLENBQUEwRSxhQUFBO01BQUtVLEtBQUssRUFBRTtRQUFFZ0IsVUFBVSxFQUFFO01BQVk7SUFBRSxHQUFFMUwsQ0FBQyxDQUFDNk0sa0JBQXdCLENBQUMsZUFDckV2SCxLQUFBLENBQUEwRSxhQUFBLENBQUNuRCxVQUFVO01BQ1Q0RixRQUFRLEVBQUVBLFFBQVM7TUFDbkJLLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFBO1FBQUEsT0FBUWpFLFlBQVksQ0FBQzdJLENBQUMsQ0FBQztNQUFBLENBQUM7TUFDaEMrTSxNQUFNLEVBQUV6RSxPQUFPLEdBQUcsSUFBSSxHQUFHO1FBQUEsT0FBTXFCLFVBQVUsQ0FBQzNKLENBQUMsQ0FBQztNQUFBLENBQUM7TUFDN0NnTixNQUFNLEVBQUUsU0FBUkEsTUFBTUEsQ0FBQTtRQUFBLE9BQVEzRCxVQUFVLENBQUNySixDQUFDLENBQUM7TUFBQSxDQUFDO01BQzVCaU4sUUFBUSxFQUFFM0UsT0FBTyxHQUFHLElBQUksR0FBRztRQUFBLE9BQU1ELGdCQUFnQixDQUFDckksQ0FBQyxDQUFDO01BQUE7SUFBQyxDQUN0RCxDQUNFLENBQUM7RUFFVixDQUFDLENBRUEsQ0FDRixDQUFDLEVBQ0xvSSxhQUFhLGlCQUNaOUMsS0FBQSxDQUFBMEUsYUFBQSxDQUFDckUsTUFBTSxDQUFDdUgsZ0JBQWdCO0lBQ3RCckksT0FBTyxXQUFBRyxNQUFBLENBQU1vRCxhQUFhLENBQUMvSCxJQUFJLDJEQUFZO0lBQzNDOE0sS0FBSyxFQUFFLFNBQVBBLEtBQUtBLENBQUE7TUFBQSxPQUFRbkUsUUFBUSxDQUFDWixhQUFhLENBQUM7SUFBQSxDQUFDO0lBQ3JDZ0YsSUFBSSxFQUFFLFNBQU5BLElBQUlBLENBQUE7TUFBQSxPQUFRL0UsZ0JBQWdCLENBQUMsSUFBSSxDQUFDO0lBQUE7RUFBQyxDQUNwQyxDQUVBLENBQUM7QUFFVjs7QUFFQTtBQUNBO0FBQ0EsU0FBUzRCLGdCQUFnQkEsQ0FBQW9ELElBQUEsRUFBaUM7RUFBQSxJQUFBQyxhQUFBLEVBQUFDLG9CQUFBO0VBQUEsSUFBOUJyRCxPQUFPLEdBQUFtRCxJQUFBLENBQVBuRCxPQUFPO0lBQUVDLFFBQVEsR0FBQWtELElBQUEsQ0FBUmxELFFBQVE7SUFBRUMsT0FBTyxHQUFBaUQsSUFBQSxDQUFQakQsT0FBTztFQUNwRCxJQUFBb0QsT0FBQSxHQUFxQmxJLEtBQUs7SUFBbEJDLFFBQVEsR0FBQWlJLE9BQUEsQ0FBUmpJLFFBQVE7RUFDaEIsSUFBQWtJLFFBQUEsR0FBc0Y5SCxNQUFNO0lBQXBGVSxHQUFHLEdBQUFvSCxRQUFBLENBQUhwSCxHQUFHO0lBQUVDLFFBQVEsR0FBQW1ILFFBQUEsQ0FBUm5ILFFBQVE7SUFBRUMsUUFBUSxHQUFBa0gsUUFBQSxDQUFSbEgsUUFBUTtJQUFFQyxLQUFLLEdBQUFpSCxRQUFBLENBQUxqSCxLQUFLO0lBQUVDLE9BQU8sR0FBQWdILFFBQUEsQ0FBUGhILE9BQU87SUFBRUMsS0FBSyxHQUFBK0csUUFBQSxDQUFML0csS0FBSztJQUFFQyxHQUFHLEdBQUE4RyxRQUFBLENBQUg5RyxHQUFHO0lBQUVDLEdBQUcsR0FBQTZHLFFBQUEsQ0FBSDdHLEdBQUc7SUFBRThHLEVBQUUsR0FBQUQsUUFBQSxDQUFGQyxFQUFFO0lBQUVDLElBQUksR0FBQUYsUUFBQSxDQUFKRSxJQUFJO0lBQUVDLEtBQUssR0FBQUgsUUFBQSxDQUFMRyxLQUFLO0VBQ2pGLElBQU1DLE1BQU0sR0FBRyxDQUFDLENBQUMzRCxPQUFPO0VBRXhCLElBQU00RCxnQkFBZ0IsR0FBRzVELE9BQU8sR0FBR25ILFNBQVMsQ0FBQ21ILE9BQU8sQ0FBQyxHQUFHLElBQUk7RUFFNUQsSUFBQTZELFdBQUEsR0FBd0J4SSxRQUFRLEVBQUErSCxhQUFBLEdBQUNwRCxPQUFPLGFBQVBBLE9BQU8sdUJBQVBBLE9BQU8sQ0FBRTdKLElBQUksY0FBQWlOLGFBQUEsY0FBQUEsYUFBQSxHQUFJLEVBQUUsQ0FBQztJQUFBVSxXQUFBLEdBQUE1UCxjQUFBLENBQUEyUCxXQUFBO0lBQTlDMU4sSUFBSSxHQUFBMk4sV0FBQTtJQUFFQyxPQUFPLEdBQUFELFdBQUE7RUFDcEIsSUFBQUUsV0FBQSxHQUF3QjNJLFFBQVEsRUFBQWdJLG9CQUFBLEdBQUNyRCxPQUFPLGFBQVBBLE9BQU8sdUJBQVBBLE9BQU8sQ0FBRVIsV0FBVyxjQUFBNkQsb0JBQUEsY0FBQUEsb0JBQUEsR0FBSSxFQUFFLENBQUM7SUFBQVksV0FBQSxHQUFBL1AsY0FBQSxDQUFBOFAsV0FBQTtJQUFyREUsSUFBSSxHQUFBRCxXQUFBO0lBQUVFLE9BQU8sR0FBQUYsV0FBQTtFQUNwQixJQUFBRyxXQUFBLEdBQXdCL0ksUUFBUSxDQUFDO01BQUEsT0FDL0J1SSxnQkFBZ0IsR0FBR0EsZ0JBQWdCLENBQUNuTSxJQUFJLEdBQUcsQ0FBQztRQUFFSSxNQUFNLEVBQUUsQ0FBQztRQUFFRSxLQUFLLEVBQUUsQ0FBQztRQUFFRSxLQUFLLEVBQUUsQ0FBQztRQUFFTyxPQUFPLEVBQUUsQ0FBQztNQUFFLENBQUMsQ0FBQztJQUFBLEVBQUM7SUFBQTZMLFdBQUEsR0FBQW5RLGNBQUEsQ0FBQWtRLFdBQUE7SUFEdkYzTSxJQUFJLEdBQUE0TSxXQUFBO0lBQUVDLE9BQU8sR0FBQUQsV0FBQTtFQUVwQixJQUFBRSxXQUFBLEdBQThDbEosUUFBUSxDQUFDO01BQUEsT0FDckR1SSxnQkFBZ0IsR0FBR0EsZ0JBQWdCLENBQUNsTSxlQUFlLEdBQUdmLGVBQWUsQ0FBQ1YsS0FBSyxDQUFDLENBQUM7SUFBQSxFQUFDO0lBQUF1TyxXQUFBLEdBQUF0USxjQUFBLENBQUFxUSxXQUFBO0lBRHpFN00sZUFBZSxHQUFBOE0sV0FBQTtJQUFFQyxrQkFBa0IsR0FBQUQsV0FBQTtFQUUxQyxJQUFBRSxXQUFBLEdBQTRCckosUUFBUSxDQUFDLEVBQUUsQ0FBQztJQUFBc0osV0FBQSxHQUFBelEsY0FBQSxDQUFBd1EsV0FBQTtJQUFqQ2pLLE1BQU0sR0FBQWtLLFdBQUE7SUFBRUMsU0FBUyxHQUFBRCxXQUFBO0VBQ3hCLElBQUFFLFdBQUEsR0FBNEJ4SixRQUFRLENBQUMsS0FBSyxDQUFDO0lBQUF5SixXQUFBLEdBQUE1USxjQUFBLENBQUEyUSxXQUFBO0lBQXBDRSxNQUFNLEdBQUFELFdBQUE7SUFBRUUsU0FBUyxHQUFBRixXQUFBO0VBRXhCLElBQU1HLFFBQVEsR0FBRyxJQUFJL0wsR0FBRyxDQUFDdUIsTUFBTSxDQUFDM0YsTUFBTSxDQUFDLFVBQUFsRSxDQUFDO0lBQUEsT0FBSUEsQ0FBQyxDQUFDZ0ssTUFBTSxLQUFLc0ssU0FBUztFQUFBLEVBQUMsQ0FBQ3ROLEdBQUcsQ0FBQyxVQUFBaEgsQ0FBQztJQUFBLFVBQUFrSyxNQUFBLENBQU9sSyxDQUFDLENBQUNnSyxNQUFNLE9BQUFFLE1BQUEsQ0FBSWxLLENBQUMsQ0FBQ2lLLEtBQUssSUFBSSxFQUFFO0VBQUEsQ0FBRSxDQUFDLENBQUM7RUFDN0csSUFBTXNLLFNBQVMsR0FBRyxTQUFaQSxTQUFTQSxDQUFJdkssTUFBTSxFQUFFQyxLQUFLO0lBQUEsT0FBQTdGLGFBQUEsQ0FBQUEsYUFBQSxLQUMzQm9RLGdCQUFnQjtNQUNuQkMsV0FBVyxFQUFFSixRQUFRLENBQUNLLEdBQUcsSUFBQXhLLE1BQUEsQ0FBSUYsTUFBTSxPQUFBRSxNQUFBLENBQUlELEtBQUssQ0FBRSxDQUFDLEdBQUcsU0FBUyxHQUFHMkI7SUFBSztFQUFBLENBQ25FO0VBRUYsU0FBUytJLFNBQVNBLENBQUNDLEdBQUcsRUFBRUMsS0FBSyxFQUFFO0lBQzdCbkIsT0FBTyxDQUFDLFVBQUFvQixFQUFFO01BQUEsT0FBSUEsRUFBRSxDQUFDOU4sR0FBRyxDQUFDLFVBQUM5RyxDQUFDLEVBQUVNLENBQUM7UUFBQSxPQUFNQSxDQUFDLEtBQUtvVSxHQUFHLEdBQUF4USxhQUFBLENBQUFBLGFBQUEsS0FBUWxFLENBQUMsR0FBSzJVLEtBQUssSUFBSzNVLENBQUM7TUFBQSxDQUFDLENBQUM7SUFBQSxFQUFDO0VBQ3ZFO0VBRUEsU0FBUzZVLFlBQVlBLENBQUNILEdBQUcsRUFBRXJOLEVBQUUsRUFBRTtJQUM3Qm1NLE9BQU8sQ0FBQyxVQUFBb0IsRUFBRTtNQUFBLE9BQUlBLEVBQUUsQ0FBQzlOLEdBQUcsQ0FBQyxVQUFDOUcsQ0FBQyxFQUFFTSxDQUFDLEVBQUs7UUFDN0IsSUFBSUEsQ0FBQyxLQUFLb1UsR0FBRyxFQUFFLE9BQU8xVSxDQUFDO1FBQ3ZCLElBQU04VSxTQUFTLEdBQUcsQ0FBQzlVLENBQUMsQ0FBQzBILE9BQU8sQ0FBQ0wsRUFBRSxDQUFDO1FBQ2hDLElBQU1LLE9BQU8sR0FBQXhELGFBQUEsS0FBUWxFLENBQUMsQ0FBQzBILE9BQU8sQ0FBRTtRQUNoQyxJQUFJb04sU0FBUyxJQUFJaFAsaUJBQWlCLENBQUMySixRQUFRLENBQUNwSSxFQUFFLENBQUMsRUFBRTtVQUMvQztVQUNBdkIsaUJBQWlCLENBQUMzQixPQUFPLENBQUMsVUFBQTVELENBQUMsRUFBSTtZQUFFLElBQUlBLENBQUMsS0FBSzhHLEVBQUUsRUFBRUssT0FBTyxDQUFDbkgsQ0FBQyxDQUFDLEdBQUcsS0FBSztVQUFFLENBQUMsQ0FBQztRQUN2RTtRQUNBbUgsT0FBTyxDQUFDTCxFQUFFLENBQUMsR0FBR3lOLFNBQVM7UUFDdkIsT0FBQTVRLGFBQUEsQ0FBQUEsYUFBQSxLQUFZbEUsQ0FBQztVQUFFMEgsT0FBTyxFQUFQQTtRQUFPO01BQ3hCLENBQUMsQ0FBQztJQUFBLEVBQUM7RUFDTDtFQUVBLFNBQVNxTixjQUFjQSxDQUFDTCxHQUFHLEVBQUU7SUFDM0JsQixPQUFPLENBQUMsVUFBQW9CLEVBQUUsRUFBSTtNQUNaLElBQU1JLElBQUksR0FBR0osRUFBRSxDQUFDRixHQUFHLENBQUM7TUFDcEIsSUFBTU8sTUFBTSxHQUFHO1FBQUVsTyxNQUFNLEVBQUVSLE1BQU0sQ0FBQ3lPLElBQUksQ0FBQ2pPLE1BQU0sR0FBRyxHQUFHLENBQUM7UUFBRUUsS0FBSyxFQUFFK04sSUFBSSxDQUFDL04sS0FBSztRQUFFRSxLQUFLLEVBQUU2TixJQUFJLENBQUM3TixLQUFLO1FBQUVPLE9BQU8sRUFBQXhELGFBQUEsS0FBTzhRLElBQUksQ0FBQ3ROLE9BQU87TUFBRyxDQUFDO01BQ3hILElBQU13TixJQUFJLEdBQUdOLEVBQUUsQ0FBQ3pQLEtBQUssQ0FBQyxDQUFDO01BQ3ZCK1AsSUFBSSxDQUFDQyxNQUFNLENBQUNULEdBQUcsR0FBRyxDQUFDLEVBQUUsQ0FBQyxFQUFFTyxNQUFNLENBQUM7TUFDL0IsT0FBT0MsSUFBSTtJQUNiLENBQUMsQ0FBQztFQUNKO0VBRUEsU0FBU0UsU0FBU0EsQ0FBQ1YsR0FBRyxFQUFFO0lBQ3RCbEIsT0FBTyxDQUFDLFVBQUFvQixFQUFFO01BQUEsT0FBS0EsRUFBRSxDQUFDdFQsTUFBTSxJQUFJLENBQUMsR0FBR3NULEVBQUUsR0FBR0EsRUFBRSxDQUFDNVEsTUFBTSxDQUFDLFVBQUNxUixDQUFDLEVBQUUvVSxDQUFDO1FBQUEsT0FBS0EsQ0FBQyxLQUFLb1UsR0FBRztNQUFBLEVBQUM7SUFBQSxDQUFDLENBQUM7RUFDdkU7RUFBQyxTQUVjWSxVQUFVQSxDQUFBO0lBQUEsT0FBQUMsV0FBQSxDQUFBdFMsS0FBQSxPQUFBRCxTQUFBO0VBQUE7RUFBQSxTQUFBdVMsWUFBQTtJQUFBQSxXQUFBLEdBQUF4UyxpQkFBQSxjQUFBYixZQUFBLEdBQUFFLENBQUEsQ0FBekIsU0FBQW9ULFNBQUE7TUFBQSxJQUFBQyxpQkFBQSxFQUFBQyxJQUFBLEVBQUFDLFVBQUEsRUFBQTlPLFlBQUEsRUFBQU8sYUFBQSxFQUFBd08sT0FBQSxFQUFBNVYsQ0FBQSxFQUFBNlYsRUFBQTtNQUFBLE9BQUEzVCxZQUFBLEdBQUFDLENBQUEsV0FBQTJULFNBQUE7UUFBQSxrQkFBQUEsU0FBQSxDQUFBNVYsQ0FBQTtVQUFBO1lBQUF1VixpQkFBQSxHQUMyQi9MLGdCQUFnQixDQUFDckUsSUFBSSxFQUFFc0IsSUFBSSxDQUFDLEVBQXJDK08sSUFBSSxHQUFBRCxpQkFBQSxDQUFaOUwsTUFBTTtZQUNkbUssU0FBUyxDQUFDNEIsSUFBSSxDQUFDO1lBQUMsTUFDWkEsSUFBSSxDQUFDcFUsTUFBTSxHQUFHLENBQUM7Y0FBQXdVLFNBQUEsQ0FBQTVWLENBQUE7Y0FBQTtZQUFBO1lBQUl5SyxNQUFNLENBQUNvRCxTQUFTLENBQUMySCxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM3TCxPQUFPLEVBQUUsT0FBTyxDQUFDO1lBQUMsT0FBQWlNLFNBQUEsQ0FBQTNVLENBQUE7VUFBQTtZQUFBd1UsVUFBQSxHQUUxQmpQLFNBQVMsQ0FBQ0MsSUFBSSxFQUFFQyxlQUFlLENBQUMsRUFBaEVDLFlBQVksR0FBQThPLFVBQUEsQ0FBWjlPLFlBQVksRUFBRU8sYUFBYSxHQUFBdU8sVUFBQSxDQUFidk8sYUFBYTtZQUM3QndPLE9BQU8sR0FBRztjQUFFdlEsSUFBSSxFQUFFQSxJQUFJLENBQUN1RSxJQUFJLENBQUMsQ0FBQztjQUFFOEUsV0FBVyxFQUFFMEUsSUFBSTtjQUFFdk0sWUFBWSxFQUFaQSxZQUFZO2NBQUVPLGFBQWEsRUFBYkE7WUFBYyxDQUFDO1lBQ3JGOE0sU0FBUyxDQUFDLElBQUksQ0FBQztZQUFDLEtBQ05yQixNQUFNO2NBQUFpRCxTQUFBLENBQUE1VixDQUFBO2NBQUE7WUFBQTtZQUFBNFYsU0FBQSxDQUFBNVYsQ0FBQTtZQUFBLE9BQ055SyxNQUFNLENBQUNFLFFBQVEsQ0FBQyxLQUFLLHVCQUFBYixNQUFBLENBQXVCa0YsT0FBTyxDQUFDcEIsRUFBRSxHQUFJOEgsT0FBTyxDQUFDO1VBQUE7WUFBQUMsRUFBQSxHQUFBQyxTQUFBLENBQUE1VSxDQUFBO1lBQUE0VSxTQUFBLENBQUE1VixDQUFBO1lBQUE7VUFBQTtZQUFBNFYsU0FBQSxDQUFBNVYsQ0FBQTtZQUFBLE9BQ2xFeUssTUFBTSxDQUFDRSxRQUFRLENBQUMsTUFBTSxFQUFFLG9CQUFvQixFQUFFK0ssT0FBTyxDQUFDO1VBQUE7WUFBQUMsRUFBQSxHQUFBQyxTQUFBLENBQUE1VSxDQUFBO1VBQUE7WUFGMURsQixDQUFDLEdBQUE2VixFQUFBO1lBR1AzQixTQUFTLENBQUMsS0FBSyxDQUFDO1lBQ2hCLElBQUlsVSxDQUFDLEVBQUU7Y0FDTDJLLE1BQU0sQ0FBQ29ELFNBQVMsVUFBQS9ELE1BQUEsQ0FBS2hLLENBQUMsQ0FBQ3FGLElBQUksa0JBQUEyRSxNQUFBLENBQUs2SSxNQUFNLEdBQUcsSUFBSSxHQUFHLElBQUksK0JBQVEsU0FBUyxDQUFDO2NBQ3RFekQsT0FBTyxDQUFDLENBQUM7WUFDWDtVQUFDO1lBQUEsT0FBQTBHLFNBQUEsQ0FBQTNVLENBQUE7UUFBQTtNQUFBLEdBQUFxVSxRQUFBO0lBQUEsQ0FDRjtJQUFBLE9BQUFELFdBQUEsQ0FBQXRTLEtBQUEsT0FBQUQsU0FBQTtFQUFBO0VBRUQsSUFBTStTLGFBQWEsR0FBR3BQLElBQUksQ0FBQ3JGLE1BQU0sR0FBR3FGLElBQUksQ0FBQ0EsSUFBSSxDQUFDckYsTUFBTSxHQUFHLENBQUMsQ0FBQyxDQUFDeUYsTUFBTSxHQUFHLENBQUM7RUFDcEUsSUFBTWlQLFNBQVMsR0FBR2pOLGdCQUFnQixDQUFDcEMsSUFBSSxFQUFFQyxlQUFlLENBQUM7RUFDekQsSUFBTXFQLGFBQWEsR0FBRzdNLG9CQUFvQixDQUFDekMsSUFBSSxDQUFDO0VBQ2hELElBQU0wSSxRQUFRLHFCQUFBckYsTUFBQSxDQUFxQnBELGVBQWUsQ0FBQ0UsR0FBRyxDQUFDO0lBQUEsT0FBTSxNQUFNO0VBQUEsRUFBQyxDQUFDb1AsSUFBSSxDQUFDLEdBQUcsQ0FBQyxTQUFNO0VBRXBGLG9CQUNFNUwsS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRUUsT0FBTyxFQUFFLE1BQU07TUFBRUMsYUFBYSxFQUFFLFFBQVE7TUFBRUMsR0FBRyxFQUFFLEVBQUU7TUFBRUMsTUFBTSxFQUFFO0lBQU87RUFBRSxnQkFFaEZ6RixLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFRSxPQUFPLEVBQUUsTUFBTTtNQUFFSSxVQUFVLEVBQUUsUUFBUTtNQUFFRixHQUFHLEVBQUU7SUFBRztFQUFFLGdCQUM3RHhGLEtBQUEsQ0FBQTBFLGFBQUEsQ0FBQ3BELEdBQUc7SUFBQ3FGLE9BQU8sRUFBRTlCO0VBQVMsR0FBQyx1Q0FBWSxDQUFDLGVBQ3JDN0UsS0FBQSxDQUFBMEUsYUFBQSxDQUFDMEQsRUFBRSxRQUNBRyxNQUFNLEdBQUcsVUFBVSxHQUFHLFlBQ3JCLENBQ0QsQ0FBQyxlQUdOdkksS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRU8sSUFBSSxFQUFFLENBQUM7TUFBRWtCLFNBQVMsRUFBRSxDQUFDO01BQUVLLFNBQVMsRUFBRTtJQUFPO0VBQUUsZ0JBQ3pEbEgsS0FBQSxDQUFBMEUsYUFBQSxDQUFDckQsR0FBRztJQUFDK0QsS0FBSyxFQUFFO01BQUVZLE9BQU8sRUFBRTtJQUFHO0VBQUUsZ0JBQzFCaEcsS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRUUsT0FBTyxFQUFFLE1BQU07TUFBRUUsR0FBRyxFQUFFLEVBQUU7TUFBRXFHLFFBQVEsRUFBRTtJQUFPO0VBQUUsZ0JBQ3pEN0wsS0FBQSxDQUFBMEUsYUFBQSxDQUFDNEQsS0FBSztJQUFDd0QsS0FBSyxFQUFDLGNBQUk7SUFBQ3pVLEtBQUssRUFBRTBELElBQUs7SUFBQzhLLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFFalAsQ0FBQztNQUFBLE9BQUkrUixPQUFPLENBQUMvUixDQUFDLENBQUM7SUFBQSxDQUFDO0lBQUM0UCxLQUFLLEVBQUU7RUFBSSxDQUFFLENBQUMsZUFDeEV4RyxLQUFBLENBQUEwRSxhQUFBLENBQUM0RCxLQUFLO0lBQUN3RCxLQUFLLEVBQUMsY0FBSTtJQUFDelUsS0FBSyxFQUFFeVIsSUFBSztJQUFDakQsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUVqUCxDQUFDO01BQUEsT0FBSW1TLE9BQU8sQ0FBQ25TLENBQUMsQ0FBQztJQUFBLENBQUM7SUFBQzRQLEtBQUssRUFBRTtFQUFJLENBQUUsQ0FDcEUsQ0FDRixDQUFDLGVBRU54RyxLQUFBLENBQUEwRSxhQUFBLENBQUNyRCxHQUFHO0lBQUMrRCxLQUFLLEVBQUU7TUFBRVksT0FBTyxFQUFFLEVBQUU7TUFBRStGLFNBQVMsRUFBRTtJQUFHO0VBQUUsZ0JBQ3pDL0wsS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRUUsT0FBTyxFQUFFLE1BQU07TUFBRTBHLGNBQWMsRUFBRSxlQUFlO01BQUV0RyxVQUFVLEVBQUUsUUFBUTtNQUFFdUcsWUFBWSxFQUFFO0lBQUc7RUFBRSxnQkFDdkdqTSxLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFYSxRQUFRLEVBQUUsRUFBRTtNQUFFSyxLQUFLLEVBQUV0RjtJQUFTO0VBQUUsR0FBQyw0Q0FBTyxFQUFDM0UsSUFBSSxDQUFDckYsTUFBTSxFQUFDLCtCQUFTLEVBQUN5VSxhQUFhLENBQUNwRSxPQUFPLENBQUMsQ0FBQyxDQUFDLEVBQUMsU0FBTyxDQUMxRyxDQUFDLGVBRU5ySCxLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFOEcsU0FBUyxFQUFFO0lBQU87RUFBRSxnQkFDaENsTSxLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFK0csUUFBUSxFQUFFO0lBQWM7RUFBRSxnQkFDdENuTSxLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUNWRSxPQUFPLEVBQUUsTUFBTTtNQUFFd0IsbUJBQW1CLEVBQUUvQixRQUFRO01BQUVTLEdBQUcsRUFBRSxDQUFDO01BQ3REdUIsWUFBWSxlQUFBckgsTUFBQSxDQUFlcUIsR0FBRyxDQUFFO01BQUVpRixPQUFPLEVBQUUsYUFBYTtNQUFFQyxRQUFRLEVBQUUsRUFBRTtNQUN0RWUsVUFBVSxFQUFFLEdBQUc7TUFBRVYsS0FBSyxFQUFFdEY7SUFDMUI7RUFBRSxnQkFDQWhCLEtBQUEsQ0FBQTBFLGFBQUEsY0FBSyxpQkFBVSxDQUFDLGVBQUExRSxLQUFBLENBQUEwRSxhQUFBLGNBQUssUUFBVyxDQUFDLGVBQUExRSxLQUFBLENBQUEwRSxhQUFBLGNBQUssUUFBVyxDQUFDLEVBQ2pEcEksZUFBZSxDQUFDRSxHQUFHLENBQUMsVUFBQU8sRUFBRTtJQUFBLG9CQUNyQmlELEtBQUEsQ0FBQTBFLGFBQUE7TUFBS2hKLEdBQUcsRUFBRXFCLEVBQUc7TUFBQ3FJLEtBQUssRUFBRTtRQUFFRSxPQUFPLEVBQUUsTUFBTTtRQUFFSSxVQUFVLEVBQUUsUUFBUTtRQUFFc0csY0FBYyxFQUFFLGVBQWU7UUFBRXhHLEdBQUcsRUFBRTtNQUFFO0lBQUUsZ0JBQ3RHeEYsS0FBQSxDQUFBMEUsYUFBQSxlQUFPakosV0FBVyxDQUFDc0IsRUFBRSxDQUFRLENBQzFCLENBQUM7RUFBQSxDQUNQLENBQUMsZUFDRmlELEtBQUEsQ0FBQTBFLGFBQUEsY0FBSyxjQUFPLENBQ1QsQ0FBQyxFQUVMckksSUFBSSxDQUFDRyxHQUFHLENBQUMsVUFBQzlHLENBQUMsRUFBRTBVLEdBQUc7SUFBQSxvQkFDZnBLLEtBQUEsQ0FBQTBFLGFBQUE7TUFBS2hKLEdBQUcsRUFBRTBPLEdBQUk7TUFBQ2hGLEtBQUssRUFBRTtRQUNwQkUsT0FBTyxFQUFFLE1BQU07UUFBRXdCLG1CQUFtQixFQUFFL0IsUUFBUTtRQUFFUyxHQUFHLEVBQUUsQ0FBQztRQUN0RFEsT0FBTyxFQUFFLFNBQVM7UUFBRWUsWUFBWSxnQkFBQXJILE1BQUEsQ0FBZ0IwQixLQUFLLENBQUU7UUFBRXNFLFVBQVUsRUFBRTtNQUN2RTtJQUFFLGdCQUNBMUYsS0FBQSxDQUFBMEUsYUFBQTtNQUFPa0IsSUFBSSxFQUFDLFFBQVE7TUFBQ3dHLEdBQUcsRUFBQyxHQUFHO01BQUNDLElBQUksRUFBQyxLQUFLO01BQUNoVixLQUFLLEVBQUUzQixDQUFDLENBQUMrRyxNQUFPO01BQ2pEb0osUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUVyUSxDQUFDO1FBQUEsT0FBSTJVLFNBQVMsQ0FBQ0MsR0FBRyxFQUFFO1VBQUUzTixNQUFNLEVBQUVuQyxNQUFNLENBQUM5RSxDQUFDLENBQUNzUSxNQUFNLENBQUN6TyxLQUFLO1FBQUUsQ0FBQyxDQUFDO01BQUEsQ0FBQztNQUNsRStOLEtBQUssRUFBRTJFLFNBQVMsQ0FBQ0ssR0FBRyxFQUFFLFFBQVE7SUFBRSxDQUFFLENBQUMsZUFDMUNwSyxLQUFBLENBQUEwRSxhQUFBO01BQU9rQixJQUFJLEVBQUMsUUFBUTtNQUFDd0csR0FBRyxFQUFDLEdBQUc7TUFBQ0UsR0FBRyxFQUFDLEtBQUs7TUFBQ0QsSUFBSSxFQUFDLEdBQUc7TUFBQ2hWLEtBQUssRUFBRTNCLENBQUMsQ0FBQ2lILEtBQU07TUFDeERrSixRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBRXJRLENBQUM7UUFBQSxPQUFJMlUsU0FBUyxDQUFDQyxHQUFHLEVBQUU7VUFBRXpOLEtBQUssRUFBRXJDLE1BQU0sQ0FBQzlFLENBQUMsQ0FBQ3NRLE1BQU0sQ0FBQ3pPLEtBQUs7UUFBRSxDQUFDLENBQUM7TUFBQSxDQUFDO01BQ2pFK04sS0FBSyxFQUFFMkUsU0FBUyxDQUFDSyxHQUFHLEVBQUUsT0FBTztJQUFFLENBQUUsQ0FBQyxlQUN6Q3BLLEtBQUEsQ0FBQTBFLGFBQUE7TUFBT2tCLElBQUksRUFBQyxRQUFRO01BQUN3RyxHQUFHLEVBQUMsR0FBRztNQUFDRSxHQUFHLEVBQUMsS0FBSztNQUFDRCxJQUFJLEVBQUMsR0FBRztNQUFDaFYsS0FBSyxFQUFFM0IsQ0FBQyxDQUFDbUgsS0FBTTtNQUN4RGdKLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFFclEsQ0FBQztRQUFBLE9BQUkyVSxTQUFTLENBQUNDLEdBQUcsRUFBRTtVQUFFdk4sS0FBSyxFQUFFdkMsTUFBTSxDQUFDOUUsQ0FBQyxDQUFDc1EsTUFBTSxDQUFDek8sS0FBSztRQUFFLENBQUMsQ0FBQztNQUFBLENBQUM7TUFDakUrTixLQUFLLEVBQUUyRSxTQUFTLENBQUNLLEdBQUcsRUFBRSxPQUFPO0lBQUUsQ0FBRSxDQUFDLEVBQ3hDOU4sZUFBZSxDQUFDRSxHQUFHLENBQUMsVUFBQU8sRUFBRSxFQUFJO01BQ3pCLElBQU1JLEVBQUUsR0FBRyxDQUFDLENBQUN6SCxDQUFDLENBQUMwSCxPQUFPLENBQUNMLEVBQUUsQ0FBQztNQUMxQixvQkFDRWlELEtBQUEsQ0FBQTBFLGFBQUE7UUFBS2hKLEdBQUcsRUFBRXFCLEVBQUc7UUFBQzRKLE9BQU8sRUFBRSxTQUFUQSxPQUFPQSxDQUFBO1VBQUEsT0FBUTRELFlBQVksQ0FBQ0gsR0FBRyxFQUFFck4sRUFBRSxDQUFDO1FBQUEsQ0FBQztRQUFDcUksS0FBSyxFQUFFO1VBQ3pEbUgsTUFBTSxFQUFFLFNBQVM7VUFBRUMsU0FBUyxFQUFFLFFBQVE7VUFBRXhHLE9BQU8sRUFBRSxTQUFTO1VBQUVHLFlBQVksRUFBRSxDQUFDO1VBQzNFc0csVUFBVSxFQUFFLE1BQU07VUFBRXhHLFFBQVEsRUFBRSxFQUFFO1VBQUVlLFVBQVUsRUFBRTdKLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRztVQUM1RGtKLFVBQVUsRUFBRWxKLEVBQUUsR0FBRyx1QkFBdUIsR0FBRyxhQUFhO1VBQ3hEK0ksTUFBTSxlQUFBeEcsTUFBQSxDQUFldkMsRUFBRSxHQUFHLFNBQVMsR0FBRyxhQUFhLENBQUU7VUFDckRtSixLQUFLLEVBQUVuSixFQUFFLEdBQUcsU0FBUyxHQUFHOEQ7UUFDMUI7TUFBRSxHQUFFOUQsRUFBRSxHQUFHLE1BQU0sR0FBRyxHQUFTLENBQUM7SUFFaEMsQ0FBQyxDQUFDLGVBQ0Y2QyxLQUFBLENBQUEwRSxhQUFBO01BQUtVLEtBQUssRUFBRTtRQUFFRSxPQUFPLEVBQUUsTUFBTTtRQUFFRSxHQUFHLEVBQUU7TUFBRTtJQUFFLGdCQUN0Q3hGLEtBQUEsQ0FBQTBFLGFBQUEsQ0FBQ3BELEdBQUc7TUFBQ3FGLE9BQU8sRUFBRSxTQUFUQSxPQUFPQSxDQUFBO1FBQUEsT0FBUThELGNBQWMsQ0FBQ0wsR0FBRyxDQUFDO01BQUEsQ0FBQztNQUFDaEYsS0FBSyxFQUFFO1FBQUVZLE9BQU8sRUFBRTtNQUFXO0lBQUUsR0FBQyxRQUFNLENBQUMsZUFDaEZoRyxLQUFBLENBQUEwRSxhQUFBLENBQUNwRCxHQUFHO01BQUNvTCxNQUFNO01BQUM5RixRQUFRLEVBQUV2SyxJQUFJLENBQUNyRixNQUFNLElBQUksQ0FBRTtNQUFDMlAsT0FBTyxFQUFFLFNBQVRBLE9BQU9BLENBQUE7UUFBQSxPQUFRbUUsU0FBUyxDQUFDVixHQUFHLENBQUM7TUFBQSxDQUFDO01BQUNoRixLQUFLLEVBQUU7UUFBRVksT0FBTyxFQUFFO01BQVc7SUFBRSxHQUFDLFFBQU0sQ0FDMUcsQ0FDRixDQUFDO0VBQUEsQ0FDUCxDQUNFLENBQ0YsQ0FDRixDQUFDLGVBRU5oRyxLQUFBLENBQUEwRSxhQUFBLENBQUNyRCxHQUFHO0lBQUMrRCxLQUFLLEVBQUU7TUFBRVksT0FBTyxFQUFFLEVBQUU7TUFBRStGLFNBQVMsRUFBRTtJQUFHO0VBQUUsZ0JBQ3pDL0wsS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRWEsUUFBUSxFQUFFLEVBQUU7TUFBRUssS0FBSyxFQUFFdEYsUUFBUTtNQUFFaUwsWUFBWSxFQUFFO0lBQUc7RUFBRSxHQUFDLGtHQUFxQixDQUFDLEVBQ3RGLENBQUM7SUFBRXZRLEdBQUcsRUFBRSxPQUFPO0lBQUVvUSxLQUFLLEVBQUUsS0FBSztJQUFFeEYsS0FBSyxFQUFFO0VBQVUsQ0FBQyxFQUFFO0lBQUU1SyxHQUFHLEVBQUUsT0FBTztJQUFFb1EsS0FBSyxFQUFFLEtBQUs7SUFBRXhGLEtBQUssRUFBRTtFQUFVLENBQUMsQ0FBQyxDQUFDOUosR0FBRyxDQUFDLFVBQUFtUSxLQUFBLEVBQTJCO0lBQUEsSUFBeEJqUixHQUFHLEdBQUFpUixLQUFBLENBQUhqUixHQUFHO01BQUVvUSxLQUFLLEdBQUFhLEtBQUEsQ0FBTGIsS0FBSztNQUFFeEYsS0FBSyxHQUFBcUcsS0FBQSxDQUFMckcsS0FBSztJQUM1SCxJQUFNc0csSUFBSSxHQUFHMVEsSUFBSSxDQUFDb1EsR0FBRyxDQUFDYixhQUFhLEVBQUUsS0FBSyxDQUFDO0lBQzNDLElBQU1vQixRQUFRLE1BQUFuTixNQUFBLENBQU1oRSxHQUFHLFVBQU87TUFBRW9SLE1BQU0sTUFBQXBOLE1BQUEsQ0FBTWhFLEdBQUcsUUFBSztJQUNwRCxvQkFDRXNFLEtBQUEsQ0FBQTBFLGFBQUE7TUFBS2hKLEdBQUcsRUFBRUEsR0FBSTtNQUFDMEosS0FBSyxFQUFFO1FBQUVFLE9BQU8sRUFBRSxNQUFNO1FBQUVJLFVBQVUsRUFBRSxRQUFRO1FBQUVGLEdBQUcsRUFBRSxFQUFFO1FBQUV5RyxZQUFZLEVBQUU7TUFBRTtJQUFFLGdCQUN4RmpNLEtBQUEsQ0FBQTBFLGFBQUE7TUFBS1UsS0FBSyxFQUFFO1FBQUVvQixLQUFLLEVBQUUsRUFBRTtRQUFFUCxRQUFRLEVBQUUsRUFBRTtRQUFFSyxLQUFLLEVBQUV0RixRQUFRO1FBQUVpRyxVQUFVLEVBQUU7TUFBRTtJQUFFLEdBQUU2RSxLQUFXLENBQUMsZUFDdEY5TCxLQUFBLENBQUEwRSxhQUFBO01BQUtVLEtBQUssRUFBRTtRQUFFQyxRQUFRLEVBQUUsVUFBVTtRQUFFTSxJQUFJLEVBQUUsQ0FBQztRQUFFRixNQUFNLEVBQUUsRUFBRTtRQUFFWSxVQUFVLEVBQUVuRixLQUFLO1FBQUVnRixNQUFNLGVBQUF4RyxNQUFBLENBQWUwQixLQUFLLENBQUU7UUFBRStFLFlBQVksRUFBRTtNQUFFO0lBQUUsR0FDekh3RixhQUFhLENBQUNuUCxHQUFHLENBQUMsVUFBQ3VRLEdBQUcsRUFBRS9XLENBQUMsRUFBSztNQUM3QixJQUFNZ1gsSUFBSSxHQUFJRCxHQUFHLENBQUM1UixLQUFLLEdBQUd5UixJQUFJLEdBQUksR0FBRztNQUNyQyxJQUFNcEcsS0FBSyxHQUFJLENBQUN1RyxHQUFHLENBQUN4TyxHQUFHLEdBQUd3TyxHQUFHLENBQUM1UixLQUFLLElBQUl5UixJQUFJLEdBQUksR0FBRztNQUNsRCxJQUFNSyxPQUFPLEdBQUcvUSxJQUFJLENBQUNvUSxHQUFHLENBQUMsQ0FBQyxFQUFFcFEsSUFBSSxDQUFDa1EsR0FBRyxDQUFDLENBQUMsRUFBRVcsR0FBRyxDQUFDRixRQUFRLENBQUMsR0FBRyxHQUFHLENBQUMsQ0FBQztNQUM3RCxJQUFNSyxLQUFLLEdBQUdoUixJQUFJLENBQUNvUSxHQUFHLENBQUMsQ0FBQyxFQUFFcFEsSUFBSSxDQUFDa1EsR0FBRyxDQUFDLENBQUMsRUFBRVcsR0FBRyxDQUFDRCxNQUFNLENBQUMsR0FBRyxHQUFHLENBQUMsQ0FBQztNQUN6RCxvQkFDRTlNLEtBQUEsQ0FBQTBFLGFBQUE7UUFBS2hKLEdBQUcsRUFBRTFGLENBQUU7UUFBQ21YLEtBQUssS0FBQXpOLE1BQUEsQ0FBS3FOLEdBQUcsQ0FBQzVSLEtBQUssQ0FBQ2tNLE9BQU8sQ0FBQyxDQUFDLENBQUMsU0FBQTNILE1BQUEsQ0FBTXFOLEdBQUcsQ0FBQ0YsUUFBUSxDQUFDLENBQUN4RixPQUFPLENBQUMsQ0FBQyxDQUFDLGVBQUEzSCxNQUFBLENBQU9xTixHQUFHLENBQUN4TyxHQUFHLENBQUM4SSxPQUFPLENBQUMsQ0FBQyxDQUFDLFNBQUEzSCxNQUFBLENBQU1xTixHQUFHLENBQUNELE1BQU0sQ0FBQyxDQUFDekYsT0FBTyxDQUFDLENBQUMsQ0FBQyxNQUFJO1FBQUNqQyxLQUFLLEVBQUU7VUFDeElDLFFBQVEsRUFBRSxVQUFVO1VBQUUySCxJQUFJLEtBQUF0TixNQUFBLENBQUtzTixJQUFJLE1BQUc7VUFBRXhHLEtBQUssS0FBQTlHLE1BQUEsQ0FBS3hELElBQUksQ0FBQ29RLEdBQUcsQ0FBQzlGLEtBQUssRUFBRSxHQUFHLENBQUMsTUFBRztVQUFFNEcsR0FBRyxFQUFFLENBQUM7VUFBRUMsTUFBTSxFQUFFLENBQUM7VUFDNUZoSCxVQUFVLCtCQUFBM0csTUFBQSxDQUErQjRHLEtBQUssRUFBQTVHLE1BQUEsQ0FBR3hELElBQUksQ0FBQ0MsS0FBSyxDQUFDOFEsT0FBTyxHQUFHLEdBQUcsQ0FBQyxDQUFDclMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxDQUFDMFMsUUFBUSxDQUFDLENBQUMsRUFBRSxHQUFHLENBQUMsUUFBQTVOLE1BQUEsQ0FBSzRHLEtBQUssRUFBQTVHLE1BQUEsQ0FBR3hELElBQUksQ0FBQ0MsS0FBSyxDQUFDK1EsS0FBSyxHQUFHLEdBQUcsQ0FBQyxDQUFDdFMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxDQUFDMFMsUUFBUSxDQUFDLENBQUMsRUFBRSxHQUFHLENBQUM7UUFDNUs7TUFBRSxDQUFFLENBQUM7SUFFVCxDQUFDLENBQ0UsQ0FBQyxlQUNOdE4sS0FBQSxDQUFBMEUsYUFBQTtNQUFLVSxLQUFLLEVBQUU7UUFBRW9CLEtBQUssRUFBRSxHQUFHO1FBQUVQLFFBQVEsRUFBRSxFQUFFO1FBQUVLLEtBQUssRUFBRXRGLFFBQVE7UUFBRWlHLFVBQVUsRUFBRTtNQUFFO0lBQUUsR0FDdEU1SyxJQUFJLENBQUNyRixNQUFNLE1BQUEwSSxNQUFBLENBQU14RCxJQUFJLENBQUNrUSxHQUFHLENBQUF6VCxLQUFBLENBQVJ1RCxJQUFJLEVBQUFxUixrQkFBQSxDQUFRbFIsSUFBSSxDQUFDRyxHQUFHLENBQUMsVUFBQTlHLENBQUM7TUFBQSxPQUFJQSxDQUFDLENBQUNnRyxHQUFHLENBQUM7SUFBQSxFQUFDLEVBQUMsQ0FBQzJMLE9BQU8sQ0FBQyxDQUFDLENBQUMsWUFBQTNILE1BQUEsQ0FBSXhELElBQUksQ0FBQ29RLEdBQUcsQ0FBQTNULEtBQUEsQ0FBUnVELElBQUksRUFBQXFSLGtCQUFBLENBQVFsUixJQUFJLENBQUNHLEdBQUcsQ0FBQyxVQUFBOUcsQ0FBQztNQUFBLE9BQUlBLENBQUMsQ0FBQ2dHLEdBQUcsQ0FBQztJQUFBLEVBQUMsRUFBQyxDQUFDMkwsT0FBTyxDQUFDLENBQUMsQ0FBQyxTQUFNLEdBQ25ILENBQ0YsQ0FBQztFQUVWLENBQUMsQ0FBQyxFQUNEL0ssZUFBZSxDQUFDRSxHQUFHLENBQUMsVUFBQU8sRUFBRSxFQUFJO0lBQ3pCLElBQU15USxXQUFXLEdBQUc5QixTQUFTLENBQUNoUyxNQUFNLENBQUMsVUFBQStULEVBQUU7TUFBQSxPQUFJQSxFQUFFLENBQUM1TyxPQUFPLEtBQUs5QixFQUFFO0lBQUEsRUFBQztJQUM3RCxJQUFNNlAsSUFBSSxHQUFHMVEsSUFBSSxDQUFDb1EsR0FBRyxDQUFDYixhQUFhLEVBQUUsS0FBSyxDQUFDO0lBQzNDLG9CQUNFekwsS0FBQSxDQUFBMEUsYUFBQTtNQUFLaEosR0FBRyxFQUFFcUIsRUFBRztNQUFDcUksS0FBSyxFQUFFO1FBQUVFLE9BQU8sRUFBRSxNQUFNO1FBQUVJLFVBQVUsRUFBRSxRQUFRO1FBQUVGLEdBQUcsRUFBRSxFQUFFO1FBQUV5RyxZQUFZLEVBQUU7TUFBRTtJQUFFLGdCQUN2RmpNLEtBQUEsQ0FBQTBFLGFBQUE7TUFBS1UsS0FBSyxFQUFFO1FBQUVvQixLQUFLLEVBQUUsRUFBRTtRQUFFUCxRQUFRLEVBQUUsRUFBRTtRQUFFSyxLQUFLLEVBQUV0RixRQUFRO1FBQUVpRyxVQUFVLEVBQUU7TUFBRTtJQUFFLEdBQUV4TCxXQUFXLENBQUNzQixFQUFFLENBQU8sQ0FBQyxlQUNoR2lELEtBQUEsQ0FBQTBFLGFBQUE7TUFBS1UsS0FBSyxFQUFFO1FBQUVDLFFBQVEsRUFBRSxVQUFVO1FBQUVNLElBQUksRUFBRSxDQUFDO1FBQUVGLE1BQU0sRUFBRSxFQUFFO1FBQUVZLFVBQVUsRUFBRW5GLEtBQUs7UUFBRWdGLE1BQU0sZUFBQXhHLE1BQUEsQ0FBZTBCLEtBQUssQ0FBRTtRQUFFK0UsWUFBWSxFQUFFO01BQUU7SUFBRSxHQUN6SHFILFdBQVcsQ0FBQ2hSLEdBQUcsQ0FBQyxVQUFDaVIsRUFBRSxFQUFFelgsQ0FBQyxFQUFLO01BQzFCLElBQU1nWCxJQUFJLEdBQUlTLEVBQUUsQ0FBQ3RTLEtBQUssR0FBR3lSLElBQUksR0FBSSxHQUFHO01BQ3BDLElBQU1wRyxLQUFLLEdBQUdpSCxFQUFFLENBQUNsUCxHQUFHLEtBQUssSUFBSSxHQUFJLEdBQUcsR0FBR3lPLElBQUksR0FBSyxDQUFDUyxFQUFFLENBQUNsUCxHQUFHLEdBQUdrUCxFQUFFLENBQUN0UyxLQUFLLElBQUl5UixJQUFJLEdBQUksR0FBRztNQUNqRixvQkFDRTVNLEtBQUEsQ0FBQTBFLGFBQUE7UUFBS2hKLEdBQUcsRUFBRTFGLENBQUU7UUFBQ21YLEtBQUssS0FBQXpOLE1BQUEsQ0FBSytOLEVBQUUsQ0FBQ3RTLEtBQUssQ0FBQ2tNLE9BQU8sQ0FBQyxDQUFDLENBQUMsYUFBQTNILE1BQUEsQ0FBSytOLEVBQUUsQ0FBQ2xQLEdBQUcsS0FBSyxJQUFJLEdBQUcsR0FBRyxHQUFHa1AsRUFBRSxDQUFDbFAsR0FBRyxDQUFDOEksT0FBTyxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBRztRQUFDakMsS0FBSyxFQUFFO1VBQ3ZHQyxRQUFRLEVBQUUsVUFBVTtVQUFFMkgsSUFBSSxLQUFBdE4sTUFBQSxDQUFLc04sSUFBSSxNQUFHO1VBQUV4RyxLQUFLLEtBQUE5RyxNQUFBLENBQUt4RCxJQUFJLENBQUNvUSxHQUFHLENBQUM5RixLQUFLLEVBQUUsR0FBRyxDQUFDLE1BQUc7VUFBRTRHLEdBQUcsRUFBRSxDQUFDO1VBQUVDLE1BQU0sRUFBRSxDQUFDO1VBQzVGaEgsVUFBVSxFQUFFb0gsRUFBRSxDQUFDbFAsR0FBRyxLQUFLLElBQUksR0FBRyxTQUFTLEdBQUcsU0FBUztVQUFFbVAsT0FBTyxFQUFFLElBQUk7VUFBRXZILFlBQVksRUFBRTtRQUNwRjtNQUFFLENBQUUsQ0FBQztJQUVULENBQUMsQ0FDRSxDQUFDLGVBQ05uRyxLQUFBLENBQUEwRSxhQUFBO01BQUtVLEtBQUssRUFBRTtRQUFFb0IsS0FBSyxFQUFFLEdBQUc7UUFBRVAsUUFBUSxFQUFFLEVBQUU7UUFBRUssS0FBSyxFQUFFdEYsUUFBUTtRQUFFaUcsVUFBVSxFQUFFO01BQUU7SUFBRSxHQUN0RXVHLFdBQVcsQ0FBQ3hXLE1BQU0sS0FBSyxDQUFDLEdBQ3JCLEdBQUcsR0FDSHdXLFdBQVcsQ0FBQ2hSLEdBQUcsQ0FBQyxVQUFBaVIsRUFBRTtNQUFBLFVBQUEvTixNQUFBLENBQU8rTixFQUFFLENBQUN0UyxLQUFLLENBQUNrTSxPQUFPLENBQUMsQ0FBQyxDQUFDLFlBQUEzSCxNQUFBLENBQUkrTixFQUFFLENBQUNsUCxHQUFHLEtBQUssSUFBSSxHQUFHLEtBQUssR0FBR2tQLEVBQUUsQ0FBQ2xQLEdBQUcsQ0FBQzhJLE9BQU8sQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHO0lBQUEsQ0FBRSxDQUFDLENBQUN1RSxJQUFJLENBQUMsSUFBSSxDQUMvRyxDQUNGLENBQUM7RUFFVixDQUFDLENBQ0UsQ0FBQyxFQUVMdk0sTUFBTSxDQUFDckksTUFBTSxHQUFHLENBQUMsaUJBQ2hCZ0osS0FBQSxDQUFBMEUsYUFBQSxDQUFDMkQsSUFBSTtJQUFDakQsS0FBSyxFQUFFO01BQUUyRyxTQUFTLEVBQUU7SUFBRztFQUFFLEdBQUUxTSxNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUNFLE9BQWMsQ0FFdEQsQ0FBQyxlQUVOUyxLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFRSxPQUFPLEVBQUUsTUFBTTtNQUFFRSxHQUFHLEVBQUUsRUFBRTtNQUFFd0csY0FBYyxFQUFFLFVBQVU7TUFBRS9FLFVBQVUsRUFBRTtJQUFFO0VBQUUsZ0JBQ2xGakgsS0FBQSxDQUFBMEUsYUFBQSxDQUFDcEQsR0FBRztJQUFDcUYsT0FBTyxFQUFFOUI7RUFBUyxHQUFDLGdDQUFVLENBQUMsZUFDbkM3RSxLQUFBLENBQUEwRSxhQUFBLENBQUNwRCxHQUFHO0lBQUNtRixPQUFPO0lBQUNDLEdBQUc7SUFBQ0UsUUFBUSxFQUFFK0MsTUFBTztJQUFDaEQsT0FBTyxFQUFFcUU7RUFBVyxHQUFFckIsTUFBTSxHQUFHLE1BQU0sR0FBRyxJQUFVLENBQ2xGLENBQ0YsQ0FBQztBQUVWO0FBRUEsSUFBTUssZ0JBQWdCLEdBQUc7RUFDdkJ4RCxLQUFLLEVBQUUsTUFBTTtFQUFFUixPQUFPLEVBQUUsU0FBUztFQUFFd0csU0FBUyxFQUFFLE9BQU87RUFDckR0RyxNQUFNLGVBQUF4RyxNQUFBLENBQWVXLE1BQU0sQ0FBQ2UsS0FBSyxDQUFFO0VBQUUrRSxZQUFZLEVBQUUsQ0FBQztFQUNwREMsVUFBVSxFQUFFLDZCQUE2QjtFQUFFSCxRQUFRLEVBQUUsRUFBRTtFQUN2REksVUFBVSxFQUFFaEcsTUFBTSxDQUFDYSxLQUFLO0VBQUVvRixLQUFLLEVBQUVqRyxNQUFNLENBQUNVLEdBQUc7RUFDM0N3RixPQUFPLEVBQUU7QUFDWCxDQUFDO0FBRUQsSUFBTW9ILFdBQVcsR0FBRztFQUNsQjNILE9BQU8sRUFBRSxVQUFVO0VBQUVDLFFBQVEsRUFBRSxFQUFFO0VBQ2pDQyxNQUFNLGVBQUF4RyxNQUFBLENBQWVXLE1BQU0sQ0FBQ2UsS0FBSyxDQUFFO0VBQUUrRSxZQUFZLEVBQUUsQ0FBQztFQUNwREMsVUFBVSxFQUFFLFNBQVM7RUFBRUMsVUFBVSxFQUFFaEcsTUFBTSxDQUFDYSxLQUFLO0VBQUVvRixLQUFLLEVBQUVqRyxNQUFNLENBQUNVLEdBQUc7RUFDbEV3RixPQUFPLEVBQUU7QUFDWCxDQUFDOztBQUVEO0FBQ0E7O0FBRUEsSUFBTXFILGNBQWMsR0FBRztFQUFFMUwsSUFBSSxFQUFFLE9BQU87RUFBRTJMLFFBQVEsRUFBRTtBQUFTLENBQUM7QUFDNUQsSUFBTUMsY0FBYyxHQUFHO0VBQUU1TCxJQUFJLEVBQUUsU0FBUztFQUFFMkwsUUFBUSxFQUFFO0FBQVUsQ0FBQzs7QUFFL0Q7QUFDQSxTQUFTRSxPQUFPQSxDQUFDQyxHQUFHLEVBQUU7RUFDcEIsSUFBTXRULENBQUMsR0FBR3dCLElBQUksQ0FBQ0MsS0FBSyxDQUFDNlIsR0FBRyxDQUFDO0VBQ3pCLElBQU1sVyxDQUFDLEdBQUdvRSxJQUFJLENBQUMrUixLQUFLLENBQUN2VCxDQUFDLEdBQUcsRUFBRSxDQUFDO0VBQzVCLFVBQUFnRixNQUFBLENBQVVyRixNQUFNLENBQUN2QyxDQUFDLENBQUMsQ0FBQ3dWLFFBQVEsQ0FBQyxDQUFDLEVBQUUsR0FBRyxDQUFDLE9BQUE1TixNQUFBLENBQUlyRixNQUFNLENBQUNLLENBQUMsR0FBRyxFQUFFLENBQUMsQ0FBQzRTLFFBQVEsQ0FBQyxDQUFDLEVBQUUsR0FBRyxDQUFDO0FBQ3pFO0FBRUEsU0FBU1ksY0FBY0EsQ0FBQSxFQUFHO0VBQ3hCLElBQUFDLE9BQUEsR0FBNENuTyxLQUFLO0lBQXpDQyxRQUFRLEdBQUFrTyxPQUFBLENBQVJsTyxRQUFRO0lBQUVDLFNBQVMsR0FBQWlPLE9BQUEsQ0FBVGpPLFNBQVM7SUFBRUMsVUFBVSxHQUFBZ08sT0FBQSxDQUFWaE8sVUFBVTtFQUN2QyxJQUFBaU8sUUFBQSxHQUFxRS9OLE1BQU07SUFBbkVVLEdBQUcsR0FBQXFOLFFBQUEsQ0FBSHJOLEdBQUc7SUFBRUMsUUFBUSxHQUFBb04sUUFBQSxDQUFScE4sUUFBUTtJQUFFQyxRQUFRLEdBQUFtTixRQUFBLENBQVJuTixRQUFRO0lBQUVDLEtBQUssR0FBQWtOLFFBQUEsQ0FBTGxOLEtBQUs7SUFBRUMsT0FBTyxHQUFBaU4sUUFBQSxDQUFQak4sT0FBTztJQUFFQyxLQUFLLEdBQUFnTixRQUFBLENBQUxoTixLQUFLO0lBQUVDLEdBQUcsR0FBQStNLFFBQUEsQ0FBSC9NLEdBQUc7SUFBRUMsR0FBRyxHQUFBOE0sUUFBQSxDQUFIOU0sR0FBRztFQUNoRSxJQUFBK00sWUFBQSxHQUdJbE8sVUFBVSxDQUFDRSxNQUFNLENBQUNDLFVBQVUsQ0FBQztJQUYvQkcsWUFBWSxHQUFBNE4sWUFBQSxDQUFaNU4sWUFBWTtJQUFFQyxjQUFjLEdBQUEyTixZQUFBLENBQWQzTixjQUFjO0lBQzVCQyxlQUFlLEdBQUEwTixZQUFBLENBQWYxTixlQUFlO0lBQUVDLGlCQUFpQixHQUFBeU4sWUFBQSxDQUFqQnpOLGlCQUFpQjtJQUFFQyxpQkFBaUIsR0FBQXdOLFlBQUEsQ0FBakJ4TixpQkFBaUI7RUFFdkQsSUFBTW9DLFVBQVUsR0FBR3ZDLGNBQWMsS0FBSyxVQUFVLEdBQUdELFlBQVksR0FBRyxJQUFJO0VBRXRFLFNBQVM4QyxZQUFZQSxDQUFDN0ksQ0FBQyxFQUFFO0lBQ3ZCaUcsZUFBZSxDQUFDakcsQ0FBQyxDQUFDOEksRUFBRSxDQUFDO0lBQ3JCNUMsaUJBQWlCLENBQUNsRyxDQUFDLENBQUNLLElBQUksQ0FBQztJQUN6QjhGLGlCQUFpQixDQUFDLFVBQVUsQ0FBQztJQUM3QlIsTUFBTSxDQUFDb0QsU0FBUyxVQUFBL0QsTUFBQSxDQUFLaEYsQ0FBQyxDQUFDSyxJQUFJLGlKQUEyQixTQUFTLENBQUM7RUFDbEU7RUFFQSxJQUFBdVQsV0FBQSxHQUFrQ3JPLFFBQVEsQ0FBQyxFQUFFLENBQUM7SUFBQXNPLFdBQUEsR0FBQXpWLGNBQUEsQ0FBQXdWLFdBQUE7SUFBdkNFLFNBQVMsR0FBQUQsV0FBQTtJQUFFRSxZQUFZLEdBQUFGLFdBQUE7RUFDOUIsSUFBQUcsV0FBQSxHQUE4QnpPLFFBQVEsQ0FBQyxJQUFJLENBQUM7SUFBQTBPLFdBQUEsR0FBQTdWLGNBQUEsQ0FBQTRWLFdBQUE7SUFBckM1TSxPQUFPLEdBQUE2TSxXQUFBO0lBQUU1TSxVQUFVLEdBQUE0TSxXQUFBO0VBQzFCLElBQUFDLFdBQUEsR0FBd0IzTyxRQUFRLENBQUMsTUFBTSxDQUFDO0lBQUE0TyxXQUFBLEdBQUEvVixjQUFBLENBQUE4VixXQUFBO0lBQWpDMU0sSUFBSSxHQUFBMk0sV0FBQTtJQUFFMU0sT0FBTyxHQUFBME0sV0FBQSxJQUFxQixDQUFDO0VBQzFDLElBQUFDLFdBQUEsR0FBb0M3TyxRQUFRLENBQUMsSUFBSSxDQUFDO0lBQUE4TyxXQUFBLEdBQUFqVyxjQUFBLENBQUFnVyxXQUFBO0lBQTNDeE0sVUFBVSxHQUFBeU0sV0FBQTtJQUFFeE0sYUFBYSxHQUFBd00sV0FBQTtFQUNoQyxJQUFBQyxXQUFBLEdBQTRCL08sUUFBUSxDQUFDLEVBQUUsQ0FBQztJQUFBZ1AsV0FBQSxHQUFBblcsY0FBQSxDQUFBa1csV0FBQTtJQUFqQ3RNLE1BQU0sR0FBQXVNLFdBQUE7SUFBRXRNLFNBQVMsR0FBQXNNLFdBQUE7RUFDeEIsSUFBQUMsV0FBQSxHQUEwQ2pQLFFBQVEsQ0FBQyxJQUFJLENBQUM7SUFBQWtQLFdBQUEsR0FBQXJXLGNBQUEsQ0FBQW9XLFdBQUE7SUFBakRwTSxhQUFhLEdBQUFxTSxXQUFBO0lBQUVwTSxnQkFBZ0IsR0FBQW9NLFdBQUEsSUFBbUIsQ0FBQztFQUFBLFNBRTNDak0sT0FBT0EsQ0FBQTtJQUFBLE9BQUFrTSxTQUFBLENBQUF6VyxLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUFBLFNBQUEwVyxVQUFBO0lBQUFBLFNBQUEsR0FBQTNXLGlCQUFBLGNBQUFiLFlBQUEsR0FBQUUsQ0FBQSxDQUF0QixTQUFBdVgsU0FBQTtNQUFBLElBQUFoTSxJQUFBO01BQUEsT0FBQXpMLFlBQUEsR0FBQUMsQ0FBQSxXQUFBeVgsU0FBQTtRQUFBLGtCQUFBQSxTQUFBLENBQUExWixDQUFBO1VBQUE7WUFDRW1NLFVBQVUsQ0FBQyxJQUFJLENBQUM7WUFBQ3VOLFNBQUEsQ0FBQTFaLENBQUE7WUFBQSxPQUNFeUssTUFBTSxDQUFDRSxRQUFRLENBQUMsS0FBSyxFQUFFLG9CQUFvQixDQUFDO1VBQUE7WUFBekQ4QyxJQUFJLEdBQUFpTSxTQUFBLENBQUExWSxDQUFBO1lBQ1Y2WCxZQUFZLENBQUNwTCxJQUFJLElBQUksRUFBRSxDQUFDO1lBQ3hCdEIsVUFBVSxDQUFDLEtBQUssQ0FBQztVQUFDO1lBQUEsT0FBQXVOLFNBQUEsQ0FBQXpZLENBQUE7UUFBQTtNQUFBLEdBQUF3WSxRQUFBO0lBQUEsQ0FDbkI7SUFBQSxPQUFBRCxTQUFBLENBQUF6VyxLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUVEd0gsU0FBUyxDQUFDLFlBQU07SUFBRWdELE9BQU8sQ0FBQyxDQUFDO0VBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztFQUFDLFNBRXJCUSxRQUFRQSxDQUFBNkwsR0FBQTtJQUFBLE9BQUFDLFVBQUEsQ0FBQTdXLEtBQUEsT0FBQUQsU0FBQTtFQUFBO0VBQUEsU0FBQThXLFdBQUE7SUFBQUEsVUFBQSxHQUFBL1csaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBQXZCLFNBQUEyWCxTQUF3Qi9VLENBQUM7TUFBQSxJQUFBaEYsQ0FBQTtNQUFBLE9BQUFrQyxZQUFBLEdBQUFDLENBQUEsV0FBQTZYLFNBQUE7UUFBQSxrQkFBQUEsU0FBQSxDQUFBOVosQ0FBQTtVQUFBO1lBQUE4WixTQUFBLENBQUE5WixDQUFBO1lBQUEsT0FDUHlLLE1BQU0sQ0FBQ0UsUUFBUSxDQUFDLFFBQVEsdUJBQUFiLE1BQUEsQ0FBdUJoRixDQUFDLENBQUM4SSxFQUFFLENBQUUsQ0FBQztVQUFBO1lBQWhFOU4sQ0FBQyxHQUFBZ2EsU0FBQSxDQUFBOVksQ0FBQTtZQUNQbU0sZ0JBQWdCLENBQUMsSUFBSSxDQUFDO1lBQ3RCLElBQUlyTixDQUFDLEtBQUssSUFBSSxFQUFFO2NBQ2QySyxNQUFNLENBQUNvRCxTQUFTLENBQUMsY0FBYyxFQUFFLFNBQVMsQ0FBQztjQUMzQyxJQUFJL0MsY0FBYyxLQUFLLFVBQVUsSUFBSUQsWUFBWSxLQUFLL0YsQ0FBQyxDQUFDOEksRUFBRSxFQUFFO2dCQUMxRDdDLGVBQWUsQ0FBQyxJQUFJLENBQUM7Z0JBQ3JCQyxpQkFBaUIsQ0FBQyxJQUFJLENBQUM7Y0FDekI7Y0FDQXNDLE9BQU8sQ0FBQyxDQUFDO1lBQ1g7VUFBQztZQUFBLE9BQUF3TSxTQUFBLENBQUE3WSxDQUFBO1FBQUE7TUFBQSxHQUFBNFksUUFBQTtJQUFBLENBQ0Y7SUFBQSxPQUFBRCxVQUFBLENBQUE3VyxLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUFBLFNBRWMyTCxVQUFVQSxDQUFBc0wsR0FBQTtJQUFBLE9BQUFDLFlBQUEsQ0FBQWpYLEtBQUEsT0FBQUQsU0FBQTtFQUFBO0VBQUEsU0FBQWtYLGFBQUE7SUFBQUEsWUFBQSxHQUFBblgsaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBQXpCLFNBQUErWCxTQUEwQm5WLENBQUM7TUFBQSxJQUFBZ0QsTUFBQTtNQUFBLE9BQUE5RixZQUFBLEdBQUFDLENBQUEsV0FBQWlZLFNBQUE7UUFBQSxrQkFBQUEsU0FBQSxDQUFBbGEsQ0FBQTtVQUFBO1lBQUFrYSxTQUFBLENBQUFsYSxDQUFBO1lBQUEsT0FDSnlLLE1BQU0sQ0FBQ0UsUUFBUSxDQUFDLEtBQUssdUJBQUFiLE1BQUEsQ0FBdUJoRixDQUFDLENBQUM4SSxFQUFFLENBQUUsQ0FBQztVQUFBO1lBQWxFOUYsTUFBTSxHQUFBb1MsU0FBQSxDQUFBbFosQ0FBQTtZQUNaLElBQUk4RyxNQUFNLEVBQUU7Y0FBRTZFLGFBQWEsQ0FBQzdFLE1BQU0sQ0FBQztjQUFFeUUsT0FBTyxDQUFDLE1BQU0sQ0FBQztZQUFFO1VBQUM7WUFBQSxPQUFBMk4sU0FBQSxDQUFBalosQ0FBQTtRQUFBO01BQUEsR0FBQWdaLFFBQUE7SUFBQSxDQUN4RDtJQUFBLE9BQUFELFlBQUEsQ0FBQWpYLEtBQUEsT0FBQUQsU0FBQTtFQUFBO0VBRUQsSUFBSXdKLElBQUksS0FBSyxRQUFRLElBQUlBLElBQUksS0FBSyxNQUFNLEVBQUU7SUFDeEMsb0JBQ0VsQyxLQUFBLENBQUEwRSxhQUFBLENBQUNxTCxnQkFBZ0I7TUFDZm5MLE9BQU8sRUFBRTFDLElBQUksS0FBSyxNQUFNLEdBQUdJLFVBQVUsR0FBRyxJQUFLO01BQzdDdUMsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUEsRUFBUTtRQUFFMUMsT0FBTyxDQUFDLE1BQU0sQ0FBQztRQUFFSSxhQUFhLENBQUMsSUFBSSxDQUFDO01BQUUsQ0FBRTtNQUMxRHVDLE9BQU8sRUFBRSxTQUFUQSxPQUFPQSxDQUFBLEVBQVE7UUFBRTNDLE9BQU8sQ0FBQyxNQUFNLENBQUM7UUFBRUksYUFBYSxDQUFDLElBQUksQ0FBQztRQUFFVyxPQUFPLENBQUMsQ0FBQztNQUFFO0lBQUUsQ0FDckUsQ0FBQztFQUVOO0VBRUEsSUFBTTZCLFFBQVEsR0FBRywwRkFBMEY7RUFDM0csSUFBTUMsQ0FBQyxHQUFHdEMsTUFBTSxDQUFDcEQsSUFBSSxDQUFDLENBQUMsQ0FBQzJGLFdBQVcsQ0FBQyxDQUFDO0VBQ3JDLElBQU1DLFFBQVEsR0FBR3NKLFNBQVMsQ0FBQzlVLE1BQU0sQ0FBQyxVQUFBZ0IsQ0FBQztJQUFBLE9BQ2pDQSxDQUFDLENBQUNLLElBQUksQ0FBQ2tLLFdBQVcsQ0FBQyxDQUFDLENBQUNFLFFBQVEsQ0FBQ0gsQ0FBQyxDQUFDLElBQ2hDLENBQUN0SyxDQUFDLENBQUMwSixXQUFXLElBQUksRUFBRSxFQUFFYSxXQUFXLENBQUMsQ0FBQyxDQUFDRSxRQUFRLENBQUNILENBQUMsQ0FBQztFQUFBLENBQ2pELENBQUM7RUFFRCxvQkFDRWhGLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQUVFLE9BQU8sRUFBRSxNQUFNO01BQUVDLGFBQWEsRUFBRSxRQUFRO01BQUVDLEdBQUcsRUFBRSxFQUFFO01BQUVDLE1BQU0sRUFBRTtJQUFPO0VBQUUsZ0JBRWhGekYsS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRUUsT0FBTyxFQUFFLE1BQU07TUFBRUksVUFBVSxFQUFFLFFBQVE7TUFBRUYsR0FBRyxFQUFFO0lBQUc7RUFBRSxnQkFDN0R4RixLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFTyxJQUFJLEVBQUU7SUFBRTtFQUFFLENBQUUsQ0FBQyxlQUMzQjNGLEtBQUEsQ0FBQTBFLGFBQUE7SUFDRWtCLElBQUksRUFBQyxNQUFNO0lBQ1h2TyxLQUFLLEVBQUVxTCxNQUFPO0lBQ2RtRCxRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBRXJRLENBQUM7TUFBQSxPQUFJbU4sU0FBUyxDQUFDbk4sQ0FBQyxDQUFDc1EsTUFBTSxDQUFDek8sS0FBSyxDQUFDO0lBQUEsQ0FBQztJQUN6QzBPLFdBQVcsRUFBQyx3REFBVztJQUN2QlgsS0FBSyxFQUFFO01BQ0xZLE9BQU8sRUFBRSxVQUFVO01BQUVDLFFBQVEsRUFBRSxFQUFFO01BQ2pDQyxNQUFNLGlCQUFBeEcsTUFBQSxDQUFpQnFCLEdBQUcsQ0FBRTtNQUFFb0YsWUFBWSxFQUFFLENBQUM7TUFDN0NDLFVBQVUsRUFBRSxTQUFTO01BQUVDLFVBQVUsRUFBRW5GLEtBQUs7TUFBRW9GLEtBQUssRUFBRXZGLEdBQUc7TUFBRXdGLE9BQU8sRUFBRSxNQUFNO01BQ3JFQyxLQUFLLEVBQUU7SUFDVDtFQUFFLENBQ0gsQ0FBQyxlQUNGeEcsS0FBQSxDQUFBMEUsYUFBQSxDQUFDcEQsR0FBRztJQUFDbUYsT0FBTztJQUFDQyxHQUFHO0lBQUNDLE9BQU8sRUFBRSxTQUFUQSxPQUFPQSxDQUFBO01BQUEsT0FBUXhFLE9BQU8sQ0FBQyxRQUFRLENBQUM7SUFBQTtFQUFDLEdBQUMsaUNBQVcsQ0FDM0QsQ0FBQyxlQUVObkMsS0FBQSxDQUFBMEUsYUFBQSxDQUFDckQsR0FBRztJQUFDK0QsS0FBSyxFQUFFO01BQUVZLE9BQU8sRUFBRSxDQUFDO01BQUVWLE9BQU8sRUFBRSxNQUFNO01BQUVDLGFBQWEsRUFBRSxRQUFRO01BQUVJLElBQUksRUFBRSxDQUFDO01BQUVrQixTQUFTLEVBQUU7SUFBRTtFQUFFLGdCQUMxRjdHLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQ1ZFLE9BQU8sRUFBRSxNQUFNO01BQUV3QixtQkFBbUIsRUFBRS9CLFFBQVE7TUFDOUNnQyxZQUFZLGVBQUFySCxNQUFBLENBQWVxQixHQUFHLENBQUU7TUFBRWlGLE9BQU8sRUFBRSxXQUFXO01BQ3RESyxVQUFVLEVBQUVsRixPQUFPO01BQUU4RSxRQUFRLEVBQUUsRUFBRTtNQUFFZSxVQUFVLEVBQUUsR0FBRztNQUFFQyxVQUFVLEVBQUU7SUFDbEU7RUFBRSxnQkFDQWpILEtBQUEsQ0FBQTBFLGFBQUEsY0FBSyxjQUFPLENBQUMsZUFDYjFFLEtBQUEsQ0FBQTBFLGFBQUEsY0FBSyxjQUFPLENBQUMsZUFDYjFFLEtBQUEsQ0FBQTBFLGFBQUEsY0FBSyxjQUFPLENBQUMsZUFDYjFFLEtBQUEsQ0FBQTBFLGFBQUEsY0FBSywwQkFBUyxDQUFDLGVBQ2YxRSxLQUFBLENBQUEwRSxhQUFBLGNBQUssMEJBQVMsQ0FBQyxlQUNmMUUsS0FBQSxDQUFBMEUsYUFBQSxjQUFLLGNBQU8sQ0FDVCxDQUFDLGVBRU4xRSxLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFOEIsU0FBUyxFQUFFLE1BQU07TUFBRXZCLElBQUksRUFBRSxDQUFDO01BQUVrQixTQUFTLEVBQUU7SUFBRTtFQUFFLEdBQ3REL0UsT0FBTyxnQkFDTjlCLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQUVZLE9BQU8sRUFBRSxXQUFXO01BQUVNLEtBQUssRUFBRXRGLFFBQVE7TUFBRWlGLFFBQVEsRUFBRTtJQUFHO0VBQUUsR0FBQyxzQ0FBVyxDQUFDLEdBQy9FZixRQUFRLENBQUNsTyxNQUFNLEtBQUssQ0FBQyxnQkFDdkJnSixLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFWSxPQUFPLEVBQUUsV0FBVztNQUFFTSxLQUFLLEVBQUV0RixRQUFRO01BQUVpRixRQUFRLEVBQUU7SUFBRztFQUFFLEdBQ2pFdUksU0FBUyxDQUFDeFgsTUFBTSxLQUFLLENBQUMsR0FDbkIsK0JBQStCLFlBQUEwSSxNQUFBLENBQzNCZ0QsTUFBTSxpSEFDWCxDQUFDLEdBRU53QyxRQUFRLENBQUMxSSxHQUFHLENBQUMsVUFBQTlCLENBQUM7SUFBQSxvQkFDWnNGLEtBQUEsQ0FBQTBFLGFBQUE7TUFBS2hKLEdBQUcsRUFBRWhCLENBQUMsQ0FBQzhJLEVBQUc7TUFBQzRCLEtBQUssRUFBRTtRQUNyQkUsT0FBTyxFQUFFLE1BQU07UUFBRXdCLG1CQUFtQixFQUFFL0IsUUFBUTtRQUM5Q2lCLE9BQU8sRUFBRSxXQUFXO1FBQUVOLFVBQVUsRUFBRSxRQUFRO1FBQzFDcUIsWUFBWSxnQkFBQXJILE1BQUEsQ0FBZ0IwQixLQUFLO01BQ25DO0lBQUUsZ0JBQ0FwQixLQUFBLENBQUEwRSxhQUFBLDJCQUNFMUUsS0FBQSxDQUFBMEUsYUFBQSxZQUFJaEssQ0FBQyxDQUFDSyxJQUFRLENBQUMsRUFDZEwsQ0FBQyxDQUFDc1YsV0FBVyxpQkFDWmhRLEtBQUEsQ0FBQTBFLGFBQUE7TUFBS1UsS0FBSyxFQUFFO1FBQUVrQixLQUFLLEVBQUUsU0FBUztRQUFFTCxRQUFRLEVBQUUsRUFBRTtRQUFFZSxVQUFVLEVBQUU7TUFBSTtJQUFFLEdBQUMsd0RBQWMsQ0FFOUUsQ0FBQyxlQUNOaEgsS0FBQSxDQUFBMEUsYUFBQTtNQUFLVSxLQUFLLEVBQUU7UUFBRWtCLEtBQUssRUFBRTVMLENBQUMsQ0FBQzBKLFdBQVcsR0FBR3JELEdBQUcsR0FBR0U7TUFBUztJQUFFLEdBQUV2RyxDQUFDLENBQUMwSixXQUFXLElBQUksR0FBUyxDQUFDLGVBQ25GcEUsS0FBQSxDQUFBMEUsYUFBQTtNQUFLVSxLQUFLLEVBQUU7UUFBRWdCLFVBQVUsRUFBRTtNQUFZO0lBQUUsR0FBRTFMLENBQUMsQ0FBQ3VWLEtBQUssQ0FBQ2paLE1BQVksQ0FBQyxlQUMvRGdKLEtBQUEsQ0FBQTBFLGFBQUE7TUFBS1UsS0FBSyxFQUFFO1FBQUVnQixVQUFVLEVBQUU7TUFBWTtJQUFFLEdBQ3JDMkgsT0FBTyxDQUFDclQsQ0FBQyxDQUFDME0sY0FBYyxDQUFDLEVBQUMsUUFBQyxFQUFDMU0sQ0FBQyxDQUFDME0sY0FBYyxDQUFDQyxPQUFPLENBQUMsQ0FBQyxDQUFDLEVBQUMsU0FDdEQsQ0FBQyxlQUNOckgsS0FBQSxDQUFBMEUsYUFBQTtNQUFLVSxLQUFLLEVBQUU7UUFBRWdCLFVBQVUsRUFBRTtNQUFZO0lBQUUsR0FBQyxPQUFFLEVBQUMxTCxDQUFDLENBQUN3VixNQUFZLENBQUMsZUFDM0RsUSxLQUFBLENBQUEwRSxhQUFBO01BQUtVLEtBQUssRUFBRTtRQUFFRSxPQUFPLEVBQUUsTUFBTTtRQUFFRSxHQUFHLEVBQUU7TUFBRTtJQUFFLGdCQUN0Q3hGLEtBQUEsQ0FBQTBFLGFBQUEsQ0FBQ3BELEdBQUc7TUFBQ21GLE9BQU8sRUFBRXhELFVBQVUsS0FBS3ZJLENBQUMsQ0FBQzhJLEVBQUc7TUFBQ29ELFFBQVEsRUFBRWxNLENBQUMsQ0FBQ3NWLFdBQVk7TUFBQ3JKLE9BQU8sRUFBRSxTQUFUQSxPQUFPQSxDQUFBO1FBQUEsT0FBUXBELFlBQVksQ0FBQzdJLENBQUMsQ0FBQztNQUFBO0lBQUMsR0FBQyxjQUFPLENBQUMsZUFDcEdzRixLQUFBLENBQUEwRSxhQUFBLENBQUNwRCxHQUFHO01BQUNxRixPQUFPLEVBQUUsU0FBVEEsT0FBT0EsQ0FBQTtRQUFBLE9BQVF0QyxVQUFVLENBQUMzSixDQUFDLENBQUM7TUFBQTtJQUFDLEdBQUMsY0FBTyxDQUFDLGVBQzNDc0YsS0FBQSxDQUFBMEUsYUFBQSxDQUFDcEQsR0FBRztNQUFDb0wsTUFBTTtNQUFDL0YsT0FBTyxFQUFFLFNBQVRBLE9BQU9BLENBQUE7UUFBQSxPQUFRNUQsZ0JBQWdCLENBQUNySSxDQUFDLENBQUM7TUFBQTtJQUFDLEdBQUMsY0FBTyxDQUNwRCxDQUNGLENBQUM7RUFBQSxDQUNQLENBRUEsQ0FDRixDQUFDLEVBQ0xvSSxhQUFhLGlCQUNaOUMsS0FBQSxDQUFBMEUsYUFBQSxDQUFDckUsTUFBTSxDQUFDdUgsZ0JBQWdCO0lBQ3RCckksT0FBTyxXQUFBRyxNQUFBLENBQU1vRCxhQUFhLENBQUMvSCxJQUFJLDJEQUFZO0lBQzNDOE0sS0FBSyxFQUFFLFNBQVBBLEtBQUtBLENBQUE7TUFBQSxPQUFRbkUsUUFBUSxDQUFDWixhQUFhLENBQUM7SUFBQSxDQUFDO0lBQ3JDZ0YsSUFBSSxFQUFFLFNBQU5BLElBQUlBLENBQUE7TUFBQSxPQUFRL0UsZ0JBQWdCLENBQUMsSUFBSSxDQUFDO0lBQUE7RUFBQyxDQUNwQyxDQUVBLENBQUM7QUFFVjs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxJQUFNb04sYUFBYSxHQUFHLFNBQWhCQSxhQUFhQSxDQUFJdlosQ0FBQztFQUFBLE9BQUtBLENBQUMsS0FBSyxFQUFFLElBQUkwRCxNQUFNLENBQUM4VixTQUFTLENBQUM5VixNQUFNLENBQUMxRCxDQUFDLENBQUMsQ0FBQyxJQUFJMEQsTUFBTSxDQUFDMUQsQ0FBQyxDQUFDLElBQUksQ0FBQztBQUFBO0FBRXRGLFNBQVNtWixnQkFBZ0JBLENBQUFNLEtBQUEsRUFBaUM7RUFBQSxJQUFBQyxjQUFBLEVBQUFDLHFCQUFBLEVBQUFDLGVBQUE7RUFBQSxJQUE5QjVMLE9BQU8sR0FBQXlMLEtBQUEsQ0FBUHpMLE9BQU87SUFBRUMsUUFBUSxHQUFBd0wsS0FBQSxDQUFSeEwsUUFBUTtJQUFFQyxPQUFPLEdBQUF1TCxLQUFBLENBQVB2TCxPQUFPO0VBQ3BELElBQUEyTCxPQUFBLEdBQWdDelEsS0FBSztJQUE3QkMsUUFBUSxHQUFBd1EsT0FBQSxDQUFSeFEsUUFBUTtJQUFFQyxTQUFTLEdBQUF1USxPQUFBLENBQVR2USxTQUFTO0VBQzNCLElBQUF3USxRQUFBLEdBQTRFclEsTUFBTTtJQUExRVUsR0FBRyxHQUFBMlAsUUFBQSxDQUFIM1AsR0FBRztJQUFFQyxRQUFRLEdBQUEwUCxRQUFBLENBQVIxUCxRQUFRO0lBQUVFLEtBQUssR0FBQXdQLFFBQUEsQ0FBTHhQLEtBQUs7SUFBRUMsT0FBTyxHQUFBdVAsUUFBQSxDQUFQdlAsT0FBTztJQUFFQyxLQUFLLEdBQUFzUCxRQUFBLENBQUx0UCxLQUFLO0lBQUVDLEdBQUcsR0FBQXFQLFFBQUEsQ0FBSHJQLEdBQUc7SUFBRUMsR0FBRyxHQUFBb1AsUUFBQSxDQUFIcFAsR0FBRztJQUFFOEcsRUFBRSxHQUFBc0ksUUFBQSxDQUFGdEksRUFBRTtJQUFFQyxJQUFJLEdBQUFxSSxRQUFBLENBQUpySSxJQUFJO0lBQUVDLEtBQUssR0FBQW9JLFFBQUEsQ0FBTHBJLEtBQUs7RUFDdkUsSUFBTUMsTUFBTSxHQUFHLENBQUMsQ0FBQzNELE9BQU87RUFFeEIsSUFBQStMLFdBQUEsR0FBd0IxUSxRQUFRLEVBQUFxUSxjQUFBLEdBQUMxTCxPQUFPLGFBQVBBLE9BQU8sdUJBQVBBLE9BQU8sQ0FBRTdKLElBQUksY0FBQXVWLGNBQUEsY0FBQUEsY0FBQSxHQUFJLEVBQUUsQ0FBQztJQUFBTSxXQUFBLEdBQUE5WCxjQUFBLENBQUE2WCxXQUFBO0lBQTlDNVYsSUFBSSxHQUFBNlYsV0FBQTtJQUFFakksT0FBTyxHQUFBaUksV0FBQTtFQUNwQixJQUFBQyxXQUFBLEdBQXdCNVEsUUFBUSxFQUFBc1EscUJBQUEsR0FBQzNMLE9BQU8sYUFBUEEsT0FBTyx1QkFBUEEsT0FBTyxDQUFFUixXQUFXLGNBQUFtTSxxQkFBQSxjQUFBQSxxQkFBQSxHQUFJLEVBQUUsQ0FBQztJQUFBTyxXQUFBLEdBQUFoWSxjQUFBLENBQUErWCxXQUFBO0lBQXJEL0gsSUFBSSxHQUFBZ0ksV0FBQTtJQUFFL0gsT0FBTyxHQUFBK0gsV0FBQTtFQUNwQixJQUFBQyxXQUFBLEdBQTRCOVEsUUFBUSxFQUFBdVEsZUFBQSxHQUFDNUwsT0FBTyxhQUFQQSxPQUFPLHVCQUFQQSxPQUFPLENBQUVzTCxNQUFNLGNBQUFNLGVBQUEsY0FBQUEsZUFBQSxHQUFJLENBQUMsQ0FBQztJQUFBUSxXQUFBLEdBQUFsWSxjQUFBLENBQUFpWSxXQUFBO0lBQW5EYixNQUFNLEdBQUFjLFdBQUE7SUFBRUMsU0FBUyxHQUFBRCxXQUFBO0VBQ3hCLElBQUFFLFdBQUEsR0FBMEJqUixRQUFRLENBQUM7TUFBQSxPQUNqQzJFLE9BQU8sR0FBR0EsT0FBTyxDQUFDcUwsS0FBSyxDQUFDelQsR0FBRyxDQUFDLFVBQUE5QixDQUFDO1FBQUEsT0FBSztVQUFFeVcsSUFBSSxFQUFFelcsQ0FBQyxDQUFDeVcsSUFBSTtVQUFFQyxNQUFNLEVBQUUxVyxDQUFDLENBQUMwVyxNQUFNO1VBQUVsQixNQUFNLEVBQUV4VixDQUFDLENBQUN3VjtRQUFPLENBQUM7TUFBQSxDQUFDLENBQUMsR0FBRyxFQUFFO0lBQUEsRUFBQztJQUFBbUIsV0FBQSxHQUFBdlksY0FBQSxDQUFBb1ksV0FBQTtJQUR6RmpCLEtBQUssR0FBQW9CLFdBQUE7SUFBRUMsUUFBUSxHQUFBRCxXQUFBO0VBRXRCLElBQUFFLFdBQUEsR0FBMEJ0UixRQUFRLENBQUMsSUFBSSxDQUFDO0lBQUF1UixXQUFBLEdBQUExWSxjQUFBLENBQUF5WSxXQUFBO0lBQWpDRSxLQUFLLEdBQUFELFdBQUE7SUFBRUUsUUFBUSxHQUFBRixXQUFBLElBQW1CLENBQU87RUFDaEQsSUFBQUcsV0FBQSxHQUFrQzFSLFFBQVEsQ0FBQyxJQUFJLENBQUM7SUFBQTJSLFdBQUEsR0FBQTlZLGNBQUEsQ0FBQTZZLFdBQUE7SUFBekNqUSxTQUFTLEdBQUFrUSxXQUFBO0lBQUVqUSxZQUFZLEdBQUFpUSxXQUFBO0VBQzlCLElBQUFDLFdBQUEsR0FBNEI1UixRQUFRLENBQUMsS0FBSyxDQUFDO0lBQUE2UixXQUFBLEdBQUFoWixjQUFBLENBQUErWSxXQUFBO0lBQXBDbEksTUFBTSxHQUFBbUksV0FBQTtJQUFFbEksU0FBUyxHQUFBa0ksV0FBQTtFQUN4QixJQUFBQyxXQUFBLEdBQWdDOVIsUUFBUSxDQUFDLEVBQUUsQ0FBQztJQUFBK1IsV0FBQSxHQUFBbFosY0FBQSxDQUFBaVosV0FBQTtJQUFyQ0UsUUFBUSxHQUFBRCxXQUFBO0lBQUVFLFdBQVcsR0FBQUYsV0FBQSxJQUFpQixDQUFLO0VBQ2xELElBQUFHLFdBQUEsR0FBNEJsUyxRQUFRLENBQUMsS0FBSyxDQUFDO0lBQUFtUyxXQUFBLEdBQUF0WixjQUFBLENBQUFxWixXQUFBO0lBQXBDRSxNQUFNLEdBQUFELFdBQUE7SUFBRUUsU0FBUyxHQUFBRixXQUFBLElBQW9CLENBQU07O0VBRWxEbFMsU0FBUyxDQUFDLFlBQU07SUFDZHpILGlCQUFBLGNBQUFiLFlBQUEsR0FBQUUsQ0FBQSxDQUFDLFNBQUF5YSxTQUFBO01BQUEsSUFBQXphLENBQUEsRUFBQTRDLENBQUE7TUFBQSxPQUFBOUMsWUFBQSxHQUFBQyxDQUFBLFdBQUEyYSxTQUFBO1FBQUEsa0JBQUFBLFNBQUEsQ0FBQTVjLENBQUE7VUFBQTtZQUFBNGMsU0FBQSxDQUFBNWMsQ0FBQTtZQUFBLE9BQ2lCeUssTUFBTSxDQUFDRSxRQUFRLENBQUMsS0FBSyxFQUFFLGdCQUFnQixDQUFDO1VBQUE7WUFBbER6SSxDQUFDLEdBQUEwYSxTQUFBLENBQUE1YixDQUFBO1lBQUE0YixTQUFBLENBQUE1YyxDQUFBO1lBQUEsT0FDU3lLLE1BQU0sQ0FBQ0UsUUFBUSxDQUFDLEtBQUssRUFBRSxvQkFBb0IsQ0FBQztVQUFBO1lBQXREN0YsQ0FBQyxHQUFBOFgsU0FBQSxDQUFBNWIsQ0FBQTtZQUNQOGEsUUFBUSxDQUFDNVosQ0FBQyxJQUFJLEVBQUUsQ0FBQztZQUNqQjZKLFlBQVksQ0FBQ2pILENBQUMsSUFBSSxFQUFFLENBQUM7VUFBQztZQUFBLE9BQUE4WCxTQUFBLENBQUEzYixDQUFBO1FBQUE7TUFBQSxHQUFBMGIsUUFBQTtJQUFBLENBQ3ZCLEdBQUUsQ0FBQztFQUNOLENBQUMsRUFBRSxFQUFFLENBQUM7RUFFTixJQUFNRSxNQUFNLEdBQUdoQixLQUFLLEtBQUssSUFBSSxJQUFJL1AsU0FBUyxLQUFLLElBQUk7RUFDbkQsSUFBTWdSLFNBQVMsR0FBRyxTQUFaQSxTQUFTQSxDQUFJdkIsSUFBSTtJQUFBLE9BQUssQ0FBQ0EsSUFBSSxLQUFLLE1BQU0sR0FBR00sS0FBSyxHQUFHL1AsU0FBUyxLQUFLLEVBQUU7RUFBQTtFQUN2RTtFQUNBLElBQU1pUixZQUFZLEdBQUcsU0FBZkEsWUFBWUEsQ0FBSXhCLElBQUksRUFBRWxPLFVBQVUsRUFBSztJQUN6QyxJQUFNK0IsQ0FBQyxHQUFHaU4sUUFBUSxDQUFDM1MsSUFBSSxDQUFDLENBQUMsQ0FBQzJGLFdBQVcsQ0FBQyxDQUFDO0lBQ3ZDLElBQU0yTixJQUFJLEdBQUdGLFNBQVMsQ0FBQ3ZCLElBQUksQ0FBQyxDQUN6QnpYLE1BQU0sQ0FBQyxVQUFBNUQsQ0FBQztNQUFBLE9BQUlBLENBQUMsQ0FBQzBOLEVBQUUsS0FBS1AsVUFBVSxJQUFJLENBQUMrQixDQUFDLElBQUlsUCxDQUFDLENBQUNpRixJQUFJLENBQUNrSyxXQUFXLENBQUMsQ0FBQyxDQUFDRSxRQUFRLENBQUNILENBQUMsQ0FBQztJQUFBLEVBQUMsQ0FDMUVuSyxLQUFLLENBQUMsQ0FBQyxDQUNQMkMsSUFBSSxDQUFDLFVBQUMzRyxDQUFDLEVBQUUrRSxDQUFDO01BQUEsT0FBSyxDQUFDeVcsTUFBTSxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSXhiLENBQUMsQ0FBQ2tFLElBQUksQ0FBQ2lCLGFBQWEsQ0FBQ0osQ0FBQyxDQUFDYixJQUFJLEVBQUUsSUFBSSxFQUFFO1FBQUU4WCxPQUFPLEVBQUU7TUFBSyxDQUFDLENBQUM7SUFBQSxFQUFDO0lBQzVGLE9BQU9ELElBQUk7RUFDYixDQUFDOztFQUVEO0VBQ0EsU0FBU3JhLE9BQU9BLENBQUM4VCxJQUFJLEVBQUU7SUFDckIsSUFBTXlHLEtBQUssR0FBR0osU0FBUyxDQUFDckcsSUFBSSxDQUFDOEUsSUFBSSxDQUFDLENBQUM0QixJQUFJLENBQUMsVUFBQWpkLENBQUM7TUFBQSxPQUFJQSxDQUFDLENBQUMwTixFQUFFLEtBQUs2SSxJQUFJLENBQUMrRSxNQUFNO0lBQUEsRUFBQztJQUNsRSxPQUFPMEIsS0FBSyxHQUNSO01BQUUvWCxJQUFJLEVBQUUrWCxLQUFLLENBQUMvWCxJQUFJO01BQUVpWSxRQUFRLEVBQUVGLEtBQUssQ0FBQzFMLGNBQWM7TUFBRTZMLE9BQU8sRUFBRTtJQUFNLENBQUMsR0FDcEU7TUFBRWxZLElBQUksRUFBRSxVQUFVO01BQUVpWSxRQUFRLEVBQUUsQ0FBQztNQUFFQyxPQUFPLEVBQUU7SUFBSyxDQUFDO0VBQ3REO0VBRUEsU0FBU0MsT0FBT0EsQ0FBQy9CLElBQUksRUFBRTtJQUNyQixJQUFNZ0MsSUFBSSxHQUFHVCxTQUFTLENBQUN2QixJQUFJLENBQUM7SUFDNUIsSUFBSWdDLElBQUksQ0FBQ25jLE1BQU0sS0FBSyxDQUFDLEVBQUU7TUFDckJxSixNQUFNLENBQUNvRCxTQUFTLGtDQUFBL0QsTUFBQSxDQUFTa08sY0FBYyxDQUFDdUQsSUFBSSxDQUFDLDJDQUFVLE9BQU8sQ0FBQztNQUMvRDtJQUNGO0lBQ0FHLFFBQVEsQ0FBQyxVQUFBOEIsRUFBRTtNQUFBLFVBQUExVCxNQUFBLENBQUE2TixrQkFBQSxDQUFRNkYsRUFBRSxJQUFFO1FBQUVqQyxJQUFJLEVBQUpBLElBQUk7UUFBRUMsTUFBTSxFQUFFK0IsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDM1AsRUFBRTtRQUFFME0sTUFBTSxFQUFFO01BQUUsQ0FBQztJQUFBLENBQUMsQ0FBQztFQUNsRTtFQUVBLFNBQVNtRCxVQUFVQSxDQUFDakosR0FBRyxFQUFFQyxLQUFLLEVBQUU7SUFDOUJpSCxRQUFRLENBQUMsVUFBQThCLEVBQUU7TUFBQSxPQUFJQSxFQUFFLENBQUM1VyxHQUFHLENBQUMsVUFBQzlCLENBQUMsRUFBRTFFLENBQUM7UUFBQSxPQUFNQSxDQUFDLEtBQUtvVSxHQUFHLEdBQUF4USxhQUFBLENBQUFBLGFBQUEsS0FBUWMsQ0FBQyxHQUFLMlAsS0FBSyxJQUFLM1AsQ0FBQztNQUFBLENBQUMsQ0FBQztJQUFBLEVBQUM7RUFDeEU7O0VBRUE7RUFDQSxTQUFTNFksVUFBVUEsQ0FBQ2xKLEdBQUcsRUFBRStHLElBQUksRUFBRTtJQUM3QixJQUFNZ0MsSUFBSSxHQUFHVCxTQUFTLENBQUN2QixJQUFJLENBQUM7SUFDNUJrQyxVQUFVLENBQUNqSixHQUFHLEVBQUU7TUFBRStHLElBQUksRUFBSkEsSUFBSTtNQUFFQyxNQUFNLEVBQUUrQixJQUFJLENBQUNuYyxNQUFNLEdBQUdtYyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMzUCxFQUFFLEdBQUc7SUFBRyxDQUFDLENBQUM7RUFDbEU7RUFFQSxTQUFTK1AsUUFBUUEsQ0FBQ25KLEdBQUcsRUFBRW9KLEtBQUssRUFBRTtJQUM1QmxDLFFBQVEsQ0FBQyxVQUFBOEIsRUFBRSxFQUFJO01BQ2IsSUFBTUssRUFBRSxHQUFHckosR0FBRyxHQUFHb0osS0FBSztNQUN0QixJQUFJQyxFQUFFLEdBQUcsQ0FBQyxJQUFJQSxFQUFFLElBQUlMLEVBQUUsQ0FBQ3BjLE1BQU0sRUFBRSxPQUFPb2MsRUFBRTtNQUN4QyxJQUFNeEksSUFBSSxHQUFHd0ksRUFBRSxDQUFDdlksS0FBSyxDQUFDLENBQUM7TUFBQyxJQUFBNlksS0FBQSxHQUNBLENBQUM5SSxJQUFJLENBQUM2SSxFQUFFLENBQUMsRUFBRTdJLElBQUksQ0FBQ1IsR0FBRyxDQUFDLENBQUM7TUFBNUNRLElBQUksQ0FBQ1IsR0FBRyxDQUFDLEdBQUFzSixLQUFBO01BQUU5SSxJQUFJLENBQUM2SSxFQUFFLENBQUMsR0FBQUMsS0FBQTtNQUNwQixPQUFPOUksSUFBSTtJQUNiLENBQUMsQ0FBQztFQUNKO0VBRUEsU0FBUytJLFVBQVVBLENBQUN2SixHQUFHLEVBQUU7SUFDdkJrSCxRQUFRLENBQUMsVUFBQThCLEVBQUU7TUFBQSxPQUFJQSxFQUFFLENBQUMxWixNQUFNLENBQUMsVUFBQ3FSLENBQUMsRUFBRS9VLENBQUM7UUFBQSxPQUFLQSxDQUFDLEtBQUtvVSxHQUFHO01BQUEsRUFBQztJQUFBLEVBQUM7RUFDaEQ7RUFFQSxJQUFNd0osUUFBUSxHQUFHM0QsS0FBSyxDQUFDelQsR0FBRyxDQUFDakUsT0FBTyxDQUFDO0VBQ25DLElBQU1zYixPQUFPLEdBQUc1RCxLQUFLLENBQUM2RCxNQUFNLENBQUMsVUFBQ0MsR0FBRyxFQUFFclosQ0FBQyxFQUFFMUUsQ0FBQztJQUFBLE9BQUsrZCxHQUFHLEdBQUdILFFBQVEsQ0FBQzVkLENBQUMsQ0FBQyxDQUFDZ2QsUUFBUSxHQUFHMVksTUFBTSxDQUFDSSxDQUFDLENBQUN3VixNQUFNLENBQUM7RUFBQSxHQUFFLENBQUMsQ0FBQztFQUM3RixJQUFNekUsYUFBYSxHQUFHb0ksT0FBTyxHQUFHdlosTUFBTSxDQUFDNFYsTUFBTSxDQUFDO0VBQzlDLElBQU04RCxhQUFhLEdBQUcsQ0FBQzdELGFBQWEsQ0FBQ0QsTUFBTSxDQUFDO0VBQzVDLElBQU0rRCxpQkFBaUIsR0FBRyxTQUFwQkEsaUJBQWlCQSxDQUFJdlosQ0FBQztJQUFBLE9BQUssQ0FBQ3lWLGFBQWEsQ0FBQ3pWLENBQUMsQ0FBQ3dWLE1BQU0sQ0FBQztFQUFBO0VBQ3pELElBQU1nRSxVQUFVLEdBQUd6QixNQUFNLElBQUltQixRQUFRLENBQUNoVSxJQUFJLENBQUMsVUFBQWxLLENBQUM7SUFBQSxPQUFJQSxDQUFDLENBQUN1ZCxPQUFPO0VBQUEsRUFBQztFQUFDLFNBRTVDakksVUFBVUEsQ0FBQTtJQUFBLE9BQUFtSixZQUFBLENBQUF4YixLQUFBLE9BQUFELFNBQUE7RUFBQTtFQUFBLFNBQUF5YixhQUFBO0lBQUFBLFlBQUEsR0FBQTFiLGlCQUFBLGNBQUFiLFlBQUEsR0FBQUUsQ0FBQSxDQUF6QixTQUFBc2MsU0FBQTtNQUFBLElBQUFwZSxDQUFBLEVBQUFzVixPQUFBLEVBQUE1VixDQUFBLEVBQUEyZSxHQUFBO01BQUEsT0FBQXpjLFlBQUEsR0FBQUMsQ0FBQSxXQUFBeWMsU0FBQTtRQUFBLGtCQUFBQSxTQUFBLENBQUExZSxDQUFBO1VBQUE7WUFBQSxJQUNPbUYsSUFBSSxDQUFDdUUsSUFBSSxDQUFDLENBQUM7Y0FBQWdWLFNBQUEsQ0FBQTFlLENBQUE7Y0FBQTtZQUFBO1lBQUl5SyxNQUFNLENBQUNvRCxTQUFTLENBQUMsYUFBYSxFQUFFLE9BQU8sQ0FBQztZQUFDLE9BQUE2USxTQUFBLENBQUF6ZCxDQUFBO1VBQUE7WUFBQSxNQUN6RG9aLEtBQUssQ0FBQ2paLE1BQU0sS0FBSyxDQUFDO2NBQUFzZCxTQUFBLENBQUExZSxDQUFBO2NBQUE7WUFBQTtZQUFJeUssTUFBTSxDQUFDb0QsU0FBUyxDQUFDLGtCQUFrQixFQUFFLE9BQU8sQ0FBQztZQUFDLE9BQUE2USxTQUFBLENBQUF6ZCxDQUFBO1VBQUE7WUFBQSxLQUNwRXFkLFVBQVU7Y0FBQUksU0FBQSxDQUFBMWUsQ0FBQTtjQUFBO1lBQUE7WUFDTkksQ0FBQyxHQUFHNGQsUUFBUSxDQUFDVyxTQUFTLENBQUMsVUFBQTdlLENBQUM7Y0FBQSxPQUFJQSxDQUFDLENBQUN1ZCxPQUFPO1lBQUEsRUFBQztZQUM1QzVTLE1BQU0sQ0FBQ29ELFNBQVMsSUFBQS9ELE1BQUEsQ0FBSTFKLENBQUMsR0FBRyxDQUFDLGdMQUFpQyxPQUFPLENBQUM7WUFBQyxPQUFBc2UsU0FBQSxDQUFBemQsQ0FBQTtVQUFBO1lBQUEsTUFHakVtZCxhQUFhLElBQUkvRCxLQUFLLENBQUNyUSxJQUFJLENBQUNxVSxpQkFBaUIsQ0FBQztjQUFBSyxTQUFBLENBQUExZSxDQUFBO2NBQUE7WUFBQTtZQUNoRHlLLE1BQU0sQ0FBQ29ELFNBQVMsQ0FBQyx3QkFBd0IsRUFBRSxPQUFPLENBQUM7WUFBQyxPQUFBNlEsU0FBQSxDQUFBemQsQ0FBQTtVQUFBO1lBR2hEeVUsT0FBTyxHQUFHO2NBQ2R2USxJQUFJLEVBQUVBLElBQUksQ0FBQ3VFLElBQUksQ0FBQyxDQUFDO2NBQUU4RSxXQUFXLEVBQUUwRSxJQUFJO2NBQUVvSCxNQUFNLEVBQUU1VixNQUFNLENBQUM0VixNQUFNLENBQUM7Y0FDNURELEtBQUssRUFBRUEsS0FBSyxDQUFDelQsR0FBRyxDQUFDLFVBQUE5QixDQUFDO2dCQUFBLE9BQUs7a0JBQUV5VyxJQUFJLEVBQUV6VyxDQUFDLENBQUN5VyxJQUFJO2tCQUFFQyxNQUFNLEVBQUUxVyxDQUFDLENBQUMwVyxNQUFNO2tCQUFFbEIsTUFBTSxFQUFFNVYsTUFBTSxDQUFDSSxDQUFDLENBQUN3VixNQUFNO2dCQUFFLENBQUM7Y0FBQSxDQUFDO1lBQ3RGLENBQUM7WUFDRHRHLFNBQVMsQ0FBQyxJQUFJLENBQUM7WUFBQyxLQUNOckIsTUFBTTtjQUFBK0wsU0FBQSxDQUFBMWUsQ0FBQTtjQUFBO1lBQUE7WUFBQTBlLFNBQUEsQ0FBQTFlLENBQUE7WUFBQSxPQUNOeUssTUFBTSxDQUFDRSxRQUFRLENBQUMsS0FBSyx1QkFBQWIsTUFBQSxDQUF1QmtGLE9BQU8sQ0FBQ3BCLEVBQUUsR0FBSThILE9BQU8sQ0FBQztVQUFBO1lBQUErSSxHQUFBLEdBQUFDLFNBQUEsQ0FBQTFkLENBQUE7WUFBQTBkLFNBQUEsQ0FBQTFlLENBQUE7WUFBQTtVQUFBO1lBQUEwZSxTQUFBLENBQUExZSxDQUFBO1lBQUEsT0FDbEV5SyxNQUFNLENBQUNFLFFBQVEsQ0FBQyxNQUFNLEVBQUUsb0JBQW9CLEVBQUUrSyxPQUFPLENBQUM7VUFBQTtZQUFBK0ksR0FBQSxHQUFBQyxTQUFBLENBQUExZCxDQUFBO1VBQUE7WUFGMURsQixDQUFDLEdBQUEyZSxHQUFBO1lBR1B6SyxTQUFTLENBQUMsS0FBSyxDQUFDO1lBQ2hCLElBQUlsVSxDQUFDLEVBQUU7Y0FDTDJLLE1BQU0sQ0FBQ29ELFNBQVMsVUFBQS9ELE1BQUEsQ0FBS2hLLENBQUMsQ0FBQ3FGLElBQUksa0JBQUEyRSxNQUFBLENBQUs2SSxNQUFNLEdBQUcsSUFBSSxHQUFHLElBQUksK0JBQVEsU0FBUyxDQUFDO2NBQ3RFekQsT0FBTyxDQUFDLENBQUM7WUFDWDtVQUFDO1lBQUEsT0FBQXdQLFNBQUEsQ0FBQXpkLENBQUE7UUFBQTtNQUFBLEdBQUF1ZCxRQUFBO0lBQUEsQ0FDRjtJQUFBLE9BQUFELFlBQUEsQ0FBQXhiLEtBQUEsT0FBQUQsU0FBQTtFQUFBO0VBRUQsSUFBTXFNLFFBQVEsR0FBRywyQ0FBMkM7RUFFNUQsb0JBQ0UvRSxLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFRSxPQUFPLEVBQUUsTUFBTTtNQUFFQyxhQUFhLEVBQUUsUUFBUTtNQUFFQyxHQUFHLEVBQUUsRUFBRTtNQUFFQyxNQUFNLEVBQUU7SUFBTztFQUFFLGdCQUNoRnpGLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQUVFLE9BQU8sRUFBRSxNQUFNO01BQUVJLFVBQVUsRUFBRSxRQUFRO01BQUVGLEdBQUcsRUFBRTtJQUFHO0VBQUUsZ0JBQzdEeEYsS0FBQSxDQUFBMEUsYUFBQSxDQUFDcEQsR0FBRztJQUFDcUYsT0FBTyxFQUFFOUI7RUFBUyxHQUFDLHVDQUFZLENBQUMsZUFDckM3RSxLQUFBLENBQUEwRSxhQUFBLENBQUMwRCxFQUFFLFFBQ0FHLE1BQU0sR0FBRyxTQUFTLEdBQUcsV0FDcEIsQ0FDRCxDQUFDLGVBRU52SSxLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFTyxJQUFJLEVBQUUsQ0FBQztNQUFFa0IsU0FBUyxFQUFFLENBQUM7TUFBRUssU0FBUyxFQUFFO0lBQU87RUFBRSxnQkFDdkRsSCxLQUFBLENBQUEwRSxhQUFBLENBQUNyRCxHQUFHO0lBQUMrRCxLQUFLLEVBQUU7TUFBRVksT0FBTyxFQUFFO0lBQUc7RUFBRSxnQkFDMUJoRyxLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFRSxPQUFPLEVBQUUsTUFBTTtNQUFFRSxHQUFHLEVBQUUsRUFBRTtNQUFFcUcsUUFBUSxFQUFFO0lBQU87RUFBRSxnQkFDekQ3TCxLQUFBLENBQUEwRSxhQUFBLENBQUM0RCxLQUFLO0lBQUN3RCxLQUFLLEVBQUMsY0FBSTtJQUFDelUsS0FBSyxFQUFFMEQsSUFBSztJQUFDOEssUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUVqUCxDQUFDO01BQUEsT0FBSStSLE9BQU8sQ0FBQy9SLENBQUMsQ0FBQztJQUFBLENBQUM7SUFBQzRQLEtBQUssRUFBRTtFQUFJLENBQUUsQ0FBQyxlQUN4RXhHLEtBQUEsQ0FBQTBFLGFBQUEsQ0FBQzRELEtBQUs7SUFBQ3dELEtBQUssRUFBQyxjQUFJO0lBQUN6VSxLQUFLLEVBQUV5UixJQUFLO0lBQUNqRCxRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBRWpQLENBQUM7TUFBQSxPQUFJbVMsT0FBTyxDQUFDblMsQ0FBQyxDQUFDO0lBQUEsQ0FBQztJQUFDNFAsS0FBSyxFQUFFO0VBQUksQ0FBRSxDQUFDLGVBQ3hFeEcsS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRUUsT0FBTyxFQUFFLE1BQU07TUFBRUMsYUFBYSxFQUFFLFFBQVE7TUFBRUMsR0FBRyxFQUFFLENBQUM7TUFBRWdCLEtBQUssRUFBRTtJQUFJO0VBQUUsZ0JBQzNFeEcsS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRWEsUUFBUSxFQUFFLEVBQUU7TUFBRUssS0FBSyxFQUFFdEY7SUFBUztFQUFFLEdBQUMsd0RBQWMsQ0FBQyxlQUM5RGhCLEtBQUEsQ0FBQTBFLGFBQUE7SUFBT2tCLElBQUksRUFBQyxRQUFRO0lBQUN3RyxHQUFHLEVBQUMsR0FBRztJQUFDQyxJQUFJLEVBQUMsR0FBRztJQUFDaFYsS0FBSyxFQUFFNlksTUFBTztJQUM3Q3JLLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFFclEsQ0FBQztNQUFBLE9BQUl5YixTQUFTLENBQUN6YixDQUFDLENBQUNzUSxNQUFNLENBQUN6TyxLQUFLLEtBQUssRUFBRSxHQUFHLEVBQUUsR0FBR2lELE1BQU0sQ0FBQzlFLENBQUMsQ0FBQ3NRLE1BQU0sQ0FBQ3pPLEtBQUssQ0FBQyxDQUFDO0lBQUEsQ0FBQztJQUM5RStOLEtBQUssRUFBRTtNQUNMb0IsS0FBSyxFQUFFLE1BQU07TUFBRVIsT0FBTyxFQUFFLFVBQVU7TUFBRUcsWUFBWSxFQUFFLENBQUM7TUFBRUYsUUFBUSxFQUFFLEVBQUU7TUFDakVDLE1BQU0sZUFBQXhHLE1BQUEsQ0FBZXNVLGFBQWEsR0FBRyxTQUFTLEdBQUc1UyxLQUFLLENBQUU7TUFDeERnRixVQUFVLEVBQUUsNkJBQTZCO01BQ3pDQyxVQUFVLEVBQUVuRixLQUFLO01BQUVvRixLQUFLLEVBQUVqRyxNQUFNLENBQUNVLEdBQUc7TUFBRXdGLE9BQU8sRUFBRTtJQUNqRDtFQUFFLENBQUUsQ0FDUixDQUNGLENBQ0YsQ0FBQyxlQUVOdkcsS0FBQSxDQUFBMEUsYUFBQSxDQUFDckQsR0FBRztJQUFDK0QsS0FBSyxFQUFFO01BQUVZLE9BQU8sRUFBRSxFQUFFO01BQUUrRixTQUFTLEVBQUU7SUFBRztFQUFFLGdCQUN6Qy9MLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQUVFLE9BQU8sRUFBRSxNQUFNO01BQUUwRyxjQUFjLEVBQUUsZUFBZTtNQUFFdEcsVUFBVSxFQUFFLFFBQVE7TUFBRXVHLFlBQVksRUFBRTtJQUFHO0VBQUUsZ0JBQ3ZHak0sS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRWEsUUFBUSxFQUFFLEVBQUU7TUFBRUssS0FBSyxFQUFFdEY7SUFBUztFQUFFLEdBQUMsY0FBRSxFQUFDaVAsS0FBSyxDQUFDalosTUFBTSxFQUFDLGVBQVEsQ0FBQyxlQUN4RWdKLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQUVFLE9BQU8sRUFBRSxNQUFNO01BQUVFLEdBQUcsRUFBRTtJQUFFO0VBQUUsZ0JBQ3RDeEYsS0FBQSxDQUFBMEUsYUFBQSxDQUFDcEQsR0FBRztJQUFDc0YsUUFBUSxFQUFFLENBQUM2TCxNQUFPO0lBQUM5TCxPQUFPLEVBQUUsU0FBVEEsT0FBT0EsQ0FBQTtNQUFBLE9BQVF1TSxPQUFPLENBQUMsTUFBTSxDQUFDO0lBQUE7RUFBQyxHQUFDLHlEQUFlLENBQUMsZUFDeEVsVCxLQUFBLENBQUEwRSxhQUFBLENBQUNwRCxHQUFHO0lBQUNzRixRQUFRLEVBQUUsQ0FBQzZMLE1BQU87SUFBQzlMLE9BQU8sRUFBRSxTQUFUQSxPQUFPQSxDQUFBO01BQUEsT0FBUXVNLE9BQU8sQ0FBQyxVQUFVLENBQUM7SUFBQTtFQUFDLEdBQUMsK0RBQWdCLENBQ3pFLENBQ0YsQ0FBQyxlQUVObFQsS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRUUsT0FBTyxFQUFFLE1BQU07TUFBRUksVUFBVSxFQUFFLFFBQVE7TUFBRUYsR0FBRyxFQUFFLEVBQUU7TUFBRXlHLFlBQVksRUFBRTtJQUFHO0VBQUUsZ0JBQy9Fak0sS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRWEsUUFBUSxFQUFFLEVBQUU7TUFBRUssS0FBSyxFQUFFdEY7SUFBUztFQUFFLEdBQUMsNENBQVksQ0FBQyxlQUM1RGhCLEtBQUEsQ0FBQTBFLGFBQUE7SUFBT2tCLElBQUksRUFBQyxNQUFNO0lBQUN2TyxLQUFLLEVBQUU0YSxRQUFTO0lBQUNwTSxRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBRXJRLENBQUM7TUFBQSxPQUFJMGMsV0FBVyxDQUFDMWMsQ0FBQyxDQUFDc1EsTUFBTSxDQUFDek8sS0FBSyxDQUFDO0lBQUEsQ0FBQztJQUN4RTBPLFdBQVcsRUFBQyxzQ0FBUTtJQUNwQlgsS0FBSyxFQUFBeEwsYUFBQSxDQUFBQSxhQUFBLEtBQU8rVCxXQUFXO01BQUVuSCxLQUFLLEVBQUUsR0FBRztNQUFFUixPQUFPLEVBQUU7SUFBVTtFQUFHLENBQUUsQ0FBQyxlQUNyRWhHLEtBQUEsQ0FBQTBFLGFBQUEsQ0FBQ3BELEdBQUc7SUFBQ3FGLE9BQU8sRUFBRSxTQUFUQSxPQUFPQSxDQUFBO01BQUEsT0FBUTJMLFNBQVMsQ0FBQyxVQUFBemIsQ0FBQztRQUFBLE9BQUksQ0FBQ0EsQ0FBQztNQUFBLEVBQUM7SUFBQSxDQUFDO0lBQUN1TyxLQUFLLEVBQUU7TUFBRVksT0FBTyxFQUFFO0lBQVc7RUFBRSxHQUFDLG9EQUM1RCxFQUFDcU0sTUFBTSxHQUFHLElBQUksR0FBRyxJQUN4QixDQUNGLENBQUMsZUFFTnJTLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQUU4RyxTQUFTLEVBQUU7SUFBTztFQUFFLGdCQUNoQ2xNLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQUUrRyxRQUFRLEVBQUU7SUFBYztFQUFFLGdCQUN0Q25NLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQ1ZFLE9BQU8sRUFBRSxNQUFNO01BQUV3QixtQkFBbUIsRUFBRS9CLFFBQVE7TUFBRVMsR0FBRyxFQUFFLENBQUM7TUFDdER1QixZQUFZLGVBQUFySCxNQUFBLENBQWVxQixHQUFHLENBQUU7TUFBRWlGLE9BQU8sRUFBRSxhQUFhO01BQUVDLFFBQVEsRUFBRSxFQUFFO01BQ3RFZSxVQUFVLEVBQUUsR0FBRztNQUFFVixLQUFLLEVBQUV0RjtJQUMxQjtFQUFFLGdCQUNBaEIsS0FBQSxDQUFBMEUsYUFBQSxjQUFLLGNBQU8sQ0FBQyxlQUFBMUUsS0FBQSxDQUFBMEUsYUFBQSxjQUFLLG9CQUFRLENBQUMsZUFBQTFFLEtBQUEsQ0FBQTBFLGFBQUEsY0FBSywwQkFBUyxDQUFDLGVBQUExRSxLQUFBLENBQUEwRSxhQUFBLGNBQUssY0FBTyxDQUFDLGVBQUExRSxLQUFBLENBQUEwRSxhQUFBLGNBQUssY0FBTyxDQUNoRSxDQUFDLEVBRUx1TCxLQUFLLENBQUNqWixNQUFNLEtBQUssQ0FBQyxpQkFDakJnSixLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFWSxPQUFPLEVBQUUsVUFBVTtNQUFFTSxLQUFLLEVBQUV0RixRQUFRO01BQUVpRixRQUFRLEVBQUU7SUFBRztFQUFFLEdBQUMsa0pBRS9ELENBQ04sRUFFQWdLLEtBQUssQ0FBQ3pULEdBQUcsQ0FBQyxVQUFDOUIsQ0FBQyxFQUFFMFAsR0FBRyxFQUFLO0lBQ3JCLElBQU0xVSxDQUFDLEdBQUdrZSxRQUFRLENBQUN4SixHQUFHLENBQUM7SUFDdkIsSUFBTTZJLE9BQU8sR0FBR1IsTUFBTSxJQUFJL2MsQ0FBQyxDQUFDdWQsT0FBTztJQUNuQyxvQkFDRWpULEtBQUEsQ0FBQTBFLGFBQUE7TUFBS2hKLEdBQUcsRUFBRTBPLEdBQUk7TUFBQ2hGLEtBQUssRUFBRTtRQUNwQkUsT0FBTyxFQUFFLE1BQU07UUFBRXdCLG1CQUFtQixFQUFFL0IsUUFBUTtRQUFFUyxHQUFHLEVBQUUsQ0FBQztRQUN0RFEsT0FBTyxFQUFFLFNBQVM7UUFBRWUsWUFBWSxnQkFBQXJILE1BQUEsQ0FBZ0IwQixLQUFLLENBQUU7UUFBRXNFLFVBQVUsRUFBRTtNQUN2RTtJQUFFLGdCQUNBMUYsS0FBQSxDQUFBMEUsYUFBQTtNQUFRck4sS0FBSyxFQUFFcUQsQ0FBQyxDQUFDeVcsSUFBSztNQUFDdEwsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUVyUSxDQUFDO1FBQUEsT0FBSThkLFVBQVUsQ0FBQ2xKLEdBQUcsRUFBRTVVLENBQUMsQ0FBQ3NRLE1BQU0sQ0FBQ3pPLEtBQUssQ0FBQztNQUFBLENBQUM7TUFBQytOLEtBQUssRUFBRXVJO0lBQVksZ0JBQ3hGM04sS0FBQSxDQUFBMEUsYUFBQTtNQUFRck4sS0FBSyxFQUFDO0lBQU0sR0FBRXVXLGNBQWMsQ0FBQzFMLElBQWEsQ0FBQyxlQUNuRGxDLEtBQUEsQ0FBQTBFLGFBQUE7TUFBUXJOLEtBQUssRUFBQztJQUFVLEdBQUV1VyxjQUFjLENBQUNDLFFBQWlCLENBQ3BELENBQUMsZUFDVDdOLEtBQUEsQ0FBQTBFLGFBQUE7TUFBUXJOLEtBQUssRUFBRXFELENBQUMsQ0FBQzBXLE1BQU87TUFBQ3ZMLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFFclEsQ0FBQztRQUFBLE9BQUk2ZCxVQUFVLENBQUNqSixHQUFHLEVBQUU7VUFBRWdILE1BQU0sRUFBRTViLENBQUMsQ0FBQ3NRLE1BQU0sQ0FBQ3pPO1FBQU0sQ0FBQyxDQUFDO01BQUEsQ0FBQztNQUM1RStOLEtBQUssRUFBQXhMLGFBQUEsQ0FBQUEsYUFBQSxLQUFPK1QsV0FBVztRQUFFMUQsV0FBVyxFQUFFZ0osT0FBTyxHQUFHLFNBQVMsR0FBRzdSLEtBQUs7UUFDeERrRixLQUFLLEVBQUUyTSxPQUFPLEdBQUcsU0FBUyxHQUFHNVMsTUFBTSxDQUFDVTtNQUFHO0lBQUcsR0FDeERrUyxPQUFPLGlCQUFJalQsS0FBQSxDQUFBMEUsYUFBQTtNQUFRck4sS0FBSyxFQUFFcUQsQ0FBQyxDQUFDMFc7SUFBTyxHQUFDLGtEQUFnQixDQUFDLEVBQ3JEdUIsWUFBWSxDQUFDalksQ0FBQyxDQUFDeVcsSUFBSSxFQUFFelcsQ0FBQyxDQUFDMFcsTUFBTSxDQUFDLENBQUM1VSxHQUFHLENBQUMsVUFBQTFHLENBQUM7TUFBQSxvQkFDbkNrSyxLQUFBLENBQUEwRSxhQUFBO1FBQVFoSixHQUFHLEVBQUU1RixDQUFDLENBQUMwTixFQUFHO1FBQUNuTSxLQUFLLEVBQUV2QixDQUFDLENBQUMwTjtNQUFHLEdBQUUxTixDQUFDLENBQUNpRixJQUFhLENBQUM7SUFBQSxDQUNsRCxDQUNLLENBQUMsZUFDVGlGLEtBQUEsQ0FBQTBFLGFBQUE7TUFBT2tCLElBQUksRUFBQyxRQUFRO01BQUN3RyxHQUFHLEVBQUMsR0FBRztNQUFDQyxJQUFJLEVBQUMsR0FBRztNQUFDaFYsS0FBSyxFQUFFcUQsQ0FBQyxDQUFDd1YsTUFBTztNQUMvQ3JLLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFFclEsQ0FBQztRQUFBLE9BQUk2ZCxVQUFVLENBQUNqSixHQUFHLEVBQUU7VUFBRThGLE1BQU0sRUFBRTFhLENBQUMsQ0FBQ3NRLE1BQU0sQ0FBQ3pPLEtBQUssS0FBSyxFQUFFLEdBQUcsRUFBRSxHQUFHaUQsTUFBTSxDQUFDOUUsQ0FBQyxDQUFDc1EsTUFBTSxDQUFDek8sS0FBSztRQUFFLENBQUMsQ0FBQztNQUFBLENBQUM7TUFDaEcrTixLQUFLLEVBQUF4TCxhQUFBLENBQUFBLGFBQUEsS0FBT29RLGdCQUFnQjtRQUFFQyxXQUFXLEVBQUVnSyxpQkFBaUIsQ0FBQ3ZaLENBQUMsQ0FBQyxHQUFHLFNBQVMsR0FBRzJGLE1BQU0sQ0FBQ2U7TUFBSztJQUFHLENBQUUsQ0FBQyxlQUN2R3BCLEtBQUEsQ0FBQTBFLGFBQUE7TUFBS1UsS0FBSyxFQUFFO1FBQUVnQixVQUFVLEVBQUUsV0FBVztRQUFFSCxRQUFRLEVBQUUsRUFBRTtRQUFFSyxLQUFLLEVBQUUyTSxPQUFPLEdBQUcsU0FBUyxHQUFHbFM7TUFBSTtJQUFFLEdBQ3JGa1MsT0FBTyxHQUFHLEdBQUcsTUFBQXZULE1BQUEsQ0FBTXFPLE9BQU8sQ0FBQ3JZLENBQUMsQ0FBQ3NkLFFBQVEsR0FBRzFZLE1BQU0sQ0FBQ0ksQ0FBQyxDQUFDd1YsTUFBTSxDQUFDLENBQUMsWUFBQXhRLE1BQUEsQ0FBSSxDQUFDaEssQ0FBQyxDQUFDc2QsUUFBUSxHQUFHMVksTUFBTSxDQUFDSSxDQUFDLENBQUN3VixNQUFNLENBQUMsRUFBRTdJLE9BQU8sQ0FBQyxDQUFDLENBQUMsWUFDckcsQ0FBQyxlQUNOckgsS0FBQSxDQUFBMEUsYUFBQTtNQUFLVSxLQUFLLEVBQUU7UUFBRUUsT0FBTyxFQUFFLE1BQU07UUFBRUUsR0FBRyxFQUFFO01BQUU7SUFBRSxnQkFDdEN4RixLQUFBLENBQUEwRSxhQUFBLENBQUNwRCxHQUFHO01BQUNzRixRQUFRLEVBQUV3RCxHQUFHLEtBQUssQ0FBRTtNQUFDekQsT0FBTyxFQUFFLFNBQVRBLE9BQU9BLENBQUE7UUFBQSxPQUFRNE0sUUFBUSxDQUFDbkosR0FBRyxFQUFFLENBQUMsQ0FBQyxDQUFDO01BQUEsQ0FBQztNQUFDaEYsS0FBSyxFQUFFO1FBQUVZLE9BQU8sRUFBRTtNQUFXO0lBQUUsR0FBQyxRQUFNLENBQUMsZUFDbkdoRyxLQUFBLENBQUEwRSxhQUFBLENBQUNwRCxHQUFHO01BQUNzRixRQUFRLEVBQUV3RCxHQUFHLEtBQUs2RixLQUFLLENBQUNqWixNQUFNLEdBQUcsQ0FBRTtNQUFDMlAsT0FBTyxFQUFFLFNBQVRBLE9BQU9BLENBQUE7UUFBQSxPQUFRNE0sUUFBUSxDQUFDbkosR0FBRyxFQUFFLENBQUMsQ0FBQztNQUFBLENBQUM7TUFBQ2hGLEtBQUssRUFBRTtRQUFFWSxPQUFPLEVBQUU7TUFBVztJQUFFLEdBQUMsUUFBTSxDQUFDLGVBQ2pIaEcsS0FBQSxDQUFBMEUsYUFBQSxDQUFDcEQsR0FBRztNQUFDb0wsTUFBTTtNQUFDL0YsT0FBTyxFQUFFLFNBQVRBLE9BQU9BLENBQUE7UUFBQSxPQUFRZ04sVUFBVSxDQUFDdkosR0FBRyxDQUFDO01BQUEsQ0FBQztNQUFDaEYsS0FBSyxFQUFFO1FBQUVZLE9BQU8sRUFBRTtNQUFXO0lBQUUsR0FBQyxRQUFNLENBQy9FLENBQ0YsQ0FBQztFQUVWLENBQUMsQ0FDRSxDQUNGLENBQ0YsQ0FBQyxlQUVOaEcsS0FBQSxDQUFBMEUsYUFBQSxDQUFDckQsR0FBRztJQUFDK0QsS0FBSyxFQUFFO01BQUVZLE9BQU8sRUFBRSxFQUFFO01BQUUrRixTQUFTLEVBQUU7SUFBRztFQUFFLGdCQUN6Qy9MLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQUVFLE9BQU8sRUFBRSxNQUFNO01BQUUwRyxjQUFjLEVBQUUsZUFBZTtNQUFFdEcsVUFBVSxFQUFFLFVBQVU7TUFBRXVHLFlBQVksRUFBRTtJQUFHO0VBQUUsZ0JBQ3pHak0sS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRWEsUUFBUSxFQUFFLEVBQUU7TUFBRUssS0FBSyxFQUFFdEY7SUFBUztFQUFFLEdBQUMsMEpBQWtDLENBQUMsZUFDbEZoQixLQUFBLENBQUEwRSxhQUFBO0lBQUtVLEtBQUssRUFBRTtNQUFFYSxRQUFRLEVBQUU7SUFBRztFQUFFLEdBQUMscUNBQ3JCLEVBQUNpSyxNQUFNLEtBQUssRUFBRSxHQUFHLEdBQUcsR0FBR0EsTUFBTSxFQUFDLHFCQUNyQyxlQUFBbFEsS0FBQSxDQUFBMEUsYUFBQTtJQUFHVSxLQUFLLEVBQUU7TUFBRWdCLFVBQVUsRUFBRTtJQUFZO0VBQUUsR0FBQyxHQUFDLEVBQUMySCxPQUFPLENBQUN0QyxhQUFhLENBQUMsRUFBQyxRQUFDLEVBQUNBLGFBQWEsQ0FBQ3BFLE9BQU8sQ0FBQyxDQUFDLENBQUMsRUFBQyxTQUFLLENBQzdGLENBQ0YsQ0FBQyxFQUNMNEksS0FBSyxDQUFDalosTUFBTSxLQUFLLENBQUMsZ0JBQ2pCZ0osS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRWtCLEtBQUssRUFBRXRGLFFBQVE7TUFBRWlGLFFBQVEsRUFBRTtJQUFHO0VBQUUsR0FBQyxRQUFNLENBQUMsZ0JBRXREakcsS0FBQSxDQUFBMEUsYUFBQTtJQUFLVSxLQUFLLEVBQUU7TUFBRUUsT0FBTyxFQUFFLE1BQU07TUFBRUcsTUFBTSxFQUFFLEVBQUU7TUFBRVMsTUFBTSxlQUFBeEcsTUFBQSxDQUFlMEIsS0FBSyxDQUFFO01BQUUrRSxZQUFZLEVBQUUsQ0FBQztNQUFFRSxVQUFVLEVBQUVuRixLQUFLO01BQUVzVCxRQUFRLEVBQUU7SUFBUztFQUFFLEdBQy9IdkUsS0FBSyxDQUFDelQsR0FBRyxDQUFDLFVBQUM5QixDQUFDLEVBQUUwUCxHQUFHLEVBQUs7SUFDckIsSUFBTTFVLENBQUMsR0FBR2tlLFFBQVEsQ0FBQ3hKLEdBQUcsQ0FBQztJQUN2QixJQUFNdlMsQ0FBQyxHQUFHbkMsQ0FBQyxDQUFDc2QsUUFBUSxHQUFHMVksTUFBTSxDQUFDSSxDQUFDLENBQUN3VixNQUFNLENBQUM7SUFDdkMsSUFBTStDLE9BQU8sR0FBR1IsTUFBTSxJQUFJL2MsQ0FBQyxDQUFDdWQsT0FBTztJQUNuQyxJQUFNbkgsS0FBSyxNQUFBcE0sTUFBQSxDQUFNaEssQ0FBQyxDQUFDcUYsSUFBSSxXQUFBMkUsTUFBQSxDQUFLaEYsQ0FBQyxDQUFDd1YsTUFBTSxLQUFLLEVBQUUsR0FBRyxHQUFHLEdBQUd4VixDQUFDLENBQUN3VixNQUFNLENBQUU7SUFDOUQsb0JBQ0VsUSxLQUFBLENBQUEwRSxhQUFBO01BQUtoSixHQUFHLEVBQUUwTyxHQUFJO01BQ1QrQyxLQUFLLEtBQUF6TixNQUFBLENBQUswSyxHQUFHLEdBQUcsQ0FBQyxvQkFBQTFLLE1BQUEsQ0FBT2tPLGNBQWMsQ0FBQ2xULENBQUMsQ0FBQ3lXLElBQUksQ0FBQyxRQUFBelIsTUFBQSxDQUFLb00sS0FBSyxZQUFBcE0sTUFBQSxDQUFJN0gsQ0FBQyxDQUFDd1AsT0FBTyxDQUFDLENBQUMsQ0FBQyxZQUFLO01BQzdFakMsS0FBSyxFQUFFO1FBQ0xPLElBQUksS0FBQWpHLE1BQUEsQ0FBS3hELElBQUksQ0FBQ29RLEdBQUcsQ0FBQ3pVLENBQUMsRUFBRSxLQUFLLENBQUMsU0FBTTtRQUFFc1UsUUFBUSxFQUFFLEVBQUU7UUFDL0M5RixVQUFVLEVBQUU0TSxPQUFPLEdBQUcsU0FBUyxHQUFHbkYsY0FBYyxDQUFDcFQsQ0FBQyxDQUFDeVcsSUFBSSxDQUFDO1FBQ3hEN0ssS0FBSyxFQUFFLFNBQVM7UUFBRUwsUUFBUSxFQUFFLEVBQUU7UUFBRWUsVUFBVSxFQUFFLEdBQUc7UUFDL0MxQixPQUFPLEVBQUUsTUFBTTtRQUFFSSxVQUFVLEVBQUUsUUFBUTtRQUFFTSxPQUFPLEVBQUUsT0FBTztRQUN2RHlPLFdBQVcsZUFBQS9VLE1BQUEsQ0FBZXdCLEtBQUssQ0FBRTtRQUFFc1QsUUFBUSxFQUFFLFFBQVE7UUFDckRFLFVBQVUsRUFBRSxRQUFRO1FBQUVDLFlBQVksRUFBRTtNQUN0QztJQUFFLEdBQUU3SSxLQUFXLENBQUM7RUFFekIsQ0FBQyxDQUNFLENBQ04sZUFDRDlMLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQUVFLE9BQU8sRUFBRSxNQUFNO01BQUVFLEdBQUcsRUFBRSxFQUFFO01BQUV1RyxTQUFTLEVBQUUsQ0FBQztNQUFFOUYsUUFBUSxFQUFFLEVBQUU7TUFBRUssS0FBSyxFQUFFdEY7SUFBUztFQUFFLGdCQUNwRmhCLEtBQUEsQ0FBQTBFLGFBQUEsNEJBQU0xRSxLQUFBLENBQUEwRSxhQUFBO0lBQU1VLEtBQUssRUFBRTtNQUFFa0IsS0FBSyxFQUFFd0gsY0FBYyxDQUFDNUw7SUFBSztFQUFFLEdBQUMsUUFBTyxDQUFDLG1DQUFZLENBQUMsZUFDeEVsQyxLQUFBLENBQUEwRSxhQUFBLDRCQUFNMUUsS0FBQSxDQUFBMEUsYUFBQTtJQUFNVSxLQUFLLEVBQUU7TUFBRWtCLEtBQUssRUFBRXdILGNBQWMsQ0FBQ0Q7SUFBUztFQUFFLEdBQUMsUUFBTyxDQUFDLHlDQUFhLENBQUMsZUFDN0U3TixLQUFBLENBQUEwRSxhQUFBLDRCQUFNMUUsS0FBQSxDQUFBMEUsYUFBQTtJQUFNVSxLQUFLLEVBQUU7TUFBRWtCLEtBQUssRUFBRTtJQUFVO0VBQUUsR0FBQyxRQUFPLENBQUMseUNBQWEsQ0FDM0QsQ0FDRixDQUFDLEVBRUw0TixVQUFVLGlCQUNUbFUsS0FBQSxDQUFBMEUsYUFBQSxDQUFDMkQsSUFBSTtJQUFDakQsS0FBSyxFQUFFO01BQUUyRyxTQUFTLEVBQUU7SUFBRztFQUFFLEdBQUMsOE1BQXdDLENBRXZFLENBQUMsZUFFTi9MLEtBQUEsQ0FBQTBFLGFBQUE7SUFBS1UsS0FBSyxFQUFFO01BQUVFLE9BQU8sRUFBRSxNQUFNO01BQUVFLEdBQUcsRUFBRSxFQUFFO01BQUV3RyxjQUFjLEVBQUUsVUFBVTtNQUFFL0UsVUFBVSxFQUFFO0lBQUU7RUFBRSxnQkFDbEZqSCxLQUFBLENBQUEwRSxhQUFBLENBQUNwRCxHQUFHO0lBQUNxRixPQUFPLEVBQUU5QjtFQUFTLEdBQUMsZ0NBQVUsQ0FBQyxlQUNuQzdFLEtBQUEsQ0FBQTBFLGFBQUEsQ0FBQ3BELEdBQUc7SUFBQ21GLE9BQU87SUFBQ0MsR0FBRztJQUFDRSxRQUFRLEVBQUUrQyxNQUFPO0lBQUNoRCxPQUFPLEVBQUVxRTtFQUFXLEdBQUVyQixNQUFNLEdBQUcsTUFBTSxHQUFHLElBQVUsQ0FDbEYsQ0FDRixDQUFDO0FBRVY7QUFFQXRKLE1BQU0sQ0FBQ1AsY0FBYyxHQUFHQSxjQUFjO0FBQ3RDTyxNQUFNLENBQUNzRSxnQkFBZ0IsR0FBR0EsZ0JBQWdCO0FBQzFDdEUsTUFBTSxDQUFDNk4sY0FBYyxHQUFHQSxjQUFjIiwiaWdub3JlTGlzdCI6W119
