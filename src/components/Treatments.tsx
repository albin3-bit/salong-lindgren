import { useState } from 'react'

type Treatment = {
  name: string
  price: string
  duration?: string
  description?: string
  hideDuration?: boolean
}

type Category = {
  id: string
  title: string
  treatments: Treatment[]
}

const categories: Category[] = [
  {
    id: 'klippning',
    title: 'Klippning',
    treatments: [
      {
        name: 'Klippning',
        duration: '60 min',
        price: '680–850 kr',
        description: 'Tvätt, huvudmassage, föning och styling ingår alltid.',
      },
      {
        name: 'Tyst Klippning · Silence',
        duration: '60 min',
        price: '680–850 kr',
        description: 'Endast konsultation om ditt hår sker. I övrigt inget kallprat.',
      },
      {
        name: 'Lyxklippning Hair Spa',
        duration: '60 min',
        price: '830–1 000 kr',
        description: 'Inkluderar ett skönhetsshot för ditt hår från Kérastase.',
      },
      {
        name: 'Barnklippning 0–6 år',
        duration: '30 min',
        price: '475–550 kr',
        description: 'Shamponering ingår vanligtvis inte.',
      },
      {
        name: 'Barnklippning 7–10 år',
        duration: '45–60 min',
        price: '545–620 kr',
      },
    ],
  },
  {
    id: 'farg',
    title: 'Enbart Färgbehandling',
    treatments: [
      {
        name: 'Basic färg, utan klippning',
        duration: '90–120 min',
        price: 'Från 1 960 kr',
        description: 'Ej folieslingor. Endast en bottenfärg. Lättare toning ingår.',
      },
      {
        name: 'Faceframe · Moneypiece · Slingor i frontpartiet',
        duration: '90 min',
        price: 'Från 1 500 kr',
        description: 'Uppljusning i frontpartiet runt ansiktet, utan klippning.',
      },
      {
        name: 'Folieslingor · Balayage, utan klippning',
        duration: '150 min',
        price: 'Från 2 490 kr',
        description: 'Frihandstekniker: shadowing, ombré och mer.',
      },
      {
        name: 'Glossing · Nyansering · Pigmentering',
        duration: '60 min',
        price: 'Från 1 020 kr',
        description: 'Utan klippning. Kräver att du har en personlig frisör hos oss.',
      },
      {
        name: 'Color Correction · Färgkorrigering',
        duration: '210 min',
        price: 'Från 950 kr/tim',
        description: 'För att korrigera gammal färg, hemmafärgningar eller stark missfärgning.',
      },
    ],
  },
  {
    id: 'farg-klippning',
    title: 'Färgbehandling + Klippning',
    treatments: [
      {
        name: 'Basic färg + Klippning',
        duration: '120–150 min',
        price: 'Från 2 280 kr',
        description: 'Ej folieslingor. Endast en bottenfärg.',
      },
      {
        name: 'Faceframe · Moneypiece + Klippning',
        duration: '120 min',
        price: 'Från 2 200 kr',
        description: 'Slingor i frontpartiet kombinerat med klippning.',
      },
      {
        name: 'Folieslingor · Balayage + Klippning, kort–mellanlångt',
        duration: '135–165 min',
        price: 'Från 2 540 kr',
        description: 'Ej längre hår än ner till nyckelbenet.',
      },
      {
        name: 'Folieslingor · Balayage + Klippning, långt hår',
        duration: '150–195 min',
        price: 'Från 2 800 kr',
      },
      {
        name: 'Glossing · Nyansering · Pigmentering + Klippning',
        duration: '75 min',
        price: 'Från 1 230 kr',
      },
    ],
  },
  {
    id: 'brollop',
    title: 'Bröllop & fest',
    treatments: [
      {
        name: 'Bruduppsättning',
        price: 'Från 3 000 kr',
        description:
          'Hår och styling inför vigseln. Konsultation ingår. Brudmakeup kan du också boka hos oss.',
        hideDuration: true,
      },
      {
        name: 'Baluppsättning',
        price: '1 500 kr',
        description:
          'Hår och styling för balen, inklusive en konsultation i förväg.',
        hideDuration: true,
      },
    ],
  },
  {
    id: 'ovriga',
    title: 'Övriga behandlingar',
    treatments: [
      {
        name: 'Ögonbrynsplock & Färgning',
        duration: '15 min',
        price: '395 kr',
      },
      {
        name: 'Ögonfransar + Bryn, plock och färg',
        duration: '30 min',
        price: '475 kr',
      },
      {
        name: 'Ögonfransfärg',
        duration: '30 min',
        price: '350 kr',
      },
      {
        name: 'Tvätt + Fön eller klassisk läggning',
        duration: '45 min',
        price: '620 kr',
        description: 'Kort hår.',
      },
      {
        name: 'Permanent + Klippning',
        duration: '150–180 min',
        price: 'Från 2 400 kr',
        description: 'Kontakta oss för konsultation om du har långt hår.',
      },
    ],
  },
]

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M4.5 6.75L9 11.25L13.5 6.75"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Treatments() {
  const [openId, setOpenId] = useState<string>('klippning')

  return (
    <section id="behandlingar" className="bg-dark text-cream">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-40">

        {/* Header */}
        <div className="mb-16 flex flex-col gap-6 lg:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-6 text-[13px] tracking-[0.2em] uppercase text-cream/40">
              Behandlingar & Priser
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.15] tracking-[-0.02em]">
              Vad vi erbjuder
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light leading-relaxed text-cream/50 lg:text-base">
            Varje behandling börjar med en konsultation. Vi tar aldrig genvägar.
          </p>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-cream/10 border-t border-cream/10">
          {categories.map((category) => {
            const isOpen = openId === category.id
            return (
              <div key={category.id}>
                {/* Category header */}
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : category.id)}
                  className="group flex w-full items-center justify-between py-7 text-left transition-colors lg:py-8"
                  aria-expanded={isOpen}
                >
                  <span className="text-[13px] tracking-[0.2em] uppercase text-cream/50 transition-colors group-hover:text-cream/80">
                    {category.title}
                  </span>
                  <span className="flex items-center gap-4 text-cream/30 transition-colors group-hover:text-cream/60">
                    <span className="font-serif text-sm text-cream/25">
                      {category.treatments.length}
                    </span>
                    <ChevronIcon open={isOpen} />
                  </span>
                </button>

                {/* Treatment rows */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="pb-8">
                    {category.treatments.map((treatment, i) => (
                      <div
                        key={treatment.name}
                        className={`group grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-6 lg:items-start lg:gap-x-10 ${
                          treatment.hideDuration
                            ? 'lg:grid-cols-[minmax(0,1fr)_10rem]'
                            : 'lg:grid-cols-[minmax(0,1fr)_10rem_10rem]'
                        } ${
                          i < category.treatments.length - 1
                            ? 'border-b border-cream/[0.06]'
                            : ''
                        }`}
                      >
                        {/* Name + description */}
                        <div className="min-w-0 lg:col-start-1">
                          <p className="font-serif text-lg text-cream lg:text-xl">
                            {treatment.name}
                          </p>
                          {treatment.description && (
                            <p className="mt-1.5 text-[13px] font-light leading-relaxed text-cream/35 lg:max-w-lg">
                              {treatment.description}
                            </p>
                          )}
                        </div>

                        {/* Duration — hidden on mobile, shown on desktop */}
                        {!treatment.hideDuration && (
                          <div className="hidden lg:col-start-2 lg:block lg:self-start lg:pt-0.5 lg:text-right">
                            <span className="font-serif text-lg leading-none text-cream/40 uppercase tracking-[0.06em] whitespace-nowrap lg:text-xl">
                              {treatment.duration}
                            </span>
                          </div>
                        )}

                        {/* Price */}
                        <div
                          className={`flex justify-end lg:self-start lg:pt-0.5 ${
                            treatment.hideDuration ? 'lg:col-start-2' : 'lg:col-start-3'
                          }`}
                        >
                          <span className="font-serif text-lg leading-none tabular-nums text-accent whitespace-nowrap lg:text-xl">
                            {treatment.price}
                          </span>
                        </div>

                        {/* Duration on mobile */}
                        {!treatment.hideDuration && (
                          <p className="col-span-2 text-[11px] tracking-[0.12em] uppercase text-cream/25 lg:hidden">
                            {treatment.duration}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer note */}
        <p className="mt-12 text-[13px] font-light text-cream/30 lg:mt-16">
          Priser kan variera beroende på hårtyp och hårlängd. Konsultation ingår alltid i din första bokning.
        </p>
      </div>
    </section>
  )
}
