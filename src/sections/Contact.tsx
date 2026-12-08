import { useRef, useState, type FormEvent } from 'react'
import {
  AlertTriangle,
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Info,
  Mail,
  Send,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import {
  CONTACT_CHANNELS,
  CONTACT_CONFIG,
  buildMailtoDraftUrl,
  type MailtoDraftPayload,
} from '../data/contact'

type FormErrors = Partial<Record<keyof MailtoDraftPayload, string>>

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'mailto_ready'; mailtoHref: string; formattedDraft: string }
  | { status: 'submitted' }
  | { status: 'error'; message: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function validateField(
  field: keyof MailtoDraftPayload,
  value: string,
): string | undefined {
  const trimmed = value.trim()

  switch (field) {
    case 'fullName':
      if (!trimmed) return 'Please enter your full name.'
      if (trimmed.length < 2) {
        return 'Full name must be at least 2 characters.'
      }
      return undefined
    case 'email':
      if (!trimmed) return 'Please enter your email address.'
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Please enter a valid email address.'
      }
      return undefined
    case 'subject':
      if (!trimmed) return 'Please enter a subject for your inquiry.'
      if (trimmed.length < 3) {
        return 'Subject must be at least 3 characters.'
      }
      return undefined
    case 'message':
      if (!trimmed) return 'Please enter a short message about your project.'
      if (trimmed.length < 10) {
        return 'Please share a bit more detail (at least 10 characters).'
      }
      return undefined
  }
}

function validateAllFields(values: MailtoDraftPayload): FormErrors {
  const errors: FormErrors = {}
  ;(Object.keys(values) as Array<keyof MailtoDraftPayload>).forEach((key) => {
    const error = validateField(key, values[key])
    if (error) {
      errors[key] = error
    }
  })
  return errors
}

export function Contact() {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const enterEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

  const [values, setValues] = useState<MailtoDraftPayload>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  })
  const [touched, setTouched] = useState<
    Partial<Record<keyof MailtoDraftPayload, boolean>>
  >({})
  const [errors, setErrors] = useState<FormErrors>({})
  const [submissionState, setSubmissionState] = useState<SubmissionState>({
    status: 'idle',
  })
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedDraft, setCopiedDraft] = useState(false)

  const nameInputRef = useRef<HTMLInputElement>(null)
  const emailInputRef = useRef<HTMLInputElement>(null)
  const subjectInputRef = useRef<HTMLInputElement>(null)
  const messageInputRef = useRef<HTMLTextAreaElement>(null)

  const handleFieldChange = (
    field: keyof MailtoDraftPayload,
    nextValue: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }))
    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, nextValue),
      }))
    }
    if (submissionState.status !== 'idle') {
      setSubmissionState({ status: 'idle' })
    }
  }

  const handleFieldBlur = (field: keyof MailtoDraftPayload) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, values[field]),
    }))
  }

  const copyTextSafely = async (
    text: string,
    setFlag: (value: boolean) => void,
  ) => {
    try {
      await navigator.clipboard.writeText(text)
      setFlag(true)
      window.setTimeout(() => setFlag(false), 2400)
    } catch {
      setFlag(false)
    }
  }

  const focusFirstError = (validationErrors: FormErrors) => {
    if (validationErrors.fullName) {
      nameInputRef.current?.focus()
    } else if (validationErrors.email) {
      emailInputRef.current?.focus()
    } else if (validationErrors.subject) {
      subjectInputRef.current?.focus()
    } else if (validationErrors.message) {
      messageInputRef.current?.focus()
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validateAllFields(values)
    setTouched({
      fullName: true,
      email: true,
      subject: true,
      message: true,
    })
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      focusFirstError(validationErrors)
      return
    }

    const endpoint = CONTACT_CONFIG.formEndpoint

    if (!endpoint) {
      const formattedDraft = [
        `To: ${CONTACT_CONFIG.email}`,
        `Subject: ${values.subject.trim()}`,
        `From: ${values.fullName.trim()} <${values.email.trim()}>`,
        '',
        values.message.trim(),
      ].join('\n')

      setSubmissionState({
        status: 'mailto_ready',
        mailtoHref: buildMailtoDraftUrl(values),
        formattedDraft,
      })
      return
    }

    setSubmissionState({ status: 'submitting' })
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.fullName.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      setSubmissionState({ status: 'submitted' })
      setValues({ fullName: '', email: '', subject: '', message: '' })
      setTouched({})
      setErrors({})
    } catch {
      setSubmissionState({
        status: 'error',
        message:
          'Unable to reach the configured submission endpoint right now. You can send an email directly to ozairsheikh8542@gmail.com or schedule a call via Calendly.',
      })
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-16 overflow-x-clip border-t border-border-subtle bg-bg-secondary/45 py-20 sm:scroll-mt-[4.5rem] sm:py-24 lg:py-28"
    >
      <div className="container-shell">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.46, ease: enterEase }}
          className="max-w-2xl"
        >
          <div className="mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent-primary" />
            <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
              LET&apos;S CONNECT
            </span>
          </div>

          <h2
            id="contact-heading"
            className="font-display text-[1.875rem] font-semibold leading-[1.14] tracking-[-0.025em] text-text-primary sm:text-[2.35rem] lg:text-[2.65rem]"
          >
            Have a Project in Mind? Let&apos;s Build Something Intelligent.
          </h2>

          <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.7] text-text-secondary sm:text-[17px]">
            Whether you&apos;re exploring AI automation, intelligent agents or
            connected business systems, I&apos;d be glad to discuss your
            requirements and explore how we can approach the problem.
          </p>
        </motion.div>

        {/* Two-Column Contact Channels & Accessible Form */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Verified Contact Cards */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.46, ease: enterEase }}
            className="space-y-4 lg:col-span-5"
          >
            {CONTACT_CHANNELS.map((channel) => {
              const renderIcon = () => {
                if (channel.id === 'email') {
                  return <Mail className="h-5 w-5" aria-hidden="true" />
                }
                if (channel.id === 'linkedin') {
                  return <LinkedInIcon className="h-5 w-5" />
                }
                return <Calendar className="h-5 w-5" aria-hidden="true" />
              }

              return (
                <article
                  key={channel.id}
                  className="group rounded-xl border border-border-subtle bg-bg-card p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/45 hover:shadow-[var(--glow-accent)]"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent-text transition-colors duration-200 group-hover:border-accent-primary/40">
                      {renderIcon()}
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                        {channel.label}
                      </span>
                      <p className="mt-1 break-all font-medium text-sm text-text-primary sm:break-words">
                        {channel.value}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-[13px]">
                        {channel.description}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <a
                          href={channel.href}
                          target={channel.isExternal ? '_blank' : undefined}
                          rel={
                            channel.isExternal
                              ? 'noopener noreferrer'
                              : undefined
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-accent-cta px-4 py-2 text-xs font-semibold text-accent-primary-ink shadow-xs transition-all duration-200 hover:bg-accent-cta-hover hover:text-accent-primary-ink"
                        >
                          <span>{channel.actionLabel}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                        </a>

                        {channel.id === 'email' && (
                          <button
                            type="button"
                            onClick={() =>
                              void copyTextSafely(
                                CONTACT_CONFIG.email,
                                setCopiedEmail,
                              )
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-strong bg-bg-elevated px-3.5 py-2 text-xs font-medium text-text-primary transition-colors duration-150 hover:border-accent-primary/50 hover:text-accent-text"
                          >
                            {copiedEmail ? (
                              <>
                                <Check
                                  className="h-3.5 w-3.5 text-accent-text"
                                  aria-hidden="true"
                                />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy
                                  className="h-3.5 w-3.5 text-accent-text"
                                  aria-hidden="true"
                                />
                                <span>Copy Email</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}

            {/* Secondary Verified GitHub Reference Card */}
            <article className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-bg-card p-4 shadow-xs">
              <div className="flex min-w-0 items-center gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent-text">
                  <GitHubIcon className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <span className="block font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                    GitHub Profile
                  </span>
                  <span className="block truncate text-xs font-medium text-text-primary sm:text-sm">
                    {CONTACT_CONFIG.githubHandle}
                  </span>
                </div>
              </div>

              <a
                href={CONTACT_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border-strong bg-bg-elevated px-3.5 py-1.5 text-xs font-medium text-text-primary transition-colors duration-150 hover:border-accent-primary/50 hover:text-accent-text"
              >
                <span>Open GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </article>
          </motion.div>

          {/* Right Column: Accessible Inquiry Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.46,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: enterEase,
            }}
            className="rounded-2xl border border-border-subtle bg-bg-card p-5 shadow-[var(--shadow-card)] sm:p-7 lg:col-span-7"
          >
            <div className="border-b border-border-subtle pb-4">
              <h3 className="font-display text-lg font-semibold text-text-primary sm:text-xl">
                Send an Inquiry
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
                {CONTACT_CONFIG.formEndpoint
                  ? 'Fill in your project details below to send a message directly.'
                  : `Fill in your details to validate your inquiry and generate a pre-filled email draft directly to ${CONTACT_CONFIG.email}.`}
              </p>
            </div>

            <form
              noValidate
              onSubmit={(event) => void handleSubmit(event)}
              className="mt-5 space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-text-primary sm:text-sm"
                  >
                    Full Name <span className="text-accent-text">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={(event) =>
                      handleFieldChange('fullName', event.target.value)
                    }
                    onBlur={() => handleFieldBlur('fullName')}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'contact-name-error' : undefined
                    }
                    placeholder="Your name"
                    className={`w-full rounded-lg border bg-bg-primary/70 px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/75 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary/35 ${
                      errors.fullName
                        ? 'border-accent-primary'
                        : 'border-border-subtle hover:border-border-strong focus:border-accent-primary'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-accent-text"
                    >
                      <AlertTriangle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-text-primary sm:text-sm"
                  >
                    Email Address <span className="text-accent-text">*</span>
                  </label>
                  <input
                    ref={emailInputRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(event) =>
                      handleFieldChange('email', event.target.value)
                    }
                    onBlur={() => handleFieldBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    placeholder="you@example.com"
                    className={`w-full rounded-lg border bg-bg-primary/70 px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/75 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary/35 ${
                      errors.email
                        ? 'border-accent-primary'
                        : 'border-border-subtle hover:border-border-strong focus:border-accent-primary'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-accent-text"
                    >
                      <AlertTriangle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-text-primary sm:text-sm"
                >
                  Subject <span className="text-accent-text">*</span>
                </label>
                <input
                  ref={subjectInputRef}
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(event) =>
                    handleFieldChange('subject', event.target.value)
                  }
                  onBlur={() => handleFieldBlur('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  placeholder="Workflow automation, AI agent prototype, or collaboration"
                  className={`w-full rounded-lg border bg-bg-primary/70 px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/75 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary/35 ${
                    errors.subject
                      ? 'border-accent-primary'
                      : 'border-border-subtle hover:border-border-strong focus:border-accent-primary'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-accent-text"
                  >
                    <AlertTriangle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-text-primary sm:text-sm"
                >
                  Message <span className="text-accent-text">*</span>
                </label>
                <textarea
                  ref={messageInputRef}
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(event) =>
                    handleFieldChange('message', event.target.value)
                  }
                  onBlur={() => handleFieldBlur('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  placeholder="Briefly describe your workflow goals, applications involved, or what you would like to explore..."
                  className={`w-full resize-y rounded-lg border bg-bg-primary/70 px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/75 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary/35 ${
                    errors.message
                      ? 'border-accent-primary'
                      : 'border-border-subtle hover:border-border-strong focus:border-accent-primary'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-accent-text"
                  >
                    <AlertTriangle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submissionState.status === 'submitting'}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent-cta px-6 py-3 text-sm font-semibold text-accent-primary-ink shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-cta-hover hover:shadow-[var(--glow-accent)] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {submissionState.status === 'submitting'
                      ? 'Sending Inquiry...'
                      : CONTACT_CONFIG.formEndpoint
                        ? 'Send Inquiry'
                        : 'Prepare Email Inquiry'}
                  </span>
                </button>
              </div>

              {/* Truthful Status & Mailto Fallback Panel */}
              {submissionState.status === 'mailto_ready' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-accent-primary/45 bg-bg-elevated/80 p-4"
                >
                  <div className="flex items-start gap-3">
                    <Info
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-text"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1 space-y-2.5">
                      <p className="text-xs font-semibold text-text-primary sm:text-sm">
                        Email Draft Prepared (Static Frontend Fallback)
                      </p>
                      <p className="text-xs leading-relaxed text-text-secondary">
                        No automated server-side form backend is currently
                        connected, so nothing has been transmitted
                        automatically. Open the pre-filled email draft below in
                        your mail client to send directly to{' '}
                        <span className="font-medium text-text-primary">
                          {CONTACT_CONFIG.email}
                        </span>
                        , or copy the message details.
                      </p>

                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <a
                          href={submissionState.mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-full bg-accent-cta px-4 py-2 text-xs font-semibold text-accent-primary-ink shadow-xs transition-colors hover:bg-accent-cta-hover hover:text-accent-primary-ink"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Email Client</span>
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            void copyTextSafely(
                              submissionState.formattedDraft,
                              setCopiedDraft,
                            )
                          }
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-strong bg-bg-card px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent-primary/50 hover:text-accent-text"
                        >
                          {copiedDraft ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-accent-text"
                                aria-hidden="true"
                              />
                              <span>Copied Draft</span>
                            </>
                          ) : (
                            <>
                              <Copy
                                className="h-3.5 w-3.5 text-accent-text"
                                aria-hidden="true"
                              />
                              <span>Copy Draft</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {submissionState.status === 'submitted' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-accent-primary/45 bg-accent-primary/10 p-4 text-xs leading-relaxed text-text-primary sm:text-sm"
                >
                  Your inquiry has been submitted through the configured
                  endpoint. Thank you for reaching out.
                </div>
              )}

              {submissionState.status === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-accent-primary/50 bg-bg-elevated p-4 text-xs leading-relaxed text-text-primary sm:text-sm"
                >
                  {submissionState.message}
                </div>
              )}

              {/* Configuration Readiness Note when no backend is active */}
              {!CONTACT_CONFIG.formEndpoint &&
                submissionState.status === 'idle' && (
                  <p className="text-[11px] leading-relaxed text-text-muted">
                    Direct server-side delivery requires configuring a public{' '}
                    <code>VITE_CONTACT_FORM_ENDPOINT</code> (webhook or form
                    service). Until connected, submitting validates your inputs
                    and builds a direct <code>mailto:</code> draft.
                  </p>
                )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
