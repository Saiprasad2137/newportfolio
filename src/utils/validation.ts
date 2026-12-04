export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  sanitized: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
  errors: ContactValidationErrors;
  isBotTrapTriggered: boolean;
}

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

function stripControlChars(input: string): string {
  let out = '';
  for (const ch of input) {
    const code = ch.charCodeAt(0);
    // Allow printable ASCII/Unicode plus tab (9), newline (10), carriage return (13)
    if (code >= 32 && code !== 127) {
      out += ch;
    } else if (code === 9 || code === 10 || code === 13) {
      out += ch;
    }
  }
  return out;
}

/**
 * Strips HTML tags, null bytes, and unsafe control characters while preserving newlines/tabs.
 */
export function sanitizeText(value: string, maxLength = 2000): string {
  return stripControlChars(value)
    .replace(/<[^>]*>?/gm, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates and sanitizes contact form payloads before submission or mailto fallback.
 */
export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const isBotTrapTriggered = Boolean(input.website && input.website.trim().length > 0);

  const name = sanitizeText(input.name, 100);
  const email = sanitizeText(input.email, 160).toLowerCase();
  const subject = sanitizeText(input.subject || 'Portfolio Inquiry', 140);
  const message = sanitizeText(input.message, 2500);

  const errors: ContactValidationErrors = {};

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length > 140) {
    errors.subject = 'Subject must be 140 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please include a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0 && !isBotTrapTriggered,
    sanitized: { name, email, subject, message },
    errors,
    isBotTrapTriggered,
  };
}
