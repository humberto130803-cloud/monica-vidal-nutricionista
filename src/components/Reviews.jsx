import { motion } from 'framer-motion'
import { FaGoogle } from 'react-icons/fa'
import { site } from '../siteConfig'

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${site.images.reviews}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B3228]/95 via-[#3B3228]/88 to-[#5C7A4E]/80" />

      {/* Big decorative quote */}
      <div
        className="absolute top-8 left-1/2 -translate-x-1/2 text-[#C9A96E]/8 text-[200px] leading-none select-none pointer-events-none"
        style={{ fontFamily: 'var(--font-script)' }}
        aria-hidden="true"
      >
        "
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-[#C9A96E] text-sm font-semibold tracking-widest uppercase mb-3">
            Lo que dicen mis pacientes
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#F7F3EC]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Reseñas
          </h2>
          {/* Stars summary */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-[#C9A96E] text-xl">★</span>
              ))}
            </div>
            <span className="text-[#E8D5B0] font-bold text-lg">5.0</span>
            <span className="text-[#E8D5B0]/60 text-sm">en Google</span>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {site.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-[#F7F3EC]/8 backdrop-blur-sm border border-[#C9A96E]/20 rounded-3xl p-7 hover:border-[#C9A96E]/40 transition-colors duration-300"
            >
              {/* Open quote */}
              <span
                className="text-[#C9A96E] text-5xl leading-none block -mb-2"
                style={{ fontFamily: 'var(--font-script)' }}
                aria-hidden="true"
              >
                "
              </span>

              <p className="text-[#E8D5B0] text-base leading-relaxed mb-5 italic">
                {review.text}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-[#C9A96E]/20 pt-4">
                <div>
                  <p className="text-[#F7F3EC] font-semibold text-sm">{review.name}</p>
                  <div className="flex mt-0.5">
                    {[...Array(review.stars)].map((_, j) => (
                      <span key={j} className="text-[#C9A96E] text-xs">★</span>
                    ))}
                  </div>
                </div>
                <FaGoogle className="text-[#C9A96E]/50 text-lg" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA to leave review */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-[#E8D5B0]/50 text-sm mt-10"
        >
          ¿Ya fuiste paciente? <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-[#C9A96E] hover:underline">Déjanos tu reseña en Google ↗</a>
        </motion.p>
      </div>
    </section>
  )
}
