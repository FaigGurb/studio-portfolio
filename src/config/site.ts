/**
 * Central studio configuration.
 *
 * Everything a non-developer is likely to change lives here: the studio name,
 * contact channels and social links. Values marked `placeholder: true` are NOT
 * real yet. While a channel is a placeholder the site shows it as
 * "coming soon" and never renders a working-looking link for it.
 *
 * See docs/CONTENT-GUIDE.md → "Contact details" before editing.
 */

export interface Channel {
  /** Visible value, e.g. "hello@example.az" */
  value: string;
  /** Link target, e.g. "mailto:hello@example.az" */
  href: string;
  /** true = not a real channel yet; rendered as "coming soon" */
  placeholder: boolean;
}

export const site = {
  /** Working name. Final brand name pending owner's decision. */
  name: 'Qurbanli Studio',
  shortName: 'Qurbanli',
  /** Founded / based */
  city: { en: 'Baku, Azerbaijan', az: 'Bakı, Azərbaycan' },
  foundedYear: 2026,
  founder: {
    name: { en: 'Faig Gurbanli', az: 'Faiq Qurbanlı' },
    github: 'https://github.com/FaigGurb',
  },
  contact: {
    email: {
      value: 'hello@your-domain.az',
      href: 'mailto:hello@your-domain.az',
      placeholder: true,
    },
    whatsapp: {
      // International format without "+" or spaces, e.g. 994501234567
      value: '+994 XX XXX XX XX',
      href: 'https://wa.me/994000000000',
      placeholder: true,
    },
    linkedin: {
      value: 'LinkedIn',
      href: 'https://www.linkedin.com/company/your-studio',
      placeholder: true,
    },
    github: {
      value: 'github.com/FaigGurb',
      href: 'https://github.com/FaigGurb',
      placeholder: false,
    },
  } satisfies Record<string, Channel>,
  /** Typical first-reply time stated on the contact page. Set to null to hide. */
  replyWithinHours: null as number | null,
} as const;

export type ChannelKey = keyof typeof site.contact;
