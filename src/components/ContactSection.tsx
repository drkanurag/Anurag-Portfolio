import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { ContactSubmissionError, copyToClipboard, sendContactMessage } from '../lib/contact';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './BrandIcons';

interface ContactSectionProps {
  onOpenResumeModal: () => void;
}

const MAX_NAME = 100;
const MAX_EMAIL = 160;
const MAX_MESSAGE = 2500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResumeModal }) => {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [copyFailed, setCopyFailed] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'AI / Data Science Internship or Role',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [errorMessage, setErrorMessage] = useState<string>('');

  const inFlightRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const scheduleClearCopy = () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(null);
      setCopyFailed(null);
    }, 3000);
  };

  const handleCopy = async (email: string) => {
    setCopyFailed(null);
    const ok = await copyToClipboard(email);
    if (ok) {
      setCopiedEmail(email);
    } else {
      setCopyFailed(email);
    }
    scheduleClearCopy();
  };

  const validateFields = (name: string, email: string, message: string): FieldErrors => {
    const errors: FieldErrors = {};
    if (!name) errors.name = 'Please enter your name.';
    else if (name.length > MAX_NAME) errors.name = `Name must be at most ${MAX_NAME} characters.`;

    if (!email) errors.email = 'Please enter your email address.';
    else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';
    else if (email.length > MAX_EMAIL)
      errors.email = `Email must be at most ${MAX_EMAIL} characters.`;

    if (!message) errors.message = 'Please enter a message.';
    else if (message.length > MAX_MESSAGE)
      errors.message = `Message must be at most ${MAX_MESSAGE} characters.`;

    return errors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (inFlightRef.current || submitStatus === 'submitting') return;

    const form = event.currentTarget;
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    const errors = validateFields(name, email, message);
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setSubmitStatus('error');
      setErrorMessage('Please correct the highlighted fields and try again.');
      if (!form.checkValidity()) {
        form.reportValidity();
      }
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (honeypot) {
      setSubmitStatus('success');
      return;
    }

    inFlightRef.current = true;
    const controller = new AbortController();
    abortRef.current = controller;
    setSubmitStatus('submitting');
    setErrorMessage('');

    try {
      await sendContactMessage(
        PROFILE_DATA.contacts.formspreeEndpoint,
        {
          name,
          email,
          subject: formState.subject,
          message,
          _gotcha: honeypot,
        },
        { timeoutMs: 10000, signal: controller.signal }
      );
      setSubmitStatus('success');
      setFieldErrors({});
      setFormState({
        name: '',
        email: '',
        subject: 'AI / Data Science Internship or Role',
        message: '',
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setSubmitStatus('error');
      if (err instanceof ContactSubmissionError) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage(
          'Unable to send right now. Your message has been preserved below — please try again or email directly.'
        );
      }
    } finally {
      inFlightRef.current = false;
      abortRef.current = null;
    }
  };

  const isSubmitting = submitStatus === 'submitting';

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 border-t border-border-glass"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-container mb-1">
            Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary mb-3">
            Get in Touch
          </h2>
          <p className="text-sm text-text-muted leading-relaxed mb-6">
            {PROFILE_DATA.availability}
          </p>

          <div className="card-surface rounded-2xl p-5 space-y-3 mb-6 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-text-muted shrink-0">Personal Email</span>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE_DATA.contacts.personalEmail)}
                className="inline-flex items-center gap-1.5 font-medium text-primary-container hover:underline truncate"
              >
                <span className="truncate">{PROFILE_DATA.contacts.personalEmail}</span>
                {copiedEmail === PROFILE_DATA.contacts.personalEmail ? (
                  <Check className="w-3.5 h-3.5 text-accent-success shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" />
                )}
              </button>
            </div>
            {copyFailed === PROFILE_DATA.contacts.personalEmail && (
              <p className="text-[11px] text-accent-warning" role="alert">
                Clipboard unavailable — please select and copy the email manually.
              </p>
            )}

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-border-glass/60">
              <span className="text-text-muted shrink-0">Academic Email</span>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE_DATA.contacts.academicEmail)}
                className="inline-flex items-center gap-1.5 font-medium text-accent-secondary hover:underline truncate"
              >
                <span className="truncate">{PROFILE_DATA.contacts.academicEmail}</span>
                {copiedEmail === PROFILE_DATA.contacts.academicEmail ? (
                  <Check className="w-3.5 h-3.5 text-accent-success shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" />
                )}
              </button>
            </div>
            {copyFailed === PROFILE_DATA.contacts.academicEmail && (
              <p className="text-[11px] text-accent-warning" role="alert">
                Clipboard unavailable — please select and copy the email manually.
              </p>
            )}

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-border-glass/60">
              <span className="text-text-muted shrink-0">Location</span>
              <span className="inline-flex items-center gap-1 text-text-primary font-medium text-right">
                <MapPin className="w-3.5 h-3.5 text-primary-container shrink-0" />
                {PROFILE_DATA.location}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE_DATA.contacts.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-10 h-10 rounded-lg bg-surface-card border border-border-glass flex items-center justify-center text-text-muted hover:text-primary-container hover:border-primary-container transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE_DATA.contacts.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-10 h-10 rounded-lg bg-surface-card border border-border-glass flex items-center justify-center text-text-muted hover:text-primary-container hover:border-primary-container transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE_DATA.contacts.personalEmail}`}
              aria-label="Send direct email"
              className="w-10 h-10 rounded-lg bg-surface-card border border-border-glass flex items-center justify-center text-text-muted hover:text-primary-container hover:border-primary-container transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onOpenResumeModal}
              className="h-10 px-3.5 rounded-lg bg-surface-card border border-border-glass inline-flex items-center gap-1.5 text-xs font-medium text-text-primary hover:border-primary-container hover:text-primary-container transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-primary-container" />
              <span>View Résumé</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="card-surface rounded-2xl p-6 sm:p-8 shadow-card">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_field">Leave blank</label>
                <input
                  id="website_field"
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact_name"
                    className="block text-xs font-medium text-text-primary mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact_name"
                    required
                    disabled={isSubmitting}
                    type="text"
                    maxLength={MAX_NAME}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact_name_error' : undefined}
                    value={formState.name}
                    onChange={(e) => {
                      setFormState({ ...formState, name: e.target.value });
                      if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: undefined });
                    }}
                    placeholder="Jane Doe"
                    className="w-full rounded-lg bg-surface-base border border-border-glass px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-primary-container outline-none disabled:opacity-60"
                  />
                  {fieldErrors.name && (
                    <p id="contact_name_error" role="alert" className="text-[11px] text-error mt-1">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact_email"
                    className="block text-xs font-medium text-text-primary mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact_email"
                    required
                    disabled={isSubmitting}
                    type="email"
                    maxLength={MAX_EMAIL}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact_email_error' : undefined}
                    value={formState.email}
                    onChange={(e) => {
                      setFormState({ ...formState, email: e.target.value });
                      if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: undefined });
                    }}
                    placeholder="name@company.com"
                    className="w-full rounded-lg bg-surface-base border border-border-glass px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-primary-container outline-none disabled:opacity-60"
                  />
                  {fieldErrors.email && (
                    <p id="contact_email_error" role="alert" className="text-[11px] text-error mt-1">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact_subject"
                  className="block text-xs font-medium text-text-primary mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="contact_subject"
                  disabled={isSubmitting}
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full rounded-lg bg-surface-base border border-border-glass px-3.5 py-2.5 text-sm text-text-primary focus:border-primary-container outline-none disabled:opacity-60"
                >
                  <option>AI / Data Science Internship or Role</option>
                  <option>Data Engineering &amp; Backend Opportunities</option>
                  <option>Project Collaboration or Consulting</option>
                  <option>Research Discussion</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="contact_message"
                    className="block text-xs font-medium text-text-primary"
                  >
                    Message
                  </label>
                  <span className="text-[11px] text-text-muted">
                    {formState.message.length}/{MAX_MESSAGE}
                  </span>
                </div>
                <textarea
                  id="contact_message"
                  required
                  disabled={isSubmitting}
                  rows={4}
                  maxLength={MAX_MESSAGE}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'contact_message_error' : undefined}
                  value={formState.message}
                  onChange={(e) => {
                    setFormState({ ...formState, message: e.target.value });
                    if (fieldErrors.message)
                      setFieldErrors({ ...fieldErrors, message: undefined });
                  }}
                  placeholder="Share role details, project scope, or a quick hello..."
                  className="w-full rounded-lg bg-surface-base border border-border-glass px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-primary-container outline-none resize-y disabled:opacity-60"
                />
                {fieldErrors.message && (
                  <p
                    id="contact_message_error"
                    role="alert"
                    className="text-[11px] text-error mt-1"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {submitStatus === 'success' && (
                <div
                  role="status"
                  className="p-3.5 rounded-lg bg-accent-success/10 border border-accent-success/40 text-accent-success text-xs font-medium"
                >
                  Thank you — your message has been sent. I will get back to you shortly.
                </div>
              )}

              {submitStatus === 'error' && errorMessage && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-accent-warning/10 border border-accent-warning/40 text-text-primary text-xs space-y-2"
                >
                  <p>{errorMessage}</p>
                  <a
                    href={`mailto:${PROFILE_DATA.contacts.personalEmail}?subject=${encodeURIComponent(formState.subject)}&body=${encodeURIComponent(formState.message)}`}
                    className="inline-flex items-center gap-1 font-semibold text-primary-container hover:underline"
                  >
                    <span>Send via your email client</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <p className="text-[11px] text-text-muted">
                  Messages are processed via Formspree solely to reply to your inquiry.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-accent text-sm font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
