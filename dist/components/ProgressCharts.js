"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.journeySteps = exports.chartState = exports.calendarX = exports.TrainingCalendar = exports.TimeChart = exports.StateRing = exports.ScoreChart = exports.STATE_META = exports.STATES = exports.CourseJourney = void 0;
var _react = require("react");
var _propTypes = _interopRequireDefault(require("prop-types"));
var _icons = require("@openedx/paragon/icons");
var _i18n = require("../i18n");
var _KitIcon = _interopRequireDefault(require("./KitIcon"));
var _Learner = require("./Learner21");
var _LinkContext = require("./LinkContext");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// S-103 Progress charts (owner 2026-12-01): plain SVG / CSS, no chart library. Colours are the status tones; a colour
// never stands alone (label or icon next to it); every number is also readable text.

const STATES = exports.STATES = ['ok', 'in_progress', 'soon', 'overdue'];
// CA-17 state → chart state ("due" and "renew soon" are both: act before the date)
const chartState = state => state === 'due' ? 'soon' : state;
exports.chartState = chartState;
const STATE_META = exports.STATE_META = {
  ok: {
    icon: _icons.Check,
    label: _i18n.messages.v2StateOk
  },
  in_progress: {
    icon: _icons.PlayArrow,
    label: _i18n.messages.v2StateInProgress
  },
  soon: {
    icon: _icons.Schedule,
    label: _i18n.messages.pgDueSoon
  },
  overdue: {
    icon: _icons.Warning,
    label: _i18n.messages.v2StateOverdue
  }
};
const R = 70;
const CIRC = 2 * Math.PI * R;
const GAP = 4;

// Required training as one ring, one part per state; the legend carries the numbers.
const StateRing = ({
  counts
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const t = (m, v) => intl.formatMessage(m, v);
  const total = STATES.reduce((s, k) => s + (counts[k] || 0), 0);
  const parts = STATES.filter(k => counts[k] > 0);
  let at = 0;
  const label = parts.map(k => `${t(STATE_META[k].label)}: ${counts[k]}`).join(', ');
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "cls3-pg-ring",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "cls3-pg-ring__pic",
      role: "img",
      "aria-label": label || t(_i18n.messages.coursesEmpty),
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("svg", {
        viewBox: "0 0 180 180",
        "aria-hidden": "true",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("circle", {
          className: "cls3-pg-ring__track",
          cx: "90",
          cy: "90",
          r: R
        }), parts.map(k => {
          const len = counts[k] / total * CIRC;
          const dash = parts.length > 1 ? Math.max(2, len - GAP) : len;
          const offset = -at;
          at += len;
          return /*#__PURE__*/(0, _jsxRuntime.jsx)("circle", {
            className: `cls3-pg-ring__part cls3-pgs--${k}`,
            cx: "90",
            cy: "90",
            r: R,
            strokeDasharray: `${dash} ${CIRC - dash}`,
            strokeDashoffset: offset,
            children: /*#__PURE__*/(0, _jsxRuntime.jsx)("title", {
              children: `${t(STATE_META[k].label)}: ${counts[k]}`
            })
          }, k);
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "cls3-pg-ring__mid",
        "aria-hidden": "true",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
          children: `${counts.ok || 0}/${total}`
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: t(_i18n.messages.v2StateOk)
        })]
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
      className: "cls3-pg-legend",
      children: STATES.map(k => /*#__PURE__*/(0, _jsxRuntime.jsxs)("li", {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("i", {
          className: `cls3-pgs--${k}`,
          "aria-hidden": "true"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: t(STATE_META[k].label)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
          children: counts[k] || 0
        })]
      }, k))
    })]
  });
};
exports.StateRing = StateRing;
StateRing.propTypes = {
  counts: _propTypes.default.objectOf(_propTypes.default.number).isRequired
};

// Four stops to the certificate: Start → Lessons → Quiz → Certificate.
const journeySteps = ({
  progress = 0,
  score,
  passed,
  completed,
  certificate
}) => [completed || progress > 0 || score != null, completed || progress >= 100 || Boolean(passed), completed || Boolean(passed), Boolean(certificate)];
exports.journeySteps = journeySteps;
const STOP = [[_icons.PlayArrow, _i18n.messages.pgStopStart], [_icons.MenuBook, _i18n.messages.pgStopLessons], [_icons.Quiz, _i18n.messages.pgStopQuiz], [_icons.WorkspacePremium, _i18n.messages.pgStopCertificate]];
const CourseJourney = ({
  rows
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const Link = (0, _LinkContext.useLinkComponent)();
  const t = (m, v) => intl.formatMessage(m, v);
  return /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
    className: "cls3-jny",
    children: rows.map(r => {
      const steps = journeySteps(r);
      const next = steps.findIndex(x => !x);
      const action = t(r.completed && _i18n.messages.review || steps[0] && _i18n.messages.continue || _i18n.messages.start);
      return /*#__PURE__*/(0, _jsxRuntime.jsxs)("li", {
        className: `cls3-tone--${r.tone}`,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          className: "cls3-jny__name",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
            children: r.title
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
            children: [r.code && /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
              className: "cls3-code",
              children: r.code
            }), r.note]
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("ol", {
          className: "cls3-jny__track",
          "aria-label": r.title,
          children: STOP.map(([icon, label], i) => {
            const on = steps[i];
            const cls = on && 'is-on' || i === next && 'is-next' || '';
            const fill = i === 1 && !on ? Math.min(100, Math.max(0, r.progress || 0)) : 0;
            return /*#__PURE__*/(0, _jsxRuntime.jsxs)("li", {
              className: cls,
              children: [i > 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("i", {
                className: "cls3-jny__rail",
                "aria-hidden": "true",
                children: /*#__PURE__*/(0, _jsxRuntime.jsx)("i", {
                  style: {
                    width: `${on ? 100 : fill}%`
                  }
                })
              }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
                className: "cls3-jny__dot",
                "aria-hidden": "true",
                children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
                  src: on ? _icons.Check : icon,
                  size: 16
                })
              }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
                className: "cls3-jny__lbl",
                children: t(label)
              }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
                className: "cls-sr",
                children: t(on ? _i18n.messages.pgStopDone : _i18n.messages.pgStopOpen)
              })]
            }, label.id);
          })
        }), r.href && /*#__PURE__*/(0, _jsxRuntime.jsx)(Link, {
          className: `cls-btn cls-btn--sm ${r.completed ? 'cls-btn--secondary' : 'cls-btn--primary'}`,
          href: r.href,
          "aria-label": t(_i18n.messages.actionLabel, {
            action,
            title: r.title
          }),
          children: action
        })]
      }, r.key);
    })
  });
};
exports.CourseJourney = CourseJourney;
CourseJourney.propTypes = {
  rows: _propTypes.default.arrayOf(_propTypes.default.shape({
    key: _propTypes.default.string.isRequired,
    title: _propTypes.default.string.isRequired,
    code: _propTypes.default.string,
    note: _propTypes.default.string,
    tone: _propTypes.default.string,
    progress: _propTypes.default.number,
    score: _propTypes.default.number,
    passed: _propTypes.default.bool,
    completed: _propTypes.default.bool,
    certificate: _propTypes.default.bool,
    href: _propTypes.default.string
  })).isRequired
};
const DAY = 86400000;
const MONTHS_BACK = 1;
const MONTHS_AHEAD = 13;
const addMonths = (d, n) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
const dayOf = iso => new Date(`${iso.slice(0, 10)}T00:00:00Z`);

// Where a date sits on the 14-month calendar, 0–100 (dates outside stick to the edge).
const calendarX = (date, from, to) => Math.min(100, Math.max(0, (date.getTime() - from.getTime()) / (to.getTime() - from.getTime()) * 100));

// Training calendar: one lane per requirement. Bar = the time it is (or stays) valid, flag = the date that counts.
exports.calendarX = calendarX;
const TrainingCalendar = ({
  items,
  now = new Date()
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const t = (m, v) => intl.formatMessage(m, v);
  const today = dayOf((0, _Learner.bangkokDate)(now));
  const from = addMonths(today, -MONTHS_BACK);
  const to = addMonths(today, MONTHS_AHEAD);
  const x = d => calendarX(d, from, to);
  const ticks = Array.from({
    length: MONTHS_BACK + MONTHS_AHEAD
  }, (_, i) => addMonths(from, i));
  const nowX = x(today);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "cls3-cal",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: "cls3-cal__axis",
      "aria-hidden": "true",
      children: ticks.filter((d, i) => i % 3 === 0).map((d, i) => /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
        style: {
          left: `${x(d)}%`
        },
        children: (0, _i18n.formatDate)(d.toISOString().slice(0, 10), intl.locale, {
          day: undefined,
          year: d.getUTCMonth() === 0 || i === 0 ? 'numeric' : undefined
        })
      }, d.toISOString()))
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
      className: "cls3-cal__rows",
      children: items.map(it => {
        const state = chartState(it.state);
        const date = it.date ? dayOf(it.date) : null;
        const beyond = date && date > to; // further than the calendar: the bar runs off the edge, no flag
        const at = date ? x(date) : 100;
        const a = Math.min(nowX, at);
        const w = Math.max(0.8, Math.abs(at - nowX));
        const days = date ? Math.round((date - today) / DAY) : null;
        const name = (0, _i18n.localized)(it.name, intl.locale);
        let text = t(STATE_META[state].label);
        if (date) {
          const when = (0, _i18n.formatDate)(it.date, intl.locale);
          text = t(it.state === 'ok' && _i18n.messages.v2ValidUntil || it.state === 'soon' && _i18n.messages.v2RenewBy || _i18n.messages.cardDue, {
            date: when
          });
        } else if (it.state === 'ok') {
          text = t(_i18n.messages.pgNoExpiry);
        }
        return /*#__PURE__*/(0, _jsxRuntime.jsxs)("li", {
          className: `cls3-pgt--${state}`,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
            className: "cls3-cal__name",
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
              className: "cls3-cal__ic",
              "aria-hidden": "true",
              children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
                src: STATE_META[state].icon,
                size: 14
              })
            }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
              children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
                children: name
              }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
                children: text
              })]
            })]
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
            className: "cls3-cal__lane",
            title: `${name} · ${text}`,
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("i", {
              className: `cls3-cal__bar cls3-pgs--${state}${beyond ? ' is-beyond' : ''}`,
              style: {
                left: `${a}%`,
                width: `${Math.min(w, 100 - a)}%`
              },
              "aria-hidden": "true"
            }), date && !beyond && /*#__PURE__*/(0, _jsxRuntime.jsx)("i", {
              className: `cls3-cal__flag cls3-pgs--${state}`,
              style: {
                left: `${at}%`
              },
              "aria-hidden": "true"
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("i", {
              className: "cls3-cal__now",
              style: {
                left: `${nowX}%`
              },
              "aria-hidden": "true"
            }), days != null && /*#__PURE__*/(0, _jsxRuntime.jsx)("em", {
              style: at > 60 ? {
                left: `${nowX + 1.6}%`
              } : {
                left: `${Math.max(nowX, at) + 1.6}%`
              },
              children: days < 0 ? t(_i18n.messages.daysLate, {
                n: -days
              }) : t(_i18n.messages.daysLeft, {
                n: days
              })
            })]
          })]
        }, `${it.group}-${it.course_key}-${name}`);
      })
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
      className: "cls3-cal__key",
      "aria-hidden": "true",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("i", {}), t(_i18n.messages.v2Today)]
    })]
  });
};
exports.TrainingCalendar = TrainingCalendar;
TrainingCalendar.propTypes = {
  items: _propTypes.default.arrayOf(_propTypes.default.shape({
    name: _propTypes.default.oneOfType([_propTypes.default.string, _propTypes.default.shape({})]),
    state: _propTypes.default.string.isRequired,
    date: _propTypes.default.string,
    course_key: _propTypes.default.string,
    group: _propTypes.default.string
  })).isRequired,
  now: _propTypes.default.instanceOf(Date)
};

// Best score per course on one 0–100 scale with the pass mark.
const ScoreChart = ({
  rows,
  passMark
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const t = (m, v) => intl.formatMessage(m, v);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "cls3-scores",
    style: {
      '--pass': `${passMark}%`
    },
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      className: "cls3-scores__pass",
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
        children: t(_i18n.messages.pgPassLine, {
          pct: passMark
        })
      })
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
      children: rows.map(r => {
        const graded = r.score != null;
        const ok = graded && r.score >= passMark;
        const said = graded ? `${r.score}%` : t(_i18n.messages.pgNoScore);
        return /*#__PURE__*/(0, _jsxRuntime.jsxs)("li", {
          className: !graded && 'is-empty' || (ok ? 'is-ok' : 'is-low'),
          title: `${r.title} · ${said}`,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            className: "cls3-scores__name",
            children: r.title
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            className: "cls3-scores__bar",
            "aria-hidden": "true",
            children: graded && /*#__PURE__*/(0, _jsxRuntime.jsx)("i", {
              style: {
                width: `${r.score}%`
              }
            })
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("b", {
            children: [graded && /*#__PURE__*/(0, _jsxRuntime.jsx)(_KitIcon.default, {
              src: ok ? _icons.Check : _icons.Warning,
              size: 14
            }), said, graded && /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
              className: "cls-sr",
              children: ` ${t(ok ? _i18n.messages.pgScorePass : _i18n.messages.pgScoreLow)}`
            })]
          })]
        }, r.key);
      })
    })]
  });
};
exports.ScoreChart = ScoreChart;
ScoreChart.propTypes = {
  rows: _propTypes.default.arrayOf(_propTypes.default.shape({
    key: _propTypes.default.string.isRequired,
    title: _propTypes.default.string.isRequired,
    score: _propTypes.default.number
  })).isRequired,
  passMark: _propTypes.default.number.isRequired
};

// Learning time: 8 weeks (CA-16) or this week (CA-11). One series → no legend; hover / focus shows the value.
const TimeChart = ({
  weeks = [],
  days = [],
  now = new Date()
}) => {
  const intl = (0, _i18n.useClassroomIntl)();
  const t = (m, v) => intl.formatMessage(m, v);
  const [chosen, setView] = (0, _react.useState)(null); // weeks can arrive after the first paint
  const view = chosen || (weeks.length ? 'weeks' : 'days');
  const today = (0, _Learner.bangkokDate)(now);
  const spoken = min => min < 60 ? t(_i18n.messages.v2Minutes, {
    n: min
  }) : t(_i18n.messages.duration, {
    hours: (0, _i18n.formatHours)(min / 60, intl.locale)
  });
  const bars = view === 'weeks' ? weeks.map((w, i) => ({
    key: w.week_start,
    min: w.minutes || 0,
    label: (0, _i18n.formatDate)(w.week_start, intl.locale, {
      year: undefined
    }),
    on: i === weeks.length - 1
  })) : days.map(d => ({
    key: d.date,
    min: d.minutes || 0,
    label: (0, _Learner.dayLabel)(d.date, intl.locale),
    on: d.date === today,
    future: d.minutes == null
  }));
  const total = bars.reduce((s, b) => s + b.min, 0);
  const max = Math.max(30, ...bars.map(b => b.min));
  const top = max <= 60 ? Math.ceil(max / 15) * 15 : Math.ceil(max / 60) * 60;
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "cls3-time__head",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
          children: spoken(total)
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: t(view === 'weeks' ? _i18n.messages.pgLast8 : _i18n.messages.v2ThisWeek)
        })]
      }), weeks.length > 0 && days.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "cls3-stabs cls3-stabs--sm",
        role: "group",
        "aria-label": t(_i18n.messages.pgTime),
        children: [['weeks', _i18n.messages.pgLast8], ['days', _i18n.messages.v2ThisWeek]].map(([k, m]) => /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          type: "button",
          className: "cls3-stab",
          "aria-pressed": view === k,
          onClick: () => setView(k),
          children: t(m)
        }, k))
      })]
    }), total === 0 ? /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      className: "cls3-time__none",
      children: t(_i18n.messages.pgNoTime)
    }) : /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "cls3-time",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "cls3-time__grid",
        "aria-hidden": "true",
        children: [top, top / 2, 0].map(v => /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: v === 0 ? '0' : spoken(v)
        }, v))
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
        children: bars.map(b => /*#__PURE__*/(0, _jsxRuntime.jsxs)("li", {
          className: `${b.on ? 'is-on' : ''}${b.future ? ' is-future' : ''}`,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
            className: "cls3-time__col",
            tabIndex: 0,
            role: "img",
            "aria-label": `${b.label}: ${spoken(b.min)}`,
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("em", {
              "aria-hidden": "true",
              children: spoken(b.min)
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("i", {
              "aria-hidden": "true",
              style: {
                height: b.min ? `max(4px, ${b.min / top * 100}%)` : 0
              }
            })]
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            className: "cls3-time__lbl",
            "aria-hidden": "true",
            children: b.label
          })]
        }, b.key))
      })]
    })]
  });
};
exports.TimeChart = TimeChart;
TimeChart.propTypes = {
  weeks: _propTypes.default.arrayOf(_propTypes.default.shape({
    week_start: _propTypes.default.string,
    minutes: _propTypes.default.number
  })),
  days: _propTypes.default.arrayOf(_propTypes.default.shape({
    date: _propTypes.default.string,
    minutes: _propTypes.default.number
  })),
  now: _propTypes.default.instanceOf(Date)
};