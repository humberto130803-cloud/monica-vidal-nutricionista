import { motion } from 'framer-motion'
import { FaHospital, FaStar, FaUserMd, FaClipboardCheck } from 'react-icons/fa'

const items = [
  { icon: FaHospital, text: 'Consultorio en The Panama Clinic' },
  { icon: FaStar, text: '5.0 estrellas en Google' },
  { icon: FaUserMd, text: 'Nutricionista certificada' },
  { icon: FaClipboardCheck, text: 'Planes 100% personalizados' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#C9A96E] py-5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-center gap-2.5 text-[#3B3228]"
            >
              <item.icon className="text-lg flex-shrink-0" />
              <span className="text-sm font-semibold tracking-wide">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
