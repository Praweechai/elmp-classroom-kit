import PropTypes from 'prop-types';
import { ArrowForward, VerifiedUser, Warning } from '@openedx/paragon/icons';

import {
  formatDate, formatHours, localized, messages, useClassroomIntl,
} from '../i18n';
import { Notice, Skeleton } from '../components/Feedback';
import KitIcon from '../components/KitIcon';
import {
  LicenceCard, learningTimeShape, statusTone, usePageEnter,
} from '../components/Learner21';
import { useLinkComponent } from '../components/LinkContext';
import PageStrip from '../components/PageStrip';
import {
  STATES, TimeChart, chartState, journeySteps,
} from '../components/ProgressCharts';
import { gradeRows } from './GradesView';

// S-103 Progress (owner 2026-12-01: a progress page, not a second course list): status ring + what to do next,
// four numbers, the road to each certificate, training calendar (14 months), quiz scores against the pass mark,
// learning time. Data the page already had: CA-11 dashboard, CA-16 grades, CA-17 compliance, CA-07 certificates.
// A part whose data is missing is not shown.
// Plan 11.6 (owner 2026-12-07): the facts first, small. One summary row (ring + 3 numbers), then one row per course
// (%, bar, step 1-4, quiz score or due date), learning time, licence. No "valid until" list or training calendar:
// renewals are HR's and the system's job (RenewCompliancePlansJob reopens the course as a new To do before it expires).

// Before CA-17: CA-11 required courses → one group.
export const fallbackGroups = (dashboard) => {
  const d = dashboard || {};
  const due = Object.fromEntries((d.deadlines || []).map((x) => [x.course_key, x.due_at]));
  const items = (d.courses || []).filter((c) => c.required).map((c) => {
    const state = ({
      completed: 'ok', passed: 'ok', overdue: 'overdue', not_started: 'due',
    })[c.status] || 'in_progress';
    return {
      name: c.title, course_key: c.course_key, every_months: undefined, state, date: due[c.course_key] || null,
    };
  });
  return items.length ? [{ key: 'required', items }] : [];
};

const URGENCY = {
  overdue: 0, soon: 1, due: 2, in_progress: 3, ok: 4,
};
// The requirement to do now: the most urgent state, then the earliest date.
// Same date → the order of My Learning, so both pages name the same next course.
export const nextItem = (items, order = []) => items.filter((i) => i.state !== 'ok')
  .sort((a, b) => (URGENCY[a.state] - URGENCY[b.state]) || (a.date || '9999').localeCompare(b.date || '9999')
    || (order.indexOf(a.course_key) - order.indexOf(b.course_key)))[0] || null;

const R = 24;
const CIRC = 2 * Math.PI * R;
const MiniRing = ({ done, total, label }) => (
  <div className="cls3-pgring" role="img" aria-label={label}>
    <svg viewBox="0 0 60 60" aria-hidden="true">
      <circle className="cls3-pgring__track" cx="30" cy="30" r={R} />
      {total > 0 && done > 0 && (
        <circle
          className={`cls3-pgring__fill${done === total ? ' is-full' : ''}`}
          cx="30"
          cy="30"
          r={R}
          strokeDasharray={`${(done / total) * CIRC} ${CIRC}`}
        />
      )}
    </svg>
    <b aria-hidden="true">{`${done}/${total}`}</b>
  </div>
);
MiniRing.propTypes = {
  done: PropTypes.number.isRequired, total: PropTypes.number.isRequired, label: PropTypes.string.isRequired,
};

const STEP_TEXT = [messages.pgStep0, messages.pgStep1, messages.pgStep2, messages.pgStep3, messages.pgStep4];

const CourseRow = ({ row }) => {
  const intl = useClassroomIntl();
  const Link = useLinkComponent();
  const t = (m, v) => intl.formatMessage(m, v);
  const steps = journeySteps(row);
  const firstOpen = steps.findIndex((x) => !x);
  const n = (row.completed || firstOpen === -1) ? 4 : firstOpen;
  const pct = row.completed ? 100 : Math.round(row.progress || 0);
  const late = row.tone === 'overdue';
  const tail = row.completed
    ? (row.score != null && t(messages.pgQuizPct, { pct: row.score }))
    : (row.dueAt && t(messages.cardDue, { date: formatDate(row.dueAt, intl.locale) }));
  return (
    <li className={`cls3-pgrow cls3-tone--${row.tone}`}>
      {row.href ? <Link className="cls3-pgrow__t" href={row.href}>{row.title}</Link> : <span className="cls3-pgrow__t">{row.title}</span>}
      <b className="cls3-pgrow__pct">{`${pct}%`}</b>
      <span className="cls-bar cls3-pgrow__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={row.title}>
        <i style={{ width: `${pct}%` }} />
      </span>
      <span className="cls3-pgrow__m">
        <span className="cls3-steps" role="img" aria-label={t(messages.pgStepsOf, { n })}>
          {[0, 1, 2, 3].map((i) => <i key={i} className={i < n ? 'is-on' : undefined} />)}
        </span>
        <span>{t(STEP_TEXT[n])}</span>
        {tail && <span className={late ? 'is-late' : undefined}>{`· ${tail}`}</span>}
      </span>
    </li>
  );
};
CourseRow.propTypes = {
  row: PropTypes.shape({
    title: PropTypes.string,
    href: PropTypes.string,
    tone: PropTypes.string,
    completed: PropTypes.bool,
    progress: PropTypes.number,
    score: PropTypes.number,
    dueAt: PropTypes.string,
  }).isRequired,
};

const ProgressView = ({
  dashboard, grades, compliance, certificates, status = 'ready', now, onRetry, features = {}, passMark = 60,
}) => {
  const intl = useClassroomIntl();
  const Link = useLinkComponent();
  const t = (m, v) => intl.formatMessage(m, v);
  const pageRef = usePageEnter([status]);
  const intro = <PageStrip id="cls3-progress-strip" title={t(messages.pgTitle)} />;
  if (status === 'loading') {
    return (
      <div className="cls3-v2" aria-busy="true">
        {intro}
        <Skeleton height={84} radius={12} />
        <Skeleton height={320} radius={12} />
      </div>
    );
  }
  if (status === 'error') {
    return <div className="cls3-v2">{intro}<Notice onRetry={onRetry}>{t(messages.notAvailable)}</Notice></div>;
  }

  const d = dashboard || {};
  const byKey = Object.fromEntries((d.courses || []).map((c) => [c.course_key, c]));
  const groups = (features.compliance !== false && compliance?.groups) || fallbackGroups(d);
  const items = groups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.key })));
  const counts = Object.fromEntries(STATES.map((k) => [k, items.filter((i) => chartState(i.state) === k).length]));
  const need = counts.overdue + counts.soon;
  const next = nextItem(items, (d.courses || []).map((c) => c.course_key));
  const nextCourse = next && byKey[next.course_key];
  const nextHref = nextCourse && (nextCourse.resume_href || nextCourse.href);

  const earned = new Set((certificates || []).filter((c) => !c.revoked_at && c.course_key).map((c) => c.course_key));
  const rows = gradeRows({ dashboard: d, grades, locale: intl.locale }).map((r) => {
    const completed = statusTone(r.status) === 'done';
    const passed = completed || (r.score != null && r.score >= passMark);
    let note = r.progress > 0 ? t(messages.v2PctDone, { pct: r.progress }) : t(messages.v2StTodo);
    if (completed && r.completedAt) {
      note = t(messages.v2CompletedOn, { date: formatDate(r.completedAt, intl.locale) });
    } else if (r.dueAt) {
      note = `${note} · ${t(messages.cardDue, { date: formatDate(r.dueAt, intl.locale) })}`;
    }
    return {
      ...r, tone: statusTone(r.status), completed, passed, note, certificate: earned.has(r.key),
    };
  }).sort((a, b) => (Number(a.completed) - Number(b.completed)) || (a.dueAt || '9999').localeCompare(b.dueAt || '9999'));

  const done = rows.filter((r) => r.completed).length;
  const quizzes = grades?.summary?.quizzes_passed || d.rings?.quizzes_passed;
  const average = grades?.summary?.average_pct;
  const weeks = grades?.weekly_minutes || [];
  const days = (features.streak !== false && d.learning_time?.week_days) || [];
  const minutes = weeks.reduce((s, w) => s + (w.minutes || 0), 0);
  const timeText = minutes < 60 ? t(messages.p4Minutes, { n: minutes })
    : t(messages.duration, { hours: formatHours(minutes / 60, intl.locale) });
  const reqTotal = items.length;
  const reqOk = counts.ok || 0;
  const reqLeft = reqTotal - reqOk;
  const licence = features.compliance !== false ? compliance?.licence : null;

  return (
    <div className="cls3-v2 cls3-pg" ref={pageRef}>
      {intro}
      <section className={`cls3-pgsum cls3-rise${need ? ' is-warn' : ''}`} aria-labelledby="cls3-pg-req">
        <MiniRing done={reqTotal ? reqOk : done} total={reqTotal || rows.length} label={t(messages.v2GroupRequired)} />
        <div className="cls3-pgsum__txt">
          <h2 id="cls3-pg-req">
            {need > 0 && <KitIcon src={Warning} size={18} />}
            {!need && !reqLeft && <KitIcon src={VerifiedUser} size={18} />}
            {(need > 0 && t(messages.v2ActionN, { n: need }))
              || (reqLeft > 0 && t(messages.pgLeftN, { n: reqLeft }))
              || t(messages.pgUpToDate)}
          </h2>
          <dl className="cls3-pgsum__nums">
            <div><dt>{t(messages.pgCoursesShort)}</dt><dd>{`${done}/${rows.length}`}</dd></div>
            {quizzes && <div><dt>{t(messages.pgQuizzes)}</dt><dd>{`${quizzes[0]}/${quizzes[1]}`}</dd></div>}
            {average != null && <div><dt>{t(messages.pgAverage)}</dt><dd>{`${average}%`}</dd></div>}
          </dl>
        </div>
        {next && nextHref && (
          <div className="cls3-pgsum__next">
            <span>
              <small>{t(messages.pgDoNext)}</small>
              <b>{localized(nextCourse?.title || next.name, intl.locale)}</b>
            </span>
            <Link className="cls-btn cls-btn--primary cls-btn--sm" href={nextHref}>
              {t(nextCourse.units_done > 0 ? messages.continue : messages.start)}
              <KitIcon src={ArrowForward} size={16} />
            </Link>
          </div>
        )}
      </section>

      <div className="cls3-pgtwo2">
        <section aria-labelledby="cls3-pg-each">
          <div className="cls3-sec-h">
            <h2 id="cls3-pg-each" className="cls3-h3">{t(messages.pgEachCourse)}</h2>
            <span className="cls3-note">{t(messages.pgStepsHint)}</span>
          </div>
          {rows.length
            ? <ul className="cls3-pgrows cls3-rise">{rows.map((r) => <CourseRow key={r.key} row={r} />)}</ul>
            : <p className="cls3-empty">{t(messages.coursesEmpty)}</p>}
        </section>
        <div className="cls3-pgside">
          {(weeks.length > 0 || days.length > 0) && (
            <section className="cls3-card2 cls3-pgcard cls3-rise" aria-labelledby="cls3-pg-time">
              <div className="cls3-sec-h">
                <h2 id="cls3-pg-time" className="cls3-h3">{t(messages.pgTime)}</h2>
                {weeks.length > 0 && <span className="cls3-note">{t(messages.pgTimeLine, { time: timeText })}</span>}
              </div>
              <TimeChart weeks={weeks} days={days} now={now} />
            </section>
          )}
          <LicenceCard licence={licence} />
        </div>
      </div>
    </div>
  );
};

ProgressView.propTypes = {
  dashboard: PropTypes.shape({ // CA-11
    courses: PropTypes.arrayOf(PropTypes.shape({})),
    deadlines: PropTypes.arrayOf(PropTypes.shape({})),
    learning_time: learningTimeShape,
    rings: PropTypes.shape({}),
  }),
  grades: PropTypes.shape({ // CA-16: scores, quiz counts, 8 weeks of minutes
    summary: PropTypes.shape({
      quizzes_passed: PropTypes.arrayOf(PropTypes.number), average_pct: PropTypes.number,
    }),
    weekly_minutes: PropTypes.arrayOf(PropTypes.shape({})),
  }),
  compliance: PropTypes.shape({ // CA-17 (D-94)
    groups: PropTypes.arrayOf(PropTypes.shape({
      key: PropTypes.string, items: PropTypes.arrayOf(PropTypes.shape({})),
    })),
    licence: LicenceCard.propTypes.licence,
  }),
  certificates: PropTypes.arrayOf(PropTypes.shape({ course_key: PropTypes.string })), // CA-07
  status: PropTypes.oneOf(['loading', 'ready', 'error']),
  now: PropTypes.instanceOf(Date),
  onRetry: PropTypes.func,
  features: PropTypes.shape({ streak: PropTypes.bool, compliance: PropTypes.bool }),
  passMark: PropTypes.number,
};

export default ProgressView;
