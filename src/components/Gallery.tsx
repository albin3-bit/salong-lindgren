import portrait1 from '../assets/portrait-1.png'
import portrait2 from '../assets/portrait-2.png'
import portrait3 from '../assets/portrait-3.png'
import portrait4 from '../assets/portrait-4.png'
import portrait5 from '../assets/portrait-5.png'

const works = [
  {
    title: 'Mörk balayage',
    image: portrait1,
    span: 'lg:col-span-6',
    aspect: 'aspect-[3/4]',
  },
  {
    title: 'Blond föning',
    image: portrait2,
    span: 'lg:col-span-6',
    aspect: 'aspect-[3/4]',
  },
  {
    title: 'Mörkt mellanlångt',
    image: portrait3,
    span: 'lg:col-span-4',
    aspect: 'aspect-[3/4]',
  },
  {
    title: 'Kopparrött',
    image: portrait4,
    span: 'lg:col-span-4',
    aspect: 'aspect-[3/4]',
  },
  {
    title: 'Naturlig våg',
    image: portrait5,
    span: 'lg:col-span-4',
    aspect: 'aspect-[3/4]',
  },
]

export function Gallery() {
  return (
    <section id="arbeten" className="overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-40">
        <div className="mb-12 flex items-end justify-between lg:mb-20">
          <div>
            <p className="mb-6 text-[13px] tracking-[0.2em] uppercase text-sage">
              Portfolio
            </p>
            <h2
              className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.15] tracking-[-0.02em] text-charcoal"
            >
              Utvalda arbeten
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm font-light text-charcoal/50 lg:block">
            Ett urval av det vi skapar tillsammans med våra kunder.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
          {works.map((work) => (
            <div key={work.title} className={`group relative ${work.span}`}>
              <div className={`relative overflow-hidden ${work.aspect}`}>
                <img
                  src={work.image}
                  alt={work.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-dark/0 transition-colors duration-500 group-hover:bg-dark/20" />
              </div>
              <div className="mt-4 flex items-center gap-4 lg:absolute lg:bottom-6 lg:left-6 lg:mt-0 lg:opacity-0 lg:transition-opacity lg:duration-500 lg:group-hover:opacity-100">
                <span className="h-px w-8 bg-accent" />
                <p className="text-[13px] tracking-[0.15em] uppercase text-charcoal lg:text-cream">
                  {work.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
