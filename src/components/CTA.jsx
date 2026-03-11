import { motion } from 'framer-motion'
import { FaWhatsapp, FaLeaf } from 'react-icons/fa'
import { site } from '../siteConfig'

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${site.images.hero}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#5C7A4E]/95 via-[#3D5535]/90 to-[#3B3228]/95" />

      {/* Leaf decorations */}
      <div className="absolute top-8 right-12 opacity-20">
        <FaLeaf className="text-[#E8D5B0] text-[80px] rotate-45" />
      </div>
      <div className="absolute bottom-8 left-12 opacity-15">
        <FaLeaf className="text-[#C9A96E] text-[60px] -rotate-30" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[#E8D5B0]/80 text-2xl mb-2"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Da el primer paso
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Tu bienestar
          <br />
          <span className="text-[#C9A96E]">comienza hoy</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-white/80 text-lg mb-10 leading-relaxed"
        >
          Agenda tu consulta nutricional con Mónica Vidal y comienza a transformar tu relación con la comida.
          Atención personalizada en The Panama Clinic, Pacific Center.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-white text-[#3D5535] font-bold text-lg px-10 py-5 rounded-full shadow-xl hover:bg-[#F7F3EC] transition-all duration-200 active:scale-95"
          >
            <FaWhatsapp className="text-2xl text-[#5C7A4E]" />
            {site.whatsappCTA}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-[#C9A96E] text-lg">★</span>
            ))}
          </div>
          <span className="text-white/60 text-sm">
            Calificación 5.0 en Google Maps
          </span>
        </motion.div>
      </div>
    </section>
  )
}
