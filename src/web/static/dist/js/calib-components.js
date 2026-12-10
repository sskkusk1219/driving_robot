// 自動生成: js/calib-components.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
// ── JogKey ────────────────────────────────────────────────
// Square jog button with label and keyboard shortcut hint
function JogKey(_ref) {
  var label = _ref.label,
    hint = _ref.hint,
    onClick = _ref.onClick,
    disabled = _ref.disabled,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 64 : _ref$size;
  var _window = window,
    INK = _window.INK,
    INK_SOFT = _window.INK_SOFT,
    PAPER = _window.PAPER,
    PAPER_2 = _window.PAPER_2,
    HATCH = _window.HATCH;
  var style = {
    // 幅は size 以上で文字に合わせて広がる（「−0.01」が 48px に収まらない）。列の中では一番広いボタンにそろう
    minWidth: size,
    height: size,
    padding: '0 4px',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    border: "2px solid ".concat(INK),
    borderRadius: 4,
    background: disabled ? HATCH : PAPER,
    cursor: disabled ? 'default' : 'pointer',
    userSelect: 'none',
    gap: 2,
    opacity: disabled ? 0.45 : 1,
    boxShadow: disabled ? 'none' : "3px 3px 0 ".concat(INK),
    transition: 'box-shadow 0.1s, transform 0.1s'
  };
  var handleDown = function handleDown(e) {
    if (disabled) return;
    e.currentTarget.style.boxShadow = '1px 1px 0 ' + INK;
    e.currentTarget.style.transform = 'translate(2px,2px)';
  };
  var handleUp = function handleUp(e) {
    e.currentTarget.style.boxShadow = "3px 3px 0 ".concat(INK);
    e.currentTarget.style.transform = '';
    if (!disabled && onClick) onClick();
  };
  return React.createElement('div', {
    style: style,
    onMouseDown: handleDown,
    onMouseUp: handleUp,
    onMouseLeave: function onMouseLeave(e) {
      e.currentTarget.style.boxShadow = "3px 3px 0 ".concat(INK);
      e.currentTarget.style.transform = '';
    },
    onTouchStart: handleDown,
    onTouchEnd: handleUp
  }, React.createElement('span', {
    style: {
      fontSize: 20,
      fontWeight: 700,
      lineHeight: 1
    }
  }, label), hint && React.createElement('span', {
    style: {
      fontSize: 10,
      color: INK_SOFT
    }
  }, hint));
}

// ── PosRuler ──────────────────────────────────────────────
// SVG ruler showing ZERO (green) and FULL (red) markers plus current position triangle
function PosRuler(_ref2) {
  var _React;
  var zeroPos = _ref2.zeroPos,
    fullPos = _ref2.fullPos,
    currentPos = _ref2.currentPos,
    _ref2$maxPulse = _ref2.maxPulse,
    maxPulse = _ref2$maxPulse === void 0 ? 9500 : _ref2$maxPulse,
    _ref2$label = _ref2.label,
    label = _ref2$label === void 0 ? '' : _ref2$label;
  var _window2 = window,
    INK = _window2.INK;
  var W = 480,
    H = 56;
  var PL = 24,
    PR = 24;
  var trackW = W - PL - PR;
  var toX = function toX(pulse) {
    return PL + pulse / maxPulse * trackW;
  };
  var zeroX = toX(zeroPos !== null && zeroPos !== void 0 ? zeroPos : 0);
  var fullX = toX(fullPos !== null && fullPos !== void 0 ? fullPos : maxPulse);
  var curX = toX(Math.max(0, Math.min(maxPulse, currentPos !== null && currentPos !== void 0 ? currentPos : 0)));

  // triangle pointing down
  var tri = function tri(x, color) {
    return "M".concat(x, ",").concat(H - 14, " L").concat(x - 7, ",").concat(H - 26, " L").concat(x + 7, ",").concat(H - 26, " Z");
  };
  var tickVals = [0, 2000, 4000, 6000, 8000, 9500];
  return (_React = React).createElement.apply(_React, ['svg', {
    viewBox: "0 0 ".concat(W, " ").concat(H),
    width: '100%',
    height: H,
    style: {
      display: 'block',
      overflow: 'visible'
    }
  },
  // track line
  React.createElement('line', {
    x1: PL,
    y1: H - 14,
    x2: PL + trackW,
    y2: H - 14,
    stroke: INK,
    strokeWidth: 2
  })].concat(_toConsumableArray(tickVals.map(function (v) {
    var x = PL + v / maxPulse * trackW;
    return React.createElement('g', {
      key: v
    }, React.createElement('line', {
      x1: x,
      y1: H - 10,
      x2: x,
      y2: H - 18,
      stroke: INK,
      strokeWidth: 1.5
    }), React.createElement('text', {
      x: x,
      y: H - 3,
      textAnchor: 'middle',
      fontSize: 9,
      fill: '#9a9080'
    }, v));
  })), [
  // ZERO marker
  zeroPos != null && React.createElement('g', null, React.createElement('path', {
    d: tri(zeroX, '#3aac3a'),
    fill: '#3aac3a'
  }), React.createElement('text', {
    x: zeroX,
    y: H - 30,
    textAnchor: 'middle',
    fontSize: 9,
    fill: '#3aac3a',
    fontWeight: 700
  }, 'ZERO')),
  // FULL marker
  fullPos != null && React.createElement('g', null, React.createElement('path', {
    d: tri(fullX, '#e05050'),
    fill: '#e05050'
  }), React.createElement('text', {
    x: fullX,
    y: H - 30,
    textAnchor: 'middle',
    fontSize: 9,
    fill: '#e05050',
    fontWeight: 700
  }, 'FULL')),
  // Current position (hollow triangle)
  currentPos != null && React.createElement('g', null, React.createElement('path', {
    d: tri(curX, INK),
    fill: 'none',
    stroke: INK,
    strokeWidth: 2
  }), React.createElement('text', {
    x: curX,
    y: 14,
    textAnchor: 'middle',
    fontSize: 10,
    fill: INK
  }, currentPos)),
  // label
  label && React.createElement('text', {
    x: PL,
    y: 12,
    fontSize: 11,
    fill: '#9a9080'
  }, label)]));
}

// ── OpeningBar ────────────────────────────────────────────
// Horizontal bar showing current opening percentage
function OpeningBar(_ref3) {
  var _ref3$value = _ref3.value,
    value = _ref3$value === void 0 ? 0 : _ref3$value,
    _ref3$color = _ref3.color,
    color = _ref3$color === void 0 ? '#ddd4c4' : _ref3$color,
    _ref3$label = _ref3.label,
    label = _ref3$label === void 0 ? '' : _ref3$label;
  var _window3 = window,
    INK = _window3.INK,
    PAPER = _window3.PAPER,
    HATCH = _window3.HATCH;
  var pct = Math.max(0, Math.min(100, value));
  return React.createElement('div', {
    style: {
      width: '100%'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 11,
      marginBottom: 2
    }
  }, React.createElement('span', null, label), React.createElement('span', {
    style: {
      fontWeight: 700
    }
  }, "".concat(pct.toFixed(1), "%"))), React.createElement('div', {
    style: {
      width: '100%',
      height: 16,
      border: "1.5px solid ".concat(INK),
      borderRadius: 2,
      background: PAPER,
      overflow: 'hidden'
    }
  }, React.createElement('div', {
    style: {
      width: "".concat(pct, "%"),
      height: '100%',
      background: color,
      transition: 'width 0.1s'
    }
  })));
}

// ── DragSlider ────────────────────────────────────────────
// Horizontal drag slider (left=decrease, right=increase).
// Optional zeroPos / fullPos show calibration markers.
function DragSlider(_ref4) {
  var currentPos = _ref4.currentPos,
    _ref4$maxPulse = _ref4.maxPulse,
    maxPulse = _ref4$maxPulse === void 0 ? 9500 : _ref4$maxPulse,
    axisId = _ref4.axisId,
    onJog = _ref4.onJog,
    zeroPos = _ref4.zeroPos,
    fullPos = _ref4.fullPos,
    disabled = _ref4.disabled,
    displayValue = _ref4.displayValue,
    _ref4$unit = _ref4.unit,
    unit = _ref4$unit === void 0 ? '% (開度)' : _ref4$unit,
    minPos = _ref4.minPos,
    maxPos = _ref4.maxPos;
  var _React2 = React,
    useRef = _React2.useRef;
  var _window4 = window,
    INK = _window4.INK,
    INK_SOFT = _window4.INK_SOFT,
    PAPER = _window4.PAPER,
    HATCH = _window4.HATCH;
  var ref = useRef(null);
  var dragging = useRef(false);
  var lastX = useRef(0);
  var pending = useRef(0);
  var timer = useRef(null);
  function flush() {
    if (pending.current !== 0) {
      onJog(axisId, pending.current);
      pending.current = 0;
    }
    timer.current = null;
  }
  function onPointerDown(e) {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    lastX.current = e.clientX;
  }
  function onPointerMove(e) {
    if (disabled || !dragging.current || !ref.current) return;
    var w = ref.current.getBoundingClientRect().width;
    if (w === 0) return;
    var dx = e.clientX - lastX.current;
    var step = Math.round(dx / w * maxPulse);
    if (step !== 0) {
      pending.current += step;
      lastX.current = e.clientX;
      if (!timer.current) timer.current = setTimeout(flush, 80);
    }
  }
  function onPointerUp() {
    dragging.current = false;
  }
  var pct = function pct(v) {
    return Math.max(0, Math.min(100, v / maxPulse * 100));
  };
  var fillPct = pct(currentPos);
  var ticks = [0, 0.25, 0.5, 0.75, 1];
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      flex: 1,
      minHeight: 0,
      position: 'relative',
      border: "1.4px solid ".concat(INK),
      background: PAPER,
      cursor: disabled ? 'not-allowed' : 'ew-resize',
      userSelect: 'none',
      overflow: 'hidden',
      opacity: disabled ? 0.4 : 1
    },
    onPointerDown: onPointerDown,
    onPointerMove: onPointerMove,
    onPointerUp: onPointerUp,
    onPointerCancel: onPointerUp
  }, ticks.map(function (f) {
    return /*#__PURE__*/React.createElement("div", {
      key: f,
      style: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: "".concat(f * 100, "%"),
        width: 1,
        background: HATCH,
        opacity: 0.6,
        pointerEvents: 'none'
      }
    });
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      width: "".concat(fillPct, "%"),
      background: INK,
      opacity: 0.10,
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: "".concat(fillPct, "%"),
      width: 3,
      background: INK,
      pointerEvents: 'none'
    }
  }), zeroPos != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: "".concat(pct(zeroPos), "%"),
      width: 2,
      background: '#3aac3a',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 4,
      left: 4,
      fontSize: 9,
      color: '#3aac3a',
      fontWeight: 700,
      whiteSpace: 'nowrap'
    }
  }, "ZERO")), fullPos != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: "".concat(pct(fullPos), "%"),
      width: 2,
      background: '#e05050',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 4,
      left: 4,
      fontSize: 9,
      color: '#e05050',
      fontWeight: 700,
      whiteSpace: 'nowrap'
    }
  }, "FULL")), minPos != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: "".concat(pct(minPos), "%"),
      width: 2,
      background: '#c8922a',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 4,
      left: 4,
      fontSize: 9,
      color: '#c8922a',
      fontWeight: 700,
      whiteSpace: 'nowrap'
    }
  }, "\u4FDD\u5B58\u6E08\u307F min")), maxPos != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: "".concat(pct(maxPos), "%"),
      width: 2,
      background: '#e0607a',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 4,
      right: 4,
      fontSize: 9,
      color: '#e0607a',
      fontWeight: 700,
      whiteSpace: 'nowrap'
    }
  }, "\u4FDD\u5B58\u6E08\u307F max")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontFamily: 'inherit',
      fontWeight: 700,
      lineHeight: 1
    }
  }, displayValue !== null && displayValue !== void 0 ? displayValue : currentPos == null ? '—' : (currentPos / maxPulse * 100).toFixed(2)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: INK_SOFT
    }
  }, unit)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 4,
      left: 6,
      fontSize: 12,
      color: INK_SOFT,
      pointerEvents: 'none'
    }
  }, "0 %"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 4,
      right: 6,
      fontSize: 12,
      color: INK_SOFT,
      pointerEvents: 'none'
    }
  }, "100 %"));
}

// ── useJogKeys ────────────────────────────────────────────
// キャリブレーション・手動運転共通のキー操作。
//   キーボードの上の段ほど小さい量（ボタンの並びと同じ。左手の左列が −・右列が +）:
//   3 / 2 = +1 / −1 pulse（0.01%）、e / w = ±10（0.1%）、d / s = ±100（1%）、c / x = ±1000（10%）、Tab = 軸切替、Enter = onEnter(axis)（任意）
// 入力欄（input/textarea/select）と修飾キー付きは無視。応答待ちの間のキーリピートは捨てる。
// enabled が false の間は何もしない。onJog(axisId, step) / onEnter(axisId) は Promise を返せる。
function useJogKeys(_ref5) {
  var enabled = _ref5.enabled,
    selectedAxis = _ref5.selectedAxis,
    setSelectedAxis = _ref5.setSelectedAxis,
    onJog = _ref5.onJog,
    onEnter = _ref5.onEnter;
  var _React3 = React,
    useEffect = _React3.useEffect,
    useRef = _React3.useRef;
  var busyRef = useRef(false);
  var latest = useRef({});
  latest.current = {
    enabled: enabled,
    selectedAxis: selectedAxis,
    onJog: onJog,
    onEnter: onEnter
  };
  useEffect(function () {
    function run(_x) {
      return _run.apply(this, arguments);
    }
    function _run() {
      _run = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(fn) {
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              if (!busyRef.current) {
                _context.n = 1;
                break;
              }
              return _context.a(2);
            case 1:
              busyRef.current = true;
              _context.p = 2;
              _context.n = 3;
              return fn();
            case 3:
              _context.p = 3;
              busyRef.current = false;
              return _context.f(3);
            case 4:
              return _context.a(2);
          }
        }, _callee, null, [[2,, 3, 4]]);
      }));
      return _run.apply(this, arguments);
    }
    function onKeyDown(e) {
      var st = latest.current;
      if (window.__drvViewer) return; // 閲覧中のウィンドウはキー操作でジョグしない
      if (!st.enabled) return;
      var tag = e.target && e.target.tagName || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var axis = st.selectedAxis;
      var steps = {
        3: 1,
        2: -1,
        e: 10,
        w: -10,
        d: 100,
        s: -100,
        c: 1000,
        x: -1000
      };
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k in steps) {
        e.preventDefault();
        run(function () {
          return st.onJog(axis, steps[k]);
        });
      } else if (k === 'Enter' && st.onEnter) {
        e.preventDefault();
        run(function () {
          return st.onEnter(axis);
        });
      } else if (k === 'Tab') {
        e.preventDefault();
        setSelectedAxis(function (a) {
          return a === 'brake' ? 'accel' : 'brake';
        });
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return function () {
      return window.removeEventListener('keydown', onKeyDown);
    };
  }, []);
}

// ── AxisPanel ─────────────────────────────────────────────
// 軸パネルの外枠。クリックで軸を選び、選択中は橙の枠と「（キー操作中）」を表示する。
// 共有 Box は onClick を受け取らないので外側の div の onMouseDown で拾う。
function AxisPanel(_ref6) {
  var label = _ref6.label,
    axisId = _ref6.axisId,
    selected = _ref6.selected,
    _ref6$enabled = _ref6.enabled,
    enabled = _ref6$enabled === void 0 ? true : _ref6$enabled,
    onSelect = _ref6.onSelect,
    children = _ref6.children;
  var _window5 = window,
    Box = _window5.Box;
  var on = selected && enabled;
  return /*#__PURE__*/React.createElement("div", {
    onMouseDown: function onMouseDown() {
      return onSelect && onSelect(axisId);
    },
    style: {
      display: 'flex',
      flex: 1,
      minHeight: 0,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(Box, {
    label: on ? "".concat(label, "\uFF08\u30AD\u30FC\u64CD\u4F5C\u4E2D\uFF09") : label,
    style: _objectSpread({
      padding: '10px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      flex: 1,
      minHeight: 0
    }, on ? {
      border: '2px solid #c8922a'
    } : {})
  }, children));
}

// ── JogRow ────────────────────────────────────────────────
// −1/−10/−100/−1000 ボタン（左列）+ ドラッグスライダー + +1/+10/+100/+1000 ボタン（右列）。小さい量が上。
// ヒント文字は 2/w/s/x（−）と 3/e/d/c（+）＝キーボードの上の段から。4 段になるので JogKey は 48px。
// 表示はキャリブレーション・手動運転とも開度 %（キリの良い値。実際は 9500 pulse = 100% なので 10 は 10.53%）。
// displayValue / unit / minPos はスライダーの中央表示と min の印（キャリブレーション画面用）。
var JOG_STEPS = [1, 10, 100, 1000];
var JOG_HINTS_NEG = ['2', 'w', 's', 'x'];
var JOG_HINTS_POS = ['3', 'e', 'd', 'c'];
function JogRow(_ref7) {
  var axisId = _ref7.axisId,
    currentPos = _ref7.currentPos,
    onJog = _ref7.onJog,
    zeroPos = _ref7.zeroPos,
    fullPos = _ref7.fullPos,
    disabled = _ref7.disabled,
    _ref7$labels = _ref7.labels,
    labels = _ref7$labels === void 0 ? ['0.01', '0.1', '1', '10'] : _ref7$labels,
    displayValue = _ref7.displayValue,
    unit = _ref7.unit,
    minPos = _ref7.minPos,
    maxPos = _ref7.maxPos;
  var col = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 6
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: col
  }, JOG_STEPS.map(function (st, i) {
    return /*#__PURE__*/React.createElement(JogKey, {
      key: st,
      size: 48,
      label: "\u2212".concat(labels[i]),
      hint: JOG_HINTS_NEG[i],
      onClick: function onClick() {
        return onJog(axisId, -st);
      },
      disabled: disabled
    });
  })), /*#__PURE__*/React.createElement(DragSlider, {
    currentPos: currentPos,
    axisId: axisId,
    onJog: onJog,
    zeroPos: zeroPos,
    fullPos: fullPos,
    disabled: disabled,
    displayValue: displayValue,
    unit: unit,
    minPos: minPos,
    maxPos: maxPos
  }), /*#__PURE__*/React.createElement("div", {
    style: col
  }, JOG_STEPS.map(function (st, i) {
    return /*#__PURE__*/React.createElement(JogKey, {
      key: st,
      size: 48,
      label: "+".concat(labels[i]),
      hint: JOG_HINTS_POS[i],
      onClick: function onClick() {
        return onJog(axisId, st);
      },
      disabled: disabled
    });
  })));
}
Object.assign(window, {
  JogKey: JogKey,
  PosRuler: PosRuler,
  OpeningBar: OpeningBar,
  DragSlider: DragSlider,
  useJogKeys: useJogKeys,
  AxisPanel: AxisPanel,
  JogRow: JogRow
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl90b0NvbnN1bWFibGVBcnJheSIsIl9hcnJheVdpdGhvdXRIb2xlcyIsIl9pdGVyYWJsZVRvQXJyYXkiLCJfdW5zdXBwb3J0ZWRJdGVyYWJsZVRvQXJyYXkiLCJfbm9uSXRlcmFibGVTcHJlYWQiLCJfYXJyYXlMaWtlVG9BcnJheSIsInRvU3RyaW5nIiwic2xpY2UiLCJjb25zdHJ1Y3RvciIsIm5hbWUiLCJBcnJheSIsImZyb20iLCJ0ZXN0IiwiaXNBcnJheSIsIkpvZ0tleSIsIl9yZWYiLCJsYWJlbCIsImhpbnQiLCJvbkNsaWNrIiwiZGlzYWJsZWQiLCJfcmVmJHNpemUiLCJzaXplIiwiX3dpbmRvdyIsIndpbmRvdyIsIklOSyIsIklOS19TT0ZUIiwiUEFQRVIiLCJQQVBFUl8yIiwiSEFUQ0giLCJzdHlsZSIsIm1pbldpZHRoIiwiaGVpZ2h0IiwicGFkZGluZyIsImJveFNpemluZyIsImRpc3BsYXkiLCJmbGV4RGlyZWN0aW9uIiwiYWxpZ25JdGVtcyIsImp1c3RpZnlDb250ZW50IiwiYm9yZGVyIiwiY29uY2F0IiwiYm9yZGVyUmFkaXVzIiwiYmFja2dyb3VuZCIsImN1cnNvciIsInVzZXJTZWxlY3QiLCJnYXAiLCJvcGFjaXR5IiwiYm94U2hhZG93IiwidHJhbnNpdGlvbiIsImhhbmRsZURvd24iLCJjdXJyZW50VGFyZ2V0IiwidHJhbnNmb3JtIiwiaGFuZGxlVXAiLCJSZWFjdCIsImNyZWF0ZUVsZW1lbnQiLCJvbk1vdXNlRG93biIsIm9uTW91c2VVcCIsIm9uTW91c2VMZWF2ZSIsIm9uVG91Y2hTdGFydCIsIm9uVG91Y2hFbmQiLCJmb250U2l6ZSIsImZvbnRXZWlnaHQiLCJsaW5lSGVpZ2h0IiwiY29sb3IiLCJQb3NSdWxlciIsIl9yZWYyIiwiX1JlYWN0IiwiemVyb1BvcyIsImZ1bGxQb3MiLCJjdXJyZW50UG9zIiwiX3JlZjIkbWF4UHVsc2UiLCJtYXhQdWxzZSIsIl9yZWYyJGxhYmVsIiwiX3dpbmRvdzIiLCJXIiwiSCIsIlBMIiwiUFIiLCJ0cmFja1ciLCJ0b1giLCJwdWxzZSIsInplcm9YIiwiZnVsbFgiLCJjdXJYIiwiTWF0aCIsIm1heCIsIm1pbiIsInRyaSIsIngiLCJ0aWNrVmFscyIsInZpZXdCb3giLCJ3aWR0aCIsIm92ZXJmbG93IiwieDEiLCJ5MSIsIngyIiwieTIiLCJzdHJva2UiLCJzdHJva2VXaWR0aCIsIm1hcCIsImtleSIsInRleHRBbmNob3IiLCJmaWxsIiwiT3BlbmluZ0JhciIsIl9yZWYzIiwiX3JlZjMkdmFsdWUiLCJfcmVmMyRjb2xvciIsIl9yZWYzJGxhYmVsIiwiX3dpbmRvdzMiLCJwY3QiLCJtYXJnaW5Cb3R0b20iLCJ0b0ZpeGVkIiwiRHJhZ1NsaWRlciIsIl9yZWY0IiwiX3JlZjQkbWF4UHVsc2UiLCJheGlzSWQiLCJvbkpvZyIsImRpc3BsYXlWYWx1ZSIsIl9yZWY0JHVuaXQiLCJ1bml0IiwibWluUG9zIiwibWF4UG9zIiwiX1JlYWN0MiIsInVzZVJlZiIsIl93aW5kb3c0IiwicmVmIiwiZHJhZ2dpbmciLCJsYXN0WCIsInBlbmRpbmciLCJ0aW1lciIsImZsdXNoIiwiY3VycmVudCIsIm9uUG9pbnRlckRvd24iLCJzZXRQb2ludGVyQ2FwdHVyZSIsInBvaW50ZXJJZCIsImNsaWVudFgiLCJvblBvaW50ZXJNb3ZlIiwiZ2V0Qm91bmRpbmdDbGllbnRSZWN0IiwiZHgiLCJzdGVwIiwicm91bmQiLCJzZXRUaW1lb3V0Iiwib25Qb2ludGVyVXAiLCJmaWxsUGN0IiwidGlja3MiLCJmbGV4IiwibWluSGVpZ2h0IiwicG9zaXRpb24iLCJvblBvaW50ZXJDYW5jZWwiLCJ0b3AiLCJib3R0b20iLCJsZWZ0IiwicG9pbnRlckV2ZW50cyIsIndoaXRlU3BhY2UiLCJyaWdodCIsImluc2V0IiwiZm9udEZhbWlseSIsInVzZUpvZ0tleXMiLCJfcmVmNSIsImVuYWJsZWQiLCJzZWxlY3RlZEF4aXMiLCJzZXRTZWxlY3RlZEF4aXMiLCJvbkVudGVyIiwiX1JlYWN0MyIsInVzZUVmZmVjdCIsImJ1c3lSZWYiLCJsYXRlc3QiLCJydW4iLCJfeCIsIl9ydW4iLCJfY2FsbGVlIiwiZm4iLCJfY29udGV4dCIsIm9uS2V5RG93biIsInN0IiwiX19kcnZWaWV3ZXIiLCJ0YWciLCJ0YXJnZXQiLCJ0YWdOYW1lIiwiY3RybEtleSIsIm1ldGFLZXkiLCJhbHRLZXkiLCJheGlzIiwic3RlcHMiLCJzIiwiayIsInRvTG93ZXJDYXNlIiwicHJldmVudERlZmF1bHQiLCJhZGRFdmVudExpc3RlbmVyIiwicmVtb3ZlRXZlbnRMaXN0ZW5lciIsIkF4aXNQYW5lbCIsIl9yZWY2Iiwic2VsZWN0ZWQiLCJfcmVmNiRlbmFibGVkIiwib25TZWxlY3QiLCJjaGlsZHJlbiIsIl93aW5kb3c1IiwiQm94Iiwib24iLCJfb2JqZWN0U3ByZWFkIiwiSk9HX1NURVBTIiwiSk9HX0hJTlRTX05FRyIsIkpPR19ISU5UU19QT1MiLCJKb2dSb3ciLCJfcmVmNyIsIl9yZWY3JGxhYmVscyIsImxhYmVscyIsImNvbCIsImFzc2lnbiJdLCJzb3VyY2VzIjpbIi9zdGF0aWMvanMvY2FsaWItY29tcG9uZW50cy5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyDilIDilIAgSm9nS2V5IOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8gU3F1YXJlIGpvZyBidXR0b24gd2l0aCBsYWJlbCBhbmQga2V5Ym9hcmQgc2hvcnRjdXQgaGludFxuZnVuY3Rpb24gSm9nS2V5KHsgbGFiZWwsIGhpbnQsIG9uQ2xpY2ssIGRpc2FibGVkLCBzaXplID0gNjQgfSkge1xuICBjb25zdCB7IElOSywgSU5LX1NPRlQsIFBBUEVSLCBQQVBFUl8yLCBIQVRDSCB9ID0gd2luZG93O1xuICBjb25zdCBzdHlsZSA9IHtcbiAgICAvLyDluYXjga8gc2l6ZSDku6XkuIrjgafmloflrZfjgavlkIjjgo/jgZvjgabluoPjgYzjgovvvIjjgIziiJIwLjAx44CN44GMIDQ4cHgg44Gr5Y+O44G+44KJ44Gq44GE77yJ44CC5YiX44Gu5Lit44Gn44Gv5LiA55Wq5bqD44GE44Oc44K/44Oz44Gr44Gd44KN44GGXG4gICAgbWluV2lkdGg6IHNpemUsIGhlaWdodDogc2l6ZSwgcGFkZGluZzogJzAgNHB4JywgYm94U2l6aW5nOiAnYm9yZGVyLWJveCcsXG4gICAgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJyxcbiAgICBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLFxuICAgIGJvcmRlcjogYDJweCBzb2xpZCAke0lOS31gLFxuICAgIGJvcmRlclJhZGl1czogNCxcbiAgICBiYWNrZ3JvdW5kOiBkaXNhYmxlZCA/IEhBVENIIDogUEFQRVIsXG4gICAgY3Vyc29yOiBkaXNhYmxlZCA/ICdkZWZhdWx0JyA6ICdwb2ludGVyJyxcbiAgICB1c2VyU2VsZWN0OiAnbm9uZScsXG4gICAgZ2FwOiAyLFxuICAgIG9wYWNpdHk6IGRpc2FibGVkID8gMC40NSA6IDEsXG4gICAgYm94U2hhZG93OiBkaXNhYmxlZCA/ICdub25lJyA6IGAzcHggM3B4IDAgJHtJTkt9YCxcbiAgICB0cmFuc2l0aW9uOiAnYm94LXNoYWRvdyAwLjFzLCB0cmFuc2Zvcm0gMC4xcycsXG4gIH07XG4gIGNvbnN0IGhhbmRsZURvd24gPSBlID0+IHtcbiAgICBpZiAoZGlzYWJsZWQpIHJldHVybjtcbiAgICBlLmN1cnJlbnRUYXJnZXQuc3R5bGUuYm94U2hhZG93ID0gJzFweCAxcHggMCAnICsgSU5LO1xuICAgIGUuY3VycmVudFRhcmdldC5zdHlsZS50cmFuc2Zvcm0gPSAndHJhbnNsYXRlKDJweCwycHgpJztcbiAgfTtcbiAgY29uc3QgaGFuZGxlVXAgPSBlID0+IHtcbiAgICBlLmN1cnJlbnRUYXJnZXQuc3R5bGUuYm94U2hhZG93ID0gYDNweCAzcHggMCAke0lOS31gO1xuICAgIGUuY3VycmVudFRhcmdldC5zdHlsZS50cmFuc2Zvcm0gPSAnJztcbiAgICBpZiAoIWRpc2FibGVkICYmIG9uQ2xpY2spIG9uQ2xpY2soKTtcbiAgfTtcbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHtcbiAgICBzdHlsZSxcbiAgICBvbk1vdXNlRG93bjogaGFuZGxlRG93bixcbiAgICBvbk1vdXNlVXA6IGhhbmRsZVVwLFxuICAgIG9uTW91c2VMZWF2ZTogZSA9PiB7IGUuY3VycmVudFRhcmdldC5zdHlsZS5ib3hTaGFkb3cgPSBgM3B4IDNweCAwICR7SU5LfWA7IGUuY3VycmVudFRhcmdldC5zdHlsZS50cmFuc2Zvcm0gPSAnJzsgfSxcbiAgICBvblRvdWNoU3RhcnQ6IGhhbmRsZURvd24sXG4gICAgb25Ub3VjaEVuZDogaGFuZGxlVXAsXG4gIH0sXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgc3R5bGU6IHsgZm9udFNpemU6IDIwLCBmb250V2VpZ2h0OiA3MDAsIGxpbmVIZWlnaHQ6IDEgfSB9LCBsYWJlbCksXG4gICAgaGludCAmJiBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgeyBzdHlsZTogeyBmb250U2l6ZTogMTAsIGNvbG9yOiBJTktfU09GVCB9IH0sIGhpbnQpLFxuICApO1xufVxuXG4vLyDilIDilIAgUG9zUnVsZXIg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4vLyBTVkcgcnVsZXIgc2hvd2luZyBaRVJPIChncmVlbikgYW5kIEZVTEwgKHJlZCkgbWFya2VycyBwbHVzIGN1cnJlbnQgcG9zaXRpb24gdHJpYW5nbGVcbmZ1bmN0aW9uIFBvc1J1bGVyKHsgemVyb1BvcywgZnVsbFBvcywgY3VycmVudFBvcywgbWF4UHVsc2UgPSA5NTAwLCBsYWJlbCA9ICcnIH0pIHtcbiAgY29uc3QgeyBJTksgfSA9IHdpbmRvdztcbiAgY29uc3QgVyA9IDQ4MCwgSCA9IDU2O1xuICBjb25zdCBQTCA9IDI0LCBQUiA9IDI0O1xuICBjb25zdCB0cmFja1cgPSBXIC0gUEwgLSBQUjtcblxuICBjb25zdCB0b1ggPSBwdWxzZSA9PiBQTCArIChwdWxzZSAvIG1heFB1bHNlKSAqIHRyYWNrVztcbiAgY29uc3QgemVyb1ggID0gdG9YKHplcm9Qb3MgID8/IDApO1xuICBjb25zdCBmdWxsWCAgPSB0b1goZnVsbFBvcyAgPz8gbWF4UHVsc2UpO1xuICBjb25zdCBjdXJYICAgPSB0b1goTWF0aC5tYXgoMCwgTWF0aC5taW4obWF4UHVsc2UsIGN1cnJlbnRQb3MgPz8gMCkpKTtcblxuICAvLyB0cmlhbmdsZSBwb2ludGluZyBkb3duXG4gIGNvbnN0IHRyaSA9ICh4LCBjb2xvcikgPT4gYE0ke3h9LCR7SCAtIDE0fSBMJHt4IC0gN30sJHtIIC0gMjZ9IEwke3ggKyA3fSwke0ggLSAyNn0gWmA7XG5cbiAgY29uc3QgdGlja1ZhbHMgPSBbMCwgMjAwMCwgNDAwMCwgNjAwMCwgODAwMCwgOTUwMF07XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3N2ZycsIHsgdmlld0JveDogYDAgMCAke1d9ICR7SH1gLCB3aWR0aDogJzEwMCUnLCBoZWlnaHQ6IEgsIHN0eWxlOiB7IGRpc3BsYXk6ICdibG9jaycsIG92ZXJmbG93OiAndmlzaWJsZScgfSB9LFxuICAgIC8vIHRyYWNrIGxpbmVcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdsaW5lJywgeyB4MTogUEwsIHkxOiBIIC0gMTQsIHgyOiBQTCArIHRyYWNrVywgeTI6IEggLSAxNCwgc3Ryb2tlOiBJTkssIHN0cm9rZVdpZHRoOiAyIH0pLFxuICAgIC8vIHRpY2sgbWFya3MgYXQgMCwgMjAwMCwgNDAwMCwgNjAwMCwgODAwMCwgOTUwMFxuICAgIC4uLnRpY2tWYWxzLm1hcCh2ID0+IHtcbiAgICAgIGNvbnN0IHggPSBQTCArICh2IC8gbWF4UHVsc2UpICogdHJhY2tXO1xuICAgICAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2cnLCB7IGtleTogdiB9LFxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdsaW5lJywgeyB4MTogeCwgeTE6IEggLSAxMCwgeDI6IHgsIHkyOiBIIC0gMTgsIHN0cm9rZTogSU5LLCBzdHJva2VXaWR0aDogMS41IH0pLFxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCd0ZXh0JywgeyB4LCB5OiBIIC0gMywgdGV4dEFuY2hvcjogJ21pZGRsZScsIGZvbnRTaXplOiA5LCBmaWxsOiAnIzlhOTA4MCcgfSwgdiksXG4gICAgICApO1xuICAgIH0pLFxuICAgIC8vIFpFUk8gbWFya2VyXG4gICAgemVyb1BvcyAhPSBudWxsICYmIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2cnLCBudWxsLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgncGF0aCcsIHsgZDogdHJpKHplcm9YLCAnIzNhYWMzYScpLCBmaWxsOiAnIzNhYWMzYScgfSksXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCd0ZXh0JywgeyB4OiB6ZXJvWCwgeTogSCAtIDMwLCB0ZXh0QW5jaG9yOiAnbWlkZGxlJywgZm9udFNpemU6IDksIGZpbGw6ICcjM2FhYzNhJywgZm9udFdlaWdodDogNzAwIH0sICdaRVJPJyksXG4gICAgKSxcbiAgICAvLyBGVUxMIG1hcmtlclxuICAgIGZ1bGxQb3MgIT0gbnVsbCAmJiBSZWFjdC5jcmVhdGVFbGVtZW50KCdnJywgbnVsbCxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3BhdGgnLCB7IGQ6IHRyaShmdWxsWCwgJyNlMDUwNTAnKSwgZmlsbDogJyNlMDUwNTAnIH0pLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgndGV4dCcsIHsgeDogZnVsbFgsIHk6IEggLSAzMCwgdGV4dEFuY2hvcjogJ21pZGRsZScsIGZvbnRTaXplOiA5LCBmaWxsOiAnI2UwNTA1MCcsIGZvbnRXZWlnaHQ6IDcwMCB9LCAnRlVMTCcpLFxuICAgICksXG4gICAgLy8gQ3VycmVudCBwb3NpdGlvbiAoaG9sbG93IHRyaWFuZ2xlKVxuICAgIGN1cnJlbnRQb3MgIT0gbnVsbCAmJiBSZWFjdC5jcmVhdGVFbGVtZW50KCdnJywgbnVsbCxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3BhdGgnLCB7IGQ6IHRyaShjdXJYLCBJTkspLCBmaWxsOiAnbm9uZScsIHN0cm9rZTogSU5LLCBzdHJva2VXaWR0aDogMiB9KSxcbiAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3RleHQnLCB7IHg6IGN1clgsIHk6IDE0LCB0ZXh0QW5jaG9yOiAnbWlkZGxlJywgZm9udFNpemU6IDEwLCBmaWxsOiBJTksgfSwgY3VycmVudFBvcyksXG4gICAgKSxcbiAgICAvLyBsYWJlbFxuICAgIGxhYmVsICYmIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ3RleHQnLCB7IHg6IFBMLCB5OiAxMiwgZm9udFNpemU6IDExLCBmaWxsOiAnIzlhOTA4MCcgfSwgbGFiZWwpLFxuICApO1xufVxuXG4vLyDilIDilIAgT3BlbmluZ0JhciDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIEhvcml6b250YWwgYmFyIHNob3dpbmcgY3VycmVudCBvcGVuaW5nIHBlcmNlbnRhZ2VcbmZ1bmN0aW9uIE9wZW5pbmdCYXIoeyB2YWx1ZSA9IDAsIGNvbG9yID0gJyNkZGQ0YzQnLCBsYWJlbCA9ICcnIH0pIHtcbiAgY29uc3QgeyBJTkssIFBBUEVSLCBIQVRDSCB9ID0gd2luZG93O1xuICBjb25zdCBwY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHZhbHVlKSk7XG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IHdpZHRoOiAnMTAwJScgfSB9LFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoJ2RpdicsIHsgc3R5bGU6IHsgZGlzcGxheTogJ2ZsZXgnLCBqdXN0aWZ5Q29udGVudDogJ3NwYWNlLWJldHdlZW4nLCBmb250U2l6ZTogMTEsIG1hcmdpbkJvdHRvbTogMiB9IH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdzcGFuJywgbnVsbCwgbGFiZWwpLFxuICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnc3BhbicsIHsgc3R5bGU6IHsgZm9udFdlaWdodDogNzAwIH0gfSwgYCR7cGN0LnRvRml4ZWQoMSl9JWApLFxuICAgICksXG4gICAgUmVhY3QuY3JlYXRlRWxlbWVudCgnZGl2Jywge1xuICAgICAgc3R5bGU6IHtcbiAgICAgICAgd2lkdGg6ICcxMDAlJywgaGVpZ2h0OiAxNixcbiAgICAgICAgYm9yZGVyOiBgMS41cHggc29saWQgJHtJTkt9YCxcbiAgICAgICAgYm9yZGVyUmFkaXVzOiAyLFxuICAgICAgICBiYWNrZ3JvdW5kOiBQQVBFUixcbiAgICAgICAgb3ZlcmZsb3c6ICdoaWRkZW4nLFxuICAgICAgfVxuICAgIH0sXG4gICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7XG4gICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgd2lkdGg6IGAke3BjdH0lYCwgaGVpZ2h0OiAnMTAwJScsXG4gICAgICAgICAgYmFja2dyb3VuZDogY29sb3IsXG4gICAgICAgICAgdHJhbnNpdGlvbjogJ3dpZHRoIDAuMXMnLFxuICAgICAgICB9XG4gICAgICB9KSxcbiAgICApLFxuICApO1xufVxuXG4vLyDilIDilIAgRHJhZ1NsaWRlciDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIEhvcml6b250YWwgZHJhZyBzbGlkZXIgKGxlZnQ9ZGVjcmVhc2UsIHJpZ2h0PWluY3JlYXNlKS5cbi8vIE9wdGlvbmFsIHplcm9Qb3MgLyBmdWxsUG9zIHNob3cgY2FsaWJyYXRpb24gbWFya2Vycy5cbmZ1bmN0aW9uIERyYWdTbGlkZXIoeyBjdXJyZW50UG9zLCBtYXhQdWxzZSA9IDk1MDAsIGF4aXNJZCwgb25Kb2csIHplcm9Qb3MsIGZ1bGxQb3MsIGRpc2FibGVkLCBkaXNwbGF5VmFsdWUsIHVuaXQgPSAnJSAo6ZaL5bqmKScsIG1pblBvcywgbWF4UG9zIH0pIHtcbiAgY29uc3QgeyB1c2VSZWYgfSA9IFJlYWN0O1xuICBjb25zdCB7IElOSywgSU5LX1NPRlQsIFBBUEVSLCBIQVRDSCB9ID0gd2luZG93O1xuXG4gIGNvbnN0IHJlZiA9IHVzZVJlZihudWxsKTtcbiAgY29uc3QgZHJhZ2dpbmcgPSB1c2VSZWYoZmFsc2UpO1xuICBjb25zdCBsYXN0WCA9IHVzZVJlZigwKTtcbiAgY29uc3QgcGVuZGluZyA9IHVzZVJlZigwKTtcbiAgY29uc3QgdGltZXIgPSB1c2VSZWYobnVsbCk7XG5cbiAgZnVuY3Rpb24gZmx1c2goKSB7XG4gICAgaWYgKHBlbmRpbmcuY3VycmVudCAhPT0gMCkgeyBvbkpvZyhheGlzSWQsIHBlbmRpbmcuY3VycmVudCk7IHBlbmRpbmcuY3VycmVudCA9IDA7IH1cbiAgICB0aW1lci5jdXJyZW50ID0gbnVsbDtcbiAgfVxuXG4gIGZ1bmN0aW9uIG9uUG9pbnRlckRvd24oZSkge1xuICAgIGlmIChkaXNhYmxlZCkgcmV0dXJuO1xuICAgIGUuY3VycmVudFRhcmdldC5zZXRQb2ludGVyQ2FwdHVyZShlLnBvaW50ZXJJZCk7XG4gICAgZHJhZ2dpbmcuY3VycmVudCA9IHRydWU7XG4gICAgbGFzdFguY3VycmVudCA9IGUuY2xpZW50WDtcbiAgfVxuXG4gIGZ1bmN0aW9uIG9uUG9pbnRlck1vdmUoZSkge1xuICAgIGlmIChkaXNhYmxlZCB8fCAhZHJhZ2dpbmcuY3VycmVudCB8fCAhcmVmLmN1cnJlbnQpIHJldHVybjtcbiAgICBjb25zdCB3ID0gcmVmLmN1cnJlbnQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkud2lkdGg7XG4gICAgaWYgKHcgPT09IDApIHJldHVybjtcbiAgICBjb25zdCBkeCA9IGUuY2xpZW50WCAtIGxhc3RYLmN1cnJlbnQ7XG4gICAgY29uc3Qgc3RlcCA9IE1hdGgucm91bmQoKGR4IC8gdykgKiBtYXhQdWxzZSk7XG4gICAgaWYgKHN0ZXAgIT09IDApIHtcbiAgICAgIHBlbmRpbmcuY3VycmVudCArPSBzdGVwO1xuICAgICAgbGFzdFguY3VycmVudCA9IGUuY2xpZW50WDtcbiAgICAgIGlmICghdGltZXIuY3VycmVudCkgdGltZXIuY3VycmVudCA9IHNldFRpbWVvdXQoZmx1c2gsIDgwKTtcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBvblBvaW50ZXJVcCgpIHsgZHJhZ2dpbmcuY3VycmVudCA9IGZhbHNlOyB9XG5cbiAgY29uc3QgcGN0ID0gdiA9PiBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsICh2IC8gbWF4UHVsc2UpICogMTAwKSk7XG4gIGNvbnN0IGZpbGxQY3QgPSBwY3QoY3VycmVudFBvcyk7XG4gIGNvbnN0IHRpY2tzID0gWzAsIDAuMjUsIDAuNSwgMC43NSwgMV07XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IHJlZj17cmVmfSBzdHlsZT17e1xuICAgICAgZmxleDogMSwgbWluSGVpZ2h0OiAwLCBwb3NpdGlvbjogJ3JlbGF0aXZlJyxcbiAgICAgIGJvcmRlcjogYDEuNHB4IHNvbGlkICR7SU5LfWAsIGJhY2tncm91bmQ6IFBBUEVSLFxuICAgICAgY3Vyc29yOiBkaXNhYmxlZCA/ICdub3QtYWxsb3dlZCcgOiAnZXctcmVzaXplJywgdXNlclNlbGVjdDogJ25vbmUnLCBvdmVyZmxvdzogJ2hpZGRlbicsXG4gICAgICBvcGFjaXR5OiBkaXNhYmxlZCA/IDAuNCA6IDEsXG4gICAgfX1cbiAgICBvblBvaW50ZXJEb3duPXtvblBvaW50ZXJEb3dufSBvblBvaW50ZXJNb3ZlPXtvblBvaW50ZXJNb3ZlfVxuICAgIG9uUG9pbnRlclVwPXtvblBvaW50ZXJVcH0gb25Qb2ludGVyQ2FuY2VsPXtvblBvaW50ZXJVcH1cbiAgICA+XG4gICAgICB7LyogVGljayBsaW5lcyAqL31cbiAgICAgIHt0aWNrcy5tYXAoZiA9PiAoXG4gICAgICAgIDxkaXYga2V5PXtmfSBzdHlsZT17eyBwb3NpdGlvbjogJ2Fic29sdXRlJywgdG9wOiAwLCBib3R0b206IDAsIGxlZnQ6IGAke2YgKiAxMDB9JWAsIHdpZHRoOiAxLCBiYWNrZ3JvdW5kOiBIQVRDSCwgb3BhY2l0eTogMC42LCBwb2ludGVyRXZlbnRzOiAnbm9uZScgfX0gLz5cbiAgICAgICkpfVxuXG4gICAgICB7LyogRmlsbCAqL31cbiAgICAgIDxkaXYgc3R5bGU9e3sgcG9zaXRpb246ICdhYnNvbHV0ZScsIHRvcDogMCwgYm90dG9tOiAwLCBsZWZ0OiAwLCB3aWR0aDogYCR7ZmlsbFBjdH0lYCwgYmFja2dyb3VuZDogSU5LLCBvcGFjaXR5OiAwLjEwLCBwb2ludGVyRXZlbnRzOiAnbm9uZScgfX0gLz5cblxuICAgICAgey8qIEhhbmRsZSBsaW5lICovfVxuICAgICAgPGRpdiBzdHlsZT17eyBwb3NpdGlvbjogJ2Fic29sdXRlJywgdG9wOiAwLCBib3R0b206IDAsIGxlZnQ6IGAke2ZpbGxQY3R9JWAsIHdpZHRoOiAzLCBiYWNrZ3JvdW5kOiBJTkssIHBvaW50ZXJFdmVudHM6ICdub25lJyB9fSAvPlxuXG4gICAgICB7LyogWkVSTyBtYXJrZXIgKi99XG4gICAgICB7emVyb1BvcyAhPSBudWxsICYmIChcbiAgICAgICAgPGRpdiBzdHlsZT17eyBwb3NpdGlvbjogJ2Fic29sdXRlJywgdG9wOiAwLCBib3R0b206IDAsIGxlZnQ6IGAke3BjdCh6ZXJvUG9zKX0lYCwgd2lkdGg6IDIsIGJhY2tncm91bmQ6ICcjM2FhYzNhJywgcG9pbnRlckV2ZW50czogJ25vbmUnIH19PlxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgcG9zaXRpb246ICdhYnNvbHV0ZScsIHRvcDogNCwgbGVmdDogNCwgZm9udFNpemU6IDksIGNvbG9yOiAnIzNhYWMzYScsIGZvbnRXZWlnaHQ6IDcwMCwgd2hpdGVTcGFjZTogJ25vd3JhcCcgfX0+WkVSTzwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICl9XG5cbiAgICAgIHsvKiBGVUxMIG1hcmtlciAqL31cbiAgICAgIHtmdWxsUG9zICE9IG51bGwgJiYgKFxuICAgICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCB0b3A6IDAsIGJvdHRvbTogMCwgbGVmdDogYCR7cGN0KGZ1bGxQb3MpfSVgLCB3aWR0aDogMiwgYmFja2dyb3VuZDogJyNlMDUwNTAnLCBwb2ludGVyRXZlbnRzOiAnbm9uZScgfX0+XG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBwb3NpdGlvbjogJ2Fic29sdXRlJywgdG9wOiA0LCBsZWZ0OiA0LCBmb250U2l6ZTogOSwgY29sb3I6ICcjZTA1MDUwJywgZm9udFdlaWdodDogNzAwLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT5GVUxMPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgKX1cblxuICAgICAgey8qIG1pbu+8iOODmuODgOODq+OBq+inpuOCjOOBn+S9jee9ru+8ieOBruWNsOOAguOCreODo+ODquODluODrOODvOOCt+ODp+ODs+eUu+mdouOBoOOBkeOBjOa4oeOBmSAqL31cbiAgICAgIHttaW5Qb3MgIT0gbnVsbCAmJiAoXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgcG9zaXRpb246ICdhYnNvbHV0ZScsIHRvcDogMCwgYm90dG9tOiAwLCBsZWZ0OiBgJHtwY3QobWluUG9zKX0lYCwgd2lkdGg6IDIsIGJhY2tncm91bmQ6ICcjYzg5MjJhJywgcG9pbnRlckV2ZW50czogJ25vbmUnIH19PlxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgcG9zaXRpb246ICdhYnNvbHV0ZScsIGJvdHRvbTogNCwgbGVmdDogNCwgZm9udFNpemU6IDksIGNvbG9yOiAnI2M4OTIyYScsIGZvbnRXZWlnaHQ6IDcwMCwgd2hpdGVTcGFjZTogJ25vd3JhcCcgfX0+5L+d5a2Y5riI44G/IG1pbjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICl9XG5cbiAgICAgIHsvKiBtYXjvvIjplovluqbkuIrpmZDvvInjga7ljbAgKi99XG4gICAgICB7bWF4UG9zICE9IG51bGwgJiYgKFxuICAgICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCB0b3A6IDAsIGJvdHRvbTogMCwgbGVmdDogYCR7cGN0KG1heFBvcyl9JWAsIHdpZHRoOiAyLCBiYWNrZ3JvdW5kOiAnI2UwNjA3YScsIHBvaW50ZXJFdmVudHM6ICdub25lJyB9fT5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBib3R0b206IDQsIHJpZ2h0OiA0LCBmb250U2l6ZTogOSwgY29sb3I6ICcjZTA2MDdhJywgZm9udFdlaWdodDogNzAwLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT7kv53lrZjmuIjjgb8gbWF4PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgKX1cblxuICAgICAgey8qIEN1cnJlbnQgdmFsdWUgKi99XG4gICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBpbnNldDogMCwgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJywgZ2FwOiAyLCBwb2ludGVyRXZlbnRzOiAnbm9uZScgfX0+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDI2LCBmb250RmFtaWx5OiAnaW5oZXJpdCcsIGZvbnRXZWlnaHQ6IDcwMCwgbGluZUhlaWdodDogMSB9fT57ZGlzcGxheVZhbHVlID8/IChjdXJyZW50UG9zID09IG51bGwgPyAn4oCUJyA6IChjdXJyZW50UG9zIC8gbWF4UHVsc2UgKiAxMDApLnRvRml4ZWQoMikpfTwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMCwgY29sb3I6IElOS19TT0ZUIH19Pnt1bml0fTwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHsvKiBTY2FsZSBsYWJlbHMgKi99XG4gICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCB0b3A6IDQsIGxlZnQ6IDYsIGZvbnRTaXplOiAxMiwgY29sb3I6IElOS19TT0ZULCBwb2ludGVyRXZlbnRzOiAnbm9uZScgfX0+MCAlPC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCB0b3A6IDQsIHJpZ2h0OiA2LCBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCwgcG9pbnRlckV2ZW50czogJ25vbmUnIH19PjEwMCAlPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOKUgOKUgCB1c2VKb2dLZXlzIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8g44Kt44Oj44Oq44OW44Os44O844K344On44Oz44O75omL5YuV6YGL6Lui5YWx6YCa44Gu44Kt44O85pON5L2c44CCXG4vLyAgIOOCreODvOODnOODvOODieOBruS4iuOBruauteOBu+OBqeWwj+OBleOBhOmHj++8iOODnOOCv+ODs+OBruS4puOBs+OBqOWQjOOBmOOAguW3puaJi+OBruW3puWIl+OBjCDiiJLjg7vlj7PliJfjgYwgK++8iTpcbi8vICAgMyAvIDIgPSArMSAvIOKIkjEgcHVsc2XvvIgwLjAxJe+8ieOAgWUgLyB3ID0gwrExMO+8iDAuMSXvvInjgIFkIC8gcyA9IMKxMTAw77yIMSXvvInjgIFjIC8geCA9IMKxMTAwMO+8iDEwJe+8ieOAgVRhYiA9IOi7uOWIh+abv+OAgUVudGVyID0gb25FbnRlcihheGlzKe+8iOS7u+aEj++8iVxuLy8g5YWl5Yqb5qyE77yIaW5wdXQvdGV4dGFyZWEvc2VsZWN077yJ44Go5L+u6aO+44Kt44O85LuY44GN44Gv54Sh6KaW44CC5b+c562U5b6F44Gh44Gu6ZaT44Gu44Kt44O844Oq44OU44O844OI44Gv5o2o44Gm44KL44CCXG4vLyBlbmFibGVkIOOBjCBmYWxzZSDjga7plpPjga/kvZXjgoLjgZfjgarjgYTjgIJvbkpvZyhheGlzSWQsIHN0ZXApIC8gb25FbnRlcihheGlzSWQpIOOBryBQcm9taXNlIOOCkui/lOOBm+OCi+OAglxuZnVuY3Rpb24gdXNlSm9nS2V5cyh7IGVuYWJsZWQsIHNlbGVjdGVkQXhpcywgc2V0U2VsZWN0ZWRBeGlzLCBvbkpvZywgb25FbnRlciB9KSB7XG4gIGNvbnN0IHsgdXNlRWZmZWN0LCB1c2VSZWYgfSA9IFJlYWN0O1xuICBjb25zdCBidXN5UmVmID0gdXNlUmVmKGZhbHNlKTtcbiAgY29uc3QgbGF0ZXN0ID0gdXNlUmVmKHt9KTtcbiAgbGF0ZXN0LmN1cnJlbnQgPSB7IGVuYWJsZWQsIHNlbGVjdGVkQXhpcywgb25Kb2csIG9uRW50ZXIgfTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGFzeW5jIGZ1bmN0aW9uIHJ1bihmbikge1xuICAgICAgaWYgKGJ1c3lSZWYuY3VycmVudCkgcmV0dXJuO1xuICAgICAgYnVzeVJlZi5jdXJyZW50ID0gdHJ1ZTtcbiAgICAgIHRyeSB7IGF3YWl0IGZuKCk7IH0gZmluYWxseSB7IGJ1c3lSZWYuY3VycmVudCA9IGZhbHNlOyB9XG4gICAgfVxuICAgIGZ1bmN0aW9uIG9uS2V5RG93bihlKSB7XG4gICAgICBjb25zdCBzdCA9IGxhdGVzdC5jdXJyZW50O1xuICAgICAgaWYgKHdpbmRvdy5fX2RydlZpZXdlcikgcmV0dXJuOyAvLyDplrLopqfkuK3jga7jgqbjgqPjg7Pjg4njgqbjga/jgq3jg7zmk43kvZzjgafjgrjjg6fjgrDjgZfjgarjgYRcbiAgICAgIGlmICghc3QuZW5hYmxlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgdGFnID0gKGUudGFyZ2V0ICYmIGUudGFyZ2V0LnRhZ05hbWUpIHx8ICcnO1xuICAgICAgaWYgKHRhZyA9PT0gJ0lOUFVUJyB8fCB0YWcgPT09ICdURVhUQVJFQScgfHwgdGFnID09PSAnU0VMRUNUJykgcmV0dXJuO1xuICAgICAgaWYgKGUuY3RybEtleSB8fCBlLm1ldGFLZXkgfHwgZS5hbHRLZXkpIHJldHVybjtcbiAgICAgIGNvbnN0IGF4aXMgPSBzdC5zZWxlY3RlZEF4aXM7XG4gICAgICBjb25zdCBzdGVwcyA9IHsgMzogMSwgMjogLTEsIGU6IDEwLCB3OiAtMTAsIGQ6IDEwMCwgczogLTEwMCwgYzogMTAwMCwgeDogLTEwMDAgfTtcbiAgICAgIGNvbnN0IGsgPSBlLmtleS5sZW5ndGggPT09IDEgPyBlLmtleS50b0xvd2VyQ2FzZSgpIDogZS5rZXk7XG4gICAgICBpZiAoayBpbiBzdGVwcykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHJ1bigoKSA9PiBzdC5vbkpvZyhheGlzLCBzdGVwc1trXSkpO1xuICAgICAgfSBlbHNlIGlmIChrID09PSAnRW50ZXInICYmIHN0Lm9uRW50ZXIpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBydW4oKCkgPT4gc3Qub25FbnRlcihheGlzKSk7XG4gICAgICB9IGVsc2UgaWYgKGsgPT09ICdUYWInKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgc2V0U2VsZWN0ZWRBeGlzKGEgPT4gKGEgPT09ICdicmFrZScgPyAnYWNjZWwnIDogJ2JyYWtlJykpO1xuICAgICAgfVxuICAgIH1cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uS2V5RG93bik7XG4gICAgcmV0dXJuICgpID0+IHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25LZXlEb3duKTtcbiAgfSwgW10pO1xufVxuXG4vLyDilIDilIAgQXhpc1BhbmVsIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8g6Lu444OR44ON44Or44Gu5aSW5p6g44CC44Kv44Oq44OD44Kv44Gn6Lu444KS6YG444Gz44CB6YG45oqe5Lit44Gv5qmZ44Gu5p6g44Go44CM77yI44Kt44O85pON5L2c5Lit77yJ44CN44KS6KGo56S644GZ44KL44CCXG4vLyDlhbHmnIkgQm94IOOBryBvbkNsaWNrIOOCkuWPl+OBkeWPluOCieOBquOBhOOBruOBp+WkluWBtOOBriBkaXYg44GuIG9uTW91c2VEb3duIOOBp+aLvuOBhuOAglxuZnVuY3Rpb24gQXhpc1BhbmVsKHsgbGFiZWwsIGF4aXNJZCwgc2VsZWN0ZWQsIGVuYWJsZWQgPSB0cnVlLCBvblNlbGVjdCwgY2hpbGRyZW4gfSkge1xuICBjb25zdCB7IEJveCB9ID0gd2luZG93O1xuICBjb25zdCBvbiA9IHNlbGVjdGVkICYmIGVuYWJsZWQ7XG4gIHJldHVybiAoXG4gICAgPGRpdiBvbk1vdXNlRG93bj17KCkgPT4gb25TZWxlY3QgJiYgb25TZWxlY3QoYXhpc0lkKX0gc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4OiAxLCBtaW5IZWlnaHQ6IDAsIG1pbldpZHRoOiAwIH19PlxuICAgICAgPEJveCBsYWJlbD17b24gPyBgJHtsYWJlbH3vvIjjgq3jg7zmk43kvZzkuK3vvIlgIDogbGFiZWx9IHN0eWxlPXt7XG4gICAgICAgIHBhZGRpbmc6ICcxMHB4IDEycHgnLCBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDgsIGZsZXg6IDEsIG1pbkhlaWdodDogMCxcbiAgICAgICAgLi4uKG9uID8geyBib3JkZXI6ICcycHggc29saWQgI2M4OTIyYScgfSA6IHt9KSxcbiAgICAgIH19PlxuICAgICAgICB7Y2hpbGRyZW59XG4gICAgICA8L0JveD5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIEpvZ1JvdyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIOKIkjEv4oiSMTAv4oiSMTAwL+KIkjEwMDAg44Oc44K/44Oz77yI5bem5YiX77yJKyDjg4njg6njg4PjgrDjgrnjg6njgqTjg4Djg7wgKyArMS8rMTAvKzEwMC8rMTAwMCDjg5zjgr/jg7PvvIjlj7PliJfvvInjgILlsI/jgZXjgYTph4/jgYzkuIrjgIJcbi8vIOODkuODs+ODiOaWh+Wtl+OBryAyL3cvcy9477yI4oiS77yJ44GoIDMvZS9kL2PvvIgr77yJ77yd44Kt44O844Oc44O844OJ44Gu5LiK44Gu5q6144GL44KJ44CCNCDmrrXjgavjgarjgovjga7jgacgSm9nS2V5IOOBryA0OHB444CCXG4vLyDooajnpLrjga/jgq3jg6Pjg6rjg5bjg6zjg7zjgrfjg6fjg7Pjg7vmiYvli5XpgYvou6LjgajjgoLplovluqYgJe+8iOOCreODquOBruiJr+OBhOWApOOAguWun+mam+OBryA5NTAwIHB1bHNlID0gMTAwJSDjgarjga7jgacgMTAg44GvIDEwLjUzJe+8ieOAglxuLy8gZGlzcGxheVZhbHVlIC8gdW5pdCAvIG1pblBvcyDjga/jgrnjg6njgqTjg4Djg7zjga7kuK3lpK7ooajnpLrjgaggbWluIOOBruWNsO+8iOOCreODo+ODquODluODrOODvOOCt+ODp+ODs+eUu+mdoueUqO+8ieOAglxuY29uc3QgSk9HX1NURVBTID0gWzEsIDEwLCAxMDAsIDEwMDBdO1xuY29uc3QgSk9HX0hJTlRTX05FRyA9IFsnMicsICd3JywgJ3MnLCAneCddO1xuY29uc3QgSk9HX0hJTlRTX1BPUyA9IFsnMycsICdlJywgJ2QnLCAnYyddO1xuZnVuY3Rpb24gSm9nUm93KHsgYXhpc0lkLCBjdXJyZW50UG9zLCBvbkpvZywgemVyb1BvcywgZnVsbFBvcywgZGlzYWJsZWQsIGxhYmVscyA9IFsnMC4wMScsICcwLjEnLCAnMScsICcxMCddLCBkaXNwbGF5VmFsdWUsIHVuaXQsIG1pblBvcywgbWF4UG9zIH0pIHtcbiAgY29uc3QgY29sID0geyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsIGdhcDogNiB9O1xuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgZmxleDogMSwgbWluSGVpZ2h0OiAwLCBkaXNwbGF5OiAnZmxleCcsIGdhcDogOCB9fT5cbiAgICAgIDxkaXYgc3R5bGU9e2NvbH0+XG4gICAgICAgIHtKT0dfU1RFUFMubWFwKChzdCwgaSkgPT4gKFxuICAgICAgICAgIDxKb2dLZXkga2V5PXtzdH0gc2l6ZT17NDh9IGxhYmVsPXtg4oiSJHtsYWJlbHNbaV19YH0gaGludD17Sk9HX0hJTlRTX05FR1tpXX0gb25DbGljaz17KCkgPT4gb25Kb2coYXhpc0lkLCAtc3QpfSBkaXNhYmxlZD17ZGlzYWJsZWR9IC8+XG4gICAgICAgICkpfVxuICAgICAgPC9kaXY+XG4gICAgICA8RHJhZ1NsaWRlciBjdXJyZW50UG9zPXtjdXJyZW50UG9zfSBheGlzSWQ9e2F4aXNJZH0gb25Kb2c9e29uSm9nfSB6ZXJvUG9zPXt6ZXJvUG9zfSBmdWxsUG9zPXtmdWxsUG9zfSBkaXNhYmxlZD17ZGlzYWJsZWR9XG4gICAgICAgICAgICAgICAgICBkaXNwbGF5VmFsdWU9e2Rpc3BsYXlWYWx1ZX0gdW5pdD17dW5pdH0gbWluUG9zPXttaW5Qb3N9IG1heFBvcz17bWF4UG9zfSAvPlxuICAgICAgPGRpdiBzdHlsZT17Y29sfT5cbiAgICAgICAge0pPR19TVEVQUy5tYXAoKHN0LCBpKSA9PiAoXG4gICAgICAgICAgPEpvZ0tleSBrZXk9e3N0fSBzaXplPXs0OH0gbGFiZWw9e2ArJHtsYWJlbHNbaV19YH0gaGludD17Sk9HX0hJTlRTX1BPU1tpXX0gb25DbGljaz17KCkgPT4gb25Kb2coYXhpc0lkLCBzdCl9IGRpc2FibGVkPXtkaXNhYmxlZH0gLz5cbiAgICAgICAgKSl9XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuT2JqZWN0LmFzc2lnbih3aW5kb3csIHsgSm9nS2V5LCBQb3NSdWxlciwgT3BlbmluZ0JhciwgRHJhZ1NsaWRlciwgdXNlSm9nS2V5cywgQXhpc1BhbmVsLCBKb2dSb3cgfSk7XG4iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7OzBCQUNBLHVLQUFBQSxDQUFBLEVBQUFDLENBQUEsRUFBQUMsQ0FBQSx3QkFBQUMsTUFBQSxHQUFBQSxNQUFBLE9BQUFDLENBQUEsR0FBQUYsQ0FBQSxDQUFBRyxRQUFBLGtCQUFBQyxDQUFBLEdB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LFNBQVRBLE9BQU9BLENBQUE7UUFBQSxPQUFRaUcsS0FBSyxDQUFDRCxNQUFNLEVBQUUsQ0FBQzJELEVBQUUsQ0FBQztNQUFBLENBQUM7TUFBQzFKLFFBQVEsRUFBRUE7SUFBUyxDQUFFLENBQUM7RUFBQSxDQUNySSxDQUNFLENBQUMsZUFDTmlDLEtBQUEsQ0FBQUMsYUFBQSxDQUFDMEQsVUFBVTtJQUFDM0MsVUFBVSxFQUFFQSxVQUFXO0lBQUM4QyxNQUFNLEVBQUVBLE1BQU87SUFBQ0MsS0FBSyxFQUFFQSxLQUFNO0lBQUNqRCxPQUFPLEVBQUVBLE9BQVE7SUFBQ0MsT0FBTyxFQUFFQSxPQUFRO0lBQUNoRCxRQUFRLEVBQUVBLFFBQVM7SUFDN0dpRyxZQUFZLEVBQUVBLFlBQWE7SUFBQ0UsSUFBSSxFQUFFQSxJQUFLO0lBQUNDLE1BQU0sRUFBRUEsTUFBTztJQUFDQyxNQUFNLEVBQUVBO0VBQU8sQ0FBRSxDQUFDLGVBQ3RGcEUsS0FBQSxDQUFBQyxhQUFBO0lBQUt4QixLQUFLLEVBQUVpTDtFQUFJLEdBQ2JQLFNBQVMsQ0FBQ3JHLEdBQUcsQ0FBQyxVQUFDMkUsRUFBRSxFQUFFM04sQ0FBQztJQUFBLG9CQUNuQmtHLEtBQUEsQ0FBQUMsYUFBQSxDQUFDdkMsTUFBTTtNQUFDcUYsR0FBRyxFQUFFMEUsRUFBRztNQUFDeEosSUFBSSxFQUFFLEVBQUc7TUFBQ0wsS0FBSyxNQUFBdUIsTUFBQSxDQUFNc0ssTUFBTSxDQUFDM1AsQ0FBQyxDQUFDLENBQUc7TUFBQytELElBQUksRUFBRXdMLGFBQWEsQ0FBQ3ZQLENBQUMsQ0FBRTtNQUFDZ0UsT0FBTyxFQUFFLFNBQVRBLE9BQU9BLENBQUE7UUFBQSxPQUFRaUcsS0FBSyxDQUFDRCxNQUFNLEVBQUUyRCxFQUFFLENBQUM7TUFBQSxDQUFDO01BQUMxSixRQUFRLEVBQUVBO0lBQVMsQ0FBRSxDQUFDO0VBQUEsQ0FDcEksQ0FDRSxDQUNGLENBQUM7QUFFVjtBQUVBNUQsTUFBTSxDQUFDd1AsTUFBTSxDQUFDeEwsTUFBTSxFQUFFO0VBQUVULE1BQU0sRUFBTkEsTUFBTTtFQUFFaUQsUUFBUSxFQUFSQSxRQUFRO0VBQUV1QyxVQUFVLEVBQVZBLFVBQVU7RUFBRVMsVUFBVSxFQUFWQSxVQUFVO0VBQUU2QyxVQUFVLEVBQVZBLFVBQVU7RUFBRWlDLFNBQVMsRUFBVEEsU0FBUztFQUFFYSxNQUFNLEVBQU5BO0FBQU8sQ0FBQyxDQUFDIiwiaWdub3JlTGlzdCI6W119
