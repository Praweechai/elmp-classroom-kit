"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _reactIntl = require("react-intl");
// English is the default; Thai lives in th.json (doc 04 §9). Never "Open edX", "LMS", "SSO" or "MFE" here.
const messages = (0, _reactIntl.defineMessages)({
  brand: {
    id: 'cls.brand',
    defaultMessage: 'Mission Hospital Learning'
  },
  brandHome: {
    id: 'cls.brand.home',
    defaultMessage: 'Mission Hospital Learning, go to My learning'
  },
  navLabel: {
    id: 'cls.nav.label',
    defaultMessage: 'Classroom'
  },
  tabsLabel: {
    id: 'cls.nav.tabs',
    defaultMessage: 'Classroom tabs'
  },
  navHome: {
    id: 'cls.nav.home',
    defaultMessage: 'My learning'
  },
  navHomeShort: {
    id: 'cls.nav.homeShort',
    defaultMessage: 'Home'
  },
  navCertificates: {
    id: 'cls.nav.certificates',
    defaultMessage: 'Certificates'
  },
  navHours: {
    id: 'cls.nav.hours',
    defaultMessage: 'CE hours'
  },
  navHoursShort: {
    id: 'cls.nav.hoursShort',
    defaultMessage: 'Hours'
  },
  navMessages: {
    id: 'cls.nav.messages',
    defaultMessage: 'Messages'
  },
  messagesButton: {
    id: 'cls.messages.button',
    defaultMessage: '{count, plural, =0 {Messages} one {Messages, # unread} other {Messages, # unread}}'
  },
  accountButton: {
    id: 'cls.account.button',
    defaultMessage: 'Account menu for {name}'
  },
  accountSettings: {
    id: 'cls.account.settings',
    defaultMessage: 'Account settings'
  },
  language: {
    id: 'cls.language',
    defaultMessage: 'Language'
  },
  languageGroup: {
    id: 'cls.language.group',
    defaultMessage: 'Choose language'
  },
  signOut: {
    id: 'cls.signOut',
    defaultMessage: 'Sign out'
  },
  portalLink: {
    id: 'cls.portal',
    defaultMessage: 'Back to my workspace'
  },
  greetingMorning: {
    id: 'cls.greeting.morning',
    defaultMessage: 'Good morning, {name}'
  },
  greetingAfternoon: {
    id: 'cls.greeting.afternoon',
    defaultMessage: 'Good afternoon, {name}'
  },
  greetingEvening: {
    id: 'cls.greeting.evening',
    defaultMessage: 'Good evening, {name}'
  },
  summaryOverdue: {
    id: 'cls.summary.overdue',
    defaultMessage: '{n} overdue'
  },
  summaryDueMonth: {
    id: 'cls.summary.dueMonth',
    defaultMessage: '{n} due this month'
  },
  summaryHours: {
    id: 'cls.summary.hours',
    defaultMessage: '{earned} / {target} CE hours'
  },
  summaryAllDone: {
    id: 'cls.summary.allDone',
    defaultMessage: 'Nothing due. Well done.'
  },
  continue: {
    id: 'cls.continue',
    defaultMessage: 'Continue'
  },
  continueLabel: {
    id: 'cls.continue.label',
    defaultMessage: 'Continue · {roadmap}'
  },
  start: {
    id: 'cls.start',
    defaultMessage: 'Start'
  },
  review: {
    id: 'cls.review',
    defaultMessage: 'Review'
  },
  viewCertificate: {
    id: 'cls.viewCertificate',
    defaultMessage: 'View certificate'
  },
  resume: {
    id: 'cls.resume',
    defaultMessage: 'Resume'
  },
  unitOf: {
    id: 'cls.unitOf',
    defaultMessage: 'Unit {i} of {n}'
  },
  percentDone: {
    id: 'cls.percentDone',
    defaultMessage: '{pct}% done'
  },
  progressLabel: {
    id: 'cls.progress.label',
    defaultMessage: 'Progress'
  },
  required: {
    id: 'cls.required',
    defaultMessage: 'Required training'
  },
  allCourses: {
    id: 'cls.allCourses',
    defaultMessage: 'All my courses'
  },
  course: {
    id: 'cls.course',
    defaultMessage: 'Course'
  },
  requiredStrip: {
    id: 'cls.strip.required',
    defaultMessage: 'Required · {roadmap} · due {date}'
  },
  completedStrip: {
    id: 'cls.strip.completed',
    defaultMessage: 'Completed · {date}'
  },
  ceHours: {
    id: 'cls.ceHours',
    defaultMessage: '{hours} CE hours'
  },
  units: {
    id: 'cls.units',
    defaultMessage: '{n, plural, one {# unit} other {# units}}'
  },
  duration: {
    id: 'cls.duration',
    defaultMessage: '{hours} h'
  },
  preparing: {
    id: 'cls.preparing',
    defaultMessage: 'Getting your course ready…'
  },
  showCourses: {
    id: 'cls.showCourses',
    defaultMessage: 'Show courses'
  },
  hideCourses: {
    id: 'cls.hideCourses',
    defaultMessage: 'Hide courses'
  },
  openCourse: {
    id: 'cls.openCourse',
    defaultMessage: 'Open {title}'
  },
  statusOnTrack: {
    id: 'cls.status.onTrack',
    defaultMessage: 'On track'
  },
  statusDueSoon: {
    id: 'cls.status.dueSoon',
    defaultMessage: 'Due soon'
  },
  statusOverdue: {
    id: 'cls.status.overdue',
    defaultMessage: 'Overdue'
  },
  statusCompleted: {
    id: 'cls.status.completed',
    defaultMessage: 'Completed'
  },
  statusNotStarted: {
    id: 'cls.status.notStarted',
    defaultMessage: 'Not started'
  },
  statusInProgress: {
    id: 'cls.status.inProgress',
    defaultMessage: 'In progress'
  },
  statusPassed: {
    id: 'cls.status.passed',
    defaultMessage: 'Passed'
  },
  // Plan 4 F-111: passed the quiz but some units are not done yet
  statusAlmost: {
    id: 'cls.status.almost',
    defaultMessage: 'Almost done'
  },
  almostLeft: {
    id: 'cls.status.almostLeft',
    defaultMessage: 'Almost done — {n, plural, one {# unit} other {# units}} left'
  },
  due: {
    id: 'cls.due',
    defaultMessage: '{n, plural, =0 {Due {date} · today} one {Due {date} · # day left} other {Due {date} · # days left}}'
  },
  late: {
    id: 'cls.late',
    defaultMessage: '{n, plural, one {Due {date} · # day late} other {Due {date} · # days late}}'
  },
  completedOn: {
    id: 'cls.completedOn',
    defaultMessage: 'Completed {date}'
  },
  updatedAgo: {
    id: 'cls.updatedAgo',
    defaultMessage: 'Updated {time}'
  },
  hoursTitle: {
    id: 'cls.hours.title',
    defaultMessage: 'CE hours {year}'
  },
  hoursValue: {
    id: 'cls.hours.value',
    defaultMessage: '{earned} of {target} hours'
  },
  hoursToGo: {
    id: 'cls.hours.toGo',
    defaultMessage: '{n} hours to go before {date}'
  },
  hoursReached: {
    id: 'cls.hours.reached',
    defaultMessage: 'Target reached. Well done.'
  },
  certificateLatest: {
    id: 'cls.cert.latest',
    defaultMessage: 'Latest certificate'
  },
  certificateRoadmap: {
    id: 'cls.cert.roadmap',
    defaultMessage: 'Roadmap certificate'
  },
  certificateCourse: {
    id: 'cls.cert.course',
    defaultMessage: 'Course certificate'
  },
  certificateIssued: {
    id: 'cls.cert.issued',
    defaultMessage: 'Issued {date}'
  },
  certificateRevoked: {
    id: 'cls.cert.revoked',
    defaultMessage: 'Revoked on {date}'
  },
  certificateCode: {
    id: 'cls.cert.code',
    defaultMessage: 'Verification code'
  },
  certificateDownload: {
    id: 'cls.cert.download',
    defaultMessage: 'Download PDF'
  },
  certificateView: {
    id: 'cls.cert.view',
    defaultMessage: 'View'
  },
  copy: {
    id: 'cls.copy',
    defaultMessage: 'Copy'
  },
  copyCode: {
    id: 'cls.copy.code',
    defaultMessage: 'Copy code {code}'
  },
  copied: {
    id: 'cls.copied',
    defaultMessage: 'Copied'
  },
  factDuration: {
    id: 'cls.fact.duration',
    defaultMessage: 'Duration'
  },
  factUnits: {
    id: 'cls.fact.units',
    defaultMessage: 'Units'
  },
  factHours: {
    id: 'cls.fact.hours',
    defaultMessage: 'CE hours'
  },
  factCertificate: {
    id: 'cls.fact.certificate',
    defaultMessage: 'Certificate'
  },
  factCertificateYes: {
    id: 'cls.fact.certificate.yes',
    defaultMessage: 'Included'
  },
  factDue: {
    id: 'cls.fact.due',
    defaultMessage: 'Due date'
  },
  unavailable: {
    id: 'cls.unavailable',
    defaultMessage: 'Deadlines are not available right now.'
  },
  tryAgain: {
    id: 'cls.tryAgain',
    defaultMessage: 'Try again'
  },
  empty: {
    id: 'cls.empty',
    defaultMessage: 'No training assigned yet. HR will add your courses.'
  },
  emptyTitle: {
    id: 'cls.empty.title',
    defaultMessage: 'Nothing here yet'
  },
  noAccess: {
    id: 'cls.noAccess',
    defaultMessage: "We can't find your training record. Please contact HR."
  },
  loading: {
    id: 'cls.loading',
    defaultMessage: 'Loading'
  },
  dismiss: {
    id: 'cls.dismiss',
    defaultMessage: 'Dismiss'
  },
  close: {
    id: 'cls.close',
    defaultMessage: 'Close'
  },
  homeTitle: {
    id: 'cls.home.title',
    defaultMessage: 'My learning'
  },
  allDoneTitle: {
    id: 'cls.allDone.title',
    defaultMessage: 'All done'
  },
  nextDue: {
    id: 'cls.nextDue',
    defaultMessage: 'Next due: {title} · {date}'
  },
  filterLabel: {
    id: 'cls.filter.label',
    defaultMessage: 'Show courses'
  },
  filterAll: {
    id: 'cls.filter.all',
    defaultMessage: 'All'
  },
  filterRoadmap: {
    id: 'cls.filter.roadmap',
    defaultMessage: 'Roadmap'
  },
  filterCourse: {
    id: 'cls.filter.course',
    defaultMessage: 'Course'
  },
  noCoursesInFilter: {
    id: 'cls.filter.none',
    defaultMessage: 'No courses here.'
  },
  noAccessTitle: {
    id: 'cls.noAccess.title',
    defaultMessage: 'Your training record is missing'
  },
  certificatesTitle: {
    id: 'cls.certs.title',
    defaultMessage: 'Certificates'
  },
  certificatesIntro: {
    id: 'cls.certs.intro',
    defaultMessage: 'Download proof of your training. Roadmap certificates have a code HR can verify.'
  },
  certificatesEmpty: {
    id: 'cls.certs.empty',
    defaultMessage: 'Finish a course to earn your first certificate.'
  },
  downloadFailed: {
    id: 'cls.download.failed',
    defaultMessage: 'The download could not start. Please try again.'
  },
  hoursPageTitle: {
    id: 'cls.hoursPage.title',
    defaultMessage: 'CE hours'
  },
  hoursYearGroup: {
    id: 'cls.hoursPage.year',
    defaultMessage: 'Year'
  },
  hoursListTitle: {
    id: 'cls.hoursPage.list',
    defaultMessage: 'Courses that count'
  },
  hoursColDate: {
    id: 'cls.hoursPage.date',
    defaultMessage: 'Passed on'
  },
  hoursColCourse: {
    id: 'cls.hoursPage.course',
    defaultMessage: 'Course'
  },
  hoursColHours: {
    id: 'cls.hoursPage.hours',
    defaultMessage: 'Hours'
  },
  hoursNone: {
    id: 'cls.hoursPage.none',
    defaultMessage: 'No courses passed in {year} yet.'
  },
  hoursFootnote: {
    id: 'cls.hoursPage.note',
    defaultMessage: 'Only courses passed in this year count. Ask HR about on-site sessions.'
  },
  messagesTitle: {
    id: 'cls.messages.title',
    defaultMessage: 'Messages'
  },
  markAllRead: {
    id: 'cls.messages.readAll',
    defaultMessage: 'Mark all as read'
  },
  caughtUp: {
    id: 'cls.messages.empty',
    defaultMessage: "You're all caught up."
  },
  showMore: {
    id: 'cls.messages.more',
    defaultMessage: 'Show more'
  },
  unreadLabel: {
    id: 'cls.messages.unread',
    defaultMessage: 'Unread'
  },
  messagesUnavailable: {
    id: 'cls.messages.unavailable',
    defaultMessage: 'Messages are not available right now.'
  },
  playerLabel: {
    id: 'cls.player.label',
    defaultMessage: 'Course player'
  },
  playerBack: {
    id: 'cls.player.back',
    defaultMessage: 'Course'
  },
  playerBackLabel: {
    id: 'cls.player.backLabel',
    defaultMessage: 'Back to the course page'
  },
  playerOutline: {
    id: 'cls.player.outline',
    defaultMessage: 'Course outline'
  },
  playerProgress: {
    id: 'cls.player.progress',
    defaultMessage: 'Course progress'
  },
  outlineTitle: {
    id: 'cls.outline.title',
    defaultMessage: 'Course outline'
  },
  outlineDone: {
    id: 'cls.outline.done',
    defaultMessage: '{done} / {total} done'
  },
  outlineExpandAll: {
    id: 'cls.outline.expandAll',
    defaultMessage: 'Expand all'
  },
  outlineCollapseAll: {
    id: 'cls.outline.collapseAll',
    defaultMessage: 'Collapse all'
  },
  outlineComplete: {
    id: 'cls.outline.complete',
    defaultMessage: 'completed'
  },
  outlineNotDone: {
    id: 'cls.outline.notDone',
    defaultMessage: 'not done yet'
  },
  outlineLocked: {
    id: 'cls.outline.locked',
    defaultMessage: 'locked'
  },
  outlineHere: {
    id: 'cls.outline.here',
    defaultMessage: 'you are here'
  },
  outlineClose: {
    id: 'cls.outline.close',
    defaultMessage: 'Close course outline'
  },
  minutes: {
    id: 'cls.minutes',
    defaultMessage: '{n} min'
  },
  requiredFor: {
    id: 'cls.hero.requiredFor',
    defaultMessage: 'Required for {roadmap}'
  },
  yourProgress: {
    id: 'cls.hero.progress',
    defaultMessage: 'Your progress'
  },
  unitsDone: {
    id: 'cls.hero.unitsDone',
    defaultMessage: '{done} of {total} done'
  },
  certPreviewTitle: {
    id: 'cls.certPreview.title',
    defaultMessage: 'Your certificate'
  },
  certPreviewKind: {
    id: 'cls.certPreview.kind',
    defaultMessage: 'Certificate of completion'
  },
  certPreviewBadge: {
    id: 'cls.certPreview.badge',
    defaultMessage: 'Preview'
  },
  finishedLead: {
    id: 'cls.finished.lead',
    defaultMessage: 'You finished'
  },
  statGrade: {
    id: 'cls.finished.grade',
    defaultMessage: 'Grade'
  },
  statHours: {
    id: 'cls.finished.hours',
    defaultMessage: 'CE hours earned'
  },
  statDate: {
    id: 'cls.finished.date',
    defaultMessage: 'Finished on'
  },
  certificateReady: {
    id: 'cls.finished.certReady',
    defaultMessage: 'Your certificate is ready.'
  },
  upNext: {
    id: 'cls.finished.upNext',
    defaultMessage: 'Up next'
  },
  dueShort: {
    id: 'cls.finished.due',
    defaultMessage: 'due {date}'
  },
  backToLearning: {
    id: 'cls.finished.back',
    defaultMessage: 'Back to My learning'
  },
  recordUpdating: {
    id: 'cls.finished.updating',
    defaultMessage: 'Updating your training record…'
  },
  recordUpdated: {
    id: 'cls.finished.updated',
    defaultMessage: 'Your training record is up to date.'
  },
  recordLater: {
    id: 'cls.finished.later',
    defaultMessage: 'Your training record will update in a few minutes.'
  },
  certPreviewNote: {
    id: 'cls.certPreview.note',
    defaultMessage: 'Pass the course to get it with your name.'
  },
  // Plan 4 · P4-3 — sidebar shell (F-115)
  navCourses: {
    id: 'cls.nav.courses',
    defaultMessage: 'My courses'
  },
  navCoursesShort: {
    id: 'cls.nav.coursesShort',
    defaultMessage: 'Courses'
  },
  navSettings: {
    id: 'cls.nav.settings',
    defaultMessage: 'Settings'
  },
  navHelp: {
    id: 'cls.nav.help',
    defaultMessage: 'Help'
  },
  navMain: {
    id: 'cls.nav.main',
    defaultMessage: 'Main'
  },
  navOther: {
    id: 'cls.nav.other',
    defaultMessage: 'Other'
  },
  navCollapse: {
    id: 'cls.nav.collapse',
    defaultMessage: 'Collapse menu'
  },
  navExpand: {
    id: 'cls.nav.expand',
    defaultMessage: 'Expand menu'
  },
  sidebarLabel: {
    id: 'cls.nav.sidebar',
    defaultMessage: 'Main menu'
  },
  // Plan 4 · P4-3 — home dashboard (F-114)
  actionLabel: {
    id: 'cls.action.label',
    defaultMessage: '{action}: {title}'
  },
  dashOverall: {
    id: 'cls.dash.overall',
    defaultMessage: 'Overall progress'
  },
  dashOverallSub: {
    id: 'cls.dash.overallSub',
    defaultMessage: 'Required training done on time'
  },
  gaugeOnTrack: {
    id: 'cls.gauge.onTrack',
    defaultMessage: 'On track'
  },
  gaugeAttention: {
    id: 'cls.gauge.attention',
    defaultMessage: 'Needs attention'
  },
  gaugeAria: {
    id: 'cls.gauge.aria',
    defaultMessage: '{title}: {pct}%, {status}'
  },
  gaugeNone: {
    id: 'cls.gauge.none',
    defaultMessage: 'No required training yet'
  },
  dashMyLearning: {
    id: 'cls.dash.myLearning',
    defaultMessage: 'My learning'
  },
  dashThisYear: {
    id: 'cls.dash.thisYear',
    defaultMessage: 'This year'
  },
  statEnrolled: {
    id: 'cls.stat.enrolled',
    defaultMessage: 'Enrolled courses'
  },
  statCompleted: {
    id: 'cls.stat.completed',
    defaultMessage: 'Completed'
  },
  statHoursLearned: {
    id: 'cls.stat.hoursLearned',
    defaultMessage: 'Hours learned'
  },
  statHoursLearnedSub: {
    id: 'cls.stat.hoursLearnedSub',
    defaultMessage: 'Active time in lessons'
  },
  statRequiredDone: {
    id: 'cls.stat.requiredDone',
    defaultMessage: 'Required done'
  },
  statQuizzes: {
    id: 'cls.stat.quizzes',
    defaultMessage: 'Quizzes passed'
  },
  statCertificates: {
    id: 'cls.stat.certificates',
    defaultMessage: 'Certificates'
  },
  hoursShort: {
    id: 'cls.hoursShort',
    defaultMessage: '{hours}h'
  },
  bannerOverdue: {
    id: 'cls.banner.overdue',
    defaultMessage: "{n, plural, one {# required training is overdue} other {# required trainings are overdue}} — start with {course}. Let's finish it today."
  },
  bannerDueSoon: {
    id: 'cls.banner.dueSoon',
    defaultMessage: '{n, plural, one {# training is due soon} other {# trainings are due soon}} — {course} is next.'
  },
  bannerStreak: {
    id: 'cls.banner.streak',
    defaultMessage: "You've learned {n} days in a row. Keep it going!"
  },
  bannerAllDone: {
    id: 'cls.banner.allDone',
    defaultMessage: 'All required training is done. Well done!'
  },
  dashDeadlines: {
    id: 'cls.dash.deadlines',
    defaultMessage: 'Upcoming deadlines'
  },
  dashDeadlinesSub: {
    id: 'cls.dash.deadlinesSub',
    defaultMessage: 'Required training, most urgent first'
  },
  daysLeft: {
    id: 'cls.daysLeft',
    defaultMessage: '{n, plural, =0 {Due today} one {# day left} other {# days left}}'
  },
  daysLate: {
    id: 'cls.daysLate',
    defaultMessage: '{n, plural, one {# day late} other {# days late}}'
  },
  deadlinesEmpty: {
    id: 'cls.deadlines.empty',
    defaultMessage: 'No deadlines coming up.'
  },
  requiredPill: {
    id: 'cls.requiredPill',
    defaultMessage: 'Required · {roadmap}'
  },
  requiredShort: {
    id: 'cls.requiredShort',
    defaultMessage: 'Required'
  },
  dashStreak: {
    id: 'cls.dash.streak',
    defaultMessage: 'Learning streak'
  },
  streakDays: {
    id: 'cls.streak.days',
    defaultMessage: '{n, plural, =0 {Start a streak today} one {# day in a row} other {# days in a row}}'
  },
  streakBest: {
    id: 'cls.streak.best',
    defaultMessage: 'Your best is {n, plural, one {# day} other {# days}} in a row'
  },
  streakWeek: {
    id: 'cls.streak.week',
    defaultMessage: 'Last 7 days'
  },
  streakActive: {
    id: 'cls.streak.active',
    defaultMessage: 'learned'
  },
  streakInactive: {
    id: 'cls.streak.inactive',
    defaultMessage: 'no learning'
  },
  dashCourses: {
    id: 'cls.dash.courses',
    defaultMessage: 'My courses ({n})'
  },
  dashCoursesSub: {
    id: 'cls.dash.coursesSub',
    defaultMessage: 'Progress counts every unit. A course is Completed when all units are done and you passed.'
  },
  colScore: {
    id: 'cls.col.score',
    defaultMessage: 'Score'
  },
  colStatus: {
    id: 'cls.col.status',
    defaultMessage: 'Status'
  },
  sortBy: {
    id: 'cls.sortBy',
    defaultMessage: 'Sort by {column}'
  },
  unitsOf: {
    id: 'cls.unitsOf',
    defaultMessage: '{done} of {total} units'
  },
  scoreLine: {
    id: 'cls.scoreLine',
    defaultMessage: 'score {pct}%'
  },
  searchCourses: {
    id: 'cls.search.courses',
    defaultMessage: 'Search courses'
  },
  seeAll: {
    id: 'cls.seeAll',
    defaultMessage: 'See all'
  },
  dashQuizzes: {
    id: 'cls.dash.quizzes',
    defaultMessage: 'Next quizzes'
  },
  quizMeta: {
    id: 'cls.quiz.meta',
    defaultMessage: '{q, plural, one {# question} other {# questions}} · {m} min'
  },
  quizzesEmpty: {
    id: 'cls.quiz.empty',
    defaultMessage: 'No quizzes waiting. Nice work.'
  },
  notAvailable: {
    id: 'cls.notAvailable',
    defaultMessage: 'Not available right now.'
  },
  coursesPageIntro: {
    id: 'cls.coursesPage.intro',
    defaultMessage: 'Every course you are enrolled in, with your progress and score.'
  },
  // Plan 4 · kit 1.1 (P4-6): player tree, rail, inactivity (F-116, F-117)
  outlineButton: {
    id: 'cls.outline.button',
    defaultMessage: 'Outline'
  },
  outlineShow: {
    id: 'cls.outline.show',
    defaultMessage: 'Show course outline'
  },
  idleTitle: {
    id: 'cls.idle.title',
    defaultMessage: 'Are you still there?'
  },
  idleBody: {
    id: 'cls.idle.body',
    defaultMessage: 'Your lesson will pause in {n, plural, one {# second} other {# seconds}}.'
  },
  idleHere: {
    id: 'cls.idle.here',
    defaultMessage: "I'm here"
  },
  pausedTitle: {
    id: 'cls.idle.pausedTitle',
    defaultMessage: 'Paused — continue when ready'
  },
  pausedBody: {
    id: 'cls.idle.pausedBody',
    defaultMessage: 'Your video is paused and learning time is not counted while you are away.'
  },
  pausedContinue: {
    id: 'cls.idle.continue',
    defaultMessage: 'Continue learning'
  },
  // Plan 5 · P5-2.01 — Shell 3 (sidebar + thin top bar + banner + phone tabs)
  shell3MyLearning: {
    id: 'cls.s3.myLearning',
    defaultMessage: 'My Learning'
  },
  shell3Courses: {
    id: 'cls.s3.courses',
    defaultMessage: 'Courses'
  },
  shell3Grades: {
    id: 'cls.s3.grades',
    defaultMessage: 'Grades'
  },
  shell3Progress: {
    id: 'cls.s3.progress',
    defaultMessage: 'Progress'
  },
  shell3Certificates: {
    id: 'cls.s3.certificates',
    defaultMessage: 'Certificates'
  },
  shell3CertsShort: {
    id: 'cls.s3.certsShort',
    defaultMessage: 'Certs'
  },
  shell3Group: {
    id: 'cls.s3.group',
    defaultMessage: 'Learning'
  },
  shell3Explore: {
    id: 'cls.s3.explore',
    defaultMessage: 'Explore'
  },
  shell3ExploreAll: {
    id: 'cls.s3.exploreAll',
    defaultMessage: 'All courses'
  },
  shell3Search: {
    id: 'cls.s3.search',
    defaultMessage: 'Search courses and help'
  },
  shell3Suggestions: {
    id: 'cls.s3.suggestions',
    defaultMessage: 'Suggestions'
  },
  shell3NoSuggestions: {
    id: 'cls.s3.noSuggestions',
    defaultMessage: 'No suggestions'
  },
  shell3Help: {
    id: 'cls.s3.help',
    defaultMessage: 'Help'
  },
  shell3Profile: {
    id: 'cls.s3.profile',
    defaultMessage: 'My profile'
  },
  shell3Collapse: {
    id: 'cls.s3.collapse',
    defaultMessage: 'Collapse menu'
  },
  shell3Expand: {
    id: 'cls.s3.expand',
    defaultMessage: 'Expand menu'
  },
  shell3Dismiss: {
    id: 'cls.s3.dismiss',
    defaultMessage: 'Dismiss announcement'
  },
  shell3Announcement: {
    id: 'cls.s3.announcement',
    defaultMessage: 'Announcement'
  },
  shell3Footer: {
    id: 'cls.s3.footer',
    defaultMessage: '© {year} Mission Hospital'
  },
  shell3Privacy: {
    id: 'cls.s3.privacy',
    defaultMessage: 'Privacy (PDPA)'
  },
  shell3Accessibility: {
    id: 'cls.s3.accessibility',
    defaultMessage: 'Accessibility'
  },
  // Plan 5 · P5-2.02 — My Learning (S-100) + course card 2
  mlWelcome: {
    id: 'cls.ml.welcome',
    defaultMessage: 'Welcome back, {name}. You have {n, plural, =0 {no courses} one {# course} other {# courses}} in progress.'
  },
  mlInProgress: {
    id: 'cls.ml.inProgress',
    defaultMessage: 'In progress'
  },
  mlSort: {
    id: 'cls.ml.sort',
    defaultMessage: 'Sort'
  },
  mlSortRecent: {
    id: 'cls.ml.sortRecent',
    defaultMessage: 'Most recent'
  },
  mlSortDue: {
    id: 'cls.ml.sortDue',
    defaultMessage: 'Due date'
  },
  mlSortProgress: {
    id: 'cls.ml.sortProgress',
    defaultMessage: 'Progress'
  },
  mlSortTitle: {
    id: 'cls.ml.sortTitle',
    defaultMessage: 'Title A–Z'
  },
  mlView: {
    id: 'cls.ml.view',
    defaultMessage: 'View'
  },
  mlGrid: {
    id: 'cls.ml.grid',
    defaultMessage: 'Grid view'
  },
  mlList: {
    id: 'cls.ml.list',
    defaultMessage: 'List view'
  },
  mlAll: {
    id: 'cls.ml.all',
    defaultMessage: 'All'
  },
  mlEmpty: {
    id: 'cls.ml.empty',
    defaultMessage: 'No courses in progress match this filter.'
  },
  mlLastActive: {
    id: 'cls.ml.lastActive',
    defaultMessage: 'Last active {when}'
  },
  cardRequired: {
    id: 'cls.card.required',
    defaultMessage: 'Required'
  },
  cardDue: {
    id: 'cls.card.due',
    defaultMessage: 'Due {date}'
  },
  cardSelfPaced: {
    id: 'cls.card.selfPaced',
    defaultMessage: 'Self-paced'
  },
  catClinical: {
    id: 'cls.cat.clinical',
    defaultMessage: 'Clinical'
  },
  catSafety: {
    id: 'cls.cat.safety',
    defaultMessage: 'Patient safety'
  },
  catCompliance: {
    id: 'cls.cat.compliance',
    defaultMessage: 'Compliance'
  },
  catSoft: {
    id: 'cls.cat.soft',
    defaultMessage: 'Professional skills'
  },
  catGeneral: {
    id: 'cls.cat.general',
    defaultMessage: 'General'
  },
  // Plan 5 · P5-2.03 — Courses, Grades, Progress, Certificates (S-101…S-104)
  coursesFilter: {
    id: 'cls.courses.filter',
    defaultMessage: 'Filter courses…'
  },
  coursesFilterLabel: {
    id: 'cls.courses.filterLabel',
    defaultMessage: 'Filter courses by name'
  },
  coursesCount: {
    id: 'cls.courses.count',
    defaultMessage: '{n, plural, =0 {No courses} one {# course} other {# courses}}'
  },
  coursesEmpty: {
    id: 'cls.courses.empty',
    defaultMessage: 'No courses found.'
  },
  pageGradesIntro: {
    id: 'cls.pg.gradesIntro',
    defaultMessage: 'Your scores in every course. Pass mark {pct}%.'
  },
  grAverage: {
    id: 'cls.gr.average',
    defaultMessage: 'Average score'
  },
  grGraded: {
    id: 'cls.gr.graded',
    defaultMessage: 'Graded items'
  },
  grPending: {
    id: 'cls.gr.pending',
    defaultMessage: 'Pending'
  },
  grCourses: {
    id: 'cls.gr.courses',
    defaultMessage: 'Your courses'
  },
  grColGrade: {
    id: 'cls.gr.colGrade',
    defaultMessage: 'Current grade'
  },
  grColPass: {
    id: 'cls.gr.colPass',
    defaultMessage: 'Pass mark'
  },
  grColAssessment: {
    id: 'cls.gr.colAssessment',
    defaultMessage: 'Assessment'
  },
  grColType: {
    id: 'cls.gr.colType',
    defaultMessage: 'Type'
  },
  grColAttempts: {
    id: 'cls.gr.colAttempts',
    defaultMessage: 'Attempts'
  },
  grColPercent: {
    id: 'cls.gr.colPercent',
    defaultMessage: 'Percent'
  },
  grNotYet: {
    id: 'cls.gr.notYet',
    defaultMessage: 'Not yet'
  },
  grKindQuiz: {
    id: 'cls.gr.kindQuiz',
    defaultMessage: 'Quiz'
  },
  grKindActivity: {
    id: 'cls.gr.kindActivity',
    defaultMessage: 'Activity'
  },
  grKindExam: {
    id: 'cls.gr.kindExam',
    defaultMessage: 'Exam'
  },
  grCourseGrade: {
    id: 'cls.gr.courseGrade',
    defaultMessage: 'Grade {pct}%'
  },
  grDetail: {
    id: 'cls.gr.detail',
    defaultMessage: 'See details'
  },
  grEmpty: {
    id: 'cls.gr.empty',
    defaultMessage: 'No graded work yet.'
  },
  grPartOneNote: {
    id: 'cls.gr.partOneNote',
    defaultMessage: 'The score of each quiz is on the course progress page.'
  },
  pageProgressIntro: {
    id: 'cls.pg.progressIntro',
    defaultMessage: 'Your learning at a glance. A course is complete only when every unit is done and the quiz is passed.'
  },
  prCompleted: {
    id: 'cls.pr.completed',
    defaultMessage: 'Courses completed'
  },
  prHours: {
    id: 'cls.pr.hours',
    defaultMessage: 'Hours studied'
  },
  prHoursGoal: {
    id: 'cls.pr.hoursGoal',
    defaultMessage: 'Goal {hours} h'
  },
  prOverall: {
    id: 'cls.pr.overall',
    defaultMessage: 'Overall completion'
  },
  prOverallAria: {
    id: 'cls.pr.overallAria',
    defaultMessage: '{pct}% overall completion'
  },
  prWeeklySub: {
    id: 'cls.pr.weeklySub',
    defaultMessage: 'Last 8 weeks · time in lessons'
  },
  prThisWeek: {
    id: 'cls.pr.thisWeek',
    defaultMessage: '{hours} h this week · {n, plural, one {# day} other {# days}} active this month'
  },
  prCourses: {
    id: 'cls.pr.courses',
    defaultMessage: 'Course progress'
  },
  pageCertsIntro: {
    id: 'cls.pg.certsIntro',
    defaultMessage: 'Download your certificates as PDF. Each one has a code anyone can check.'
  },
  certLocked: {
    id: 'cls.cert.locked',
    defaultMessage: 'Complete the course to unlock.'
  },
  certLockedLabel: {
    id: 'cls.cert.lockedLabel',
    defaultMessage: 'Not earned yet'
  },
  certGoCourse: {
    id: 'cls.cert.goCourse',
    defaultMessage: 'Go to course'
  },
  certVerify: {
    id: 'cls.cert.verify',
    defaultMessage: 'Verify'
  },
  certDialog: {
    id: 'cls.cert.dialog',
    defaultMessage: 'Certificate: {title}'
  },
  // Plan 5 · P5-3.01 — course player 3 (S-105): top bar, toolbar, outline panel, pager
  pl3BackLabel: {
    id: 'cls.pl3.backLabel',
    defaultMessage: 'Back to My Learning'
  },
  pl3Tools: {
    id: 'cls.pl3.tools',
    defaultMessage: 'Course tools'
  },
  pl3Dark: {
    id: 'cls.pl3.dark',
    defaultMessage: 'Dark mode'
  },
  pl3Search: {
    id: 'cls.pl3.search',
    defaultMessage: 'Search in this course'
  },
  pl3SearchPlaceholder: {
    id: 'cls.pl3.searchPlaceholder',
    defaultMessage: 'Search this course…'
  },
  pl3NoMatches: {
    id: 'cls.pl3.noMatches',
    defaultMessage: 'No matches.'
  },
  pl3A11y: {
    id: 'cls.pl3.a11y',
    defaultMessage: 'Accessibility options'
  },
  pl3TextSize: {
    id: 'cls.pl3.textSize',
    defaultMessage: 'Text size'
  },
  pl3Smaller: {
    id: 'cls.pl3.smaller',
    defaultMessage: 'Smaller text'
  },
  pl3Larger: {
    id: 'cls.pl3.larger',
    defaultMessage: 'Larger text'
  },
  pl3Contrast: {
    id: 'cls.pl3.contrast',
    defaultMessage: 'High contrast'
  },
  pl3Spacing: {
    id: 'cls.pl3.spacing',
    defaultMessage: 'Wider text spacing'
  },
  pl3Motion: {
    id: 'cls.pl3.motion',
    defaultMessage: 'Reduce motion'
  },
  pl3Reset: {
    id: 'cls.pl3.reset',
    defaultMessage: 'Reset'
  },
  pl3Fullscreen: {
    id: 'cls.pl3.fullscreen',
    defaultMessage: 'Full screen'
  },
  pl3ExitFullscreen: {
    id: 'cls.pl3.exitFullscreen',
    defaultMessage: 'Exit full screen'
  },
  pl3Nav: {
    id: 'cls.pl3.nav',
    defaultMessage: 'Course navigation'
  },
  pl3Resources: {
    id: 'cls.pl3.resources',
    defaultMessage: 'Resources'
  },
  pl3OutlineSearch: {
    id: 'cls.pl3.outlineSearch',
    defaultMessage: 'Search outline'
  },
  pl3Prev: {
    id: 'cls.pl3.prev',
    defaultMessage: 'Previous'
  },
  pl3Next: {
    id: 'cls.pl3.next',
    defaultMessage: 'Next'
  },
  pl3PrevUnit: {
    id: 'cls.pl3.prevUnit',
    defaultMessage: 'Previous: {title}'
  },
  pl3NextUnit: {
    id: 'cls.pl3.nextUnit',
    defaultMessage: 'Next: {title}'
  },
  pl3Pager: {
    id: 'cls.pl3.pager',
    defaultMessage: 'Units'
  },
  // Learner v2 · kit 2.1 (V-1): My Learning 2.1, Grades rows, Progress "Am I up to date?", shell dark mode
  v2StTodo: {
    id: 'cls.v2.st.todo',
    defaultMessage: 'To do'
  },
  v2NeedsAttention: {
    id: 'cls.v2.needsAttention',
    defaultMessage: '{n, plural, one {# course needs your attention} other {# courses need your attention}}'
  },
  v2AllGood: {
    id: 'cls.v2.allGood',
    defaultMessage: 'You are up to date. Nice work!'
  },
  v2PickUp: {
    id: 'cls.v2.pickUp',
    defaultMessage: 'Pick up where you left off'
  },
  v2UpNext: {
    id: 'cls.v2.upNext',
    defaultMessage: 'Up next'
  },
  v2PctDone: {
    id: 'cls.v2.pctDone',
    defaultMessage: '{pct}% complete'
  },
  v2MinLeft: {
    id: 'cls.v2.minLeft',
    defaultMessage: 'About {n} min left'
  },
  v2Today: {
    id: 'cls.v2.today',
    defaultMessage: 'Today'
  },
  v2ThisWeek: {
    id: 'cls.v2.thisWeek',
    defaultMessage: 'This week'
  },
  v2MyCourses: {
    id: 'cls.v2.myCourses',
    defaultMessage: 'My courses'
  },
  v2Tiles: {
    id: 'cls.v2.tiles',
    defaultMessage: 'Courses by status'
  },
  v2ShowAll: {
    id: 'cls.v2.showAll',
    defaultMessage: 'Show all'
  },
  v2Licence: {
    id: 'cls.v2.licence',
    defaultMessage: 'My licence'
  },
  v2Credits: {
    id: 'cls.v2.credits',
    defaultMessage: 'CNEU credits'
  },
  v2LicenceLine: {
    id: 'cls.v2.licenceLine',
    defaultMessage: 'Renew by {date} · {n} more needed'
  },
  v2LicenceAria: {
    id: 'cls.v2.licenceAria',
    defaultMessage: '{have} of {need} CNEU credits'
  },
  v2CompletedOn: {
    id: 'cls.v2.completedOn',
    defaultMessage: 'Completed {date}'
  },
  v2Optional: {
    id: 'cls.v2.optional',
    defaultMessage: 'Optional'
  },
  v2GradesSub: {
    id: 'cls.v2.gradesSub',
    defaultMessage: 'Every course you were given, with dates and your best final-quiz score.'
  },
  v2Started: {
    id: 'cls.v2.started',
    defaultMessage: 'Started'
  },
  v2Due: {
    id: 'cls.v2.due',
    defaultMessage: 'Due'
  },
  v2Completed: {
    id: 'cls.v2.completed',
    defaultMessage: 'Completed'
  },
  v2BestScore: {
    id: 'cls.v2.bestScore',
    defaultMessage: 'Best score'
  },
  v2PassMark: {
    id: 'cls.v2.passMark',
    defaultMessage: '/ {pct}% to pass'
  },
  v2Search: {
    id: 'cls.v2.search',
    defaultMessage: 'Search courses'
  },
  v2Status: {
    id: 'cls.v2.status',
    defaultMessage: 'Status'
  },
  v2Details: {
    id: 'cls.v2.details',
    defaultMessage: 'Details'
  },
  v2HideDetails: {
    id: 'cls.v2.hideDetails',
    defaultMessage: 'Hide details'
  },
  v2ActionN: {
    id: 'cls.v2.actionN',
    defaultMessage: '{n, plural, one {# item needs action} other {# items need action}}'
  },
  v2GroupRequired: {
    id: 'cls.v2.groupRequired',
    defaultMessage: 'Required training'
  },
  v2ValidUntil: {
    id: 'cls.v2.validUntil',
    defaultMessage: 'Valid until {date}'
  },
  v2RenewBy: {
    id: 'cls.v2.renewBy',
    defaultMessage: 'Renew by {date}'
  },
  v2Minutes: {
    id: 'cls.v2.minutes',
    defaultMessage: '{n, plural, one {# minute} other {# minutes}}'
  },
  v2StateOk: {
    id: 'cls.v2.state.ok',
    defaultMessage: 'Up to date'
  },
  v2StateOverdue: {
    id: 'cls.v2.state.overdue',
    defaultMessage: 'Overdue'
  },
  v2StateInProgress: {
    id: 'cls.v2.state.inProgress',
    defaultMessage: 'In progress'
  },
  v2DarkOn: {
    id: 'cls.v2.darkOn',
    defaultMessage: 'Dark mode'
  },
  // Player 4 (doc 10 V-4.01)
  p4Session: {
    id: 'cls.p4.session',
    defaultMessage: 'This session'
  },
  p4SessionAria: {
    id: 'cls.p4.sessionAria',
    defaultMessage: 'Learning time this session: {time}'
  },
  p4LearningTime: {
    id: 'cls.p4.learningTime',
    defaultMessage: 'Learning time'
  },
  p4Focus: {
    id: 'cls.p4.focus',
    defaultMessage: 'Focus block'
  },
  p4FocusOff: {
    id: 'cls.p4.focusOff',
    defaultMessage: 'Off'
  },
  p4FocusMin: {
    id: 'cls.p4.focusMin',
    defaultMessage: '{n} min'
  },
  p4FocusHint: {
    id: 'cls.p4.focusHint',
    defaultMessage: 'We suggest a short break after each focus block.'
  },
  p4BreakTitle: {
    id: 'cls.p4.breakTitle',
    defaultMessage: 'Time for a short break'
  },
  p4BreakBody: {
    id: 'cls.p4.breakBody',
    defaultMessage: 'You focused for {n} minutes. A 5-minute break helps you remember more.'
  },
  p4TakeBreak: {
    id: 'cls.p4.takeBreak',
    defaultMessage: 'Take 5 minutes'
  },
  p4KeepGoing: {
    id: 'cls.p4.keepGoing',
    defaultMessage: 'Keep going'
  },
  p4OnBreak: {
    id: 'cls.p4.onBreak',
    defaultMessage: 'On a break'
  },
  p4OnBreakBody: {
    id: 'cls.p4.onBreakBody',
    defaultMessage: 'Stand up, stretch, drink some water. Your timer is paused.'
  },
  p4BackNow: {
    id: 'cls.p4.backNow',
    defaultMessage: 'I’m back'
  },
  p4Knowledge: {
    id: 'cls.p4.knowledge',
    defaultMessage: 'My knowledge check'
  },
  p4KnowledgeLine: {
    id: 'cls.p4.knowledgeLine',
    defaultMessage: '{ok} / {n} correct'
  },
  p4Certificate: {
    id: 'cls.p4.certificate',
    defaultMessage: 'Your certificate'
  },
  p4CertLocked: {
    id: 'cls.p4.certLocked',
    defaultMessage: 'Pass the final quiz to unlock'
  },
  p4Reading: {
    id: 'cls.p4.reading',
    defaultMessage: 'Reading progress'
  },
  p4PageDone: {
    id: 'cls.p4.pageDone',
    defaultMessage: 'Page complete'
  },
  p4PageSaved: {
    id: 'cls.p4.pageSaved',
    defaultMessage: 'Saved to your progress'
  },
  p4AlmostThere: {
    id: 'cls.p4.almostThere',
    defaultMessage: 'Almost there'
  },
  p4LeftVideo: {
    id: 'cls.p4.leftVideo',
    defaultMessage: 'Watch the video to 95%'
  },
  p4LeftCheck: {
    id: 'cls.p4.leftCheck',
    defaultMessage: 'Answer the check questions'
  },
  p4LeftActivity: {
    id: 'cls.p4.leftActivity',
    defaultMessage: 'Finish the activity'
  },
  p4LeftQuiz: {
    id: 'cls.p4.leftQuiz',
    defaultMessage: 'Take the final quiz'
  },
  p4NextPage: {
    id: 'cls.p4.nextPage',
    defaultMessage: 'Next · {n}'
  },
  p4NextPlain: {
    id: 'cls.p4.nextPlain',
    defaultMessage: 'Next page'
  },
  p4NextAnyway: {
    id: 'cls.p4.nextAnyway',
    defaultMessage: 'Go on anyway'
  },
  p4Minutes: {
    id: 'cls.p4.minutes',
    defaultMessage: '{n} min'
  },
  // Owner 2026-12-01: one course list, Progress page, honest page end, certificate = PDF
  mlCategory: {
    id: 'cls.ml.category',
    defaultMessage: 'Category'
  },
  mlAllCategories: {
    id: 'cls.ml.allCategories',
    defaultMessage: 'All categories'
  },
  mlNoMatch: {
    id: 'cls.ml.noMatch',
    defaultMessage: 'No courses match.'
  },
  mlMore: {
    id: 'cls.ml.more',
    defaultMessage: 'Other courses'
  },
  mlMoreHint: {
    id: 'cls.ml.moreHint',
    defaultMessage: 'Not required for you. You can still take them.'
  },
  mlCaughtUp: {
    id: 'cls.ml.caughtUp',
    defaultMessage: 'You’re all caught up'
  },
  mlCaughtUpHint: {
    id: 'cls.ml.caughtUpHint',
    defaultMessage: 'Every required course is done. You can review any course below.'
  },
  p4Reading2: {
    id: 'cls.p4.reading2',
    defaultMessage: 'Not complete yet'
  },
  p4ReadingTodo: {
    id: 'cls.p4.readingTodo',
    defaultMessage: 'Read to the end of the page. It is ticked off a few seconds later.'
  },
  p4QuizOpen: {
    id: 'cls.p4.quizOpen',
    defaultMessage: 'Quiz not finished'
  },
  p4QuizTodo: {
    id: 'cls.p4.quizTodo',
    defaultMessage: 'Answer every question to finish this page.'
  },
  p4NotPassed: {
    id: 'cls.p4.notPassed',
    defaultMessage: 'Not passed yet'
  },
  p4QuizRetry: {
    id: 'cls.p4.quizRetry',
    defaultMessage: '{ok} of {n} correct. Read the hint, press Reset and try again.'
  },
  certLoadFailed: {
    id: 'cls.cert.loadFailed',
    defaultMessage: 'The certificate could not be opened.'
  },
  certOpenPdf: {
    id: 'cls.cert.openPdf',
    defaultMessage: 'Open the PDF'
  },
  pgTitle: {
    id: 'cls.pg.title',
    defaultMessage: 'My progress'
  },
  pgSub: {
    id: 'cls.pg.sub',
    defaultMessage: 'Where you are, what comes next, and when your training runs out.'
  },
  pgDueSoon: {
    id: 'cls.pg.dueSoon',
    defaultMessage: 'Due soon'
  },
  pgOnTrack: {
    id: 'cls.pg.onTrack',
    defaultMessage: 'On track. Keep going.'
  },
  pgDoNext: {
    id: 'cls.pg.doNext',
    defaultMessage: 'Do this next'
  },
  pgNumbers: {
    id: 'cls.pg.numbers',
    defaultMessage: 'My numbers'
  },
  pgCoursesDone: {
    id: 'cls.pg.coursesDone',
    defaultMessage: 'Courses completed'
  },
  pgQuizzes: {
    id: 'cls.pg.quizzes',
    defaultMessage: 'Quizzes passed'
  },
  pgCertificates: {
    id: 'cls.pg.certificates',
    defaultMessage: 'Certificates'
  },
  pgAverage: {
    id: 'cls.pg.average',
    defaultMessage: 'Average score'
  },
  pgTime: {
    id: 'cls.pg.time',
    defaultMessage: 'Learning time'
  },
  pgLast8: {
    id: 'cls.pg.last8',
    defaultMessage: 'Last 8 weeks'
  },
  pgNoTime: {
    id: 'cls.pg.noTime',
    defaultMessage: 'No learning time yet. It starts counting when you open a lesson.'
  },
  pgJourney: {
    id: 'cls.pg.journey',
    defaultMessage: 'Road to your certificates'
  },
  pgJourneySub: {
    id: 'cls.pg.journeySub',
    defaultMessage: 'Each course has four stops. The outlined stop is your next one.'
  },
  pgStopStart: {
    id: 'cls.pg.stop.start',
    defaultMessage: 'Start'
  },
  pgStopLessons: {
    id: 'cls.pg.stop.lessons',
    defaultMessage: 'Lessons'
  },
  pgStopQuiz: {
    id: 'cls.pg.stop.quiz',
    defaultMessage: 'Quiz'
  },
  pgStopCertificate: {
    id: 'cls.pg.stop.certificate',
    defaultMessage: 'Certificate'
  },
  pgStopDone: {
    id: 'cls.pg.stop.done',
    defaultMessage: 'done'
  },
  pgStopOpen: {
    id: 'cls.pg.stop.open',
    defaultMessage: 'not done'
  },
  pgCalendar: {
    id: 'cls.pg.calendar',
    defaultMessage: 'Training calendar'
  },
  pgCalendarSub: {
    id: 'cls.pg.calendarSub',
    defaultMessage: 'How long each required training stays valid, or how late it is.'
  },
  pgNoExpiry: {
    id: 'cls.pg.noExpiry',
    defaultMessage: 'No expiry date'
  },
  pgScores: {
    id: 'cls.pg.scores',
    defaultMessage: 'Quiz scores'
  },
  pgPassLine: {
    id: 'cls.pg.passLine',
    defaultMessage: 'Pass mark {pct}%'
  },
  pgNoScore: {
    id: 'cls.pg.noScore',
    defaultMessage: 'Not taken'
  },
  pgScorePass: {
    id: 'cls.pg.scorePass',
    defaultMessage: 'passed'
  },
  pgScoreLow: {
    id: 'cls.pg.scoreLow',
    defaultMessage: 'below the pass mark'
  },
  // Plan 11.6 (owner 2026-12-07): phone-first learner pages
  mlToDoN: {
    id: 'cls.ml.todoN',
    defaultMessage: '{n, plural, one {# course to do} other {# courses to do}}'
  },
  mlNextDue: {
    id: 'cls.ml.nextDue',
    defaultMessage: 'next due in {n, plural, =0 {today} one {# day} other {# days}}'
  },
  mlDeadlines: {
    id: 'cls.ml.deadlines',
    defaultMessage: 'Deadlines'
  },
  mlNothingToDo: {
    id: 'cls.ml.nothingToDo',
    defaultMessage: 'Nothing left to do. Finished courses are under Completed.'
  },
  mlShowCompleted: {
    id: 'cls.ml.showCompleted',
    defaultMessage: 'Show completed ({n})'
  },
  grColCourse: {
    id: 'cls.gr.col.course',
    defaultMessage: 'Course name'
  },
  grGradeCol: {
    id: 'cls.gr.gradeCol',
    defaultMessage: 'Grade'
  },
  grAvgPct: {
    id: 'cls.gr.avgPct',
    defaultMessage: '{pct}% average'
  },
  grPassedN: {
    id: 'cls.gr.passedN',
    defaultMessage: '{n} / {total} passed'
  },
  grPassed: {
    id: 'cls.gr.passed',
    defaultMessage: 'Passed'
  },
  grBelow: {
    id: 'cls.gr.below',
    defaultMessage: 'Below pass mark'
  },
  grNotGraded: {
    id: 'cls.gr.notGraded',
    defaultMessage: 'Not graded yet'
  },
  grShowGraded: {
    id: 'cls.gr.showGraded',
    defaultMessage: 'Graded'
  },
  grTapHint: {
    id: 'cls.gr.tapHint',
    defaultMessage: 'Tap a course to see each graded item.'
  },
  grItems: {
    id: 'cls.gr.items',
    defaultMessage: 'Graded items for {title}'
  },
  pgEachCourse: {
    id: 'cls.pg.eachCourse',
    defaultMessage: 'Each course'
  },
  pgStepsHint: {
    id: 'cls.pg.stepsHint',
    defaultMessage: '4 steps: start · lessons · quiz · certificate'
  },
  pgStep0: {
    id: 'cls.pg.step0',
    defaultMessage: 'Not started'
  },
  pgStep1: {
    id: 'cls.pg.step1',
    defaultMessage: 'Lessons in progress'
  },
  pgStep2: {
    id: 'cls.pg.step2',
    defaultMessage: 'Lessons done · quiz next'
  },
  pgStep3: {
    id: 'cls.pg.step3',
    defaultMessage: 'Quiz passed'
  },
  pgStep4: {
    id: 'cls.pg.step4',
    defaultMessage: 'Completed'
  },
  pgStepsOf: {
    id: 'cls.pg.stepsOf',
    defaultMessage: '{n} of 4 steps'
  },
  pgLeftN: {
    id: 'cls.pg.leftN',
    defaultMessage: '{n, plural, one {# required course left} other {# required courses left}}'
  },
  pgUpToDate: {
    id: 'cls.pg.upToDate',
    defaultMessage: 'Required training up to date'
  },
  pgQuizPct: {
    id: 'cls.pg.quizPct',
    defaultMessage: 'Quiz {pct}%'
  },
  pgCoursesShort: {
    id: 'cls.pg.coursesShort',
    defaultMessage: 'Courses'
  },
  pgTimeLine: {
    id: 'cls.pg.timeLine',
    defaultMessage: '{time} · last 8 weeks'
  },
  certCountLine: {
    id: 'cls.cert.countLine',
    defaultMessage: '{n, plural, one {# certificate} other {# certificates}} · download any as PDF'
  },
  certValid: {
    id: 'cls.cert.valid',
    defaultMessage: 'Valid'
  },
  certIssuedUntil: {
    id: 'cls.cert.issuedUntil',
    defaultMessage: 'Issued {issued} · until {until}'
  },
  certIssuedOn: {
    id: 'cls.cert.issuedOn',
    defaultMessage: 'Issued {issued}'
  }
});
var _default = exports.default = messages;