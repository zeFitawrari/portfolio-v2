import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GitHubIcon, LinkedInIcon, XIcon } from '@/components/ui/BrandIcons';
import { profile } from '@/data/profile';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  botcheck: boolean;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error' | 'mailto';

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: false,
};

function renderSocialIcon(icon: 'linkedin' | 'github' | 'x') {
  switch (icon) {
    case 'linkedin':
      return <LinkedInIcon className="h-4 w-4" />;
    case 'github':
      return <GitHubIcon className="h-4 w-4" />;
    case 'x':
      return <XIcon className="h-4 w-4" />;
  }
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim() || '';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 2) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (values.botcheck) return;
    if (!validate()) return;

    if (!web3formsKey) {
      const subject = encodeURIComponent(values.subject.trim());
      const body = encodeURIComponent(
        `Hi Melese,\n\n${values.message.trim()}\n\nFrom: ${values.name.trim()} (${values.email.trim()})`
      );
      setStatus('mailto');
      setFeedback('Opening your email client with your message pre-filled.');
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          botcheck: '',
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send message right now.');
      }

      setStatus('success');
      setFeedback('Thanks for reaching out. Your message has been sent.');
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please email me directly instead.'
      );
    }
  };

  const inputClasses =
    'mt-1.5 block w-full rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/75 focus:border-[var(--color-accent-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-text)]/40 transition-colors';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--color-border)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Let's build something together"
            subtitle="Have a project, internship, or role in mind? Reach out directly or send a message below."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 space-y-4">
            <Card className="p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent-text)] border border-[var(--color-accent-border)]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1 inline-flex min-h-11 items-center break-all text-sm sm:text-base font-semibold text-[var(--color-text)] hover:text-[var(--color-accent-text)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3.5 text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-accent-text)] hover:text-[var(--color-accent-text)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[var(--color-border)] pt-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent-text)] border border-[var(--color-accent-border)]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
                    Phone
                  </p>
                  <a
                    href={profile.phoneHref}
                    className="mt-1 inline-flex min-h-11 items-center text-sm sm:text-base font-semibold text-[var(--color-text)] hover:text-[var(--color-accent-text)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[var(--color-border)] pt-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent-text)] border border-[var(--color-accent-border)]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
                    Location
                  </p>
                  <p className="mt-2 text-sm sm:text-base font-semibold text-[var(--color-text)]">
                    {profile.location}
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--color-border)] pt-5">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
                  Profiles
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-accent-text)] hover:text-[var(--color-accent-text)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
                    >
                      {renderSocialIcon(social.icon)}
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <Card className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Web3Forms honeypot spam trap */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  checked={values.botcheck}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, botcheck: e.target.checked }))
                  }
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[var(--color-text)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, name: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className={inputClasses}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs font-medium text-rose-500"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[var(--color-text)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, email: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className={inputClasses}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs font-medium text-rose-500"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[var(--color-text)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Project inquiry or role"
                    className={inputClasses}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 text-xs font-medium text-rose-500"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[var(--color-text)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, message: e.target.value }))
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell me about your project or opportunity..."
                    className={inputClasses}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs font-medium text-rose-500"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        {web3formsKey ? 'Send Message' : 'Open in Email App'}
                      </>
                    )}
                  </Button>

                  {!web3formsKey && (
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Uses your default email client until Web3Forms is configured.
                    </p>
                  )}
                </div>

                <div aria-live="polite" className="min-h-5">
                  {status === 'success' && (
                    <p className="inline-flex items-center gap-2 text-sm font-medium text-emerald-500">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {feedback}
                    </p>
                  )}
                  {status === 'mailto' && (
                    <p className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent-text)]">
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {feedback}
                    </p>
                  )}
                  {status === 'error' && (
                    <p className="inline-flex items-center gap-2 text-sm font-medium text-rose-500">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {feedback}
                    </p>
                  )}
                </div>
              </form>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
