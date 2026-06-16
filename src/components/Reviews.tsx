const reviews = [
  {
    text: 'Elin lyssnar verkligen. Jag har aldrig lämnat salongen utan att känna att frisyrn är precis rätt — inte för mycket, inte för lite.',
    author: 'Anna K.',
    context: 'Klippning & färg',
  },
  {
    text: 'Marcus är den enda som jag låter klippa mitt hår. Professionell, lugn och alltid ett perfekt resultat. Rekommenderar varmt.',
    author: 'Johan M.',
    context: 'Herrklippning',
  },
  {
    text: 'Sara stylade mitt hår till bröllopet och det var magiskt. Håret satt hela dagen och natten, och jag kände mig som den bästa versionen av mig själv.',
    author: 'Emma L.',
    context: 'Bröllopsstyling',
  },
]

export function Reviews() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-40">
        <div className="mb-16 lg:mb-24">
          <p className="mb-6 text-[13px] tracking-[0.2em] uppercase text-sage">
            Kundcitat
          </p>
          <h2
            className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.15] tracking-[-0.02em] text-charcoal"
          >
            Det våra kunder säger
          </h2>
        </div>

        <div className="grid gap-16 lg:grid-cols-3 lg:gap-12">
          {reviews.map((review, index) => (
            <div
              key={review.author}
              className={`relative ${index === 1 ? 'lg:mt-12' : ''}`}
            >
              <span
                className="font-serif text-6xl leading-none text-accent/30 lg:text-8xl"
                aria-hidden="true"
              >
                "
              </span>
              <blockquote className="mt-2">
                <p className="text-lg font-light leading-[1.8] text-charcoal/80 lg:text-xl">
                  {review.text}
                </p>
                <footer className="mt-8 border-t border-charcoal/10 pt-6">
                  <cite className="not-italic">
                    <span className="font-serif text-lg text-charcoal">
                      {review.author}
                    </span>
                    <span className="mt-1 block text-[12px] tracking-[0.12em] uppercase text-charcoal/40">
                      {review.context}
                    </span>
                  </cite>
                </footer>
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
