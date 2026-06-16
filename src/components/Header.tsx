import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Om oss', href: '#om' },
  { label: 'Behandlingar', href: '#behandlingar' },
  { label: 'Arbeten', href: '#arbeten' },
  { label: 'Team', href: '#team' },
  { label: 'Kontakt', href: '#kontakt' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const onHero = !scrolled && !menuOpen

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? 'bg-cream/95 backdrop-blur-sm border-b border-charcoal/5'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex items-center justify-between px-6 py-5 lg:px-12 lg:py-6">
        <a
          href="#"
          className={`font-serif text-xl tracking-wide transition-colors lg:text-2xl ${
            onHero ? 'text-cream' : 'text-charcoal'
          }`}
        >
          Salong Lindgren
        </a>

        <nav className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[13px] tracking-[0.12em] uppercase transition-colors ${
                onHero
                  ? 'text-cream/70 hover:text-cream'
                  : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontakt"
            className={`border px-5 py-2.5 text-[13px] tracking-[0.12em] uppercase transition-all ${
              onHero
                ? 'border-cream/30 text-cream hover:border-cream hover:bg-cream/10'
                : 'border-charcoal/20 text-charcoal hover:border-accent hover:text-accent'
            }`}
          >
            Boka tid
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-1.5 p-2 lg:hidden"
          aria-label={menuOpen ? 'Stäng meny' : 'Öppna meny'}
          aria-expanded={menuOpen}
        >
          <span
            className={`block h-px w-6 transition-transform duration-300 ${
              onHero ? 'bg-cream' : 'bg-charcoal'
            } ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`}
          />
          <span
            className={`block h-px w-6 transition-opacity duration-300 ${
              onHero ? 'bg-cream' : 'bg-charcoal'
            } ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block h-px w-6 transition-transform duration-300 ${
              onHero ? 'bg-cream' : 'bg-charcoal'
            } ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`}
          />
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-6 px-6 pb-10 pt-4 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-serif text-2xl text-charcoal"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontakt"
            onClick={() => setMenuOpen(false)}
            className="mt-2 border border-charcoal/20 px-5 py-3 text-center text-[13px] tracking-[0.12em] uppercase"
          >
            Boka tid
          </a>
        </nav>
      )}
    </header>
  )
}
