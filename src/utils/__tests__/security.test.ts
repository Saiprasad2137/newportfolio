import { describe, it, expect } from 'vitest';
import { sanitizeText, validateContactForm } from '../validation';
import { checkRateLimit, recordRateLimitAttempt } from '../rateLimiter';

describe('sanitizeText & validateContactForm', () => {
  it('strips HTML tags and unsafe control characters', () => {
    const cleaned = sanitizeText('  <script>alert(1)</script>Hello\x00 World!  ');
    expect(cleaned).toBe('alert(1)Hello World!');
  });

  it('rejects invalid email and short fields with actionable errors', () => {
    const result = validateContactForm({
      name: 'A',
      email: 'not-an-email',
      subject: '',
      message: 'Hi',
    });

    expect(result.valid).toBe(false);
    expect(result.errors.name).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.message).toBeDefined();
  });

  it('flags honeypot submissions as bot-trapped', () => {
    const result = validateContactForm({
      name: 'Jane Doe',
      email: 'jane@example.com',
      subject: 'Hello',
      message: 'This is a valid test message.',
      website: 'https://spam.example',
    });

    expect(result.isBotTrapTriggered).toBe(true);
    expect(result.valid).toBe(false);
  });

  it('accepts and normalizes valid contact submissions', () => {
    const result = validateContactForm({
      name: '  Alex Rivera ',
      email: 'ALEX@EXAMPLE.COM ',
      subject: 'Engineering Role',
      message: 'Interested in discussing full-stack software engineering roles.',
    });

    expect(result.valid).toBe(true);
    expect(result.sanitized.email).toBe('alex@example.com');
    expect(result.sanitized.name).toBe('Alex Rivera');
  });
});

describe('checkRateLimit', () => {
  it('allows up to maxAttempts within window and blocks subsequent attempts', () => {
    const key = 'test_rate_limit_key';
    const baseTime = 1_700_000_000_000;

    expect(checkRateLimit(key, 2, 60_000, baseTime).allowed).toBe(true);
    recordRateLimitAttempt(key, 60_000, baseTime);
    recordRateLimitAttempt(key, 60_000, baseTime + 1000);

    const blocked = checkRateLimit(key, 2, 60_000, baseTime + 2000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    const afterWindow = checkRateLimit(key, 2, 60_000, baseTime + 65_000);
    expect(afterWindow.allowed).toBe(true);
  });
});
