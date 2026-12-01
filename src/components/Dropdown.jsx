import {
  useEffect, useId, useRef, useState,
} from 'react';
import PropTypes from 'prop-types';
import { Check, KeyboardArrowDown } from '@openedx/paragon/icons';

import KitIcon from './KitIcon';

// The Classroom's own dropdown (owner 2026-12-01: no browser-default <select>): a button + list in the menu look.
// ARIA select-only combobox: focus stays on the button; arrows / Home / End / first letters move, Enter or Space
// picks, Esc closes, Tab picks and moves on.
const Dropdown = ({
  id, label, value, options, onChange, hideLabel = false, className = '',
}) => {
  const auto = useId();
  const base = id || auto;
  const root = useRef(null);
  const list = useRef(null);
  const typed = useRef({ text: '', at: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const picked = Math.max(0, options.findIndex((o) => o.value === value));

  useEffect(() => {
    if (!open) { return undefined; }
    const away = (e) => { if (!root.current?.contains(e.target)) { setOpen(false); } };
    document.addEventListener('mousedown', away);
    return () => document.removeEventListener('mousedown', away);
  }, [open]);

  useEffect(() => {
    if (open) { list.current?.children[active]?.scrollIntoView?.({ block: 'nearest' }); }
  }, [open, active]);

  const show = (index = picked) => { setActive(index); setOpen(true); };
  const pick = (index) => {
    setOpen(false);
    const option = options[index];
    if (option && option.value !== value) { onChange(option.value); }
  };
  const find = (key) => {
    const now = Date.now();
    typed.current = { text: now - typed.current.at > 700 ? key : typed.current.text + key, at: now };
    return options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text.toLowerCase()));
  };
  const onKeyDown = (e) => {
    const last = options.length - 1;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(); }
      return;
    }
    const go = (i) => { e.preventDefault(); setActive(Math.min(last, Math.max(0, i))); };
    if (e.key === 'ArrowDown') { go(active + 1); } else if (e.key === 'ArrowUp') { go(active - 1); } else if (e.key === 'Home') {
      go(0);
    } else if (e.key === 'End') { go(last); } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); pick(active);
    } else if (e.key === 'Escape') {
      e.preventDefault(); e.stopPropagation(); setOpen(false);
    } else if (e.key === 'Tab') { pick(active); } else if (e.key.length === 1) {
      const i = find(e.key);
      if (i >= 0) { go(i); }
    }
  };

  return (
    <div className={`cls3-drop ${className}`} ref={root}>
      <span id={`${base}-l`} className={hideLabel ? 'cls-sr' : 'cls3-drop__label'}>{label}</span>
      <div className="cls3-drop__box">
        <button
          type="button"
          id={base}
          className="cls3-drop__btn"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${base}-list`}
          aria-labelledby={`${base}-l ${base}-v`}
          aria-activedescendant={open ? `${base}-${active}` : undefined}
          onClick={() => (open ? setOpen(false) : show())}
          onKeyDown={onKeyDown}
        >
          <span id={`${base}-v`}>{options[picked]?.label}</span>
          <KitIcon src={KeyboardArrowDown} size={18} />
        </button>
        <ul
          id={`${base}-list`}
          ref={list}
          className="cls3-menu cls3-menu--right cls3-drop__list"
          role="listbox"
          aria-labelledby={`${base}-l`}
          hidden={!open}
        >
          {options.map((o, i) => (
            // the keyboard is handled on the button (focus never enters the list)
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus
            <li
              key={o.value}
              id={`${base}-${i}`}
              role="option"
              aria-selected={o.value === value}
              className={`cls3-menu__item${i === active ? ' is-active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(i)}
            >
              <span>{o.label}</span>
              {o.value === value && <KitIcon src={Check} size={16} />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

Dropdown.propTypes = {
  id: PropTypes.string,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(PropTypes.shape({
    value: PropTypes.string.isRequired, label: PropTypes.string.isRequired,
  })).isRequired,
  onChange: PropTypes.func.isRequired,
  hideLabel: PropTypes.bool,
  className: PropTypes.string,
};

export default Dropdown;
