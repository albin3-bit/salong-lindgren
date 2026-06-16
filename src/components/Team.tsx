import frisor1 from '../assets/Frisör-1.png'
import frisor2 from '../assets/frisör-2.png'
import frisor3 from '../assets/frisör-3.png'

const team = [
  {
    name: 'Moa Lindgren',
    role: 'Salongschef & färgexpert',
    image: frisor1,
    bio: 'Moa startade salongen 2018 med visionen om en plats där hantverk och personlighet går hand i hand.',
  },
  {
    name: 'Frida Berg',
    role: 'Frisör & klippspecialist',
    image: frisor2,
    bio: 'Frida har ett öga för detaljer och en passion för att hitta den klippning som passar just dig.',
  },
  {
    name: 'Hanna Nyström',
    role: 'Stylist & bröllopspecialist',
    image: frisor3,
    bio: 'Hanna skapar frisyrer som håller hela natten — och som ser lika bra på bilder som i verkligheten.',
  },
]

export function Team() {
  return (
    <section id="team" className="bg-dark text-cream">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-40">
        <div className="mb-16 lg:mb-24">
          <p className="mb-6 text-[13px] tracking-[0.2em] uppercase text-cream/40">
            Teamet
          </p>
          <h2
            className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.15] tracking-[-0.02em]"
          >
            Människorna bakom saxen
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
          {team.map((member, index) => (
            <div
              key={member.name}
              className={`group ${index === 1 ? 'lg:mt-16' : ''}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="aspect-[3/4] w-full object-cover object-top grayscale transition-all duration-700 group-hover:grayscale-0"
                />
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-dark/60 to-transparent" />
              </div>
              <div className="mt-6 lg:mt-8">
                <h3 className="font-serif text-2xl">{member.name}</h3>
                <p className="mt-1 text-[12px] tracking-[0.15em] uppercase text-accent">
                  {member.role}
                </p>
                <p className="mt-4 text-sm font-light leading-relaxed text-cream/50 lg:text-base">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
