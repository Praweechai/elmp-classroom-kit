import { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { ChevronRight, Search } from '@openedx/paragon/icons';

import {
  formatDate, localized, messages, useClassroomIntl,
} from '../i18n';
import { pctOf } from '../components/Dashboard';
import { StatusChip } from '../components/CourseCard2';
import Dropdown from '../components/Dropdown';
import { Notice, Skeleton } from '../components/Feedback';
import KitIcon from '../components/KitIcon';
import { statusTone, usePageEnter } from '../components/Learner21';
import { useLinkComponent } from '../components/LinkContext';
import PageStrip from '../components/PageStrip';

// S-102 Grades 2.1 (Learner v2, doc 10 V-1.03): NetAcad "learning history" rows — one row per course with
// started / due / completed / best score / status, search, status filter and sort. CA-16 (`grades`) gives the
// dates, best score and the graded parts ("Details" opens them); without CA-16 the rows come from CA-11 only
// (score + status + due date; dates the Portal does not know show "—").

const KIND = { quiz: messages.grKindQuiz, activity: messages.grKindActivity, exam: messages.grKindExam };
const pct = (score, max) => Math.round((score / max) * 100);

// CA-11 courses + CA-11 deadlines + CA-16 rows → one list (CA-16-only courses are kept too).
export const gradeRows = ({ dashboard, grades, locale }) => {
  const d = dashboard || {};
  const byKey = Object.fromEntries((grades?.courses || []).map((g) => [g.course_key, g]));
  const due = Object.fromEntries((d.deadlines || []).map((x) => [x.course_key, x.due_at]));
  const rows = (d.courses || []).map((c) => {
    const g = byKey[c.course_key] || {};
    delete byKey[c.course_key];
    return {
      key: c.course_key,
      code: c.code,
      title: localized(g.title || c.title, locale),
      category: c.category,
      required: Boolean(c.required),
      status: c.status === 'passed' ? 'completed' : (c.status || 'not_started'),
      progress: c.status === 'completed' ? 100 : pctOf(c.units_done, c.units_total),
      href: c.resume_href || c.href,
      score: g.grade_pct ?? c.score_pct ?? null,
      startedAt: g.started_at || null,
      dueAt: g.due_at || due[c.course_key] || null,
      completedAt: g.completed_at || null,
      lastActivityAt: c.last_activity_at || null,
      parts: g.parts || [],
    };
  });
  Object.values(byKey).forEach((g) => rows.push({
    key: g.course_key,
    code: g.code,
    title: localized(g.title, locale),
    required: false,
    status: (g.passed && 'completed') || (g.started_at ? 'in_progress' : 'not_started'),
    progress: g.passed ? 100 : 0,
    score: g.grade_pct ?? null,
    startedAt: g.started_at || null,
    dueAt: g.due_at || null,
    completedAt: g.completed_at || null,
    parts: g.parts || [],
  }));
  return rows;
};

const sorters = {
  recent: (a, b) => (b.completedAt || b.startedAt || b.lastActivityAt || '').localeCompare(a.completedAt || a.startedAt || a.lastActivityAt || ''),
  due: (a, b) => (a.dueAt || '9999').localeCompare(b.dueAt || '9999'),
  name: (a, b) => a.title.localeCompare(b.title),
};

// Plan 11.6 (owner 2026-12-07): a grade report like Moodle's "Courses I am taking": Course name | Grade, one line per
// course; tapping a course opens its graded items. Status and Completed columns from 768 px.
const PartsTable = ({ row, passMark }) => {
  const intl = useClassroomIntl();
  const t = (m, v) => intl.formatMessage(m, v);
  return (
    <table className="cls3-gparts">
      <caption className="cls-sr">{t(messages.grItems, { title: row.title })}</caption>
      <thead>
        <tr>
          <th scope="col">{t(messages.grColAssessment)}</th>
          <th scope="col" className="cls3-gcol-wide">{t(messages.grColType)}</th>
          <th scope="col" className="cls3-gcol-wide cls-num">{t(messages.grColAttempts)}</th>
          <th scope="col" className="cls-num">{t(messages.colScore)}</th>
          <th scope="col" className="cls-num">{t(messages.grColPercent)}</th>
        </tr>
      </thead>
      <tbody>
        {row.parts.map((p) => {
          const graded = p.score != null;
          const percent = graded ? pct(p.score, p.max) : null;
          const ok = p.passed ?? percent >= passMark;
          return (
            <tr key={p.block_id}>
              <th scope="row">{localized(p.name, intl.locale)}</th>
              <td className="cls3-gcol-wide">{KIND[p.kind] ? t(KIND[p.kind]) : p.kind}</td>
              <td className="cls3-gcol-wide cls-num">{p.attempts ?? 0}</td>
              <td className="cls-num">{graded ? `${p.score} / ${p.max}` : t(messages.grPending)}</td>
              <td className={`cls-num${(graded && ok && ' is-pass') || (graded && ' is-low') || ''}`}>{graded ? `${percent}%` : '–'}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
PartsTable.propTypes = {
  row: PropTypes.shape({ title: PropTypes.string, parts: PropTypes.arrayOf(PropTypes.shape({})) }).isRequired,
  passMark: PropTypes.number.isRequired,
};

const fmtPct = (v) => `${Number(v).toFixed(2)} %`;

const GradeRow = ({ row, passMark, index }) => {
  const intl = useClassroomIntl();
  const Link = useLinkComponent();
  const t = (m, v) => intl.formatMessage(m, v);
  const [open, setOpen] = useState(false);
  const tone = statusTone(row.status);
  const date = (v) => (v ? formatDate(v, intl.locale) : '–');
  const detailsId = `cls3-gr-more-${row.code || index}`;
  const can = row.parts.length > 0;
  const passed = row.score != null && (tone === 'done' || row.score >= passMark);
  let meta = row.code ? [row.code] : [];
  if (tone === 'done' && row.completedAt) {
    meta = [...meta, t(messages.v2CompletedOn, { date: date(row.completedAt) })];
  } else {
    const due = row.dueAt && t(messages.cardDue, { date: date(row.dueAt) });
    meta = [...meta, t(messages.v2PctDone, { pct: row.progress }), due];
  }
  return (
    <>
      <tr className={`cls3-grow cls3-tone--${tone}${open ? ' is-open' : ''}${can ? ' is-click' : ''}`} onClick={can ? () => setOpen(!open) : undefined}>
        <th scope="row">
          {row.href
            ? <Link className="cls3-grow__name" href={row.href} onClick={(e) => e.stopPropagation()}>{row.title}</Link>
            : <span className="cls3-grow__name">{row.title}</span>}
          <small>{meta.filter(Boolean).join(' · ')}</small>
        </th>
        <td className="cls3-gcol-wide"><StatusChip status={row.status} /></td>
        <td className="cls3-gcol-wide">{date(row.completedAt)}</td>
        <td className="cls-num">
          {row.score == null
            ? <span className="cls3-grade is-none">–<small>{t(messages.grNotGraded)}</small></span>
            : (
              <span className={`cls3-grade ${passed ? 'is-pass' : 'is-low'}`}>
                {fmtPct(row.score)}
                <small>{t(passed ? messages.grPassed : messages.grBelow)}</small>
              </span>
            )}
        </td>
        <td className="cls3-grow__more">
          {can && (
            <button
              type="button"
              className="cls3-gbtn"
              aria-expanded={open}
              aria-controls={detailsId}
              aria-label={t(messages.grItems, { title: row.title })}
              onClick={(e) => { e.stopPropagation(); setOpen(!open); }}
            >
              <KitIcon src={ChevronRight} size={20} />
            </button>
          )}
        </td>
      </tr>
      {open && (
        <tr className="cls3-grow-parts" id={detailsId}>
          <td colSpan={5}><PartsTable row={row} passMark={passMark} /></td>
        </tr>
      )}
    </>
  );
};
GradeRow.propTypes = {
  row: PropTypes.shape({
    code: PropTypes.string,
    title: PropTypes.string,
    status: PropTypes.string,
    progress: PropTypes.number,
    href: PropTypes.string,
    score: PropTypes.number,
    dueAt: PropTypes.string,
    completedAt: PropTypes.string,
    parts: PropTypes.arrayOf(PropTypes.shape({})),
  }).isRequired,
  passMark: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
};

const SHOW = { all: messages.mlAll, graded: messages.grShowGraded, none: messages.grNotGraded };

const GradesView = ({
  dashboard, grades, status = 'ready', passMark = 60, onRetry,
}) => {
  const intl = useClassroomIntl();
  const t = (m, v) => intl.formatMessage(m, v);
  const [q, setQ] = useState('');
  const [show, setShow] = useState('all');
  const pageRef = usePageEnter([status]);
  const rows = useMemo(() => gradeRows({ dashboard, grades, locale: intl.locale }), [dashboard, grades, intl.locale]);

  const intro = <PageStrip id="cls3-grades-strip" title={t(messages.shell3Grades)} />;
  if (status === 'loading') {
    return (
      <div className="cls3-v2" aria-busy="true">
        {intro}
        <Skeleton height={20} width="60%" />
        {[0, 1, 2, 3].map((i) => <Skeleton key={i} height={56} radius={8} />)}
      </div>
    );
  }
  const needle = q.trim().toLowerCase();
  const shown = rows
    .filter((r) => show === 'all' || (show === 'graded' ? r.score != null : r.score == null))
    .filter((r) => !needle || `${r.title} ${r.code || ''}`.toLowerCase().includes(needle))
    // not finished first (what is still open), then the most recent
    .sort((a, b) => (Number(statusTone(a.status) === 'done') - Number(statusTone(b.status) === 'done')) || sorters.recent(a, b));
  const graded = rows.filter((r) => r.score != null);
  const average = graded.length ? Math.round(graded.reduce((s, r) => s + r.score, 0) / graded.length) : null;
  const passedN = graded.filter((r) => statusTone(r.status) === 'done' || r.score >= passMark).length;

  return (
    <div className="cls3-v2 cls3-gr" ref={pageRef}>
      {intro}
      {status === 'error' && <Notice onRetry={onRetry}>{t(messages.notAvailable)}</Notice>}
      {status !== 'error' && (
        <>
          <p className="cls3-sumline">
            {average != null && <span>{t(messages.grAvgPct, { pct: average })}</span>}
            <span>{t(messages.grPassedN, { n: passedN, total: rows.length })}</span>
            <span>{t(messages.pgPassLine, { pct: passMark })}</span>
          </p>
          <div className="cls3-filters cls3-gr-tools">
            <label className="cls3-field" htmlFor="cls3-gr-q">
              <KitIcon src={Search} size={18} />
              <span className="cls-sr">{t(messages.v2Search)}</span>
              <input id="cls3-gr-q" type="search" value={q} placeholder={t(messages.v2Search)} onChange={(e) => setQ(e.target.value)} />
            </label>
            <Dropdown
              id="cls3-gr-show"
              label={t(messages.v2Status)}
              hideLabel
              value={show}
              options={Object.entries(SHOW).map(([value, m]) => ({ value, label: t(m) }))}
              onChange={setShow}
            />
          </div>
          <p className="cls-sr" role="status">{t(messages.coursesCount, { n: shown.length })}</p>
          {shown.length > 0 ? (
            <div className="cls3-gtable-wrap cls3-rise">
              <table className="cls3-gtable">
                <caption className="cls-sr">{t(messages.shell3Grades)}</caption>
                <thead>
                  <tr>
                    <th scope="col">{t(messages.grColCourse)}</th>
                    <th scope="col" className="cls3-gcol-wide">{t(messages.v2Status)}</th>
                    <th scope="col" className="cls3-gcol-wide">{t(messages.v2Completed)}</th>
                    <th scope="col" className="cls-num">{t(messages.grGradeCol)}</th>
                    <th scope="col"><span className="cls-sr">{t(messages.v2Details)}</span></th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((r, i) => <GradeRow key={r.key} row={r} passMark={passMark} index={i} />)}
                </tbody>
              </table>
            </div>
          ) : <p className="cls3-empty">{t(rows.length ? messages.coursesEmpty : messages.grEmpty)}</p>}
          {graded.some((r) => r.parts.length) && <p className="cls3-note">{t(messages.grTapHint)}</p>}
        </>
      )}
    </div>
  );
};

GradesView.propTypes = {
  dashboard: PropTypes.shape({ // CA-11
    courses: PropTypes.arrayOf(PropTypes.shape({})),
    deadlines: PropTypes.arrayOf(PropTypes.shape({})),
  }),
  grades: PropTypes.shape({ // CA-16: course rows with dates + parts
    courses: PropTypes.arrayOf(PropTypes.shape({})),
  }),
  status: PropTypes.oneOf(['loading', 'ready', 'error']),
  passMark: PropTypes.number,
  onRetry: PropTypes.func,
};

export default GradesView;
