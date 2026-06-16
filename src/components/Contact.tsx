export function Contact() {
  return (
    <section id="kontakt" className="bg-dark text-cream">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="mb-8 text-[13px] tracking-[0.2em] uppercase text-cream/40">
              Kontakt
            </p>
            <h2
              className="font-serif text-[clamp(3rem,6vw,5.5rem)] leading-[1.05] tracking-[-0.02em]"
            >
              Välkommen in.
            </h2>
            <p className="mt-8 max-w-md text-lg font-light leading-relaxed text-cream/50">
              Vi tar emot bokningar via telefon. Ring oss eller kom förbi
              salongen — vi finns här för dig.
            </p>

            <div className="mt-12 flex flex-col gap-4 sm:flex-row">
              <a
                href="tel:+46541234567"
                className="inline-flex items-center justify-center bg-cream px-8 py-4 text-[13px] tracking-[0.14em] uppercase text-charcoal transition-colors hover:bg-accent hover:text-cream"
              >
                Boka tid
              </a>
              <a
                href="mailto:hej@salonglindgren.se"
                className="inline-flex items-center justify-center border border-cream/20 px-8 py-4 text-[13px] tracking-[0.14em] uppercase text-cream transition-colors hover:border-cream/50"
              >
                Skicka e-post
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-16">
            <div className="space-y-10">
              <div>
                <p className="text-[12px] tracking-[0.15em] uppercase text-cream/30">
                  Telefon
                </p>
                <a
                  href="tel:+46541234567"
                  className="mt-2 block font-serif text-2xl text-cream transition-colors hover:text-accent lg:text-3xl"
                >
                  054-12 34 567
                </a>
              </div>

              <div>
                <p className="text-[12px] tracking-[0.15em] uppercase text-cream/30">
                  Adress
                </p>
                <address className="mt-2 not-italic font-serif text-2xl leading-relaxed text-cream lg:text-3xl">
                  Drottninggatan 18
                  <br />
                  652 25 Karlstad
                </address>
              </div>

              <div>
                <p className="text-[12px] tracking-[0.15em] uppercase text-cream/30">
                  Öppettider
                </p>
                <dl className="mt-4 space-y-3">
                  {[
                    { day: 'Tisdag – Fredag', time: '09:00 – 18:00' },
                    { day: 'Lördag', time: '09:00 – 15:00' },
                    { day: 'Måndag', time: 'Stängt' },
                  ].map((row) => (
                    <div
                      key={row.day}
                      className="flex justify-between border-b border-cream/10 pb-3"
                    >
                      <dt className="text-cream/60">{row.day}</dt>
                      <dd className="text-cream">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
