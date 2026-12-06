"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.gradeRows = exports.default = void 0;
var _react = require("react");
var _propTypes = _interopRequireDefault(require("prop-types"));
var _icons = require("@openedx/paragon/icons");
var _i18n = require("../i18n");
var _Dashboard = require("../components/Dashboard");
var _CourseCard = require("../components/CourseCard2");
var _Dropdown = _interopRequireDefault(require("../components/Dropdown"));
var _Feedback = require("../components/Feedback");
var _KitIcon = _interopRequireDefault(require("../components/KitIcon"));
var _Learner = require("../components/Learner21");
var _LinkContext = require("../components/LinkContext");
var _PageStrip = _interopRequireDefault(require("../components/PageStrip"));
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// S-102 Grades 2.1 (Learner v2, doc 10 V-1.03): NetAcad "learning history" rows — one row per course with
// started / due / completed / best score / status, search, status filter and sort. CA-16 (`grades`) gives the
// dates, best score and the graded parts ("Details" opens them); without CA-16 the rows come from CA-11 only
// (score + status + due date; dates the Portal does not know show "—").
const KIND = {
  quiz: _i18n.messages.grKindQuiz,
  activity: _i18n.messages.grKindActivity,
  exam: _i18n.messages.grKindExam
};
const pct = (score, max) => Math.round(score / max * 100);

// CA-11 courses + CA-11 deadlines + CA-16 rows → one list (CA-16-only courses are kept too).
const gradeRows = ({
  dashboard,
  grades,
  locale
}) => {
  const d = dashboard || {};
  const byKey = Object.fromEntries((grades?.courses || []).map(g => [g.course_key, g]));
  const due = Object.fromEntries((d.deadlines || []).map(x => [x.course_key, x.due_at]));
  const rows = (d.courses || []).map(c => {
    const g = byKey[c.course_key] || {};
    delete byKey[c.course_key];
    return {
      key: c.course_key,
      code: c.code,
      title: (0, _i18n.localized)(g.title || c.title, locale),
      category: c.category,
      required: Boolean(c.required),
      status: c.status === 'passed' ? 'completed' : c.status || 'not_started',
      progress: c.status === 'completed' ? 100 : (0, _Dashboard.pctOf)(c.units_done, c.units_total),
      href: c.resume_href || c.href,
      score: g.grade_pct ?? c.score_pct ?? null,
      startedAt: g.started_at || null,
      dueAt: g.due_at || due[c.course_key] || null,
      completedAt: g.completed_at || null,
      lastActivityAt: c.last_activity_at || null,
      parts: g.parts || []
    };
  });
  Object.values(byKey).forEach(g => rows.push({
    key: g.course_key,
    code: g.code,
    title: (0, _i18n.localized)(g.title, locale),
    required: false,
    status: g.passed && 'completed' || (g.started_at ? 'in_progress' : 'not_started'),
    progress: g.passed ? 100 : 0,
    score: g.grade_pct ?? null,
    startedAt: g.started_at || null,
    dueAt: g.due_at || null,
    completedAt: g.completed_at || null,
    parts: g.parts || []
  }));
  return rows;
};
exports.gradeRows = gradeRows;
const sorters = {
  recent: (a, b) => (b.completedAt || b.startedAt || b.lastActivityAt || '').localeCompare(a.completedAt || a.startedAt || a.lastActivityAt || ''),
  due: (a, b) => (a.dueAt || '9999').localeCompare(b.dueAt || '9999'),
  name: (a, b) => a.title.localeCompare(b.title)
};

// Plan 11.6 (owner 2026-12-07): a grade report like Moodle's "Courses I am taking": Course name | Grade, one line per
// course; tapping a course opens its graded items. Status and Completed columns from 768 px.
const PartsTable = ({
  row,
  passMark
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const t = (m, v) => intl.formatMessage(m, v);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("table", {
    className: "cls3-gparts",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("caption", {
      className: "cls-sr",
      children: t(_i18n.messages.grItems, {
        title: row.title
      })
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("thead", {
      children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("tr", {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
          scope: "col",
          children: t(_i18n.messages.grColAssessment)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
          scope: "col",
          className: "cls3-gcol-wide",
          children: t(_i18n.messages.grColType)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
          scope: "col",
          className: "cls3-gcol-wide cls-num",
          children: t(_i18n.messages.grColAttempts)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
          scope: "col",
          className: "cls-num",
          children: t(_i18n.messages.colScore)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
          scope: "col",
          className: "cls-num",
          children: t(_i18n.messages.grColPercent)
        })]
      })
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("tbody", {
      children: row.parts.map(p => {
        const graded = p.score != null;
        const percent = graded ? pct(p.score, p.max) : null;
        const ok = p.passed ?? percent >= passMark;
        return /*#__PURE__*/(0, _jsxRuntime.jsxs)("tr", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
            scope: "row",
            children: (0, _i18n.localized)(p.name, intl.locale)
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("td", {
            className: "cls3-gcol-wide",
            children: KIND[p.kind] ? t(KIND[p.kind]) : p.kind
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("td", {
            className: "cls3-gcol-wide cls-num",
            children: p.attempts ?? 0
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("td", {
            className: "cls-num",
            children: graded ? `${p.score} / ${p.max}` : t(_i18n.messages.grPending)
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("td", {
            className: `cls-num${graded && ok && ' is-pass' || graded && ' is-low' || ''}`,
            children: graded ? `${percent}%` : '–'
          })]
        }, p.block_id);
      })
    })]
  });
};
PartsTable.propTypes = {
  row: _propTypes.default.shape({
    title: _propTypes.default.string,
    parts: _propTypes.default.arrayOf(_propTypes.default.shape({}))
  }).isRequired,
  passMark: _propTypes.default.number.isRequired
};
const fmtPct = v => `${Number(v).toFixed(2)} %`;
const GradeRow = ({
  row,
  passMark,
  index
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const Link = (0, _LinkContext.useLinkComponent)();
  const t = (m, v) => intl.formatMessage(m, v);
  const [open, setOpen] = (0, _react.useState)(false);
  const tone = (0, _Learner.statusTone)(row.status);
  const date = v => v ? (0, _i18n.formatDate)(v, intl.locale) : '–';
  const detailsId = `cls3-gr-more-${row.code || index}`;
  const can = row.parts.length > 0;
  const passed = row.score != null && (tone === 'done' || row.score >= passMark);
  let meta = row.code ? [row.code] : [];
  if (tone === 'done' && row.completedAt) {
    meta = [...meta, t(_i18n.messages.v2CompletedOn, {
      date: date(row.completedAt)
    })];
  } else {
    const due = row.dueAt && t(_i18n.messages.cardDue, {
      date: date(row.dueAt)
    });
    meta = [...meta, t(_i18n.messages.v2PctDone, {
      pct: row.progress
    }), due];
  }
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("tr", {
      className: `cls3-grow cls3-tone--${tone}${open ? ' is-open' : ''}${can ? ' is-click' : ''}`,
      onClick: can ? () => setOpen(!open) : undefined,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("th", {
        scope: "row",
        children: [row.href ? /*#__PURE__*/(0, _jsxRuntime.jsx)(Link, {
          className: "cls3-grow__name",
          href: row.href,
          onClick: e => e.stopPropagation(),
          children: row.title
        }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          className: "cls3-grow__name",
          children: row.title
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("small", {
          children: meta.filter(Boolean).join(' · ')
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("td", {
        className: "cls3-gcol-wide",
        children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_CourseCard.StatusChip, {
          status: row.status
        })
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("td", {
        className: "cls3-gcol-wide",
        children: date(row.completedAt)
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("td", {
        className: "cls-num",
        children: row.score == null ? /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
          className: "cls3-grade is-none",
          children: ["\u2013", /*#__PURE__*/(0, _jsxRuntime.jsx)("small", {
            children: t(_i18n.messages.grNotGraded)
          })]
        }) : /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
          className: `cls3-grade ${passed ? 'is-pass' : 'is-low'}`,
          children: [fmtPct(row.score), /*#__PURE__*/(0, _jsxRuntime.jsx)("small", {
            children: t(passed ? _i18n.messages.grPassed : _i18n.messages.grBelow)
          })]
        })
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("td", {
        className: "cls3-grow__more",
        children: can && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          type: "button",
          className: "cls3-gbtn",
          "aria-expanded": open,
          "aria-controls": detailsId,
          "aria-label": t(_i18n.messages.grItems, {
            title: row.title
          }),
          onClick: e => {
            e.stopPropagation();
            setOpen(!open);
          },
          children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
            src: _icons.ChevronRight,
            size: 20
          })
        })
      })]
    }), open && /*#__PURE__*/(0, _jsxRuntime.jsx)("tr", {
      className: "cls3-grow-parts",
      id: detailsId,
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)("td", {
        colSpan: 5,
        children: /*#__PURE__*/(0, _jsxRuntime.jsx)(PartsTable, {
          row: row,
          passMark: passMark
        })
      })
    })]
  });
};
GradeRow.propTypes = {
  row: _propTypes.default.shape({
    code: _propTypes.default.string,
    title: _propTypes.default.string,
    status: _propTypes.default.string,
    progress: _propTypes.default.number,
    href: _propTypes.default.string,
    score: _propTypes.default.number,
    dueAt: _propTypes.default.string,
    completedAt: _propTypes.default.string,
    parts: _propTypes.default.arrayOf(_propTypes.default.shape({}))
  }).isRequired,
  passMark: _propTypes.default.number.isRequired,
  index: _propTypes.default.number.isRequired
};
const SHOW = {
  all: _i18n.messages.mlAll,
  graded: _i18n.messages.grShowGraded,
  none: _i18n.messages.grNotGraded
};
const GradesView = ({
  dashboard,
  grades,
  status = 'ready',
  passMark = 60,
  onRetry
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const t = (m, v) => intl.formatMessage(m, v);
  const [q, setQ] = (0, _react.useState)('');
  const [show, setShow] = (0, _react.useState)('all');
  const pageRef = (0, _Learner.usePageEnter)([status]);
  const rows = (0, _react.useMemo)(() => gradeRows({
    dashboard,
    grades,
    locale: intl.locale
  }), [dashboard, grades, intl.locale]);
  const intro = /*#__PURE__*/(0, _jsxRuntime.jsx)(_PageStrip.default, {
    id: "cls3-grades-strip",
    title: t(_i18n.messages.shell3Grades)
  });
  if (status === 'loading') {
    return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "cls3-v2",
      "aria-busy": "true",
      children: [intro, /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
        height: 20,
        width: "60%"
      }), [0, 1, 2, 3].map(i => /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Skeleton, {
        height: 56,
        radius: 8
      }, i))]
    });
  }
  const needle = q.trim().toLowerCase();
  const shown = rows.filter(r => show === 'all' || (show === 'graded' ? r.score != null : r.score == null)).filter(r => !needle || `${r.title} ${r.code || ''}`.toLowerCase().includes(needle))
  // not finished first (what is still open), then the most recent
  .sort((a, b) => Number((0, _Learner.statusTone)(a.status) === 'done') - Number((0, _Learner.statusTone)(b.status) === 'done') || sorters.recent(a, b));
  const graded = rows.filter(r => r.score != null);
  const average = graded.length ? Math.round(graded.reduce((s, r) => s + r.score, 0) / graded.length) : null;
  const passedN = graded.filter(r => (0, _Learner.statusTone)(r.status) === 'done' || r.score >= passMark).length;
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "cls3-v2 cls3-gr",
    ref: pageRef,
    children: [intro, status === 'error' && /*#__PURE__*/(0, _jsxRuntime.jsx)(_Feedback.Notice, {
      onRetry: onRetry,
      children: t(_i18n.messages.notAvailable)
    }), status !== 'error' && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
        className: "cls3-sumline",
        children: [average != null && /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: t(_i18n.messages.grAvgPct, {
            pct: average
          })
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: t(_i18n.messages.grPassedN, {
            n: passedN,
            total: rows.length
          })
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: t(_i18n.messages.pgPassLine, {
            pct: passMark
          })
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "cls3-filters cls3-gr-tools",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("label", {
          className: "cls3-field",
          htmlFor: "cls3-gr-q",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
            src: _icons.Search,
            size: 18
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            className: "cls-sr",
            children: t(_i18n.messages.v2Search)
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("input", {
            id: "cls3-gr-q",
            type: "search",
            value: q,
            placeholder: t(_i18n.messages.v2Search),
            onChange: e => setQ(e.target.value)
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Dropdown.default, {
          id: "cls3-gr-show",
          label: t(_i18n.messages.v2Status),
          hideLabel: true,
          value: show,
          options: Object.entries(SHOW).map(([value, m]) => ({
            value,
            label: t(m)
          })),
          onChange: setShow
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "cls-sr",
        role: "status",
        children: t(_i18n.messages.coursesCount, {
          n: shown.length
        })
      }), shown.length > 0 ? /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "cls3-gtable-wrap cls3-rise",
        children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("table", {
          className: "cls3-gtable",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("caption", {
            className: "cls-sr",
            children: t(_i18n.messages.shell3Grades)
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("thead", {
            children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("tr", {
              children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
                scope: "col",
                children: t(_i18n.messages.grColCourse)
              }), /*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
                scope: "col",
                className: "cls3-gcol-wide",
                children: t(_i18n.messages.v2Status)
              }), /*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
                scope: "col",
                className: "cls3-gcol-wide",
                children: t(_i18n.messages.v2Completed)
              }), /*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
                scope: "col",
                className: "cls-num",
                children: t(_i18n.messages.grGradeCol)
              }), /*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
                scope: "col",
                children: /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
                  className: "cls-sr",
                  children: t(_i18n.messages.v2Details)
                })
              })]
            })
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("tbody", {
            children: shown.map((r, i) => /*#__PURE__*/(0, _jsxRuntime.jsx)(GradeRow, {
              row: r,
              passMark: passMark,
              index: i
            }, r.key))
          })]
        })
      }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "cls3-empty",
        children: t(rows.length ? _i18n.messages.coursesEmpty : _i18n.messages.grEmpty)
      }), graded.some(r => r.parts.length) && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "cls3-note",
        children: t(_i18n.messages.grTapHint)
      })]
    })]
  });
};
GradesView.propTypes = {
  dashboard: _propTypes.default.shape({
    // CA-11
    courses: _propTypes.default.arrayOf(_propTypes.default.shape({})),
    deadlines: _propTypes.default.arrayOf(_propTypes.default.shape({}))
  }),
  grades: _propTypes.default.shape({
    // CA-16: course rows with dates + parts
    courses: _propTypes.default.arrayOf(_propTypes.default.shape({}))
  }),
  status: _propTypes.default.oneOf(['loading', 'ready', 'error']),
  passMark: _propTypes.default.number,
  onRetry: _propTypes.default.func
};
var _default = exports.default = GradesView;