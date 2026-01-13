// 🎯 SEQUENCE ENGINE - CONSTANTS & CONFIGURATION
// This file centralizes all magic numbers and configuration values

// ==================== SCORE THRESHOLDS ====================
export const SCORE_THRESHOLDS = {
  HIGH: 75,
  MEDIUM: 50,
  LOW: 25,
  BASE: 50
};

export const SCORE_BONUSES = {
  LINKEDIN: 10,
  PHONE: 10,
  COMPLETE_PROFILE: 15,
  WEBSITE: 5,
  REPLIED: 20
};

// ==================== SEQUENCE DEFAULTS ====================
export const SEQUENCE_DEFAULTS = {
  DURATION: 14,
  MIN_DURATION: 7,
  MAX_DURATION: 30,
  DEFAULT_DELAY_DAYS: 3
};

// ==================== API CONFIGURATION ====================
export const API_CONFIG = {
  CLAUDE_MODEL: 'claude-sonnet-4-20250514',
  MAX_TOKENS: 2000,
  API_VERSION: '2023-06-01',
  COST_PER_GENERATION: 0.003, // in USD
  FREE_CREDITS: 5.00 // Anthropic's free tier
};

// ==================== STORAGE KEYS ====================
export const STORAGE_KEYS = {
  PROSPECTS: 'seq_prospects',
  SEQUENCES: 'seq_sequences',
  ANALYTICS: 'seq_analytics',
  ACTIVITIES: 'seq_activities',
  FOLLOW_UPS: 'seq_followups',
  CALLS: 'seq_calls',
  DEALS: 'seq_deals',
  EMAIL_TEMPLATES: 'seq_email_templates',
  DO_NOT_CONTACT: 'seq_dnc',
  API_KEY: 'seq_anthropic_api_key'
};

// ==================== LIMITS ====================
export const LIMITS = {
  MAX_ACTIVITIES: 100,
  MAX_PROSPECTS_FREE: 100,
  MAX_SEQUENCES_FREE: 10,
  LOCALSTORAGE_MAX_MB: 5,
  NOTIFICATION_DURATION_MS: 4000
};

// ==================== DELIVERABILITY ====================
export const DELIVERABILITY = {
  SPAM_WORDS: ['free', 'guaranteed', 'winner', 'cash', 'urgent', 'act now', 'limited time'],
  MAX_EXCLAMATIONS: 2,
  MAX_LINKS: 3,
  MAX_EMAIL_LENGTH: 1000,
  MIN_SCORE_GOOD: 80,
  MIN_SCORE_OK: 60
};

// ==================== DEAL STAGES ====================
export const DEAL_STAGES = {
  NEW: 'new',
  CONTACTED: 'contacted',
  QUALIFIED: 'qualified',
  PROPOSAL: 'proposal',
  NEGOTIATION: 'negotiation',
  CLOSED_WON: 'closed_won',
  CLOSED_LOST: 'closed_lost'
};

export const STAGE_WEIGHTS = {
  [DEAL_STAGES.NEW]: 0,
  [DEAL_STAGES.CONTACTED]: 0,
  [DEAL_STAGES.QUALIFIED]: 0.30,
  [DEAL_STAGES.PROPOSAL]: 0.50,
  [DEAL_STAGES.NEGOTIATION]: 0.80,
  [DEAL_STAGES.CLOSED_WON]: 1,
  [DEAL_STAGES.CLOSED_LOST]: 0
};

// ==================== CALL OUTCOMES ====================
export const CALL_OUTCOMES = {
  ANSWERED: 'answered',
  NO_ANSWER: 'no_answer',
  VOICEMAIL: 'voicemail',
  NOT_INTERESTED: 'not_interested',
  INTERESTED: 'interested',
  MEETING_BOOKED: 'meeting_booked'
};

// ==================== FOLLOW-UP TYPES ====================
export const FOLLOW_UP_TYPES = {
  EMAIL: 'email',
  CALL: 'call',
  LINKEDIN: 'linkedin',
  TASK: 'task'
};

export const FOLLOW_UP_DELAYS = {
  VOICEMAIL: 2, // days
  INTERESTED: 1, // days
  DEFAULT: 3 // days
};

// ==================== PRIORITIES ====================
export const PRIORITIES = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low'
};

// ==================== EMAIL TEMPLATE CATEGORIES ====================
export const TEMPLATE_CATEGORIES = {
  COLD_OUTREACH: 'cold_outreach',
  FOLLOW_UP: 'follow_up',
  MEETING_REQUEST: 'meeting_request',
  BREAKUP: 'breakup',
  VALUE_PROP: 'value_prop'
};

// ==================== PERSONALIZATION VARIABLES ====================
export const PERSONALIZATION_VARS = [
  '{{FirstName}}',
  '{{LastName}}',
  '{{Company}}',
  '{{Role}}',
  '{{Industry}}'
];

// ==================== COMPLIANCE ====================
export const COMPLIANCE = {
  CAN_SPAM_FINE: 46517, // USD per violation
  GDPR_RESPONSE_DAYS: 10, // business days
  DNC_REASONS: {
    UNSUBSCRIBED: 'unsubscribed',
    NOT_INTERESTED: 'not_interested',
    BOUNCED: 'bounced',
    COMPLAINED: 'complained',
    MANUAL: 'manual'
  }
};

// ==================== FEATURE FLAGS ====================
export const FEATURES = {
  AI_GENERATION: true,
  EMAIL_TEMPLATES: true,
  CALL_LOGGING: true,
  DEAL_PIPELINE: true,
  FOLLOW_UP_SYSTEM: true,
  DNC_LIST: true,
  ANALYTICS: true,
  A_B_TESTING: false, // Pro feature
  TEAM_COLLABORATION: false, // Pro feature
  API_ACCESS: false // Enterprise feature
};

// ==================== UI CONSTANTS ====================
export const UI = {
  MODAL_Z_INDEX: 50,
  NOTIFICATION_Z_INDEX: 100,
  HEADER_HEIGHT: 64,
  SIDEBAR_WIDTH: 256
};

// ==================== VALIDATION ====================
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[\d\s\-\+\(\)]+$/,
  MIN_PASSWORD_LENGTH: 8,
  MAX_NAME_LENGTH: 100,
  MAX_COMPANY_LENGTH: 100,
  MAX_EMAIL_LENGTH: 255
};

// ==================== COLORS (for Tailwind) ====================
export const COLORS = {
  PRIMARY: 'blue',
  SUCCESS: 'green',
  WARNING: 'yellow',
  DANGER: 'red',
  INFO: 'cyan',
  PURPLE: 'purple'
};

// ==================== EXPORT ALL ====================
export default {
  SCORE_THRESHOLDS,
  SCORE_BONUSES,
  SEQUENCE_DEFAULTS,
  API_CONFIG,
  STORAGE_KEYS,
  LIMITS,
  DELIVERABILITY,
  DEAL_STAGES,
  STAGE_WEIGHTS,
  CALL_OUTCOMES,
  FOLLOW_UP_TYPES,
  FOLLOW_UP_DELAYS,
  PRIORITIES,
  TEMPLATE_CATEGORIES,
  PERSONALIZATION_VARS,
  COMPLIANCE,
  FEATURES,
  UI,
  VALIDATION,
  COLORS
};
