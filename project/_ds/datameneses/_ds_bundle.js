/* @ds-bundle: {"format":4,"namespace":"GradientDesignSystem_bc2652","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"NavButton","sourcePath":"components/buttons/NavButton.jsx"},{"name":"TabPill","sourcePath":"components/buttons/TabPill.jsx"},{"name":"DataTable","sourcePath":"components/data/DataTable.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"Modal","sourcePath":"components/feedback/Modal.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Icon","sourcePath":"components/icons/Icon.jsx"},{"name":"Band","sourcePath":"components/marketing/Band.jsx"},{"name":"Banner","sourcePath":"components/marketing/Banner.jsx"},{"name":"HeroBand","sourcePath":"components/marketing/HeroBand.jsx"},{"name":"InlineLink","sourcePath":"components/marketing/InlineLink.jsx"},{"name":"LogoStrip","sourcePath":"components/marketing/LogoStrip.jsx"},{"name":"MeshGradient","sourcePath":"components/marketing/MeshGradient.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"NavLink","sourcePath":"components/navigation/NavLink.jsx"},{"name":"SidebarRow","sourcePath":"components/navigation/SidebarRow.jsx"},{"name":"Wordmark","sourcePath":"components/navigation/Wordmark.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"CodeBlock","sourcePath":"components/surfaces/CodeBlock.jsx"},{"name":"PricingCard","sourcePath":"components/surfaces/PricingCard.jsx"},{"name":"TemplateCard","sourcePath":"components/surfaces/TemplateCard.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"aab8ba84d447","components/buttons/IconButton.jsx":"0c20f58b78bf","components/buttons/NavButton.jsx":"add149806270","components/buttons/TabPill.jsx":"882a2b1018b5","components/data/DataTable.jsx":"ecd3faffa233","components/feedback/Badge.jsx":"7e29a059d793","components/feedback/EmptyState.jsx":"30d10c62d7bd","components/feedback/Modal.jsx":"626ebb279b2c","components/feedback/Toast.jsx":"f597d629116b","components/forms/Input.jsx":"f49fd290c54e","components/icons/Icon.jsx":"fad55f2b1abd","components/marketing/Band.jsx":"b5920edc7d68","components/marketing/Banner.jsx":"101e908dc4eb","components/marketing/HeroBand.jsx":"d8ebe3465807","components/marketing/InlineLink.jsx":"0ca2f8c01a0e","components/marketing/LogoStrip.jsx":"b371e059aea0","components/marketing/MeshGradient.jsx":"6a7741ec4e8c","components/navigation/Footer.jsx":"640b9401cd09","components/navigation/NavBar.jsx":"1426a6da5c14","components/navigation/NavLink.jsx":"574ba6c55e1d","components/navigation/SidebarRow.jsx":"ac09b962211a","components/navigation/Wordmark.jsx":"ca31149258a8","components/surfaces/Card.jsx":"a483ec5d5087","components/surfaces/CodeBlock.jsx":"cbc088ce4541","components/surfaces/PricingCard.jsx":"cf1b546b6b5a","components/surfaces/TemplateCard.jsx":"22bc1ca286d5","ui_kits/console/AppShell.jsx":"44b7ede8593a","ui_kits/console/Deployments.jsx":"6640b38edb2c","ui_kits/console/Domains.jsx":"44f981363a6b","ui_kits/console/Overview.jsx":"8d31ec6d0103","ui_kits/console/Settings.jsx":"eaec0b1820d2","ui_kits/marketing/Home.jsx":"fc46121bce21","ui_kits/marketing/Pricing.jsx":"9104714fb57b","ui_kits/marketing/SiteChrome.jsx":"40669f74a1ac","ui_kits/marketing/Templates.jsx":"06476e0d2977"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.GradientDesignSystem_bc2652 = window.GradientDesignSystem_bc2652 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  lg: {
    height: 48,
    padding: '0 var(--space-sm)',
    widePadding: '0 var(--space-lg)',
    fontSize: 'var(--text-button-lg-size)',
    lineHeight: 'var(--text-button-lg-line)'
  },
  md: {
    height: 32,
    padding: '0 var(--space-xs)',
    widePadding: '0 var(--space-md)',
    fontSize: 'var(--text-button-md-size)',
    lineHeight: 'var(--text-button-md-line)'
  }
};
function Button({
  variant = 'primary',
  size = 'lg',
  wide = false,
  disabled = false,
  iconLeft,
  iconRight,
  children,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = SIZES[size] || SIZES.lg;
  const primary = variant === 'primary';
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-xs)',
    height: s.height,
    padding: wide ? s.widePadding : s.padding,
    fontFamily: 'var(--ds-font-sans)',
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    fontWeight: 'var(--ds-weight-medium)',
    letterSpacing: 0,
    borderRadius: 'var(--radius-pill)',
    border: primary ? '1px solid transparent' : '1px solid var(--border-hairline)',
    background: primary ? 'var(--ds-primary)' : 'var(--surface-canvas)',
    color: primary ? 'var(--text-on-primary)' : 'var(--text-ink)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    whiteSpace: 'nowrap',
    transition: 'background var(--ds-duration-fast) var(--ds-ease), border-color var(--ds-duration-fast) var(--ds-ease), opacity var(--ds-duration-fast) var(--ds-ease), transform var(--ds-duration-instant) var(--ds-ease)',
    opacity: disabled ? 0.45 : 1,
    transform: press && !disabled ? 'scale(.985)' : 'none',
    boxShadow: primary ? 'none' : 'var(--elevation-1)'
  };
  if (hover && !disabled) {
    base.background = primary ? 'var(--ds-gray-800)' : 'var(--surface-soft)';
    if (!primary) base.borderColor = 'var(--ds-gray-400)';
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      ...base,
      ...style
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: 28,
  md: 32,
  lg: 40
};
function IconButton({
  size = 'md',
  shape = 'circular',
  label,
  children,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const px = SIZES[size] || SIZES.md;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: px,
      height: px,
      padding: 0,
      flex: '0 0 auto',
      borderRadius: shape === 'circular' ? 'var(--radius-full)' : 'var(--radius-sm)',
      border: '1px solid ' + (hover ? 'var(--ds-gray-400)' : 'var(--border-hairline)'),
      background: hover ? 'var(--surface-soft)' : 'var(--surface-canvas)',
      color: 'var(--text-ink)',
      cursor: 'pointer',
      transition: 'background var(--ds-duration-fast) var(--ds-ease), border-color var(--ds-duration-fast) var(--ds-ease)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/buttons/NavButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function NavButton({
  variant = 'signup',
  iconLeft,
  children,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const signup = variant === 'signup';
  const bordered = variant === 'askAi';
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    height: 'var(--ds-nav-button-height)',
    padding: '0 var(--space-xs)',
    fontFamily: 'var(--ds-font-sans)',
    fontSize: 'var(--text-body-sm-size)',
    lineHeight: 'var(--text-body-sm-line)',
    fontWeight: 'var(--ds-weight-medium)',
    letterSpacing: 'var(--text-body-sm-tracking)',
    borderRadius: 'var(--radius-sm)',
    border: bordered ? '1px solid var(--border-hairline)' : '1px solid transparent',
    background: signup ? 'var(--ds-primary)' : 'var(--surface-canvas)',
    color: signup ? 'var(--text-on-primary)' : 'var(--text-ink)',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'background var(--ds-duration-fast) var(--ds-ease), border-color var(--ds-duration-fast) var(--ds-ease)'
  };
  if (hover) {
    base.background = signup ? 'var(--ds-gray-800)' : 'var(--surface-inset)';
    if (bordered) base.borderColor = 'var(--ds-gray-400)';
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      ...base,
      ...style
    }
  }, rest), iconLeft, children);
}
Object.assign(__ds_scope, { NavButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/NavButton.jsx", error: String((e && e.message) || e) }); }

// components/buttons/TabPill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TabPill({
  active = false,
  children,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: 36,
      padding: '0 var(--space-md)',
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      fontWeight: active ? 'var(--ds-weight-medium)' : 'var(--ds-weight-regular)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      borderRadius: 'var(--radius-pill-sm)',
      border: '1px solid ' + (active ? 'transparent' : 'var(--border-hairline)'),
      background: active ? 'var(--ds-primary)' : hover ? 'var(--surface-soft)' : 'var(--surface-canvas)',
      color: active ? 'var(--text-on-primary)' : 'var(--text-ink)',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      transition: 'background var(--ds-duration-fast) var(--ds-ease), color var(--ds-duration-fast) var(--ds-ease)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { TabPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/TabPill.jsx", error: String((e && e.message) || e) }); }

// components/data/DataTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function DataTable({
  columns = [],
  rows = [],
  style,
  ...rest
}) {
  const [hovered, setHovered] = React.useState(-1);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      boxShadow: 'var(--elevation-2)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontFamily: 'var(--ds-font-sans)'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map((col, i) => /*#__PURE__*/React.createElement("th", {
    key: i,
    style: {
      textAlign: col.align || 'left',
      padding: 'var(--space-xs) var(--space-sm)',
      background: 'var(--surface-soft)',
      borderBottom: '1px solid var(--border-hairline)',
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      lineHeight: 'var(--text-caption-mono-line)',
      fontWeight: 400,
      textTransform: 'uppercase',
      color: 'var(--text-mute)',
      whiteSpace: 'nowrap'
    }
  }, col.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((row, r) => /*#__PURE__*/React.createElement("tr", {
    key: r,
    onMouseEnter: () => setHovered(r),
    onMouseLeave: () => setHovered(-1),
    style: {
      background: hovered === r ? 'var(--surface-soft)' : 'transparent',
      transition: 'background var(--ds-duration-fast) var(--ds-ease)'
    }
  }, columns.map((col, c) => /*#__PURE__*/React.createElement("td", {
    key: c,
    style: {
      textAlign: col.align || 'left',
      padding: 'var(--space-xs) var(--space-sm)',
      borderBottom: r === rows.length - 1 ? 'none' : '1px solid var(--border-hairline)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      fontFamily: col.mono ? 'var(--ds-font-mono)' : 'var(--ds-font-sans)',
      color: c === 0 ? 'var(--text-ink)' : 'var(--text-body)',
      fontWeight: c === 0 ? 'var(--ds-weight-medium)' : 400,
      whiteSpace: 'nowrap'
    }
  }, row[col.key])))))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  neutral: {
    background: 'var(--surface-soft)',
    color: 'var(--text-body)',
    ring: 'var(--border-hairline)'
  },
  info: {
    background: 'var(--status-info-soft)',
    color: 'var(--ds-blue-900)',
    ring: '#0070f326'
  },
  success: {
    background: 'var(--ds-teal-300)',
    color: 'var(--ds-teal-1000)',
    ring: '#29bc9b33'
  },
  warning: {
    background: 'var(--status-warning-soft)',
    color: 'var(--status-warning-deep)',
    ring: '#f5a62333'
  },
  error: {
    background: 'var(--status-error-soft)',
    color: 'var(--status-error-deep)',
    ring: '#ee000026'
  },
  ink: {
    background: 'var(--surface-ink)',
    color: 'var(--text-on-primary)',
    ring: 'transparent'
  }
};
function Badge({
  tone = 'neutral',
  dot = false,
  children,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      height: 20,
      padding: '0 var(--space-xs)',
      borderRadius: 'var(--radius-full)',
      background: t.background,
      color: t.color,
      boxShadow: 'inset 0 0 0 1px ' + t.ring,
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-caption-size)',
      lineHeight: 'var(--text-caption-line)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'currentColor',
      flex: '0 0 auto'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function EmptyState({
  icon,
  title,
  description,
  action,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 'var(--space-sm)',
      padding: 'var(--space-3xl)',
      textAlign: 'center',
      background: 'var(--surface-soft)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--elevation-1)',
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      color: 'var(--text-faint)',
      marginBottom: 'var(--space-xxs)'
    }
  }, icon), title && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-md-size)',
      lineHeight: 'var(--text-body-md-line)',
      fontWeight: 'var(--ds-weight-medium)',
      color: 'var(--text-ink)'
    }
  }, title), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      color: 'var(--text-mute)',
      maxWidth: 320
    }
  }, description), action && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-xs)'
    }
  }, action));
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const HEIGHTS = {
  sm: 'var(--ds-form-small-height)',
  md: 'var(--ds-form-height)',
  lg: 'var(--ds-form-large-height)'
};
function Input({
  size = 'md',
  label,
  hint,
  error,
  prefix,
  suffix,
  style,
  wrapperStyle,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const large = size === 'lg';
  const field = {
    flex: 1,
    minWidth: 0,
    height: '100%',
    padding: 0,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    fontFamily: 'var(--ds-font-sans)',
    fontSize: large ? 'var(--text-body-md-size)' : 'var(--text-body-sm-size)',
    lineHeight: large ? 'var(--text-body-md-line)' : 'var(--text-body-sm-line)',
    letterSpacing: large ? 0 : 'var(--text-body-sm-tracking)',
    color: 'var(--text-ink)',
    ...style
  };
  const border = error ? 'var(--status-error)' : focus ? 'var(--ds-gray-500)' : 'var(--border-hairline)';
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xs)',
      ...wrapperStyle
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      fontWeight: 'var(--ds-weight-medium)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      color: 'var(--text-ink)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-xs)',
      height: HEIGHTS[size] || HEIGHTS.md,
      padding: '0 var(--space-sm)',
      background: 'var(--surface-canvas)',
      border: '1px solid ' + border,
      borderRadius: 'var(--radius-sm)',
      boxShadow: focus && !error ? '0 0 0 3px var(--surface-inset)' : 'none',
      transition: 'border-color var(--ds-duration-fast) var(--ds-ease), box-shadow var(--ds-duration-fast) var(--ds-ease)'
    }
  }, prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      color: 'var(--text-mute)'
    }
  }, prefix), /*#__PURE__*/React.createElement("input", _extends({
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: field
  }, rest)), suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      color: 'var(--text-mute)'
    }
  }, suffix)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-caption-size)',
      lineHeight: 'var(--text-caption-line)',
      color: error ? 'var(--status-error)' : 'var(--text-mute)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/icons/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CDN = 'https://cdn.jsdelivr.net/npm/lucide-static@0.544.0/icons/';
const cache = new Map();
function load(name, strokeWidth) {
  const key = name + '@' + strokeWidth;
  if (!cache.has(key)) {
    cache.set(key, fetch(CDN + name + '.svg').then(r => r.ok ? r.text() : '').then(svg => svg.replace('<svg', '<svg style="width:100%;height:100%;display:block"').replace(/stroke-width="[^"]*"/, 'stroke-width="' + strokeWidth + '"')).catch(() => ''));
  }
  return cache.get(key);
}

/** Renders a Lucide glyph as inline SVG; strokes inherit currentColor. */
function Icon({
  name,
  size = 16,
  strokeWidth = 1.75,
  color,
  style,
  ...rest
}) {
  const [markup, setMarkup] = React.useState('');
  React.useEffect(() => {
    let live = true;
    load(name, strokeWidth).then(svg => {
      if (live) setMarkup(svg);
    });
    return () => {
      live = false;
    };
  }, [name, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true",
    "data-icon": name,
    style: {
      display: 'inline-block',
      width: size,
      height: size,
      flex: '0 0 auto',
      lineHeight: 0,
      color,
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: markup
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/Icon.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Modal.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Modal({
  open = true,
  title,
  description,
  footer,
  onClose,
  width = 480,
  children,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-lg)',
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,.72)',
      backdropFilter: 'blur(2px)'
    }
  }), /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    "aria-modal": "true",
    style: {
      position: 'relative',
      width: '100%',
      maxWidth: width,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)',
      padding: 'var(--space-xl)',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--elevation-5)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--space-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xs)',
      flex: 1
    }
  }, title && /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-display-sm-size)',
      lineHeight: 'var(--text-display-sm-line)',
      fontWeight: 'var(--ds-weight-semibold)',
      letterSpacing: 'var(--text-display-sm-tracking)',
      color: 'var(--text-ink)'
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      color: 'var(--text-body)'
    }
  }, description)), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    "aria-label": "Close",
    style: {
      border: 'none',
      background: 'transparent',
      padding: 0,
      cursor: 'pointer',
      color: 'var(--text-faint)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  }))), children, footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 'var(--space-xs)'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Modal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Modal.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ICONS = {
  neutral: 'info',
  success: 'check-circle',
  warning: 'triangle-alert',
  error: 'circle-x'
};
const COLORS = {
  neutral: 'var(--text-mute)',
  success: 'var(--ds-teal-900)',
  warning: 'var(--status-warning)',
  error: 'var(--status-error)'
};
function Toast({
  tone = 'neutral',
  title,
  description,
  action,
  onDismiss,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--space-sm)',
      padding: 'var(--space-sm) var(--space-md)',
      minWidth: 300,
      maxWidth: 420,
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--elevation-4)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ICONS[tone] || ICONS.neutral,
    size: 16,
    style: {
      marginTop: 2,
      color: COLORS[tone]
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      fontWeight: 'var(--ds-weight-medium)',
      color: 'var(--text-ink)'
    }
  }, title), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-caption-size)',
      lineHeight: 'var(--text-caption-line)',
      color: 'var(--text-mute)'
    }
  }, description)), action, onDismiss && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onDismiss,
    "aria-label": "Dismiss",
    style: {
      border: 'none',
      background: 'transparent',
      padding: 0,
      cursor: 'pointer',
      color: 'var(--text-faint)',
      display: 'flex',
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 14
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/marketing/Banner.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Banner({
  href,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const Tag = href ? 'a' : 'div';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: 'var(--space-xs) var(--space-sm)',
      borderRadius: 'var(--radius-full)',
      background: hover && href ? 'var(--surface-inset)' : 'var(--surface-soft)',
      boxShadow: 'var(--elevation-1)',
      textDecoration: 'none',
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      color: 'var(--text-body)',
      transition: 'background var(--ds-duration-fast) var(--ds-ease)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Banner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/Banner.jsx", error: String((e && e.message) || e) }); }

// components/marketing/InlineLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function InlineLink({
  href = '#',
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'inherit',
      lineHeight: 'inherit',
      color: hover ? 'var(--text-link-hover)' : 'var(--text-link)',
      textDecoration: 'underline',
      textUnderlineOffset: 2,
      textDecorationThickness: '1px',
      transition: 'color var(--ds-duration-fast) var(--ds-ease)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { InlineLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/InlineLink.jsx", error: String((e && e.message) || e) }); }

// components/marketing/LogoStrip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Customer logos in a single monochrome row. The source shipped no customer marks —
 * pass real SVGs via `logos`; the fallback renders each name as plain type.
 */
function LogoStrip({
  label,
  logos = [],
  height = 24,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-lg)',
      padding: 'var(--space-lg) var(--space-xl)',
      background: 'var(--surface-canvas)',
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      lineHeight: 'var(--text-caption-mono-line)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 'var(--space-5xl)',
      flexWrap: 'wrap'
    }
  }, logos.map((logo, i) => typeof logo === 'string' ? /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: height * 0.75,
      lineHeight: height + 'px',
      fontWeight: 'var(--ds-weight-semibold)',
      letterSpacing: '-0.6px',
      color: 'var(--text-faint)'
    }
  }, logo) : /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      height,
      filter: 'grayscale(1)',
      opacity: 0.6
    }
  }, logo))));
}
Object.assign(__ds_scope, { LogoStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/LogoStrip.jsx", error: String((e && e.message) || e) }); }

// components/marketing/MeshGradient.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** The brand's only decorative object. Hero scale only — never miniaturised, never single-colour. */
function MeshGradient({
  height = 520,
  opacity = 0.45,
  blur = 48,
  fade = true,
  fadeTo = 'var(--surface-canvas)',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      height,
      pointerEvents: 'none',
      overflow: 'hidden',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: '-10%',
      background: 'var(--ds-gradient-mesh)',
      opacity,
      filter: 'blur(' + blur + 'px)'
    }
  }), fade && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to bottom, ' + fadeTo + ' 0%, transparent 22%, transparent 46%, ' + fadeTo + ' 92%)'
    }
  }));
}
Object.assign(__ds_scope, { MeshGradient });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/MeshGradient.jsx", error: String((e && e.message) || e) }); }

// components/marketing/Band.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  canvas: {
    background: 'var(--surface-canvas)',
    color: 'var(--text-ink)'
  },
  soft: {
    background: 'var(--surface-soft)',
    color: 'var(--text-ink)'
  },
  ink: {
    background: 'var(--surface-ink)',
    color: 'var(--text-on-primary)'
  }
};
function Band({
  tone = 'canvas',
  mesh = false,
  eyebrow,
  title,
  lead,
  actions,
  tight = false,
  align = 'left',
  children,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.canvas;
  const inverse = tone === 'ink';
  return /*#__PURE__*/React.createElement("section", _extends({
    style: {
      position: 'relative',
      overflow: 'hidden',
      ...t,
      padding: (tight ? 'var(--band-padding-y-tight)' : 'var(--band-padding-y)') + ' var(--band-padding-x)',
      ...style
    }
  }, rest), mesh && /*#__PURE__*/React.createElement(__ds_scope.MeshGradient, {
    height: 460,
    opacity: 0.32,
    blur: 64,
    fadeTo: tone === 'soft' ? 'var(--surface-soft)' : 'var(--surface-canvas)'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--ds-page-width)',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)',
      alignItems: align === 'center' ? 'center' : 'stretch',
      textAlign: align
    }
  }, (eyebrow || title || lead) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xs)',
      maxWidth: align === 'center' ? 720 : 640,
      alignItems: align === 'center' ? 'center' : 'flex-start'
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      lineHeight: 'var(--text-caption-mono-line)',
      textTransform: 'uppercase',
      color: inverse ? 'var(--ds-gray-500)' : 'var(--text-mute)'
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-display-lg-size)',
      lineHeight: 'var(--text-display-lg-line)',
      fontWeight: 'var(--ds-weight-semibold)',
      letterSpacing: 'var(--text-display-lg-tracking)',
      textWrap: 'pretty'
    }
  }, title), lead && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      marginTop: 'var(--space-xs)',
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-lg-size)',
      lineHeight: 'var(--text-body-lg-line)',
      color: inverse ? 'var(--ds-gray-500)' : 'var(--text-body)',
      textWrap: 'pretty'
    }
  }, lead)), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-sm)',
      flexWrap: 'wrap',
      justifyContent: align === 'center' ? 'center' : 'flex-start'
    }
  }, actions), children));
}
Object.assign(__ds_scope, { Band });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/Band.jsx", error: String((e && e.message) || e) }); }

// components/marketing/HeroBand.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function HeroBand({
  badge,
  title,
  lead,
  actions,
  footnote,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("section", _extends({
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--surface-canvas)',
      padding: 'var(--space-5xl) var(--band-padding-x) var(--space-4xl)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.MeshGradient, {
    height: 600,
    opacity: 0.42,
    blur: 64
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 880,
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 'var(--space-lg)'
    }
  }, badge, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-display-xl-size)',
      lineHeight: 'var(--text-display-xl-line)',
      fontWeight: 'var(--ds-weight-semibold)',
      letterSpacing: 'var(--text-display-xl-tracking)',
      color: 'var(--text-ink)',
      textWrap: 'balance'
    }
  }, title), lead && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: 620,
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-lg-size)',
      lineHeight: 'var(--text-body-lg-line)',
      color: 'var(--text-body)',
      textWrap: 'pretty'
    }
  }, lead), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-sm)',
      flexWrap: 'wrap',
      justifyContent: 'center'
    }
  }, actions), footnote && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      lineHeight: 'var(--text-caption-mono-line)',
      color: 'var(--text-mute)'
    }
  }, footnote), children));
}
Object.assign(__ds_scope, { HeroBand });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/HeroBand.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function NavLink({
  active = false,
  href = '#',
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding: 'var(--space-xs) var(--space-sm)',
      borderRadius: 'var(--radius-full)',
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      textDecoration: 'none',
      color: active || hover ? 'var(--text-ink)' : 'var(--text-body)',
      background: hover ? 'var(--surface-inset)' : 'transparent',
      transition: 'color var(--ds-duration-fast) var(--ds-ease), background var(--ds-duration-fast) var(--ds-ease)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { NavLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavLink.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SidebarRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SidebarRow({
  active = false,
  icon,
  badge,
  children,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-xs)',
      width: '100%',
      padding: 'var(--space-xs) var(--space-sm)',
      border: 'none',
      borderRadius: 'var(--radius-sm)',
      background: active ? 'var(--surface-inset)' : hover ? 'var(--surface-soft)' : 'transparent',
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      fontWeight: active ? 'var(--ds-weight-medium)' : 400,
      color: active ? 'var(--text-ink)' : 'var(--text-body)',
      textAlign: 'left',
      cursor: 'pointer',
      transition: 'background var(--ds-duration-fast) var(--ds-ease), color var(--ds-duration-fast) var(--ds-ease)',
      ...style
    }
  }, rest), active && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: -8,
      top: 6,
      bottom: 6,
      width: 2,
      borderRadius: 2,
      background: 'var(--ds-primary)'
    }
  }), icon, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, children), badge);
}
Object.assign(__ds_scope, { SidebarRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SidebarRow.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Wordmark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Wordmark({
  name = 'datameneses.com',
  size = 18,
  tone = 'ink',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: size,
      lineHeight: 1,
      fontWeight: 'var(--ds-weight-semibold)',
      letterSpacing: size * -0.045 + 'px',
      color: tone === 'inverse' ? 'var(--text-on-primary)' : 'var(--text-ink)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), name);
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Footer({
  brand = 'datameneses.com',
  columns = [],
  note,
  tone = 'canvas',
  style,
  ...rest
}) {
  const inverse = tone === 'ink';
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      background: inverse ? 'var(--surface-ink)' : 'var(--surface-canvas)',
      borderTop: inverse ? 'none' : '1px solid var(--border-hairline)',
      padding: 'var(--space-4xl) var(--space-lg)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--ds-page-width)',
      margin: '0 auto',
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-4xl)',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)',
      flex: '0 0 200px'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    name: brand,
    size: 20,
    tone: inverse ? 'inverse' : 'ink'
  }), note && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-caption-size)',
      lineHeight: 'var(--text-caption-line)',
      color: inverse ? 'var(--ds-gray-600)' : 'var(--text-mute)',
      maxWidth: 240
    }
  }, note)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(' + Math.max(columns.length, 1) + ', minmax(0, 1fr))',
      gap: 'var(--space-xl)',
      flex: 1
    }
  }, columns.map((col, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      lineHeight: 'var(--text-caption-mono-line)',
      textTransform: 'uppercase',
      color: inverse ? 'var(--ds-gray-600)' : 'var(--text-mute)'
    }
  }, col.label), (col.links || []).map((link, j) => /*#__PURE__*/React.createElement("a", {
    key: j,
    href: link.href || '#',
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      textDecoration: 'none',
      color: inverse ? 'var(--ds-gray-400)' : 'var(--text-body)'
    }
  }, link.label)))))));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function NavBar({
  brand = 'datameneses.com',
  links,
  actions,
  sticky = true,
  bordered = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      position: sticky ? 'sticky' : 'relative',
      top: 0,
      zIndex: 50,
      height: 'var(--ds-header-height)',
      display: 'flex',
      alignItems: 'center',
      padding: 'var(--space-sm) var(--space-lg)',
      background: 'var(--surface-canvas)',
      borderBottom: bordered ? '1px solid var(--border-hairline)' : 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-lg)',
      width: '100%',
      maxWidth: 'var(--ds-page-width)',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: 'flex',
      alignItems: 'center',
      textDecoration: 'none',
      flex: '0 0 auto'
    }
  }, typeof brand === 'string' ? /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    name: brand
  }) : brand), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      flex: 1
    }
  }, links), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-xs)',
      flex: '0 0 auto'
    }
  }, actions)));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  canvas: {
    background: 'var(--surface-card)',
    color: 'var(--text-ink)'
  },
  soft: {
    background: 'var(--surface-soft)',
    color: 'var(--text-ink)'
  },
  ink: {
    background: 'var(--surface-ink)',
    color: 'var(--text-on-primary)'
  }
};
const SIZES = {
  md: {
    padding: 'var(--space-lg)',
    borderRadius: 'var(--radius-md)'
  },
  lg: {
    padding: 'var(--space-xl)',
    borderRadius: 'var(--radius-lg)'
  },
  tight: {
    padding: 'var(--space-md)',
    borderRadius: 'var(--radius-md)'
  }
};
function Card({
  tone = 'canvas',
  size = 'md',
  elevation = 3,
  interactive = false,
  eyebrow,
  title,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const t = TONES[tone] || TONES.canvas;
  const s = SIZES[size] || SIZES.md;
  const lift = interactive && hover;
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      ...t,
      ...s,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xs)',
      boxShadow: tone === 'ink' ? 'var(--elevation-on-ink)' : lift ? 'var(--elevation-4)' : 'var(--elevation-' + elevation + ')',
      transition: 'box-shadow var(--ds-duration-medium) var(--ds-ease), transform var(--ds-duration-medium) var(--ds-ease)',
      transform: lift ? 'translateY(-2px)' : 'none',
      cursor: interactive ? 'pointer' : 'default',
      ...style
    }
  }, rest), eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      lineHeight: 'var(--text-caption-mono-line)',
      color: tone === 'ink' ? 'var(--ds-gray-500)' : 'var(--text-mute)'
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-display-sm-size)',
      lineHeight: 'var(--text-display-sm-line)',
      fontWeight: 'var(--ds-weight-semibold)',
      letterSpacing: 'var(--text-display-sm-tracking)'
    }
  }, title), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/CodeBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function CodeBlock({
  filename,
  lines = [],
  prompt: promptChar = '',
  copyable = true,
  style,
  ...rest
}) {
  const [copied, setCopied] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--surface-code)',
      color: 'var(--text-code-fg)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      boxShadow: 'inset 0 0 0 1px var(--border-code)',
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-code-size)',
      lineHeight: 'var(--text-code-line)',
      ...style
    }
  }, rest), (filename || copyable) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-sm)',
      padding: '10px var(--space-lg)',
      borderBottom: '1px solid var(--border-code)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-caption-mono-size)',
      lineHeight: 'var(--text-caption-mono-line)',
      color: 'var(--text-code-dim)'
    }
  }, filename), copyable && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    },
    style: {
      border: 'none',
      background: 'transparent',
      padding: 0,
      cursor: 'pointer',
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      color: copied ? 'var(--ds-teal-700)' : 'var(--text-code-dim)'
    }
  }, copied ? 'copied' : 'copy')), /*#__PURE__*/React.createElement("pre", {
    style: {
      margin: 0,
      padding: 'var(--space-lg)',
      overflowX: 'auto'
    }
  }, lines.map((line, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      whiteSpace: 'pre',
      color: typeof line === 'object' && line.dim ? 'var(--text-code-dim)' : 'var(--text-code-fg)'
    }
  }, promptChar && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-code-dim)',
      userSelect: 'none'
    }
  }, promptChar + ' '), typeof line === 'object' ? line.text : line))));
}
Object.assign(__ds_scope, { CodeBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/CodeBlock.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/PricingCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function PricingCard({
  tier,
  price,
  period = '/mo',
  description,
  features = [],
  cta = 'Get started',
  note = 'MOST POPULAR',
  featured = false,
  onCta,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)',
      padding: 'var(--space-xl)',
      borderRadius: 'var(--radius-lg)',
      background: featured ? 'var(--surface-ink)' : 'var(--surface-card)',
      color: featured ? 'var(--text-on-primary)' : 'var(--text-ink)',
      boxShadow: featured ? 'var(--elevation-on-ink)' : 'var(--elevation-4)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xs)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-xs)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-display-md-size)',
      lineHeight: 'var(--text-display-md-line)',
      fontWeight: 'var(--ds-weight-semibold)',
      letterSpacing: 'var(--text-display-md-tracking)'
    }
  }, tier), featured && note && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      lineHeight: 'var(--text-caption-mono-line)',
      textTransform: 'uppercase',
      color: 'var(--ds-gray-500)'
    }
  }, note)), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      color: featured ? 'var(--ds-gray-500)' : 'var(--text-body)'
    }
  }, description)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-display-xl-size)',
      lineHeight: 'var(--text-display-xl-line)',
      fontWeight: 'var(--ds-weight-semibold)',
      letterSpacing: 'var(--text-display-xl-tracking)'
    }
  }, price), period && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      color: featured ? 'var(--ds-gray-500)' : 'var(--text-mute)'
    }
  }, period)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)',
      flex: 1
    }
  }, features.map((feat, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--space-xs)',
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-md-size)',
      lineHeight: 'var(--text-body-md-line)',
      color: featured ? 'var(--ds-gray-400)' : 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 16,
    style: {
      marginTop: 4,
      color: featured ? 'var(--text-on-primary)' : 'var(--text-ink)'
    }
  }), /*#__PURE__*/React.createElement("span", null, feat)))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: featured ? 'secondary' : 'primary',
    size: "md",
    wide: true,
    onClick: onCta,
    style: {
      width: '100%'
    }
  }, cta));
}
Object.assign(__ds_scope, { PricingCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/PricingCard.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/TemplateCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TemplateCard({
  name,
  framework,
  thumbnail,
  gradient = 'develop',
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const grads = {
    develop: 'var(--ds-gradient-develop)',
    preview: 'var(--ds-gradient-preview)',
    ship: 'var(--ds-gradient-ship)',
    none: 'var(--surface-inset)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)',
      minWidth: 0,
      padding: 'var(--space-md)',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      boxShadow: hover ? 'var(--elevation-3)' : 'var(--elevation-2)',
      transition: 'box-shadow var(--ds-duration-medium) var(--ds-ease)',
      cursor: 'pointer',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '16 / 9',
      borderRadius: 'var(--radius-sm)',
      overflow: 'hidden',
      background: thumbnail ? 'var(--surface-inset) center/cover no-repeat url(' + thumbnail + ')' : grads[gradient] || grads.none,
      boxShadow: 'var(--elevation-1)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-xs)',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      fontWeight: 'var(--ds-weight-medium)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      color: 'var(--text-ink)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, name), framework && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      lineHeight: 'var(--text-caption-mono-line)',
      color: 'var(--text-mute)'
    }
  }, framework)), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-up-right",
    size: 14,
    style: {
      color: hover ? 'var(--text-ink)' : 'var(--text-faint)',
      transition: 'color var(--ds-duration-fast) var(--ds-ease)'
    }
  })));
}
Object.assign(__ds_scope, { TemplateCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/TemplateCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/AppShell.jsx
try { (() => {
const {
  Wordmark,
  SidebarRow,
  Badge,
  Icon,
  IconButton,
  Input,
  NavButton
} = window.GradientDesignSystem_bc2652;
const NAV = [{
  id: 'overview',
  label: 'Overview',
  icon: 'layout-grid'
}, {
  id: 'deployments',
  label: 'Deployments',
  icon: 'git-branch',
  badge: '3'
}, {
  id: 'domains',
  label: 'Domains',
  icon: 'globe'
}, {
  id: 'analytics',
  label: 'Analytics',
  icon: 'gauge'
}, {
  id: 'storage',
  label: 'Storage',
  icon: 'database'
}, {
  id: 'settings',
  label: 'Settings',
  icon: 'settings'
}];
function AppShell({
  page,
  onNav,
  project,
  onProject,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--surface-soft)'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      height: 'var(--ds-header-height)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-md)',
      padding: '0 var(--space-lg)',
      background: 'var(--surface-canvas)',
      borderBottom: '1px solid var(--border-hairline)',
      position: 'sticky',
      top: 0,
      zIndex: 40
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    size: 17
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ds-gray-400)',
      fontSize: 18
    }
  }, "/"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onProject,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      height: 28,
      padding: '0 var(--space-xs)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--surface-canvas)',
      cursor: 'pointer',
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      fontWeight: 'var(--ds-weight-medium)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      color: 'var(--text-ink)'
    }
  }, project, /*#__PURE__*/React.createElement(Icon, {
    name: "chevrons-up-down",
    size: 12,
    style: {
      color: 'var(--text-faint)'
    }
  })), /*#__PURE__*/React.createElement(Badge, {
    tone: "ink"
  }, "Pro"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Input, {
    size: "sm",
    placeholder: "Search\u2026",
    prefix: /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 13
    }),
    wrapperStyle: {
      width: 200
    }
  }), /*#__PURE__*/React.createElement(NavButton, {
    variant: "askAi",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "sparkles",
      size: 13
    })
  }, "Ask AI"), /*#__PURE__*/React.createElement(IconButton, {
    size: "sm",
    label: "Help"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "circle-help",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: '50%',
      background: 'var(--surface-ink)',
      color: 'var(--text-on-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 11,
      fontWeight: 500,
      flex: '0 0 auto'
    }
  }, "JR")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flex: 1,
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 232,
      flex: '0 0 232px',
      padding: 'var(--space-lg) var(--space-sm) var(--space-lg) var(--space-lg)',
      borderRight: '1px solid var(--border-hairline)',
      background: 'var(--surface-canvas)'
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      position: 'sticky',
      top: 88
    }
  }, NAV.map(item => /*#__PURE__*/React.createElement(SidebarRow, {
    key: item.id,
    active: page === item.id,
    onClick: () => onNav(item.id),
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: item.icon,
      size: 16
    }),
    badge: item.badge ? /*#__PURE__*/React.createElement(Badge, null, item.badge) : null
  }, item.label)))), /*#__PURE__*/React.createElement("main", {
    style: {
      flex: 1,
      minWidth: 0,
      padding: 'var(--space-xl) var(--space-xl) var(--space-4xl)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1080,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)'
    }
  }, children))));
}
function PageHeader({
  title,
  description,
  actions
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xxs)'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-display-md-size)',
      lineHeight: 'var(--text-display-md-line)',
      fontWeight: 'var(--ds-weight-semibold)',
      letterSpacing: 'var(--text-display-md-tracking)'
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      color: 'var(--text-body)'
    }
  }, description)), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-xs)',
      flex: '0 0 auto'
    }
  }, actions));
}
function SectionLabel({
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      lineHeight: 'var(--text-caption-mono-line)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, children);
}
Object.assign(window, {
  AppShell,
  PageHeader,
  SectionLabel
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/Deployments.jsx
try { (() => {
const {
  DataTable,
  Badge,
  Button,
  TabPill,
  Input,
  Icon,
  Modal,
  EmptyState
} = window.GradientDesignSystem_bc2652;
const ALL = [{
  env: 'Production',
  branch: 'main',
  sha: 'a91f0c2',
  msg: 'fix: cache headers on /api',
  status: 'Ready',
  dur: '3.2s',
  age: '2m ago'
}, {
  env: 'Preview',
  branch: 'feat/checkout',
  sha: '7de4b10',
  msg: 'feat: one-page checkout',
  status: 'Building',
  dur: '—',
  age: '8m ago'
}, {
  env: 'Preview',
  branch: 'fix/pooling',
  sha: '3f8e5d7',
  msg: 'fix: pg pool exhaustion',
  status: 'Failed',
  dur: '1.1s',
  age: '3h ago'
}, {
  env: 'Preview',
  branch: 'chore/deps',
  sha: 'c02aa19',
  msg: 'chore: bump deps',
  status: 'Ready',
  dur: '4.0s',
  age: '5h ago'
}, {
  env: 'Production',
  branch: 'main',
  sha: 'd7b1e33',
  msg: 'feat: edge middleware',
  status: 'Ready',
  dur: '3.6s',
  age: '1d ago'
}, {
  env: 'Preview',
  branch: 'feat/search',
  sha: '91ac0de',
  msg: 'feat: instant search',
  status: 'Ready',
  dur: '2.9s',
  age: '2d ago'
}];
const TONE = {
  Ready: 'success',
  Building: 'warning',
  Failed: 'error'
};
function Deployments({
  PageHeader
}) {
  const [tab, setTab] = React.useState('All');
  const [q, setQ] = React.useState('');
  const [open, setOpen] = React.useState(false);
  const shown = ALL.filter(d => (tab === 'All' || d.env === tab) && (d.branch + d.msg).toLowerCase().includes(q.toLowerCase()));
  const rows = shown.map(d => ({
    msg: /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 1
      }
    }, /*#__PURE__*/React.createElement("span", null, d.msg), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--ds-font-mono)',
        fontSize: 12,
        color: 'var(--text-mute)',
        fontWeight: 400
      }
    }, d.branch)),
    status: /*#__PURE__*/React.createElement(Badge, {
      tone: TONE[d.status],
      dot: true
    }, d.status),
    env: d.env,
    sha: d.sha,
    dur: d.dur,
    age: d.age
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)'
    }
  }, /*#__PURE__*/React.createElement(PageHeader, {
    title: "Deployments",
    description: "Every push to a connected branch produces an immutable deployment.",
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      size: "md",
      variant: "secondary",
      wide: true,
      onClick: () => setOpen(true)
    }, "Delete old"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      wide: true,
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "git-branch",
        size: 14
      })
    }, "New deployment"))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-md)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    size: "sm",
    placeholder: "Filter by branch or message\u2026",
    value: q,
    onChange: e => setQ(e.target.value),
    prefix: /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 13
    }),
    wrapperStyle: {
      width: 300
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-xs)'
    }
  }, ['All', 'Production', 'Preview'].map(t => /*#__PURE__*/React.createElement(TabPill, {
    key: t,
    active: tab === t,
    onClick: () => setTab(t)
  }, t)))), rows.length ? /*#__PURE__*/React.createElement(DataTable, {
    columns: [{
      key: 'msg',
      label: 'Commit'
    }, {
      key: 'status',
      label: 'Status'
    }, {
      key: 'env',
      label: 'Environment'
    }, {
      key: 'sha',
      label: 'SHA',
      mono: true
    }, {
      key: 'dur',
      label: 'Build',
      mono: true,
      align: 'right'
    }, {
      key: 'age',
      label: 'Created',
      align: 'right'
    }],
    rows: rows
  }) : /*#__PURE__*/React.createElement(EmptyState, {
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "git-branch",
      size: 28
    }),
    title: "No deployments match that filter.",
    description: "Clear the search or switch environments."
  }), /*#__PURE__*/React.createElement(Modal, {
    open: open,
    width: 420,
    title: "Delete old deployments?",
    description: "This removes every preview deployment older than 30 days. Production deployments are kept.",
    onClose: () => setOpen(false),
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      size: "md",
      variant: "secondary",
      wide: true,
      onClick: () => setOpen(false)
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      wide: true,
      onClick: () => setOpen(false)
    }, "Delete 14 deployments"))
  }));
}
Object.assign(window, {
  Deployments
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/Deployments.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/Domains.jsx
try { (() => {
const {
  Card,
  Input,
  Button,
  Badge,
  DataTable,
  Icon,
  Toast,
  InlineLink
} = window.GradientDesignSystem_bc2652;
const DOMAINS = [{
  domain: 'acme.dev',
  status: /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "Valid"),
  type: 'Production',
  ssl: 'Auto',
  age: '4 months'
}, {
  domain: 'www.acme.dev',
  status: /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "Valid"),
  type: 'Redirect',
  ssl: 'Auto',
  age: '4 months'
}, {
  domain: 'staging.acme.dev',
  status: /*#__PURE__*/React.createElement(Badge, {
    tone: "warning",
    dot: true
  }, "Pending"),
  type: 'Preview',
  ssl: 'Issuing',
  age: '2 hours'
}, {
  domain: 'acme-web.datameneses.com',
  status: /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "Valid"),
  type: 'System',
  ssl: 'Auto',
  age: '4 months'
}];
function Domains({
  PageHeader,
  SectionLabel
}) {
  const [value, setValue] = React.useState('');
  const [toast, setToast] = React.useState(false);
  const invalid = value.length > 0 && !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(value);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    title: "Domains",
    description: "Point a domain at this project. TLS certificates are issued and renewed automatically."
  }), /*#__PURE__*/React.createElement(Card, {
    size: "lg",
    elevation: 2,
    style: {
      gap: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Add a domain"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-xs)',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "acme.dev",
    value: value,
    onChange: e => setValue(e.target.value),
    error: invalid ? 'Enter a valid domain, without a protocol.' : undefined,
    hint: !invalid ? 'A CNAME record will be verified within a minute.' : undefined,
    wrapperStyle: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Button, {
    size: "md",
    wide: true,
    disabled: !value || invalid,
    onClick: () => {
      setToast(true);
      setValue('');
      setTimeout(() => setToast(false), 2600);
    }
  }, "Add"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "4 domains"), /*#__PURE__*/React.createElement(DataTable, {
    columns: [{
      key: 'domain',
      label: 'Domain'
    }, {
      key: 'status',
      label: 'Status'
    }, {
      key: 'type',
      label: 'Assigned to'
    }, {
      key: 'ssl',
      label: 'Certificate'
    }, {
      key: 'age',
      label: 'Added',
      align: 'right'
    }],
    rows: DOMAINS
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      color: 'var(--text-mute)'
    }
  }, "Nameservers not resolving? See the ", /*#__PURE__*/React.createElement(InlineLink, {
    href: "#"
  }, "DNS troubleshooting guide"), ".")), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      right: 24,
      bottom: 24,
      zIndex: 60
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: "success",
    title: "Domain added.",
    description: "Verifying DNS records now.",
    onDismiss: () => setToast(false)
  })));
}
Object.assign(window, {
  Domains
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/Domains.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/Overview.jsx
try { (() => {
const {
  Card,
  Button,
  Badge,
  CodeBlock,
  DataTable,
  Icon,
  InlineLink
} = window.GradientDesignSystem_bc2652;
const STATS = [{
  label: 'Requests · 24h',
  value: '1.24M',
  delta: '+8.2%'
}, {
  label: 'Bandwidth · 24h',
  value: '182 GB',
  delta: '+2.1%'
}, {
  label: 'Build minutes',
  value: '1,940',
  delta: 'of 40,000'
}, {
  label: 'p95 latency',
  value: '84ms',
  delta: '−6ms'
}];
const RECENT = [{
  name: 'Production',
  status: /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "Ready"),
  branch: 'main',
  sha: 'a91f0c2',
  age: '2m ago'
}, {
  name: 'feat/checkout',
  status: /*#__PURE__*/React.createElement(Badge, {
    tone: "warning",
    dot: true
  }, "Building"),
  branch: 'feat/checkout',
  sha: '7de4b10',
  age: '8m ago'
}, {
  name: 'fix/pooling',
  status: /*#__PURE__*/React.createElement(Badge, {
    tone: "error",
    dot: true
  }, "Failed"),
  branch: 'fix/pooling',
  sha: '3f8e5d7',
  age: '3h ago'
}];
function Overview({
  onNav,
  PageHeader,
  SectionLabel
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    title: "acme-web",
    description: "Connected to acme/web \xB7 deployed from main",
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      size: "md",
      variant: "secondary",
      wide: true,
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "arrow-up-right",
        size: 14
      })
    }, "Visit"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      wide: true,
      onClick: () => onNav('deployments')
    }, "Deploy"))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--space-md)'
    }
  }, STATS.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xxs)',
      padding: 'var(--space-md)',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--elevation-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      lineHeight: 'var(--text-caption-mono-line)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, s.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-display-md-size)',
      lineHeight: 'var(--text-display-md-line)',
      fontWeight: 'var(--ds-weight-semibold)',
      letterSpacing: 'var(--text-display-md-tracking)'
    }
  }, s.value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      color: 'var(--text-faint)'
    }
  }, s.delta)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.35fr 1fr',
      gap: 'var(--space-lg)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Production deployment"), /*#__PURE__*/React.createElement(InlineLink, {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav('deployments');
    },
    style: {
      fontSize: 'var(--text-body-sm-size)'
    }
  }, "All deployments")), /*#__PURE__*/React.createElement(Card, {
    size: "md",
    elevation: 2,
    style: {
      gap: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--ds-gradient-develop)',
      flex: '0 0 auto'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-body-md-size)',
      lineHeight: 'var(--text-body-md-line)',
      fontWeight: 'var(--ds-weight-medium)'
    }
  }, "acme-web.datameneses.com"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      color: 'var(--text-mute)'
    }
  }, "main \xB7 a91f0c2 \xB7 3.2s build")), /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "Ready")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border-hairline)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-xs)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "md",
    variant: "secondary",
    wide: true
  }, "Rollback"), /*#__PURE__*/React.createElement(Button, {
    size: "md",
    variant: "secondary",
    wide: true
  }, "View logs"), /*#__PURE__*/React.createElement(Button, {
    size: "md",
    variant: "secondary",
    wide: true
  }, "Redeploy"))), /*#__PURE__*/React.createElement(DataTable, {
    columns: [{
      key: 'name',
      label: 'Deployment'
    }, {
      key: 'status',
      label: 'Status'
    }, {
      key: 'sha',
      label: 'Commit',
      mono: true
    }, {
      key: 'age',
      label: 'Age',
      align: 'right'
    }],
    rows: RECENT
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Deploy from your terminal"), /*#__PURE__*/React.createElement(CodeBlock, {
    filename: "Terminal",
    prompt: "$",
    lines: ['datameneses link', {
      text: '✓ Linked to acme-web',
      dim: true
    }, '', 'datameneses deploy --prod', {
      text: '✓ https://acme-web.datameneses.com',
      dim: true
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 'var(--space-xs)'
    }
  }), /*#__PURE__*/React.createElement(SectionLabel, null, "Usage this cycle"), /*#__PURE__*/React.createElement(Card, {
    tone: "soft",
    size: "md",
    elevation: 1,
    style: {
      gap: 'var(--space-sm)'
    }
  }, [['Bandwidth', '182 GB', '1 TB', 18], ['Build minutes', '1,940', '40,000', 5], ['Edge requests', '4.1M', '10M', 41]].map(([label, used, cap, pct]) => /*#__PURE__*/React.createElement("div", {
    key: label,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 'var(--text-body-sm-size)',
      letterSpacing: 'var(--text-body-sm-tracking)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-ink)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 12,
      color: 'var(--text-mute)'
    }
  }, used, " / ", cap)), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4,
      borderRadius: 2,
      background: 'var(--ds-gray-300)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: pct + '%',
      height: '100%',
      background: 'var(--ds-primary)'
    }
  }))))))));
}
Object.assign(window, {
  Overview
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/Overview.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/Settings.jsx
try { (() => {
const {
  Card,
  Input,
  Button,
  Badge,
  Icon,
  Modal,
  CodeBlock
} = window.GradientDesignSystem_bc2652;
function Row({
  label,
  hint,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '220px 1fr',
      gap: 'var(--space-lg)',
      alignItems: 'start',
      paddingBottom: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      fontWeight: 'var(--ds-weight-medium)'
    }
  }, label), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-caption-size)',
      lineHeight: 'var(--text-caption-line)',
      color: 'var(--text-mute)'
    }
  }, hint)), /*#__PURE__*/React.createElement("div", null, children));
}
function Settings({
  PageHeader,
  SectionLabel
}) {
  const [confirm, setConfirm] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)'
    }
  }, /*#__PURE__*/React.createElement(PageHeader, {
    title: "Settings",
    description: "Project configuration for acme-web."
  }), /*#__PURE__*/React.createElement(Card, {
    size: "lg",
    elevation: 2,
    style: {
      gap: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "General"), /*#__PURE__*/React.createElement(Row, {
    label: "Project name",
    hint: "Used in URLs and the CLI."
  }, /*#__PURE__*/React.createElement(Input, {
    defaultValue: "acme-web",
    wrapperStyle: {
      maxWidth: 380
    }
  })), /*#__PURE__*/React.createElement(Row, {
    label: "Framework",
    hint: "Detected automatically on each build."
  }, /*#__PURE__*/React.createElement(Input, {
    defaultValue: "Next.js",
    wrapperStyle: {
      maxWidth: 380
    },
    suffix: /*#__PURE__*/React.createElement(Badge, {
      tone: "info"
    }, "detected")
  })), /*#__PURE__*/React.createElement(Row, {
    label: "Root directory",
    hint: "Leave empty for the repository root."
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "./",
    wrapperStyle: {
      maxWidth: 380
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 'var(--space-xs)',
      borderTop: '1px solid var(--border-hairline)',
      paddingTop: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "md",
    variant: "secondary",
    wide: true
  }, "Discard"), /*#__PURE__*/React.createElement(Button, {
    size: "md",
    wide: true
  }, "Save"))), /*#__PURE__*/React.createElement(Card, {
    size: "lg",
    elevation: 2,
    style: {
      gap: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Environment variables"), [['DATABASE_URL', 'Production, Preview'], ['STRIPE_SECRET_KEY', 'Production'], ['NEXT_PUBLIC_API_URL', 'All environments']].map(([k, envs]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-sm)',
      paddingBottom: 'var(--space-sm)',
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 14,
    style: {
      color: 'var(--text-faint)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 13,
      color: 'var(--text-ink)',
      flex: 1
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: 'var(--text-mute)'
    }
  }, envs), /*#__PURE__*/React.createElement(Button, {
    size: "md",
    variant: "secondary",
    wide: true
  }, "Edit"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-xs)'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    size: "sm",
    placeholder: "KEY",
    wrapperStyle: {
      width: 220
    }
  }), /*#__PURE__*/React.createElement(Input, {
    size: "sm",
    placeholder: "value",
    wrapperStyle: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Button, {
    size: "md",
    variant: "secondary",
    wide: true
  }, "Add"))), /*#__PURE__*/React.createElement(Card, {
    size: "lg",
    elevation: 2,
    style: {
      gap: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Build command"), /*#__PURE__*/React.createElement(CodeBlock, {
    filename: "Build",
    copyable: false,
    lines: ['npm run build', {
      text: '# output directory: .next',
      dim: true
    }]
  })), /*#__PURE__*/React.createElement(Card, {
    size: "lg",
    elevation: 2,
    style: {
      gap: 'var(--space-sm)'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Danger zone"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-body-sm-size)',
      fontWeight: 'var(--ds-weight-medium)'
    }
  }, "Delete this project"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-caption-size)',
      lineHeight: 'var(--text-caption-line)',
      color: 'var(--text-mute)'
    }
  }, "Removes all deployments, domains and environment variables. This cannot be undone.")), /*#__PURE__*/React.createElement(Button, {
    size: "md",
    variant: "secondary",
    wide: true,
    onClick: () => setConfirm(true),
    style: {
      color: 'var(--status-error)',
      borderColor: 'var(--status-error-soft)'
    }
  }, "Delete project"))), /*#__PURE__*/React.createElement(Modal, {
    open: confirm,
    width: 440,
    title: "Delete acme-web?",
    description: "Type the project name to confirm. This removes 214 deployments and 4 domains.",
    onClose: () => setConfirm(false),
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      size: "md",
      variant: "secondary",
      wide: true,
      onClick: () => setConfirm(false)
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      wide: true,
      onClick: () => setConfirm(false)
    }, "Delete project"))
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "acme-web"
  })));
}
Object.assign(window, {
  Settings
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/Settings.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Home.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  HeroBand,
  Band,
  Banner,
  LogoStrip,
  Button,
  Card,
  CodeBlock,
  TemplateCard,
  TabPill,
  Badge,
  Icon,
  InlineLink
} = window.GradientDesignSystem_bc2652;
const FEATURES = [{
  icon: 'globe',
  eyebrow: 'EDGE NETWORK',
  title: 'Global by default.',
  body: 'Every deploy lands in 40 regions. No config, no region picker, no cold starts on the critical path.'
}, {
  icon: 'git-branch',
  eyebrow: 'PREVIEWS',
  title: 'A URL per branch.',
  body: 'Push a branch and get an immutable preview URL. Share it in the PR; it stays live until you merge.'
}, {
  icon: 'gauge',
  eyebrow: 'BUILDS',
  title: 'Incremental by design.',
  body: 'Builds are cached, parallelised and content-addressed. Most deploys finish in under four seconds.'
}];
const TEMPLATES = [{
  name: 'Commerce Starter',
  framework: 'Next.js',
  gradient: 'preview'
}, {
  name: 'Docs Site',
  framework: 'Astro',
  gradient: 'develop'
}, {
  name: 'Marketing Page',
  framework: 'Remix',
  gradient: 'ship'
}, {
  name: 'Dashboard Kit',
  framework: 'SvelteKit',
  gradient: 'develop'
}, {
  name: 'Blog Engine',
  framework: 'Nuxt',
  gradient: 'preview'
}];
function Home({
  onNav
}) {
  const [tab, setTab] = React.useState('Apps');
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(HeroBand, {
    badge: /*#__PURE__*/React.createElement(Banner, {
      href: "#"
    }, "Introducing Edge Functions ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 12
    })),
    title: "Ship products, not infrastructure.",
    lead: "Push to git and every branch gets a URL. You keep writing code; we keep the servers boring.",
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      wide: true,
      onClick: () => onNav('pricing')
    }, "Start deploying"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      wide: true,
      iconRight: /*#__PURE__*/React.createElement(Icon, {
        name: "arrow-up-right",
        size: 16
      })
    }, "Read the docs")),
    footnote: "No credit card required"
  }), /*#__PURE__*/React.createElement(LogoStrip, {
    label: "Trusted by engineering teams",
    logos: ['Northwind', 'Contoso', 'Initech', 'Umbra', 'Lumon']
  }), /*#__PURE__*/React.createElement(Band, {
    tone: "soft",
    eyebrow: "Platform",
    title: "Your product, shipped.",
    lead: "Three things you stop thinking about the day you move over."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--ds-gap)'
    }
  }, FEATURES.map(feat => /*#__PURE__*/React.createElement(Card, {
    key: feat.title,
    eyebrow: feat.eyebrow,
    title: feat.title
  }, /*#__PURE__*/React.createElement(Icon, {
    name: feat.icon,
    size: 20,
    style: {
      color: 'var(--text-faint)',
      order: -1,
      marginBottom: 'var(--space-xs)'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      letterSpacing: 'var(--text-body-sm-tracking)',
      color: 'var(--text-body)'
    }
  }, feat.body))))), /*#__PURE__*/React.createElement(Band, {
    tone: "ink",
    eyebrow: "Workloads",
    title: "One platform for every workload.",
    lead: "Static sites, server rendering, cron jobs, queues and edge middleware \u2014 one deploy command, one dashboard."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-xl)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(CodeBlock, {
    filename: "Terminal",
    prompt: "$",
    copyable: false,
    lines: ['datameneses deploy --prod', {
      text: '',
      dim: true
    }, {
      text: '✓ Uploaded 214 files in 0.8s',
      dim: true
    }, {
      text: '✓ Build completed in 3.2s',
      dim: true
    }, {
      text: '✓ Assigned 3 domains',
      dim: true
    }, {
      text: '',
      dim: true
    }, {
      text: 'https://acme-web.datameneses.com',
      dim: true
    }],
    style: {
      boxShadow: 'inset 0 0 0 1px var(--border-code)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-md)'
    }
  }, [['Zero-config framework detection', 'terminal'], ['Rollback to any deploy, instantly', 'clock'], ['Environment variables per branch', 'shield'], ['Logs and traces without an agent', 'database']].map(([label, icon]) => /*#__PURE__*/React.createElement("div", {
    key: label,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-sm)',
      color: 'var(--ds-gray-400)',
      fontSize: 'var(--text-body-md-size)',
      lineHeight: 'var(--text-body-md-line)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 16,
    style: {
      color: 'var(--ds-gray-600)'
    }
  }), label))))), /*#__PURE__*/React.createElement(Band, {
    eyebrow: "Templates",
    title: "Get started in seconds.",
    lead: "Clone a production-ready template and deploy it before your coffee lands.",
    align: "center"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-sm)',
      justifyContent: 'center',
      flexWrap: 'wrap'
    }
  }, ['Apps', 'Sites', 'Stores', 'Marketing', 'Dashboards'].map(t => /*#__PURE__*/React.createElement(TabPill, {
    key: t,
    active: tab === t,
    onClick: () => setTab(t)
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
      gap: 'var(--space-md)',
      width: '100%'
    }
  }, TEMPLATES.map(t => /*#__PURE__*/React.createElement(TemplateCard, _extends({
    key: t.name
  }, t, {
    onClick: () => onNav('templates')
  })))), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    wide: true,
    onClick: () => onNav('templates'),
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 16
    })
  }, "Browse all templates")), /*#__PURE__*/React.createElement(Band, {
    tone: "soft",
    mesh: true,
    align: "center",
    title: "Start deploying today.",
    lead: "Your first deploy takes about 20 seconds.",
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      wide: true,
      onClick: () => onNav('pricing')
    }, "Start deploying"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      wide: true
    }, "Talk to sales"))
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-sans)',
      fontSize: 'var(--text-body-sm-size)',
      lineHeight: 'var(--text-body-sm-line)',
      color: 'var(--text-body)'
    }
  }, "Already running somewhere else? See the ", /*#__PURE__*/React.createElement(InlineLink, {
    href: "#"
  }, "migration guide"), ".")));
}
Object.assign(window, {
  Home
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Pricing.jsx
try { (() => {
const {
  Band,
  PricingCard,
  DataTable,
  Icon,
  Button,
  Badge
} = window.GradientDesignSystem_bc2652;
const check = /*#__PURE__*/React.createElement(Icon, {
  name: "check",
  size: 15,
  style: {
    color: 'var(--text-ink)'
  }
});
const dash = /*#__PURE__*/React.createElement("span", {
  style: {
    color: 'var(--text-faint)'
  }
}, "\u2014");
const COLS = [{
  key: 'feature',
  label: 'Feature'
}, {
  key: 'hobby',
  label: 'Hobby',
  align: 'center'
}, {
  key: 'pro',
  label: 'Pro',
  align: 'center'
}, {
  key: 'ent',
  label: 'Enterprise',
  align: 'center'
}];
const ROWS = [{
  feature: 'Projects',
  hobby: '3',
  pro: 'Unlimited',
  ent: 'Unlimited'
}, {
  feature: 'Bandwidth',
  hobby: '100 GB',
  pro: '1 TB',
  ent: 'Custom'
}, {
  feature: 'Build minutes',
  hobby: '6,000',
  pro: '40,000',
  ent: 'Custom'
}, {
  feature: 'Preview deploys',
  hobby: check,
  pro: check,
  ent: check
}, {
  feature: 'Priority builds',
  hobby: dash,
  pro: check,
  ent: check
}, {
  feature: 'SSO and SCIM',
  hobby: dash,
  pro: dash,
  ent: check
}, {
  feature: 'Audit logs',
  hobby: dash,
  pro: dash,
  ent: check
}, {
  feature: 'Support',
  hobby: 'Community',
  pro: 'Email',
  ent: 'Dedicated'
}];
function Pricing({
  onNav
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Band, {
    tone: "soft",
    align: "center",
    eyebrow: "Pricing",
    title: "Priced per seat, not per surprise.",
    lead: "Start free. Move to Pro when previews start doing real work."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--ds-gap)',
      width: '100%',
      maxWidth: 1080,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement(PricingCard, {
    tier: "Hobby",
    price: "$0",
    description: "For side projects and prototypes.",
    features: ['3 projects', '100 GB bandwidth', 'Preview deploys', 'Community support'],
    cta: "Start free"
  }), /*#__PURE__*/React.createElement(PricingCard, {
    featured: true,
    tier: "Pro",
    price: "$20",
    description: "For teams shipping every day.",
    features: ['Unlimited projects', '1 TB bandwidth', 'Priority builds', 'Email support', 'Password-protected previews'],
    cta: "Start Pro trial"
  }), /*#__PURE__*/React.createElement(PricingCard, {
    tier: "Enterprise",
    price: "Custom",
    period: "",
    description: "For regulated and high-volume workloads.",
    features: ['Everything in Pro', 'SSO and SCIM', 'Audit logs', 'Dedicated support', '99.99% uptime SLA'],
    cta: "Talk to sales"
  }))), /*#__PURE__*/React.createElement(Band, {
    tight: true,
    title: "Compare every plan.",
    lead: "No asterisks. No overage traps."
  }, /*#__PURE__*/React.createElement(DataTable, {
    columns: COLS,
    rows: ROWS
  })), /*#__PURE__*/React.createElement(Band, {
    tone: "ink",
    align: "center",
    tight: true,
    title: "Still deciding?",
    lead: "Deploy something on the free plan and see how it feels.",
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      wide: true,
      onClick: () => onNav('templates')
    }, "Browse templates"))
  }));
}
Object.assign(window, {
  Pricing
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Pricing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/SiteChrome.jsx
try { (() => {
const {
  NavBar,
  NavLink,
  NavButton,
  Footer,
  Icon
} = window.GradientDesignSystem_bc2652;
function SiteNav({
  page,
  onNav
}) {
  return /*#__PURE__*/React.createElement(NavBar, {
    links: ['Products', 'Templates', 'Docs', 'Pricing', 'Changelog'].map(l => /*#__PURE__*/React.createElement(NavLink, {
      key: l,
      active: l.toLowerCase() === page,
      href: "#",
      onClick: e => {
        e.preventDefault();
        onNav(l.toLowerCase());
      }
    }, l)),
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(NavButton, {
      variant: "askAi",
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "sparkles",
        size: 13
      })
    }, "Ask AI"), /*#__PURE__*/React.createElement(NavButton, {
      variant: "login"
    }, "Log In"), /*#__PURE__*/React.createElement(NavButton, {
      variant: "signup"
    }, "Sign Up"))
  });
}
function SiteFooter() {
  return /*#__PURE__*/React.createElement(Footer, {
    note: "Ship products, not infrastructure.",
    columns: [{
      label: 'Product',
      links: [{
        label: 'Deployments'
      }, {
        label: 'Edge Network'
      }, {
        label: 'Analytics'
      }, {
        label: 'Storage'
      }]
    }, {
      label: 'Developers',
      links: [{
        label: 'Documentation'
      }, {
        label: 'CLI reference'
      }, {
        label: 'Templates'
      }, {
        label: 'Changelog'
      }]
    }, {
      label: 'Company',
      links: [{
        label: 'About'
      }, {
        label: 'Careers'
      }, {
        label: 'Blog'
      }, {
        label: 'Contact'
      }]
    }, {
      label: 'Legal',
      links: [{
        label: 'Privacy'
      }, {
        label: 'Terms'
      }, {
        label: 'Security'
      }, {
        label: 'DPA'
      }]
    }]
  });
}
Object.assign(window, {
  SiteNav,
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/SiteChrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Templates.jsx
try { (() => {
const {
  Band,
  TemplateCard,
  TabPill,
  Input,
  Icon,
  Badge,
  Button
} = window.GradientDesignSystem_bc2652;
const ALL = [{
  name: 'Commerce Starter',
  framework: 'Next.js',
  gradient: 'preview',
  cat: 'Stores'
}, {
  name: 'Headless Storefront',
  framework: 'Next.js',
  gradient: 'ship',
  cat: 'Stores'
}, {
  name: 'Docs Site',
  framework: 'Astro',
  gradient: 'develop',
  cat: 'Sites'
}, {
  name: 'Marketing Page',
  framework: 'Remix',
  gradient: 'ship',
  cat: 'Marketing'
}, {
  name: 'Dashboard Kit',
  framework: 'SvelteKit',
  gradient: 'develop',
  cat: 'Dashboards'
}, {
  name: 'Blog Engine',
  framework: 'Nuxt',
  gradient: 'preview',
  cat: 'Sites'
}, {
  name: 'Auth Starter',
  framework: 'Next.js',
  gradient: 'develop',
  cat: 'Apps'
}, {
  name: 'Realtime Chat',
  framework: 'SolidStart',
  gradient: 'preview',
  cat: 'Apps'
}, {
  name: 'Analytics Board',
  framework: 'Remix',
  gradient: 'ship',
  cat: 'Dashboards'
}, {
  name: 'Landing Kit',
  framework: 'Astro',
  gradient: 'develop',
  cat: 'Marketing'
}];
function Templates() {
  const [tab, setTab] = React.useState('All');
  const [q, setQ] = React.useState('');
  const shown = ALL.filter(t => (tab === 'All' || t.cat === tab) && t.name.toLowerCase().includes(q.toLowerCase()));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Band, {
    tone: "soft",
    tight: true,
    eyebrow: "Templates",
    title: "Deploy a working app in one click.",
    lead: "Every template is a real repository. Clone it, push to it, own it."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-md)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    size: "md",
    placeholder: "Search templates\u2026",
    value: q,
    onChange: e => setQ(e.target.value),
    prefix: /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 14
    }),
    wrapperStyle: {
      width: 280
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-xs)',
      flexWrap: 'wrap'
    }
  }, ['All', 'Apps', 'Sites', 'Stores', 'Marketing', 'Dashboards'].map(t => /*#__PURE__*/React.createElement(TabPill, {
    key: t,
    active: tab === t,
    onClick: () => setTab(t)
  }, t))))), /*#__PURE__*/React.createElement(Band, {
    tight: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-xs)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 'var(--text-caption-mono-size)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, shown.length, " templates"), tab !== 'All' && /*#__PURE__*/React.createElement(Badge, null, tab)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
      gap: 'var(--space-md)'
    }
  }, shown.map(t => /*#__PURE__*/React.createElement(TemplateCard, {
    key: t.name,
    name: t.name,
    framework: t.framework,
    gradient: t.gradient
  }))), shown.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-3xl)',
      textAlign: 'center',
      color: 'var(--text-mute)',
      fontSize: 'var(--text-body-sm-size)'
    }
  }, "No templates match that search.")));
}
Object.assign(window, {
  Templates
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Templates.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.NavButton = __ds_scope.NavButton;

__ds_ns.TabPill = __ds_scope.TabPill;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.Modal = __ds_scope.Modal;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Band = __ds_scope.Band;

__ds_ns.Banner = __ds_scope.Banner;

__ds_ns.HeroBand = __ds_scope.HeroBand;

__ds_ns.InlineLink = __ds_scope.InlineLink;

__ds_ns.LogoStrip = __ds_scope.LogoStrip;

__ds_ns.MeshGradient = __ds_scope.MeshGradient;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.NavLink = __ds_scope.NavLink;

__ds_ns.SidebarRow = __ds_scope.SidebarRow;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.CodeBlock = __ds_scope.CodeBlock;

__ds_ns.PricingCard = __ds_scope.PricingCard;

__ds_ns.TemplateCard = __ds_scope.TemplateCard;

})();
