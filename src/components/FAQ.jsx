import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaMinus, FaLeaf } from 'react-icons/fa'
import { site } from '../siteConfig'

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border border-[#C9A96E]/20 rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-[#5C4D3F]/30 hover:bg-[#5C4D3F]/50 transition-colors duration-200"
      >
        <span className="text-[#F7F3EC] font-semibold text-sm md:text-base leading-snug">
          {item.q}
        </span>
        <span className="text-[#C9A96E] flex-shrink-0">
          {open ? <FaMinus /> : <FaPlus />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 py-5 bg-[#5C4D3F]/10">
              <p className="text-[#E8D5B0]/80 text-sm md:text-base leading-relaxed">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="bg-[#3B3228] py-24">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <FaLeaf className="text-[#5C7A4E]" />
            <span className="text-[#5C7A4E] text-sm font-semibold tracking-widest uppercase">Preguntas frecuentes</span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#F7F3EC]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Resolvemos tus dudas
          </h2>
          <p className="text-[#E8D5B0]/60 mt-4 text-base">
            ¿Tienes más preguntas? Escríbenos por WhatsApp, con gusto te ayudamos.
          </p>
        </motion.div>

        {/* FAQ items */}
        <div className="space-y-3">
          {site.faq.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
