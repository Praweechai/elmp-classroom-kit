import { fireEvent, screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';
import { IntlProvider } from 'react-intl';

import { compliance, grades, learningTime } from '../__fixtures__/classroom2';
import { certificates, dashboard } from '../__fixtures__/portal';
import { BANNED_WORDS, renderKit, visibleWords } from '../testUtils';
import GradesView, { gradeRows } from './GradesView';
import ProgressView, { fallbackGroups, nextItem } from './ProgressView';
import CertificatesView2 from './CertificatesView2';

// Plan 5 P5-2.03 — S-102 Grades, S-103 Progress, S-104 Certificates.
// Kit 2.1 (Learner v2 V-1.03): Grades rows; Progress charts and certificate = PDF (owner 2026-12-01).
const now = new Date('2026-11-10T09:00:00+07:00');
const choose = (box, option) => {
  fireEvent.click(screen.getByRole('combobox', { name: new RegExp(`^${box}`) }));
  fireEvent.click(screen.getByRole('option', { name: option }));
};
const cardTitles = () => screen.getAllByRole('article').map((a) => within(a).getByRole('heading').textContent);

describe('GradesView 2.1 (S-102)', () => {
  const rows = () => screen.getAllByRole('listitem').filter((li) => li.classList.contains('cls3-row'));
  const rowOf = (name) => rows().find((li) => li.textContent.includes(name));
  const titles = () => rows().map((li) => li.querySelector('.cls3-row__title').textContent);

  it('Part 1 (CA-11 only): one row per course with due, best score, pass mark, tone chip; axe clean', async () => {
    const { container } = renderKit(<GradesView dashboard={dashboard.data} />);
    expect(screen.getByRole('heading', { name: 'Grades', level: 2 })).toBeInTheDocument();
    expect(screen.getByText('Every course you were given, with dates and your best final-quiz score.')).toBeInTheDocument();
    expect(rows()).toHaveLength(4);
    const inf = rowOf('Infection Control');
    expect(inf).toHaveClass('cls3-tone--progress');
    expect(within(inf).getByText('100%')).toBeInTheDocument();
    expect(within(inf).getByText('/ 60% to pass')).toBeInTheDocument();
    expect(within(inf).getByText('Required')).toBeInTheDocument();
    expect(within(inf).getByRole('link', { name: 'Infection Control & Hand Hygiene' })).toHaveAttribute('href', '#inf101');
    const psb = rowOf('Patient Safety');
    expect(psb).toHaveClass('cls3-tone--overdue');
    expect(within(psb).getByText('10 Oct 2026')).toHaveClass('is-late');
    expect(within(rowOf('Fire Safety')).getByText('Optional')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Details' })).toBeNull(); // no parts before CA-16
    expect(await axe(container)).toHaveNoViolations();
  });

  it('CA-16: dates + best score from grades; Details opens the graded parts', () => {
    renderKit(<GradesView dashboard={dashboard.data} grades={grades.data} />);
    const inf = rowOf('Infection Control');
    expect(within(inf).getByText('2 Oct 2026')).toBeInTheDocument(); // started
    expect(within(inf).getByText('93%')).toBeInTheDocument();
    expect(within(rowOf('Hospital Regulations')).getByText('27 Oct 2026')).toBeInTheDocument(); // completed
    const btn = within(inf).getByRole('button', { name: 'Details' });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(btn);
    const final = within(inf).getByRole('row', { name: /Final quiz/ });
    expect(within(final).getByText('Pending')).toBeInTheDocument();
    expect(within(final).getByText('Exam')).toBeInTheDocument();
    fireEvent.click(within(inf).getByRole('button', { name: 'Hide details' }));
    expect(within(inf).queryByRole('table')).toBeNull();
  });

  it('search, status filter and sort', () => {
    renderKit(<GradesView dashboard={dashboard.data} grades={grades.data} />);
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search courses' }), { target: { value: 'reg1' } });
    expect(titles()).toEqual(['Hospital Regulations']);
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search courses' }), { target: { value: '' } });
    choose('Status', 'Overdue');
    expect(titles()).toEqual(['Patient Safety Basics']);
    choose('Status', 'All');
    choose('Sort', 'Title A–Z');
    expect(titles()[0]).toBe('Fire Safety on the Ward');
    choose('Sort', 'Due date');
    expect(titles()[0]).toBe('Patient Safety Basics');
  });

  it('gradeRows keeps CA-16-only courses', () => {
    const old = {
      course_key: 'course-v1:MHB+X+1', code: 'X1', title: 'Old', grade_pct: 70, passed: true, parts: [],
    };
    const list = gradeRows({ dashboard: dashboard.data, grades: { ...grades.data, courses: [...grades.data.courses, old] }, locale: 'en' });
    expect(list).toHaveLength(5);
    expect(list[4]).toMatchObject({ code: 'X1', status: 'completed', score: 70 });
  });

  it('error shows notice only', () => {
    const onRetry = jest.fn();
    renderKit(<GradesView status="error" onRetry={onRetry} />);
    expect(screen.queryByRole('searchbox')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(onRetry).toHaveBeenCalled();
  });
});

describe('ProgressView (S-103)', () => {
  const v2 = { ...dashboard.data, learning_time: learningTime };
  const wed = new Date('2026-11-11T09:00:00+07:00');
  const full = (props = {}, locale = 'en') => renderKit(
    <ProgressView
      dashboard={v2}
      compliance={compliance.data}
      grades={grades.data}
      certificates={certificates.data}
      now={wed}
      {...props}
    />,
    { locale },
  );

  it('ring counts every state, says what to do next; axe clean', async () => {
    const { container } = full();
    expect(screen.getByRole('heading', { name: 'My progress', level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Up to date: 1, In progress: 1, Due soon: 3, Overdue: 1' })).toBeInTheDocument();
    expect(screen.getByText('4 items need action')).toBeInTheDocument();
    const req = screen.getByRole('region', { name: 'Required training' });
    expect(within(req).getByText('Infection Control & Hand Hygiene')).toBeInTheDocument();
    expect(within(req).getByRole('link', { name: 'Continue' })).toHaveAttribute('href', '#inf101');
    expect(await axe(container)).toHaveNoViolations();
  });

  it('numbers: courses, quizzes, certificates, average', () => {
    full();
    const nums = within(screen.getByRole('list', { name: 'My numbers' })).getAllByRole('listitem').map((li) => li.textContent);
    expect(nums).toEqual(['1 / 4Courses completed', '12 / 20Quizzes passed', '2Certificates', '91%Average score']);
  });

  it('road to the certificates: four stops per course', () => {
    full();
    const track = screen.getByRole('list', { name: 'Hospital Regulations' });
    expect(within(track).getAllByRole('listitem')).toHaveLength(4);
    expect(track.querySelectorAll('.is-on')).toHaveLength(3); // passed, no certificate in the list yet
    expect(track.querySelector('.is-next')).toHaveTextContent('Certificate');
    const fire = screen.getByRole('list', { name: 'Fire Safety on the Ward' });
    expect(fire.querySelector('.is-next')).toHaveTextContent('Start');
  });

  it('training calendar: late and left days, valid-until', () => {
    full();
    const cal = screen.getByRole('region', { name: 'Training calendar' });
    expect(within(cal).getByText('13 days late')).toBeInTheDocument();
    expect(within(cal).getByText('29 days left')).toBeInTheDocument();
    expect(within(cal).getByText(/^Valid until 14 Sept? 2027$/)).toBeInTheDocument();
  });

  it('scores against the pass mark; not taken is not a zero', () => {
    full({ passMark: 90 });
    const box = screen.getByRole('region', { name: 'Quiz scores' });
    expect(within(box).getByText('Pass mark 90%')).toBeInTheDocument();
    const row = (name) => within(box).getAllByRole('listitem').find((li) => li.textContent.includes(name));
    expect(row('Infection')).toHaveClass('is-ok');
    expect(row('Hospital')).toHaveClass('is-low');
    expect(row('Fire')).toHaveClass('is-empty');
    expect(row('Fire')).toHaveTextContent('Not taken');
  });

  it('learning time: 8 weeks, then this week; weeks may arrive later', () => {
    const { rerender } = renderKit(<ProgressView dashboard={v2} now={wed} />);
    expect(screen.getByRole('region', { name: 'Learning time' })).toHaveTextContent('20 minutes');
    rerender(<IntlProvider locale="en"><ProgressView dashboard={v2} grades={grades.data} now={wed} /></IntlProvider>);
    const time = screen.getByRole('region', { name: 'Learning time' });
    expect(within(time).getAllByRole('img')).toHaveLength(8);
    expect(within(time).getByRole('img', { name: '9 Nov: 1.6 h' })).toBeInTheDocument();
    fireEvent.click(within(time).getByRole('button', { name: 'This week' }));
    expect(within(time).getAllByRole('img')).toHaveLength(7);
  });

  it('before CA-17: CA-11 required courses; compliance switched off too; all up to date', () => {
    const { unmount } = renderKit(<ProgressView dashboard={dashboard.data} now={now} />);
    expect(screen.getByText('1 item needs action')).toBeInTheDocument();
    expect(fallbackGroups(dashboard.data)[0].items.map((i) => i.state)).toEqual(['in_progress', 'overdue']);
    unmount();
    const ok = { groups: [{ key: 'everyone', items: [{ ...compliance.data.groups[0].items[3] }] }], licence: null };
    renderKit(<ProgressView dashboard={dashboard.data} compliance={ok} now={now} />);
    expect(screen.getByText('You are up to date. Nice work!')).toBeInTheDocument();
  });

  it('nextItem: most urgent, earliest, then the order of My Learning', () => {
    const i = (key, state, date) => ({ course_key: key, state, date });
    expect(nextItem([i('a', 'ok'), i('b', 'soon', '2026-01-01'), i('c', 'overdue', '2026-05-01')]).course_key).toBe('c');
    expect(nextItem([i('x', 'overdue', '2026-05-01'), i('y', 'overdue', '2026-05-01')], ['y', 'x']).course_key).toBe('y');
    expect(nextItem([i('a', 'ok')])).toBeNull();
  });

  it('Thai, no platform words', () => {
    const { container } = full({}, 'th');
    expect(screen.getByRole('heading', { name: 'ความก้าวหน้าของฉัน' })).toBeInTheDocument();
    expect(visibleWords(container)).not.toMatch(BANNED_WORDS);
  });
});

describe('CertificatesView2 (S-104)', () => {
  const loadPdf = jest.fn();
  beforeEach(() => {
    loadPdf.mockReset().mockResolvedValue(new Blob(['%PDF'], { type: 'application/pdf' }));
    URL.createObjectURL = jest.fn(() => 'blob:cert');
    URL.revokeObjectURL = jest.fn();
  });
  const view = (props = {}) => renderKit(
    <CertificatesView2
      items={certificates.data}
      courses={dashboard.data.courses}
      loadPdf={loadPdf}
      verifyUrl="/certificates/verify"
      {...props}
    />,
  );

  it('earned, revoked and locked cards; verify link; axe clean', async () => {
    const { container } = view();
    expect(cardTitles()).toEqual([
      'Records & PDPA 2026', 'Hand Hygiene Basics', 'Fire Safety 2025',
      'Infection Control & Hand Hygiene', 'Patient Safety Basics', 'Fire Safety on the Ward',
    ]);
    expect(screen.getAllByText('Complete the course to unlock.')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'Verify' })).toHaveAttribute('href', '/certificates/verify?code=ELMP-2026-7KQ4-9XTD');
    expect(screen.getByText('Revoked on 15 Jan 2026')).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('View shows the PDF itself; Esc closes and focus returns', async () => {
    view();
    const btn = screen.getByRole('button', { name: 'View: Records & PDPA 2026' });
    btn.focus();
    fireEvent.click(btn);
    const dialog = screen.getByRole('dialog', { name: 'Certificate: Records & PDPA 2026' });
    const frame = await within(dialog).findByTitle('Certificate: Records & PDPA 2026');
    expect(frame.getAttribute('src')).toMatch(/^blob:cert#/);
    expect(loadPdf).toHaveBeenCalledWith(certificates.data[0]);
    expect(within(dialog).getByRole('button', { name: 'Close' })).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:cert');
    expect(btn).toHaveFocus();
  });

  it('View: a failed load says so and can be tried again', async () => {
    loadPdf.mockRejectedValueOnce(new Error('410'));
    view();
    fireEvent.click(screen.getByRole('button', { name: 'View: Records & PDPA 2026' }));
    expect(await screen.findByText('The certificate could not be opened.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(await screen.findByTitle('Certificate: Records & PDPA 2026')).toBeInTheDocument();
  });

  it('download from the card; filter Roadmap hides locked cards', async () => {
    const onDownload = jest.fn();
    view({ onDownload });
    fireEvent.click(screen.getByRole('button', { name: 'Download PDF: Records & PDPA 2026' }));
    expect(onDownload).toHaveBeenCalledWith(certificates.data[0]);
    fireEvent.click(screen.getByRole('button', { name: 'Roadmap' }));
    expect(cardTitles()).toEqual(['Records & PDPA 2026', 'Fire Safety 2025']);
    expect(await screen.findByRole('button', { name: 'View: Records & PDPA 2026' })).toBeEnabled();
  });

  it('empty: no certificates and nothing to unlock', () => {
    view({ items: [], courses: [] });
    expect(screen.getByText('Finish a course to earn your first certificate.')).toBeInTheDocument();
  });
});
