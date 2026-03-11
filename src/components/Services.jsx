import { motion } from 'framer-motion'
import { FaLeaf, FaClipboardList, FaAppleAlt, FaChartLine, FaHeart, FaWhatsapp } from 'react-icons/fa'
import { site } from '../siteConfig'

const iconMap = {
  FaLeaf,
  FaClipboardList,
  FaAppleAlt,
  FaChartLine,
  FaHeart,
}

export default function Services() {
  return (
    <section id="servicios" className="bg-[#3B3228] py-24 overflow-hidden relative isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Organic dot grid decoration */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle, #C9A96E 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#C9A96E] text-sm font-semibold tracking-widest uppercase mb-3">
            Lo que ofrezco
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#F7F3EC] mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Servicios nutricionales
          </h2>
          <p className="text-[#E8D5B0]/70 text-lg max-w-xl mx-auto">
            Cada servicio está diseñado para acompañarte en un camino hacia una alimentación consciente y sostenible.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {site.services.map((svc, i) => {
            const Icon = iconMap[svc.icon] || FaLeaf
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-3xl overflow-hidden bg-[#5C4D3F]/40 border border-[#C9A96E]/15 hover:border-[#C9A96E]/40 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={svc.img}
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3B3228]/80 to-transparent" />
                  {/* Icon badge */}
                  <div className="absolute top-3 left-3 bg-[#C9A96E] text-[#3B3228] w-9 h-9 rounded-full flex items-center justify-center shadow-md">
                    <Icon className="text-sm" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-[#F7F3EC] font-bold text-lg mb-2 leading-tight"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {svc.title}
                  </h3>
                  <p className="text-[#E8D5B0]/70 text-sm leading-relaxed">
                    {svc.description}
                  </p>
                </div>
              </motion.div>
            )
          })}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: site.services.length * 0.1 }}
            className="rounded-3xl bg-gradient-to-br from-[#5C7A4E] to-[#3D5535] border border-[#8AAF78]/30 p-8 flex flex-col justify-center items-center text-center"
          >
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mb-4">
              <FaWhatsapp className="text-white text-2xl" />
            </div>
            <h3
              className="text-white font-bold text-xl mb-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              ¿No sabes por cuál empezar?
            </h3>
            <p className="text-white/80 text-sm mb-6 leading-relaxed">
              Escríbeme por WhatsApp y te oriento sin compromiso sobre qué consulta se adapta mejor a tus necesidades.
            </p>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#3D5535] font-bold px-6 py-3 rounded-full text-sm hover:bg-[#F7F3EC] transition-colors active:scale-95"
            >
              Consultar ahora
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
