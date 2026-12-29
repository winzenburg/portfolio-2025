// Copied from Kinetic UI by scripts/sync-kinetic-ui.mjs. Do not edit by hand.
/**
 * Every word the components say on their own, in one place.
 *
 * - Named by component, then by moment: `select.empty`, `chatMessage.stopped`.
 * - Plain text with {placeholders}, so it can be saved as JSON and sent to a translator.
 * - A message with a count has one form per plural category (`one`, `other`). Languages with
 *   more forms can add `zero`, `two`, `few` and `many`.
 *
 * To change a word for one product or language, don't edit this file. Pass only the lines that
 * differ to `KineticMessages`. The rules for writing them are on the Writing page under
 * Foundations in the docs.
 */
export const defaultMessages = {
  alert: {
    dismiss: 'Dismiss alert',
  },
  assistantScope: {
    title: 'What this assistant does',
    onItsOwn: 'Does on its own',
    asksFirst: 'Asks you first',
    wontDo: 'Won’t do',
  },
  avatar: {
    loading: 'Loading avatar',
    online: 'Status: online',
    away: 'Status: away',
    busy: 'Status: busy',
    offline: 'Status: offline',
  },
  badge: {
    loading: 'Loading badge',
    remove: 'Remove {name} badge',
  },
  banner: {
    info: 'Information',
    success: 'Success',
    warning: 'Warning',
    error: 'Error',
    dismiss: 'Dismiss',
  },
  button: {
    loading: 'Loading…',
  },
  chatComposer: {
    label: 'Message',
    placeholder: 'Describe what you need done',
    send: 'Send',
    stop: 'Stop the reply',
  },
  chatLog: {
    label: 'Conversation',
  },
  chatMessage: {
    user: 'You',
    assistant: 'Assistant',
    person: 'Support',
    notice: 'Notice',
    youSaid: 'You said',
    said: '{name} said',
    announce: '{name}: {text}',
    truncated: '{text}. The reply continues in the conversation.',
    writing: 'Writing the reply',
    stillWriting: '{name} is still writing the reply.',
    stopped: 'You stopped this reply, so it may be incomplete.',
    stoppedAnnounce: 'Reply stopped. It may be incomplete.',
    error: 'This reply didn’t finish. Nothing was changed.',
    tryAgain: 'Try again',
    sources: 'Sources ({count})',
    newTab: '(opens in a new tab)',
    showDetail: 'Show system detail',
    feedbackQuestion: 'Was this reply helpful?',
    helpful: 'Helpful',
    notHelpful: 'Not helpful',
    feedbackSent: 'Thanks. Your feedback was sent.',
  },
  clarifyingQuestion: {
    step: 'Question {current} of {total}',
    other: 'Something else',
    useThis: 'Use this',
    continue: 'Continue',
    skip: 'Skip',
    skipped: 'Skipped',
    yourAnswer: 'Your answer:',
  },
  command: {
    placeholder: 'Type a command or search…',
    loading: 'Searching commands…',
  },
  dialog: {
    close: 'Close dialog',
  },
  emptyState: {
    loading: 'Loading',
  },
  errorSummary: {
    title: 'There is a problem',
  },
  featureRows: {
    step: 'Step {number}:',
  },
  formField: {
    loading: 'Loading form field',
  },
  iconButton: {
    notifications: { one: '{count} notification', other: '{count} notifications' },
  },
  /** Said by screen readers, and drawn on keycaps where the name starts with "cap". */
  keys: {
    then: 'then',
    command: 'Command',
    control: 'Control',
    option: 'Option',
    alt: 'Alt',
    shift: 'Shift',
    escape: 'Escape',
    enter: 'Enter',
    space: 'Space',
    upArrow: 'Up arrow',
    downArrow: 'Down arrow',
    leftArrow: 'Left arrow',
    rightArrow: 'Right arrow',
    backspace: 'Backspace',
    delete: 'Delete',
    tab: 'Tab',
    questionMark: 'Question mark',
    slash: 'Slash',
    period: 'Period',
    comma: 'Comma',
    capCtrl: 'Ctrl',
    capAlt: 'Alt',
    capShift: 'Shift',
    capEscape: 'Esc',
    capSpace: 'Space',
    capDelete: 'Del',
    capTab: 'Tab',
  },
  label: {
    required: '(required)',
    optional: '(optional)',
  },
  marketingFooter: {
    navigation: 'Footer',
    legal: 'Legal',
  },
  marketingHeader: {
    navigation: 'Main',
    menu: 'Menu',
    smallScreen: '{label}, small screen',
  },
  marketingPage: {
    skip: 'Skip to content',
  },
  pricingTiers: {
    recommended: 'Recommended',
    included: 'Included in {name}',
  },
  promptSuggestions: {
    starters: 'Start with one of these',
    followUps: 'Ask next',
    fillHint: 'Puts this in the message box for you to edit.',
    sendHint: 'Sends this now.',
  },
  refreshing: {
    label: 'Updating…',
  },
  select: {
    placeholder: 'Choose an option',
    clear: 'Clear selection',
    loadingLabel: 'Loading options',
    loading: 'Loading options…',
    empty: 'No options yet',
    emptyHelp: 'There’s nothing to choose from here.',
    checking: 'Checking your choice…',
    autoSave: 'Changes save as you go',
  },
  skeleton: {
    loading: 'Loading…',
    loadingText: 'Loading text',
    loadingAvatar: 'Loading avatar',
    loadingButton: 'Loading button',
  },
  spinner: {
    loading: 'Loading',
  },
  summaryDashboard: {
    up: 'up',
    down: 'down',
    flat: 'no change',
    showBreakdown: 'Show breakdown',
    hideBreakdown: 'Hide breakdown',
    forMetric: 'for {label}',
    attention: 'Needs attention',
    seeAll: 'See all',
  },
  testimonial: {
    label: 'What clients say',
  },
};
