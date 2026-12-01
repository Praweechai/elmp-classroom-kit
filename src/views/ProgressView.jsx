import PropTypes from 'prop-types';
import {
  ArrowForward, CheckCircle, Quiz, Schedule, VerifiedUser, Warning, WorkspacePremium,
} from '@openedx/paragon/icons';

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
  CourseJourney, STATES, ScoreChart, StateRing, TimeChart, TrainingCalendar, chartState,
} from '../components/ProgressCharts';
import { gradeRows } from './GradesView';

// S-103 Progress (owner 2026-12-01: a progress page, not a second course list): status ring + what to do next,
// four numbers, the road to each certificate, training calendar (14 months), quiz scores against the pass mark,
// learning time. Data the page already had: CA-11 dashboard, CA-16 grades, CA-17 compliance, CA-07 certificates.
// A part whose data is missing is not shown.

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

const Stat = ({
  icon, value, label, of,
}) => (
  <li className="cls3-pgstat cls3-rise">
    <span className="cls3-pgstat__ic" aria-hidden="true"><KitIcon src={icon} size={22} /></span>
    <div>
      <b>{value}{of != null && <small>{` / ${of}`}</small>}</b>
      <span>{label}</span>
    </div>
  </li>
);
Stat.propTypes = {
  icon: PropTypes.elementType.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  label: PropTypes.string.isRequired,
  of: PropTypes.number,
};

const ProgressView = ({
  dashboard, grades, compliance, certificates, status = 'ready', now, onRetry, features = {}, passMark = 60,
}) => {
  const intl = useClassroomIntl();
  const Link = useLinkComponent();
  const t = (m, v) => intl.formatMessage(m, v);
  const pageRef = usePageEnter([status]);
  const intro = <PageStrip id="cls3-progress-strip" title={t(messages.pgTitle)}>{t(messages.pgSub)}</PageStrip>;
  if (status === 'loading') {
    return (
      <div className="cls3-v2" aria-busy="true">
        {intro}
        <Skeleton height={236} radius={24} />
        <div className="cls3-pgstats">{[0, 1, 2, 3].map((i) => <Skeleton key={i} height={84} radius={16} />)}</div>
        <Skeleton height={320} radius={16} />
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
  const certCount = certificates ? (certificates.filter((c) => !c.revoked_at)).length : d.rings?.certificates;

  return (
    <div className="cls3-v2" ref={pageRef}>
      {intro}
      <section className={`cls3-card2 cls3-pghero cls3-rise${need ? ' is-warn' : ''}`} aria-labelledby="cls3-pg-req">
        <StateRing counts={counts} />
        <div className="cls3-pghero__txt">
          <h2 id="cls3-pg-req">{t(messages.v2GroupRequired)}</h2>
          <p className="cls3-pghero__line" role="status">
            <KitIcon src={need ? Warning : VerifiedUser} size={22} />
            {need ? t(messages.v2ActionN, { n: need }) : t(next ? messages.pgOnTrack : messages.v2AllGood)}
          </p>
          {next && (
            <div className="cls3-pghero__next">
              <div>
                <span>{t(messages.pgDoNext)}</span>
                <b>{localized(nextCourse?.title || next.name, intl.locale)}</b>
                {next.date && <small>{t(messages.cardDue, { date: formatDate(next.date, intl.locale) })}</small>}
              </div>
              {nextHref && (
                <Link className="cls-btn cls-btn--primary" href={nextHref}>
                  {t(nextCourse.units_done > 0 ? messages.continue : messages.start)}
                  <KitIcon src={ArrowForward} size={18} />
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      <ul className="cls3-pgstats" aria-label={t(messages.pgNumbers)}>
        <Stat icon={CheckCircle} value={done} of={rows.length} label={t(messages.pgCoursesDone)} />
        {quizzes && <Stat icon={Quiz} value={quizzes[0]} of={quizzes[1]} label={t(messages.pgQuizzes)} />}
        {certCount != null && <Stat icon={WorkspacePremium} value={certCount} label={t(messages.pgCertificates)} />}
        {average != null
          ? <Stat icon={VerifiedUser} value={`${average}%`} label={t(messages.pgAverage)} />
          : <Stat icon={Schedule} value={timeText} label={t(messages.pgTime)} />}
      </ul>

      <section className="cls3-card2 cls3-pgcard cls3-rise" aria-labelledby="cls3-pg-jny">
        <h2 id="cls3-pg-jny" className="cls3-card2__title">{t(messages.pgJourney)}</h2>
        <p className="cls3-note">{t(messages.pgJourneySub)}</p>
        {rows.length ? <CourseJourney rows={rows} /> : <p className="cls3-empty">{t(messages.coursesEmpty)}</p>}
      </section>

      {items.length > 0 && (
        <section className="cls3-card2 cls3-pgcard cls3-rise" aria-labelledby="cls3-pg-cal">
          <h2 id="cls3-pg-cal" className="cls3-card2__title">{t(messages.pgCalendar)}</h2>
          <p className="cls3-note">{t(messages.pgCalendarSub)}</p>
          <TrainingCalendar items={items} now={now} />
        </section>
      )}

      <div className="cls3-pgtwo">
        {rows.length > 0 && (
          <section className="cls3-card2 cls3-pgcard cls3-rise" aria-labelledby="cls3-pg-scores">
            <h2 id="cls3-pg-scores" className="cls3-card2__title">{t(messages.pgScores)}</h2>
            <ScoreChart rows={rows} passMark={passMark} />
          </section>
        )}
        {(weeks.length > 0 || days.length > 0) && (
          <section className="cls3-card2 cls3-pgcard cls3-rise" aria-labelledby="cls3-pg-time">
            <h2 id="cls3-pg-time" className="cls3-card2__title">{t(messages.pgTime)}</h2>
            <TimeChart weeks={weeks} days={days} now={now} />
          </section>
        )}
        <LicenceCard licence={features.compliance !== false ? compliance?.licence : null} />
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
