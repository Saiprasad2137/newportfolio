import { useState, useEffect, useRef } from 'react';
import { Send, CheckCircle2, Loader2, AlertCircle, Copy, Check, Mail } from 'lucide-react';
import { developerInfo } from '../../data/developerInfo';
import { validateContactForm, type ContactValidationErrors } from '../../utils/validation';
import { checkRateLimit, recordRateLimitAttempt } from '../../utils/rateLimiter';
import { logger } from '../../utils/logger';

const DRAFT_STORAGE_KEY = 'portfolio_contact_draft_v1';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });

  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error' | 'fallback'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const mountedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const buildMailtoLink = (clean: { name: string; email: string; subject: string; message: string }) => {
    const body = `Name: ${clean.name}\nReply-To: ${clean.email}\n\n${clean.message}`;
    return `mailto:${developerInfo.email}?subject=${encodeURIComponent(clean.subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyFallback = async () => {
    const validation = validateContactForm(formData);
    const { name, email, subject, message } = validation.sanitized;
    const text = `To: ${developerInfo.email}\nSubject: ${subject}\nFrom: ${name} <${email}>\n\n${message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPayload(true);
      setTimeout(() => setCopiedPayload(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setMailtoHref(null);

    if (Date.now() - mountedAtRef.current < 1500 && !import.meta.env.VITEST) {
      setStatusMessage({
        type: 'error',
        text: 'Please take a moment to review your message before submitting.',
      });
      return;
    }

    const validation = validateContactForm(formData);
    if (validation.isBotTrapTriggered) {
      logger.warn('ContactForm', 'Honeypot trap triggered');
      setStatusMessage({
        type: 'success',
        text: 'Thank you. Your submission has been recorded.',
      });
      return;
    }

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});

    const rate = checkRateLimit();
    if (!rate.allowed) {
      setStatusMessage({
        type: 'error',
        text: `Rate limit reached. Please wait ${rate.retryAfterSeconds}s before sending another message.`,
      });
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
    const fallbackMailto = buildMailtoLink(validation.sanitized);

    if (!endpoint) {
      recordRateLimitAttempt();
      setMailtoHref(fallbackMailto);
      setStatusMessage({
        type: 'fallback',
        text: 'Inputs validated & sanitized. Use the direct email button below to send via your mail client, or copy the message directly.',
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(validation.sanitized),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with HTTP ${response.status}`);
      }

      recordRateLimitAttempt();
      setStatusMessage({
        type: 'success',
        text: 'Message delivered. Sai Prasad will respond within 24 hours.',
      });
      setFormData({ name: '', email: '', subject: '', message: '', website: '' });
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch (err) {
      logger.error('ContactForm', 'Endpoint submission failed', {
        error: err instanceof Error ? err.message : 'Unknown error',
      });
      setMailtoHref(fallbackMailto);
      setStatusMessage({
        type: 'error',
        text: 'Direct delivery service is temporarily unavailable. You can send directly via your email client below.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>

      {statusMessage && (
        <div
          role={statusMessage.type === 'error' ? 'alert' : 'status'}
          className={`p-4 rounded-xl border text-xs sm:text-sm space-y-3 ${
            statusMessage.type === 'success'
              ? 'bg-[#3F624D]/10 border-[#3F624D]/35 text-[#2F4E3C]'
              : statusMessage.type === 'fallback'
              ? 'bg-[#EDE4D5] border-[#C6B59E] text-[#221D18]'
              : 'bg-[#9E3B33]/10 border-[#9E3B33]/35 text-[#7D2B24]'
          }`}
        >
          <div className="flex items-start gap-2">
            {statusMessage.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#3F624D]" />
            )}
            <span>{statusMessage.text}</span>
          </div>

          {mailtoHref && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B4532A] hover:bg-[#9A431F] text-[#FBF8F3] text-xs font-medium transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Open in Email Client
              </a>
              <button
                type="button"
                onClick={handleCopyFallback}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C6B59E] bg-[#FBF8F3] hover:bg-[#E5D9C6] text-[#221D18] text-xs font-medium transition-colors"
              >
                {copiedPayload ? <Check className="w-3.5 h-3.5 text-[#3F624D]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedPayload ? 'Copied' : 'Copy Message'}
              </button>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-xs font-medium text-[#221D18]">
            Your Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EFE6] border border-[#DDD1C0] text-[#221D18] placeholder-[#7E7266] text-sm focus:outline-none focus:border-[#B4532A] transition-colors"
          />
          {errors.name && (
            <p id="contact-name-error" className="text-xs text-[#9E3B33]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-xs font-medium text-[#221D18]">
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EFE6] border border-[#DDD1C0] text-[#221D18] placeholder-[#7E7266] text-sm focus:outline-none focus:border-[#B4532A] transition-colors"
          />
          {errors.email && (
            <p id="contact-email-error" className="text-xs text-[#9E3B33]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-subject" className="text-xs font-medium text-[#221D18]">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EFE6] border border-[#DDD1C0] text-[#221D18] placeholder-[#7E7266] text-sm focus:outline-none focus:border-[#B4532A] transition-colors"
        />
        {errors.subject && (
          <p id="contact-subject-error" className="text-xs text-[#9E3B33]">
            {errors.subject}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="text-xs font-medium text-[#221D18]">
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EFE6] border border-[#DDD1C0] text-[#221D18] placeholder-[#7E7266] text-sm focus:outline-none focus:border-[#B4532A] transition-colors resize-none"
        />
        {errors.message && (
          <p id="contact-message-error" className="text-xs text-[#9E3B33]">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-6 rounded-xl bg-[#B4532A] hover:bg-[#9A431F] text-[#FBF8F3] font-medium text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
