import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaClock, FaWhatsapp, FaHospital } from 'react-icons/fa'
import { site } from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="bg-[#F7F3EC] py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-[#5C7A4E] text-sm font-semibold tracking-widest uppercase mb-3">
            ¿Dónde nos encontramos?
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#3B3228]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Ubicación y horario
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* Clinic photo */}
            <div className="rounded-3xl overflow-hidden h-52 shadow-xl relative">
              <img
                src={site.images.clinic}
                alt="Pacific Center — The Panama Clinic"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3B3228]/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-bold text-sm">Pacific Center Torre A</p>
                <p className="text-xs text-[#E8D5B0]">The Panama Clinic</p>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E8D5B0]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#5C7A4E]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FaMapMarkerAlt className="text-[#5C7A4E] text-base" />
                </div>
                <div>
                  <p className="font-bold text-[#3B3228] mb-1">Dirección</p>
                  <p className="text-[#5C4D3F] text-sm leading-relaxed">{site.addressFull}</p>
                </div>
              </div>
            </div>

            {/* Clinic badge */}
            <div className="bg-[#3B3228] rounded-3xl p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#C9A96E]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FaHospital className="text-[#C9A96E] text-base" />
                </div>
                <div>
                  <p className="font-bold text-[#E8D5B0] mb-1">Dentro de The Panama Clinic</p>
                  <p className="text-[#E8D5B0]/70 text-sm leading-relaxed">
                    Un entorno médico de primer nivel que garantiza profesionalismo, privacidad y confort en cada consulta.
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E8D5B0]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#C9A96E]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FaClock className="text-[#C9A96E] text-base" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-[#3B3228] mb-3">Horario de atención</p>
                  <div className="space-y-2">
                    {site.hours.map((h, i) => (
                      <div key={i} className="flex justify-between items-center text-sm">
                        <span className="text-[#5C4D3F] font-medium">{h.day}</span>
                        <span className="text-[#3B3228] font-semibold">{h.time}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[#C9A96E] text-xs mt-3">
                    * Confirmar disponibilidad por WhatsApp
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#5C7A4E] hover:bg-[#3D5535] text-white font-bold py-4 rounded-full shadow-md transition-all duration-200 active:scale-95"
            >
              <FaWhatsapp className="text-xl" />
              Confirmar cita por WhatsApp
            </a>
          </motion.div>

          {/* Right: map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-xl min-h-[400px] bg-[#E8D5B0]"
          >
            <iframe
              title="Ubicación — Pacific Center, Panamá"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d-79.526!3d8.9936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8d0b4580001%3A0x79079a9ea44e90e8!2sPacific%20Center!5e0!3m2!1ses!2spa!4v1710180000000!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
