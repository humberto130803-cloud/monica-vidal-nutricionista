import { motion } from 'framer-motion'
import { FaWhatsapp, FaChevronDown } from 'react-icons/fa'
import { site } from '../siteConfig'

// Leaf SVG decoration
function LeafDecor({ className }) {
  return (
    <svg
      viewBox="0 0 120 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 70 C20 20, 80 5, 110 15 C85 15, 55 30, 40 70 Z"
        fill="currentColor"
        opacity="0.4"
      />
      <line x1="40" y1="70" x2="75" y2="25" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${site.images.hero}')` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B3228]/90 via-[#3B3228]/75 to-[#5C7A4E]/50" />

      {/* Decorative leaves */}
      <LeafDecor className="absolute top-16 right-8 w-48 text-[#C9A96E] rotate-12 hidden md:block" />
      <LeafDecor className="absolute bottom-24 left-4 w-32 text-[#5C7A4E] -rotate-45 opacity-60" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20 flex flex-col md:flex-row items-center gap-12">
        {/* Left: text */}
        <div className="flex-1 text-center md:text-left">
          {/* Script accent */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[#C9A96E] text-2xl md:text-3xl mb-3"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {site.taglineScript}
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-5xl md:text-7xl font-bold text-[#F7F3EC] leading-tight mb-2"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Mónica Vidal
          </motion.h1>

          {/* Title badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="inline-block bg-[#C9A96E]/20 border border-[#C9A96E]/40 text-[#C9A96E] text-sm tracking-[0.25em] uppercase px-4 py-1.5 rounded-full mb-6"
          >
            Nutricionista · Panamá
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-[#E8D5B0]/90 text-lg md:text-xl leading-relaxed max-w-xl mb-8"
          >
            {site.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center md:items-start gap-4"
          >
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#5C7A4E] hover:bg-[#3D5535] active:scale-95 text-white font-bold text-base px-8 py-4 rounded-full shadow-lg transition-all duration-200"
            >
              <FaWhatsapp className="text-xl" />
              {site.whatsappCTA}
            </a>
            <a
              href="#servicios"
              className="text-[#E8D5B0] border border-[#E8D5B0]/40 hover:border-[#C9A96E] hover:text-[#C9A96E] px-8 py-4 rounded-full text-sm font-semibold transition-all duration-200"
            >
              Ver servicios
            </a>
          </motion.div>

          {/* Trust badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 flex items-center justify-center md:justify-start gap-3"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-[#C9A96E] text-lg">★</span>
              ))}
            </div>
            <span className="text-[#E8D5B0]/70 text-sm">5.0 en Google · The Panama Clinic</span>
          </motion.div>
        </div>

        {/* Right: decorative card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:block flex-shrink-0"
        >
          <div className="w-72 h-80 rounded-3xl overflow-hidden border-2 border-[#C9A96E]/30 shadow-2xl relative">
            <img
              src={site.images.about}
              alt="Alimentación saludable"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3B3228]/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-[#E8D5B0] text-sm font-semibold">Consulta personalizada</p>
              <p className="text-[#C9A96E]/80 text-xs mt-0.5">Pacific Center · Torre A</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#sobre-mi"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#C9A96E]/60 hover:text-[#C9A96E] flex flex-col items-center gap-1 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Descubrir</span>
        <FaChevronDown className="animate-bounce" />
      </motion.a>
    </section>
  )
}
