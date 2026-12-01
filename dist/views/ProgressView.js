"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.nextItem = exports.fallbackGroups = exports.default = void 0;
var _propTypes = _interopRequireDefault(require("prop-types"));
var _icons = require("@openedx/paragon/icons");
var _i18n = require("../i18n");
var _Feedback = require("../components/Feedback");
var _KitIcon = _interopRequireDefault(require("../components/KitIcon"));
var _Learner = require("../components/Learner21");
var _LinkContext = require("../components/LinkContext");
var _PageStrip = _interopRequireDefault(require("../components/PageStrip"));
var _ProgressCharts = require("../components/ProgressCharts");
var _GradesView = require("./GradesView");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); } // S-103 Progress (owner 2026-12-01: a progress page, not a second course list): status ring + what to do next,
// four numbers, the road to each certificate, training calendar (14 months), quiz scores against the pass mark,
// learning time. Data the page already had: CA-11 dashboard, CA-16 grades, CA-17 compliance, CA-07 certificates.
// A part whose data is missing is not shown.
// Before CA-17: CA-11 required courses → one group.
const fallbackGroups = dashboard => {
  const d = dashboard || {};
  const due = Object.fromEntries((d.deadlines || []).map(x => [x.course_key, x.due_at]));
  const items = (d.courses || []).filter(c => c.required).map(c => {
    const state = {
      completed: 'ok',
      passed: 'ok',
      overdue: 'overdue',
      not_started: 'due'
    }[c.status] || 'in_progress';
    return {
      name: c.title,
      course_key: c.course_key,
      every_months: undefined,
      state,
      date: due[c.course_key] || null
    };
  });
  return items.length ? [{
    key: 'required',
    items
  }] : [];
};
exports.fallbackGroups = fallbackGroups;
const URGENCY = {
  overdue: 0,
  soon: 1,
  due: 2,
  in_progress: 3,
  ok: 4
};
// The requirement to do now: the most urgent state, then the earliest date.
// Same date → the order of My Learning, so both pages name the same next course.
const nextItem = (items, order = []) => items.filter(i => i.state !== 'ok').sort((a, b) => URGENCY[a.state] - URGENCY[b.state] || (a.date || '9999').localeCompare(b.date || '9999') || order.indexOf(a.course_key) - order.indexOf(b.course_key))[0] || null;
exports.nextItem = nextItem;
const Stat = ({
  icon,
  value,
  label,
  of
}) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("li", {
  className: "cls3-pgstat cls3-rise",
  children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
    className: "cls3-pgstat__ic",
    "aria-hidden": "true",
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
      src: icon,
      size: 22
    })
  }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("b", {
      children: [value, of != null && /*#__PURE__*/(0, _jsxRuntime.jsx)("small", {
        children: ` / ${of}`
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
      children: label
    })]
  })]
});
Stat.propTypes = {
  icon: _propTypes.default.elementType.isRequired,
  value: _propTypes.default.oneOfType([_propTypes.default.string, _propTypes.default.number]).isRequired,
  label: _propTypes.default.string.isRequired,
  of: _propTypes.default.number
};
const ProgressView = ({
  dashboard,
  grades,
  compliance,
  certificates,
  status = 'ready',
  now,
  onRetry,
  features = {},
  passMark = 60
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const Link = (0, _LinkContext.useLinkComponent)();
  const t = (m, v) => intl.formatMessage(m, v);
  const pageRef = (0, _Learner.usePageEnter)([status]);
  const intro = /*#__PURE__*/(0, _jsxRuntime.jsx)(_PageStrip.default, {
    id: "cls3-progress-strip",
    title: t(_i18n.messages.pgTitle),
    children: t(_i18n.messages.pgSub)
  });
  if (status === 'loading') {
    return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "cls3-v2",
      "aria-busy": "true",
      children: [intro, /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
        height: 236,
        radius: 24
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "cls3-pgstats",
        children: [0, 1, 2, 3].map(i => /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
          height: 84,
          radius: 16
        }, i))
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
        height: 320,
        radius: 16
      })]
    });
  }
  if (status === 'error') {
    return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "cls3-v2",
      children: [intro, /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Notice, {
        onRetry: onRetry,
        children: t(_i18n.messages.notAvailable)
      })]
    });
  }
  const d = dashboard || {};
  const byKey = Object.fromEntries((d.courses || []).map(c => [c.course_key, c]));
  const groups = features.compliance !== false && compliance?.groups || fallbackGroups(d);
  const items = groups.flatMap(g => g.items.map(i => _objectSpread(_objectSpread({}, i), {}, {
    group: g.key
  })));
  const counts = Object.fromEntries(_ProgressCharts.STATES.map(k => [k, items.filter(i => (0, _ProgressCharts.chartState)(i.state) === k).length]));
  const need = counts.overdue + counts.soon;
  const next = nextItem(items, (d.courses || []).map(c => c.course_key));
  const nextCourse = next && byKey[next.course_key];
  const nextHref = nextCourse && (nextCourse.resume_href || nextCourse.href);
  const earned = new Set((certificates || []).filter(c => !c.revoked_at && c.course_key).map(c => c.course_key));
  const rows = (0, _GradesView.gradeRows)({
    dashboard: d,
    grades,
    locale: intl.locale
  }).map(r => {
    const completed = (0, _Learner.statusTone)(r.status) === 'done';
    const passed = completed || r.score != null && r.score >= passMark;
    let note = r.progress > 0 ? t(_i18n.messages.v2PctDone, {
      pct: r.progress
    }) : t(_i18n.messages.v2StTodo);
    if (completed && r.completedAt) {
      note = t(_i18n.messages.v2CompletedOn, {
        date: (0, _i18n.formatDate)(r.completedAt, intl.locale)
      });
    } else if (r.dueAt) {
      note = `${note} · ${t(_i18n.messages.cardDue, {
        date: (0, _i18n.formatDate)(r.dueAt, intl.locale)
      })}`;
    }
    return _objectSpread(_objectSpread({}, r), {}, {
      tone: (0, _Learner.statusTone)(r.status),
      completed,
      passed,
      note,
      certificate: earned.has(r.key)
    });
  }).sort((a, b) => Number(a.completed) - Number(b.completed) || (a.dueAt || '9999').localeCompare(b.dueAt || '9999'));
  const done = rows.filter(r => r.completed).length;
  const quizzes = grades?.summary?.quizzes_passed || d.rings?.quizzes_passed;
  const average = grades?.summary?.average_pct;
  const weeks = grades?.weekly_minutes || [];
  const days = features.streak !== false && d.learning_time?.week_days || [];
  const minutes = weeks.reduce((s, w) => s + (w.minutes || 0), 0);
  const timeText = minutes < 60 ? t(_i18n.messages.p4Minutes, {
    n: minutes
  }) : t(_i18n.messages.duration, {
    hours: (0, _i18n.formatHours)(minutes / 60, intl.locale)
  });
  const certCount = certificates ? certificates.filter(c => !c.revoked_at).length : d.rings?.certificates;
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "cls3-v2",
    ref: pageRef,
    children: [intro, /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      className: `cls3-card2 cls3-pghero cls3-rise${need ? ' is-warn' : ''}`,
      "aria-labelledby": "cls3-pg-req",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_ProgressCharts.StateRing, {
        counts: counts
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "cls3-pghero__txt",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          id: "cls3-pg-req",
          children: t(_i18n.messages.v2GroupRequired)
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
          className: "cls3-pghero__line",
          role: "status",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
            src: need ? _icons.Warning : _icons.VerifiedUser,
            size: 22
          }), need ? t(_i18n.messages.v2ActionN, {
            n: need
          }) : t(next ? _i18n.messages.pgOnTrack : _i18n.messages.v2AllGood)]
        }), next && /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          className: "cls3-pghero__next",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
              children: t(_i18n.messages.pgDoNext)
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
              children: (0, _i18n.localized)(nextCourse?.title || next.name, intl.locale)
            }), next.date && /*#__PURE__*/(0, _jsxRuntime.jsx)("small", {
              children: t(_i18n.messages.cardDue, {
                date: (0, _i18n.formatDate)(next.date, intl.locale)
              })
            })]
          }), nextHref && /*#__PURE__*/(0, _jsxRuntime.jsxs)(Link, {
            className: "cls-btn cls-btn--primary",
            href: nextHref,
            children: [t(nextCourse.units_done > 0 ? _i18n.messages.continue : _i18n.messages.start), /*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
              src: _icons.ArrowForward,
              size: 18
            })]
          })]
        })]
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("ul", {
      className: "cls3-pgstats",
      "aria-label": t(_i18n.messages.pgNumbers),
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(Stat, {
        icon: _icons.CheckCircle,
        value: done,
        of: rows.length,
        label: t(_i18n.messages.pgCoursesDone)
      }), quizzes && /*#__PURE__*/(0, _jsxRuntime.jsx)(Stat, {
        icon: _icons.Quiz,
        value: quizzes[0],
        of: quizzes[1],
        label: t(_i18n.messages.pgQuizzes)
      }), certCount != null && /*#__PURE__*/(0, _jsxRuntime.jsx)(Stat, {
        icon: _icons.WorkspacePremium,
        value: certCount,
        label: t(_i18n.messages.pgCertificates)
      }), average != null ? /*#__PURE__*/(0, _jsxRuntime.jsx)(Stat, {
        icon: _icons.VerifiedUser,
        value: `${average}%`,
        label: t(_i18n.messages.pgAverage)
      }) : /*#__PURE__*/(0, _jsxRuntime.jsx)(Stat, {
        icon: _icons.Schedule,
        value: timeText,
        label: t(_i18n.messages.pgTime)
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      className: "cls3-card2 cls3-pgcard cls3-rise",
      "aria-labelledby": "cls3-pg-jny",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
        id: "cls3-pg-jny",
        className: "cls3-card2__title",
        children: t(_i18n.messages.pgJourney)
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "cls3-note",
        children: t(_i18n.messages.pgJourneySub)
      }), rows.length ? /*#__PURE__*/(0, _jsxRuntime.jsx)(_ProgressCharts.CourseJourney, {
        rows: rows
      }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "cls3-empty",
        children: t(_i18n.messages.coursesEmpty)
      })]
    }), items.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      className: "cls3-card2 cls3-pgcard cls3-rise",
      "aria-labelledby": "cls3-pg-cal",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
        id: "cls3-pg-cal",
        className: "cls3-card2__title",
        children: t(_i18n.messages.pgCalendar)
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "cls3-note",
        children: t(_i18n.messages.pgCalendarSub)
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_ProgressCharts.TrainingCalendar, {
        items: items,
        now: now
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "cls3-pgtwo",
      children: [rows.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        className: "cls3-card2 cls3-pgcard cls3-rise",
        "aria-labelledby": "cls3-pg-scores",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          id: "cls3-pg-scores",
          className: "cls3-card2__title",
          children: t(_i18n.messages.pgScores)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_ProgressCharts.ScoreChart, {
          rows: rows,
          passMark: passMark
        })]
      }), (weeks.length > 0 || days.length > 0) && /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        className: "cls3-card2 cls3-pgcard cls3-rise",
        "aria-labelledby": "cls3-pg-time",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          id: "cls3-pg-time",
          className: "cls3-card2__title",
          children: t(_i18n.messages.pgTime)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_ProgressCharts.TimeChart, {
          weeks: weeks,
          days: days,
          now: now
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Learner.LicenceCard, {
        licence: features.compliance !== false ? compliance?.licence : null
      })]
    })]
  });
};
ProgressView.propTypes = {
  dashboard: _propTypes.default.shape({
    // CA-11
    courses: _propTypes.default.arrayOf(_propTypes.default.shape({})),
    deadlines: _propTypes.default.arrayOf(_propTypes.default.shape({})),
    learning_time: _Learner.learningTimeShape,
    rings: _propTypes.default.shape({})
  }),
  grades: _propTypes.default.shape({
    // CA-16: scores, quiz counts, 8 weeks of minutes
    summary: _propTypes.default.shape({
      quizzes_passed: _propTypes.default.arrayOf(_propTypes.default.number),
      average_pct: _propTypes.default.number
    }),
    weekly_minutes: _propTypes.default.arrayOf(_propTypes.default.shape({}))
  }),
  compliance: _propTypes.default.shape({
    // CA-17 (D-94)
    groups: _propTypes.default.arrayOf(_propTypes.default.shape({
      key: _propTypes.default.string,
      items: _propTypes.default.arrayOf(_propTypes.default.shape({}))
    })),
    licence: _Learner.LicenceCard.propTypes.licence
  }),
  certificates: _propTypes.default.arrayOf(_propTypes.default.shape({
    course_key: _propTypes.default.string
  })),
  // CA-07
  status: _propTypes.default.oneOf(['loading', 'ready', 'error']),
  now: _propTypes.default.instanceOf(Date),
  onRetry: _propTypes.default.func,
  features: _propTypes.default.shape({
    streak: _propTypes.default.bool,
    compliance: _propTypes.default.bool
  }),
  passMark: _propTypes.default.number
};
var _default = exports.default = ProgressView;