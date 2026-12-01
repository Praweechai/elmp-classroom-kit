"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = require("react");
var _propTypes = _interopRequireDefault(require("prop-types"));
var _icons = require("@openedx/paragon/icons");
var _KitIcon = _interopRequireDefault(require("./KitIcon"));
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// The Classroom's own dropdown (owner 2026-12-01: no browser-default <select>): a button + list in the menu look.
// ARIA select-only combobox: focus stays on the button; arrows / Home / End / first letters move, Enter or Space
// picks, Esc closes, Tab picks and moves on.
const Dropdown = ({
  id,
  label,
  value,
  options,
  onChange,
  hideLabel = false,
  className = ''
}) => {
  const auto = (0, _react.useId)();
  const base = id || auto;
  const root = (0, _react.useRef)(null);
  const list = (0, _react.useRef)(null);
  const typed = (0, _react.useRef)({
    text: '',
    at: 0
  });
  const [open, setOpen] = (0, _react.useState)(false);
  const [active, setActive] = (0, _react.useState)(0);
  const picked = Math.max(0, options.findIndex(o => o.value === value));
  (0, _react.useEffect)(() => {
    if (!open) {
      return undefined;
    }
    const away = e => {
      if (!root.current?.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', away);
    return () => document.removeEventListener('mousedown', away);
  }, [open]);
  (0, _react.useEffect)(() => {
    if (open) {
      list.current?.children[active]?.scrollIntoView?.({
        block: 'nearest'
      });
    }
  }, [open, active]);
  const show = (index = picked) => {
    setActive(index);
    setOpen(true);
  };
  const pick = index => {
    setOpen(false);
    const option = options[index];
    if (option && option.value !== value) {
      onChange(option.value);
    }
  };
  const find = key => {
    const now = Date.now();
    typed.current = {
      text: now - typed.current.at > 700 ? key : typed.current.text + key,
      at: now
    };
    return options.findIndex(o => o.label.toLowerCase().startsWith(typed.current.text.toLowerCase()));
  };
  const onKeyDown = e => {
    const last = options.length - 1;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    const go = i => {
      e.preventDefault();
      setActive(Math.min(last, Math.max(0, i)));
    };
    if (e.key === 'ArrowDown') {
      go(active + 1);
    } else if (e.key === 'ArrowUp') {
      go(active - 1);
    } else if (e.key === 'Home') {
      go(0);
    } else if (e.key === 'End') {
      go(last);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pick(active);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
    } else if (e.key === 'Tab') {
      pick(active);
    } else if (e.key.length === 1) {
      const i = find(e.key);
      if (i >= 0) {
        go(i);
      }
    }
  };
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: `cls3-drop ${className}`,
    ref: root,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
      id: `${base}-l`,
      className: hideLabel ? 'cls-sr' : 'cls3-drop__label',
      children: label
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "cls3-drop__box",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
        type: "button",
        id: base,
        className: "cls3-drop__btn",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        "aria-controls": `${base}-list`,
        "aria-labelledby": `${base}-l ${base}-v`,
        "aria-activedescendant": open ? `${base}-${active}` : undefined,
        onClick: () => open ? setOpen(false) : show(),
        onKeyDown: onKeyDown,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          id: `${base}-v`,
          children: options[picked]?.label
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
          src: _icons.KeyboardArrowDown,
          size: 18
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
        id: `${base}-list`,
        ref: list,
        className: "cls3-menu cls3-menu--right cls3-drop__list",
        role: "listbox",
        "aria-labelledby": `${base}-l`,
        hidden: !open,
        children: options.map((o, i) =>
        /*#__PURE__*/
        // the keyboard is handled on the button (focus never enters the list)
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus
        (0, _jsxRuntime.jsxs)("li", {
          id: `${base}-${i}`,
          role: "option",
          "aria-selected": o.value === value,
          className: `cls3-menu__item${i === active ? ' is-active' : ''}`,
          onMouseEnter: () => setActive(i),
          onMouseDown: e => e.preventDefault(),
          onClick: () => pick(i),
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            children: o.label
          }), o.value === value && /*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
            src: _icons.Check,
            size: 16
          })]
        }, o.value))
      })]
    })]
  });
};
Dropdown.propTypes = {
  id: _propTypes.default.string,
  label: _propTypes.default.string.isRequired,
  value: _propTypes.default.string.isRequired,
  options: _propTypes.default.arrayOf(_propTypes.default.shape({
    value: _propTypes.default.string.isRequired,
    label: _propTypes.default.string.isRequired
  })).isRequired,
  onChange: _propTypes.default.func.isRequired,
  hideLabel: _propTypes.default.bool,
  className: _propTypes.default.string
};
var _default = exports.default = Dropdown;