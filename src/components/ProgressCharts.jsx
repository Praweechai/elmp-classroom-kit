import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Check, PlayArrow, Quiz, Schedule, Warning, WorkspacePremium, MenuBook,
} from '@openedx/paragon/icons';

import {
  formatDate, formatHours, localized, messages, useClassroomIntl,
} from '../i18n';
import KitIcon from './KitIcon';
import { bangkokDate, dayLabel } from './Learner21';
import { useLinkComponent } from './LinkContext';

// S-103 Progress charts (owner 2026-12-01): plain SVG / CSS, no chart library. Colours are the status tones; a colour
// never stands alone (label or icon next to it); every number is also readable text.

export const STATES = ['ok', 'in_progress', 'soon', 'overdue'];
// CA-17 state → chart state ("due" and "renew soon" are both: act before the date)
export const chartState = (state) => (state === 'due' ? 'soon' : state);
export const STATE_META = {
  ok: { icon: Check, label: messages.v2StateOk },
  in_progress: { icon: PlayArrow, label: messages.v2StateInProgress },
  soon: { icon: Schedule, label: messages.pgDueSoon },
  overdue: { icon: Warning, label: messages.v2StateOverdue },
};

const R = 70;
const CIRC = 2 * Math.PI * R;
const GAP = 4;

// Required training as one ring, one part per state; the legend carries the numbers.
export const StateRing = ({ counts }) => {
  const intl = useClassroomIntl();
  const t = (m, v) => intl.formatMessage(m, v);
  const total = STATES.reduce((s, k) => s + (counts[k] || 0), 0);
  const parts = STATES.filter((k) => counts[k] > 0);
  let at = 0;
  const label = parts.map((k) => `${t(STATE_META[k].label)}: ${counts[k]}`).join(', ');
  return (
    <div className="cls3-pg-ring">
      <div className="cls3-pg-ring__pic" role="img" aria-label={label || t(messages.coursesEmpty)}>
        <svg viewBox="0 0 180 180" aria-hidden="true">
          <circle className="cls3-pg-ring__track" cx="90" cy="90" r={R} />
          {parts.map((k) => {
            const len = (counts[k] / total) * CIRC;
            const dash = parts.length > 1 ? Math.max(2, len - GAP) : len;
            const offset = -at;
            at += len;
            return (
              <circle
                key={k}
                className={`cls3-pg-ring__part cls3-pgs--${k}`}
                cx="90"
                cy="90"
                r={R}
                strokeDasharray={`${dash} ${CIRC - dash}`}
                strokeDashoffset={offset}
              >
                <title>{`${t(STATE_META[k].label)}: ${counts[k]}`}</title>
              </circle>
            );
          })}
        </svg>
        <div className="cls3-pg-ring__mid" aria-hidden="true">
          <b>{`${counts.ok || 0}/${total}`}</b>
          <span>{t(messages.v2StateOk)}</span>
        </div>
      </div>
      <ul className="cls3-pg-legend">
        {STATES.map((k) => (
          <li key={k}>
            <i className={`cls3-pgs--${k}`} aria-hidden="true" />
            <span>{t(STATE_META[k].label)}</span>
            <b>{counts[k] || 0}</b>
          </li>
        ))}
      </ul>
    </div>
  );
};
StateRing.propTypes = { counts: PropTypes.objectOf(PropTypes.number).isRequired };

// Four stops to the certificate: Start → Lessons → Quiz → Certificate.
export const journeySteps = ({
  progress = 0, score, passed, completed, certificate,
}) => [
  completed || progress > 0 || score != null,
  completed || progress >= 100 || Boolean(passed),
  completed || Boolean(passed),
  Boolean(certificate),
];
const STOP = [
  [PlayArrow, messages.pgStopStart], [MenuBook, messages.pgStopLessons], [Quiz, messages.pgStopQuiz],
  [WorkspacePremium, messages.pgStopCertificate],
];

export const CourseJourney = ({ rows }) => {
  const intl = useClassroomIntl();
  const Link = useLinkComponent();
  const t = (m, v) => intl.formatMessage(m, v);
  return (
    <ul className="cls3-jny">
      {rows.map((r) => {
        const steps = journeySteps(r);
        const next = steps.findIndex((x) => !x);
        const action = t((r.completed && messages.review) || (steps[0] && messages.continue) || messages.start);
        return (
          <li key={r.key} className={`cls3-tone--${r.tone}`}>
            <div className="cls3-jny__name">
              <b>{r.title}</b>
              <span>
                {r.code && <span className="cls3-code">{r.code}</span>}
                {r.note}
              </span>
            </div>
            <ol className="cls3-jny__track" aria-label={r.title}>
              {STOP.map(([icon, label], i) => {
                const on = steps[i];
                const cls = (on && 'is-on') || (i === next && 'is-next') || '';
                const fill = i === 1 && !on ? Math.min(100, Math.max(0, r.progress || 0)) : 0;
                return (
                  <li key={label.id} className={cls}>
                    {i > 0 && <i className="cls3-jny__rail" aria-hidden="true"><i style={{ width: `${on ? 100 : fill}%` }} /></i>}
                    <span className="cls3-jny__dot" aria-hidden="true"><KitIcon src={on ? Check : icon} size={16} /></span>
                    <span className="cls3-jny__lbl">{t(label)}</span>
                    <span className="cls-sr">{t(on ? messages.pgStopDone : messages.pgStopOpen)}</span>
                  </li>
                );
              })}
            </ol>
            {r.href && (
              <Link
                className={`cls-btn cls-btn--sm ${r.completed ? 'cls-btn--secondary' : 'cls-btn--primary'}`}
                href={r.href}
                aria-label={t(messages.actionLabel, { action, title: r.title })}
              >
                {action}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
};
CourseJourney.propTypes = {
  rows: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    code: PropTypes.string,
    note: PropTypes.string,
    tone: PropTypes.string,
    progress: PropTypes.number,
    score: PropTypes.number,
    passed: PropTypes.bool,
    completed: PropTypes.bool,
    certificate: PropTypes.bool,
    href: PropTypes.string,
  })).isRequired,
};

const DAY = 86400000;
const MONTHS_BACK = 1;
const MONTHS_AHEAD = 13;
const addMonths = (d, n) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
const dayOf = (iso) => new Date(`${iso.slice(0, 10)}T00:00:00Z`);

// Where a date sits on the 14-month calendar, 0–100 (dates outside stick to the edge).
export const calendarX = (date, from, to) => Math.min(100, Math.max(
  0,
  ((date.getTime() - from.getTime()) / (to.getTime() - from.getTime())) * 100,
));

// Training calendar: one lane per requirement. Bar = the time it is (or stays) valid, flag = the date that counts.
export const TrainingCalendar = ({ items, now = new Date() }) => {
  const intl = useClassroomIntl();
  const t = (m, v) => intl.formatMessage(m, v);
  const today = dayOf(bangkokDate(now));
  const from = addMonths(today, -MONTHS_BACK);
  const to = addMonths(today, MONTHS_AHEAD);
  const x = (d) => calendarX(d, from, to);
  const ticks = Array.from({ length: MONTHS_BACK + MONTHS_AHEAD }, (_, i) => addMonths(from, i));
  const nowX = x(today);
  return (
    <div className="cls3-cal">
      <div className="cls3-cal__axis" aria-hidden="true">
        {ticks.filter((d, i) => i % 3 === 0).map((d, i) => (
          <span key={d.toISOString()} style={{ left: `${x(d)}%` }}>
            {formatDate(d.toISOString().slice(0, 10), intl.locale, { day: undefined, year: d.getUTCMonth() === 0 || i === 0 ? 'numeric' : undefined })}
          </span>
        ))}
      </div>
      <ul className="cls3-cal__rows">
        {items.map((it) => {
          const state = chartState(it.state);
          const date = it.date ? dayOf(it.date) : null;
          const beyond = date && date > to; // further than the calendar: the bar runs off the edge, no flag
          const at = date ? x(date) : 100;
          const a = Math.min(nowX, at);
          const w = Math.max(0.8, Math.abs(at - nowX));
          const days = date ? Math.round((date - today) / DAY) : null;
          const name = localized(it.name, intl.locale);
          let text = t(STATE_META[state].label);
          if (date) {
            const when = formatDate(it.date, intl.locale);
            text = t((it.state === 'ok' && messages.v2ValidUntil) || (it.state === 'soon' && messages.v2RenewBy) || messages.cardDue, { date: when });
          } else if (it.state === 'ok') { text = t(messages.pgNoExpiry); }
          return (
            <li key={`${it.group}-${it.course_key}-${name}`} className={`cls3-pgt--${state}`}>
              <div className="cls3-cal__name">
                <span className="cls3-cal__ic" aria-hidden="true"><KitIcon src={STATE_META[state].icon} size={14} /></span>
                <div><b>{name}</b><span>{text}</span></div>
              </div>
              <div className="cls3-cal__lane" title={`${name} · ${text}`}>
                <i className={`cls3-cal__bar cls3-pgs--${state}${beyond ? ' is-beyond' : ''}`} style={{ left: `${a}%`, width: `${Math.min(w, 100 - a)}%` }} aria-hidden="true" />
                {date && !beyond && <i className={`cls3-cal__flag cls3-pgs--${state}`} style={{ left: `${at}%` }} aria-hidden="true" />}
                <i className="cls3-cal__now" style={{ left: `${nowX}%` }} aria-hidden="true" />
                {days != null && (
                  <em style={at > 60 ? { left: `${nowX + 1.6}%` } : { left: `${Math.max(nowX, at) + 1.6}%` }}>
                    {days < 0 ? t(messages.daysLate, { n: -days }) : t(messages.daysLeft, { n: days })}
                  </em>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="cls3-cal__key" aria-hidden="true"><i />{t(messages.v2Today)}</p>
    </div>
  );
};
TrainingCalendar.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.oneOfType([PropTypes.string, PropTypes.shape({})]),
    state: PropTypes.string.isRequired,
    date: PropTypes.string,
    course_key: PropTypes.string,
    group: PropTypes.string,
  })).isRequired,
  now: PropTypes.instanceOf(Date),
};

// Best score per course on one 0–100 scale with the pass mark.
export const ScoreChart = ({ rows, passMark }) => {
  const intl = useClassroomIntl();
  const t = (m, v) => intl.formatMessage(m, v);
  return (
    <div className="cls3-scores" style={{ '--pass': `${passMark}%` }}>
      <p className="cls3-scores__pass"><span>{t(messages.pgPassLine, { pct: passMark })}</span></p>
      <ul>
        {rows.map((r) => {
          const graded = r.score != null;
          const ok = graded && r.score >= passMark;
          const said = graded ? `${r.score}%` : t(messages.pgNoScore);
          return (
            <li key={r.key} className={(!graded && 'is-empty') || (ok ? 'is-ok' : 'is-low')} title={`${r.title} · ${said}`}>
              <span className="cls3-scores__name">{r.title}</span>
              <span className="cls3-scores__bar" aria-hidden="true">
                {graded && <i style={{ width: `${r.score}%` }} />}
              </span>
              <b>
                {graded && <KitIcon src={ok ? Check : Warning} size={14} />}
                {said}
                {graded && <span className="cls-sr">{` ${t(ok ? messages.pgScorePass : messages.pgScoreLow)}`}</span>}
              </b>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
ScoreChart.propTypes = {
  rows: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.string.isRequired, title: PropTypes.string.isRequired, score: PropTypes.number,
  })).isRequired,
  passMark: PropTypes.number.isRequired,
};

// Learning time: 8 weeks (CA-16) or this week (CA-11). One series → no legend; hover / focus shows the value.
export const TimeChart = ({ weeks = [], days = [], now = new Date() }) => {
  const intl = useClassroomIntl();
  const t = (m, v) => intl.formatMessage(m, v);
  const [chosen, setView] = useState(null); // weeks can arrive after the first paint
  const view = chosen || (weeks.length ? 'weeks' : 'days');
  const today = bangkokDate(now);
  const spoken = (min) => (min < 60 ? t(messages.v2Minutes, { n: min })
    : t(messages.duration, { hours: formatHours(min / 60, intl.locale) }));
  const bars = view === 'weeks'
    ? weeks.map((w, i) => ({
      key: w.week_start,
      min: w.minutes || 0,
      label: formatDate(w.week_start, intl.locale, { year: undefined }),
      on: i === weeks.length - 1,
    }))
    : days.map((d) => ({
      key: d.date,
      min: d.minutes || 0,
      label: dayLabel(d.date, intl.locale),
      on: d.date === today,
      future: d.minutes == null,
    }));
  const total = bars.reduce((s, b) => s + b.min, 0);
  const max = Math.max(30, ...bars.map((b) => b.min));
  const top = max <= 60 ? Math.ceil(max / 15) * 15 : Math.ceil(max / 60) * 60;
  return (
    <>
      <div className="cls3-time__head">
        <p><b>{spoken(total)}</b><span>{t(view === 'weeks' ? messages.pgLast8 : messages.v2ThisWeek)}</span></p>
        {weeks.length > 0 && days.length > 0 && (
          <div className="cls3-stabs cls3-stabs--sm" role="group" aria-label={t(messages.pgTime)}>
            {[['weeks', messages.pgLast8], ['days', messages.v2ThisWeek]].map(([k, m]) => (
              <button key={k} type="button" className="cls3-stab" aria-pressed={view === k} onClick={() => setView(k)}>{t(m)}</button>
            ))}
          </div>
        )}
      </div>
      {total === 0 ? <p className="cls3-time__none">{t(messages.pgNoTime)}</p> : (
        <div className="cls3-time">
          <div className="cls3-time__grid" aria-hidden="true">
            {[top, top / 2, 0].map((v) => <span key={v}>{v === 0 ? '0' : spoken(v)}</span>)}
          </div>
          <ul>
            {bars.map((b) => (
              <li key={b.key} className={`${b.on ? 'is-on' : ''}${b.future ? ' is-future' : ''}`}>
                {/* focusable so keyboard users get the same value bubble as the mouse */}
                {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
                <span className="cls3-time__col" tabIndex={0} role="img" aria-label={`${b.label}: ${spoken(b.min)}`}>
                  <em aria-hidden="true">{spoken(b.min)}</em>
                  <i aria-hidden="true" style={{ height: b.min ? `max(4px, ${(b.min / top) * 100}%)` : 0 }} />
                </span>
                <span className="cls3-time__lbl" aria-hidden="true">{b.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};
TimeChart.propTypes = {
  weeks: PropTypes.arrayOf(PropTypes.shape({ week_start: PropTypes.string, minutes: PropTypes.number })),
  days: PropTypes.arrayOf(PropTypes.shape({ date: PropTypes.string, minutes: PropTypes.number })),
  now: PropTypes.instanceOf(Date),
};
