// Site-wide settings. Change these in one place and every page updates.

export const site = {
  name: 'Norfolk Parents for Intentional Tech',
  tagline: 'We’re not anti-tech, we’re pro-learning.',
  description:
    'Parents and educators asking Norfolk Public Schools to rethink screen time and EdTech in the classroom. We’re not anti-tech, we’re pro-learning.',
  email: 'npsintentionaltech@gmail.com',
  instagram: 'https://www.instagram.com/npsintentionaltech/',
  instagramHandle: '@npsintentionaltech',
  reddit: 'https://www.reddit.com/r/norfolk/',
  // Main menu. The last item is shown as a button.
  nav: [
    { href: '/goals/', label: 'Our Goals' },
    { href: '/watch/', label: 'Watch' },
    { href: '/resources/', label: 'Resources' },
    { href: '/contact/', label: 'Contact' },
  ],
  cta: { href: '/get-involved/', label: 'Get Involved' },
};

/** A mailto: link to the group with the subject (and optionally body) filled in. */
export function mailto(subject: string, body = ''): string {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${site.email}?${params.join('&')}`;
}

export const joinMailto = mailto('Add me to the mailing list');
