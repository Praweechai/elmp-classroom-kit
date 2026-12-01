import {
  useEffect, useMemo, useRef, useState,
} from 'react';
import PropTypes from 'prop-types';
import {
  GridView, Search, VerifiedUser, ViewList, Warning,
} from '@openedx/paragon/icons';

import {
  greetingKey, localized, messages, useClassroomIntl,
} from '../i18n';
import CourseCard2, { categoryLabel } from '../components/CourseCard2';
import { pctOf } from '../components/Dashboard';
import Dropdown from '../components/Dropdown';
import { Notice, Skeleton } from '../components/Feedback';
import KitIcon from '../components/KitIcon';
import {
  DateDeadlines, ResumeHero, STATUS_TONES, TONE_LABEL, statusTone, usePageEnter,
} from '../components/Learner21';

// S-100 My Learning (owner 2026-12-01): greeting + overdue alert, "Pick up where you left off" + upcoming deadlines,
// then EVERY course in one list: status tabs with counts, search, category, sort, grid / list. There is no Courses
// page any more: Explore (?category=) and the top-bar search (?q=) land here.
// Removed on the owner's word: daily goal + streak, next quizzes, achievements, the four status cards.

const SORTS = {
  due: messages.mlSortDue,
  recent: messages.mlSortRecent,
  progress: messages.mlSortProgress,
  title: messages.mlSortTitle,
};

// CA-11 course (+ CA-11 deadline, + CA-15 entry when Part 2 is on) → CourseCard2 props.
export const toCard = (course, { deadline, entry, locale }) => {
  const progress = entry?.progress_pct ?? pctOf(course.units_done, course.units_total);
  let status = course.status === 'passed' ? 'completed' : course.status;
  const soon = deadline && deadline.days_left >= 0 && deadline.days_left <= 7;
  if (soon && status === 'in_progress') { status = 'due_soon'; }
  return {
    code: course.code,
    title: localized(course.title, locale),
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
    nextTitle: localized(course.next_title, locale) || undefined,
  };
};

const sorters = {
  recent: (a, b) => (b.lastActivityAt || '').localeCompare(a.lastActivityAt || ''),
  due: (a, b) => (a.dueAt || '9999').localeCompare(b.dueAt || '9999'),
  progress: (a, b) => b.progress - a.progress,
  title: (a, b) => a.title.localeCompare(b.title),
};

// The course to continue now: overdue first (most late), then in progress (most recent), then to do (soonest due).
export const pickResume = (cards) => {
  const by = (tone) => cards.filter((c) => statusTone(c.status) === tone);
  return by('overdue').sort(sorters.due)[0]
    || by('progress').sort(sorters.recent)[0]
    || by('todo').sort(sorters.due)[0]
    || null;
};

const DAY = 86400000;
// CA-15 entry (a course the learner may take but is not in yet) → CourseCard2 props.
export const entryToCard = (e, { locale, now = new Date() }) => {
  let status = e.learner_status || 'not_started';
  const left = e.due_at ? (new Date(e.due_at).getTime() - now.getTime()) / DAY : null;
  if (status === 'in_progress' && left !== null && left >= 0 && left <= 7) { status = 'due_soon'; }
  return {
    code: e.code,
    title: localized(e.title, locale),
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
    href: e.href,
  };
};

// CA-11 courses first, then the CA-15 courses that are not among them.
export const allCards = ({
  dashboard, catalogue, locale, now,
}) => {
  const d = dashboard || {};
  const entries = Object.fromEntries((catalogue || []).map((e) => [e.course_key, e]));
  const mine = new Set((d.courses || []).map((c) => c.course_key));
  return [
    ...(d.courses || []).map((c) => toCard(c, {
      deadline: (d.deadlines || []).find((x) => x.course_key === c.course_key),
      entry: entries[c.course_key],
      locale,
    })),
    ...(catalogue || []).filter((e) => !mine.has(e.course_key))
      .map((e) => ({ ...entryToCard(e, { locale, now }), open: !e.enrolled && !e.required })),
  ];
};

const catKey = (c) => (typeof c.category === 'object' ? c.category?.key : c.category) || 'general';

export const MyLearningSkeleton = () => (
  <div className="cls3-v2" aria-busy="true">
    <Skeleton width="40%" height={34} />
    <div className="cls3-top2">
      <Skeleton height={260} radius={24} />
      <Skeleton height={260} radius={16} />
    </div>
    <Skeleton height={52} radius={14} />
    <div className="cls3-cards cls3-cards--grid cls3-cards--wide">
      {[0, 1, 2, 3].map((i) => <Skeleton key={i} height={320} radius={16} />)}
    </div>
  </div>
);

const MyLearningView = ({
  dashboard, catalogue, status = 'ready', firstName, now, onRetry, initialQuery = '', initialCategory = 'all',
}) => {
  const intl = useClassroomIntl();
  const t = (m, v) => intl.formatMessage(m, v);
  const [sort, setSort] = useState('due');
  const [layout, setLayout] = useState('grid');
  const [tab, setTab] = useState('all');
  const [q, setQ] = useState(initialQuery);
  const [cat, setCat] = useState(initialCategory || 'all');
  const d = dashboard || {};
  const pageRef = usePageEnter([status]);
  const list = useRef(null);
  const loading = status === 'loading';

  // came from Explore or the top-bar search → show the list straight away
  useEffect(() => {
    if (!loading && (initialQuery || (initialCategory && initialCategory !== 'all'))) {
      list.current?.scrollIntoView?.({ block: 'start' });
    }
  }, [loading, initialQuery, initialCategory]);

  const cards = useMemo(() => allCards({
    dashboard: d, catalogue, locale: intl.locale, now,
  }), [d.courses, d.deadlines, catalogue, intl.locale]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) { return <MyLearningSkeleton />; }
  const down = status === 'error';

  const categories = [...new Map(cards.map((c) => [catKey(c), categoryLabel(c.category, intl)])).entries()];
  const category = categories.some(([k]) => k === cat) ? cat : 'all';
  const needle = q.trim().toLowerCase();
  // the tabs count what the search and the category leave, so a tab never promises more than it shows
  const found = cards
    .filter((c) => category === 'all' || catKey(c) === category)
    .filter((c) => !needle || `${c.title} ${c.code || ''}`.toLowerCase().includes(needle));
  const countOf = (tone, from) => from.filter((c) => statusTone(c.status) === tone).length;
  // courses the learner may take but was not given: their own part under the list, not a "To do"
  const given = found.filter((c) => !c.open);
  const more = found.filter((c) => c.open).sort(sorters.title);
  const overdue = countOf('overdue', cards);
  const shown = given.filter((c) => tab === 'all' || statusTone(c.status) === tab).sort(sorters[sort]);
  const hero = pickResume(cards.filter((c) => c.required)) || pickResume(cards.filter((c) => c.progress > 0));
  const heroLeft = hero?.hours ? Math.max(1, Math.round(hero.hours * 60 * (1 - hero.progress / 100))) : undefined;
  const filtered = tab !== 'all' || category !== 'all' || Boolean(needle);
  const clear = () => { setTab('all'); setCat('all'); setQ(''); };
  const tabs = [['all', t(messages.mlAll), given.length],
    ...STATUS_TONES.map((tone) => [tone, t(TONE_LABEL[tone]), countOf(tone, given)])];

  return (
    <div className="cls3-v2" ref={pageRef}>
      <section className="cls3-hello" aria-label={t(messages.shell3MyLearning)}>
        {firstName && <h2>{t(messages[greetingKey(now || new Date())], { name: firstName })}</h2>}
        {!down && (
          <p>
            {overdue > 0 ? (
              <span className="cls3-hello__alert">
                <KitIcon src={Warning} size={18} />
                {t(messages.v2NeedsAttention, { n: overdue })}
              </span>
            ) : t(messages.v2AllGood)}
          </p>
        )}
      </section>
      {down && <Notice onRetry={onRetry}>{t(messages.notAvailable)}</Notice>}

      {!down && (
        <div className="cls3-top2">
          {hero ? (
            <ResumeHero
              title={hero.title}
              href={hero.resumeHref || hero.href}
              progress={Math.round(hero.progress)}
              tone={statusTone(hero.status)}
              nextTitle={hero.nextTitle}
              minutesLeft={heroLeft}
              daysLate={hero.daysLeft < 0 ? -hero.daysLeft : 0}
            />
          ) : (
            <section className="cls3-card2 cls3-caught cls3-rise">
              <span className="cls3-caught__ic" aria-hidden="true"><KitIcon src={VerifiedUser} size={34} /></span>
              <div><h2>{t(messages.mlCaughtUp)}</h2><p>{t(messages.mlCaughtUpHint)}</p></div>
            </section>
          )}
          <section className="cls3-card2 cls3-side2 cls3-rise" aria-labelledby="cls3-dl">
            <h2 id="cls3-dl" className="cls3-card2__title">{t(messages.dashDeadlines)}</h2>
            <DateDeadlines items={d.deadlines} />
          </section>
        </div>
      )}

      <section ref={list} className="cls3-all" aria-labelledby="cls3-mycourses">
        <div className="cls3-head2">
          <h2 id="cls3-mycourses">{t(messages.v2MyCourses)}</h2>
          <div>
            <label className="cls3-filter" htmlFor="cls3-ml-q">
              <KitIcon src={Search} size={18} />
              <span className="cls-sr">{t(messages.coursesFilterLabel)}</span>
              <input
                id="cls3-ml-q"
                type="search"
                value={q}
                placeholder={t(messages.coursesFilter)}
                onChange={(e) => setQ(e.target.value)}
              />
            </label>
            {categories.length > 1 && (
              <Dropdown
                id="cls3-ml-cat"
                label={t(messages.mlCategory)}
                hideLabel
                value={category}
                options={[{ value: 'all', label: t(messages.mlAllCategories) },
                  ...categories.map(([value, label]) => ({ value, label }))]}
                onChange={setCat}
              />
            )}
            <Dropdown
              id="cls3-sort"
              label={t(messages.mlSort)}
              hideLabel
              value={sort}
              options={Object.entries(SORTS).map(([value, m]) => ({ value, label: t(m) }))}
              onChange={setSort}
            />
            <div className="cls3-toggle" role="group" aria-label={t(messages.mlView)}>
              {[['grid', GridView, messages.mlGrid], ['list', ViewList, messages.mlList]].map(([k, icon, m]) => (
                <button key={k} type="button" aria-pressed={layout === k} aria-label={t(m)} onClick={() => setLayout(k)}>
                  <KitIcon src={icon} size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
        {!down && (
          <div className="cls3-stabs" role="group" aria-label={t(messages.v2Tiles)}>
            {tabs.map(([k, label, n]) => (
              <button
                key={k}
                type="button"
                className={`cls3-stab cls3-tone--${k}`}
                aria-pressed={tab === k}
                onClick={() => setTab(k)}
              >
                {label}
                <b>{n}</b>
              </button>
            ))}
          </div>
        )}
        <p className="cls-sr" role="status">{t(messages.coursesCount, { n: shown.length + (tab === 'all' ? more.length : 0) })}</p>
        {!down && shown.length === 0 && !(tab === 'all' && more.length > 0) && (
          <div className="cls3-empty">
            <p>{t(cards.length ? messages.mlNoMatch : messages.mlEmpty)}</p>
            {filtered && (
              <button type="button" className="cls-btn cls-btn--secondary cls-btn--sm" onClick={clear}>
                {t(messages.v2ShowAll)}
              </button>
            )}
          </div>
        )}
        {shown.length > 0 && (
          <div className={`cls3-cards cls3-cards--${layout} cls3-cards--wide`}>
            {shown.map(({ open, ...c }) => <CourseCard2 key={c.href || c.code} {...c} layout={layout} now={now} />)}
          </div>
        )}
        {!down && more.length > 0 && tab === 'all' && (
          <section className="cls3-more" aria-labelledby="cls3-more">
            <h2 id="cls3-more">{t(messages.mlMore)}</h2>
            <p>{t(messages.mlMoreHint)}</p>
            <div className={`cls3-cards cls3-cards--${layout} cls3-cards--wide`}>
              {more.map(({ open, ...c }) => <CourseCard2 key={c.href || c.code} {...c} layout={layout} now={now} />)}
            </div>
          </section>
        )}
      </section>
    </div>
  );
};

MyLearningView.propTypes = {
  dashboard: PropTypes.shape({
    deadlines: PropTypes.arrayOf(PropTypes.shape({})),
    courses: PropTypes.arrayOf(PropTypes.shape({})),
  }),
  catalogue: PropTypes.arrayOf(PropTypes.shape({ course_key: PropTypes.string })), // CA-15 data (Part 2)
  status: PropTypes.oneOf(['loading', 'ready', 'error']),
  firstName: PropTypes.string,
  now: PropTypes.instanceOf(Date),
  onRetry: PropTypes.func,
  initialQuery: PropTypes.string, // ?q= (top-bar search)
  initialCategory: PropTypes.string, // ?category= (Explore)
};

export default MyLearningView;
