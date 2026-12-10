// 自動生成: js/sketch.js から変換。直接編集しない。node scripts/build_frontend.js で作り直す
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["overflow"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// sketch.js — UI プリミティブ
// ワイヤーフレームの sketch.jsx をベースに、SPA 用に調整

var INK = '#ece4d4';
var INK_SOFT = '#c2baaa';
var INK_MUTE = '#84786e';
var PAPER = '#141210';
var PAPER_2 = '#1e1b17';
var HATCH = '#3c3830';
var STATE_TINT = {
  STANDBY: {
    stroke: '#58524a',
    fill: '#1e1b17',
    text: '#a8a090'
  },
  BOOTING: {
    stroke: '#b89030',
    fill: '#221c08',
    text: '#f0c84a'
  },
  ERROR: {
    stroke: '#b04040',
    fill: '#220e0e',
    text: '#f07070'
  },
  INITIALIZING: {
    stroke: '#3880b8',
    fill: '#0e1e2c',
    text: '#78c8f0'
  },
  READY: {
    stroke: '#3c8c3c',
    fill: '#0e220e',
    text: '#68d468'
  },
  RUNNING: {
    stroke: '#3880b8',
    fill: '#0e1c2a',
    text: '#78c8f0'
  },
  PAUSED: {
    stroke: '#b89030',
    fill: '#221c08',
    text: '#f0c84a'
  },
  EMERGENCY: {
    stroke: '#b04040',
    fill: '#220e0e',
    text: '#f07070'
  },
  AC_LOSS: {
    stroke: '#b04040',
    fill: '#220e0e',
    text: '#f07070'
  }
};
var NAV = [['init', '初期化'], ['profiles', '車両プロファイル'], ['modes', '走行モード'], ['schedule', 'スケジュールモード'], ['sequence', 'シーケンスモード'], ['calibration', 'キャリブレーション'], ['learning', '学習運転'], ['auto', '自動運転'], ['manual', '手動運転'], ['logs', 'ログ'], ['errors', 'エラー']];

// ── Toast notification ───────────────────────────────────────
function showToast(msg) {
  var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'info';
  var duration = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 3000;
  var container = document.getElementById('toast-container');
  if (!container) return;
  var el = document.createElement('div');
  el.className = "toast".concat(type === 'error' ? ' error' : type === 'success' ? ' success' : '');
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(function () {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.3s';
    setTimeout(function () {
      return el.remove();
    }, 300);
  }, duration);
}
window.showToast = showToast;

// ── EmergencyOverlay ─────────────────────────────────────────
function EmergencyOverlay(_ref) {
  var onGoInit = _ref.onGoInit;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 999,
      background: 'rgba(90,10,10,0.55)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#200e0e',
      border: '3px solid #943030',
      borderRadius: 8,
      padding: '36px 52px',
      textAlign: 'center',
      boxShadow: '4px 4px 0 rgba(0,0,0,0.6)',
      transform: 'rotate(-0.5deg)',
      maxWidth: 460,
      fontFamily: "'Meiryo UI', 'Meiryo', 'Yu Gothic UI', sans-serif"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 52,
      lineHeight: 1,
      marginBottom: 12,
      color: '#e05050'
    }
  }, "\u26A0"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      fontWeight: 800,
      color: '#e05050',
      letterSpacing: 1,
      marginBottom: 8
    }
  }, "\u975E\u5E38\u505C\u6B62\u30B9\u30A4\u30C3\u30C1\u304C\u62BC\u3055\u308C\u3066\u3044\u307E\u3059"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: '#c87070',
      lineHeight: 1.6,
      marginBottom: 24
    }
  }, "\u30B9\u30A4\u30C3\u30C1\u3092\u89E3\u9664\u3057\u3066\u304B\u3089\u300C\u521D\u671F\u5316\u300D\u753B\u9762\u3067", /*#__PURE__*/React.createElement("br", null), "\u30A2\u30E9\u30FC\u30E0\u30EA\u30BB\u30C3\u30C8 \u2192 \u30B5\u30FC\u30DCON \u3092\u5B9F\u65BD\u3057\u3066\u304F\u3060\u3055\u3044\u3002"), /*#__PURE__*/React.createElement("div", {
    onClick: onGoInit,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid #943030',
      borderRadius: 6,
      padding: '9px 28px',
      background: '#2a1212',
      color: '#e05050',
      fontWeight: 700,
      fontSize: 16,
      fontFamily: 'inherit',
      boxShadow: '2px 2px 0 rgba(0,0,0,0.4)',
      cursor: 'pointer'
    }
  }, "\u521D\u671F\u5316\u753B\u9762\u3078")));
}

// ── UpsIndicator ─────────────────────────────────────────────
function UpsIndicator(_ref2) {
  var _ref2$acLoss = _ref2.acLoss,
    acLoss = _ref2$acLoss === void 0 ? false : _ref2$acLoss;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      border: "1.2px solid ".concat(acLoss ? '#a23232' : INK_MUTE),
      borderRadius: 12,
      padding: '2px 10px',
      background: acLoss ? '#2a1212' : 'transparent',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: acLoss ? '#a23232' : '#3f6b3f'
    }
  }, "\u26A1"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: acLoss ? '#5e1414' : INK_SOFT,
      fontWeight: acLoss ? 700 : 400
    }
  }, "UPS ", acLoss ? 'AC断！' : 'AC OK'));
}

// ── StateBadge ───────────────────────────────────────────────
function StateBadge(_ref3) {
  var state = _ref3.state;
  var t = STATE_TINT[state] || STATE_TINT.READY;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1.5px solid ".concat(t.stroke),
      background: t.fill,
      color: t.text,
      padding: '3px 12px',
      borderRadius: 14,
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '0.06em'
    }
  }, "\u25CF ", state);
}

// ── TopBar ───────────────────────────────────────────────────
function TopBar(_ref4) {
  var state = _ref4.state,
    screen = _ref4.screen,
    upsLoss = _ref4.upsLoss,
    _ref4$upsInstalled = _ref4.upsInstalled,
    upsInstalled = _ref4$upsInstalled === void 0 ? true : _ref4$upsInstalled,
    profileName = _ref4.profileName,
    modeName = _ref4.modeName,
    _ref4$modeLabel = _ref4.modeLabel,
    modeLabel = _ref4$modeLabel === void 0 ? 'mode' : _ref4$modeLabel,
    _ref4$viewer = _ref4.viewer,
    viewer = _ref4$viewer === void 0 ? false : _ref4$viewer;
  var tint = STATE_TINT[state] || STATE_TINT.READY;
  var showUpsLoss = upsLoss || state === 'AC_LOSS';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1',
      borderBottom: "1px solid ".concat(HATCH),
      display: 'flex',
      alignItems: 'center',
      padding: '0 22px',
      gap: 14,
      background: PAPER_2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      letterSpacing: 1,
      color: INK
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12
    }
  }, "\uFF88\uFF9D0\u7CFB"), " \u3042\u307E"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 20,
      background: HATCH
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: INK_SOFT
    }
  }, screen), viewer && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: INK_SOFT,
      border: "1px solid ".concat(HATCH),
      borderRadius: 10,
      padding: '1px 8px'
    }
  }, "\u95B2\u89A7\u4E2D"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: INK_SOFT
    }
  }, "profile: ", /*#__PURE__*/React.createElement("b", null, profileName || '---')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: INK_SOFT
    }
  }, modeName ? modeLabel : 'mode', ": ", /*#__PURE__*/React.createElement("b", null, modeName || '---')), /*#__PURE__*/React.createElement(StateBadge, {
    state: state
  }), upsInstalled && /*#__PURE__*/React.createElement(UpsIndicator, {
    acLoss: showUpsLoss
  }));
}

// ── Sidebar ──────────────────────────────────────────────────
function Sidebar(_ref5) {
  var active = _ref5.active,
    onNav = _ref5.onNav,
    locked = _ref5.locked;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderRight: "1px solid ".concat(HATCH),
      padding: '14px 0',
      background: PAPER_2,
      display: 'flex',
      flexDirection: 'column',
      gap: 1,
      fontSize: 15,
      overflowY: 'auto'
    }
  }, NAV.map(function (_ref6) {
    var _ref7 = _slicedToArray(_ref6, 2),
      k = _ref7[0],
      label = _ref7[1];
    var on = k === active;
    var dim = locked && !on;
    return /*#__PURE__*/React.createElement("div", {
      key: k,
      onClick: function onClick() {
        return onNav(k);
      },
      style: {
        padding: '8px 16px 8px 14px',
        borderLeft: on ? '3px solid #c8922a' : '3px solid transparent',
        background: on ? 'rgba(200,146,42,0.10)' : 'transparent',
        fontWeight: on ? 700 : 400,
        color: on ? INK : INK_SOFT,
        cursor: dim ? 'not-allowed' : 'pointer',
        opacity: dim ? 0.4 : 1,
        userSelect: 'none',
        whiteSpace: 'nowrap',
        transition: 'background 0.15s, color 0.15s'
      }
    }, label);
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }));
}

// ── Frame ────────────────────────────────────────────────────
// 閲覧中の本文: 押す・入力する操作だけを捕まえて止める（pointer-events:none だとスクロールまで止まるため）
var _viewerBlock = function _viewerBlock(e) {
  e.preventDefault();
  e.stopPropagation();
};
var _viewerStop = function _viewerStop(e) {
  e.stopPropagation();
};
var VIEWER_BLOCK_HANDLERS = {
  onClickCapture: _viewerBlock,
  onDoubleClickCapture: _viewerBlock,
  onMouseDownCapture: _viewerBlock,
  onPointerDownCapture: _viewerBlock,
  onTouchStartCapture: _viewerStop,
  // preventDefault すると指でのスクロールが止まる
  onKeyDownCapture: _viewerBlock,
  onChangeCapture: _viewerBlock,
  onInputCapture: _viewerBlock,
  onPasteCapture: _viewerBlock,
  onDropCapture: _viewerBlock
};
function Frame(_ref8) {
  var children = _ref8.children,
    _ref8$state = _ref8.state,
    state = _ref8$state === void 0 ? 'READY' : _ref8$state,
    _ref8$screen = _ref8.screen,
    screen = _ref8$screen === void 0 ? '' : _ref8$screen,
    _ref8$activeNav = _ref8.activeNav,
    activeNav = _ref8$activeNav === void 0 ? '' : _ref8$activeNav,
    _ref8$upsLoss = _ref8.upsLoss,
    upsLoss = _ref8$upsLoss === void 0 ? false : _ref8$upsLoss,
    _ref8$upsInstalled = _ref8.upsInstalled,
    upsInstalled = _ref8$upsInstalled === void 0 ? true : _ref8$upsInstalled,
    _ref8$locked = _ref8.locked,
    locked = _ref8$locked === void 0 ? false : _ref8$locked,
    profileName = _ref8.profileName,
    modeName = _ref8.modeName,
    modeLabel = _ref8.modeLabel,
    onNav = _ref8.onNav,
    onGoInit = _ref8.onGoInit,
    _ref8$viewer = _ref8.viewer,
    viewer = _ref8$viewer === void 0 ? false : _ref8$viewer,
    _ref8$viewerLock = _ref8.viewerLock,
    viewerLock = _ref8$viewerLock === void 0 ? false : _ref8$viewerLock;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      background: PAPER,
      fontFamily: "'Noto Sans JP', 'Meiryo UI', 'Yu Gothic UI', sans-serif",
      color: INK,
      display: 'grid',
      gridTemplateColumns: '190px minmax(0, 1fr)',
      gridTemplateRows: '48px minmax(0, 1fr)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    state: state,
    screen: screen,
    upsLoss: upsLoss,
    upsInstalled: upsInstalled,
    profileName: profileName,
    modeName: modeName,
    modeLabel: modeLabel,
    viewer: viewer
  }), /*#__PURE__*/React.createElement(Sidebar, {
    active: activeNav,
    onNav: onNav || function () {},
    locked: locked
  }), /*#__PURE__*/React.createElement("div", _extends({
    className: viewerLock ? 'drv-viewer-lock' : undefined
  }, viewerLock ? VIEWER_BLOCK_HANDLERS : {}, {
    style: {
      padding: '12px 20px 14px',
      minHeight: 0,
      minWidth: 0,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }), children));
}

// ── Box ──────────────────────────────────────────────────────
function Box(_ref9) {
  var children = _ref9.children,
    _ref9$style = _ref9.style,
    style = _ref9$style === void 0 ? {} : _ref9$style,
    label = _ref9.label,
    dashed = _ref9.dashed,
    thick = _ref9.thick,
    tint = _ref9.tint;
  var bg = tint !== undefined ? tint : PAPER_2;
  // overflow はラベル(枠上端からはみ出す絶対配置)まで一緒に切り取ってしまうため、
  // 外側の枠には適用せず内側ラッパーだけに効かせる。
  var overflow = style.overflow,
    outerStyle = _objectWithoutProperties(style, _excluded);
  return /*#__PURE__*/React.createElement("div", {
    style: _objectSpread({
      border: "".concat(thick ? 2 : 1, "px ").concat(dashed ? 'dashed' : 'solid', " ").concat(thick ? INK_SOFT : HATCH),
      background: bg,
      position: 'relative',
      borderRadius: 4
    }, outerStyle)
  }, label && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -10,
      left: 14,
      background: bg === PAPER_2 ? PAPER_2 : bg || PAPER_2,
      fontSize: 12,
      color: INK_MUTE,
      padding: '0px 6px',
      letterSpacing: '0.04em'
    }
  }, label), overflow ? /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: overflow,
      height: '100%',
      minHeight: 0
    }
  }, children) : children);
}

// ── Btn ──────────────────────────────────────────────────────
function Btn(_ref0) {
  var children = _ref0.children,
    primary = _ref0.primary,
    danger = _ref0.danger,
    big = _ref0.big,
    _ref0$style = _ref0.style,
    style = _ref0$style === void 0 ? {} : _ref0$style,
    ghost = _ref0.ghost,
    onClick = _ref0.onClick,
    disabled = _ref0.disabled;
  var base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: "".concat(big ? 2 : 1.5, "px solid ").concat(danger ? '#b04040' : primary ? INK_SOFT : HATCH),
    borderRadius: 5,
    padding: big ? '10px 22px' : '6px 14px',
    background: disabled ? PAPER_2 : ghost ? 'transparent' : primary ? INK : danger ? '#220e0e' : PAPER_2,
    color: disabled ? INK_MUTE : ghost ? INK : primary ? PAPER : danger ? '#f07070' : INK,
    fontFamily: 'inherit',
    fontWeight: primary || danger ? 700 : 500,
    fontSize: big ? 17 : 14,
    boxShadow: primary && !disabled ? '0 1px 4px rgba(0,0,0,0.4)' : 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    whiteSpace: 'nowrap',
    flexShrink: 0
  };
  return /*#__PURE__*/React.createElement("div", {
    onClick: disabled ? undefined : onClick,
    style: _objectSpread(_objectSpread({}, base), style)
  }, children);
}

// ── Pill ─────────────────────────────────────────────────────
function Pill(_ref1) {
  var children = _ref1.children,
    accent = _ref1.accent,
    _ref1$style = _ref1.style,
    style = _ref1$style === void 0 ? {} : _ref1$style;
  var t = accent ? STATE_TINT[accent] : null;
  return /*#__PURE__*/React.createElement("span", {
    style: _objectSpread({
      display: 'inline-block',
      border: "1.2px solid ".concat(t ? t.stroke : INK),
      background: t ? t.fill : 'transparent',
      color: t ? t.text : INK,
      padding: '2px 10px',
      borderRadius: 12,
      fontSize: 14
    }, style)
  }, children);
}

// ── Note ─────────────────────────────────────────────────────
function Note(_ref10) {
  var children = _ref10.children,
    _ref10$style = _ref10.style,
    style = _ref10$style === void 0 ? {} : _ref10$style;
  return /*#__PURE__*/React.createElement("div", {
    style: _objectSpread({
      fontSize: 13,
      color: '#f0c84a',
      background: '#221c08',
      border: "1px dashed #b89030",
      padding: '7px 12px',
      borderRadius: 4,
      lineHeight: 1.6
    }, style)
  }, "\u203B ", children);
}

// ── H2 ───────────────────────────────────────────────────────
function H2(_ref11) {
  var children = _ref11.children,
    sub = _ref11.sub;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700
    }
  }, children), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: INK_SOFT,
      marginTop: -2
    }
  }, sub));
}

// ── Input ────────────────────────────────────────────────────
function Input(_ref12) {
  var label = _ref12.label,
    value = _ref12.value,
    defaultValue = _ref12.defaultValue,
    _ref12$width = _ref12.width,
    width = _ref12$width === void 0 ? 200 : _ref12$width,
    mono = _ref12.mono,
    _ref12$type = _ref12.type,
    type = _ref12$type === void 0 ? 'text' : _ref12$type,
    min = _ref12.min,
    max = _ref12.max,
    step = _ref12.step,
    onChange = _ref12.onChange,
    placeholder = _ref12.placeholder,
    required = _ref12.required,
    _ref12$style = _ref12.style,
    style = _ref12$style === void 0 ? {} : _ref12$style;
  var inputStyle = {
    width: '100%',
    padding: '6px 10px',
    border: "1px solid ".concat(HATCH),
    borderRadius: 4,
    fontFamily: mono ? "'JetBrains Mono', monospace" : "'Noto Sans JP', 'Meiryo UI', sans-serif",
    fontSize: 14,
    background: PAPER,
    color: INK,
    outline: 'none',
    transition: 'border-color 0.15s'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: _objectSpread({
      display: 'flex',
      flexDirection: 'column',
      gap: 3,
      width: width
    }, style)
  }, label && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: INK_SOFT
    }
  }, label), /*#__PURE__*/React.createElement("input", {
    type: type,
    defaultValue: defaultValue,
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: onChange ? function (e) {
      return onChange(e.target.value);
    } : undefined,
    placeholder: placeholder,
    required: required,
    style: inputStyle
  }));
}

// ── Row ──────────────────────────────────────────────────────
function Row(_ref13) {
  var cells = _ref13.cells,
    header = _ref13.header,
    _ref13$style = _ref13.style,
    style = _ref13$style === void 0 ? {} : _ref13$style;
  return /*#__PURE__*/React.createElement("div", {
    style: _objectSpread({
      display: 'grid',
      gridTemplateColumns: cells.map(function (c) {
        return c[1] || '1fr';
      }).join(' '),
      borderBottom: "1px ".concat(header ? 'solid' : 'dashed', " ").concat(header ? INK_SOFT : HATCH),
      padding: '6px 8px',
      fontSize: 14,
      fontWeight: header ? 600 : 400,
      alignItems: 'center'
    }, style)
  }, cells.map(function (c, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        fontFamily: c[2] === 'mono' ? "'JetBrains Mono', monospace" : 'inherit'
      }
    }, c[0]);
  }));
}

// ── Squig ────────────────────────────────────────────────────
function Squig(_ref14) {
  var _ref14$width = _ref14.width,
    width = _ref14$width === void 0 ? '100%' : _ref14$width,
    _ref14$style = _ref14.style,
    style = _ref14$style === void 0 ? {} : _ref14$style;
  return /*#__PURE__*/React.createElement("svg", {
    width: width,
    height: "10",
    viewBox: "0 0 100 10",
    preserveAspectRatio: "none",
    style: _objectSpread({
      display: 'block'
    }, style)
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 5 Q 5 0 10 5 T 20 5 T 30 5 T 40 5 T 50 5 T 60 5 T 70 5 T 80 5 T 90 5 T 100 5",
    fill: "none",
    stroke: INK_SOFT,
    strokeWidth: "1.2"
  }));
}

// ── Hatch ────────────────────────────────────────────────────
function Hatch(_ref15) {
  var width = _ref15.width,
    height = _ref15.height,
    _ref15$style = _ref15.style,
    style = _ref15$style === void 0 ? {} : _ref15$style,
    label = _ref15.label;
  return /*#__PURE__*/React.createElement("div", {
    style: _objectSpread({
      position: 'relative',
      width: width,
      height: height
    }, style)
  }, /*#__PURE__*/React.createElement("svg", {
    width: "100%",
    height: "100%",
    style: {
      position: 'absolute',
      inset: 0
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("pattern", {
    id: "h45",
    width: "8",
    height: "8",
    patternUnits: "userSpaceOnUse",
    patternTransform: "rotate(45)"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "8",
    stroke: HATCH,
    strokeWidth: "1"
  }))), /*#__PURE__*/React.createElement("rect", {
    width: "100%",
    height: "100%",
    fill: "url(#h45)"
  }), /*#__PURE__*/React.createElement("rect", {
    width: "100%",
    height: "100%",
    fill: "none",
    stroke: INK,
    strokeWidth: "1.4",
    strokeDasharray: "3 2"
  })), label && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 13,
      color: INK_SOFT,
      fontFamily: 'monospace',
      textAlign: 'center',
      padding: 8
    }
  }, label));
}

// ── SpeedGraph ───────────────────────────────────────────────
function SpeedGraph(_ref16) {
  var _ref16$width = _ref16.width,
    width = _ref16$width === void 0 ? 600 : _ref16$width,
    _ref16$height = _ref16.height,
    height = _ref16$height === void 0 ? 220 : _ref16$height,
    refPts = _ref16.refPts,
    actPts = _ref16.actPts,
    _ref16$style = _ref16.style,
    style = _ref16$style === void 0 ? {} : _ref16$style;
  var W = 600,
    H = 220;
  var padL = 38,
    padR = 12,
    padT = 14,
    padB = 24;
  var pw = W - padL - padR,
    ph = H - padT - padB;
  var ref = refPts || function () {
    var pts = [];
    var N = 120;
    for (var i = 0; i <= N; i++) {
      var t = i / N;
      var v = 60 + 50 * Math.sin(t * Math.PI * 3.2) * (0.5 + 0.5 * Math.sin(t * Math.PI * 1.3)) + 15 * Math.sin(t * Math.PI * 7);
      pts.push(Math.max(0, Math.min(120, v + 30)));
    }
    return pts;
  }();
  var act = actPts || ref.map(function (v, i) {
    var lag = i > 0 ? ref[i - 1] : v;
    return v * 0.7 + lag * 0.3 + Math.sin(i * 0.7) * 1.6;
  });
  var N = ref.length - 1;
  var xAt = function xAt(i) {
    return padL + i / N * pw;
  };
  var yAt = function yAt(v) {
    return padT + (1 - v / 130) * ph;
  };
  var refPath = ref.map(function (v, i) {
    return "".concat(i === 0 ? 'M' : 'L').concat(xAt(i).toFixed(1), ",").concat(yAt(v).toFixed(1));
  }).join(' ');
  var actPath = act.map(function (v, i) {
    return "".concat(i === 0 ? 'M' : 'L').concat(xAt(i).toFixed(1), ",").concat(yAt(v).toFixed(1));
  }).join(' ');
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 ".concat(W, " ").concat(H),
    width: width,
    height: height,
    style: _objectSpread(_objectSpread({}, style), {}, {
      display: 'block'
    })
  }, /*#__PURE__*/React.createElement("rect", {
    x: padL,
    y: padT,
    width: pw,
    height: ph,
    fill: "none",
    stroke: HATCH,
    strokeWidth: "1.2"
  }), [0, 40, 80, 120].map(function (v) {
    return /*#__PURE__*/React.createElement("g", {
      key: v
    }, /*#__PURE__*/React.createElement("line", {
      x1: padL - 4,
      y1: yAt(v),
      x2: padL,
      y2: yAt(v),
      stroke: INK_SOFT,
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("text", {
      x: padL - 6,
      y: yAt(v) + 4,
      fontSize: "12",
      textAnchor: "end",
      fontFamily: "inherit",
      fill: INK
    }, v), /*#__PURE__*/React.createElement("line", {
      x1: padL,
      y1: yAt(v),
      x2: padL + pw,
      y2: yAt(v),
      stroke: HATCH,
      strokeWidth: "0.7",
      strokeDasharray: "2 3"
    }));
  }), /*#__PURE__*/React.createElement("text", {
    x: padL + pw / 2,
    y: H - 6,
    fontSize: "11",
    textAnchor: "middle",
    fontFamily: "inherit",
    fill: INK_SOFT
  }, "time [s] \u2192"), /*#__PURE__*/React.createElement("text", {
    x: 6,
    y: padT - 2,
    fontSize: "11",
    fontFamily: "inherit",
    fill: INK_SOFT
  }, "km/h"), /*#__PURE__*/React.createElement("path", {
    d: refPath,
    fill: "none",
    stroke: INK_SOFT,
    strokeWidth: "1.5",
    strokeDasharray: "4 3"
  }), /*#__PURE__*/React.createElement("path", {
    d: actPath,
    fill: "none",
    stroke: "#c8922a",
    strokeWidth: "2.2"
  }), /*#__PURE__*/React.createElement("g", {
    transform: "translate(".concat(padL + 10, ", ").concat(padT + 8, ")")
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "6",
    x2: "22",
    y2: "6",
    stroke: INK_SOFT,
    strokeWidth: "1.5",
    strokeDasharray: "4 3"
  }), /*#__PURE__*/React.createElement("text", {
    x: "28",
    y: "10",
    fontSize: "12",
    fontFamily: "inherit",
    fill: INK
  }, "\u57FA\u6E96"), /*#__PURE__*/React.createElement("line", {
    x1: "68",
    y1: "6",
    x2: "90",
    y2: "6",
    stroke: "#c8922a",
    strokeWidth: "2.2"
  }), /*#__PURE__*/React.createElement("text", {
    x: "96",
    y: "10",
    fontSize: "12",
    fontFamily: "inherit",
    fill: INK
  }, "\u5B9F\u6E2C")));
}

// ── PedalGauge ───────────────────────────────────────────────
function PedalGauge(_ref17) {
  var label = _ref17.label,
    _ref17$value = _ref17.value,
    value = _ref17$value === void 0 ? 0 : _ref17$value,
    _ref17$max = _ref17.max,
    max = _ref17$max === void 0 ? 100 : _ref17$max,
    _ref17$width = _ref17.width,
    width = _ref17$width === void 0 ? 60 : _ref17$width,
    _ref17$height = _ref17.height,
    height = _ref17$height === void 0 ? 180 : _ref17$height,
    _ref17$color = _ref17.color,
    color = _ref17$color === void 0 ? INK : _ref17$color;
  var pct = Math.max(0, Math.min(1, value / max));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: INK_SOFT
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      width: width,
      height: height,
      border: "1px solid ".concat(HATCH),
      position: 'relative',
      background: PAPER
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: "".concat(pct * 100, "%"),
      background: color,
      opacity: 0.9
    }
  }), [25, 50, 75].map(function (t) {
    return /*#__PURE__*/React.createElement("div", {
      key: t,
      style: {
        position: 'absolute',
        left: -4,
        right: -4,
        bottom: "".concat(t, "%"),
        height: 0,
        borderTop: "1px dashed ".concat(HATCH)
      }
    });
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      fontFamily: 'inherit'
    }
  }, value.toFixed(1), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: INK_SOFT
    }
  }, " %")));
}

// ── BigSpeed ─────────────────────────────────────────────────
function BigSpeed(_ref18) {
  var _ref18$value = _ref18.value,
    value = _ref18$value === void 0 ? 0 : _ref18$value,
    _ref18$refSpeed = _ref18.refSpeed,
    refSpeed = _ref18$refSpeed === void 0 ? null : _ref18$refSpeed,
    _ref18$size = _ref18.size,
    size = _ref18$size === void 0 ? 220 : _ref18$size,
    _ref18$showRef = _ref18.showRef,
    showRef = _ref18$showRef === void 0 ? null : _ref18$showRef;
  // showRef を省略した場合は従来通り refSpeed の有無で判定。
  // 明示的に true を渡すと、refSpeed が未確定でも行を確保し枠の高さを固定する。
  var renderRef = showRef === null ? refSpeed !== null : showRef;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      textAlign: 'center',
      padding: '8px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: INK_SOFT,
      letterSpacing: 1
    }
  }, "\u5B9F\u8ECA\u901F"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: size * 0.42,
      fontWeight: 700,
      lineHeight: 1,
      fontFamily: 'inherit'
    }
  }, (typeof value === 'number' ? value : 0).toFixed(1)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: INK_SOFT,
      marginTop: -2,
      letterSpacing: '0.04em'
    }
  }, "km/h"), renderRef && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: INK_SOFT,
      marginTop: 6,
      fontFamily: 'inherit',
      whiteSpace: 'nowrap'
    }
  }, refSpeed !== null ? "\u57FA\u6E96 ".concat(refSpeed.toFixed(1), " / \u504F\u5DEE ").concat((value - refSpeed).toFixed(2)) : '基準 — / 偏差 —'));
}

// ── TimeProgress ─────────────────────────────────────────────
function TimeProgress(_ref19) {
  var _ref19$elapsed = _ref19.elapsed,
    elapsed = _ref19$elapsed === void 0 ? 380 : _ref19$elapsed,
    _ref19$total = _ref19.total,
    total = _ref19$total === void 0 ? 1800 : _ref19$total,
    _ref19$style = _ref19.style,
    style = _ref19$style === void 0 ? {} : _ref19$style;
  var pct = Math.max(0, Math.min(1, elapsed / total));
  var fmt = function fmt(s) {
    var m = Math.floor(s / 60),
      ss = Math.floor(s % 60);
    return "".concat(m, ":").concat(String(ss).padStart(2, '0'));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: style
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 13,
      color: INK_SOFT,
      marginBottom: 4,
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\u7D4C\u904E ", fmt(elapsed)), /*#__PURE__*/React.createElement("span", null, Math.round(pct * 100), "%"), /*#__PURE__*/React.createElement("span", null, "\u6B8B\u308A ", fmt(total - elapsed))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10,
      border: "1px solid ".concat(HATCH),
      position: 'relative',
      background: PAPER,
      borderRadius: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: "".concat(pct * 100, "%"),
      background: '#c8922a',
      opacity: 0.8
    }
  })));
}

// ── EmergencyBtn ─────────────────────────────────────────────
function EmergencyBtn(_ref20) {
  var _ref20$size = _ref20.size,
    size = _ref20$size === void 0 ? 130 : _ref20$size,
    _ref20$style = _ref20.style,
    style = _ref20$style === void 0 ? {} : _ref20$style;
  return /*#__PURE__*/React.createElement("div", {
    style: _objectSpread({
      width: size,
      height: size,
      borderRadius: '50%',
      border: "3px solid #b04040",
      background: 'radial-gradient(circle at 35% 30%, #4a1818 0%, #c04040 80%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      color: '#f0e0e0',
      fontWeight: 800,
      fontSize: size * 0.13,
      letterSpacing: 1,
      boxShadow: '0 4px 12px rgba(176,64,64,0.35), inset 0 -8px 12px rgba(0,0,0,0.35)',
      transform: 'rotate(-1deg)'
    }, style)
  }, "\u975E\u5E38\u505C\u6B62", /*#__PURE__*/React.createElement("br", null), "STOP");
}

// ── ConfirmStopPopup ─────────────────────────────────────────
function ConfirmStopPopup(_ref21) {
  var _ref21$message = _ref21.message,
    message = _ref21$message === void 0 ? '停止しますか？' : _ref21$message,
    onYes = _ref21.onYes,
    onNo = _ref21.onNo;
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

// ── ValidationPopup ──────────────────────────────────────────
function ValidationPopup(_ref22) {
  var message = _ref22.message,
    _ref22$actionLabel = _ref22.actionLabel,
    actionLabel = _ref22$actionLabel === void 0 ? 'OK' : _ref22$actionLabel,
    onAction = _ref22.onAction;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 997,
      background: 'rgba(30,20,10,0.45)',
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
      minWidth: 340,
      fontFamily: "'Meiryo UI', 'Meiryo', 'Yu Gothic UI', sans-serif"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      marginBottom: 12,
      color: '#d4a844'
    }
  }, "\u26A0"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      marginBottom: 24,
      color: INK
    }
  }, message), /*#__PURE__*/React.createElement("div", {
    onClick: onAction,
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
      boxShadow: '2px 2px 0 rgba(0,0,0,0.12)'
    }
  }, actionLabel)));
}

// ── RowActions — 一覧行の操作ボタン共通コンポーネント ────────────
// onSelect, onEdit, onCopy, onDelete: handler 関数（null/未指定のボタンは灰色の押せない表示）
// isActive: 選択中かどうか (true のとき「選択」ボタンを primary スタイルに)
function RowActions(_ref23) {
  var onSelect = _ref23.onSelect,
    isActive = _ref23.isActive,
    onEdit = _ref23.onEdit,
    onCopy = _ref23.onCopy,
    onDelete = _ref23.onDelete;
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: 6
    }
  }, React.createElement(Btn, {
    primary: isActive,
    onClick: onSelect
  }, '選択'), React.createElement(Btn, {
    onClick: onEdit,
    disabled: !onEdit
  }, '編集'), React.createElement(Btn, {
    onClick: onCopy,
    disabled: !onCopy
  }, 'コピー'), React.createElement(Btn, {
    danger: true,
    onClick: onDelete,
    disabled: !onDelete
  }, '削除'));
}

// ── Export ───────────────────────────────────────────────────
Object.assign(window, {
  INK: INK,
  INK_SOFT: INK_SOFT,
  INK_MUTE: INK_MUTE,
  PAPER: PAPER,
  PAPER_2: PAPER_2,
  HATCH: HATCH,
  STATE_TINT: STATE_TINT,
  NAV: NAV,
  Frame: Frame,
  Box: Box,
  Btn: Btn,
  Pill: Pill,
  Note: Note,
  H2: H2,
  Input: Input,
  Row: Row,
  Squig: Squig,
  Hatch: Hatch,
  RowActions: RowActions,
  SpeedGraph: SpeedGraph,
  PedalGauge: PedalGauge,
  BigSpeed: BigSpeed,
  TimeProgress: TimeProgress,
  EmergencyBtn: EmergencyBtn,
  EmergencyOverlay: EmergencyOverlay,
  ConfirmStopPopup: ConfirmStopPopup,
  ValidationPopup: ValidationPopup,
  StateBadge: StateBadge,
  UpsIndicator: UpsIndicator,
  TopBar: TopBar,
  Sidebar: Sidebar
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJJTksiLCJJTktfU09GVCIsIklOS19NVVRFIiwiUEFQRVIiLCJQQVBFUl8yIiwiSEFUQ0giLCJTVEFURV9USU5UIiwiU1RBTkRCWSIsInN0cm9rZSIsImZpbGwiLCJ0ZXh0IiwiQk9PVElORyIsIkVSUk9SIiwiSU5JVElBTElaSU5HIiwiUkVBRFkiLCJSVU5OSU5HIiwiUEFVU0VEIiwiRU1FUkdFTkNZIiwiQUNfTE9TUyIsIk5BViIsInNob3dUb2FzdCIsIm1zZyIsInR5cGUiLCJhcmd1bWVudHMiLCJsZW5ndGgiLCJ1bmRlZmluZWQiLCJkdXJhdGlvbiIsImNvbnRhaW5lciIsImRvY3VtZW50IiwiZ2V0RWxlbWVudEJ5SWQiLCJlbCIsImNyZWF0ZUVsZW1lbnQiLCJjbGFzc05hbWUiLCJjb25jYXQiLCJ0ZXh0Q29udGVudCIsImFwcGVuZENoaWxkIiwic2V0VGltZW91dCIsInN0eWxlIiwib3BhY2l0eSIsInRyYW5zaXRpb24iLCJyZW1vdmUiLCJ3aW5kb3ciLCJFbWVyZ2VuY3lPdmVybGF5IiwiX3JlZiIsIm9uR29Jbml0IiwiUmVhY3QiLCJwb3NpdGlvbiIsImluc2V0IiwiekluZGV4IiwiYmFja2dyb3VuZCIsImRpc3BsYXkiLCJhbGlnbkl0ZW1zIiwianVzdGlmeUNvbnRlbnQiLCJib3JkZXIiLCJib3JkZXJSYWRpdXMiLCJwYWRkaW5nIiwidGV4dEFsaWduIiwiYm94U2hhZG93IiwidHJhbnNmb3JtIiwibWF4V2lkdGgiLCJmb250RmFtaWx5IiwiZm9udFNpemUiLCJsaW5lSGVpZ2h0IiwibWFyZ2luQm90dG9tIiwiY29sb3IiLCJmb250V2VpZ2h0IiwibGV0dGVyU3BhY2luZyIsIm9uQ2xpY2siLCJjdXJzb3IiLCJVcHNJbmRpY2F0b3IiLCJfcmVmMiIsIl9yZWYyJGFjTG9zcyIsImFjTG9zcyIsImdhcCIsIlN0YXRlQmFkZ2UiLCJfcmVmMyIsInN0YXRlIiwidCIsIlRvcEJhciIsIl9yZWY0Iiwic2NyZWVuIiwidXBzTG9zcyIsIl9yZWY0JHVwc0luc3RhbGxlZCIsInVwc0luc3RhbGxlZCIsInByb2ZpbGVOYW1lIiwibW9kZU5hbWUiLCJfcmVmNCRtb2RlTGFiZWwiLCJtb2RlTGFiZWwiLCJfcmVmNCR2aWV3ZXIiLCJ2aWV3ZXIiLCJ0aW50Iiwic2hvd1Vwc0xvc3MiLCJncmlkQ29sdW1uIiwiYm9yZGVyQm90dG9tIiwid2lkdGgiLCJoZWlnaHQiLCJmbGV4IiwiU2lkZWJhciIsIl9yZWY1IiwiYWN0aXZlIiwib25OYXYiLCJsb2NrZWQiLCJib3JkZXJSaWdodCIsImZsZXhEaXJlY3Rpb24iLCJvdmVyZmxvd1kiLCJtYXAiLCJfcmVmNiIsIl9yZWY3IiwiX3NsaWNlZFRvQXJyYXkiLCJrIiwibGFiZWwiLCJvbiIsImRpbSIsImtleSIsImJvcmRlckxlZnQiLCJ1c2VyU2VsZWN0Iiwid2hpdGVTcGFjZSIsIl92aWV3ZXJCbG9jayIsImUiLCJwcmV2ZW50RGVmYXVsdCIsInN0b3BQcm9wYWdhdGlvbiIsIl92aWV3ZXJTdG9wIiwiVklFV0VSX0JMT0NLX0hBTkRMRVJTIiwib25DbGlja0NhcHR1cmUiLCJvbkRvdWJsZUNsaWNrQ2FwdHVyZSIsIm9uTW91c2VEb3duQ2FwdHVyZSIsIm9uUG9pbnRlckRvd25DYXB0dXJlIiwib25Ub3VjaFN0YXJ0Q2FwdHVyZSIsIm9uS2V5RG93bkNhcHR1cmUiLCJvbkNoYW5nZUNhcHR1cmUiLCJvbklucHV0Q2FwdHVyZSIsIm9uUGFzdGVDYXB0dXJlIiwib25Ecm9wQ2FwdHVyZSIsIkZyYW1lIiwiX3JlZjgiLCJjaGlsZHJlbiIsIl9yZWY4JHN0YXRlIiwiX3JlZjgkc2NyZWVuIiwiX3JlZjgkYWN0aXZlTmF2IiwiYWN0aXZlTmF2IiwiX3JlZjgkdXBzTG9zcyIsIl9yZWY4JHVwc0luc3RhbGxlZCIsIl9yZWY4JGxvY2tlZCIsIl9yZWY4JHZpZXdlciIsIl9yZWY4JHZpZXdlckxvY2siLCJ2aWV3ZXJMb2NrIiwiZ3JpZFRlbXBsYXRlQ29sdW1ucyIsImdyaWRUZW1wbGF0ZVJvd3MiLCJvdmVyZmxvdyIsIl9leHRlbmRzIiwibWluSGVpZ2h0IiwibWluV2lkdGgiLCJCb3giLCJfcmVmOSIsIl9yZWY5JHN0eWxlIiwiZGFzaGVkIiwidGhpY2siLCJiZyIsIm91dGVyU3R5bGUiLCJfb2JqZWN0V2l0aG91dFByb3BlcnRpZXMiLCJfZXhjbHVkZWQiLCJfb2JqZWN0U3ByZWFkIiwidG9wIiwibGVmdCIsIkJ0biIsIl9yZWYwIiwicHJpbWFyeSIsImRhbmdlciIsImJpZyIsIl9yZWYwJHN0eWxlIiwiZ2hvc3QiLCJkaXNhYmxlZCIsImJhc2UiLCJmbGV4U2hyaW5rIiwiUGlsbCIsIl9yZWYxIiwiYWNjZW50IiwiX3JlZjEkc3R5bGUiLCJOb3RlIiwiX3JlZjEwIiwiX3JlZjEwJHN0eWxlIiwiSDIiLCJfcmVmMTEiLCJzdWIiLCJtYXJnaW5Ub3AiLCJJbnB1dCIsIl9yZWYxMiIsInZhbHVlIiwiZGVmYXVsdFZhbHVlIiwiX3JlZjEyJHdpZHRoIiwibW9ubyIsIl9yZWYxMiR0eXBlIiwibWluIiwibWF4Iiwic3RlcCIsIm9uQ2hhbmdlIiwicGxhY2Vob2xkZXIiLCJyZXF1aXJlZCIsIl9yZWYxMiRzdHlsZSIsImlucHV0U3R5bGUiLCJvdXRsaW5lIiwidGFyZ2V0IiwiUm93IiwiX3JlZjEzIiwiY2VsbHMiLCJoZWFkZXIiLCJfcmVmMTMkc3R5bGUiLCJjIiwiam9pbiIsImkiLCJTcXVpZyIsIl9yZWYxNCIsIl9yZWYxNCR3aWR0aCIsIl9yZWYxNCRzdHlsZSIsInZpZXdCb3giLCJwcmVzZXJ2ZUFzcGVjdFJhdGlvIiwiZCIsInN0cm9rZVdpZHRoIiwiSGF0Y2giLCJfcmVmMTUiLCJfcmVmMTUkc3R5bGUiLCJpZCIsInBhdHRlcm5Vbml0cyIsInBhdHRlcm5UcmFuc2Zvcm0iLCJ4MSIsInkxIiwieDIiLCJ5MiIsInN0cm9rZURhc2hhcnJheSIsIlNwZWVkR3JhcGgiLCJfcmVmMTYiLCJfcmVmMTYkd2lkdGgiLCJfcmVmMTYkaGVpZ2h0IiwicmVmUHRzIiwiYWN0UHRzIiwiX3JlZjE2JHN0eWxlIiwiVyIsIkgiLCJwYWRMIiwicGFkUiIsInBhZFQiLCJwYWRCIiwicHciLCJwaCIsInJlZiIsInB0cyIsIk4iLCJ2IiwiTWF0aCIsInNpbiIsIlBJIiwicHVzaCIsImFjdCIsImxhZyIsInhBdCIsInlBdCIsInJlZlBhdGgiLCJ0b0ZpeGVkIiwiYWN0UGF0aCIsIngiLCJ5IiwidGV4dEFuY2hvciIsIlBlZGFsR2F1Z2UiLCJfcmVmMTciLCJfcmVmMTckdmFsdWUiLCJfcmVmMTckbWF4IiwiX3JlZjE3JHdpZHRoIiwiX3JlZjE3JGhlaWdodCIsIl9yZWYxNyRjb2xvciIsInBjdCIsImJvdHRvbSIsInJpZ2h0IiwiYm9yZGVyVG9wIiwiQmlnU3BlZWQiLCJfcmVmMTgiLCJfcmVmMTgkdmFsdWUiLCJfcmVmMTgkcmVmU3BlZWQiLCJyZWZTcGVlZCIsIl9yZWYxOCRzaXplIiwic2l6ZSIsIl9yZWYxOCRzaG93UmVmIiwic2hvd1JlZiIsInJlbmRlclJlZiIsIlRpbWVQcm9ncmVzcyIsIl9yZWYxOSIsIl9yZWYxOSRlbGFwc2VkIiwiZWxhcHNlZCIsIl9yZWYxOSR0b3RhbCIsInRvdGFsIiwiX3JlZjE5JHN0eWxlIiwiZm10IiwicyIsIm0iLCJmbG9vciIsInNzIiwiU3RyaW5nIiwicGFkU3RhcnQiLCJyb3VuZCIsIkVtZXJnZW5jeUJ0biIsIl9yZWYyMCIsIl9yZWYyMCRzaXplIiwiX3JlZjIwJHN0eWxlIiwiQ29uZmlybVN0b3BQb3B1cCIsIl9yZWYyMSIsIl9yZWYyMSRtZXNzYWdlIiwibWVzc2FnZSIsIm9uWWVzIiwib25ObyIsIlZhbGlkYXRpb25Qb3B1cCIsIl9yZWYyMiIsIl9yZWYyMiRhY3Rpb25MYWJlbCIsImFjdGlvbkxhYmVsIiwib25BY3Rpb24iLCJSb3dBY3Rpb25zIiwiX3JlZjIzIiwib25TZWxlY3QiLCJpc0FjdGl2ZSIsIm9uRWRpdCIsIm9uQ29weSIsIm9uRGVsZXRlIiwiT2JqZWN0IiwiYXNzaWduIl0sInNvdXJjZXMiOlsiL3N0YXRpYy9qcy9za2V0Y2guanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gc2tldGNoLmpzIOKAlCBVSSDjg5fjg6rjg5/jg4bjgqPjg5Zcbi8vIOODr+OCpOODpOODvOODleODrOODvOODoOOBriBza2V0Y2guanN4IOOCkuODmeODvOOCueOBq+OAgVNQQSDnlKjjgavoqr/mlbRcblxuY29uc3QgSU5LICAgICAgID0gJyNlY2U0ZDQnO1xuY29uc3QgSU5LX1NPRlQgID0gJyNjMmJhYWEnO1xuY29uc3QgSU5LX01VVEUgID0gJyM4NDc4NmUnO1xuY29uc3QgUEFQRVIgICAgID0gJyMxNDEyMTAnO1xuY29uc3QgUEFQRVJfMiAgID0gJyMxZTFiMTcnO1xuY29uc3QgSEFUQ0ggICAgID0gJyMzYzM4MzAnO1xuXG5jb25zdCBTVEFURV9USU5UID0ge1xuICBTVEFOREJZOiAgICAgIHsgc3Ryb2tlOiAnIzU4NTI0YScsIGZpbGw6ICcjMWUxYjE3JywgdGV4dDogJyNhOGEwOTAnIH0sXG4gIEJPT1RJTkc6ICAgICAgeyBzdHJva2U6ICcjYjg5MDMwJywgZmlsbDogJyMyMjFjMDgnLCB0ZXh0OiAnI2YwYzg0YScgfSxcbiAgRVJST1I6ICAgICAgICB7IHN0cm9rZTogJyNiMDQwNDAnLCBmaWxsOiAnIzIyMGUwZScsIHRleHQ6ICcjZjA3MDcwJyB9LFxuICBJTklUSUFMSVpJTkc6IHsgc3Ryb2tlOiAnIzM4ODBiOCcsIGZpbGw6ICcjMGUxZTJjJywgdGV4dDogJyM3OGM4ZjAnIH0sXG4gIFJFQURZOiAgICAgICAgeyBzdHJva2U6ICcjM2M4YzNjJywgZmlsbDogJyMwZTIyMGUnLCB0ZXh0OiAnIzY4ZDQ2OCcgfSxcbiAgUlVOTklORzogICAgICB7IHN0cm9rZTogJyMzODgwYjgnLCBmaWxsOiAnIzBlMWMyYScsIHRleHQ6ICcjNzhjOGYwJyB9LFxuICBQQVVTRUQ6ICAgICAgIHsgc3Ryb2tlOiAnI2I4OTAzMCcsIGZpbGw6ICcjMjIxYzA4JywgdGV4dDogJyNmMGM4NGEnIH0sXG4gIEVNRVJHRU5DWTogICAgeyBzdHJva2U6ICcjYjA0MDQwJywgZmlsbDogJyMyMjBlMGUnLCB0ZXh0OiAnI2YwNzA3MCcgfSxcbiAgQUNfTE9TUzogICAgICB7IHN0cm9rZTogJyNiMDQwNDAnLCBmaWxsOiAnIzIyMGUwZScsIHRleHQ6ICcjZjA3MDcwJyB9LFxufTtcblxuY29uc3QgTkFWID0gW1xuICBbJ2luaXQnLCAgICAgICAn5Yid5pyf5YyWJ10sXG4gIFsncHJvZmlsZXMnLCAgICfou4rkuKHjg5fjg63jg5XjgqHjgqTjg6snXSxcbiAgWydtb2RlcycsICAgICAgJ+i1sOihjOODouODvOODiSddLFxuICBbJ3NjaGVkdWxlJywgICAn44K544Kx44K444Ol44O844Or44Oi44O844OJJ10sXG4gIFsnc2VxdWVuY2UnLCAgICfjgrfjg7zjgrHjg7Pjgrnjg6Ljg7zjg4knXSxcbiAgWydjYWxpYnJhdGlvbicsJ+OCreODo+ODquODluODrOODvOOCt+ODp+ODsyddLFxuICBbJ2xlYXJuaW5nJywgICAn5a2m57+S6YGL6LuiJ10sXG4gIFsnYXV0bycsICAgICAgICfoh6rli5XpgYvou6InXSxcbiAgWydtYW51YWwnLCAgICAgJ+aJi+WLlemBi+i7oiddLFxuICBbJ2xvZ3MnLCAgICAgICAn44Ot44KwJ10sXG4gIFsnZXJyb3JzJywgICAgICfjgqjjg6njg7wnXSxcbl07XG5cbi8vIOKUgOKUgCBUb2FzdCBub3RpZmljYXRpb24g4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5mdW5jdGlvbiBzaG93VG9hc3QobXNnLCB0eXBlID0gJ2luZm8nLCBkdXJhdGlvbiA9IDMwMDApIHtcbiAgY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LWNvbnRhaW5lcicpO1xuICBpZiAoIWNvbnRhaW5lcikgcmV0dXJuO1xuICBjb25zdCBlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICBlbC5jbGFzc05hbWUgPSBgdG9hc3Qke3R5cGUgPT09ICdlcnJvcicgPyAnIGVycm9yJyA6IHR5cGUgPT09ICdzdWNjZXNzJyA/ICcgc3VjY2VzcycgOiAnJ31gO1xuICBlbC50ZXh0Q29udGVudCA9IG1zZztcbiAgY29udGFpbmVyLmFwcGVuZENoaWxkKGVsKTtcbiAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgZWwuc3R5bGUub3BhY2l0eSA9ICcwJztcbiAgICBlbC5zdHlsZS50cmFuc2l0aW9uID0gJ29wYWNpdHkgMC4zcyc7XG4gICAgc2V0VGltZW91dCgoKSA9PiBlbC5yZW1vdmUoKSwgMzAwKTtcbiAgfSwgZHVyYXRpb24pO1xufVxud2luZG93LnNob3dUb2FzdCA9IHNob3dUb2FzdDtcblxuLy8g4pSA4pSAIEVtZXJnZW5jeU92ZXJsYXkg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5mdW5jdGlvbiBFbWVyZ2VuY3lPdmVybGF5KHsgb25Hb0luaXQgfSkge1xuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgIHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBpbnNldDogMCwgekluZGV4OiA5OTksXG4gICAgICBiYWNrZ3JvdW5kOiAncmdiYSg5MCwxMCwxMCwwLjU1KScsXG4gICAgICBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsXG4gICAgfX0+XG4gICAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICAgIGJhY2tncm91bmQ6ICcjMjAwZTBlJywgYm9yZGVyOiAnM3B4IHNvbGlkICM5NDMwMzAnLFxuICAgICAgICBib3JkZXJSYWRpdXM6IDgsIHBhZGRpbmc6ICczNnB4IDUycHgnLFxuICAgICAgICB0ZXh0QWxpZ246ICdjZW50ZXInLCBib3hTaGFkb3c6ICc0cHggNHB4IDAgcmdiYSgwLDAsMCwwLjYpJyxcbiAgICAgICAgdHJhbnNmb3JtOiAncm90YXRlKC0wLjVkZWcpJywgbWF4V2lkdGg6IDQ2MCxcbiAgICAgICAgZm9udEZhbWlseTogXCInTWVpcnlvIFVJJywgJ01laXJ5bycsICdZdSBHb3RoaWMgVUknLCBzYW5zLXNlcmlmXCIsXG4gICAgICB9fT5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogNTIsIGxpbmVIZWlnaHQ6IDEsIG1hcmdpbkJvdHRvbTogMTIsIGNvbG9yOiAnI2UwNTA1MCcgfX0+4pqgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDI4LCBmb250V2VpZ2h0OiA4MDAsIGNvbG9yOiAnI2UwNTA1MCcsIGxldHRlclNwYWNpbmc6IDEsIG1hcmdpbkJvdHRvbTogOCB9fT5cbiAgICAgICAgICDpnZ7luLjlgZzmraLjgrnjgqTjg4Pjg4HjgYzmirzjgZXjgozjgabjgYTjgb7jgZlcbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDE2LCBjb2xvcjogJyNjODcwNzAnLCBsaW5lSGVpZ2h0OiAxLjYsIG1hcmdpbkJvdHRvbTogMjQgfX0+XG4gICAgICAgICAg44K544Kk44OD44OB44KS6Kej6Zmk44GX44Gm44GL44KJ44CM5Yid5pyf5YyW44CN55S76Z2i44GnPGJyIC8+XG4gICAgICAgICAg44Ki44Op44O844Og44Oq44K744OD44OIIOKGkiDjgrXjg7zjg5xPTiDjgpLlrp/mlr3jgZfjgabjgY/jgaDjgZXjgYTjgIJcbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgb25DbGljaz17b25Hb0luaXR9IHN0eWxlPXt7XG4gICAgICAgICAgZGlzcGxheTogJ2lubGluZS1mbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJyxcbiAgICAgICAgICBib3JkZXI6ICcycHggc29saWQgIzk0MzAzMCcsIGJvcmRlclJhZGl1czogNixcbiAgICAgICAgICBwYWRkaW5nOiAnOXB4IDI4cHgnLCBiYWNrZ3JvdW5kOiAnIzJhMTIxMicsIGNvbG9yOiAnI2UwNTA1MCcsXG4gICAgICAgICAgZm9udFdlaWdodDogNzAwLCBmb250U2l6ZTogMTYsIGZvbnRGYW1pbHk6ICdpbmhlcml0JyxcbiAgICAgICAgICBib3hTaGFkb3c6ICcycHggMnB4IDAgcmdiYSgwLDAsMCwwLjQpJywgY3Vyc29yOiAncG9pbnRlcicsXG4gICAgICAgIH19PuWIneacn+WMlueUu+mdouOBuDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOKUgOKUgCBVcHNJbmRpY2F0b3Ig4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5mdW5jdGlvbiBVcHNJbmRpY2F0b3IoeyBhY0xvc3MgPSBmYWxzZSB9KSB7XG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17e1xuICAgICAgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiA1LFxuICAgICAgYm9yZGVyOiBgMS4ycHggc29saWQgJHthY0xvc3MgPyAnI2EyMzIzMicgOiBJTktfTVVURX1gLFxuICAgICAgYm9yZGVyUmFkaXVzOiAxMiwgcGFkZGluZzogJzJweCAxMHB4JyxcbiAgICAgIGJhY2tncm91bmQ6IGFjTG9zcyA/ICcjMmExMjEyJyA6ICd0cmFuc3BhcmVudCcsIGZvbnRTaXplOiAxMyxcbiAgICB9fT5cbiAgICAgIDxzcGFuIHN0eWxlPXt7IGZvbnRTaXplOiAxNCwgY29sb3I6IGFjTG9zcyA/ICcjYTIzMjMyJyA6ICcjM2Y2YjNmJyB9fT7imqE8L3NwYW4+XG4gICAgICA8c3BhbiBzdHlsZT17eyBjb2xvcjogYWNMb3NzID8gJyM1ZTE0MTQnIDogSU5LX1NPRlQsIGZvbnRXZWlnaHQ6IGFjTG9zcyA/IDcwMCA6IDQwMCB9fT5cbiAgICAgICAgVVBTIHthY0xvc3MgPyAnQUPmlq3vvIEnIDogJ0FDIE9LJ31cbiAgICAgIDwvc3Bhbj5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIFN0YXRlQmFkZ2Ug4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5mdW5jdGlvbiBTdGF0ZUJhZGdlKHsgc3RhdGUgfSkge1xuICBjb25zdCB0ID0gU1RBVEVfVElOVFtzdGF0ZV0gfHwgU1RBVEVfVElOVC5SRUFEWTtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICBib3JkZXI6IGAxLjVweCBzb2xpZCAke3Quc3Ryb2tlfWAsIGJhY2tncm91bmQ6IHQuZmlsbCwgY29sb3I6IHQudGV4dCxcbiAgICAgIHBhZGRpbmc6ICczcHggMTJweCcsIGJvcmRlclJhZGl1czogMTQsIGZvbnRTaXplOiAxMyxcbiAgICAgIGZvbnRXZWlnaHQ6IDcwMCwgbGV0dGVyU3BhY2luZzogJzAuMDZlbScsXG4gICAgfX0+4pePIHtzdGF0ZX08L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIFRvcEJhciDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIFRvcEJhcih7IHN0YXRlLCBzY3JlZW4sIHVwc0xvc3MsIHVwc0luc3RhbGxlZCA9IHRydWUsIHByb2ZpbGVOYW1lLCBtb2RlTmFtZSwgbW9kZUxhYmVsID0gJ21vZGUnLCB2aWV3ZXIgPSBmYWxzZSB9KSB7XG4gIGNvbnN0IHRpbnQgPSBTVEFURV9USU5UW3N0YXRlXSB8fCBTVEFURV9USU5ULlJFQURZO1xuICBjb25zdCBzaG93VXBzTG9zcyA9IHVwc0xvc3MgfHwgc3RhdGUgPT09ICdBQ19MT1NTJztcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICBncmlkQ29sdW1uOiAnMSAvIC0xJyxcbiAgICAgIGJvcmRlckJvdHRvbTogYDFweCBzb2xpZCAke0hBVENIfWAsXG4gICAgICBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLFxuICAgICAgcGFkZGluZzogJzAgMjJweCcsIGdhcDogMTQsXG4gICAgICBiYWNrZ3JvdW5kOiBQQVBFUl8yLFxuICAgIH19PlxuICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMjAsIGZvbnRXZWlnaHQ6IDcwMCwgbGV0dGVyU3BhY2luZzogMSwgY29sb3I6IElOSyB9fT48c3BhbiBzdHlsZT17eyBmb250U2l6ZTogMTIgfX0+776I776dMOezuzwvc3Bhbj4g44GC44G+PC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPXt7IHdpZHRoOiAxLCBoZWlnaHQ6IDIwLCBiYWNrZ3JvdW5kOiBIQVRDSCB9fSAvPlxuICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTUsIGNvbG9yOiBJTktfU09GVCB9fT57c2NyZWVufTwvZGl2PlxuICAgICAge3ZpZXdlciAmJiAoXG4gICAgICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgICAgICBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCwgYm9yZGVyOiBgMXB4IHNvbGlkICR7SEFUQ0h9YCwgYm9yZGVyUmFkaXVzOiAxMCwgcGFkZGluZzogJzFweCA4cHgnLFxuICAgICAgICB9fT7plrLopqfkuK08L2Rpdj5cbiAgICAgICl9XG4gICAgICA8ZGl2IHN0eWxlPXt7IGZsZXg6IDEgfX0gLz5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDE1LCBjb2xvcjogSU5LX1NPRlQgfX0+cHJvZmlsZTogPGI+e3Byb2ZpbGVOYW1lIHx8ICctLS0nfTwvYj48L2Rpdj5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDE1LCBjb2xvcjogSU5LX1NPRlQgfX0+e21vZGVOYW1lID8gbW9kZUxhYmVsIDogJ21vZGUnfTogPGI+e21vZGVOYW1lIHx8ICctLS0nfTwvYj48L2Rpdj5cbiAgICAgIDxTdGF0ZUJhZGdlIHN0YXRlPXtzdGF0ZX0gLz5cbiAgICAgIHt1cHNJbnN0YWxsZWQgJiYgPFVwc0luZGljYXRvciBhY0xvc3M9e3Nob3dVcHNMb3NzfSAvPn1cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIFNpZGViYXIg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5mdW5jdGlvbiBTaWRlYmFyKHsgYWN0aXZlLCBvbk5hdiwgbG9ja2VkIH0pIHtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICBib3JkZXJSaWdodDogYDFweCBzb2xpZCAke0hBVENIfWAsXG4gICAgICBwYWRkaW5nOiAnMTRweCAwJyxcbiAgICAgIGJhY2tncm91bmQ6IFBBUEVSXzIsXG4gICAgICBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDEsXG4gICAgICBmb250U2l6ZTogMTUsIG92ZXJmbG93WTogJ2F1dG8nLFxuICAgIH19PlxuICAgICAge05BVi5tYXAoKFtrLCBsYWJlbF0pID0+IHtcbiAgICAgICAgY29uc3Qgb24gPSBrID09PSBhY3RpdmU7XG4gICAgICAgIGNvbnN0IGRpbSA9IGxvY2tlZCAmJiAhb247XG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgPGRpdiBrZXk9e2t9IG9uQ2xpY2s9eygpID0+IG9uTmF2KGspfSBzdHlsZT17e1xuICAgICAgICAgICAgcGFkZGluZzogJzhweCAxNnB4IDhweCAxNHB4JyxcbiAgICAgICAgICAgIGJvcmRlckxlZnQ6IG9uID8gJzNweCBzb2xpZCAjYzg5MjJhJyA6ICczcHggc29saWQgdHJhbnNwYXJlbnQnLFxuICAgICAgICAgICAgYmFja2dyb3VuZDogb24gPyAncmdiYSgyMDAsMTQ2LDQyLDAuMTApJyA6ICd0cmFuc3BhcmVudCcsXG4gICAgICAgICAgICBmb250V2VpZ2h0OiBvbiA/IDcwMCA6IDQwMCxcbiAgICAgICAgICAgIGNvbG9yOiBvbiA/IElOSyA6IElOS19TT0ZULFxuICAgICAgICAgICAgY3Vyc29yOiBkaW0gPyAnbm90LWFsbG93ZWQnIDogJ3BvaW50ZXInLFxuICAgICAgICAgICAgb3BhY2l0eTogZGltID8gMC40IDogMSxcbiAgICAgICAgICAgIHVzZXJTZWxlY3Q6ICdub25lJyxcbiAgICAgICAgICAgIHdoaXRlU3BhY2U6ICdub3dyYXAnLFxuICAgICAgICAgICAgdHJhbnNpdGlvbjogJ2JhY2tncm91bmQgMC4xNXMsIGNvbG9yIDAuMTVzJyxcbiAgICAgICAgICB9fT57bGFiZWx9PC9kaXY+XG4gICAgICAgICk7XG4gICAgICB9KX1cbiAgICAgIDxkaXYgc3R5bGU9e3sgZmxleDogMSB9fSAvPlxuICAgIDwvZGl2PlxuICApO1xufVxuXG4vLyDilIDilIAgRnJhbWUg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4vLyDplrLopqfkuK3jga7mnKzmloc6IOaKvOOBmeODu+WFpeWKm+OBmeOCi+aTjeS9nOOBoOOBkeOCkuaNleOBvuOBiOOBpuatouOCgeOCi++8iHBvaW50ZXItZXZlbnRzOm5vbmUg44Gg44Go44K544Kv44Ot44O844Or44G+44Gn5q2i44G+44KL44Gf44KB77yJXG5jb25zdCBfdmlld2VyQmxvY2sgPSAoZSkgPT4geyBlLnByZXZlbnREZWZhdWx0KCk7IGUuc3RvcFByb3BhZ2F0aW9uKCk7IH07XG5jb25zdCBfdmlld2VyU3RvcCA9IChlKSA9PiB7IGUuc3RvcFByb3BhZ2F0aW9uKCk7IH07XG5jb25zdCBWSUVXRVJfQkxPQ0tfSEFORExFUlMgPSB7XG4gIG9uQ2xpY2tDYXB0dXJlOiBfdmlld2VyQmxvY2ssXG4gIG9uRG91YmxlQ2xpY2tDYXB0dXJlOiBfdmlld2VyQmxvY2ssXG4gIG9uTW91c2VEb3duQ2FwdHVyZTogX3ZpZXdlckJsb2NrLFxuICBvblBvaW50ZXJEb3duQ2FwdHVyZTogX3ZpZXdlckJsb2NrLFxuICBvblRvdWNoU3RhcnRDYXB0dXJlOiBfdmlld2VyU3RvcCwgLy8gcHJldmVudERlZmF1bHQg44GZ44KL44Go5oyH44Gn44Gu44K544Kv44Ot44O844Or44GM5q2i44G+44KLXG4gIG9uS2V5RG93bkNhcHR1cmU6IF92aWV3ZXJCbG9jayxcbiAgb25DaGFuZ2VDYXB0dXJlOiBfdmlld2VyQmxvY2ssXG4gIG9uSW5wdXRDYXB0dXJlOiBfdmlld2VyQmxvY2ssXG4gIG9uUGFzdGVDYXB0dXJlOiBfdmlld2VyQmxvY2ssXG4gIG9uRHJvcENhcHR1cmU6IF92aWV3ZXJCbG9jayxcbn07XG5cbmZ1bmN0aW9uIEZyYW1lKHsgY2hpbGRyZW4sIHN0YXRlID0gJ1JFQURZJywgc2NyZWVuID0gJycsIGFjdGl2ZU5hdiA9ICcnLFxuICAgICAgICAgICAgICAgICB1cHNMb3NzID0gZmFsc2UsIHVwc0luc3RhbGxlZCA9IHRydWUsIGxvY2tlZCA9IGZhbHNlLCBwcm9maWxlTmFtZSwgbW9kZU5hbWUsIG1vZGVMYWJlbCwgb25OYXYsIG9uR29Jbml0LCB2aWV3ZXIgPSBmYWxzZSwgdmlld2VyTG9jayA9IGZhbHNlIH0pIHtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICB3aWR0aDogJzEwMCUnLCBoZWlnaHQ6ICcxMDAlJyxcbiAgICAgIGJhY2tncm91bmQ6IFBBUEVSLFxuICAgICAgZm9udEZhbWlseTogXCInTm90byBTYW5zIEpQJywgJ01laXJ5byBVSScsICdZdSBHb3RoaWMgVUknLCBzYW5zLXNlcmlmXCIsXG4gICAgICBjb2xvcjogSU5LLFxuICAgICAgZGlzcGxheTogJ2dyaWQnLFxuICAgICAgZ3JpZFRlbXBsYXRlQ29sdW1uczogJzE5MHB4IG1pbm1heCgwLCAxZnIpJyxcbiAgICAgIGdyaWRUZW1wbGF0ZVJvd3M6ICc0OHB4IG1pbm1heCgwLCAxZnIpJyxcbiAgICAgIHBvc2l0aW9uOiAncmVsYXRpdmUnLFxuICAgICAgb3ZlcmZsb3c6ICdoaWRkZW4nLFxuICAgIH19PlxuICAgICAgPFRvcEJhciBzdGF0ZT17c3RhdGV9IHNjcmVlbj17c2NyZWVufSB1cHNMb3NzPXt1cHNMb3NzfSB1cHNJbnN0YWxsZWQ9e3Vwc0luc3RhbGxlZH1cbiAgICAgICAgICAgICAgcHJvZmlsZU5hbWU9e3Byb2ZpbGVOYW1lfSBtb2RlTmFtZT17bW9kZU5hbWV9IG1vZGVMYWJlbD17bW9kZUxhYmVsfSB2aWV3ZXI9e3ZpZXdlcn0gLz5cbiAgICAgIDxTaWRlYmFyIGFjdGl2ZT17YWN0aXZlTmF2fSBvbk5hdj17b25OYXYgfHwgKCgpID0+IHt9KX0gbG9ja2VkPXtsb2NrZWR9IC8+XG4gICAgICA8ZGl2IGNsYXNzTmFtZT17dmlld2VyTG9jayA/ICdkcnYtdmlld2VyLWxvY2snIDogdW5kZWZpbmVkfSB7Li4uKHZpZXdlckxvY2sgPyBWSUVXRVJfQkxPQ0tfSEFORExFUlMgOiB7fSl9IHN0eWxlPXt7IHBhZGRpbmc6ICcxMnB4IDIwcHggMTRweCcsIG1pbkhlaWdodDogMCwgbWluV2lkdGg6IDAsIG92ZXJmbG93OiAnaGlkZGVuJywgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJyB9fT5cbiAgICAgICAge2NoaWxkcmVufVxuICAgICAgPC9kaXY+XG4gICAgICB7Lyog6Z2e5bi45YGc5q2i5Lit44GvIGFwcC5qcyDjgYwgRW1lcmdlbmN5UmVzZXRTY3JlZW7vvIjlgZzmraLjgrfjg7zjgrHjg7Pjgrnjga7oqJjpjLLjg7vop6PpmaTjg5zjgr/jg7PvvInjgpLlh7rjgZnjgILkuIrjgavph43jga3jgabjgYTjgZ/jgqrjg7zjg5Djg7zjg6zjgqTjga/lpJbjgZfjgZ/vvIjop6PpmaTjg5zjgr/jg7PjgYznlLvpnaLjga7kuIvjgavpmqDjgozjgabjgYTjgZ/jgZ/jgoHvvIkgKi99XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOKUgOKUgCBCb3gg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5mdW5jdGlvbiBCb3goeyBjaGlsZHJlbiwgc3R5bGUgPSB7fSwgbGFiZWwsIGRhc2hlZCwgdGhpY2ssIHRpbnQgfSkge1xuICBjb25zdCBiZyA9IHRpbnQgIT09IHVuZGVmaW5lZCA/IHRpbnQgOiBQQVBFUl8yO1xuICAvLyBvdmVyZmxvdyDjga/jg6njg5njg6so5p6g5LiK56uv44GL44KJ44Gv44G/5Ye644GZ57W25a++6YWN572uKeOBvuOBp+S4gOe3kuOBq+WIh+OCiuWPluOBo+OBpuOBl+OBvuOBhuOBn+OCgeOAgVxuICAvLyDlpJblgbTjga7mnqDjgavjga/pgannlKjjgZvjgZrlhoXlgbTjg6njg4Pjg5Hjg7zjgaDjgZHjgavlirnjgYvjgZvjgovjgIJcbiAgY29uc3QgeyBvdmVyZmxvdywgLi4ub3V0ZXJTdHlsZSB9ID0gc3R5bGU7XG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17e1xuICAgICAgYm9yZGVyOiBgJHt0aGljayA/IDIgOiAxfXB4ICR7ZGFzaGVkID8gJ2Rhc2hlZCcgOiAnc29saWQnfSAke3RoaWNrID8gSU5LX1NPRlQgOiBIQVRDSH1gLFxuICAgICAgYmFja2dyb3VuZDogYmcsXG4gICAgICBwb3NpdGlvbjogJ3JlbGF0aXZlJyxcbiAgICAgIGJvcmRlclJhZGl1czogNCxcbiAgICAgIC4uLm91dGVyU3R5bGUsXG4gICAgfX0+XG4gICAgICB7bGFiZWwgJiYgKFxuICAgICAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICAgICAgcG9zaXRpb246ICdhYnNvbHV0ZScsIHRvcDogLTEwLCBsZWZ0OiAxNCxcbiAgICAgICAgICBiYWNrZ3JvdW5kOiBiZyA9PT0gUEFQRVJfMiA/IFBBUEVSXzIgOiAoYmcgfHwgUEFQRVJfMiksXG4gICAgICAgICAgZm9udFNpemU6IDEyLCBjb2xvcjogSU5LX01VVEUsIHBhZGRpbmc6ICcwcHggNnB4JyxcbiAgICAgICAgICBsZXR0ZXJTcGFjaW5nOiAnMC4wNGVtJyxcbiAgICAgICAgfX0+e2xhYmVsfTwvZGl2PlxuICAgICAgKX1cbiAgICAgIHtvdmVyZmxvd1xuICAgICAgICA/IDxkaXYgc3R5bGU9e3sgb3ZlcmZsb3csIGhlaWdodDogJzEwMCUnLCBtaW5IZWlnaHQ6IDAgfX0+e2NoaWxkcmVufTwvZGl2PlxuICAgICAgICA6IGNoaWxkcmVufVxuICAgIDwvZGl2PlxuICApO1xufVxuXG4vLyDilIDilIAgQnRuIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuZnVuY3Rpb24gQnRuKHsgY2hpbGRyZW4sIHByaW1hcnksIGRhbmdlciwgYmlnLCBzdHlsZSA9IHt9LCBnaG9zdCwgb25DbGljaywgZGlzYWJsZWQgfSkge1xuICBjb25zdCBiYXNlID0ge1xuICAgIGRpc3BsYXk6ICdpbmxpbmUtZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBqdXN0aWZ5Q29udGVudDogJ2NlbnRlcicsXG4gICAgYm9yZGVyOiBgJHtiaWcgPyAyIDogMS41fXB4IHNvbGlkICR7ZGFuZ2VyID8gJyNiMDQwNDAnIDogcHJpbWFyeSA/IElOS19TT0ZUIDogSEFUQ0h9YCxcbiAgICBib3JkZXJSYWRpdXM6IDUsXG4gICAgcGFkZGluZzogYmlnID8gJzEwcHggMjJweCcgOiAnNnB4IDE0cHgnLFxuICAgIGJhY2tncm91bmQ6IGRpc2FibGVkID8gUEFQRVJfMiA6IGdob3N0ID8gJ3RyYW5zcGFyZW50JyA6IHByaW1hcnkgPyBJTksgOiBkYW5nZXIgPyAnIzIyMGUwZScgOiBQQVBFUl8yLFxuICAgIGNvbG9yOiBkaXNhYmxlZCA/IElOS19NVVRFIDogZ2hvc3QgPyBJTksgOiBwcmltYXJ5ID8gUEFQRVIgOiBkYW5nZXIgPyAnI2YwNzA3MCcgOiBJTkssXG4gICAgZm9udEZhbWlseTogJ2luaGVyaXQnLFxuICAgIGZvbnRXZWlnaHQ6IHByaW1hcnkgfHwgZGFuZ2VyID8gNzAwIDogNTAwLFxuICAgIGZvbnRTaXplOiBiaWcgPyAxNyA6IDE0LFxuICAgIGJveFNoYWRvdzogcHJpbWFyeSAmJiAhZGlzYWJsZWQgPyAnMCAxcHggNHB4IHJnYmEoMCwwLDAsMC40KScgOiAnbm9uZScsXG4gICAgY3Vyc29yOiBkaXNhYmxlZCA/ICdub3QtYWxsb3dlZCcgOiAncG9pbnRlcicsXG4gICAgb3BhY2l0eTogZGlzYWJsZWQgPyAwLjYgOiAxLFxuICAgIHdoaXRlU3BhY2U6ICdub3dyYXAnLFxuICAgIGZsZXhTaHJpbms6IDAsXG4gIH07XG4gIHJldHVybiAoXG4gICAgPGRpdiBvbkNsaWNrPXtkaXNhYmxlZCA/IHVuZGVmaW5lZCA6IG9uQ2xpY2t9IHN0eWxlPXt7IC4uLmJhc2UsIC4uLnN0eWxlIH19PlxuICAgICAge2NoaWxkcmVufVxuICAgIDwvZGl2PlxuICApO1xufVxuXG4vLyDilIDilIAgUGlsbCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIFBpbGwoeyBjaGlsZHJlbiwgYWNjZW50LCBzdHlsZSA9IHt9IH0pIHtcbiAgY29uc3QgdCA9IGFjY2VudCA/IFNUQVRFX1RJTlRbYWNjZW50XSA6IG51bGw7XG4gIHJldHVybiAoXG4gICAgPHNwYW4gc3R5bGU9e3tcbiAgICAgIGRpc3BsYXk6ICdpbmxpbmUtYmxvY2snLFxuICAgICAgYm9yZGVyOiBgMS4ycHggc29saWQgJHt0ID8gdC5zdHJva2UgOiBJTkt9YCxcbiAgICAgIGJhY2tncm91bmQ6IHQgPyB0LmZpbGwgOiAndHJhbnNwYXJlbnQnLFxuICAgICAgY29sb3I6IHQgPyB0LnRleHQgOiBJTkssXG4gICAgICBwYWRkaW5nOiAnMnB4IDEwcHgnLCBib3JkZXJSYWRpdXM6IDEyLCBmb250U2l6ZTogMTQsXG4gICAgICAuLi5zdHlsZSxcbiAgICB9fT57Y2hpbGRyZW59PC9zcGFuPlxuICApO1xufVxuXG4vLyDilIDilIAgTm90ZSDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIE5vdGUoeyBjaGlsZHJlbiwgc3R5bGUgPSB7fSB9KSB7XG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17e1xuICAgICAgZm9udFNpemU6IDEzLCBjb2xvcjogJyNmMGM4NGEnLFxuICAgICAgYmFja2dyb3VuZDogJyMyMjFjMDgnLCBib3JkZXI6IGAxcHggZGFzaGVkICNiODkwMzBgLFxuICAgICAgcGFkZGluZzogJzdweCAxMnB4JywgYm9yZGVyUmFkaXVzOiA0LFxuICAgICAgbGluZUhlaWdodDogMS42LFxuICAgICAgLi4uc3R5bGUsXG4gICAgfX0+4oC7IHtjaGlsZHJlbn08L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIEgyIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuZnVuY3Rpb24gSDIoeyBjaGlsZHJlbiwgc3ViIH0pIHtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IG1hcmdpbkJvdHRvbTogMTQgfX0+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAyMiwgZm9udFdlaWdodDogNzAwIH19PntjaGlsZHJlbn08L2Rpdj5cbiAgICAgIHtzdWIgJiYgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTQsIGNvbG9yOiBJTktfU09GVCwgbWFyZ2luVG9wOiAtMiB9fT57c3VifTwvZGl2Pn1cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIElucHV0IOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuZnVuY3Rpb24gSW5wdXQoeyBsYWJlbCwgdmFsdWUsIGRlZmF1bHRWYWx1ZSwgd2lkdGggPSAyMDAsIG1vbm8sIHR5cGUgPSAndGV4dCcsXG4gICAgICAgICAgICAgICAgIG1pbiwgbWF4LCBzdGVwLCBvbkNoYW5nZSwgcGxhY2Vob2xkZXIsIHJlcXVpcmVkLCBzdHlsZSA9IHt9IH0pIHtcbiAgY29uc3QgaW5wdXRTdHlsZSA9IHtcbiAgICB3aWR0aDogJzEwMCUnLCBwYWRkaW5nOiAnNnB4IDEwcHgnLFxuICAgIGJvcmRlcjogYDFweCBzb2xpZCAke0hBVENIfWAsIGJvcmRlclJhZGl1czogNCxcbiAgICBmb250RmFtaWx5OiBtb25vID8gXCInSmV0QnJhaW5zIE1vbm8nLCBtb25vc3BhY2VcIiA6IFwiJ05vdG8gU2FucyBKUCcsICdNZWlyeW8gVUknLCBzYW5zLXNlcmlmXCIsXG4gICAgZm9udFNpemU6IDE0LCBiYWNrZ3JvdW5kOiBQQVBFUiwgY29sb3I6IElOSyxcbiAgICBvdXRsaW5lOiAnbm9uZScsXG4gICAgdHJhbnNpdGlvbjogJ2JvcmRlci1jb2xvciAwLjE1cycsXG4gIH07XG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDMsIHdpZHRoLCAuLi5zdHlsZSB9fT5cbiAgICAgIHtsYWJlbCAmJiA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMywgY29sb3I6IElOS19TT0ZUIH19PntsYWJlbH08L2Rpdj59XG4gICAgICA8aW5wdXRcbiAgICAgICAgdHlwZT17dHlwZX1cbiAgICAgICAgZGVmYXVsdFZhbHVlPXtkZWZhdWx0VmFsdWV9XG4gICAgICAgIHZhbHVlPXt2YWx1ZX1cbiAgICAgICAgbWluPXttaW59IG1heD17bWF4fSBzdGVwPXtzdGVwfVxuICAgICAgICBvbkNoYW5nZT17b25DaGFuZ2UgPyBlID0+IG9uQ2hhbmdlKGUudGFyZ2V0LnZhbHVlKSA6IHVuZGVmaW5lZH1cbiAgICAgICAgcGxhY2Vob2xkZXI9e3BsYWNlaG9sZGVyfVxuICAgICAgICByZXF1aXJlZD17cmVxdWlyZWR9XG4gICAgICAgIHN0eWxlPXtpbnB1dFN0eWxlfVxuICAgICAgLz5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIFJvdyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIFJvdyh7IGNlbGxzLCBoZWFkZXIsIHN0eWxlID0ge30gfSkge1xuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgIGRpc3BsYXk6ICdncmlkJyxcbiAgICAgIGdyaWRUZW1wbGF0ZUNvbHVtbnM6IGNlbGxzLm1hcChjID0+IGNbMV0gfHwgJzFmcicpLmpvaW4oJyAnKSxcbiAgICAgIGJvcmRlckJvdHRvbTogYDFweCAke2hlYWRlciA/ICdzb2xpZCcgOiAnZGFzaGVkJ30gJHtoZWFkZXIgPyBJTktfU09GVCA6IEhBVENIfWAsXG4gICAgICBwYWRkaW5nOiAnNnB4IDhweCcsXG4gICAgICBmb250U2l6ZTogMTQsXG4gICAgICBmb250V2VpZ2h0OiBoZWFkZXIgPyA2MDAgOiA0MDAsXG4gICAgICBhbGlnbkl0ZW1zOiAnY2VudGVyJywgIC8vIOOCu+ODq+OBrue4puS9jee9ruOCkuOBneOCjeOBiOOCi++8iOODnOOCv+ODs+ODu1BpbGwg44Go5paH5a2X44Gu44Ga44KM6Ziy5q2i77yJXG4gICAgICAuLi5zdHlsZSxcbiAgICB9fT5cbiAgICAgIHtjZWxscy5tYXAoKGMsIGkpID0+IChcbiAgICAgICAgPGRpdiBrZXk9e2l9IHN0eWxlPXt7IGZvbnRGYW1pbHk6IGNbMl0gPT09ICdtb25vJyA/IFwiJ0pldEJyYWlucyBNb25vJywgbW9ub3NwYWNlXCIgOiAnaW5oZXJpdCcgfX0+XG4gICAgICAgICAge2NbMF19XG4gICAgICAgIDwvZGl2PlxuICAgICAgKSl9XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOKUgOKUgCBTcXVpZyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIFNxdWlnKHsgd2lkdGggPSAnMTAwJScsIHN0eWxlID0ge30gfSkge1xuICByZXR1cm4gKFxuICAgIDxzdmcgd2lkdGg9e3dpZHRofSBoZWlnaHQ9XCIxMFwiIHZpZXdCb3g9XCIwIDAgMTAwIDEwXCIgcHJlc2VydmVBc3BlY3RSYXRpbz1cIm5vbmVcIlxuICAgICAgICAgc3R5bGU9e3sgZGlzcGxheTogJ2Jsb2NrJywgLi4uc3R5bGUgfX0+XG4gICAgICA8cGF0aCBkPVwiTSAwIDUgUSA1IDAgMTAgNSBUIDIwIDUgVCAzMCA1IFQgNDAgNSBUIDUwIDUgVCA2MCA1IFQgNzAgNSBUIDgwIDUgVCA5MCA1IFQgMTAwIDVcIlxuICAgICAgICAgICAgZmlsbD1cIm5vbmVcIiBzdHJva2U9e0lOS19TT0ZUfSBzdHJva2VXaWR0aD1cIjEuMlwiIC8+XG4gICAgPC9zdmc+XG4gICk7XG59XG5cbi8vIOKUgOKUgCBIYXRjaCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIEhhdGNoKHsgd2lkdGgsIGhlaWdodCwgc3R5bGUgPSB7fSwgbGFiZWwgfSkge1xuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3sgcG9zaXRpb246ICdyZWxhdGl2ZScsIHdpZHRoLCBoZWlnaHQsIC4uLnN0eWxlIH19PlxuICAgICAgPHN2ZyB3aWR0aD1cIjEwMCVcIiBoZWlnaHQ9XCIxMDAlXCIgc3R5bGU9e3sgcG9zaXRpb246ICdhYnNvbHV0ZScsIGluc2V0OiAwIH19PlxuICAgICAgICA8ZGVmcz5cbiAgICAgICAgICA8cGF0dGVybiBpZD1cImg0NVwiIHdpZHRoPVwiOFwiIGhlaWdodD1cIjhcIiBwYXR0ZXJuVW5pdHM9XCJ1c2VyU3BhY2VPblVzZVwiIHBhdHRlcm5UcmFuc2Zvcm09XCJyb3RhdGUoNDUpXCI+XG4gICAgICAgICAgICA8bGluZSB4MT1cIjBcIiB5MT1cIjBcIiB4Mj1cIjBcIiB5Mj1cIjhcIiBzdHJva2U9e0hBVENIfSBzdHJva2VXaWR0aD1cIjFcIiAvPlxuICAgICAgICAgIDwvcGF0dGVybj5cbiAgICAgICAgPC9kZWZzPlxuICAgICAgICA8cmVjdCB3aWR0aD1cIjEwMCVcIiBoZWlnaHQ9XCIxMDAlXCIgZmlsbD1cInVybCgjaDQ1KVwiIC8+XG4gICAgICAgIDxyZWN0IHdpZHRoPVwiMTAwJVwiIGhlaWdodD1cIjEwMCVcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT17SU5LfSBzdHJva2VXaWR0aD1cIjEuNFwiIHN0cm9rZURhc2hhcnJheT1cIjMgMlwiIC8+XG4gICAgICA8L3N2Zz5cbiAgICAgIHtsYWJlbCAmJiAoXG4gICAgICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgICAgICBwb3NpdGlvbjogJ2Fic29sdXRlJywgaW5zZXQ6IDAsIGRpc3BsYXk6ICdmbGV4JyxcbiAgICAgICAgICBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLFxuICAgICAgICAgIGZvbnRTaXplOiAxMywgY29sb3I6IElOS19TT0ZULCBmb250RmFtaWx5OiAnbW9ub3NwYWNlJyxcbiAgICAgICAgICB0ZXh0QWxpZ246ICdjZW50ZXInLCBwYWRkaW5nOiA4LFxuICAgICAgICB9fT57bGFiZWx9PC9kaXY+XG4gICAgICApfVxuICAgIDwvZGl2PlxuICApO1xufVxuXG4vLyDilIDilIAgU3BlZWRHcmFwaCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIFNwZWVkR3JhcGgoeyB3aWR0aCA9IDYwMCwgaGVpZ2h0ID0gMjIwLCByZWZQdHMsIGFjdFB0cywgc3R5bGUgPSB7fSB9KSB7XG4gIGNvbnN0IFcgPSA2MDAsIEggPSAyMjA7XG4gIGNvbnN0IHBhZEwgPSAzOCwgcGFkUiA9IDEyLCBwYWRUID0gMTQsIHBhZEIgPSAyNDtcbiAgY29uc3QgcHcgPSBXIC0gcGFkTCAtIHBhZFIsIHBoID0gSCAtIHBhZFQgLSBwYWRCO1xuXG4gIGNvbnN0IHJlZiA9IHJlZlB0cyB8fCAoKCkgPT4ge1xuICAgIGNvbnN0IHB0cyA9IFtdO1xuICAgIGNvbnN0IE4gPSAxMjA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gTjsgaSsrKSB7XG4gICAgICBjb25zdCB0ID0gaSAvIE47XG4gICAgICBjb25zdCB2ID0gNjAgKyA1MCAqIE1hdGguc2luKHQgKiBNYXRoLlBJICogMy4yKSAqICgwLjUgKyAwLjUgKiBNYXRoLnNpbih0ICogTWF0aC5QSSAqIDEuMykpICtcbiAgICAgICAgICAgICAgICAxNSAqIE1hdGguc2luKHQgKiBNYXRoLlBJICogNyk7XG4gICAgICBwdHMucHVzaChNYXRoLm1heCgwLCBNYXRoLm1pbigxMjAsIHYgKyAzMCkpKTtcbiAgICB9XG4gICAgcmV0dXJuIHB0cztcbiAgfSkoKTtcblxuICBjb25zdCBhY3QgPSBhY3RQdHMgfHwgcmVmLm1hcCgodiwgaSkgPT4ge1xuICAgIGNvbnN0IGxhZyA9IGkgPiAwID8gcmVmW2kgLSAxXSA6IHY7XG4gICAgcmV0dXJuIHYgKiAwLjcgKyBsYWcgKiAwLjMgKyBNYXRoLnNpbihpICogMC43KSAqIDEuNjtcbiAgfSk7XG5cbiAgY29uc3QgTiA9IHJlZi5sZW5ndGggLSAxO1xuICBjb25zdCB4QXQgPSAoaSkgPT4gcGFkTCArIChpIC8gTikgKiBwdztcbiAgY29uc3QgeUF0ID0gKHYpID0+IHBhZFQgKyAoMSAtIHYgLyAxMzApICogcGg7XG5cbiAgY29uc3QgcmVmUGF0aCA9IHJlZi5tYXAoKHYsIGkpID0+IGAke2kgPT09IDAgPyAnTScgOiAnTCd9JHt4QXQoaSkudG9GaXhlZCgxKX0sJHt5QXQodikudG9GaXhlZCgxKX1gKS5qb2luKCcgJyk7XG4gIGNvbnN0IGFjdFBhdGggPSBhY3QubWFwKCh2LCBpKSA9PiBgJHtpID09PSAwID8gJ00nIDogJ0wnfSR7eEF0KGkpLnRvRml4ZWQoMSl9LCR7eUF0KHYpLnRvRml4ZWQoMSl9YCkuam9pbignICcpO1xuXG4gIHJldHVybiAoXG4gICAgPHN2ZyB2aWV3Qm94PXtgMCAwICR7V30gJHtIfWB9IHdpZHRoPXt3aWR0aH0gaGVpZ2h0PXtoZWlnaHR9XG4gICAgICAgICBzdHlsZT17eyAuLi5zdHlsZSwgZGlzcGxheTogJ2Jsb2NrJyB9fT5cbiAgICAgIDxyZWN0IHg9e3BhZEx9IHk9e3BhZFR9IHdpZHRoPXtwd30gaGVpZ2h0PXtwaH0gZmlsbD1cIm5vbmVcIiBzdHJva2U9e0hBVENIfSBzdHJva2VXaWR0aD1cIjEuMlwiIC8+XG4gICAgICB7WzAsIDQwLCA4MCwgMTIwXS5tYXAodiA9PiAoXG4gICAgICAgIDxnIGtleT17dn0+XG4gICAgICAgICAgPGxpbmUgeDE9e3BhZEwgLSA0fSB5MT17eUF0KHYpfSB4Mj17cGFkTH0geTI9e3lBdCh2KX0gc3Ryb2tlPXtJTktfU09GVH0gc3Ryb2tlV2lkdGg9XCIxXCIgLz5cbiAgICAgICAgICA8dGV4dCB4PXtwYWRMIC0gNn0geT17eUF0KHYpICsgNH0gZm9udFNpemU9XCIxMlwiIHRleHRBbmNob3I9XCJlbmRcIiBmb250RmFtaWx5PVwiaW5oZXJpdFwiIGZpbGw9e0lOS30+e3Z9PC90ZXh0PlxuICAgICAgICAgIDxsaW5lIHgxPXtwYWRMfSB5MT17eUF0KHYpfSB4Mj17cGFkTCArIHB3fSB5Mj17eUF0KHYpfSBzdHJva2U9e0hBVENIfSBzdHJva2VXaWR0aD1cIjAuN1wiIHN0cm9rZURhc2hhcnJheT1cIjIgM1wiIC8+XG4gICAgICAgIDwvZz5cbiAgICAgICkpfVxuICAgICAgPHRleHQgeD17cGFkTCArIHB3IC8gMn0geT17SCAtIDZ9IGZvbnRTaXplPVwiMTFcIiB0ZXh0QW5jaG9yPVwibWlkZGxlXCIgZm9udEZhbWlseT1cImluaGVyaXRcIiBmaWxsPXtJTktfU09GVH0+dGltZSBbc10g4oaSPC90ZXh0PlxuICAgICAgPHRleHQgeD17Nn0geT17cGFkVCAtIDJ9IGZvbnRTaXplPVwiMTFcIiBmb250RmFtaWx5PVwiaW5oZXJpdFwiIGZpbGw9e0lOS19TT0ZUfT5rbS9oPC90ZXh0PlxuICAgICAgPHBhdGggZD17cmVmUGF0aH0gZmlsbD1cIm5vbmVcIiBzdHJva2U9e0lOS19TT0ZUfSBzdHJva2VXaWR0aD1cIjEuNVwiIHN0cm9rZURhc2hhcnJheT1cIjQgM1wiIC8+XG4gICAgICA8cGF0aCBkPXthY3RQYXRofSBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiNjODkyMmFcIiBzdHJva2VXaWR0aD1cIjIuMlwiIC8+XG4gICAgICA8ZyB0cmFuc2Zvcm09e2B0cmFuc2xhdGUoJHtwYWRMICsgMTB9LCAke3BhZFQgKyA4fSlgfT5cbiAgICAgICAgPGxpbmUgeDE9XCIwXCIgeTE9XCI2XCIgeDI9XCIyMlwiIHkyPVwiNlwiIHN0cm9rZT17SU5LX1NPRlR9IHN0cm9rZVdpZHRoPVwiMS41XCIgc3Ryb2tlRGFzaGFycmF5PVwiNCAzXCIgLz5cbiAgICAgICAgPHRleHQgeD1cIjI4XCIgeT1cIjEwXCIgZm9udFNpemU9XCIxMlwiIGZvbnRGYW1pbHk9XCJpbmhlcml0XCIgZmlsbD17SU5LfT7ln7rmupY8L3RleHQ+XG4gICAgICAgIDxsaW5lIHgxPVwiNjhcIiB5MT1cIjZcIiB4Mj1cIjkwXCIgeTI9XCI2XCIgc3Ryb2tlPVwiI2M4OTIyYVwiIHN0cm9rZVdpZHRoPVwiMi4yXCIgLz5cbiAgICAgICAgPHRleHQgeD1cIjk2XCIgeT1cIjEwXCIgZm9udFNpemU9XCIxMlwiIGZvbnRGYW1pbHk9XCJpbmhlcml0XCIgZmlsbD17SU5LfT7lrp/muKw8L3RleHQ+XG4gICAgICA8L2c+XG4gICAgPC9zdmc+XG4gICk7XG59XG5cbi8vIOKUgOKUgCBQZWRhbEdhdWdlIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuZnVuY3Rpb24gUGVkYWxHYXVnZSh7IGxhYmVsLCB2YWx1ZSA9IDAsIG1heCA9IDEwMCwgd2lkdGggPSA2MCwgaGVpZ2h0ID0gMTgwLCBjb2xvciA9IElOSyB9KSB7XG4gIGNvbnN0IHBjdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHZhbHVlIC8gbWF4KSk7XG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiA2IH19PlxuICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTQsIGNvbG9yOiBJTktfU09GVCB9fT57bGFiZWx9PC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPXt7IHdpZHRoLCBoZWlnaHQsIGJvcmRlcjogYDFweCBzb2xpZCAke0hBVENIfWAsIHBvc2l0aW9uOiAncmVsYXRpdmUnLCBiYWNrZ3JvdW5kOiBQQVBFUiB9fT5cbiAgICAgICAgPGRpdiBzdHlsZT17e1xuICAgICAgICAgIHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBib3R0b206IDAsIGxlZnQ6IDAsIHJpZ2h0OiAwLFxuICAgICAgICAgIGhlaWdodDogYCR7cGN0ICogMTAwfSVgLCBiYWNrZ3JvdW5kOiBjb2xvciwgb3BhY2l0eTogMC45LFxuICAgICAgICB9fSAvPlxuICAgICAgICB7WzI1LCA1MCwgNzVdLm1hcCh0ID0+IChcbiAgICAgICAgICA8ZGl2IGtleT17dH0gc3R5bGU9e3tcbiAgICAgICAgICAgIHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBsZWZ0OiAtNCwgcmlnaHQ6IC00LFxuICAgICAgICAgICAgYm90dG9tOiBgJHt0fSVgLCBoZWlnaHQ6IDAsXG4gICAgICAgICAgICBib3JkZXJUb3A6IGAxcHggZGFzaGVkICR7SEFUQ0h9YCxcbiAgICAgICAgICB9fSAvPlxuICAgICAgICApKX1cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTcsIGZvbnRXZWlnaHQ6IDcwMCwgZm9udEZhbWlseTogJ2luaGVyaXQnIH19PlxuICAgICAgICB7dmFsdWUudG9GaXhlZCgxKX08c3BhbiBzdHlsZT17eyBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCB9fT4gJTwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufVxuXG4vLyDilIDilIAgQmlnU3BlZWQg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5mdW5jdGlvbiBCaWdTcGVlZCh7IHZhbHVlID0gMCwgcmVmU3BlZWQgPSBudWxsLCBzaXplID0gMjIwLCBzaG93UmVmID0gbnVsbCB9KSB7XG4gIC8vIHNob3dSZWYg44KS55yB55Wl44GX44Gf5aC05ZCI44Gv5b6T5p2l6YCa44KKIHJlZlNwZWVkIOOBruacieeEoeOBp+WIpOWumuOAglxuICAvLyDmmI7npLrnmoTjgasgdHJ1ZSDjgpLmuKHjgZnjgajjgIFyZWZTcGVlZCDjgYzmnKrnorrlrprjgafjgoLooYzjgpLnorrkv53jgZfmnqDjga7pq5jjgZXjgpLlm7rlrprjgZnjgovjgIJcbiAgY29uc3QgcmVuZGVyUmVmID0gc2hvd1JlZiA9PT0gbnVsbCA/IHJlZlNwZWVkICE9PSBudWxsIDogc2hvd1JlZjtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IHdpZHRoOiBzaXplLCB0ZXh0QWxpZ246ICdjZW50ZXInLCBwYWRkaW5nOiAnOHB4IDAnIH19PlxuICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTQsIGNvbG9yOiBJTktfU09GVCwgbGV0dGVyU3BhY2luZzogMSB9fT7lrp/ou4rpgJ88L2Rpdj5cbiAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IHNpemUgKiAwLjQyLCBmb250V2VpZ2h0OiA3MDAsIGxpbmVIZWlnaHQ6IDEsIGZvbnRGYW1pbHk6ICdpbmhlcml0JyB9fT5cbiAgICAgICAgeyh0eXBlb2YgdmFsdWUgPT09ICdudW1iZXInID8gdmFsdWUgOiAwKS50b0ZpeGVkKDEpfVxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxNCwgY29sb3I6IElOS19TT0ZULCBtYXJnaW5Ub3A6IC0yLCBsZXR0ZXJTcGFjaW5nOiAnMC4wNGVtJyB9fT5rbS9oPC9kaXY+XG4gICAgICB7cmVuZGVyUmVmICYmIChcbiAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTIsIGNvbG9yOiBJTktfU09GVCwgbWFyZ2luVG9wOiA2LCBmb250RmFtaWx5OiAnaW5oZXJpdCcsIHdoaXRlU3BhY2U6ICdub3dyYXAnIH19PlxuICAgICAgICAgIHtyZWZTcGVlZCAhPT0gbnVsbFxuICAgICAgICAgICAgPyBg5Z+65rqWICR7cmVmU3BlZWQudG9GaXhlZCgxKX0gLyDlgY/lt64gJHsodmFsdWUgLSByZWZTcGVlZCkudG9GaXhlZCgyKX1gXG4gICAgICAgICAgICA6ICfln7rmupYg4oCUIC8g5YGP5beuIOKAlCd9XG4gICAgICAgIDwvZGl2PlxuICAgICAgKX1cbiAgICA8L2Rpdj5cbiAgKTtcbn1cblxuLy8g4pSA4pSAIFRpbWVQcm9ncmVzcyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIFRpbWVQcm9ncmVzcyh7IGVsYXBzZWQgPSAzODAsIHRvdGFsID0gMTgwMCwgc3R5bGUgPSB7fSB9KSB7XG4gIGNvbnN0IHBjdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIGVsYXBzZWQgLyB0b3RhbCkpO1xuICBjb25zdCBmbXQgPSAocykgPT4ge1xuICAgIGNvbnN0IG0gPSBNYXRoLmZsb29yKHMgLyA2MCksIHNzID0gTWF0aC5mbG9vcihzICUgNjApO1xuICAgIHJldHVybiBgJHttfToke1N0cmluZyhzcykucGFkU3RhcnQoMiwgJzAnKX1gO1xuICB9O1xuICByZXR1cm4gKFxuICAgIDxkaXYgc3R5bGU9e3N0eWxlfT5cbiAgICAgIDxkaXYgc3R5bGU9e3tcbiAgICAgICAgZGlzcGxheTogJ2ZsZXgnLCBqdXN0aWZ5Q29udGVudDogJ3NwYWNlLWJldHdlZW4nLFxuICAgICAgICBmb250U2l6ZTogMTMsIGNvbG9yOiBJTktfU09GVCwgbWFyZ2luQm90dG9tOiA0LCBmb250RmFtaWx5OiAnaW5oZXJpdCcsXG4gICAgICB9fT5cbiAgICAgICAgPHNwYW4+57WM6YGOIHtmbXQoZWxhcHNlZCl9PC9zcGFuPlxuICAgICAgICA8c3Bhbj57TWF0aC5yb3VuZChwY3QgKiAxMDApfSU8L3NwYW4+XG4gICAgICAgIDxzcGFuPuaui+OCiiB7Zm10KHRvdGFsIC0gZWxhcHNlZCl9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPXt7IGhlaWdodDogMTAsIGJvcmRlcjogYDFweCBzb2xpZCAke0hBVENIfWAsIHBvc2l0aW9uOiAncmVsYXRpdmUnLCBiYWNrZ3JvdW5kOiBQQVBFUiwgYm9yZGVyUmFkaXVzOiAyIH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICAgICAgcG9zaXRpb246ICdhYnNvbHV0ZScsIGxlZnQ6IDAsIHRvcDogMCwgYm90dG9tOiAwLFxuICAgICAgICAgIHdpZHRoOiBgJHtwY3QgKiAxMDB9JWAsIGJhY2tncm91bmQ6ICcjYzg5MjJhJywgb3BhY2l0eTogMC44LFxuICAgICAgICB9fSAvPlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOKUgOKUgCBFbWVyZ2VuY3lCdG4g4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5mdW5jdGlvbiBFbWVyZ2VuY3lCdG4oeyBzaXplID0gMTMwLCBzdHlsZSA9IHt9IH0pIHtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICB3aWR0aDogc2l6ZSwgaGVpZ2h0OiBzaXplLCBib3JkZXJSYWRpdXM6ICc1MCUnLFxuICAgICAgYm9yZGVyOiBgM3B4IHNvbGlkICNiMDQwNDBgLFxuICAgICAgYmFja2dyb3VuZDogJ3JhZGlhbC1ncmFkaWVudChjaXJjbGUgYXQgMzUlIDMwJSwgIzRhMTgxOCAwJSwgI2MwNDA0MCA4MCUpJyxcbiAgICAgIGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJyxcbiAgICAgIHRleHRBbGlnbjogJ2NlbnRlcicsIGNvbG9yOiAnI2YwZTBlMCcsXG4gICAgICBmb250V2VpZ2h0OiA4MDAsIGZvbnRTaXplOiBzaXplICogMC4xMyxcbiAgICAgIGxldHRlclNwYWNpbmc6IDEsXG4gICAgICBib3hTaGFkb3c6ICcwIDRweCAxMnB4IHJnYmEoMTc2LDY0LDY0LDAuMzUpLCBpbnNldCAwIC04cHggMTJweCByZ2JhKDAsMCwwLDAuMzUpJyxcbiAgICAgIHRyYW5zZm9ybTogJ3JvdGF0ZSgtMWRlZyknLFxuICAgICAgLi4uc3R5bGUsXG4gICAgfX0+6Z2e5bi45YGc5q2iPGJyIC8+U1RPUDwvZGl2PlxuICApO1xufVxuXG4vLyDilIDilIAgQ29uZmlybVN0b3BQb3B1cCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIENvbmZpcm1TdG9wUG9wdXAoeyBtZXNzYWdlID0gJ+WBnOatouOBl+OBvuOBmeOBi++8nycsIG9uWWVzLCBvbk5vIH0pIHtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICBwb3NpdGlvbjogJ2Fic29sdXRlJywgaW5zZXQ6IDAsIHpJbmRleDogOTk4LFxuICAgICAgYmFja2dyb3VuZDogJ3JnYmEoMzAsMjAsMjAsMC40NSknLFxuICAgICAgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLFxuICAgIH19PlxuICAgICAgPGRpdiBzdHlsZT17e1xuICAgICAgICBiYWNrZ3JvdW5kOiBQQVBFUiwgYm9yZGVyOiBgMnB4IHNvbGlkICR7SU5LfWAsXG4gICAgICAgIGJvcmRlclJhZGl1czogOCwgcGFkZGluZzogJzMycHggNDRweCcsXG4gICAgICAgIHRleHRBbGlnbjogJ2NlbnRlcicsIGJveFNoYWRvdzogJzRweCA0cHggMCByZ2JhKDAsMCwwLDAuMiknLFxuICAgICAgICB0cmFuc2Zvcm06ICdyb3RhdGUoLTAuM2RlZyknLCBtaW5XaWR0aDogMzIwLFxuICAgICAgICBmb250RmFtaWx5OiBcIidNZWlyeW8gVUknLCAnTWVpcnlvJywgJ1l1IEdvdGhpYyBVSScsIHNhbnMtc2VyaWZcIixcbiAgICAgIH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAyNCwgZm9udFdlaWdodDogNzAwLCBtYXJnaW5Cb3R0b206IDI0LCBjb2xvcjogSU5LIH19PnttZXNzYWdlfTwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxNiwganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInIH19PlxuICAgICAgICAgIDxkaXYgb25DbGljaz17b25ZZXN9IHN0eWxlPXt7XG4gICAgICAgICAgICBkaXNwbGF5OiAnaW5saW5lLWZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLFxuICAgICAgICAgICAgYm9yZGVyOiAnMnB4IHNvbGlkICM5NDMwMzAnLCBib3JkZXJSYWRpdXM6IDYsIHBhZGRpbmc6ICcxMHB4IDMycHgnLFxuICAgICAgICAgICAgYmFja2dyb3VuZDogJyMyYTEyMTInLCBjb2xvcjogJyNlMDUwNTAnLFxuICAgICAgICAgICAgZm9udFdlaWdodDogNzAwLCBmb250U2l6ZTogMTgsIGZvbnRGYW1pbHk6ICdpbmhlcml0JywgY3Vyc29yOiAncG9pbnRlcicsXG4gICAgICAgICAgICBib3hTaGFkb3c6ICcycHggMnB4IDAgcmdiYSgwLDAsMCwwLjQpJyxcbiAgICAgICAgICB9fT7jga/jgYQ8L2Rpdj5cbiAgICAgICAgICA8ZGl2IG9uQ2xpY2s9e29uTm99IHN0eWxlPXt7XG4gICAgICAgICAgICBkaXNwbGF5OiAnaW5saW5lLWZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLFxuICAgICAgICAgICAgYm9yZGVyOiBgMnB4IHNvbGlkICR7SU5LfWAsIGJvcmRlclJhZGl1czogNiwgcGFkZGluZzogJzEwcHggMzJweCcsXG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiBQQVBFUiwgY29sb3I6IElOSyxcbiAgICAgICAgICAgIGZvbnRXZWlnaHQ6IDcwMCwgZm9udFNpemU6IDE4LCBmb250RmFtaWx5OiAnaW5oZXJpdCcsIGN1cnNvcjogJ3BvaW50ZXInLFxuICAgICAgICAgICAgYm94U2hhZG93OiAnMnB4IDJweCAwIHJnYmEoMCwwLDAsMC40KScsXG4gICAgICAgICAgfX0+44GE44GE44GIPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOKUgOKUgCBWYWxpZGF0aW9uUG9wdXAg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5mdW5jdGlvbiBWYWxpZGF0aW9uUG9wdXAoeyBtZXNzYWdlLCBhY3Rpb25MYWJlbCA9ICdPSycsIG9uQWN0aW9uIH0pIHtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7XG4gICAgICBwb3NpdGlvbjogJ2Fic29sdXRlJywgaW5zZXQ6IDAsIHpJbmRleDogOTk3LFxuICAgICAgYmFja2dyb3VuZDogJ3JnYmEoMzAsMjAsMTAsMC40NSknLFxuICAgICAgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLFxuICAgIH19PlxuICAgICAgPGRpdiBzdHlsZT17e1xuICAgICAgICBiYWNrZ3JvdW5kOiBQQVBFUiwgYm9yZGVyOiBgMnB4IHNvbGlkICR7SU5LfWAsXG4gICAgICAgIGJvcmRlclJhZGl1czogOCwgcGFkZGluZzogJzMycHggNDRweCcsXG4gICAgICAgIHRleHRBbGlnbjogJ2NlbnRlcicsIGJveFNoYWRvdzogJzRweCA0cHggMCByZ2JhKDAsMCwwLDAuMiknLFxuICAgICAgICB0cmFuc2Zvcm06ICdyb3RhdGUoLTAuM2RlZyknLCBtaW5XaWR0aDogMzQwLFxuICAgICAgICBmb250RmFtaWx5OiBcIidNZWlyeW8gVUknLCAnTWVpcnlvJywgJ1l1IEdvdGhpYyBVSScsIHNhbnMtc2VyaWZcIixcbiAgICAgIH19PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiA0MCwgbWFyZ2luQm90dG9tOiAxMiwgY29sb3I6ICcjZDRhODQ0JyB9fT7imqA8L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMjIsIGZvbnRXZWlnaHQ6IDcwMCwgbWFyZ2luQm90dG9tOiAyNCwgY29sb3I6IElOSyB9fT57bWVzc2FnZX08L2Rpdj5cbiAgICAgICAgPGRpdiBvbkNsaWNrPXtvbkFjdGlvbn0gc3R5bGU9e3tcbiAgICAgICAgICBkaXNwbGF5OiAnaW5saW5lLWZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdjZW50ZXInLFxuICAgICAgICAgIGJvcmRlcjogYDJweCBzb2xpZCAke0lOS31gLCBib3JkZXJSYWRpdXM6IDYsIHBhZGRpbmc6ICcxMHB4IDMycHgnLFxuICAgICAgICAgIGJhY2tncm91bmQ6IFBBUEVSLCBjb2xvcjogSU5LLFxuICAgICAgICAgIGZvbnRXZWlnaHQ6IDcwMCwgZm9udFNpemU6IDE4LCBmb250RmFtaWx5OiAnaW5oZXJpdCcsIGN1cnNvcjogJ3BvaW50ZXInLFxuICAgICAgICAgIGJveFNoYWRvdzogJzJweCAycHggMCByZ2JhKDAsMCwwLDAuMTIpJyxcbiAgICAgICAgfX0+e2FjdGlvbkxhYmVsfTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbi8vIOKUgOKUgCBSb3dBY3Rpb25zIOKAlCDkuIDopqfooYzjga7mk43kvZzjg5zjgr/jg7PlhbHpgJrjgrPjg7Pjg53jg7zjg43jg7Pjg4gg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4vLyBvblNlbGVjdCwgb25FZGl0LCBvbkNvcHksIG9uRGVsZXRlOiBoYW5kbGVyIOmWouaVsO+8iG51bGwv5pyq5oyH5a6a44Gu44Oc44K/44Oz44Gv54Gw6Imy44Gu5oq844Gb44Gq44GE6KGo56S677yJXG4vLyBpc0FjdGl2ZTog6YG45oqe5Lit44GL44Gp44GG44GLICh0cnVlIOOBruOBqOOBjeOAjOmBuOaKnuOAjeODnOOCv+ODs+OCkiBwcmltYXJ5IOOCueOCv+OCpOODq+OBqylcbmZ1bmN0aW9uIFJvd0FjdGlvbnMoeyBvblNlbGVjdCwgaXNBY3RpdmUsIG9uRWRpdCwgb25Db3B5LCBvbkRlbGV0ZSB9KSB7XG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KCdkaXYnLCB7IHN0eWxlOiB7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA2IH0gfSxcbiAgICBSZWFjdC5jcmVhdGVFbGVtZW50KEJ0biwgeyBwcmltYXJ5OiBpc0FjdGl2ZSwgb25DbGljazogb25TZWxlY3QgfSwgJ+mBuOaKnicpLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoQnRuLCB7IG9uQ2xpY2s6IG9uRWRpdCwgZGlzYWJsZWQ6ICFvbkVkaXQgfSwgJ+e3qOmbhicpLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoQnRuLCB7IG9uQ2xpY2s6IG9uQ29weSwgZGlzYWJsZWQ6ICFvbkNvcHkgfSwgJ+OCs+ODlOODvCcpLFxuICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoQnRuLCB7IGRhbmdlcjogdHJ1ZSwgb25DbGljazogb25EZWxldGUsIGRpc2FibGVkOiAhb25EZWxldGUgfSwgJ+WJiumZpCcpLFxuICApO1xufVxuXG4vLyDilIDilIAgRXhwb3J0IOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuT2JqZWN0LmFzc2lnbih3aW5kb3csIHtcbiAgSU5LLCBJTktfU09GVCwgSU5LX01VVEUsIFBBUEVSLCBQQVBFUl8yLCBIQVRDSCwgU1RBVEVfVElOVCwgTkFWLFxuICBGcmFtZSwgQm94LCBCdG4sIFBpbGwsIE5vdGUsIEgyLCBJbnB1dCwgUm93LCBTcXVpZywgSGF0Y2gsXG4gIFJvd0FjdGlvbnMsXG4gIFNwZWVkR3JhcGgsIFBlZGFsR2F1Z2UsIEJpZ1NwZWVkLCBUaW1lUHJvZ3Jlc3MsIEVtZXJnZW5jeUJ0bixcbiAgRW1lcmdlbmN5T3ZlcmxheSwgQ29uZmlybVN0b3BQb3B1cCwgVmFsaWRhdGlvblBvcHVwLCBTdGF0ZUJhZGdlLCBVcHNJbmRpY2F0b3IsIFRvcEJhciwgU2lkZWJhcixcbn0pO1xuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUNBOztBQUVBLElBQU1BLEdBQUcsR0FBUyxTQUFTO0FBQzNCLElBQU1DLFFBQVEsR0FBSSxTQUFTO0FBQzNCLElBQU1DLFFBQVEsR0FBSSxTQUFTO0FBQzNCLElBQU1DLEtBQUssR0FBTyxTQUFTO0FBQzNCLElBQU1DLE9BQU8sR0FBSyxTQUFTO0FBQzNCLElBQU1DLEtBQUssR0FBTyxTQUFTO0FBRTNCLElBQU1DLFVBQVUsR0FBRztFQUNqQkMsT0FBTyxFQUFPO0lBQUVDLE1BQU0sRUFBRSxTQUFTO0lBQUVDLElBQUksRUFBRSxTQUFTO0lBQUVDLElBQUksRUFBRTtFQUFVLENBQUM7RUFDckVDLE9BQU8sRUFBTztJQUFFSCxNQUFNLEVBQUUsU0FBUztJQUFFQyxJQUFJLEVBQUUsU0FBUztJQUFFQyxJQUFJLEVBQUU7RUFBVSxDQUFDO0VBQ3JFRSxLQUFLLEVBQVM7SUFBRUosTUFBTSxFQUFFLFNBQVM7SUFBRUMsSUFBSSxFQUFFLFNBQVM7SUFBRUMsSUFBSSxFQUFFO0VBQVUsQ0FBQztFQUNyRUcsWUFBWSxFQUFFO0lBQUVMLE1BQU0sRUFBRSxTQUFTO0lBQUVDLElBQUksRUFBRSxTQUFTO0lBQUVDLElBQUksRUFBRTtFQUFVLENBQUM7RUFDckVJLEtBQUssRUFBUztJQUFFTixNQUFNLEVBQUUsU0FBUztJQUFFQyxJQUFJLEVBQUUsU0FBUztJQUFFQyxJQUFJLEVBQUU7RUFBVSxDQUFDO0VBQ3JFSyxPQUFPLEVBQU87SUFBRVAsTUFBTSxFQUFFLFNBQVM7SUFBRUMsSUFBSSxFQUFFLFNBQVM7SUFBRUMsSUFBSSxFQUFFO0VBQVUsQ0FBQztFQUNyRU0sTUFBTSxFQUFRO0lBQUVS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
