export function Hero() {
  return (
    <section className="relative min-h-svh flex flex-col">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-dark/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-dark/30" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-end px-6 pb-16 pt-32 lg:px-12 lg:pb-24">
        <div className="mx-auto w-full max-w-[1400px]">
          <p
            className="mb-6 text-[13px] tracking-[0.2em] uppercase text-cream/60 lg:mb-10"
          >
            Frisörsalong · Karlstad
          </p>

          <h1
            className="font-serif text-[clamp(2.75rem,7vw,6.5rem)] leading-[1.05] tracking-[-0.02em] text-cream max-w-[18ch]"
          >
            Mer än en klippning.
          </h1>

          <p
            className="mt-8 max-w-md text-lg font-light leading-relaxed text-cream/75 lg:mt-12 lg:text-xl lg:max-w-lg"
          >
            En personlig salong där hantverk, stil och omtanke möts.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center lg:mt-14">
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center bg-cream px-8 py-4 text-[13px] tracking-[0.14em] uppercase text-charcoal transition-colors hover:bg-accent hover:text-cream"
            >
              Boka tid
            </a>
            <a
              href="#behandlingar"
              className="inline-flex items-center justify-center border border-cream/30 px-8 py-4 text-[13px] tracking-[0.14em] uppercase text-cream transition-colors hover:border-cream hover:bg-cream/10"
            >
              Våra behandlingar
            </a>
          </div>
        </div>
      </div>

    </section>
  )
}
