export function About() {
  return (
    <section id="om">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-2 gap-8 border-y border-charcoal/10 py-12 lg:grid-cols-4 lg:py-14">
          {[
            { value: '2018', label: 'Grundat' },
            { value: '3', label: 'Frisörer' },
            { value: '2 000+', label: 'Nöjda kunder' },
            { value: 'Karlstad', label: 'Drottninggatan 18' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="font-serif text-3xl tracking-tight text-charcoal lg:text-4xl">
                {stat.value}
              </span>
              <span className="text-[12px] tracking-[0.15em] uppercase text-charcoal/40">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
