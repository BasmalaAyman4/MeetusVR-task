// API Configuration
export const API_BASE_URL = 'https://api-yeshtery.dev.meetusvr.com/v1/yeshtery';
export const API_ENDPOINTS = {
  TOKEN: '/token',
  USER_INFO: '/me',
} as const;

// Authentication
export const AUTH_COOKIE_NAME = 'auth-token';
export const AUTH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days in seconds

// Routes
export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  LOGIN: '/',
} as const;

// UI Constants
export const FORM_VALIDATION = {
  EMAIL_REQUIRED: 'Email is required',
  PASSWORD_REQUIRED: 'Password is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  MIN_PASSWORD_LENGTH: 6,
} as const;

// Animation durations (for Framer Motion)
export const ANIMATION_DURATION = {
  FAST: 0.2,
  NORMAL: 0.3,
  SLOW: 0.5,
} as const;