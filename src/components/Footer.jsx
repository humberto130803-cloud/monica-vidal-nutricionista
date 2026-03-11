import { FaWhatsapp, FaMapMarkerAlt, FaPhone, FaLeaf } from 'react-icons/fa'
import { site } from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'FAQ', href: '#faq' },
]

export default function Footer() {
  return (
    <footer className="bg-[#2A2019] text-[#E8D5B0]/70 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaLeaf className="text-[#5C7A4E] text-lg" />
              <div>
                <p className="text-[#F7F3EC] font-bold text-xl" style={{ fontFamily: 'var(--font-heading)' }}>
                  Mónica Vidal
                </p>
                <p className="text-[#C9A96E] text-xs tracking-widest uppercase">Nutricionista</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Consultas nutricionales personalizadas en The Panama Clinic, Ciudad de Panamá.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-[#F7F3EC] font-semibold mb-4 text-sm tracking-wide uppercase">Navegación</p>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm hover:text-[#C9A96E] transition-colors duration-200">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[#F7F3EC] font-semibold mb-4 text-sm tracking-wide uppercase">Contacto</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#5C7A4E] mt-0.5 flex-shrink-0" />
                <p className="text-sm leading-relaxed">{site.addressFull}</p>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-[#5C7A4E] flex-shrink-0" />
                <p className="text-sm">{site.phone}</p>
              </div>
              <div className="flex items-center gap-3">
                <FaWhatsapp className="text-[#5C7A4E] flex-shrink-0 text-lg" />
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-[#C9A96E] transition-colors"
                >
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#C9A96E]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-[#E8D5B0]/40">
          <p>© {new Date().getFullYear()} Mónica Vidal — Nutricionista. Todos los derechos reservados.</p>
          <p>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A96E]/60 hover:text-[#C9A96E] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
