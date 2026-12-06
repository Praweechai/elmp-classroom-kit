import {
  useEffect, useMemo, useRef, useState,
} from 'react';
import PropTypes from 'prop-types';
import {
  CheckCircle, GridView, Search, ViewList, Warning,
} from '@openedx/paragon/icons';

import {
  formatDate, greetingKey, localized, messages, useClassroomIntl,
} from '../i18n';
import CourseCard2, { categoryLabel } from '../components/CourseCard2';
import { pctOf } from '../components/Dashboard';
import Dropdown from '../components/Dropdown';
import { Notice, Skeleton } from '../components/Feedback';
import KitIcon from '../components/KitIcon';
import { useLinkComponent } from '../components/LinkContext';
import { statusTone, usePageEnter } from '../components/Learner21';

// S-100 My Learning (owner 2026-12-01): greeting + overdue alert, "Pick up where you left off" + upcoming deadlines,
// then EVERY course in one list: status tabs with counts, search, category, sort, grid / list. There is no Courses
// page any more: Explore (?category=) and the top-bar search (?q=) land here.
// Removed on the owner's word: daily goal + streak, next quizzes, achievements, the four status cards.
// Plan 11.6 (owner 2026-12-07, phone-rules): opens on "To do" (finished courses wait under "Completed"), three counts
// in one row, a one-line "up to date", a one-row Continue, deadlines only for courses not finished, plain covers.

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
    courseKey: course.course_key,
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
    courseKey: e.course_key,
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
    <div className="cls3-counts">{[0, 1, 2].map((i) => <Skeleton key={i} height={56} radius={10} />)}</div>
    <Skeleton height={72} radius={12} />
    <Skeleton height={40} radius={10} />
    <div className="cls3-cards cls3-cards--grid cls3-cards--wide">
      {[0, 1, 2, 3].map((i) => <Skeleton key={i} height={170} radius={12} />)}
    </div>
  </div>
);

// Course codes in the thumb: "BLS101" → "BLS".
const shortCode = (code) => (code || '').replace(/\d+$/, '').slice(0, 4);
const COVER = (c) => ({ background: c.colour || 'var(--cls-action)' });

// The course to continue, as one row (Plan 11.6: was a 260 px hero).
export const ContinueRow = ({ card, minutesLeft }) => {
  const intl = useClassroomIntl();
  const Link = useLinkComponent();
  const t = (m, v) => intl.formatMessage(m, v);
  const tone = statusTone(card.status);
  const started = card.progress > 0;
  const late = card.daysLeft < 0 ? -card.daysLeft : 0;
  const line = [
    card.nextTitle,
    late > 0 && t(messages.daysLate, { n: late }),
    !late && minutesLeft > 0 && t(messages.v2MinLeft, { n: minutesLeft }),
    !card.nextTitle && t(messages.v2PctDone, { pct: Math.round(card.progress) }),
  ].filter(Boolean).join(' · ');
  return (
    <Link className={`cls3-cont cls3-tone--${tone} cls3-st--${card.status} cls3-lift`} href={card.resumeHref || card.href}>
      <span className="cls3-thumb" style={COVER(card)} aria-hidden="true">{shortCode(card.code)}</span>
      <span className="cls3-cont__txt">
        <b>{card.title}</b>
        <small className={late ? 'is-late' : undefined}>{line}</small>
        <span className="cls3-mini-bar" aria-hidden="true"><i style={{ width: `${Math.round(card.progress)}%` }} /></span>
      </span>
      <span className="cls-btn cls-btn--primary cls-btn--sm">{t(started ? messages.continue : messages.start)}</span>
    </Link>
  );
};
ContinueRow.propTypes = {
  card: PropTypes.shape({
    code: PropTypes.string,
    title: PropTypes.string,
    status: PropTypes.string,
    progress: PropTypes.number,
    href: PropTypes.string,
    resumeHref: PropTypes.string,
    nextTitle: PropTypes.string,
    daysLeft: PropTypes.number,
    colour: PropTypes.string,
  }).isRequired,
  minutesLeft: PropTypes.number,
};

// Deadlines of courses that are not finished (Plan 11.6 bug: a course completed on 30 Nov was listed with Continue).
export const openDeadlines = (deadlines, cards) => {
  const byKey = Object.fromEntries(cards.filter((c) => c.courseKey).map((c) => [c.courseKey, c]));
  return (deadlines || []).filter((d) => {
    const c = byKey[d.course_key];
    return d.status !== 'completed' && (!c || statusTone(c.status) !== 'done');
  }).sort((a, b) => (a.days_left ?? 0) - (b.days_left ?? 0));
};

const DeadlineRows = ({ items, cards, limit = 4 }) => {
  const intl = useClassroomIntl();
  const Link = useLinkComponent();
  const t = (m, v) => intl.formatMessage(m, v);
  const byKey = Object.fromEntries(cards.filter((c) => c.courseKey).map((c) => [c.courseKey, c]));
  return (
    <ul className="cls3-dl2">
      {items.slice(0, limit).map((d) => {
        const left = d.days_left ?? 0;
        const card = byKey[d.course_key];
        const tone = (left < 0 && 'overdue') || (left <= 7 && 'soon') || 'todo';
        const title = localized(d.title, intl.locale) || card?.title;
        return (
          <li key={`${d.assignment_id}-${d.course_key}`} className={`cls3-dl2__row cls3-due--${tone}`}>
            <span className="cls3-dl2__date" aria-hidden="true">
              <b>{formatDate(d.due_at, intl.locale, { month: undefined, year: undefined })}</b>
              <span>{formatDate(d.due_at, intl.locale, { day: undefined, year: undefined })}</span>
            </span>
            <span className="cls3-dl2__txt">
              {(d.href || card?.href)
                ? <Link href={d.href || card.resumeHref || card.href}>{title}</Link>
                : <b>{title}</b>}
              <small>
                <span className="cls-sr">{`${formatDate(d.due_at, intl.locale)} · `}</span>
                {left < 0 ? t(messages.daysLate, { n: -left }) : t(messages.daysLeft, { n: left })}
              </small>
            </span>
            <span className={`cls3-chip cls3-chip--dot cls3-due-chip--${tone}`}>
              {t((tone === 'overdue' && messages.statusOverdue) || (tone === 'soon' && messages.statusDueSoon) || messages.v2StTodo)}
            </span>
          </li>
        );
      })}
    </ul>
  );
};
DeadlineRows.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  cards: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  limit: PropTypes.number,
};

const MyLearningView = ({
  dashboard, catalogue, status = 'ready', firstName, now, onRetry, initialQuery = '', initialCategory = 'all',
}) => {
  const intl = useClassroomIntl();
  const t = (m, v) => intl.formatMessage(m, v);
  const [sort, setSort] = useState('due');
  const [layout, setLayout] = useState('grid');
  const [tab, setTab] = useState('todo');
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
  // courses the learner may take but was not given: their own part under the list, not a "To do"
  const given = found.filter((c) => !c.open);
  const more = found.filter((c) => c.open).sort(sorters.title);
  const isDone = (c) => statusTone(c.status) === 'done';
  const inTab = {
    todo: (c) => !isDone(c), overdue: (c) => statusTone(c.status) === 'overdue', done: isDone, all: () => true,
  };
  const mine = cards.filter((c) => !c.open);
  const todoAll = mine.filter(inTab.todo);
  const overdue = mine.filter(inTab.overdue).length;
  const doneAll = mine.filter(isDone).length;
  const shown = given.filter(inTab[tab] || inTab.all).sort(sorters[sort]);
  const hero = pickResume(todoAll.filter((c) => c.required)) || pickResume(todoAll.filter((c) => c.progress > 0));
  const heroLeft = hero?.hours ? Math.max(1, Math.round(hero.hours * 60 * (1 - hero.progress / 100))) : undefined;
  const deadlines = openDeadlines(d.deadlines, cards);
  const nextDays = deadlines.find((x) => (x.days_left ?? 0) >= 0)?.days_left;
  const filtered = category !== 'all' || Boolean(needle);
  const clear = () => { setCat('all'); setQ(''); };
  const count = (fn) => given.filter(fn).length;
  const segs = [['todo', t(messages.v2StTodo), count(inTab.todo)], ['done', t(messages.statusCompleted), count(isDone)],
    ['all', t(messages.mlAll), given.length]];
  const tiles = [['todo', t(messages.v2StTodo), todoAll.length], ['overdue', t(messages.statusOverdue), overdue],
    ['done', t(messages.statusCompleted), doneAll]];
  const pick = (k) => { setTab(k); list.current?.scrollIntoView?.({ block: 'start', behavior: 'smooth' }); };
  const helloLine = todoAll.length
    ? [t(messages.mlToDoN, { n: todoAll.length }), nextDays != null && t(messages.mlNextDue, { n: nextDays })].filter(Boolean).join(' · ')
    : null;

  return (
    <div className="cls3-v2 cls3-ml" ref={pageRef}>
      <section className="cls3-hello" aria-label={t(messages.shell3MyLearning)}>
        {firstName && <h2>{t(messages[greetingKey(now || new Date())], { name: firstName })}</h2>}
        {!down && (
          <p>
            {overdue > 0 && (
              <span className="cls3-hello__alert">
                <KitIcon src={Warning} size={18} />
                {t(messages.v2NeedsAttention, { n: overdue })}
              </span>
            )}
            {!overdue && helloLine}
            {!todoAll.length && (
              <span className="cls3-hello__ok"><KitIcon src={CheckCircle} size={18} />{t(messages.v2AllGood)}</span>
            )}
          </p>
        )}
      </section>
      {down && <Notice onRetry={onRetry}>{t(messages.notAvailable)}</Notice>}

      {!down && todoAll.length > 0 && (
        <div className="cls3-counts" role="group" aria-label={t(messages.v2Tiles)}>
          {tiles.map(([k, label, n]) => (
            <button
              key={k}
              type="button"
              className={`cls3-count cls3-count--${k}${n > 0 ? ' has-items' : ''}`}
              aria-pressed={tab === k}
              onClick={() => pick(k)}
            >
              <b>{n}</b>
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}

      {!down && (hero || deadlines.length > 0) && (
        <div className="cls3-ml-top">
          {hero && (
            <section aria-labelledby="cls3-cont-h">
              <h2 id="cls3-cont-h" className="cls3-h3">{t(messages.continue)}</h2>
              <ContinueRow card={hero} minutesLeft={heroLeft} />
            </section>
          )}
          {deadlines.length > 0 && (
            <section aria-labelledby="cls3-dl">
              <h2 id="cls3-dl" className="cls3-h3">{t(messages.mlDeadlines)}</h2>
              <DeadlineRows items={deadlines} cards={cards} />
            </section>
          )}
        </div>
      )}

      <section ref={list} className="cls3-all" aria-labelledby="cls3-mycourses">
        <h2 id="cls3-mycourses" className="cls3-h3">{t(messages.v2MyCourses)}</h2>
        {!down && (
          <div className="cls3-seg" role="group" aria-label={t(messages.mlView)}>
            {segs.map(([k, label, n]) => (
              <button key={k} type="button" aria-pressed={tab === k || (k === 'todo' && tab === 'overdue')} onClick={() => setTab(k)}>
                {label}
                <small>{n}</small>
              </button>
            ))}
          </div>
        )}
        <div className="cls3-ml-tools">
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
        <p className="cls-sr" role="status">{t(messages.coursesCount, { n: shown.length })}</p>
        {!down && shown.length === 0 && (
          <div className="cls3-empty">
            <p>{t((filtered && messages.mlNoMatch) || (cards.length ? messages.mlNothingToDo : messages.mlEmpty))}</p>
            {filtered && (
              <button type="button" className="cls-btn cls-btn--secondary cls-btn--sm" onClick={clear}>{t(messages.v2ShowAll)}</button>
            )}
            {!filtered && tab === 'todo' && count(isDone) > 0 && (
              <button type="button" className="cls-btn cls-btn--secondary cls-btn--sm" onClick={() => setTab('done')}>
                {t(messages.mlShowCompleted, { n: count(isDone) })}
              </button>
            )}
          </div>
        )}
        {shown.length > 0 && (
          <div className={`cls3-cards cls3-cards--${layout} cls3-cards--wide`}>
            {shown.map(({ open, courseKey, ...c }) => (
              <CourseCard2 key={c.href || c.code} {...c} layout={layout} now={now} />
            ))}
          </div>
        )}
        {!down && more.length > 0 && tab === 'all' && (
          <section className="cls3-more" aria-labelledby="cls3-more">
            <h2 id="cls3-more" className="cls3-h3">{t(messages.mlMore)}</h2>
            <p>{t(messages.mlMoreHint)}</p>
            <div className={`cls3-cards cls3-cards--${layout} cls3-cards--wide`}>
              {more.map(({ open, courseKey, ...c }) => (
                <CourseCard2 key={c.href || c.code} {...c} layout={layout} now={now} />
              ))}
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
