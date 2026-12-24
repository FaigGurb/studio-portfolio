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
  /** Brand name (set 2026-12-24). Logo: src/components/Logo.astro; icons and OG images: public/. */
  name: 'VR Zone Interactive',
  shortName: 'VR Zone',
  /** Founded / based */
  city: { en: 'Baku, Azerbaijan', az: 'Bakı, Azərbaycan' },
  foundedYear: 2026,
  founder: {
    name: { en: 'Faig Gurbanli', az: 'Faiq Qurbanlı' },
    github: 'https://github.com/FaigGurb',
  },
  contact: {
    email: {
      // TEMPORARY: personal address until a studio domain email exists. Change only here.
      value: 'qurbanlifaiq1@gmail.com',
      href: 'mailto:qurbanlifaiq1@gmail.com',
      placeholder: false,
    },
    whatsapp: {
      // International format without "+" or spaces, e.g. 994501234567
      value: '+994 55 583 44 64',
      href: 'https://wa.me/994555834464',
      placeholder: false,
    },
    linkedin: {
      // Founder's personal profile (no company page yet). "ı" is percent-encoded.
      value: 'Faiq Qurbanlı',
      href: 'https://www.linkedin.com/in/faiq-qurbanl%C4%B1-ba2aa627a/',
      placeholder: false,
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
