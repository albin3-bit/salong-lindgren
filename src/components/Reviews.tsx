const reviews = [
  {
    number: '01',
    text: 'Moa förstod direkt vad jag var ute efter med min balayage. Resultatet känns naturligt och levande — precis som jag hoppades, fast bättre.',
    author: 'Anna K.',
    context: 'Balayage',
    stylist: 'Moa Lindgren',
  },
  {
    number: '02',
    text: 'Frida hittade en längd och form som verkligen passar mitt ansikte. Det känns som att klippningen lyfter hela looken utan att försöka för hårt.',
    author: 'Klara S.',
    context: 'Klippning',
    stylist: 'Frida Berg',
  },
  {
    number: '03',
    text: 'Hanna tog sig tid på provningen och förstod exakt hur jag ville känna mig på bröllopsdagen. Frisyren höll från vigsel till sista dansen.',
    author: 'Emma L.',
    context: 'Bröllopsstyling',
    stylist: 'Hanna Nyström',
  },
]

export function Reviews() {
  return (
    <section className="relative overflow-hidden border-t border-charcoal/10">
      <div className="absolute inset-y-0 left-0 w-px bg-charcoal/5 lg:left-12" />

      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-40">
        <div className="mb-16 grid gap-8 lg:mb-24 lg:grid-cols-12 lg:gap-8 lg:items-end">
          <div className="lg:col-span-5">
            <p className="mb-6 text-[13px] tracking-[0.2em] uppercase text-sage">
              Kundcitat
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.15] tracking-[-0.02em] text-charcoal">
              Det våra kunder säger
            </h2>
          </div>
          <p className="text-base font-light leading-relaxed text-charcoal/50 lg:col-span-5 lg:col-start-8 lg:text-lg">
            Vi är stolta över relationerna vi bygger — och över att så många
            kommer tillbaka, gång på gång.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-charcoal/10">
          {reviews.map((review, index) => (
            <blockquote
              key={review.author}
              className={`relative flex flex-col lg:px-10 ${
                index === 0 ? 'lg:pl-0' : ''
              } ${index === 2 ? 'lg:pr-0' : ''} ${
                index === 1 ? 'lg:pt-8' : ''
              }`}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-serif text-2xl text-accent/50">
                  {review.number}
                </span>
                <span className="h-px flex-1 bg-charcoal/10 ml-6" />
              </div>

              <p className="flex-1 font-serif text-xl leading-[1.55] text-charcoal lg:text-[1.35rem] lg:leading-[1.6]">
                &ldquo;{review.text}&rdquo;
              </p>

              <footer className="mt-10 border-t border-charcoal/10 pt-6">
                <cite className="not-italic">
                  <span className="block font-serif text-lg text-charcoal">
                    {review.author}
                  </span>
                  <span className="mt-2 block text-[12px] tracking-[0.12em] uppercase text-charcoal/40">
                    {review.context}
                  </span>
                  <span className="mt-3 block text-[13px] font-light text-sage">
                    hos {review.stylist}
                  </span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
