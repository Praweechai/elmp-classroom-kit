"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.toCard = exports.pickResume = exports.entryToCard = exports.default = exports.allCards = exports.MyLearningSkeleton = void 0;
var _react = require("react");
var _propTypes = _interopRequireDefault(require("prop-types"));
var _icons = require("@openedx/paragon/icons");
var _i18n = require("../i18n");
var _CourseCard = _interopRequireWildcard(require("../components/CourseCard2"));
var _Dashboard = require("../components/Dashboard");
var _Dropdown = _interopRequireDefault(require("../components/Dropdown"));
var _Feedback = require("../components/Feedback");
var _KitIcon = _interopRequireDefault(require("../components/KitIcon"));
var _Learner = require("../components/Learner21");
var _jsxRuntime = require("react/jsx-runtime");
const _excluded = ["open"],
  _excluded2 = ["open"];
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
  }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "cls3-top2",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
      height: 260,
      radius: 24
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
      height: 260,
      radius: 16
    })]
  }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
    height: 52,
    radius: 14
  }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
    className: "cls3-cards cls3-cards--grid cls3-cards--wide",
    children: [0, 1, 2, 3].map(i => /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
      height: 320,
      radius: 16
    }, i))
  })]
});
exports.MyLearningSkeleton = MyLearningSkeleton;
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
  const [tab, setTab] = (0, _react.useState)('all');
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
  const countOf = (tone, from) => from.filter(c => (0, _Learner.statusTone)(c.status) === tone).length;
  // courses the learner may take but was not given: their own part under the list, not a "To do"
  const given = found.filter(c => !c.open);
  const more = found.filter(c => c.open).sort(sorters.title);
  const overdue = countOf('overdue', cards);
  const shown = given.filter(c => tab === 'all' || (0, _Learner.statusTone)(c.status) === tab).sort(sorters[sort]);
  const hero = pickResume(cards.filter(c => c.required)) || pickResume(cards.filter(c => c.progress > 0));
  const heroLeft = hero?.hours ? Math.max(1, Math.round(hero.hours * 60 * (1 - hero.progress / 100))) : undefined;
  const filtered = tab !== 'all' || category !== 'all' || Boolean(needle);
  const clear = () => {
    setTab('all');
    setCat('all');
    setQ('');
  };
  const tabs = [['all', t(_i18n.messages.mlAll), given.length], ..._Learner.STATUS_TONES.map(tone => [tone, t(_Learner.TONE_LABEL[tone]), countOf(tone, given)])];
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "cls3-v2",
    ref: pageRef,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      className: "cls3-hello",
      "aria-label": t(_i18n.messages.shell3MyLearning),
      children: [firstName && /*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
        children: t(_i18n.messages[(0, _i18n.greetingKey)(now || new Date())], {
          name: firstName
        })
      }), !down && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: overdue > 0 ? /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
          className: "cls3-hello__alert",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
            src: _icons.Warning,
            size: 18
          }), t(_i18n.messages.v2NeedsAttention, {
            n: overdue
          })]
        }) : t(_i18n.messages.v2AllGood)
      })]
    }), down && /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Notice, {
      onRetry: onRetry,
      children: t(_i18n.messages.notAvailable)
    }), !down && /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "cls3-top2",
      children: [hero ? /*#__PURE__*/(0, _jsxRuntime.jsx)(_Learner.ResumeHero, {
        title: hero.title,
        href: hero.resumeHref || hero.href,
        progress: Math.round(hero.progress),
        tone: (0, _Learner.statusTone)(hero.status),
        nextTitle: hero.nextTitle,
        minutesLeft: heroLeft,
        daysLate: hero.daysLeft < 0 ? -hero.daysLeft : 0
      }) : /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        className: "cls3-card2 cls3-caught cls3-rise",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          className: "cls3-caught__ic",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
            src: _icons.VerifiedUser,
            size: 34
          })
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
            children: t(_i18n.messages.mlCaughtUp)
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
            children: t(_i18n.messages.mlCaughtUpHint)
          })]
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        className: "cls3-card2 cls3-side2 cls3-rise",
        "aria-labelledby": "cls3-dl",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          id: "cls3-dl",
          className: "cls3-card2__title",
          children: t(_i18n.messages.dashDeadlines)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Learner.DateDeadlines, {
          items: d.deadlines
        })]
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      ref: list,
      className: "cls3-all",
      "aria-labelledby": "cls3-mycourses",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "cls3-head2",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          id: "cls3-mycourses",
          children: t(_i18n.messages.v2MyCourses)
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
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
        })]
      }), !down && /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "cls3-stabs",
        role: "group",
        "aria-label": t(_i18n.messages.v2Tiles),
        children: tabs.map(([k, label, n]) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
          type: "button",
          className: `cls3-stab cls3-tone--${k}`,
          "aria-pressed": tab === k,
          onClick: () => setTab(k),
          children: [label, /*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
            children: n
          })]
        }, k))
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "cls-sr",
        role: "status",
        children: t(_i18n.messages.coursesCount, {
          n: shown.length + (tab === 'all' ? more.length : 0)
        })
      }), !down && shown.length === 0 && !(tab === 'all' && more.length > 0) && /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "cls3-empty",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: t(cards.length ? _i18n.messages.mlNoMatch : _i18n.messages.mlEmpty)
        }), filtered && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          type: "button",
          className: "cls-btn cls-btn--secondary cls-btn--sm",
          onClick: clear,
          children: t(_i18n.messages.v2ShowAll)
        })]
      }), shown.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: `cls3-cards cls3-cards--${layout} cls3-cards--wide`,
        children: shown.map(_ref => {
          let {
              open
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
          children: t(_i18n.messages.mlMore)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: t(_i18n.messages.mlMoreHint)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
          className: `cls3-cards cls3-cards--${layout} cls3-cards--wide`,
          children: more.map(_ref2 => {
            let {
                open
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