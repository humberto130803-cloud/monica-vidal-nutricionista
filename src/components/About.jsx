import { motion } from 'framer-motion'
import { FaWhatsapp, FaLeaf } from 'react-icons/fa'
import { site } from '../siteConfig'

function LeafBranch({ className }) {
  return (
    <svg viewBox="0 0 200 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 100 C40 60, 100 20, 180 30" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M80 50 C90 30, 120 20, 140 35 C115 30, 95 45, 80 50 Z" fill="currentColor" opacity="0.35" />
      <path d="M110 38 C125 18, 160 12, 175 25 C152 20, 130 32, 110 38 Z" fill="currentColor" opacity="0.3" />
    </svg>
  )
}

const pillars = [
  { icon: '🥦', title: 'Nutrición basada en ciencia', text: 'Cada recomendación está respaldada por evidencia nutricional actualizada.' },
  { icon: '🤝', title: 'Enfoque empático', text: 'Escucho tu historia antes de proponer cualquier cambio en tu alimentación.' },
  { icon: '🎯', title: 'Resultados sostenibles', text: 'Sin dietas de moda. Cambios reales que puedes mantener en el tiempo.' },
]

export default function About() {
  return (
    <section id="sobre-mi" className="bg-[#F7F3EC] py-24 overflow-hidden relative">
      {/* Decorative branch */}
      <LeafBranch className="absolute top-0 right-0 w-64 text-[#5C7A4E] opacity-20 -translate-y-4 translate-x-8" />
      <LeafBranch className="absolute bottom-0 left-0 w-48 text-[#C9A96E] opacity-15 rotate-180 translate-y-4" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: image stack */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main image */}
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] max-w-sm mx-auto">
              <img
                src={site.images.about}
                alt="Alimentación natural y saludable"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-2 md:right-8 bg-[#3B3228] text-[#E8D5B0] rounded-2xl px-5 py-4 shadow-xl max-w-[180px]">
              <div className="flex gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#C9A96E] text-sm">★</span>
                ))}
              </div>
              <p className="text-xs leading-relaxed italic">"Muy detallista con las guías nutricionales."</p>
              <p className="text-[#C9A96E] text-xs mt-1 font-semibold">— Héctor C.</p>
            </div>
            {/* Gold accent ring */}
            <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full border-2 border-[#C9A96E]/40 hidden md:block" />
          </motion.div>

          {/* Right: text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <FaLeaf className="text-[#5C7A4E] text-lg" />
              <span className="text-[#5C7A4E] text-sm font-semibold tracking-widest uppercase">Sobre mí</span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-bold text-[#3B3228] leading-tight mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Tu nutrición,
              <br />
              <span className="text-[#5C7A4E] italic">mi prioridad</span>
            </h2>

            <p className="text-[#5C4D3F] text-lg leading-relaxed mb-4">
              Soy <strong>Mónica Vidal</strong>, nutricionista con consultorio en <strong>The Panama Clinic</strong>,
              dentro del complejo Pacific Center en Ciudad de Panamá.
            </p>
            <p className="text-[#5C4D3F] leading-relaxed mb-8">
              Me especializo en crear planes de alimentación individualizados que se adaptan a tu estilo de vida,
              tus gustos y tus metas. Mi enfoque combina el rigor científico con una atención cercana y empática —
              porque transformar tu relación con la comida requiere más que una lista de alimentos.
            </p>

            {/* Pillars */}
            <div className="space-y-4 mb-8">
              {pillars.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-[#E8D5B0]"
                >
                  <span className="text-2xl flex-shrink-0">{p.icon}</span>
                  <div>
                    <p className="font-bold text-[#3B3228] text-sm mb-0.5">{p.title}</p>
                    <p className="text-[#5C4D3F] text-sm leading-relaxed">{p.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#5C7A4E] hover:bg-[#3D5535] text-white font-bold px-7 py-4 rounded-full shadow-md transition-all duration-200 active:scale-95"
            >
              <FaWhatsapp className="text-xl" />
              Agenda tu primera consulta
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
