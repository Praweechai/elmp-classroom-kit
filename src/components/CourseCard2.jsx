import PropTypes from 'prop-types';

import {
  formatDate, formatHours, localized, messages, timeAgo, useClassroomIntl,
} from '../i18n';
import CourseCover, { CATEGORIES } from './CourseCover';
import { useLinkComponent } from './LinkContext';
import { ProgressBar } from './Progress';
import { statusTone } from './Learner21';

// Plan 5 course card (S-100/S-101, NetAcad arrangement): cover with code + Required chip, category + status chip,
// title, meta (self-paced · units · hours · due), progress bar, last active + action. Grid or list layout.
// Kit 2.1: one colour per status (D-92) on the chip and on the strip under the cover (strip length = progress).

export const CARD_STATUSES = ['not_started', 'in_progress', 'almost', 'due_soon', 'overdue', 'completed'];

const CHIP = {
  overdue: messages.statusOverdue,
  due_soon: messages.statusDueSoon,
  almost: messages.statusAlmost,
  completed: messages.statusCompleted,
  not_started: messages.v2StTodo,
  in_progress: messages.statusInProgress,
};

const CATEGORY_LABEL = {
  clinical: messages.catClinical,
  safety: messages.catSafety,
  compliance: messages.catCompliance,
  soft: messages.catSoft,
  general: messages.catGeneral,
};

export const StatusChip = ({ status }) => {
  const intl = useClassroomIntl();
  const label = CHIP[status] || CHIP.in_progress;
  // Plan 11.6: a dot in front of the word; it pulses for Due soon and Overdue (status-only motion, D-44)
  return <span className={`cls3-chip cls3-chip--dot cls3-tone--${statusTone(status)} cls3-st--${status}`}>{intl.formatMessage(label)}</span>;
};

StatusChip.propTypes = { status: PropTypes.oneOf(CARD_STATUSES).isRequired };

// Category: CA-15 gives {key, en, th}; CA-11 gives only the key → kit label.
export const categoryLabel = (category, intl) => {
  if (!category) { return ''; }
  if (typeof category === 'object') { return localized(category, intl.locale); }
  return CATEGORY_LABEL[category] ? intl.formatMessage(CATEGORY_LABEL[category]) : category;
};

const CourseCard2 = ({
  code, title, category, colour, coverUrl, required = false, status = 'not_started', progress = 0, units,
  hours, dueAt, lastActivityAt, href, resumeHref, layout = 'grid', now,
}) => {
  const intl = useClassroomIntl();
  const Link = useLinkComponent();
  const t = (m, v) => intl.formatMessage(m, v);
  const done = status === 'completed';
  // an overdue course nobody has opened is still a "Start" (same word as Upcoming deadlines)
  const action = (done && messages.review) || (progress > 0 ? messages.continue : messages.start);
  const catKey = typeof category === 'string' ? category : category?.key;
  // Owner 2026-12-14: the course picture on the card (like the HR course cards); no picture → one plain course colour
  const coverStyle = !coverUrl && colour ? { background: colour } : undefined;
  const meta = [
    t(messages.cardSelfPaced),
    units > 0 && t(messages.units, { n: units }),
    hours > 0 && t(messages.duration, { hours: formatHours(hours, intl.locale) }),
    dueAt && !done && t(messages.cardDue, { date: formatDate(dueAt, intl.locale) }),
  ].filter(Boolean).join(' · ');
  const pct = done ? 100 : Math.min(Math.round(progress), status === 'almost' ? 99 : 100);

  return (
    <article
      className={`cls3-course cls3-course--${layout} cls3-tone--${statusTone(status)} cls3-st--${status} cls3-lift cls3-rise`}
      style={{ '--p': pct / 100 }}
    >
      <div className="cls3-course__cover">
        <CourseCover
          className={coverUrl ? 'cls-cover--photo' : 'cls-cover--plain'}
          category={CATEGORIES.includes(catKey) ? catKey : 'general'}
          code={code}
          imageUrl={coverUrl || undefined}
          style={coverStyle}
        />
        {required && <span className="cls3-course__req">{t(messages.cardRequired)}</span>}
        <span className="cls3-strip-fill" aria-hidden="true" />
      </div>
      <div className="cls3-course__body">
        <div className="cls3-course__eyebrow">
          <span>{categoryLabel(category, intl)}</span>
          <StatusChip status={status} />
        </div>
        <h3 className="cls3-course__title"><Link href={href}>{title}</Link></h3>
        <p className="cls3-course__meta">{meta}</p>
        {status !== 'not_started' && <ProgressBar value={pct} label={title} />}
        <div className="cls3-course__foot">
          <small>{lastActivityAt ? t(messages.mlLastActive, { when: timeAgo(lastActivityAt, intl.locale, now?.getTime()) }) : ''}</small>
          <Link
            className={`cls-btn cls-btn--sm ${done ? 'cls-btn--secondary' : 'cls-btn--primary'}`}
            href={resumeHref || href}
            aria-label={`${t(action)}: ${title}`}
          >
            {t(action)}
          </Link>
        </div>
      </div>
    </article>
  );
};

CourseCard2.propTypes = {
  code: PropTypes.string,
  title: PropTypes.string.isRequired,
  category: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.shape({ key: PropTypes.string, en: PropTypes.string, th: PropTypes.string }),
  ]),
  colour: PropTypes.string,
  coverUrl: PropTypes.string,
  required: PropTypes.bool,
  status: PropTypes.oneOf(CARD_STATUSES),
  progress: PropTypes.number,
  units: PropTypes.number,
  hours: PropTypes.number,
  dueAt: PropTypes.string,
  lastActivityAt: PropTypes.string,
  href: PropTypes.string.isRequired,
  resumeHref: PropTypes.string,
  layout: PropTypes.oneOf(['grid', 'list']),
  now: PropTypes.instanceOf(Date),
};

export default CourseCard2;
