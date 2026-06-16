const socialLinks = [
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
      </svg>
    ),
  },
]

export function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-cream">
      <div className="mx-auto max-w-[1400px] px-6 py-12 lg:px-12 lg:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">

          {/* Logo + tagline */}
          <div>
            <p className="font-serif text-xl text-charcoal">Salong Lindgren</p>
            <p className="mt-1 text-sm text-charcoal/40">Frisörsalong i Karlstad</p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap gap-6 text-[12px] tracking-[0.12em] uppercase text-charcoal/40">
            <a href="#om" className="transition-colors hover:text-charcoal">Om oss</a>
            <a href="#behandlingar" className="transition-colors hover:text-charcoal">Behandlingar</a>
            <a href="#team" className="transition-colors hover:text-charcoal">Team</a>
            <a href="#kontakt" className="transition-colors hover:text-charcoal">Kontakt</a>
            <a
              href="#"
              className="text-accent transition-colors hover:text-charcoal"
            >
              Boka via Bokadirekt
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="text-charcoal/30 transition-colors hover:text-charcoal"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-charcoal/8 pt-8">
          <p className="text-[12px] text-charcoal/30">
            © {new Date().getFullYear()} Salong Lindgren
          </p>
        </div>
      </div>
    </footer>
  )
}
