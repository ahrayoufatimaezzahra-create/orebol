import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/data'

const FOOTER_PRODUCTS = [
  { label: 'Maquinaria de Hostelería', href: '/productos/maquinaria-hosteleria' },
  { label: 'Cocinas Industriales', href: '/productos/cocinas-industriales' },
  { label: 'Equipos de Frío', href: '/productos/equipos-frio' },
  { label: 'Balanzas y Básculas', href: '/productos/balanzas-basculas' },
  { label: 'Registradoras y TPV', href: '/productos/registradoras-tpv' },
  { label: 'Repuestos y Reparación', href: '/productos/repuestos-reparacion' },
]

const FOOTER_SERVICES = [
  { label: 'Servicio Técnico Oficial', href: '/servicios#servicio-tecnico' },
  { label: 'Control Metrológico', href: '/servicios#control-metrologico' },
  { label: 'Instalación y Puesta en Marcha', href: '/servicios#instalacion' },
  { label: 'Contratos de Mantenimiento', href: '/servicios#mantenimiento' },
]

const FOOTER_LEGAL = [
  { label: 'Aviso Legal', href: '/aviso-legal' },
  { label: 'Política de Privacidad', href: '/privacidad' },
  { label: 'Política de Cookies', href: '/cookies' },
]

export default function Footer() {
  return (
    <footer className="bg-[#002277] text-white">
      {/* Main footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="text-3xl font-black tracking-tight">
                <span className="text-[#E63946]">O</span>rebol
              </span>
            </Link>
            <p className="text-blue-200 text-sm leading-relaxed mb-6">
              Más de {SITE_CONFIG.yearsInBusiness} años equipando negocios de hostelería y comercio en Jerez de la
              Frontera y la provincia de Cádiz.
            </p>
            <div className="flex gap-3">
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-blue-800 rounded-lg hover:bg-[#E63946] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-blue-800 rounded-lg hover:bg-[#E63946] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-blue-800 rounded-lg hover:bg-[#E63946] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Productos</h3>
            <ul className="space-y-2">
              {FOOTER_PRODUCTS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-blue-200 text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/productos" className="text-[#E63946] text-sm font-medium hover:text-white transition-colors">
                  Ver todos los productos →
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Servicios</h3>
            <ul className="space-y-2">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-blue-200 text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-bold text-white mt-6 mb-4 text-sm uppercase tracking-wider">Empresa</h3>
            <ul className="space-y-2">
              {[
                { label: 'Sobre Nosotros', href: '/sobre-nosotros' },
                { label: 'Marcas Oficiales', href: '/marcas' },
                { label: 'Blog y Noticias', href: '/blog' },
                { label: 'Contacto', href: '/contacto' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-blue-200 text-sm hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#E63946] mt-0.5 shrink-0" />
                <span className="text-blue-200 text-sm">{SITE_CONFIG.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#E63946] shrink-0" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="text-blue-200 text-sm hover:text-white transition-colors font-medium"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#E63946] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-blue-200 text-sm hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-[#E63946] mt-0.5 shrink-0" />
                <div className="text-blue-200 text-sm space-y-1">
                  <p>Lun – Vie: 9:00–14:00 / 16:00–19:00</p>
                  <p>Sábado: 9:00–14:00</p>
                  <p>Domingo: Cerrado</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-blue-800">
        <div className="container-custom py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-blue-300 text-xs text-center sm:text-left">
              © {new Date().getFullYear()} Equipamiento Comercial Orebol. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-4">
              {FOOTER_LEGAL.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-blue-300 text-xs hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
