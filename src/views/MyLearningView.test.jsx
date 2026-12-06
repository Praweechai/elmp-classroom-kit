import { fireEvent, screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';

import { catalogue, learningTime } from '../__fixtures__/classroom2';
import { dashboard } from '../__fixtures__/portal';
import { BANNED_WORDS, renderKit, visibleWords } from '../testUtils';
import MyLearningView, {
  allCards, openDeadlines, pickResume, toCard,
} from './MyLearningView';
import { statusTone } from '../components/Learner21';

// S-100 My Learning: the one place with every course (owner 2026-12-01).
const now = new Date('2026-11-11T09:00:00+07:00');
const v2 = { ...dashboard.data, learning_time: learningTime };
const view = (props = {}, locale = 'en') => renderKit(
  <MyLearningView dashboard={v2} firstName="Nok" now={now} {...props} />,
  { locale },
);
const cardTitles = () => screen.getAllByRole('article').map((a) => within(a).getByRole('heading').textContent);
const tab = (name) => screen.getByRole('button', { name: new RegExp(`^${name} ?\\d+$`) });
const tile = (name) => screen.getByRole('button', { name: new RegExp(`^\\d+ ?${name}$`) });
const choose = (box, option) => {
  fireEvent.click(screen.getByRole('combobox', { name: new RegExp(`^${box}`) }));
  fireEvent.click(screen.getByRole('option', { name: option }));
};

describe('MyLearningView (S-100)', () => {
  it('greeting + alert, continue row, open deadlines, opens on To do; removed parts stay away; axe clean', async () => {
    const { container } = view();
    expect(screen.getByRole('heading', { name: 'Good morning, Nok' })).toBeInTheDocument();
    expect(screen.getByText('1 course needs your attention')).toBeInTheDocument();
    const cont = screen.getAllByRole('link', { name: /Patient Safety Basics/ }).find((l) => l.classList.contains('cls3-cont'));
    expect(within(cont).getByText(/27 days late/)).toBeInTheDocument();
    // Plan 11.6: the landing list shows what is left to do; the completed course waits under Completed
    expect(tab('To do')).toHaveAttribute('aria-pressed', 'true');
    expect(cardTitles()).toHaveLength(3);
    expect(cardTitles()).not.toContain('Hospital Regulations');
    expect(screen.getByRole('heading', { name: 'Deadlines' })).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Daily goal|streak|Next quizzes|achievements|all caught up/i);
    expect(container.querySelector('select')).toBeNull();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('a completed course is never a deadline (owner screenshot 2026-12-07: Continue on a finished course)', () => {
    view();
    const list = screen.getByRole('heading', { name: 'Deadlines' }).parentElement;
    expect(within(list).getByText('Patient Safety Basics')).toBeInTheDocument();
    expect(within(list).queryByText('Hospital Regulations')).toBeNull();
    const cards = allCards({ dashboard: v2, locale: 'en' });
    expect(openDeadlines(v2.deadlines, cards).map((d) => d.code)).toEqual(['PSB101']);
    expect(openDeadlines([{ ...v2.deadlines[0], status: 'completed' }], [])).toEqual([]);
  });

  it('three counts in one row filter the list; tabs say how many there are', () => {
    view();
    expect(tile('To do')).toHaveTextContent('3');
    expect(tile('Completed')).toHaveTextContent('1');
    expect(tile('Overdue')).toHaveClass('has-items');
    fireEvent.click(tile('Overdue'));
    expect(cardTitles()).toEqual(['Patient Safety Basics']);
    fireEvent.click(tab('Completed'));
    expect(tab('Completed')).toHaveAttribute('aria-pressed', 'true');
    expect(cardTitles()).toEqual(['Hospital Regulations']);
    fireEvent.click(tab('All'));
    expect(cardTitles()).toHaveLength(4);
  });

  it('search narrows the list and the tab counts; no match → Show all', () => {
    view();
    const box = screen.getByRole('searchbox', { name: 'Filter courses by name' });
    fireEvent.change(box, { target: { value: 'psb' } });
    expect(cardTitles()).toEqual(['Patient Safety Basics']);
    expect(tab('All')).toHaveTextContent('All1');
    fireEvent.change(box, { target: { value: 'zzz' } });
    expect(screen.getByText('No courses match.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Show all' }));
    expect(cardTitles()).toHaveLength(3);
  });

  it('own dropdowns: sort by mouse and keyboard; grid / list', () => {
    view();
    expect(cardTitles()[0]).toBe('Patient Safety Basics');
    choose('Sort', 'Title A–Z');
    expect(cardTitles()[0]).toBe('Fire Safety on the Ward');
    const box = screen.getByRole('combobox', { name: /^Sort/ });
    fireEvent.keyDown(box, { key: 'ArrowDown' });
    expect(box).toHaveAttribute('aria-expanded', 'true');
    fireEvent.keyDown(box, { key: 'Home' });
    fireEvent.keyDown(box, { key: 'Enter' });
    expect(box).toHaveTextContent('Due date');
    expect(box).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(screen.getByRole('button', { name: 'List view' }));
    expect(screen.getAllByRole('article')[0]).toHaveClass('cls3-course--list');
  });

  it('starts filtered from Explore (category) and the top-bar search', () => {
    const { unmount } = view({ initialCategory: 'safety' });
    expect(cardTitles()).toEqual(['Patient Safety Basics']);
    unmount();
    view({ initialQuery: 'fire' });
    expect(cardTitles()).toEqual(['Fire Safety on the Ward']);
  });

  it('catalogue: hours + last active on my cards; a course I was not given is under Other courses, not To do', () => {
    const extra = {
      ...catalogue.data[3], course_key: 'course-v1:MHB+NEW+1', code: 'NEW1', title: { en: 'Open course' },
    };
    view({ catalogue: [...catalogue.data, extra] });
    fireEvent.click(tab('All'));
    const inf = screen.getAllByRole('article').find((a) => /Infection/.test(a.textContent));
    expect(within(inf).getByText(/2 h/)).toBeInTheDocument();
    expect(within(inf).getByText(/Last active/)).toBeInTheDocument();
    expect(within(screen.getByRole('region', { name: 'Other courses' })).getAllByRole('article')).toHaveLength(1);
    expect(tab('All')).toHaveTextContent('All4');
    expect(allCards({ dashboard: v2, catalogue: [extra], locale: 'en' })).toHaveLength(5);
  });

  it('a course nobody opened says Start (also when overdue); 0 hours and 0 units are not shown', () => {
    const courses = [{ ...v2.courses[1], units_done: 0 }];
    const zero = [{ ...catalogue.data[1], progress_pct: 0, hours: 0 }];
    view({ dashboard: { ...v2, courses }, catalogue: zero });
    const card = screen.getByRole('article');
    expect(within(card).getByRole('link', { name: /^Start/ })).toBeInTheDocument();
    expect(card).not.toHaveTextContent('0 h');
  });

  it('cards carry the status tone + progress strip', () => {
    view();
    const inf = screen.getAllByRole('article').find((a) => /Infection/.test(a.textContent));
    expect(inf).toHaveClass('cls3-tone--progress');
    expect(inf.style.getPropertyValue('--p')).toBe('0.71');
  });

  it('error: notice with retry, no tabs', () => {
    const onRetry = jest.fn();
    view({ status: 'error', onRetry });
    expect(screen.queryByRole('group', { name: 'Courses by status' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(onRetry).toHaveBeenCalled();
  });

  it('all done: one line, no counts or continue; Completed is one tap away', () => {
    view({ dashboard: { ...v2, courses: v2.courses.map((c) => ({ ...c, status: 'completed' })) } });
    expect(screen.getByText('You are up to date. Nice work!')).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Courses by status' })).toBeNull();
    expect(screen.queryByRole('heading', { name: 'Deadlines' })).toBeNull();
    expect(screen.queryByRole('article')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Show completed (4)' }));
    expect(cardTitles()).toHaveLength(4);
  });

  it('Thai, no platform words', () => {
    const { container } = view({}, 'th');
    expect(screen.getByRole('heading', { name: /^หลักสูตรของฉัน/ })).toBeInTheDocument();
    expect(visibleWords(container)).not.toMatch(BANNED_WORDS);
  });
});

describe('toCard / pickResume / statusTone', () => {
  const course = dashboard.data.courses[0];
  it('progress from units, due from deadline, in_progress within 7 days → due_soon', () => {
    const c = toCard({ ...course, status: 'in_progress' }, { deadline: { due_at: '2026-11-12T23:59:59+07:00', days_left: 2 }, locale: 'en' });
    expect(c.progress).toBe(71);
    expect(c.status).toBe('due_soon');
    expect(c.daysLeft).toBe(2);
  });
  it('statusTone maps every status to the four D-92 tones', () => {
    expect(['not_started', 'in_progress', 'almost', 'due_soon', 'completed', 'passed', 'overdue', undefined].map(statusTone))
      .toEqual(['todo', 'progress', 'progress', 'progress', 'done', 'done', 'overdue', 'todo']);
  });
  it('pickResume: overdue first, then most recent in progress, then soonest to do', () => {
    const c = (status, extra) => ({ status, title: status, ...extra });
    expect(pickResume([c('in_progress'), c('overdue', { dueAt: '2026-11-02' })]).status).toBe('overdue');
    expect(pickResume([c('not_started'), c('in_progress', { lastActivityAt: '1' }), c('almost', { lastActivityAt: '2' })]).status).toBe('almost');
    expect(pickResume([c('completed')])).toBeNull();
  });
});
