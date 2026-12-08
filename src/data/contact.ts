export interface ContactChannel {
  id: 'email' | 'linkedin' | 'meeting' | 'github'
  label: string
  value: string
  description: string
  actionLabel: string
  href: string
  isExternal: boolean
}

export interface MailtoDraftPayload {
  fullName: string
  email: string
  subject: string
  message: string
}

const rawFormEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT

export const CONTACT_CONFIG = {
  brandName: 'MD OZAIR SIDDIQUE',
  brandWithPeriod: 'MD OZAIR SIDDIQUE.',
  professionalTitle: 'AI Automation Specialist',
  sectionHref: '#contact',
  email: 'ozairsheikh8542@gmail.com',
  mailtoHref: 'mailto:ozairsheikh8542@gmail.com',
  linkedinLabel: 'www.linkedin.com/in/md-ozair-siddique-4731983b1',
  linkedinUrl: 'https://www.linkedin.com/in/md-ozair-siddique-4731983b1',
  calendlyUrl:
    'https://calendly.com/ozairsheikh8542/business-growth-ai-automation-call-with-ozair',
  githubHandle: 'ozairsiddique8542-design',
  githubUrl: 'https://github.com/ozairsiddique8542-design',
  /**
   * Optional public form submission endpoint (e.g., serverless handler or webhook URL).
   * Keep API secrets and credentials on the server side only.
   * When null/unset, the Contact form uses a transparent pre-filled `mailto:` draft handoff.
   */
  formEndpoint:
    typeof rawFormEndpoint === 'string' && rawFormEndpoint.trim().length > 0
      ? rawFormEndpoint.trim()
      : null,
} as const

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: CONTACT_CONFIG.email,
    description:
      'Best for sharing workflow requirements, system goals, or project inquiries directly.',
    actionLabel: 'Send Email',
    href: CONTACT_CONFIG.mailtoHref,
    isExternal: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: CONTACT_CONFIG.linkedinLabel,
    description:
      'Connect professionally for AI automation roles, freelance collaborations, or project discussions.',
    actionLabel: 'Open LinkedIn Profile',
    href: CONTACT_CONFIG.linkedinUrl,
    isExternal: true,
  },
  {
    id: 'meeting',
    label: '1:1 Meeting Booking',
    value: 'Calendly · Business Growth & AI Automation Call',
    description:
      'Schedule a focused 1:1 conversation to walk through workflow challenges or automation ideas.',
    actionLabel: 'Book 1:1 Call',
    href: CONTACT_CONFIG.calendlyUrl,
    isExternal: true,
  },
]

export function buildMailtoDraftUrl({
  fullName,
  email,
  subject,
  message,
}: MailtoDraftPayload): string {
  const formattedBody = [
    `Name: ${fullName.trim()}`,
    `Reply Email: ${email.trim()}`,
    '',
    message.trim(),
  ].join('\n')

  return `${CONTACT_CONFIG.mailtoHref}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(formattedBody)}`
}
