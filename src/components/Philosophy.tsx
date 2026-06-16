export function Philosophy() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="absolute right-0 top-0 h-full w-1/3 bg-accent/5" />

      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:pt-8">
            <p className="mb-8 text-[13px] tracking-[0.2em] uppercase text-sage">
              Vår filosofi
            </p>
            <h2
              className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-[-0.02em] text-charcoal"
            >
              Vi tror inte på standard.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <blockquote className="space-y-8">
              <p className="text-xl font-light leading-[1.8] text-charcoal/75 lg:text-2xl lg:leading-[1.75]">
                Varje person som sitter i vår stol har unikt hår, en unik
                livsstil och en unik historia. Det finns inga mallar som passar
                alla — och vi använder inga.
              </p>
              <p className="text-xl font-light leading-[1.8] text-charcoal/75 lg:text-2xl lg:leading-[1.75]">
                Vi tror på lyssnande, på att förstå innan vi agerar. På att
                kvalitet tar tid. På att en bra frisyr ska kännas som du — bara
                lite mer dig.
              </p>
              <p className="font-serif text-2xl italic text-accent lg:text-3xl">
                Det är det vi kallar hantverk.
              </p>
            </blockquote>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 border-t border-charcoal/10 pt-12 lg:mt-32 lg:gap-16 lg:pt-16">
          {[
            { label: 'Lyssna', desc: 'Innan vi klipper' },
            { label: 'Skapa', desc: 'Med precision' },
            { label: 'Förvalta', desc: 'Ditt hår långsiktigt' },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-serif text-xl text-charcoal lg:text-2xl">
                {item.label}
              </p>
              <p className="mt-2 text-[12px] tracking-[0.12em] uppercase text-charcoal/40">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
