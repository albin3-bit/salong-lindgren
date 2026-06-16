import salonImage from '../assets/Frisör-1.png'

export function About() {
  return (
    <section id="om" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8 lg:items-start">
          <div className="lg:col-span-5 lg:pt-16">
            <p className="mb-8 text-[13px] tracking-[0.2em] uppercase text-sage">
              Om salongen
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.15] tracking-[-0.02em] text-charcoal">
              Skönhet börjar med att känna sig som{' '}
              <em className="not-italic text-accent">sig själv</em>.
            </h2>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative lg:ml-12">
              <img
                src={salonImage}
                alt="Moa Lindgren i salongen"
                className="aspect-[4/5] w-full object-cover object-top lg:aspect-[3/4]"
              />
              <div className="absolute -bottom-8 -left-6 bg-cream px-8 py-6 shadow-sm lg:-left-12 lg:px-10 lg:py-8">
                <p className="font-serif text-2xl italic text-charcoal lg:text-3xl">
                  Hantverk med omtanke.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-12 lg:mt-32 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="h-px w-16 bg-accent" />
          </div>
          <div className="lg:col-span-8">
            <p className="text-lg font-light leading-[1.8] text-charcoal/80 lg:text-xl lg:leading-[1.9]">
              Salong Lindgren är en modern frisörsalong mitt i Karlstad, där vi
              tror att bra hår börjar med att lyssna. Vi tar oss tid, ställer
              rätt frågor och skapar frisyrer som passar just dig — inte
              trenderna på sociala medier.
            </p>
            <p className="mt-6 text-lg font-light leading-[1.8] text-charcoal/80 lg:mt-8 lg:text-xl lg:leading-[1.9]">
              Vår salong är en plats där du kan landa, slappna av och lämna med
              något som känns genuint. Vi arbetar med kvalitetsprodukter,
              hållbara metoder och en genuin passion för vårt yrke.
            </p>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 border-t border-charcoal/10 pt-12 lg:mt-32 lg:gap-16 lg:pt-16">
          {[
            { value: '2018', label: 'Grundat' },
            { value: 'Kérastase', label: 'Produktpartner' },
            { value: 'Karlstad', label: 'Drottninggatan 18' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-xl text-charcoal lg:text-2xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[12px] tracking-[0.12em] uppercase text-charcoal/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
