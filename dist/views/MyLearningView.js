"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.toCard = exports.pickResume = exports.openDeadlines = exports.entryToCard = exports.default = exports.allCards = exports.MyLearningSkeleton = exports.ContinueRow = void 0;
var _react = require("react");
var _propTypes = _interopRequireDefault(require("prop-types"));
var _icons = require("@openedx/paragon/icons");
var _i18n = require("../i18n");
var _CourseCard = _interopRequireWildcard(require("../components/CourseCard2"));
var _Dashboard = require("../components/Dashboard");
var _Dropdown = _interopRequireDefault(require("../components/Dropdown"));
var _Feedback = require("../components/Feedback");
var _KitIcon = _interopRequireDefault(require("../components/KitIcon"));
var _LinkContext = require("../components/LinkContext");
var _Learner = require("../components/Learner21");
var _jsxRuntime = require("react/jsx-runtime");
const _excluded = ["open", "courseKey"],
  _excluded2 = ["open", "courseKey"];
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); } // S-100 My Learning (owner 2026-12-01): greeting + overdue alert, "Pick up where you left off" + upcoming deadlines,
// then EVERY course in one list: status tabs with counts, search, category, sort, grid / list. There is no Courses
// page any more: Explore (?category=) and the top-bar search (?q=) land here.
// Removed on the owner's word: daily goal + streak, next quizzes, achievements, the four status cards.
// Plan 11.6 (owner 2026-12-07, phone-rules): opens on "To do" (finished courses wait under "Completed"), three counts
// in one row, a one-line "up to date", a one-row Continue, deadlines only for courses not finished, plain covers.
const SORTS = {
  due: _i18n.messages.mlSortDue,
  recent: _i18n.messages.mlSortRecent,
  progress: _i18n.messages.mlSortProgress,
  title: _i18n.messages.mlSortTitle
};

// CA-11 course (+ CA-11 deadline, + CA-15 entry when Part 2 is on) → CourseCard2 props.
const toCard = (course, {
  deadline,
  entry,
  locale
}) => {
  const progress = entry?.progress_pct ?? (0, _Dashboard.pctOf)(course.units_done, course.units_total);
  let status = course.status === 'passed' ? 'completed' : course.status;
  const soon = deadline && deadline.days_left >= 0 && deadline.days_left <= 7;
  if (soon && status === 'in_progress') {
    status = 'due_soon';
  }
  return {
    courseKey: course.course_key,
    code: course.code,
    title: (0, _i18n.localized)(course.title, locale),
    category: entry?.category || course.category,
    coverUrl: entry?.cover_url || course.image_url || undefined,
    colour: entry?.colour || undefined,
    required: Boolean(course.required),
    status,
    progress,
    units: course.units_total ?? entry?.units_total,
    hours: entry?.hours,
    dueAt: deadline?.due_at || entry?.due_at || undefined,
    lastActivityAt: entry?.last_activity_at || course.last_activity_at || undefined,
    href: course.href,
    resumeHref: course.resume_href,
    daysLeft: deadline?.days_left,
    nextTitle: (0, _i18n.localized)(course.next_title, locale) || undefined
  };
};
exports.toCard = toCard;
const sorters = {
  recent: (a, b) => (b.lastActivityAt || '').localeCompare(a.lastActivityAt || ''),
  due: (a, b) => (a.dueAt || '9999').localeCompare(b.dueAt || '9999'),
  progress: (a, b) => b.progress - a.progress,
  title: (a, b) => a.title.localeCompare(b.title)
};

// The course to continue now: overdue first (most late), then in progress (most recent), then to do (soonest due).
const pickResume = cards => {
  const by = tone => cards.filter(c => (0, _Learner.statusTone)(c.status) === tone);
  return by('overdue').sort(sorters.due)[0] || by('progress').sort(sorters.recent)[0] || by('todo').sort(sorters.due)[0] || null;
};
exports.pickResume = pickResume;
const DAY = 86400000;
// CA-15 entry (a course the learner may take but is not in yet) → CourseCard2 props.
const entryToCard = (e, {
  locale,
  now = new Date()
}) => {
  let status = e.learner_status || 'not_started';
  const left = e.due_at ? (new Date(e.due_at).getTime() - now.getTime()) / DAY : null;
  if (status === 'in_progress' && left !== null && left >= 0 && left <= 7) {
    status = 'due_soon';
  }
  return {
    courseKey: e.course_key,
    code: e.code,
    title: (0, _i18n.localized)(e.title, locale),
    category: e.category,
    coverUrl: e.cover_url || undefined,
    colour: e.colour || undefined,
    required: Boolean(e.required),
    status,
    progress: e.progress_pct || 0,
    units: e.units_total,
    hours: e.hours,
    dueAt: e.due_at || undefined,
    lastActivityAt: e.last_activity_at || undefined,
    href: e.href
  };
};

// CA-11 courses first, then the CA-15 courses that are not among them.
exports.entryToCard = entryToCard;
const allCards = ({
  dashboard,
  catalogue,
  locale,
  now
}) => {
  const d = dashboard || {};
  const entries = Object.fromEntries((catalogue || []).map(e => [e.course_key, e]));
  const mine = new Set((d.courses || []).map(c => c.course_key));
  return [...(d.courses || []).map(c => toCard(c, {
    deadline: (d.deadlines || []).find(x => x.course_key === c.course_key),
    entry: entries[c.course_key],
    locale
  })), ...(catalogue || []).filter(e => !mine.has(e.course_key)).map(e => _objectSpread(_objectSpread({}, entryToCard(e, {
    locale,
    now
  })), {}, {
    open: !e.enrolled && !e.required
  }))];
};
exports.allCards = allCards;
const catKey = c => (typeof c.category === 'object' ? c.category?.key : c.category) || 'general';
const MyLearningSkeleton = () => /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
  className: "cls3-v2",
  "aria-busy": "true",
  children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
    width: "40%",
    height: 34
  }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
    className: "cls3-counts",
    children: [0, 1, 2].map(i => /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
      height: 56,
      radius: 10
    }, i))
  }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
    height: 72,
    radius: 12
  }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
    height: 40,
    radius: 10
  }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
    className: "cls3-cards cls3-cards--grid cls3-cards--wide",
    children: [0, 1, 2, 3].map(i => /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
      height: 170,
      radius: 12
    }, i))
  })]
});

// Course codes in the thumb: "BLS101" → "BLS".
exports.MyLearningSkeleton = MyLearningSkeleton;
const shortCode = code => (code || '').replace(/\d+$/, '').slice(0, 4);
const COVER = c => ({
  background: c.colour || 'var(--cls-action)'
});

// The course to continue, as one row (Plan 11.6: was a 260 px hero).
const ContinueRow = ({
  card,
  minutesLeft
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const Link = (0, _LinkContext.useLinkComponent)();
  const t = (m, v) => intl.formatMessage(m, v);
  const tone = (0, _Learner.statusTone)(card.status);
  const started = card.progress > 0;
  const late = card.daysLeft < 0 ? -card.daysLeft : 0;
  const line = [card.nextTitle, late > 0 && t(_i18n.messages.daysLate, {
    n: late
  }), !late && minutesLeft > 0 && t(_i18n.messages.v2MinLeft, {
    n: minutesLeft
  }), !card.nextTitle && t(_i18n.messages.v2PctDone, {
    pct: Math.round(card.progress)
  })].filter(Boolean).join(' · ');
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(Link, {
    className: `cls3-cont cls3-tone--${tone} cls3-st--${card.status} cls3-lift`,
    href: card.resumeHref || card.href,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
      className: "cls3-thumb",
      style: COVER(card),
      "aria-hidden": "true",
      children: shortCode(card.code)
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
      className: "cls3-cont__txt",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
        children: card.title
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("small", {
        className: late ? 'is-late' : undefined,
        children: line
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
        className: "cls3-mini-bar",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0, _jsxRuntime.jsx)("i", {
          style: {
            width: `${Math.round(card.progress)}%`
          }
        })
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
      className: "cls-btn cls-btn--primary cls-btn--sm",
      children: t(started ? _i18n.messages.continue : _i18n.messages.start)
    })]
  });
};
exports.ContinueRow = ContinueRow;
ContinueRow.propTypes = {
  card: _propTypes.default.shape({
    code: _propTypes.default.string,
    title: _propTypes.default.string,
    status: _propTypes.default.string,
    progress: _propTypes.default.number,
    href: _propTypes.default.string,
    resumeHref: _propTypes.default.string,
    nextTitle: _propTypes.default.string,
    daysLeft: _propTypes.default.number,
    colour: _propTypes.default.string
  }).isRequired,
  minutesLeft: _propTypes.default.number
};

// Deadlines of courses that are not finished (Plan 11.6 bug: a course completed on 30 Nov was listed with Continue).
const openDeadlines = (deadlines, cards) => {
  const byKey = Object.fromEntries(cards.filter(c => c.courseKey).map(c => [c.courseKey, c]));
  return (deadlines || []).filter(d => {
    const c = byKey[d.course_key];
    return d.status !== 'completed' && (!c || (0, _Learner.statusTone)(c.status) !== 'done');
  }).sort((a, b) => (a.days_left ?? 0) - (b.days_left ?? 0));
};
exports.openDeadlines = openDeadlines;
const DeadlineRows = ({
  items,
  cards,
  limit = 4
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const Link = (0, _LinkContext.useLinkComponent)();
  const t = (m, v) => intl.formatMessage(m, v);
  const byKey = Object.fromEntries(cards.filter(c => c.courseKey).map(c => [c.courseKey, c]));
  return /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
    className: "cls3-dl2",
    children: items.slice(0, limit).map(d => {
      const left = d.days_left ?? 0;
      const card = byKey[d.course_key];
      const tone = left < 0 && 'overdue' || left <= 7 && 'soon' || 'todo';
      const title = (0, _i18n.localized)(d.title, intl.locale) || card?.title;
      return /*#__PURE__*/(0, _jsxRuntime.jsxs)("li", {
        className: `cls3-dl2__row cls3-due--${tone}`,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
          className: "cls3-dl2__date",
          "aria-hidden": "true",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
            children: (0, _i18n.formatDate)(d.due_at, intl.locale, {
              month: undefined,
              year: undefined
            })
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            children: (0, _i18n.formatDate)(d.due_at, intl.locale, {
              day: undefined,
              year: undefined
            })
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
          className: "cls3-dl2__txt",
          children: [d.href || card?.href ? /*#__PURE__*/(0, _jsxRuntime.jsx)(Link, {
            href: d.href || card.resumeHref || card.href,
            children: title
          }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
            children: title
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("small", {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
              className: "cls-sr",
              children: `${(0, _i18n.formatDate)(d.due_at, intl.locale)} · `
            }), left < 0 ? t(_i18n.messages.daysLate, {
              n: -left
            }) : t(_i18n.messages.daysLeft, {
              n: left
            })]
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          className: `cls3-chip cls3-chip--dot cls3-due-chip--${tone}`,
          children: t(tone === 'overdue' && _i18n.messages.statusOverdue || tone === 'soon' && _i18n.messages.statusDueSoon || _i18n.messages.v2StTodo)
        })]
      }, `${d.assignment_id}-${d.course_key}`);
    })
  });
};
DeadlineRows.propTypes = {
  items: _propTypes.default.arrayOf(_propTypes.default.shape({})).isRequired,
  cards: _propTypes.default.arrayOf(_propTypes.default.shape({})).isRequired,
  limit: _propTypes.default.number
};
const MyLearningView = ({
  dashboard,
  catalogue,
  status = 'ready',
  firstName,
  now,
  onRetry,
  initialQuery = '',
  initialCategory = 'all'
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const t = (m, v) => intl.formatMessage(m, v);
  const [sort, setSort] = (0, _react.useState)('due');
  const [layout, setLayout] = (0, _react.useState)('grid');
  const [tab, setTab] = (0, _react.useState)('todo');
  const [q, setQ] = (0, _react.useState)(initialQuery);
  const [cat, setCat] = (0, _react.useState)(initialCategory || 'all');
  const d = dashboard || {};
  const pageRef = (0, _Learner.usePageEnter)([status]);
  const list = (0, _react.useRef)(null);
  const loading = status === 'loading';

  // came from Explore or the top-bar search → show the list straight away
  (0, _react.useEffect)(() => {
    if (!loading && (initialQuery || initialCategory && initialCategory !== 'all')) {
      list.current?.scrollIntoView?.({
        block: 'start'
      });
    }
  }, [loading, initialQuery, initialCategory]);
  const cards = (0, _react.useMemo)(() => allCards({
    dashboard: d,
    catalogue,
    locale: intl.locale,
    now
  }), [d.courses, d.deadlines, catalogue, intl.locale]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) {
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(MyLearningSkeleton, {});
  }
  const down = status === 'error';
  const categories = [...new Map(cards.map(c => [catKey(c), (0, _CourseCard.categoryLabel)(c.category, intl)])).entries()];
  const category = categories.some(([k]) => k === cat) ? cat : 'all';
  const needle = q.trim().toLowerCase();
  // the tabs count what the search and the category leave, so a tab never promises more than it shows
  const found = cards.filter(c => category === 'all' || catKey(c) === category).filter(c => !needle || `${c.title} ${c.code || ''}`.toLowerCase().includes(needle));
  // courses the learner may take but was not given: their own part under the list, not a "To do"
  const given = found.filter(c => !c.open);
  const more = found.filter(c => c.open).sort(sorters.title);
  const isDone = c => (0, _Learner.statusTone)(c.status) === 'done';
  const inTab = {
    todo: c => !isDone(c),
    overdue: c => (0, _Learner.statusTone)(c.status) === 'overdue',
    done: isDone,
    all: () => true
  };
  const mine = cards.filter(c => !c.open);
  const todoAll = mine.filter(inTab.todo);
  const overdue = mine.filter(inTab.overdue).length;
  const doneAll = mine.filter(isDone).length;
  const shown = given.filter(inTab[tab] || inTab.all).sort(sorters[sort]);
  const hero = pickResume(todoAll.filter(c => c.required)) || pickResume(todoAll.filter(c => c.progress > 0));
  const heroLeft = hero?.hours ? Math.max(1, Math.round(hero.hours * 60 * (1 - hero.progress / 100))) : undefined;
  const deadlines = openDeadlines(d.deadlines, cards);
  const nextDays = deadlines.find(x => (x.days_left ?? 0) >= 0)?.days_left;
  const filtered = category !== 'all' || Boolean(needle);
  const clear = () => {
    setCat('all');
    setQ('');
  };
  const count = fn => given.filter(fn).length;
  const segs = [['todo', t(_i18n.messages.v2StTodo), count(inTab.todo)], ['done', t(_i18n.messages.statusCompleted), count(isDone)], ['all', t(_i18n.messages.mlAll), given.length]];
  const tiles = [['todo', t(_i18n.messages.v2StTodo), todoAll.length], ['overdue', t(_i18n.messages.statusOverdue), overdue], ['done', t(_i18n.messages.statusCompleted), doneAll]];
  const pick = k => {
    setTab(k);
    list.current?.scrollIntoView?.({
      block: 'start',
      behavior: 'smooth'
    });
  };
  const helloLine = todoAll.length ? [t(_i18n.messages.mlToDoN, {
    n: todoAll.length
  }), nextDays != null && t(_i18n.messages.mlNextDue, {
    n: nextDays
  })].filter(Boolean).join(' · ') : null;
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "cls3-v2 cls3-ml",
    ref: pageRef,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      className: "cls3-hello",
      "aria-label": t(_i18n.messages.shell3MyLearning),
      children: [firstName && /*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
        children: t(_i18n.messages[(0, _i18n.greetingKey)(now || new Date())], {
          name: firstName
        })
      }), !down && /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
        children: [overdue > 0 && /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
          className: "cls3-hello__alert",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
            src: _icons.Warning,
            size: 18
          }), t(_i18n.messages.v2NeedsAttention, {
            n: overdue
          })]
        }), !overdue && helloLine, !todoAll.length && /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
          className: "cls3-hello__ok",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
            src: _icons.CheckCircle,
            size: 18
          }), t(_i18n.messages.v2AllGood)]
        })]
      })]
    }), down && /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Notice, {
      onRetry: onRetry,
      children: t(_i18n.messages.notAvailable)
    }), !down && todoAll.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: "cls3-counts",
      role: "group",
      "aria-label": t(_i18n.messages.v2Tiles),
      children: tiles.map(([k, label, n]) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
        type: "button",
        className: `cls3-count cls3-count--${k}${n > 0 ? ' has-items' : ''}`,
        "aria-pressed": tab === k,
        onClick: () => pick(k),
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
          children: n
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: label
        })]
      }, k))
    }), !down && (hero || deadlines.length > 0) && /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "cls3-ml-top",
      children: [hero && /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        "aria-labelledby": "cls3-cont-h",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          id: "cls3-cont-h",
          className: "cls3-h3",
          children: t(_i18n.messages.continue)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(ContinueRow, {
          card: hero,
          minutesLeft: heroLeft
        })]
      }), deadlines.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        "aria-labelledby": "cls3-dl",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          id: "cls3-dl",
          className: "cls3-h3",
          children: t(_i18n.messages.mlDeadlines)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(DeadlineRows, {
          items: deadlines,
          cards: cards
        })]
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      ref: list,
      className: "cls3-all",
      "aria-labelledby": "cls3-mycourses",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
        id: "cls3-mycourses",
        className: "cls3-h3",
        children: t(_i18n.messages.v2MyCourses)
      }), !down && /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "cls3-seg",
        role: "group",
        "aria-label": t(_i18n.messages.mlView),
        children: segs.map(([k, label, n]) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
          type: "button",
          "aria-pressed": tab === k || k === 'todo' && tab === 'overdue',
          onClick: () => setTab(k),
          children: [label, /*#__PURE__*/(0, _jsxRuntime.jsx)("small", {
            children: n
          })]
        }, k))
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "cls3-ml-tools",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("label", {
          className: "cls3-filter",
          htmlFor: "cls3-ml-q",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
            src: _icons.Search,
            size: 18
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            className: "cls-sr",
            children: t(_i18n.messages.coursesFilterLabel)
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("input", {
            id: "cls3-ml-q",
            type: "search",
            value: q,
            placeholder: t(_i18n.messages.coursesFilter),
            onChange: e => setQ(e.target.value)
          })]
        }), categories.length > 1 && /*#__PURE__*/(0, _jsxRuntime.jsx)(_Dropdown.default, {
          id: "cls3-ml-cat",
          label: t(_i18n.messages.mlCategory),
          hideLabel: true,
          value: category,
          options: [{
            value: 'all',
            label: t(_i18n.messages.mlAllCategories)
          }, ...categories.map(([value, label]) => ({
            value,
            label
          }))],
          onChange: setCat
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Dropdown.default, {
          id: "cls3-sort",
          label: t(_i18n.messages.mlSort),
          hideLabel: true,
          value: sort,
          options: Object.entries(SORTS).map(([value, m]) => ({
            value,
            label: t(m)
          })),
          onChange: setSort
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
          className: "cls3-toggle",
          role: "group",
          "aria-label": t(_i18n.messages.mlView),
          children: [['grid', _icons.GridView, _i18n.messages.mlGrid], ['list', _icons.ViewList, _i18n.messages.mlList]].map(([k, icon, m]) => /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            type: "button",
            "aria-pressed": layout === k,
            "aria-label": t(m),
            onClick: () => setLayout(k),
            children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
              src: icon,
              size: 18
            })
          }, k))
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "cls-sr",
        role: "status",
        children: t(_i18n.messages.coursesCount, {
          n: shown.length
        })
      }), !down && shown.length === 0 && /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "cls3-empty",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: t(filtered && _i18n.messages.mlNoMatch || (cards.length ? _i18n.messages.mlNothingToDo : _i18n.messages.mlEmpty))
        }), filtered && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          type: "button",
          className: "cls-btn cls-btn--secondary cls-btn--sm",
          onClick: clear,
          children: t(_i18n.messages.v2ShowAll)
        }), !filtered && tab === 'todo' && count(isDone) > 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          type: "button",
          className: "cls-btn cls-btn--secondary cls-btn--sm",
          onClick: () => setTab('done'),
          children: t(_i18n.messages.mlShowCompleted, {
            n: count(isDone)
          })
        })]
      }), shown.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: `cls3-cards cls3-cards--${layout} cls3-cards--wide`,
        children: shown.map(_ref => {
          let {
              open,
              courseKey
            } = _ref,
            c = _objectWithoutProperties(_ref, _excluded);
          return /*#__PURE__*/(0, _jsxRuntime.jsx)(_CourseCard.default, _objectSpread(_objectSpread({}, c), {}, {
            layout: layout,
            now: now
          }), c.href || c.code);
        })
      }), !down && more.length > 0 && tab === 'all' && /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        className: "cls3-more",
        "aria-labelledby": "cls3-more",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          id: "cls3-more",
          className: "cls3-h3",
          children: t(_i18n.messages.mlMore)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: t(_i18n.messages.mlMoreHint)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
          className: `cls3-cards cls3-cards--${layout} cls3-cards--wide`,
          children: more.map(_ref2 => {
            let {
                open,
                courseKey
              } = _ref2,
              c = _objectWithoutProperties(_ref2, _excluded2);
            return /*#__PURE__*/(0, _jsxRuntime.jsx)(_CourseCard.default, _objectSpread(_objectSpread({}, c), {}, {
              layout: layout,
              now: now
            }), c.href || c.code);
          })
        })]
      })]
    })]
  });
};
MyLearningView.propTypes = {
  dashboard: _propTypes.default.shape({
    deadlines: _propTypes.default.arrayOf(_propTypes.default.shape({})),
    courses: _propTypes.default.arrayOf(_propTypes.default.shape({}))
  }),
  catalogue: _propTypes.default.arrayOf(_propTypes.default.shape({
    course_key: _propTypes.default.string
  })),
  // CA-15 data (Part 2)
  status: _propTypes.default.oneOf(['loading', 'ready', 'error']),
  firstName: _propTypes.default.string,
  now: _propTypes.default.instanceOf(Date),
  onRetry: _propTypes.default.func,
  initialQuery: _propTypes.default.string,
  // ?q= (top-bar search)
  initialCategory: _propTypes.default.string // ?category= (Explore)
};
var _default = exports.default = MyLearningView;